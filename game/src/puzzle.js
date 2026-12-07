// The puzzle chain: what happens when the player clicks a hotspot, with or
// without an inventory item selected. Every step follows the story — talk,
// take the key, light the lamp, open the cellar, find the seal, light the
// lighthouse — and the keeper remembers each one.
import { ITEM_KEY, ITEM_LAMP, ITEM_LETTER, ITEM_SEAL, hasItem } from './state.js';
import { blockedReason } from './hotspots.js';
import { clearDialogue, courierThought, keeperLine, say } from './dialogue.js';

/** Use an inventory item on a hotspot. Returns true when it did something. */
function useItemOn(state, itemId, hotspotId) {
  if (itemId === ITEM_KEY && hotspotId === 'cellar') {
    state.cellarOpen = true;
    state.selectedItem = null;
    state.hint = 'The cellar stands open. Climb down and look inside.';
    say(state, 'You', 'The brass key turns with a rusty sigh. The cellar hatch swings open — warm air, and the smell of old oil.');
    return true;
  }
  if (itemId === ITEM_LAMP && hotspotId === 'lighthouse') {
    state.lighthouseLit = true;
    state.won = true;
    state.selectedItem = null;
    state.hint = 'The light of Marrow Bay burns again.';
    say(state, 'Keeper', 'There she is — the last light of Marrow Bay, burning for every ship at sea. You did it, courier.');
    return true;
  }
  if (itemId === ITEM_LETTER && hotspotId === 'keeper') {
    say(state, 'Keeper', 'That seal… that is the harbourmaster’s own mark. Keep it safe — the lighthouse answers to it.');
    return true;
  }
  return false;
}

/** The courier picks up the oil lamp from the old table. */
function takeLamp(state) {
  state.lampTaken = true;
  state.hint = 'You carry the oil lamp. Light it — the cellar is dark.';
  say(state, 'You', 'An old oil lamp, still half full. The keeper must have left it here for the night watch.');
}

/** Light the oil lamp once it is carried. */
function lightLamp(state) {
  state.lampLit = true;
  state.hint = 'The lamp burns steady. Now the cellar.';
  say(state, 'You', 'A match, a breath, and the wick catches. Warm light pools over the rocks.');
}

/** Climb into the open cellar and find the wax seal. */
function enterCellar(state) {
  if (!state.cellarOpen) {
    // Clicking the hatch while carrying the key turns it in the lock.
    state.cellarOpen = true;
    state.hint = 'The cellar stands open. Climb down and look inside.';
    say(state, 'You', 'The brass key turns with a rusty sigh. The cellar hatch swings open — warm air, and the smell of old oil.');
    return;
  }
  if (!state.lampLit) {
    courierThought(state, 'Too dark to see a thing down there. I need a lit lamp first.');
    return;
  }
  if (!state.inCellar) {
    state.inCellar = true;
    state.hint = 'The cellar is cold and dark, save for the hanging lamp.';
    say(state, 'You', 'Down the ladder, into the smell of oil and salt. The hanging lamp sways — and there, on a tin of lamp oil, something red glints.');
    return;
  }
  say(state, 'You', 'The cellar is empty now, save for the smell of oil and salt.');
}

/** Activate a hotspot. Answers at once, with dialogue or a story step. */
export function activateHotspot(state, hotspotId) {
  const blocked = blockedReason(state, hotspotId);
  // A selected inventory item is tried first, unless the hotspot refuses it.
  if (state.selectedItem) {
    if (useItemOn(state, state.selectedItem, hotspotId)) return;
    state.selectedItem = null;
    if (blocked) {
      courierThought(state, blocked);
      return;
    }
    say(state, 'You', 'That does not work here.');
    return;
  }
  if (blocked) {
    courierThought(state, blocked);
    return;
  }
  if (hotspotId === 'keeper') {
    state.talkedToKeeper = true;
    state.hint = 'The keeper pointed at the windowsill. Take the brass key.';
    say(state, 'Keeper', keeperLine(state));
    return;
  }
  if (hotspotId === 'key') {
    state.hasKey = true;
    state.hint = 'You hold the brass key. The cellar hatch is down by the rocks.';
    say(state, 'You', 'The brass key is warm from the window’s last light. It fits the cellar hatch, I would bet my boots on it.');
    return;
  }
  if (hotspotId === 'lamp') {
    if (!state.lampTaken) takeLamp(state);
    else if (!state.lampLit) lightLamp(state);
    else say(state, 'You', 'The lamp burns steady and bright.');
    return;
  }
  if (hotspotId === 'cellar') {
    enterCellar(state);
    return;
  }
  if (hotspotId === 'seal') {
    if (!state.hasSeal) {
      state.hasSeal = true;
      state.hint = 'You found the wax seal. The lighthouse lamp is waiting.';
      say(state, 'You', 'Behind a tin of lamp oil — a small wax seal, stamped with an anchor. This must be what the lighthouse answers to.');
    } else {
      say(state, 'You', 'The tin is empty now. The seal is safe in my pocket.');
    }
    return;
  }
  if (hotspotId === 'barrels') {
    say(state, 'You', 'Barrels of lamp oil, stacked and sealed. Enough to keep the light burning all winter.');
    return;
  }
  if (hotspotId === 'climbUp') {
    state.inCellar = false;
    state.hint = 'Back up into the dusk air. The lighthouse is waiting.';
    say(state, 'You', 'Back up the ladder, into the dusk air.');
    return;
  }
  if (hotspotId === 'lighthouse') {
    if (!hasItem(state, ITEM_SEAL)) {
      courierThought(state, 'The lighthouse lamp only answers to the letter’s seal.');
      return;
    }
    if (!state.lampLit) {
      courierThought(state, 'Your own lamp is dark. Light it first.');
      return;
    }
    state.lighthouseLit = true;
    state.won = true;
    state.hint = 'The light of Marrow Bay burns again.';
    say(state, 'Keeper', 'There she is — the last light of Marrow Bay, burning for every ship at sea. You did it, courier.');
    return;
  }
  clearDialogue(state);
}

export { ITEM_KEY, ITEM_LAMP, ITEM_LETTER, ITEM_SEAL };
