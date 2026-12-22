// Game rules only: no drawing, no page code. Runs in a browser or in Node.
export const COLS = 7, ROWS = 10, PRESENTS = 20, WAVES = 12, START_BYTES = 220, CELL_REFUND = 0.75;

// The goblin road, corner to corner, as [column, row]. It starts above the board and ends at the workshop.
export const ROAD = [[1, -1.6], [1, 1], [5, 1], [5, 4], [1, 4], [1, 7], [5, 7], [5, 9.2]];
export const BLOCKED = [[3, 2.99], [0, 9], [6, 0], [3, 9]].map(([c, r]) => [c, Math.round(r)]); // trees and rocks
export const cx = c => c - (COLS - 1) / 2, cz = r => r - (ROWS - 1) / 2;

const segs = [];
let roadLen = 0;
for (let i = 1; i < ROAD.length; i++) {
  const [a, b] = ROAD[i - 1], [c, d] = ROAD[i], len = Math.hypot(c - a, d - b);
  segs.push({ x: cx(a), z: cz(b), dx: (c - a) / len, dz: (d - b) / len, len, at: roadLen });
  roadLen += len;
}
export const ROAD_LEN = roadLen;
export function roadAt(d) {
  let s = segs[0];
  for (const t of segs) if (d >= t.at) s = t;
  const k = Math.min(d - s.at, s.len);
  return { x: s.x + s.dx * k, z: s.z + s.dz * k, dx: s.dx, dz: s.dz };
}
export const isRoad = (c, r) => segs.some(s => {
  const x = cx(c), z = cz(r), k = (x - s.x) * s.dx + (z - s.z) * s.dz;
  return k > -0.4 && k < s.len + 0.6 && Math.abs((x - s.x) * s.dz - (z - s.z) * s.dx) < 0.5;
});

// hit = damage per hit, every = seconds between attacks, range = in squares.
export const DEFENDERS = {
  elf:    { name: 'Elf', cost: 50, hit: 9, every: 0.55, range: 2.3, kind: 'shot', speed: 9, note: 'Quick snowballs at one goblin.' },
  ginger: { name: 'Gingerbread Man', cost: 80, hit: 16, every: 0.85, range: 1.45, kind: 'sweep', note: 'Swings a candy cane at every goblin beside him.' },
  tree:   { name: 'Christmas Tree', cost: 120, hit: 25, every: 1.6, range: 3.1, kind: 'lob', speed: 5.5, splash: 0.95, note: 'Lobs baubles that burst over a group.' },
  snowman:{ name: 'Snowman', cost: 140, hit: 9, every: 1.15, range: 1.95, kind: 'frost', slow: 0.5, slowFor: 1.6, note: 'Freezing breath halves the speed of all goblins in reach.' },
  mrs:    { name: 'Mrs Claus', cost: 170, hit: 18, every: 1.0, range: 2.4, kind: 'shot', speed: 8, burn: 11, burnFor: 3, aura: 1.6, haste: 1.25, note: 'Scalding cocoa. Friends beside her attack 25% faster.' },
  nut:    { name: 'Nutcracker', cost: 230, hit: 105, every: 1.9, range: 4.6, kind: 'snipe', pierce: true, note: 'Long musket shot that ignores armour.' },
  comet:  { name: 'Comet the Reindeer', cost: 300, hit: 72, every: 2.3, range: 3.5, kind: 'charge', width: 0.6, knock: 0.45, note: 'Charges in a line, hitting and shoving back all in the way.' },
  santa:  { name: 'Santa', cost: 480, hit: 62, every: 1.35, range: 3.5, kind: 'lob', speed: 6.5, count: 3, splash: 0.85, note: 'Hurls three exploding presents at once.' },
};
export const GOBLINS = {
  grunt:  { name: 'Goblin', hp: 42, speed: 0.95, bytes: 7, points: 10, armour: 0, steals: 1, size: 1 },
  runner: { name: 'Skitterer', hp: 27, speed: 1.9, bytes: 6, points: 12, armour: 0, steals: 1, size: 0.78 },
  brute:  { name: 'Coal Brute', hp: 185, speed: 0.66, bytes: 18, points: 40, armour: 5, steals: 2, size: 1.4 },
  hexer:  { name: 'Hexer', hp: 95, speed: 0.85, bytes: 15, points: 35, armour: 0, steals: 1, heal: 0.07, size: 1.05 },
  looter: { name: 'Looter', hp: 125, speed: 1.35, bytes: 32, points: 60, armour: 0, steals: 3, size: 1.1 },
  king:   { name: 'Goblin King', hp: 800, speed: 0.42, bytes: 150, points: 500, armour: 7, steals: 8, size: 2.1 },
};
// Each wave: [goblin, how many, seconds between, seconds before the group starts]
const W = [
  [['grunt', 8, 1.1, 0]],
  [['grunt', 9, 0.9, 0], ['runner', 4, 0.6, 5]],
  [['runner', 14, 0.55, 0], ['grunt', 6, 0.9, 4]],
  [['grunt', 10, 0.7, 0], ['brute', 3, 2.4, 3]],
  [['hexer', 3, 3, 1], ['grunt', 16, 0.6, 0], ['looter', 1, 1, 8]],
  [['king', 1, 1, 4], ['grunt', 12, 0.8, 0], ['runner', 8, 0.5, 9]],
  [['runner', 30, 0.28, 0], ['looter', 2, 3, 5]],
  [['brute', 7, 1.8, 0], ['hexer', 4, 3, 2]],
  [['grunt', 26, 0.4, 0], ['brute', 5, 2, 4], ['looter', 2, 3, 8]],
  [['hexer', 7, 1.8, 0], ['runner', 24, 0.35, 3], ['brute', 5, 2, 6]],
  [['brute', 14, 1.1, 0], ['looter', 4, 2.4, 4], ['grunt', 20, 0.4, 7]],
  [['king', 2, 9, 3], ['brute', 8, 1.6, 0], ['hexer', 6, 2, 4], ['runner', 24, 0.35, 12]],
];
export function waveGroups(n) {
  if (n <= WAVES) return W[n - 1];
  const k = n - WAVES; // endless mode
  return [['grunt', 18 + k * 2, 0.35, 0], ['brute', 7 + k, 1.1, 1], ['hexer', 3 + (k >> 1), 2, 3], ['runner', 14 + k * 2, 0.3, 6], ['looter', 2, 3, 6],
    ...(k % 3 === 0 ? [['king', 1 + (k / 3 | 0), 6, 4]] : [])];
}
export const hpScale = n => (1 + 0.21 * (n - 1) + 0.029 * (n - 1) ** 2) * (n > WAVES ? 1.2 ** (n - WAVES) : 1);

const POWER = [1, 1.75, 3], REACH = [0, 0.15, 0.35], UP = [0.8, 1.5];
export const statsOf = t => {
  const d = DEFENDERS[t.type], l = t.level - 1;
  return { ...d, hit: Math.round(d.hit * POWER[l]), range: d.range + REACH[l], burn: (d.burn || 0) * POWER[l] };
};
export const upgradeCost = t => t.level < 3 ? Math.round(DEFENDERS[t.type].cost * UP[t.level - 1] / 5) * 5 : 0;
export const sellValue = t => Math.floor(t.spent * CELL_REFUND);

export function newGame(saved) {
  const g = { bytes: START_BYTES, presents: PRESENTS, wave: 0, score: 0, kills: 0, running: false, over: false, time: 0,
    defenders: [], goblins: [], shots: [], queue: [], events: [], id: 1, early: 0 };
  if (saved) {
    for (const k of ['bytes', 'presents', 'wave', 'score', 'kills']) g[k] = saved[k];
    g.defenders = saved.defenders.map(t => ({ ...t, id: g.id++, wait: 0 }));
  }
  return g;
}
export const saveOf = g => ({ bytes: g.bytes, presents: g.presents, wave: g.wave, score: g.score, kills: g.kills,
  defenders: g.defenders.map(({ type, c, r, level, spent }) => ({ type, c, r, level, spent })) });

export const canBuild = (g, c, r) => c >= 0 && r >= 0 && c < COLS && r < ROWS && !isRoad(c, r) &&
  !BLOCKED.some(b => b[0] === c && b[1] === r) && !g.defenders.some(t => t.c === c && t.r === r);
export function build(g, type, c, r) {
  const d = DEFENDERS[type];
  if (g.over || !canBuild(g, c, r) || g.bytes < d.cost) return null;
  g.bytes -= d.cost;
  const t = { id: g.id++, type, c, r, level: 1, spent: d.cost, wait: 0.2 };
  g.defenders.push(t);
  return t;
}
export function upgrade(g, t) {
  const cost = upgradeCost(t);
  if (!cost || g.bytes < cost) return false;
  g.bytes -= cost; t.spent += cost; t.level++;
  return true;
}
export function sell(g, t) {
  g.bytes += sellValue(t);
  g.defenders = g.defenders.filter(o => o !== t);
}
export const canSend = g => !g.over && !g.queue.length;
export function sendWave(g) {
  if (!canSend(g)) return 0;
  // Sending early, while goblins are still on the road, pays a bonus.
  const bonus = g.running && g.goblins.length ? 10 + 2 * g.wave : 0;
  if (g.running) { payWave(g, false); }
  g.bytes += bonus; g.score += bonus * 5;
  g.wave++; g.running = true;
  for (const [type, n, gap, delay] of waveGroups(g.wave))
    for (let i = 0; i < n; i++) g.queue.push({ type, at: g.time + delay + i * gap });
  g.queue.sort((a, b) => a.at - b.at);
  g.events.push({ t: 'wave', n: g.wave, bonus });
  return bonus;
}
function payWave(g, clear) {
  const bytes = 30 + 7 * g.wave, points = 50 * g.wave + 5 * g.presents;
  g.bytes += bytes; g.score += points;
  g.events.push({ t: 'cleared', n: g.wave, bytes, calm: clear });
}

function hurt(g, e, dmg, pierce) {
  if (e.hp <= 0) return;
  const d = Math.max(dmg * 0.25, dmg - (pierce ? 0 : e.armour));
  e.hp -= d; e.flash = 0.12;
  if (e.hp <= 0) {
    const k = GOBLINS[e.type];
    g.bytes += k.bytes; g.score += k.points * (1 + Math.floor((g.wave - 1) / 4)); g.kills++;
    g.events.push({ t: 'kill', type: e.type, x: e.x, z: e.z, bytes: k.bytes });
  }
}
const near = (a, x, z, r) => (a.x - x) ** 2 + (a.z - z) ** 2 <= r * r;

export function step(g, dt) {
  if (g.over) return;
  g.time += dt;
  while (g.queue.length && g.queue[0].at <= g.time) {
    const { type } = g.queue.shift(), k = GOBLINS[type], hp = Math.round(k.hp * hpScale(g.wave));
    const p = roadAt(0);
    g.goblins.push({ id: g.id++, type, hp, max: hp, armour: k.armour, d: 0, x: p.x, z: p.z, dx: p.dx, dz: p.dz,
      slow: 0, burn: 0, burnHit: 0, flash: 0, healIn: 1.5, lane: ((g.id * 7) % 5 - 2) * 0.07 });
  }
  for (const e of g.goblins) {
    const k = GOBLINS[e.type];
    e.flash = Math.max(0, e.flash - dt);
    e.slow = Math.max(0, e.slow - dt);
    if (e.burn > 0) { e.burn -= dt; hurt(g, e, e.burnHit * dt, true); e.flash = 0; }
    if (e.hp <= 0) continue;
    e.d += k.speed * dt * (e.slow > 0 ? (e.type === 'king' ? 0.72 : 0.5) : 1);
    if (k.heal && (e.healIn -= dt) <= 0) {
      e.healIn = 1.6;
      for (const o of g.goblins) if (o.hp > 0 && near(o, e.x, e.z, 1.4)) o.hp = Math.min(o.max, o.hp + o.max * k.heal);
      g.events.push({ t: 'heal', x: e.x, z: e.z });
    }
    const p = roadAt(Math.max(0, e.d));
    e.dx = p.dx; e.dz = p.dz; e.x = p.x + p.dz * e.lane; e.z = p.z + p.dx * e.lane;
    if (e.d >= ROAD_LEN) {
      g.presents = Math.max(0, g.presents - k.steals); e.hp = 0;
      g.events.push({ t: 'steal', n: k.steals, x: e.x, z: e.z });
      if (!g.presents) { g.over = true; g.events.push({ t: 'over' }); return; }
    }
  }
  const live = g.goblins = g.goblins.filter(e => e.hp > 0);

  const bakers = g.defenders.filter(t => t.type === 'mrs');
  for (const t of g.defenders) {
    const x = cx(t.c), z = cz(t.r);
    const haste = bakers.some(b => b !== t && Math.hypot(b.c - t.c, b.r - t.r) <= DEFENDERS.mrs.aura) ? DEFENDERS.mrs.haste : 1;
    t.wait -= dt * haste;
    if (t.wait > 0) continue;
    const s = statsOf(t), inReach = live.filter(e => e.hp > 0 && e.d > 0.7 && near(e, x, z, s.range)).sort((a, b) => b.d - a.d);
    if (!inReach.length) { t.wait = 0.05; continue; }
    t.wait = s.every;
    const e = inReach[0];
    t.aim = Math.atan2(e.x - x, e.z - z);
    g.events.push({ t: 'fire', id: t.id, kind: s.kind, type: t.type });
    if (s.kind === 'sweep') { for (const o of inReach) hurt(g, o, s.hit); g.events.push({ t: 'ring', x, z, r: s.range, kind: 'sweep' }); }
    else if (s.kind === 'frost') {
      for (const o of inReach) { hurt(g, o, s.hit); o.slow = s.slowFor; }
      g.events.push({ t: 'ring', x, z, r: s.range, kind: 'frost' });
    } else if (s.kind === 'snipe') {
      const big = inReach.reduce((a, b) => b.hp > a.hp ? b : a);
      t.aim = Math.atan2(big.x - x, big.z - z);
      hurt(g, big, s.hit, true);
      g.events.push({ t: 'beam', x, z, x2: big.x, z2: big.z });
    } else if (s.kind === 'charge') {
      const l = Math.hypot(e.x - x, e.z - z) || 1, ux = (e.x - x) / l, uz = (e.z - z) / l;
      for (const o of live) {
        const k = (o.x - x) * ux + (o.z - z) * uz;
        if (k > 0 && k < s.range && Math.abs((o.x - x) * uz - (o.z - z) * ux) < s.width) {
          hurt(g, o, s.hit);
          o.d = Math.max(0.1, o.d - (o.type === 'king' ? 0.1 : s.knock));
        }
      }
      g.events.push({ t: 'charge', id: t.id, x, z, x2: x + ux * s.range, z2: z + uz * s.range });
    } else {
      for (let i = 0; i < (s.count || 1); i++) {
        const o = inReach[Math.floor(i * inReach.length / (s.count || 1)) % inReach.length];
        g.shots.push({ id: g.id++, type: t.type, target: o.id, x, z, sx: x, sz: z, tx: o.x + i * 0.12, tz: o.z, y: 0.7, k: 0,
          speed: s.speed, hit: s.hit, splash: s.splash || 0, burn: s.burn, burnFor: s.burnFor || 0 });
      }
    }
  }
  for (const s of g.shots) {
    const e = live.find(o => o.id === s.target && o.hp > 0);
    if (e) { s.tx = e.x; s.tz = e.z; }
    const len = Math.max(0.3, Math.hypot(s.tx - s.sx, s.tz - s.sz));
    s.k += s.speed * dt / len;
    s.x = s.sx + (s.tx - s.sx) * s.k; s.z = s.sz + (s.tz - s.sz) * s.k;
    s.y = 0.7 - 0.4 * s.k + (s.splash ? Math.sin(Math.PI * Math.min(1, s.k)) * 1.5 : 0);
    if (s.k < 1) continue;
    s.done = true;
    if (s.splash) {
      for (const o of live) if (near(o, s.tx, s.tz, s.splash)) hurt(g, o, s.hit);
      g.events.push({ t: 'burst', x: s.tx, z: s.tz, r: s.splash, type: s.type });
    } else if (e) {
      hurt(g, e, s.hit);
      if (s.burn) { e.burn = s.burnFor; e.burnHit = Math.max(e.burnHit, s.burn); }
      g.events.push({ t: 'hit', x: s.tx, z: s.tz, type: s.type });
    }
  }
  g.shots = g.shots.filter(s => !s.done);
  g.goblins = g.goblins.filter(e => e.hp > 0);
  if (g.running && !g.queue.length && !g.goblins.length) { g.running = false; payWave(g, true); if (g.wave === WAVES) g.events.push({ t: 'won' }); }
}
