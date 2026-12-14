# `03_DOM_Game`

A platformer whose level is drawn using DOM elements (divs) instead of a canvas,
as described in *Eloquent JavaScript* Chapter 16 (https://eloquentjavascript.net/16_game.html).

## Structure

- `html/index.html` — game page.
- `css/styles.css`, `css/dom_style.css` — styling (game + DOM element styling).
- `js/div_platformer.js` — main game logic; includes an ASCII level plan
  (`#` walls, `+` platforms, `o` coins, `@` player start) and a `Level` class.
- `js/levels.js` — level definitions.
- `js/game_classes.js` — shared game classes.
- `js/dom_display.js` — rendering of game objects as DOM elements.

## Purpose

Demonstrates an alternative rendering approach (DOM-based display) compared to
the canvas-based games in the other numbered folders.
