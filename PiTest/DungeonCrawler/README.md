# DungeonCrawler — Multi-Room Version of `04_Top_down`

Proposal for a more complex version of the top-down game in `04_Top_down`:
instead of a single room, the player moves between **3 rooms**, each with
**at least 2 enemies** and **several coins**.

## Documents

- [PROPOSAL.md](PROPOSAL.md) — design decisions, file-change map, and the
  ordered list of actions to implement the new version.
- [SAMPLE_LEVELS.md](SAMPLE_LEVELS.md) — example ASCII level plans for the 3
  rooms, including the proposed door characters.

## Key requirements

1. Three distinct rooms (own layout, sprites, enemies, coins).
2. Room-to-room navigation (doors/doorways that link rooms together).
3. ≥ 2 enemies per room; several coins per room.
4. Persistent state: player HP/money, collected coins, and enemy HP survive
   leaving and re-entering a room.
