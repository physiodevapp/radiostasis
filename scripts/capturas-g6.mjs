// Capturas de los tratamientos de la glucemia (fase G6c, docs/glucemia/propuesta-g6.md con J1–J29 de
// docs/glucemia/revision-g6-fable.md): casos clave con sus avisos (hipoglucemia, cetosis con iSGLT2, cetoacidosis y
// euglucémica), «Horas» con la partida de su día a día y con la de hace unos días, la pestaña «Tratamientos» con
// «en la partida» y «solo en Horas», la jeringa de lo inyectado, fichas de los tratamientos con «En la consulta de
// fisioterapia» y «En este caso», y los otros tres temas sin cambios. Uso:
//   node scripts/capturas-g6.mjs <carpeta> [url] [filtro]
// Hecho a partir de scripts/capturas-g5.mjs (comprueba lo mismo: el dibujo del móvil en una pantalla, rótulos
// dentro del viewBox sin pisarse ni pisar piezas, el tronco o la jeringa, y sin scroll horizontal).
// Necesita el servidor en marcha (npx vite preview) y Playwright. Es una herramienta de revisión.
// Por escena: la página (entera en el móvil), el dibujo (`-dibujo.png`), el mapa (`-mapa.png`) y la ficha (`-ficha.png`).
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
const T1B = 'c=deficitInsulina:1';
const pestana = (p) => (page) => page.evaluate((x) => (document.getElementById(`pestana-${x}`) ?? document.getElementById(`pestana-panel-${x}`))?.click(), p);
const ficha = (id) => async (page) => {
  await pestana('farmacos')(page);
  await page.waitForTimeout(200);
  await page.evaluate((x) => document.querySelector(`.mando [data-ficha="${x}"]`)?.click(), id);
};
// [nombre, fragmento, acciones]
const ESCENAS = [
  ['g-c16-tipo1-con-basal', `${G}&${T1B}&f=insulinaBasal:0.7`, []],
  ['g-c17-comer-sin-bolo-horas', `${G}&c=deficitInsulina:1,comida:1&f=insulinaBasal:0.7&t=horas`, []],
  ['g-c18-comer-con-bolo-horas', `${G}&c=deficitInsulina:1,comida:1&f=insulinaBasal:0.7,insulinaRapida:0.6&t=horas`, []],
  ['g-c19-bolo-sin-comer-aviso', `${G}&${T1B}&f=insulinaBasal:0.7,insulinaRapida:0.4&t=horas`, []],
  ['g-c20-sano-con-el-bolo', `${G}&f=insulinaRapida:0.4&t=horas`, []],
  ['g-c21-una-toma-de-glucosa', `${G}&${T1B}&f=insulinaBasal:0.7,insulinaRapida:0.4,glucosaOral:0.5&t=horas`, []],
  ['g-c22a-glucagon-de-rescate', `${G}&${T1B}&f=insulinaBasal:0.7,insulinaRapida:0.25,glucagonRescate:1&t=horas`, []],
  ['g-c23-glucagon-deposito-vacio', `${G}&c=deficitInsulina:1,ayuno:1&f=insulinaBasal:0.7,insulinaRapida:0.25,glucagonRescate:1&t=horas`, []],
  ['g-c24-cetoacidosis-insulina-aguda', `${G}&${T1B}&f=insulinaRapida:0.6&t=horas&pa=aguda`, []],
  ['g-c25-insulina-y-glucosa-iv', `${G}&${T1B}&f=insulinaRapida:1,glucosaIV:0.7&t=horas&pa=aguda`, []],
  ['g-c26-glucosa-sin-insulina', `${G}&${T1B}&f=glucosaIV:1&t=horas&pa=aguda`, []],
  ['g-c28b-metformina-renal-infeccion', `${G}&c=resistenciaInsulina:1,deficitInsulina:0.3,caidaFiltracion:1,estresAgudo:1&f=metformina:1&t=horas`, []],
  ['g-c30-tipo2-con-basal', `${G}&c=resistenciaInsulina:1,deficitInsulina:0.3&f=insulinaBasal:0.4`, []],
  ['g-c31-hipoglucemia-sulfonilurea', `${G}&c=resistenciaInsulina:0.6,deficitInsulina:0.3,caidaFiltracion:1,ayuno:1&f=sulfonilurea:1`, []],
  ['g-c33-glp1-y-la-comida', `${G}&c=resistenciaInsulina:1,deficitInsulina:0.3,comida:1&f=glp1:1&t=horas`, []],
  ['g-c37-euglucemica', `${G}&${T1B}&f=insulinaBasal:0.2,isglt2:1`, []],
  ['g-c38a-cetosis-isglt2', `${G}&c=resistenciaInsulina:1,deficitInsulina:0.3,ayuno:1&f=isglt2:1&t=dias`, []],
  ['g-c42-sano-sulfonilurea', `${G}&f=sulfonilurea:1`, []],
  ['g-c44a-dias-de-enfermedad', `${G}&c=deficitInsulina:1,estresAgudo:0.7&f=insulinaBasal:0.7&t=horas`, []],
  ['g-pestana-tratamientos-horas', `${G}&c=deficitInsulina:1,comida:1&f=insulinaBasal:0.7,insulinaRapida:0.6&t=horas`, [pestana('farmacos')]],
  ['g-pestana-tratamientos-estable', `${G}&c=resistenciaInsulina:1,deficitInsulina:0.3&f=metformina:1,isglt2:1`, [pestana('farmacos')]],
  ['g-rapida-fuera-de-horas', `${G}&${T1B}&f=insulinaBasal:0.7,insulinaRapida:0.4`, [pestana('farmacos')]],
  ['g-ficha-insulina-basal-c16', `${G}&${T1B}&f=insulinaBasal:0.7`, [ficha('insulinaBasal')]],
  ['g-ficha-glucagon-c22', `${G}&${T1B}&f=insulinaBasal:0.7,insulinaRapida:0.25,glucagonRescate:1&t=horas`, [ficha('glucagonRescate')]],
  ['g-ficha-isglt2-c37', `${G}&${T1B}&f=insulinaBasal:0.2,isglt2:1`, [ficha('isglt2')]],
  ['g-caso-4-tipo1-sin-cambios', `${G}&${T1B}`, []],
  ['ic-caso-3-sin-cambios', 'tema=insuficiencia-cardiaca&c=danoMiocardio:1', []],
  ['n-natremia-sin-cambios', 'tema=natremia&c=adhAutonoma:1&f=salinoHipertonico:1&t=horas', []],
  ['h-hipertension-sin-cambios', 'c=hiperaldo:1&f=espironolactona:1', []],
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
