/**
 * Subtle tactile Web Audio synthesizer + Android Haptic Feedback (navigator.vibrate)
 */

let ctx = null;
let soundEnabled = true;
let hapticsEnabled = true;

export function setSoundEnabled(val) {
  soundEnabled = Boolean(val);
}

export function setHapticsEnabled(val) {
  hapticsEnabled = Boolean(val);
}

export function vibrate(pattern) {
  if (!hapticsEnabled) return;
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try {
      navigator.vibrate(pattern);
    } catch {
      // ignore unsupported contexts
    }
  }
}

function getCtx() {
  if (!soundEnabled) return null;
  if (!ctx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    ctx = new AudioCtx();
  }
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

function tone(freq, duration, type = 'sine', gainVal = 0.08, delay = 0) {
  const c = getCtx();
  if (!c) return;
  const now = c.currentTime + delay;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(c.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playSuccess() {
  tone(587.33, 0.14, 'triangle', 0.09, 0);
  tone(880.0, 0.22, 'triangle', 0.09, 0.07);
  vibrate([14, 30, 18]);
}

export function playFail() {
  tone(260, 0.16, 'sine', 0.08, 0);
  tone(215, 0.22, 'sine', 0.08, 0.09);
  vibrate(42);
}

export function playFlip() {
  tone(460, 0.07, 'sine', 0.04, 0);
  vibrate(10);
}

export function playComplete() {
  tone(523.25, 0.16, 'triangle', 0.09, 0);
  tone(659.25, 0.16, 'triangle', 0.09, 0.09);
  tone(783.99, 0.18, 'triangle', 0.09, 0.18);
  tone(1046.5, 0.34, 'triangle', 0.1, 0.27);
  vibrate([20, 40, 20, 40, 35]);
}
