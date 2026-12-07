// The cellar interior: a second painted room under the cottage — stone
// walls, wooden beams, a hanging oil lamp, barrels and crates, and the tin
// box where the wax seal glints. Same dusk palette as the coast outside
// (deep purple stone, warm lamp gold), so it reads as one place.
import { CANVAS_WIDTH, PALETTE, SCENE_HEIGHT, mulberry32 } from './config.js';

/** Paint the cellar interior for the given state and animation time. */
export function drawCellarInterior(ctx, state, time) {
  const random = mulberry32(20261207);
  // Stone walls: a deep purple gradient.
  const wall = ctx.createLinearGradient(0, 0, 0, SCENE_HEIGHT);
  wall.addColorStop(0, '#241a33');
  wall.addColorStop(0.6, '#1c1428');
  wall.addColorStop(1, '#140e1c');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, CANVAS_WIDTH, SCENE_HEIGHT);
  // Stone courses: faint block seams, deterministic so every run matches.
  ctx.strokeStyle = 'rgba(120, 100, 150, 0.16)';
  ctx.lineWidth = 2;
  for (let row = 0; row < 7; row += 1) {
    const y = 62 + row * 76;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(CANVAS_WIDTH, y);
    ctx.stroke();
    for (let i = 0; i < 9; i += 1) {
      const x = ((i * 173 + row * 89) % 1280) + 30;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + 76);
      ctx.stroke();
    }
  }
  // Wooden beams across the ceiling and posts at the sides.
  ctx.fillStyle = '#4a2e1e';
  ctx.fillRect(0, 26, CANVAS_WIDTH, 26);
  ctx.fillStyle = '#5a3a28';
  ctx.fillRect(0, 26, CANVAS_WIDTH, 8);
  for (const bx of [180, 640, 1100]) {
    ctx.fillStyle = '#4a2e1e';
    ctx.fillRect(bx, 52, 34, SCENE_HEIGHT - 52);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
    ctx.fillRect(bx + 24, 52, 10, SCENE_HEIGHT - 52);
  }
  // Stone floor.
  ctx.fillStyle = '#221a2e';
  ctx.fillRect(0, 540, CANVAS_WIDTH, SCENE_HEIGHT - 540);
  ctx.fillStyle = 'rgba(255, 207, 122, 0.06)';
  ctx.fillRect(0, 540, CANVAS_WIDTH, 6);
  for (let i = 0; i < 40; i += 1) {
    const fx = random() * CANVAS_WIDTH;
    const fy = 548 + random() * 84;
    ctx.strokeStyle = `rgba(180, 150, 200, ${0.05 + random() * 0.1})`;
    ctx.lineWidth = 2 + random() * 4;
    ctx.beginPath();
    ctx.moveTo(fx, fy);
    ctx.lineTo(fx + 20 + random() * 40, fy + (random() - 0.5) * 6);
    ctx.stroke();
  }
  // The ladder back up, right side, to a bright hatch opening.
  ctx.fillStyle = '#ffe9a8';
  ctx.beginPath();
  ctx.roundRect(1020, 0, 150, 58, 8);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 233, 168, 0.35)';
  ctx.fillRect(1020, 58, 150, 60);
  ctx.strokeStyle = '#6b4a2e';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(1050, 60);
  ctx.lineTo(1030, 540);
  ctx.moveTo(1140, 60);
  ctx.lineTo(1160, 540);
  ctx.stroke();
  ctx.lineWidth = 7;
  for (let i = 0; i < 6; i += 1) {
    const ry = 120 + i * 72;
    const rx1 = 1048 - i * 3;
    const rx2 = 1142 + i * 3;
    ctx.beginPath();
    ctx.moveTo(rx1, ry);
    ctx.lineTo(rx2, ry);
    ctx.stroke();
  }
  // Barrels of lamp oil, left.
  drawBarrel(ctx, 120, 470, 58, 76);
  drawBarrel(ctx, 210, 486, 50, 62);
  drawBarrel(ctx, 165, 396, 46, 54);
  // Crates, far right below the ladder.
  drawCrate(ctx, 1180, 480, 84, 64);
  drawCrate(ctx, 1200, 420, 64, 56);
  // The tin box on a low shelf, centre-left — where the seal glints.
  ctx.fillStyle = '#4a2e1e';
  ctx.fillRect(420, 452, 260, 14);
  ctx.fillRect(436, 466, 12, 74);
  ctx.fillRect(652, 466, 12, 74);
  ctx.fillStyle = '#7a7568';
  ctx.beginPath();
  ctx.roundRect(470, 392, 150, 62, 6);
  ctx.fill();
  ctx.fillStyle = '#8f8a7c';
  ctx.fillRect(470, 392, 150, 10);
  ctx.strokeStyle = 'rgba(30, 22, 16, 0.6)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(545, 392);
  ctx.lineTo(545, 454);
  ctx.stroke();
  // The red wax seal, glinting on the tin — the anchor stamp.
  const glint = 0.75 + Math.sin(time * 2.4) * 0.25;
  ctx.fillStyle = `rgba(160, 58, 48, ${glint})`;
  ctx.beginPath();
  ctx.arc(545, 380, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#f2e6c8';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(545, 372);
  ctx.lineTo(545, 388);
  ctx.moveTo(539, 376);
  ctx.lineTo(551, 376);
  ctx.moveTo(539, 386);
  ctx.quadraticCurveTo(545, 391, 551, 386);
  ctx.stroke();
  ctx.fillStyle = `rgba(255, 240, 200, ${0.5 + glint * 0.4})`;
  ctx.beginPath();
  ctx.arc(540, 374, 2.5, 0, Math.PI * 2);
  ctx.fill();
  // The hanging oil lamp, swaying gently, washing the room in warm gold.
  const sway = Math.sin(time * 0.7) * 6;
  const lampX = 760 + sway;
  const lampY = 190;
  ctx.strokeStyle = '#3a2a1e';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(760, 52);
  ctx.lineTo(lampX, lampY - 22);
  ctx.stroke();
  const glow = ctx.createRadialGradient(lampX, lampY, 6, lampX, lampY, 280);
  glow.addColorStop(0, 'rgba(255, 207, 122, 0.75)');
  glow.addColorStop(0.5, 'rgba(255, 190, 100, 0.22)');
  glow.addColorStop(1, 'rgba(255, 190, 100, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(lampX - 280, lampY - 280, 560, 560);
  ctx.fillStyle = '#2e2438';
  ctx.beginPath();
  ctx.roundRect(lampX - 16, lampY - 22, 32, 52, 6);
  ctx.fill();
  ctx.fillStyle = PALETTE.windowGlow;
  ctx.fillRect(lampX - 10, lampY - 14, 20, 36);
  ctx.fillStyle = '#2e2438';
  ctx.beginPath();
  ctx.moveTo(lampX - 20, lampY - 22);
  ctx.lineTo(lampX, lampY - 34);
  ctx.lineTo(lampX + 20, lampY - 22);
  ctx.closePath();
  ctx.fill();
  // Cobwebs in the far corner, and a scatter of old oil tins.
  ctx.strokeStyle = 'rgba(220, 210, 230, 0.28)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 4; i += 1) {
    ctx.beginPath();
    ctx.moveTo(0, 120 + i * 26);
    ctx.quadraticCurveTo(60, 110 + i * 26, 120, 60 + i * 30);
    ctx.stroke();
  }
  ctx.fillStyle = '#6b6258';
  for (const [tx, ty] of [[330, 520], [356, 528], [700, 530]]) {
    ctx.beginPath();
    ctx.roundRect(tx, ty, 26, 18, 3);
    ctx.fill();
  }
}

/** A wooden barrel with iron bands. */
function drawBarrel(ctx, x, y, width, height) {
  ctx.fillStyle = '#6b4a2e';
  ctx.beginPath();
  ctx.ellipse(x + width / 2, y + height, width / 2, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(x, y, width, height);
  ctx.beginPath();
  ctx.ellipse(x + width / 2, y, width / 2, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#7d5a38';
  ctx.fillRect(x + 4, y + 6, width - 8, height - 12);
  ctx.strokeStyle = '#2e2438';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x, y + height * 0.25);
  ctx.lineTo(x + width, y + height * 0.25);
  ctx.moveTo(x, y + height * 0.75);
  ctx.lineTo(x + width, y + height * 0.75);
  ctx.stroke();
}

/** A wooden crate with a nailed lid. */
function drawCrate(ctx, x, y, width, height) {
  ctx.fillStyle = '#7a5a38';
  ctx.fillRect(x, y, width, height);
  ctx.strokeStyle = '#4a3226';
  ctx.lineWidth = 3;
  ctx.strokeRect(x + 3, y + 3, width - 6, height - 6);
  ctx.beginPath();
  ctx.moveTo(x + 3, y + 3);
  ctx.lineTo(x + width - 3, y + height - 3);
  ctx.moveTo(x + width - 3, y + 3);
  ctx.lineTo(x + 3, y + height - 3);
  ctx.stroke();
}
