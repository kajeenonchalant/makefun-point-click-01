// The renderer: draws the painted scene, the keeper, the props, the
// hotspot markers, the dialogue bar and the inventory strip, in that order,
// plus the cursor label and the ending banner.
import { CANVAS_HEIGHT, CANVAS_WIDTH, PALETTE } from './config.js';
import { paintScene } from './scene.js';
import { drawCellarInterior } from './cellar.js';
import { drawKeeper } from './character.js';
import { drawHotspotMarkers, drawSceneProps, hotspotList } from './hotspots.js';
import { drawDialogueBar } from './dialogue.js';
import { drawInventory } from './inventory.js';

/** Draw the whole game for the given state and animation time. */
export function render(ctx, state, time, mouse) {
  ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  if (state.inCellar) {
    // The cellar is its own painted room: no coast, no keeper, no props.
    drawCellarInterior(ctx, state, time);
  } else {
    paintScene(ctx, state, time);
    drawSceneProps(ctx, state, time);
    drawKeeper(ctx, state, time);
  }
  // Once the game is won the markers are stale, so they stay hidden and
  // cannot collide with the ending banner.
  if (!state.won) drawHotspotMarkers(ctx, state, time);
  drawDialogueBar(ctx, state);
  drawInventory(ctx, state);
  if (!state.won) drawCursorLabel(ctx, state, mouse);
  if (state.won) drawEndingBanner(ctx, time);
  drawTitlePlaque(ctx);
}

/** The game's title plaque in the corner of the scene. */
function drawTitlePlaque(ctx) {
  ctx.fillStyle = 'rgba(20, 16, 32, 0.72)';
  ctx.beginPath();
  ctx.roundRect(18, 16, 348, 62, 10);
  ctx.fill();
  ctx.fillStyle = PALETTE.gold;
  ctx.font = 'bold 22px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('The Last Light of Marrow Bay', 32, 42);
  ctx.fillStyle = '#c8b8d8';
  ctx.font = 'italic 14px Georgia, serif';
  ctx.fillText('A point-and-click tale · click what glows', 32, 64);
}

/** The hover label that follows the cursor and says what will answer back. */
function drawCursorLabel(ctx, state, mouse) {
  if (!mouse) return;
  const hotspot = hotspotList(state).find((entry) => entry.id === state.hoveredHotspot);
  const label = hotspot ? hotspot.label : state.selectedItem ? 'Use the selected item…' : null;
  if (!label) return;
  ctx.font = 'bold 15px Georgia, serif';
  const width = ctx.measureText(label).width + 20;
  const x = Math.min(CANVAS_WIDTH - width - 8, Math.max(8, mouse.x + 18));
  const y = Math.min(CANVAS_HEIGHT - 34, Math.max(8, mouse.y + 18));
  ctx.fillStyle = 'rgba(20, 16, 32, 0.88)';
  ctx.beginPath();
  ctx.roundRect(x, y, width, 26, 13);
  ctx.fill();
  ctx.fillStyle = '#ffe9a8';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + 10, y + 14);
  ctx.textBaseline = 'alphabetic';
}

/** The ending banner over the scene once the lighthouse burns. */
function drawEndingBanner(ctx, time) {
  const pulse = 0.82 + Math.sin(time * 1.6) * 0.08;
  ctx.fillStyle = `rgba(20, 16, 32, ${pulse})`;
  ctx.beginPath();
  ctx.roundRect(290, 220, 700, 150, 16);
  ctx.fill();
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(290, 220, 700, 150, 16);
  ctx.stroke();
  ctx.fillStyle = PALETTE.gold;
  ctx.font = 'bold 34px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('The Light Burns Again', 640, 276);
  ctx.fillStyle = '#f2e6c8';
  ctx.font = 'italic 19px Georgia, serif';
  ctx.fillText('Every ship at sea can find its way home tonight.', 640, 312);
  ctx.fillText('Thank you for playing — The Last Light of Marrow Bay.', 640, 342);
}
