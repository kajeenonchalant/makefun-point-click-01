# Point-and-Click improvement plan — "The Last Light of Marrow Bay"

Status: **DONE — implemented 2026-12-07 ~17:20 WIB.** Cellar interior
(`game/src/cellar.js`, `state.inCellar`, reachable in real play),
Keeper face pass, ending cleanup. All 4 screenshots re-rendered from the
real game and verified visually; full playthrough (talk → key → lamp →
cellar → seal → climb up → lighthouse) wins. Dossier builds (4 shots,
each ≤ 256 KiB). Resubmission in progress.

Deadlines: round-2 cutoff **2026-12-07 15:00 WIB** (an improved version
resubmitted before then counts from round 2); entries close
**2026-12-08 03:00 WIB**. Result due 2026-12-22.

## What I verified (2026-12-07 ~12:45 WIB, by viewing the screenshots and reading the code)

1. **All 4 screenshots are the same wide exterior scene.** `shots.json`
   stages `start / play / puzzle / end`, but `game/src/shots.js` only changes
   state flags, dialogue and inventory — the painted scene (`scene.js`,
   `hotspots.js`) never changes. Shots 1–3 differ only in hotspot labels,
   inventory icons and the dialogue line. Shot 4 only adds the lighthouse
   beam + ending banner over the same scene.
2. **Ending banner covers a hotspot label.** In `4-ending.jpg` the banner
   (`render.js: drawEndingBanner`, roundRect 290,220 700x150) sits on top of
   the "Talk to Keeper" marker label, which peeks out half-hidden behind the
   banner's bottom edge. Stale hotspots also stay visible after winning:
   "Climb into the Cellar" and the "something glints inside…" caption
   (`hotspots.js:154`) are still drawn in the ending state.
3. **The Keeper's face reads as a blank mask.** `character.js` does draw
   eyes — two 2px dots at (x+39 / x+53, y+24) — but at screenshot scale
   they are invisible under the hat brim, and the white beard shape covers
   most of the face. No eyebrows, no shading, no expression.
4. **There is no cellar interior anywhere in the code.** `grep cellar` hits
   only the hatch hotspot, dialogue lines and `puzzle.js: enterCellar`,
   which finds the seal via dialogue only — no interior view exists. The
   interior is new code, not a tweak.
5. **Hard cap: max 4 screenshots, each ≤ 256 KiB** (`main.ts` dossier caps).
   The interior shot must REPLACE one of the four, not be added as a fifth.
   Current sizes: 79–95 KiB each, so there is headroom.

## Fix list (in priority order)

### 1. Cellar-interior shot (replaces `3-puzzle.jpg`)
- New `drawCellarInterior(ctx, state, time)` in `scene.js` (or a new
  `cellar.js`): stone walls, wooden beams, hanging oil lamp glow, barrels /
  crates, a tin box with the red wax seal glinting (anchor stamp), ladder
  back up. Same palette as the exterior (dusk purple + warm lamp gold).
- New state flag, e.g. `state.inCellar`. `puzzle.js: enterCellar` sets it
  when the hatch is open and the lamp is lit; a "Climb back up" hotspot
  clears it. The interior must be reachable in real play — `shots.js`
  stages only moments a player could truly reach.
- `shots.js: stagePuzzle` sets `inCellar = true` (with `lampLit`,
  `cellarOpen`, `hasSeal` as now), so `?shot=puzzle` renders the interior.
- Re-render `3-puzzle.jpg` from the new state; keep the same dialogue line
  ("Behind a tin of lamp oil — a small wax seal…").

### 2. Keeper face (applies to shots 1, 2, 4)
- `character.js: drawKeeper`: eyes 2px → 4px with a light catch-light dot,
  add eyebrows above the brim line, add a subtle shadow under the hat brim
  and a cheek line so the face is not one flat skin circle; lower the beard
  shape a few px so more of the face shows. Verify at full screenshot
  scale, not just in code.

### 3. Ending state cleanup (shot 4)
- `render.js: render`: when `state.won`, skip `drawHotspotMarkers` (and the
  cursor label) — the game is over, the markers are stale. This alone
  removes the banner/label collision and the stray "Climb into the Cellar".
- `hotspots.js:154`: move the "something glints inside…" caption fully
  inside the light spill (or hide it once `hasSeal` is true) — it currently
  overlaps the hatch frame's bottom edge.

## Verification before resubmit
1. Re-render all 4 shots via `?shot=start|play|puzzle|end`, view each one.
2. `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` — dossier must
   build (4 screenshots, each ≤ 256 KiB).
3. Play through once in the browser: talk → key → lamp → light lamp →
   open hatch → enter cellar → seal → lighthouse, to confirm the interior
   is reachable and the game still winnable.
4. Resubmit via the make.fun flow; confirm stage "scored" and authorship.
