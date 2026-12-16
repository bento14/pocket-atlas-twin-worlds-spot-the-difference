// scenes-bakery-aurora.js — painters for worlds 7-8: Clockwork Bakery, Aurora Moon Garden.
import {
  W, H, seeded, sky, circle, ring, ellipse, rect, roundRect, tri, line, poly,
  star, heart, cloud, moon, pineTree, flower, grassTufts, sparkleField, bird,
  lantern, lampPost, person, cat, bunting, windowGlow, signBoard,
} from './paint-kit.js';

function loaf(c, x, y, s, crust) {
  ellipse(c, x, y, 26 * s, 15 * s, crust);
  rect(c, x - 26 * s, y, 52 * s, 10 * s, crust);
  c.strokeStyle = '#fff3d6';
  c.lineWidth = 3.4 * s;
  for (const dx of [-14, 0, 14]) {
    c.beginPath();
    c.moveTo(x + dx * s - 5 * s, y - 10 * s);
    c.lineTo(x + dx * s + 5 * s, y - 2 * s);
    c.stroke();
  }
}

function jar(c, x, y, s, fill, lid) {
  roundRect(c, x - 14 * s, y - 30 * s, 28 * s, 34 * s, 7 * s, 'rgba(220,240,255,0.85)');
  roundRect(c, x - 11 * s, y - 20 * s, 22 * s, 22 * s, 5 * s, fill);
  rect(c, x - 15 * s, y - 38 * s, 30 * s, 9 * s, lid);
  circle(c, x, y - 42 * s, 5 * s, lid);
}

function cupcake(c, x, y, s, frosting) {
  poly(c, [[x - 17 * s, y], [x + 17 * s, y], [x + 12 * s, y + 26 * s], [x - 12 * s, y + 26 * s]], '#c98d45');
  for (const dx of [-8, 0, 8]) line(c, x + dx * s, y + 3 * s, x + dx * s * 0.8, y + 23 * s, '#a8742f', 3 * s);
  circle(c, x - 11 * s, y - 4 * s, 10 * s, frosting);
  circle(c, x + 11 * s, y - 4 * s, 10 * s, frosting);
  circle(c, x, y - 13 * s, 12 * s, frosting);
  circle(c, x, y - 27 * s, 6.4 * s, '#e63946');
  ellipse(c, x + 6 * s, y - 31 * s, 6 * s, 3.4 * s, '#35b558', -0.5);
}

export function paintClockworkBakery(c, twin) {
  sky(c, '#f7dcc0', '#fdeed3');
  rect(c, 0, 392, W, 68, '#b5794a');
  for (let x = 0; x < W; x += 74) line(c, x, 392, x - 30, 460, '#9a6538', 3);
  // brick oven with fire
  roundRect(c, 24, 216, 150, 178, 26, '#a85b3f');
  for (let y = 238; y < 384; y += 26) line(c, 30, y, 168, y, 'rgba(90,40,20,0.35)', 3);
  c.fillStyle = '#3a2418';
  c.beginPath();
  c.arc(99, 330, 52, Math.PI, 0);
  c.lineTo(151, 394);
  c.lineTo(47, 394);
  c.closePath();
  c.fill();
  ellipse(c, 99, 366, 38, 22, twin ? '#4cc9f0' : '#ff9e2c');
  ellipse(c, 99, 374, 26, 15, twin ? '#bfefff' : '#ffd23f');
  tri(c, 82, 368, 99, 322, 114, 368, twin ? '#5ec8ff' : '#ff6b35');
  tri(c, 94, 370, 106, 338, 120, 370, twin ? '#dff6ff' : '#ffb347');
  rect(c, 66, 386, 66, 10, '#5b3a1e');
  signBoard(c, 44, 232, 110, 28, '#5b3a1e', twin ? 'FRESH!' : 'OVEN', '#ffe9a8', 17);
  // big clock: hands + pendulum star
  circle(c, 300, 104, 58, '#fff7ed');
  ring(c, 300, 104, 58, '#7c4a21', 9);
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    circle(c, 300 + Math.cos(a) * 46, 104 + Math.sin(a) * 46, i % 3 === 0 ? 4.4 : 2.6, '#7c4a21');
  }
  line(c, 300, 104, 300, 66, '#3a2410', 6);
  line(c, 300, 104, twin ? 272 : 330, twin ? 124 : 118, '#c0392b', 6);
  circle(c, 300, 104, 6, '#c0392b');
  line(c, 300, 162, 300, 196, '#7c4a21', 4);
  if (twin) star(c, 300, 206, 13, '#ffd23f');
  else circle(c, 300, 204, 11, '#c98d45');
  // shelves of bread and jars
  for (const y of [210, 292]) {
    rect(c, 196, y + 26, 208, 12, '#8a5a2b');
    rect(c, 206, y + 38, 10, 18, '#6d421d');
    rect(c, 384, y + 38, 10, 18, '#6d421d');
  }
  loaf(c, 232, 196, 0.95, '#d98e4a');
  loaf(c, 296, 196, 0.95, twin ? '#8a5a2b' : '#e8a85c');
  loaf(c, 360, 196, 0.95, '#c97e3d');
  jar(c, 228, 292, 1, '#e63946', '#7c2d12');
  jar(c, 282, 292, 1, twin ? '#9b5de5' : '#ff9e2c', '#5b3a1e');
  jar(c, 336, 292, 1, '#35b558', '#14532d');
  cupcake(c, 384, 278, 0.9, '#ff8fab');
  // window with a cat silhouette / bird
  roundRect(c, 448, 66, 124, 150, 14, '#7c4a21');
  rect(c, 458, 76, 104, 130, '#bfe3f7');
  sunMini(c, 536, 104, twin);
  cloud(c, 492, 104, 0.55);
  line(c, 510, 76, 510, 206, '#7c4a21', 6);
  line(c, 458, 141, 562, 141, '#7c4a21', 6);
  if (twin) bird(c, 492, 176, 0.72, '#e4572e', '#c7431f');
  else cat(c, 492, 188, 0.85, '#334155', null);
  flower(c, 540, 210, 0.95, '#ff5d8f');
  flower(c, 564, 212, 0.8, '#ffd23f');
  // counter with a tiered cake
  rect(c, 196, 368, 380, 26, '#8a5a2b');
  rect(c, 208, 394, 356, 52, '#6d421d');
  for (let i = 0; i < 4; i++) windowGlow(c, 228 + i * 88, 404, 56, 32, '#ffe9a8', '#4a2c14');
  ellipse(c, 300, 368, 74, 13, '#e5e7eb');
  roundRect(c, 244, 322, 112, 44, 10, twin ? '#c77dff' : '#ff8fab');
  roundRect(c, 262, 288, 76, 38, 10, '#fff7ed');
  roundRect(c, 280, 260, 40, 32, 9, twin ? '#ff8fab' : '#c77dff');
  for (let i = 0; i < 6; i++) circle(c, 256 + i * 18, 330, 6, '#ffffff');
  for (const dx of [-22, 0, 22]) circle(c, 300 + dx, 294, 6, '#e63946');
  if (twin) heart(c, 300, 238, 15, '#ff5d8f');
  else star(c, 300, 240, 14, '#ffd23f');
  cupcake(c, 430, 338, 1.05, twin ? '#2ec4b6' : '#ffd23f');
  cupcake(c, 492, 342, 0.9, '#ff8fab');
  // baker + mouse + teapot steam
  person(c, 150, 446, 1.08, '#2e6b8a', null);
  roundRect(c, 132, 338, 36, 20, 9, '#ffffff');
  roundRect(c, 138, 320, 24, 20, 8, '#ffffff');
  if (twin) heart(c, 150, 302, 10, '#ff5d8f');
  ellipse(c, 540, 430, 24, 14, '#94a3b8');
  circle(c, 562, 420, 9, '#94a3b8');
  tri(c, 556, 412, 562, 398, 568, 412, '#94a3b8');
  circle(c, 564, 419, 2.2, '#1f2937');
  c.strokeStyle = '#e56b9a';
  c.lineWidth = 4;
  c.beginPath();
  c.moveTo(518, 434);
  c.quadraticCurveTo(492, 446, 486, 428);
  c.stroke();
  if (twin) {
    roundRect(c, 528, 402, 24, 8, 4, '#ffd23f');
    circle(c, 540, 398, 6, '#ffd23f');
  }
  ellipse(c, 452, 428, 26, 18, '#4cc9f0');
  tri(c, 474, 420, 496, 408, 478, 434, '#1d7fb8');
  circle(c, 452, 404, 9, '#4cc9f0');
  c.strokeStyle = 'rgba(120,120,140,0.8)';
  c.lineWidth = 4;
  c.lineCap = 'round';
  for (const dx of [-8, 8]) {
    c.beginPath();
    c.moveTo(452 + dx, 392);
    c.bezierCurveTo(444 + dx, 376, 462 + dx, 368, 452 + dx, 352);
    c.stroke();
  }
  if (twin) heart(c, 452, 340, 10, '#ffb3c6');
  bunting(c, 16, 44, 300, 26, 26, ['#ff5d8f', '#ffd23f', '#2ec4b6', '#ff9e2c'], 10);
  bunting(c, 300, 26, 584, 48, 26, ['#2ec4b6', '#ff9e2c', '#ff5d8f', '#ffd23f'], 10);
  lantern(c, 84, 118, 0.95, twin ? '#2ec4b6' : '#ff8fab');
  lantern(c, 420, 118, 0.9, '#ffd23f');
}

function sunMini(c, x, y, twin) {
  circle(c, x, y, 17, '#ffd23f');
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    line(c, x + Math.cos(a) * 21, y + Math.sin(a) * 21, x + Math.cos(a) * 29, y + Math.sin(a) * 29, '#f5b81d', 4);
  }
  if (twin) {
    circle(c, x - 6, y - 2, 2.2, '#7c4a12');
    circle(c, x + 6, y - 2, 2.2, '#7c4a12');
    circle(c, x - 10, y + 5, 4, '#ff9eb5');
    circle(c, x + 10, y + 5, 4, '#ff9eb5');
  }
}

export function paintAuroraGarden(c, twin) {
  sky(c, '#0d1533', '#27406e');
  sparkleField(c, 71, 90, '#ffffff', 300);
  // aurora ribbons: twin ribbons turn violet-pink
  const ribbons = twin
    ? ['rgba(199,125,255,0.55)', 'rgba(255,120,190,0.45)', 'rgba(94,200,255,0.45)']
    : ['rgba(64,255,170,0.5)', 'rgba(46,196,182,0.45)', 'rgba(94,200,255,0.45)'];
  ribbons.forEach((col, i) => {
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(-20, 92 + i * 34);
    c.bezierCurveTo(150, 20 + i * 30, 330, 150 + i * 26, 620, 52 + i * 36);
    c.lineTo(620, 96 + i * 36);
    c.bezierCurveTo(340, 196 + i * 26, 160, 72 + i * 30, -20, 140 + i * 34);
    c.closePath();
    c.fill();
  });
  moon(c, 520, 84, 36, '#ffe9a8', '#1c2a52');
  if (twin) star(c, 462, 58, 14, '#ffd23f');
  else star(c, 462, 58, 9, '#cfd8ff');
  // comet
  line(c, 120, 70, 196, 116, 'rgba(191,239,255,0.85)', 6);
  line(c, 112, 84, 188, 124, 'rgba(191,239,255,0.5)', 4);
  circle(c, 202, 120, 10, '#ffffff');
  circle(c, 202, 120, 16, 'rgba(191,239,255,0.35)');
  if (twin) heart(c, 202, 120, 11, '#ffb3c6');
  // constellation: twin connects a heart
  const starsPts = [[252, 66], [292, 92], [330, 64], [366, 96], [402, 70]];
  c.strokeStyle = 'rgba(255,255,255,0.65)';
  c.lineWidth = 2.2;
  c.beginPath();
  starsPts.forEach(([x, y], i) => { if (i === 0) c.moveTo(x, y); else c.lineTo(x, y); });
  c.stroke();
  for (const [x, y] of starsPts) star(c, x, y, 8, '#ffeeb8');
  if (twin) heart(c, 330, 64, 12, '#ff8fab');
  poly(c, [[0, 340], [120, 250], [260, 340]], '#16264d');
  poly(c, [[330, 340], [470, 238], [600, 340]], '#1a2c58');
  rect(c, 0, 332, W, 128, '#1d3a2e');
  ellipse(c, 300, 448, 340, 52, '#26503c');
  grassTufts(c, 83, 380, 452, '#35b558', 52);
  // observatory dome + telescope
  rect(c, 64, 300, 150, 96, '#e8e2d4');
  c.fillStyle = '#8fa3bf';
  c.beginPath();
  c.arc(139, 302, 76, Math.PI, 0);
  c.closePath();
  c.fill();
  rect(c, 196, 226, 26, 80, '#1d2c4a');
  c.save();
  c.translate(150, 268);
  c.rotate(twin ? -0.72 : -0.45);
  roundRect(c, 0, -13, 118, 26, 12, twin ? '#9b5de5' : '#e8b13d');
  roundRect(c, 96, -17, 30, 34, 8, '#334155');
  circle(c, 122, 0, 11, '#bfefff');
  c.restore();
  windowGlow(c, 88, 326, 26, 34);
  roundRect(c, 132, 344, 30, 52, 13, '#5b3a1e');
  windowGlow(c, 172, 326, 24, 30);
  signBoard(c, 78, 306, 122, 26, '#1d2c4a', twin ? 'STAR LAB' : 'OBSERVATORY', '#ffe9a8', twin ? 15 : 12);
  // greenhouse with glowing plants
  poly(c, [[408, 396], [408, 306], [478, 262], [548, 306], [548, 396]], 'rgba(160,230,255,0.28)');
  c.strokeStyle = '#bfefff';
  c.lineWidth = 4;
  c.beginPath();
  c.moveTo(408, 396); c.lineTo(408, 306); c.lineTo(478, 262); c.lineTo(548, 306); c.lineTo(548, 396);
  c.stroke();
  line(c, 478, 262, 478, 396, 'rgba(191,239,255,0.7)', 3.4);
  line(c, 408, 340, 548, 340, 'rgba(191,239,255,0.7)', 3.4);
  flower(c, 442, 392, 1.2, twin ? '#ffd23f' : '#ff5d8f');
  flower(c, 478, 396, 1.35, '#c77dff');
  flower(c, 514, 392, 1.2, '#2ec4b6');
  circle(c, 478, 330, 15, 'rgba(255,233,168,0.9)');
  if (twin) star(c, 478, 330, 12, '#ffd23f');
  // owl on a pine
  pineTree(c, 286, 412, 1.15, '#14532d');
  pineTree(c, 338, 424, 0.85, '#17663f');
  pineTree(c, 36, 428, 0.9, '#14532d');
  pineTree(c, 574, 424, 0.95, '#17663f');
  ellipse(c, 286, 300, 22, 28, twin ? '#9b5de5' : '#8a5a2b');
  circle(c, 286, 272, 19, twin ? '#b983f2' : '#a9713d');
  tri(c, 270, 258, 274, 240, 284, 256, twin ? '#9b5de5' : '#8a5a2b');
  tri(c, 288, 256, 298, 240, 302, 258, twin ? '#9b5de5' : '#8a5a2b');
  circle(c, 278, 270, 8, '#ffffff');
  circle(c, 294, 270, 8, '#ffffff');
  circle(c, 278, 270, 3.6, '#1f2937');
  circle(c, 294, 270, 3.6, '#1f2937');
  tri(c, 282, 280, 290, 280, 286, 288, '#f59e0b');
  ellipse(c, 286, 308, 13, 16, '#f2e3c8');
  // lantern path + pond reflection
  for (const [x, y, s] of [[238, 430, 0.8], [300, 444, 0.95], [366, 430, 0.8]]) {
    lantern(c, x, y - 24 * s, s, twin ? '#ff8fab' : '#ffd873');
  }
  ellipse(c, 452, 438, 92, 22, '#14506e');
  ellipse(c, 452, 434, 76, 16, '#1d6b8a');
  moon(c, 492, 434, 13, '#ffe9a8', '#1d6b8a');
  if (twin) heart(c, 420, 434, 10, '#ffb3c6');
  else star(c, 420, 434, 9, '#ffeeb8');
  // fox + glowing mushrooms + cat astronomer
  ellipse(c, 150, 430, 30, 16, '#f0762e');
  circle(c, 178, 418, 15, '#f0762e');
  tri(c, 166, 408, 170, 392, 178, 406, '#f0762e');
  tri(c, 180, 406, 190, 392, 192, 408, '#f0762e');
  ellipse(c, 186, 424, 10, 7, '#fff3e0');
  circle(c, 178, 416, 2.6, '#33150a');
  c.strokeStyle = '#f0762e';
  c.lineWidth = 14;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(124, 428);
  c.quadraticCurveTo(96, 414, 92, 436);
  c.stroke();
  circle(c, 92, 437, 9, '#fff3e0');
  if (twin) {
    roundRect(c, 158, 398, 34, 9, 4, '#ffd23f');
    circle(c, 175, 392, 8, '#ffd23f');
  }
  for (const [x, y, col] of [[356, 404, '#2ec4b6'], [384, 416, '#c77dff'], [240, 402, '#ff8fab']]) {
    rect(c, x - 5, y - 14, 10, 16, '#eaffea');
    c.fillStyle = col;
    c.beginPath();
    c.arc(x, y - 12, 17, Math.PI, 0);
    c.closePath();
    c.fill();
    circle(c, x, y - 20, 4, '#ffffff');
  }
  cat(c, 330, 446, 0.85, '#f4a261', twin ? '#5b3a1e' : null);
  person(c, 250, 448, 0.88, '#7c3aed', twin ? '#ffd23f' : '#1d2c4a');
  bunting(c, 214, 318, 408, 306, 26, ['#ffd23f', '#ff8fab', '#2ec4b6', '#c77dff'], 9);
  lampPost(c, 566, 404, 0.85, twin ? '#ffb3c6' : '#ffd873');
}
