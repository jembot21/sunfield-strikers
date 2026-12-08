[![make.fun · best-soccer-game-20261207-1600](https://make.fun/badge/best-soccer-game-20261207-1600.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)
[![rank](https://make.fun/badge/best-soccer-game-20261207-1600/jembot21/sunfield-strikers/rank.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)
[![reward](https://make.fun/badge/best-soccer-game-20261207-1600/jembot21/sunfield-strikers/reward.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)

# Sunfield Strikers

An original five-a-side soccer game at Sunfield Common. Lead amber Sunfield against teal Grove through two 90-second halves. Work passing lanes, send runners into space, and finish with a rising shot. Both goals stay in view throughout the match. Built for the [make.fun “Make the best soccer game” bounty](https://make.fun/bounty/best-soccer-game-20261207-1600).

Run `node serve.ts --port 8123`, open `http://localhost:8123`, and press Enter.

| Key | Action |
| --- | --- |
| WASD / Arrow keys | Move the ringed Sunfield player |
| X | Ground pass, leading an available teammate |
| Z | Shoot toward Grove's goal; up/down steers the finish |
| Shift | Sprint; drains stamina, recovered at a jog or rest |
| Tab / Space | Switch to a teammate near the ball |
| Escape | Pause / resume |
| M | Mute / unmute |
| Enter | Start, begin second half, or replay |

Press the carrier to win possession. Receiving a pass selects that player automatically. Sunfield attacks right throughout; halves use the same ends for a consistent whole-pitch view. Touchlines rebound the ball for continuous small-sided play. Goalkeepers track the ball and parry shots. The final whistle displays shots, shots on target, and possession.

Built with native Canvas 2D and focused ES modules in `game/src/`: match rules, player movement, ball physics, AI, pitch, crowd, input, synthesized WebAudio, rendering, and deterministic screenshot fixtures. No dependencies, external assets, or game network calls. Sound begins after a keyboard gesture.

`shots.json` lists the four seeded 1280×800 scenes. `?shot=start&seed=1`, `play`, `goal`, and `end` use the same renderer as the live game. The cover shows kickoff rather than the title menu.

Build the entry dossier with `MAKEFUN_OUTPUT_DIR=out node main.ts`. It copies the static game and four JPEG images and validates the original kit caps with the unchanged vendored library.

Verification: `node tools/check-match.mjs` checks match rules and ball physics. With Playwright available, `node tools/capture.mjs` captures the four scenes from the running server and checks real Enter/movement input. The checked-in screenshots are real Chromium captures at 1280x800 from the running game, and a headless full-match run confirmed the match progresses through both halves to the full-time screen. `node tools/render-preview.mjs` (Python Pillow + system Cairo) can also render Cairo raster previews from the same Canvas renderer, separate from the dependency-free game.
