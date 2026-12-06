// Dialogue: the keeper's lines, and the bar that shows them. The keeper
// remembers what the courier has done — his lines change with the story,
// and he repeats himself differently the second time he is asked.
import { CANVAS_WIDTH, DIALOGUE_HEIGHT, DIALOGUE_Y, PALETTE } from './config.js';

/** Show a line in the dialogue bar. */
export function say(state, speaker, text) {
  state.dialogue = { speaker, text };
}

/** Clear the dialogue bar. */
export function clearDialogue(state) {
  state.dialogue = null;
}

/** The keeper's greeting, which changes as the puzzle chain moves on. */
export function keeperLine(state) {
  state.keeperChats += 1;
  if (state.lighthouseLit) return 'You did it, courier. The light is back — Marrow Bay can find its way home.';
  if (state.hasSeal) return 'The seal! The lighthouse only wakes for the letter’s own seal. Go on — climb up and light her.';
  if (state.cellarOpen) return 'The cellar keeps the old seal in a tin box. Take it, and mind the damp.';
  if (state.lampLit) return 'Good, your lamp burns. The cellar is dark as a held breath — you will need that light in there.';
  if (state.hasKey) return 'The brass key opens the cellar hatch, down by the rocks. The seal you need is in there.';
  if (state.keeperChats > 1) return 'Still here? The brass key is on my windowsill, courier. Take it — the tide waits for no one.';
  return 'A letter, at dusk? You must be the courier from the mainland. The brass key is on my windowsill — take it, and mind the cellar hatch.';
}

/** The courier's own thoughts, shown when a hotspot cannot be used yet. */
export function courierThought(state, reason) {
  say(state, 'You', reason);
}

/** Draw the dialogue bar: speaker name and the spoken line. */
export function drawDialogueBar(ctx, state) {
  ctx.fillStyle = '#241d33';
  ctx.fillRect(0, DIALOGUE_Y, CANVAS_WIDTH, DIALOGUE_HEIGHT);
  ctx.fillStyle = 'rgba(232, 182, 76, 0.6)';
  ctx.fillRect(0, DIALOGUE_Y, CANVAS_WIDTH, 2);
  const dialogue = state.dialogue;
  if (!dialogue) {
    ctx.fillStyle = '#b8a8c8';
    ctx.font = 'italic 17px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText(state.hint, 28, DIALOGUE_Y + 48);
    return;
  }
  ctx.fillStyle = PALETTE.gold;
  ctx.font = 'bold 16px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(dialogue.speaker, 28, DIALOGUE_Y + 26);
  ctx.fillStyle = '#f2e6c8';
  ctx.font = '19px Georgia, serif';
  wrapText(ctx, dialogue.text, 28, DIALOGUE_Y + 54, CANVAS_WIDTH - 56, 24);
}

/** Wrap text onto lines inside the dialogue bar. */
function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let lineY = y;
  for (const word of words) {
    const test = line === '' ? word : `${line} ${word}`;
    if (ctx.measureText(test).width > maxWidth && line !== '') {
      ctx.fillText(line, x, lineY);
      line = word;
      lineY += lineHeight;
    } else {
      line = test;
    }
  }
  ctx.fillText(line, x, lineY);
}
