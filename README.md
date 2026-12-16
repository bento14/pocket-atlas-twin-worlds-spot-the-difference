# Pocket Atlas — Twin Worlds: Grand Tour

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/bento14/pocket-atlas-twin-worlds-spot-the-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/bento14/pocket-atlas-twin-worlds-spot-the-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

Entered in the [make.fun spot-the-difference bounty](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400).

A complete, original spot-the-difference game: **eight tiny code-painted
worlds**, each shown twice side by side (ORIGINAL vs THE TWIN) with sneaky
little changes hidden between them. **111 differences** in total, on a
difficulty ladder from Warm-up to the Secret Finale.

## Worlds

1. **Coral Reef** (Warm-up, 14) — a turtle, an octopus in a party hat, treasure.
2. **Night Market** (Tricky, 13) — lanterns, dumplings, a balloon heart.
3. **Alpine Village** (Sneaky, 13) — gondolas, a snowman, a fox in a bobble hat.
4. **Lantern Harbor** (Expert, 14) — lighthouse beam, striped sails, a caught fish.
5. **Desert Caravan** (Master, 13) — camels, an oasis duck, a falcon with post.
6. **Rainforest Falls** (Grand Master, 14) — toucan, monkey, party frog.
7. **Clockwork Bakery** (Grand Finale, 15) — blue oven fire, a crowned mouse.
8. **Aurora Moon Garden** (Secret Finale, 15) — violet aurora, a purple owl.

## How to play

- Click a difference on **either** picture. Found differences get numbered
  red rings on both panels; the HUD always shows **FOUND x/y**, a big
  **REMAIN** counter, progress pips, and a checklist naming every find.
- Wrong clicks cost 5 seconds and break your combo streak. Finds score
  100 × combo multiplier (up to ×5); finishing fast earns a time bonus.
- **Hint** (H) pulses a golden ring on one hiding difference for −50 points.
- **Zoom lens**: a real magnifier follows your mouse; scroll to zoom
  ×1.3–×3.6. Keyboard: arrows move the lens, Enter marks, Tab switches
  panel, H hint, P pause, R restart, M sound, 1–8 jump between worlds.
- Win a world for a star rating (time left, misses, hints) and confetti;
  run out of time and blue dashed rings reveal what hid from you.
- Sound is synthesized live with WebAudio — no audio files. All art is
  painted in code on canvas — no image files. The game runs fully offline.

First load starts on the reef with four tutorial finds already circled, so
the goal is obvious at a glance. Screenshot/demo presets:
`?scene=aurora&found=9&hint=1&hintIndex=12&lens=300,220,1&zoom=2.2&time=164`.

## Run it

- Play: open `game/index.html` in desktop Chrome, or `node serve.ts` and
  visit http://localhost:18098/.
- Build the submission output: `node main.ts` (Node 22) copies `game/` and
  `screenshots/` to `/output` (override with `MAKEFUN_OUTPUT_DIR`) and
  writes `dossier.json` via `vendor/makefun-game.ts`.

## Source layout (one clear job per file)

- `game/index.html` / `game/style.css` — page structure and HUD styling.
- `game/src/paint-kit.js` — shared canvas helpers + seeded RNG.
- `game/src/scenes-reef-market.js` — painters for worlds 1–2.
- `game/src/scenes-alpine-harbor.js` — painters for worlds 3–4.
- `game/src/scenes-desert-rainforest.js` — painters for worlds 5–6.
- `game/src/scenes-bakery-aurora.js` — painters for worlds 7–8.
- `game/src/scenes.js` — scene catalogue: diffs, labels, difficulty, times.
- `game/src/sound.js` — WebAudio synth SFX.
- `game/src/input.js` — mouse/wheel/keyboard → game actions.
- `game/src/main.js` — state machine, HUD, markers, lens, scoring, presets.
- `main.ts` — dossier/output builder. `serve.ts` — local static server.
- `vendor/makefun-game.ts` — kit library, copied unchanged. MIT `LICENSE`.
