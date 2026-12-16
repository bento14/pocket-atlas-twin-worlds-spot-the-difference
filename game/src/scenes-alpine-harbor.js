// scenes-alpine-harbor.js — painters for worlds 3-4: Alpine Village, Lantern Harbor.
import {
  W, H, seeded, sky, circle, ring, ellipse, rect, roundRect, tri, line, poly,
  star, heart, cloud, sunFace, moon, pineTree, flower, sparkleField, bird, fish,
  lantern, lampPost, person, cat, bunting, windowGlow, signBoard,
} from './paint-kit.js';

function chalet(c, x, y, w, wall, roof) {
  rect(c, x, y, w, 92, wall);
  poly(c, [[x - 14, y + 6], [x + w / 2, y - 52], [x + w + 14, y + 6]], roof);
  poly(c, [[x - 14, y + 6], [x + w / 2, y - 52], [x + w + 14, y + 6], [x + w, y + 6], [x + w / 2, y - 40], [x, y + 6]], '#ffffff');
  rect(c, x + w / 2 - 14, y + 44, 28, 48, '#5b3a1e');
  circle(c, x + w / 2 + 7, y + 68, 3, '#ffd23f');
  windowGlow(c, x + 14, y + 22, 26, 30);
  windowGlow(c, x + w - 40, y + 22, 26, 30);
  rect(c, x + w - 34, y - 44, 16, 34, '#8a5a2b');
}

function snowman(c, x, y, twin) {
  circle(c, x, y, 34, '#ffffff');
  circle(c, x, y - 48, 25, '#ffffff');
  circle(c, x, y - 86, 18, '#ffffff');
  circle(c, x - 6, y - 90, 2.6, '#1f2937');
  circle(c, x + 6, y - 90, 2.6, '#1f2937');
  tri(c, x, y - 86, x + 24, y - 82, x, y - 79, '#f59e0b');
  for (const dy of [-56, -42, -24, -6]) circle(c, x, y + dy, 3.4, '#334155');
  line(c, x - 28, y - 52, x - 58, y - 78, '#7a4a21', 5);
  line(c, x + 28, y - 52, x + 56, y - 70, '#7a4a21', 5);
  if (twin) {
    roundRect(c, x - 16, y - 122, 32, 22, 6, '#e63946');
    ellipse(c, x, y - 100, 24, 6, '#e63946');
    circle(c, x, y - 126, 8, '#ffd23f');
  } else {
    roundRect(c, x - 15, y - 120, 30, 20, 4, '#1f2937');
    ellipse(c, x, y - 100, 25, 6, '#1f2937');
  }
  roundRect(c, x - 20, y - 72, 40, 11, 5, twin ? '#2ec4b6' : '#e63946');
  rect(c, x + 8, y - 64, 11, 26, twin ? '#2ec4b6' : '#e63946');
}

function fox(c, x, y, twin) {
  ellipse(c, x, y, 30, 17, '#f0762e');
  circle(c, x + 30, y - 14, 16, '#f0762e');
  tri(c, x + 18, y - 24, x + 22, y - 42, x + 30, y - 26, '#f0762e');
  tri(c, x + 32, y - 26, x + 42, y - 42, x + 44, y - 22, '#f0762e');
  ellipse(c, x + 38, y - 6, 11, 8, '#fff3e0');
  circle(c, x + 48, y - 9, 3.4, '#33150a');
  circle(c, x + 30, y - 17, 2.8, '#33150a');
  c.strokeStyle = '#f0762e';
  c.lineWidth = 15;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x - 26, y - 2);
  c.quadraticCurveTo(x - 58, y - 16, x - 62, y + 8);
  c.stroke();
  circle(c, x - 62, y + 9, 10, '#fff3e0');
  for (const dx of [-18, -6, 14, 24]) line(c, x + dx, y + 12, x + dx, y + 30, '#c85a1e', 6);
  if (twin) {
    roundRect(c, x + 12, y - 44, 34, 9, 4, '#2ec4b6');
    circle(c, x + 29, y - 50, 8, '#2ec4b6');
    circle(c, x + 29, y - 50, 3.4, '#ffffff');
  }
}

export function paintAlpineVillage(c, twin) {
  sky(c, '#8fd0f2', '#e8f6ff');
  sunFace(c, 74, 70, 30, '#ffd23f', twin ? '#ff9eb5' : null);
  cloud(c, 220, 58, 1);
  cloud(c, 452, 46, 0.85);
  cloud(c, 548, 104, 0.7);
  poly(c, [[0, 300], [130, 120], [270, 300]], '#b9d9ee');
  poly(c, [[96, 168], [130, 120], [166, 168], [146, 156], [130, 172], [114, 156]], '#ffffff');
  poly(c, [[210, 300], [380, 96], [540, 300]], '#a8cfe8');
  poly(c, [[336, 146], [380, 96], [426, 146], [402, 132], [380, 152], [358, 132]], '#ffffff');
  poly(c, [[430, 300], [540, 170], [600, 240], [600, 300]], '#b9d9ee');
  rect(c, 0, 292, W, 168, '#f4faff');
  ellipse(c, 140, 430, 230, 52, '#e2f0fb');
  ellipse(c, 470, 438, 240, 48, '#e2f0fb');
  // ski lift: chairs, one carries a red gondola in the twin
  line(c, 30, 150, 570, 236, '#64748b', 3);
  line(c, 30, 162, 570, 248, '#94a3b8', 2.4);
  for (const [x, y] of [[120, 172], [262, 194], [404, 216]]) {
    line(c, x, y, x, y + 22, '#475569', 4);
    roundRect(c, x - 17, y + 22, 34, 26, 6, '#e4572e');
    rect(c, x - 17, y + 22, 34, 9, '#bfefff');
  }
  line(c, 492, 228, 492, 250, '#475569', 4);
  roundRect(c, 472, 250, 40, 32, 8, twin ? '#ffd23f' : '#2ec4b6');
  rect(c, 472, 250, 40, 11, '#bfefff');
  // chalets
  chalet(c, 36, 300, 132, '#a9713d', '#7c3f21');
  chalet(c, 428, 306, 140, '#8a5a2b', '#5b3a1e');
  // chimney smoke hearts in the twin
  for (let i = 0; i < 3; i++) {
    const x = 134 + i * 14;
    const y = 246 - i * 24;
    if (twin) heart(c, x, y, 10 - i * 1.6, 'rgba(255,150,190,0.9)');
    else cloud(c, x, y, 0.42 - i * 0.07, 'rgba(255,255,255,0.92)');
  }
  // church with clock
  rect(c, 268, 300, 76, 92, '#f7ead2');
  poly(c, [[258, 304], [306, 258], [354, 304]], '#7c3f21');
  rect(c, 292, 214, 28, 52, '#f7ead2');
  tri(c, 306, 168, 282, 218, 330, 218, '#2e7d6b');
  circle(c, 306, 240, 13, '#ffffff');
  ring(c, 306, 240, 13, '#5b3a1e', 3);
  line(c, 306, 240, 306, 231, '#5b3a1e', 3);
  line(c, 306, 240, twin ? 297 : 314, twin ? 246 : 244, '#c0392b', 3);
  roundRect(c, 294, 344, 24, 48, 10, '#5b3a1e');
  windowGlow(c, 278, 318, 18, 26);
  windowGlow(c, 318, 318, 18, 26);
  if (twin) star(c, 306, 162, 11, '#ffd23f');
  else circle(c, 306, 164, 6, '#ffd23f');
  pineTree(c, 196, 398, 1.05, '#1d6b4f');
  pineTree(c, 232, 412, 0.8, '#22805c');
  pineTree(c, 392, 404, 0.95, '#1d6b4f');
  pineTree(c, 574, 402, 0.85, '#22805c');
  pineTree(c, 18, 416, 0.75, '#22805c');
  if (twin) cat(c, 138, 344, 0.58, '#334155', null);
  // decorated pine: baubles change colour family
  for (const [dx, dy] of [[-16, -58], [14, -72], [0, -38], [-22, -28], [20, -30], [6, -88]]) {
    circle(c, 196 + dx, 398 + dy, 6, twin ? '#4cc9f0' : '#e63946');
  }
  star(c, 196, 302, 11, '#ffd23f');
  snowman(c, 118, 428, twin);
  fox(c, 478, 424, twin);
  // frozen pond skaters
  ellipse(c, 300, 432, 96, 24, '#bfe3f7');
  ellipse(c, 300, 428, 82, 18, '#d8f1ff');
  person(c, 268, 438, 0.72, '#e63946', '#ffd23f');
  person(c, 330, 440, 0.68, '#2ec4b6', twin ? '#ff5d8f' : '#1d6b4f');
  line(c, 252, 446, 292, 442, '#ffffff', 3);
  line(c, 314, 448, 352, 444, '#ffffff', 3);
  // sled with gifts
  line(c, 520, 446, 578, 446, '#7c3f21', 5);
  line(c, 528, 446, 536, 434, '#7c3f21', 4);
  line(c, 568, 446, 560, 434, '#7c3f21', 4);
  roundRect(c, 528, 410, 34, 26, 4, twin ? '#9b5de5' : '#e63946');
  rect(c, 541, 410, 7, 26, '#ffd23f');
  rect(c, 528, 420, 34, 6, '#ffd23f');
  // birds: one extra in the twin
  bird(c, 452, 84, 0.62, '#334155', '#64748b');
  bird(c, 500, 112, 0.52, '#334155', '#64748b');
  if (twin) bird(c, 408, 118, 0.5, '#e4572e', '#c7431f');
  sparkleField(c, 7, 36, 'rgba(255,255,255,0.95)', 430);
  bunting(c, 168, 318, 268, 306, 22, ['#e63946', '#ffd23f', '#2ec4b6', '#ff9e2c'], 7);
  bunting(c, 344, 306, 428, 320, 22, ['#2ec4b6', '#ff9e2c', '#e63946', '#ffd23f'], 7);
}

function boat(c, x, y, s, hull, sail, twinStripe) {
  poly(c, [[x - 52 * s, y], [x + 52 * s, y], [x + 36 * s, y + 26 * s], [x - 36 * s, y + 26 * s]], hull);
  rect(c, x - 52 * s, y - 7 * s, 104 * s, 9 * s, '#7c4a21');
  line(c, x, y, x, y - 104 * s, '#5b3a1e', 6 * s);
  poly(c, [[x + 5 * s, y - 100 * s], [x + 5 * s, y - 12 * s], [x + 48 * s, y - 12 * s]], sail);
  poly(c, [[x - 5 * s, y - 92 * s], [x - 5 * s, y - 12 * s], [x - 40 * s, y - 12 * s]], '#fff7ed');
  if (twinStripe) {
    poly(c, [[x + 5 * s, y - 70 * s], [x + 5 * s, y - 48 * s], [x + 32 * s, y - 48 * s], [x + 20 * s, y - 70 * s]], '#e63946');
    poly(c, [[x + 5 * s, y - 34 * s], [x + 5 * s, y - 16 * s], [x + 42 * s, y - 16 * s], [x + 34 * s, y - 34 * s]], '#e63946');
  }
  circle(c, x - 24 * s, y + 12 * s, 6 * s, '#ffe9a8');
  circle(c, x + 24 * s, y + 12 * s, 6 * s, '#ffe9a8');
}

export function paintLanternHarbor(c, twin) {
  sky(c, '#1b2a52', '#7a4a7e');
  sparkleField(c, 55, 56, '#ffeeb8', 190);
  moon(c, 84, 72, 32, '#ffe9a8', '#2a3560');
  if (twin) heart(c, 138, 52, 12, '#ffb3c6');
  else star(c, 138, 52, 10, '#ffeeb8');
  ellipse(c, 300, 470, 360, 130, '#14506e');
  rect(c, 0, 330, W, 130, '#17607f');
  const rnd = seeded(31);
  c.strokeStyle = 'rgba(191,239,255,0.55)';
  c.lineWidth = 3;
  c.lineCap = 'round';
  for (let i = 0; i < 34; i++) {
    const x = 12 + rnd() * 560;
    const y = 344 + rnd() * 104;
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(x + 14, y - 5, x + 30, y);
    c.stroke();
  }
  // lighthouse with a beam that gains a heart of light in the twin
  poly(c, [[500, 338], [528, 150], [562, 150], [584, 338]], '#f1f5f9');
  poly(c, [[512, 268], [576, 268], [582, 306], [506, 306]], '#e63946');
  poly(c, [[520, 202], [568, 202], [572, 234], [516, 234]], '#e63946');
  rect(c, 524, 118, 42, 34, '#334155');
  circle(c, 545, 135, 14, '#ffe873');
  tri(c, 545, 92, 518, 120, 572, 120, '#1f2937');
  poly(c, [[532, 128], [330, 84], [330, 150], [532, 146]], 'rgba(255,232,115,0.20)');
  if (twin) heart(c, 392, 118, 15, 'rgba(255,180,210,0.95)');
  windowGlow(c, 534, 282, 20, 26);
  roundRect(c, 534, 306, 22, 32, 9, '#5b3a1e');
  ellipse(c, 545, 344, 62, 16, '#5b6b7c');
  // harbour houses
  for (const [x, wall, roof] of [[18, '#e8b4a0', '#7c3f21'], [104, '#f2d492', '#8a4a2b'], [196, '#a8d8c8', '#2e6b5e']]) {
    rect(c, x, 252, 78, 84, wall);
    poly(c, [[x - 8, 256], [x + 39, 214], [x + 86, 256]], roof);
    windowGlow(c, x + 12, 272, 20, 24);
    windowGlow(c, x + 46, 272, 20, 24);
    roundRect(c, x + 28, 302, 22, 34, 8, '#5b3a1e');
  }
  signBoard(c, 112, 232, 62, 24, '#14506e', twin ? 'TEA' : 'FISH', '#ffe9a8', 16);
  // dock
  rect(c, 0, 334, 430, 16, '#7c4a21');
  for (let x = 14; x < 430; x += 42) rect(c, x, 334, 8, 34, '#5b3a1e');
  lampPost(c, 44, 336, 0.92);
  lampPost(c, 300, 336, 0.92, twin ? '#ffb3c6' : '#ffd873');
  lantern(c, 176, 300, 0.9, twin ? '#ffd23f' : '#ff5d8f');
  if (twin) {
    heart(c, 545, 295, 10, '#ff5d8f');
    cat(c, 54, 296, 0.55, '#334155', null);
  }
  lantern(c, 404, 306, 0.85, '#2ec4b6');
  bunting(c, 44, 246, 300, 240, 30, ['#ff5d8f', '#ffd23f', '#2ec4b6', '#ff9e2c'], 11);
  boat(c, 150, 392, 1.05, '#b5442c', twin ? '#ffffff' : '#ffd9a8', twin);
  boat(c, 372, 404, 0.82, '#2e6b8a', '#ffe9f4', false);
  if (twin) {
    ellipse(c, 372, 372, 20, 12, '#ffffff');
    circle(c, 388, 362, 9, '#ffffff');
    tri(c, 396, 362, 408, 366, 396, 370, '#f59e0b');
    circle(c, 390, 360, 2.2, '#1f2937');
  }
  // gulls
  bird(c, 238, 96, 0.72, '#f8fafc', '#cbd5e1');
  bird(c, 316, 128, 0.58, '#f8fafc', '#cbd5e1');
  if (!twin) bird(c, 182, 140, 0.54, '#f8fafc', '#cbd5e1');
  // crates, barrels, buoy, cat fisher
  for (const [x, col] of [[64, '#8a5a2b'], [112, '#a9713d']]) {
    roundRect(c, x, 300, 42, 34, 4, col);
    line(c, x, 300, x + 42, 334, '#5b3a1e', 4);
    line(c, x + 42, 300, x, 334, '#5b3a1e', 4);
  }
  ellipse(c, 240, 322, 20, 14, '#7c4a21');
  rect(c, 220, 300, 40, 24, '#8a5a2b');
  ellipse(c, 240, 300, 20, 8, '#a9713d');
  if (twin) {
    fish(c, 240, 292, 0.62, '#4cc9f0', '#1d7fb8', 1);
  } else {
    fish(c, 240, 292, 0.62, '#ff9e2c', '#e4572e', 1);
  }
  circle(c, 486, 420, 20, '#e63946');
  rect(c, 466, 412, 40, 12, '#ffffff');
  circle(c, 486, 398, 7, '#ffd23f');
  if (twin) star(c, 486, 420, 11, '#ffd23f');
  person(c, 348, 336, 0.9, '#ffd23f', '#e4572e');
  line(c, 358, 286, 428, 250, '#5b3a1e', 4);
  line(c, 428, 250, 428, 322, 'rgba(255,255,255,0.8)', 2);
  if (twin) fish(c, 428, 330, 0.55, '#ff8fab', '#d94f7a', -1);
  else circle(c, 428, 326, 6, '#e63946');
  cat(c, 206, 330, 0.9, '#334155', twin ? '#ffffff' : null);
  // reflections
  for (const [x, col] of [[44, '#ffd873'], [176, '#ff5d8f'], [300, twin ? '#ffb3c6' : '#ffd873'], [404, '#2ec4b6'], [545, '#ffe873']]) {
    c.fillStyle = col;
    c.globalAlpha = 0.35;
    ellipse(c, x, 386 + (x % 40), 10, 26, col);
    c.globalAlpha = 1;
  }
  cloud(c, 250, 54, 0.8, 'rgba(70,80,140,0.75)');
  cloud(c, 430, 44, 0.62, 'rgba(70,80,140,0.65)');
}
