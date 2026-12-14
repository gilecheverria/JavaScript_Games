# `Agents`

Contains the **Agent JS** library (third-party, by Márton Visnovitz) — an
agent-based modeling library in JavaScript for educational purposes.
Docs: https://vimtaai.github.io/agent

## `Agents/agent`

- `package.json` — package `agent` v1.0.0 (MIT). Exports `.`, `./shapes`, `./utils`.
  Scripts for Docusaurus docs (`docs:serve`, `docs:build`).
- `README.md` — project description and docs link.
- `lib/` — library source: `index.js`, `shapes.js`, `utils.js`, plus submodules
  (`classes`, `elements`, `events`, `helpers`, `shapes`, `utils`).
- `docs/` — Docusaurus documentation site, including:
  - `pages/reference/` — API reference for modeling (`model`, `field`, `agent`,
    `timer`, `shapes`), drawing (`canvas`), and utilities (`random`, `geometry`,
    `validator`).
  - `examples/` — runnable demos: `solar-system`, `tiling-floor`, `forest-fire`,
    `recursive-tree`, `game-of-life`, `bouncing-balls` (each with `.js` + `.html`).
  - `pages/examples/` — MDX pages (e.g., turtle-graphics).
- `LICENSE.md`, `package-lock.json`.

## Purpose

A self-contained agent-based modeling toolkit (independent of the games), used
as a reference/learning example.
