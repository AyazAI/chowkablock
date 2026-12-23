// A worker's job: run the junction with the current network (plus some random choices) and note what happened.
import { Junction, Arrivals, look, rng, INPUTS } from '../src/traffic.js';
import { Net, EVERY } from '../src/brain.js';
export const TAU = 90;            // the AI cares about the next minute and a half or so
export const AHEAD = 5;
export const ROW = INPUTS * 2 + 3;  // before, choice, cost, how much the future still counts, after
export function practise(w, seed, luck, secs) {
  const r = rng(seed), j = new Junction(), arr = new Arrivals(seed ^ 0x5bd1e995, 0.4 + 1.2 * r());
  const net = new Net(w), trail = [];
  let cost = 0, f = 1, due = 0;
  for (let i = 0; i < secs * 10; i++) {
    j.arrive(arr.step(0.1)); j.step(0.1);
    if (j.now > 160) break;   // hopelessly jammed: start afresh
    cost += f * j.now * 0.1; f *= Math.exp(-0.1 / TAU);
    if (!j.ready || j.t < due - 0.05) continue;
    if (trail.length) { const p = trail[trail.length - 1]; p.cost = cost; p.f = f; }
    cost = 0; f = 1; due = j.t + EVERY;
    const x = look(j); let act = 0;
    if (r() < luck) act = r() < 0.88 ? j.phase : Math.floor(r() * 4);
    else { const q = net.run(x); for (let a = 1; a < 4; a++) if (q[a] > q[act]) act = a; }
    trail.push({ x, act }); j.ask(act);
  }
  // each choice is judged on what the next few choices cost, plus the network's own guess after that
  const n = Math.max(0, trail.length - 1 - AHEAD), rows = new Float32Array(n * ROW);
  for (let i = 0; i < n; i++) {
    let c = 0, k = 1;
    for (let q = i; q < i + AHEAD; q++) { c += k * trail[q].cost; k *= trail[q].f; }
    const o = i * ROW;
    rows.set(trail[i].x, o); rows[o + INPUTS] = trail[i].act; rows[o + INPUTS + 1] = -c / 1000; rows[o + INPUTS + 2] = k; rows.set(trail[i + AHEAD].x, o + INPUTS + 3);
  }
  return { rows, secs: j.t };
}
