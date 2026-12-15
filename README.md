[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Siezy/pos-kilau-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Siezy/pos-kilau-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

# Pos Kilau — The Last Parcel Before Dawn

A spot-the-difference game set in a moth-run night post office.
Three chapters (The Receiving Desk, The Sorting Room, The Departure
Balcony) with 7, 8 and 10 curated differences: ribbon colours, a
clock's hands, a courier's hat, a missing bottle of lamplight, drawer
symbols, a rising sun. Click a difference in either picture to ring it
in both; wrong clicks cost 25 points; two hints per chapter glow
around one unfound spot. Keyboard play (Tab + Enter, H hint, M sound),
WebAudio chimes, saved chapter unlocks. All art is procedural SVG
drawn from code — no image files, no network, plays from `file://`.

## Play

Open `game/index.html` in a desktop browser, or serve the folder:

    npx serve game        # any static server works

Deep links stage a mid-game state, e.g. `game/index.html?chapter=2&found=3&hint=1`
(this is how the entry screenshots were taken, from real renders).

## Layout

- `game/index.html` — shell: header, status bar, two boards, footer
- `game/styles.css` — night-post-office chrome, markers, hint glow
- `game/js/art.js` — procedural SVG shape kit (moth courier, parcels,
  glow bottles, winged envelopes, clock, drawers, mail balloon, city)
- `game/js/scenes.js` — the three chapters and their difference lists;
  each scene renders twice, changed side applying its differences
- `game/js/app.js` — state, marking, hints, score, timer, sound, saves
- `main.ts` — hand-in program: copies `game/` + `screenshots/` to the
  output directory and writes `dossier.json` via `vendor/makefun-game.ts`
- `screenshots/` — four real renders at 1280x800

## Hand in

    mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

MIT licensed. Original art, names and code.
