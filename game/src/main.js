// The entry point: wires the canvas to the game. Mouse clicks activate
// hotspots or select inventory items, hovering shows what will answer back,
// Tab cycles the hotspots, Enter activates the focused one, and number keys
// pick inventory items. A ?shot= query jumps straight to a staged scene
// for screenshots, with the animation clock frozen.
import { CANVAS_HEIGHT, CANVAS_WIDTH, clamp } from './config.js';
import { createState, inventoryItems } from './state.js';
import { hotspotAt, hotspotList } from './hotspots.js';
import { itemAt } from './inventory.js';
import { activateHotspot } from './puzzle.js';
import { playBell, playChime, playClick, playThud } from './audio.js';
import { render } from './render.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusLine = document.getElementById('status');
const state = createState();
const mouse = { x: -100, y: -100, inside: false };

const params = new URLSearchParams(window.location.search);
const shotName = params.get('shot');
const frozen = shotName ? stageShot(shotName, state) : false;

canvas.width = CANVAS_WIDTH;
canvas.height = CANVAS_HEIGHT;
resizeCanvas();

/** Fit the fixed 1280x800 stage into the window, keeping its proportions. */
function resizeCanvas() {
  const scale = Math.min(window.innerWidth / CANVAS_WIDTH, window.innerHeight / CANVAS_HEIGHT);
  canvas.style.width = `${Math.floor(CANVAS_WIDTH * scale)}px`;
  canvas.style.height = `${Math.floor(CANVAS_HEIGHT * scale)}px`;
}
window.addEventListener('resize', resizeCanvas);

/** Convert a pointer event to stage coordinates. */
function eventPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: clamp(((event.clientX - rect.left) / rect.width) * CANVAS_WIDTH, 0, CANVAS_WIDTH),
    y: clamp(((event.clientY - rect.top) / rect.height) * CANVAS_HEIGHT, 0, CANVAS_HEIGHT),
  };
}

/** Announce the latest line for screen readers. */
function announce() {
  if (!statusLine) return;
  statusLine.textContent = state.dialogue ? `${state.dialogue.speaker}: ${state.dialogue.text}` : state.hint;
}

canvas.addEventListener('mousemove', (event) => {
  const point = eventPoint(event);
  mouse.x = point.x;
  mouse.y = point.y;
  mouse.inside = true;
  const hotspot = hotspotAt(state, point.x, point.y);
  state.hoveredHotspot = hotspot ? hotspot.id : null;
  canvas.style.cursor = hotspot || itemAt(state, point.x, point.y) ? 'pointer' : 'default';
});

canvas.addEventListener('mouseleave', () => {
  mouse.inside = false;
  state.hoveredHotspot = null;
});

/** Handle a click: inventory first, then the hotspot under the pointer. */
canvas.addEventListener('click', (event) => {
  const point = eventPoint(event);
  const item = itemAt(state, point.x, point.y);
  if (item) {
    state.selectedItem = state.selectedItem === item.id ? null : item.id;
    state.hint = state.selectedItem ? `You hold the ${item.name}. Click where to use it.` : 'Click an item, then click where to use it.';
    playClick();
    announce();
    return;
  }
  const hotspot = hotspotAt(state, point.x, point.y);
  if (!hotspot) {
    state.selectedItem = null;
    return;
  }
  const wasWon = state.won;
  const hadSeal = state.hasSeal;
  activateHotspot(state, hotspot.id);
  if (state.won && !wasWon) playBell();
  else if (state.hasSeal && !hadSeal) playChime();
  else if (state.dialogue && state.dialogue.speaker === 'You' && state.dialogue.text.startsWith('Too dark')) playThud();
  else playClick();
  announce();
});

/** Keyboard play: Tab cycles hotspots, Enter activates, 1-4 pick items. */
document.addEventListener('keydown', (event) => {
  if (event.key === 'Tab') {
    event.preventDefault();
    const hotspots = hotspotList(state);
    const index = hotspots.findIndex((entry) => entry.id === state.focusedHotspot);
    const next = hotspots[(index + 1) % hotspots.length];
    state.focusedHotspot = next.id;
    state.hoveredHotspot = next.id;
    state.hint = `${next.label} — press Enter to use it.`;
    announce();
    return;
  }
  if (event.key === 'Enter' && state.focusedHotspot) {
    const wasWon = state.won;
    activateHotspot(state, state.focusedHotspot);
    if (state.won && !wasWon) playBell();
    else playClick();
    announce();
    return;
  }
  if (event.key >= '1' && event.key <= '4') {
    const items = inventoryItems(state);
    const item = items[Number(event.key) - 1];
    if (item) {
      state.selectedItem = state.selectedItem === item.id ? null : item.id;
      playClick();
      announce();
    }
  }
  if (event.key === 'Escape') {
    state.selectedItem = null;
    state.focusedHotspot = null;
    state.hoveredHotspot = null;
  }
});

/** The frame loop. In a staged screenshot the clock is frozen at a fixed time. */
let startTime = performance.now();
function frame(now) {
  const time = frozen ? 3.2 : (now - startTime) / 1000;
  render(ctx, state, time, mouse.inside ? mouse : null);
  requestAnimationFrame(frame);
}
announce();
requestAnimationFrame(frame);
