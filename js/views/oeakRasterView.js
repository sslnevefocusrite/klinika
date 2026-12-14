/**
 * ÖÄK Rasterzeugnis, Rotations-Update & Natürlicher Daten-Sync
 * Ermöglicht Ärztinnen und Ärzten, neben dem Lernen ihren aktuellen Standort,
 * Rasterzeugnis-Nachweise und kurzes Abteilungs-Feedback unkompliziert zu pflegen.
 */

import { BUNDESLAENDER, DEPARTMENTS, TRAINING_PHASES } from '../data/oeakData.js';

export function renderOeakRasterView({
  containerEl,
  pathways,
  cards,
  state,
  onUpdateOeakProfile,
  onUploadRasterDoc,
  onSubmitFeedback,
  onManualSync,
  onOpenPathway,
  onOpenChamberView
}) {
  const prof = state.oeakProfile || {};
  const phaseObj = TRAINING_PHASES.find((p) => p.id === prof.phase) || TRAINING_PHASES[0];
  const fb = state.oeakFeedback || { onboarding: 4, supervision: 4, workload: 3, note: '' };

  // Compute live Rasterzeugnis competency progress from completed modules
  const corePathways = pathways.filter((p) => p.isPilot || cards.some((c) => c.pathwayId === p.id && state.progress[c.id]?.reps > 0));
  const totalCards = cards.length;
  const seenCards = cards.filter((c) => state.progress[c.id]?.reps > 0).length;
  const overallPct = Math.min(100, Math.round(((seenCards / Math.max(1, totalCards)) * 70) + ((prof.completedMonths || 0) / 9) * 30));

  const lastSyncStr = prof.lastSyncAt
    ? new Date(prof.lastSyncAt).toLocaleString('de-AT', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
    : 'Noch nicht übermittelt';

  containerEl.innerHTML = `
    <div class="oeak-page-scroll">
      <!-- 1. Aktuelles Ausbildungsprofil & Standort -->
      <section class="oeak-panel">
        <div class="oeak-panel-head">
          <div>
            <span class="oeak-tag">Mein ÖÄK-Ausbildungsprofil</span>
            <h3>${prof.name || 'Ärztin / Arzt in Ausbildung'}</h3>
            <div class="oeak-muted" style="font-size:13px;">${phaseObj.label} · <span class="mono">${prof.arztnummer || 'Demo'}</span></div>
          </div>
          <button class="oeak-chip-btn" id="btn-edit-rotation">✎ Standort ändern</button>
        </div>

        <div class="oeak-meta-grid">
          <div class="oeak-meta-item">
            <small>Landesärztekammer</small>
            <strong>${prof.laek || 'Ärztekammer für Wien'}</strong>
          </div>
          <div class="oeak-meta-item">
            <small>Krankenanstalt / Lehrpraxis</small>
            <strong>${prof.institution || 'AKH Wien'}</strong>
          </div>
          <div class="oeak-meta-item">
            <small>Aktuelle Rotation</small>
            <strong>${prof.department || 'Innere Medizin'}</strong>
          </div>
          <div class="oeak-meta-item">
            <small>Absolvierte Monate</small>
            <strong class="mono">${prof.completedMonths ?? 0} Monate (ab ${prof.startDate || '2026-10-01'})</strong>
          </div>
        </div>

        <div class="oeak-sync-strip">
          <div>
            <div style="font-size:12px;font-weight:800;color:#0E8A5F;">● Daten-Synchronisierung aktiv (Demo)</div>
            <div style="font-size:11.5px;color:#5A6678;">Letzter Abgleich: ${lastSyncStr}</div>
          </div>
          <div style="display:flex;gap:6px;">
            <button class="oeak-btn-primary oeak-btn-sm" id="btn-sync-now">↻ Jetzt abgleichen</button>
            <button class="oeak-btn-secondary oeak-btn-sm" id="btn-goto-chamber">🏛 Im Lagebild ansehen</button>
          </div>
        </div>
      </section>

      <!-- 2. Rasterzeugnis-Fortschritt & Nachweis-Upload -->
      <section class="oeak-panel">
        <div class="oeak-panel-head">
          <div>
            <span class="oeak-tag">KEF- und RZ-V · ÄAO 2015</span>
            <h3>Rasterzeugnis-Vorbereitung</h3>
          </div>
          <div class="mono" style="font-size:20px;font-weight:900;color:#006EB3;">${overallPct}%</div>
        </div>

        <div class="oeak-progress-bar-wrap">
          <div class="oeak-progress-bar-fill" style="width:${overallPct}%;"></div>
        </div>

        <div style="margin-top:12px;display:flex;flex-direction:column;gap:8px;">
          ${corePathways.slice(0, 6).map((pw) => {
            const pwCards = cards.filter((c) => c.pathwayId === pw.id);
            const pwSeen = pwCards.filter((c) => state.progress[c.id]?.reps > 0).length;
            const pct = pwCards.length ? Math.round((pwSeen / pwCards.length) * 100) : 0;
            return `
              <button class="oeak-raster-row" data-open-pw="${pw.id}">
                <div style="flex:1;min-width:0;text-align:left;">
                  <div style="font-size:13.5px;font-weight:800;color:#012034;">${pw.title}</div>
                  <div style="font-size:11.5px;color:#5A6678;">${pw.rasterRef || 'Basisausbildung'}</div>
                </div>
                <span class="oeak-status-badge ${pct >= 80 ? 'ok' : pct > 0 ? 'prog' : ''}">${pct}%</span>
              </button>
            `;
          }).join('')}
        </div>

        <div class="oeak-upload-zone" style="margin-top:14px;">
          <div style="font-weight:800;font-size:13.5px;color:#012034;">
            📄 Rasterzeugnis-PDF / Dienstzeugnis / Logbuch hochladen
          </div>
          <div style="font-size:12px;color:#5A6678;margin:3px 0 8px;">
            Dokumente werden lokal vermerkt und erhöhen die Datenvollständigkeit für Ihre Kammer-Meldung.
          </div>
          <input type="file" id="raster-doc-upload" accept=".pdf,image/*" class="oeak-input" style="font-size:12px;padding:7px;" />
          ${(state.oeakUploads || []).length ? `
            <div style="margin-top:8px;text-align:left;display:flex;flex-direction:column;gap:4px;">
              ${state.oeakUploads.map((u) => `
                <div style="font-size:12px;font-weight:700;color:#0E8A5F;background:#E9F7F1;padding:6px 10px;border-radius:8px;">
                  ✓ ${u.name} · ${u.date}
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>
      </section>

      <!-- 3. Kurzes, anonymes Abteilungs-Feedback (30 Sek.) -->
      <section class="oeak-panel">
        <span class="oeak-tag">Ausbildungsqualität · Anonym für ÖÄK</span>
        <h3 style="margin-top:4px;">Wie erleben Sie Ihre aktuelle Rotation?</h3>
        <p class="oeak-muted" style="font-size:13px;margin-bottom:12px;">
          Ihr kurzes Feedback fließt anonymisiert in das Qualitäts-Monitoring für <strong>${prof.institution || 'Ihren Standort'}</strong> ein.
        </p>

        <div class="oeak-rating-row">
          <span>Strukturierte Einarbeitung</span>
          <div class="oeak-stars" data-rate-key="onboarding">${renderStars(fb.onboarding)}</div>
        </div>
        <div class="oeak-rating-row">
          <span>Fachärztliche Supervision</span>
          <div class="oeak-stars" data-rate-key="supervision">${renderStars(fb.supervision)}</div>
        </div>
        <div class="oeak-rating-row">
          <span>Vereinbarkeit Dienst &amp; Lernen</span>
          <div class="oeak-stars" data-rate-key="workload">${renderStars(fb.workload)}</div>
        </div>

        <div class="oeak-field" style="margin-top:10px;">
          <label>Kurzer Hinweis für die Ausbildungsstelle / Kammer (optional)</label>
          <input class="oeak-input" id="fb-note" value="${fb.note || ''}" placeholder="z. B. Gute Morgenbesprechung, Wunsch nach mehr Sono-Praxis" />
        </div>

        <button class="oeak-btn-primary" id="btn-save-feedback" style="width:100%;">
          ✓ Qualitäts-Feedback speichern &amp; synchronisieren
        </button>
      </section>
    </div>
  `;

  // Wire events
  containerEl.querySelector('#btn-sync-now').addEventListener('click', onManualSync);
  containerEl.querySelector('#btn-goto-chamber').addEventListener('click', onOpenChamberView);

  containerEl.querySelectorAll('[data-open-pw]').forEach((btn) => {
    btn.addEventListener('click', () => onOpenPathway(btn.dataset.openPw));
  });

  containerEl.querySelector('#raster-doc-upload').addEventListener('change', (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    onUploadRasterDoc({
      name: `${f.name} (${Math.max(1, Math.round(f.size / 1024))} KB)`,
      date: new Date().toLocaleDateString('de-AT')
    });
  });

  const localFb = { ...fb };
  containerEl.querySelectorAll('.oeak-stars').forEach((grp) => {
    grp.querySelectorAll('[data-star]').forEach((stBtn) => {
      stBtn.addEventListener('click', () => {
        const key = grp.dataset.rateKey;
        localFb[key] = Number(stBtn.dataset.star);
        grp.innerHTML = renderStars(localFb[key]);
        // rebind inner buttons
        grp.querySelectorAll('[data-star]').forEach((b) => {
          b.addEventListener('click', () => {
            localFb[key] = Number(b.dataset.star);
            onSubmitFeedback({ ...localFb, note: containerEl.querySelector('#fb-note').value.trim() });
          });
        });
      });
    });
  });

  containerEl.querySelector('#btn-save-feedback').addEventListener('click', () => {
    localFb.note = containerEl.querySelector('#fb-note').value.trim();
    onSubmitFeedback(localFb);
  });

  containerEl.querySelector('#btn-edit-rotation').addEventListener('click', () => {
    openRotationModal(prof, onUpdateOeakProfile);
  });
}

function renderStars(val) {
  return [1, 2, 3, 4, 5]
    .map((n) => `<button type="button" class="oeak-star-btn ${n <= val ? 'on' : ''}" data-star="${n}">★</button>`)
    .join('');
}

function openRotationModal(prof, onSave) {
  const modal = document.getElementById('modal-root');
  modal.classList.remove('hidden');
  let curBl = prof.bundesland || 'Wien';
  let curInst = prof.institution || BUNDESLAENDER[0].hospitals[0];

  const renderM = () => {
    const blObj = BUNDESLAENDER.find((b) => b.name === curBl) || BUNDESLAENDER[0];
    if (!blObj.hospitals.includes(curInst)) curInst = blObj.hospitals[0];
    modal.innerHTML = `
      <div class="modal-card" style="text-align:left;max-width:430px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <h3 style="margin:0;color:#012034;">Standort / Rotation melden</h3>
          <button id="rot-close" style="font-size:20px;color:#6B7280;font-weight:900;">✕</button>
        </div>
        <div class="oeak-field">
          <label>Ausbildungsphase</label>
          <select class="oeak-select" id="rot-phase">
            ${TRAINING_PHASES.map((p) => `<option value="${p.id}" ${p.id === prof.phase ? 'selected' : ''}>${p.label}</option>`).join('')}
          </select>
        </div>
        <div class="oeak-field">
          <label>Bundesland / LÄK</label>
          <select class="oeak-select" id="rot-bl">
            ${BUNDESLAENDER.map((b) => `<option value="${b.name}" ${b.name === curBl ? 'selected' : ''}>${b.name} · ${b.laek}</option>`).join('')}
          </select>
        </div>
        <div class="oeak-field">
          <label>Krankenanstalt / Lehrpraxis</label>
          <select class="oeak-select" id="rot-inst">
            ${blObj.hospitals.map((h) => `<option value="${h}" ${h === curInst ? 'selected' : ''}>${h}</option>`).join('')}
          </select>
        </div>
        <div class="oeak-field">
          <label>Aktuelle Abteilung</label>
          <select class="oeak-select" id="rot-dept">
            ${DEPARTMENTS.map((d) => `<option value="${d}" ${d === prof.department ? 'selected' : ''}>${d}</option>`).join('')}
          </select>
        </div>
        <button class="oeak-btn-primary" id="rot-save" style="width:100%;">Änderung speichern &amp; synchronisieren</button>
      </div>
    `;
    modal.querySelector('#rot-close').addEventListener('click', () => modal.classList.add('hidden'));
    modal.querySelector('#rot-bl').addEventListener('change', (e) => {
      curBl = e.target.value;
      renderM();
    });
    modal.querySelector('#rot-save').addEventListener('click', () => {
      const bl = BUNDESLAENDER.find((b) => b.name === modal.querySelector('#rot-bl').value) || BUNDESLAENDER[0];
      onSave({
        phase: modal.querySelector('#rot-phase').value,
        bundesland: bl.name,
        laek: bl.laek,
        institution: modal.querySelector('#rot-inst').value,
        department: modal.querySelector('#rot-dept').value,
        lastSyncAt: new Date().toISOString()
      });
      modal.classList.add('hidden');
    });
  };
  renderM();
}
