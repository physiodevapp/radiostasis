// Capturas del ejercicio de la glucemia (fase G7c, docs/glucemia/propuesta-g7.md con X1–X30 de
// docs/glucemia/revision-g7-fable.md): casos de ejercicio clave «Antes», «Durante» y «Al terminar», los avisos de «no
// empezar», la nota de precaución y la de la hipoglucemia tardía, la hipoglucemia en la sesión, la comida, el bolo y
// los hidratos encima de la sesión (M1), la pestaña «Ejercicio», la ficha de la sesión con «En la consulta de
// fisioterapia», y los otros tres temas sin cambios. Uso:
//   node scripts/capturas-g7.mjs <carpeta> [url] [filtro]
// Hecho a partir de scripts/capturas-g6.mjs (comprueba lo mismo: el dibujo del móvil en una pantalla, rótulos
// dentro del viewBox sin pisarse ni pisar piezas, el tronco o la jeringa, y sin scroll horizontal). En el repositorio
// (docs/glucemia/capturas-g7/) quedan a media resolución y con 256 colores, como las de la G6e.
// G7e: rehechas solo las de los casos 45–59, la pestaña y la ficha (filtros g-c4, g-c5, g-pestana y g-ficha).
// Necesita el servidor en marcha (npx vite preview) y Playwright. Es una herramienta de revisión.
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
const T1B = 'c=deficitInsulina:1&f=insulinaBasal:0.7';
const T2 = 'resistenciaInsulina:1,deficitInsulina:0.3';
const pestana = (p) => (page) => page.evaluate((x) => (document.getElementById(`pestana-${x}`) ?? document.getElementById(`pestana-panel-${x}`))?.click(), p);
const ficha = (id) => async (page) => {
  await pestana('ejercicio')(page);
  await page.waitForTimeout(200);
  await page.evaluate((x) => document.querySelector(`.mando [data-ficha="${x}"]`)?.click(), id);
};
// [nombre, fragmento, acciones]
const ESCENAS = [
  ['g-c45-sano-durante', `${G}&e=sesionAerobica:0.5&m=durante`, []],
  ['g-c46-sano-vigorosa-durante', `${G}&e=sesionAerobica:1&m=durante`, []],
  ['g-c47-tipo2-durante', `${G}&c=${T2}&e=sesionAerobica:0.5&m=durante`, []],
  ['g-c48-tipo1-antes-nota', `${G}&${T1B}&e=sesionAerobica:0.5`, []],
  ['g-c48-tipo1-durante-hipoglucemia', `${G}&${T1B}&e=sesionAerobica:0.5&m=durante`, []],
  ['g-c48c-tipo1-intensa-al-terminar', `${G}&${T1B}&e=sesionAerobica:0.8&m=despues`, []],
  ['g-c49-correccion-antes', `${G}&c=deficitInsulina:1&f=insulinaBasal:0.6,insulinaRapida:0.15&e=sesionAerobica:0.5`, []],
  ['g-c49-correccion-durante', `${G}&c=deficitInsulina:1&f=insulinaBasal:0.6,insulinaRapida:0.15&e=sesionAerobica:0.5&m=durante`, []],
  ['g-c50a-comida-bolo-durante', `${G}&c=deficitInsulina:1,comida:0.5&f=insulinaBasal:0.7,insulinaRapida:0.3&e=sesionAerobica:0.5&m=durante`, []],
  ['g-c50b-medio-bolo-durante', `${G}&c=deficitInsulina:1,comida:0.5&f=insulinaBasal:0.7,insulinaRapida:0.15&e=sesionAerobica:0.5&m=durante`, []],
  ['g-c51-hidratos-durante', `${G}&${T1B},glucosaOral:0.5&e=sesionAerobica:0.5&m=durante`, []],
  ['g-c52-cetosis-no-empezar', `${G}&c=deficitInsulina:1&f=insulinaBasal:0.48&e=sesionAerobica:0.5&m=durante`, []],
  ['g-c53b-sulfonilurea-renal', `${G}&c=resistenciaInsulina:0.6,deficitInsulina:0.3,caidaFiltracion:1&f=sulfonilurea:1&e=sesionAerobica:0.5&m=durante`, []],
  ['g-c55-andar-despues-de-comer', `${G}&c=${T2},comida:1&e=sesionAerobica:0.5&m=durante`, []],
  ['g-c56-ayuno-cetonas-no-empezar', `${G}&c=deficitInsulina:1,ayuno:1&f=insulinaBasal:0.7&e=sesionAerobica:0.5`, []],
  ['g-c57-entrenamiento-tipo2', `${G}&c=${T2}&e=entrenoAerobico:1`, []],
  ['g-c59-enfermedad-no-empezar', `${G}&c=deficitInsulina:1,estresAgudo:0.7&f=insulinaBasal:0.7&e=sesionAerobica:0.5&m=durante`, []],
  ['g-pestana-ejercicio', `${G}&${T1B}&e=sesionAerobica:0.5&m=durante`, [pestana('ejercicio')]],
  ['g-ficha-sesion-c48', `${G}&${T1B}&e=sesionAerobica:0.5&m=durante`, [ficha('sesionAerobica')]],
  ['g-caso-4-tipo1-sin-cambios', `${G}&c=deficitInsulina:1`, []],
  ['ic-c42-sesion-sin-cambios', 'tema=insuficiencia-cardiaca&c=danoMiocardio:0.4&e=sesionAerobica:0.5&m=durante', []],
  ['n-natremia-sin-cambios', 'tema=natremia&c=adhAutonoma:1&f=salinoHipertonico:1&t=horas', []],
  ['h-hipertension-sesion-sin-cambios', 'c=hiperaldo:1&e=sesionAerobica:0.5&m=durante', []],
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
  // G6c: la jeringa de lo inyectado, si se ve.
  for (const j of svg.querySelectorAll('.gl-inyeccion')) if (j.getAttribute('display') !== 'none' && !j.closest('[display="none"]')) piezas.push({ id: 'jeringa', b: j.getBBox() });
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
