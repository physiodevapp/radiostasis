// Capturas de la fase IC9 (la vista «corazón» entera en el móvil y la leyenda del plano del perfil). Uso:
//   node scripts/capturas-ic9.mjs <carpeta> [url] [filtro]
// Necesita el servidor en marcha (npx vite preview) y Playwright. Es una herramienta de revisión.
// Por escena: la página (entera en el móvil), el dibujo (`-dibujo.png`), el perfil (`-perfil.png`) y la ficha abierta (`-ficha.png`).
// «escritorio-letra-grande» multiplica por 1,3 la letra de todo el HTML (como Chrome en Android); el SVG no crece.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { mkdirSync } from 'node:fs';

const [carpeta, base = 'http://127.0.0.1:4173/', filtro = ''] = process.argv.slice(2);
mkdirSync(carpeta, { recursive: true });
const VISTAS = {
  movil: { viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
  escritorio: { viewport: { width: 1366, height: 768 }, deviceScaleFactor: 2 },
  'escritorio-letra-grande': { viewport: { width: 1366, height: 768 }, deviceScaleFactor: 2, letraGrande: 1.3 },
};
const IC = 'tema=insuficiencia-cardiaca';
const fichaPerfil = (page) => page.evaluate(() => document.querySelector('.cz-perfil-boton')?.click());
// [nombre, fragmento, acciones]
const ESCENAS = [
  ['ic-caso-1-minutos', `${IC}&c=danoMiocardio:1&t=minutos`, []],
  ['ic-caso-2-dias', `${IC}&c=danoMiocardio:1&t=dias`, []],
  ['ic-caso-3-estable', `${IC}&c=danoMiocardio:1`, []],
  ['ic-caso-13-sal-sano', `${IC}&c=sal:1`, []],
  ['ic-caso-9-fibrilacion-rigido', `${IC}&c=fibrilacionAuricular:1,edad:1,hipertensionCronica:0.6`, []],
  ['ic-reto-5-sin-corregir', `${IC}&reto=5`, []],
  ['ic-ficha-perfil', `${IC}&c=danoMiocardio:1`, [fichaPerfil]],
  ['n-natremia-siadh', 'tema=natremia&c=adhAutonoma:1', []],
  ['h-hipertension', 'c=hiperaldo:1&f=espironolactona:1', []],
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
  for (const [nombre, fragmento, acciones] of ESCENAS) {
    if (filtro && !`${vista}-${nombre}`.includes(filtro)) continue;
    // REDUCIR=1: sin animaciones (prefers-reduced-motion), para comparar píxel a píxel con otra build.
    const ctx = await browser.newContext({ ...opciones, ...(process.env.REDUCIR ? { reducedMotion: 'reduce' } : {}) });
    const page = await ctx.newPage();
    const errores = [];
    page.on('pageerror', (e) => errores.push(e.message));
    await page.goto(`${base}#${fragmento}`);
    await page.waitForTimeout(900);
    await page.evaluate(() => document.querySelector('.tira-compartido:not([hidden]) .boton-ocultar')?.click());
    if (letraGrande) await page.evaluate(escalarTexto, letraGrande);
    for (const a of acciones) {
      await a(page, vista);
      await page.waitForTimeout(300);
    }
    await page.addStyleTag({ content: '*{animation-play-state:paused!important;transition:none!important}' });
    await page.waitForTimeout(700);
    const desborda = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    await page.screenshot({ path: `${carpeta}/${vista}-${nombre}.png`, fullPage: vista === 'movil' });
    for (const [sel, sufijo] of [['.vista-corazon', 'dibujo'], ['.dial-perfil', 'perfil']]) {
      const el = page.locator(sel).first();
      // IC9b: centrado antes de capturar, para que la barra fija de «Qué mirar» del móvil no tape el pie del elemento.
      if (await el.count()) await el.evaluate((e) => e.scrollIntoView({ block: 'center' }));
      if (await el.count()) await el.screenshot({ path: `${carpeta}/${vista}-${nombre}-${sufijo}.png` }).catch(() => {});
    }
    const abierta = page.locator('dialog.ficha[open]').first();
    if (await abierta.count()) await abierta.screenshot({ path: `${carpeta}/${vista}-${nombre}-ficha.png` }).catch(() => {});
    console.log(`${vista}-${nombre}`, desborda > 0 ? `DESBORDA +${desborda}px` : 'ok', errores.join(' | '));
    await ctx.close();
  }
}
await browser.close();
