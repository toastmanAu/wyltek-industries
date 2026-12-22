// Draws the game. Reads the rules engine's state each frame and never changes it.
import * as T from './vendor/three-0.188.0.min.js';
import { COLS, ROWS, ROAD, BLOCKED, PRESENTS, DEFENDERS, GOBLINS, cx, cz, canBuild, isRoad, statsOf } from './sim.js';
import { DEFENDER_MODELS, GOBLIN_MODELS, pine, rock, lamp, cave, sleigh, present } from './models.js';

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const SNOW = '#b9d6df', SKY = '#17454a';
const rnd = (a, b) => a + Math.random() * (b - a);

export function portraits(names = Object.keys(DEFENDERS), models = DEFENDER_MODELS, size = 176) {
  const r = new T.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true });
  r.setSize(size, size, false);
  const s = new T.Scene(), c = new T.PerspectiveCamera(24, 1, 0.1, 20), out = {};
  s.add(new T.HemisphereLight('#ffffff', '#9a6a72', 2));
  const d = new T.DirectionalLight('#fff3dd', 2.6); d.position.set(-2, 3, 4); s.add(d);
  for (const n of names) {
    const g = models[n](), m = new T.Mesh(g, new T.MeshLambertMaterial({ vertexColors: true }));
    g.computeBoundingBox();
    const b = g.boundingBox, h = b.max.y, w = b.max.x - b.min.x;
    m.rotation.y = n === 'comet' ? 0.55 : 0.28; s.add(m);
    c.position.set(0, h * 0.72, Math.max(h, w) * 2.75); c.lookAt(0, h * 0.5, 0);
    r.render(s, c); out[n] = r.domElement.toDataURL(); s.remove(m); g.dispose();
  }
  r.dispose(); r.forceContextLoss();
  return out;
}

function groundTexture() {
  const px = 96, W = COLS + 3, H = ROWS + 5, c = document.createElement('canvas');
  c.width = W * px; c.height = H * px;
  const g = c.getContext('2d'), X = col => (col + 2) * px, Y = row => (row + 3) * px;
  g.fillStyle = SNOW; g.fillRect(0, 0, c.width, c.height);
  for (let col = 0; col < COLS; col++) for (let r = 0; r < ROWS; r++) {
    if (isRoad(col, r)) continue;
    g.fillStyle = (col + r) % 2 ? '#a6c9d5' : '#cfe5ec';
    g.beginPath(); g.roundRect(X(col) - px * 0.46, Y(r) - px * 0.46, px * 0.92, px * 0.92, px * 0.2); g.fill();
  }
  const road = (w, s, dash) => { g.lineWidth = w * px; g.strokeStyle = s; g.setLineDash(dash || []); g.beginPath(); ROAD.forEach(([a, b], i) => i ? g.lineTo(X(a), Y(b)) : g.moveTo(X(a), Y(b - 0.6))); g.stroke(); };
  g.lineJoin = g.lineCap = 'round';
  g.save(); g.translate(0, px * 0.07); road(1.0, '#86aebd'); g.restore();
  road(0.98, '#ffffff'); road(0.8, '#a55c2b'); road(0.72, '#bd6f37'); road(0.05, '#fff3e2', [0, px * 0.24]);
  const C = ['#d81f34', '#1f8a4c', '#f5b82e', '#ffffff'];
  let seed = 5; const r1 = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (let i = 1; i < ROAD.length; i++) { // sugar sprinkles pressed into the gingerbread
    const [a, b] = ROAD[i - 1], [x, y] = ROAD[i], n = Math.hypot(x - a, y - b) * 7;
    for (let j = 0; j < n; j++) {
      const k = j / n, off = (r1() < 0.5 ? -1 : 1) * (0.13 + r1() * 0.16), v = a === x;
      g.save(); g.translate(X(a + (x - a) * k + (v ? off : 0)), Y(b + (y - b) * k + (v ? 0 : off))); g.rotate(r1() * 6);
      g.fillStyle = C[j % 4]; g.beginPath(); g.roundRect(-px * 0.045, -px * 0.014, px * 0.09, px * 0.028, px * 0.014); g.fill(); g.restore();
    }
  }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
  const m = new T.Mesh(new T.PlaneGeometry(W, H), new T.MeshLambertMaterial({ map: t }));
  m.rotation.x = -Math.PI / 2;
  m.position.set(cx(-2) + W / 2, 0.004, cz(-3) + H / 2); m.receiveShadow = true;
  return m;
}

export function createView(canvas, coinCanvas) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFShadowMap;
  const scene = new T.Scene(); scene.background = new T.Color(SKY); scene.fog = new T.Fog(SKY, 26, 52);
  const cam = new T.PerspectiveCamera(30, 1, 0.5, 120);
  scene.add(new T.HemisphereLight('#cfeaf2', '#7a5a78', 1.45));
  const moon = new T.DirectionalLight('#ffe6c0', 2.15); moon.position.set(-6, 11, 3); moon.castShadow = true;
  moon.shadow.mapSize.set(1536, 1536); Object.assign(moon.shadow.camera, { left: -8, right: 8, top: 9, bottom: -9, near: 1, far: 30 }); moon.shadow.bias = -0.002;
  scene.add(moon);
  const ember = new T.PointLight('#ff6a3a', 9, 4); ember.position.set(cx(1), 0.9, cz(-1.9)); scene.add(ember);
  const glow = new T.PointLight('#ffcf7a', 7, 4); glow.position.set(cx(5), 1.8, cz(9.6)); scene.add(glow);

  const mat = new T.MeshLambertMaterial({ vertexColors: true });
  const tint = c => new T.MeshLambertMaterial({ vertexColors: true, emissive: c, emissiveIntensity: 0.45 });
  const white = tint('#ffffff'), ice = tint('#2f8fd0'), hot = tint('#d0401a');
  const mesh = (g, x = 0, y = 0, z = 0, s = 1, ry = 0, m = mat) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.scale.setScalar(s); o.rotation.y = ry; o.castShadow = true; o.receiveShadow = true; scene.add(o); return o; };

  // the land
  const land = new T.Mesh(new T.CircleGeometry(60, 40), new T.MeshLambertMaterial({ color: SNOW })); land.rotation.x = -Math.PI / 2; land.receiveShadow = true;
  scene.add(land, groundTexture());
  mesh(cave(), cx(1), 0, cz(-2));
  const pineG = pine(), rockG = rock(), lampG = lamp();
  BLOCKED.forEach(([c, r], i) => mesh(i === 1 || i === 2 ? rockG : pineG, cx(c), 0, cz(r), i === 3 ? 0.95 : 1.05, i));
  const spots = [];
  for (let i = 0; i < 260 && spots.length < 90; i++) {
    const x = rnd(-17, 17), z = rnd(-18, 13);
    if (Math.abs(x) < 4.5 && z > -7.6 && z < 7.5) continue;
    if (x < -3 && z > 3 && x > -9 && z > 5) continue;
    if (z > 6 && Math.abs(x) < 9) continue;
    if (spots.some(s => Math.hypot(s[0] - x, s[1] - z) < 1)) continue;
    spots.push([x, z]);
  }
  const wood = new T.InstancedMesh(pineG, mat, spots.length), M = new T.Matrix4(), Q = new T.Quaternion(), V = new T.Vector3(), S = new T.Vector3(), Y = new T.Vector3(0, 1, 0);
  spots.forEach(([x, z], i) => { const s = rnd(1.1, 2.3); wood.setMatrixAt(i, M.compose(V.set(x, 0, z), Q.setFromAxisAngle(Y, x * 9), S.set(s, s * rnd(0.9, 1.25), s))); });
  scene.add(wood);
  for (const [c, r] of [[1.62, -0.55], [5.6, 0.45], [0.4, 3.45], [5.6, 6.45]]) mesh(lampG, cx(c), 0, cz(r), 1.35, Math.PI / 5);

  // the sleigh and the presents in it
  mesh(sleigh(), cx(5), 0, cz(10.05), 1.05);
  const wraps = [['#1f8a4c', '#f5b82e'], ['#2a7fb8', '#fffaf2'], ['#e86fb0', '#fffaf2'], ['#f5b82e', '#cf1f33'], ['#fffaf2', '#cf1f33']].map(w => present(...w));
  const pile = [];
  for (let i = 0; i < PRESENTS; i++) {
    const row = i < 8 ? 0 : i < 14 ? 1 : i < 18 ? 2 : 3, n = [8, 6, 4, 2][row], j = i - [0, 8, 14, 18][row];
    pile.push(mesh(wraps[i % 5], cx(5) + (j % 2 ? 0.19 : -0.19) + ((i * 7) % 3 - 1) * 0.02, 0.45 + row * 0.27, cz(10.05) + (Math.floor(j / 2) - (n / 2 - 1) / 2) * 0.33, 0.28, ((i * 13) % 5 - 2) * 0.12));
  }

  // overlays: free squares, reach ring, selection
  const pad = new T.InstancedMesh(new T.PlaneGeometry(0.86, 0.86).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: '#1fa35c', transparent: true, opacity: 0.3, depthWrite: false }), COLS * ROWS);
  pad.count = 0; pad.position.y = 0.02; pad.frustumCulled = false; scene.add(pad);
  const reach = new T.Group();
  const disc = new T.Mesh(new T.CircleGeometry(1, 56).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: 0.22, depthWrite: false }));
  const rim = new T.Mesh(new T.RingGeometry(0.975, 1, 64).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: '#cf1f33', transparent: true, opacity: 0.95, depthWrite: false }));
  reach.add(disc, rim); reach.position.y = 0.035; reach.visible = false; scene.add(reach);

  // reusable effects
  const pool = (n, make) => { const a = Array.from({ length: n }, () => { const o = make(); o.visible = false; scene.add(o); return { o, life: 0 }; }); let i = 0; return { a, next: () => a[i++ % n] }; };
  const rings = pool(24, () => new T.Mesh(new T.CircleGeometry(1, 36).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ transparent: true, depthWrite: false })));
  const beams = pool(12, () => new T.Mesh(new T.BoxGeometry(1, 1, 1), new T.MeshBasicMaterial({ transparent: true, depthWrite: false })));
  const coinTex = new T.CanvasTexture(coinCanvas); coinTex.colorSpace = T.SRGBColorSpace;
  const coins = pool(36, () => new T.Sprite(new T.SpriteMaterial({ map: coinTex, transparent: true, depthTest: false })));
  const BITS = 260, bits = new T.InstancedMesh(new T.IcosahedronGeometry(1, 0), new T.MeshBasicMaterial(), BITS), bit = Array.from({ length: BITS }, () => ({ life: 0 }));
  bits.frustumCulled = false; bits.setColorAt(0, new T.Color('#fff')); scene.add(bits); let bi = 0;
  const col = new T.Color();
  const puff = (x, y, z, colours, n, v = 1.6) => { for (let i = 0; i < (calm ? n / 3 : n); i++) { const k = bi++ % BITS, a = rnd(0, 6.28), s = rnd(0.3, v); bit[k] = { x, y, z, vx: Math.cos(a) * s, vy: rnd(0.8, 2.6), vz: Math.sin(a) * s, life: rnd(0.35, 0.7), r: rnd(0.03, 0.075) }; bits.setColorAt(k, col.set(colours[i % colours.length])); } bits.instanceColor.needsUpdate = true; };
  const ring = (x, z, r, colour, life = 0.35, op = 0.5) => { const p = rings.next(); p.o.position.set(x, 0.05, z); p.r = r; p.life = p.max = life; p.op = op; p.o.material.color.set(colour); p.o.visible = true; };
  const beam = (x, z, x2, z2, colour, w, y = 0.55, life = 0.16) => { const p = beams.next(), l = Math.hypot(x2 - x, z2 - z); p.o.position.set((x + x2) / 2, y, (z + z2) / 2); p.o.rotation.y = Math.atan2(x2 - x, z2 - z); p.o.scale.set(w, w * 0.5, l); p.life = p.max = life; p.o.material.color.set(colour); p.o.visible = true; };

  const barBack = new T.InstancedMesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ color: '#2c1420', depthTest: false, transparent: true }), 160);
  const barFill = new T.InstancedMesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ color: '#ff4f5e', depthTest: false, transparent: true }), 160);
  for (const b of [barBack, barFill]) { b.frustumCulled = false; b.count = 0; scene.add(b); } barBack.renderOrder = 5; barFill.renderOrder = 6;

  let flakes;
  if (!calm) {
    const n = 420, p = new Float32Array(n * 3); for (let i = 0; i < n; i++) p.set([rnd(-9, 9), rnd(0, 11), rnd(-9, 9)], i * 3);
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3));
    const c = document.createElement('canvas'); c.width = c.height = 32; const q = c.getContext('2d'), gr = q.createRadialGradient(16, 16, 2, 16, 16, 15); gr.addColorStop(0, '#fff'); gr.addColorStop(1, '#fff0'); q.fillStyle = gr; q.fillRect(0, 0, 32, 32);
    flakes = new T.Points(g, new T.PointsMaterial({ size: 0.13, map: new T.CanvasTexture(c), transparent: true, opacity: 0.85, depthWrite: false })); flakes.frustumCulled = false; scene.add(flakes);
  }

  // camera: fit the whole board into whatever shape the screen is; wide screens see it lying on its side
  let side = false, W = 1, H = 1, shake = 0; const base = new T.Vector3(), look = new T.Vector3();
  function resize() {
    const r = canvas.parentElement.getBoundingClientRect(); W = Math.max(1, r.width); H = Math.max(1, r.height);
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.setSize(W, H, false);
    cam.aspect = W / H; side = cam.aspect > 1.15; cam.updateProjectionMatrix();
    const dir = side ? new T.Vector3(-Math.cos(1.02), Math.sin(1.02), 0) : new T.Vector3(0, Math.sin(1.02), Math.cos(1.02));
    const pts = [[-3.55, 0, -4.6], [3.55, 0, -4.6], [-3.6, 0, 4.9], [3.6, 0, 4.9], [2.6, 0.5, 6.45], [1.4, 0.5, 6.45], [-3, 0.9, -6.1], [-1, 0.9, -6.1], [3, 0.9, -5]];
    look.set(0, 0, 0.2);
    const span = d => { base.copy(look).addScaledVector(dir, d); cam.position.copy(base); cam.lookAt(look); cam.updateMatrixWorld(); let a = [9, -9, 9, -9]; for (const p of pts) { V.set(...p).project(cam); a = [Math.min(a[0], V.x), Math.max(a[1], V.x), Math.min(a[2], V.y), Math.max(a[3], V.y)]; } return a; };
    let d = 20;
    for (let k = 0; k < 3; k++) {
      let lo = 8, hi = 70; for (let i = 0; i < 22; i++) { d = (lo + hi) / 2; const [a, b, c, e] = span(d); (b - a) / 2 > 0.98 || (e - c) / 2 > 0.97 ? lo = d : hi = d; }
      const [a, b, c, e] = span(d), up = (c + e) / 2, along = (a + b) / 2, f = Math.tan(cam.fov * Math.PI / 360) * d;
      if (side) { look.x += up * f / Math.sin(1.02); look.z += along * f * cam.aspect; } else { look.z -= up * f / Math.sin(1.02); look.x += along * f * cam.aspect; }
    }
    span(d);
    scene.fog.near = d + 6; scene.fog.far = d + 30;
  }

  const ray = new T.Raycaster(), plane = new T.Plane(Y, 0), hit = new T.Vector3();
  const pick = (px, py) => {
    const r = canvas.getBoundingClientRect();
    if (px < r.left || px > r.right || py < r.top || py > r.bottom) return null;
    ray.setFromCamera({ x: (px - r.left) / r.width * 2 - 1, y: 1 - (py - r.top) / r.height * 2 }, cam);
    if (!ray.ray.intersectPlane(plane, hit)) return null;
    const c = Math.round(hit.x + (COLS - 1) / 2), w = Math.round(hit.z + (ROWS - 1) / 2);
    return c < 0 || w < 0 || c >= COLS || w >= ROWS ? null : { c, r: w };
  };
  const toScreen = (x, y, z) => { V.set(x, y, z).project(cam); const r = canvas.getBoundingClientRect(); return [r.left + (V.x + 1) / 2 * r.width, r.top + (1 - V.y) / 2 * r.height]; };

  const defG = {}, gobG = {}; for (const k in DEFENDER_MODELS) defG[k] = DEFENDER_MODELS[k](); for (const k in GOBLIN_MODELS) gobG[k] = GOBLIN_MODELS[k]();
  const ghostMat = new T.MeshLambertMaterial({ vertexColors: true, transparent: true, opacity: 0.72 });
  const ghost = new T.Mesh(defG.elf, ghostMat); ghost.visible = false; scene.add(ghost);
  const starG = new T.OctahedronGeometry(0.07), starM = new T.MeshBasicMaterial({ color: '#ffd84a' });
  const defs = new Map(), gobs = new Map(), shots = new Map();
  const shotG = { elf: ['#ffffff', 0.09], mrs: ['#7a3b1b', 0.085], tree: ['#e23b3b', 0.12], santa: [null, 0.24] };
  const ballG = new T.SphereGeometry(1, 10, 8), shotM = {}; for (const k in shotG) shotM[k] = new T.MeshLambertMaterial({ color: shotG[k][0] || '#fff', emissive: shotG[k][0] || '#000', emissiveIntensity: 0.25 });
  const home = () => side ? -Math.PI / 2 : 0;
  let time = 0;

  function events(list) {
    for (const e of list) {
      if (e.t === 'fire') { const d = defs.get(e.id); if (d) d.kick = 1; }
      else if (e.t === 'ring') ring(e.x, e.z, e.r, e.kind === 'frost' ? '#6fd0ff' : '#fff1d8', 0.4, e.kind === 'frost' ? 0.55 : 0.4), e.kind === 'frost' && puff(e.x, 0.6, e.z, ['#ffffff', '#a9e3ff'], 7, 2.4);
      else if (e.t === 'burst') { ring(e.x, e.z, e.r, e.type === 'santa' ? '#ffcf4a' : '#ff8a5a', 0.3, 0.6); puff(e.x, 0.25, e.z, e.type === 'santa' ? ['#1f8a4c', '#f5b82e', '#cf1f33', '#fff'] : ['#ff5a5a', '#ffd84a', '#8fe0ff'], 9); }
      else if (e.t === 'hit') puff(e.x, 0.45, e.z, e.type === 'mrs' ? ['#7a3b1b', '#ff9a4a'] : ['#fff'], 4, 1);
      else if (e.t === 'beam') { beam(e.x, e.z, e.x2, e.z2, '#ffe9a0', 0.07); puff(e.x2, 0.5, e.z2, ['#ffe9a0', '#ff9a4a'], 8); }
      else if (e.t === 'charge') { const d = defs.get(e.id); if (d) d.dash = { t: 0, x: e.x2 - e.x, z: e.z2 - e.z }; beam(e.x, e.z, e.x2, e.z2, '#bfe6ff', 0.75, 0.06, 0.4); }
      else if (e.t === 'heal') ring(e.x, e.z, 1.3, '#a8ff6b', 0.5, 0.35);
      else if (e.t === 'kill') { puff(e.x, 0.4, e.z, ['#c9d6a0', '#8d6f9a', '#ffffff'], e.type === 'king' ? 40 : 8, e.type === 'king' ? 3 : 1.6); for (let i = 0; i < Math.min(6, Math.ceil(e.bytes / 12)); i++) { const p = coins.next(); Object.assign(p, { life: 0.8 + i * 0.05, x: e.x + rnd(-0.2, 0.2), y: 0.6, z: e.z, v: 2.5 }); p.o.visible = true; } if (e.type === 'king') shake = 0.4; }
      else if (e.t === 'steal') { puff(e.x, 0.6, e.z, ['#cf1f33', '#fff'], 14, 2.4); ring(e.x, e.z, 1, '#cf1f33', 0.5, 0.6); shake = 0.3; }
    }
  }
  function track(map, list, make, drop) {
    const seen = new Set();
    for (const s of list) { seen.add(s.id); if (!map.has(s.id)) map.set(s.id, make(s)); }
    for (const [id, v] of map) if (!seen.has(id)) { drop(v); map.delete(id); }
  }
  const gone = v => scene.remove(v.o);

  function draw(g, dt) {
    time += dt;
    track(defs, g.defenders, t => ({ o: mesh(defG[t.type], cx(t.c), 0, cz(t.r), 0.01), kick: 0, grow: 0, ry: home(), stars: [] }), v => { gone(v); v.stars.forEach(s => scene.remove(s)); });
    for (const t of g.defenders) {
      const v = defs.get(t.id), o = v.o;
      v.grow = Math.min(1, v.grow + dt * 4); v.kick = Math.max(0, v.kick - dt * (t.type === 'santa' || t.type === 'tree' ? 3 : 5));
      const want = t.aim !== undefined && g.goblins.length ? t.aim : home(); let da = (want - v.ry + Math.PI * 3) % (Math.PI * 2) - Math.PI; v.ry += da * Math.min(1, dt * 14);
      const size = (1 + (t.level - 1) * 0.11) * (v.grow < 1 ? 1.15 * Math.sin(v.grow * 2.1) / Math.sin(2.1) : 1), sq = v.kick * 0.2, idle = calm ? 0 : Math.sin(time * 2.6 + t.c * 2 + t.r) * 0.018;
      o.scale.set(size * (1 - sq * 0.5), size * (1 + sq + idle), size * (1 - sq * 0.5));
      let y = 0, x = cx(t.c), z = cz(t.r), spin = 0, lean = 0;
      if (t.type === 'ginger') spin = v.kick * Math.PI * 2; else if (t.type === 'santa' || t.type === 'elf') y = Math.sin(v.kick * Math.PI) * 0.14; else if (t.type === 'nut') lean = -v.kick * 0.35;
      if (v.dash) { v.dash.t += dt * 2.4; const k = v.dash.t < 0.45 ? v.dash.t / 0.45 : Math.max(0, 1 - (v.dash.t - 0.45) / 0.55); x += v.dash.x * k; z += v.dash.z * k; y = Math.abs(Math.sin(v.dash.t * 12)) * 0.12; v.ry = Math.atan2(v.dash.x, v.dash.z); if (v.dash.t < 0.45) puff(x, 0.1, z, ['#fff', '#cfeaff'], 1, 0.8); if (v.dash.t >= 1) v.dash = null; }
      o.position.set(x, y, z); o.rotation.set(lean, v.ry + spin, 0, 'YXZ');
      while (v.stars.length < t.level - 1) { const s = new T.Mesh(starG, starM); scene.add(s); v.stars.push(s); puff(x, 0.8, z, ['#ffd84a', '#fff'], 14); }
      v.stars.forEach((s, i) => { const a = time * 1.6 + i * Math.PI; s.position.set(cx(t.c) + Math.cos(a) * 0.4, 0.16, cz(t.r) + Math.sin(a) * 0.4); s.rotation.y = a * 2; });
    }
    track(gobs, g.goblins, e => ({ o: mesh(gobG[e.type], e.x, 0, e.z, GOBLINS[e.type].size), ry: 0, id: e.id }), gone);
    let n = 0;
    for (const e of g.goblins) {
      const v = gobs.get(e.id), o = v.o, s = GOBLINS[e.type].size, w = e.d * (e.type === 'king' ? 5 : 9) / Math.sqrt(s) + e.id;
      const want = Math.atan2(e.dx, e.dz); let da = (want - v.ry + Math.PI * 3) % (Math.PI * 2) - Math.PI; v.ry += da * Math.min(1, dt * 12);
      o.position.set(e.x, Math.abs(Math.sin(w)) * 0.09 * s, e.z); o.rotation.set(e.type === 'runner' ? 0.18 : 0.06, v.ry, Math.sin(w) * 0.13, 'YXZ');
      const pop = e.flash > 0 ? 1.08 : 1; o.scale.set(s * pop, s * (2 - pop), s * pop);
      o.material = e.flash > 0.06 ? white : e.slow > 0 ? ice : e.burn > 0 ? hot : mat;
      if (e.hp < e.max && n < 160) {
        const wide = 0.62 * Math.min(1.8, s), k = Math.max(0.02, e.hp / e.max), y = 1.02 * s + 0.08; V.set(e.x, y, e.z);
        barBack.setMatrixAt(n, M.compose(V, cam.quaternion, S.set(wide + 0.05, 0.13, 1)));
        V.set((k - 1) * wide / 2, 0, 0).applyQuaternion(cam.quaternion).add(hit.set(e.x, y, e.z));
        barFill.setMatrixAt(n++, M.compose(V, cam.quaternion, S.set(wide * k, 0.08, 1)));
      }
    }
    barBack.count = barFill.count = n; barBack.instanceMatrix.needsUpdate = barFill.instanceMatrix.needsUpdate = true;
    track(shots, g.shots, s => ({ o: s.type === 'santa' ? mesh(wraps[s.id % 5], 0, 0, 0, 0.24) : mesh(ballG, 0, 0, 0, shotG[s.type][1], 0, shotM[s.type]) }), gone);
    for (const s of g.shots) { const o = shots.get(s.id).o; o.position.set(s.x, s.y, s.z); if (s.type === 'santa') o.rotation.set(time * 7, time * 5, 0); }
    pile.forEach((p, i) => p.visible = i < g.presents);

    for (const p of rings.a) if (p.life > 0) { p.life -= dt; const k = 1 - p.life / p.max; p.o.scale.setScalar(p.r * (0.35 + 0.65 * Math.sqrt(Math.max(0, k)))); p.o.material.opacity = p.op * (1 - k); p.o.visible = p.life > 0; }
    for (const p of beams.a) if (p.life > 0) { p.life -= dt; p.o.material.opacity = Math.max(0, p.life / p.max) * 0.8; p.o.visible = p.life > 0; }
    for (const p of coins.a) if (p.life > 0) { p.life -= dt; p.v -= dt * 3.4; p.y += p.v * dt; p.o.position.set(p.x, p.y, p.z); p.o.scale.setScalar(0.42); p.o.material.opacity = Math.min(1, Math.max(0, p.life) * 4); p.o.visible = p.life > 0; }
    bit.forEach((b, i) => { if (b.life > 0) { b.life -= dt; b.vy -= 7 * dt; b.x += b.vx * dt; b.y = Math.max(0.02, b.y + b.vy * dt); b.z += b.vz * dt; } M.makeScale(b.life > 0 ? b.r : 0, b.life > 0 ? b.r : 0, b.life > 0 ? b.r : 0); if (b.life > 0) M.setPosition(b.x, b.y, b.z); bits.setMatrixAt(i, M); }); bits.instanceMatrix.needsUpdate = true;
    if (flakes) { const a = flakes.geometry.attributes.position, p = a.array; for (let i = 0; i < p.length; i += 3) { p[i + 1] -= dt * (0.7 + (i % 7) * 0.09); p[i] += Math.sin(time + i) * dt * 0.18; if (p[i + 1] < 0) p[i + 1] = 11; } a.needsUpdate = true; }
    ember.intensity = 9 + (calm ? 0 : Math.sin(time * 9) * 3);
    shake = Math.max(0, shake - dt); cam.position.copy(base); if (!calm && shake > 0) cam.position.x += Math.sin(time * 70) * shake * 0.25;
    renderer.render(scene, cam);
  }

  return {
    resize, draw, events, pick, toScreen,
    // show free squares and a see-through copy of the defender about to be placed
    placing(g, type, cell) {
      let n = 0;
      if (type) for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) if (canBuild(g, c, r)) pad.setMatrixAt(n++, M.makeTranslation(cx(c), 0, cz(r)));
      pad.count = n; pad.instanceMatrix.needsUpdate = true;
      ghost.visible = !!(type && cell); reach.visible = ghost.visible;
      if (!ghost.visible) return;
      const ok = canBuild(g, cell.c, cell.r); ghost.geometry = defG[type]; ghost.position.set(cx(cell.c), 0, cz(cell.r)); ghost.rotation.y = home();
      ghostMat.emissive.set(ok ? '#000000' : '#c01020'); reach.position.set(cx(cell.c), 0.035, cz(cell.r)); reach.scale.setScalar(DEFENDERS[type].range); rim.material.color.set(ok ? '#1f8a4c' : '#cf1f33');
    },
    select(t) { pad.count = 0; ghost.visible = false; reach.visible = !!t; if (t) { reach.position.set(cx(t.c), 0.035, cz(t.r)); reach.scale.setScalar(statsOf(t).range); rim.material.color.set('#1f8a4c'); } },
    setCoin(c) { coinTex.image = c; coinTex.needsUpdate = true; },
    clear() { for (const m of [defs, gobs, shots]) { for (const v of m.values()) { gone(v); v.stars?.forEach(s => scene.remove(s)); } m.clear(); } },
  };
}
