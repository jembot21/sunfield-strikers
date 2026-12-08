[![make.fun · best-soccer-game-20261207-1600](https://make.fun/badge/best-soccer-game-20261207-1600.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)
[![rank](https://make.fun/badge/best-soccer-game-20261207-1600/jembot21/sunfield-strikers/rank.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)
[![reward](https://make.fun/badge/best-soccer-game-20261207-1600/jembot21/sunfield-strikers/reward.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)

# Sunfield Strikers

An original five-a-side soccer game at Sunfield Common. Version 2 takes amber Sunfield through a three-match night cup: North End, Harbor City, then Kingsway. Each tie has two 90-second halves; defeats and draws offer a replay of that tie. Work passing lanes, charge a finish, and lift the cup. The tilted stadium keeps both goals in view. Built for the [make.fun “Make the best soccer game” bounty](https://make.fun/bounty/best-soccer-game-20261207-1600).

Run `node serve.ts --port 8123`, open `http://localhost:8123`, and press Enter.

| Key | Action |
| --- | --- |
| WASD / Arrow keys | Move the ringed Sunfield player |
| X | Ground pass, leading an available teammate |
| Z | Hold to charge, release to shoot; up/down steers the finish |
| Shift | Sprint; drains stamina, recovered at a jog or rest |
| Tab / Space | Switch to a teammate near the ball |
| Escape | Pause / resume |
| M | Mute / unmute |
| Enter | Start, second half, advance in the cup, or retry the current tie |

Press the carrier to win possession. Receiving a pass selects that player automatically. Sunfield attacks right throughout; halves use the same ends for a consistent whole-pitch view. Touchlines rebound the ball for continuous small-sided play. Goalkeepers track the ball and parry shots. The final whistle displays shots, passes, possession, tackles won, saves, momentum, and the man of the match. Player ratings are flavour, with a small finishing-speed modifier. Replays show estimated shot speed and xG from distance and angle.

The stadium has tiered crowds, floodlights, perspective nets, amber and teal signage, goal celebrations, live radar, nameplates, stamina and shot-power meters. The semi-final brings rain and cooler turf; the final has warmer golden pools. Opponent pace rises slightly per round; passing, marking and keeper behaviour retain the v1 engine.

Built with native Canvas 2D and focused ES modules in `game/src/`: match rules, player movement, ball physics, AI, pitch, crowd, input, synthesized WebAudio, rendering, and deterministic screenshot fixtures. No dependencies, external assets, or game network calls. Sound begins after a keyboard gesture.

`shots.json` lists the four seeded 1280×800 scenes. `?shot=start&seed=1`, `play`, `goal`, and `end` use the same renderer as the live game. The cover shows kickoff rather than the title menu.

Build the entry dossier with `MAKEFUN_OUTPUT_DIR=out node main.ts`. It copies the static game and four JPEG images and validates the original kit caps with the unchanged vendored library.

Verification: `node tools/check-match.mjs` checks match rules, ball physics, the full match, charge/release, the three-round cup, retries, champions, and the new stat counters. With Playwright available, `node tools/capture.mjs` captures the four scenes from the running server and checks real Enter/movement input. This restricted host denied local listening and Chromium launch inside the build sandbox, so the build session's own captures were Cairo raster renders. Afterwards, outside the sandbox, the four checked-in images were re-captured in real Chromium (Playwright) from the running server at 1280x800, and live Enter plus arrow-key movement was verified against the running game; only the audio has not been auditioned. `XDG_CACHE_HOME=/tmp node tools/render-preview.mjs --extras` regenerates the four capped JPEGs plus rain, final, title and champions previews in `/tmp`. See [V2-REVIEW.md](V2-REVIEW.md) for the review receipt.
