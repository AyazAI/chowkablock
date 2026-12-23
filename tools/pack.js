// Turn saved networks into src/weights.js.   node tools/pack.js <folder> <hours> <hours> ...
import fs from 'node:fs';
const [dir, ...hours] = process.argv.slice(2);
const list = hours.map(h => {
  const b = fs.readFileSync(`${dir}/${h}.bin`), w = new Float32Array(b.buffer, b.byteOffset, b.length / 4);
  let top = 0; for (const v of w) top = Math.max(top, Math.abs(v));
  return { hours: +h, scale: top / 32767, data: Buffer.from(Int16Array.from(w, v => Math.round(v / top * 32767)).buffer).toString('base64') };
});
fs.writeFileSync(new URL('../src/weights.js', import.meta.url), `// The network after so many simulated hours of running the lights. Made by tools/pack.js.
const LIST = ${JSON.stringify(list, null, 1)};
export const unpack = () => LIST.map(({ hours, scale, data }) => {
  const s = atob(data), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i);
  return { hours, w: Float32Array.from(new Int16Array(b.buffer), v => v * scale) };
});
`);
