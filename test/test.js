// node test/test.js : are the roads honest, and does the AI really do better than a timer?
import assert from 'node:assert/strict';
import { Junction, Arrivals, look, INPUTS, APPROACH, EXIT, PHASES, NAMES } from '../src/traffic.js';
import { timer, network, drive } from '../src/brain.js';
import { unpack } from '../src/weights.js';
const best = unpack().at(-1).w, ok = t => console.log('ok  ' + t);

{ // both sides get exactly the same people, and nobody disappears
  const run = () => { const a = new Arrivals(5, 1.2), j = new Junction(), c = network(best), log = []; for (let i = 0; i < 6000; i++) { const p = a.step(0.1); log.push(...p.map(x => `${x.id}${x.arm}${x.kind}${x.turn}`)); j.arrive(p); j.step(0.1); drive(j, c); } return [log.join(), j]; };
  const [l1, j1] = run(), [l2, j2] = run();
  assert.equal(l1, l2); assert.equal(j1.lost, j2.lost);
  assert.equal(j1.arrived, j1.passed + j1.cars.length + j1.wait.flat().length);
  ok('the same seed gives the same traffic and the same result; nobody is lost');
}
{ // nobody starts across on red, and bodies stay out of each other
  const a = new Arrivals(9, 1.2), j = new Junction(), c = timer(15), was = new Map(); let ran = 0, crossed = 0, touch = 0, pairs = 0;
  for (let i = 0; i < 12000; i++) {
    j.arrive(a.step(0.1)); j.step(0.1); drive(j, c);
    for (const v of j.cars) { const s = was.get(v.id) ?? 0; if (s < APPROACH + 2.4 && v.s >= APPROACH + 2.4) { crossed++; if (j.lamp[v.arm] === 'r' && j.stage === 'green') ran++; } was.set(v.id, v.s); }
    if (i % 20 === 0) for (const p of j.cars) for (const q of j.cars) if (p.id < q.id) {
      const dx = p.x - q.x, dy = p.y - q.y, al = Math.abs(dx * p.hx + dy * p.hy), si = Math.abs(dx * p.hy - dy * p.hx), co = Math.abs(p.hx * q.hx + p.hy * q.hy), sn = Math.abs(p.hx * q.hy - p.hy * q.hx);
      if (al < 25) pairs++;
      if (al < p.L / 2 + (q.L * co + q.W * sn) / 2 - 0.3 && si < p.W / 2 + (q.W * co + q.L * sn) / 2 - 0.3) touch++;
    }
  }
  assert.ok(crossed > 900); assert.ok(ran / crossed < 0.01, `${ran} of ${crossed} ran a red`); assert.ok(touch / 600 < 1, `${touch} touches`);
  ok(`${crossed} vehicles crossed, ${ran} on red; ${(touch / 600).toFixed(2)} pairs overlapping by over 30 cm at any moment`);
}
{ // the AI is told how full the roads are, and nothing about who will turn up or where they are going
  const a = new Arrivals(3, 1), j = new Junction(), c = network(best); for (let i = 0; i < 1500; i++) { j.arrive(a.step(0.1)); j.step(0.1); drive(j, c); }
  const before = look(j).slice(); for (const v of j.cars) { v.tint = 0; if (v.s < APPROACH) v.turn = (v.turn + 1) % 3; }
  assert.equal(before.length, INPUTS); assert.deepEqual(look(j), before);
  ok('the AI cannot see where anyone wants to go');
}
{
  let t = 0, n = 0; for (let s = 50; s < 58; s++) for (const k of [0, 1]) { const a = new Arrivals(s, 1), j = new Junction(), c = k ? network(best) : timer(15); for (let i = 0; i < 6000; i++) { j.arrive(a.step(0.1)); j.step(0.1); drive(j, c); } if (k) n += j.lost; else t += j.lost; }
  assert.ok(n < t * 0.8); ok(`eight ten-minute runs: the AI loses ${Math.round(100 - n / t * 100)}% less time than the timer`);
}
