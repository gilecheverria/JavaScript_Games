# `05_Platformer`

Simple side-view platformer (Gilberto Echeverria, 2025-02-05). The most
asset-heavy project in the repo.

## Structure

- `html/index.html` — game page.
- `css/styles.css` — styling.
- `links.md` — reference links for techniques.
- `assets/` — the largest asset folder in the repo (169 files): sprite sheets,
  hero art (e.g., `sprites/hero/` including source `.xcf` files), tiles, and more.
- `js/`:
  - `platformer.js` — main game logic: 800×600 canvas, world scaling where each
    level unit is drawn as a fixed number of square pixels, player/level objects.
  - `levels.js` — level definitions.
  - `game_classes.js` — shared game classes.

## Features

- Side-view platforming with gravity and collision.
- Per-level scale factor for world rendering.
- Extensive sprite/asset collection.
