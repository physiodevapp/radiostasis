// Capturas de la vista de la natremia (móvil, horizontal, escritorio). Uso:
//   node scripts/capturas-natremia.mjs <carpeta> [url] [filtro]
// Necesita el servidor en marcha (npm run dev) y Playwright. Es una herramienta de revisión.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { mkdirSync } from 'node:fs';

const [carpeta, base = 'http://127.0.0.1:5173/', filtro = ''] = process.argv.slice(2);
mkdirSync(carpeta, { recursive: true });
const CASOS = {
  1: ['adhAutonoma:1', 'siadh'], 4: ['polidipsia:1', 'polidipsia'], 5: ['polidipsia:0.6,dietaSolutos:1', 'dieta'],
  6: ['perdidasDigestivas:1', 'vomitos'], 8: ['suprarrenal:1', 'suprarrenal'], 9: ['hiperglucemia:1', 'hiperglucemia'],
  12: ['sal:1', 'sal'], 10: ['accesoAgua:-1', 'sin-agua'], 11: ['accesoAgua:-0.5,edad:1', 'sin-agua-mayor'], 13: ['sal:-1', 'control-sal'],
};
const VISTAS = {
  movil: { viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
  horizontal: { viewport: { width: 915, height: 412 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
  escritorio: { viewport: { width: 1366, height: 768 }, deviceScaleFactor: 1 },
};
const ESCENAS = [
  ['movil', 'retro', 'normal', 1, 'estable'], ['movil', 'retro', 'normal', 4, 'estable'], ['movil', 'retro', 'normal', 4, 'minutos'],
  ['movil', 'retro', 'normal', 5, 'estable'], ['movil', 'retro', 'normal', 6, 'estable'], ['movil', 'retro', 'normal', 8, 'estable'],
  ['movil', 'retro', 'normal', 9, 'minutos'], ['movil', 'retro', 'normal', 10, 'dias'], ['movil', 'retro', 'normal', 10, 'estable'],
  ['movil', 'retro', 'normal', 11, 'dias'], ['movil', 'retro', 'normal', 13, 'estable'], ['movil', 'retro', 'normal', 12, 'estable'],
  ['movil', 'clasico', 'normal', 6, 'estable'], ['movil', 'clasico', 'normal', 10, 'dias'], ['movil', 'clasico', 'normal', 4, 'minutos'],
  ['movil', 'retro', 'grande', 1, 'estable'], ['movil', 'retro', 'grande', 6, 'estable'], ['movil', 'clasico', 'grande', 10, 'dias'], ['movil', 'retro', 'grande', 4, 'estable'],
  ['horizontal', 'retro', 'normal', 1, 'estable'], ['horizontal', 'retro', 'normal', 6, 'estable'], ['horizontal', 'clasico', 'normal', 4, 'estable'], ['horizontal', 'retro', 'normal', 10, 'dias'],
  ['escritorio', 'retro', 'normal', 1, 'estable'], ['escritorio', 'retro', 'normal', 4, 'estable'], ['escritorio', 'retro', 'normal', 6, 'estable'], ['escritorio', 'retro', 'normal', 10, 'dias'],
  ['escritorio', 'clasico', 'normal', 5, 'estable'], ['escritorio', 'clasico', 'normal', 13, 'estable'], ['escritorio', 'retro', 'grande', 6, 'estable'],
];
const browser = await chromium.launch();
for (const [vista, tema, tamano, caso, escala] of ESCENAS) {
  const nombre = `${vista}-${tema}-${tamano}-c${caso}-${CASOS[caso][1]}-${escala}`;
  if (filtro && !nombre.includes(filtro)) continue;
  const ctx = await browser.newContext(VISTAS[vista]);
  await ctx.addInitScript(([t, z]) => { try { localStorage.setItem('radiostasis-tema', t); localStorage.setItem('radiostasis-tamano', z); } catch {} }, [tema, tamano]);
  const page = await ctx.newPage();
  await page.goto(`${base}#tema=natremia&c=${CASOS[caso][0]}&t=${escala}`);
  await page.waitForSelector('.vista-natremia-svg');
  await page.addStyleTag({ content: '*{animation-play-state:paused!important;transition:none!important}' });
  await page.waitForTimeout(700);
  const desborda = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  const el = await page.$('.vista-natremia');
  await el.scrollIntoViewIfNeeded();
  await page.screenshot({ path: `${carpeta}/${nombre}.png`, fullPage: vista === 'escritorio' });
  if (vista === 'movil') {
    for (const [sel, suf] of [['.vista-natremia', 'vista'], ['.dial-natremia', 'dial']]) {
      const r = await page.evaluate((q) => { const e0 = document.querySelector(q); const e = e0.getBoundingClientRect().width > 0 ? e0 : e0.parentElement; const b = e.getBoundingClientRect(); return { x: b.x + scrollX, y: b.y + scrollY, width: b.width, height: b.height }; }, sel);
      await page.screenshot({ path: `${carpeta}/${nombre}-${suf}.png`, fullPage: true, clip: r });
    }
  }
  console.log(nombre, desborda > 0 ? `DESBORDA +${desborda}px` : 'ok');
  await ctx.close();
}
await browser.close();
