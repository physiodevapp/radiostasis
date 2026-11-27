// Capturas de la fase N8b y N8d (uso docente de la natremia; la hipertensión, sin cambios). Uso:
//   node scripts/capturas-n8.mjs <carpeta> [url] [filtro]
// Necesita el servidor en marcha (npm run dev o npx vite preview) y Playwright. Es una herramienta de revisión.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { mkdirSync } from 'node:fs';

const [carpeta, base = 'http://127.0.0.1:5173/', filtro = ''] = process.argv.slice(2);
mkdirSync(carpeta, { recursive: true });
const VISTAS = {
  movil: { viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
  escritorio: { viewport: { width: 1366, height: 768 }, deviceScaleFactor: 2 },
};
const N = 'tema=natremia';
// Reto del profesor en «Horas» con partida aguda (SIADH agudo con hipertónico): se abre con la aguda.
const PROFESOR_AGUDA = 'reto=Yz1hZGhBdXRvbm9tYToxJmY9c2FsaW5vSGlwZXJ0b25pY286MSZ0PWhvcmFzJnBhPWFndWRhJnA9TXVqZXIgZGUgNzAgYcOxb3MgY29uIGVsIHNvZGlvIG11eSBiYWpvIGRlc2RlIGVzdGEgbWHDsWFuYSAoYWd1ZGEpLiBMZSBwb25lbiBzYWxpbm8gaGlwZXJ0w7NuaWNvIGEgZG9zaXMgcGxlbmEuIMK_UXXDqSB0ZW7DrWE_Jng9U0lBREggYWd1ZG86IGxhIGPDqWx1bGEgZGVsIGNlcmVicm8gbm8gc2UgaGFiw61hIGFkYXB0YWRvLCBhc8OtIHF1ZSBubyBzZSBlbmNvZ2UgYWwgY29ycmVnaXIu';
const pestana = (p) => (page) => page.evaluate((x) => (document.getElementById(`pestana-${x}`) ?? document.getElementById(`pestana-panel-${x}`))?.click(), p);
const tocar = (sel) => (page) => page.evaluate((s) => document.querySelector(s)?.click(), sel);
const comprobar = tocar('[data-accion="comprobar"]');
// N8d (revisión de la N8c): con los valores, la analítica a la vista (en el móvil, su pestaña; en el escritorio, desplazada hasta ella).
const verAnalitica = (page, vista) => page.evaluate((movil) => {
  if (movil) document.getElementById('pestana-analitica')?.click();
  else document.querySelector('.panel-analitica')?.scrollIntoView({ block: 'center' });
}, vista === 'movil');
const verNota = (page) => page.evaluate(() => document.querySelector('.barra-nota, .movil-barra')?.click());
// [nombre, fragmento, acciones (en orden), valores orientativos activados]
const ESCENAS = [
  ['n-reto-1-sin-corregir', `${N}&reto=1`, []],
  ['n-reto-5-respuesta-con-extremo', `${N}&reto=5`, [pestana('causas'), tocar('.mando[data-causa="adhAutonoma"] .placa'), tocar('.mando[data-causa="adhAutonoma"] .placa')]],
  ['n-reto-5-corregido', `${N}&reto=5`, [tocar('.mando[data-causa="adhAutonoma"] .placa'), tocar('.mando[data-causa="adhAutonoma"] .placa'), comprobar]],
  ['n-reto-11-horas-corregido', `${N}&reto=11`, [tocar('.mando[data-causa="adhAutonoma"] .placa'), comprobar]],
  ['n-reto-11-otra-escala', `${N}&reto=11`, [tocar('button[data-escala="estable"]')]],
  ['n-reto-12-bebida-oculta', `${N}&reto=12`, [pestana('ejercicio'), tocar('.mando[data-causa="bebidaPrueba"] .placa')]],
  ['n-reto-12-corregido', `${N}&reto=12`, [tocar('.mando[data-causa="bebidaPrueba"] .placa'), comprobar]],
  ['n-reto-profesor-horas-aguda', `${N}&${PROFESOR_AGUDA}`, []],
  // N8d: Y18 (la bebida neutralizada en el dibujo), Y1–Y3 y Y14 (reto 13 corregido con la respuesta equivocada).
  ['n-reto-12-bebida-neutralizada', `${N}&reto=12`, []],
  ['n-reto-13-sin-corregir', `${N}&reto=13`, []],
  ['n-reto-13-corregido', `${N}&reto=13`, [tocar('.mando[data-causa="bebidaPrueba"] .placa'), comprobar]],
  ['n-valores-siadh-hipertonico-horas', `${N}&c=adhAutonoma:1&f=salinoHipertonico:1&t=horas`, [verAnalitica], true],
  ['n-valores-maraton-de-mas-horas', `${N}&e=pruebaResistencia:0.6,bebidaPrueba:1&t=horas`, [verAnalitica], true],
  ['n-valores-suprarrenal', `${N}&c=suprarrenal:1`, [verAnalitica], true],
  // N8d: Z2 y Z3, el aviso de «precaución» (SIADH con hipertónico a 0,7: sube ≈ 7), y Z4, la nota fija de Ajustes.
  ['n-aviso-precaucion', `${N}&c=adhAutonoma:1&f=salinoHipertonico:0.7&t=horas`, [], true],
  ['n-ajustes-nota-valores', `${N}&c=adhAutonoma:1`, [tocar('.boton-ajustes')], true],
  ['n-nota-poca-sal-siadh', `${N}&c=adhAutonoma:1,sal:-1`, []],
  ['n-interaccion-desmopresina-polidipsia', `${N}&c=polidipsia:1&f=desmopresina:1&t=dias`, []],
  ['h-hipertension-sin-cambios', 'c=hiperaldo:1&f=espironolactona:1', []],
  ['h-hipertension-reto-1', 'reto=1', []],
  ['h-hipertension-valores', 'c=hiperaldo:1', [verAnalitica], true],
];

const browser = await chromium.launch();
for (const [vista, opciones] of Object.entries(VISTAS)) {
  for (const [nombre, fragmento, acciones, valores] of ESCENAS) {
    if (filtro && !`${vista}-${nombre}`.includes(filtro)) continue;
    const ctx = await browser.newContext(opciones);
    if (valores) await ctx.addInitScript(() => { localStorage.setItem('radiostasis-natremia-valores', 'si'); localStorage.setItem('radiostasis-valores', 'si'); });
    const page = await ctx.newPage();
    const errores = [];
    page.on('pageerror', (e) => errores.push(e.message));
    await page.goto(`${base}#${fragmento}`);
    await page.waitForTimeout(800);
    await page.evaluate(() => document.querySelector('.tira-compartido:not([hidden]) .boton-ocultar')?.click());
    for (const a of acciones) {
      await a(page, vista);
      await page.waitForTimeout(250);
    }
    await page.addStyleTag({ content: '*{animation-play-state:paused!important;transition:none!important}' });
    await page.waitForTimeout(500);
    const desborda = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    await page.screenshot({ path: `${carpeta}/${vista}-${nombre}.png`, fullPage: vista !== 'escritorio' });
    console.log(`${vista}-${nombre}`, desborda > 0 ? `DESBORDA +${desborda}px` : 'ok', errores.join(' | '));
    await ctx.close();
  }
}
await browser.close();
