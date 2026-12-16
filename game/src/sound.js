// sound.js — WebAudio synth SFX, no audio files. One job: tiny named blips.
let ctx = null;
let enabled = true;

function ensureCtx() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const ac = ensureCtx();
  if (!ac || !enabled) return;
  const t0 = ac.currentTime + at;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  g.gain.setValueAtTime(gain, t0);
  g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

export const sfx = {
  get enabled() { return enabled; },
  toggle() {
    enabled = !enabled;
    if (enabled) this.click();
    return enabled;
  },
  click() { tone(660, 0, 0.07, 'triangle', 0.08); },
  find(combo = 1) {
    const base = 523 * Math.pow(1.059, Math.min(combo - 1, 8));
    tone(base, 0, 0.14, 'sine', 0.18);
    tone(base * 1.335, 0.07, 0.16, 'sine', 0.18);
    tone(base * 2, 0.14, 0.22, 'triangle', 0.14);
  },
  miss() {
    tone(196, 0, 0.2, 'sawtooth', 0.07);
    tone(147, 0.09, 0.24, 'sawtooth', 0.07);
  },
  hint() {
    tone(880, 0, 0.12, 'sine', 0.12);
    tone(1175, 0.1, 0.18, 'sine', 0.12);
  },
  tick() { tone(1047, 0, 0.05, 'square', 0.045); },
  win() {
    [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i * 0.13, 0.3, 'triangle', 0.16));
  },
  lose() {
    [392, 349, 311, 262].forEach((f, i) => tone(f, i * 0.18, 0.32, 'triangle', 0.14));
  },
};
