/**
 * Knowledge Bank v2.0:
 *  - Tab 1: Kinnu Übersicht (Safe bars, At Risk ring matrix, Currently Learning, Memory Prediction, Stats & Calendar)
 *  - Tab 2: Klinik-Nachschlagewerk (Gelernte Kapitel, AT-Medikamente, SVG-Algorithmen, Befund-Atlas, Red Flags)
 */

import { getCardMemoryStatus, getPathwayMemoryPrediction } from '../core/fsrs.js';
import { formatDuration, getTodayKey } from '../core/storage.js';
import { getOrigamiEmblemSVG } from '../data/continents.js';
import { AUSTRIAN_DRUGS } from '../data/drugGlossary.js';
import { CLINICAL_FIGURES, mountInteractiveFigure } from '../figures/clinicalFigures.js';
import { openDrugPopoverModal } from './lessonReader.js';

export function renderKnowledgeBank({
  rootEl,
  pathways,
  cards,
  state,
  onClose,
  onStartStrengthen,
  onOpenPathway,
  onOpenLesson,
  onOpenLightbox,
  onRestoreIgnoredCard,
  onUpdateProfile,
  onOpenStudioBackup
}) {
  rootEl.classList.remove('hidden');
  rootEl.classList.add('fullscreen');

  let activeMode = 'overview'; // 'overview' | 'library'
  let libFilter = 'learned'; // 'learned' | 'drugs' | 'figures' | 'atlas' | 'redflags'
  let libQuery = '';
  let calMonthOffset = 0;
  let showAllPathways = false;
  let showIgnored = false;

  function render() {
    const now = Date.now();
    const pwMap = new Map(pathways.map((p) => [p.id, p]));
    const learnedSet = new Set(state.learnedSections || []);

    const safeCards = [];
    const riskCards = [];
    const ignoredCards = [];

    for (const c of cards) {
      const st = state.progress[c.id];
      const status = getCardMemoryStatus(st, now);
      if (status === 'safe') safeCards.push(c);
      else if (status === 'risk') riskCards.push(c);
      else if (status === 'ignored') ignoredCards.push(c);
    }

    const riskGroups = new Map();
    for (const c of riskCards) {
      if (!riskGroups.has(c.tileId)) {
        const pw = pwMap.get(c.pathwayId);
        riskGroups.set(c.tileId, { pathwayId: c.pathwayId, accent: pw?.accent || '#EF542B', count: 0 });
      }
      riskGroups.get(c.tileId).count++;
    }

    const startedPathways = pathways
      .map((pw) => {
        const pwCards = cards.filter((c) => c.pathwayId === pw.id);
        const seen = pwCards.filter((c) => state.progress[c.id] && state.progress[c.id].reps > 0).length;
        const pct = pwCards.length ? Math.round((seen / pwCards.length) * 100) : 0;
        const pred = getPathwayMemoryPrediction(pwCards.map((c) => c.id), state.progress, now);
        return { pw, pwCards, seen, pct, pred };
      })
      .sort((a, b) => b.seen - a.seen || (b.pw.isPilot ? 1 : 0) - (a.pw.isPilot ? 1 : 0));

    const visibleLearning = showAllPathways ? startedPathways : startedPathways.slice(0, 4);

    let examDaysLeft = null;
    if (state.profile.targetExamDate) {
      const diff = new Date(state.profile.targetExamDate).getTime() - now;
      examDaysLeft = Math.max(0, Math.ceil(diff / 86400000));
    }

    const calRef = new Date();
    calRef.setDate(1);
    calRef.setMonth(calRef.getMonth() + calMonthOffset);
    const calYear = calRef.getFullYear();
    const calMonth = calRef.getMonth();
    const monthLabel = calRef.toLocaleDateString('de-AT', { month: 'short', year: 'numeric' });
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
    const firstWeekday = (new Date(calYear, calMonth, 1).getDay() + 6) % 7;
    const todayKey = getTodayKey();
    let stampsInMonth = 0;

    const calCells = [];
    for (let b = 0; b < firstWeekday; b++) calCells.push('<div style="aspect-ratio:1;"></div>');
    for (let d = 1; d <= daysInMonth; d++) {
      const key = `${calYear}-${String(calMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const log = state.stats.dailyLog[key];
      const stamped = Boolean(log && log.stamped);
      if (stamped) stampsInMonth++;
      const isToday = key === todayKey;
      const crownIcon = log?.crown === 'diamond' ? '💎' : log?.crown === 'gold' ? '👑' : stamped ? '✓' : '';
      calCells.push(`
        <div class="cal-cell ${isToday ? 'today' : ''}">
          <span>${d}</span>
          <span class="cal-stamp-dot ${stamped ? 'stamped' : ''}">${crownIcon}</span>
        </div>
      `);
    }

    const totalCrowns = (state.stats.goldCrowns || 0) + (state.stats.diamondCrowns || 0);

    rootEl.innerHTML = `
      <div class="kb-shell">
        <header class="kb-hero">
          <div class="kb-hero-top">
            <button class="kb-icon-btn" id="kb-settings-btn" aria-label="Einstellungen">⚙</button>
            <div style="width:54px;height:54px;margin-top:-4px;">${getOrigamiEmblemSVG('shield')}</div>
            <button class="kb-icon-btn" id="kb-close-btn" aria-label="Schließen">✕</button>
          </div>

          <button class="kb-name-pill" id="kb-edit-name-btn" title="Name &amp; Zieldatum ändern">
            <span>${state.profile.name}</span>
            <span style="font-size:15px;opacity:0.85;">✎</span>
          </button>

          <div class="kb-hero-metrics">
            <div class="kb-hero-metric">
              <div class="kb-metric-val">🔥 ${state.stats.currentStreak}</div>
              <div class="kb-metric-lbl">Tage-Serie</div>
            </div>
            <div class="kb-hero-metric">
              <div class="kb-metric-val">${formatDuration(state.stats.totalSeconds)}</div>
              <div class="kb-metric-lbl">Lernzeit</div>
            </div>
            <div class="kb-hero-metric">
              <div class="kb-metric-val">👑 ${totalCrowns}</div>
              <div class="kb-metric-lbl">Kronen</div>
            </div>
          </div>
        </header>

        <div class="kb-content">
          <!-- Mode Switch: Übersicht vs. Nachschlagewerk -->
          <div class="kb-mode-switch" role="tablist">
            <button class="kb-mode-btn ${activeMode === 'overview' ? 'active' : ''}" data-kb-mode="overview">📊 Übersicht &amp; Stats</button>
            <button class="kb-mode-btn ${activeMode === 'library' ? 'active' : ''}" data-kb-mode="library">📚 Nachschlagewerk</button>
          </div>

          ${activeMode === 'overview' ? `
            ${examDaysLeft !== null ? `
              <div class="kb-black-card" style="padding:14px 16px;display:flex;align-items:center;justify-content:space-between;gap:12px;">
                <div>
                  <div style="font-size:11.5px;font-weight:800;color:#9CA3AF;text-transform:uppercase;">Ausbildungsziel</div>
                  <div style="font-size:16px;font-weight:900;color:#FFFFFF;">${state.profile.targetExamTitle}</div>
                </div>
                <div style="text-align:right;">
                  <div class="mono" style="font-size:20px;font-weight:900;color:var(--coral);">${examDaysLeft} Tage</div>
                  <div style="font-size:11px;font-weight:700;color:#9CA3AF;">${state.profile.targetExamDate}</div>
                </div>
              </div>
            ` : ''}

            <section class="kb-black-card">
              <div class="kb-card-head">
                <h2 class="kb-card-title">Knowledge<br/>Bank</h2>
                <span style="font-size:12px;font-weight:800;color:#9CA3AF;">${learnedSet.size} Kapitel · ${safeCards.length + riskCards.length}/${cards.length} aktiv</span>
              </div>

              <div class="kb-subhead">Sicher (${safeCards.length})</div>
              <div class="safe-bars-grid">${renderSafeCapsules(safeCards, pwMap)}</div>

              <div class="kb-subhead">Vergessensrisiko (${riskCards.length})</div>
              <div class="risk-rings-wrap">${renderRiskRings(riskGroups)}</div>

              <button class="btn-coral-full" id="kb-strengthen-btn">
                <span>🛡</span>
                <span>${riskCards.length > 0 ? `Auffrischen (${riskCards.length} fällig)` : 'Wissen auffrischen'}</span>
              </button>

              <div class="kb-subhead" style="margin-top:20px;">Aktuell am Lernen</div>
              ${visibleLearning.map(({ pw, pwCards, pct }) => `
                <div class="learning-row-card" data-open-pw="${pw.id}">
                  <div class="learning-row-top">
                    <span>${pw.title} &rsaquo;</span>
                    <span class="mono" style="color:${pct === 100 ? '#22C55E' : '#A6ABB8'}">${pct}%</span>
                  </div>
                  <div class="learning-hex-strip">
                    ${pw.tiles.map((t) => {
                      const tc = pwCards.filter((c) => c.tileId === t.id);
                      const tSeen = tc.filter((c) => state.progress[c.id] && state.progress[c.id].reps > 0).length;
                      const done = tc.length > 0 && tSeen >= tc.length;
                      const partial = tSeen > 0 && !done;
                      return `
                        <svg width="22" height="24" viewBox="0 0 24 26">
                          <polygon points="12,1 22,7 22,19 12,25 2,19 2,7"
                            fill="${done ? pw.accent : 'rgba(255,255,255,0.08)'}"
                            stroke="${partial ? pw.accent : 'none'}" stroke-width="${partial ? '2.2' : '0'}"/>
                          ${done ? '<path d="M8 13l3 3 5.5-6" fill="none" stroke="#111" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' : ''}
                        </svg>
                      `;
                    }).join('')}
                  </div>
                </div>
              `).join('')}

              <button class="modal-btn-outline" id="kb-toggle-all-pw" style="margin-top:4px;border-color:rgba(255,255,255,0.14);color:#E5E7EB;background:#1A1C22;">
                ${showAllPathways ? 'Weniger anzeigen' : `Alle ${pathways.length} Module anzeigen`}
              </button>

              ${ignoredCards.length > 0 ? `
                <button class="modal-btn-outline" id="kb-toggle-ignored" style="margin-top:4px;margin-bottom:0;border-color:rgba(255,255,255,0.14);color:#F59E0B;background:#121318;">
                  ${showIgnored ? 'Ignorierte Karten ausblenden' : `👁 Ignorierte Karten verwalten (${ignoredCards.length})`}
                </button>
                ${showIgnored ? `
                  <div style="margin-top:10px;">
                    ${ignoredCards.map((c) => `
                      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 10px;border-radius:10px;background:#1A1C22;margin-bottom:6px;font-size:12.5px;">
                        <span style="flex:1;color:#D1D5DB;">${c.prompt.replace(/\{\{(.+?)\}\}/g, '$1').slice(0, 90)}</span>
                        <button data-restore-card="${c.id}" style="padding:4px 10px;border-radius:999px;background:var(--coral);color:#FFF;font-size:11px;font-weight:900;">Reaktivieren</button>
                      </div>
                    `).join('')}
                  </div>
                ` : ''}
              ` : ''}
            </section>

            <section class="kb-black-card">
              <div class="kb-card-head">
                <h2 class="kb-card-title">Memory<br/>Prediction</h2>
                <span style="font-size:24px;">🧠</span>
              </div>
              <p style="margin:0 0 12px;font-size:13.5px;color:#9CA3AF;font-weight:600;">
                FSRS-4.5 prognostiziert, wie lange du die gelernten klinischen Fakten je Modul sicher abrufen kannst.
              </p>

              ${startedPathways.slice(0, 6).map(({ pw, pct, pred }) => `
                <div class="prediction-item" data-open-pw="${pw.id}" style="cursor:pointer;">
                  <div class="prediction-top">
                    <div class="prediction-emblem" style="background:${pw.accent}28;border:1.5px solid ${pw.accent};">
                      <span style="font-size:13px;font-weight:900;color:${pw.accent};">${pw.title.slice(0, 2).toUpperCase()}</span>
                    </div>
                    <div style="flex:1;min-width:0;">
                      <div style="font-size:14.5px;font-weight:900;color:#FFFFFF;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${pw.title}</div>
                      <div style="font-size:12px;font-weight:700;color:#9CA3AF;">
                        ${pred.safeCount + pred.atRiskCount > 0 ? `${pred.safeCount} sicher · ${pred.atRiskCount} fällig · Ø ${pred.label}` : `Noch nicht gestartet (${pct}%)`}
                      </div>
                    </div>
                    <span class="mono" style="font-size:12.5px;font-weight:900;color:${pred.atRiskCount > 0 ? '#EF542B' : '#22C55E'};">${pct}%</span>
                  </div>
                  <div class="prediction-track">
                    <div class="prediction-fill" style="width:${pred.percent}%;background:${pw.accent};"></div>
                    ${pred.safeCount + pred.atRiskCount > 0 ? `
                      <div class="prediction-shield-marker" style="left:${Math.max(5, pred.percent)}%;">
                        <svg viewBox="0 0 20 22" width="18" height="20">
                          <path d="M10 1L18 4.2V10.5C18 15.6 14.5 19.3 10 21C5.5 19.3 2 15.6 2 10.5V4.2L10 1Z" fill="${pw.accent}" stroke="#000" stroke-width="1.6"/>
                          <path d="M10 6.5v6M7 9.5h6" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
                        </svg>
                      </div>
                    ` : ''}
                  </div>
                  <div class="prediction-scale">
                    <span class="${pred.percent < 18 ? 'risk-label' : ''}">Risiko</span>
                    <span>2W</span><span>1M</span><span>6M</span><span>1J</span><span>5J+</span>
                  </div>
                </div>
              `).join('')}
            </section>

            <section class="kb-black-card">
              <div class="kb-card-head">
                <h2 class="kb-card-title">Lern-<br/>Statistiken</h2>
                <span style="font-size:24px;">📊</span>
              </div>

              <div class="stats-list">
                <div class="stats-row"><span>🔥 Längste Serie</span><span class="stat-num">${state.stats.bestStreak} Tage</span></div>
                <div class="stats-row"><span>🛡 Meiste Shields an einem Tag</span><span class="stat-num">${state.stats.mostShieldsInDay}</span></div>
                <div class="stats-row"><span>⏱ Längste Lernzeit an einem Tag</span><span class="stat-num">${formatDuration(state.stats.mostSecondsInDay)}</span></div>
                <div class="stats-row"><span>🧠 Gesamte Lernzeit</span><span class="stat-num">${formatDuration(state.stats.totalSeconds)}</span></div>
              </div>

              <div class="kb-subhead">Stempel &amp; Kronen</div>
              <div class="stamp-calendar">
                <div class="cal-weekdays">
                  <span style="color:var(--coral);">M</span><span>D</span><span>M</span><span>D</span><span>F</span><span>S</span><span>S</span>
                </div>
                <div class="cal-grid">${calCells.join('')}</div>
                <div class="cal-footer">
                  <div style="display:flex;align-items:center;gap:10px;">
                    <button id="cal-prev" style="padding:4px 9px;border-radius:8px;background:#252832;font-weight:900;">‹</button>
                    <span>${monthLabel}</span>
                    <button id="cal-next" style="padding:4px 9px;border-radius:8px;background:#252832;font-weight:900;" ${calMonthOffset >= 0 ? 'disabled style="opacity:0.35;padding:4px 9px;border-radius:8px;background:#252832;"' : ''}>›</button>
                  </div>
                  <span style="color:var(--coral);">${stampsInMonth} Stempel</span>
                </div>
              </div>
            </section>
          ` : renderLibrarySection(pathways, learnedSet, libFilter, libQuery)}
        </div>
      </div>
    `;

    // Wire common handlers
    rootEl.querySelector('#kb-close-btn').addEventListener('click', () => {
      rootEl.classList.add('hidden');
      rootEl.classList.remove('fullscreen');
      onClose();
    });

    rootEl.querySelectorAll('[data-kb-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeMode = btn.dataset.kbMode;
        render();
      });
    });

    const openProfileEditor = () => {
      const modal = document.getElementById('modal-root');
      modal.classList.remove('hidden');
      modal.innerHTML = `
        <div class="modal-card dark" style="max-width:420px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <h3 style="margin:0;">⚙ Profil &amp; Einstellungen</h3>
            <button id="prof-close" style="color:#9CA3AF;font-size:20px;font-weight:900;">✕</button>
          </div>
          <div class="form-group">
            <label class="form-label">Anzeigename</label>
            <input class="form-input" id="prof-name" value="${state.profile.name}" />
          </div>
          <div class="form-group">
            <label class="form-label">Ausbildungsziel / Prüfung</label>
            <input class="form-input" id="prof-exam-title" value="${state.profile.targetExamTitle || ''}" />
          </div>
          <div class="form-group">
            <label class="form-label">Zieldatum</label>
            <input type="date" class="form-input" id="prof-exam-date" value="${state.profile.targetExamDate || ''}" />
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;padding:6px 0;">
            <span style="font-size:14px;font-weight:800;">Dezente Quiz-Sounds</span>
            <label class="switch">
              <input type="checkbox" id="prof-sound" ${state.profile.soundEnabled ? 'checked' : ''} />
              <span class="switch-slider"></span>
            </label>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;padding:6px 0 16px;">
            <span style="font-size:14px;font-weight:800;">Haptik / Vibration (Android)</span>
            <label class="switch">
              <input type="checkbox" id="prof-haptics" ${state.profile.hapticsEnabled !== false ? 'checked' : ''} />
              <span class="switch-slider"></span>
            </label>
          </div>
          <button class="btn-coral-full" id="prof-save">Speichern</button>
          <button class="modal-btn-outline" id="prof-backup" style="margin-top:10px;margin-bottom:0;">📦 Packs &amp; Backup öffnen</button>
        </div>
      `;
      modal.querySelector('#prof-close').addEventListener('click', () => modal.classList.add('hidden'));
      modal.querySelector('#prof-save').addEventListener('click', () => {
        onUpdateProfile({
          name: modal.querySelector('#prof-name').value.trim() || 'Dr. Michael',
          targetExamTitle: modal.querySelector('#prof-exam-title').value.trim() || 'Basisausbildung',
          targetExamDate: modal.querySelector('#prof-exam-date').value,
          soundEnabled: modal.querySelector('#prof-sound').checked,
          hapticsEnabled: modal.querySelector('#prof-haptics').checked
        });
        modal.classList.add('hidden');
        render();
      });
      modal.querySelector('#prof-backup').addEventListener('click', () => {
        modal.classList.add('hidden');
        rootEl.classList.add('hidden');
        rootEl.classList.remove('fullscreen');
        onOpenStudioBackup();
      });
    };

    rootEl.querySelector('#kb-settings-btn').addEventListener('click', openProfileEditor);
    rootEl.querySelector('#kb-edit-name-btn').addEventListener('click', openProfileEditor);

    if (activeMode === 'overview') {
      rootEl.querySelector('#kb-strengthen-btn').addEventListener('click', () => {
        rootEl.classList.add('hidden');
        rootEl.classList.remove('fullscreen');
        onStartStrengthen();
      });

      rootEl.querySelectorAll('[data-open-pw], [data-risk-pw]').forEach((el) => {
        el.addEventListener('click', () => {
          const pid = el.dataset.openPw || el.dataset.riskPw;
          rootEl.classList.add('hidden');
          rootEl.classList.remove('fullscreen');
          onOpenPathway(pid);
        });
      });

      rootEl.querySelector('#kb-toggle-all-pw').addEventListener('click', () => {
        showAllPathways = !showAllPathways;
        render();
      });

      const ignBtn = rootEl.querySelector('#kb-toggle-ignored');
      if (ignBtn) {
        ignBtn.addEventListener('click', () => {
          showIgnored = !showIgnored;
          render();
        });
      }

      rootEl.querySelectorAll('[data-restore-card]').forEach((btn) => {
        btn.addEventListener('click', () => {
          onRestoreIgnoredCard(btn.dataset.restoreCard);
          render();
        });
      });

      rootEl.querySelector('#cal-prev').addEventListener('click', () => { calMonthOffset -= 1; render(); });
      rootEl.querySelector('#cal-next').addEventListener('click', () => { if (calMonthOffset < 0) { calMonthOffset += 1; render(); } });
    } else {
      // Wire Library Tab
      const qInput = rootEl.querySelector('#lib-search-input');
      qInput.addEventListener('input', () => {
        libQuery = qInput.value;
        const listSlot = rootEl.querySelector('#lib-results-slot');
        listSlot.innerHTML = renderLibraryResults(pathways, learnedSet, libFilter, libQuery);
        wireLibraryResultEvents(listSlot);
      });

      rootEl.querySelectorAll('[data-lib-filter]').forEach((chip) => {
        chip.addEventListener('click', () => {
          libFilter = chip.dataset.libFilter;
          render();
        });
      });

      wireLibraryResultEvents(rootEl.querySelector('#lib-results-slot'));
    }
  }

  function wireLibraryResultEvents(container) {
    if (!container) return;
    container.querySelectorAll('[data-lib-open-sec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [pid, tid, sid] = btn.dataset.libOpenSec.split('|');
        onOpenLesson(pid, tid, sid);
      });
    });
    container.querySelectorAll('[data-lib-drug]').forEach((btn) => {
      btn.addEventListener('click', () => openDrugPopoverModal(btn.dataset.libDrug));
    });
    container.querySelectorAll('[data-lib-fig]').forEach((el) => {
      mountInteractiveFigure(el, el.dataset.libFig);
    });
    container.querySelectorAll('[data-lib-img]').forEach((img) => {
      img.addEventListener('click', () => onOpenLightbox(img.src, img.dataset.caption || img.alt));
    });
  }

  render();
}

function renderLibrarySection(pathways, learnedSet, libFilter, libQuery) {
  return `
    <section class="kb-black-card">
      <div class="kb-card-head" style="margin-bottom:10px;">
        <h2 class="kb-card-title" style="font-size:21px;">Station &amp; Ordi<br/>Nachschlagewerk</h2>
        <span style="font-size:22px;">📚</span>
      </div>
      <div class="form-group" style="margin-bottom:10px;">
        <input type="search" class="form-input" id="lib-search-input" value="${libQuery}" placeholder="Suche: Lasix, STEMI, BGA, Kalium..." />
      </div>

      <div class="lib-filter-row">
        <button class="lib-filter-chip ${libFilter === 'learned' ? 'active' : ''}" data-lib-filter="learned">📖 Gelernte Kapitel</button>
        <button class="lib-filter-chip ${libFilter === 'drugs' ? 'active' : ''}" data-lib-filter="drugs">💊 Medikamente AT</button>
        <button class="lib-filter-chip ${libFilter === 'figures' ? 'active' : ''}" data-lib-filter="figures">🗺 Algorithmen (SVG)</button>
        <button class="lib-filter-chip ${libFilter === 'atlas' ? 'active' : ''}" data-lib-filter="atlas">🩻 EKG/Rö-Atlas</button>
        <button class="lib-filter-chip ${libFilter === 'redflags' ? 'active' : ''}" data-lib-filter="redflags">⚠ Red Flags</button>
      </div>

      <div id="lib-results-slot">
        ${renderLibraryResults(pathways, learnedSet, libFilter, libQuery)}
      </div>
    </section>
  `;
}

function renderLibraryResults(pathways, learnedSet, filter, query) {
  const q = query.trim().toLowerCase();

  if (filter === 'drugs') {
    const list = AUSTRIAN_DRUGS.filter((d) =>
      !q || `${d.name} ${d.brands} ${d.group} ${d.dose} ${d.cave}`.toLowerCase().includes(q)
    );
    if (!list.length) return emptyLib('Kein Medikament gefunden.');
    return list.map((d) => `
      <button class="search-result-item" data-lib-drug="${d.id}">
        <div style="min-width:0;">
          <div style="font-size:14.5px;font-weight:900;color:#FFFFFF;">💊 ${d.name}</div>
          <div style="font-size:12px;font-weight:700;color:var(--coral);margin-top:1px;">${d.brands}</div>
          <div style="font-size:12px;font-weight:600;color:#9CA3AF;margin-top:3px;">${d.dose}</div>
        </div>
        <span style="color:#6B7280;font-weight:900;">›</span>
      </button>
    `).join('');
  }

  if (filter === 'figures') {
    const keys = Object.keys(CLINICAL_FIGURES).filter((k) =>
      !q || CLINICAL_FIGURES[k].title.toLowerCase().includes(q)
    );
    if (!keys.length) return emptyLib('Kein Algorithmus gefunden.');
    return keys.map((k) => `<div data-lib-fig="${k}"></div>`).join('');
  }

  if (filter === 'atlas') {
    const imgs = [];
    for (const pw of pathways) {
      for (const t of pw.tiles) {
        for (const s of t.lesson?.sections || []) {
          if (s.image) {
            const hay = `${pw.title} ${s.heading} ${s.image.caption || ''}`.toLowerCase();
            if (!q || hay.includes(q)) imgs.push({ pw, t, s });
          }
        }
      }
    }
    if (!imgs.length) return emptyLib('Kein Befundbild gefunden.');
    return imgs.map(({ pw, s }) => `
      <div style="background:#14161C;border-radius:16px;padding:12px;margin-bottom:12px;border:1px solid rgba(255,255,255,0.08);">
        <div style="font-size:12px;font-weight:900;color:${pw.accent};margin-bottom:6px;">${pw.title} · ${s.heading}</div>
        <img data-lib-img src="${s.image.src}" alt="${s.image.alt || s.heading}" data-caption="${(s.image.caption || '').replace(/"/g, '&quot;')}"
          style="width:100%;max-height:190px;object-fit:contain;border-radius:10px;background:#000;cursor:zoom-in;" />
        <div style="font-size:12px;color:#9CA3AF;margin-top:6px;">${s.image.caption || ''}</div>
      </div>
    `).join('');
  }

  if (filter === 'redflags') {
    const flags = [];
    for (const pw of pathways) {
      for (const t of pw.tiles) {
        for (const s of t.lesson?.sections || []) {
          if (s.redFlag) {
            const hay = `${pw.title} ${s.heading} ${s.redFlag}`.toLowerCase();
            if (!q || hay.includes(q)) flags.push({ pw, t, s });
          }
        }
      }
    }
    if (!flags.length) return emptyLib('Keine Red Flag gefunden.');
    return flags.map(({ pw, t, s }) => `
      <div class="clinical-callout redflag" style="cursor:pointer;" data-lib-open-sec="${pw.id}|${t.id}|${s.id}">
        <div class="callout-head">⚠ ${pw.title} · ${s.heading}</div>
        <div>${s.redFlag}</div>
      </div>
    `).join('');
  }

  // Default: 'learned' chapters (plus fallback to show all pilot chapters clearly tagged)
  const items = [];
  for (const pw of pathways) {
    for (const t of pw.tiles) {
      for (const s of t.lesson?.sections || []) {
        const isLearned = learnedSet.has(s.id);
        const hay = `${pw.title} ${t.title} ${s.heading} ${(s.paragraphs || []).join(' ')}`.toLowerCase();
        if ((!q && (isLearned || pw.isPilot)) || (q && hay.includes(q))) {
          items.push({ pw, t, s, isLearned });
        }
      }
    }
  }
  items.sort((a, b) => Number(b.isLearned) - Number(a.isLearned));
  if (!items.length) return emptyLib('Noch keine Kapitel gefunden.');

  return items.slice(0, 30).map(({ pw, t, s, isLearned }) => `
    <button class="search-result-item" data-lib-open-sec="${pw.id}|${t.id}|${s.id}">
      <div style="min-width:0;">
        <div style="font-size:14px;font-weight:900;color:#FFFFFF;">${s.heading}</div>
        <div style="font-size:12px;font-weight:700;color:#9CA3AF;margin-top:2px;">${pw.title} · ${t.title}</div>
      </div>
      <span class="search-type-pill" style="background:${isLearned ? 'rgba(34,197,94,0.2)' : `${pw.accent}25`};color:${isLearned ? '#4ADE80' : pw.accent};">
        ${isLearned ? '✓ Gelernt' : 'Lesen'}
      </span>
    </button>
  `).join('');
}

function emptyLib(msg) {
  return `<div style="text-align:center;color:#767B88;padding:24px;font-size:13.5px;font-weight:700;">${msg}</div>`;
}

function renderSafeCapsules(safeCards, pwMap) {
  const totalSlots = Math.max(24, safeCards.length);
  const widths = [52, 68, 44, 74, 58, 48, 66, 54, 72, 42, 62, 50];
  const html = [];
  for (let i = 0; i < Math.min(totalSlots, 36); i++) {
    const card = safeCards[i];
    const w = widths[i % widths.length];
    if (card) {
      const accent = pwMap.get(card.pathwayId)?.accent || '#22C55E';
      html.push(`<span class="safe-capsule active" style="width:${w}px;background:${accent};"></span>`);
    } else {
      html.push(`<span class="safe-capsule" style="width:${w}px;"></span>`);
    }
  }
  return html.join('');
}

function renderRiskRings(riskGroups) {
  if (riskGroups.size === 0) {
    return `<div style="font-size:13px;color:#767B88;font-weight:700;padding:4px 0;">Aktuell keine überfälligen Karten. Starte ein Modul oder eine Smart Session, um deine Wissensmatrix aufzubauen.</div>`;
  }
  const html = [];
  for (const [, grp] of riskGroups.entries()) {
    html.push(`
      <span class="risk-group" data-risk-pw="${grp.pathwayId}" title="Tippen zum Öffnen des Moduls">
        ${Array.from({ length: Math.min(grp.count, 8) }).map(() => `<span class="risk-ring" style="border-color:${grp.accent};"></span>`).join('')}
      </span>
    `);
  }
  return html.join('');
}
