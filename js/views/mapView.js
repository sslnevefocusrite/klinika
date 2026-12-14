/**
 * Interactive 60fps Pan & Pinch-Zoom Hex Knowledge Map
 * Reproduces Kinnu's 2-tier semantic zoom archipelago:
 *  - Zoomed out: Continent islands + Continent pills + glowing completed hexes
 *  - Zoomed in: Pathway pills + Hex tile chains + Crisp white outline on selected pathway
 */

const HEX_R = 26;
const SQRT3 = Math.sqrt(3);
const SVG_NS = 'http://www.w3.org/2000/svg';

// Axial neighbor directions for pointy-top hexes
const HEX_DIRS = [
  [1, 0],
  [1, -1],
  [0, -1],
  [-1, 0],
  [-1, 1],
  [0, 1]
];

export function hexToPixel(q, r) {
  return {
    x: HEX_R * SQRT3 * (q + r / 2),
    y: HEX_R * 1.5 * r
  };
}

function hexCorners(cx, cy, radius = HEX_R) {
  const pts = [];
  for (let i = 0; i < 6; i++) {
    const angle = ((60 * i - 30) * Math.PI) / 180;
    pts.push({
      x: cx + radius * Math.cos(angle),
      y: cy + radius * Math.sin(angle)
    });
  }
  return pts;
}

function cornersToString(pts) {
  return pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
}

export class HexMapView {
  constructor({ svgEl, labelsEl, viewportEl, onSelectPathway }) {
    this.svg = svgEl;
    this.labelsEl = labelsEl;
    this.viewport = viewportEl;
    this.onSelectPathway = onSelectPathway;

    this.continents = [];
    this.pathways = [];
    this.tileCompletion = new Map(); // tileId -> { completed: bool, active: bool, progress: 0..1 }
    this.pathwayStatus = new Map(); // pathwayId -> { dueCount, mastered, progressPct }
    this.phaseFilter = 'all';
    this.selectedPathwayId = null;

    // Camera state: world coords -> screen coords: sx = wx * scale + tx
    this.scale = 0.62;
    this.tx = 0;
    this.ty = 0;
    this.minScale = 0.36;
    this.maxScale = 2.05;
    this.animFrame = null;

    // Pointer / touch tracking
    this.pointers = new Map();
    this.isDragging = false;
    this.dragMoved = false;
    this.lastMid = null;
    this.lastPinchDist = null;

    // Label cache for fast transforms without DOM thrashing
    this.continentLabels = [];
    this.pathwayLabels = [];
    this.worldGroup = null;
    this.outlineGroup = null;

    this.bindEvents();
  }

  setData({ continents, pathways, tileCompletion, pathwayStatus = new Map(), phaseFilter = 'all', selectedPathwayId = null }) {
    this.continents = continents;
    this.pathways = pathways;
    this.tileCompletion = tileCompletion;
    this.pathwayStatus = pathwayStatus;
    this.phaseFilter = phaseFilter;
    this.selectedPathwayId = selectedPathwayId;
    this.renderWorld();
    this.updateTransform();
  }

  updateProgress(tileCompletion, selectedPathwayId = this.selectedPathwayId) {
    this.tileCompletion = tileCompletion;
    this.selectedPathwayId = selectedPathwayId;
    this.renderWorld();
    this.updateTransform();
  }

  setPhaseFilter(phase) {
    this.phaseFilter = phase;
    this.renderWorld();
    this.updateTransform();
    if (phase === 'all') {
      this.fitAll(true);
    } else {
      this.fitPhase(phase, true);
    }
  }

  setSelectedPathway(pathwayId, fly = true) {
    this.selectedPathwayId = pathwayId;
    this.renderSelectionOutline();
    this.updateLabelClasses();
    if (pathwayId && fly) {
      const pw = this.pathways.find((p) => p.id === pathwayId);
      if (pw && pw.hexes.length) {
        const c = this.getPathwayCenter(pw);
        // Place pathway neatly in the upper 34% of the screen so the bottom drawer doesn't cover it!
        const rect = this.viewport.getBoundingClientRect();
        const targetScale = rect.width < 520 ? 1.16 : 1.32;
        const targetTx = rect.width * 0.5 - c.x * targetScale;
        const targetTy = rect.height * 0.31 - c.y * targetScale;
        this.animateCamera(targetTx, targetTy, targetScale);
      }
    }
  }

  getPathwayCenter(pw) {
    let sx = 0;
    let sy = 0;
    for (const h of pw.hexes) {
      const p = hexToPixel(h.q, h.r);
      sx += p.x;
      sy += p.y;
    }
    return {
      x: sx / Math.max(1, pw.hexes.length),
      y: sy / Math.max(1, pw.hexes.length)
    };
  }

  getContinentCenter(continentId) {
    const pws = this.pathways.filter((p) => p.continentId === continentId);
    if (!pws.length) {
      const cont = this.continents.find((c) => c.id === continentId);
      return cont ? hexToPixel(cont.centerHex.q, cont.centerHex.r) : { x: 0, y: 0 };
    }
    let sx = 0;
    let sy = 0;
    let count = 0;
    for (const pw of pws) {
      for (const h of pw.hexes) {
        const p = hexToPixel(h.q, h.r);
        sx += p.x;
        sy += p.y;
        count++;
      }
    }
    return { x: sx / count, y: sy / count };
  }

  fitAll(animate = false) {
    const rect = this.viewport.getBoundingClientRect();
    const bounds = this.computeBounds(this.pathways);
    this.fitBounds(bounds, rect, animate, 0.88);
  }

  fitPhase(phase, animate = true) {
    const rect = this.viewport.getBoundingClientRect();
    const contIds = new Set(
      this.continents.filter((c) => phase === 'all' || c.phase === phase).map((c) => c.id)
    );
    const matching = this.pathways.filter((p) => contIds.has(p.continentId));
    const bounds = this.computeBounds(matching.length ? matching : this.pathways);
    this.fitBounds(bounds, rect, animate, 0.84);
  }

  computeBounds(pathways) {
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const pw of pathways) {
      for (const h of pw.hexes) {
        const p = hexToPixel(h.q, h.r);
        if (p.x < minX) minX = p.x;
        if (p.x > maxX) maxX = p.x;
        if (p.y < minY) minY = p.y;
        if (p.y > maxY) maxY = p.y;
      }
    }
    if (!isFinite(minX)) return { minX: -200, maxX: 200, minY: -200, maxY: 200 };
    return { minX: minX - 80, maxX: maxX + 80, minY: minY - 90, maxY: maxY + 90 };
  }

  fitBounds(b, rect, animate, fillFactor = 0.88) {
    const bw = Math.max(240, b.maxX - b.minX);
    const bh = Math.max(240, b.maxY - b.minY);
    const usableH = Math.max(240, rect.height - 190);
    const usableW = Math.max(240, rect.width - 28);
    const targetScale = Math.max(
      this.minScale,
      Math.min(1.08, Math.min(usableW / bw, usableH / bh) * fillFactor)
    );
    const cx = (b.minX + b.maxX) / 2;
    const cy = (b.minY + b.maxY) / 2;
    const targetTx = rect.width * 0.5 - cx * targetScale;
    const targetTy = rect.height * 0.51 - cy * targetScale;
    if (animate) {
      this.animateCamera(targetTx, targetTy, targetScale);
    } else {
      this.tx = targetTx;
      this.ty = targetTy;
      this.scale = targetScale;
      this.updateTransform();
    }
  }

  zoomBy(factor) {
    const rect = this.viewport.getBoundingClientRect();
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const nextScale = Math.max(this.minScale, Math.min(this.maxScale, this.scale * factor));
    const ratio = nextScale / this.scale;
    const nextTx = cx - (cx - this.tx) * ratio;
    const nextTy = cy - (cy - this.ty) * ratio;
    this.animateCamera(nextTx, nextTy, nextScale, 200);
  }

  animateCamera(targetTx, targetTy, targetScale, duration = 340) {
    if (this.animFrame) cancelAnimationFrame(this.animFrame);
    const startTx = this.tx;
    const startTy = this.ty;
    const startScale = this.scale;
    const startTime = performance.now();

    const step = (now) => {
      const t = Math.min(1, (now - startTime) / duration);
      const ease = 1 - Math.pow(1 - t, 3);
      this.tx = startTx + (targetTx - startTx) * ease;
      this.ty = startTy + (targetTy - startTy) * ease;
      this.scale = startScale + (targetScale - startScale) * ease;
      this.updateTransform();
      if (t < 1) {
        this.animFrame = requestAnimationFrame(step);
      } else {
        this.animFrame = null;
      }
    };
    this.animFrame = requestAnimationFrame(step);
  }

  renderWorld() {
    this.svg.innerHTML = '';
    this.labelsEl.innerHTML = '';
    this.continentLabels = [];
    this.pathwayLabels = [];

    const g = document.createElementNS(SVG_NS, 'g');
    this.worldGroup = g;
    this.svg.appendChild(g);

    const islandLayer = document.createElementNS(SVG_NS, 'g');
    const hexLayer = document.createElementNS(SVG_NS, 'g');
    const outlineLayer = document.createElementNS(SVG_NS, 'g');
    this.outlineGroup = outlineLayer;
    g.appendChild(islandLayer);
    g.appendChild(hexLayer);
    g.appendChild(outlineLayer);

    // 1. Render organic continent islands (hex footprint + 1-ring coast buffer)
    for (const cont of this.continents) {
      const contPws = this.pathways.filter((p) => p.continentId === cont.id);
      if (!contPws.length) continue;

      const isDimmed = this.phaseFilter !== 'all' && cont.phase !== this.phaseFilter;
      const islandG = document.createElementNS(SVG_NS, 'g');
      islandG.setAttribute('class', `continent-island${isDimmed ? ' dimmed' : ''}`);
      islandG.dataset.continentId = cont.id;

      const paddedSet = new Map();
      for (const pw of contPws) {
        for (const h of pw.hexes) {
          paddedSet.set(`${h.q},${h.r}`, h);
          for (const [dq, dr] of HEX_DIRS) {
            const nq = h.q + dq;
            const nr = h.r + dr;
            paddedSet.set(`${nq},${nr}`, { q: nq, r: nr });
          }
        }
      }

      // Draw outer rounded coast silhouette first, then clean inner fill
      for (const h of paddedSet.values()) {
        const p = hexToPixel(h.q, h.r);
        const poly = document.createElementNS(SVG_NS, 'polygon');
        poly.setAttribute('points', cornersToString(hexCorners(p.x, p.y, HEX_R + 7)));
        poly.setAttribute('fill', cont.islandFill);
        poly.setAttribute('stroke', cont.islandStroke);
        poly.setAttribute('stroke-width', '14');
        poly.setAttribute('stroke-linejoin', 'round');
        islandG.appendChild(poly);
      }

      for (const h of paddedSet.values()) {
        const p = hexToPixel(h.q, h.r);
        const poly = document.createElementNS(SVG_NS, 'polygon');
        poly.setAttribute('points', cornersToString(hexCorners(p.x, p.y, HEX_R + 5)));
        poly.setAttribute('fill', cont.islandFill);
        islandG.appendChild(poly);
      }

      islandLayer.appendChild(islandG);

      // Continent Floating Pill (shown when zoomed out)
      const cc = this.getContinentCenter(cont.id);
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = `map-pill map-pill-continent${isDimmed ? ' dimmed' : ''}`;
      pill.style.background = cont.badgeColor;
      pill.innerHTML = `${cont.phase === 'amufm' ? '<span class="phase-dot" title="Allgemeinmedizin Erweiterung"></span>' : ''}${cont.mapLabel || cont.name}`;
      pill.addEventListener('click', (e) => {
        e.stopPropagation();
        if (this.dragMoved) return;
        const rect = this.viewport.getBoundingClientRect();
        const targetScale = rect.width < 520 ? 1.05 : 1.18;
        this.animateCamera(rect.width * 0.5 - cc.x * targetScale, rect.height * 0.48 - cc.y * targetScale, targetScale);
      });
      this.labelsEl.appendChild(pill);
      this.continentLabels.push({ el: pill, x: cc.x, y: cc.y, continent: cont });
    }

    // 2. Render Pathway Hex Tiles
    for (const pw of this.pathways) {
      const cont = this.continents.find((c) => c.id === pw.continentId);
      const isDimmed = this.phaseFilter !== 'all' && cont && cont.phase !== this.phaseFilter;
      const pwG = document.createElementNS(SVG_NS, 'g');
      pwG.setAttribute('class', `continent-island${isDimmed ? ' dimmed' : ''}`);
      pwG.dataset.pathwayId = pw.id;

      // Determine active (first incomplete) tile
      let foundActive = false;
      const hasAnyProgress = pw.tiles.some((t) => {
        const st = this.tileCompletion.get(t.id);
        return st && (st.completed || st.seen > 0);
      });

      pw.hexes.forEach((h, idx) => {
        const tile = pw.tiles[idx];
        const st = tile ? this.tileCompletion.get(tile.id) : null;
        const completed = Boolean(st && st.completed);
        let isActive = false;
        if (!completed && !foundActive && hasAnyProgress) {
          isActive = true;
          foundActive = true;
        }

        const p = hexToPixel(h.q, h.r);
        const poly = document.createElementNS(SVG_NS, 'polygon');
        poly.setAttribute('points', cornersToString(hexCorners(p.x, p.y, HEX_R - 1.5)));
        poly.setAttribute('class', 'hex-cell');

        if (completed) {
          poly.setAttribute('fill', pw.accent);
          poly.setAttribute('stroke', 'rgba(255,255,255,0.8)');
          poly.setAttribute('stroke-width', '2');
        } else if (isActive) {
          poly.setAttribute('fill', 'rgba(255,255,255,0.75)');
          poly.setAttribute('stroke', pw.accent);
          poly.setAttribute('stroke-width', '3.2');
        } else {
          poly.setAttribute('fill', 'rgba(255,255,255,0.45)');
          poly.setAttribute('stroke', 'rgba(1,32,52,0.18)');
          poly.setAttribute('stroke-width', '1.6');
        }

        poly.addEventListener('click', (e) => {
          e.stopPropagation();
          if (this.dragMoved) return;
          this.onSelectPathway(pw.id);
        });
        pwG.appendChild(poly);

        if (completed) {
          const check = document.createElementNS(SVG_NS, 'path');
          check.setAttribute('d', `M ${p.x - 7} ${p.y + 1} L ${p.x - 2} ${p.y + 6} L ${p.x + 8} ${p.y - 6}`);
          check.setAttribute('fill', 'none');
          check.setAttribute('stroke', 'rgba(0,0,0,0.42)');
          check.setAttribute('stroke-width', '3.2');
          check.setAttribute('stroke-linecap', 'round');
          check.setAttribute('stroke-linejoin', 'round');
          check.setAttribute('pointer-events', 'none');
          pwG.appendChild(check);
        }
      });

      // If pathway has progress (or 100% mastered gold glow!), draw perimeter border
      const pwStat = this.pathwayStatus.get(pw.id) || { dueCount: 0, mastered: false };
      if (hasAnyProgress || pwStat.mastered) {
        const edgePath = this.computeClusterPerimeterPath(pw.hexes, HEX_R + 2.5);
        const ring = document.createElementNS(SVG_NS, 'path');
        ring.setAttribute('d', edgePath);
        ring.setAttribute('class', 'pathway-active-ring');
        ring.setAttribute('stroke', pwStat.mastered ? '#F2B830' : pw.accent);
        ring.setAttribute('stroke-width', pwStat.mastered ? '3.4' : '2.2');
        ring.setAttribute('opacity', pwStat.mastered ? '0.95' : '0.72');
        pwG.appendChild(ring);
      }

      hexLayer.appendChild(pwG);

      // Pathway Floating Pill (shown when zoomed in) with Due Shield & Mastery Crown indicators!
      const pc = this.getPathwayCenter(pw);
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = `map-pill map-pill-pathway${isDimmed ? ' dimmed' : ''}`;
      pill.style.background = pw.accent;
      pill.dataset.pathwayId = pw.id;
      const dueBadge = pwStat.dueCount > 0 ? `<span class="map-due-pill" title="${pwStat.dueCount} fällige Memory Shields">🛡${pwStat.dueCount}</span>` : '';
      const rightBadge = pwStat.mastered
        ? '<span class="map-mastered-crown" title="Modul gemeistert!">👑</span>'
        : pw.isPilot
          ? '<span class="pilot-badge" title="Voll ausgearbeitetes Pilot-Modul">★</span>'
          : '';
      pill.innerHTML = `${dueBadge}${pw.title}${rightBadge}`;
      pill.addEventListener('click', (e) => {
        e.stopPropagation();
        if (this.dragMoved) return;
        this.onSelectPathway(pw.id);
      });
      this.labelsEl.appendChild(pill);
      this.pathwayLabels.push({ el: pill, x: pc.x, y: pc.y + 18, pathway: pw, dimmed: isDimmed });
    }

    this.renderSelectionOutline();
    this.updateLabelClasses();
  }

  /**
   * Computes exact outer hex perimeter segments (edges not shared by two hexes in the cluster)
   */
  computeClusterPerimeterPath(hexes, radius = HEX_R + 2.5) {
    const set = new Set(hexes.map((h) => `${h.q},${h.r}`));
    // Edge i of pointy-top hex (from corner i to corner (i+1)%6) faces a specific neighbor:
    // Corner angles: 0:-30°, 1:30°, 2:90°, 3:150°, 4:210°, 5:270°
    // Edge 0 (c0->c1) faces angle 0°   -> dir (+1, 0)
    // Edge 1 (c1->c2) faces angle 60°  -> dir (0, +1)
    // Edge 2 (c2->c3) faces angle 120° -> dir (-1, +1)
    // Edge 3 (c3->c4) faces angle 180° -> dir (-1, 0)
    // Edge 4 (c4->c5) faces angle 240° -> dir (0, -1)
    // Edge 5 (c5->c0) faces angle 300° -> dir (+1, -1)
    const edgeDirs = [
      [1, 0],
      [0, 1],
      [-1, 1],
      [-1, 0],
      [0, -1],
      [1, -1]
    ];

    const cmds = [];
    for (const h of hexes) {
      const p = hexToPixel(h.q, h.r);
      const corners = hexCorners(p.x, p.y, radius);
      for (let i = 0; i < 6; i++) {
        const [dq, dr] = edgeDirs[i];
        if (!set.has(`${h.q + dq},${h.r + dr}`)) {
          const a = corners[i];
          const b = corners[(i + 1) % 6];
          cmds.push(`M ${a.x.toFixed(1)} ${a.y.toFixed(1)} L ${b.x.toFixed(1)} ${b.y.toFixed(1)}`);
        }
      }
    }
    return cmds.join(' ');
  }

  renderSelectionOutline() {
    if (!this.outlineGroup) return;
    this.outlineGroup.innerHTML = '';
    if (!this.selectedPathwayId) return;
    const pw = this.pathways.find((p) => p.id === this.selectedPathwayId);
    if (!pw || !pw.hexes.length) return;
    const d = this.computeClusterPerimeterPath(pw.hexes, HEX_R + 3);
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', d);
    path.setAttribute('class', 'pathway-outline');
    this.outlineGroup.appendChild(path);
  }

  updateLabelClasses() {
    for (const item of this.pathwayLabels) {
      item.el.classList.toggle('selected', item.pathway.id === this.selectedPathwayId);
    }
  }

  updateTransform() {
    if (this.worldGroup) {
      this.worldGroup.setAttribute('transform', `translate(${this.tx.toFixed(1)}, ${this.ty.toFixed(1)}) scale(${this.scale.toFixed(4)})`);
    }

    // Guarantee zero accidental scroll offset on overlay container
    if (this.labelsEl.scrollLeft !== 0) this.labelsEl.scrollLeft = 0;
    if (this.labelsEl.scrollTop !== 0) this.labelsEl.scrollTop = 0;

    const showPathways = this.scale >= 0.85 || Boolean(this.selectedPathwayId);
    const rect = this.viewport.getBoundingClientRect();
    const pad = 140;

    for (const cl of this.continentLabels) {
      const sx = cl.x * this.scale + this.tx;
      const sy = cl.y * this.scale + this.ty;
      const inView = sx > -pad && sx < rect.width + pad && sy > -pad && sy < rect.height + pad;
      cl.el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -50%)`;
      const dimmed = this.phaseFilter !== 'all' && cl.continent.phase !== this.phaseFilter;
      const visible = !showPathways && inView;
      cl.el.style.opacity = visible ? (dimmed ? '0.2' : '1') : '0';
      cl.el.style.visibility = visible ? 'visible' : 'hidden';
      cl.el.style.pointerEvents = visible && !dimmed ? 'auto' : 'none';
    }

    for (const pl of this.pathwayLabels) {
      const sx = pl.x * this.scale + this.tx;
      const sy = pl.y * this.scale + this.ty;
      const inView = sx > -pad && sx < rect.width + pad && sy > -pad && sy < rect.height + pad;
      pl.el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -50%)`;
      const visible = showPathways && !pl.dimmed && inView;
      pl.el.style.opacity = visible ? '1' : '0';
      pl.el.style.visibility = visible ? 'visible' : 'hidden';
      pl.el.style.pointerEvents = visible ? 'auto' : 'none';
    }
  }

  bindEvents() {
    const vp = this.viewport;

    vp.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.map-pill')) return;
      if (this.animFrame) {
        cancelAnimationFrame(this.animFrame);
        this.animFrame = null;
      }
      vp.setPointerCapture(e.pointerId);
      this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      this.isDragging = true;
      this.dragMoved = false;
      vp.classList.add('dragging');
      this.syncGestureBaseline();
    });

    vp.addEventListener('pointermove', (e) => {
      if (!this.pointers.has(e.pointerId)) return;
      const prev = this.pointers.get(e.pointerId);
      const dxSingle = e.clientX - prev.x;
      const dySingle = e.clientY - prev.y;
      if (Math.hypot(dxSingle, dySingle) > 4) this.dragMoved = true;
      this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (this.pointers.size === 1) {
        this.tx += dxSingle;
        this.ty += dySingle;
        this.updateTransform();
      } else if (this.pointers.size === 2) {
        const pts = Array.from(this.pointers.values());
        const mid = { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 };
        const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
        if (this.lastPinchDist && this.lastMid) {
          const factor = dist / this.lastPinchDist;
          const nextScale = Math.max(this.minScale, Math.min(this.maxScale, this.scale * factor));
          const ratio = nextScale / this.scale;
          this.tx = mid.x - (this.lastMid.x - this.tx) * ratio;
          this.ty = mid.y - (this.lastMid.y - this.ty) * ratio;
          this.scale = nextScale;
          this.updateTransform();
        }
        this.lastMid = mid;
        this.lastPinchDist = dist;
      }
    });

    const release = (e) => {
      this.pointers.delete(e.pointerId);
      if (this.pointers.size === 0) {
        this.isDragging = false;
        vp.classList.remove('dragging');
        setTimeout(() => { this.dragMoved = false; }, 60);
      }
      this.syncGestureBaseline();
    };

    vp.addEventListener('pointerup', release);
    vp.addEventListener('pointercancel', release);

    vp.addEventListener('wheel', (e) => {
      e.preventDefault();
      if (this.animFrame) {
        cancelAnimationFrame(this.animFrame);
        this.animFrame = null;
      }
      const rect = vp.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const zoomFactor = e.deltaY < 0 ? 1.12 : 0.89;
      const nextScale = Math.max(this.minScale, Math.min(this.maxScale, this.scale * zoomFactor));
      const ratio = nextScale / this.scale;
      this.tx = mx - (mx - this.tx) * ratio;
      this.ty = my - (my - this.ty) * ratio;
      this.scale = nextScale;
      this.updateTransform();
    }, { passive: false });

    window.addEventListener('resize', () => this.updateTransform());
  }

  syncGestureBaseline() {
    if (this.pointers.size === 2) {
      const pts = Array.from(this.pointers.values());
      this.lastMid = { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 };
      this.lastPinchDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
    } else {
      this.lastMid = null;
      this.lastPinchDist = null;
    }
  }
}
