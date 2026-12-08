# Sunfield Strikers v2 review

Reference: ../rivals/floodlight-derby/s1.jpg through s4.jpg, inspected before implementation. The goal was a tilted night stadium, a cup campaign and comparable information density, retaining Sunfield's amber/teal identity and original simulation. No external game assets, fonts or audio were added.

## Visual review

All four final seed=1 captures were opened at 1280x800 after the final capture pass. An independent reviewer also inspected all four beside the rival references and found no blocking layout issue.

| Scene | Observed |
| --- | --- |
| 1-start.jpg | Quarter-final, 0-0, 00:00; trapezoid striped pitch, four-sided bowl, projected nets, carrier nameplate, momentum, radar, stamina and empty power meter |
| 2-play.jpg | Raka attacking with the ball, name/rating chip, visible 76% charge and shot commentary; radar and meters separated |
| 3-goal.jpg | Large goal celebration, scorer/score/clock line, speed/xG replay strip, amber/teal confetti, crowd with raised arms |
| 4-end.jpg | Won quarter-final, five-row two-team stats grid, momentum, Raka MOTM, three progression chips and semi-final prompt |

Fixed during the capture loop: kickoff chip obscuring ad text, oversized goal JPEG, replay strip touching the boards, and rain particles forming diagonal bands. Rain, golden-night final, title and champions previews were also opened. The sprites retain Sunfield's simpler illustrated style; the rival uses more dimensional player models. The presentation now provides the same requested stadium/campaign/HUD information without copying the rival branding.

## Verification

- `node tools/check-match.mjs`: passed kickoff, pass travel, rising shot, posts, goals, stamina, halftime/full-time and a full 180-second simulation; tap vs charged shot, all three rounds, champions, loss/draw retries, stat counters, momentum, shot provenance and non-striker rating invariance.
- `XDG_CACHE_HOME=/tmp node tools/render-preview.mjs --extras`: passed all four screenshot caps (262144 bytes each); additional weather/menu previews generated in /tmp.
- `MAKEFUN_OUTPUT_DIR=/tmp/sunfield-v2 node main.ts`: passed dossier validation; game and captures packaged under /tmp/sunfield-v2.
- `git diff --check`: passed. No commits; vendor/ and serve.ts unchanged.

The host denied local listening (`listen EPERM`) and Chromium launch (`setsockopt: Operation not permitted`). `tools/capture.mjs` was attempted with the installed Playwright and Chromium. The delivered screenshots therefore use the existing Canvas-call recording/Cairo raster flow, not browser screenshots. Browser keyboard input, browser rendering performance, audio listening and animation at speed remain unverified here. The synth audio code was preserved. No phone or gamepad claim is made.

The whole-game cheap-tell review checked composition, original sprites, light pools/contact shadows, signage, UI hierarchy, feedback, shared picture/physics coordinates and full-match completion. Generated asset, loading stand-in, first-person weapon/body and 3D material checks do not apply to this offline illustrated Canvas game. Runtime motion, audio and device checks require the browser path above.

## Cup policy

Each match retains two 90-second halves. Win to advance; lose or draw to replay the current tie. The W-D-L record includes retries. A final win presents the full-time stats, then Enter lifts the cup on the champions screen. Opponents gain 5.5% pace per round; only striker shot speed receives the small rating modifier. xG and km/h are game estimates, not calibrated real-world measurements.

## Addendum (post-build verification, 2026-12-08 14:28 WIB)

The four checked-in screenshots were re-captured in real Chromium (Playwright) from the running server at 1280x800, replacing the Cairo raster versions, and live Enter + arrow-key movement passed against the running game (`tools/capture.mjs`: "Live Enter and movement passed"). Audio remains unauditioned; everything else in this review stands.
