/**
 * Authentic Kinnu v2.0 Interleaved Session Controller (● Read -> 🛡 Test -> ↻ Retry Loop)
 * Supports:
 *  - Integrated Reading Cards (●) with drug chips, SVG figures, clinical photos, Edit / AA / Dark-Light bar
 *  - 6 Quiz Types: Cloze, 4-Option MCQ, Binary Swipe Up/Down, Range Slider, Matching (4 pairs), Image Hotspot (Pin!)
 *  - Boss-Case continuity banners
 *  - Automatic Mistake Retry Loop at end of session
 *  - Visible FSRS Next-Review Feedback chip
 *  - Confetti Celebration on Completion
 */

import { reviewCard, formatNextReviewLabel } from '../core/fsrs.js';
import { playSuccess, playFail, playFlip, playComplete } from '../core/sound.js';
import { renderSectionContentHTML, wireSectionInteractions, openFontSizeModal } from './lessonReader.js';

export class SessionController {
  constructor({
    rootEl,
    steps, // Array of { kind: 'read', pathwayId, tileId, sectionId } | { kind: 'card', card, mode, isBonusReview? }
    pathwaysMap,
    state,
    sessionTitle = 'Smart Session',
    isChallenge = false,
    initialIndex = 0,
    initialResults = [],
    onSectionLearned,
    onEditLesson,
    onCardReviewed,
    onIgnoreCard,
    onEditCard,
    onLookUp,
    onProfilePatch,
    onOpenLightbox,
    onPauseSave,
    onFinish,
    onCancel
  }) {
    this.root = rootEl;
    this.steps = steps.slice();
    this.pathwaysMap = pathwaysMap;
    this.state = state;
    this.sessionTitle = sessionTitle;
    this.isChallenge = isChallenge;
    this.index = initialIndex;
    this.results = initialResults.slice(); // 'ok' | 'fail' | 'ignored' | 'read'
    this.startedAt = Date.now();
    this.retriedCardIds = new Set();

    this.onSectionLearned = onSectionLearned;
    this.onEditLesson = onEditLesson;
    this.onCardReviewed = onCardReviewed;
    this.onIgnoreCard = onIgnoreCard;
    this.onEditCard = onEditCard;
    this.onLookUp = onLookUp;
    this.onProfilePatch = onProfilePatch;
    this.onOpenLightbox = onOpenLightbox;
    this.onPauseSave = onPauseSave;
    this.onFinish = onFinish;
    this.onCancel = onCancel;

    this.answered = false;
    this.revealed = false;
    this.rangeValue = null;
    this.challengeTimer = null;
    this.challengeSecondsLeft = isChallenge ? 20 : 0;

    this.root.classList.remove('hidden');
    this.root.classList.add('fullscreen');
    this.renderCurrent();
  }

  destroyTimer() {
    if (this.challengeTimer) {
      clearInterval(this.challengeTimer);
      this.challengeTimer = null;
    }
  }

  getStepPathway(step) {
    const pid = step.kind === 'read' ? step.pathwayId : step.card.pathwayId;
    return this.pathwaysMap.get(pid) || { id: pid, title: 'Klinik', accent: '#AF4D6C', tiles: [] };
  }

  renderProgressBar(activeAccent) {
    const mainSteps = [];
    const bonusSteps = [];
    this.steps.forEach((st, idx) => {
      if (st.isBonusReview) bonusSteps.push({ st, idx });
      else mainSteps.push({ st, idx });
    });

    const renderPip = ({ st, idx }) => {
      const res = this.results[idx];
      const isCur = idx === this.index;
      if (st.kind === 'read') {
        return `
          <span class="step-pip ${isCur ? 'current' : ''} ${res === 'read' ? 'done-ok' : ''}">
            <span class="step-pip-circle"></span>
            ${isCur ? '<span class="shield-pointer"></span>' : ''}
          </span>
        `;
      }
      const pw = this.getStepPathway(st);
      const fill = res === 'ok' ? '#22C55E' : res === 'fail' ? '#EF4444' : (st.isBonusReview ? pw.accent : 'rgba(0,0,0,0.34)');
      return `
        <span class="step-pip ${isCur ? 'current' : ''} ${res === 'ok' ? 'done-ok' : ''} ${res === 'fail' ? 'done-fail' : ''}">
          <svg viewBox="0 0 16 18" width="13" height="15">
            <path d="M8 1L15 3.6V8.8C15 13 11.9 15.9 8 17C4.1 15.9 1 13 1 8.8V3.6L8 1Z" fill="${isCur && !res ? '#FFFFFF' : fill}"/>
          </svg>
          ${isCur ? '<span class="shield-pointer"></span>' : ''}
        </span>
      `;
    };

    return `
      <div class="session-progress-pills">
        <div class="progress-pill-main" style="background:${activeAccent}CC;">
          ${mainSteps.map(renderPip).join('')}
        </div>
        ${bonusSteps.length ? `
          <div class="progress-pill-bonus" title="Fällige Wiederholungs-Shields">
            ${bonusSteps.map(renderPip).join('')}
          </div>
        ` : ''}
      </div>
    `;
  }

  renderCurrent() {
    this.destroyTimer();
    if (this.index >= this.steps.length) {
      this.renderSummary();
      return;
    }

    const step = this.steps[this.index];
    if (step.kind === 'read') {
      this.renderReadStep(step);
    } else {
      this.renderCardStep(step);
    }
  }

  /* =========================================================
     INTEGRATED READING STEP (●): MATCHES KINNU SCREENSHOTS!
     ========================================================= */
  renderReadStep(step) {
    const pw = this.getStepPathway(step);
    const tile = pw.tiles.find((t) => t.id === step.tileId);
    const sec = tile?.lesson?.sections?.find((s) => s.id === step.sectionId);
    if (!tile || !sec) {
      this.results[this.index] = 'read';
      this.advance();
      return;
    }

    const isLight = Boolean(this.state.profile.readerLightMode);

    this.root.innerHTML = `
      <div class="session-shell">
        <div class="session-topbar">
          <button class="session-close-x" id="session-close-btn" aria-label="Session pausieren">✕</button>
          ${this.renderProgressBar(pw.accent)}
        </div>

        <article class="read-card-outer ${isLight ? 'light-reader' : ''}">
          <div class="read-card-scroll" id="read-card-scroll">
            <div style="font-size:11.5px;font-weight:900;text-transform:uppercase;letter-spacing:0.05em;color:${pw.accent};margin-bottom:6px;">
              ● Kontext lernen · ${pw.title}
            </div>
            ${renderSectionContentHTML(sec)}
          </div>

          <div class="read-card-footer">
            <span style="font-size:12px;font-weight:800;color:${isLight ? '#6B7280' : '#8A909E'};">
              ${tile.title}
            </span>
            <button class="read-next-pill" id="btn-read-next" style="background:${pw.accent};">
              Weiter
            </button>
          </div>
        </article>

        <div class="read-util-bar">
          <div style="font-size:12px;font-weight:800;color:#8A909E;">💊 Chips antippbar</div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button class="session-util-pill dark" id="btn-read-edit">Bearbeiten</button>
            <button class="session-util-pill dark" id="btn-read-aa" style="font-weight:900;">AA</button>
            <div class="theme-toggle-pill" id="btn-read-theme" role="button" aria-label="Hell/Dunkel umschalten">
              <span class="theme-toggle-opt ${!isLight ? 'active' : ''}">🌙</span>
              <span class="theme-toggle-opt ${isLight ? 'active' : ''}">☀️</span>
            </div>
          </div>
        </div>
      </div>
    `;

    wireSectionInteractions(this.root, this.onOpenLightbox);

    this.root.querySelector('#session-close-btn').addEventListener('click', () => this.openPauseModal());
    this.root.querySelector('#btn-read-next').addEventListener('click', () => {
      playFlip();
      this.results[this.index] = 'read';
      this.onSectionLearned(sec.id);
      this.advance();
    });

    this.root.querySelector('#btn-read-aa').addEventListener('click', () => {
      openFontSizeModal({
        scale: this.state.profile.lessonFontScale || 1,
        everywhere: this.state.profile.fontEverywhere,
        onChange: (patch) => {
          Object.assign(this.state.profile, patch);
          this.onProfilePatch(patch);
        }
      });
    });

    this.root.querySelector('#btn-read-theme').addEventListener('click', () => {
      const next = !this.state.profile.readerLightMode;
      this.state.profile.readerLightMode = next;
      this.onProfilePatch({ readerLightMode: next });
      this.renderReadStep(step);
    });

    this.root.querySelector('#btn-read-edit').addEventListener('click', () => {
      this.openInlineLessonEditor(sec, step);
    });
  }

  openInlineLessonEditor(sec, step) {
    const modal = document.getElementById('modal-root');
    modal.classList.remove('hidden');
    modal.innerHTML = `
      <div class="modal-card dark" style="max-width:440px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <h3 style="margin:0;font-size:18px;">✎ Lektionstext bearbeiten</h3>
          <button id="ledit-close" style="color:#9CA3AF;font-size:20px;font-weight:900;">✕</button>
        </div>
        <div class="form-group">
          <label class="form-label">Überschrift</label>
          <input class="form-input" id="ledit-head" value="${sec.heading}" />
        </div>
        <div class="form-group">
          <label class="form-label">Absätze (durch Leerzeile trennen)</label>
          <textarea class="form-textarea" id="ledit-paras" style="min-height:130px;">${(sec.paragraphs || []).join('\n\n')}</textarea>
        </div>
        <div class="form-group">
          <label class="form-label">Praxisstandard Österreich / eigene Merkhilfe</label>
          <textarea class="form-textarea" id="ledit-at" style="min-height:64px;">${sec.austriaNote || ''}</textarea>
        </div>
        <button class="btn-coral-full" id="ledit-save">Speichern &amp; übernehmen</button>
      </div>
    `;
    modal.querySelector('#ledit-close').addEventListener('click', () => modal.classList.add('hidden'));
    modal.querySelector('#ledit-save').addEventListener('click', () => {
      const heading = modal.querySelector('#ledit-head').value.trim() || sec.heading;
      const paragraphs = modal.querySelector('#ledit-paras').value.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
      const austriaNote = modal.querySelector('#ledit-at').value.trim();
      const patch = { heading, paragraphs: paragraphs.length ? paragraphs : sec.paragraphs, ...(austriaNote ? { austriaNote } : {}) };
      Object.assign(sec, patch);
      this.onEditLesson(sec.id, patch);
      modal.classList.add('hidden');
      this.renderReadStep(step);
    });
  }

  /* =========================================================
     QUIZ CARD STEP (🛡): 6 QUESTION TYPES + RETRY LOOP
     ========================================================= */
  renderCardStep(step) {
    const card = step.card;
    const pw = this.getStepPathway(step);
    this.answered = false;
    this.revealed = false;
    if (card.type === 'range') {
      this.rangeValue = Math.round((card.min + card.max) / 2);
    }

    const modeLabel = this.isChallenge
      ? `Challenge · Runde ${this.index + 1}/${this.steps.length}`
      : step.isRetry
        ? '↻ Wiederholung'
        : card.caseHeader
          ? 'Boss-Case'
          : card.isCase
            ? 'Nachtdienst-Fall'
            : step.mode === 'shield'
              ? 'Memory Shield'
              : 'Neues Wissen';

    this.root.innerHTML = `
      <div class="session-shell">
        <div class="session-topbar">
          <button class="session-close-x" id="session-close-btn" aria-label="Session beenden">✕</button>
          ${this.renderProgressBar(pw.accent)}
          ${this.isChallenge ? `<div class="mono" id="challenge-timer-badge" style="font-size:13px;font-weight:900;color:#F2B830;min-width:34px;text-align:right;">20s</div>` : ''}
        </div>

        <div class="quiz-card-outer" id="quiz-card-outer" style="background:${pw.accent};">
          <svg class="quiz-card-arch" viewBox="0 0 400 22" preserveAspectRatio="none">
            <path d="M0,0 L400,0 L400,22 Q200,-6 0,22 Z" fill="#000000" opacity="0.22"/>
            <path d="M165,20 Q200,2 235,20" fill="${pw.accent}"/>
          </svg>

          <div class="quiz-card-inner" id="quiz-card-inner">
            ${this.renderCardBody(card)}
          </div>

          <div class="quiz-card-footer">
            <span class="quiz-mode-tag">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
                <path d="M12 2L4 5v6.1c0 5 3.4 9.7 8 10.9 4.6-1.2 8-5.9 8-10.9V5l-8-3zm-1 13l-3-3 1.4-1.4L11 12.2l4.6-4.6L17 9l-6 6z"/>
              </svg>
              ${modeLabel}
            </span>
            <span>${pw.title}</span>
          </div>
        </div>

        <div class="session-bottom-bar">
          <button class="session-util-pill ignore" id="btn-ignore-q" style="background:${pw.accent}88;">
            <span>👁</span>
            <span>Frage ignorieren</span>
          </button>
          <div class="session-util-right">
            <button class="session-util-pill dark" id="btn-edit-q">Bearbeiten</button>
            <button class="session-util-pill dark" id="btn-lookup-q">Nachschlagen</button>
          </div>
        </div>
      </div>
    `;

    this.bindCardInteractions(card, step);
    this.bindUtilityBar(card);

    if (this.isChallenge) {
      this.challengeSecondsLeft = 20;
      const badge = this.root.querySelector('#challenge-timer-badge');
      this.challengeTimer = setInterval(() => {
        this.challengeSecondsLeft--;
        if (badge) badge.textContent = `${Math.max(0, this.challengeSecondsLeft)}s`;
        if (this.challengeSecondsLeft <= 0 && !this.answered) {
          this.destroyTimer();
          this.forceTimeout(card, step);
        }
      }, 1000);
    }
  }

  renderCardBody(card) {
    const caseHeader = card.caseHeader
      ? `<div class="boss-case-banner">🩺 <strong>${card.caseHeader.title}</strong><br/>${card.caseHeader.vitals}</div>`
      : '';
    const caseTag = !card.caseHeader && card.isCase ? `<div class="quiz-case-badge">🩺 Nachtdienst-Case</div>` : '';

    const mediaHtml = card.image && card.type !== 'hotspot' ? `
      <div class="quiz-media-box">
        <img src="${card.image.src}" alt="${card.image.alt || 'Klinischer Befund'}" id="quiz-img-zoom" />
        <span class="quiz-media-zoom-hint">🔍 Vergrößern</span>
      </div>
    ` : '';

    if (card.type === 'cloze') {
      const renderedText = card.prompt.replace(/\{\{(.+?)\}\}/g, (_, ans) => `<span class="cloze-blank" data-cloze-blank>${ans}</span>`);
      return `
        <div class="quiz-prompt-block" id="cloze-tap-area" style="cursor:pointer;">
          ${caseHeader}${caseTag}${mediaHtml}
          <p class="quiz-question-text">${renderedText}</p>
          <div class="tap-reveal-hint" id="cloze-hint">Tippen zum Aufdecken</div>
        </div>
        <div id="quiz-feedback-slot"></div>
        <div class="quiz-cta-row hidden" id="cloze-actions">
          <button class="quiz-pill-btn forgot" id="btn-cloze-forgot">Vergessen</button>
          <button class="quiz-pill-btn remembered" id="btn-cloze-remembered">Gewusst</button>
        </div>
      `;
    }

    if (card.type === 'binary') {
      return `
        <div class="binary-arena" id="binary-arena">
          <button type="button" class="binary-choice-pill" id="binary-top" data-bin-idx="0">${card.options[0]}</button>
          <div class="binary-center-prompt" id="binary-center">
            <div class="binary-arrow">↑</div>
            ${caseHeader}${caseTag}${mediaHtml}
            <p class="quiz-question-text" style="font-size:17.5px;">${card.prompt}</p>
            <div class="binary-arrow">↓</div>
          </div>
          <button type="button" class="binary-choice-pill" id="binary-bottom" data-bin-idx="1">${card.options[1]}</button>
        </div>
        <div id="quiz-feedback-slot"></div>
        <div class="hidden" id="binary-next-wrap" style="margin-top:8px;">
          <button class="quiz-pill-btn" id="btn-next-card" style="width:100%;">Weiter</button>
        </div>
      `;
    }

    if (card.type === 'range') {
      return `
        <div class="quiz-prompt-block" style="margin-top:4px;">
          ${caseHeader}${caseTag}${mediaHtml}
          <p class="quiz-question-text" style="font-size:17.5px;">${card.prompt}</p>
          <div class="range-box">
            <div class="range-value-readout" id="range-readout">${this.rangeValue} ${card.unit || ''}</div>
            <input type="range" class="range-slider" id="range-slider"
              min="${card.min}" max="${card.max}" step="${card.step || 1}" value="${this.rangeValue}" />
            <div class="range-bounds">
              <span>${card.min} ${card.unit || ''}</span>
              <span>${card.max} ${card.unit || ''}</span>
            </div>
          </div>
        </div>
        <div id="quiz-feedback-slot"></div>
        <div class="quiz-cta-row">
          <button class="quiz-pill-btn ghost" id="btn-range-idk">Ich weiß es nicht</button>
          <button class="quiz-pill-btn" id="btn-range-submit">Prüfen</button>
        </div>
      `;
    }

    if (card.type === 'matching') {
      const leftItems = card.pairs.map((p, idx) => ({ idx, text: p.left }));
      const rightItems = card.pairs.map((p, idx) => ({ idx, text: p.right })).sort(() => Math.random() - 0.5);
      return `
        <div>
          <div class="quiz-prompt-block" style="margin-bottom:8px;">
            ${caseHeader}
            <div class="quiz-case-badge">🔗 Zuordnen · Tippe zusammengehörige Paare</div>
            <p class="quiz-question-text" style="font-size:17px;">${card.prompt}</p>
          </div>
          <div class="matching-grid" id="matching-grid">
            <div class="match-col">
              ${leftItems.map((it) => `<button type="button" class="match-chip" data-match-side="left" data-pair-id="${it.idx}">${it.text}</button>`).join('')}
            </div>
            <div class="match-col">
              ${rightItems.map((it) => `<button type="button" class="match-chip" data-match-side="right" data-pair-id="${it.idx}">${it.text}</button>`).join('')}
            </div>
          </div>
        </div>
        <div id="quiz-feedback-slot"></div>
        <div class="hidden" id="match-next-wrap" style="margin-top:8px;">
          <button class="quiz-pill-btn" id="btn-match-continue" style="width:100%;">Weiter</button>
        </div>
      `;
    }

    if (card.type === 'hotspot') {
      return `
        <div>
          <div class="quiz-prompt-block" style="margin-bottom:8px;">
            ${caseHeader}
            <div class="quiz-case-badge">📍 Bild-Hotspot · Tippe direkt auf den Befund</div>
            <p class="quiz-question-text" style="font-size:16.5px;">${card.prompt}</p>
          </div>
          <div class="hotspot-stage" id="hotspot-stage">
            <img src="${card.image.src}" alt="${card.image.alt || 'Klinischer Befund'}" id="hotspot-img" />
          </div>
        </div>
        <div id="quiz-feedback-slot"></div>
        <div class="quiz-cta-row">
          <button class="quiz-pill-btn ghost" id="btn-hs-zoom">🔍 Vergrößern</button>
          <button class="quiz-pill-btn" id="btn-hs-next" disabled>Weiter</button>
        </div>
      `;
    }

    // Default: 4-Option MCQ
    return `
      <div>
        <div class="quiz-prompt-block" style="margin-bottom:12px;">
          ${caseHeader}${caseTag}${mediaHtml}
          <p class="quiz-question-text" style="font-size:17.5px;">${card.prompt}</p>
        </div>
        <div class="mcq-stack" id="mcq-stack">
          ${card.options.map((opt, idx) => `
            <button type="button" class="mcq-option" data-mcq-idx="${idx}">
              <span>${opt}</span>
              <span data-mcq-mark></span>
            </button>
          `).join('')}
        </div>
      </div>
      <div id="quiz-feedback-slot"></div>
      <div class="quiz-cta-row">
        <button class="quiz-pill-btn ghost" id="btn-mcq-idk">Ich weiß es nicht</button>
        <button class="quiz-pill-btn" id="btn-mcq-continue" disabled>Weiter</button>
      </div>
    `;
  }

  bindCardInteractions(card, step) {
    const imgZoom = this.root.querySelector('#quiz-img-zoom');
    if (imgZoom && card.image) {
      imgZoom.addEventListener('click', (e) => {
        e.stopPropagation();
        this.onOpenLightbox(card.image.src, card.image.caption || card.image.alt || '');
      });
    }

    if (card.type === 'cloze') {
      const area = this.root.querySelector('#cloze-tap-area');
      const reveal = () => {
        if (this.revealed) return;
        this.revealed = true;
        playFlip();
        this.root.querySelectorAll('[data-cloze-blank]').forEach((b) => b.classList.add('revealed'));
        this.root.querySelector('#cloze-hint').classList.add('hidden');
        this.root.querySelector('#cloze-actions').classList.remove('hidden');
        if (card.explanation) this.showExplanation(card.explanation);
      };
      area.addEventListener('click', reveal);
      this.root.querySelector('#btn-cloze-forgot').addEventListener('click', () => this.completeCloze(card, step, false, 1));
      this.root.querySelector('#btn-cloze-remembered').addEventListener('click', () => this.completeCloze(card, step, true, 3));
      return;
    }

    if (card.type === 'binary') {
      const topBtn = this.root.querySelector('#binary-top');
      const botBtn = this.root.querySelector('#binary-bottom');
      const arena = this.root.querySelector('#binary-arena');
      const center = this.root.querySelector('#binary-center');

      const choose = (idx) => {
        if (this.answered) return;
        this.answered = true;
        this.destroyTimer();
        const isCorrect = idx === card.answerIndex;
        [topBtn, botBtn].forEach((b, i) => {
          b.disabled = true;
          if (i === card.answerIndex) b.classList.add('correct');
          else if (i === idx) b.classList.add('wrong');
          else b.classList.add('dimmed');
        });
        if (isCorrect) playSuccess();
        else playFail();
        const fsrsChip = this.recordFSRSAndRetry(card, step, isCorrect, isCorrect ? 3 : 1);
        this.showExplanation(`${card.explanation || ''}${fsrsChip}`);
        this.root.querySelector('#binary-next-wrap').classList.remove('hidden');
        this.root.querySelector('#btn-next-card').addEventListener('click', () => this.advance());
      };

      topBtn.addEventListener('click', () => choose(0));
      botBtn.addEventListener('click', () => choose(1));

      let startY = null;
      arena.addEventListener('pointerdown', (e) => {
        if (this.answered || e.target.closest('img')) return;
        startY = e.clientY;
      });
      arena.addEventListener('pointermove', (e) => {
        if (startY === null || this.answered) return;
        const dy = Math.max(-70, Math.min(70, e.clientY - startY));
        center.style.transform = `translateY(${dy * 0.55}px)`;
        topBtn.classList.toggle('hover-target', dy < -28);
        botBtn.classList.toggle('hover-target', dy > 28);
      });
      arena.addEventListener('pointerup', (e) => {
        if (startY === null || this.answered) return;
        const dy = e.clientY - startY;
        startY = null;
        center.style.transform = '';
        topBtn.classList.remove('hover-target');
        botBtn.classList.remove('hover-target');
        if (dy < -42) choose(0);
        else if (dy > 42) choose(1);
      });
      return;
    }

    if (card.type === 'range') {
      const slider = this.root.querySelector('#range-slider');
      const readout = this.root.querySelector('#range-readout');
      const submitBtn = this.root.querySelector('#btn-range-submit');
      const idkBtn = this.root.querySelector('#btn-range-idk');

      slider.addEventListener('input', () => {
        this.rangeValue = Number(slider.value);
        readout.textContent = `${this.rangeValue} ${card.unit || ''}`;
      });

      const evaluate = (gaveUp = false) => {
        if (this.answered) {
          this.advance();
          return;
        }
        this.answered = true;
        this.destroyTimer();
        slider.disabled = true;
        const tol = card.tolerance ?? 0;
        const isCorrect = !gaveUp && Math.abs(this.rangeValue - card.answer) <= tol;
        if (isCorrect) playSuccess();
        else playFail();
        const fsrsChip = this.recordFSRSAndRetry(card, step, isCorrect, isCorrect ? 3 : 1);
        const verdict = isCorrect
          ? `✅ Treffer! Zielwert: <strong>${card.answer} ${card.unit || ''}</strong>`
          : `❌ Zielwert: <strong>${card.answer} ${card.unit || ''}</strong> (Toleranz ±${tol})`;
        this.showExplanation(`${verdict}${card.explanation ? `<br/>${card.explanation}` : ''}${fsrsChip}`);
        idkBtn.classList.add('hidden');
        submitBtn.textContent = 'Weiter';
        submitBtn.style.gridColumn = '1 / -1';
      };

      submitBtn.addEventListener('click', () => evaluate(false));
      idkBtn.addEventListener('click', () => evaluate(true));
      return;
    }

    if (card.type === 'matching') {
      let selectedLeft = null;
      let selectedRight = null;
      let mistakes = 0;
      let matchedCount = 0;
      const totalPairs = card.pairs.length;
      const chips = Array.from(this.root.querySelectorAll('.match-chip'));

      const checkPair = () => {
        if (!selectedLeft || !selectedRight) return;
        const lid = selectedLeft.dataset.pairId;
        const rid = selectedRight.dataset.pairId;
        const lEl = selectedLeft;
        const rEl = selectedRight;
        selectedLeft = null;
        selectedRight = null;
        lEl.classList.remove('selected');
        rEl.classList.remove('selected');

        if (lid === rid) {
          playFlip();
          lEl.classList.add('matched');
          rEl.classList.add('matched');
          lEl.disabled = true;
          rEl.disabled = true;
          matchedCount++;
          if (matchedCount === totalPairs) {
            this.answered = true;
            this.destroyTimer();
            const isCorrect = mistakes <= 1;
            if (isCorrect) playSuccess();
            else playFail();
            const fsrsChip = this.recordFSRSAndRetry(card, step, isCorrect, mistakes === 0 ? 3 : mistakes === 1 ? 2 : 1);
            this.showExplanation(`✅ Alle ${totalPairs} Paare zugeordnet (${mistakes === 0 ? 'fehlerfrei!' : `${mistakes} Fehlversuch(e)`}).${card.explanation ? `<br/>${card.explanation}` : ''}${fsrsChip}`);
            this.root.querySelector('#match-next-wrap').classList.remove('hidden');
            this.root.querySelector('#btn-match-continue').addEventListener('click', () => this.advance());
          }
        } else {
          mistakes++;
          playFail();
          lEl.classList.add('shake');
          rEl.classList.add('shake');
          setTimeout(() => {
            lEl.classList.remove('shake');
            rEl.classList.remove('shake');
          }, 340);
        }
      };

      chips.forEach((btn) => {
        btn.addEventListener('click', () => {
          if (this.answered || btn.disabled) return;
          const side = btn.dataset.matchSide;
          if (side === 'left') {
            if (selectedLeft) selectedLeft.classList.remove('selected');
            selectedLeft = btn;
            btn.classList.add('selected');
          } else {
            if (selectedRight) selectedRight.classList.remove('selected');
            selectedRight = btn;
            btn.classList.add('selected');
          }
          checkPair();
        });
      });
      return;
    }

    if (card.type === 'hotspot') {
      const stage = this.root.querySelector('#hotspot-stage');
      const img = this.root.querySelector('#hotspot-img');
      const nextBtn = this.root.querySelector('#btn-hs-next');
      const zoomBtn = this.root.querySelector('#btn-hs-zoom');

      zoomBtn.addEventListener('click', () => {
        this.onOpenLightbox(card.image.src, card.image.caption || card.image.alt || '');
      });

      stage.addEventListener('click', (e) => {
        if (this.answered) return;
        const rect = img.getBoundingClientRect();
        const px = ((e.clientX - rect.left) / rect.width) * 100;
        const py = ((e.clientY - rect.top) / rect.height) * 100;
        if (px < 0 || px > 100 || py < 0 || py > 100) return;

        this.answered = true;
        this.destroyTimer();

        // Render user's tapped pin
        const pin = document.createElement('div');
        pin.className = 'hotspot-pin';
        pin.style.left = `${px}%`;
        pin.style.top = `${py}%`;
        stage.appendChild(pin);

        // Evaluate against target zone(s)
        const targets = card.targets || [card.target];
        let isCorrect = false;
        for (const t of targets) {
          const rx = t.rx || 16;
          const ry = t.ry || 18;
          const normDist = Math.pow((px - t.x) / rx, 2) + Math.pow((py - t.y) / ry, 2);
          if (normDist <= 1.25) isCorrect = true;

          const zone = document.createElement('div');
          zone.className = 'hotspot-target-zone';
          zone.style.left = `${t.x}%`;
          zone.style.top = `${t.y}%`;
          zone.style.width = `${rx * 2}%`;
          zone.style.height = `${ry * 2}%`;
          stage.appendChild(zone);
        }

        if (isCorrect) playSuccess();
        else playFail();

        const fsrsChip = this.recordFSRSAndRetry(card, step, isCorrect, isCorrect ? 3 : 1);
        const label = isCorrect ? '✅ Befund exakt markiert!' : '❌ Knapp daneben! Der grüne Bereich markiert den Zielbefund.';
        this.showExplanation(`${label}${card.explanation ? `<br/>${card.explanation}` : ''}${fsrsChip}`);
        nextBtn.disabled = false;
      });

      nextBtn.addEventListener('click', () => this.advance());
      return;
    }

    // Default: 4-Option MCQ
    const opts = Array.from(this.root.querySelectorAll('.mcq-option'));
    const idkBtn = this.root.querySelector('#btn-mcq-idk');
    const contBtn = this.root.querySelector('#btn-mcq-continue');

    const resolveMCQ = (pickedIdx) => {
      if (this.answered) return;
      this.answered = true;
      this.destroyTimer();
      const isCorrect = pickedIdx === card.answerIndex;
      opts.forEach((btn, i) => {
        btn.disabled = true;
        const mark = btn.querySelector('[data-mcq-mark]');
        if (i === card.answerIndex) {
          btn.classList.add('correct');
          mark.textContent = '✓';
        } else if (i === pickedIdx) {
          btn.classList.add('wrong');
          mark.textContent = '✕';
        } else {
          btn.classList.add('dimmed');
        }
      });
      if (isCorrect) playSuccess();
      else playFail();
      const fsrsChip = this.recordFSRSAndRetry(card, step, isCorrect, isCorrect ? 3 : 1);
      this.showExplanation(`${card.explanation || ''}${fsrsChip}`);
      idkBtn.disabled = true;
      contBtn.disabled = false;
    };

    opts.forEach((btn) => btn.addEventListener('click', () => resolveMCQ(Number(btn.dataset.mcqIdx))));
    idkBtn.addEventListener('click', () => resolveMCQ(-1));
    contBtn.addEventListener('click', () => this.advance());
  }

  forceTimeout(card, step) {
    playFail();
    this.answered = true;
    this.recordFSRSAndRetry(card, step, false, 1);
    this.showExplanation(`⏱ Zeit abgelaufen! ${card.explanation || ''}`);
    setTimeout(() => this.advance(), 1400);
  }

  showExplanation(html) {
    const slot = this.root.querySelector('#quiz-feedback-slot');
    if (slot) {
      slot.innerHTML = `<div class="quiz-explanation">${html}</div>`;
      const scroller = this.root.querySelector('#quiz-card-inner');
      if (scroller) {
        requestAnimationFrame(() => { scroller.scrollTop = scroller.scrollHeight; });
      }
    }
  }

  recordFSRSAndRetry(card, step, isCorrect, rating) {
    this.results[this.index] = isCorrect ? 'ok' : 'fail';
    const nextState = reviewCard(this.state.progress[card.id], rating);
    this.onCardReviewed(card.id, nextState, isCorrect);

    // Automatic In-Session Retry Loop on mistakes (non-challenge)!
    if (!isCorrect && !this.isChallenge && !this.retriedCardIds.has(card.id)) {
      this.retriedCardIds.add(card.id);
      this.steps.push({ kind: 'card', card, mode: 'shield', isRetry: true, isBonusReview: true });
      return `<div><span class="fsrs-pill">↻ Kommt am Ende dieser Session nochmals zur Festigung</span></div>`;
    }
    const nextLbl = formatNextReviewLabel(nextState);
    return `<div><span class="fsrs-pill">🛡 Schild gestärkt · nächster Review ${nextLbl}</span></div>`;
  }

  completeCloze(card, step, isCorrect, rating) {
    if (this.answered) return;
    this.answered = true;
    if (isCorrect) playSuccess();
    else playFail();
    this.recordFSRSAndRetry(card, step, isCorrect, rating);
    this.advance();
  }

  advance() {
    this.index += 1;
    this.renderCurrent();
  }

  bindUtilityBar(card) {
    this.root.querySelector('#session-close-btn').addEventListener('click', () => {
      if (this.isChallenge) {
        this.destroyTimer();
        this.closeOverlay();
        this.onCancel();
        return;
      }
      this.openPauseModal();
    });

    this.root.querySelector('#btn-ignore-q').addEventListener('click', () => this.openIgnoreConfirmModal(card));
    this.root.querySelector('#btn-edit-q').addEventListener('click', () => this.openInlineEditModal(card));
    this.root.querySelector('#btn-lookup-q').addEventListener('click', () => this.onLookUp(card.pathwayId, card.tileId, card.sectionId || null));
  }

  openPauseModal() {
    const modal = document.getElementById('modal-root');
    modal.classList.remove('hidden');
    modal.innerHTML = `
      <div class="modal-card">
        <div style="font-size:40px;">🩺</div>
        <h3>Session jetzt pausieren?</h3>
        <p>Wir speichern deinen Fortschritt für heute, damit du später genau an diesem Punkt weitermachen kannst.</p>
        <button class="modal-btn-outline" id="pause-yes">Ja, für jetzt pausieren</button>
        <button class="btn-coral-full" id="pause-no">Weiterlernen</button>
      </div>
    `;
    modal.querySelector('#pause-yes').addEventListener('click', () => {
      modal.classList.add('hidden');
      this.destroyTimer();
      this.onPauseSave({
        title: this.sessionTitle,
        steps: this.steps.map((st) =>
          st.kind === 'read'
            ? { kind: 'read', pathwayId: st.pathwayId, tileId: st.tileId, sectionId: st.sectionId }
            : { kind: 'card', cardId: st.card.id, mode: st.mode, isBonusReview: Boolean(st.isBonusReview), isRetry: Boolean(st.isRetry) }
        ),
        index: this.index,
        results: this.results,
        elapsedSeconds: Math.round((Date.now() - this.startedAt) / 1000)
      });
      this.closeOverlay();
    });
    modal.querySelector('#pause-no').addEventListener('click', () => modal.classList.add('hidden'));
  }

  openIgnoreConfirmModal(card) {
    const modal = document.getElementById('modal-root');
    modal.classList.remove('hidden');
    modal.innerHTML = `
      <div class="modal-card">
        <div style="font-size:38px;">👁</div>
        <h3>Du bestimmst, was du dir merken willst</h3>
        <p>Wenn du diese Frage ignorierst, erscheint sie in zukünftigen Sessions nicht mehr. Du kannst sie jederzeit in der Knowledge Bank wieder aktivieren.</p>
        <button class="modal-btn-outline" id="ignore-confirm">Ja, diese Frage ignorieren</button>
        <button class="btn-coral-full" id="ignore-cancel">Abbrechen</button>
      </div>
    `;
    modal.querySelector('#ignore-confirm').addEventListener('click', () => {
      modal.classList.add('hidden');
      this.results[this.index] = 'ignored';
      this.onIgnoreCard(card.id);
      this.advance();
    });
    modal.querySelector('#ignore-cancel').addEventListener('click', () => modal.classList.add('hidden'));
  }

  openInlineEditModal(card) {
    const modal = document.getElementById('modal-root');
    modal.classList.remove('hidden');
    const optionsText = Array.isArray(card.options) ? card.options.join('\n') : '';
    modal.innerHTML = `
      <div class="modal-card dark" style="max-width:440px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <h3 style="margin:0;font-size:18px;">✎ Karte direkt bearbeiten</h3>
          <button id="edit-close" style="color:#9CA3AF;font-size:20px;font-weight:900;">✕</button>
        </div>
        <div class="form-group">
          <label class="form-label">Frage / Lückentext ({{Antwort}})</label>
          <textarea class="form-textarea" id="edit-prompt">${card.prompt}</textarea>
        </div>
        ${Array.isArray(card.options) ? `
          <div class="form-group">
            <label class="form-label">Antwortoptionen (eine pro Zeile)</label>
            <textarea class="form-textarea" id="edit-options" style="min-height:92px;">${optionsText}</textarea>
          </div>
        ` : ''}
        <div class="form-group">
          <label class="form-label">Klinische Erklärung / eigene Merkhilfe</label>
          <textarea class="form-textarea" id="edit-explanation">${card.explanation || ''}</textarea>
        </div>
        <button class="btn-coral-full" id="edit-save">Speichern &amp; übernehmen</button>
      </div>
    `;

    modal.querySelector('#edit-close').addEventListener('click', () => modal.classList.add('hidden'));
    modal.querySelector('#edit-save').addEventListener('click', () => {
      const updated = {
        prompt: modal.querySelector('#edit-prompt').value.trim() || card.prompt,
        explanation: modal.querySelector('#edit-explanation').value.trim()
      };
      const optEl = modal.querySelector('#edit-options');
      if (optEl) {
        const lines = optEl.value.split('\n').map((s) => s.trim()).filter(Boolean);
        if (lines.length >= 2) updated.options = lines;
      }
      Object.assign(card, updated);
      this.onEditCard(card.id, updated);
      modal.classList.add('hidden');
      this.renderCurrent();
    });
  }

  renderSummary() {
    this.destroyTimer();
    playComplete();
    spawnConfetti();

    const cardResults = this.results.filter((r) => r === 'ok' || r === 'fail');
    const ok = cardResults.filter((r) => r === 'ok').length;
    const total = cardResults.length;
    const readCount = this.results.filter((r) => r === 'read').length;
    const pct = total ? Math.round((ok / total) * 100) : 100;
    const seconds = Math.max(15, Math.round((Date.now() - this.startedAt) / 1000));

    let crownWon = null;
    if (this.isChallenge && total >= 6) {
      if (pct === 100) crownWon = 'diamond';
      else if (pct >= 80) crownWon = 'gold';
    }

    this.root.innerHTML = `
      <div class="session-shell" style="justify-content:center;align-items:center;text-align:center;padding:24px;">
        <div style="width:100%;max-width:400px;background:#14151A;border:1px solid rgba(255,255,255,0.1);border-radius:28px;padding:28px 22px;animation:cardEnter 0.3s ease;">
          <div style="font-size:56px;margin-bottom:8px;">
            ${crownWon === 'diamond' ? '💎👑' : crownWon === 'gold' ? '👑' : pct >= 75 ? '🛡✨' : '💪🩺'}
          </div>
          <h2 style="margin:0 0 6px;font-size:26px;font-weight:900;">
            ${crownWon === 'diamond' ? 'Diamant-Krone gewonnen!' : crownWon === 'gold' ? 'Gold-Krone gewonnen!' : 'Session abgeschlossen!'}
          </h2>
          <p style="margin:0 0 20px;color:#A6ABB8;font-weight:700;font-size:14px;">
            ${readCount > 0 ? `${readCount} Kapitel gelernt &amp; ` : ''}${total} Memory Shields mit FSRS geplant.
          </p>

          <div class="pathway-stats-bar" style="background:#1E2028;margin-bottom:22px;">
            <div class="pathway-stat-col">
              <div class="pathway-stat-val" style="color:#22C55E;">${ok}/${total}</div>
              <div class="pathway-stat-lbl">Gewusst</div>
            </div>
            <div class="pathway-stat-col">
              <div class="pathway-stat-val">${pct}%</div>
              <div class="pathway-stat-lbl">Trefferquote</div>
            </div>
            <div class="pathway-stat-col">
              <div class="pathway-stat-val">${Math.max(1, Math.round(seconds / 60))}m</div>
              <div class="pathway-stat-lbl">Lernzeit</div>
            </div>
          </div>

          <button class="btn-coral-full" id="summary-done-btn">Zur Wissenskarte</button>
        </div>
      </div>
    `;

    this.root.querySelector('#summary-done-btn').addEventListener('click', () => {
      this.closeOverlay();
      this.onFinish({ ok, total, seconds, crownWon });
    });
  }

  closeOverlay() {
    this.root.classList.add('hidden');
    this.root.classList.remove('fullscreen');
    this.root.innerHTML = '';
  }
}

function spawnConfetti() {
  const layer = document.createElement('div');
  layer.className = 'confetti-layer';
  const colors = ['#EF542B', '#F2B830', '#22C55E', '#38BDF8', '#D95387', '#A78BFA'];
  for (let i = 0; i < 34; i++) {
    const p = document.createElement('span');
    p.className = 'confetti-piece';
    p.style.left = `${Math.random() * 100}%`;
    p.style.background = colors[i % colors.length];
    p.style.animationDelay = `${Math.random() * 0.35}s`;
    p.style.animationDuration = `${1.2 + Math.random() * 0.7}s`;
    layer.appendChild(p);
  }
  document.body.appendChild(layer);
  setTimeout(() => layer.remove(), 2200);
}
