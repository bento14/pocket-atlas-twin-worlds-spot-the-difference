// scenes-desert-rainforest.js — painters for worlds 5-6: Desert Caravan, Rainforest Falls.
import {
  W, H, seeded, sky, circle, ring, ellipse, rect, roundRect, tri, line, poly,
  star, heart, cloud, sunFace, pineTree, flower, sparkleField, bird, fish,
  lantern, person, bunting, signBoard,
} from './paint-kit.js';

function camel(c, x, y, s, twinBlanket) {
  ellipse(c, x, y, 52 * s, 30 * s, '#d9a05b');
  circle(c, x - 18 * s, y - 28 * s, 20 * s, '#d9a05b');
  circle(c, x + 20 * s, y - 28 * s, 20 * s, '#d9a05b');
  c.strokeStyle = '#d9a05b';
  c.lineWidth = 17 * s;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x + 44 * s, y - 12 * s);
  c.quadraticCurveTo(x + 72 * s, y - 44 * s, x + 76 * s, y - 72 * s);
  c.stroke();
  ellipse(c, x + 84 * s, y - 76 * s, 19 * s, 12 * s, '#e0aa63', 0.25);
  circle(c, x + 78 * s, y - 82 * s, 3 * s, '#3a2410');
  tri(c, x + 64 * s, y - 86 * s, x + 70 * s, y - 100 * s, x + 76 * s, y - 84 * s, '#c98d45');
  for (const dx of [-36, -16, 22, 40]) {
    line(c, x + dx * s, y + 22 * s, x + dx * s, y + 66 * s, '#c98d45', 10 * s);
    ellipse(c, x + dx * s + 4 * s, y + 68 * s, 9 * s, 5 * s, '#a8742f');
  }
  line(c, x - 52 * s, y - 8 * s, x - 66 * s, y + 30 * s, '#c98d45', 7 * s);
  circle(c, x - 67 * s, y + 34 * s, 7 * s, '#7c4a21');
  roundRect(c, x - 30 * s, y - 46 * s, 58 * s, 34 * s, 8 * s, twinBlanket ? '#2ec4b6' : '#c0392b');
  for (let i = 0; i < 4; i++) {
    tri(c, x - 22 * s + i * 15 * s, y - 20 * s, x - 14 * s + i * 15 * s, y - 34 * s, x - 6 * s + i * 15 * s, y - 20 * s, '#ffd23f');
  }
  if (twinBlanket) star(c, x, y - 40 * s, 9 * s, '#ffffff');
}

function palm(c, x, y, s, twinCoconuts) {
  c.strokeStyle = '#8a5a2b';
  c.lineWidth = 13 * s;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x, y);
  c.quadraticCurveTo(x + 14 * s, y - 80 * s, x + 34 * s, y - 132 * s);
  c.stroke();
  const tx = x + 34 * s;
  const ty = y - 134 * s;
  c.strokeStyle = '#1d9e75';
  c.lineWidth = 8 * s;
  for (const a of [-2.7, -2.1, -1.5, -0.9, -0.35, 0.15]) {
    c.beginPath();
    c.moveTo(tx, ty);
    c.quadraticCurveTo(tx + Math.cos(a) * 52 * s, ty + Math.sin(a) * 40 * s - 16 * s,
      tx + Math.cos(a) * 84 * s, ty + Math.sin(a) * 58 * s + 18 * s);
    c.stroke();
  }
  circle(c, tx - 10 * s, ty + 10 * s, 9 * s, twinCoconuts ? '#ffd23f' : '#7c4a21');
  circle(c, tx + 9 * s, ty + 12 * s, 9 * s, twinCoconuts ? '#ff5d8f' : '#8a5a2b');
  circle(c, tx, ty + 20 * s, 8 * s, '#6d421d');
}

function cactus(c, x, y, s, twinFlower) {
  roundRect(c, x - 13 * s, y - 104 * s, 26 * s, 104 * s, 13 * s, '#1d9e75');
  roundRect(c, x - 42 * s, y - 78 * s, 17 * s, 44 * s, 8 * s, '#1d9e75');
  roundRect(c, x - 42 * s, y - 44 * s, 32 * s, 15 * s, 7 * s, '#1d9e75');
  roundRect(c, x + 25 * s, y - 92 * s, 17 * s, 50 * s, 8 * s, '#178a63');
  roundRect(c, x + 10 * s, y - 52 * s, 32 * s, 15 * s, 7 * s, '#178a63');
  for (let i = 0; i < 6; i++) circle(c, x - 6 * s + (i % 2) * 12 * s, y - 88 * s + i * 15 * s, 2.2 * s, '#d8f7e8');
  if (twinFlower) flower(c, x, y - 104 * s, 1.15 * s, '#ff5d8f');
  else flower(c, x, y - 104 * s, 0.8 * s, '#ffd23f');
}

export function paintDesertCaravan(c, twin) {
  sky(c, '#ffd9a0', '#fff3d6');
  sunFace(c, 516, 76, 36, '#ffbe3d', twin ? '#ff9eb5' : null);
  cloud(c, 130, 58, 0.9, '#fff7e8');
  cloud(c, 330, 42, 0.7, '#fff7e8');
  ellipse(c, 110, 330, 300, 110, '#f2c879');
  ellipse(c, 500, 318, 300, 104, '#eebd6d');
  ellipse(c, 300, 452, 360, 96, '#f7d58e');
  ellipse(c, 90, 448, 210, 58, '#eec27a');
  c.strokeStyle = 'rgba(180,120,50,0.5)';
  c.lineWidth = 3;
  for (const [x, y, w] of [[60, 356, 120], [360, 338, 140], [150, 420, 170], [430, 428, 130]]) {
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(x + w / 2, y - 16, x + w, y);
    c.stroke();
  }
  // oasis pond + palms
  ellipse(c, 128, 408, 104, 34, '#37b6c9');
  ellipse(c, 128, 402, 88, 26, '#5ec8d8');
  ellipse(c, 104, 400, 34, 8, 'rgba(255,255,255,0.55)');
  palm(c, 44, 404, 1.02, twin);
  palm(c, 214, 410, 0.78, false);
  if (twin) {
    ellipse(c, 150, 404, 18, 10, '#ffffff');
    circle(c, 166, 396, 8, '#ffffff');
    tri(c, 173, 396, 184, 400, 173, 403, '#f59e0b');
    circle(c, 168, 394, 2, '#1f2937');
  } else {
    ellipse(c, 150, 406, 16, 7, '#2e8b6e');
    flower(c, 150, 408, 0.8, '#ff8fab');
  }
  // tent with a flag + rug
  poly(c, [[392, 392], [486, 268], [580, 392]], twin ? '#7c3aed' : '#c0392b');
  poly(c, [[392, 392], [486, 268], [580, 392], [548, 392], [486, 306], [424, 392]], '#fff3d6');
  poly(c, [[458, 392], [486, 330], [514, 392]], '#5b2a1e');
  line(c, 486, 268, 486, 232, '#7c4a21', 5);
  if (twin) tri(c, 486, 232, 486, 252, 520, 242, '#ffd23f');
  else tri(c, 486, 232, 486, 252, 520, 242, '#2ec4b6');
  for (let i = 0; i < 5; i++) {
    tri(c, 420 + i * 34, 392, 437 + i * 34, 368, 454 + i * 34, 392, ['#ffd23f', '#2ec4b6', '#ff5d8f'][i % 3]);
  }
  roundRect(c, 428, 402, 116, 30, 6, twin ? '#2ec4b6' : '#7c3aed');
  for (let i = 0; i < 5; i++) star(c, 446 + i * 22, 417, 7, '#ffd23f');
  lantern(c, 402, 356, 0.9, '#ffd23f');
  lantern(c, 570, 356, 0.9, twin ? '#ff5d8f' : '#2ec4b6');
  // camels + rider + pots
  camel(c, 300, 356, 0.92, twin);
  camel(c, 168, 322, 0.62, false);
  person(c, 300, 306, 0.82, '#ffffff', twin ? '#ff5d8f' : '#2e6b8a');
  for (const [x, col] of [[372, '#b5442c'], [398, '#d97b4f'], [348, '#8a5a2b']]) {
    ellipse(c, x, 432, 17, 20, col);
    rect(c, x - 8, 406, 16, 10, col);
    ellipse(c, x, 406, 10, 4, '#5b3a1e');
  }
  if (twin) flower(c, 372, 410, 1, '#ff5d8f');
  cactus(c, 556, 452, 0.72, twin);
  cactus(c, 34, 458, 0.55, false);
  // falcon: twin carries a tiny scroll
  bird(c, 252, 108, 0.95, '#8a5a2b', '#5b3a1e');
  if (twin) {
    roundRect(c, 238, 122, 30, 11, 5, '#fff7ed');
    line(c, 244, 122, 244, 133, '#e63946', 3);
  }
  bird(c, 168, 142, 0.6, '#a9713d', '#7c4a21');
  // signpost to the oasis
  rect(c, 84, 300, 8, 62, '#7c4a21');
  signBoard(c, 44, 282, 92, 26, '#7c4a21', twin ? 'WATER →' : 'OASIS →', '#ffe9a8', 15);
  sparkleField(c, 19, 26, 'rgba(255,255,255,0.8)', 200);
  grassDry(c);
}

function grassDry(c) {
  const rnd = seeded(23);
  c.strokeStyle = '#c99a4a';
  c.lineWidth = 2.4;
  c.lineCap = 'round';
  for (let i = 0; i < 42; i++) {
    const x = 10 + rnd() * 580;
    const y = 360 + rnd() * 92;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x - 5, y - 13);
    c.moveTo(x + 3, y);
    c.lineTo(x + 8, y - 11);
    c.stroke();
  }
}

function bigLeaf(c, x, y, s, rot, color) {
  c.save();
  c.translate(x, y);
  c.rotate(rot);
  ellipse(c, 0, 0, 44 * s, 17 * s, color);
  line(c, -42 * s, 0, 42 * s, 0, 'rgba(10,60,35,0.55)', 3 * s);
  c.restore();
}

function toucan(c, x, y, twin) {
  line(c, x - 34, y + 26, x + 40, y + 20, '#5b3a1e', 7);
  ellipse(c, x, y, 24, 30, '#1f2937', 0.25);
  ellipse(c, x + 8, y + 8, 15, 20, '#ffffff', 0.25);
  circle(c, x + 16, y - 30, 17, '#1f2937');
  poly(c, [[x + 28, y - 38], [x + 78, y - 26], [x + 30, y - 16]], twin ? '#ff5d8f' : '#ff9e2c');
  poly(c, [[x + 28, y - 38], [x + 58, y - 32], [x + 30, y - 24]], twin ? '#ffd23f' : '#ffd23f');
  circle(c, x + 20, y - 34, 4.4, '#ffffff');
  circle(c, x + 21, y - 34, 2.2, '#111827');
  poly(c, [[x - 14, y + 22], [x - 30, y + 74], [x - 8, y + 76], [x + 2, y + 28]], '#2e6b8a');
  line(c, x - 2, y + 28, x - 4, y + 38, '#f59e0b', 4);
  line(c, x + 12, y + 26, x + 12, y + 36, '#f59e0b', 4);
}

function frog(c, x, y, twin) {
  ellipse(c, x, y, 30, 20, twin ? '#2ec4b6' : '#35b558');
  circle(c, x - 16, y - 18, 10, twin ? '#2ec4b6' : '#35b558');
  circle(c, x + 16, y - 18, 10, twin ? '#2ec4b6' : '#35b558');
  circle(c, x - 16, y - 19, 5.4, '#ffffff');
  circle(c, x + 16, y - 19, 5.4, '#ffffff');
  circle(c, x - 16, y - 19, 2.6, '#123524');
  circle(c, x + 16, y - 19, 2.6, '#123524');
  ellipse(c, x, y + 8, 18, 10, '#d8f7c8');
  c.strokeStyle = '#123524';
  c.lineWidth = 3;
  c.beginPath();
  c.arc(x, y - 2, 13, 0.2 * Math.PI, 0.8 * Math.PI);
  c.stroke();
  circle(c, x - 24, y + 2, 5, '#ffb3c6');
  circle(c, x + 24, y + 2, 5, '#ffb3c6');
  if (twin) {
    tri(c, x, y - 52, x - 15, y - 26, x + 15, y - 26, '#ffd23f');
    circle(c, x, y - 54, 6, '#ff5d8f');
  }
}

function butterfly(c, x, y, s, twin) {
  const wing = twin ? '#c77dff' : '#ff9e2c';
  ellipse(c, x - 16 * s, y - 10 * s, 17 * s, 11 * s, wing, -0.6);
  ellipse(c, x + 16 * s, y - 10 * s, 17 * s, 11 * s, wing, 0.6);
  ellipse(c, x - 13 * s, y + 9 * s, 13 * s, 9 * s, twin ? '#ff8fab' : '#ffd23f', 0.5);
  ellipse(c, x + 13 * s, y + 9 * s, 13 * s, 9 * s, twin ? '#ff8fab' : '#ffd23f', -0.5);
  ellipse(c, x, y, 5 * s, 15 * s, '#33202b');
  circle(c, x, y - 16 * s, 5.4 * s, '#33202b');
  line(c, x - 2 * s, y - 20 * s, x - 13 * s, y - 30 * s, '#33202b', 2.4 * s);
  line(c, x + 2 * s, y - 20 * s, x + 13 * s, y - 30 * s, '#33202b', 2.4 * s);
  circle(c, x - 17 * s, y - 11 * s, 4 * s, '#ffffff');
  circle(c, x + 17 * s, y - 11 * s, 4 * s, '#ffffff');
}

export function paintRainforestFalls(c, twin) {
  sky(c, '#bfe8c8', '#eaffea');
  sunFace(c, 548, 62, 27, '#ffd23f', null);
  // rainbow arcs behind the falls
  const bands = ['#ff6b6b', '#ff9e2c', '#ffd23f', '#35b558', '#4cc9f0'];
  bands.forEach((col, i) => {
    c.strokeStyle = col;
    c.lineWidth = 11;
    c.globalAlpha = 0.75;
    c.beginPath();
    c.arc(300, 330, 238 - i * 12, Math.PI * 1.08, Math.PI * 1.92);
    c.stroke();
    c.globalAlpha = 1;
  });
  poly(c, [[0, 460], [0, 170], [120, 110], [210, 210], [210, 460]], '#1d7a4d');
  poly(c, [[600, 460], [600, 150], [478, 104], [392, 214], [392, 460]], '#17663f');
  poly(c, [[0, 460], [0, 280], [90, 230], [150, 320], [150, 460]], '#22805c');
  poly(c, [[600, 460], [600, 270], [512, 226], [452, 322], [452, 460]], '#1d7a4d');
  // waterfall
  roundRect(c, 252, 128, 96, 252, 26, '#8fd8f2');
  roundRect(c, 270, 128, 22, 252, 10, '#c9f0ff');
  roundRect(c, 312, 128, 16, 252, 8, '#c9f0ff');
  ellipse(c, 300, 404, 128, 42, '#37b6c9');
  ellipse(c, 300, 396, 104, 32, '#5ec8d8');
  for (const [x, y, r] of [[248, 382, 20], [300, 374, 26], [352, 382, 20], [276, 390, 16], [326, 390, 16]]) {
    circle(c, x, y, r, 'rgba(255,255,255,0.9)');
  }
  if (twin) heart(c, 300, 226, 17, 'rgba(255,150,190,0.95)');
  fish(c, 252, 420, 0.72, twin ? '#ff5d8f' : '#ff9e2c', twin ? '#c93a7d' : '#e4572e', 1);
  fish(c, 356, 428, 0.6, '#ffd23f', '#f59e0b', -1);
  // canopy leaves + vines
  for (const [x, y, s, r] of [[40, 52, 1.2, 0.5], [130, 30, 1.1, 0.2], [250, 24, 1, -0.1], [380, 28, 1.1, -0.3], [500, 44, 1.15, -0.6], [70, 130, 0.9, 0.8], [540, 140, 0.9, -0.9]]) {
    bigLeaf(c, x, y, s, r, '#1d9e75');
  }
  for (const x of [86, 168, 438, 520]) {
    c.strokeStyle = '#17663f';
    c.lineWidth = 5;
    c.beginPath();
    c.moveTo(x, 0);
    c.bezierCurveTo(x - 18, 80, x + 18, 140, x - 6, 216);
    c.stroke();
    bigLeaf(c, x - 14, 96, 0.55, 0.7, '#35b558');
    bigLeaf(c, x + 14, 164, 0.5, -0.6, '#2e9e5b');
  }
  toucan(c, 118, 196, twin);
  // monkey on a branch
  line(c, 430, 196, 566, 178, '#5b3a1e', 9);
  ellipse(c, 500, 206, 24, 28, '#8a5a2b');
  circle(c, 500, 168, 20, '#a9713d');
  circle(c, 478, 166, 9, '#a9713d');
  circle(c, 522, 166, 9, '#a9713d');
  ellipse(c, 500, 174, 13, 10, '#f2c49b');
  circle(c, 493, 164, 2.6, '#33150a');
  circle(c, 507, 164, 2.6, '#33150a');
  ellipse(c, 500, 216, 14, 16, '#f2c49b');
  line(c, 482, 196, 458, 222, '#8a5a2b', 9);
  line(c, 518, 196, 542, 220, '#8a5a2b', 9);
  c.strokeStyle = '#8a5a2b';
  c.lineWidth = 7;
  c.beginPath();
  c.moveTo(522, 226);
  c.quadraticCurveTo(562, 244, 548, 282);
  c.stroke();
  if (twin) {
    circle(c, 548, 228, 13, '#ffd23f');
    ellipse(c, 548, 218, 7, 4, '#35b558', -0.5);
  } else {
    circle(c, 548, 228, 11, '#e63946');
    ellipse(c, 548, 218, 7, 4, '#35b558', -0.5);
  }
  butterfly(c, 392, 150, 1, twin);
  butterfly(c, 196, 300, 0.72, twin);
  frog(c, 150, 414, twin);
  ellipse(c, 150, 436, 52, 13, '#35b558');
  // orchids + mushrooms + snail
  flower(c, 66, 356, 1.25, twin ? '#4cc9f0' : '#ff5d8f');
  flower(c, 96, 384, 1, '#c77dff');
  flower(c, 520, 366, 1.15, twin ? '#ff5d8f' : '#ff9e2c');
  flower(c, 552, 396, 0.95, '#ff8fab');
  for (const [x, y, s, col] of [[452, 438, 1, '#e63946'], [482, 446, 0.75, '#ff9e2c']]) {
    rect(c, x - 6 * s, y - 18 * s, 12 * s, 20 * s, '#fff3d6');
    c.fillStyle = col;
    c.beginPath();
    c.arc(x, y - 16 * s, 22 * s, Math.PI, 0);
    c.closePath();
    c.fill();
    circle(c, x - 9 * s, y - 26 * s, 4 * s, '#ffffff');
    circle(c, x + 8 * s, y - 30 * s, 3.4 * s, '#ffffff');
  }
  if (twin) star(c, 452, 410, 9, '#ffd23f');
  ellipse(c, 76, 442, 26, 12, '#f2c49b');
  circle(c, 62, 430, 19, twin ? '#9b5de5' : '#ff9e2c');
  c.strokeStyle = '#7c3aed';
  c.lineWidth = 3.4;
  c.beginPath();
  c.arc(62, 430, 11, 0.4, 5.4);
  c.stroke();
  circle(c, 100, 434, 9, '#f2c49b');
  line(c, 104, 428, 110, 414, '#c98d45', 3.4);
  line(c, 98, 428, 96, 413, '#c98d45', 3.4);
  circle(c, 111, 412, 4, '#33150a');
  circle(c, 95, 411, 4, '#33150a');
  // parrot pair: one swaps colours
  bird(c, 330, 92, 0.78, twin ? '#e63946' : '#35b558', twin ? '#ffd23f' : '#1d7a4d');
  bird(c, 238, 76, 0.62, '#4cc9f0', '#1d7fb8');
  sparkleField(c, 63, 30, 'rgba(255,255,220,0.85)', 360);
  signBoard(c, 246, 430, 108, 26, '#5b3a1e', twin ? 'SPLASH!' : 'FALLS', '#ffe9a8', 16);
}
