// The staged screenshot states behind ?shot=start|play|puzzle|end. Each one
// sets the real game state to a moment a player could truly reach, with a
// dialogue line showing, so the frame is what the game really looks like
// and the same seed always gives the same frame.
import { say } from './dialogue.js';

/** The cover: the keeper has just spoken and the key is already carried. */
function stageStart(state) {
  state.talkedToKeeper = true;
  state.keeperChats = 1;
  state.hasKey = true;
  state.hint = 'You hold the brass key. The cellar hatch is down by the rocks.';
  say(state, 'Keeper', 'The brass key is on my windowsill — take it, and mind the cellar hatch.');
}

/** Mid-game: the lamp is taken and the keeper points at the dark cellar. */
function stagePlay(state) {
  state.talkedToKeeper = true;
  state.keeperChats = 2;
  state.hasKey = true;
  state.lampTaken = true;
  state.hint = 'You carry the oil lamp. Light it — the cellar is dark.';
  say(state, 'Keeper', 'You carry the lamp now. Light it at the old table, and the cellar will give up its secret.');
}

/** The puzzle moment: down in the cellar, lamp lit, the seal just found. */
function stagePuzzle(state) {
  state.talkedToKeeper = true;
  state.keeperChats = 3;
  state.hasKey = true;
  state.lampTaken = true;
  state.lampLit = true;
  state.cellarOpen = true;
  state.inCellar = true;
  state.hasSeal = true;
  state.hint = 'You found the wax seal. The lighthouse lamp is waiting.';
  say(state, 'You', 'Behind a tin of lamp oil — a small wax seal, stamped with an anchor. This must be what the lighthouse answers to.');
}

/** The ending: the lighthouse burns and the keeper thanks the courier. */
function stageEnd(state) {
  state.talkedToKeeper = true;
  state.keeperChats = 4;
  state.hasKey = true;
  state.lampTaken = true;
  state.lampLit = true;
  state.cellarOpen = true;
  state.hasSeal = true;
  state.lighthouseLit = true;
  state.won = true;
  state.hint = 'The light of Marrow Bay burns again.';
  say(state, 'Keeper', 'There she is — the last light of Marrow Bay, burning for every ship at sea. You did it, courier.');
}

/**
 * Set `state` to the named staged scene (start, play, puzzle or end; any
 * other name is start). Returns true when the animation clock should freeze,
 * so the screenshot is deterministic.
 */
export function stageShot(name, state) {
  if (name === 'play') stagePlay(state);
  else if (name === 'puzzle') stagePuzzle(state);
  else if (name === 'end') stageEnd(state);
  else stageStart(state);
  return true;
}
