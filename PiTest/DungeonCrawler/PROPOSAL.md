# Proposal: Multi-Room Dungeon Crawler (3 rooms)

A step-by-step proposal to build a multi-room version of the game in
`04_Top_down`. The existing code already has most of the pieces we need:

- A string-based level format parsed by the `Level` class
  (`.` floor, `#` wall, `@` player, `$` coin, `E` enemy).
- A `Game` class that owns the level, the player, coins, enemies and bullets.
- `Player`, `Enemy`, `Bullet`, `Coin`, `MeterBar` classes that already
  support per-room behavior.

The main missing capability is **room transitions**, plus a container for
several rooms. The proposal below adds that while reusing everything else.

---

## 1. High-level design

### 1.1 A `Dungeon` holds N `Level`s

- Each room stays a full `Level` object (its own grid, actors, enemies, coins).
- A new concept, `Dungeon` (either a new class or an extension of `Game`),
  owns:
  - `rooms: Level[]` — the three rooms.
  - `currentRoomIndex` — which room the player is in.
  - the player (a single persistent `Player` object shared across rooms).
  - the global HUD (total money, room name, HP bar).

Keeping one shared `Player` is the cleanest way to make HP/money persist
across rooms automatically.

### 1.2 Door characters in the level format

Add a new character to the level language for a **doorway**. Two options:

- **Option A (recommended):** a single character, e.g. `D`, meaning
  "doorway". Each room declares its doors in an accompanying structure:
  ```js
  // doors: list of { x, y, targetRoom }
  ```
  where `targetRoom` is the index of the room to travel to. When the player
  steps onto (or presses a key next to) a doorway, the game switches to
  `rooms[targetRoom]` and places the player at that room's **entrance** doorway
  (the door whose `targetRoom` points back, or a designated spawn door).
- **Option B:** directional characters `N S E W` (north/south/east/west door)
  that always lead to a fixed neighboring room. More verbose but self-explanatory
  in the ASCII art.

Option A is simpler and mirrors how the existing `levelChars` table works: we
just add entries to `levelChars` and parse them in `Level`.

### 1.3 Transition behavior

When the player reaches a doorway:
1. Freeze input briefly (avoid double-trigger).
2. Optional short fade-out / fade-in (nice-to-have).
3. Set `dungeon.currentRoomIndex = targetRoom`.
4. Reposition the player at the target room's entrance doorway cell.
5. Re-render only the new room (rooms are independent `Level`s, so this is just
   "draw `rooms[currentRoomIndex]`").

Because each room is an independent `Level`, **enemies and coins persist
naturally**: a room you've partially cleared still has fewer coins/enemies when
you come back, since we keep the same `Level` object alive.

---

## 2. Concrete changes to the code

Below is a file-by-file plan. This assumes we copy `04_Top_down` into a new
folder (e.g. `06_Dungeon_Crawler`) and edit there, so the original stays intact.

### 2.1 `js/levels.js`
- Keep the `GAME_LEVELS` array, but now each entry is one room. Add at least 3
  entries.
- Use the existing characters, and add a doorway character `D` to the plans.
- Ensure **each room has ≥ 2 `E` (enemies) and several `$` (coins)**.
- Optionally add a parallel array/structure of door targets per room
  (if using Option A).

### 2.2 `js/level_class.js`
- In the `Level` constructor, handle the new `D` doorway character:
  - treat the cell as walkable (not a wall), so `contact()` doesn't block it.
  - record doorway positions in `this.doors = [{x, y, targetRoom}]`.
  - draw the doorway with a distinct sprite/tile so it's visible.
- No other logic changes needed; `contact()` already treats non-wall cells as
  passable.

### 2.3 `js/top_down.js`
- Introduce a `Dungeon` (or extend `Game`) that:
  - builds `this.rooms = GAME_LEVELS.map(plan => new Level(plan))`.
  - keeps `this.currentRoomIndex` (start at 0).
  - owns the shared `Player`, total money, and HUD.
- In `Game.update` / `updateCanvas`, draw and update **only the current room**
  (`rooms[currentRoomIndex]`), not all rooms.
- Add a **doorway check** in the per-frame update:
  - if the player overlaps a doorway cell in the current room → trigger the
    transition (see 1.3).
- Move the money label / HP bar to a `Dungeon`-level HUD so it persists
  across rooms.
- `playerInteraction` / `enemyInteraction` should operate on the current room's
  `actors` and `enemies`.
- Keep the global `player` object so its `hp`/`money` carry over.

### 2.4 `js/player_class.js`
- No mandatory change. The player already moves via `level.contact()`, which
  works per room.
- Optional: add a "step through door" affordance (e.g. highlight the door,
  or require the player to be touching it).

### 2.5 `js/enemy_class.js`
- No mandatory change. Enemies are per-room and already chase/attack the player
  within their own room.
- Optional: differentiate enemy types per room (speed/HP) by reading a room
  index or a new level character.

### 2.6 `html/index.html`
- No structural change (same script includes, same canvas).
- Update the `<title>` and heading to "Dungeon Crawler".
- Optional: add a small legend for the door character.

### 2.7 Assets (optional)
- A doorway sprite, or reuse an existing tile from `ProjectUtumno_full.png`.
- Reuse the coin SFX and background music already in `assets/`.

---

## 3. Suggested room plan

| Room | Theme | Enemies | Coins | Doors |
|------|-------|:-------:|:-----:|-------|
| 0 | Entrance Hall | 2 | 3–4 | → Room 1 |
| 1 | Crypt | 2–3 | 3–4 | ← Room 0, → Room 2 |
| 2 | Treasure Vault | 2 | 4–5 | ← Room 1 |

A simple linear chain (0 → 1 → 2) is the minimum that satisfies "move between 3
rooms". A triangle (each room links to the other two) is a nice upgrade.

See [SAMPLE_LEVELS.md](SAMPLE_LEVELS.md) for example ASCII plans.

---

## 4. Implementation steps (ordered)

1. **Copy** `04_Top_down` → new folder (e.g. `06_Dungeon_Crawler`).
2. **Add a `D` doorway** to `levelChars` and to `Level` parsing (2.1, 2.2).
3. **Write 3 room plans** with ≥2 enemies and several coins each (2.1).
4. **Refactor `Game` into `Dungeon`**: own the rooms array + current index +
   shared player/HUD; update/draw only the current room (2.3).
5. **Implement the doorway check + transition** (reposition player, swap room)
   (2.3).
6. **Verify persistence**: coins collected and enemies defeated stay cleared
   when returning to a room; player HP/money carry over.
7. **Polish** (optional): door sprite, fade transition, per-room enemy
   variants, door legend in the UI (2.6, 2.7).
8. **Test** all transitions in both directions and confirm ≥2 enemies + several
   coins in every room.

## 5. Acceptance checklist

- [ ] Exactly 3 distinct rooms with different layouts.
- [ ] Player can travel between all 3 rooms.
- [ ] Every room spawns ≥ 2 enemies.
- [ ] Every room contains several coins.
- [ ] Collected coins / defeated enemies stay cleared when re-entering a room.
- [ ] Player HP and total money persist across rooms.
- [ ] No double-trigger when standing on a doorway.

## 6. Open questions / decisions to make

- **Door model:** Option A (single `D` + target table) vs Option B
  (directional `N S E W`)? → Recommend **Option A**.
- **Topology:** linear chain vs triangle? → Recommend **linear first**,
  triangle as a stretch goal.
- **Transition trigger:** automatic on overlap vs. press-to-enter (e.g. `E`)?
  → Recommend **automatic on overlap** with a short cooldown.
- **Where to put it:** new folder `06_Dungeon_Crawler`? → Recommend **yes**,
  leaving `04_Top_down` untouched.
