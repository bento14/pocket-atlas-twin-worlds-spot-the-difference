/* Pocket Atlas — painter for world 7, the finale: the Wizard's Observatory.
   twin=true flips exactly the fourteen designed differences. */
(function () {
  'use strict';
  var K = window.PA.kit;
  window.PA.painters = window.PA.painters || {};

  window.PA.painters.observatory = function (c, twin) {
    var rand = K.rng(707);
    // stone wall with arched star window
    K.rect(c, 0, 0, 640, 500, '#4a3f63');
    var i, j;
    for (j = 0; j < 9; j++) for (i = 0; i < 8; i++) {
      var bx = i * 84 + (j % 2) * 42 - 20, by = j * 58;
      c.strokeStyle = 'rgba(30,24,52,0.55)'; c.lineWidth = 3;
      c.strokeRect(bx, by, 82, 56);
    }
    K.speckles(c, rand, 0, 0, 640, 500, 70, 'rgba(255,255,255,0.10)', 2);
    // arched window (diff 0: moon phase; diff 1: constellation star)
    c.save();
    c.beginPath();
    c.moveTo(238, 252); c.lineTo(238, 118);
    c.arc(320, 118, 82, Math.PI, 0);
    c.lineTo(402, 252); c.closePath(); c.clip();
    K.sky(c, '#16204a', '#2b3a67', '#4a5a8a');
    for (i = 0; i < 60; i++)
      K.circ(c, 238 + rand() * 164, 36 + rand() * 216, 0.8 + rand() * 1.7, 'rgba(255,255,255,0.9)');
    K.circ(c, 356, 96, 27, '#fdf3d8');
    if (twin) K.circ(c, 342, 88, 24, '#22335f');
    K.circ(c, 348, 104, 4, 'rgba(200,180,140,0.55)');
    var cons = [[262, 84], [282, 108], [268, 136], [294, 152], [318, 138]];
    for (i = 0; i < cons.length - 1; i++)
      K.line(c, cons[i][0], cons[i][1], cons[i + 1][0], cons[i + 1][1], 'rgba(160,200,255,0.6)', 1.8);
    for (i = 0; i < cons.length; i++) K.star(c, cons[i][0], cons[i][1], 6, '#cfe6ff');
    if (twin) K.star(c, 338, 168, 8, '#ffe29a');
    K.ell(c, 320, 262, 120, 34, '#2e4a3a');
    K.pine(c, 268, 252, 0.55, '#1f3d2e'); K.pine(c, 376, 254, 0.5, '#1f3d2e');
    c.restore();
    c.beginPath();
    c.moveTo(238, 252); c.lineTo(238, 118);
    c.arc(320, 118, 82, Math.PI, 0);
    c.lineTo(402, 252); c.closePath();
    c.strokeStyle = '#2c2344'; c.lineWidth = 10; c.stroke();
    K.line(c, 320, 38, 320, 252, '#2c2344', 6);
    K.line(c, 238, 168, 402, 168, '#2c2344', 6);
    // floor + rug (diff 10: rug medallion colour)
    K.rect(c, 0, 404, 640, 96, '#3a2e52');
    for (i = 0; i < 8; i++) K.line(c, i * 92, 404, i * 92 - 30, 500, 'rgba(20,14,40,0.6)', 3);
    K.ell(c, 320, 462, 196, 36, '#6d2a4a');
    K.ell(c, 320, 462, 168, 29, '#8a3560');
    K.star(c, 320, 462, 17, twin ? '#4cc9f0' : '#ffd166');
    for (i = 0; i < 10; i++) {
      var ra = i * Math.PI / 5;
      K.circ(c, 320 + Math.cos(ra) * 128, 462 + Math.sin(ra) * 21, 4.4, '#ffd166');
    }
    // telescope (diff 2: tube colour; diff 3: angle)
    K.line(c, 452, 404, 424, 330, '#6d4c41', 7);
    K.line(c, 452, 404, 484, 332, '#6d4c41', 7);
    K.line(c, 452, 404, 452, 336, '#6d4c41', 7);
    c.save();
    c.translate(452, 330);
    c.rotate(twin ? -0.42 : -0.62);
    K.rr(c, -16, -128, 32, 128, 10, twin ? '#9b5de5' : '#b08954');
    K.rr(c, -20, -140, 40, 22, 7, twin ? '#7b3fd4' : '#8a6a3a');
    K.rr(c, -19, -66, 38, 14, 5, '#f2b705');
    K.rr(c, -10, 0, 20, 24, 6, '#37474f');
    K.circ(c, 0, -129, 12, '#bfe6f2');
    c.restore();
    // bookshelf left (diff 4: one book colour; diff 5: hourglass vanishes)
    K.rect(c, 26, 128, 128, 276, '#5d3a22');
    K.rect(c, 36, 138, 108, 256, '#3f2817');
    var bookCols = ['#c0392b', '#2a9d8f', '#e9c46a', '#4a6fa5', '#9b5de5', '#f15bb5', '#43aa8b', '#f4842c'];
    for (j = 0; j < 4; j++) {
      var shelfY = 196 + j * 64;
      var x = 42;
      for (i = 0; i < 7; i++) {
        var bw = 10 + ((i * 5 + j * 3) % 6), bh = 38 + ((i * 7 + j) % 12);
        var col = bookCols[(i + j * 2) % bookCols.length];
        if (twin && j === 1 && i === 3) col = '#ffffff';
        K.rect(c, x, shelfY - bh, bw, bh, col);
        K.line(c, x + 2, shelfY - bh + 7, x + bw - 2, shelfY - bh + 7, 'rgba(255,215,130,0.75)', 2.2);
        x += bw + 2.6;
      }
      K.rect(c, 36, shelfY, 108, 7, '#7a4a2b');
    }
    if (!twin) {
      K.poly(c, [[118, 150], [138, 150], [128, 168]], '#bfe6f2');
      K.poly(c, [[128, 168], [118, 188], [138, 188]], '#bfe6f2');
      K.poly(c, [[121, 184], [135, 184], [128, 172]], '#f2b705');
      K.rect(c, 115, 146, 26, 5, '#8a6a3a'); K.rect(c, 115, 188, 26, 5, '#8a6a3a');
    }
    // potion shelf right (diff 6: bottle colour; diff 7: extra bottle)
    K.rect(c, 506, 196, 112, 9, '#7a4a2b');
    K.rect(c, 506, 276, 112, 9, '#7a4a2b');
    function bottle(x, y, s, col) {
      K.ell(c, x, y - 14 * s, 13 * s, 15 * s, col);
      K.rect(c, x - 4.4 * s, y - 40 * s, 8.8 * s, 15 * s, col);
      K.rr(c, x - 5.4 * s, y - 47 * s, 10.8 * s, 8 * s, 2.4 * s, '#b08954');
      K.ell(c, x - 4.6 * s, y - 19 * s, 3.6 * s, 7 * s, 'rgba(255,255,255,0.55)');
      K.circ(c, x + 3 * s, y - 9 * s, 2.6 * s, 'rgba(255,255,255,0.7)');
    }
    bottle(532, 196, 1, twin ? '#f15bb5' : '#43aa8b');
    bottle(566, 196, 0.85, '#4cc9f0');
    bottle(596, 196, 1.1, '#9b5de5');
    bottle(534, 276, 0.95, '#f4842c');
    bottle(570, 276, 1.05, '#e63946');
    if (twin) bottle(600, 276, 0.8, '#ffd166');
    // wizard desk: spell book (diff 8: page star colour), candle (diff 9: count)
    K.rect(c, 176, 372, 188, 16, '#6d4c41');
    K.rect(c, 188, 388, 14, 40, '#5d3a22'); K.rect(c, 338, 388, 14, 40, '#5d3a22');
    K.poly(c, [[228, 372], [270, 360], [270, 332], [228, 342]], '#fdf6e9');
    K.poly(c, [[312, 372], [270, 360], [270, 332], [312, 342]], '#f7ecd2');
    K.line(c, 270, 332, 270, 360, '#c9b892', 3);
    K.star(c, 249, 350, 9, twin ? '#e63946' : '#4a6fa5');
    K.circ(c, 291, 348, 8, '#9b5de5'); K.circ(c, 294, 345, 6.6, '#f7ecd2');
    for (i = 0; i < 3; i++) {
      K.line(c, 236, 362 + i * 0, 262, 356, '#b8a67f', 0); // (kept flat; lines below)
      K.line(c, 282, 360 + i * 4 - 4, 304, 364 + i * 4 - 4, '#b8a67f', 2);
    }
    function candle(x, y, h) {
      K.rr(c, x - 6, y - h, 12, h, 4, '#fdf6e9');
      K.ell(c, x, y - h - 9, 5.4, 9.5, '#ffb703');
      K.ell(c, x, y - h - 6, 2.8, 5.4, '#fff3d6');
      K.circ(c, x, y - h - 8, 17, 'rgba(255,183,3,0.20)');
    }
    candle(196, 372, 34);
    if (!twin) candle(344, 372, 26);
    // crystal ball (diff 11: glow colour)
    K.ell(c, 404, 384, 26, 10, '#8a6a3a');
    K.circ(c, 404, 352, 27, twin ? 'rgba(244,114,182,0.85)' : 'rgba(76,201,240,0.85)');
    K.ell(c, 394, 340, 9, 13, 'rgba(255,255,255,0.65)');
    K.star(c, 412, 360, 6, 'rgba(255,255,255,0.9)');
    K.star(c, 396, 364, 4.4, 'rgba(255,255,255,0.8)');
    // owl on perch (diff 12: eye open/closed -> both eyes)
    K.line(c, 556, 352, 556, 428, '#6d4c41', 7);
    K.line(c, 522, 356, 590, 356, '#6d4c41', 6);
    K.ell(c, 556, 322, 24, 30, '#8a6a4a');
    K.ell(c, 556, 332, 15, 19, '#e6d3a3');
    K.poly(c, [[536, 302], [540, 284], [550, 298]], '#8a6a4a');
    K.poly(c, [[576, 302], [572, 284], [562, 298]], '#8a6a4a');
    K.circ(c, 546, 310, 9, '#fdf6e9'); K.circ(c, 566, 310, 9, '#fdf6e9');
    if (!twin) {
      K.circ(c, 546, 310, 4, '#22304a'); K.circ(c, 566, 310, 4, '#22304a');
    } else {
      K.curve(c, 540, 310, 546, 315, 552, 310, '#22304a', 2.6);
      K.curve(c, 560, 310, 566, 315, 572, 310, '#22304a', 2.6);
    }
    K.poly(c, [[551, 318], [561, 318], [556, 325]], '#f4842c');
    K.ell(c, 534, 326, 9, 18, '#75552f', 0.35); K.ell(c, 578, 326, 9, 18, '#75552f', -0.35);
    // wizard hat on stand (diff 13: star count on hat)
    K.line(c, 96, 428, 96, 376, '#6d4c41', 6);
    K.ell(c, 96, 428, 22, 6, '#5d3a22');
    K.ell(c, 96, 374, 34, 9, '#3a2e6e');
    K.poly(c, [[72, 372], [92, 300], [104, 330], [120, 372]], '#4a3f8a');
    K.star(c, 92, 344, 7, '#ffd166');
    K.star(c, 104, 358, 5.4, '#ffd166');
    if (!twin) K.star(c, 96, 322, 6, '#ffd166');
    K.circ(c, 84, 358, 3.4, '#cfe6ff');
    // cauldron with bubbles (same both; bubbles differ by seed reset = identical)
    K.ell(c, 176, 452, 38, 27, '#263238');
    K.ell(c, 176, 430, 34, 11, '#43aa8b');
    K.circ(c, 160, 426, 7, '#57cc99'); K.circ(c, 184, 422, 9, '#57cc99');
    K.circ(c, 196, 428, 5.4, '#8df0b3');
    K.curve(c, 142, 438, 176, 412, 210, 438, '#37474f', 5);
    K.line(c, 150, 474, 142, 490, '#263238', 6); K.line(c, 202, 474, 210, 490, '#263238', 6);
    K.ell(c, 176, 492, 30, 6, 'rgba(244,132,44,0.55)');
    // broom leaning
    K.line(c, 478, 428, 512, 322, '#a9744f', 6);
    K.poly(c, [[512, 322], [492, 272], [506, 268], [518, 300], [528, 270], [534, 322]], '#e9c46a');
    K.rect(c, 500, 316, 28, 9, '#8a4a3a');
    // hanging lanterns
    function lantern(x, y, flame) {
      K.line(c, x, 0, x, y - 20, '#2c2344', 3);
      K.rr(c, x - 13, y - 20, 26, 34, 7, '#37474f');
      K.rr(c, x - 8, y - 14, 16, 22, 5, flame);
      K.circ(c, x, y - 3, 24, 'rgba(255,226,154,0.18)');
    }
    lantern(196, 66, twin ? '#7bf1d3' : '#ffe29a'); lantern(452, 54, '#ffe29a');
    K.vignette(c);
  };
})();
