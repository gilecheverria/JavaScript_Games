# Repository Overview: JavaScript_Games

Test games and learning examples built with JavaScript, primarily using the HTML5 Canvas API.
The repo is organized as a progression of increasingly complex game projects (numbered folders),
plus auxiliary folders for shared assets, reference materials, and student work.

## Folder Index

| Folder | Description | Summary |
|---|---|---|
| `00_Basics` | Core JavaScript exercises (higher-order functions, OOP, regex, small parsers) | [01_00_Basics.md](01_00_Basics.md) |
| `01_Block_Jumper` | Simple obstacle-jumping game (first canvas game) | [02_01_Block_Jumper.md](02_01_Block_Jumper.md) |
| `02_Base_Pong` | Pong clone with paddles, ball, and scoring | [03_02_Base_Pong.md](03_02_Base_Pong.md) |
| `03_DOM_Game` | Platformer rendered with DOM elements instead of canvas | [04_03_DOM_Game.md](04_03_DOM_Game.md) |
| `04_Top_down` | Top-down adventure game with player, enemies, bullets | [05_04_Top_down.md](05_04_Top_down.md) |
| `05_Platformer` | Side-view platformer with levels, assets, and sprites | [06_05_Platformer.md](06_05_Platformer.md) |
| `10_Matter_Test` | Experiments with the Matter.js physics engine | [07_10_Matter_Test.md](07_10_Matter_Test.md) |
| `20_Scroll_test` | Scrolling-camera tests for top-down games | [08_20_Scroll_test.md](08_20_Scroll_test.md) |
| `BikeGame` | Single-file bike game (adapted from a CodePen example) | [09_BikeGame.md](09_BikeGame.md) |
| `Example_game` | The "road runner" example from Eloquent JavaScript, Ch. 16 | [10_Example_game.md](10_Example_game.md) |
| `FULL_EXAMPLES` | Consolidated step-by-step game development course (12 lessons) | [11_FULL_EXAMPLES.md](11_FULL_EXAMPLES.md) |
| `VideogamesJS` | Newer, cleaned-up version of the lessons in `FULL_EXAMPLES` | [12_VideogamesJS.md](12_VideogamesJS.md) |
| `JavaScript` | Standalone JavaScript learning scripts + Mocha unit tests | [13_JavaScript.md](13_JavaScript.md) |
| `Agents` | "Agent JS" — agent-based modeling library (educational) | [14_Agents.md](14_Agents.md) |
| `assets` | Shared sprite, sound effect, and music assets | [15_assets.md](15_assets.md) |
| `StudentExamples` | Student coursework (Breakout game by blancoortizdavid) | [16_StudentExamples.md](16_StudentExamples.md) |

## Root-Level Files

- `index.html` — top-level page, presumably a hub/landing page for the projects.
- `README.md` — references and notes: learning resources, game techniques (sprite
  animation, collision detection, camera control), tool links (beautifier.io, Phaser,
  Matter.js, Mocha), and a TODO list.
- `package.json` / `package-lock.json` / `node_modules/` — dependencies (Mocha for testing).
- `LICENSE`, `.gitignore`, `favicon.ico`, `javascript_logo_thumb.png`.
