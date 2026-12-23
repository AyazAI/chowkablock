import * as T from 'three';
import { Junction, Arrivals, look, APPROACH, BOX } from './traffic.js';
import { timer, fullest, empty, network, drive } from './brain.js';
import { Scene, EDGE } from './scene.js';
import { unpack } from './weights.js';
import { Horns } from './sound.js';

const $ = s => document.querySelector(s);
const STAGES = unpack();                        // [{ hours, w }], the same network at different points in its practice
const LEVELS = [['Calm', 0.6], ['Busy', 1], ['Rush', 1.35]], SPEEDS = [['1×', 1], ['2×', 2], ['5×', 5]];
const RUNNERS = [['timer', 'A timer, 15 s each'], ['fullest', 'Fullest road goes first'], ['empty', 'Empty one queue at a time'], ['ai', 'The AI'], ['you', 'You']];
const state = { level: 1, speed: 2, sight: false, seed: +new URLSearchParams(location.search).get('seed') || 1 + Math.floor(Math.random() * 9999) };

const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const renderer = new T.WebGLRenderer({ canvas: $('#view'), antialias: true, alpha: true });
renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFShadowMap; renderer.localClippingEnabled = true; renderer.setScissorTest(true);
renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.92;

class Side {
  constructor(id, runner) {
    this.el = $('#' + id); this.id = id; this.runner = runner; this.stage = STAGES.length - 1; this.scene = new Scene(id === 'A' ? 0 : 1);
    this.el.innerHTML = `<div class="plate"><label>Lights run by<select>${RUNNERS.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></label>
      <div class="num"><b>0</b><span>seconds lost per driver</span></div>
      <label class="practice">Practice<input type="range" min="0" max="${STAGES.length - 1}" step="1"><output></output></label></div>`;
    this.go = [0, 1, 2, 3].map(a => { const b = document.createElement('button'); b.className = 'go'; b.type = 'button'; b.textContent = 'Go'; b.setAttribute('aria-label', `Give the ${['near', 'right', 'far', 'left'][a]} road the green light`); b.onclick = () => { this.want = a; }; this.el.append(b); return b; });
    this.votes = [0, 1, 2, 3].map(() => { const b = document.createElement('div'); b.className = 'vote'; this.el.append(b); return b; });
    this.tails = [0, 1, 2, 3].map(() => { const b = document.createElement('div'); b.className = 'tail'; this.el.append(b); return b; });
    const sel = this.el.querySelector('select'), range = this.el.querySelector('input');
    sel.value = runner; sel.onchange = () => { this.runner = sel.value; if (sel.value === 'you' && state.speed > 2) pickSpeed(1); restart(); };
    range.value = this.stage; range.oninput = () => { this.stage = +range.value; this.label(); }; range.onchange = () => restart();
    this.label(); this.reset();
  }
  label() {
    this.el.querySelector('.practice').style.display = this.runner === 'ai' ? '' : 'none';
    const h = STAGES[this.stage].hours; this.el.querySelector('output').textContent = h ? `${h.toLocaleString('en')} ${h === 1 ? 'hour' : 'hours'}` : 'none yet';
  }
  reset() {
    this.j = new Junction(); this.want = 0; this.label();
    this.control = { timer: () => timer(15), fullest: () => fullest(1), empty: () => empty(0.4, 60), ai: () => network(STAGES[this.stage].w), you: () => Object.assign(j => this.want, { every: 0.1 }) }[this.runner]();
    this.place();
  }
  get name() { return { timer: 'the timer', fullest: 'fullest-road-first', empty: 'one-queue-at-a-time', ai: 'the AI', you: 'you' }[this.runner]; }
  step(people) { this.j.arrive(people); this.j.step(0.1); drive(this.j, this.control); }
  place() {   // park the little labels over their roads
    const r = this.el.getBoundingClientRect(); if (!r.width) return;
    const v = new T.Vector3(), d = r.width < 460 ? 36 : 30;
    [[-5, d], [d, 5], [5, -d], [-d, -5]].forEach(([x, z], a) => {
      v.set(x, 6, z).project(this.scene.camera);
      const L = Math.max(46, Math.min(r.width - 46, (v.x + 1) / 2 * r.width)), Y = Math.max(24, (1 - v.y) / 2 * r.height);
      v.set(...[[-5, 0, EDGE], [EDGE, 0, 5], [5, 0, -EDGE], [-EDGE, 0, -5]][a]).project(this.scene.camera);
      this.tails[a].style.left = Math.max(40, Math.min(r.width - 40, (v.x + 1) / 2 * r.width)) + 'px'; this.tails[a].style.top = Math.max(12, (1 - v.y) / 2 * r.height + (a ? 0 : 14)) + 'px';
      for (const e of [this.go[a], this.votes[a]]) { e.style.left = L + 'px'; e.style.top = Y + 'px'; }
    });
  }
  draw(t) {
    const j = this.j, ai = this.runner === 'ai', sight = state.sight && ai;
    if (sight) look(j, this.control.seen);
    this.scene.show(j, t, sight && this.control.seen);
    // the queue often runs off the edge of the model: say how many are waiting out there
    const far = j.wait.map(q => q.length); for (const c of j.cars) if (c.s < APPROACH + BOX - EDGE && c.v < 2) far[c.arm]++;
    this.tails.forEach((b, a) => { b.style.display = far[a] > 2 && !sight && this.runner !== 'you' ? '' : 'none'; b.textContent = `+${far[a]} waiting`; });
    this.go.forEach((b, a) => { b.style.display = this.runner === 'you' ? '' : 'none'; b.textContent = far[a] > 2 ? `Go +${far[a]}` : 'Go'; b.dataset.on = j.phase === a && j.stage === 'green' ? 1 : 0; });
    if (sight) { const q = this.control.net.run(this.control.seen), top = Math.max(...q); this.votes.forEach((b, a) => { b.dataset.on = q[a] === top ? 1 : 0; b.textContent = q[a] === top ? 'Best choice' : `${Math.round((top - q[a]) * 1000 )} s worse`; }); }
    this.votes.forEach(b => { b.style.display = sight ? '' : 'none'; });
  }
  get lost() { return this.j.arrived ? this.j.lost / this.j.arrived : 0; }
}

let people, clock, sides = [];
const horns = new Horns();
sides = [new Side('A', 'timer'), new Side('B', 'ai')];

function restart() {
  people = new Arrivals(state.seed, LEVELS[state.level][1]); clock = 0; owed = 0;
  for (const s of sides) s.reset();
  for (let i = 0; i < 250; i++) tick();        // skip the empty first moments
  $('#sight').disabled = !sides.some(s => s.runner === 'ai');
  words();
}
function tick() { const p = people.step(0.1); for (const s of sides) s.step(p); clock += 0.1; }

function span(sec) { sec = Math.round(sec); return sec < 90 ? `${sec} seconds` : sec < 5400 ? `${Math.round(sec / 60)} minutes` : `${(sec / 3600).toFixed(1)} hours`; }
function words() {
  for (const s of sides) s.el.querySelector('b').textContent = Math.round(s.lost);
  const [a, b] = sides, d = a.j.lost - b.j.lost, win = d > 0 ? b : a, lose = d > 0 ? a : b;
  const Name = win.name[0].toUpperCase() + win.name.slice(1), verb = win.runner === 'you' ? 'have' : 'has';
  $('#score').textContent = clock < 60 ? 'Watch the bikes slip through to the front.' : a.runner === b.runner && a.stage === b.stage ? 'Both sides are doing the same thing.' : Math.abs(d) < 60 ? 'Nothing in it so far.' : `${Name} ${verb} saved these drivers ${span(Math.abs(d))} of waiting so far, compared with ${lose.name}.`;
}

// --- controls
function radios(id, items, at, pick) {
  items.forEach(([t], i) => { const l = document.createElement('label'); l.innerHTML = `<input type="radio" name="${id}" ${i === at ? 'checked' : ''}><span>${t}</span>`; l.firstChild.onchange = () => pick(i); $('#' + id).append(l); });
}
const pickSpeed = i => { state.speed = SPEEDS[i][1]; $('#speed').querySelectorAll('input')[i].checked = true; };
radios('level', LEVELS, 1, i => { state.level = i; restart(); });
radios('speed', SPEEDS, 1, pickSpeed);
$('#crowd').onclick = () => { people.crowd([0, 2, 1, 3][crowds++ % 4], 45); };
$('#sight').onclick = e => { state.sight = !state.sight; e.currentTarget.setAttribute('aria-pressed', state.sight); };
$('#sound').onclick = e => { e.currentTarget.setAttribute('aria-pressed', horns.toggle()); };
$('#again').onclick = () => { state.seed = 1 + Math.floor(Math.random() * 9999); restart(); };
addEventListener('keydown', e => { const a = { ArrowDown: 0, ArrowRight: 1, ArrowUp: 2, ArrowLeft: 3 }[e.key]; if (a === undefined || /INPUT|SELECT/.test(document.activeElement?.tagName)) return; for (const s of sides) if (s.runner === 'you') { s.want = a; e.preventDefault(); } });
let crowds = 0, owed = 0;

// --- drawing
let W = 0, H = 0;
function resize() {
  W = innerWidth; H = innerHeight;
  renderer.setPixelRatio(Math.min(devicePixelRatio, W < 800 ? 2 : 1.75)); renderer.setSize(W, H, false);
  const p = Math.max(...sides.map(s => s.el.querySelector('.plate').offsetHeight));
  for (const s of sides) { const r = s.el.getBoundingClientRect(); s.r = r; s.scene.frame(r.width / r.height, Math.min(0.5, (p + 4) / r.height * 0.82), s.shot); s.place(); }
}
addEventListener('resize', resize);
function draw() {
  for (const s of sides) {
    s.draw(clock);
    const r = s.r; renderer.setViewport(r.left, H - r.bottom, r.width, r.height); renderer.setScissor(r.left, H - r.bottom, r.width, r.height);
    renderer.render(s.scene.scene, s.scene.camera);
  }
}
let last = 0, said = 0;
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  owed += dt * state.speed;
  let n = 0; while (owed >= 0.1 && n++ < 8) { tick(); owed -= 0.1; } if (n > 8) owed = 0;
  glide(owed); draw(); horns.listen(sides.map(s => s.j), dt);
  if (now - said > 400) { said = now; words(); }
  if (!hold) requestAnimationFrame(frame);
}
// The simulation moves ten times a second; slide everyone along in between so it looks smooth.
function glide(d) { for (const s of sides) for (const c of s.j.cars) { const s0 = c.s, d0 = c.d; c.s += c.v * d; c.d += c.vd * d; s.j.sit(c); c.s = s0; c.d = d0; } }

let hold = false;
document.fonts.load('40px Rakkas').then(() => document.fonts.load('40px Rakkas', 'چائے')).finally(() => {
  for (const s of sides) { s.scene = new Scene(s.id === 'A' ? 0 : 1); }
  restart(); resize();
  window.chowk = { sides, tick, draw, words, glide, resize, restart, state, horns, renderer, get clock() { return clock; }, get people() { return people; }, stop() { hold = true; } };
  if (!window.FILM) requestAnimationFrame(t => { last = t; frame(t); });
});
