// paint-kit.js — shared canvas helpers for every Twin Worlds scene.
// One job: small, named drawing primitives + a seeded RNG, so each scene
// painter reads like a list of things in the picture, not path arithmetic.

export const W = 600;
export const H = 460;

export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function sky(c, top, bottom) {
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
}

export function circle(c, x, y, r, fill) {
  c.fillStyle = fill;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fill();
}

export function ring(c, x, y, r, stroke, width = 4) {
  c.strokeStyle = stroke;
  c.lineWidth = width;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.stroke();
}

export function ellipse(c, x, y, rx, ry, fill, rot = 0) {
  c.fillStyle = fill;
  c.beginPath();
  c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  c.fill();
}

export function rect(c, x, y, w, h, fill) {
  c.fillStyle = fill;
  c.fillRect(x, y, w, h);
}

export function roundRect(c, x, y, w, h, r, fill) {
  c.fillStyle = fill;
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fill();
}

export function tri(c, x1, y1, x2, y2, x3, y3, fill) {
  c.fillStyle = fill;
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x2, y2);
  c.lineTo(x3, y3);
  c.closePath();
  c.fill();
}

export function line(c, x1, y1, x2, y2, stroke, width = 3) {
  c.strokeStyle = stroke;
  c.lineWidth = width;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x2, y2);
  c.stroke();
}

export function poly(c, pts, fill) {
  c.fillStyle = fill;
  c.beginPath();
  c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath();
  c.fill();
}

export function star(c, x, y, r, fill, rot = -Math.PI / 2) {
  c.fillStyle = fill;
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = rot + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
  }
  c.closePath();
  c.fill();
}

export function heart(c, x, y, s, fill) {
  c.fillStyle = fill;
  c.beginPath();
  c.moveTo(x, y + s * 0.9);
  c.bezierCurveTo(x - s * 1.4, y, x - s * 0.7, y - s * 1.1, x, y - s * 0.35);
  c.bezierCurveTo(x + s * 0.7, y - s * 1.1, x + s * 1.4, y, x, y + s * 0.9);
  c.fill();
}

export function cloud(c, x, y, s, fill = '#ffffff') {
  ellipse(c, x, y, 34 * s, 15 * s, fill);
  ellipse(c, x - 24 * s, y + 5 * s, 24 * s, 12 * s, fill);
  ellipse(c, x + 26 * s, y + 5 * s, 26 * s, 13 * s, fill);
  ellipse(c, x + 2 * s, y - 10 * s, 24 * s, 14 * s, fill);
}

export function sunFace(c, x, y, r, fill, cheek) {
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    line(c, x + Math.cos(a) * (r + 4), y + Math.sin(a) * (r + 4),
      x + Math.cos(a) * (r + 16), y + Math.sin(a) * (r + 16), fill, 5);
  }
  circle(c, x, y, r, fill);
  circle(c, x - r * 0.35, y - r * 0.1, 3.4, '#7c4a12');
  circle(c, x + r * 0.35, y - r * 0.1, 3.4, '#7c4a12');
  c.strokeStyle = '#7c4a12';
  c.lineWidth = 3;
  c.beginPath();
  c.arc(x, y + r * 0.08, r * 0.42, 0.15 * Math.PI, 0.85 * Math.PI);
  c.stroke();
  if (cheek) {
    circle(c, x - r * 0.58, y + r * 0.28, r * 0.18, cheek);
    circle(c, x + r * 0.58, y + r * 0.28, r * 0.18, cheek);
  }
}

export function moon(c, x, y, r, fill, bite) {
  circle(c, x, y, r, fill);
  circle(c, x + r * 0.45, y - r * 0.25, r * 0.82, bite);
  circle(c, x - r * 0.35, y + r * 0.1, 3, '#8a6d2f');
  c.strokeStyle = '#8a6d2f';
  c.lineWidth = 2.6;
  c.beginPath();
  c.arc(x - r * 0.3, y + r * 0.3, r * 0.3, 0.2 * Math.PI, 0.8 * Math.PI);
  c.stroke();
}

export function pineTree(c, x, y, s, green = '#1f7a4d', trunk = '#7a4a21') {
  rect(c, x - 4 * s, y - 16 * s, 8 * s, 18 * s, trunk);
  tri(c, x, y - 92 * s, x - 30 * s, y - 34 * s, x + 30 * s, y - 34 * s, green);
  tri(c, x, y - 70 * s, x - 36 * s, y - 12 * s, x + 36 * s, y - 12 * s, green);
}

export function roundTree(c, x, y, s, leaf = '#2e9e5b', fruit = null) {
  rect(c, x - 5 * s, y - 34 * s, 10 * s, 36 * s, '#7a4a21');
  circle(c, x, y - 62 * s, 34 * s, leaf);
  circle(c, x - 28 * s, y - 42 * s, 24 * s, leaf);
  circle(c, x + 28 * s, y - 42 * s, 24 * s, leaf);
  if (fruit) {
    const pts = [[-18, -70], [8, -84], [24, -52], [-30, -44], [2, -50]];
    for (const [dx, dy] of pts) circle(c, x + dx * s, y + dy * s, 5 * s, fruit);
  }
}

export function flower(c, x, y, s, petal, center = '#ffd23f') {
  line(c, x, y, x, y - 14 * s, '#2e7d46', 3 * s);
  for (let i = 0; i < 5; i++) {
    const a = (i * Math.PI * 2) / 5 - Math.PI / 2;
    circle(c, x + Math.cos(a) * 7 * s, y - 18 * s + Math.sin(a) * 7 * s, 6 * s, petal);
  }
  circle(c, x, y - 18 * s, 4.6 * s, center);
}

export function grassTufts(c, seed, y0, y1, color, n = 46) {
  const rnd = seeded(seed);
  c.strokeStyle = color;
  c.lineWidth = 2.4;
  c.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const x = 8 + rnd() * (W - 16);
    const y = y0 + rnd() * (y1 - y0);
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x - 4, y - 10 - rnd() * 6);
    c.moveTo(x + 3, y);
    c.lineTo(x + 6, y - 9 - rnd() * 7);
    c.stroke();
  }
}

export function sparkleField(c, seed, n, color, yMax = 300) {
  const rnd = seeded(seed);
  for (let i = 0; i < n; i++) {
    const x = 10 + rnd() * (W - 20);
    const y = 10 + rnd() * yMax;
    const r = 1.6 + rnd() * 2.6;
    circle(c, x, y, r, color);
  }
}

export function bird(c, x, y, s, body, wing) {
  ellipse(c, x, y, 17 * s, 12 * s, body, -0.15);
  circle(c, x + 15 * s, y - 8 * s, 9 * s, body);
  tri(c, x + 23 * s, y - 8 * s, x + 34 * s, y - 4 * s, x + 23 * s, y - 1 * s, '#f59e0b');
  circle(c, x + 17 * s, y - 10 * s, 2.2 * s, '#1f2937');
  ellipse(c, x - 2 * s, y - 1 * s, 11 * s, 7 * s, wing, -0.5);
  poly(c, [[x - 15 * s, y], [x - 30 * s, y - 9 * s], [x - 27 * s, y + 5 * s]], wing);
}

export function fish(c, x, y, s, body, fin, flip = 1) {
  ellipse(c, x, y, 24 * s, 13 * s, body);
  poly(c, [
    [x - flip * 20 * s, y],
    [x - flip * 38 * s, y - 14 * s],
    [x - flip * 38 * s, y + 14 * s],
  ], fin);
  poly(c, [[x, y - 10 * s], [x + flip * 8 * s, y - 22 * s], [x + flip * 14 * s, y - 8 * s]], fin);
  circle(c, x + flip * 13 * s, y - 3 * s, 3 * s, '#102a43');
  c.strokeStyle = fin;
  c.lineWidth = 2.6 * s;
  c.beginPath();
  c.arc(x + flip * 4 * s, y, 10 * s, -1.1, 1.1);
  c.stroke();
}

export function lantern(c, x, y, s, body, glow = '#ffe9a8') {
  line(c, x, y - 26 * s, x, y - 12 * s, '#374151', 2.4 * s);
  ellipse(c, x, y, 15 * s, 18 * s, body);
  ellipse(c, x, y, 8 * s, 13 * s, glow);
  rect(c, x - 7 * s, y - 20 * s, 14 * s, 5 * s, '#7c2d12');
  rect(c, x - 7 * s, y + 15 * s, 14 * s, 5 * s, '#7c2d12');
  line(c, x, y + 20 * s, x, y + 30 * s, '#b45309', 2.4 * s);
}

export function lampPost(c, x, y, s, lit = '#ffd873') {
  rect(c, x - 3 * s, y - 92 * s, 6 * s, 92 * s, '#334155');
  rect(c, x - 11 * s, y - 4 * s, 22 * s, 6 * s, '#334155');
  circle(c, x, y - 104 * s, 15 * s, lit);
  ring(c, x, y - 104 * s, 15 * s, '#334155', 3 * s);
  tri(c, x, y - 132 * s, x - 20 * s, y - 116 * s, x + 20 * s, y - 116 * s, '#334155');
}

export function person(c, x, y, s, coat, hat, skin = '#f2c49b') {
  line(c, x, y - 34 * s, x - 9 * s, y, '#334155', 6 * s);
  line(c, x, y - 34 * s, x + 9 * s, y, '#334155', 6 * s);
  roundRect(c, x - 12 * s, y - 66 * s, 24 * s, 36 * s, 9 * s, coat);
  circle(c, x, y - 76 * s, 11 * s, skin);
  if (hat) {
    ellipse(c, x, y - 84 * s, 16 * s, 5 * s, hat);
    roundRect(c, x - 10 * s, y - 98 * s, 20 * s, 15 * s, 5 * s, hat);
  }
  circle(c, x - 4 * s, y - 77 * s, 1.7 * s, '#1f2937');
  circle(c, x + 4 * s, y - 77 * s, 1.7 * s, '#1f2937');
}

export function cat(c, x, y, s, fur, patch = null) {
  ellipse(c, x, y, 20 * s, 13 * s, fur);
  circle(c, x + 18 * s, y - 12 * s, 12 * s, fur);
  tri(c, x + 9 * s, y - 20 * s, x + 13 * s, y - 32 * s, x + 18 * s, y - 21 * s, fur);
  tri(c, x + 20 * s, y - 22 * s, x + 27 * s, y - 32 * s, x + 29 * s, y - 19 * s, fur);
  if (patch) circle(c, x - 4 * s, y - 4 * s, 8 * s, patch);
  c.strokeStyle = fur;
  c.lineWidth = 6 * s;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x - 18 * s, y - 2 * s);
  c.quadraticCurveTo(x - 34 * s, y - 18 * s, x - 26 * s, y - 30 * s);
  c.stroke();
  circle(c, x + 14 * s, y - 13 * s, 2 * s, '#111827');
  circle(c, x + 23 * s, y - 13 * s, 2 * s, '#111827');
}

export function bunting(c, x1, y1, x2, y2, sag, colors, n = 9) {
  c.strokeStyle = 'rgba(31,41,55,0.75)';
  c.lineWidth = 2.4;
  c.beginPath();
  c.moveTo(x1, y1);
  c.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  c.stroke();
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    tri(c, x - 10, y, x + 10, y, x, y + 20, colors[i % colors.length]);
  }
}

export function windowGlow(c, x, y, w, h, fill = '#ffe9a8', frame = '#5b3a1e') {
  roundRect(c, x - 3, y - 3, w + 6, h + 6, 5, frame);
  rect(c, x, y, w, h, fill);
  line(c, x + w / 2, y, x + w / 2, y + h, frame, 3);
  line(c, x, y + h / 2, x + w, y + h / 2, frame, 3);
}

export function signBoard(c, x, y, w, h, fill, text, ink = '#fff7ed', size = 17) {
  roundRect(c, x, y, w, h, 8, fill);
  c.fillStyle = ink;
  c.font = `800 ${size}px system-ui, sans-serif`;
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillText(text, x + w / 2, y + h / 2 + 1);
}
