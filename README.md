# The Last Light of Marrow Bay

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/kajeenonchalant/makefun-point-click-01/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/kajeenonchalant/makefun-point-click-01/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

An original point-and-click adventure, painted in code. Dusk is falling over
Marrow Bay, and you are a young courier with one sealed letter for the
lighthouse keeper. The keeper remembers everything you do: talk to him, take
the brass key from his windowsill, light the oil lamp, open the cellar hatch,
recover the letter's wax seal, and wake the lighthouse lamp before the last
light goes out.

## How to play

- **Click** anything that glows: the keeper, the brass key, the oil lamp, the
  cellar hatch, the lighthouse lamp room. Hovering a hotspot tells you what
  will answer back.
- **Talk to the keeper first** — he remembers what you have done, and his
  lines change as the story moves on.
- **Inventory:** click an item to pick it up, then click where to use it.
  The brass key opens the cellar; the lit lamp finds the seal; the seal
  wakes the lighthouse.
- **Keyboard:** Tab cycles the hotspots, Enter uses the focused one, 1–4
  pick inventory items, Esc puts things away.

## How to run

No build step, no network: every script, image and sound is a file under
`game/` (the sounds are synthesised with WebAudio). Serve it and open it in
desktop Chrome:

```sh
node serve.ts
# then open http://localhost:8080
```

Or check the entry the way the grader does:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots are staged states of the real game, reached with `?shot=`:
`start`, `play`, `puzzle`, `end` (see `shots.json`).

<sub>Entered on [make.fun](https://make.fun/?ref=w2n3ja7k&utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>
