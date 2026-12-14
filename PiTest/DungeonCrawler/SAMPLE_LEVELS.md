# Sample Level Plans — Dungeon Crawler

Example ASCII plans for the 3 rooms. Legend (extends the existing format in
`04_Top_down/js/levels.js`):

| Char | Meaning |
|------|---------|
| `.`  | floor (beige dirt tile) |
| `#`  | wall (brick tile) |
| `@`  | player start (room 0 only) |
| `$`  | coin |
| `E`  | enemy (rotting zombie) |
| `D`  | **new**: doorway to another room (walkable, needs a target room) |

Constraints satisfied in each plan: **≥ 2 enemies** and **several coins** per
room. Canvas is 800×600 at `scale = 29`, so keep rooms ≈ 25 wide × 14 tall or
smaller.

## Room 0 — Entrance Hall (links to Room 1)

- Enemies: 2, Coins: 4
- One doorway on the east wall → Room 1.

```
.#################.
.#.......#........#.
.#..$.........E...#.
.#......###.......#.
.#...........##...#.
.#....@....##...$..#
.#......###.......#.
.#..E................D
.#.......#....$.....#.
.#.$............#...#.
.#################.
```

## Room 1 — Crypt (links to Room 0 and Room 2)

- Enemies: 3, Coins: 4
- West doorway → Room 0 (entrance), east doorway → Room 2.

```
.####################.
.#........D.........#.
.#..###.......###...#.
.#..#.$....E...#.$..#.
.#..###..###.###....#.
.#......#.....#..E...#
.#..$...###.###......#
.#.....E.........###.#
.#..###..$....#....$..
.#........D...#..###.#
.####################.
```

> Adjust the exact `D` positions to sit on the border so the player walks
> straight out of one room and into the entrance doorway of the next.

## Room 2 — Treasure Vault (links back to Room 1)

- Enemies: 2, Coins: 5
- West doorway → Room 1 (entrance).

```
.#################.
.#.......D........#.
.#..###......###..#.
.#..#.$$.E....#...#.
.#..###.####.##.$..#
.#..$...#..#...E...#
.#......##.###.....#
.#..###........$...#
.#..#..$$$...#.....#
.#........#...#...#.
.#################.
```

## Door target table (Option A from the proposal)

A small structure alongside `GAME_LEVELS` maps each doorway to its target room:

```js
// { room: index, doors: [ { x, y, targetRoom } ] }
const DOOR_TARGETS = [
    // Room 0: east door -> Room 1
    [{ x: 17, y: 6, targetRoom: 1 }],
    // Room 1: west door -> Room 0, east door -> Room 2
    [{ x: 8,  y: 1, targetRoom: 0 },
     { x: 20, y: 9, targetRoom: 2 }],
    // Room 2: west door -> Room 1
    [{ x: 7, y: 1, targetRoom: 1 }],
];
```

When the player enters a doorway, the game moves the player to the doorway of
the target room whose `targetRoom` points back (the "entrance" doorway).
