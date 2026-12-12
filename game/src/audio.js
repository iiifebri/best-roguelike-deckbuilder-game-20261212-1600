// Generated WebAudio sound: paper swishes, stamp thumps, plucked notes and a
// quiet sea. No audio files, and nothing starts before the first interaction.
let ctx = null;
let master = null;
let muted = false;
let ambienceTimer = null;

export function initAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = muted ? 0 : 0.5;
  master.connect(ctx.destination);
  startSea();
}

export function toggleMute() {
  muted = !muted;
  if (master) master.gain.value = muted ? 0 : 0.5;
  return muted;
}
export function isMuted() { return muted; }

function tone(freqFrom, freqTo, seconds, type = 'sine', gain = 0.18, delay = 0) {
  if (!ctx) return;
  const t = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freqFrom, t);
  osc.frequency.exponentialRampToValueAtTime(Math.max(30, freqTo), t + seconds);
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + seconds);
  osc.connect(g).connect(master);
  osc.start(t);
  osc.stop(t + seconds + 0.02);
}

function noise(seconds, filterFreq, gain = 0.12, delay = 0) {
  if (!ctx) return;
  const t = ctx.currentTime + delay;
  const len = Math.max(1, Math.floor(ctx.sampleRate * seconds));
  const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = filterFreq;
  const g = ctx.createGain();
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + seconds);
  src.connect(filter).connect(g).connect(master);
  src.start(t);
}

export function playStamp() {
  noise(0.09, 1800, 0.1);
  tone(160, 70, 0.12, 'sine', 0.22);
}
export function playDamage(amount = 6) {
  tone(120 + amount * 6, 60, 0.14, 'triangle', 0.2);
  noise(0.06, 700, 0.08);
}
export function playBlock() { tone(220, 180, 0.09, 'triangle', 0.16); }
export function playDraft() {
  tone(659, 659, 0.22, 'triangle', 0.14);
  tone(880, 880, 0.3, 'triangle', 0.14, 0.12);
}
export function playVictory() {
  [523, 659, 784, 1047].forEach((f, i) => tone(f, f, 0.5, 'triangle', 0.16, i * 0.16));
}
export function playDefeat() {
  tone(392, 392, 0.4, 'triangle', 0.16);
  tone(262, 247, 0.7, 'triangle', 0.16, 0.3);
}
export function playCoin() { tone(1319, 1568, 0.12, 'sine', 0.1); }

function startSea() {
  // Filtered noise loop with a slow gain swell, plus a sparse pentatonic
  // pluck every few seconds. Original, quiet, and easy to mute.
  const len = ctx.sampleRate * 2;
  const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) {
    last = last * 0.96 + (Math.random() * 2 - 1) * 0.04;
    data[i] = last * 3;
  }
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  src.loop = true;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 420;
  const g = ctx.createGain();
  g.gain.value = 0.05;
  const lfo = ctx.createOscillator();
  lfo.frequency.value = 0.09;
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 0.025;
  lfo.connect(lfoGain).connect(g.gain);
  src.connect(filter).connect(g).connect(master);
  src.start();
  lfo.start();
  const scale = [523, 587, 659, 784, 880];
  const pluck = () => {
    const note = scale[Math.floor(Math.random() * scale.length)];
    if (!muted) tone(note, note, 0.6, 'triangle', 0.035);
    ambienceTimer = setTimeout(pluck, 4000 + Math.random() * 3000);
  };
  ambienceTimer = setTimeout(pluck, 2500);
}
