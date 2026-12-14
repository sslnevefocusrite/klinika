/**
 * Shared Rich Lesson Renderer, Drug Chip Popover, Kinnu Font Size Modal & Standalone Reader
 * Supports Dark & Light reading modes, interactive SVG figures, verified CC images, and live mobile editing.
 */

import { mountInteractiveFigure } from '../figures/clinicalFigures.js';
import { enrichDrugChips, getDrugById } from '../data/drugGlossary.js';

export function renderSectionContentHTML(sec) {
  return `
    <h2>${sec.heading}</h2>

    ${(sec.paragraphs || []).map((p) => `<p>${enrichDrugChips(p)}</p>`).join('')}

    ${sec.figureId ? `<div data-mount-figure="${sec.figureId}"></div>` : ''}

    ${sec.image ? `
      <figure class="clinical-figure-wrap">
        <div class="clinical-img-frame ${sec.image.dark ? 'dark-frame' : ''}">
          <img src="${sec.image.src}" alt="${escapeAttr(sec.image.alt || sec.heading)}" data-caption="${escapeAttr(sec.image.caption || '')}" loading="lazy" />
        </div>
        <figcaption class="clinical-caption">
          ${sec.image.caption || ''}
          ${sec.image.attribution ? ` <span style="opacity:0.8;">${sec.image.attribution}</span>` : ''}
          ${sec.image.sourceUrl ? ` <a href="${sec.image.sourceUrl}" target="_blank" rel="noopener noreferrer">↗</a>` : ''}
        </figcaption>
      </figure>
    ` : ''}

    ${sec.drugTable ? `
      <table class="drug-table">
        <thead>
          <tr>
            <th>Wirkstoff (AT-Name)</th>
            <th>Dosierung</th>
            <th>Hinweis / Cave</th>
          </tr>
        </thead>
        <tbody>
          ${sec.drugTable.map((row) => `
            <tr>
              <td><strong>${enrichDrugChips(row.drug)}</strong></td>
              <td class="mono" style="font-size:12px;">${row.dose}</td>
              <td>${row.note}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    ` : ''}

    ${sec.austriaNote ? `
      <div class="clinical-callout austria">
        <div class="callout-head">🇦🇹 Praxisstandard Österreich</div>
        <div>${enrichDrugChips(sec.austriaNote)}</div>
      </div>
    ` : ''}

    ${sec.redFlag ? `
      <div class="clinical-callout redflag">
        <div class="callout-head">⚠ Red Flag / Abwendbar gefährlicher Verlauf</div>
        <div>${enrichDrugChips(sec.redFlag)}</div>
      </div>
    ` : ''}

    ${sec.pearl ? `
      <div class="clinical-callout pearl">
        <div class="callout-head">💡 Klinik-Perle</div>
        <div>${enrichDrugChips(sec.pearl)}</div>
      </div>
    ` : ''}
  `;
}

export function wireSectionInteractions(containerEl, onOpenLightbox) {
  containerEl.querySelectorAll('[data-mount-figure]').forEach((el) => {
    mountInteractiveFigure(el, el.dataset.mountFigure);
  });

  containerEl.querySelectorAll('.clinical-img-frame img').forEach((img) => {
    img.addEventListener('click', () => {
      onOpenLightbox(img.src, img.dataset.caption || img.alt);
    });
  });

  containerEl.querySelectorAll('[data-drug-chip]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openDrugPopoverModal(btn.dataset.drugChip);
    });
  });
}

export function openDrugPopoverModal(drugId) {
  const d = getDrugById(drugId);
  if (!d) return;
  const modal = document.getElementById('modal-root');
  modal.classList.remove('hidden');
  modal.innerHTML = `
    <div class="modal-card dark" style="max-width:420px;">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:10px;">
        <div>
          <span style="font-size:11px;font-weight:900;color:var(--coral);text-transform:uppercase;letter-spacing:0.04em;">💊 ${d.group}</span>
          <h3 style="margin:3px 0 2px;font-size:19px;">${d.name}</h3>
          <div style="font-size:12.5px;font-weight:800;color:#9CA3AF;">AT-Handelsnamen: ${d.brands}</div>
        </div>
        <button id="drug-pop-close" style="color:#9CA3AF;font-size:20px;font-weight:900;">✕</button>
      </div>

      <div style="background:#0F1116;border-radius:14px;padding:12px;margin-bottom:10px;border-left:3px solid #22C55E;">
        <div style="font-size:11px;font-weight:900;color:#86EFAC;text-transform:uppercase;margin-bottom:3px;">Standarddosierung</div>
        <div style="font-size:13.5px;font-weight:700;color:#F3F4F6;">${d.dose}</div>
      </div>

      <div style="background:#0F1116;border-radius:14px;padding:12px;margin-bottom:10px;border-left:3px solid #38BDF8;">
        <div style="font-size:11px;font-weight:900;color:#7DD3FC;text-transform:uppercase;margin-bottom:3px;">Niere / Leber</div>
        <div style="font-size:13px;font-weight:600;color:#D1D5DB;">${d.renal}</div>
      </div>

      <div style="background:rgba(239,68,68,0.12);border-radius:14px;padding:12px;margin-bottom:14px;border-left:3px solid #EF4444;">
        <div style="font-size:11px;font-weight:900;color:#FCA5A5;text-transform:uppercase;margin-bottom:3px;">⚠ Cave &amp; Kontraindikationen</div>
        <div style="font-size:13px;font-weight:600;color:#FEE2E2;">${d.cave}</div>
      </div>

      <button class="btn-coral-full" id="drug-pop-ok">Verstanden</button>
    </div>
  `;
  const close = () => modal.classList.add('hidden');
  modal.querySelector('#drug-pop-close').addEventListener('click', close);
  modal.querySelector('#drug-pop-ok').addEventListener('click', close);
  modal.addEventListener('click', (e) => { if (e.target === modal) close(); }, { once: true });
}

/**
 * Exact Kinnu Font Size Modal (matches Michael's Screenshot 1!)
 */
export function openFontSizeModal({ scale, everywhere, onChange }) {
  let curScale = scale || 1;
  let curEverywhere = Boolean(everywhere);
  const modal = document.getElementById('modal-root');
  modal.classList.remove('hidden');

  const apply = () => {
    document.documentElement.style.setProperty('--lesson-font-scale', String(curScale));
    document.documentElement.classList.toggle('font-scale-all', curEverywhere);
    onChange({ lessonFontScale: curScale, fontEverywhere: curEverywhere });
  };

  modal.innerHTML = `
    <div class="modal-card" style="max-width:360px;">
      <div style="font-size:13px;font-weight:900;color:#6B7280;">AA Schriftgröße</div>
      <h3 style="color:var(--coral);font-size:20px;margin:8px 0 4px;">Schriftgröße anpassen</h3>
      <div id="font-scale-preview" class="mono" style="font-size:13px;font-weight:800;color:#4B5563;">${Math.round(curScale * 100)}%</div>

      <div class="font-modal-controls">
        <button class="font-modal-btn" id="fm-dec" aria-label="Kleiner">A−</button>
        <button class="font-modal-btn" id="fm-reset" aria-label="Zurücksetzen" title="Standard 100%">↺</button>
        <button class="font-modal-btn" id="fm-inc" aria-label="Größer">A+</button>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;gap:14px;text-align:left;padding:12px 2px 16px;border-top:1px solid #E5E7EB;">
        <div>
          <div style="font-weight:900;font-size:15px;color:#111827;">Überall anwenden</div>
          <div style="font-size:12.5px;color:#6B7280;font-weight:600;margin-top:2px;">
            Wenn aktiv, nutzen alle Elemente der App deine gewählte Schriftgröße.
          </div>
        </div>
        <label class="switch">
          <input type="checkbox" id="fm-everywhere" ${curEverywhere ? 'checked' : ''} />
          <span class="switch-slider"></span>
        </label>
      </div>

      <button class="btn-coral-full" id="fm-close">Fertig</button>
    </div>
  `;

  const preview = modal.querySelector('#font-scale-preview');
  const updatePreview = () => { preview.textContent = `${Math.round(curScale * 100)}%`; };

  modal.querySelector('#fm-dec').addEventListener('click', () => {
    curScale = Math.max(0.8, Number((curScale - 0.1).toFixed(2)));
    updatePreview();
    apply();
  });
  modal.querySelector('#fm-reset').addEventListener('click', () => {
    curScale = 1;
    updatePreview();
    apply();
  });
  modal.querySelector('#fm-inc').addEventListener('click', () => {
    curScale = Math.min(1.4, Number((curScale + 0.1).toFixed(2)));
    updatePreview();
    apply();
  });
  modal.querySelector('#fm-everywhere').addEventListener('change', (e) => {
    curEverywhere = e.target.checked;
    apply();
  });
  modal.querySelector('#fm-close').addEventListener('click', () => modal.classList.add('hidden'));
}

export function renderLessonReader({
  rootEl,
  pathway,
  tile,
  focusSectionId = null,
  profile,
  onProfilePatch,
  onClose,
  onStartQuiz,
  onOpenLightbox
}) {
  rootEl.classList.remove('hidden');
  rootEl.classList.add('fullscreen');

  let lightMode = Boolean(profile.readerLightMode);

  function render() {
    const sections = tile.lesson?.sections || [];
    rootEl.innerHTML = `
      <div class="reader-shell" style="background:${lightMode ? '#F4F3EF' : '#000000'};">
        <header class="reader-topbar" style="background:${lightMode ? '#FFFFFF' : 'rgba(0,0,0,0.94)'};border-bottom-color:${lightMode ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.09)'};">
          <button class="session-close-x" id="reader-close-btn" aria-label="Schließen" style="color:${lightMode ? '#111827' : '#FFFFFF'};">✕</button>
          <div class="reader-title-center" style="color:${pathway.accent}">${tile.title}</div>
          <div style="display:flex;gap:6px;align-items:center;">
            <button class="font-size-btn" id="reader-aa-btn" aria-label="Schriftgröße">AA</button>
            <button class="font-size-btn" id="reader-theme-btn" aria-label="Hell/Dunkel">${lightMode ? '🌙' : '☀️'}</button>
          </div>
        </header>

        <main class="reader-scroll" id="reader-scroll">
          ${sections.map((sec) => `
            <article class="lesson-section-card ${lightMode ? 'light-reader-card' : ''}" id="sec-${sec.id}"
              style="${lightMode ? 'background:#FFFFFF;color:#1F2937;border-color:rgba(0,0,0,0.08);' : ''}">
              ${renderSectionContentHTML(sec)}
            </article>
          `).join('')}

          ${onStartQuiz ? `
            <div style="padding:8px 4px 10px;">
              <button class="btn-coral-full" id="reader-quiz-btn">
                ⚡ Kachel im Lern- &amp; Quiz-Flow starten
              </button>
            </div>
          ` : ''}

          <div style="text-align:center;padding:12px 0 8px;color:#6B7280;font-size:12px;font-weight:800;">
            Tippe auf 💊 Wirkstoff-Chips für österreichische Dosierungen &amp; Caves
          </div>
        </main>
      </div>
    `;

    wireSectionInteractions(rootEl, onOpenLightbox);

    rootEl.querySelector('#reader-close-btn').addEventListener('click', () => {
      rootEl.classList.add('hidden');
      rootEl.classList.remove('fullscreen');
      onClose();
    });

    rootEl.querySelector('#reader-aa-btn').addEventListener('click', () => {
      openFontSizeModal({
        scale: profile.lessonFontScale || 1,
        everywhere: profile.fontEverywhere,
        onChange: (patch) => {
          Object.assign(profile, patch);
          onProfilePatch(patch);
        }
      });
    });

    rootEl.querySelector('#reader-theme-btn').addEventListener('click', () => {
      lightMode = !lightMode;
      profile.readerLightMode = lightMode;
      onProfilePatch({ readerLightMode: lightMode });
      render();
    });

    const quizBtn = rootEl.querySelector('#reader-quiz-btn');
    if (quizBtn) {
      quizBtn.addEventListener('click', () => {
        rootEl.classList.add('hidden');
        rootEl.classList.remove('fullscreen');
        onStartQuiz(pathway.id, tile.id);
      });
    }

    if (focusSectionId) {
      requestAnimationFrame(() => {
        const target = rootEl.querySelector(`#sec-${CSS.escape(focusSectionId)}`);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }

  render();
}

function escapeAttr(str) {
  return String(str).replace(/"/g, '&quot;');
}
