/* Pocket Atlas — painters for worlds 3-4: the Balloon Festival and the
   Snowy Ski Lodge. twin=true flips exactly the designed differences. */
(function () {
  'use strict';
  var K = window.PA.kit;
  window.PA.painters = window.PA.painters || {};

  function balloon(c, x, y, s, cols, stripeSwap) {
    // envelope with vertical gores
    c.save();
    c.beginPath(); c.ellipse(x, y, 44 * s, 52 * s, 0, 0, Math.PI * 2); c.clip();
    for (var i = 0; i < 6; i++) {
      var col = cols[i % cols.length];
      if (stripeSwap && i === 2) col = stripeSwap;
      K.rect(c, x - 44 * s + i * 15 * s, y - 54 * s, 15 * s, 108 * s, col);
    }
    K.ell(c, x - 16 * s, y - 22 * s, 13 * s, 26 * s, 'rgba(255,255,255,0.30)');
    c.restore();
    c.beginPath(); c.ellipse(x, y, 44 * s, 52 * s, 0, 0, Math.PI * 2);
    c.strokeStyle = 'rgba(60,40,60,0.35)'; c.lineWidth = 2; c.stroke();
    K.line(c, x - 20 * s, y + 46 * s, x - 13 * s, y + 72 * s, '#6d4c41', 2.4);
    K.line(c, x + 20 * s, y + 46 * s, x + 13 * s, y + 72 * s, '#6d4c41', 2.4);
    K.rr(c, x - 15 * s, y + 70 * s, 30 * s, 22 * s, 4 * s, '#a9744f');
    K.line(c, x - 15 * s, y + 78 * s, x + 15 * s, y + 78 * s, '#7a4a2b', 2.4);
  }

  /* ---------------- 3 · Balloon Festival (12 differences) ---------------- */
  window.PA.painters.balloon = function (c, twin) {
    var rand = K.rng(303);
    K.sky(c, '#4aa3d8', '#9fd4ef', '#fdf3d8');
    K.circ(c, 578, 66, 30, '#ffd166');
    for (var i = 0; i < 12; i++) {
      var a = i * Math.PI / 6;
      K.line(c, 578 + Math.cos(a) * 36, 66 + Math.sin(a) * 36,
        578 + Math.cos(a) * 47, 66 + Math.sin(a) * 47, '#f6bd60', 4.4);
    }
    K.cloud(c, 120, 70, 0.9, 'rgba(255,255,255,0.92)');
    K.cloud(c, 430, 52, 0.75, 'rgba(255,255,255,0.88)');
    K.cloud(c, 300, 150, 0.6, 'rgba(255,255,255,0.75)');
    // birds (diff 6: one extra bird on twin)
    K.bird(c, 196, 128, 1, '#33526e'); K.bird(c, 228, 112, 0.85, '#33526e');
    if (twin) K.bird(c, 164, 104, 0.95, '#33526e');
    // distant hills + meadow
    K.ell(c, 60, 430, 320, 120, '#7cc45e');
    K.ell(c, 580, 440, 330, 125, '#69b84e');
    K.rect(c, 0, 430, 640, 70, '#5cab45');
    // hero balloon (diff 0: one gore changes colour)
    balloon(c, 180, 196, 1.35, ['#e63946', '#fdf6e9', '#2a9d8f', '#fdf6e9'],
      twin ? '#f2b705' : null);
    // basket flag (diff 1: flag colour) + passenger hat (diff 2)
    K.line(c, 180, 292, 180, 262, '#6d4c41', 3);
    K.poly(c, [[180, 262], [204, 269], [180, 276]], twin ? '#4cc9f0' : '#e63946');
    K.circ(c, 166, 300, 9, '#f2c49b');
    K.ell(c, 166, 293, 13, 4, twin ? '#9b5de5' : '#e9c46a');
    K.rr(c, 158, 278, 16, 15, 4, twin ? '#9b5de5' : '#e9c46a');
    // mid balloon (diff 3: vanishes on twin)
    if (!twin) balloon(c, 392, 150, 0.82, ['#4a6fa5', '#fdf6e9', '#f4842c', '#fdf6e9'], null);
    else K.cloud(c, 392, 150, 0.8, 'rgba(255,255,255,0.85)');
    // small balloons
    balloon(c, 512, 216, 0.6, ['#9b5de5', '#f15bb5', '#fdf6e9', '#f15bb5'], null);
    balloon(c, 70, 300, 0.5, ['#43aa8b', '#fdf6e9', '#e9c46a', '#fdf6e9'], null);
    // tiny far balloon (diff 4: colour swap)
    balloon(c, 300, 84, 0.34, twin ? ['#e63946', '#fdf6e9', '#e63946', '#fdf6e9']
      : ['#2a9d8f', '#fdf6e9', '#2a9d8f', '#fdf6e9'], null);
    // kite (diff 5: appears only on twin)
    if (twin) {
      K.poly(c, [[462, 96], [484, 122], [462, 152], [440, 122]], '#f15bb5');
      K.poly(c, [[462, 96], [484, 122], [462, 124]], '#ffd166');
      K.curve(c, 462, 152, 448, 186, 466, 214, '#33526e', 2);
      K.poly(c, [[456, 176], [468, 182], [456, 188]], '#4cc9f0');
      K.poly(c, [[460, 198], [472, 204], [460, 210]], '#e63946');
    }
    // festival tents (diff 7: tent stripe colour; diff 8: pennant)
    function tent(x, y, s, main, alt) {
      K.poly(c, [[x - 52 * s, y], [x, y - 66 * s], [x + 52 * s, y]], main);
      K.poly(c, [[x - 26 * s, y], [x, y - 66 * s], [x + 6 * s, y]], alt);
      K.poly(c, [[x + 26 * s, y], [x, y - 66 * s], [x + 52 * s, y]], alt);
      K.poly(c, [[x - 13 * s, y], [x, y - 34 * s], [x + 13 * s, y]], '#4a3525');
      K.line(c, x, y - 66 * s, x, y - 86 * s, '#6d4c41', 3);
    }
    tent(120, 470, 1, '#e63946', '#fdf6e9');
    K.poly(c, [[120, 384], [146, 390], [120, 397]], twin ? '#2a9d8f' : '#ffd166');
    tent(330, 478, 1.15, twin ? '#4a6fa5' : '#f4842c', '#fdf6e9');
    K.poly(c, [[330, 379], [358, 386], [330, 393]], '#e63946');
    tent(540, 468, 0.92, '#9b5de5', '#fdf6e9');
    K.poly(c, [[540, 389], [564, 395], [540, 401]], '#ffd166');
    // bunting between poles (diff 9: one flag colour)
    K.line(c, 196, 478, 196, 404, '#6d4c41', 4);
    K.line(c, 446, 478, 446, 404, '#6d4c41', 4);
    K.curve(c, 196, 406, 321, 448, 446, 406, '#33526e', 2.4);
    var bunt = ['#e63946', '#ffd166', '#2a9d8f', '#4cc9f0', '#f15bb5', '#f4842c', '#9b5de5', '#43aa8b'];
    for (i = 0; i < 8; i++) {
      var t = (i + 0.5) / 8;
      var bx = 196 + 250 * t, by = 406 + 84 * t * (1 - t) * 1.0 + 8;
      var col = bunt[i];
      if (twin && i === 1) col = '#22304a';
      K.poly(c, [[bx - 11, by - 6], [bx + 11, by - 6], [bx, by + 16]], col);
    }
    // crowd (diff 10: one hat colour; diff 11: extra child on twin)
    var crowd = [
      [226, 486, '#4a6fa5'], [262, 492, '#e63946'], [300, 486, '#2a9d8f'],
      [372, 490, '#f4842c'], [408, 486, '#9b5de5'], [470, 490, '#43aa8b'],
      [500, 484, '#e9c46a'], [176, 492, '#f15bb5']
    ];
    for (i = 0; i < crowd.length; i++) {
      var hat = '#fdf6e9';
      if (i === 2) hat = twin ? '#e63946' : '#ffd166';
      K.person(c, crowd[i][0], crowd[i][1], 0.78, crowd[i][2], '#f2c49b', hat);
    }
    if (twin) K.person(c, 338, 494, 0.52, '#4cc9f0', '#c68642', '#e63946');
    // trees + flowers
    K.tree(c, 36, 452, 0.95, '#2e7d32');
    K.tree(c, 612, 448, 0.85, '#35964a');
    for (i = 0; i < 16; i++)
      K.flower(c, 20 + rand() * 600, 452 + rand() * 42, 0.8 + rand() * 0.5,
        ['#ef476f', '#ffd166', '#c77dff', '#ffffff'][i % 4]);
    K.grassTufts(c, rand, 436, 496, 40, 'rgba(38,110,40,0.6)');
    K.vignette(c);
  };

  /* ---------------- 4 · Snowy Ski Lodge (12 differences) ---------------- */
  window.PA.painters.snow = function (c, twin) {
    var rand = K.rng(404);
    K.sky(c, '#2b3a67', '#5d7fa8', '#cfe3f2');
    // stars (diff 11: one bright star appears on twin)
    for (var i = 0; i < 70; i++)
      K.circ(c, rand() * 640, rand() * 240, 0.8 + rand() * 1.6, 'rgba(255,255,255,0.85)');
    if (twin) K.star(c, 150, 64, 11, '#ffe29a');
    // moon (diff 0: crescent flips)
    K.circ(c, 556, 74, 30, '#fdf3d8');
    K.circ(c, twin ? 572 : 540, 64, 26, '#3c5280');
    K.circ(c, 548, 84, 4, 'rgba(200,180,140,0.6)');
    // mountains
    K.poly(c, [[-20, 330], [130, 150], [280, 330]], '#7d93ad');
    K.poly(c, [[96, 196], [130, 150], [166, 198], [146, 186], [130, 200], [114, 186]], '#ffffff');
    K.poly(c, [[380, 330], [520, 168], [660, 330]], '#7189a5');
    K.poly(c, [[488, 210], [520, 168], [554, 212], [536, 200], [520, 214], [504, 200]], '#ffffff');
    K.rect(c, 0, 318, 640, 182, '#eef6fc');
    K.ell(c, 120, 520, 380, 90, '#e2eef8');
    K.ell(c, 540, 516, 360, 84, '#f4fafd');
    // ski lift: cable + chairs (diff 5: passenger vanishes)
    K.line(c, -10, 196, 650, 128, '#33526e', 3);
    K.line(c, -10, 210, 650, 142, '#33526e', 2);
    function chair(x, y, rider) {
      K.line(c, x, y, x, y + 26, '#33526e', 3.4);
      K.rect(c, x - 17, y + 40, 36, 6, '#c0392b');
      K.rect(c, x - 17, y + 24, 5, 20, '#c0392b');
      if (rider) {
        K.circ(c, x + 2, y + 16, 8, '#f2c49b');
        K.ell(c, x + 2, y + 10, 10, 4, '#e63946');
        K.poly(c, [[x - 7, y + 40], [x - 4, y + 22], [x + 9, y + 22], [x + 11, y + 40]], '#4a6fa5');
        K.line(c, x + 8, y + 40, x + 14, y + 56, '#22304a', 5);
        K.line(c, x + 2, y + 58, x + 26, y + 56, '#f2b705', 4);
      }
    }
    chair(150, 182, true);
    chair(330, 163, !twin);
    chair(500, 146, true);
    // lodge
    K.rect(c, 196, 300, 248, 128, '#8a5a3b');
    for (i = 0; i < 6; i++) K.line(c, 196, 322 + i * 20, 444, 322 + i * 20, 'rgba(70,42,22,0.55)', 3);
    K.poly(c, [[176, 304], [320, 222], [464, 304]], '#5d3a22');
    K.poly(c, [[176, 304], [320, 222], [464, 304], [448, 304], [320, 238], [192, 304]], '#ffffff');
    // chimney + smoke (diff 6: smoke colour/shape)
    K.rect(c, 392, 222, 26, 44, '#7a4a3a');
    K.rect(c, 388, 216, 34, 10, '#ffffff');
    K.circ(c, 408, 202, 10, 'rgba(255,255,255,0.9)');
    K.circ(c, 420, 184, twin ? 9 : 14, 'rgba(255,255,255,0.75)');
    if (!twin) K.circ(c, 436, 164, 17, 'rgba(255,255,255,0.55)');
    // icicles (diff 7: count changes)
    var icicles = twin ? 5 : 8;
    for (i = 0; i < icicles; i++) {
      var ix = 206 + i * 30;
      K.poly(c, [[ix, 306], [ix + 9, 306], [ix + 4.5, 306 + 16 + (i % 3) * 7]], '#cfeaf8');
    }
    // lodge windows (diff 1: one window goes dark)
    K.windowPane(c, 222, 330, 40, 46, true, '#4a2e1a');
    K.windowPane(c, 292, 330, 40, 46, !twin, '#4a2e1a');
    K.windowPane(c, 378, 330, 40, 46, true, '#4a2e1a');
    // door + sign (diff 8: sign star colour)
    K.rr(c, 300, 384, 42, 46, 5, '#5d3a22');
    K.circ(c, 334, 408, 4, '#ffd166');
    K.rr(c, 282, 292, 76, 24, 6, '#4a2e1a');
    K.star(c, 320, 304, 9, twin ? '#4cc9f0' : '#ffd166');
    // string lights along roof edge
    var bulbCols = ['#e63946', '#ffd166', '#2a9d8f', '#4cc9f0', '#f15bb5'];
    for (i = 0; i < 13; i++) {
      var lx = 196 + i * 20.6, ly = 312 + Math.sin(i * 1.4) * 3;
      K.circ(c, lx, ly, 4.4, bulbCols[i % 5]);
      K.circ(c, lx, ly, 8, 'rgba(255,230,160,0.20)');
    }
    // pines with ornaments (diff 9: ornament colour set)
    K.pine(c, 84, 440, 1.5, '#1f5c46');
    K.pine(c, 150, 452, 1.1, '#26735a');
    K.pine(c, 540, 446, 1.4, '#1f5c46');
    K.pine(c, 602, 456, 1.05, '#26735a');
    var orn = [[84, 356], [66, 392], [102, 394], [76, 420], [96, 424]];
    for (i = 0; i < orn.length; i++)
      K.circ(c, orn[i][0], orn[i][1], 5, twin ? '#4cc9f0' : '#e63946');
    K.star(c, 84, 330, 9, '#ffd166');
    // snowman (diff 2: scarf colour; diff 3: nose length)
    K.circ(c, 500, 452, 30, '#ffffff'); K.circ(c, 500, 404, 21, '#ffffff');
    K.circ(c, 500, 368, 15, '#ffffff');
    K.circ(c, 494, 364, 2.4, '#22304a'); K.circ(c, 506, 364, 2.4, '#22304a');
    K.poly(c, [[500, 368], [500 + (twin ? 30 : 17), 372], [500, 375]], '#f4842c');
    K.rr(c, 482, 380, 36, 11, 5, twin ? '#2a9d8f' : '#e63946');
    K.rr(c, 508, 388, 11, 26, 4, twin ? '#2a9d8f' : '#e63946');
    K.circ(c, 500, 404, 3, '#22304a'); K.circ(c, 500, 420, 3, '#22304a');
    K.line(c, 482, 402, 452, 382, '#7a4a2b', 4.4);
    K.line(c, 518, 402, 546, 378, '#7a4a2b', 4.4);
    K.ell(c, 500, 354, 17, 4.6, '#22304a'); K.rr(c, 489, 334, 22, 21, 3, '#22304a');
    // sled (diff 4: colour swap)
    K.curve(c, 96, 478, 150, 492, 196, 476, twin ? '#2a9d8f' : '#c0392b', 7);
    K.line(c, 118, 470, 118, 482, '#8a5a3b', 5); K.line(c, 168, 470, 168, 482, '#8a5a3b', 5);
    K.rect(c, 106, 458, 84, 10, '#a9744f');
    K.person(c, 146, 462, 0.85, '#9b5de5', '#f2c49b', '#ffd166');
    // fox (diff 10: appears only on twin)
    if (twin) {
      K.ell(c, 252, 472, 24, 13, '#e76f51');
      K.circ(c, 276, 460, 11, '#e76f51');
      K.poly(c, [[268, 452], [270, 438], [278, 450]], '#e76f51');
      K.poly(c, [[280, 450], [288, 438], [290, 452]], '#e76f51');
      K.ell(c, 284, 466, 8, 6, '#fdf6e9');
      K.circ(c, 280, 458, 2, '#22304a');
      K.curve(c, 230, 466, 206, 452, 200, 472, '#e76f51', 11);
      K.circ(c, 200, 472, 7, '#fdf6e9');
      K.rect(c, 238, 480, 6, 12, '#c1502e'); K.rect(c, 262, 480, 6, 12, '#c1502e');
    }
    // footprints + falling snow (identical)
    for (i = 0; i < 7; i++) {
      K.ell(c, 320 + i * 26, 462 + (i % 2) * 12, 7, 4, 'rgba(150,180,210,0.55)', 0.4);
    }
    for (i = 0; i < 90; i++)
      K.circ(c, rand() * 640, rand() * 500, 1 + rand() * 2.2, 'rgba(255,255,255,0.8)');
    K.vignette(c);
  };
})();
