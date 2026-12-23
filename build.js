// Bundle src/ into chowkablock.js, then fold everything into one file that opens by itself.
import { buildSync } from 'esbuild';
import fs from 'node:fs';
buildSync({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'esm', outfile: 'chowkablock.js', legalComments: 'eof' });
const css = fs.readFileSync('style.css', 'utf8').replace(/url\((font\/[^)]+)\)/g, (_, f) => `url(data:font/woff2;base64,${fs.readFileSync(f).toString('base64')})`);
fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync('dist/chowkablock.html', fs.readFileSync('index.html', 'utf8')
  .replace('<link rel="stylesheet" href="style.css">', () => `<style>${css}</style>`)
  .replace('<script type="module" src="chowkablock.js"></script>', () => `<script type="module">${fs.readFileSync('chowkablock.js', 'utf8').replace(/<\/script/g, '<\\/script')}</script>`));
