// All sound is made in the browser. The tune is "Deck the Halls", a traditional carol.
let ac, fx, tune, timer, beat = 0, next = 0;
export const on = { fx: true, tune: true };
const hz = n => 440 * 2 ** ((n - 69) / 12);
export function start() {
  try {
    if (!ac) {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      const out = ac.createDynamicsCompressor(); out.connect(ac.destination);
      fx = ac.createGain(); fx.gain.value = 0.5; fx.connect(out);
      tune = ac.createGain(); tune.gain.value = on.tune ? 0.16 : 0; tune.connect(out);
    }
    if (ac.state !== 'running') ac.resume();
    if (!timer) { next = ac.currentTime + 0.1; timer = setInterval(play, 120); }
  } catch { /* the game is fine without sound */ }
}
export function rest() { clearInterval(timer); timer = 0; ac?.suspend(); }
export function setTune(v) { on.tune = v; if (tune) tune.gain.value = v ? 0.16 : 0; }
function note(dest, f, at, len, type, vol, to) {
  const o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.setValueAtTime(f, at); if (to) o.frequency.exponentialRampToValueAtTime(to, at + len);
  g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(vol, at + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, at + len);
  o.connect(g).connect(dest); o.start(at); o.stop(at + len + 0.02);
}
const A = [[72, 1.5], [70, .5], [69, 1], [67, 1], [65, 1], [67, 1], [69, 1], [65, 1], [67, .5], [69, .5], [70, .5], [67, .5], [69, 1.5], [67, .5], [65, 1], [64, 1], [65, 2]];
const B = [[67, 1.5], [69, .5], [70, 1], [67, 1], [69, 1.5], [70, .5], [72, 1], [67, 1], [69, .5], [71, .5], [72, 1], [74, .5], [76, .5], [77, 1], [76, 1], [74, 1], [72, 2]];
const C = [[72, 1.5], [70, .5], [69, 1], [67, 1], [65, 1], [67, 1], [69, 1], [65, 1], [74, .5], [74, .5], [74, .5], [74, .5], [72, 1.5], [70, .5], [69, 1], [67, 1], [65, 2]];
const SONG = [...A, ...A, ...B, ...C, [0, 4]];
function play() {
  if (ac.state !== 'running') return;
  if (next < ac.currentTime - 0.5) next = ac.currentTime + 0.1;
  while (next < ac.currentTime + 0.3) {
    const [n, len] = SONG[beat++ % SONG.length], s = len * 0.36;
    if (n && on.tune) { note(tune, hz(n + 12), next, 0.9, 'sine', 0.8); note(tune, hz(n + 24), next, 0.3, 'triangle', 0.18); if (len >= 1) note(tune, hz(n - 12), next, 0.7, 'triangle', 0.35); }
    next += s;
  }
}
const last = {};
const S = {
  shot: t => note(fx, 620, t, 0.07, 'triangle', 0.12, 260), lob: t => note(fx, 180, t, 0.16, 'sine', 0.3, 420), sweep: t => note(fx, 300, t, 0.09, 'triangle', 0.16, 140),
  frost: t => { note(fx, 1900, t, 0.25, 'sine', 0.07, 900); note(fx, 2500, t + 0.04, 0.2, 'sine', 0.05, 1300); }, snipe: t => note(fx, 900, t, 0.13, 'sawtooth', 0.13, 70),
  charge: t => { for (let i = 0; i < 4; i++) note(fx, 2300 + i * 120, t + i * 0.07, 0.12, 'sine', 0.09); }, burst: t => note(fx, 190, t, 0.18, 'triangle', 0.28, 50),
  coin: t => { note(fx, 988, t, 0.07, 'square', 0.045); note(fx, 1319, t + 0.06, 0.16, 'square', 0.045); }, build: t => { note(fx, 260, t, 0.1, 'triangle', 0.35, 390); note(fx, 520, t + 0.07, 0.14, 'triangle', 0.25); },
  up: t => [523, 659, 784].forEach((f, i) => note(fx, f, t + i * 0.07, 0.2, 'triangle', 0.25)), no: t => note(fx, 170, t, 0.15, 'square', 0.08, 120), steal: t => { note(fx, 420, t, 0.4, 'sawtooth', 0.13, 110); },
  wave: t => { note(fx, 196, t, 0.3, 'sawtooth', 0.1); note(fx, 294, t + 0.18, 0.5, 'sawtooth', 0.1); }, win: t => [523, 659, 784, 1047, 1319].forEach((f, i) => note(fx, f, t + i * 0.12, 0.5, 'triangle', 0.28)), lose: t => [392, 349, 294, 220].forEach((f, i) => note(fx, f, t + i * 0.2, 0.45, 'triangle', 0.28)),
};
export function sfx(k) {
  if (!ac || !on.fx || !S[k] || ac.state !== 'running') return;
  const t = ac.currentTime; if (t - (last[k] || 0) < 0.06) return; last[k] = t; S[k](t);
}
