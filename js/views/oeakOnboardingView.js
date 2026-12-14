/**
 * ÖÄK Onboarding Wizard (3 Schritte)
 * Gestaltet für natürliche, mehrwert-orientierte Dateneingabe:
 *  Schritt 1: Rolle & Ausbildungsphase -> schaltet das passende Curriculum frei
 *  Schritt 2: Landesärztekammer, Spital/Lehrpraxis, Rotation & Zeitraum -> personalisiert das Rasterzeugnis
 *  Schritt 3: Rasterzeugnis-Import (PDF/Startstand) & DSGVO-transparente Kammer-Synchronisierung
 */

import { BUNDESLAENDER, TRAINING_PHASES, DEPARTMENTS, getOeakLogoSVG } from '../data/oeakData.js';

export function renderOeakOnboarding({ rootEl, state, onComplete, onSkipDemo }) {
  rootEl.classList.remove('hidden');
  rootEl.classList.add('fullscreen');

  const existing = state.oeakProfile || {};
  let step = 1;
  const draft = {
    name: existing.name || 'Dr. Michael Apata',
    arztnummer: existing.arztnummer || 'ÖÄK-41892-W',
    phase: existing.phase || 'basis',
    bundesland: existing.bundesland || 'Wien',
    institution: existing.institution || 'AKH Wien (MedUni Wien)',
    customInstitution: '',
    department: existing.department || 'Innere Medizin (Allgemein / Station)',
    startDate: existing.startDate || '2026-10-01',
    completedMonths: existing.completedMonths ?? 2,
    uploadedRasterFile: existing.uploadedRasterFile || null,
    shareLocation: existing.shareLocation !== false,
    shareCompetencies: existing.shareCompetencies !== false,
    shareFeedback: existing.shareFeedback !== false
  };

  function render() {
    const blObj = BUNDESLAENDER.find((b) => b.name === draft.bundesland) || BUNDESLAENDER[0];
    if (!blObj.hospitals.includes(draft.institution) && draft.institution !== '__custom__') {
      draft.institution = blObj.hospitals[0];
    }

    rootEl.innerHTML = `
      <div class="oeak-onb-shell">
        <div class="oeak-onb-header">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
            <div style="display:flex;align-items:center;gap:10px;">
              ${getOeakLogoSVG(38)}
              <div>
                <div style="font-size:11px;font-weight:800;letter-spacing:0.06em;text-transform:uppercase;color:#8CE4F7;">Österreichische Ärztekammer · Demo</div>
                <div style="font-size:17px;font-weight:800;color:#FFFFFF;">Ausbildungs-Kompass</div>
              </div>
            </div>
            <button id="onb-skip" style="font-size:12px;font-weight:700;color:rgba(255,255,255,0.78);padding:6px 10px;border-radius:8px;background:rgba(255,255,255,0.12);">Demo direkt ansehen</button>
          </div>

          <div class="oeak-stepper">
            ${[1, 2, 3].map((n) => `
              <div class="oeak-step-dot ${step === n ? 'active' : step > n ? 'done' : ''}">
                <span>${step > n ? '✓' : n}</span>
                <small>${n === 1 ? 'Ausbildung' : n === 2 ? 'Standort' : 'Rasterzeugnis'}</small>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="oeak-onb-body">
          ${step === 1 ? renderStep1() : step === 2 ? renderStep2(blObj) : renderStep3(blObj)}
        </div>

        <div class="oeak-onb-footer">
          ${step > 1 ? `<button class="oeak-btn-secondary" id="onb-back">← Zurück</button>` : '<div></div>'}
          <button class="oeak-btn-primary" id="onb-next">
            ${step < 3 ? 'Weiter →' : 'Profil aktivieren & starten →'}
          </button>
        </div>
      </div>
    `;

    rootEl.querySelector('#onb-skip').addEventListener('click', () => {
      rootEl.classList.add('hidden');
      rootEl.classList.remove('fullscreen');
      onSkipDemo(draft);
    });

    const backBtn = rootEl.querySelector('#onb-back');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        collectCurrentInputs();
        step -= 1;
        render();
      });
    }

    rootEl.querySelector('#onb-next').addEventListener('click', () => {
      collectCurrentInputs();
      if (step < 3) {
        step += 1;
        render();
      } else {
        const finalInst = draft.institution === '__custom__' && draft.customInstitution.trim()
          ? draft.customInstitution.trim()
          : draft.institution;
        rootEl.classList.add('hidden');
        rootEl.classList.remove('fullscreen');
        onComplete({
          ...draft,
          institution: finalInst,
          laek: blObj.laek,
          onboarded: true,
          lastSyncAt: new Date().toISOString()
        });
      }
    });

    wireStepEvents();
  }

  function renderStep1() {
    return `
      <div class="oeak-onb-card">
        <span class="oeak-tag">Schritt 1 von 3 · Personalisierung</span>
        <h2>Wo stehen Sie aktuell in Ihrer ärztlichen Ausbildung?</h2>
        <p class="oeak-muted">
          Ihre Auswahl schaltet automatisch die passenden ÖÄK-Kompetenzmodule, klinischen Fallbeispiele und das zugehörige Rasterzeugnis nach KEF- und RZ-V frei.
        </p>

        <div class="oeak-radio-stack">
          ${TRAINING_PHASES.map((ph) => `
            <button type="button" class="oeak-radio-card ${draft.phase === ph.id ? 'selected' : ''}" data-phase-pick="${ph.id}">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <strong>${ph.label}</strong>
                <span class="oeak-radio-circle">${draft.phase === ph.id ? '●' : ''}</span>
              </div>
              <small>${ph.desc}</small>
            </button>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderStep2(blObj) {
    return `
      <div class="oeak-onb-card">
        <span class="oeak-tag">Schritt 2 von 3 · Ausbildungsstandort</span>
        <h2>Ihr aktueller Ausbildungsplatz &amp; Ihre Rotation</h2>
        <p class="oeak-muted">
          So ordnet die App Ihre absolvierten Einheiten direkt Ihrer Ausbildungsstelle zu und bereitet Ihr Rasterzeugnis für die jeweilige Landesärztekammer vor.
        </p>

        <div class="oeak-field">
          <label>Name &amp; akademischer Titel</label>
          <input class="oeak-input" id="onb-name" value="${draft.name}" placeholder="z. B. Dr. Anna Berger" />
        </div>

        <div class="oeak-field-grid">
          <div class="oeak-field">
            <label>Bundesland / Landesärztekammer</label>
            <select class="oeak-select" id="onb-bl">
              ${BUNDESLAENDER.map((b) => `<option value="${b.name}" ${b.name === draft.bundesland ? 'selected' : ''}>${b.name} (${b.code})</option>`).join('')}
            </select>
          </div>
          <div class="oeak-field">
            <label>ÖÄK-Arztnummer (optional)</label>
            <input class="oeak-input mono" id="onb-arztnummer" value="${draft.arztnummer}" placeholder="z. B. 41892-W" />
          </div>
        </div>

        <div class="oeak-field">
          <label>Krankenanstalt / Lehrpraxis (${blObj.laek})</label>
          <select class="oeak-select" id="onb-inst">
            ${blObj.hospitals.map((h) => `<option value="${h}" ${h === draft.institution ? 'selected' : ''}>${h}</option>`).join('')}
            <option value="__custom__" ${draft.institution === '__custom__' ? 'selected' : ''}>+ Andere Einrichtung / Lehrpraxis eingeben</option>
          </select>
        </div>

        ${draft.institution === '__custom__' ? `
          <div class="oeak-field">
            <label>Name der Ausbildungsstätte / Lehrpraxis</label>
            <input class="oeak-input" id="onb-custom-inst" value="${draft.customInstitution}" placeholder="z. B. Gruppenpraxis Dr. Muster, Wien" />
          </div>
        ` : ''}

        <div class="oeak-field-grid">
          <div class="oeak-field">
            <label>Aktuelle Abteilung / Rotation</label>
            <select class="oeak-select" id="onb-dept">
              ${DEPARTMENTS.map((d) => `<option value="${d}" ${d === draft.department ? 'selected' : ''}>${d}</option>`).join('')}
            </select>
          </div>
          <div class="oeak-field">
            <label>Beginn Ausbildungsabschnitt</label>
            <input type="date" class="oeak-input" id="onb-start" value="${draft.startDate}" />
          </div>
        </div>
      </div>
    `;
  }

  function renderStep3(blObj) {
    return `
      <div class="oeak-onb-card">
        <span class="oeak-tag">Schritt 3 von 3 · Rasterzeugnis &amp; Datenfreigabe</span>
        <h2>Rasterzeugnis verknüpfen &amp; Überblick ermöglichen</h2>
        <p class="oeak-muted">
          Sie können optional Ihren aktuellen Rasterzeugnis-Stand übernehmen. Transparente Synchronisierung hilft der <strong>${blObj.laek}</strong> und der <strong>ÖÄK</strong>, Ausbildungsplätze, Rotationen und Engpässe österreichweit besser zu steuern.
        </p>

        <div class="oeak-field">
          <label>Bereits absolvierte Ausbildungsmonate in aktueller Phase: <strong class="mono">${draft.completedMonths} Monate</strong></label>
          <input type="range" id="onb-months" min="0" max="36" step="1" value="${draft.completedMonths}" style="width:100%;accent-color:#006EB3;" />
        </div>

        <div class="oeak-upload-zone">
          <div style="font-size:22px;margin-bottom:4px;">📄</div>
          <div style="font-weight:800;font-size:13.5px;color:#012034;">
            ${draft.uploadedRasterFile ? `✓ Verknüpft: ${draft.uploadedRasterFile}` : 'Optional: Aktuelles Rasterzeugnis-PDF / Logbuch anhängen'}
          </div>
          <div style="font-size:12px;color:#5A6678;margin:3px 0 8px;">Lokal im Demo-Modus gespeichert (kein Server-Upload in der Vorschau).</div>
          <input type="file" id="onb-pdf" accept=".pdf,image/*" class="oeak-input" style="font-size:12px;padding:7px;" />
        </div>

        <div class="oeak-consent-box">
          <div style="font-size:12px;font-weight:800;text-transform:uppercase;color:#006EB3;margin-bottom:8px;">DSGVO-transparente Synchronisierung (Demo)</div>
          <label class="oeak-check-row">
            <input type="checkbox" id="onb-share-loc" ${draft.shareLocation ? 'checked' : ''} />
            <span><strong>Standort &amp; Rotation teilen:</strong> Zeigt Ihrer Landesärztekammer aktuell besetzte Ausbildungsstellen und Rotationsverläufe.</span>
          </label>
          <label class="oeak-check-row">
            <input type="checkbox" id="onb-share-comp" ${draft.shareCompetencies ? 'checked' : ''} />
            <span><strong>Kompetenz-Fortschritt abgleichen:</strong> Synchronisiert erreichte Rasterzeugnis-Ziele als Vorbereitungsnachweis.</span>
          </label>
          <label class="oeak-check-row">
            <input type="checkbox" id="onb-share-fb" ${draft.shareFeedback ? 'checked' : ''} />
            <span><strong>Anonymes Qualitäts-Feedback:</strong> Hilft der ÖÄK, Supervisionsqualität und Dienstbelastung frühzeitig zu erkennen.</span>
          </label>
        </div>
      </div>
    `;
  }

  function collectCurrentInputs() {
    if (step === 2) {
      draft.name = rootEl.querySelector('#onb-name')?.value.trim() || draft.name;
      draft.bundesland = rootEl.querySelector('#onb-bl')?.value || draft.bundesland;
      draft.arztnummer = rootEl.querySelector('#onb-arztnummer')?.value.trim() || draft.arztnummer;
      draft.institution = rootEl.querySelector('#onb-inst')?.value || draft.institution;
      draft.customInstitution = rootEl.querySelector('#onb-custom-inst')?.value || draft.customInstitution;
      draft.department = rootEl.querySelector('#onb-dept')?.value || draft.department;
      draft.startDate = rootEl.querySelector('#onb-start')?.value || draft.startDate;
    } else if (step === 3) {
      draft.completedMonths = Number(rootEl.querySelector('#onb-months')?.value ?? draft.completedMonths);
      draft.shareLocation = Boolean(rootEl.querySelector('#onb-share-loc')?.checked);
      draft.shareCompetencies = Boolean(rootEl.querySelector('#onb-share-comp')?.checked);
      draft.shareFeedback = Boolean(rootEl.querySelector('#onb-share-fb')?.checked);
    }
  }

  function wireStepEvents() {
    if (step === 1) {
      rootEl.querySelectorAll('[data-phase-pick]').forEach((btn) => {
        btn.addEventListener('click', () => {
          draft.phase = btn.dataset.phasePick;
          render();
        });
      });
    } else if (step === 2) {
      rootEl.querySelector('#onb-bl').addEventListener('change', (e) => {
        collectCurrentInputs();
        draft.bundesland = e.target.value;
        const bl = BUNDESLAENDER.find((b) => b.name === draft.bundesland);
        draft.institution = bl ? bl.hospitals[0] : '';
        render();
      });
      rootEl.querySelector('#onb-inst').addEventListener('change', (e) => {
        collectCurrentInputs();
        draft.institution = e.target.value;
        render();
      });
    } else if (step === 3) {
      const slider = rootEl.querySelector('#onb-months');
      slider.addEventListener('input', () => {
        draft.completedMonths = Number(slider.value);
        rootEl.querySelector('label strong.mono').textContent = `${draft.completedMonths} Monate`;
      });
      rootEl.querySelector('#onb-pdf').addEventListener('change', (e) => {
        const f = e.target.files?.[0];
        if (f) {
          draft.uploadedRasterFile = `${f.name} (${Math.max(1, Math.round(f.size / 1024))} KB)`;
          render();
        }
      });
    }
  }

  render();
}
