/* Pocket Atlas — paint kit: shared canvas helpers every scene painter uses.
   All art is code-painted; a seeded RNG keeps decoration identical on both
   panels so the ONLY differences are the designed ones. */
(function () {
  'use strict';
  var W = 640, H = 500;

  function rng(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function grad(c, x0, y0, x1, y1, stops) {
    var g = c.createLinearGradient(x0, y0, x1, y1);
    for (var i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
    return g;
  }
  function sky(c, top, mid, bot) {
    c.fillStyle = grad(c, 0, 0, 0, H, [[0, top], [0.55, mid], [1, bot]]);
    c.fillRect(0, 0, W, H);
  }
  function circ(c, x, y, r, fill) {
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
    if (fill) { c.fillStyle = fill; c.fill(); }
  }
  function ring(c, x, y, r, stroke, width) {
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
    c.strokeStyle = stroke; c.lineWidth = width || 3; c.stroke();
  }
  function ell(c, x, y, rx, ry, fill, rot) {
    c.beginPath(); c.ellipse(x, y, rx, ry, rot || 0, 0, Math.PI * 2);
    if (fill) { c.fillStyle = fill; c.fill(); }
  }
  function rect(c, x, y, w, h, fill) {
    if (fill) c.fillStyle = fill;
    c.fillRect(x, y, w, h);
  }
  function rr(c, x, y, w, h, r, fill) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
  }
  function poly(c, pts, fill) {
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
  }
  function line(c, x0, y0, x1, y1, stroke, width) {
    c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1);
    c.strokeStyle = stroke; c.lineWidth = width || 2; c.lineCap = 'round'; c.stroke();
  }
  function curve(c, x0, y0, cx, cy, x1, y1, stroke, width) {
    c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(cx, cy, x1, y1);
    c.strokeStyle = stroke; c.lineWidth = width || 2; c.lineCap = 'round'; c.stroke();
  }
  function star(c, x, y, r, fill, rot) {
    c.beginPath();
    for (var i = 0; i < 10; i++) {
      var a = (rot || -Math.PI / 2) + i * Math.PI / 5;
      var rad = i % 2 === 0 ? r : r * 0.45;
      var px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
      if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
  }
  function cloud(c, x, y, s, fill) {
    ell(c, x, y, 34 * s, 15 * s, fill);
    ell(c, x - 24 * s, y + 5 * s, 24 * s, 12 * s, fill);
    ell(c, x + 26 * s, y + 5 * s, 26 * s, 13 * s, fill);
    ell(c, x + 2 * s, y - 9 * s, 24 * s, 14 * s, fill);
  }
  function bird(c, x, y, s, stroke) {
    curve(c, x - 9 * s, y, x - 4 * s, y - 6 * s, x, y, stroke, 2.2 * s);
    curve(c, x, y, x + 4 * s, y - 6 * s, x + 9 * s, y, stroke, 2.2 * s);
  }
  function tree(c, x, y, s, leaf, trunk) {
    rect(c, x - 5 * s, y - 46 * s, 10 * s, 48 * s, trunk || '#7a4a2b');
    circ(c, x, y - 78 * s, 34 * s, leaf);
    circ(c, x - 28 * s, y - 56 * s, 24 * s, leaf);
    circ(c, x + 28 * s, y - 56 * s, 24 * s, leaf);
    circ(c, x - 10 * s, y - 88 * s, 16 * s, 'rgba(255,255,255,0.16)');
  }
  function pine(c, x, y, s, leaf, trunk) {
    rect(c, x - 4 * s, y - 18 * s, 8 * s, 20 * s, trunk || '#5d3a22');
    poly(c, [[x, y - 108 * s], [x - 30 * s, y - 52 * s], [x + 30 * s, y - 52 * s]], leaf);
    poly(c, [[x, y - 86 * s], [x - 36 * s, y - 26 * s], [x + 36 * s, y - 26 * s]], leaf);
    poly(c, [[x, y - 62 * s], [x - 42 * s, y - 2 * s], [x + 42 * s, y - 2 * s]], leaf);
  }
  function flower(c, x, y, s, petal, center) {
    line(c, x, y, x, y - 12 * s, '#3d8b4f', 2.4 * s);
    for (var i = 0; i < 5; i++) {
      var a = i * Math.PI * 2 / 5 - Math.PI / 2;
      circ(c, x + Math.cos(a) * 5.5 * s, y - 15 * s + Math.sin(a) * 5.5 * s, 4.6 * s, petal);
    }
    circ(c, x, y - 15 * s, 3.6 * s, center || '#ffd166');
  }
  function windowPane(c, x, y, w, h, lit, frame) {
    rect(c, x - 3, y - 3, w + 6, h + 6, frame || '#4a3525');
    rect(c, x, y, w, h, lit ? '#ffe29a' : '#b8d4e8');
    line(c, x + w / 2, y, x + w / 2, y + h, frame || '#4a3525', 3);
    line(c, x, y + h / 2, x + w, y + h / 2, frame || '#4a3525', 3);
    poly(c, [[x + 3, y + h - 3], [x + w * 0.45, y + 3], [x + w * 0.62, y + 3], [x + w * 0.2, y + h - 3]],
      'rgba(255,255,255,0.28)');
  }
  function cat(c, x, y, s, coat, belly) {
    ell(c, x, y, 20 * s, 13 * s, coat);                       // body
    circ(c, x + 18 * s, y - 12 * s, 11 * s, coat);            // head
    poly(c, [[x + 9 * s, y - 19 * s], [x + 12 * s, y - 30 * s], [x + 17 * s, y - 20 * s]], coat);
    poly(c, [[x + 20 * s, y - 21 * s], [x + 26 * s, y - 30 * s], [x + 28 * s, y - 18 * s]], coat);
    curve(c, x - 19 * s, y - 4 * s, x - 34 * s, y - 20 * s, x - 27 * s, y - 32 * s, coat, 6 * s); // tail
    ell(c, x + 4 * s, y + 4 * s, 11 * s, 7 * s, belly || 'rgba(255,255,255,0.55)');
    circ(c, x + 21 * s, y - 13 * s, 1.8 * s, '#22304a');      // eye
    circ(c, x + 28 * s, y - 10 * s, 1.8 * s, '#e88ca0');      // nose
    rect(c, x - 12 * s, y + 9 * s, 6 * s, 9 * s, coat);
    rect(c, x + 10 * s, y + 9 * s, 6 * s, 9 * s, coat);
  }
  function person(c, x, y, s, coat, skin, hat) {
    circ(c, x, y - 34 * s, 8 * s, skin || '#f2c49b');
    if (hat) { ell(c, x, y - 40 * s, 11 * s, 3.4 * s, hat); rr(c, x - 7 * s, y - 50 * s, 14 * s, 11 * s, 3 * s, hat); }
    poly(c, [[x - 9 * s, y], [x - 6 * s, y - 27 * s], [x + 6 * s, y - 27 * s], [x + 9 * s, y]], coat);
    line(c, x - 6 * s, y - 22 * s, x - 14 * s, y - 8 * s, coat, 5 * s);
    line(c, x + 6 * s, y - 22 * s, x + 14 * s, y - 8 * s, coat, 5 * s);
  }
  function grassTufts(c, rand, y0, y1, n, color) {
    for (var i = 0; i < n; i++) {
      var x = rand() * W, y = y0 + rand() * (y1 - y0);
      line(c, x, y, x - 3, y - 8, color, 1.8);
      line(c, x + 3, y, x + 4, y - 10, color, 1.8);
      line(c, x + 6, y, x + 10, y - 7, color, 1.8);
    }
  }
  function speckles(c, rand, x0, y0, x1, y1, n, color, rMax) {
    for (var i = 0; i < n; i++) {
      circ(c, x0 + rand() * (x1 - x0), y0 + rand() * (y1 - y0),
        0.8 + rand() * (rMax || 2), color);
    }
  }
  function vignette(c) {
    var g = c.createRadialGradient(W / 2, H / 2, H * 0.42, W / 2, H / 2, H * 0.95);
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(1, 'rgba(20,16,40,0.20)');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
  }

  window.PA = window.PA || {};
  window.PA.kit = {
    W: W, H: H, rng: rng, grad: grad, sky: sky, circ: circ, ring: ring,
    ell: ell, rect: rect, rr: rr, poly: poly, line: line, curve: curve,
    star: star, cloud: cloud, bird: bird, tree: tree, pine: pine,
    flower: flower, windowPane: windowPane, cat: cat, person: person,
    grassTufts: grassTufts, speckles: speckles, vignette: vignette
  };
})();
