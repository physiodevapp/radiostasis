// Capturas del rediseño gráfico (prueba de concepto de la vista «corazón»):
// node scripts/capturas-rediseno.mjs [carpeta]   (por defecto docs/rediseno/capturas)
// Móvil 412 × 915 y escritorio 1366 × 768, a deviceScaleFactor 1, de docs/rediseno/prototipo/RedisenoCorazon.html.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const carpeta = resolve(process.argv[2] ?? 'docs/rediseno/capturas');
mkdirSync(carpeta, { recursive: true });
const pagina = 'file://' + resolve('docs/rediseno/prototipo/RedisenoCorazon.html');
const navegador = await chromium.launch();
const escenas = [
  ...['2', '3', '5', '9', '11', '7', '13', 'normal'].map((caso) => ({ nombre: `movil-caso-${caso}`, caso, dis: 'movil', w: 412, h: 915 })),
  { nombre: 'movil-reto-9', caso: '9', dis: 'movil', w: 412, h: 915, reto: true },
  { nombre: 'escritorio-caso-3', caso: '3', dis: 'escritorio', w: 1366, h: 768 },
];
for (const e of escenas) {
  const p = await navegador.newPage({ viewport: { width: e.w, height: e.h }, deviceScaleFactor: 1 });
  await p.goto(`${pagina}?caso=${e.caso}&dis=${e.dis}${e.reto ? '&reto' : ''}`);
  await p.waitForTimeout(300);
  const ancho = await p.evaluate(() => document.documentElement.scrollWidth);
  if (ancho > e.w) console.warn(`${e.nombre}: scroll horizontal (${ancho} px)`);
  await p.screenshot({ path: `${carpeta}/${e.nombre}.png` });
  await p.close();
}
const p = await navegador.newPage({ viewport: { width: 2300, height: 1200 }, deviceScaleFactor: 1 });
await p.goto(pagina);
await p.waitForTimeout(300);
await p.screenshot({ path: `${carpeta}/todo.png`, fullPage: true });
await navegador.close();
console.log('Capturas en', carpeta);
