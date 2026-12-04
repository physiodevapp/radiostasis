// Capturas del prototipo del rediseño de «el combustible» (docs/rediseno/vista-combustible.md). Uso:
//   node scripts/capturas-combustible.mjs <carpeta>
// Abre docs/rediseno/prototipo-combustible/RedisenoCombustible.html (sin servidor) a 412 × 915 y a
// 1366 × 768, sin animaciones. Comprueba que no hay scroll horizontal, que el fondo se carga y que
// ningún rótulo se sale del viewBox ni pisa otro (getBBox, con la caja de la tinta).
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const require = createRequire(import.meta.url);
let playwright;
try { playwright = require('playwright'); } catch { playwright = require('/opt/node-tools/node_modules/playwright'); }

const [carpeta = 'docs/rediseno/capturas-combustible'] = process.argv.slice(2);
mkdirSync(carpeta, { recursive: true });
const pagina = pathToFileURL(resolve('docs/rediseno/prototipo-combustible/RedisenoCombustible.html')).href;
const ESCENAS = [
  ['c1', 'movil'], ['c3', 'movil'], ['c4', 'movil'], ['c9', 'movil'], ['c13', 'movil'], ['c11', 'movil'],
  ['basal', 'movil'], ['c2', 'movil'], ['reto', 'movil'], ['c4', 'escritorio'], ['c13', 'escritorio'],
];
const navegador = await playwright.chromium.launch();
let fallos = 0;
for (const [caso, dis] of ESCENAS) {
  const viewport = dis === 'movil' ? { width: 412, height: 915 } : { width: 1366, height: 768 };
  const page = await navegador.newPage({ viewport, deviceScaleFactor: 1 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(`${pagina}?caso=${caso}&dis=${dis}`);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  const info = await page.evaluate(() => {
    const svg = document.querySelector('svg.rsg');
    const img = svg.querySelector('image');
    const vb = svg.viewBox.baseVal;
    const tinta = (b) => ({ x: b.x, y: b.y + 0.22 * b.height, w: b.width, h: 0.6 * b.height });
    const ts = [...svg.querySelectorAll('text')].map((t) => ({ id: t.dataset.rotulo, b: tinta(t.getBBox()) }));
    const fuera = ts.filter(({ b }) => b.x < vb.x || b.y < vb.y || b.x + b.w > vb.x + vb.width || b.y + b.h > vb.y + vb.height).map((t) => t.id);
    const pisan = [];
    for (let i = 0; i < ts.length; i++) for (let j = i + 1; j < ts.length; j++) {
      const a = ts[i].b, c = ts[j].b;
      if (a.x < c.x + c.w && c.x < a.x + a.w && a.y < c.y + c.h && c.y < a.y + a.h) pisan.push(`${ts[i].id}×${ts[j].id}`);
    }
    return { scroll: document.documentElement.scrollWidth > innerWidth, alto: Math.round(svg.getBoundingClientRect().height), fondo: img.getBBox().width === 824, fuera, pisan };
  });
  const mal = info.scroll || !info.fondo || info.fuera.length || info.pisan.length;
  if (mal) fallos++;
  console.log(`${mal ? '✗' : '✓'} ${caso} ${dis}`, JSON.stringify(info));
  await page.screenshot({ path: `${carpeta}/${caso}-${dis}.png`, fullPage: dis === 'movil' });
  await page.close();
}
await navegador.close();
if (fallos) process.exitCode = 1;
