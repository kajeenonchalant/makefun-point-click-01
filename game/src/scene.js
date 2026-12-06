// The painted scene: a dusk coast, a keeper's cottage and the lighthouse of
// Marrow Bay. Everything is drawn procedurally on the canvas — layered
// gradients, soft brush strokes and a seeded texture — so the picture is
// original art made by this code and looks the same on every run.
import { CANVAS_WIDTH, PALETTE, SCENE_HEIGHT, mulberry32 } from './config.js';

const SUN_X = 330;
const SUN_Y = 430;
const SEA_Y = 470;

/** Paint a soft vertical gradient across a rectangle. */
function verticalGradient(ctx, x, y, width, height, stops) {
  const gradient = ctx.createLinearGradient(x, y, x, y + height);
  for (const [offset, color] of stops) gradient.addColorStop(offset, color);
  ctx.fillStyle = gradient;
  ctx.fillRect(x, y, width, height);
}

/** Scatter short translucent brush strokes for a painted texture. */
function brushStrokes(ctx, random, x, y, width, height, colors, count, maxLength) {
  for (let i = 0; i < count; i += 1) {
    const sx = x + random() * width;
    const sy = y + random() * height;
    const length = 8 + random() * maxLength;
    const angle = (random() - 0.5) * 0.9;
    ctx.strokeStyle = colors[Math.floor(random() * colors.length)];
    ctx.globalAlpha = 0.08 + random() * 0.14;
    ctx.lineWidth = 2 + random() * 5;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + Math.cos(angle) * length, sy + Math.sin(angle) * length);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

/** The dusk sky, the low sun and a few slow clouds. */
function paintSky(ctx, random, time) {
  verticalGradient(ctx, 0, 0, CANVAS_WIDTH, SEA_Y, [
    [0, PALETTE.skyTop],
    [0.45, PALETTE.skyMid],
    [1, PALETTE.skyLow],
  ]);
  // Low sun, half sunk behind the sea.
  const glow = ctx.createRadialGradient(SUN_X, SUN_Y, 10, SUN_X, SUN_Y, 190);
  glow.addColorStop(0, 'rgba(255, 217, 160, 0.95)');
  glow.addColorStop(0.35, 'rgba(255, 170, 110, 0.55)');
  glow.addColorStop(1, 'rgba(255, 150, 90, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(SUN_X - 200, SUN_Y - 200, 400, 400);
  ctx.fillStyle = PALETTE.sunCore;
  ctx.beginPath();
  ctx.arc(SUN_X, SUN_Y, 46, 0, Math.PI * 2);
  ctx.fill();
  // Clouds drift slowly; in a staged screenshot time is frozen, so they sit still.
  const clouds = [
    { x: 120, y: 90, w: 260, drift: 6 },
    { x: 620, y: 60, w: 320, drift: 10 },
    { x: 980, y: 130, w: 240, drift: 4 },
  ];
  for (const cloud of clouds) {
    const cx = cloud.x + Math.sin(time * 0.05 + cloud.drift) * 8;
    ctx.fillStyle = 'rgba(216, 164, 178, 0.5)';
    ctx.beginPath();
    ctx.ellipse(cx, cloud.y, cloud.w / 2, 26, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 60, cloud.y + 10, cloud.w / 3, 18, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Early stars in the upper sky.
  for (let i = 0; i < 40; i += 1) {
    const sx = random() * CANVAS_WIDTH;
    const sy = random() * 150;
    ctx.fillStyle = `rgba(255, 244, 214, ${0.25 + random() * 0.55})`;
    ctx.fillRect(sx, sy, 2, 2);
  }
  brushStrokes(ctx, random, 0, 0, CANVAS_WIDTH, SEA_Y, ['#f7c9a0', '#b06a8a', '#5a3a6e'], 130, 60);
}

/** The sea: a dark band with a bright sun-road and painted wave strokes. */
function paintSea(ctx, random, time) {
  verticalGradient(ctx, 0, SEA_Y, CANVAS_WIDTH, 92, [
    [0, PALETTE.seaLight],
    [0.35, '#8a5a6a'],
    [1, PALETTE.seaDeep],
  ]);
  // The sun's road on the water.
  const road = ctx.createLinearGradient(SUN_X - 90, SEA_Y, SUN_X + 90, SEA_Y);
  road.addColorStop(0, 'rgba(255, 200, 130, 0)');
  road.addColorStop(0.5, 'rgba(255, 200, 130, 0.75)');
  road.addColorStop(1, 'rgba(255, 200, 130, 0)');
  ctx.fillStyle = road;
  ctx.fillRect(SUN_X - 90, SEA_Y, 180, 92);
  for (let i = 0; i < 46; i += 1) {
    const waveY = SEA_Y + 6 + random() * 80;
    const waveX = SUN_X - 110 + random() * 220;
    const wobble = Math.sin(time * 0.6 + i) * 4;
    ctx.strokeStyle = `rgba(255, 214, 150, ${0.18 + random() * 0.3})`;
    ctx.lineWidth = 1.5 + random() * 2;
    ctx.beginPath();
    ctx.moveTo(waveX + wobble, waveY);
    ctx.lineTo(waveX + 26 + random() * 40 + wobble, waveY);
    ctx.stroke();
  }
  brushStrokes(ctx, random, 0, SEA_Y, CANVAS_WIDTH, 92, ['#2a4a6e', '#e08a5a'], 60, 46);
}

/** Rocky headland the cottage and lighthouse stand on. */
function paintHeadland(ctx, random) {
  ctx.fillStyle = PALETTE.rockDark;
  ctx.beginPath();
  ctx.moveTo(0, SCENE_HEIGHT);
  ctx.lineTo(0, 560);
  ctx.quadraticCurveTo(220, 520, 430, 556);
  ctx.quadraticCurveTo(640, 590, 860, 556);
  ctx.quadraticCurveTo(1080, 524, CANVAS_WIDTH, 560);
  ctx.lineTo(CANVAS_WIDTH, SCENE_HEIGHT);
  ctx.closePath();
  ctx.fill();
  // Lighter rock faces and painted cracks.
  ctx.fillStyle = PALETTE.rockLight;
  ctx.beginPath();
  ctx.moveTo(60, 600);
  ctx.quadraticCurveTo(180, 566, 330, 592);
  ctx.quadraticCurveTo(220, 606, 120, 620);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(900, 596);
  ctx.quadraticCurveTo(1020, 566, 1180, 592);
  ctx.quadraticCurveTo(1060, 610, 960, 616);
  ctx.closePath();
  ctx.fill();
  brushStrokes(ctx, random, 0, 540, CANVAS_WIDTH, 100, ['#8a7a92', '#2e2840', '#c9a06a'], 90, 40);
  // Tufts of grass along the cliff edge.
  ctx.strokeStyle = '#7a8a4a';
  ctx.lineWidth = 2;
  for (let i = 0; i < 60; i += 1) {
    const gx = random() * CANVAS_WIDTH;
    const gy = 556 + random() * 26;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx - 4, gy - 10 - random() * 8);
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx + 4, gy - 10 - random() * 8);
    ctx.stroke();
  }
}

/** The keeper's cottage with a warm window and a tiled roof. */
function paintCottage(ctx, lampLit) {
  const x = 640;
  const y = 420;
  // Walls.
  ctx.fillStyle = PALETTE.cottageWall;
  ctx.fillRect(x, y, 190, 130);
  // Roof.
  ctx.fillStyle = PALETTE.cottageRoof;
  ctx.beginPath();
  ctx.moveTo(x - 18, y + 4);
  ctx.lineTo(x + 95, y - 58);
  ctx.lineTo(x + 208, y + 4);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(60, 30, 20, 0.5)';
  ctx.lineWidth = 2;
  for (let i = 1; i < 5; i += 1) {
    ctx.beginPath();
    ctx.moveTo(x - 6 + i * 38, y - 8 - i * 10);
    ctx.lineTo(x - 6 + i * 38, y + 2);
    ctx.stroke();
  }
  // Chimney with a wisp of smoke.
  ctx.fillStyle = '#7a4a42';
  ctx.fillRect(x + 148, y - 66, 26, 52);
  ctx.fillStyle = 'rgba(230, 220, 210, 0.5)';
  ctx.beginPath();
  ctx.ellipse(x + 165, y - 84, 10, 16, 0.2, 0, Math.PI * 2);
  ctx.ellipse(x + 174, y - 104, 13, 20, 0.3, 0, Math.PI * 2);
  ctx.fill();
  // Door.
  ctx.fillStyle = '#5a3a28';
  ctx.fillRect(x + 78, y + 62, 44, 68);
  ctx.fillStyle = PALETTE.gold;
  ctx.beginPath();
  ctx.arc(x + 114, y + 98, 3, 0, Math.PI * 2);
  ctx.fill();
  // Window, glowing warm.
  ctx.fillStyle = '#3a2a1e';
  ctx.fillRect(x + 18, y + 34, 44, 44);
  ctx.fillStyle = PALETTE.windowGlow;
  ctx.fillRect(x + 22, y + 38, 36, 36);
  ctx.strokeStyle = '#3a2a1e';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + 40, y + 38);
  ctx.lineTo(x + 40, y + 74);
  ctx.moveTo(x + 22, y + 56);
  ctx.lineTo(x + 58, y + 56);
  ctx.stroke();
  // The brass key glints on the windowsill when it is still there to take.
  if (!lampLit) {
    ctx.fillStyle = 'rgba(255, 207, 122, 0.25)';
    ctx.beginPath();
    ctx.ellipse(x + 40, y + 84, 34, 10, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** The lighthouse tower; its lamp room glows and throws a beam once lit. */
function paintLighthouse(ctx, lit, time) {
  const x = 1085;
  const top = 96;
  const base = 566;
  // Tapered tower.
  ctx.fillStyle = PALETTE.lighthouseStone;
  ctx.beginPath();
  ctx.moveTo(x - 26, base);
  ctx.lineTo(x - 14, top + 66);
  ctx.lineTo(x + 54, top + 66);
  ctx.lineTo(x + 66, base);
  ctx.closePath();
  ctx.fill();
  // Red bands.
  ctx.fillStyle = PALETTE.lighthouseBand;
  ctx.beginPath();
  ctx.moveTo(x - 21, base - 120);
  ctx.lineTo(x - 17, base - 168);
  ctx.lineTo(x + 57, base - 168);
  ctx.lineTo(x + 61, base - 120);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x - 16, top + 120);
  ctx.lineTo(x - 13, top + 84);
  ctx.lineTo(x + 53, top + 84);
  ctx.lineTo(x + 56, top + 120);
  ctx.closePath();
  ctx.fill();
  // Lamp room and cap.
  ctx.fillStyle = '#2e2438';
  ctx.fillRect(x - 18, top + 22, 76, 44);
  ctx.fillStyle = lit ? '#ffe9a8' : '#8a7a5a';
  ctx.fillRect(x - 12, top + 28, 64, 32);
  ctx.fillStyle = '#a03a30';
  ctx.beginPath();
  ctx.moveTo(x - 24, top + 24);
  ctx.lineTo(x + 20, top - 8);
  ctx.lineTo(x + 64, top + 24);
  ctx.closePath();
  ctx.fill();
  // Small door at the tower's foot.
  ctx.fillStyle = '#4a3226';
  ctx.fillRect(x + 8, base - 52, 26, 52);
  if (lit) {
    // Warm halo around the lamp room.
    const halo = ctx.createRadialGradient(x + 20, top + 44, 8, x + 20, top + 44, 150);
    halo.addColorStop(0, 'rgba(255, 224, 150, 0.8)');
    halo.addColorStop(1, 'rgba(255, 224, 150, 0)');
    ctx.fillStyle = halo;
    ctx.fillRect(x - 130, top - 106, 300, 300);
    // Beam sweeping over the sea, slowly turning.
    const angle = -0.28 + Math.sin(time * 0.25) * 0.12;
    ctx.save();
    ctx.translate(x + 20, top + 44);
    ctx.rotate(angle);
    ctx.fillStyle = PALETTE.beam;
    ctx.beginPath();
    ctx.moveTo(0, -14);
    ctx.lineTo(-560, -90);
    ctx.lineTo(-560, 60);
    ctx.lineTo(0, 14);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

/** The winding path from the cottage door down to the shore. */
function paintPath(ctx) {
  ctx.fillStyle = '#c9a06a';
  ctx.beginPath();
  ctx.moveTo(700, 556);
  ctx.quadraticCurveTo(640, 590, 560, 612);
  ctx.quadraticCurveTo(480, 630, 420, SCENE_HEIGHT);
  ctx.lineTo(480, SCENE_HEIGHT);
  ctx.quadraticCurveTo(540, 622, 610, 606);
  ctx.quadraticCurveTo(680, 586, 740, 556);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(120, 84, 52, 0.5)';
  for (const [px, py] of [[660, 576], [600, 596], [540, 612], [490, 626]]) {
    ctx.beginPath();
    ctx.ellipse(px, py, 12, 5, 0.4, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** Paint the whole scene for the given state and animation time. */
export function paintScene(ctx, state, time) {
  const random = mulberry32(20261206);
  paintSky(ctx, random, time);
  paintSea(ctx, random, time);
  paintHeadland(ctx, random);
  paintPath(ctx);
  paintCottage(ctx, state.lampLit);
  paintLighthouse(ctx, state.lighthouseLit, time);
  // A few gulls cross the sky.
  ctx.strokeStyle = 'rgba(40, 30, 55, 0.8)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 3; i += 1) {
    const gx = 180 + i * 130 + Math.sin(time * 0.2 + i * 2) * 14;
    const gy = 150 + i * 36;
    ctx.beginPath();
    ctx.moveTo(gx - 10, gy);
    ctx.quadraticCurveTo(gx - 4, gy - 7, gx, gy);
    ctx.quadraticCurveTo(gx + 4, gy - 7, gx + 10, gy);
    ctx.stroke();
  }
}
