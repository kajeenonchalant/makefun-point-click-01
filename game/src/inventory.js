// The inventory strip: the objects the courier carries, drawn as small
// painted icons. Click an item to select it, then click a hotspot to use
// it there; click again to put it away.
import { CANVAS_WIDTH, INVENTORY_HEIGHT, INVENTORY_Y, PALETTE } from './config.js';
import { ITEM_KEY, ITEM_LAMP, ITEM_LETTER, ITEM_SEAL, inventoryItems } from './state.js';

export const SLOT_SIZE = 56;
export const SLOT_GAP = 14;
export const SLOT_X0 = 28;

/** The on-screen rectangle of inventory slot `index`. */
export function slotRect(index) {
  return {
    x: SLOT_X0 + index * (SLOT_SIZE + SLOT_GAP),
    y: INVENTORY_Y + 12,
    width: SLOT_SIZE,
    height: SLOT_SIZE,
  };
}

/** The inventory item at a point in the strip, or null. */
export function itemAt(state, px, py) {
  const items = inventoryItems(state);
  for (let i = 0; i < items.length; i += 1) {
    const rect = slotRect(i);
    if (px >= rect.x && px <= rect.x + rect.width && py >= rect.y && py <= rect.y + rect.height) return items[i];
  }
  return null;
}

/** Draw one item's icon inside its slot. */
function drawItemIcon(ctx, item, cx, cy) {
  if (item.id === ITEM_LETTER) {
    ctx.fillStyle = PALETTE.parchment;
    ctx.fillRect(cx - 17, cy - 12, 34, 24);
    ctx.fillStyle = '#a03a30';
    ctx.beginPath();
    ctx.arc(cx, cy + 2, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#8a7a5a';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx - 12, cy - 6);
    ctx.lineTo(cx + 12, cy - 6);
    ctx.moveTo(cx - 12, cy - 1);
    ctx.lineTo(cx + 4, cy - 1);
    ctx.stroke();
  } else if (item.id === ITEM_KEY) {
    ctx.strokeStyle = '#e8b64c';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx - 8, cy, 9, 0, Math.PI * 2);
    ctx.moveTo(cx + 1, cy);
    ctx.lineTo(cx + 18, cy);
    ctx.moveTo(cx + 12, cy);
    ctx.lineTo(cx + 12, cy + 7);
    ctx.moveTo(cx + 18, cy);
    ctx.lineTo(cx + 18, cy + 7);
    ctx.stroke();
  } else if (item.id === ITEM_LAMP) {
    ctx.fillStyle = '#c9a06a';
    ctx.beginPath();
    ctx.ellipse(cx, cy + 4, 15, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffe9a8';
    ctx.fillRect(cx - 2, cy - 14, 4, 10);
    ctx.fillStyle = '#e8b64c';
    ctx.beginPath();
    ctx.arc(cx + 15, cy + 2, 4, 0, Math.PI * 2);
    ctx.fill();
  } else if (item.id === ITEM_SEAL) {
    ctx.fillStyle = '#a03a30';
    ctx.beginPath();
    ctx.arc(cx, cy, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e8b64c';
    ctx.font = 'bold 15px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('M', cx, cy + 1);
    ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'left';
  }
}

/** Draw the whole inventory strip, with names under each slot. */
export function drawInventory(ctx, state) {
  ctx.fillStyle = '#1a1426';
  ctx.fillRect(0, INVENTORY_Y, CANVAS_WIDTH, INVENTORY_HEIGHT);
  ctx.fillStyle = 'rgba(232, 182, 76, 0.6)';
  ctx.fillRect(0, INVENTORY_Y, CANVAS_WIDTH, 2);
  ctx.fillStyle = '#b8a8c8';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.fillText('INVENTORY', CANVAS_WIDTH - 28, INVENTORY_Y + INVENTORY_HEIGHT / 2);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  const items = inventoryItems(state);
  for (let i = 0; i < items.length; i += 1) {
    const rect = slotRect(i);
    const selected = state.selectedItem === items[i].id;
    ctx.fillStyle = selected ? '#4a3a22' : '#2e2438';
    ctx.strokeStyle = selected ? PALETTE.gold : '#5a4a6e';
    ctx.lineWidth = selected ? 3 : 2;
    ctx.beginPath();
    ctx.roundRect(rect.x, rect.y, rect.width, rect.height, 8);
    ctx.fill();
    ctx.stroke();
    drawItemIcon(ctx, items[i], rect.x + rect.width / 2, rect.y + rect.height / 2);
  }
  // The selected item's name and blurb, or a usage hint.
  const selected = items.find((item) => item.id === state.selectedItem);
  ctx.fillStyle = selected ? '#ffe9a8' : '#8a7a9e';
  ctx.font = 'italic 16px Georgia, serif';
  const textX = SLOT_X0 + items.length * (SLOT_SIZE + SLOT_GAP) + 18;
  ctx.fillText(
    selected ? `${selected.name} — ${selected.blurb}` : 'Click an item, then click where to use it. Tab cycles hotspots.',
    textX,
    INVENTORY_Y + 48,
  );
}
