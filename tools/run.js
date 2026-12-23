// One stretch of traffic under one controller. Returns seconds lost per vehicle.
import { Junction, Arrivals } from '../src/traffic.js';
import { drive } from '../src/brain.js';
export function run(control, seed, level, secs = 900) {
  const j = new Junction(), a = new Arrivals(seed, level);
  for (let i = 0; i < secs * 10; i++) { j.arrive(a.step(0.1)); j.step(0.1); drive(j, control); }
  return { lost: j.lost / j.arrived, passed: j.passed, arrived: j.arrived, worst: j.worst, tail: j.wait.reduce((s, q) => s + q.length, 0) };
}
