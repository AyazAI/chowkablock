// Vehicles and buildings, all made of coloured boxes and a few cylinders, plus one painted texture.
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { rng } from './traffic.js';

const col = new T.Color();
const WHITE_UV = [0.995, 0.005];

// Paint a geometry one flat colour and point it at the white corner of the texture.
function tint(g, c) {
  g = g.index ? g.toNonIndexed() : g;
  const n = g.attributes.position.count, a = new Float32Array(n * 3), u = new Float32Array(n * 2);
  col.set(c);
  for (let i = 0; i < n; i++) { a.set([col.r, col.g, col.b], i * 3); u.set(WHITE_UV, i * 2); }
  g.setAttribute('color', new T.BufferAttribute(a, 3)); g.setAttribute('uv', new T.BufferAttribute(u, 2));
  return g;
}
export const box = (w, h, d, x, y, z, c) => tint(new T.BoxGeometry(w, h, d).translate(x, y + h / 2, z), c);
export const cyl = (r, h, x, y, z, c, n = 10, r2 = r) => tint(new T.CylinderGeometry(r2, r, h, n).translate(x, y + h / 2, z), c);
const wheel = (r, w, x, z) => tint(new T.CylinderGeometry(r, r, w, 9).rotateZ(Math.PI / 2).translate(x, r, z), '#1d1a1f');
const ball = (r, x, y, z, c) => tint(new T.IcosahedronGeometry(r, 1).translate(x, y, z), c);
export const merge = list => mergeGeometries(list);

// A box whose sides show part of the painted texture: rect = [u0, v0, u1, v1].
function painted(w, h, d, x, y, z, side, end) {
  const g = new T.BoxGeometry(w, h, d).toNonIndexed(), uv = g.attributes.uv, n = uv.count, a = new Float32Array(n * 3).fill(1);
  for (let i = 0; i < n; i++) {
    const f = Math.floor(i / 6), r = f < 2 ? side : f > 3 ? end : null;   // +x -x +y -y +z -z
    if (r) uv.setXY(i, r[0] + (r[2] - r[0]) * uv.getX(i), r[1] + (r[3] - r[1]) * uv.getY(i)); else uv.setXY(i, ...WHITE_UV);
  }
  g.setAttribute('color', new T.BufferAttribute(a, 3));
  return g.translate(x, y + h / 2, z);
}

// Truck art, by formula: scalloped borders, flowers, diamonds and a peacock's-eye or two.
export function paintwork() {
  const S = 1024, c = document.createElement('canvas'); c.width = c.height = S;
  const g = c.getContext('2d'), r = rng(11);
  g.fillStyle = '#fff'; g.fillRect(0, 0, S, S);
  const C = ['#d7263d', '#ffc21a', '#0b8f6a', '#1c6dd0', '#ff5d9e', '#ff7a1a', '#ffffff'];
  const flower = (x, y, q, a, b) => {
    g.fillStyle = a; for (let i = 0; i < 8; i++) { g.beginPath(); g.ellipse(x + Math.cos(i * Math.PI / 4) * q * 0.62, y + Math.sin(i * Math.PI / 4) * q * 0.62, q * 0.42, q * 0.24, i * Math.PI / 4, 0, 7); g.fill(); }
    g.fillStyle = b; g.beginPath(); g.arc(x, y, q * 0.3, 0, 7); g.fill();
  };
  const eye = (x, y, q) => { for (const [k, f] of [[1, '#0b8f6a'], [0.74, '#ffc21a'], [0.5, '#1c6dd0'], [0.24, '#1a1130']]) { g.fillStyle = f; g.beginPath(); g.ellipse(x, y, q * k, q * k * 1.15, 0, 0, 7); g.fill(); } };
  const panel = (x, y, w, h, base, trim, win) => {
    g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
    g.fillStyle = base; g.fillRect(x, y, w, h);
    const e = h * 0.1;
    for (const yy of [y, y + h - e]) { g.fillStyle = trim; g.fillRect(x, yy, w, e); for (let i = 0; i * e < w; i++) { g.fillStyle = C[(i * 2 + 1) % 7]; g.beginPath(); g.arc(x + (i + 0.5) * e, yy + e / 2, e * 0.36, 0, 7); g.fill(); } }
    if (win) {   // a row of windows with painted panels below
      const n = Math.max(1, Math.round(w / (h * 0.5))), ww = w / n;
      for (let i = 0; i < n; i++) { g.fillStyle = '#ffc21a'; g.fillRect(x + i * ww + ww * 0.06, y + h * 0.14, ww * 0.88, h * 0.36); g.fillStyle = '#23313f'; g.fillRect(x + i * ww + ww * 0.13, y + h * 0.18, ww * 0.74, h * 0.28); }
    }
    const top = y + h * (win ? 0.55 : 0.14), hh = y + h * 0.86 - top, n = Math.round(w / (hh * 1.15));
    for (let i = 0; i < n; i++) {
      const cx = x + (i + 0.5) * w / n, cy = top + hh / 2, q = Math.min(hh * 0.5, w / n * 0.5);
      g.fillStyle = C[(i * 3 + 2) % 7]; g.beginPath(); g.moveTo(cx - q, cy); g.lineTo(cx, cy - q); g.lineTo(cx + q, cy); g.lineTo(cx, cy + q); g.fill();
      if (i % 3 === 1) eye(cx, cy, q * 0.62); else flower(cx, cy, q * 0.78, C[(i + (r() * 3 | 0)) % 6], i % 2 ? '#fff' : '#ffc21a');
    }
    g.restore();
  };
  panel(0, 0, 1000, 250, '#d7263d', '#0b8f6a', true);          // bus side
  panel(0, 256, 400, 250, '#d7263d', '#ffc21a', true);         // bus end
  panel(0, 512, 1000, 250, '#0b8f6a', '#d7263d', false);       // truck side
  panel(420, 256, 400, 250, '#1c6dd0', '#ff5d9e', false);      // truck end
  panel(0, 768, 800, 150, '#ff5d9e', '#ffc21a', false);        // truck crown
  g.fillStyle = '#fff'; g.fillRect(1004, 1004, 20, 20);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
}
const uv = (x, y, w, h) => [x / 1024, 1 - (y + h) / 1024, (x + w) / 1024, 1 - y / 1024];

// Every vehicle is two meshes: `paint` takes the owner's colour, `fixed` never changes. All face +z.
export function vehicles() {
  const V = {};
  V.bike = {
    paint: merge([box(0.42, 0.62, 0.34, 0, 0.86, -0.15, '#fff'), box(0.24, 0.26, 0.55, 0, 0.62, 0.25, '#fff')]),
    fixed: merge([wheel(0.33, 0.13, 0, 0.66), wheel(0.33, 0.13, 0, -0.66), box(0.18, 0.24, 0.95, 0, 0.42, -0.05, '#3a3640'), box(0.7, 0.07, 0.08, 0, 1.02, 0.52, '#8c8790'),
      box(0.13, 0.12, 0.62, 0.27, 1.12, 0.18, '#a8704a'), box(0.13, 0.12, 0.62, -0.27, 1.12, 0.18, '#a8704a'), box(0.5, 0.3, 0.42, 0, 0.55, -0.02, '#e9e1d2'), ball(0.2, 0, 1.66, -0.1, '#241a1e'), box(0.14, 0.12, 0.05, 0, 0.8, 0.76, '#fff2b0')]),
  };
  V.rickshaw = {
    paint: merge([box(1.24, 0.62, 1.7, 0, 0.34, -0.42, '#fff'), box(0.72, 0.6, 0.7, 0, 0.34, 0.85, '#fff')]),
    fixed: merge([wheel(0.24, 0.13, 0, 1.0), wheel(0.24, 0.14, 0.55, -0.8), wheel(0.24, 0.14, -0.55, -0.8), box(1.3, 0.14, 1.75, 0, 1.66, -0.35, '#26222b'), box(1.26, 0.8, 0.14, 0, 0.9, -1.2, '#26222b'),
      box(1.28, 0.12, 1.74, 0, 0.86, -0.42, '#ffd23c'), box(0.08, 0.75, 0.08, 0.56, 0.95, 0.5, '#ffd23c'), box(0.08, 0.75, 0.08, -0.56, 0.95, 0.5, '#ffd23c'), box(1.04, 0.5, 0.05, 0, 1.12, 0.62, '#bfe3ea'),
      box(0.4, 0.5, 0.3, 0, 0.95, 0.05, '#e9e1d2'), ball(0.17, 0, 1.52, 0.08, '#3a2a28'), box(0.2, 0.2, 0.06, 0, 0.72, 1.22, '#fff2b0')]),
  };
  V.car = {
    paint: merge([box(1.62, 0.62, 4.0, 0, 0.3, 0, '#fff'), box(1.4, 0.1, 1.9, 0, 1.4, -0.3, '#fff')]),
    fixed: merge([box(1.44, 0.5, 2.25, 0, 0.92, -0.3, '#27303d'), wheel(0.3, 0.2, 0.7, 1.25), wheel(0.3, 0.2, -0.7, 1.25), wheel(0.3, 0.2, 0.7, -1.25), wheel(0.3, 0.2, -0.7, -1.25),
      box(1.4, 0.16, 0.06, 0, 0.62, 2.0, '#fff2b0'), box(1.4, 0.16, 0.06, 0, 0.62, -2.0, '#c22536'), box(1.66, 0.14, 4.06, 0, 0.26, 0, '#2a2730')]),
  };
  V.pickup = {
    paint: merge([box(1.46, 1.05, 1.15, 0, 0.42, 1.25, '#fff'), box(1.46, 0.45, 2.4, 0, 0.5, -0.65, '#fff')]),
    fixed: merge([box(1.3, 0.44, 0.06, 0, 0.98, 1.83, '#27303d'), box(1.5, 0.36, 0.6, 0, 1.0, 1.25, '#27303d'), wheel(0.29, 0.18, 0.62, 1.2), wheel(0.29, 0.18, -0.62, 1.2), wheel(0.29, 0.18, 0.62, -1.1), wheel(0.29, 0.18, -0.62, -1.1),
      box(1.2, 0.5, 0.9, 0, 0.75, -0.2, '#e2b04a'), box(1.1, 0.42, 0.8, 0, 0.75, -1.2, '#7a9b45'), box(0.5, 0.36, 0.6, 0.2, 1.2, -0.4, '#c8713a'), box(1.2, 0.14, 0.05, 0, 0.62, 1.84, '#fff2b0')]),
  };
  const bs = uv(0, 0, 1000, 250), be = uv(0, 256, 400, 250), ts = uv(0, 512, 1000, 250), te = uv(420, 256, 400, 250), tc = uv(0, 768, 800, 150);
  V.bus = {
    paint: merge([box(2.05, 0.1, 6.7, 0, 2.72, 0, '#fff'), box(1.4, 0.16, 0.9, 0, 2.8, -1.8, '#fff')]),
    fixed: merge([painted(2.2, 2.25, 7.2, 0, 0.45, 0, bs, be), box(1.96, 0.8, 0.06, 0, 1.55, 3.61, '#27303d'), box(2.3, 0.16, 7.36, 0, 0.42, 0, '#d9d4cc'), box(2.3, 0.1, 7.3, 0, 2.62, 0, '#ffc21a'),
      box(1.5, 0.34, 0.12, 0, 2.72, 3.4, '#1a6b45'), ...[1.0, -1.0].flatMap(x => [wheel(0.42, 0.26, x, 2.3), wheel(0.42, 0.26, x, -2.2)]), box(1.9, 0.2, 0.06, 0, 0.8, 3.64, '#fff2b0'),
      ...[-2.6, -1.3, 0, 1.3, 2.6].flatMap(z => [ball(0.09, 1.1, 2.78, z, '#ff5d9e'), ball(0.09, -1.1, 2.78, z, '#1c6dd0')])]),
  };
  V.truck = {
    paint: merge([box(1.9, 0.7, 3.6, 0, 2.15, -1.7, '#fff'), box(1.5, 0.5, 2.6, 0, 2.8, -1.8, '#fff')]),
    fixed: merge([painted(2.35, 1.75, 5.1, 0, 0.75, -1.3, ts, te), painted(2.2, 1.7, 1.9, 0, 0.6, 2.75, te, te), painted(2.5, 0.95, 1.7, 0, 2.55, 2.5, tc, tc), box(1.9, 0.62, 0.06, 0, 1.45, 3.72, '#27303d'),
      box(2.4, 0.22, 7.7, 0, 0.5, 0, '#2a2730'), ...[1.0, -1.0].flatMap(x => [wheel(0.48, 0.3, x, 2.6), wheel(0.48, 0.3, x, -1.9), wheel(0.48, 0.3, x, -2.95)]), box(1.9, 0.2, 0.06, 0, 0.8, 3.74, '#fff2b0')]),
  };
  return V;
}

export const PAINT = {
  bike: ['#e8354a', '#1c6dd0', '#f4f1ea', '#0b8f6a', '#ffc21a', '#7a4fbf', '#27303d', '#ff7a1a', '#9fd3e6'],
  rickshaw: ['#0f9a62', '#1c6dd0', '#d7263d', '#0f9a62', '#118a8a'],
  car: ['#f7f5f0', '#f7f5f0', '#c9ccd0', '#8b9098', '#33363f', '#b3202f', '#2b4a7a', '#d8c9a4'],
  pickup: ['#f7f5f0', '#7fb7d6', '#f7f5f0', '#d8c9a4'],
  bus: ['#f7f5f0', '#ffc21a', '#9fd3e6'],
  truck: ['#c8a56a', '#b98a55', '#d9c7a0'],
};
