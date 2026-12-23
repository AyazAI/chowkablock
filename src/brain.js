// The four ways to run the lights: a timer, two rules of thumb, and the neural network.
import { look, INPUTS, SLABS } from './traffic.js';

const PER = SLABS * 2 + 3;
export const HIDDEN = 64;
export const SIZE = (INPUTS + 1) * HIDDEN + (HIDDEN + 1) * HIDDEN + (HIDDEN + 1) * 5;

// 73 numbers in, two layers of 64, five numbers out: how bad things look, and how much better or
// worse than that each of the four roads would be. All the weights sit in one flat array.
export class Net {
  constructor(w) { this.w = w; this.h1 = new Float32Array(HIDDEN); this.h2 = new Float32Array(HIDDEN); this.q = new Float32Array(4); }
  run(x) {
    const { w, h1, h2, q } = this;
    let k = 0;
    for (let i = 0; i < HIDDEN; i++) { let s = w[k++]; for (let j = 0; j < INPUTS; j++) s += w[k++] * x[j]; h1[i] = s > 0 ? s : 0.01 * s; }
    for (let i = 0; i < HIDDEN; i++) { let s = w[k++]; for (let j = 0; j < HIDDEN; j++) s += w[k++] * h1[j]; h2[i] = s > 0 ? s : 0.01 * s; }
    let v = 0, m = 0;
    for (let i = 0; i < 5; i++) { let s = w[k++]; for (let j = 0; j < HIDDEN; j++) s += w[k++] * h2[j]; if (i) { q[i - 1] = s; m += s / 4; } else v = s; }
    for (let i = 0; i < 4; i++) q[i] += v - m;
    return q;
  }
}

export const EVERY = 1;   // seconds between decisions while a light is green

export const timer = green => { const f = j => j.clock >= green ? (j.phase + 1) % 4 : j.phase; f.every = 0.1; return f; };

// Go to the fullest road, but only if it beats the current one by a clear margin.
export const fullest = margin => {
  const x = new Float32Array(INPUTS);
  return j => {
    look(j, x);
    const full = a => { let s = x[a * PER + 14]; for (let i = 0; i < SLABS; i++) s += x[a * PER + i]; return s; };
    let best = j.phase, top = full(j.phase) + margin;
    for (let a = 0; a < 4; a++) if (a !== j.phase && full(a) > top) { top = full(a); best = a; }
    return best;
  };
};

// Keep a road green until its queue has gone, then pick the fullest.
export const empty = (left, max) => {
  const x = new Float32Array(INPUTS), pick = fullest(-9);
  return j => {
    look(j, x);
    const o = j.phase * PER;
    let near = 0;
    for (let i = 0; i < 4; i++) near += x[o + i];
    if (near > left && j.clock < max) return j.phase;
    let best = j.phase, top = 0;
    for (let a = 0; a < 4; a++) if (a !== j.phase) { let s = x[a * PER + 14]; for (let i = 0; i < SLABS; i++) s += x[a * PER + i]; if (s > top) { top = s; best = a; } }
    return best;
  };
};

export const network = w => {
  const net = new Net(w), x = new Float32Array(INPUTS);
  const f = j => { const q = net.run(look(j, x)); let b = 0; for (let a = 1; a < 4; a++) if (q[a] > q[b]) b = a; return b; };
  f.net = net; f.seen = x;
  return f;
};

// Let a controller drive a junction. Call after every step.
export function drive(j, control) {
  if (!j.ready) { j.due = 0; return; }
  if (j.t < (j.due || 0)) return;
  j.due = j.t + (control.every || EVERY) - 0.05;
  j.ask(control(j));
}
