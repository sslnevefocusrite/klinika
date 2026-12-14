/**
 * Kinnu-Style Daily Klinik-Challenge Launch Screen (Video 02:05–02:07)
 */

export function renderChallengeSplash({ rootEl, profileName, goldCrowns, diamondCrowns, onPlay, onClose }) {
  rootEl.classList.remove('hidden');
  rootEl.classList.add('fullscreen');

  rootEl.innerHTML = `
    <div class="challenge-splash">
      <div style="width:100%;display:flex;justify-content:flex-end;">
        <button class="kb-icon-btn" id="chal-close" aria-label="Schließen" style="background:rgba(255,255,255,0.16);">✕</button>
      </div>

      <div style="max-width:340px;">
        <div style="margin:0 auto 18px;width:120px;height:120px;display:flex;align-items:center;justify-content:center;">
          <svg viewBox="0 0 120 120" width="116" height="116">
            <circle cx="60" cy="60" r="50" fill="rgba(255,255,255,0.1)"/>
            <polygon points="22,82 32,38 50,58 60,26 70,58 88,38 98,82" fill="#F2B830" stroke="#FFF3C4" stroke-width="2.5" stroke-linejoin="round"/>
            <polygon points="60,26 70,58 88,38 98,82 60,82" fill="#D99B16" opacity="0.5"/>
            <rect x="24" y="82" width="72" height="12" rx="6" fill="#FDE68A"/>
            <circle cx="60" cy="22" r="5" fill="#FFFFFF"/>
            <circle cx="30" cy="34" r="4" fill="#A5F3FC"/>
            <circle cx="90" cy="34" r="4" fill="#A5F3FC"/>
          </svg>
        </div>

        <h2 style="margin:0 0 10px;font-size:28px;font-weight:900;line-height:1.15;">
          Willkommen zur Tages-Challenge, ${profileName}!
        </h2>
        <p style="margin:0 0 24px;font-size:15px;font-weight:700;color:rgba(255,255,255,0.84);">
          10 gemischte klinische Akut- &amp; Praxisfragen unter Zeitdruck (20 Sek. pro Frage). Hol dir ab 80% die Gold-Krone oder bei 100% die Diamant-Krone!
        </p>

        <div style="display:flex;justify-content:center;gap:14px;margin-bottom:26px;">
          <div style="padding:8px 14px;border-radius:999px;background:rgba(0,0,0,0.22);font-size:13px;font-weight:900;">👑 Gold: ${goldCrowns}</div>
          <div style="padding:8px 14px;border-radius:999px;background:rgba(0,0,0,0.22);font-size:13px;font-weight:900;">💎 Diamant: ${diamondCrowns}</div>
        </div>

        <button class="btn-coral-full" id="chal-play" style="margin-bottom:12px;">
          ⚡ Challenge starten (10 Fragen)
        </button>
      </div>

      <div style="display:flex;gap:8px;opacity:0.85;">
        ${['🩺', '🫀', '🫁', '🧪', '💊'].map((em) => `
          <div style="width:46px;height:46px;border-radius:14px;background:rgba(255,255,255,0.14);display:flex;align-items:center;justify-content:center;font-size:22px;">${em}</div>
        `).join('')}
      </div>
    </div>
  `;

  rootEl.querySelector('#chal-close').addEventListener('click', () => {
    rootEl.classList.add('hidden');
    rootEl.classList.remove('fullscreen');
    onClose();
  });

  rootEl.querySelector('#chal-play').addEventListener('click', () => {
    rootEl.classList.add('hidden');
    rootEl.classList.remove('fullscreen');
    onPlay();
  });
}
