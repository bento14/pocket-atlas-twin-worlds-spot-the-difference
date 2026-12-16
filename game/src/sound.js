/* Pocket Atlas — WebAudio synth sound effects. No audio files: every blip
   is an oscillator envelope, created lazily on the first user gesture. */
(function () {
  'use strict';
  var ctx = null;
  var enabled = true;

  function ensure() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function tone(freq, dur, type, vol, delay, slideTo) {
    if (!enabled) return;
    var ac = ensure();
    if (!ac) return;
    var t0 = ac.currentTime + (delay || 0);
    var osc = ac.createOscillator();
    var gain = ac.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(vol || 0.16, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain); gain.connect(ac.destination);
    osc.start(t0); osc.stop(t0 + dur + 0.05);
  }

  window.PA.sound = {
    get enabled() { return enabled; },
    toggle: function () { enabled = !enabled; if (enabled) tone(660, 0.12, 'sine', 0.12); return enabled; },
    found: function (combo) {
      var base = 523 * Math.pow(1.059, Math.min(combo || 1, 8));
      tone(base, 0.16, 'sine', 0.18);
      tone(base * 1.5, 0.22, 'sine', 0.15, 0.07);
      tone(base * 2, 0.3, 'triangle', 0.1, 0.14);
    },
    miss: function () { tone(180, 0.22, 'sawtooth', 0.07, 0, 110); },
    hint: function () { tone(880, 0.14, 'sine', 0.1); tone(1174, 0.2, 'sine', 0.09, 0.1); },
    tick: function () { tone(1046, 0.06, 'square', 0.045); },
    win: function () {
      var notes = [523, 659, 784, 1046, 784, 1046, 1318];
      for (var i = 0; i < notes.length; i++) tone(notes[i], 0.34, 'triangle', 0.16, i * 0.13);
    },
    lose: function () {
      var notes = [392, 370, 349, 311];
      for (var i = 0; i < notes.length; i++) tone(notes[i], 0.4, 'triangle', 0.14, i * 0.2);
    },
    click: function () { tone(740, 0.07, 'sine', 0.08); }
  };
})();
