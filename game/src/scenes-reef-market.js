// scenes-reef-market.js — painters for worlds 1-2: Coral Reef, Night Market.
// Each painter takes (ctx, twin): twin=false paints the ORIGINAL, twin=true
// paints THE TWIN with that scene's differences swapped in at catalog coords.
import {
  W, H, seeded, sky, circle, ring, ellipse, rect, roundRect, tri, line, poly,
  star, heart, cloud, moon, flower, sparkleField, fish, lantern, person, cat,
  bunting, signBoard,
} from './paint-kit.js';

function coralBranch(c, x, y, s, color) {
  c.strokeStyle = color;
  c.lineCap = 'round';
  const limb = (x1, y1, x2, y2, w) => { c.lineWidth = w; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); };
  limb(x, y, x, y - 70 * s, 13 * s);
  limb(x, y - 34 * s, x - 30 * s, y - 66 * s, 10 * s);
  limb(x, y - 48 * s, x + 30 * s, y - 82 * s, 10 * s);
  limb(x - 30 * s, y - 66 * s, x - 44 * s, y - 92 * s, 7 * s);
  limb(x + 30 * s, y - 82 * s, x + 42 * s, y - 108 * s, 7 * s);
  for (const [dx, dy] of [[0, -74], [-46, -96], [44, -112], [-32, -70], [32, -86]]) {
    circle(c, x + dx * s, y + dy * s, 8 * s, color);
  }
}

function seaweed(c, x, y, hgt, color) {
  c.strokeStyle = color;
  c.lineWidth = 9;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x, y);
  c.bezierCurveTo(x - 16, y - hgt * 0.35, x + 16, y - hgt * 0.65, x - 4, y - hgt);
  c.stroke();
  c.lineWidth = 6;
  c.beginPath();
  c.moveTo(x + 13, y);
  c.bezierCurveTo(x + 26, y - hgt * 0.3, x + 2, y - hgt * 0.55, x + 15, y - hgt * 0.78);
  c.stroke();
}

function turtle(c, x, y, twin) {
  ellipse(c, x - 44, y + 22, 20, 10, '#3d9970', 0.6);
  ellipse(c, x + 40, y + 24, 20, 10, '#3d9970', -0.6);
  ellipse(c, x - 40, y - 20, 18, 9, '#45b381', -0.7);
  ellipse(c, x, y, 56, 40, '#2e8b6e');
  ellipse(c, x, y - 3, 46, 32, '#57b98a');
  if (twin) {
    heart(c, x - 6, y - 4, 17, '#ff5d8f');
  } else {
    for (const [dx, dy, r] of [[-22, -12, 10], [8, -16, 12], [24, 6, 9], [-8, 12, 11], [-30, 10, 7]]) {
      circle(c, x + dx, y + dy, r, '#2e8b6e');
    }
  }
  circle(c, x + 62, y - 8, 17, '#6fc79b');
  circle(c, x + 68, y - 13, 3.2, '#123524');
  c.strokeStyle = '#123524';
  c.lineWidth = 2.6;
  c.beginPath();
  c.arc(x + 66, y - 2, 7, 0.2, 1.7);
  c.stroke();
  circle(c, x + 56, y + 2, 5, '#ffb3c6');
}

function jellyfish(c, x, y, twin) {
  const body = twin ? '#5ec8ff' : '#ff8fab';
  const dark = twin ? '#1d7fb8' : '#d94f7a';
  c.fillStyle = body;
  c.beginPath();
  c.arc(x, y, 30, Math.PI, 0);
  c.quadraticCurveTo(x + 30, y + 16, x + 15, y + 12);
  c.quadraticCurveTo(x, y + 20, x - 15, y + 12);
  c.quadraticCurveTo(x - 30, y + 16, x - 30, y);
  c.fill();
  circle(c, x - 11, y - 12, 5, dark);
  circle(c, x + 12, y - 16, 4, dark);
  circle(c, x - 8, y + 2, 2.6, '#33202b');
  circle(c, x + 8, y + 2, 2.6, '#33202b');
  c.strokeStyle = dark;
  c.lineWidth = 4;
  c.lineCap = 'round';
  for (let i = -2; i <= 2; i++) {
    c.beginPath();
    c.moveTo(x + i * 11, y + 14);
    c.bezierCurveTo(x + i * 11 - 8, y + 34, x + i * 11 + 8, y + 48, x + i * 11, y + 66);
    c.stroke();
  }
}

function seahorse(c, x, y, twin) {
  const body = twin ? '#ff6fb5' : '#ffc53d';
  const dark = twin ? '#c93a7d' : '#d98e04';
  c.strokeStyle = body;
  c.lineWidth = 17;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x + 8, y - 44);
  c.bezierCurveTo(x - 20, y - 20, x + 22, y + 2, x + 2, y + 28);
  c.bezierCurveTo(x - 14, y + 48, x + 18, y + 56, x + 20, y + 40);
  c.stroke();
  circle(c, x + 12, y - 50, 14, body);
  rect(c, x + 20, y - 56, 24, 9, body);
  circle(c, x + 14, y - 54, 3, '#33240a');
  for (let i = 0; i < 5; i++) tri(c, x - 8 + i * 2, y - 38 + i * 16, x - 24, y - 30 + i * 16, x - 4, y - 24 + i * 16, dark);
  ellipse(c, x + 16, y - 6, 15, 8, dark, -0.7);
  circle(c, x + 2, y + 12, 6, '#fff3d6');
}

function octopus(c, x, y, twin) {
  c.strokeStyle = '#9b5de5';
  c.lineWidth = 13;
  c.lineCap = 'round';
  for (let i = -3; i <= 3; i++) {
    c.beginPath();
    c.moveTo(x + i * 15, y + 34);
    c.quadraticCurveTo(x + i * 20, y + 58, x + i * 15 + (i % 2 ? 12 : -12), y + 66);
    c.stroke();
  }
  ellipse(c, x, y, 52, 46, '#9b5de5');
  ellipse(c, x, y + 22, 44, 26, '#b983f2');
  for (const [dx, dy] of [[-30, -22], [24, -30], [36, 2], [-38, 6]]) circle(c, x + dx, y + dy, 7, '#7c3aed');
  circle(c, x - 17, y + 2, 6, '#241133');
  circle(c, x + 17, y + 2, 6, '#241133');
  circle(c, x - 15, y, 2, '#ffffff');
  circle(c, x + 19, y, 2, '#ffffff');
  c.strokeStyle = '#241133';
  c.lineWidth = 3;
  c.beginPath();
  c.arc(x, y + 14, 11, 0.15 * Math.PI, 0.85 * Math.PI);
  c.stroke();
  circle(c, x - 32, y + 14, 7, '#ffb3c6');
  circle(c, x + 32, y + 14, 7, '#ffb3c6');
  if (twin) {
    tri(c, x, y - 92, x - 22, y - 42, x + 22, y - 42, '#ffd23f');
    tri(c, x, y - 92, x - 10, y - 42, x + 4, y - 42, '#ff5d8f');
    circle(c, x, y - 94, 8, '#ff5d8f');
  } else {
    ellipse(c, x, y - 44, 26, 9, '#5ec8ff');
    circle(c, x, y - 52, 11, '#5ec8ff');
    star(c, x, y - 52, 6, '#fff3d6');
  }
}

function crab(c, x, y, twin) {
  c.strokeStyle = '#e4572e';
  c.lineWidth = 6;
  c.lineCap = 'round';
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      c.beginPath();
      c.moveTo(x + s * 26, y + 8 + i * 5);
      c.lineTo(x + s * (48 + i * 5), y + 20 + i * 7);
      c.stroke();
    }
  }
  ellipse(c, x, y, 36, 24, '#f0653a');
  ellipse(c, x, y + 6, 27, 15, '#ff8c5a');
  line(c, x - 12, y - 18, x - 14, y - 32, '#e4572e', 5);
  line(c, x + 12, y - 18, x + 14, y - 32, '#e4572e', 5);
  circle(c, x - 14, y - 35, 7, '#ffffff');
  circle(c, x + 14, y - 35, 7, '#ffffff');
  circle(c, x - 14, y - 35, 3, '#33150a');
  circle(c, x + 14, y - 35, 3, '#33150a');
  circle(c, x - 46, y - 18, 17, '#f0653a');
  tri(c, x - 58, y - 30, x - 38, y - 34, x - 46, y - 16, '#c7431f');
  if (twin) {
    circle(c, x + 48, y - 34, 18, '#f0653a');
    star(c, x + 48, y - 34, 11, '#ffd23f');
  } else {
    circle(c, x + 46, y - 18, 17, '#f0653a');
    tri(c, x + 58, y - 30, x + 38, y - 34, x + 46, y - 16, '#c7431f');
  }
}

export function paintCoralReef(c, twin) {
  sky(c, '#0b5e8f', '#37b6c9');
  c.fillStyle = 'rgba(255,255,210,0.14)';
  for (const x of [70, 210, 360, 500]) poly(c, [[x, 0], [x + 54, 0], [x + 110, H], [x + 6, H]], 'rgba(255,255,210,0.13)');
  sparkleField(c, 41, 42, 'rgba(255,255,255,0.5)', 380);
  ellipse(c, 300, 486, 360, 72, '#f2d492');
  ellipse(c, 90, 470, 190, 52, '#e8c87e');
  ellipse(c, 520, 474, 200, 56, '#e8c87e');
  for (const [x, y, r] of [[52, 432, 30], [548, 438, 34], [238, 446, 22], [420, 452, 26]]) {
    ellipse(c, x, y, r, r * 0.55, '#7d8a99');
    ellipse(c, x - r * 0.25, y - r * 0.22, r * 0.55, r * 0.3, '#9fb0c0');
  }
  seaweed(c, 28, 446, 150, '#1d9e75');
  seaweed(c, 574, 450, 168, '#178a63');
  seaweed(c, 196, 452, 96, '#22b573');
  seaweed(c, 452, 454, 84, '#1d9e75');
  coralBranch(c, 62, 438, 1.05, twin ? '#4cc9f0' : '#ff7bac');
  coralBranch(c, 540, 444, 0.9, '#ff9e5e');
  coralBranch(c, 356, 452, 0.62, '#c77dff');
  for (const [x, y, col] of [[128, 438, '#ff5d8f'], [486, 446, '#ffd23f'], [262, 450, '#ff8fab']]) {
    for (let i = 0; i < 7; i++) circle(c, x + (i - 3) * 11, y - Math.abs(i - 3) * -4 - (i % 2) * 8, 9, col);
  }
  jellyfish(c, 92, 96, twin);
  turtle(c, 212, 128, twin);
  fish(c, 438, 104, 1.25, twin ? '#9b5de5' : '#ff9e2c', twin ? '#6d28c9' : '#e4572e', -1);
  fish(c, 512, 164, 0.8, '#ffd23f', '#f59e0b', -1);
  fish(c, 118, 238, 0.85, '#4cc9f0', '#1d7fb8', 1);
  fish(c, 330, 262, 0.7, '#ff8fab', '#d94f7a', 1);
  // little submarine with a flag that changes
  ellipse(c, 352, 178, 52, 26, '#ffd23f');
  ellipse(c, 352, 186, 52, 18, '#f5b81d');
  roundRect(c, 330, 140, 40, 20, 8, '#f5b81d');
  line(c, 352, 140, 352, 118, '#8a6d2f', 5);
  if (twin) tri(c, 352, 118, 352, 136, 380, 127, '#ff5d8f');
  else tri(c, 352, 118, 352, 136, 380, 127, '#2ec4b6');
  for (const dx of [-30, -6, 18]) {
    circle(c, 352 + dx, 176, 10, '#bfefff');
    ring(c, 352 + dx, 176, 10, '#8a6d2f', 3.4);
  }
  circle(c, 398, 184, 7, '#fff3d6');
  // fish school: one fish vanishes in the twin
  const school = [[262, 66], [296, 52], [330, 68], [282, 92], [318, 94]];
  school.forEach(([x, y], i) => {
    if (twin && i === 2) return;
    fish(c, x, y, 0.42, '#bfefff', '#5ec8ff', 1);
  });
  seahorse(c, 524, 252, twin);
  // bubble column: twin bubbles form a heart
  const bubbles = [[252, 300, 7], [262, 268, 9], [250, 234, 6], [264, 204, 10], [254, 172, 7]];
  for (const [x, y, r] of bubbles) {
    ring(c, x, y, r, 'rgba(255,255,255,0.85)', 2.6);
    circle(c, x - r * 0.35, y - r * 0.35, r * 0.28, 'rgba(255,255,255,0.9)');
  }
  if (twin) heart(c, 258, 138, 13, 'rgba(255,150,190,0.95)');
  else { ring(c, 258, 138, 11, 'rgba(255,255,255,0.85)', 2.6); circle(c, 254, 134, 3, '#ffffff'); }
  // treasure chest: open with gold vs shut with a lock
  roundRect(c, 262, 398, 84, 46, 8, '#8a5a2b');
  rect(c, 262, 414, 84, 8, '#6d421d');
  rect(c, 296, 398, 16, 46, '#5b3a1e');
  if (twin) {
    poly(c, [[262, 400], [346, 400], [330, 366], [278, 366]], '#a06a33');
    for (const [x, y] of [[284, 392], [304, 384], [324, 392], [294, 398], [314, 398]]) circle(c, x, y, 9, '#ffd23f');
    star(c, 304, 376, 9, '#fff3d6');
  } else {
    poly(c, [[262, 400], [346, 400], [338, 376], [270, 376]], '#a06a33');
    roundRect(c, 292, 402, 24, 24, 5, '#ffd23f');
    circle(c, 304, 412, 4.4, '#7c4a12');
  }
  octopus(c, 468, 356, twin);
  crab(c, 118, 392, twin);
  star(c, 206, 428, 24, twin ? '#2ec4b6' : '#ff9e2c', 0.3);
  circle(c, 206, 428, 5, '#fff3d6');
  // shell with (or without) a pearl
  c.fillStyle = '#ffb3c6';
  c.beginPath();
  c.arc(392, 436, 24, Math.PI, 0);
  c.closePath();
  c.fill();
  for (let i = -2; i <= 2; i++) line(c, 392, 436, 392 + i * 10, 414 + Math.abs(i) * 4, '#e56b9a', 3);
  if (twin) { circle(c, 392, 424, 10, '#ffffff'); circle(c, 388, 420, 3.4, '#ffe9f4'); }
  else circle(c, 392, 428, 6, '#e56b9a');
  // anchor with a ribbon in the twin
  c.strokeStyle = '#5b6b7c';
  c.lineWidth = 8;
  c.lineCap = 'round';
  c.beginPath(); c.moveTo(552, 356); c.lineTo(552, 424); c.stroke();
  c.beginPath(); c.moveTo(528, 374); c.lineTo(576, 374); c.stroke();
  c.beginPath(); c.arc(552, 402, 30, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
  ring(c, 552, 346, 11, '#5b6b7c', 6);
  if (twin) {
    tri(c, 552, 360, 528, 346, 530, 372, '#ff5d8f');
    tri(c, 552, 360, 576, 346, 574, 372, '#ff5d8f');
    circle(c, 552, 360, 7, '#d94f7a');
  }
}

function marketStall(c, x, y, w, awningA, awningB, body) {
  rect(c, x, y, w, 118, body);
  rect(c, x - 6, y + 62, w + 12, 14, '#7c4a21');
  for (let i = 0; i < 6; i++) {
    poly(c, [
      [x - 10 + i * ((w + 20) / 6), y - 34],
      [x - 10 + (i + 1) * ((w + 20) / 6), y - 34],
      [x - 4 + (i + 1) * ((w + 20) / 6), y + 2],
      [x - 4 + i * ((w + 20) / 6), y + 2],
    ], i % 2 ? awningA : awningB);
  }
  rect(c, x + 8, y + 14, 7, 104, '#5b3a1e');
  rect(c, x + w - 15, y + 14, 7, 104, '#5b3a1e');
}

export function paintNightMarket(c, twin) {
  sky(c, '#141b3d', '#3b2a63');
  sparkleField(c, 97, 70, '#ffeeb8', 210);
  moon(c, 528, 70, 34, '#ffe9a8', '#232a52');
  if (twin) star(c, 486, 52, 13, '#ffd23f');
  else star(c, 486, 52, 8, '#cfd8ff');
  poly(c, [[0, 300], [90, 238], [190, 300]], '#1d2447');
  poly(c, [[150, 300], [300, 222], [450, 300]], '#232c55');
  poly(c, [[400, 300], [510, 240], [600, 300]], '#1d2447');
  rect(c, 0, 398, W, 62, '#2a2140');
  ellipse(c, 300, 452, 330, 34, '#372b52');
  // clock tower behind the stalls
  rect(c, 276, 108, 48, 196, '#4a3a6b');
  tri(c, 300, 62, 262, 112, 338, 112, '#2b2145');
  circle(c, 300, 142, 24, '#fff3d6');
  ring(c, 300, 142, 24, '#2b2145', 4);
  line(c, 300, 142, 300, 126, '#2b2145', 4);
  if (twin) line(c, 300, 142, 286, 152, '#c0392b', 4);
  else line(c, 300, 142, 314, 150, '#2b2145', 4);
  circle(c, 300, 142, 3.6, '#2b2145');
  windowGlowSafe(c, 288, 196, 24, 34);
  windowGlowSafe(c, 288, 250, 24, 34);
  // lantern strings
  bunting(c, 6, 66, 300, 44, 34, ['#ff5d8f', '#ffd23f', '#2ec4b6', '#ff9e2c'], 10);
  bunting(c, 300, 44, 594, 70, 34, ['#2ec4b6', '#ff9e2c', '#ff5d8f', '#ffd23f'], 10);
  lantern(c, 70, 128, 1, '#ff5d8f');
  lantern(c, 168, 112, 1.1, twin ? '#2ec4b6' : '#ffd23f');
  lantern(c, 424, 112, 1.1, '#ff9e2c');
  lantern(c, 512, 140, 0.95, twin ? '#ff5d8f' : '#c77dff');
  lantern(c, 300, 92, 0.9, '#ff8fab');
  // left food stall
  marketStall(c, 26, 252, 168, twin ? '#2ec4b6' : '#e4572e', '#fff3d6', '#5b3a5e');
  signBoard(c, 52, 262, 116, 30, '#7c2d12', twin ? 'DUMPLINGS' : 'NOODLES', '#ffe9a8', 17);
  person(c, 110, 408, 0.92, '#2ec4b6', twin ? '#ffd23f' : '#e4572e');
  // steaming pot
  ellipse(c, 66, 330, 30, 12, '#94a3b8');
  roundRect(c, 38, 328, 56, 34, 8, '#64748b');
  c.strokeStyle = 'rgba(255,255,255,0.85)';
  c.lineWidth = 4;
  c.lineCap = 'round';
  for (const dx of [-14, 2, 18]) {
    c.beginPath();
    c.moveTo(66 + dx, 318);
    c.bezierCurveTo(58 + dx, 300, 76 + dx, 292, 66 + dx, 274);
    c.stroke();
  }
  if (twin) heart(c, 68, 292, 11, '#ffb3c6');
  // right fruit stall
  marketStall(c, 406, 252, 168, '#7c3aed', '#ffe9f4', '#46315e');
  signBoard(c, 432, 262, 116, 30, '#3b2a63', 'FRUIT', '#ffe9a8', 18);
  person(c, 522, 368, 0.92, '#ff9e2c', '#7c3aed');
  // fruit crates: apples become oranges in the twin
  for (const cx of [436, 492]) {
    roundRect(c, cx, 356, 52, 34, 5, '#8a5a2b');
    for (let i = 0; i < 4; i++) {
      circle(c, cx + 10 + i * 12, 354, 8, twin ? '#ff9e2c' : '#e63946');
      ellipse(c, cx + 13 + i * 12, 346, 5, 3, '#2e9e5b', -0.5);
    }
  }
  // centre balloon seller
  person(c, 252, 402, 1.05, '#ff5d8f', '#ffd23f');
  line(c, 262, 344, 300, 268, '#e5e7eb', 2.4);
  line(c, 262, 344, 330, 282, '#e5e7eb', 2.4);
  line(c, 262, 344, 272, 282, '#e5e7eb', 2.4);
  ellipse(c, 300, 244, 24, 30, '#ff5d8f');
  ellipse(c, 334, 262, 21, 26, '#2ec4b6');
  ellipse(c, 270, 262, 20, 25, '#ffd23f');
  if (twin) heart(c, 304, 206, 17, '#c77dff');
  else ellipse(c, 304, 208, 19, 24, '#c77dff');
  // shoppers + cat + bicycle
  person(c, 176, 424, 0.95, '#4cc9f0', null);
  person(c, 368, 426, 0.9, '#ffd23f', '#e4572e');
  cat(c, 330, 428, 0.95, '#f4a261', twin ? '#5b3a1e' : null);
  ring(c, 96, 430, 21, '#cbd5e1', 4);
  ring(c, 152, 430, 21, '#cbd5e1', 4);
  line(c, 96, 430, 122, 402, '#e4572e', 5);
  line(c, 122, 402, 152, 430, '#e4572e', 5);
  line(c, 122, 402, 116, 430, '#e4572e', 5);
  line(c, 142, 398, 152, 430, '#94a3b8', 4);
  if (twin) {
    flower(c, 148, 402, 0.9, '#ff5d8f');
    flower(c, 160, 406, 0.8, '#ffd23f');
    flower(c, 138, 408, 0.75, '#c77dff');
  } else {
    circle(c, 146, 396, 7, '#ffd23f');
    ring(c, 146, 396, 7, '#b45309', 2.6);
  }
  // paper fans on a string over the lane
  for (let i = 0; i < 5; i++) {
    const x = 216 + i * 42;
    const y = 176 + Math.sin(i * 1.2) * 8;
    c.fillStyle = ['#ff8fab', '#ffd23f', '#2ec4b6', '#ff9e2c', '#c77dff'][i];
    c.beginPath();
    c.moveTo(x, y + 22);
    c.arc(x, y + 22, 20, Math.PI * 1.08, Math.PI * 1.92);
    c.closePath();
    c.fill();
    if (twin && i === 2) star(c, x, y + 8, 8, '#ffffff');
  }
  cloud(c, 120, 52, 0.8, 'rgba(70,80,140,0.8)');
  cloud(c, 420, 40, 0.65, 'rgba(70,80,140,0.7)');
}

function windowGlowSafe(c, x, y, w, h) {
  roundRect(c, x - 3, y - 3, w + 6, h + 6, 5, '#2b2145');
  rect(c, x, y, w, h, '#ffe9a8');
  line(c, x + w / 2, y, x + w / 2, y + h, '#2b2145', 3);
}
