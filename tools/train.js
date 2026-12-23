// Teach the network by letting it run the junction. Deep Q-learning: double DQN, dueling heads, replay memory.
//   node tools/train.js [hours of simulated practice, 300] [seed] [folder]
import fs from 'node:fs';
import { Pool } from './pool.js';
import { ROW } from './practice.js';
import { INPUTS, SLABS, rng } from '../src/traffic.js';
import { Net, HIDDEN, SIZE } from '../src/brain.js';

const HOURS = +(process.argv[2] || 300), SEED = +(process.argv[3] || 1), DIR = process.argv[4] || 'run';
const CORES = +(process.env.CORES || 4), RATIO = +(process.env.RATIO || 8);
fs.mkdirSync(DIR, { recursive: true });
const r = rng(SEED), normal = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
const w = new Float32Array(SIZE), g = new Float32Array(SIZE), m1 = new Float32Array(SIZE), m2 = new Float32Array(SIZE);
{ let k = 0; for (const [n, i] of [[HIDDEN, INPUTS], [HIDDEN, HIDDEN], [5, HIDDEN]]) for (let a = 0; a < n; a++) { k++; for (let b = 0; b < i; b++) w[k++] = normal() * Math.sqrt(2 / i) * (n === 5 ? 0.1 : 1); } }
const old = w.slice(), avg = w.slice();
const online = new Net(w), target = new Net(old);

const ROOM = 400000, mem = new Float32Array(ROOM * ROW); let count = 0;
const PER = SLABS * 2 + 3, x = new Float32Array(INPUTS), y = new Float32Array(INPUTS), z = new Float32Array(INPUTS);
function spin(from, at, to, k) {   // the junction looks the same from every side, so turn it round at random
  for (let a = 0; a < 4; a++) {
    const b = (a + k) % 4;
    for (let i = 0; i < PER; i++) to[b * PER + i] = from[at + a * PER + i];
    to[4 * PER + b] = from[at + 4 * PER + a];
  }
  to[4 * PER + 4] = from[at + 4 * PER + 4];
}
let steps = 0;
const BATCH = 128, d2 = new Float32Array(HIDDEN), d1 = new Float32Array(HIDDEN), o = new Float32Array(5);
const B2 = (INPUTS + 1) * HIDDEN, B3 = B2 + (HIDDEN + 1) * HIDDEN;
function learn(rate) {
  g.fill(0); let loss = 0;
  for (let n = 0; n < BATCH; n++) {
    const at = Math.floor(r() * Math.min(count, ROOM)) * ROW, k = Math.floor(r() * 4);
    spin(mem, at, x, k); spin(mem, at + INPUTS + 3, y, k);
    const act = (mem[at + INPUTS] + k) % 4;
    let q = online.run(y), b = 0; for (let a = 1; a < 4; a++) if (q[a] > q[b]) b = a;
    const goal = mem[at + INPUTS + 1] + mem[at + INPUTS + 2] * target.run(y)[b];
    const e = online.run(x)[act] - goal, c = Math.max(-1, Math.min(1, e)); loss += Math.abs(e);
    o[0] = c; for (let a = 0; a < 4; a++) o[a + 1] = c * ((a === act ? 1 : 0) - 0.25);
    const { h1, h2 } = online;
    d2.fill(0); d1.fill(0);
    for (let i = 0; i < 5; i++) { const p = B3 + i * (HIDDEN + 1), v = o[i]; g[p] += v; for (let j = 0; j < HIDDEN; j++) { g[p + 1 + j] += v * h2[j]; d2[j] += v * w[p + 1 + j]; } }
    for (let i = 0; i < HIDDEN; i++) { const p = B2 + i * (HIDDEN + 1), v = d2[i] * (h2[i] > 0 ? 1 : 0.01); g[p] += v; for (let j = 0; j < HIDDEN; j++) { g[p + 1 + j] += v * h1[j]; d1[j] += v * w[p + 1 + j]; } }
    for (let i = 0; i < HIDDEN; i++) { const p = i * (INPUTS + 1), v = d1[i] * (h1[i] > 0 ? 1 : 0.01); g[p] += v; for (let j = 0; j < INPUTS; j++) if (x[j]) g[p + 1 + j] += v * x[j]; }
  }
  steps++;
  const lr = rate * Math.sqrt(1 - 0.999 ** steps) / (1 - 0.9 ** steps);
  for (let i = 0; i < SIZE; i++) {
    const v = g[i] / BATCH; m1[i] += 0.1 * (v - m1[i]); m2[i] += 0.001 * (v * v - m2[i]);
    w[i] -= lr * m1[i] / (Math.sqrt(m2[i]) + 1e-6);
    old[i] += 0.004 * (w[i] - old[i]); avg[i] += 0.0005 * (w[i] - avg[i]);
  }
  return loss / BATCH;
}

const pool = new Pool(new URL('./practice.js', import.meta.url), CORES), exam = new Pool(new URL('./exam.js', import.meta.url), CORES);
const LEVELS = [0.6, 1, 1.4];
async function test(v) {
  const c = v.slice(), res = await Promise.all(LEVELS.flatMap(l => [1, 2, 3, 4, 5].map(s => exam.go('sit', 'network', [c], 900 + s, l, 600))));
  return LEVELS.map((_, i) => +(res.slice(i * 5, i * 5 + 5).reduce((s, q) => s + q.lost, 0) / 5).toFixed(1));
}
const save = (h, v) => fs.writeFileSync(`${DIR}/${h}.bin`, Buffer.from(v.slice().buffer));
let hours = 0, next = 0, seed = SEED * 1e6, loss = 0, t0 = Date.now();
const jobs = new Set(), marks = [0, 1, 3, 10, 30, 100, 300, 1000, 2000, 3000, 5000, 8000];
save(0, w); console.log(0, await test(w)); marks.shift();
while (hours < HOURS) {
  while (jobs.size < CORES) {
    const early = hours < 30, luck = Math.max(0.03, 1 - hours / 30), secs = early ? 300 : 900;
    const p = pool.go('practise', w.slice(), seed++, luck, secs).then(o => { jobs.delete(p); return o; }); jobs.add(p);
  }
  const { rows, secs } = await Promise.race(jobs);
  const n = rows.length / ROW;
  for (let i = 0; i < n; i++) mem.set(rows.subarray(i * ROW, i * ROW + ROW), (count++ % ROOM) * ROW);
  hours += secs / 3600;
  const rate = 5e-4 * Math.max(0.03, 1 - hours / HOURS);
  if (count > 500) for (let i = 0; i < n * RATIO / 16; i++) loss += 0.01 * (learn(rate) - loss);
  if (hours >= marks[0]) save(marks.shift(), hours < 200 ? w : avg);
  if (hours >= next) { console.log(hours.toFixed(0), 'h', ((Date.now() - t0) / 1000).toFixed(0) + 's', 'loss', loss.toFixed(3), 'now', await test(w), 'avg', await test(avg)); next = hours * 1.4 + 2; save('last', avg); }
}
save('last', avg); console.log('end', await test(avg)); pool.close(); exam.close();
