// input.js — mouse / wheel / keyboard translated into game actions.
// One job: input abstraction. The state machine in main.js never sees raw events.
import { W, H } from './paint-kit.js';

export function panelPoint(event, panelEl) {
  const r = panelEl.getBoundingClientRect();
  return {
    x: ((event.clientX - r.left) / r.width) * W,
    y: ((event.clientY - r.top) / r.height) * H,
    px: event.clientX,
    py: event.clientY,
  };
}

export function attachInput({ panels, onMark, onLens, onZoom, onKey }) {
  panels.forEach((panelEl, side) => {
    panelEl.addEventListener('pointermove', (e) => {
      onLens(side, panelPoint(e, panelEl));
    });
    panelEl.addEventListener('pointerdown', (e) => {
      onMark(side, panelPoint(e, panelEl));
    });
    panelEl.addEventListener('pointerleave', () => onLens(side, null));
    panelEl.addEventListener('wheel', (e) => {
      e.preventDefault();
      onZoom(e.deltaY < 0 ? 1.18 : 1 / 1.18, side, panelPoint(e, panelEl));
    }, { passive: false });
  });

  window.addEventListener('keydown', (e) => {
    const k = e.key;
    if (k === 'Tab') { e.preventDefault(); onKey('switch-panel'); return; }
    if (k.startsWith('Arrow')) { e.preventDefault(); onKey('lens-' + k.slice(5).toLowerCase()); return; }
    if (k === 'Enter' || k === ' ') { e.preventDefault(); onKey('mark-lens'); return; }
    const map = {
      h: 'hint', H: 'hint',
      p: 'pause', P: 'pause',
      r: 'restart', R: 'restart',
      m: 'sound', M: 'sound',
      n: 'next', N: 'next',
    };
    if (map[k]) { onKey(map[k]); return; }
    if (/^[1-8]$/.test(k)) onKey('scene-' + (Number(k) - 1));
  });
}

export const clampLens = (p) => ({
  x: Math.max(0, Math.min(W, p.x)),
  y: Math.max(0, Math.min(H, p.y)),
});
