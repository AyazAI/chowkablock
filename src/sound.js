// A low hum that follows the traffic, and the odd musical horn when a bus gets its green.
export class Horns {
  constructor() { this.on = false; this.was = []; this.rest = 0; }
  toggle() {
    this.on = !this.on;
    if (this.on && !this.ac) {
      const ac = this.ac = new (window.AudioContext || window.webkitAudioContext)(); this.out = ac.createGain(); this.out.gain.value = 0.5; this.out.connect(ac.destination);
      const n = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = n.getChannelData(0); let b = 0; for (let i = 0; i < d.length; i++) { b = b * 0.985 + (Math.random() - 0.5) * 0.12; d[i] = b; }
      const src = ac.createBufferSource(); src.buffer = n; src.loop = true; const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 220; this.hum = ac.createGain(); this.hum.gain.value = 0; src.connect(lp).connect(this.hum).connect(this.out); src.start();
    }
    if (this.ac) this.on ? this.ac.resume() : this.ac.suspend();
    return this.on;
  }
  toot(notes, step = 0.13, type = 'square', vol = 0.05) {
    notes.forEach((f, i) => { const t = this.ac.currentTime + i * step, o = this.ac.createOscillator(), g = this.ac.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.015); g.gain.setValueAtTime(vol, t + step * 0.8); g.gain.linearRampToValueAtTime(0, t + step); o.connect(g).connect(this.out); o.start(t); o.stop(t + step + 0.02); });
  }
  listen(js, dt) {
    if (!this.on) return;
    let v = 0; for (const j of js) for (const c of j.cars) v += c.v; this.hum.gain.value += (Math.min(1, v / 500) - this.hum.gain.value) * 0.05;
    this.rest -= dt;
    js.forEach((j, i) => { const k = j.phase * 10 + (j.stage === 'green' ? 1 : 0); if (k !== this.was[i] && j.stage === 'green' && this.rest <= 0) { const c = j.cars.find(c => c.arm === j.phase && c.s < 72 && c.kind >= 4); if (c) this.toot([523, 659, 784, 659, 880, 784], 0.12); else this.toot([740, 740], 0.09, 'square', 0.03); this.rest = 1.5; } this.was[i] = k; });
  }
}
