/* Pocket Atlas — input abstraction: raw mouse / wheel / keys become game
   ACTIONS (mark, move-lens, zoom, hint, pause...) so main.js never reads
   raw events. The lens is the shared pointer for mouse and keyboard. */
(function () {
  'use strict';

  function attach(opts) {
    var lens = opts.lens;              // {panel, x, y, zoom, visible, keyboard}
    var panels = opts.panels;           // [canvasA, canvasB]
    var W = window.PA.kit.W, H = window.PA.kit.H;

    function toScene(canvas, ev) {
      var r = canvas.getBoundingClientRect();
      return {
        x: (ev.clientX - r.left) / r.width * W,
        y: (ev.clientY - r.top) / r.height * H
      };
    }

    panels.forEach(function (canvas, idx) {
      canvas.addEventListener('mousemove', function (ev) {
        var p = toScene(canvas, ev);
        lens.panel = idx; lens.x = p.x; lens.y = p.y;
        lens.visible = true; lens.keyboard = false;
      });
      canvas.addEventListener('mouseleave', function () {
        if (!lens.keyboard) lens.visible = false;
      });
      canvas.addEventListener('click', function (ev) {
        var p = toScene(canvas, ev);
        lens.panel = idx; lens.x = p.x; lens.y = p.y; lens.visible = true;
        opts.onAction('mark', { panel: idx, x: p.x, y: p.y });
      });
      canvas.addEventListener('wheel', function (ev) {
        ev.preventDefault();
        var step = ev.deltaY < 0 ? 0.25 : -0.25;
        lens.zoom = Math.max(1.3, Math.min(3.4, lens.zoom + step));
        lens.visible = true;
        opts.onAction('zoom', { zoom: lens.zoom });
      }, { passive: false });
      canvas.addEventListener('touchstart', function (ev) {
        var t = ev.touches[0];
        var p = toScene(canvas, t);
        lens.panel = idx; lens.x = p.x; lens.y = p.y; lens.visible = true;
        opts.onAction('mark', { panel: idx, x: p.x, y: p.y });
      }, { passive: true });
    });

    var KEY_ACTIONS = {
      h: 'hint', H: 'hint',
      p: 'pause', P: 'pause',
      r: 'restart', R: 'restart',
      m: 'sound', M: 'sound',
      Enter: 'mark-keyboard', ' ': 'mark-keyboard',
      Tab: 'switch-panel'
    };
    document.addEventListener('keydown', function (ev) {
      var step = ev.shiftKey ? 26 : 13;
      var moved = true;
      if (ev.key === 'ArrowLeft') lens.x -= step;
      else if (ev.key === 'ArrowRight') lens.x += step;
      else if (ev.key === 'ArrowUp') lens.y -= step;
      else if (ev.key === 'ArrowDown') lens.y += step;
      else moved = false;
      if (moved) {
        ev.preventDefault();
        lens.x = Math.max(0, Math.min(W, lens.x));
        lens.y = Math.max(0, Math.min(H, lens.y));
        lens.visible = true; lens.keyboard = true;
        opts.onAction('move-lens', { x: lens.x, y: lens.y });
        return;
      }
      if (/^[1-7]$/.test(ev.key)) {
        opts.onAction('scene', { index: Number(ev.key) - 1 });
        return;
      }
      if (ev.key === '+' || ev.key === '=') { lens.zoom = Math.min(3.4, lens.zoom + 0.25); lens.visible = true; return; }
      if (ev.key === '-' || ev.key === '_') { lens.zoom = Math.max(1.3, lens.zoom - 0.25); lens.visible = true; return; }
      var action = KEY_ACTIONS[ev.key];
      if (action) {
        if (ev.key === 'Tab' || ev.key === ' ') ev.preventDefault();
        opts.onAction(action, {});
      }
    });
  }

  window.PA.input = { attach: attach };
})();
