// Film the demo: steps the page's clock and saves one JPEG per frame.
//   node tools/film.js <page url> <folder> <part> <parts>     (needs playwright and ffmpeg)
import fs from 'node:fs';
const { chromium } = await import(process.env.PLAYWRIGHT || 'playwright');
const [url, dir, part = 0, parts = 1] = process.argv.slice(2);
export const FPS = 30;
// each shot: seconds long, words on screen, what to set up, sim seconds per film second
const last = 'c.sides[1].stage=S;';
export const SHOTS = [
  { n: 5, say: 'A junction with no lanes. Everybody fits anyway.', js: `${last}c.state.level=2;c.restart();`, skip: 62, rate: 1, zoom: [2.7, 2.2, [-3, 0, -13]] },
  { n: 7, say: 'Same traffic on both sides. On the right, an AI on its first ever shift.', js: 'c.sides[1].stage=0;c.state.level=1;c.restart();', skip: 60, rate: 5 },
  { n: 6, say: 'The same AI after three hours of practice.', js: 'c.sides[1].stage=2;c.state.level=1;c.restart();', skip: 100, rate: 5 },
  { n: 11, say: 'After 300 hours. Now let a cricket crowd out.', js: `${last}c.state.level=1;c.restart();`, skip: 120, rate: 5, at: [[1, 'document.querySelector("#crowd").click()'], [5, 'document.querySelector("#crowd").click()']] },
  { n: 7, say: 'All it sees: how full the road is, and what is standing still.', js: `${last}c.state.level=2;c.state.sight=true;document.querySelector("#sight").setAttribute("aria-pressed",true);c.restart();`, skip: 150, rate: 2 },
  { n: 5, say: 'Now you try. Free and open source.', js: `${last}c.state.level=1;c.state.sight=false;const q=c.sides[0].el.querySelector("select");q.value="you";q.onchange();`, skip: 60, rate: 2, you: true },
];
if (dir) {
  fs.mkdirSync(dir, { recursive: true });
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  let start = 0;
  for (const [i, s] of SHOTS.entries()) {
    const N = Math.round(s.n * FPS);
    if (i % parts === +part) {
      const p = await b.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1.2 });
      await p.addInitScript(() => { window.FILM = 1; });
      await p.goto(url + '?seed=7'); await p.waitForFunction(() => window.chowk);
      await p.evaluate(({ s }) => {
        const c = window.chowk, S = Number(c.sides[1].el.querySelector('input').max);
        const say = document.querySelector('#line'); say.textContent = s.say; say.style.cssText = 'font-size:31px;font-weight:700;max-width:none';
        new Function('c', 'S', s.js)(c, S); document.querySelectorAll('#level input')[c.state.level].checked = true; document.querySelectorAll('#speed input')[{ 1: 0, 2: 1, 5: 2 }[s.rate]].checked = true;
        c.sides[1].el.querySelector('input').value = c.sides[1].stage; c.sides[1].label(); c.resize();
        for (let i = 0; i < s.skip * 10; i++) { if (s.you) auto(); c.tick(); }
        window.owed = 0;
        function auto() { const j = c.sides[0].j; if (j.clock > 9 && j.stage === 'green') { const n = [0, 0, 0, 0]; for (const v of j.cars) if (v.s < 71) n[v.arm]++; n[j.phase] -= 6; c.sides[0].want = n.indexOf(Math.max(...n)); } }
        window.auto = s.you ? auto : () => {};
      }, { s });
      for (let f = 0; f < N; f++) {
        await p.evaluate(({ s, f, N, FPS }) => {
          const c = window.chowk;
          for (const [t, js] of s.at || []) if (f === Math.round(t * FPS)) new Function(js)();
          window.owed += s.rate / FPS; while (window.owed >= 0.1) { window.auto(); c.tick(); window.owed -= 0.1; }
          if (s.zoom) { const k = f / N; for (const d of c.sides) d.shot = { zoom: s.zoom[0] + (s.zoom[1] - s.zoom[0]) * k, at: s.zoom[2] }; c.resize(); }
          c.glide(window.owed); c.draw(); if (f % 8 === 0) c.words();
        }, { s, f, N, FPS });
        await p.screenshot({ path: `${dir}/${String(start + f).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 93 });
      }
      await p.close();
    }
    start += N;
  }
  await b.close();
}
