# `Example_game`

The "road runner" example from *Eloquent JavaScript*, Chapter 16 — a
character navigating a maze-like level with coins and lava.

## Structure

- `index.html` — game page.
- `css/game.css` — styling.
- `code/`:
  - `16_game.js` — main game code; includes a text-based level plan
    (`. ` empty, `#` wall, `+` lava, `o` coin, `@` player start) and a `Level` class
    that parses the plan into a grid and actor list.
  - `levels.js` — level definitions.

## Purpose

Reference implementation demonstrating level parsing, actors, and collision
detection from the Eloquent JavaScript tutorial.
