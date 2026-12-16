/* Pocket Atlas — painters for worlds 5-6: the Vintage Train Station and
   the Rooftop Cat Garden. twin=true flips exactly the designed differences. */
(function () {
  'use strict';
  var K = window.PA.kit;
  window.PA.painters = window.PA.painters || {};

  /* ---------------- 5 · Vintage Train Station (13 differences) ---------------- */
  window.PA.painters.train = function (c, twin) {
    var rand = K.rng(505);
    K.sky(c, '#f7c98b', '#fde3b8', '#fff3d6');
    K.circ(c, 74, 70, 30, '#ffb703');
    K.cloud(c, 240, 58, 0.85, 'rgba(255,255,255,0.9)');
    K.cloud(c, 520, 84, 0.7, 'rgba(255,255,255,0.85)');
    // birds (diff 12: one vanishes)
    K.bird(c, 380, 70, 1, '#7a5a3a'); K.bird(c, 414, 54, 0.85, '#7a5a3a');
    if (!twin) K.bird(c, 346, 52, 0.95, '#7a5a3a');
    // station building behind
    K.rect(c, 360, 150, 270, 196, '#d9a05b');
    K.poly(c, [[344, 152], [495, 92], [646, 152]], '#8a4a3a');
    for (var i = 0; i < 4; i++)
      K.windowPane(c, 384 + i * 62, 178, 38, 52, i % 2 === 0, '#6d3a2a');
    // station clock (diff 3: hands move)
    K.circ(c, 495, 140, 24, '#fdf6e9'); K.ring(c, 495, 140, 24, '#4a3525', 4.4);
    for (i = 0; i < 12; i++) {
      var ca = i * Math.PI / 6;
      K.line(c, 495 + Math.cos(ca) * 18, 140 + Math.sin(ca) * 18,
        495 + Math.cos(ca) * 21, 140 + Math.sin(ca) * 21, '#4a3525', 2);
    }
    K.line(c, 495, 140, 495, 124, '#22304a', 3.6);
    if (!twin) K.line(c, 495, 140, 508, 146, '#22304a', 3.2);
    else K.line(c, 495, 140, 482, 148, '#22304a', 3.2);
    K.circ(c, 495, 140, 3.2, '#e63946');
    // sign board (diff 11: letter changes)
    K.rr(c, 396, 232, 198, 30, 7, '#264653');
    c.fillStyle = '#ffd166'; c.font = 'bold 20px Georgia, serif'; c.textAlign = 'center';
    c.fillText(twin ? 'MAPLEW00D' : 'MAPLEWOOD', 495, 254);
    // hills + ground
    K.ell(c, 90, 380, 300, 110, '#8fce6e');
    K.rect(c, 0, 346, 640, 154, '#a8a29a');
    K.rect(c, 0, 346, 640, 60, '#c9c2b4');           // platform
    for (i = 0; i < 9; i++) K.line(c, i * 76, 346, i * 76, 406, '#b0a892', 3);
    K.rect(c, 0, 406, 640, 10, '#e9c46a');           // platform edge line
    // tracks
    K.rect(c, 0, 452, 640, 48, '#6d6259');
    for (i = 0; i < 16; i++) K.rect(c, 6 + i * 42, 458, 26, 34, '#5d4a38');
    K.rect(c, 0, 464, 640, 5, '#cfd8dc'); K.rect(c, 0, 486, 640, 5, '#cfd8dc');
    // ---- train: locomotive ----
    K.rr(c, 52, 300, 150, 62, 12, '#2f5d50');
    K.rr(c, 40, 330, 26, 34, 8, '#264653');
    K.rect(c, 156, 252, 58, 74, '#2f5d50');          // cab
    K.poly(c, [[148, 254], [222, 254], [214, 236], [156, 236]], '#8a4a3a');
    K.windowPane(c, 168, 262, 34, 34, true, '#1d3d34');
    // driver (diff 6: hat colour)
    K.circ(c, 185, 282, 10, '#f2c49b');
    K.ell(c, 185, 274, 13, 4, twin ? '#e63946' : '#264653');
    K.rr(c, 176, 258, 18, 15, 4, twin ? '#e63946' : '#264653');
    K.rect(c, 76, 262, 20, 42, '#37474f');           // chimney
    K.ell(c, 86, 262, 16, 7, '#263238');
    // steam puffs (diff 5: count changes)
    K.circ(c, 86, 238, 15, 'rgba(255,255,255,0.92)');
    K.circ(c, 104, 214, 20, 'rgba(255,255,255,0.85)');
    if (!twin) { K.circ(c, 132, 188, 25, 'rgba(255,255,255,0.7)'); K.circ(c, 168, 164, 29, 'rgba(255,255,255,0.5)'); }
    K.circ(c, 118, 312, 15, '#f2b705');              // dome
    K.circ(c, 62, 322, 9, '#ffe29a');                // headlamp
    K.ring(c, 62, 322, 9, '#8a6d1f', 3);
    // cowcatcher + wheels (diff 9: wheel spoke colour set)
    K.poly(c, [[40, 364], [12, 396], [64, 396]], '#8a4a3a');
    function wheel(x, y, r, hub) {
      K.circ(c, x, y, r, '#263238');
      for (var s = 0; s < 6; s++) {
        var wa = s * Math.PI / 3;
        K.line(c, x, y, x + Math.cos(wa) * (r - 3), y + Math.sin(wa) * (r - 3), hub, 3.4);
      }
      K.circ(c, x, y, 5, hub);
    }
    wheel(92, 384, 24, twin ? '#4cc9f0' : '#e63946');
    wheel(152, 384, 24, twin ? '#4cc9f0' : '#e63946');
    wheel(196, 390, 17, '#e63946');
    K.line(c, 92, 384, 152, 384, '#cfd8dc', 4);
    // ---- carriage 1 (diff 0: body colour) ----
    K.rr(c, 232, 282, 168, 84, 10, twin ? '#4a6fa5' : '#a93226');
    K.poly(c, [[226, 284], [406, 284], [392, 262], [240, 262]], '#5d3a22');
    for (i = 0; i < 4; i++) K.windowPane(c, 248 + i * 40, 296, 28, 34, true, '#4a2e1a');
    // passenger in window 2 (diff 7: vanishes)
    if (!twin) {
      K.circ(c, 302, 314, 8.5, '#c68642');
      K.ell(c, 302, 306, 10, 4, '#e9c46a');
    }
    K.rect(c, 232, 344, 168, 8, '#ffd166');
    wheel(268, 384, 19, '#37474f'); wheel(364, 384, 19, '#37474f');
    // ---- carriage 2 (diff 1: stripe colour) ----
    K.rr(c, 418, 282, 168, 84, 10, '#2a7a8c');
    K.poly(c, [[412, 284], [592, 284], [578, 262], [426, 262]], '#5d3a22');
    for (i = 0; i < 4; i++) K.windowPane(c, 434 + i * 40, 296, 28, 34, i !== 2, '#14505e');
    K.rect(c, 418, 344, 168, 8, twin ? '#f15bb5' : '#ffd166');
    wheel(454, 384, 19, '#37474f'); wheel(550, 384, 19, '#37474f');
    // signal (diff 2: light flips red/green)
    K.line(c, 614, 452, 614, 330, '#37474f', 6);
    K.rr(c, 600, 288, 28, 52, 7, '#263238');
    K.circ(c, 614, 302, 8, twin ? '#5a2a2a' : '#e63946');
    K.circ(c, 614, 324, 8, twin ? '#43aa8b' : '#1f3d2e');
    if (!twin) K.circ(c, 614, 302, 15, 'rgba(230,57,70,0.30)');
    else K.circ(c, 614, 324, 15, 'rgba(67,170,139,0.30)');
    // platform lamp (diff 8: goes dark)
    K.line(c, 30, 406, 30, 300, '#2f3e50', 6);
    if (!twin) K.circ(c, 30, 288, 20, 'rgba(255,226,154,0.45)');
    K.circ(c, 30, 288, 10, twin ? '#7c8fa1' : '#ffe29a');
    K.ring(c, 30, 288, 10, '#2f3e50', 3);
    // luggage stack (diff 4: suitcase stripe colour)
    K.rr(c, 16, 372, 56, 34, 6, '#9b5de5');
    K.rect(c, 38, 372, 10, 34, twin ? '#ffd166' : '#e63946');
    K.rr(c, 24, 342, 44, 30, 6, '#2a9d8f');
    K.rect(c, 42, 342, 8, 30, '#264653');
    K.rr(c, 78, 382, 32, 24, 5, '#f4842c');
    // conductor + child with balloon (diff 10: balloon colour)
    K.person(c, 250, 406, 1.05, '#264653', '#f2c49b', '#264653');
    K.line(c, 264, 382, 282, 362, '#264653', 5);
    K.person(c, 330, 408, 0.72, '#e63946', '#c68642', '#ffd166');
    K.line(c, 342, 384, 362, 344, '#7a5a3a', 2);
    K.ell(c, 366, 326, 17, 21, twin ? '#2a9d8f' : '#f15bb5');
    K.poly(c, [[362, 346], [370, 346], [366, 352]], twin ? '#2a9d8f' : '#f15bb5');
    K.ell(c, 359, 317, 5, 9, 'rgba(255,255,255,0.5)');
    // station cat on a crate
    K.rect(c, 540, 380, 44, 26, '#a9744f');
    K.line(c, 540, 393, 584, 393, '#7a4a2b', 3);
    K.cat(c, 558, 372, 0.8, '#e8a04c', '#fdf0d8');
    K.grassTufts(c, rand, 420, 448, 22, 'rgba(90,130,70,0.6)');
    K.vignette(c);
  };

  /* ---------------- 6 · Rooftop Cat Garden (13 differences) ---------------- */
  window.PA.painters.rooftop = function (c, twin) {
    var rand = K.rng(606);
    K.sky(c, '#f4a261', '#f7c98b', '#fde3b8');
    K.circ(c, 96, 92, 34, '#ffdf8e');
    K.circ(c, 96, 92, 46, 'rgba(255,223,142,0.35)');
    K.cloud(c, 300, 66, 0.8, 'rgba(255,240,220,0.9)');
    K.cloud(c, 540, 110, 0.65, 'rgba(255,240,220,0.85)');
    // skyline
    var i;
    var skyline = [[0, 210, 70], [66, 170, 56], [520, 186, 62], [578, 226, 66]];
    for (i = 0; i < skyline.length; i++) {
      K.rect(c, skyline[i][0], skyline[i][1], skyline[i][2], 300, '#8a6a7a');
      for (var wy = 0; wy < 5; wy++) for (var wx = 0; wx < 2; wx++)
        if ((wx + wy + i) % 2 === 0)
          K.rect(c, skyline[i][0] + 10 + wx * 28, skyline[i][1] + 16 + wy * 34, 15, 19, '#ffe29a');
    }
    // centre skyline towers + evening birds (same on both panels)
    K.rect(c, 196, 238, 54, 120, '#97707f');
    K.rect(c, 262, 206, 44, 152, '#8a6a7a');
    K.poly(c, [[258, 208], [284, 178], [310, 208]], '#75556a');
    K.rect(c, 356, 248, 48, 110, '#97707f');
    for (i = 0; i < 4; i++) {
      K.rect(c, 208 + (i % 2) * 24, 256 + Math.floor(i / 2) * 34, 13, 17, '#ffe29a');
      K.rect(c, 272 + (i % 2) * 20, 224 + Math.floor(i / 2) * 36, 12, 16, '#ffe29a');
      K.rect(c, 366 + (i % 2) * 22, 264 + Math.floor(i / 2) * 32, 12, 16, '#ffe29a');
    }
    K.bird(c, 330, 120, 1, '#7a4a52'); K.bird(c, 366, 102, 0.85, '#7a4a52');
    K.bird(c, 196, 140, 0.9, '#7a4a52');
    // water tower (diff 9: tank band colour)
    K.line(c, 452, 300, 466, 196, '#6d4c41', 6); K.line(c, 512, 300, 498, 196, '#6d4c41', 6);
    K.line(c, 458, 258, 506, 258, '#6d4c41', 4);
    K.rr(c, 444, 128, 76, 72, 10, '#a9744f');
    K.poly(c, [[438, 130], [482, 96], [526, 130]], '#7a4a2b');
    K.rect(c, 444, 156, 76, 10, twin ? '#2a9d8f' : '#c0392b');
    K.rect(c, 444, 182, 76, 8, '#7a4a2b');
    // main rooftop
    K.rect(c, 0, 368, 640, 132, '#b08968');
    K.rect(c, 0, 368, 640, 14, '#8a6a4a');
    for (i = 0; i < 8; i++) K.line(c, i * 84, 382, i * 84, 500, 'rgba(120,88,58,0.5)', 3);
    K.rect(c, 0, 336, 640, 34, '#c98a72');           // parapet
    K.rect(c, 0, 336, 640, 8, '#a96a52');
    for (i = 0; i < 12; i++) K.rect(c, 14 + i * 54, 348, 30, 6, 'rgba(120,70,50,0.45)');
    // chimney (diff 11: smoke heart vs puffs)
    K.rect(c, 52, 262, 40, 76, '#a85a4a');
    K.rect(c, 46, 254, 52, 12, '#8a4638');
    if (!twin) {
      K.circ(c, 72, 238, 11, 'rgba(255,255,255,0.9)');
      K.circ(c, 84, 218, 14, 'rgba(255,255,255,0.75)');
      K.circ(c, 100, 196, 17, 'rgba(255,255,255,0.55)');
    } else {
      c.fillStyle = 'rgba(244,114,182,0.85)';
      c.beginPath();
      c.moveTo(72, 252);
      c.bezierCurveTo(48, 228, 56, 204, 72, 216);
      c.bezierCurveTo(88, 204, 96, 228, 72, 252);
      c.fill();
    }
    // string lights (diff 2: one bulb dark; diff 3: one bulb colour)
    K.line(c, 108, 368, 108, 250, '#5d4037', 5);
    K.line(c, 428, 368, 428, 250, '#5d4037', 5);
    K.curve(c, 108, 252, 268, 306, 428, 252, '#4a3525', 2.6);
    var bulbCols = ['#e63946', '#ffd166', '#2a9d8f', '#4cc9f0', '#f15bb5', '#f4842c', '#9b5de5', '#43aa8b', '#ffd166'];
    for (i = 0; i < 9; i++) {
      var t = (i + 0.5) / 9;
      var bx = 108 + 320 * t, by = 252 + 108 * t * (1 - t) + 6;
      K.line(c, bx, by - 8, bx, by, '#4a3525', 2.4);
      var col = bulbCols[i];
      if (twin && i === 4) col = '#8a8a8a';
      if (twin && i === 7) col = '#ffffff';
      K.circ(c, bx, by + 5, 6.4, col);
      if (!(twin && i === 4)) K.circ(c, bx, by + 5, 11, 'rgba(255,230,160,0.22)');
    }
    // laundry line (diff 4: shirt colour; diff 5: sock vanishes)
    K.curve(c, 428, 262, 520, 292, 612, 258, '#4a3525', 2.4);
    K.poly(c, [[452, 272], [486, 278], [484, 312], [454, 308]], twin ? '#43aa8b' : '#4cc9f0');
    K.poly(c, [[452, 272], [440, 286], [452, 294]], twin ? '#43aa8b' : '#4cc9f0');
    K.poly(c, [[486, 278], [498, 290], [486, 298]], twin ? '#43aa8b' : '#4cc9f0');
    K.rect(c, 500, 278, 34, 26, '#fdf6e9');
    K.line(c, 500, 291, 534, 291, '#e63946', 4);
    if (!twin) {
      K.poly(c, [[548, 272], [562, 270], [564, 292], [574, 300], [566, 310], [550, 300]], '#ffd166');
    }
    K.poly(c, [[584, 264], [612, 260], [610, 292], [586, 294]], '#f15bb5');
    // planter boxes + flowers (diff 6: flower colour set)
    function planter(x, y, w, cols) {
      K.rr(c, x, y, w, 26, 5, '#7a4a2b');
      K.rect(c, x, y, w, 7, '#5d3a22');
      for (var f = 0; f < 5; f++)
        K.flower(c, x + 14 + f * (w - 28) / 4, y + 2, 1.25, cols[f % cols.length]);
      K.ell(c, x + w / 2, y - 6, w / 2 - 6, 10, 'rgba(62,155,79,0.75)');
    }
    planter(120, 436, 150, twin ? ['#4cc9f0', '#c77dff', '#4cc9f0', '#ffffff', '#c77dff']
      : ['#ef476f', '#ffd166', '#ef476f', '#f78c6b', '#ffd166']);
    planter(392, 444, 140, ['#c77dff', '#ffffff', '#f15bb5', '#ffd166', '#c77dff']);
    // tomato vine trellis
    K.line(c, 300, 462, 300, 372, '#7a4a2b', 4); K.line(c, 356, 462, 356, 372, '#7a4a2b', 4);
    K.line(c, 300, 396, 356, 396, '#7a4a2b', 3); K.line(c, 300, 428, 356, 428, '#7a4a2b', 3);
    K.curve(c, 306, 462, 340, 420, 316, 380, '#2e7d32', 4);
    K.curve(c, 350, 462, 322, 424, 344, 384, '#35964a', 4);
    var toms = [[318, 402], [340, 424], [324, 444], [346, 396]];
    for (i = 0; i < toms.length; i++) {
      K.circ(c, toms[i][0], toms[i][1], 8, '#e63946');
      K.star(c, toms[i][0], toms[i][1] - 8, 5, '#2e7d32');
    }
    // cats: hero cat (diff 0: collar bell; diff 1: tail stripes)
    K.ell(c, 196, 402, 44, 13, '#c98a72');           // cushion
    K.ell(c, 196, 396, 44, 12, '#e8b4a0');
    K.cat(c, 192, 380, 1.35, '#3a3a4a', '#8a8aa0');
    if (!twin) K.circ(c, 222, 384, 5.5, '#f2b705');
    if (twin) {
      K.line(c, 150, 352, 160, 360, '#fdf6e9', 5);
      K.line(c, 156, 340, 166, 348, '#fdf6e9', 5);
    }
    // sleeping cat on parapet (diff 7: coat colour)
    K.ell(c, 96, 330, 30, 12, twin ? '#e8a04c' : '#8a8aa0');
    K.circ(c, 122, 324, 12, twin ? '#e8a04c' : '#8a8aa0');
    K.poly(c, [[114, 316], [116, 304], [123, 314]], twin ? '#e8a04c' : '#8a8aa0');
    K.poly(c, [[126, 314], [132, 304], [134, 316]], twin ? '#e8a04c' : '#8a8aa0');
    K.curve(c, 124, 328, 130, 331, 136, 328, '#22304a', 2);
    c.fillStyle = '#5d4a6a'; c.font = 'bold 17px Georgia, serif'; c.textAlign = 'left';
    c.fillText('z', 140, 310); c.font = 'bold 13px Georgia, serif'; c.fillText('z', 152, 298);
    // pigeons (diff 8: extra pigeon on twin)
    function pigeon(x, y, s) {
      K.ell(c, x, y, 15 * s, 10 * s, '#9aa5b5');
      K.circ(c, x + 14 * s, y - 8 * s, 7 * s, '#6d7f96');
      K.poly(c, [[x + 20 * s, y - 9 * s], [x + 28 * s, y - 6 * s], [x + 20 * s, y - 4 * s]], '#f4842c');
      K.circ(c, x + 16 * s, y - 10 * s, 1.8 * s, '#22304a');
      K.ell(c, x - 2 * s, y - 2 * s, 10 * s, 6 * s, '#7d8fa8', -0.3);
      K.poly(c, [[x - 14 * s, y - 2 * s], [x - 26 * s, y - 8 * s], [x - 24 * s, y + 4 * s]], '#6d7f96');
      K.line(c, x - 3 * s, y + 9 * s, x - 3 * s, y + 15 * s, '#e76f51', 2.4);
      K.line(c, x + 5 * s, y + 9 * s, x + 5 * s, y + 15 * s, '#e76f51', 2.4);
    }
    pigeon(560, 322, 1); pigeon(596, 326, 0.85);
    if (twin) pigeon(522, 324, 0.9);
    // watering can (diff 10: colour swap)
    K.rr(c, 452, 414, 44, 34, 7, twin ? '#e63946' : '#2a9d8f');
    K.poly(c, [[452, 424], [424, 404], [418, 414], [448, 438]], twin ? '#e63946' : '#2a9d8f');
    K.ell(c, 420, 408, 9, 6, twin ? '#b02334' : '#1f7a6e', -0.6);
    K.curve(c, 496, 420, 518, 430, 496, 444, twin ? '#b02334' : '#1f7a6e', 6);
    // garden gnome (diff 12: hat colour)
    K.poly(c, [[84, 486], [88, 452], [112, 452], [116, 486]], '#4a6fa5');
    K.circ(c, 100, 444, 13, '#f2c49b');
    K.ell(c, 100, 458, 12, 10, '#fdf6e9');
    K.poly(c, [[84, 438], [100, 398], [116, 438]], twin ? '#2a9d8f' : '#e63946');
    K.circ(c, 95, 442, 2, '#22304a'); K.circ(c, 105, 442, 2, '#22304a');
    K.circ(c, 100, 448, 3.4, '#e88ca0');
    // butterfly (part of diff 12 area? separate small delight, same both)
    K.ell(c, 262, 330, 11, 7, '#c77dff', -0.6); K.ell(c, 284, 330, 11, 7, '#c77dff', 0.6);
    K.ell(c, 273, 334, 3.4, 9, '#4a3525');
    K.curve(c, 273, 326, 264, 314, 258, 312, '#4a3525', 1.8);
    K.curve(c, 273, 326, 282, 314, 288, 312, '#4a3525', 1.8);
    K.speckles(c, rand, 0, 390, 640, 500, 40, 'rgba(255,240,220,0.35)', 1.8);
    K.vignette(c);
  };
})();
