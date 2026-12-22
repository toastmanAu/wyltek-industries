// Sound effects are made in the browser. Music is the MP3s listed in window.GAME.music, shuffled.
let ac, fx, band, el, list = [], bag = [], cur = -1, ready = false, fails = 0, asked = 0, blob, told = () => {};
export const on = { fx: true, tune: true };
const MUSIC = 0.5; // how loud the music sits under the sound effects
// Claude's preview frame can't stream its own files into the mixer, so there each track is fetched whole first.
const preview = !!window.claude;
// A moment of silence, played on the first tap so phones allow the player to start tracks later.
const HUSH = 'data:audio/wav;base64,UklGRhQBAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YfAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIA=';

export const file = () => cur < 0 ? null : `music/${list[cur][0]}.mp3`;
export const title = () => cur < 0 ? '' : list[cur][1];
export function setMusic(tracks, onChange) { list = tracks || []; told = onChange; if (list.length) next(); }
// Every track plays once before any comes round again, and never the same one twice in a row.
function deal() {
  if (!bag.length) {
    bag = list.map((_, i) => i);
    for (let i = bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [bag[i], bag[j]] = [bag[j], bag[i]]; }
    if (bag.length > 1 && bag.at(-1) === cur) bag.unshift(bag.pop());
  }
  return bag.pop();
}
export function next() { if (!list.length) return; cur = deal(); ready = false; told(title()); if (el && on.tune) load(); }
async function load() {
  const mine = ++asked; ready = true;
  try {
    if (preview) {
      if (el.paused && !blob) el.src = HUSH, el.play().catch(() => {});
      const b = await (await fetch(file())).blob(); if (mine !== asked) return;
      if (blob) URL.revokeObjectURL(blob); el.src = blob = URL.createObjectURL(b);
    } else el.src = file();
    if (on.tune && !document.hidden) await el.play();
  } catch (e) { if (mine === asked && preview && e.name === 'TypeError') lost(); }
}
function lost() { if (++fails < 5) setTimeout(next, 800); else told('Music is not available'); }

// Safe to call on every tap: phones only allow sound from a tap, and may stop it when a call or another app cuts in.
export function start() {
  try {
    if (!ac) {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      const out = ac.createDynamicsCompressor(); out.connect(ac.destination);
      fx = ac.createGain(); fx.gain.value = 0.5; fx.connect(out);
      band = ac.createGain(); band.gain.value = MUSIC; band.connect(ac.destination);
      if (list.length) {
        el = new Audio(); el.preload = 'auto';
        ac.createMediaElementSource(el).connect(band);
        el.addEventListener('playing', () => { if (el.duration > 1) fails = 0; });
        el.addEventListener('ended', () => { if (el.duration > 1) next(); });
        el.addEventListener('error', () => { if (el.src !== HUSH) lost(); });
      }
    }
    if (ac.state !== 'running') ac.resume();
    if (el && on.tune && cur >= 0) { if (!ready) load(); else if (el.paused && el.currentSrc && !el.ended) el.play().catch(() => {}); }
  } catch { /* the game is fine without sound */ }
}
export const started = () => !!ac;
export function rest() { el?.pause(); ac?.suspend(); }
export function setTune(v) { on.tune = v; if (v) start(); else { asked++; if (el && !el.currentTime) ready = false; el?.pause(); } }
function note(dest, f, at, len, type, vol, to) {
  const o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.setValueAtTime(f, at); if (to) o.frequency.exponentialRampToValueAtTime(to, at + len);
  g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(vol, at + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, at + len);
  o.connect(g).connect(dest); o.start(at); o.stop(at + len + 0.02);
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
