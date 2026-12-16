/* Pocket Atlas — Twin Worlds: game state machine, HUD, markers, zoom lens,
   scoring, hint, win/time-up flow and screenshot presets.
   Phases: playing -> paused -> playing; playing -> won | timeup. */
(function () {
  'use strict';
  var K = window.PA.kit;
  var SCENES = window.PA.SCENES;
  var W = K.W, H = K.H;

  var $ = function (id) { return document.getElementById(id); };
  var canvases = [$('cv-a'), $('cv-b')];
  var ctxs = canvases.map(function (cv) { return cv.getContext('2d'); });
  var offscreens = [document.createElement('canvas'), document.createElement('canvas')];
  offscreens.forEach(function (cv) { cv.width = W; cv.height = H; });

  var TOTAL = SCENES.reduce(function (a, s) { return a + s.diffs.length; }, 0);

  var state = {
    phase: 'playing',           // playing | paused | won | timeup
    sceneIndex: 0,
    found: [],                  // bool per diff
    foundAt: [],                // timestamps for marker pop-in
    timeLeft: 180,
    score: 0,
    scoreAtStart: 0,
    streak: 0,
    misses: 0,
    hintsUsed: 0,
    hintIndex: -1,
    hintUntil: 0,
    campaign: {},               // "sceneId:index" -> true, across the tour
    completed: {},              // sceneId -> true
    lastTickSecond: -1,
    bonusAwarded: false
  };
  var lens = { panel: 1, x: 498, y: 168, zoom: 2, visible: true, keyboard: false };
  var particles = [];
  var wrongMarks = [];
  var messageTimer = 0;

  function scene() { return SCENES[state.sceneIndex]; }
  function foundCount() { return state.found.filter(Boolean).length; }
  function remainCount() { return scene().diffs.length - foundCount(); }
  function campaignCount() { return Object.keys(state.campaign).length; }
  function comboMult() { return 1 + Math.min(4, Math.floor(state.streak / 2)); }

  /* ---------------- scene setup ---------------- */
  function paintPanels() {
    var paint = window.PA.painters[scene().id];
    paint(offscreens[0].getContext('2d'), false);
    paint(offscreens[1].getContext('2d'), true);
  }

  function startScene(index, preFound) {
    state.sceneIndex = Math.max(0, Math.min(SCENES.length - 1, index));
    var s = scene();
    state.phase = 'playing';
    state.found = s.diffs.map(function () { return false; });
    state.foundAt = s.diffs.map(function () { return 0; });
    state.timeLeft = s.time;
    state.streak = 0;
    state.misses = 0;
    state.hintsUsed = 0;
    state.hintIndex = -1;
    state.lastTickSecond = -1;
    state.bonusAwarded = false;
    state.scoreAtStart = state.score;
    particles = []; wrongMarks = [];
    paintPanels();
    var n = Math.min(preFound || 0, s.diffs.length - 1);
    for (var i = 0; i < n; i++) {
      state.found[i] = true;
      state.foundAt[i] = performance.now() - 1000;
      state.campaign[s.id + ':' + i] = true;
    }
    $('name-a').textContent = s.name;
    $('name-b').textContent = s.name;
    $('overlay').hidden = true;
    $('pause-veil').hidden = true;
    buildTabs();
    setMessage(s.intro, '');
    updateHud(true);
  }

  function buildTabs() {
    var nav = $('scene-tabs');
    nav.innerHTML = '';
    SCENES.forEach(function (s, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'scene-tab' + (i === state.sceneIndex ? ' active' : '');
      var done = state.completed[s.id] ? ' <span class="tab-done">★</span>' : '';
      b.innerHTML = '<span class="tab-name">' + (i + 1) + '. ' + s.name + done + '</span>' +
        '<span class="tab-meta">' + s.level.toUpperCase() + ' · ' + s.diffs.length + ' DIFFERENCES</span>';
      b.addEventListener('click', function () {
        window.PA.sound.click();
        state.score = state.scoreAtStart;
        startScene(i, 0);
      });
      nav.appendChild(b);
    });
  }

  /* ---------------- HUD + messages ---------------- */
  var lastPipsKey = '';
  function fmtTime(t) {
    t = Math.max(0, Math.ceil(t));
    return Math.floor(t / 60) + ':' + ('0' + (t % 60)).slice(-2);
  }
  function updateHud(force) {
    var s = scene();
    var f = foundCount(), remain = remainCount();
    $('hud-found').textContent = f + ' / ' + s.diffs.length;
    $('hud-remain').textContent = remain;
    $('hud-time').textContent = fmtTime(state.timeLeft);
    $('hud-time').className = state.timeLeft <= 15 && state.phase === 'playing' ? 'low' : '';
    var pct = Math.max(0, Math.min(100, state.timeLeft / s.time * 100));
    $('time-fill').style.width = pct + '%';
    $('time-fill').className = state.timeLeft <= 15 ? 'low' : '';
    $('hud-score').textContent = state.score;
    var mult = comboMult();
    $('hud-combo').textContent = '×' + mult;
    $('hud-combo').className = mult > 1 ? 'hot' : '';
    $('hud-misses').textContent = state.misses;
    $('campaign-count').textContent = campaignCount() + ' / ' + TOTAL + ' found';
    $('campaign-fill').style.width = (campaignCount() / TOTAL * 100) + '%';
    var key = state.sceneIndex + ':' + f;
    if (force || key !== lastPipsKey) {
      lastPipsKey = key;
      var pips = '';
      for (var i = 0; i < s.diffs.length; i++)
        pips += '<i class="' + (state.found[i] ? 'on' : '') + '"></i>';
      $('hud-pips').innerHTML = pips;
    }
  }
  function setMessage(text, kind) {
    var m = $('message');
    m.textContent = text;
    m.className = kind || '';
    messageTimer = performance.now();
  }

  /* ---------------- core actions ---------------- */
  function burst(x, y) {
    for (var p = 0; p < 2; p++) {
      for (var i = 0; i < 16; i++) {
        var a = Math.random() * Math.PI * 2, sp = 40 + Math.random() * 110;
        particles.push({
          panel: p, x: x, y: y,
          vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 40,
          born: performance.now(), life: 650 + Math.random() * 350,
          color: ['#e63946', '#ffd166', '#2a9d8f', '#4cc9f0'][i % 4],
          r: 2.4 + Math.random() * 3
        });
      }
    }
  }

  function markAt(panel, x, y) {
    if (state.phase !== 'playing') return false;
    var s = scene();
    var best = -1, bestDist = Infinity;
    s.diffs.forEach(function (d, i) {
      var dist = Math.hypot(d.x - x, d.y - y);
      if (dist <= Math.max(d.r, 27) && dist < bestDist) { best = i; bestDist = dist; }
    });
    if (best >= 0 && state.found[best]) {
      setMessage('Already circled — ' + remainCount() + ' still hiding.', '');
      return false;
    }
    if (best >= 0) {
      state.found[best] = true;
      state.foundAt[best] = performance.now();
      state.campaign[s.id + ':' + best] = true;
      state.streak += 1;
      var pts = 100 * comboMult();
      state.score += pts;
      if (state.hintIndex === best) state.hintIndex = -1;
      burst(s.diffs[best].x, s.diffs[best].y);
      window.PA.sound.found(state.streak);
      var remain = remainCount();
      setMessage('+' + pts + ' — ' + s.diffs[best].label +
        (remain > 0 ? '  ' + remain + ' to go!' : ''), 'good');
      updateHud();
      if (remain === 0) winScene();
      return true;
    }
    // wrong click
    state.misses += 1;
    state.streak = 0;
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    wrongMarks.push({ panel: panel, x: x, y: y, born: performance.now() });
    window.PA.sound.miss();
    setMessage('Not a difference — −5 seconds. ' + remainCount() + ' still hiding.', 'bad');
    updateHud();
    if (state.timeLeft <= 0) timeUp();
    return false;
  }

  function useHint() {
    if (state.phase !== 'playing') return;
    var unfound = [];
    scene().diffs.forEach(function (d, i) { if (!state.found[i]) unfound.push(i); });
    if (!unfound.length) return;
    state.hintIndex = unfound[Math.floor(Math.random() * unfound.length)];
    state.hintUntil = performance.now() + 2800;
    state.hintsUsed += 1;
    state.score = Math.max(state.scoreAtStart, state.score - 50);
    window.PA.sound.hint();
    setMessage('Hint ring shown (−50). ' + remainCount() + ' still hiding.', '');
    updateHud();
  }

  function starsFor() {
    var frac = state.timeLeft / scene().time;
    if (frac > 0.35 && state.misses <= 3 && state.hintsUsed <= 1) return 3;
    if (frac > 0.15 && state.misses <= 7) return 2;
    return 1;
  }

  function showOverlay(won) {
    var s = scene();
    var stars = won ? starsFor() : 0;
    $('overlay-stars').innerHTML = won
      ? '★'.repeat(stars) + '<span class="dim">' + '★'.repeat(3 - stars) + '</span>'
      : '<span class="dim">★★★</span>';
    $('overlay-title').textContent = won
      ? (state.sceneIndex === SCENES.length - 1 ? 'Atlas complete!' : 'World complete!')
      : "Time's up!";
    $('overlay-body').textContent = won
      ? 'Every one of the ' + s.diffs.length + ' differences in ' + s.name + ' found.'
      : 'The blue dashed rings reveal the ' + remainCount() + ' you missed in ' + s.name + '.';
    $('overlay-stats').innerHTML =
      '<span><b>' + foundCount() + '/' + s.diffs.length + '</b>FOUND</span>' +
      '<span><b>' + fmtTime(state.timeLeft) + '</b>TIME LEFT</span>' +
      '<span><b>' + state.misses + '</b>MISSES</span>' +
      '<span><b>' + state.score + '</b>SCORE</span>';
    $('btn-next').textContent = state.sceneIndex === SCENES.length - 1
      ? 'Back to world 1' : 'Next world →';
    $('overlay').hidden = false;
  }

  function winScene() {
    state.phase = 'won';
    state.completed[scene().id] = true;
    if (!state.bonusAwarded) {
      state.bonusAwarded = true;
      var bonus = Math.round(state.timeLeft) * 5;
      state.score += bonus;
      setMessage('World complete! Time bonus +' + bonus + '.', 'good');
    }
    window.PA.sound.win();
    buildTabs();
    updateHud();
    showOverlay(true);
  }

  function timeUp() {
    if (state.phase !== 'playing') return;
    state.phase = 'timeup';
    state.timeLeft = 0;
    window.PA.sound.lose();
    setMessage("Time's up — the blue dashed rings show what hid from you.", 'bad');
    updateHud();
    showOverlay(false);
  }

  function togglePause() {
    if (state.phase === 'playing') {
      state.phase = 'paused';
      $('pause-veil').hidden = false;
    } else if (state.phase === 'paused') {
      state.phase = 'playing';
      $('pause-veil').hidden = true;
    }
  }

  /* ---------------- rendering ---------------- */
  function markerRadius(d) { return Math.max(19, Math.min(37, d.r * 0.74)); }

  function drawPanel(idx, now) {
    var c = ctxs[idx];
    c.drawImage(offscreens[idx], 0, 0);
    var s = scene();

    // hint ring on both panels
    if (state.hintIndex >= 0 && now < state.hintUntil && state.phase === 'playing') {
      var hd = s.diffs[state.hintIndex];
      var pulse = 1 + Math.sin(now / 160) * 0.14;
      c.save();
      c.setLineDash([9, 7]);
      c.lineDashOffset = -now / 28;
      K.ring(c, hd.x, hd.y, (markerRadius(hd) + 17) * pulse, '#f2b705', 4.4);
      c.restore();
      c.fillStyle = '#f2b705';
      c.font = '900 13px Trebuchet MS, sans-serif';
      c.textAlign = 'center';
      c.fillText('HINT', hd.x, hd.y - (markerRadius(hd) + 24) * pulse);
    }

    // time-up reveal: blue dashed rings on the unfound
    if (state.phase === 'timeup') {
      s.diffs.forEach(function (d, i) {
        if (state.found[i]) return;
        c.save();
        c.setLineDash([7, 6]);
        K.ring(c, d.x, d.y, markerRadius(d), '#2f6fd0', 3.6);
        c.restore();
        badge(c, d.x, d.y - markerRadius(d), i + 1, '#2f6fd0');
      });
    }

    // found markers: numbered red rings on BOTH panels, pop-in animation
    s.diffs.forEach(function (d, i) {
      if (!state.found[i]) return;
      var age = (now - state.foundAt[i]) / 320;
      var scale = age >= 1 ? 1 : 1.55 - 0.55 * (1 - Math.pow(1 - age, 3));
      var r = markerRadius(d) * scale;
      K.ring(c, d.x, d.y, r, 'rgba(255,255,255,0.9)', 6.4);
      K.ring(c, d.x, d.y, r, '#e63946', 3.8);
      badge(c, d.x, d.y - r, i + 1, '#e63946');
    });

    // wrong-click X marks
    wrongMarks = wrongMarks.filter(function (m) { return now - m.born < 950; });
    wrongMarks.forEach(function (m) {
      if (m.panel !== idx) return;
      var fade = 1 - (now - m.born) / 950;
      c.save(); c.globalAlpha = fade;
      K.line(c, m.x - 13, m.y - 13, m.x + 13, m.y + 13, '#e63946', 5.4);
      K.line(c, m.x + 13, m.y - 13, m.x - 13, m.y + 13, '#e63946', 5.4);
      c.restore();
    });

    // confetti bursts
    particles = particles.filter(function (p) { return now - p.born < p.life; });
    particles.forEach(function (p) {
      if (p.panel !== idx) return;
      var t = (now - p.born) / 1000;
      var fade = 1 - (now - p.born) / p.life;
      c.save(); c.globalAlpha = Math.max(0, fade);
      K.circ(c, p.x + p.vx * t, p.y + p.vy * t + 190 * t * t, p.r, p.color);
      c.restore();
    });

    // zoom lens (real magnifier over this panel's own pixels)
    if (lens.visible && lens.panel === idx && state.phase !== 'paused') {
      var R = 76;
      var src = (R * 2) / lens.zoom;
      c.save();
      c.beginPath(); c.arc(lens.x, lens.y, R, 0, Math.PI * 2); c.clip();
      c.drawImage(offscreens[idx],
        lens.x - src / 2, lens.y - src / 2, src, src,
        lens.x - R, lens.y - R, R * 2, R * 2);
      c.restore();
      K.ring(c, lens.x, lens.y, R, 'rgba(255,255,255,0.92)', 7);
      K.ring(c, lens.x, lens.y, R, '#22304a', 3.4);
      K.line(c, lens.x - 11, lens.y, lens.x + 11, lens.y, 'rgba(230,57,70,0.85)', 2.2);
      K.line(c, lens.x, lens.y - 11, lens.x, lens.y + 11, 'rgba(230,57,70,0.85)', 2.2);
      // handle
      var hx = lens.x + R * 0.72, hy = lens.y + R * 0.72;
      K.line(c, hx, hy, hx + 30, hy + 30, '#22304a', 13);
      K.line(c, hx, hy, hx + 30, hy + 30, '#8a5a3b', 8);
      // zoom label
      c.fillStyle = 'rgba(34,48,74,0.88)';
      var label = '×' + lens.zoom.toFixed(1) + ' lens';
      c.font = '800 12.5px Trebuchet MS, sans-serif';
      var tw = c.measureText(label).width + 16;
      K.rr(c, lens.x - tw / 2, lens.y + R + 7, tw, 21, 10, 'rgba(34,48,74,0.88)');
      c.fillStyle = '#fff7e6'; c.textAlign = 'center';
      c.fillText(label, lens.x, lens.y + R + 22);
    }
  }

  function badge(c, x, y, n, color) {
    K.circ(c, x, y, 11.5, color);
    K.ring(c, x, y, 11.5, '#ffffff', 2.4);
    c.fillStyle = '#ffffff';
    c.font = '900 12.5px Trebuchet MS, sans-serif';
    c.textAlign = 'center';
    c.fillText(String(n), x, y + 4.4);
  }

  /* ---------------- main loop (fixed-step timer, rAF render) ---------------- */
  var lastNow = performance.now();
  var hudSecond = -1;
  function frame(now) {
    var dt = Math.min(0.1, (now - lastNow) / 1000);
    lastNow = now;
    if (state.phase === 'playing') {
      state.timeLeft -= dt;
      var sec = Math.ceil(state.timeLeft);
      if (sec <= 10 && sec > 0 && sec !== state.lastTickSecond) {
        state.lastTickSecond = sec;
        window.PA.sound.tick();
      }
      if (state.timeLeft <= 0) timeUp();
      if (sec !== hudSecond) { hudSecond = sec; updateHud(); }
    }
    drawPanel(0, now);
    drawPanel(1, now);
    requestAnimationFrame(frame);
  }

  /* ---------------- wiring ---------------- */
  function onAction(action, data) {
    if (action === 'mark') markAt(data.panel, data.x, data.y);
    else if (action === 'mark-keyboard') markAt(lens.panel, lens.x, lens.y);
    else if (action === 'switch-panel') { lens.panel = 1 - lens.panel; lens.visible = true; lens.keyboard = true; }
    else if (action === 'hint') useHint();
    else if (action === 'pause') togglePause();
    else if (action === 'restart') { state.score = state.scoreAtStart; startScene(state.sceneIndex, 0); }
    else if (action === 'sound') syncSoundButton();
    else if (action === 'scene') { state.score = state.scoreAtStart; startScene(data.index, 0); }
  }
  window.PA.input.attach({ lens: lens, panels: canvases, onAction: onAction });

  function syncSoundButton() {
    var on = window.PA.sound.toggle();
    $('btn-sound').className = on ? '' : 'off';
    $('btn-sound').textContent = on ? '♪ Sound' : '♪ Muted';
  }
  $('btn-hint').addEventListener('click', useHint);
  $('btn-pause').addEventListener('click', togglePause);
  $('btn-restart').addEventListener('click', function () {
    state.score = state.scoreAtStart; startScene(state.sceneIndex, 0);
  });
  $('btn-sound').addEventListener('click', syncSoundButton);
  $('btn-next').addEventListener('click', function () {
    startScene((state.sceneIndex + 1) % SCENES.length, 0);
  });
  $('btn-again').addEventListener('click', function () {
    state.score = state.scoreAtStart; startScene(state.sceneIndex, 0);
  });

  /* ---------------- boot + screenshot/demo presets ----------------
     ?scene=balloon&found=6&hint=1&lens=470,300,1&zoom=2.2&time=95
     Plain load: farmyard with 4 tutorial finds already circled. */
  function boot() {
    var q = new URLSearchParams(window.location.search);
    var idx = 0;
    if (q.get('scene')) {
      var found = SCENES.findIndex(function (s) { return s.id === q.get('scene'); });
      if (found >= 0) idx = found;
    }
    var preFound = q.has('found') ? Number(q.get('found')) : (idx === 0 ? 4 : 0);
    startScene(idx, preFound);
    if (preFound > 0) {
      state.score = preFound * 100;
      state.scoreAtStart = 0;
      state.streak = Math.min(preFound, 6);
    }
    if (q.has('time')) state.timeLeft = Number(q.get('time'));
    if (q.has('score')) state.score = Number(q.get('score'));
    if (q.has('misses')) state.misses = Number(q.get('misses'));
    if (q.has('lens')) {
      var parts = q.get('lens').split(',').map(Number);
      lens.x = parts[0]; lens.y = parts[1];
      lens.panel = parts.length > 2 ? parts[2] : 1;
      lens.visible = true;
    }
    if (q.has('zoom')) lens.zoom = Number(q.get('zoom'));
    if (q.get('hint') === '1') {
      var unfound = [];
      scene().diffs.forEach(function (d, i) { if (!state.found[i]) unfound.push(i); });
      if (unfound.length) {
        state.hintIndex = q.has('hintIndex') ? Number(q.get('hintIndex')) : unfound[0];
        state.hintUntil = performance.now() + 60000;
      }
    }
    if (q.has('message')) setMessage(q.get('message'), 'good');
    updateHud(true);
    requestAnimationFrame(frame);
  }

  // Exposed for automated play-testing.
  window.PocketAtlas = {
    SCENES: SCENES, state: state, lens: lens,
    startScene: startScene, markAt: markAt, useHint: useHint,
    foundCount: foundCount, remainCount: remainCount
  };

  boot();
})();
