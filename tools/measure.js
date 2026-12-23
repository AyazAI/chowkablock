// The table in the README: every way of running the lights, on the same unseen traffic.
//   node tools/measure.js [stretches per level]
import { Pool } from './pool.js';
import { unpack } from '../src/weights.js';
const N = +(process.argv[2] || 40), LEVELS = [0.6, 1, 1.35], pool = new Pool(new URL('./exam.js', import.meta.url));
const ways = [...[10, 15, 20, 30, 45].map(g => [`timer ${g} s`, 'timer', [g]]), ...[0.3, 0.6, 1, 1.5].map(m => [`fullest road, margin ${m}`, 'fullest', [m]]), ...[0.15, 0.25, 0.4, 0.6].map(l => [`clear one queue, ${l}`, 'empty', [l, 60]]),
  ...unpack().map(s => [`network, ${s.hours} h`, 'network', [s.w]])];
const all = {};
await Promise.all(ways.map(async ([name, fn, args]) => { all[name] = await Promise.all(LEVELS.map(l => Promise.all([...Array(N)].map((_, i) => pool.go('sit', fn, args, 50000 + i, l, 900))))); }));
const mean = a => a.reduce((s, x) => s + x, 0) / a.length;
for (const [name] of ways) console.log(name.padEnd(28), all[name].map(r => mean(r.map(x => x.lost)).toFixed(1).padStart(7)).join(''), '  worst wait', all[name].map(r => mean(r.map(x => x.worst)).toFixed(0).padStart(5)).join(''));
const last = ways.at(-1)[0];
for (const rival of ['timer 15 s', 'timer 10 s', 'clear one queue, 0.25', 'clear one queue, 0.4']) console.log(`${last} beats ${rival} in`, LEVELS.map((_, l) => all[last][l].filter((x, i) => x.lost < all[rival][l][i].lost).length + ' of ' + N).join(', '), ' mean gap', LEVELS.map((_, l) => mean(all[last][l].map((x, i) => all[rival][l][i].lost - x.lost)).toFixed(2)).join(', '));
pool.close();
