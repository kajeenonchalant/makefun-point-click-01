// Hotspots: the things in the scene the player can click. Each one has a
// rectangle, a hover label that tells the player what will answer back, a
// visibility rule and a puzzle action. The pulsing rings make them read as
// usable at a glance.
import { KEEPER_HEIGHT, KEEPER_WIDTH, KEEPER_X, KEEPER_Y } from './character.js';

/** All hotspots, in the order Tab cycles through them. */
export function hotspotList(state) {
  // Down in the cellar the room has its own hotspots: the seal, the
  // barrels and the ladder back up.
  if (state.inCellar) {
    return [
      {
        id: 'seal',
        label: 'Take the Wax Seal',
        x: 460,
        y: 356,
        width: 170,
        height: 100,
        visible: !state.hasSeal,
      },
      {
        id: 'barrels',
        label: 'Search the Barrels',
        x: 96,
        y: 380,
        width: 170,
        height: 170,
        visible: true,
      },
      {
        id: 'climbUp',
        label: 'Climb back up',
        x: 1022,
        y: 60,
        width: 146,
        height: 220,
        visible: true,
      },
    ].filter((hotspot) => hotspot.visible);
  }
  return [
    {
      id: 'keeper',
      label: state.talkedToKeeper ? 'Talk to Keeper' : 'Talk to the Keeper',
      x: KEEPER_X - 14,
      y: KEEPER_Y - 16,
      width: KEEPER_WIDTH + 28,
      height: KEEPER_HEIGHT + 16,
      visible: true,
    },
    {
      id: 'key',
      label: 'Take Brass Key',
      x: 648,
      y: 448,
      width: 66,
      height: 42,
      visible: !state.hasKey,
    },
    {
      id: 'lamp',
      label: state.lampLit ? 'Oil Lamp (lit)' : 'Light the Oil Lamp',
      x: 368,
      y: 452,
      width: 84,
      height: 66,
      visible: true,
    },
    {
      id: 'cellar',
      label: state.cellarOpen ? 'Climb into the Cellar' : 'Open the Cellar Hatch',
      x: 838,
      y: 540,
      width: 118,
      height: 62,
      visible: true,
    },
    {
      id: 'lighthouse',
      label: state.lighthouseLit ? 'The Lighthouse Burns' : 'Light the Lighthouse Lamp',
      x: 1062,
      y: 108,
      width: 92,
      height: 76,
      visible: true,
    },
  ].filter((hotspot) => hotspot.visible);
}

/** The hotspot whose rectangle holds the point, or null. */
export function hotspotAt(state, px, py) {
  for (const hotspot of hotspotList(state)) {
    if (px >= hotspot.x && px <= hotspot.x + hotspot.width && py >= hotspot.y && py <= hotspot.y + hotspot.height) return hotspot;
  }
  return null;
}

/** A short, honest reason why a hotspot cannot be used yet, or null. */
export function blockedReason(state, hotspotId) {
  if (hotspotId === 'key' && !state.talkedToKeeper) return 'The keeper has not told you about the key yet.';
  if (hotspotId === 'cellar' && !state.hasKey) return 'The hatch is locked. It needs a brass key.';
  if (hotspotId === 'lighthouse' && !state.hasSeal) return 'The lighthouse lamp only answers to the letter’s seal.';
  if (hotspotId === 'lighthouse' && !state.lampLit) return 'Your own lamp is dark. Light it first.';
  return null;
}

/** Draw a hotspot's pulsing ring and its floating label. */
export function drawHotspotMarkers(ctx, state, time) {
  for (const hotspot of hotspotList(state)) {
    const cx = hotspot.x + hotspot.width / 2;
    const cy = hotspot.y + hotspot.height / 2;
    const pulse = 1 + Math.sin(time * 2.2 + cx * 0.01) * 0.12;
    const radius = Math.max(hotspot.width, hotspot.height) * 0.42 * pulse;
    const hovered = state.hoveredHotspot === hotspot.id || state.focusedHotspot === hotspot.id;
    ctx.strokeStyle = hovered ? '#ffe9a8' : 'rgba(255, 233, 168, 0.75)';
    ctx.lineWidth = hovered ? 3.5 : 2.5;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = hovered ? '#ffe9a8' : 'rgba(255, 233, 168, 0.9)';
    ctx.beginPath();
    ctx.arc(cx, cy, 4, 0, Math.PI * 2);
    ctx.fill();
    // Label above the ring.
    ctx.font = 'bold 15px Georgia, serif';
    const labelWidth = ctx.measureText(hotspot.label).width + 18;
    const labelX = Math.min(1270 - labelWidth, Math.max(10, cx - labelWidth / 2));
    const labelY = Math.max(8, hotspot.y - 30);
    ctx.fillStyle = 'rgba(20, 16, 32, 0.78)';
    ctx.beginPath();
    ctx.roundRect(labelX, labelY, labelWidth, 24, 12);
    ctx.fill();
    ctx.fillStyle = '#ffe9a8';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(hotspot.label, labelX + labelWidth / 2, labelY + 13);
    ctx.textBaseline = 'alphabetic';
  }
}

/** The oil lamp on the old table, and the cellar hatch in the cliff. */
export function drawSceneProps(ctx, state, time) {
  // Old table with the oil lamp, left of the cottage.
  ctx.fillStyle = '#5a3a28';
  ctx.fillRect(360, 508, 100, 10);
  ctx.fillRect(372, 518, 10, 40);
  ctx.fillRect(438, 518, 10, 40);
  const lampX = 410;
  const lampY = 486;
  if (state.lampLit) {
    const glow = ctx.createRadialGradient(lampX, lampY - 8, 4, lampX, lampY - 8, 60);
    glow.addColorStop(0, 'rgba(255, 207, 122, 0.9)');
    glow.addColorStop(1, 'rgba(255, 207, 122, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(lampX - 60, lampY - 68, 120, 120);
  }
  if (!state.lampTaken) {
    ctx.fillStyle = '#2e2438';
    ctx.beginPath();
    ctx.ellipse(lampX, lampY, 20, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = state.lampLit ? '#ffe9a8' : '#8a7a5a';
    ctx.fillRect(lampX - 3, lampY - 22, 6, 14);
    ctx.fillStyle = '#e8b64c';
    ctx.beginPath();
    ctx.arc(lampX + 20, lampY - 4, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  // Cellar hatch set into the cliff, right of the cottage.
  const hatchX = 838;
  const hatchY = 540;
  ctx.fillStyle = '#3a2a1e';
  ctx.fillRect(hatchX - 6, hatchY - 6, 130, 74);
  ctx.fillStyle = state.cellarOpen ? '#120e1c' : '#6b4a2e';
  ctx.fillRect(hatchX, hatchY, 118, 62);
  if (state.cellarOpen && !state.hasSeal) {
    // Warm light spills out of the open cellar.
    const spill = ctx.createLinearGradient(hatchX, hatchY, hatchX, hatchY + 90);
    spill.addColorStop(0, 'rgba(255, 207, 122, 0.55)');
    spill.addColorStop(1, 'rgba(255, 207, 122, 0)');
    ctx.fillStyle = spill;
    ctx.fillRect(hatchX, hatchY + 62, 118, 30);
    // The caption sits fully inside the light spill, clear of the frame.
    ctx.fillStyle = '#ffe9a8';
    ctx.font = 'italic 14px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('something glints inside…', hatchX + 59, hatchY + 88);
  } else {
    ctx.strokeStyle = 'rgba(30, 20, 12, 0.7)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(hatchX + 59, hatchY);
    ctx.lineTo(hatchX + 59, hatchY + 62);
    ctx.stroke();
    ctx.fillStyle = state.hasKey ? '#e8b64c' : '#8a7a5a';
    ctx.beginPath();
    ctx.arc(hatchX + 59, hatchY + 31, 7, 0, Math.PI * 2);
    ctx.fill();
  }
  // The brass key on the windowsill, before it is taken.
  if (!state.hasKey) {
    const keyX = 680;
    const keyY = 466;
    const glint = 0.7 + Math.sin(time * 3) * 0.3;
    ctx.strokeStyle = `rgba(232, 182, 76, ${glint})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(keyX, keyY, 7, 0, Math.PI * 2);
    ctx.moveTo(keyX + 7, keyY);
    ctx.lineTo(keyX + 24, keyY);
    ctx.moveTo(keyX + 18, keyY);
    ctx.lineTo(keyX + 18, keyY + 6);
    ctx.moveTo(keyX + 24, keyY);
    ctx.lineTo(keyX + 24, keyY + 6);
    ctx.stroke();
  }
}
