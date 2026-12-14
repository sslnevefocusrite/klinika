/**
 * ÖÄK Kammer-Überblick (Live Demo-Dashboard: "Wer macht was wo in Österreich?")
 * Kombiniert das gerade im Onboarding erfasste Live-Profil mit der österreichweiten Demo-Kohorte,
 * filterbar nach Bundesland, Ausbildungsphase und Standort + CSV/JSON-Export.
 */

import { BUNDESLAENDER, OEAK_DEMO_COHORT, TRAINING_PHASES } from '../data/oeakData.js';

export function renderOeakChamberView({ containerEl, cards, state, onReplayOnboarding, onShowToast }) {
  let selectedBl = 'ALL';
  let selectedPhase = 'ALL';

  function buildCombinedCohort() {
    const prof = state.oeakProfile || {};
    const fb = state.oeakFeedback || { supervision: 4.5, workload: 4 };
    const seen = cards.filter((c) => state.progress[c.id]?.reps > 0).length;
    const livePct = Math.min(100, Math.round(((seen / Math.max(1, cards.length)) * 70) + ((prof.completedMonths || 0) / 9) * 30));
    const supScore = Number((((fb.onboarding || 4) + (fb.supervision || 4)) / 2).toFixed(1));
    const flag = supScore < 3.5 ? 'Supervision prüfen' : (fb.workload || 4) <= 2 ? 'Hohe Dienstbelastung' : null;

    const liveEntry = prof.shareLocation !== false ? [{
      id: 'live_user',
      isLiveUser: true,
      name: prof.name || 'Ihr Demo-Profil',
      phase: prof.phase === 'kammer' ? 'basis' : (prof.phase || 'basis'),
      bundesland: prof.bundesland || 'Wien',
      institution: prof.institution || 'AKH Wien (MedUni Wien)',
      department: prof.department || 'Innere Medizin (Allgemein / Station)',
      rasterPct: livePct,
      supervision: supScore,
      lastSync: 'Gerade eben (Live)',
      flag
    }] : [];

    return [...liveEntry, ...OEAK_DEMO_COHORT];
  }

  function render() {
    const cohort = buildCombinedCohort();
    const filtered = cohort.filter((row) => {
      if (selectedBl !== 'ALL' && row.bundesland !== selectedBl) return false;
      if (selectedPhase !== 'ALL' && row.phase !== selectedPhase) return false;
      return true;
    });

    const uniqueInst = new Set(filtered.map((r) => r.institution)).size;
    const avgRaster = filtered.length ? Math.round(filtered.reduce((a, r) => a + r.rasterPct, 0) / filtered.length) : 0;
    const avgSup = filtered.length ? (filtered.reduce((a, r) => a + r.supervision, 0) / filtered.length).toFixed(1) : '0.0';
    const flaggedCount = filtered.filter((r) => Boolean(r.flag)).length;

    // Count by Bundesland across all cohort (for interactive filter bars)
    const blCounts = BUNDESLAENDER.map((b) => ({
      ...b,
      count: cohort.filter((r) => r.bundesland === b.name && (selectedPhase === 'ALL' || r.phase === selectedPhase)).length
    }));
    const maxCount = Math.max(1, ...blCounts.map((b) => b.count));

    containerEl.innerHTML = `
      <div class="oeak-page-scroll">
        <!-- Executive Banner -->
        <section class="oeak-chamber-hero">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
            <div>
              <span class="oeak-hero-pill">🏛 ÖÄK Lagebild · Live-Demo</span>
              <h2 style="margin:6px 0 4px;font-size:20px;font-weight:800;color:#FFFFFF;">Ausbildungs-Monitoring Österreich</h2>
              <p style="margin:0;font-size:12.5px;color:rgba(255,255,255,0.82);line-height:1.45;">
                Echtzeit-Überblick, wer in welchem Bundesland, an welcher Krankenanstalt oder Lehrpraxis welchen Ausbildungsabschnitt absolviert.
              </p>
            </div>
          </div>

          <div class="oeak-kpi-grid">
            <div class="oeak-kpi-card">
              <div class="oeak-kpi-val mono">${filtered.length}</div>
              <div class="oeak-kpi-lbl">Aktive Ärzt:innen</div>
            </div>
            <div class="oeak-kpi-card">
              <div class="oeak-kpi-val mono">${uniqueInst}</div>
              <div class="oeak-kpi-lbl">Standorte / Praxen</div>
            </div>
            <div class="oeak-kpi-card">
              <div class="oeak-kpi-val mono">${avgRaster}%</div>
              <div class="oeak-kpi-lbl">Ø Rasterzeugnis</div>
            </div>
            <div class="oeak-kpi-card">
              <div class="oeak-kpi-val mono" style="color:${flaggedCount > 0 ? '#FBBF24' : '#6EE7B7'};">${avgSup} ★</div>
              <div class="oeak-kpi-lbl">Supervision (${flaggedCount} Hinw.)</div>
            </div>
          </div>
        </section>

        <!-- Phase Filter + Bundesländer Distribution -->
        <section class="oeak-panel">
          <div class="oeak-panel-head" style="margin-bottom:10px;">
            <div>
              <span class="oeak-tag">Verteilung nach Landesärztekammer</span>
              <h3>Bundesländer-Überblick (antippen zum Filtern)</h3>
            </div>
            ${selectedBl !== 'ALL' ? `<button class="oeak-chip-btn" id="btn-clear-bl">Alle anzeigen</button>` : ''}
          </div>

          <div class="oeak-filter-row" style="margin-bottom:12px;">
            <button class="oeak-filter-pill ${selectedPhase === 'ALL' ? 'active' : ''}" data-ch-phase="ALL">Alle</button>
            <button class="oeak-filter-pill ${selectedPhase === 'basis' ? 'active' : ''}" data-ch-phase="basis">Basis</button>
            <button class="oeak-filter-pill ${selectedPhase === 'amufm' ? 'active' : ''}" data-ch-phase="amufm">AMuFM</button>
            <button class="oeak-filter-pill ${selectedPhase === 'sonderfach' ? 'active' : ''}" data-ch-phase="sonderfach">Sonderfach</button>
          </div>

          <div class="oeak-bl-chart">
            ${blCounts.map((b) => `
              <button class="oeak-bl-row ${selectedBl === b.name ? 'active' : ''}" data-ch-bl="${b.name}">
                <span class="oeak-bl-code mono">${b.code}</span>
                <span class="oeak-bl-bar-track">
                  <span class="oeak-bl-bar-fill" style="width:${Math.round((b.count / maxCount) * 100)}%;"></span>
                </span>
                <span class="oeak-bl-num mono">${b.count}</span>
              </button>
            `).join('')}
          </div>
        </section>

        <!-- Live Cohort Table ("Wer macht was wo") -->
        <section class="oeak-panel">
          <div class="oeak-panel-head" style="margin-bottom:10px;">
            <div>
              <span class="oeak-tag">Aktuelle Meldungen (${filtered.length})</span>
              <h3>Wer absolviert was wo?</h3>
            </div>
            <button class="oeak-chip-btn" id="btn-export-csv">⬇ CSV-Export</button>
          </div>

          <div style="display:flex;flex-direction:column;gap:8px;">
            ${filtered.map((row) => {
              const phShort = TRAINING_PHASES.find((p) => p.id === row.phase)?.short || row.phase;
              return `
                <article class="oeak-cohort-card ${row.isLiveUser ? 'live-highlight' : ''}">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px;">
                    <div style="font-weight:800;font-size:14px;color:#012034;">
                      ${row.name}
                      ${row.isLiveUser ? '<span class="oeak-live-badge">LIVE · IHR PROFIL</span>' : ''}
                    </div>
                    <span class="oeak-status-badge ${row.rasterPct >= 75 ? 'ok' : 'prog'}">${row.rasterPct}% RZ</span>
                  </div>
                  <div style="font-size:12.5px;font-weight:700;color:#006EB3;">
                    ${row.bundesland} · ${row.institution}
                  </div>
                  <div style="font-size:12px;color:#4B5563;margin-top:2px;">
                    ${phShort} · ${row.department}
                  </div>
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px;font-size:11.5px;color:#6B7280;">
                    <span>Sync: ${row.lastSync} · Supervision ${row.supervision} ★</span>
                    ${row.flag ? `<span style="color:#C8102E;font-weight:800;">⚠ ${row.flag}</span>` : '<span style="color:#0E8A5F;font-weight:700;">✓ Planmäßig</span>'}
                  </div>
                </article>
              `;
            }).join('')}
          </div>

          <div style="margin-top:14px;padding-top:12px;border-top:1px solid #E5EBF2;display:flex;gap:8px;">
            <button class="oeak-btn-secondary" id="btn-replay-onb" style="flex:1;">↺ Onboarding für Demo neu starten</button>
          </div>
        </section>
      </div>
    `;

    containerEl.querySelectorAll('[data-ch-phase]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedPhase = btn.dataset.chPhase;
        render();
      });
    });

    containerEl.querySelectorAll('[data-ch-bl]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedBl = selectedBl === btn.dataset.chBl ? 'ALL' : btn.dataset.chBl;
        render();
      });
    });

    const clearBtn = containerEl.querySelector('#btn-clear-bl');
    if (clearBtn) clearBtn.addEventListener('click', () => { selectedBl = 'ALL'; render(); });

    containerEl.querySelector('#btn-replay-onb').addEventListener('click', onReplayOnboarding);

    containerEl.querySelector('#btn-export-csv').addEventListener('click', () => {
      const header = ['Name', 'Phase', 'Bundesland', 'Einrichtung', 'Abteilung', 'Rasterzeugnis_%', 'Supervision', 'Hinweis'];
      const lines = [
        header.join(';'),
        ...filtered.map((r) => [r.name, r.phase, r.bundesland, r.institution, r.department, r.rasterPct, r.supervision, r.flag || 'OK'].join(';'))
      ];
      const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'oeak-ausbildungs-lagebild-demo.csv';
      a.click();
      URL.revokeObjectURL(url);
      onShowToast('CSV-Export für Kammer-Auswertung erstellt!');
    });
  }

  render();
}
