// Tiny WebAudio synth: soft blips for clicks, a warm chime for a solved
// step, and a low bell for the ending. No audio files — every sound is
// synthesised, and nothing plays until the player first interacts.
let audioContext = null;

/** Create (or reuse) the audio context, only after a user gesture. */
function ensureAudio() {
  if (audioContext) return audioContext;
  const AudioContextClass = window.AudioContext ?? window.webkitAudioContext;
  if (!AudioContextClass) return null;
  audioContext = new AudioContextClass();
  return audioContext;
}

/** Play one short sine tone. */
function tone(frequency, seconds, volume, when = 0) {
  const ctx = ensureAudio();
  if (!ctx) return;
  const start = ctx.currentTime + when;
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = 'sine';
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(volume, start + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + seconds);
  oscillator.connect(gain);
  gain.connect(ctx.destination);
  oscillator.start(start);
  oscillator.stop(start + seconds + 0.05);
}

/** A soft click for any hotspot. */
export function playClick() {
  tone(620, 0.08, 0.12);
}

/** A warm two-note chime when a puzzle step is solved. */
export function playChime() {
  tone(523.25, 0.25, 0.14);
  tone(783.99, 0.4, 0.12, 0.09);
}

/** A low bell for the lighthouse lighting and the ending. */
export function playBell() {
  tone(196, 1.1, 0.16);
  tone(392, 0.9, 0.1, 0.05);
  tone(587.33, 0.7, 0.07, 0.1);
}

/** A gentle thud for a blocked or failed action. */
export function playThud() {
  tone(140, 0.16, 0.14);
}
