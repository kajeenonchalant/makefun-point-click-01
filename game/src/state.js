// The game's state: what the courier has done, what they carry, and what
// the keeper remembers. Every puzzle step is a flag here, so the dialogue
// and the hotspots can answer differently depending on the story so far.
export const ITEM_LETTER = 'letter';
export const ITEM_KEY = 'key';
export const ITEM_LAMP = 'lamp';
export const ITEM_SEAL = 'seal';

/** A fresh game: the courier arrives at dusk carrying only the letter. */
export function createState() {
  return {
    talkedToKeeper: false,
    hasKey: false,
    lampTaken: false,
    lampLit: false,
    cellarOpen: false,
    // True while the courier is down inside the cellar (its own painted room).
    inCellar: false,
    hasSeal: false,
    lighthouseLit: false,
    won: false,
    // Dialogue currently shown: { speaker, text } or null.
    dialogue: null,
    // Inventory item id the player has selected to use, or null.
    selectedItem: null,
    // Hotspot id under the mouse, or null.
    hoveredHotspot: null,
    // Hotspot id focused by Tab, or null.
    focusedHotspot: null,
    // A short hint line shown under the scene ("The cellar is locked.").
    hint: 'Click the keeper — he is waiting for the letter.',
    // Counts how many times the keeper has been spoken to.
    keeperChats: 0,
  };
}

/** The inventory, in strip order, derived from the flags. */
export function inventoryItems(state) {
  const items = [{ id: ITEM_LETTER, name: 'Sealed Letter', blurb: 'A letter for the keeper of Marrow Bay.' }];
  if (state.hasKey) items.push({ id: ITEM_KEY, name: 'Brass Key', blurb: 'Small, warm, and heavy for its size.' });
  if (state.lampTaken) items.push({ id: ITEM_LAMP, name: 'Oil Lamp', blurb: state.lampLit ? 'Burning steady and bright.' : 'Its wick is dry and waiting.' });
  if (state.hasSeal) items.push({ id: ITEM_SEAL, name: 'Wax Seal', blurb: 'The letter’s seal — the lighthouse answers to it.' });
  return items;
}

/** True once the courier carries the given item. */
export function hasItem(state, itemId) {
  return inventoryItems(state).some((item) => item.id === itemId);
}

/** Reset the game to its opening state. */
export function resetState(state) {
  const fresh = createState();
  for (const key of Object.keys(fresh)) state[key] = fresh[key];
}
