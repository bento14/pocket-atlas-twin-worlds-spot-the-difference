# Pocket Atlas — Twin Worlds

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/bento14/pocket-atlas-twin-worlds-spot-the-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/bento14/pocket-atlas-twin-worlds-spot-the-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

Entered in the [make.fun spot-the-difference bounty](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400).

A complete, original spot-the-difference game: seven tiny code-painted
worlds, each shown twice side by side (ORIGINAL vs THE TWIN) with sneaky
little changes hidden between them. **86 differences** in total, on a
difficulty ladder from Warm-up to Grand Finale.

## Worlds

1. **Sunrise Farmyard** (Warm-up, 10) — barn, windmill, a bell-less cow.
2. **Rainy Bookshop Corner** (Tricky, 12) — awning, lamppost, window cat.
3. **Balloon Festival** (Sneaky, 12) — balloons, bunting, festival crowd.
4. **Snowy Ski Lodge** (Expert, 12) — snowman, ski lift, a visiting fox.
5. **Vintage Train Station** (Master, 13) — the Maplewood express.
6. **Rooftop Cat Garden** (Grand Master, 13) — cats, laundry, string lights.
7. **Wizard's Observatory** (Grand Finale, 14) — telescope, potions, an owl.

## How to play

- Click a difference on **either** picture. Found differences get numbered
  red rings on both panels; the HUD always shows **FOUND x/y**, a big
  **REMAIN** counter and progress pips.
- Wrong clicks cost 5 seconds and break your combo streak. Finds score
  100 × combo multiplier (up to ×5); finishing fast earns a time bonus.
- **Hint** (H) rings one hiding difference for −50 points.
- **Zoom lens**: a real magnifier follows your mouse; scroll to zoom
  ×1.3–×3.4. Keyboard: arrows move the lens, Enter marks, Tab switches
  panel, H hint, P pause, R restart, M sound, 1–7 jump between worlds.
- Win a world for a star rating (time left, misses, hints); run out of
  time and blue dashed rings reveal what hid from you.
- Sound is synthesized live with WebAudio — no audio files. All art is
  painted in code on canvas — no image files. The game runs fully offline.

First load starts in the farmyard with four tutorial finds already circled,
so the goal is obvious at a glance. Screenshot/demo presets:
`?scene=balloon&found=6&hint=1&lens=486,300,1&zoom=2.2&time=168`.

## Run it

- Play: open `game/index.html` in desktop Chrome, or `node serve.ts` and
  visit http://localhost:18097/.
- Build the submission output: `node main.ts` (Node 22) copies `game/` and
  `screenshots/` to `/output` (override with `MAKEFUN_OUTPUT_DIR`) and
  writes `dossier.json` via `vendor/makefun-game.ts`.

## Source layout (one clear job per file)

- `game/index.html` / `game/style.css` — page structure and HUD styling.
- `game/src/paint-kit.js` — shared canvas helpers + seeded RNG.
- `game/src/scenes-farm-bookshop.js` — painters for worlds 1–2.
- `game/src/scenes-balloon-snow.js` — painters for worlds 3–4.
- `game/src/scenes-train-rooftop.js` — painters for worlds 5–6.
- `game/src/scenes-observatory.js` — painter for world 7.
- `game/src/scenes.js` — scene catalogue: diffs, labels, difficulty, times.
- `game/src/sound.js` — WebAudio synth SFX.
- `game/src/input.js` — mouse/wheel/keyboard → game actions.
- `game/src/main.js` — state machine, HUD, markers, lens, scoring, presets.
- `main.ts` — dossier/output builder. `serve.ts` — local static server.
- `vendor/makefun-game.ts` — kit library, copied unchanged. MIT `LICENSE`.
