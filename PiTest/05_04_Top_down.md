# `04_Top_down`

Simple top-down adventure game (Gilberto Echeverria, 2025-02-05).

## Structure

- `html/index.html` — game page.
- `css/styles.css` — styling.
- `assets/` — sprites and level art (22 files, includes hero/coin sprites).
- `links.md` — reference links for techniques used.
- `js/` — game code, split by class:
  - `top_down.js` — main entry point (800×600 canvas, camera, mouse event handling).
  - `player_class.js`, `character_class.js`, `enemy_class.js` — entities.
  - `bullet_class.js` — projectile mechanics.
  - `level_class.js`, `levels.js` — ASCII-based level definitions.
  - `vec_class.js` — 2D vector math.
  - `game_object_class.js`, `animated_object_class.js` — base classes.
  - `meter_bar_class.js` — health/energy bars.
  - `helper_classes.js` — shared helpers.

## Features

- Mouse-based aiming/shooting (per README references on mouse events).
- Player, enemies, bullets, animated objects, health bars, and tile/char-based levels.
