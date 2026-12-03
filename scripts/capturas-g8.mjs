// Capturas de la fase G8b (uso docente de la glucemia: retos, notas, interacciones y valores orientativos; los otros
// tres temas sin cambios), según el apartado 8 de docs/glucemia/revision-g8-fable.md; rehechas en la G8d con el
// apartado 7.8 de docs/glucemia/revision-g8c-fable.md (Y1, Y3, Y10, Z1, Z2, Y15 y D1 en los cuatro temas). Uso:
//   node scripts/capturas-g8.mjs <carpeta> [url] [filtro]
// Necesita el servidor en marcha (npx vite preview) y Playwright. Es una herramienta de revisión. Hace las capturas a
// media resolución (deviceScaleFactor 1); en el repositorio (docs/glucemia/capturas-g8/) quedan además con 256 colores
// (Pillow: `quantize(256)`), como las de la G6e y la G7. Comprueba lo mismo que las de la G7: el dibujo del móvil en una
// pantalla, los rótulos dentro del viewBox sin pisarse ni pisar piezas, y sin scroll horizontal. Además de la página,
// guarda el dibujo (`-dibujo.png`) en las escenas que lo piden y la ficha abierta (`-ficha.png`).
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');

const [carpeta, base = 'http://127.0.0.1:4173/', filtro = ''] = process.argv.slice(2);
mkdirSync(carpeta, { recursive: true });
const VISTAS = {
  movil: { viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 },
  escritorio: { viewport: { width: 1366, height: 768 }, deviceScaleFactor: 1 },
};
const G = 'tema=glucemia';
const IC = 'tema=insuficiencia-cardiaca';
const N = 'tema=natremia';
const T2 = 'resistenciaInsulina:1,deficitInsulina:0.3';
const tocar = (sel) => (page) => page.evaluate((s) => document.querySelector(s)?.click(), sel);
const elegir = (id) => tocar(`.mando[data-causa="${id}"] .placa`);
// En el móvil, «Comprobar» está en la nota del reto, que se abre con la barra.
const comprobar = async (page, vista) => {
  if (vista === 'movil') {
    await page.evaluate(() => document.querySelector('.barra-nota[data-nivel="reto"]')?.click());
    await page.waitForTimeout(300);
  }
  await page.evaluate(() => document.querySelector('[data-accion="comprobar"]')?.click());
  if (vista === 'movil') {
    await page.waitForTimeout(300);
    await page.keyboard.press('Escape');
  }
};
// En el móvil, abrir la nota del reto (enunciado, regla del tipo de diabetes y pistas).
const notaReto = async (page, vista) => {
  if (vista === 'movil') await page.evaluate(() => document.querySelector('.barra-nota[data-nivel="reto"]')?.click());
};
const verAnalitica = (page, vista) => page.evaluate((movil) => {
  if (movil) document.getElementById('pestana-analitica')?.click();
  else document.querySelector('.panel-analitica')?.scrollIntoView({ block: 'center' });
}, vista === 'movil');
const ficha = (id) => (page) => page.evaluate((x) => document.querySelector(`.analito[data-ficha="${x}"], .placa[data-ficha="${x}"], [data-ficha="${x}"]`)?.click(), id);
// [nombre, fragmento, acciones (en orden), valores orientativos activados, captura del dibujo]
const ESCENAS = [
  // Retos sin corregir y corregidos: que el dibujo no dé la respuesta (T1).
  ['g-reto-1-tipo1-sin-corregir', `${G}&reto=1`, [notaReto], false, true],
  ['g-reto-1-corregido', `${G}&reto=1`, [elegir('deficitInsulina'), comprobar], false, true],
  // G8d (Y3): el reto 2 corregido con valores (≈ 135 mg/dL).
  ['g-reto-2-corregido-valores', `${G}&reto=2`, [elegir('resistenciaInsulina'), comprobar, verAnalitica], true],
  ['g-reto-6-a-medias', `${G}&reto=6`, [elegir('resistenciaInsulina'), comprobar]],
  ['g-reto-8-sin-corregir', `${G}&reto=8`, [notaReto], false, true],
  ['g-reto-8-corregido-valores', `${G}&reto=8`, [elegir('resistenciaInsulina'), elegir('deficitInsulina'), elegir('ayuno'), comprobar, verAnalitica], true],
  ['g-reto-9-horas-sin-corregir', `${G}&reto=9`, [], false, true],
  ['g-reto-9-horas-corregido', `${G}&reto=9`, [elegir('deficitInsulina'), comprobar]],
  // G8d (Y10): el reto 10 sin corregir en «Horas» y en «Días» (así llegó, la pista 1).
  ['g-reto-10-horas-sin-corregir', `${G}&reto=10`, [notaReto], false, true],
  ['g-reto-10-dias-sin-corregir', `${G}&reto=10`, [tocar('[data-escala="dias"]')], false, true],
  ['g-reto-11-antes-corregido-hba1c', `${G}&reto=11`, [elegir('deficitInsulina'), elegir('estresAgudo'), comprobar, verAnalitica], true],
  ['g-reto-13-al-terminar-sin-corregir', `${G}&reto=13`, [], false, true],
  ['g-reto-13-corregido', `${G}&reto=13`, [elegir('deficitInsulina'), elegir('comida'), comprobar]],
  // Valores orientativos con las dos unidades (U11) y «Horas» (U12).
  ['g-valores-tipo2', `${G}&c=${T2}`, [verAnalitica], true],
  ['g-valores-ficha-glucemia', `${G}&c=${T2}`, [ficha('glucemia')], true],
  ['g-valores-ficha-hba1c', `${G}&c=${T2}`, [ficha('hba1c')], true],
  // G8d (Z1 y D1): la ficha de la glucemia fuera del estado estable, con la aclaración del momento.
  ['g-valores-ficha-glucemia-horas', `${G}&c=deficitInsulina:1&f=insulinaBasal:0.7,insulinaRapida:0.5&t=horas&pa=cronica`, [ficha('glucemia')], true],
  ['g-valores-horas-bolo', `${G}&c=deficitInsulina:1&f=insulinaBasal:0.7,insulinaRapida:0.5&t=horas&pa=cronica`, [verAnalitica], true],
  ['g-ajustes-nota-valores', `${G}&c=${T2}`, [tocar('.boton-ajustes')], true],
  // Una nota y una interacción.
  ['g-nota-estres-deficit-dias', `${G}&c=deficitInsulina:0.5,estresAgudo:1&t=dias`, []],
  ['g-interaccion-sulfonilurea-rinon', `${G}&c=resistenciaInsulina:0.6,deficitInsulina:0.3,caidaFiltracion:1&f=sulfonilurea:1`, []],
  // Los otros temas, sin cambios.
  // G8d (D1): en los otros tres temas, una ficha con valores, con la aclaración en su párrafo.
  ['ic-ficha-ntprobnp-valores', `${IC}&c=danoMiocardio:1`, [ficha('ntprobnp')], true],
  ['n-ficha-natremia-valores', `${N}&c=adhAutonoma:1`, [ficha('natremia')], true],
  ['h-ficha-creatinina-valores', 'c=caidaFiltracion:1', [ficha('creatinina')], true],
];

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
for (const [vista, opciones] of Object.entries(VISTAS)) {
  for (const [nombre, fragmento, acciones, valores, dibujo] of ESCENAS) {
    if (filtro && !`${vista}-${nombre}`.includes(filtro)) continue;
    const ctx = await browser.newContext({ ...opciones, reducedMotion: 'reduce' });
    if (valores) await ctx.addInitScript(() => {
      for (const t of ['', 'natremia-', 'insuficiencia-cardiaca-', 'glucemia-']) localStorage.setItem(`radiostasis-${t}valores`, 'si');
    });
    const page = await ctx.newPage();
    const errores = [];
    page.on('pageerror', (e) => errores.push(e.message));
    await page.goto(`${base}#${fragmento}`);
    await page.waitForTimeout(900);
    await page.evaluate(() => document.querySelector('.tira-compartido:not([hidden]) .boton-ocultar')?.click());
    for (const a of acciones) {
      await a(page, vista);
      await page.waitForTimeout(300);
    }
    await page.addStyleTag({ content: '*{animation-play-state:paused!important;transition:none!important}' });
    await page.waitForTimeout(500);
    const desborda = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    const fallos = await page.evaluate(comprobarRotulos);
    total += fallos.length + (desborda > 0 ? 1 : 0) + errores.length;
    await page.screenshot({ path: `${carpeta}/${vista}-${nombre}.png`, fullPage: vista === 'movil' });
    if (dibujo) {
      const el = page.locator('.vista-glucemia').first();
      if (await el.count()) await el.evaluate((e) => e.scrollIntoView({ block: 'center' }));
      await el.screenshot({ path: `${carpeta}/${vista}-${nombre}-dibujo.png` }).catch(() => {});
    }
    const abierta = page.locator('dialog.ficha[open]').first();
    if (await abierta.count()) await abierta.screenshot({ path: `${carpeta}/${vista}-${nombre}-ficha.png` }).catch(() => {});
    console.log(`${vista}-${nombre}`, desborda > 0 ? `DESBORDA +${desborda}px` : 'ok', fallos.join(' | '), errores.join(' | '));
    await ctx.close();
  }
}
await browser.close();
console.log(total ? `${total} fallos` : 'cero fallos');
