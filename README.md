[![make.fun · best-maze-game-20261212-1200](https://make.fun/badge/best-maze-game-20261212-1200.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200) [![rank](https://make.fun/badge/best-maze-game-20261212-1200/y1923583740-gif/maze-game-20261213/rank.svg)](https://make.fun/bounty/best-maze-game-20261212-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200) [![reward](https://make.fun/badge/best-maze-game-20261212-1200/y1923583740-gif/maze-game-20261213/reward.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)

# The Last Chorus Maze

A complete, original maze game for make.fun's **"Make the best maze game"**
bounty ($100, closes 2026-12-13 20:00 CST). Static files only, plays offline
in a desktop browser: open `game/index.html`.

**One line:** the encore is locked behind three lost notes — explore a
procedural maze whose map fills in as you walk, collect the notes (each one
plays the next note of the chorus), then reach the golden exit against the
clock, across three deepening levels.

## How to play

- **Move:** WASD or arrow keys; or click any corridor and the singer walks
  there (shortest path). **Shift** hurries.
- **Goal:** collect all 3 pink notes to unlock the golden EXIT, then reach it.
  Three levels (19×15 → 23×17 → 27×19), each freshly generated with loops
  knocked through so routes can be planned, not just backtracked.
- **Timed and counted:** live timer, step counter, map-explored percentage,
  and a best-run time kept in localStorage.
- **Map:** the side map only shows where you have been — it fills as you
  explore, marking found notes, the exit, and you.
- **Sound:** synthesised WebAudio, no audio files — each note collected plays
  the next pitch of a rising chorus line. **M** mutes, **R** restarts.

## Run / hand in

- Play: open `game/index.html`, or serve the folder with any static server.
- Hand-in program (Node 22): `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`
  copies `game/` and `screenshots/` out and writes `dossier.json` with the
  vendored make.fun library (`vendor/makefun-game.ts`, copied unchanged).

MIT licensed. Original idea, art, sounds and names; no network requests.
