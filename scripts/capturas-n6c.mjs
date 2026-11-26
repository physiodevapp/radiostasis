// Capturas de las fases N6c y N6d (tratamientos y escala «Horas» de la natremia; la hipertensión, sin cambios). Uso:
//   node scripts/capturas-n6c.mjs <carpeta> [url]
// Necesita el servidor en marcha (npm run dev) y Playwright. Es una herramienta de revisión.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { mkdirSync } from 'node:fs';

const [carpeta, base = 'http://127.0.0.1:5173/'] = process.argv.slice(2);
mkdirSync(carpeta, { recursive: true });
const VISTAS = {
  movil: { viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
  escritorio: { viewport: { width: 1366, height: 768 }, deviceScaleFactor: 2 },
};
// [nombre, fragmento, pestaña del móvil que se abre (opcional)]
const ESCENAS = [
  ['n-c16-siadh-cronico-hipertonico-plena-horas', 'tema=natremia&c=adhAutonoma:1&f=salinoHipertonico:1&t=horas'],
  ['n-c17-siadh-cronico-hipertonico-0_3-horas', 'tema=natremia&c=adhAutonoma:1&f=salinoHipertonico:0.3&t=horas'],
  ['n-c18-siadh-agudo-hipertonico-plena-horas', 'tema=natremia&c=adhAutonoma:1&f=salinoHipertonico:1&t=horas&pa=aguda'],
  ['n-c36-polidipsia-hipertonico-precaucion-horas', 'tema=natremia&c=polidipsia:1&f=salinoHipertonico:0.5&t=horas'],
  // Fase N6d: Q5, sin el rótulo «edema» con un suero puesto (caso 31: persona sana con salino 0,9 %).
  ['n-c31-sano-salino-isotonico-horas-sin-edema', 'tema=natremia&f=salinoIsotonico:1&t=horas'],
  // Fase N6d: insuficiencia cardíaca, donde el rótulo «edema» sigue saliendo.
  ['n-c7-insuficiencia-cardiaca-con-edema', 'tema=natremia&c=icCirrosis:1'],
  ['n-tratamientos-pestana', 'tema=natremia&c=adhAutonoma:1&f=salinoHipertonico:1&t=horas', 'farmacos'],
  ['n-suero-fuera-de-horas-dias', 'tema=natremia&c=perdidasDigestivas:1&f=salinoIsotonico:1&t=dias', 'farmacos'],
  ['h-hipertension-sin-cambios', 'c=hiperaldo:1&f=espironolactona:1'],
  ['h-hipertension-farmacos', 'c=hiperaldo:1&f=espironolactona:1', 'farmacos'],
];
const browser = await chromium.launch();
for (const [vista, opciones] of Object.entries(VISTAS)) {
  for (const [nombre, fragmento, pestana] of ESCENAS) {
    const ctx = await browser.newContext(opciones);
    const page = await ctx.newPage();
    const errores = [];
    page.on('pageerror', (e) => errores.push(e.message));
    await page.goto(`${base}#${fragmento}`);
    await page.waitForTimeout(800);
    // Sin la tira «Caso compartido» (se abrió por enlace).
    await page.evaluate(() => document.querySelector('.tira-compartido:not([hidden]) .boton-ocultar')?.click());
    if (pestana) await page.evaluate((p) => (document.getElementById(`pestana-${p}`) ?? document.getElementById(`pestana-panel-${p}`))?.click(), pestana);
    await page.addStyleTag({ content: '*{animation-play-state:paused!important;transition:none!important}' });
    await page.waitForTimeout(400);
    const desborda = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    await page.screenshot({ path: `${carpeta}/${vista}-${nombre}.png`, fullPage: vista === 'movil' });
    console.log(`${vista}-${nombre}`, desborda > 0 ? `DESBORDA +${desborda}px` : 'ok', errores.join(' | '));
    await ctx.close();
  }
}
await browser.close();
