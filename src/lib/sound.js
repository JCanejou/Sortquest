let ctx = null;
let enabled = true;

export function setSoundEnabled(value) {
  enabled = value;
}

function audio() {
  if (!enabled) return null;
  try {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function tone(freq, start, duration, type = 'sine', volume = 0.18) {
  const ac = audio();
  if (!ac) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  const t = ac.currentTime + start;
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(volume, t + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
  osc.connect(gain).connect(ac.destination);
  osc.start(t);
  osc.stop(t + duration + 0.05);
}

export const sfx = {
  correct() {
    tone(660, 0, 0.12, 'triangle');
    tone(990, 0.09, 0.18, 'triangle');
  },
  wrong() {
    tone(196, 0, 0.22, 'square', 0.08);
    tone(155, 0.12, 0.26, 'square', 0.08);
  },
  pop() {
    tone(520, 0, 0.08, 'sine', 0.12);
  },
  win() {
    [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.25, 'triangle'));
  },
};
