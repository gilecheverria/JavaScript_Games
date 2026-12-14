# `02_Base_Pong`

Simple clone of Pong (Gilberto Echeverria, 2025-02-05).

## Structure

- `html/index.html` — game page.
- `css/styles.css` — styling.
- `js/pong.js` — main game logic: 600×400 canvas, paddles (a `Paddle` class
  extending `GameObject`), ball with speed increment, and left/right score tracking.
- `js/game_classes.js` — shared game object classes (`GameObject`, etc.).

## Features

- Two paddles with adjustable `paddleSpeed`.
- Ball with `initalBallSpeed` and per-bounce `speedIncrement`.
- Scoring for both sides.
