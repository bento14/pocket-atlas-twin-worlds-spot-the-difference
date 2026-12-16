/* Pocket Atlas — painters for worlds 1-2: Sunrise Farmyard and the
   Rainy Bookshop Corner. Each painter draws BOTH panels: twin=false is the
   original, twin=true flips exactly the designed differences. */
(function () {
  'use strict';
  var K = window.PA.kit;
  window.PA.painters = window.PA.painters || {};

  /* ---------------- 1 · Sunrise Farmyard (10 differences) ---------------- */
  window.PA.painters.farm = function (c, twin) {
    var rand = K.rng(101);
    K.sky(c, '#7ec8e3', '#bfe6f2', '#fdf0c8');
    // sun (diff 0: colour swap)
    for (var i = 0; i < 12; i++) {
      var a = i * Math.PI / 6;
      K.line(c, 92 + Math.cos(a) * 40, 82 + Math.sin(a) * 40,
        92 + Math.cos(a) * 54, 82 + Math.sin(a) * 54, '#f6bd60', 5);
    }
    K.circ(c, 92, 82, 36, twin ? '#f2849b' : '#ffd166');
    K.circ(c, 80, 76, 4, '#8a5a2b'); K.circ(c, 104, 76, 4, '#8a5a2b');
    K.curve(c, 80, 92, 92, 102, 104, 92, '#8a5a2b', 3);
    K.cloud(c, 250, 64, 1, 'rgba(255,255,255,0.92)');
    K.cloud(c, 470, 48, 0.8, 'rgba(255,255,255,0.85)');
    K.cloud(c, 590, 110, 0.65, 'rgba(255,255,255,0.8)');
    // birds (diff 8: one bird vanishes)
    K.bird(c, 330, 118, 1, '#3d5a80'); K.bird(c, 368, 100, 0.8, '#3d5a80');
    if (!twin) K.bird(c, 300, 92, 1.1, '#3d5a80');
    // rolling hills
    K.ell(c, 90, 330, 300, 120, '#8fce6e');
    K.ell(c, 560, 320, 320, 130, '#7cc45e');
    K.rect(c, 0, 356, 640, 144, '#69b84e');
    K.ell(c, 320, 520, 460, 90, '#5cab45');
    // crop rows
    for (i = 0; i < 9; i++) {
      K.curve(c, 30 + i * 26, 500, 60 + i * 22, 430, 96 + i * 16, 392, 'rgba(46,110,40,0.5)', 4);
    }
    // distant farmhouse, trees and hay bales (same on both panels)
    K.rect(c, 196, 312, 52, 38, '#fdf0d8');
    K.poly(c, [[190, 314], [222, 290], [254, 314]], '#a85a4a');
    K.windowPane(c, 214, 324, 16, 18, true, '#7a4a2b');
    K.tree(c, 286, 356, 0.72, '#35964a');
    K.tree(c, 618, 362, 0.8, '#2e7d32');
    K.tree(c, 36, 368, 0.66, '#35964a');
    function hayBale(x, y, s) {
      K.ell(c, x, y, 26 * s, 17 * s, '#e9c46a');
      K.ell(c, x, y, 17 * s, 11 * s, '#f2d492');
      K.ell(c, x, y, 8 * s, 5.4 * s, '#e9c46a');
      K.curve(c, x - 24 * s, y - 6 * s, x, y + 4 * s, x + 24 * s, y - 6 * s, '#c9a24a', 2.4);
    }
    hayBale(362, 398, 1); hayBale(588, 402, 0.85); hayBale(96, 478, 0.9);
    // silo
    K.rect(c, 556, 196, 44, 150, '#cfd8dc');
    K.ell(c, 578, 196, 22, 16, '#90a4ae');
    for (i = 0; i < 5; i++) K.line(c, 556, 226 + i * 28, 600, 226 + i * 28, '#a7b8bf', 3);
    // barn
    K.rect(c, 404, 252, 146, 108, '#c0392b');
    K.poly(c, [[392, 254], [477, 196], [562, 254]], '#7b241c');
    K.poly(c, [[430, 252], [477, 214], [524, 252]], '#a93226');
    K.windowPane(c, 462, 224, 30, 30, true, '#5d1a12');
    // barn door (diff 1: colour swap)
    K.rect(c, 446, 292, 62, 68, twin ? '#1f7a8c' : '#922b21');
    K.line(c, 446, 292, 508, 360, '#f5e6d3', 5); K.line(c, 508, 292, 446, 360, '#f5e6d3', 5);
    K.rect(c, 446, 292, 62, 68, 'rgba(0,0,0,0)');
    K.ring(c, 477, 326, 0.1, '#000', 0);
    c.strokeStyle = '#f5e6d3'; c.lineWidth = 4; c.strokeRect(446, 292, 62, 68);
    K.windowPane(c, 414, 278, 24, 24, false, '#5d1a12');
    K.windowPane(c, 518, 278, 24, 24, true, '#5d1a12');
    // windmill (diff 2: one blade missing on the twin)
    K.poly(c, [[330, 356], [348, 356], [343, 232], [335, 232]], '#8d6e63');
    K.line(c, 332, 300, 346, 300, '#6d4c41', 4); K.line(c, 334, 262, 344, 262, '#6d4c41', 4);
    var blades = twin ? 3 : 4;
    for (i = 0; i < blades; i++) {
      var ba = i * Math.PI / 2 + 0.5;
      var bx = 339 + Math.cos(ba) * 46, by = 212 + Math.sin(ba) * 46;
      K.line(c, 339, 212, bx, by, '#5d4037', 4);
      K.ell(c, bx, by, 15, 8, '#efebe9', ba);
      K.ell(c, bx, by, 15, 8, 'rgba(0,0,0,0)', ba);
    }
    K.circ(c, 339, 212, 8, '#6d4c41');
    // apple tree (diff 5: apples change colour)
    K.tree(c, 128, 348, 1.25, '#3e9b4f');
    var apples = [[96, 262], [128, 238], [162, 262], [108, 292], [150, 294], [128, 272]];
    for (i = 0; i < apples.length; i++) {
      K.circ(c, apples[i][0], apples[i][1], 7, twin ? '#f6bd60' : '#e63946');
      K.line(c, apples[i][0], apples[i][1] - 7, apples[i][0] + 3, apples[i][1] - 12, '#5d3a22', 2);
    }
    // scarecrow (diff 9: hat colour)
    K.line(c, 268, 356, 268, 292, '#7a4a2b', 6);
    K.line(c, 238, 308, 298, 308, '#7a4a2b', 5);
    K.poly(c, [[252, 356], [256, 306], [280, 306], [284, 356]], '#4a6fa5');
    K.circ(c, 268, 292, 13, '#f2d49b');
    K.ell(c, 268, 282, 20, 5, twin ? '#7b5ea7' : '#e9c46a');
    K.rr(c, 256, 262, 24, 20, 4, twin ? '#7b5ea7' : '#e9c46a');
    K.circ(c, 263, 291, 2, '#22304a'); K.circ(c, 273, 291, 2, '#22304a');
    // fence with flowers (diff 6: flower colour)
    for (i = 0; i < 8; i++) {
      K.rect(c, 18 + i * 44, 372, 8, 44, '#a9744f');
      K.poly(c, [[18 + i * 44, 372], [22 + i * 44, 362], [26 + i * 44, 372]], '#a9744f');
    }
    K.rect(c, 10, 384, 330, 7, '#bf8a5f'); K.rect(c, 10, 402, 330, 7, '#bf8a5f');
    K.flower(c, 66, 446, 1.5, twin ? '#4cc9f0' : '#ef476f');
    K.flower(c, 120, 456, 1.2, '#ffd166'); K.flower(c, 180, 448, 1.3, '#f78c6b');
    K.flower(c, 560, 452, 1.4, '#ef476f'); K.flower(c, 606, 442, 1.2, '#c77dff');
    // cow (diff 3: bell vanishes)
    K.ell(c, 196, 404, 52, 30, '#fdfdfd');
    K.ell(c, 172, 394, 17, 12, '#5d4037'); K.ell(c, 218, 414, 14, 10, '#5d4037');
    K.ell(c, 200, 386, 10, 8, '#5d4037');
    K.ell(c, 252, 392, 19, 16, '#fdfdfd');
    K.ell(c, 262, 402, 12, 9, '#f4acb7');
    K.circ(c, 256, 400, 2.4, '#8a4a5a'); K.circ(c, 268, 400, 2.4, '#8a4a5a');
    K.circ(c, 246, 386, 3, '#22304a');
    K.ell(c, 234, 380, 10, 5, '#f4acb7', -0.5); K.ell(c, 258, 374, 10, 5, '#f4acb7', 0.4);
    K.rect(c, 158, 424, 11, 30, '#f1f1f1'); K.rect(c, 222, 424, 11, 30, '#f1f1f1');
    K.rect(c, 158, 448, 11, 7, '#5d4037'); K.rect(c, 222, 448, 11, 7, '#5d4037');
    K.curve(c, 146, 388, 132, 420, 140, 442, '#e8e8e8', 5);
    if (!twin) { K.circ(c, 238, 416, 8, '#f2b705'); K.circ(c, 238, 419, 3, '#b97f02'); }
    else K.line(c, 228, 404, 250, 410, '#c0392b', 6);
    // chickens (diff 4: extra chick on the twin)
    function chicken(x, y, s, coat) {
      K.ell(c, x, y, 15 * s, 11 * s, coat);
      K.circ(c, x + 14 * s, y - 9 * s, 7 * s, coat);
      K.poly(c, [[x + 20 * s, y - 10 * s], [x + 28 * s, y - 7 * s], [x + 20 * s, y - 5 * s]], '#f4a261');
      K.circ(c, x + 13 * s, y - 16 * s, 4 * s, '#e63946');
      K.circ(c, x + 16 * s, y - 10 * s, 1.8 * s, '#22304a');
      K.poly(c, [[x - 14 * s, y - 4 * s], [x - 24 * s, y - 14 * s], [x - 10 * s, y + 2 * s]], coat);
      K.line(c, x - 4 * s, y + 10 * s, x - 4 * s, y + 17 * s, '#f4a261', 2.4);
      K.line(c, x + 5 * s, y + 10 * s, x + 5 * s, y + 17 * s, '#f4a261', 2.4);
    }
    chicken(322, 442, 1, '#ffffff'); chicken(366, 458, 0.85, '#f6e3c5');
    if (twin) chicken(296, 462, 0.55, '#ffe29a');
    // tractor (diff 7: wheel hub colour)
    K.rr(c, 452, 404, 86, 34, 8, '#2a9d8f');
    K.rr(c, 486, 366, 42, 44, 7, '#21867a');
    K.rect(c, 494, 374, 27, 26, '#bfe6f2');
    K.rect(c, 446, 392, 12, 22, '#264653');
    K.circ(c, 472, 446, 27, '#263238'); K.circ(c, 472, 446, 15, '#546e7a');
    K.circ(c, 472, 446, 7, twin ? '#e63946' : '#ffd166');
    K.circ(c, 528, 452, 19, '#263238'); K.circ(c, 528, 452, 10, '#546e7a');
    K.circ(c, 528, 452, 5, '#ffd166');
    for (i = 0; i < 8; i++) {
      var ta = i * Math.PI / 4;
      K.line(c, 472 + Math.cos(ta) * 16, 446 + Math.sin(ta) * 16,
        472 + Math.cos(ta) * 26, 446 + Math.sin(ta) * 26, '#37474f', 5);
    }
    // sunflowers + path + tufts
    for (i = 0; i < 5; i++) {
      var sx = 36 + i * 30, sy = 492 - (i % 2) * 8;
      K.line(c, sx, sy, sx, sy - 34, '#2e7d32', 4);
      for (var p = 0; p < 8; p++) {
        var pa = p * Math.PI / 4;
        K.ell(c, sx + Math.cos(pa) * 10, sy - 40 + Math.sin(pa) * 10, 7, 4, '#ffd166', pa);
      }
      K.circ(c, sx, sy - 40, 8, '#7a4a2b');
    }
    K.poly(c, [[392, 500], [430, 500], [420, 428], [404, 428]], '#e6d3a3');
    K.grassTufts(c, rand, 400, 496, 46, 'rgba(38,110,40,0.65)');
    K.speckles(c, rand, 0, 380, 640, 500, 60, 'rgba(255,255,255,0.35)', 1.6);
    K.vignette(c);
  };

  /* ---------------- 2 · Rainy Bookshop Corner (11 differences) ---------------- */
  window.PA.painters.bookshop = function (c, twin) {
    var rand = K.rng(202);
    K.sky(c, '#5b7a99', '#8fa9c4', '#c3d2e0');
    // distant rooftops
    K.rect(c, -10, 150, 130, 230, '#7d93ad'); K.poly(c, [[-16, 152], [55, 104], [126, 152]], '#5d748f');
    K.rect(c, 520, 138, 140, 242, '#849bb5'); K.poly(c, [[512, 140], [590, 92], [668, 140]], '#637d99');
    var i, j;
    for (i = 0; i < 3; i++) for (j = 0; j < 4; j++)
      K.windowPane(c, 16 + i * 38, 176 + j * 48, 22, 30, (i + j) % 3 === 0, '#42586e');
    for (i = 0; i < 3; i++) for (j = 0; j < 4; j++)
      K.windowPane(c, 540 + i * 38, 164 + j * 48, 22, 30, (i * 2 + j) % 3 === 1, '#42586e');
    // chimney smoke (diff 9: smoke puffs change shape/count)
    K.rect(c, 574, 66, 24, 40, '#8a5a4a');
    if (!twin) {
      K.circ(c, 586, 54, 11, 'rgba(240,244,248,0.85)');
      K.circ(c, 598, 38, 14, 'rgba(240,244,248,0.7)');
      K.circ(c, 614, 22, 17, 'rgba(240,244,248,0.5)');
    } else {
      K.circ(c, 582, 56, 8, 'rgba(240,244,248,0.85)');
      K.circ(c, 590, 42, 10, 'rgba(240,244,248,0.7)');
    }
    // main bookshop building
    K.rect(c, 128, 120, 384, 268, '#e8b4a0');
    K.rect(c, 128, 120, 384, 16, '#c98a72');
    K.poly(c, [[112, 122], [320, 58], [528, 122]], '#6d4c5e');
    K.poly(c, [[112, 122], [320, 58], [528, 122], [528, 134], [112, 134]], 'rgba(0,0,0,0.12)');
    // clock in the gable (diff 4: hands move)
    K.circ(c, 320, 108, 21, '#fdf6e9'); K.ring(c, 320, 108, 21, '#4a3525', 4);
    for (i = 0; i < 12; i++) {
      var ca = i * Math.PI / 6;
      K.line(c, 320 + Math.cos(ca) * 16, 108 + Math.sin(ca) * 16,
        320 + Math.cos(ca) * 19, 108 + Math.sin(ca) * 19, '#4a3525', 2);
    }
    K.line(c, 320, 108, 320, 94, '#22304a', 3.4);
    if (!twin) K.line(c, 320, 108, 331, 113, '#22304a', 3);
    else K.line(c, 320, 108, 309, 116, '#22304a', 3);
    K.circ(c, 320, 108, 3, '#e63946');
    // upper windows; curtain (diff 7) + cat in window (diff 3)
    K.windowPane(c, 160, 156, 44, 58, true, '#6d4c5e');
    K.windowPane(c, 238, 156, 44, 58, false, '#6d4c5e');
    K.windowPane(c, 358, 156, 44, 58, true, '#6d4c5e');
    K.windowPane(c, 436, 156, 44, 58, false, '#6d4c5e');
    K.poly(c, [[358, 156], [380, 156], [372, 214], [358, 214]], twin ? '#2a9d8f' : '#e63946');
    K.poly(c, [[402, 156], [380, 156], [388, 214], [402, 214]], twin ? '#2a9d8f' : '#e63946');
    if (!twin) K.cat(c, 182, 196, 0.85, '#3a3a4a', '#8a8aa0');
    // shop sign
    K.rr(c, 196, 232, 248, 34, 8, '#264653');
    c.fillStyle = '#ffd166'; c.font = 'bold 21px Georgia, serif';
    c.textAlign = 'center'; c.fillText('THE WANDERING PAGE', 320, 256);
    // awning (diff 0: stripe colour)
    for (i = 0; i < 10; i++) {
      K.poly(c, [[150 + i * 34, 282], [184 + i * 34, 282], [178 + i * 34, 306], [156 + i * 34, 306]],
        i % 2 === 0 ? (twin ? '#2a9d8f' : '#c0392b') : '#fdf6e9');
    }
    // shop window with book rows
    K.rect(c, 150, 306, 212, 82, '#3a2e3f');
    K.rect(c, 156, 312, 200, 70, '#ffe9bd');
    var bookCols = ['#c0392b', '#2a9d8f', '#e9c46a', '#4a6fa5', '#9b5de5', '#f15bb5', '#43aa8b'];
    for (j = 0; j < 2; j++) {
      var bx = 162;
      for (i = 0; i < 13; i++) {
        var bw = 9 + ((i * 7 + j * 3) % 6), bh = 24 + ((i * 5 + j) % 7);
        K.rect(c, bx, 344 + j * 34 - bh, bw, bh, bookCols[(i + j * 3) % bookCols.length]);
        K.line(c, bx + 2, 344 + j * 34 - bh + 5, bx + bw - 2, 344 + j * 34 - bh + 5, 'rgba(255,255,255,0.6)', 2);
        bx += bw + 3.4;
      }
      K.rect(c, 158, 344 + j * 34, 196, 5, '#7a4a2b');
    }
    // door + wreath (diff 10: wreath bow colour)
    K.rr(c, 396, 292, 72, 96, 6, '#1f7a8c');
    K.windowPane(c, 414, 304, 36, 40, true, '#14505e');
    K.ring(c, 432, 362, 13, '#2e7d32', 7);
    K.circ(c, 424, 354, 3.4, '#e63946'); K.circ(c, 440, 356, 3.4, '#e63946'); K.circ(c, 432, 372, 3.4, '#e63946');
    K.poly(c, [[432, 376], [420, 388], [428, 390]], twin ? '#ffd166' : '#e63946');
    K.poly(c, [[432, 376], [444, 388], [436, 390]], twin ? '#ffd166' : '#e63946');
    K.circ(c, 458, 352, 4.5, '#ffd166');
    // poster board (diff 8: star becomes moon)
    K.rr(c, 480, 296, 34, 66, 4, '#fdf6e9');
    c.strokeStyle = '#6d4c5e'; c.lineWidth = 3; c.strokeRect(480, 296, 34, 66);
    if (!twin) K.star(c, 497, 320, 11, '#f2b705');
    else { K.circ(c, 497, 320, 10, '#4a6fa5'); K.circ(c, 503, 316, 8.4, '#fdf6e9'); }
    K.line(c, 487, 342, 507, 342, '#8a7a5c', 3); K.line(c, 487, 350, 501, 350, '#8a7a5c', 3);
    // street + pavement
    K.rect(c, 0, 388, 640, 112, '#5d6d7e');
    K.rect(c, 0, 388, 640, 26, '#93a5b5');
    for (i = 0; i < 9; i++) K.line(c, i * 76, 388, i * 76, 414, '#7c8fa1', 3);
    for (i = 0; i < 6; i++) K.rect(c, 24 + i * 108, 456, 52, 8, 'rgba(253,246,233,0.75)');
    // puddles; duck (diff 5: extra on twin)
    K.ell(c, 120, 448, 62, 13, '#a8c6de'); K.ell(c, 420, 470, 84, 15, '#a8c6de');
    K.ell(c, 566, 436, 48, 10, '#a8c6de');
    K.ring(c, 96, 448, 12, 'rgba(255,255,255,0.55)', 2);
    K.ring(c, 448, 470, 16, 'rgba(255,255,255,0.5)', 2);
    if (twin) {
      K.ell(c, 420, 462, 16, 10, '#ffd166'); K.circ(c, 434, 452, 8, '#ffd166');
      K.poly(c, [[440, 452], [452, 455], [440, 458]], '#f4842c');
      K.circ(c, 436, 450, 1.8, '#22304a');
      K.poly(c, [[406, 458], [394, 450], [404, 466]], '#f2b705');
    }
    // lamppost (diff 1: lamp goes dark)
    K.line(c, 84, 414, 84, 268, '#2f3e50', 7);
    K.curve(c, 84, 268, 84, 248, 104, 246, '#2f3e50', 6);
    if (!twin) K.circ(c, 108, 252, 22, 'rgba(255,226,154,0.4)');
    K.circ(c, 108, 252, 11, twin ? '#7c8fa1' : '#ffe29a');
    K.ring(c, 108, 252, 11, '#2f3e50', 3);
    K.ell(c, 84, 416, 16, 5, '#2f3e50');
    // mailbox (diff 6: colour swap)
    K.rr(c, 540, 356, 40, 34, 9, twin ? '#2a9d8f' : '#c0392b');
    K.rect(c, 554, 390, 9, 26, '#4a3525');
    K.rect(c, 548, 366, 24, 5, '#22304a');
    K.circ(c, 574, 380, 4, '#ffd166');
    // bicycle with flower basket (diff 2: basket flowers colour)
    K.ring(c, 238, 446, 21, '#22304a', 4); K.ring(c, 316, 446, 21, '#22304a', 4);
    K.line(c, 238, 446, 272, 412, '#c0392b', 4); K.line(c, 272, 412, 316, 446, '#c0392b', 4);
    K.line(c, 238, 446, 282, 446, '#c0392b', 4); K.line(c, 272, 412, 282, 446, '#c0392b', 4);
    K.line(c, 316, 446, 306, 410, '#c0392b', 4); K.line(c, 296, 408, 318, 406, '#22304a', 4);
    K.line(c, 262, 406, 282, 406, '#22304a', 5);
    K.poly(c, [[306, 414], [338, 414], [332, 434], [312, 434]], '#b08954');
    K.flower(c, 314, 414, 1.1, twin ? '#c77dff' : '#ef476f');
    K.flower(c, 326, 412, 1.2, twin ? '#4cc9f0' : '#ffd166');
    K.flower(c, 320, 418, 1, twin ? '#ff8fab' : '#f78c6b');
    // umbrella walker (diff 10b handled above; umbrella is diff index in data)
    K.person(c, 150, 452, 1.15, '#4a6fa5', '#f2c49b', null);
    K.poly(c, [[104, 396], [196, 396], [172, 372], [150, 364], [128, 372]], twin ? '#e9c46a' : '#9b5de5');
    K.line(c, 150, 364, 150, 420, '#22304a', 3.4);
    K.curve(c, 150, 420, 150, 432, 140, 430, '#22304a', 3.4);
    // rain streaks (identical both panels)
    c.strokeStyle = 'rgba(220,235,250,0.5)'; c.lineWidth = 1.6; c.beginPath();
    for (i = 0; i < 130; i++) {
      var rx = rand() * 660 - 10, ry = rand() * 500;
      c.moveTo(rx, ry); c.lineTo(rx - 5, ry + 15);
    }
    c.stroke();
    K.vignette(c);
  };
})();
