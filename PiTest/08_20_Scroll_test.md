# `20_Scroll_test`

Tests for camera scrolling in a top-down game, building on `04_Top_down`.

## Structure

- `html/index.html` — game page.
- `css/styles.css` — styling.
- `links.md` — reference links (camera control, etc.).
- `assets/` — 34 files of sprites, including the **blordrough** isometric
  character set (with its own `README.txt`, licenses, and `.xcf` sources).
- `js/`:
  - `scroll_test.js` — scrolling/camera tests; includes a `Rectangle` class
    with `set()` and `within()` helpers (viewport math).
  - `top_down.js` — top-down logic reused from `04_Top_down`.
  - `levels.js`, `game_classes.js` — levels and shared classes.

## Purpose

Exploring viewport/camera movement and world scrolling for larger top-down levels.
