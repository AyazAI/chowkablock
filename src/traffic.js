// The junction and everyone in it. No drawing, no signals logic: just roads and drivers.
// Runs the same in the browser and in Node, so the AI practised on exactly what you see.
//
// Each vehicle has a route (in from one arm, out by another). `s` is how far its front bumper
// has got along the route in metres and `d` is how far it sits to the right of the middle of
// the road. Nobody has a lane: `d` is whatever the driver likes.

export const APPROACH = 70, EXIT = 70, HALF = 4.5, BOX = 13, MID = 5;
const TURN = [Math.PI / 2 * 8, 26, Math.PI / 2 * 18];   // length of a left turn, straight on, right turn

//            length width speed accel shuffle  share  people
export const KINDS = {
  bike:     { L: 2.0, W: 0.75, v: 12,  a: 2.8, side: 0.45, share: 0.46 },
  rickshaw: { L: 2.7, W: 1.3,  v: 9,   a: 1.5, side: 0.12, share: 0.17 },
  car:      { L: 4.1, W: 1.65, v: 12,  a: 2.1, side: 0,    share: 0.22 },
  pickup:   { L: 3.8, W: 1.5,  v: 10,  a: 1.6, side: 0,    share: 0.07 },
  bus:      { L: 7.4, W: 2.3,  v: 9.5, a: 1.1, side: 0,    share: 0.05 },
  truck:    { L: 7.8, W: 2.4,  v: 8.5, a: 0.9, side: 0,    share: 0.03 },
};
export const NAMES = Object.keys(KINDS);

// Signals: one road goes at a time, in every direction it likes, the way a constable would wave it through.
export const PHASES = [[0], [1], [2], [3]];
export const YELLOW = 2, ALL_RED = 1.5, MIN_GREEN = 4;
const HOLD = 6;   // everyone waits up to this long for the middle to clear before the next road goes

export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------------------------------------------------------------- roads

const COS = [1, 0, -1, 0], SIN = [0, 1, 0, -1];
export const total = turn => APPROACH + TURN[turn] + EXIT;
export const outArm = (arm, turn) => (arm + 3 + turn * 3) % 4;   // left, straight, right

// Where is the point (s, d) of a route, and which way does the road run there?
// Arm 0 comes from the south driving north, arm 1 from the east driving west, and so on round.
export function place(arm, turn, s, d, out) {
  let x, y, hx, hy;
  const u = s - APPROACH, T = TURN[turn];
  if (u <= 0) { x = -MID + d; y = -BOX + u; hx = 0; hy = 1; }
  else if (turn === 1) { x = -MID + d; y = -BOX + u; hx = 0; hy = 1; }
  else if (turn === 0) {
    if (u < T) { const a = u / 8, r = 8 + d; hx = -Math.sin(a); hy = Math.cos(a); x = -13 + r * hy; y = -13 - r * hx; }
    else { x = -13 - (u - T); y = -MID + d; hx = -1; hy = 0; }
  } else {
    if (u < T) { const a = u / 18, r = 18 - d; hx = Math.sin(a); hy = Math.cos(a); x = 13 - r * hy; y = -13 + r * hx; }
    else { x = 13 + (u - T); y = MID - d; hx = 1; hy = 0; }
  }
  const c = COS[arm], n = SIN[arm];
  out.x = x * c - y * n; out.y = x * n + y * c;
  out.hx = hx * c - hy * n; out.hy = hx * n + hy * c;
  return out;
}

// ---------------------------------------------------------------- who turns up

// A stretch of demand: base rates per arm that drift every few minutes, plus sudden crowds.
export class Arrivals {
  constructor(seed, level = 1) {
    this.r = rng(seed); this.level = level; this.t = 0; this.rate = [0, 0, 0, 0]; this.until = 0;
    this.burst = [0, 0, 0, 0]; this.id = 0; this.auto = true;
  }
  shift() {
    const r = this.r, w = [0, 0, 0, 0].map(() => 0.25 + r() ** 1.5 * 2);
    const sum = w[0] + w[1] + w[2] + w[3];
    const all = (0.75 + 0.5 * r()) * this.level;
    this.rate = w.map(x => x / sum * all);
    this.until = this.t + 60 + r() * 150;
    if (this.auto && r() < 0.3) this.crowd(Math.floor(r() * 4), 15 + Math.floor(r() * 25));
  }
  crowd(arm, n) { this.burst[arm] += n; }
  // everyone who arrives in the next dt seconds
  step(dt) {
    if (this.t >= this.until) this.shift();
    this.t += dt;
    const r = this.r, out = [];
    for (let a = 0; a < 4; a++) {
      if (r() < this.rate[a] * dt) out.push(this.make(a, false));
      if (this.burst[a] > 0 && r() < 1.6 * dt) { this.burst[a]--; out.push(this.make(a, true)); }
    }
    return out;
  }
  make(arm, crowd) {
    const r = this.r;
    let u = r(), kind = 0;
    if (crowd) kind = u < 0.7 ? 0 : u < 0.88 ? 1 : 2;
    else while (kind < NAMES.length - 1 && (u -= KINDS[NAMES[kind]].share) > 0) kind++;
    const v = r();
    return { id: this.id++, arm, kind, turn: v < 0.25 ? 0 : v < 0.75 ? 1 : 2, tint: r(), taste: r(), pace: 0.9 + 0.2 * r() };
  }
}

// ---------------------------------------------------------------- the junction

const P = {}, Q = {};
const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
const TRY = [0, 0.4, -0.4, 0.9, -0.9, 1.6, -1.6, 2.6, -2.6, 4, -4];

export class Junction {
  constructor() {
    this.t = 0; this.cars = []; this.wait = [[], [], [], []];
    this.phase = 0; this.next = 0; this.stage = 'green'; this.clock = 0;   // clock: seconds in this stage
    this.lost = 0; this.passed = 0; this.arrived = 0; this.tripLost = 0; this.worst = 0; this.squeezed = 0;
    this.tick = 0;
  }

  arrive(list) { for (const p of list) { this.arrived++; this.wait[p.arm].push({ ...p, born: this.t }); } }

  // --- signals
  ask(phase) { if (this.stage === 'green' && phase !== this.phase && this.clock >= MIN_GREEN) { this.next = phase; this.stage = 'yellow'; this.clock = 0; } }
  get ready() { return this.stage === 'green' && this.clock >= MIN_GREEN; }
  light(arm) {   // 'g' 'y' 'r'
    const on = PHASES[this.phase].includes(arm);
    if (!on || this.stage === 'red') return 'r';
    if (this.stage === 'green') return 'g';
    return PHASES[this.next].includes(arm) ? 'g' : 'y';   // no yellow for a road that stays open
  }
  signals(dt) {
    this.clock += dt;
    if (this.stage === 'yellow' && this.clock >= YELLOW) { this.stage = 'red'; this.clock = 0; }
    else if (this.stage === 'red' && this.clock >= (this.busy() ? HOLD : ALL_RED)) { this.stage = 'green'; this.phase = this.next; this.clock = 0; }
    this.lamp = [0, 1, 2, 3].map(a => this.light(a));
    if (this.stage === 'red') for (const a of PHASES[this.phase]) if (PHASES[this.next].includes(a)) this.lamp[a] = 'g';
  }

  busy() { for (const c of this.cars) if (c.s > APPROACH + 3 && c.s - c.L < c.len - EXIT - 7) return true; return false; }

  // --- drivers
  enter() {
    for (let a = 0; a < 4; a++) {
      const q = this.wait[a];
      if (!q.length) continue;
      const p = q[0], k = KINDS[NAMES[p.kind]], lim = HALF - k.W / 2 - 0.15;
      let best = null, bg = 0;
      const spots = p.turn === 0 ? [this.side(p, lim), -lim, -0.6 * lim] : p.turn === 2 ? [this.side(p, lim), lim, 0.6 * lim] : [p.taste - 0.5, -0.9, -0.45, 0, 0.45, 0.9].map(x => x * lim);
      for (const d of spots) {
        let gap = 40, vj = k.v;
        for (const o of this.cars) if (o.arm === a && o.s < APPROACH + 9 && Math.abs(o.d - d) < (o.W + k.W) / 2 + 0.25) {
          const g = o.s - o.L; if (g < gap) { gap = g; vj = o.v; }
        }
        if (gap > bg + 1) { bg = gap; best = { d, vj }; }
      }
      if (!best || bg < 1.5) continue;
      q.shift();
      this.cars.push({ ...p, L: k.L, W: k.W, s: 0, d: best.d, goal: best.d, v: Math.min(k.v, Math.sqrt(best.vj ** 2 + 5 * Math.max(0, bg - 1.5))), vd: 0,
        vmax: k.v * p.pace, acc: k.a, side: k.side, len: total(p.turn), out: outArm(p.arm, p.turn), stuck: 0, push: 0,
        nose: p.kind === 0 ? 2.2 * p.taste : p.kind === 1 ? 0.8 * p.taste : 0, x: 0, y: 0, hx: 0, hy: 1, late: this.t - p.born });
      this.sit(this.cars[this.cars.length - 1]);
    }
  }
  // Turning left? Keep left. Turning right? Keep right. Roughly.
  side(c, lim) { return c.turn === 0 ? -lim * (0.55 + 0.45 * c.taste) : c.turn === 2 ? lim * (0.55 + 0.45 * c.taste) : c.d; }

  sit(c) {   // work out where it is in the world
    place(c.arm, c.turn, c.s - c.L / 2, c.d, P);
    c.x = P.x; c.y = P.y;
    const k = c.v > 0.3 ? clamp(c.vd / c.v, -0.45, 0.45) : 0;
    const n = Math.hypot(1, k);   // right of (hx,hy) is (hy,-hx)
    c.hx = (P.hx + k * P.hy) / n; c.hy = (P.hy - k * P.hx) / n;
  }

  // Are these two on the same piece of road? If so give the other's s in my numbers, else NaN.
  same(c, o) {
    if (o.arm === c.arm) {
      if (o.turn === c.turn) return o.s;
      if (c.s < APPROACH && o.s - o.L < APPROACH) return o.s;
    }
    if (o.out === c.out) {
      const e = o.s - o.len; if (e > -EXIT - 5 && c.s - c.len > -EXIT - 5) return e + c.len;
    }
    return NaN;
  }

  step(dt) {
    this.t += dt; this.tick++;
    this.signals(dt); this.enter();
    const cars = this.cars, n = cars.length, near = this.near || (this.near = []), nearS = this.nearS || (this.nearS = []);
    for (let i = 0; i < n; i++) {
      const c = cars[i], inBox = c.s > APPROACH - 6 && c.s - c.L < c.len - EXIT;
      let m = 0, lo = -HALF + c.W / 2 + 0.1, hi = -lo; const cross = this.cross || (this.cross = []); cross.length = 0;
      for (let j = 0; j < n; j++) {
        if (j === i) continue;
        const o = cars[j], dx = o.x - c.x, dy = o.y - c.y;
        if (dx * dx + dy * dy > 900) continue;
        const os = this.same(c, o);
        if (os === os) {
          if (os > c.s - c.L - 0.4) {
            if (os - o.L < c.s + 0.25) {        // alongside: no moving into them
              const w = (o.W + c.W) / 2 + 0.12;
              if (o.d >= c.d) { if (o.d - w < hi) hi = o.d - w; } else if (o.d + w > lo) lo = o.d + w;
            } else { near[m] = o; nearS[m++] = os - o.L - c.s; }
          }
        } else if (inBox) cross.push(o);
      }

      // Where would I like to be? Left-turners drift left, right-turners right, everyone looks for a gap.
      if ((this.tick + c.id) % 3 === 0) {
        const lim = HALF - c.W / 2 - 0.15, like = c.s > APPROACH ? c.goal : this.side(c, lim);
        let top = -1e9, pick = c.d;
        for (const t of TRY) {
          const d = clamp(c.d + t, -lim, lim);
          if ((t && Math.abs(d - c.d) < 0.05) || d > Math.max(hi, c.d) || d < Math.min(lo, c.d)) continue;
          let room = 25;
          for (let k = 0; k < m; k++) if (Math.abs(near[k].d - d) < (near[k].W + c.W) / 2 + 0.18) {
            const g = nearS[k] + near[k].v * 1.5; if (g < room) room = g;
          }
          const u = room - 0.9 * Math.abs(t) - 1.6 * Math.abs(d - like);
          if (u > top) { top = u; pick = d; }
        }
        c.goal = pick;
      }
      let vd = clamp((c.goal - c.d) * 1.5, -1.6, 1.6);
      const most = Math.max(c.side, 0.3 * c.v);
      vd = clamp(vd, -most, most);
      let d = c.d + vd * dt;
      if (lo > hi) d = c.d + clamp((lo + hi) / 2 - c.d, -0.5 * dt, 0.5 * dt);   // squeezed from both sides
      else d = clamp(d, Math.min(lo, c.d + 0.5 * dt), Math.max(hi, c.d - 0.5 * dt));
      c.vd = (d - c.d) / dt; c.d = d;

      // How fast is safe? Look at whoever is ahead, the stop line, and anyone crossing.
      const b = 4, tau = 0.45;
      let v = Math.min(c.vmax * (c.s > APPROACH - 4 && c.s - c.L < c.len - EXIT && c.turn !== 1 ? 0.62 : 1), c.v + c.acc * dt);
      for (let k = 0; k < m; k++) {
        const o = near[k], off = Math.abs(o.d - c.d), reach = (o.W + c.W) / 2 + 0.08;
        if (off < reach || (Math.abs(o.d - c.goal) < reach && off < reach + 0.35)) {
          const g = nearS[k] - (c.kind ? 0.7 : 0.4);
          const safe = g <= 0 ? 0 : -b * tau + Math.sqrt(b * b * tau * tau + o.v * o.v + 2 * b * g);
          if (safe < v) v = safe;
        }
      }
      if (this.lamp[c.arm] !== 'g') {
        const g = APPROACH + c.nose - c.s;
        if (g > -0.3 && (this.lamp[c.arm] === 'r' || g > c.v * c.v / 7) && g > c.v * c.v / 13 - 0.3) {
          const safe = g <= 0.05 ? 0 : -b * 0.2 + Math.sqrt(b * b * 0.04 + 2 * b * g);
          if (safe < v) v = safe;
        }
      }
      if (cross.length) v = Math.min(v, this.weave(c, cross));
      v = Math.max(v, c.v - 9 * dt, 0);
      c.v = v; c.s += v * dt;
      c.stuck = v < 0.2 && c.s > APPROACH + 3 && c.s - c.L < c.len - EXIT ? c.stuck + dt : 0;
      if (c.push > 0) c.push -= dt; else if (c.stuck > 5 + 3 * c.taste) { c.push = 2.5; this.squeezed++; }
      this.sit(c);
    }
    // time lost: a second standing still costs a second, half speed costs half
    let lost = 0;
    for (const q of this.wait) lost += q.length;
    for (const c of cars) { const l = 1 - Math.min(1, c.v / c.vmax); if (c.s < APPROACH + 30) { lost += l; c.late += l * dt; } }
    this.now = lost; this.lost += lost * dt;
    for (let i = n - 1; i >= 0; i--) if (cars[i].s - cars[i].L >= cars[i].len) {
      const c = cars[i]; this.passed++; this.tripLost += c.late; if (c.late > this.worst) this.worst = c.late;
      cars.splice(i, 1);
    }
  }

  // Threading through traffic that is crossing my path: whoever gets there first goes first.
  weave(c, cross) {
    const reach = 1.5 + c.v * c.v / 8 + c.v * 0.5, speed = Math.max(c.v, 2.5), give = c.stuck > 2 ? 0 : 0.25;
    if (c.push > 0) return 1.5;            // hemmed in for too long: fold the mirrors and edge through
    let free = 99;
    for (let a = 0.4; a < reach && free > a; a += 1.1) {
      place(c.arm, c.turn, c.s + a, c.d, Q);
      const t = a / speed;
      for (const o of cross) {
        if (o.arm === c.arm && o.s < c.s) continue;   // my own road: the one in front goes first
        const w = (o.W + c.W) / 2 + give, half = o.L / 2 - o.W / 2;
        // the body as it is now
        let rx = Q.x - o.x, ry = Q.y - o.y, along = rx * o.hx + ry * o.hy, side = rx * o.hy - ry * o.hx;
        const over = Math.max(0, Math.abs(along) - half);
        if (over * over + side * side < w * w) {
          if (o.v < 1 || a < 2.6) {
            free = a; break;
          }
          continue;   // it will have moved on
        }
        if (o.v < 0.5 || Math.abs(side) > w || along < 0) continue;
        const to = (along - o.L / 2) / o.v, clear = (along + o.L / 2 + 1) / o.v;
        if (t > to - 0.2 && t < clear + 0.2 && (to < t || (to === t && o.id < c.id))) { free = a; break; }
      }
    }
    if (free === 99) return 99;
    const g = free - 0.9;
    return g <= 0 ? 0 : -2 + Math.sqrt(4 + 10 * g);
  }
}

// ---------------------------------------------------------------- what the signal can see

// Each road is cut into seven 10 m slabs. For each one a camera reports how much of the tarmac is
// covered, and how much is covered by vehicles that are standing still. That is all it gets.
export const SLABS = 7, INPUTS = 4 * (SLABS * 2 + 3) + 5;
export function look(j, out = new Float32Array(INPUTS)) {
  out.fill(0);
  const per = SLABS * 2 + 3, area = 10 * 2 * HALF * 0.6;
  for (const c of j.cars) {
    const o = c.arm * per, a = c.L * c.W / area;
    if (c.s < APPROACH + 1) {
      const k = clamp(Math.floor((APPROACH - c.s + c.L / 2) / 10), 0, SLABS - 1);
      out[o + k] += a; if (c.v < 1) out[o + SLABS + k] += a;
      if (c.late / 90 > out[o + 15]) out[o + 15] = Math.min(2, c.late / 90);
    } else if (c.s - c.L < c.len - EXIT) out[o + 16] += a;
  }
  for (let a = 0; a < 4; a++) out[a * per + 14] = Math.min(3, j.wait[a].length / 15);
  out[4 * per + j.phase] = 1; out[4 * per + 4] = Math.min(2, j.clock / 20);
  return out;
}
