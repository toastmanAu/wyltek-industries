// Every character is built from simple shapes, merged into one coloured mesh so phones draw it in one go.
// Characters face +z and stand on y = 0. One board square is 1 unit.
import * as T from './vendor/three-0.188.0.min.js';

const G = {
  ball: new T.SphereGeometry(1, 18, 12), lowball: new T.SphereGeometry(1, 10, 7), box: new T.BoxGeometry(1, 1, 1),
  cyl: new T.CylinderGeometry(1, 1, 1, 14), cone: new T.ConeGeometry(1, 1, 14), pine: new T.ConeGeometry(1, 1, 9),
  taper: new T.CylinderGeometry(0.62, 1, 1, 16), cup: new T.CylinderGeometry(1, 0.75, 1, 14), ico: new T.IcosahedronGeometry(1, 0),
  torus: new T.TorusGeometry(1, 0.28, 8, 18), hook: new T.TorusGeometry(1, 0.3, 7, 12, Math.PI), ear: new T.ConeGeometry(1, 1, 6),
};
export function kit() {
  const parts = [], m = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), col = new T.Color();
  const k = {
    // shape, colour, position, size (number or [x,y,z]), rotation
    add(shape, colour, [x, y, z], size, [rx, ry, rz] = [0, 0, 0]) {
      const s = Array.isArray(size) ? size : [size, size, size];
      m.compose(new T.Vector3(x, y, z), q.setFromEuler(e.set(rx, ry, rz)), new T.Vector3(...s));
      const g = (G[shape].index ? G[shape].toNonIndexed() : G[shape].clone()).applyMatrix4(m);
      parts.push([g, col.set(colour).toArray()]);
      return k;
    },
    pair(shape, colour, [x, y, z], size, [rx, ry, rz] = [0, 0, 0]) {
      return k.add(shape, colour, [x, y, z], size, [rx, ry, rz]).add(shape, colour, [-x, y, z], size, [rx, -ry, -rz]);
    },
    eyes(x, y, z, r, white) {
      if (white) k.pair('lowball', '#fffdf5', [x, y, z - r * 0.35], r * 1.5);
      return k.pair('lowball', '#22181c', [x, y, z + (white ? r * 0.75 : 0)], r);
    },
    // a stick with candy stripes from the foot (x,y,z) upwards, leaning by rz
    candy(x, y, z, len, r, rz = 0) {
      const n = 7;
      for (let i = 0; i < n; i++) {
        const h = (i + 0.5) * len / n;
        k.add('cyl', i % 2 ? '#fffaf2' : '#d81f34', [x - Math.sin(rz) * h, y + Math.cos(rz) * h, z], [r, len / n, r], [0, 0, rz]);
      }
      return k.add('hook', '#d81f34', [x - Math.sin(rz) * len - r * 2.6 * Math.cos(rz), y + Math.cos(rz) * len, z], r * 2.6, [0, 0, rz]);
    },
    done() {
      let n = 0; for (const [g] of parts) n += g.attributes.position.count;
      const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), c = new Float32Array(n * 3);
      let o = 0;
      for (const [g, rgb] of parts) {
        pos.set(g.attributes.position.array, o); nor.set(g.attributes.normal.array, o);
        for (let i = 0; i < g.attributes.position.array.length; i += 3) c.set(rgb, o + i);
        o += g.attributes.position.array.length; g.dispose();
      }
      const out = new T.BufferGeometry();
      out.setAttribute('position', new T.BufferAttribute(pos, 3));
      out.setAttribute('normal', new T.BufferAttribute(nor, 3));
      out.setAttribute('color', new T.BufferAttribute(c, 3));
      out.computeBoundingSphere();
      return out;
    },
  };
  return k;
}
const SKIN = '#f6c7a0', RED = '#cf1f33', DEEP = '#9d1428', WHITE = '#fffaf2', GOLD = '#f5b82e', GREEN = '#1f8a4c', DARK = '#2c2026';
const hat = (k, y, r, colour, trim = WHITE, lean = 0.35) => k
  .add('torus', trim, [0, y, 0], [r, r, r * 1.1], [Math.PI / 2, 0, 0])
  .add('cone', colour, [0, y + r * 0.95, 0], [r, r * 1.9, r])
  .add('cone', colour, [r * 0.42, y + r * 1.62, -0.02], [r * 0.45, r * 1.2, r * 0.45], [0, 0, -1 - lean])
  .add('lowball', trim, [r * 0.98, y + r * 1.32, -0.02], r * 0.3);

export const DEFENDER_MODELS = {
  elf: () => {
    const k = kit()
      .pair('box', '#c9302f', [0.09, 0.12, 0], [0.09, 0.2, 0.1]).pair('ball', '#8a5a2b', [0.1, 0.045, 0.06], [0.075, 0.05, 0.13])
      .pair('lowball', GOLD, [0.1, 0.1, 0.18], 0.03)
      .add('taper', GREEN, [0, 0.35, 0], [0.2, 0.32, 0.17]).add('cyl', '#5b3417', [0, 0.27, 0], [0.205, 0.05, 0.18]).add('box', GOLD, [0, 0.27, 0.17], [0.07, 0.06, 0.03])
      .pair('lowball', '#f04a4a', [0.09, 0.5, 0.08], 0.05)
      .add('ball', SKIN, [0, 0.66, 0], [0.19, 0.18, 0.17]).pair('ear', SKIN, [0.25, 0.68, 0], [0.05, 0.2, 0.035], [0, 0, -1.25])
      .eyes(0.07, 0.68, 0.155, 0.026).add('lowball', '#f19a86', [0, 0.635, 0.175], 0.032).pair('lowball', '#f4a08c', [0.115, 0.62, 0.125], 0.035)
      .pair('ball', GREEN, [0.23, 0.4, 0.05], [0.06, 0.14, 0.06], [0.5, 0, 0.6]).pair('lowball', SKIN, [0.28, 0.34, 0.14], 0.055)
      .add('ball', '#ffffff', [0.28, 0.42, 0.2], 0.095);
    return hat(k, 0.78, 0.18, GREEN, '#e23b3b').done();
  },
  ginger: () => {
    const B = '#b5682f', I = WHITE, k = kit()
      .add('ball', B, [0, 0.38, 0], [0.21, 0.25, 0.1]).add('ball', B, [0, 0.74, 0], [0.23, 0.22, 0.1])
      .pair('ball', B, [0.12, 0.13, 0], [0.095, 0.15, 0.09], [0, 0, 0.18]).pair('ball', B, [0.25, 0.47, 0], [0.17, 0.08, 0.085], [0, 0, 0.35])
      .add('torus', I, [0, 0.74, 0.04], [0.2, 0.19, 0.07]).pair('box', I, [0.13, 0.09, 0.085], [0.12, 0.025, 0.02], [0, 0, 0.2]).pair('box', I, [0.33, 0.5, 0.08], [0.025, 0.11, 0.02], [0, 0, 0.35])
      .eyes(0.08, 0.78, 0.1, 0.03).add('hook', '#7a2020', [0, 0.71, 0.1], [0.07, 0.05, 0.03], [0, 0, Math.PI])
      .add('lowball', '#e23b3b', [0, 0.49, 0.105], 0.035).add('lowball', '#2f9e5a', [0, 0.39, 0.11], 0.035).add('lowball', GOLD, [0, 0.29, 0.105], 0.035)
      .pair('ball', RED, [0.05, 0.585, 0.1], [0.06, 0.04, 0.03]);
    return k.candy(0.41, 0.24, 0.1, 0.66, 0.04, -0.12).done();
  },
  tree: () => {
    const k = kit().add('cyl', '#6b4023', [0, 0.1, 0], [0.09, 0.22, 0.09]).add('cup', RED, [0, 0.07, 0], [0.19, 0.14, 0.19]);
    [[0.36, 0.4, 0.4, '#1c7a45'], [0.63, 0.32, 0.38, '#239152'], [0.88, 0.23, 0.34, '#2ba860']].forEach(([y, r, h, c]) => k.add('pine', c, [0, y, 0], [r, h, r]).add('pine', '#f3fbff', [0, y + h * 0.33, 0], [r * 0.38, h * 0.36, r * 0.38]));
    const C = ['#e23b3b', GOLD, '#46a6e0', '#e86fb0'];
    for (let i = 0; i < 15; i++) { const t = i / 15, a = i * 2.4, y = 0.27 + t * 0.62, r = 0.385 * (1 - t * 0.78); k.add('lowball', C[i % 4], [Math.sin(a) * r, y, Math.cos(a) * r], 0.046); }
    k.pair('lowball', '#fff', [0.085, 0.57, 0.225], 0.06).pair('lowball', DARK, [0.085, 0.57, 0.275], 0.032).add('hook', '#0d3f23', [0, 0.45, 0.3], [0.075, 0.05, 0.04], [0, 0, Math.PI]);
    for (let i = 0; i < 5; i++) { const a = i * Math.PI * 0.4; k.add('cone', '#ffd84a', [Math.sin(a) * 0.075, 1.13 + Math.cos(a) * 0.075, 0], [0.05, 0.13, 0.035], [0, 0, -a]); }
    return k.add('lowball', '#ffd84a', [0, 1.13, 0], [0.065, 0.065, 0.04]).done();
  },
  snowman: () => {
    const S = '#f4fbff', k = kit()
      .add('ball', S, [0, 0.23, 0], [0.31, 0.26, 0.29]).add('ball', S, [0, 0.57, 0], 0.22).add('ball', S, [0, 0.86, 0], 0.165)
      .add('torus', '#2a7fb8', [0, 0.71, 0], [0.145, 0.145, 0.19], [Math.PI / 2, 0, 0]).add('box', '#2a7fb8', [0.12, 0.6, 0.18], [0.08, 0.24, 0.04], [0.1, 0, 0.15]).add('box', WHITE, [0.135, 0.52, 0.19], [0.082, 0.03, 0.045], [0.1, 0, 0.15])
      .eyes(0.06, 0.9, 0.145, 0.025).add('cone', '#f2832b', [0, 0.85, 0.24], [0.034, 0.2, 0.034], [Math.PI / 2, 0, 0])
      .add('lowball', DARK, [0, 0.6, 0.215], 0.025).add('lowball', DARK, [0, 0.51, 0.215], 0.025).add('lowball', DARK, [0, 0.3, 0.285], 0.028)
      .pair('cyl', '#6b4a2c', [0.32, 0.63, 0], [0.018, 0.3, 0.018], [0, 0, -1.05]).pair('cyl', '#6b4a2c', [0.43, 0.74, 0], [0.013, 0.11, 0.013], [0, 0, -0.2])
      .add('cyl', '#3a2a4a', [0, 1.0, 0], [0.2, 0.03, 0.2]).add('cyl', '#3a2a4a', [0, 1.1, 0], [0.13, 0.2, 0.13]).add('cyl', '#58b7de', [0, 1.035, 0], [0.134, 0.05, 0.134]);
    return k.done();
  },
  mrs: () => kit()
    .add('taper', RED, [0, 0.26, 0], [0.31, 0.5, 0.29]).add('torus', WHITE, [0, 0.04, 0], [0.28, 0.27, 0.16], [Math.PI / 2, 0, 0])
    .add('ball', WHITE, [0, 0.27, 0.11], [0.17, 0.22, 0.18]).add('ball', RED, [0, 0.5, 0], [0.2, 0.14, 0.18])
    .add('ball', SKIN, [0, 0.74, 0.01], [0.175, 0.17, 0.165]).add('ball', '#f1ece6', [0, 0.79, -0.045], [0.205, 0.18, 0.17]).add('ball', '#f1ece6', [0, 0.99, -0.04], 0.095).add('torus', RED, [0, 0.925, -0.04], [0.07, 0.07, 0.07], [Math.PI / 2, 0, 0])
    .eyes(0.07, 0.75, 0.165, 0.022).pair('torus', GOLD, [0.07, 0.75, 0.178], [0.043, 0.043, 0.02]).add('box', GOLD, [0, 0.755, 0.185], [0.05, 0.01, 0.01]).add('lowball', '#f19a86', [0, 0.705, 0.18], 0.027).pair('lowball', '#f39a8c', [0.11, 0.685, 0.13], 0.036)
    .pair('ball', RED, [0.21, 0.47, 0.09], [0.065, 0.14, 0.065], [0.9, 0, 0.35]).pair('lowball', SKIN, [0.2, 0.42, 0.22], 0.05)
    .add('cup', '#e9f3f0', [0, 0.45, 0.28], [0.1, 0.15, 0.1]).add('cyl', '#6b3517', [0, 0.52, 0.28], [0.088, 0.02, 0.088]).add('lowball', WHITE, [0.03, 0.54, 0.29], 0.035).add('lowball', WHITE, [-0.03, 0.54, 0.26], 0.03).done(),
  nut: () => kit()
    .pair('cyl', WHITE, [0.08, 0.16, 0], [0.065, 0.3, 0.07]).pair('box', DARK, [0.08, 0.05, 0.03], [0.13, 0.1, 0.2])
    .add('cyl', '#1f4fa3', [0, 0.45, 0], [0.18, 0.32, 0.15]).add('cyl', GOLD, [0, 0.33, 0], [0.185, 0.04, 0.155]).pair('box', WHITE, [0.055, 0.46, 0.13], [0.03, 0.26, 0.05], [0, 0, 0.32]).pair('ball', GOLD, [0.2, 0.6, 0], [0.09, 0.05, 0.09])
    .add('box', SKIN, [0, 0.75, 0], [0.25, 0.25, 0.23]).eyes(0.065, 0.8, 0.125, 0.026, false).pair('box', '#4a2c1a', [0.065, 0.85, 0.12], [0.08, 0.02, 0.02], [0, 0, -0.2]).add('box', '#f19a86', [0, 0.765, 0.13], [0.04, 0.06, 0.05])
    .pair('ball', '#f1ece6', [0.055, 0.72, 0.13], [0.07, 0.022, 0.03], [0, 0, 0.25]).add('box', '#ffffff', [0, 0.685, 0.12], [0.14, 0.04, 0.03]).add('box', '#f1ece6', [0, 0.61, 0.1], [0.13, 0.1, 0.06])
    .add('cyl', DEEP, [0, 1.0, 0], [0.15, 0.27, 0.14]).add('cyl', GOLD, [0, 0.89, 0], [0.156, 0.035, 0.146]).add('box', DARK, [0, 0.885, 0.13], [0.2, 0.015, 0.09]).add('ball', GOLD, [0, 1.01, 0.14], [0.05, 0.05, 0.02]).add('cone', WHITE, [0, 1.22, 0], [0.045, 0.2, 0.045])
    .pair('cyl', '#1f4fa3', [0.2, 0.47, 0.06], [0.05, 0.22, 0.05], [-0.9, 0, 0.2]).pair('lowball', WHITE, [0.17, 0.42, 0.17], 0.05)
    .add('cyl', '#5a3a26', [0.1, 0.47, 0.2], [0.03, 0.3, 0.03], [1.45, 0, 0]).add('cyl', '#69727a', [0.1, 0.5, 0.45], [0.018, 0.4, 0.018], [1.45, 0, 0]).done(),
  comet: () => {
    const B = '#8d5a34', L = '#d9b48a', A = '#ead9b8', N = '#2b5fb0';
    const k = kit().add('ball', B, [0, 0.44, -0.08], [0.18, 0.18, 0.3]).add('ball', L, [0, 0.4, 0.14], [0.14, 0.15, 0.12])
      .pair('cyl', B, [0.1, 0.17, 0.1], [0.04, 0.32, 0.04]).pair('cyl', B, [0.1, 0.17, -0.25], [0.045, 0.32, 0.045]).pair('cyl', DARK, [0.1, 0.03, 0.1], [0.05, 0.06, 0.05]).pair('cyl', DARK, [0.1, 0.03, -0.25], [0.05, 0.06, 0.05])
      .add('cyl', B, [0, 0.62, 0.17], [0.085, 0.28, 0.085], [0.45, 0, 0]).add('ball', B, [0, 0.79, 0.25], [0.13, 0.125, 0.14]).add('ball', L, [0, 0.745, 0.37], [0.085, 0.075, 0.09]).add('lowball', '#3a2620', [0, 0.775, 0.445], [0.042, 0.032, 0.03])
      .eyes(0.075, 0.83, 0.345, 0.028).pair('ball', B, [0.17, 0.86, 0.2], [0.09, 0.04, 0.03], [0, 0, 0.35]).add('ball', WHITE, [0, 0.52, -0.38], [0.055, 0.07, 0.05])
      .add('torus', N, [0, 0.58, 0.16], [0.11, 0.11, 0.1], [1.95, 0, 0]).add('cyl', N, [0, 0.45, -0.08], [0.187, 0.13, 0.187], [Math.PI / 2, 0, 0]).pair('lowball', GOLD, [0.07, 0.52, 0.265], 0.035).add('lowball', GOLD, [0, 0.49, 0.28], 0.04);
    for (const [x, y, len, rz] of [[0.09, 1.0, 0.26, -0.45], [0.18, 1.17, 0.2, 0.15], [0.21, 1.06, 0.15, -1.1], [0.06, 1.1, 0.14, 0.4]]) k.pair('cyl', A, [x, y, 0.2], [0.02, len, 0.02], [0, 0, rz]);
    return k.done();
  },
  santa: () => {
    const k = kit()
      .pair('cyl', DARK, [0.12, 0.08, 0.02], [0.09, 0.16, 0.1]).pair('ball', DARK, [0.12, 0.04, 0.1], [0.09, 0.05, 0.12])
      .add('ball', RED, [0, 0.4, 0], [0.33, 0.29, 0.3]).add('cyl', DARK, [0, 0.36, 0], [0.328, 0.065, 0.3]).add('box', GOLD, [0, 0.36, 0.3], [0.12, 0.1, 0.03]).add('box', WHITE, [0, 0.52, 0.26], [0.07, 0.2, 0.06], [-0.4, 0, 0])
      .add('torus', WHITE, [0, 0.17, 0], [0.22, 0.2, 0.16], [Math.PI / 2, 0, 0])
      .add('ball', SKIN, [0, 0.78, 0.02], [0.18, 0.17, 0.17]).add('ball', WHITE, [0, 0.66, 0.09], [0.2, 0.17, 0.13]).add('ball', WHITE, [0, 0.55, 0.16], [0.13, 0.12, 0.08]).pair('ball', WHITE, [0.06, 0.725, 0.195], [0.08, 0.035, 0.04], [0, 0, -0.3])
      .eyes(0.065, 0.81, 0.18, 0.024).add('lowball', '#ee8f7c', [0, 0.77, 0.21], 0.036).pair('lowball', '#f39a8c', [0.12, 0.76, 0.14], 0.035).pair('ball', WHITE, [0.07, 0.86, 0.17], [0.045, 0.018, 0.02], [0, 0, 0.2])
      .pair('ball', RED, [0.32, 0.5, 0.06], [0.09, 0.18, 0.09], [0.4, 0, 0.55]).pair('torus', WHITE, [0.38, 0.39, 0.12], [0.06, 0.06, 0.08], [1.2, 0, 0.5]).pair('lowball', DARK, [0.4, 0.34, 0.15], 0.07)
      .add('ball', '#8a5a34', [-0.24, 0.6, -0.27], [0.27, 0.31, 0.24]).add('torus', GOLD, [-0.27, 0.86, -0.27], [0.1, 0.1, 0.1], [Math.PI / 2, 0, 0])
      .add('box', '#2f9e5a', [-0.32, 0.95, -0.27], 0.15, [0.2, 0.4, 0.2]).add('box', '#46a6e0', [-0.18, 0.93, -0.3], 0.13, [0, 0.8, 0.2]);
    return hat(k, 0.92, 0.175, RED, WHITE).done();
  },
};

const goblin = (skin, dark, cloth, extra) => () => {
  const k = kit()
    .pair('ball', dark, [0.09, 0.05, 0.05], [0.075, 0.05, 0.12]).pair('cyl', skin, [0.08, 0.13, 0], [0.04, 0.14, 0.04])
    .add('taper', cloth, [0, 0.28, 0], [0.18, 0.24, 0.15]).add('box', '#e7d9c0', [0.05, 0.27, 0.13], [0.07, 0.07, 0.02], [0, 0, 0.2])
    .pair('cyl', skin, [0.21, 0.29, 0.06], [0.035, 0.22, 0.035], [-0.7, 0, 0.5]).pair('lowball', skin, [0.25, 0.24, 0.16], 0.055)
    .add('ball', skin, [0, 0.53, 0.02], [0.2, 0.165, 0.17]).pair('ear', skin, [0.3, 0.56, -0.02], [0.075, 0.3, 0.035], [0, 0, -1.3]).add('ear', dark, [0, 0.5, 0.24], [0.045, 0.17, 0.045], [1.9, 0, 0])
    .pair('lowball', '#ffe14a', [0.08, 0.575, 0.15], [0.055, 0.042, 0.035]).pair('lowball', '#3a0d12', [0.075, 0.57, 0.182], [0.018, 0.034, 0.014]).pair('box', dark, [0.08, 0.622, 0.165], [0.11, 0.022, 0.03], [0, 0, 0.42])
    .add('ball', '#3a0d12', [0, 0.44, 0.15], [0.095, 0.025, 0.03]).pair('cone', '#fff', [0.045, 0.452, 0.175], [0.014, 0.045, 0.014]);
  extra(k);
  return k.done();
};
const stolenHat = (k, colour, y = 0.65) => hat(k, y, 0.155, colour, '#b9b0b4', 0.6);
export const GOBLIN_MODELS = {
  grunt: goblin('#8d8f3c', '#5e6126', '#5a3b52', k => stolenHat(k, '#7c2230')),
  runner: goblin('#4f9a94', '#2f6864', '#3d3354', k => k.pair('box', '#c98a3c', [0.1, 0.015, 0.05], [0.07, 0.025, 0.55]).add('torus', '#d8433f', [0, 0.41, 0], [0.13, 0.13, 0.14], [Math.PI / 2, 0, 0]).add('box', '#d8433f', [0, 0.43, -0.28], [0.07, 0.03, 0.34], [0.35, 0, 0]).add('cone', '#3a2f38', [0, 0.72, -0.04], [0.05, 0.2, 0.05], [-0.7, 0, 0])),
  brute: goblin('#77647f', '#4b3d52', '#322b33', k => {
    k.pair('ball', '#2a272c', [0.22, 0.4, 0], [0.12, 0.09, 0.13]);
    for (let i = 0; i < 6; i++) k.add('ico', i % 2 ? '#2a272c' : '#3b373e', [Math.sin(i * 1.05) * 0.15, 0.68 + (i % 2) * 0.03, Math.cos(i * 1.05) * 0.12 - 0.02], 0.085, [i, i, 0]);
    k.add('ico', '#ff7a2e', [0, 0.74, 0], 0.06).add('cyl', '#6b4a2c', [0.3, 0.32, 0.2], [0.03, 0.5, 0.03], [0.5, 0, 0]).add('ico', '#3b373e', [0.3, 0.56, 0.33], 0.13);
  }),
  hexer: goblin('#a4598c', '#6d3560', '#24483f', k => {
    k.add('cone', '#24483f', [0, 0.82, -0.02], [0.17, 0.42, 0.17]).add('cyl', '#1a352e', [0, 0.64, -0.01], [0.26, 0.025, 0.26]).add('torus', '#9be36b', [0, 0.68, -0.01], [0.13, 0.13, 0.07], [Math.PI / 2, 0, 0]);
    k.add('cyl', '#6b4a2c', [0.27, 0.36, 0.17], [0.022, 0.72, 0.022]).add('ico', '#a8ff6b', [0.27, 0.78, 0.17], 0.085);
  }),
  looter: goblin('#b08a3a', '#76591f', '#6b2233', k => {
    stolenHat(k, '#1f5f46');
    k.add('ball', '#7a4e2c', [0, 0.42, -0.27], [0.25, 0.27, 0.22]).add('box', '#e23b3b', [0.07, 0.72, -0.27], 0.16, [0.2, 0.3, 0.1]).add('box', GOLD, [-0.1, 0.7, -0.25], 0.13, [0.3, 0.7, 0]).add('lowball', GOLD, [0.03, 0.83, -0.27], 0.04);
  }),
  king: goblin('#96607c', '#5f364f', '#27466b', k => {
    k.add('cyl', GOLD, [0, 0.7, 0], [0.15, 0.07, 0.14]);
    for (let i = 0; i < 6; i++) k.add('cone', GOLD, [Math.sin(i * 1.047) * 0.135, 0.79, Math.cos(i * 1.047) * 0.125], [0.04, 0.13, 0.04]);
    k.add('lowball', '#e23b3b', [0, 0.71, 0.14], 0.03).add('torus', '#efe6d8', [0, 0.4, 0], [0.18, 0.17, 0.2], [Math.PI / 2, 0, 0]).add('taper', '#1f3a5c', [0, 0.23, -0.1], [0.24, 0.38, 0.12]);
    k.candy(0.3, 0.05, 0.18, 0.72, 0.035, 0);
  }),
};

export const pine = () => kit().add('cyl', '#5b3a22', [0, 0.12, 0], [0.08, 0.26, 0.08]).add('pine', '#17604a', [0, 0.45, 0], [0.42, 0.55, 0.42]).add('pine', '#1d7257', [0, 0.8, 0], [0.32, 0.5, 0.32]).add('pine', '#eaf7fb', [0, 1.1, 0], [0.21, 0.42, 0.21]).add('pine', '#dceff5', [0, 0.62, 0], [0.24, 0.24, 0.24]).done();
export const rock = () => kit().add('ico', '#7e7f93', [0, 0.14, 0], [0.34, 0.24, 0.28], [0.2, 0.5, 0]).add('ico', '#6c6d82', [0.22, 0.08, 0.14], 0.15, [1, 0, 0]).add('ball', '#f7fcff', [-0.02, 0.29, 0], [0.24, 0.09, 0.2]).done();
export const lamp = () => kit().candy(0, 0, 0, 0.75, 0.035).done();
export const cave = () => {
  const k = kit().add('ball', '#e8f3f8', [0, 0.1, -0.55], [1.5, 1.25, 0.95]).add('ball', '#d3e4ee', [1.3, 0, -0.5], [0.9, 0.7, 0.7]).add('ball', '#dbeaf2', [-1.35, 0, -0.45], [0.9, 0.6, 0.7]).add('ball', '#1a0f18', [0, 0.25, 0.12], [0.56, 0.68, 0.36]);
  for (let i = 0; i <= 8; i++) { const a = Math.PI * i / 8; k.add('ico', i % 2 ? '#5b5468' : '#4a4456', [Math.cos(a) * 0.63, 0.25 + Math.sin(a) * 0.72, 0.36], 0.19, [i, i * 2, 0]); }
  return k.pair('lowball', '#ff5a3c', [0.13, 0.52, 0.46], 0.05).done();
};
export const sleigh = () => {
  const k = kit()
    .add('box', RED, [0, 0.36, 0], [0.9, 0.14, 1.5]).add('box', DEEP, [0, 0.62, 0.72], [0.9, 0.5, 0.12], [0.2, 0, 0]).pair('box', RED, [0.45, 0.52, 0.05], [0.09, 0.34, 1.4]).pair('box', GOLD, [0.45, 0.7, 0.05], [0.11, 0.05, 1.42])
    .add('ball', RED, [0, 0.52, -0.74], [0.49, 0.24, 0.17]).pair('cyl', GOLD, [0.42, 0.08, 0.05], [0.035, 1.8, 0.035], [Math.PI / 2, 0, 0]).pair('hook', GOLD, [0.42, 0.24, -0.85], [0.17, 0.17, 0.1], [0, Math.PI / 2, Math.PI / 2]);
  for (const z of [-0.4, 0.45]) k.pair('cyl', GOLD, [0.42, 0.2, z], [0.025, 0.24, 0.025]);
  return k.done();
};
export const present = (paper, ribbon) => kit().add('box', paper, [0, 0.5, 0], 1).add('box', ribbon, [0, 0.5, 0], [1.03, 1.02, 0.2]).add('box', ribbon, [0, 0.5, 0], [0.2, 1.02, 1.03]).pair('ball', ribbon, [0.17, 1.1, 0], [0.18, 0.11, 0.1], [0, 0, 0.4]).done();
