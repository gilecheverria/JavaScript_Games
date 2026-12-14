# `FULL_EXAMPLES`

Consolidated step-by-step game development course in JavaScript, progressing
from a base canvas up through a top-down game and a platformer.

## Structure

- `index.html`, `package.json`, `package-lock.json`, `css/styles.css`, `favicon.ico` — project scaffolding.
- `README.md` — reference links (LessMilk, Eloquent JavaScript, Jake Gordon),
  canvas docs, game techniques (sprite animation, collision detection, camera
  control, mouse events), and a checklist of main topics to cover.
- `js/` — numbered lesson files:
  - `01_base.js` — base canvas setup.
  - `02_animation.js` — animation loop.
  - `03_angles.js` — angles / rotation.
  - `04_collisions.js` — collision detection.
  - `05_random.js` — randomness.
  - `06_sprites.js` — sprites.
  - `07_bullets.js` — bullets.
  - `08_hell.js` — an additional demo.
  - `09_spritesheets.js` — sprite sheets.
  - `10_pong.js` — Pong.
  - `40_top_down.js` — top-down game.
  - `41_levels.js`, `50_platformer.js`, `51_levels.js` — levels and platformer.
- `js/libs/` — shared game library classes: `GameObject`, `Vector`, `Rect`,
  `TextLabel`, `AnimatedObject`, `AnimatedPlayer`, `Character`, `CharacterPlayer`,
  `Player`, `Enemy`, `Bullet`, `Coin`, `Level`, `MeterBar`, `game_functions`.
- `html/` — one page per lesson (`01_base.html` … `50_platformer.html`).
- `assets/` — sprites and art (45 files).

## Purpose

The most complete teaching resource in the repo — a full curriculum of JS game
concepts with reusable library classes.
