import * as S from './sim.js';
import * as sound from './sound.js';
import * as chain from './chain.js';
import { createView, portraits } from './view.js';
import { GOBLIN_MODELS } from './models.js';

const $ = id => document.getElementById(id), D = S.DEFENDERS, cfg = window.GAME;
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), nf = n => Math.floor(n).toLocaleString();
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('12waves.' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('12waves.' + k, JSON.stringify(v)); } catch { /* private mode */ } } };
const COIN = '<span class="coin"></span>';

// ---------- the coin ----------
const coinCanvas = document.createElement('canvas'); coinCanvas.width = coinCanvas.height = 128;
function drawCoin(img) {
  const g = coinCanvas.getContext('2d'), circle = (r, f) => { g.fillStyle = f; g.beginPath(); g.arc(64, 64, r, 0, 7); g.fill(); };
  g.clearRect(0, 0, 128, 128); circle(63, '#a86d0c'); circle(59, '#ffd766'); circle(50, '#e9a41f');
  if (img) { const k = 64 / Math.max(img.width, img.height), w = img.width * k, h = img.height * k; g.drawImage(img, 64 - w / 2, 64 - h / 2, w, h); }
  else { g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.font = '76px "Lilita One", Arial Black, sans-serif'; g.fillStyle = '#8f5a06'; g.fillText('N', 64, 94); g.fillStyle = '#fff6da'; g.fillText('N', 64, 90); }
  document.documentElement.style.setProperty('--coin', `url(${coinCanvas.toDataURL()})`);
  view?.setCoin(coinCanvas);
}

// ---------- state ----------
let view, art = {}, g = S.newGame(), picked = null, cell = null, unit = null, speed = 1, paused = true, playing = false, saved = store.get('game', null), ended = false, held = 0;
drawCoin();
try { art = { ...portraits(), ...portraits(Object.keys(GOBLIN_MODELS), GOBLIN_MODELS) }; view = createView($('view'), coinCanvas); }
catch (e) { console.error(e); $('play').textContent = 'This browser cannot show 3D'; $('play').disabled = true; throw e; }
document.fonts?.load('76px "Lilita One"').then(() => cfg.coinImage || drawCoin()).catch(() => {});
if (cfg.coinImage) { const i = new Image(); i.onload = () => drawCoin(i); i.src = cfg.coinImage; }
Object.assign(sound.on, store.get('sound', {}));

// ---------- music ----------
function music() { const off = !sound.on.tune; $('player').classList.toggle('muted', off); $('mute').setAttribute('aria-pressed', off); }
$('player').hidden = !cfg.music?.length;
sound.setMusic(cfg.music, t => { $('song').textContent = t; if (!sound.file()) return; $('grab').href = sound.file(); $('grab').download = `${t}.mp3`; });
music();
// The music bar sits in the clear snow beside the sleigh, in the side panel on wide screens, or on the title screen.
const wide = matchMedia('(min-aspect-ratio:1/1)');
const seat = () => (playing ? $(wide.matches ? 'tray' : 'stage') : $('title').querySelector('nav')).append($('player'));
wide.addEventListener('change', () => seat());
const setTune = v => { sound.setTune(v); store.set('sound', sound.on); music(); };
$('mute').onclick = () => setTune(!sound.on.tune);
$('skip').onclick = () => { sound.start(); sound.next(); };
$('grab').onclick = e => { if (window.claude) { e.preventDefault(); $('song').textContent = 'Downloads work on the live site'; setTimeout(() => { $('song').textContent = sound.title(); }, 2200); } };
document.addEventListener('click', () => sound.start());

$('cards').innerHTML = Object.entries(D).map(([k, d]) => `<button data-k="${k}" aria-pressed="false" aria-label="${d.name}, ${d.cost} bytes, attack ${d.hit}"><i>${d.hit}</i><img src="${art[k]}" alt="" draggable="false"><span>${COIN}${d.cost}</span></button>`).join('');
const cards = [...$('cards').children];

let sayT; const say = (t, ms = 1900) => { $('say').textContent = t; $('say').classList.add('on'); clearTimeout(sayT); sayT = setTimeout(() => $('say').classList.remove('on'), ms); };
const text = (el, v) => { if (el.textContent !== v) el.textContent = v; };
const hint = () => !playing || unit ? '' : picked ? '' : g.defenders.length ? 'Tap a defender to upgrade it.' : 'Pick a defender, then tap a green square.';
function hud() {
  text($('presents'), String(g.presents)); text($('wave'), g.wave > S.WAVES ? `${g.wave}` : `${g.wave} of ${S.WAVES}`); text($('score'), nf(g.score)); text($('bytesN'), nf(g.bytes));
  for (const c of cards) c.classList.toggle('poor', g.bytes < D[c.dataset.k].cost);
  const s = $('send'), early = g.running && g.goblins.length; s.disabled = !S.canSend(g);
  const label = s.disabled ? `Wave ${g.wave} is coming` : `Send wave ${g.wave + 1}${early ? `<small>Early: +${10 + 2 * g.wave} bytes</small>` : ''}`;
  if (s.dataset.l !== label) { s.dataset.l = label; s.innerHTML = label; }
  if (unit) { const u = $('up'); if (u && S.upgradeCost(unit)) u.disabled = g.bytes < S.upgradeCost(unit); }
}
function info() {
  const d = D[picked];
  $('info').innerHTML = d ? `<b>${d.name}</b>Attack ${d.hit}${d.count ? ` ×${d.count}` : ''}, every ${d.every}s. ${d.note}` : hint();
  cards.forEach(c => c.setAttribute('aria-pressed', c.dataset.k === picked));
}
function choose(k) { picked = k; cell = null; if (unit) openUnit(null); info(); view.placing(g, picked, null); }
function openUnit(t) {
  unit = t; $('unit').hidden = !t; $('cards').hidden = !!t; view.select(t);
  if (!t) return;
  picked = null; info();
  const s = S.statsOf(t), cost = S.upgradeCost(t), n = cost && S.statsOf({ ...t, level: t.level + 1 });
  $('unit').innerHTML = `<img src="${art[t.type]}" alt=""><div><b>${s.name}, level ${t.level}</b><p>${n ? `Attack ${s.hit} → ${n.hit}. Reach ${s.range.toFixed(1)} → ${n.range.toFixed(1)}.` : `Attack ${s.hit}. Reach ${s.range.toFixed(1)}. Fully upgraded.`} ${s.note}</p></div>
  <div>${cost ? `<button class="go" id="up">Upgrade ${COIN} ${cost}</button>` : '<span></span>'}<button class="alt" id="sell">Sell ${COIN} ${S.sellValue(t)}</button><button class="alt" id="shut" aria-label="Close">Close</button></div>`;
  if (cost) $('up').onclick = () => { if (S.upgrade(g, t)) { sound.sfx('up'); keep(); openUnit(t); } };
  $('sell').onclick = () => { S.sell(g, t); sound.sfx('coin'); keep(); openUnit(null); info(); };
  $('shut').onclick = () => openUnit(null);
}
function place(at) {
  const k = picked;
  if (!k || !at) return false;
  if (g.bytes < D[k].cost) { sound.sfx('no'); say(`You need ${D[k].cost - g.bytes} more bytes`); return false; }
  if (!S.build(g, k, at.c, at.r)) { sound.sfx('no'); say(S.isRoad(at.c, at.r) ? 'Not on the road' : 'That square is taken'); return false; }
  sound.sfx('build'); keep(); return true;
}

// ---------- touch, mouse and pen ----------
let drag = null;
cards.forEach(c => {
  c.addEventListener('pointerdown', e => { if (e.button) return; drag = { k: c.dataset.k, x: e.clientX, y: e.clientY, id: e.pointerId, on: false }; c.setPointerCapture(e.pointerId); });
  c.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.on && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 10) { drag.on = true; choose(drag.k); }
    if (drag.on) { cell = view.pick(e.clientX, e.clientY - (e.pointerType === 'mouse' ? 0 : 54)); view.placing(g, picked, cell); } // lifted so the finger does not hide it
  });
  c.addEventListener('pointerup', () => { if (!drag) return; const d = drag; drag = null; if (!d.on) return; d.k && cell && place(cell); c.dataset.dragged = 1; choose(null); });
  c.addEventListener('pointercancel', () => { drag = null; choose(null); });
  c.addEventListener('click', () => { if (c.dataset.dragged) { delete c.dataset.dragged; return; } choose(picked === c.dataset.k ? null : c.dataset.k); if (picked && g.bytes < D[picked].cost) say(`You need ${D[picked].cost - g.bytes} more bytes`); });
});
const cv = $('view');
let press = null;
cv.addEventListener('pointerdown', e => { if (e.button || press) return; press = e.pointerId; cv.setPointerCapture(e.pointerId); if (picked) { cell = view.pick(e.clientX, e.clientY); view.placing(g, picked, cell); } });
cv.addEventListener('pointermove', e => { if (!picked || (press === null && e.pointerType !== 'mouse')) return; cell = view.pick(e.clientX, e.clientY); view.placing(g, picked, cell); });
cv.addEventListener('pointercancel', () => { press = null; });
cv.addEventListener('pointerup', e => {
  if (press !== e.pointerId) return; press = null;
  const at = view.pick(e.clientX, e.clientY), t = at && g.defenders.find(o => o.c === at.c && o.r === at.r);
  if (t) { choose(null); openUnit(t); return; }
  if (picked) { place(at); if (g.bytes < D[picked].cost) choose(null); else { cell = null; view.placing(g, picked, null); } info(); } else openUnit(null);
});
addEventListener('keydown', e => { if (e.key === 'Escape') { if (!$('sheet').hidden) return; choose(null); openUnit(null); } });

// ---------- running ----------
$('send').onclick = () => { sound.start(); const b = S.sendWave(g); if (g.wave === 1) info(); held = 0; if (b) say(`Early bonus: ${b} bytes`); };
$('speed').onclick = () => { speed = speed === 1 ? 2 : speed === 2 ? 3 : 1; $('speed').textContent = speed + '×'; };
// Progress is kept at the start of each calm moment, so closing the tab costs at most the current wave.
function keep() { if (!g.running && !g.over && g.wave + g.defenders.length) { saved = S.saveOf(g); store.set('game', saved); } }
function events() {
  for (const e of g.events) {
    if (e.t === 'fire') sound.sfx({ shot: 'shot', lob: 'lob', sweep: 'sweep', frost: 'frost', snipe: 'snipe', charge: 'charge' }[e.kind]);
    else if (e.t === 'burst') sound.sfx('burst'); else if (e.t === 'kill') sound.sfx('coin'); else if (e.t === 'steal') { sound.sfx('steal'); say(e.n === 1 ? 'A present was stolen' : `${e.n} presents were stolen`); }
    else if (e.t === 'wave') { sound.sfx('wave'); if (!e.bonus) say(S.waveGroups(e.n).some(w => w[0] === 'king') ? `Wave ${e.n}: a Goblin King is coming` : `Wave ${e.n}`); }
    else if (e.t === 'cleared' && e.calm) { say(`Wave ${e.n} cleared: +${e.bytes} bytes`); keep(); info(); }
    else if (e.t === 'won') won(); else if (e.t === 'over') lost();
  }
  view.events(g.events); g.events.length = 0;
}
let then = 0, acc = 0;
function frame(now) {
  const dt = Math.min(0.1, (now - then) / 1000 || 0); then = now;
  if (playing && !paused) {
    acc += dt * speed; let n = 0;
    while (acc >= 1 / 40 && n++ < 14) { S.step(g, 1 / 40); acc -= 1 / 40; } if (n >= 14) acc = 0;
    if (g.events.length) events(); hud();
  }
  view.draw(g, paused && playing ? 0 : dt);
  if (!window.__still) requestAnimationFrame(frame);
}
new ResizeObserver(() => { view.resize(); }).observe($('stage')); view.resize();
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (playing && !ended && $('sheet').hidden) menu(); sound.rest(); } else if (sound.started()) sound.start(); });

function begin(from) { g = S.newGame(from); view.clear(); choose(null); openUnit(null); playing = true; paused = ended = false; $('title').hidden = true; seat(); close(); sound.start(); hud(); info(); if (!from) { store.set('game', null); saved = null; } }
$('play').onclick = () => begin(); $('resume').onclick = () => begin(saved);
$('scoresBtn').onclick = () => scores(); $('howBtn').onclick = how;
function home() { playing = false; paused = true; g = S.newGame(); demo(); $('title').hidden = false; seat(); $('play').textContent = saved ? 'New game' : 'Play'; $('resume').hidden = !saved; if (saved) $('resume').textContent = `Continue after wave ${saved.wave}`; close(); hud(); info(); }
// The title screen shows a few defenders already at their posts.
function demo() { view.clear(); g.defenders = [['santa', 3, 5], ['tree', 4, 6], ['mrs', 2, 5], ['ginger', 0, 5], ['snowman', 2, 8], ['nut', 4, 8], ['elf', 5, 5], ['comet', 6, 7]].map(([type, c, r], i) => ({ id: -1 - i, type, c, r, level: 1 })); }

// ---------- panels ----------
let back = null;
function panel(html, onClose) { $('box').innerHTML = html; $('sheet').hidden = false; back = onClose; $('sheet').scrollTop = 0; $('box').querySelectorAll('[data-close]').forEach(b => b.onclick = () => (back || close)()); return id => $(id); }
function close() { $('sheet').hidden = true; back = null; stopWallets?.(); stopWallets = null; }
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('sheet').hidden && !ended) (back || close)(); });
$('pause').onclick = menu;
function menu() {
  paused = true;
  const on = v => v ? 'on' : 'off';
  panel(`<h2>Paused</h2><button class="go" data-close>Keep playing</button><div class="row"><button class="alt plain" id="mTune">Music ${on(sound.on.tune)}</button><button class="alt plain" id="mFx">Sounds ${on(sound.on.fx)}</button></div><button class="alt" id="mHow">How to play</button><button class="alt" id="mEnd">End game and score ${nf(g.score)}</button><button class="alt" id="mHome">Leave to title</button>`, () => { close(); paused = false; });
  $('mTune').onclick = () => { setTune(!sound.on.tune); menu(); };
  $('mFx').onclick = () => { sound.on.fx = !sound.on.fx; store.set('sound', sound.on); menu(); };
  $('mHow').onclick = () => how(menu); $('mHome').onclick = home;
  $('mEnd').onclick = () => { g.over = true; lost(true); };
}
function how(after) {
  const back2 = typeof after === 'function' ? after : close;
  panel(`<h2>How to play</h2><div class="how"><p>Goblins follow the gingerbread road to the sleigh. Each one that arrives steals presents. Lose all ${S.PRESENTS} and the game ends.</p><p>Tap a defender and then a green square, or drag it onto the board. The number on each card is its attack. ${COIN} is its price in bytes.</p><p>Stopped goblins pay bytes. Tap a placed defender to upgrade or sell it. Send the next wave early for a bonus.</p><p>Survive ${S.WAVES} waves to win, then carry on as long as you can for a higher score.</p></div>
  <div class="gang">${Object.entries(S.GOBLINS).map(([k, v]) => `<div><img src="${art[k]}" alt="">${v.name}<br>${{ grunt: 'steals 1', runner: 'very fast', brute: 'armoured', hexer: 'heals others', looter: 'pays 32 bytes', king: 'steals 8' }[k]}</div>`).join('')}</div><button class="go" data-close>Got it</button>`, back2);
}
function won() {
  paused = true; sound.sfx('win'); keep();
  panel(`<h2>The presents are safe</h2><p>You held all ${S.WAVES} waves with ${g.presents} of ${S.PRESENTS} presents left. More goblins are gathering, and every wave from here is tougher and worth more.</p><button class="go" id="more">Keep going</button><button class="alt" id="stop">Finish with ${nf(g.score)}</button>`, () => {});
  $('more').onclick = () => { close(); paused = false; }; $('stop').onclick = () => { g.over = true; lost(true); };
}
let entry = null;
function lost(chosen) {
  paused = ended = true; if (!chosen) sound.sfx('lose'); saved = null; store.set('game', null);
  entry = { score: g.score, wave: g.wave, name: store.get('name', ''), kills: g.kills, local: false };
  result(chosen || g.presents > 0 ? 'Game finished' : 'The goblins got the lot');
}
function result(title = 'Your score') {
  const best = store.get('scores', [])[0]?.score || 0;
  panel(`<h2>${title}</h2><div class="stats"><div><b>${nf(entry.score)}</b>score</div><div><b>${entry.wave}</b>waves</div><div><b>${entry.kills}</b>goblins</div></div>${entry.score > best && !entry.local ? '<p>That is your best on this device.</p>' : ''}
  <label>Name for the scoreboard<input id="name" maxlength="12" autocomplete="nickname" value="${esc(entry.name)}"></label><button class="go" id="toChain">Save to Nervos</button><div class="row"><button class="alt" id="again">Play again</button><button class="alt plain" id="out">Title</button></div>`, () => {});
  const named = () => { entry.name = chain.trimName($('name').value) || 'Anonymous'; store.set('name', entry.name === 'Anonymous' ? '' : entry.name); keepLocal(); };
  $('toChain').disabled = !entry.score; $('toChain').onclick = () => { named(); saveFlow(); };
  $('again').onclick = () => { named(); begin(); }; $('out').onclick = () => { named(); home(); };
}
function keepLocal() {
  if (!entry.score) return; const list = store.get('scores', []).filter(s => s.at !== entry.at); entry.at ||= Date.now(); entry.local = true;
  list.push({ name: entry.name, score: entry.score, wave: entry.wave, at: entry.at }); store.set('scores', list.sort((a, b) => b.score - a.score).slice(0, 25));
}

// ---------- high scores and Nervos ----------
const netName = cfg.network === 'mainnet' ? 'Nervos CKB' : 'Nervos CKB testnet';
let stopWallets = null, address = '';
const row = (s, i) => `<li class="${s.mine ? 'me' : ''}"><b>${i + 1}</b><span>${esc(s.name)}${s.mine ? ' (you)' : ''}<small>Wave ${s.wave}${s.address ? ` · ${esc(s.address.slice(0, 7))}…${esc(s.address.slice(-5))}` : ''}</small></span><b>${nf(s.score)}</b></li>`;
async function scores(tab = 'chain', after) {
  const done = after || (() => { close(); });
  panel(`<h2>High scores</h2><div class="tabs" role="tablist"><button role="tab" id="tChain" aria-selected="${tab === 'chain'}">On Nervos</button><button role="tab" id="tHere" aria-selected="${tab === 'here'}">This device</button></div><div id="list"></div><button class="go" data-close>Done</button>`, done);
  $('tChain').onclick = () => scores('chain', after); $('tHere').onclick = () => scores('here', after);
  const box = $('list');
  if (tab === 'here') { const l = store.get('scores', []); box.innerHTML = l.length ? `<ol>${l.map(row).join('')}</ol>` : '<p>No scores yet. Finish a game and it will show here.</p>'; return; }
  box.innerHTML = `<p>Reading scores from ${netName}…</p>`;
  try {
    await chain.open(cfg); const l = await chain.top(); if (!box.isConnected) return;
    box.innerHTML = (l.length ? `<ol>${l.map(row).join('')}</ol>` : `<p>Nobody has saved a score on ${netName} yet. The top spot is open.</p>`) + `<p class="note" style="margin-top:10px">Best score per wallet, read live from ${netName}.</p><button class="alt plain" id="undo" style="width:100%;margin-top:10px">Remove my score</button>`;
    $('undo').onclick = () => withWallet('Remove your score', () => scores('chain', after), reclaim);
  } catch (e) { if (box.isConnected) box.innerHTML = trouble(e); }
}
const trouble = e => e.offline ? `<p>This page can't reach a Nervos node, so scores stay on this device for now. On a normal website with a connection, they show here.</p>` : `<p class="bad">${esc(friendly(e))}</p>`;
function friendly(e) {
  const m = String(e?.message || e);
  if (/cancel|reject|denied|closed/i.test(m)) return 'You closed the wallet before approving. Nothing was sent.';
  if (/popup/i.test(m)) return 'The wallet window was blocked. Allow pop-ups for this site and try again.';
  return m.length > 160 ? m.slice(0, 157) + '…' : m;
}
const saveFlow = () => withWallet('Save to Nervos', () => result(), review);
// Opens the chain, lets the player choose a wallet if none is connected, then runs the next step.
async function withWallet(title, backTo, next) {
  panel(`<h2>${title}</h2><div id="flow"><p>Connecting to ${netName}…</p></div><button class="alt plain" data-close>Back</button>`, () => { stopWallets?.(); stopWallets = null; backTo(); });
  const f = $('flow');
  try {
    await chain.open(cfg); if (!f.isConnected) return;
    if (chain.connected()) return next(f, title, backTo);
    f.innerHTML = '<p style="margin-bottom:10px">Choose a wallet. JoyID works on any phone with a passkey, with nothing to install.</p><div class="wallets"></div><p class="bad" id="wErr"></p>';
    const holder = f.querySelector('.wallets');
    stopWallets = await chain.wallets(list => {
      if (!holder.isConnected) return; holder.innerHTML = '';
      // One button per wallet: its CKB sign-in if it has one, otherwise the first that works. JoyID goes first.
      const all = list.map(w => { const live = w.signers.filter(s => !s.link), s = live.find(x => x.name === 'CKB') || live[0]; return s && { ...s, wallet: w.name, icon: w.icon }; }).filter(Boolean).sort((a, b) => /joyid/i.test(b.wallet) - /joyid/i.test(a.wallet));
      for (const s of all) {
        const b = document.createElement('button'), i = document.createElement('img'), t = document.createElement('span'); b.className = 'alt'; i.alt = ''; if (/^(data:image|https:)/.test(s.icon)) i.src = s.icon; t.textContent = s.wallet; b.append(i, t);
        b.onclick = async () => { $('wErr').textContent = ''; try { address = await chain.connect(s.raw); if (f.isConnected) next(f, title, backTo); } catch (e) { if (f.isConnected) $('wErr').textContent = friendly(e); } };
        holder.append(b);
      }
    });
  } catch (e) { if (f.isConnected) f.innerHTML = trouble(e); }
}
const who = () => `<p class="note" style="overflow-wrap:anywhere">Wallet ${esc(address.slice(0, 12))}…${esc(address.slice(-8))} <button class="alt plain" id="swap" style="min-height:44px">Switch</button></p>`;
function wireSwap(title, backTo, next) { const b = $('swap'); if (b) b.onclick = async () => { await chain.disconnect().catch(() => {}); withWallet(title, backTo, next); }; }
async function review(f, title, backTo) {
  f.innerHTML = '<p>Preparing your score…</p>';
  try {
    const p = await chain.prepare(entry); if (!f.isConnected) return;
    f.innerHTML = `<p style="margin-bottom:10px"><b>${esc(entry.name)}, ${nf(entry.score)}</b><br>Your score is stored in your own wallet on ${netName}. It sets aside about ${p.held} CKB${p.before !== '0.0' ? ' and replaces your old score' : ''}, which you get back if you remove the score. The network fee is about ${p.fee} CKB.</p>${who()}<button class="go" id="sign" style="width:100%">Approve in wallet</button><p class="bad" id="sErr"></p>`;
    wireSwap(title, backTo, review);
    $('sign').onclick = () => sendIt(p, f, 'Score saved', 'It appears in the high scores once the next block is made, usually within a minute.');
  } catch (e) { if (f.isConnected) stuck(f, e, title, backTo, review); }
}
async function reclaim(f, title, backTo) {
  f.innerHTML = '<p>Looking for your score…</p>';
  try {
    const p = await chain.prepareReclaim(); if (!f.isConnected) return;
    f.innerHTML = `<p style="margin-bottom:10px">This deletes your score from ${netName} and returns the ${p.before} CKB it holds, minus a fee of about ${p.fee} CKB. It can't be undone.</p>${who()}<button class="go" id="sign" style="width:100%">Approve in wallet</button><p class="bad" id="sErr"></p>`;
    wireSwap(title, backTo, reclaim); $('sign').onclick = () => sendIt(p, f, 'Score removed', 'Your CKB is on its way back to your wallet.');
  } catch (e) { if (f.isConnected) stuck(f, e, title, backTo, reclaim); }
}
function stuck(f, e, title, backTo, next) {
  f.innerHTML = `<p class="bad">${esc(friendly(e))}</p>${e.poor ? `${cfg.network === 'testnet' ? `<p style="margin:8px 0">Test CKB is free from the <a href="${chain.FAUCET}" target="_blank" rel="noopener">Nervos faucet</a>. Copy your address, paste it there, then come back.</p>` : ''}<div class="row"><button class="alt plain" id="copy">Copy address</button><button class="go" id="retry">Try again</button></div>` : ''}${who()}`;
  wireSwap(title, backTo, next);
  if (e.poor) { $('retry').onclick = () => next(f, title, backTo); $('copy').onclick = async () => { try { await navigator.clipboard.writeText(address); $('copy').textContent = 'Copied'; } catch { $('copy').outerHTML = `<input readonly value="${esc(address)}">`; } }; }
}
async function sendIt(p, f, title, note) {
  const b = $('sign'); b.disabled = true; b.textContent = 'Waiting for your wallet…'; $('sErr').textContent = '';
  try {
    const tx = await chain.send(p); if (!f.isConnected) return; sound.sfx('win');
    f.innerHTML = `<p><b>${title}</b><br>${note}</p><p style="margin:8px 0"><a href="${chain.explorer(cfg.network)}/transaction/${esc(tx)}" target="_blank" rel="noopener">See it on the CKB explorer</a></p><button class="go" id="toList" style="width:100%">High scores</button>`;
    $('toList').onclick = () => scores('chain', ended ? () => result() : undefined);
  } catch (e) { if (f.isConnected) { $('sErr').textContent = friendly(e); b.disabled = false; b.textContent = 'Approve in wallet'; } }
}

// keep a game going when the hosted page reloads itself
window.claude?.hot?.snapshot(() => ({ saved }));
window.claude?.hot?.ready?.(d => { if (d?.saved && !saved) { saved = d.saved; if (!playing) home(); } });
home();
requestAnimationFrame(frame);
window.__game = { get g() { return g; }, S, view, chain, begin, frame, hud, events, lost, info, set still(v) { window.__still = v; } };
