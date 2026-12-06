// Shared constants for The Last Light of Marrow Bay.
// The canvas is a fixed 1280x800 stage: a painted scene on top, a dialogue
// bar in the middle and an inventory strip along the bottom.
export const CANVAS_WIDTH = 1280;
export const CANVAS_HEIGHT = 800;
export const SCENE_HEIGHT = 640;
export const DIALOGUE_Y = 640;
export const DIALOGUE_HEIGHT = 80;
export const INVENTORY_Y = 720;
export const INVENTORY_HEIGHT = 80;

// Dusk palette for the painted coast.
export const PALETTE = {
  skyTop: '#2b2350',
  skyMid: '#7a4a6e',
  skyLow: '#e07a4e',
  sunCore: '#ffd9a0',
  seaDeep: '#1d3a5c',
  seaLight: '#e08a5a',
  rockDark: '#3a3348',
  rockLight: '#6b5a72',
  cottageWall: '#d9b48a',
  cottageRoof: '#8a4a3a',
  windowGlow: '#ffcf7a',
  lighthouseStone: '#e8ddc8',
  lighthouseBand: '#a03a30',
  beam: 'rgba(255, 214, 130, 0.55)',
  parchment: '#f2e6c8',
  ink: '#2e2438',
  gold: '#e8b64c',
};

/** A small deterministic generator so the painted texture is identical every run. */
export function mulberry32(seed) {
  let value = seed >>> 0;
  return function nextRandom() {
    value = (value + 0x6d2b79f5) | 0;
    let t = Math.imul(value ^ (value >>> 15), 1 | value);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Clamp a number into a range. */
export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}
