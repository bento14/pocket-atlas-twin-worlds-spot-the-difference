// main.js — Twin Worlds: Grand Tour state machine.
// States: playing -> paused -> playing; playing -> won | lost (overlay).
// Owns: scene loading, markers on both panels, HUD, lens, hint, scoring,
// timer, checklist, tour progress, and screenshot/demo presets (?scene=...).
import { SCENES, TOTAL_DIFFS } from './scenes.js';
import { W, H } from './paint-kit.js';
import { attachInput, clampLens } from './input.js';
import { sfx } from './sound.js';

const $ = (id) => document.getElementById(id);
const els = {
  tabs: $('scene-tabs'), tourCount: $('tour-count'), tourFill: $('tour-fill'),
  found: $('found-count'), pips: $('found-pips'), remain: $('remain-count'),
  time: $('time-count'), timeFill: $('time-fill'), score: $('score-count'),
  combo: $('combo-count'), misses: $('miss-count'), message: $('message'),
  checklist: $('checklist'), nameLeft: $('name-left'), nameRight: $('name-right'),
  panels: [$('panel-left'), $('panel-right')],
  canvases: [$('canvas-left'), $('canvas-right')],
  overlays: [$('overlay-left'), $('overlay-right')],
  lens: $('lens'), lensCanvas: $('lens-canvas'),
  endOverlay: $('end-overlay'), endTitle: $('end-title'),
  endStars: $('end-stars'), endDetail: $('end-detail'),
  btnHint: $('btn-hint'), btnPause: $('btn-pause'),
  btnRestart: $('btn-restart'), btnSound: $('btn-sound'),
  btnAgain: $('btn-again'), btnNext: $('btn-next'),
};

const state = {
  sceneIndex: 0,
  phase: 'playing', // playing | paused | won | lost
  found: new Set(),
  bestPerScene: SCENES.map(() => 0),
  completed: new Set(),
  score: 0,
  combo: 1,
  misses: 0,
  hintsUsed: 0,
  timeLeft: 0,
  timeTotal: 0,
  hintIndex: -1,
  hintUntil: 0,
  missMarks: [], // {side, x, y, until}
  lens: { side: 0, x: W / 2, y: H / 2, zoom: 2.1, visible: false },
  confetti: [],
  lastTickSecond: -1,
};

const scene = () => SCENES[state.sceneIndex];
const fmtTime = (s) => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.floor(Math.max(0, s) % 60)).padStart(2, '0')}`;

function buildTabs() {
  els.tabs.innerHTML = '';
  SCENES.forEach((s, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'scene-tab' + (i === state.sceneIndex ? ' active' : '') + (state.completed.has(i) ? ' done' : '');
    b.innerHTML = `<b>${i + 1}. ${s.name}</b><span>${state.completed.has(i) ? '★ complete' : `${s.tier} · ${s.diffs.length} differences`}</span>`;
    b.addEventListener('click', () => { sfx.click(); loadScene(i); });
    els.tabs.appendChild(b);
  });
}

function paintScene() {
  const s = scene();
  els.canvases.forEach((cv, side) => {
    const c = cv.getContext('2d');
    c.clearRect(0, 0, W, H);
    s.paint(c, side === 1);
  });
  els.nameLeft.textContent = s.name;
  els.nameRight.textContent = s.name;
}

function drawMarker(c, diff, n, color = '#e03131') {
  c.strokeStyle = color;
  c.lineWidth = 5;
  c.beginPath();
  c.arc(diff.x, diff.y, Math.min(diff.r, 46), 0, Math.PI * 2);
  c.stroke();
  c.strokeStyle = 'rgba(255,255,255,0.9)';
  c.lineWidth = 2;
  c.beginPath();
  c.arc(diff.x, diff.y, Math.min(diff.r, 46) + 4, 0, Math.PI * 2);
  c.stroke();
  const bx = diff.x;
  const by = diff.y - Math.min(diff.r, 46) - 2;
  c.fillStyle = color;
  c.beginPath();
  c.arc(bx, by, 13, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = '#ffffff';
  c.lineWidth = 2.6;
  c.stroke();
  c.fillStyle = '#ffffff';
  c.font = '900 14px system-ui, sans-serif';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillText(String(n), bx, by + 1);
}

function drawOverlays(now = performance.now()) {
  const s = scene();
  els.overlays.forEach((cv) => {
    const c = cv.getContext('2d');
    c.clearRect(0, 0, W, H);
    [...state.found].sort((a, b) => a - b).forEach((idx, order) => {
      drawMarker(c, s.diffs[idx], order + 1);
    });
    if (state.phase === 'lost') {
      s.diffs.forEach((diff, idx) => {
        if (state.found.has(idx)) return;
        c.strokeStyle = '#2b8aef';
        c.lineWidth = 4;
        c.setLineDash([9, 7]);
        c.beginPath();
        c.arc(diff.x, diff.y, Math.min(diff.r, 46), 0, Math.PI * 2);
        c.stroke();
        c.setLineDash([]);
      });
    }
    if (state.hintIndex >= 0 && now < state.hintUntil && !state.found.has(state.hintIndex)) {
      const diff = s.diffs[state.hintIndex];
      const pulse = 1 + Math.sin(now / 160) * 0.12;
      c.strokeStyle = '#ffb703';
      c.lineWidth = 5;
      c.setLineDash([12, 8]);
      c.lineDashOffset = -now / 40;
      c.beginPath();
      c.arc(diff.x, diff.y, Math.min(diff.r, 46) * pulse + 8, 0, Math.PI * 2);
      c.stroke();
      c.setLineDash([]);
      c.fillStyle = '#ffb703';
      c.font = '900 15px system-ui, sans-serif';
      c.textAlign = 'center';
      c.fillText('HINT', diff.x, diff.y - Math.min(diff.r, 46) - 18);
    }
  });
  // miss X marks, only on the clicked panel
  state.missMarks = state.missMarks.filter((m) => now < m.until);
  for (const m of state.missMarks) {
    const c = els.overlays[m.side].getContext('2d');
    c.strokeStyle = '#e03131';
    c.lineWidth = 6;
    c.lineCap = 'round';
    const r = 16;
    c.beginPath();
    c.moveTo(m.x - r, m.y - r); c.lineTo(m.x + r, m.y + r);
    c.moveTo(m.x + r, m.y - r); c.lineTo(m.x - r, m.y + r);
    c.stroke();
  }
  drawConfetti(now);
}

function drawConfetti(now) {
  if (!state.confetti.length) return;
  state.confetti = state.confetti.filter((p) => now < p.until);
  for (const cv of els.overlays) {
    const c = cv.getContext('2d');
    for (const p of state.confetti) {
      const t = 1 - (p.until - now) / 2600;
      const x = p.x + p.vx * t * 3;
      const y = p.y + p.vy * t * 3 + 190 * t * t;
      c.save();
      c.translate(x, y);
      c.rotate(p.rot + t * 7);
      c.fillStyle = p.color;
      c.fillRect(-6, -3, 12, 6);
      c.restore();
    }
  }
}

function launchConfetti() {
  const colors = ['#ff5d8f', '#ffd23f', '#2ec4b6', '#4cc9f0', '#ff9e2c'];
  const now = performance.now();
  state.confetti = Array.from({ length: 90 }, (_, i) => ({
    x: (i * 67) % W,
    y: -20 - (i % 7) * 18,
    vx: ((i * 37) % 41) - 20,
    vy: 90 + (i % 5) * 22,
    rot: i * 0.7,
    color: colors[i % colors.length],
    until: now + 2600,
  }));
}

function refreshHud() {
  const s = scene();
  const foundN = state.found.size;
  const remain = s.diffs.length - foundN;
  els.found.textContent = `${foundN} / ${s.diffs.length}`;
  els.remain.textContent = String(remain);
  els.pips.innerHTML = s.diffs.map((_, i) => `<i class="${i < foundN ? 'on' : ''}"></i>`).join('');
  els.time.textContent = fmtTime(state.timeLeft);
  const frac = state.timeTotal ? Math.max(0, state.timeLeft / state.timeTotal) : 0;
  els.timeFill.style.width = `${frac * 100}%`;
  els.timeFill.className = state.timeLeft <= 30 ? 'low' : '';
  els.timeFill.id = 'time-fill';
  els.score.textContent = String(state.score);
  els.combo.textContent = `×${state.combo}`;
  els.misses.textContent = String(state.misses);
  state.bestPerScene[state.sceneIndex] = Math.max(state.bestPerScene[state.sceneIndex], foundN);
  const tourFound = state.bestPerScene.reduce((a, b) => a + b, 0);
  els.tourCount.textContent = `${tourFound} / ${TOTAL_DIFFS} found`;
  els.tourFill.style.width = `${(tourFound / TOTAL_DIFFS) * 100}%`;
  const order = [...state.found].sort((a, b) => a - b);
  const foundChips = order.map((idx, pos) =>
    `<span class="chip found"><b>${pos + 1}</b>${s.diffs[idx].label}</span>`);
  if (remain > 0) foundChips.push(`<span class="chip">? ${remain} still hiding</span>`);
  els.checklist.innerHTML = foundChips.join('');
  buildTabs();
}

function setMessage(text) {
  els.message.textContent = text;
}

function loadScene(index, preset = {}) {
  state.sceneIndex = ((index % SCENES.length) + SCENES.length) % SCENES.length;
  const s = scene();
  state.phase = 'playing';
  state.found = new Set();
  state.combo = 1;
  state.misses = preset.misses ?? 0;
  state.hintsUsed = 0;
  state.hintIndex = -1;
  state.missMarks = [];
  state.confetti = [];
  state.timeTotal = s.time;
  state.timeLeft = preset.time ?? s.time;
  if (preset.found) {
    for (let i = 0; i < Math.min(preset.found, s.diffs.length); i++) state.found.add(i);
    state.score = preset.score ?? state.found.size * 100;
    state.combo = preset.combo ?? Math.min(5, 1 + Math.floor(state.found.size / 2));
  } else if (preset.score !== undefined) {
    state.score = preset.score;
  }
  if (preset.hint && preset.hintIndex !== undefined) {
    state.hintIndex = preset.hintIndex;
    state.hintUntil = performance.now() + 600000;
  }
  els.endOverlay.hidden = true;
  els.btnPause.innerHTML = '❚❚ Pause <kbd>P</kbd>';
  paintScene();
  refreshHud();
  drawOverlays();
  setMessage(preset.message ?? `${s.blurb} Click a difference on either picture.`);
  if (preset.lens) {
    state.lens = { ...state.lens, ...preset.lens, visible: true };
    drawLens();
  } else {
    state.lens.visible = false;
    els.lens.hidden = true;
  }
  if (preset.phase === 'won') finishWorld(true, true);
  if (preset.phase === 'lost') finishWorld(false, true);
}

function mark(side, point) {
  if (state.phase !== 'playing') return;
  const s = scene();
  let best = -1;
  let bestDist = Infinity;
  s.diffs.forEach((diff, i) => {
    if (state.found.has(i)) return;
    const dist = Math.hypot(point.x - diff.x, point.y - diff.y);
    if (dist <= Math.max(diff.r, 34) && dist < bestDist) {
      best = i;
      bestDist = dist;
    }
  });
  if (best >= 0) {
    state.found.add(best);
    const gained = 100 * state.combo;
    state.score += gained;
    sfx.find(state.combo);
    state.combo = Math.min(5, state.combo + 1);
    if (state.hintIndex === best) state.hintIndex = -1;
    const remain = s.diffs.length - state.found.size;
    setMessage(remain
      ? `+${gained} — ${s.diffs[best].label}! ${remain} to go.`
      : `+${gained} — ${s.diffs[best].label}! That was the last one!`);
    refreshHud();
    drawOverlays();
    if (remain === 0) finishWorld(true);
  } else {
    state.misses += 1;
    state.combo = 1;
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.missMarks.push({ side, x: point.x, y: point.y, until: performance.now() + 900 });
    sfx.miss();
    setMessage('Not a difference — −5 seconds, combo reset. Keep hunting!');
    refreshHud();
    drawOverlays();
    if (state.timeLeft <= 0) finishWorld(false);
  }
}

function useHint() {
  if (state.phase !== 'playing') return;
  const s = scene();
  const hidden = s.diffs.map((_, i) => i).filter((i) => !state.found.has(i));
  if (!hidden.length) return;
  state.hintIndex = hidden[Math.floor(Math.random() * hidden.length)];
  state.hintUntil = performance.now() + 6000;
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score - 50);
  sfx.hint();
  setMessage('Hint ring pulsing on both pictures — −50 points.');
  refreshHud();
  drawOverlays();
}

function finishWorld(won, silent = false) {
  const s = scene();
  state.phase = won ? 'won' : 'lost';
  state.hintIndex = -1;
  if (won) {
    state.completed.add(state.sceneIndex);
    const bonus = Math.round(state.timeLeft) * 5;
    if (!silent) state.score += bonus;
    const stars = state.misses === 0 && state.hintsUsed === 0 ? 3
      : state.misses <= 3 && state.hintsUsed <= 2 ? 2 : 1;
    els.endTitle.textContent = `${s.name} complete!`;
    els.endStars.textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
    els.endDetail.textContent =
      `All ${s.diffs.length} differences found with ${fmtTime(state.timeLeft)} to spare. ` +
      `Time bonus +${bonus}, misses ${state.misses}, hints ${state.hintsUsed}, score ${state.score}.`;
    if (!silent) { sfx.win(); launchConfetti(); }
    setMessage(`World complete — ${s.diffs.length}/${s.diffs.length} found, 0 remain.`);
  } else {
    els.endTitle.textContent = 'Time up!';
    els.endStars.textContent = '☆☆☆';
    els.endDetail.textContent =
      `You found ${state.found.size} of ${s.diffs.length}. The blue dashed rings reveal what hid from you.`;
    if (!silent) sfx.lose();
    setMessage('Time up — blue dashed rings reveal the ones that hid.');
  }
  els.endOverlay.hidden = false;
  refreshHud();
  drawOverlays();
}

function togglePause() {
  if (state.phase === 'playing') {
    state.phase = 'paused';
    els.btnPause.innerHTML = '▶ Resume <kbd>P</kbd>';
    setMessage('Paused — the twins are holding still.');
  } else if (state.phase === 'paused') {
    state.phase = 'playing';
    els.btnPause.innerHTML = '❚❚ Pause <kbd>P</kbd>';
    setMessage('Back to the hunt!');
  }
}

function drawLens() {
  const { side, x, y, zoom, visible } = state.lens;
  if (!visible) { els.lens.hidden = true; return; }
  const panel = els.panels[side];
  const panelsBox = $('panels').getBoundingClientRect();
  const r = panel.getBoundingClientRect();
  const px = r.left - panelsBox.left + (x / W) * r.width;
  const py = r.top - panelsBox.top + (y / H) * r.height;
  els.lens.hidden = false;
  els.lens.style.left = `${px - 84}px`;
  els.lens.style.top = `${py - 84}px`;
  const c = els.lensCanvas.getContext('2d');
  const view = 168 / zoom;
  c.clearRect(0, 0, 168, 168);
  c.drawImage(els.canvases[side], x - view / 2, y - view / 2, view, view, 0, 0, 168, 168);
  c.drawImage(els.overlays[side], x - view / 2, y - view / 2, view, view, 0, 0, 168, 168);
}

function onLens(side, point) {
  if (!point) {
    state.lens.visible = false;
    els.lens.hidden = true;
    return;
  }
  const p = clampLens(point);
  state.lens.side = side;
  state.lens.x = p.x;
  state.lens.y = p.y;
  state.lens.visible = true;
  drawLens();
}

function onKey(action) {
  if (action === 'hint') useHint();
  else if (action === 'pause') togglePause();
  else if (action === 'restart') { sfx.click(); loadScene(state.sceneIndex); }
  else if (action === 'next') { sfx.click(); loadScene(state.sceneIndex + 1); }
  else if (action === 'sound') {
    const on = sfx.toggle();
    els.btnSound.innerHTML = `${on ? '♪ Sound' : '✕ Muted'} <kbd>M</kbd>`;
  } else if (action === 'switch-panel') {
    state.lens.side = 1 - state.lens.side;
    state.lens.visible = true;
    drawLens();
  } else if (action === 'mark-lens') {
    mark(state.lens.side, state.lens);
  } else if (action.startsWith('lens-')) {
    const step = 18;
    const dir = action.slice(5);
    if (dir === 'left') state.lens.x -= step;
    if (dir === 'right') state.lens.x += step;
    if (dir === 'up') state.lens.y -= step;
    if (dir === 'down') state.lens.y += step;
    Object.assign(state.lens, clampLens(state.lens));
    state.lens.visible = true;
    drawLens();
  } else if (action.startsWith('scene-')) {
    sfx.click();
    loadScene(Number(action.slice(6)));
  }
}

els.btnHint.addEventListener('click', useHint);
els.btnPause.addEventListener('click', togglePause);
els.btnRestart.addEventListener('click', () => { sfx.click(); loadScene(state.sceneIndex); });
els.btnSound.addEventListener('click', () => onKey('sound'));
els.btnAgain.addEventListener('click', () => { sfx.click(); loadScene(state.sceneIndex); });
els.btnNext.addEventListener('click', () => { sfx.click(); loadScene(state.sceneIndex + 1); });

attachInput({
  panels: els.panels,
  onMark: mark,
  onLens,
  onZoom: (factor, side, point) => {
    state.lens.zoom = Math.max(1.3, Math.min(3.6, state.lens.zoom * factor));
    onLens(side, point);
  },
  onKey,
});

let lastNow = performance.now();
setInterval(() => {
  const now = performance.now();
  const dt = (now - lastNow) / 1000;
  lastNow = now;
  if (state.phase === 'playing') {
    state.timeLeft = Math.max(0, state.timeLeft - dt);
    const whole = Math.ceil(state.timeLeft);
    if (whole <= 10 && whole > 0 && whole !== state.lastTickSecond) {
      state.lastTickSecond = whole;
      sfx.tick();
    }
    els.time.textContent = fmtTime(state.timeLeft);
    const frac = state.timeTotal ? state.timeLeft / state.timeTotal : 0;
    els.timeFill.style.width = `${frac * 100}%`;
    if (state.timeLeft <= 30) els.timeFill.className = 'low';
    if (state.timeLeft <= 0) finishWorld(false);
  }
  if (state.hintIndex >= 0 || state.missMarks.length || state.confetti.length) {
    drawOverlays(now);
    if (state.lens.visible) drawLens();
  }
}, 120);

// Screenshot / demo presets: ?scene=aurora&found=9&hint=1&hintIndex=12
// &lens=300,220,1&zoom=2.2&time=164&misses=2&message=...
function bootFromQuery() {
  const q = new URLSearchParams(location.search);
  if (![...q.keys()].length) {
    loadScene(0, {
      found: 4, score: 400, combo: 3, time: 142, misses: 1,
      lens: { side: 0, x: 330, y: 300, zoom: 2.1 },
      message: '+200 — the submarine flag changed colour! 10 to go. Click a difference on either picture.',
    });
    return;
  }
  const wanted = q.get('scene');
  let index = SCENES.findIndex((s) => s.id === wanted);
  if (index < 0) index = Math.max(0, Math.min(SCENES.length - 1, Number(wanted ?? 0) || 0));
  const preset = {};
  if (q.has('found')) preset.found = Number(q.get('found'));
  if (q.has('score')) preset.score = Number(q.get('score'));
  if (q.has('combo')) preset.combo = Number(q.get('combo'));
  if (q.has('time')) preset.time = Number(q.get('time'));
  if (q.has('misses')) preset.misses = Number(q.get('misses'));
  if (q.has('message')) preset.message = q.get('message');
  if (q.has('phase')) preset.phase = q.get('phase');
  if (q.get('hint') === '1') {
    preset.hint = true;
    preset.hintIndex = Number(q.get('hintIndex') ?? (preset.found ?? 0));
  }
  if (q.has('lens')) {
    const [x, y, side] = q.get('lens').split(',').map(Number);
    preset.lens = { x: x || 300, y: y || 230, side: side || 0, zoom: Number(q.get('zoom') ?? 2.1) };
  }
  loadScene(index, preset);
}

bootFromQuery();
// Exposed for local verification (headless checks click real differences).
window.__twinWorlds = { state, SCENES, loadScene, mark, useHint };
