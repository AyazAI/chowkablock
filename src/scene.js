// One junction as a little model on a slab of earth, cut off clean at the edges.
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { box, cyl, merge, paintwork, vehicles, PAINT } from './models.js';
import { NAMES, rng, SLABS, APPROACH, BOX, HALF, MID } from './traffic.js';

export const EDGE = 45;          // half the width of the slab
const KERB = BOX - 3;            // where the pavement starts curving away
const LAMP = { r: '#ff2b3a', y: '#ffb300', g: '#19e07a' };
const TURN = a => a * Math.PI / 2;            // arm 0 is the south road; world z points south
const mat = (o = {}) => new T.MeshLambertMaterial({ vertexColors: true, ...o });
const clip = [new T.Plane(new T.Vector3(1, 0, 0), EDGE), new T.Plane(new T.Vector3(-1, 0, 0), EDGE), new T.Plane(new T.Vector3(0, 0, 1), EDGE), new T.Plane(new T.Vector3(0, 0, -1), EDGE)];

let shared;
function parts() {
  if (shared) return shared;
  const art = paintwork();
  return shared = { art, cars: vehicles(), body: new T.MeshLambertMaterial({ vertexColors: true, map: art, clippingPlanes: clip, clipShadows: true }) };
}

function sign(text, bg, fg, w, h, font = 'Rakkas') {
  const c = document.createElement('canvas'); c.width = 512; c.height = Math.round(512 * h / w);
  const g = c.getContext('2d'); g.fillStyle = bg; g.fillRect(0, 0, 512, c.height);
  g.strokeStyle = fg; g.lineWidth = 12; g.strokeRect(14, 14, 484, c.height - 28);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  let s = c.height * 0.66; g.font = `${s}px ${font}`; const m = g.measureText(text).width; if (m > 430) { s *= 430 / m; g.font = `${s}px ${font}`; }
  g.fillText(text, 256, c.height * 0.54);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
  return new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshLambertMaterial({ map: t, emissive: '#ffffff', emissiveMap: t, emissiveIntensity: 0.25 }));
}

function town(side) {
  const g = new T.Group(), list = [], r = rng(42 + side), pick = a => a[Math.floor(r() * a.length)];
  const wall = ['#f2dcb8', '#e9c39a', '#f3b9a0', '#bfd8c8', '#f0e4cf', '#d9b38c', '#a9cfd6'], shade = ['#d7263d', '#0b8f6a', '#1c6dd0', '#ff7a1a', '#ff5d9e'];
  const add = (...a) => list.push(box(...a));
  // four corner blocks: a row of shops along each road, homes on top
  for (let q = 0; q < 4; q++) {
    const sx = q % 2 ? 1 : -1, sz = q < 2 ? 1 : -1, near = sz > 0;   // near corners stay low so they never hide the road
    const lots = [];
    for (let i = 0; i < 2; i++) lots.push([19.5 + i * 12.4, 20.5, 11.2, 9.5]);                 // along the east-west road
    for (let i = 0; i < 1; i++) lots.push([20.5, 33.5 + i * 11.8, 9.5, 10.8]);                 // along the north-south road
    lots.forEach(([a, b, w, d], i) => {
      const x = sx * (a + w / 2 - 3), z = sz * (b + d / 2 - 3), floors = near ? 1 + (r() < 0.45) : 2 + Math.floor(r() * 3), c = pick(wall), H = floors * 3.2;
      add(w, H, d, x, 0.3, z, c); add(w + 0.4, 0.35, d + 0.4, x, 0.3 + H, z, '#fff6e2');
      add(w - 0.8, 0.12, d - 0.8, x, 0.66 + H, z, '#c9b79b');
      const front = i < 2 ? [0, -sz] : [-sx, 0], along = i < 2 ? w : d, off = (i < 2 ? d : w) / 2;
      const put = (t, y, out, ww, hh, dd, col) => i < 2 ? add(ww, hh, dd, x + t, y, z + front[1] * (off + out), col) : add(dd, hh, ww, x + front[0] * (off + out), y, z + t, col);
      const n = 3, bay = along / n;
      for (let k = 0; k < n; k++) {
        const t = (k - 1) * bay;
        put(t, 0.35, 0.03, bay * 0.8, 2.1, 0.1, pick(['#5a6b78', '#3b3340', '#7a8b8f', '#3b3340'])); // shutter or open shop
        put(t, 2.45, 0.7, bay * 0.94, 0.14, 1.5, pick(shade));                                   // awning
        for (let f = 1; f < floors; f++) { put(t, 0.3 + f * 3.2 + 0.9, 0.03, bay * 0.42, 1.5, 0.08, '#3e5663'); if ((k + f + i) % 2) { put(t, 0.3 + f * 3.2 + 0.1, 0.5, bay * 0.8, 0.85, 1, pick(['#0b8f6a', '#1c6dd0', '#fff6e2', '#b9654a'])); } }
      }
      if (r() < 0.75) { const tx = x + (r() - 0.5) * w * 0.5, tz = z + (r() - 0.5) * d * 0.5; list.push(cyl(0.9, 1.7, tx, 1.1 + H, tz, pick(['#1c6dd0', '#2b2f3a', '#e9e4da']))); add(1.5, 0.4, 1.5, tx, 0.7 + H, tz, '#8c7f72'); }
      if (r() < 0.5) { const lx = x + (r() - 0.5) * 4, lz = z + (r() - 0.5) * 3; for (let k = 0; k < 4; k++) add(0.8, 0.9, 0.06, lx - 1.6 + k * 1.05, 1.5 + H, lz, pick(['#ff5d9e', '#fff', '#ffc21a', '#9fd3e6', '#d7263d'])); add(4.6, 0.05, 0.05, lx, 2.4 + H, lz, '#5a4a40'); }
    });
    // neem trees and a tea stall
    for (const [a, b] of [[14.3, 15], [15.2, 29], [31, 14.6], [15, 42]]) {
      const x = sx * a, z = sz * b, s = 0.8 + r() * 0.45;
      list.push(cyl(0.24, 2.4 * s, x, 0.3, z, '#7a5538', 6));
      for (let k = 0; k < 4; k++) { const e = new T.IcosahedronGeometry((1.35 + r() * 0.5) * s, 0); e.translate(x + (r() - 0.5) * 1.9 * s, 0.3 + (3 + r() * 1.3) * s, z + (r() - 0.5) * 1.9 * s); list.push(leaf(e, pick(['#4d9a4c', '#3c8746', '#6cae4f']))); }
    }
    if (q === 0 || q === 3) { const x = sx * 24.5, z = sz * 14.4; add(3.2, 0.12, 1.9, x, 2.6, z, '#d7263d'); for (const i of [-1.4, 1.4]) add(0.1, 2.3, 0.1, x + i, 0.3, z, '#5a4a40'); add(2.4, 0.95, 0.8, x, 0.3, z, '#0b8f6a'); list.push(cyl(0.28, 0.45, x - 0.6, 1.25, z, '#c9ccd0'), cyl(0.2, 0.3, x + 0.5, 1.25, z, '#b98a55')); for (const i of [-3, -4.4, 3.2]) { add(1.0, 0.4, 0.5, x + i, 0.3, z, '#b98a55'); } }
    // the back lots: street cricket, a vegetable market, a rickshaw stand and a small garden
    const cx = sx * 35.5, cz = sz * 35.5;
    if (q === 0) {
      add(16, 0.06, 16, cx, 0.3, cz, '#8fae58'); add(2.2, 0.05, 10.5, cx, 0.36, cz, '#d9b98a');
      for (const e of [-4.6, 4.6]) for (const i of [-0.25, 0, 0.25]) add(0.1, 0.85, 0.1, cx + i, 0.4, cz + e, '#fff6e2');
      for (const [i, k, c] of [[0.6, -4, '#ff7a1a'], [-0.5, 5.4, '#1c6dd0'], [-0.7, 8, '#1c6dd0'], [5, 2, '#fff6e2'], [-5.5, -3, '#ff5d9e'], [6, -6, '#ffc21a'], [-6, 6, '#0b8f6a'], [0.8, 4, '#ff7a1a']]) { add(0.5, 1.2, 0.35, cx + i, 0.36, cz + k, c); add(0.28, 0.3, 0.28, cx + i, 1.58, cz + k, '#4a3228'); }
      add(0.12, 0.9, 0.12, cx + 1.05, 0.5, cz - 4, '#b98a55');
    } else if (q === 1) {
      for (let i = 0; i < 3; i++) for (let k = 0; k < 3; k++) { const X = cx - 5 + i * 5, Z = cz - 5 + k * 5; add(3.4, 0.7, 2, X, 0.3, Z, '#8a6242'); for (let n = 0; n < 6; n++) add(0.95, 0.35, 0.8, X - 1.05 + (n % 3) * 1.05, 1.0, Z - 0.45 + (n > 2 ? 0.9 : 0), pick(['#d7263d', '#ff7a1a', '#6cae4f', '#ffc21a', '#7a4fbf'])); if ((i + k) % 2) { add(3.8, 0.1, 2.6, X, 2.7, Z, pick(shade)); for (const e of [-1.7, 1.7]) add(0.1, 2.4, 0.1, X + e, 0.3, Z - 1, '#5a4a40'); } }
    } else if (q === 2) {
      add(17, 0.06, 17, cx, 0.3, cz, '#7fa854');
      for (let k = 0; k < 9; k++) { const x = cx - 6 + (k % 3) * 6 + r(), z = cz - 6 + Math.floor(k / 3) * 6 + r(), s = 0.8 + r() * 0.5; list.push(cyl(0.24, 2.4 * s, x, 0.3, z, '#7a5538', 6)); const e = new T.IcosahedronGeometry(1.9 * s, 0); e.translate(x, 3.6 * s, z); list.push(leaf(e, pick(['#4d9a4c', '#3c8746', '#6cae4f']))); }
    } else for (let i = 0; i < 5; i++) for (let k = 0; k < 3; k++) if (r() < 0.85) { const X = cx - 6.4 + i * 3, Z = cz - 5 + k * 5, c = pick(PAINT.rickshaw); add(1.3, 1, 2.3, X, 0.5, Z, c); add(1.3, 0.14, 1.8, X, 1.95, Z - 0.2, '#26222b'); add(1.32, 0.12, 2.3, X, 1.1, Z, '#ffd23c'); add(1.2, 0.8, 0.12, X, 1.2, Z - 1, '#26222b'); }
    // people on the pavement, watching the show
    for (let k = 0; k < 9; k++) { const t = 13.5 + r() * 29, u = 12.1 + r() * 1.6, [px, pz] = k % 2 ? [sx * t, sz * u] : [sx * u, sz * t]; add(0.42, 1.15, 0.3, px, 0.3, pz, pick(['#f4f1ea', '#9fc3a9', '#ff5d9e', '#1c6dd0', '#ffc21a', '#8a6b4f'])); add(0.26, 0.28, 0.26, px, 1.46, pz, '#4a3228'); }
  }
  const m = new T.Mesh(merge(list), mat()); m.castShadow = m.receiveShadow = true; g.add(m);
  return g;
}
function leaf(g, c) { g = g.index ? g.toNonIndexed() : g; const k = new T.Color(c), n = g.attributes.position.count, a = new Float32Array(n * 3), u = new Float32Array(n * 2); for (let i = 0; i < n; i++) a.set([k.r, k.g, k.b], i * 3); g.setAttribute('color', new T.BufferAttribute(a, 3)); g.setAttribute('uv', new T.BufferAttribute(u, 2)); return g; }

function ground() {
  const g = new T.Group(), flat = (shape, y, c, o = {}) => { const m = new T.Mesh(new T.ShapeGeometry(shape, 10), new T.MeshLambertMaterial({ color: c, ...o })); m.rotation.x = -Math.PI / 2; m.position.y = y; m.receiveShadow = true; g.add(m); return m; };
  const slab = new T.Mesh(new T.BoxGeometry(EDGE * 2, 5, EDGE * 2), [0, 1, 2, 3, 4, 5].map(i => new T.MeshLambertMaterial({ color: i === 2 ? '#6b6470' : '#a4563a' }))); slab.position.y = -2.5; slab.receiveShadow = true; g.add(slab);
  const line = new T.Mesh(new T.BoxGeometry(EDGE * 2 + 0.02, 0.8, EDGE * 2 + 0.02), new T.MeshLambertMaterial({ color: '#4c3a44' })); line.position.y = -0.41; g.add(line);
  const W = MID + HALF + 0.4, R = 5.5;
  for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {   // four raised corners
    const s = new T.Shape(); s.moveTo(sx * W, sz * EDGE); s.lineTo(sx * W, sz * (W + R)); s.quadraticCurveTo(sx * W, sz * W, sx * (W + R), sz * W); s.lineTo(sx * EDGE, sz * W); s.lineTo(sx * EDGE, sz * EDGE);
    const e = new T.Mesh(new T.ExtrudeGeometry(s, { depth: 0.3, bevelEnabled: false, curveSegments: 10 }), [new T.MeshLambertMaterial({ color: '#dcc6a2' }), new T.MeshLambertMaterial({ color: '#f4ead4', side: T.DoubleSide })]);
    e.rotation.x = -Math.PI / 2; e.receiveShadow = true; g.add(e);
  }
  const bits = [];
  for (let a = 0; a < 4; a++) {
    const add = (w, h, d, x, z, c) => { const b = box(w, h, d, x, 0, z, c); b.rotateY(TURN(a)); bits.push(b); };
    for (let z = BOX + 0.8; z < EDGE - 1; z += 2) add(0.36, 0.42, 2, 0, z + 0.2, Math.round(z / 2) % 2 ? '#ffc21a' : '#2a2730');   // striped divider
    add(HALF * 2, 0.03, 0.5, -MID, BOX + 0.2, '#f4ead4');
    for (let i = 0; i < 6; i++) add(0.75, 0.03, 2, -MID - HALF + 0.9 + i * 1.45, BOX + 2.2, '#cfc6bd');
  }
  const m = new T.Mesh(merge(bits), mat()); m.receiveShadow = true; g.add(m);
  return g;
}

export class Scene {
  constructor(which) {
    const s = this.scene = new T.Scene(), P = parts();
    s.add(new T.HemisphereLight('#fff3dc', '#c98f6a', 1.55));
    const sun = new T.DirectionalLight('#ffe2b0', 3.1); sun.position.set(-62, 70, 38); sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048); const c = sun.shadow.camera; c.left = c.bottom = -82; c.right = c.top = 82; c.near = 5; c.far = 220; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.05;
    s.add(sun, ground(), town(1));
    this.camera = new T.PerspectiveCamera(20, 1, 10, 900);
    // name boards
    for (const [t, bg, fg, x, y, z, w, h, ry] of [['چائے', '#d7263d', '#fff6e2', -24.5, 3.9, 13.4, 3.4, 1.7, 0], ['CHOWK STORE', '#0b8f6a', '#ffe9a8', 25, 4.2, -16.9, 8, 1.7, 0], ['بریانی', '#ffc21a', '#7a1020', -25, 4.2, -16.9, 6, 1.7, 0], ['TYRE SHOP', '#1c6dd0', '#fff6e2', 37, 4.2, -16.9, 7, 1.6, 0]]) { const m = sign(t, bg, fg, w, h); m.position.set(x, y, z); m.rotation.y = ry; s.add(m); }
    // vehicles
    this.fleet = NAMES.map((k, i) => {
      const n = [200, 90, 110, 50, 40, 30][i], mk = g => { const m = new T.InstancedMesh(g, P.body, n); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; s.add(m); return m; };
      const paint = mk(P.cars[k].paint), fixed = mk(P.cars[k].fixed); paint.setColorAt(0, new T.Color('#fff')); return { paint, fixed, n, colours: PAINT[k].map(c => new T.Color(c)) };
    });
    // signals
    this.lamps = [];
    for (let a = 0; a < 4; a++) {
      const g = new T.Group(); g.rotation.y = TURN(a);
      const post = new T.Mesh(merge([cyl(0.22, 7.2, 0, 0, 0, '#2a2730', 8), box(0.24, 0.24, 5.6, 0, 7.0, 0, '#2a2730').rotateY(Math.PI / 2).translate(0, 0, 0), box(1.7, 4.3, 1.0, 2.6, 5.2, 0, '#17141b')]), mat());
      post.position.set(-MID - HALF - 1.6, 0.3, BOX - 0.4); post.castShadow = true; g.add(post);
      const set = {};
      ['r', 'y', 'g'].forEach((k, i) => { const m = new T.Mesh(new T.SphereGeometry(0.62, 14, 10), new T.MeshBasicMaterial({ color: LAMP[k] })); m.position.set(-MID - HALF + 1.0, 8.95 - i * 1.32, BOX - 0.4); m.scale.z = 1.35; g.add(m); set[k] = m.material; });
      const glow = new T.Mesh(new T.PlaneGeometry(HALF * 2, 1.5), new T.MeshBasicMaterial({ transparent: true, opacity: 0.85, depthWrite: false })); glow.rotation.x = -Math.PI / 2; glow.position.set(-MID, 0.05, BOX - 0.6); g.add(glow); set.glow = glow.material;
      s.add(g); this.lamps.push(set);
    }
    // what the AI sees: one bar per 10 m of road, as tall as the road is full
    this.sight = new T.Group(); this.sight.visible = false; s.add(this.sight); this.bars = [];
    for (let a = 0; a < 4; a++) for (let k = 0; k < SLABS; k++) {
      const m = new T.Mesh(new RoundedBoxGeometry(HALF * 2 - 0.6, 1, 9, 2, 0.3), new T.MeshLambertMaterial({ color: '#19b5a5', clippingPlanes: clip, transparent: true, opacity: 0.93 }));
      const g = new T.Group(); g.rotation.y = TURN(a); m.position.set(-MID, 0, BOX + 5 + k * 10); m.castShadow = true; g.add(m); this.sight.add(g); this.bars.push(m);
    }
    this.kites = [0, 1].map(i => { const g = new T.Group(), a = new T.Mesh(new T.PlaneGeometry(2.6, 2.6), new T.MeshLambertMaterial({ color: ['#ff5d9e', '#1c6dd0'][i], side: T.DoubleSide })); a.rotation.z = Math.PI / 4; const b = new T.Mesh(new T.PlaneGeometry(1.1, 1.1), new T.MeshLambertMaterial({ color: '#ffc21a', side: T.DoubleSide })); b.position.z = 0.03; b.rotation.z = Math.PI / 4; g.add(a, b); s.add(g); return g; });
    this.M = new T.Matrix4(); this.x = new T.Vector3(); this.y = new T.Vector3(0, 1, 0); this.z = new T.Vector3();
  }

  // Put everything where the simulation says it is.
  show(j, t, seen) {
    const used = this.fleet.map(() => 0), { M, x, y, z } = this, bars = !!seen;
    this.sight.visible = bars;
    for (const c of j.cars) {
      const f = this.fleet[c.kind], i = used[c.kind];
      if (i >= f.n || Math.abs(c.x) > EDGE + 5 || Math.abs(c.y) > EDGE + 5) continue;
      if (bars && c.s < APPROACH) continue;
      used[c.kind]++;
      // the simulation is a map with y pointing north; here north is -z
      z.set(c.hx, 0, -c.hy); x.crossVectors(y, z); M.makeBasis(x, y, z); M.setPosition(c.x, 0.02, -c.y);
      if (c.kind === 0) M.scale(BIG);
      if (c.kind === 0 && c.v > 1) { const lean = -c.vd * 0.12; M.multiply(ROLL.makeRotationZ(lean)); }
      f.paint.setMatrixAt(i, M); f.fixed.setMatrixAt(i, M); f.paint.setColorAt(i, f.colours[Math.floor(c.tint * f.colours.length)]);
    }
    this.fleet.forEach((f, k) => { f.paint.count = f.fixed.count = used[k]; f.paint.instanceMatrix.needsUpdate = f.fixed.instanceMatrix.needsUpdate = f.paint.instanceColor.needsUpdate = true; });
    for (let a = 0; a < 4; a++) { const l = (j.lamp || 'rrrr')[a], s = this.lamps[a]; for (const k of ['r', 'y', 'g']) { s[k].color.set(LAMP[k]); if (k !== l) s[k].color.multiplyScalar(0.13); } s.glow.color.set(LAMP[l]); }
    if (bars) this.bars.forEach((m, i) => {
      const a = Math.floor(i / SLABS), k = i % SLABS, per = SLABS * 2 + 3, full = seen[a * per + k], still = seen[a * per + SLABS + k], h = 0.25 + full * 9;
      m.scale.y += (h - m.scale.y) * 0.25; m.position.y = m.scale.y / 2; m.material.color.set('#19b5a5').lerp(HOT, full > 0 ? still / full : 0);
    });
    this.kites.forEach((k, i) => { k.position.set(-30 + i * 62 + Math.sin(t * 0.5 + i * 2) * 5, 21 + i * 3 + Math.sin(t * 0.9 + i) * 2, -36 + i * 5 + Math.cos(t * 0.4) * 3); k.rotation.set(-0.5, Math.sin(t + i) * 0.4, Math.sin(t * 1.3 + i) * 0.25); });
  }

  // Stand back far enough to see the whole slab in a cell of this shape, leaving `foot` of the height free at the bottom.
  frame(aspect, foot, { yaw = -0.3, pitch = 0.9, zoom = 1, at = [0, 0, 0] } = {}) {
    const c = this.camera; c.zoom = 1; c.aspect = aspect; c.clearViewOffset(); c.updateProjectionMatrix();
    const dir = new T.Vector3(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)), v = new T.Vector3();
    let lo = 60, hi = 850, box;
    for (let i = 0; i < 19; i++) {
      const d = i < 18 ? (lo + hi) / 2 : hi; c.position.copy(dir).multiplyScalar(d); c.lookAt(0, 0, 0); c.updateMatrixWorld();
      box = [1, -1, 1, -1];
      for (const X of [-EDGE, EDGE]) for (const Z of [-EDGE, EDGE]) for (const Y of [-5, Z < 0 ? 14 : 4]) { v.set(X, Y, Z).project(c); box = [Math.min(box[0], v.x), Math.max(box[1], v.x), Math.min(box[2], v.y), Math.max(box[3], v.y)]; }
      if (box[1] - box[0] < 1.94 && box[3] - box[2] < 2 * (1 - foot) - 0.05) hi = d; else lo = d;
    }
    const mx = (box[0] + box[1]) / 2, my = (box[2] + box[3]) / 2;
    c.setViewOffset(1000, 1000, mx * 500, -(my - foot) * 500, 1000, 1000);
    if (zoom !== 1) { c.zoom = zoom; const o = new T.Vector3(...at); c.position.add(o); c.setViewOffset(1000, 1000, 0, foot * 500, 1000, 1000); } else c.zoom = 1;
    c.updateProjectionMatrix(); c.updateMatrixWorld();
  }
}
const BIG = new T.Vector3(1.18, 1.15, 1.12), ROLL = new T.Matrix4(), HOT = new T.Color('#ff4d3d');
