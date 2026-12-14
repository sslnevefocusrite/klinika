/**
 * Kinnu-Style Origami-Peaked Pathway Bottom Drawer
 * Features:
 *  - Signature triangular peak + floating origami SVG medical emblem
 *  - 3-column stats bar (Tiles | Progress Ring | Learned Time)
 *  - Coral-orange "Weiterlernen / Pfad starten" CTA + ÖÄK-Rasterzeugnis Competency Card
 *  - Expandable Tile Accordion Cards with 5-dot mastery rings, "Lesen", "Üben", and "Kachel ignorieren" modal
 */

import { getOrigamiEmblemSVG } from '../data/continents.js';
import { getSubtopicMasteryDots } from '../core/fsrs.js';
import { formatDuration } from '../core/storage.js';

export function renderPathwayDrawer({
  rootEl,
  pathway,
  continent,
  cards,
  state,
  onClose,
  onStartPathway,
  onOpenLesson,
  onStartTileSession,
  onToggleIgnoreTile,
  onToggleFavorite,
  onAddTileClick
}) {
  const ignoredSet = new Set(state.ignoredTiles);
  const isFav = state.favoritePathways.includes(pathway.id);
  const pwCards = cards.filter((c) => c.pathwayId === pathway.id);
  const seenCards = pwCards.filter((c) => state.progress[c.id] && state.progress[c.id].reps > 0);
  const progressPct = pwCards.length ? Math.round((seenCards.length / pwCards.length) * 100) : 0;
  const estLearnedSeconds = seenCards.reduce((acc, c) => acc + ((state.progress[c.id]?.reps || 0) * 35), 0);

  // Circular progress ring SVG math
  const r = 18;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - progressPct / 100);

  let expanded = false;
  const openTileIds = new Set();

  function render() {
    rootEl.classList.remove('hidden');
    rootEl.innerHTML = `
      <div class="drawer-backdrop" id="drawer-backdrop"></div>
      <section class="pathway-sheet ${expanded ? 'expanded' : ''}" id="pathway-sheet" role="dialog" aria-label="${pathway.title}">
        <div class="sheet-peak-wrap" id="sheet-peak-toggle" title="Aufklappen / Zuklappen">
          <svg class="sheet-peak-svg" viewBox="0 0 400 45" preserveAspectRatio="none">
            <path d="M0,45 L0,32 L200,2 L400,32 L400,45 Z" fill="${pathway.accent}"/>
          </svg>
          <div class="sheet-origami-emblem">${getOrigamiEmblemSVG(pathway.emblem)}</div>
          <button class="sheet-fav-btn" id="drawer-fav-btn" aria-label="Favorit umschalten" title="Favorit">
            <svg viewBox="0 0 24 24" width="19" height="19" fill="${isFav ? '#F2B830' : 'none'}" stroke="${isFav ? '#F2B830' : '#FFFFFF'}" stroke-width="2.2">
              <path d="M12 20.4l-1.35-1.23C5.4 14.42 2 11.34 2 7.6 2 4.55 4.42 2.2 7.5 2.2c1.74 0 3.41.81 4.5 2.09C13.09 3.01 14.76 2.2 16.5 2.2 19.58 2.2 22 4.55 22 7.6c0 3.74-3.4 6.82-8.65 11.58L12 20.4z"/>
            </svg>
          </button>
          <button class="sheet-close-btn" id="drawer-close-btn" aria-label="Schließen">✕</button>
        </div>

        <div class="sheet-body" style="background:${pathway.accent}">
          <div class="sheet-header">
            <span class="sheet-phase-chip">${continent ? `${continent.name} · ${continent.phaseLabel}` : 'Modul'}</span>
            <h2 class="sheet-title">${pathway.title}</h2>
            <p class="sheet-desc">${pathway.subtitle}</p>
          </div>

          <div class="pathway-stats-bar">
            <div class="pathway-stat-col">
              <div class="pathway-stat-val">${pathway.tiles.length}</div>
              <div class="pathway-stat-lbl">Kacheln</div>
            </div>
            <div class="pathway-stat-col">
              <svg width="44" height="44" viewBox="0 0 44 44">
                <circle cx="22" cy="22" r="${r}" fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="4.5"/>
                <circle cx="22" cy="22" r="${r}" fill="none" stroke="#FFFFFF" stroke-width="4.5"
                  stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"
                  stroke-linecap="round" transform="rotate(-90 22 22)"/>
                <text x="22" y="25.5" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-weight="900">${progressPct}%</text>
              </svg>
              <div class="pathway-stat-lbl">Fortschritt</div>
            </div>
            <div class="pathway-stat-col">
              <div class="pathway-stat-val">${formatDuration(estLearnedSeconds)}</div>
              <div class="pathway-stat-lbl">Gelernt</div>
            </div>
          </div>

          <div class="drawer-white-card">
            <button class="btn-coral-full" id="drawer-start-btn">
              <span>✨</span>
              <span>${seenCards.length > 0 ? 'Weiterlernen' : 'Pfad starten'}</span>
            </button>

            <div class="competency-row">
              <div style="width:36px;height:36px;border-radius:10px;background:${pathway.accent}20;color:${pathway.accent};display:flex;align-items:center;justify-content:center;flex-shrink:0;font-weight:900;font-size:16px;">ÖÄK</div>
              <div>
                <h4 class="competency-title">${pathway.rasterRef || 'Rasterzeugnis Basisausbildung'}</h4>
                <p class="competency-text">${pathway.competencyGoal || 'Klinische Entscheidungskompetenz nach österreichischem Ausbildungsstandard.'}</p>
              </div>
            </div>
          </div>

          <div id="drawer-tiles-list">
            ${pathway.tiles.map((tile, idx) => renderTileAccordion(tile, idx, pathway, cards, state, ignoredSet, openTileIds)).join('')}
          </div>

          <button class="modal-btn-outline" id="drawer-add-tile-btn" style="margin-top:8px;border-color:rgba(255,255,255,0.45);color:#FFFFFF;background:rgba(0,0,0,0.16);">
            + Eigene Kachel oder Frage zu diesem Modul hinzufügen
          </button>
        </div>
      </section>
    `;

    rootEl.querySelector('#drawer-backdrop').addEventListener('click', onClose);
    rootEl.querySelector('#drawer-close-btn').addEventListener('click', onClose);
    rootEl.querySelector('#sheet-peak-toggle').addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      expanded = !expanded;
      rootEl.querySelector('#pathway-sheet').classList.toggle('expanded', expanded);
    });
    rootEl.querySelector('#drawer-fav-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      onToggleFavorite(pathway.id);
    });
    rootEl.querySelector('#drawer-start-btn').addEventListener('click', () => onStartPathway(pathway.id));
    rootEl.querySelector('#drawer-add-tile-btn').addEventListener('click', () => onAddTileClick(pathway.id));

    // Expand sheet automatically when scrolling tile list
    const sheetBody = rootEl.querySelector('.sheet-body');
    sheetBody.addEventListener('scroll', () => {
      if (!expanded && sheetBody.scrollTop > 22) {
        expanded = true;
        rootEl.querySelector('#pathway-sheet').classList.add('expanded');
      }
    });

    // Tile toggles and buttons
    rootEl.querySelectorAll('.tile-card-head').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tid = btn.dataset.tileId;
        if (openTileIds.has(tid)) openTileIds.delete(tid);
        else {
          openTileIds.add(tid);
          expanded = true;
        }
        render();
      });
    });

    rootEl.querySelectorAll('.btn-open-lesson').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        onOpenLesson(pathway.id, btn.dataset.tileId, btn.dataset.sectionId || null);
      });
    });

    rootEl.querySelectorAll('.btn-practice-tile').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        onStartTileSession(pathway.id, btn.dataset.tileId);
      });
    });

    rootEl.querySelectorAll('.btn-tile-options').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const tid = btn.dataset.tileId;
        const tile = pathway.tiles.find((t) => t.id === tid);
        openTileOptionsModal(tile, ignoredSet.has(tid), () => {
          onToggleIgnoreTile(tid);
        });
      });
    });
  }

  render();
}

function renderTileAccordion(tile, idx, pathway, cards, state, ignoredSet, openTileIds) {
  const tileCards = cards.filter((c) => c.tileId === tile.id);
  const seen = tileCards.filter((c) => state.progress[c.id] && state.progress[c.id].reps > 0).length;
  const completed = tileCards.length > 0 && seen >= tileCards.length;
  const isOpen = openTileIds.has(tile.id);
  const isIgnored = ignoredSet.has(tile.id);

  const hexSvg = completed
    ? `<svg class="tile-hex-icon" viewBox="0 0 32 32"><polygon points="16,2 28,9 28,23 16,30 4,23 4,9" fill="${pathway.accent}"/><path d="M11 16.5l3.5 3.5 7-7.5" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    : `<svg class="tile-hex-icon" viewBox="0 0 32 32"><polygon points="16,3 27,9.5 27,22.5 16,29 5,22.5 5,9.5" fill="none" stroke="${pathway.accent}" stroke-width="2.8"/></svg>`;

  const sections = tile.lesson?.sections || [];

  return `
    <article class="tile-card ${isOpen ? 'open' : ''} ${isIgnored ? 'ignored' : ''}">
      <button type="button" class="tile-card-head" data-tile-id="${tile.id}">
        ${hexSvg}
        <div class="tile-head-text">
          <div class="tile-head-title">${idx + 1}. ${tile.title}</div>
          <div class="tile-head-meta">
            ${isIgnored ? 'Ignoriert · ' : ''}${seen}/${tileCards.length} Karten · ${sections.length} Kapitel${tile.hasClinicalImage ? ' · Befundbild' : ''}${tile.hasSvgFigure ? ' · Interaktive Figure' : ''}
          </div>
        </div>
        <svg class="tile-chevron" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </button>

      ${isOpen ? `
        <div class="tile-card-body">
          ${sections.map((sec) => {
            const secCardIds = tileCards.filter((c) => !c.sectionId || c.sectionId === sec.id).map((c) => c.id);
            const dots = getSubtopicMasteryDots(secCardIds.length ? secCardIds : tileCards.map((c) => c.id), state.progress);
            return `
              <div class="subtopic-row btn-open-lesson" data-tile-id="${tile.id}" data-section-id="${sec.id}">
                <span class="subtopic-name">${sec.heading} &rsaquo;</span>
                <span class="mastery-dots" style="color:${pathway.accent}" aria-label="Beherrschung ${dots} von 5">
                  ${[0, 1, 2, 3, 4].map((d) => `<span class="mastery-dot ${d < dots ? 'filled' : ''}"></span>`).join('')}
                </span>
              </div>
            `;
          }).join('')}

          <div class="tile-actions-row">
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="tile-mini-btn primary btn-open-lesson" data-tile-id="${tile.id}" style="background:${pathway.accent}">
                📖 Lesen &amp; Figures
              </button>
              <button type="button" class="tile-mini-btn subtle btn-practice-tile" data-tile-id="${tile.id}">
                ⚡ Nur Kachel üben
              </button>
            </div>
            <button type="button" class="tile-mini-btn subtle btn-tile-options" data-tile-id="${tile.id}">
              ⚙ Optionen
            </button>
          </div>
        </div>
      ` : ''}
    </article>
  `;
}

function openTileOptionsModal(tile, isIgnored, onToggle) {
  const modalRoot = document.getElementById('modal-root');
  modalRoot.classList.remove('hidden');
  modalRoot.innerHTML = `
    <div class="modal-card">
      <div style="font-size:13px;font-weight:800;color:#6B7280;">Optionen</div>
      <h3 style="margin-top:4px;">${tile.title}</h3>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:14px;text-align:left;padding:14px 4px 20px;">
        <div>
          <div style="font-weight:900;font-size:15px;">Diese Kachel ignorieren</div>
          <div style="font-size:12.5px;color:#6B7280;font-weight:600;margin-top:3px;">
            Inhalte und Memory Shields dieser Kachel erscheinen nicht mehr in deinen Lernsessions.
          </div>
        </div>
        <label class="switch">
          <input type="checkbox" id="tile-ignore-toggle" ${isIgnored ? 'checked' : ''} />
          <span class="switch-slider"></span>
        </label>
      </div>
      <button class="btn-coral-full" id="tile-opt-done">Fertig</button>
    </div>
  `;
  modalRoot.querySelector('#tile-ignore-toggle').addEventListener('change', onToggle);
  modalRoot.querySelector('#tile-opt-done').addEventListener('click', () => {
    modalRoot.classList.add('hidden');
  });
  modalRoot.addEventListener('click', (e) => {
    if (e.target === modalRoot) modalRoot.classList.add('hidden');
  }, { once: true });
}
