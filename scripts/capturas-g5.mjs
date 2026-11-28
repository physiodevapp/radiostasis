// Capturas de la fase G5 (la vista «el combustible» de la glucemia y el mapa glucosa–cetonas). Uso:
//   node scripts/capturas-g5.mjs <carpeta> [url] [filtro]
// Necesita el servidor en marcha (npx vite preview) y Playwright. Es una herramienta de revisión.
// Por escena: la página (entera en el móvil), el dibujo (`-dibujo.png`), el mapa (`-mapa.png`) y la ficha abierta (`-ficha.png`).
// «escritorio-letra-grande» multiplica por 1,3 la letra de todo el HTML (como Chrome en Android); el SVG no crece.
// Comprueba en cada escena de la glucemia que el dibujo entero cabe en la pantalla del móvil, que ningún rótulo
// se sale del viewBox ni pisa otro rótulo, una pieza o el tronco (getBBox), y que no hay scroll horizontal.
// REDUCIR=1: sin animaciones (prefers-reduced-motion), para comparar píxel a píxel con otra build.
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
const require = createRequire(import.meta.url);
let playwright;
try {
  playwright = require('playwright');
} catch {
  playwright = require('/opt/node-tools/node_modules/playwright');
}
const { chromium } = playwright;

const [carpeta, base = 'http://127.0.0.1:4173/', filtro = ''] = process.argv.slice(2);
mkdirSync(carpeta, { recursive: true });
const VISTAS = {
  movil: { viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
  escritorio: { viewport: { width: 1366, height: 768 }, deviceScaleFactor: 2 },
  'escritorio-letra-grande': { viewport: { width: 1366, height: 768 }, deviceScaleFactor: 2, letraGrande: 1.3 },
};
const G = 'tema=glucemia';
const fichaMapa = (page) => page.evaluate(() => document.querySelector('.gl-mapa-boton')?.click());
// [nombre, fragmento, acciones]
const ESCENAS = [
  ['g-caso-1-sano', `${G}`, []],
  ['g-caso-2-comida-minutos', `${G}&c=comida:1&t=minutos`, []],
  ['g-caso-3-ayuno-dias', `${G}&c=ayuno:1&t=dias`, []],
  ['g-caso-3-ayuno-estable', `${G}&c=ayuno:1`, []],
  ['g-caso-4-tipo1-minutos', `${G}&c=deficitInsulina:1&t=minutos`, []],
  ['g-caso-4-tipo1-dias', `${G}&c=deficitInsulina:1&t=dias`, []],
  ['g-caso-4-tipo1-estable', `${G}&c=deficitInsulina:1`, []],
  // G5c: los casos 6 y 8 (rótulos de la grasa, D1, y textos de la revisión de la G5).
  ['g-caso-6-prediabetes', `${G}&c=resistenciaInsulina:1`, []],
  ['g-caso-7-tipo2', `${G}&c=resistenciaInsulina:1,deficitInsulina:0.3`, []],
  ['g-caso-8-tipo2-comida', `${G}&c=resistenciaInsulina:1,deficitInsulina:0.3,comida:1&t=minutos`, []],
  ['g-caso-9-estres-minutos', `${G}&c=estresAgudo:1&t=minutos`, []],
  ['g-caso-9-estres-dias', `${G}&c=estresAgudo:1&t=dias`, []],
  ['g-caso-11-tipo1-infeccion', `${G}&c=deficitInsulina:0.8,estresAgudo:1&t=dias`, []],
  ['g-caso-13-diabetes-esteroidea', `${G}&c=corticoides:1,resistenciaInsulina:1`, []],
  ['g-ficha-mapa', `${G}&c=deficitInsulina:1`, [fichaMapa]],
  ['g-tipo2-ayuno-tope', `${G}&c=resistenciaInsulina:1,deficitInsulina:0.3,ayuno:1`, []],
  ['ic-caso-3-estable', 'tema=insuficiencia-cardiaca&c=danoMiocardio:1', []],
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

/** Rótulos del dibujo de la glucemia: que quepan en el viewBox y no se pisen (como `comprobar` del prototipo de la G4). */
const comprobarRotulos = () => {
  const svg = document.querySelector('.gl-vista-svg');
  if (!svg) return [];
  const vb = svg.viewBox.baseVal;
  const fallos = [];
  const tinta = (b) => ({ x: b.x, y: b.y + 0.12 * b.height, width: b.width, height: 0.76 * b.height });
  const visible = (e) => e.getAttribute('display') !== 'none' && !e.closest('[display="none"]') && e.textContent.trim();
  const cajas = [...svg.querySelectorAll('text[data-rotulo]')].filter(visible).map((t) => ({ id: t.dataset.rotulo, b: tinta(t.getBBox()) }));
  const piezas = [...svg.querySelectorAll('[data-caja]')].map((g) => {
    const [x, y, w, h] = g.dataset.caja.split(' ').map(Number);
    return { id: g.dataset.pieza, b: { x, y, width: w, height: h } };
  });
  const tronco = [...svg.querySelectorAll('.gl-tronco')].find((e) => !e.closest('[display="none"]'))?.getBBox();
  const solapa = (a, b) => a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
  for (const c of cajas) {
    if (c.b.x < vb.x || c.b.y < vb.y || c.b.x + c.b.width > vb.x + vb.width || c.b.y + c.b.height > vb.y + vb.height) fallos.push(`${c.id} se sale del viewBox`);
    for (const p of piezas) if (solapa(c.b, p.b)) fallos.push(`${c.id} pisa la pieza ${p.id}`);
    if (c.id !== 'cabecera' && tronco && solapa(c.b, tronco)) fallos.push(`${c.id} pisa el tronco`);
  }
  for (let i = 0; i < cajas.length; i++) for (let j = i + 1; j < cajas.length; j++) if (solapa(cajas[i].b, cajas[j].b)) fallos.push(`${cajas[i].id} pisa ${cajas[j].id}`);
  // En el móvil, el dibujo entero en una pantalla (por debajo de la cabecera fija, si la hay).
  if (window.innerWidth <= 720) {
    const r = svg.getBoundingClientRect();
    if (r.height > window.innerHeight) fallos.push(`el dibujo (${Math.round(r.height)} px) no cabe en la pantalla (${window.innerHeight} px)`);
    if (r.left < 0 || r.right > window.innerWidth) fallos.push('el dibujo se sale por los lados');
  }
  return fallos;
};

const browser = await chromium.launch();
let total = 0;
for (const [vista, { letraGrande, ...opciones }] of Object.entries(VISTAS)) {
  for (const [nombre, fragmento, acciones] of ESCENAS) {
    if (filtro && !`${vista}-${nombre}`.includes(filtro)) continue;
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
    const fallos = await page.evaluate(comprobarRotulos);
    total += fallos.length + (desborda > 0 ? 1 : 0) + errores.length;
    await page.screenshot({ path: `${carpeta}/${vista}-${nombre}.png`, fullPage: vista === 'movil' });
    for (const [sel, sufijo] of [['.vista-glucemia', 'dibujo'], ['.dial-mapa', 'mapa'], ['.vista-corazon', 'dibujo'], ['.dial-perfil', 'perfil']]) {
      const el = page.locator(sel).first();
      if (await el.count()) await el.evaluate((e) => e.scrollIntoView({ block: 'center' }));
      if (await el.count()) await el.screenshot({ path: `${carpeta}/${vista}-${nombre}-${sufijo}.png` }).catch(() => {});
    }
    const abierta = page.locator('dialog.ficha[open]').first();
    if (await abierta.count()) await abierta.screenshot({ path: `${carpeta}/${vista}-${nombre}-ficha.png` }).catch(() => {});
    console.log(`${vista}-${nombre}`, desborda > 0 ? `DESBORDA +${desborda}px` : 'ok', fallos.join(' | '), errores.join(' | '));
    await ctx.close();
  }
}
await browser.close();
console.log(total ? `${total} fallos` : 'cero fallos');
