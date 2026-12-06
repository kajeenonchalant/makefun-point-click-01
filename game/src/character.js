// The lighthouse keeper: a tall, bearded figure in a long oilskin coat,
// drawn as a readable silhouette against the cottage wall, lantern in hand.
import { PALETTE } from './config.js';

export const KEEPER_X = 585;
export const KEEPER_Y = 400;
export const KEEPER_WIDTH = 92;
export const KEEPER_HEIGHT = 168;

/** Draw the keeper standing by the cottage door. */
export function drawKeeper(ctx, state, time) {
  const x = KEEPER_X;
  const y = KEEPER_Y;
  const sway = Math.sin(time * 0.8) * 2;
  // Soft shadow on the ground.
  ctx.fillStyle = 'rgba(20, 16, 32, 0.4)';
  ctx.beginPath();
  ctx.ellipse(x + 46, y + KEEPER_HEIGHT, 52, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  // Long coat.
  ctx.fillStyle = '#4a3a52';
  ctx.beginPath();
  ctx.moveTo(x + 18, y + 46);
  ctx.quadraticCurveTo(x + 46, y + 34, x + 74, y + 46);
  ctx.lineTo(x + 82, y + 158);
  ctx.quadraticCurveTo(x + 46, y + 168, x + 10, y + 158);
  ctx.closePath();
  ctx.fill();
  // Coat collar and buttons.
  ctx.fillStyle = '#332842';
  ctx.beginPath();
  ctx.moveTo(x + 32, y + 48);
  ctx.lineTo(x + 46, y + 62);
  ctx.lineTo(x + 60, y + 48);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.gold;
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.arc(x + 46, y + 78 + i * 22, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
  // Head and grey beard.
  ctx.fillStyle = '#d9a06a';
  ctx.beginPath();
  ctx.arc(x + 46, y + 26, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8e0d0';
  ctx.beginPath();
  ctx.moveTo(x + 30, y + 30);
  ctx.quadraticCurveTo(x + 46, y + 28, x + 62, y + 30);
  ctx.quadraticCurveTo(x + 58, y + 52, x + 46, y + 54);
  ctx.quadraticCurveTo(x + 34, y + 52, x + 30, y + 30);
  ctx.closePath();
  ctx.fill();
  // Wide-brimmed hat.
  ctx.fillStyle = '#2e2438';
  ctx.beginPath();
  ctx.ellipse(x + 46, y + 12, 30, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(x + 30, y - 8, 32, 18);
  // Eyes, watching the courier.
  ctx.fillStyle = '#1e1626';
  ctx.beginPath();
  ctx.arc(x + 39, y + 24, 2, 0, Math.PI * 2);
  ctx.arc(x + 53, y + 24, 2, 0, Math.PI * 2);
  ctx.fill();
  // Arm holding a lantern out toward the player.
  ctx.strokeStyle = '#4a3a52';
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 68, y + 62);
  ctx.quadraticCurveTo(x + 88, y + 84, x + 92 + sway, y + 104);
  ctx.stroke();
  // The lantern, glowing warm.
  const lx = x + 92 + sway;
  const ly = y + 112;
  const glow = ctx.createRadialGradient(lx, ly, 4, lx, ly, 46);
  glow.addColorStop(0, 'rgba(255, 207, 122, 0.85)');
  glow.addColorStop(1, 'rgba(255, 207, 122, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(lx - 46, ly - 46, 92, 92);
  ctx.fillStyle = '#2e2438';
  ctx.fillRect(lx - 8, ly - 14, 16, 28);
  ctx.fillStyle = PALETTE.windowGlow;
  ctx.fillRect(lx - 5, ly - 10, 10, 20);
  // A small "!" bubble above him until the player first talks to him.
  if (!state.talkedToKeeper) {
    ctx.fillStyle = '#f2e6c8';
    ctx.beginPath();
    ctx.arc(x + 78, y - 34, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x + 70, y - 22);
    ctx.lineTo(x + 76, y - 8);
    ctx.lineTo(x + 82, y - 24);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#a03a30';
    ctx.font = 'bold 20px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('!', x + 78, y - 27);
  }
}
