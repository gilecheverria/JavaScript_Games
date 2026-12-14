# `VideogamesJS`

A newer (2026), cleaned-up version of the lessons originally in `FULL_EXAMPLES`,
focused on a tighter set of core concepts.

## Structure

- `README.md` — reference links (LessMilk, Eloquent JavaScript), canvas docs,
  game techniques (sprite animation, collision, camera, mouse events), and a
  topic checklist (physics, LERP, motion, collision detection, GUI text/buttons,
  audio, localStorage, scene switching, tile maps, aiming, animation, particles,
  web requests).
- `js/` — lesson files:
  - `01_base.js` — base canvas setup.
  - `02_animation.js` — animation loop.
  - `03_angles.js` — angles / rotation.
  - `04_collisions.js` — collision detection.
  - `05_random.js` — randomness.
  - `09_spritesheets.js` — sprite sheets.
- `js/libs/` — shared library: `GameObject`, `Vector`, `Rect`, `TextLabel`,
  `AnimatedObject`, `AnimatedPlayer`, `Player`, `Bullet`, `game_functions`.
- `html/` — one page per lesson, including `10_pong.html` and `index.html`.
- `assets/` — sprites (15 files).
- `css/styles.css` — styling.

## Purpose

Streamlined teaching version of the game development concepts, with a smaller
library than `FULL_EXAMPLES`.
