# `JavaScript`

Standalone JavaScript learning scripts with Mocha unit tests, separate from the
game projects.

## Structure

- `README.md` — running scripts via Node, using the REPL with ES-module `import`,
  and running unit tests (`npm test`, `npm test test/<file>`).
- `package.json`, `package-lock.json` — Mocha test setup.
- `tc2005b.js` (root) — practice functions (all working versions in one file).

### `js/` — practice modules

- `hello.js` — "Hello World" + importing `isLeap` from `next_day.js`.
- `next_day.js` — date / next-day and leap-year (`isLeap`) functions.
- `setter_getter.js` — a `ClassWithGetSet` using private `#msg` field + getters/setters.
- `arrays.js` — behavior tests for arrays.
- `ariel_1.js` — simple beginner exercises (from Ariel Ortiz).
- `ariel_2.js` — intermediate exercises (from Ariel Ortiz).
- `tc2005b.js` — practice functions.

### `test/` — Mocha tests

- `ariel_1_test.js`, `ariel_2_test.js` — tests for the ariel exercises.
- `next_day.js`, `arrays.js` — tests for those modules.
- `tc2005b_test.js` — tests for `tc2005b`.

## Purpose

A focused workspace for practicing core JavaScript language features with
automated testing via Mocha.
