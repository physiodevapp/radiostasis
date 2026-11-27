// Capturas de la salida «sudor» de la natremia (N7c, docs/natremia/vista-n7.md; la hipertensión, sin cambios). Uso:
//   node scripts/capturas-n7-sudor.mjs <carpeta> [url] [filtro]
// Además de la página, guarda el dibujo solo (`-dibujo.png`).
// Necesita el servidor en marcha (npm run dev) y Playwright. Es una herramienta de revisión.
//
// «Letra grande»: imita el escalado de texto del navegador del móvil (Ajustes de
// Chrome en Android → Accesibilidad → Tamaño del texto), con el que Edu ve el
// escritorio en su pantalla externa: multiplica por 1,3 la letra de todo el HTML
// (también la que va en píxeles) y deja el texto de los SVG como está.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { mkdirSync } from 'node:fs';

const [carpeta, base = 'http://127.0.0.1:5173/', filtro = ''] = process.argv.slice(2);
mkdirSync(carpeta, { recursive: true });
const VISTAS = {
  movil: { viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
  escritorio: { viewport: { width: 1366, height: 768 }, deviceScaleFactor: 2 },
  'escritorio-letra-grande': { viewport: { width: 1366, height: 768 }, deviceScaleFactor: 2, letraGrande: 1.3 },
};
const N = 'tema=natremia';
// [nombre, fragmento, pestaña que se abre (opcional)]
const ESCENAS = [
  ['n-c38-maraton-bebiendo-de-mas', `${N}&e=pruebaResistencia:0.6,bebidaPrueba:1&t=horas`],
  ['n-c39-sin-sudor', `${N}&e=bebidaPrueba:1&t=horas`],
  ['n-c40-calor-sin-beber', `${N}&e=pruebaResistencia:0.6,calor:1,bebidaPrueba:-1&t=horas`],
  ['n-c41-calor-segun-la-sed', `${N}&e=pruebaResistencia:0.6,calor:1&t=horas`],
  ['n-c43-prueba-corta', `${N}&e=pruebaResistencia:0.3&t=horas`],
  ['n-c46-maraton-sin-beber', `${N}&e=pruebaResistencia:0.6,bebidaPrueba:-1&t=horas`],
  ['n-c47-ultra-bebiendo-de-mas', `${N}&e=pruebaResistencia:1,bebidaPrueba:1&t=horas`],
  ['n-calor-sin-prueba', `${N}&e=calor:1&t=horas`],
  ['n-c6-con-maraton', `${N}&c=perdidasDigestivas:1&e=pruebaResistencia:0.6&t=horas`],
  ['n-c38-en-estable', `${N}&e=pruebaResistencia:0.6,bebidaPrueba:1&t=estable`],
  ['h-hipertension-sin-cambios', 'c=hiperaldo:1&f=espironolactona:1'],
  ['h-hipertension-ejercicio', 'c=hiperaldo:1', 'ejercicio'],
];

/** Escalado de texto: cada elemento HTML con su letra calculada × factor (en una pasada, antes de tocar ninguno). */
const escalarTexto = (factor) => {
  const hecho = new WeakSet();
  const escalar = (raiz) => {
    const els = [raiz, ...raiz.querySelectorAll('*')].filter((e) => e instanceof HTMLElement && !hecho.has(e));
    const tam = els.map((e) => parseFloat(getComputedStyle(e).fontSize));
    els.forEach((e, i) => {
      hecho.add(e);
      e.style.setProperty('font-size', `${(tam[i] * factor).toFixed(2)}px`);
    });
  };
  escalar(document.body);
  new MutationObserver((m) => m.forEach((r) => r.addedNodes.forEach((n) => n instanceof HTMLElement && escalar(n)))).observe(document.body, { childList: true, subtree: true });
  window.dispatchEvent(new Event('resize'));
};

const browser = await chromium.launch();
for (const [vista, { letraGrande, ...opciones }] of Object.entries(VISTAS)) {
  for (const [nombre, fragmento, pestana] of ESCENAS) {
    if (filtro && !`${vista}-${nombre}`.includes(filtro)) continue;
    const ctx = await browser.newContext(opciones);
    const page = await ctx.newPage();
    const errores = [];
    page.on('pageerror', (e) => errores.push(e.message));
    await page.goto(`${base}#${fragmento}`);
    await page.waitForTimeout(800);
    // Sin la tira «Caso compartido» (se abrió por enlace).
    await page.evaluate(() => document.querySelector('.tira-compartido:not([hidden]) .boton-ocultar')?.click());
    if (pestana) await page.evaluate((p) => (document.getElementById(`pestana-${p}`) ?? document.getElementById(`pestana-panel-${p}`))?.click(), pestana);
    if (letraGrande) await page.evaluate(escalarTexto, letraGrande);
    await page.addStyleTag({ content: '*{animation-play-state:paused!important;transition:none!important}' });
    await page.waitForTimeout(500);
    const desborda = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    await page.screenshot({ path: `${carpeta}/${vista}-${nombre}.png`, fullPage: vista !== 'escritorio' && vista !== 'escritorio-1920-letra-grande' });
    const dibujo = page.locator('.vista-natremia, .vasos').first();
    if (await dibujo.count()) await dibujo.screenshot({ path: `${carpeta}/${vista}-${nombre}-dibujo.png` });
    console.log(`${vista}-${nombre}`, desborda > 0 ? `DESBORDA +${desborda}px` : 'ok', errores.join(' | '));
    await ctx.close();
  }
}
await browser.close();
