// Capturas del prototipo de la vista de la glucemia (fase G4; rehechas en la G3c con los valores del motor). Uso:
//   node scripts/capturas-g4.mjs [carpeta]
// Abre las páginas de docs/glucemia/prototipo/ con file:// (no necesita servidor) y Playwright. Es una herramienta de revisión.
// Por escena: la pantalla, el dibujo (`-dibujo.png`) y, en el móvil, la página entera (`-pagina.png`); además la galería,
// el mapa con todos los casos y el catálogo de piezas. En cada escena comprueba que no hay errores, que ningún rótulo se
// sale del viewBox ni pisa otro rótulo, una pieza o el tronco (`comprobarRotulos`, medido con getBBox) y que no hay
// scroll horizontal (en las escenas de la app). Sale con código 1 si algo falla.
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');

const raiz = fileURLToPath(new URL('../docs/glucemia/prototipo/', import.meta.url));
const carpeta = process.argv[2] ?? `${raiz}capturas`;
mkdirSync(carpeta, { recursive: true });
const url = (pagina, q = '') => pathToFileURL(`${raiz}${pagina}`).href + q;

const MOVIL = { viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 };
const ESCRITORIO = { viewport: { width: 1366, height: 768 } };
// [archivo, vista, parámetros de Glucemia.html]
const ESCENAS = [
  ['m-1-sano', MOVIL, '?caso=sano'],
  ['m-2-comida-minutos', MOVIL, '?caso=comida&escala=minutos'],
  ['m-3-ayuno-dias', MOVIL, '?caso=ayuno&escala=dias'],
  ['m-4-tipo1-dias', MOVIL, '?caso=tipo1&escala=dias'],
  ['m-4-tipo1-estable', MOVIL, '?caso=tipo1&escala=estable'],
  ['m-4-tipo1-dias-letra-grande', MOVIL, '?caso=tipo1&escala=dias&letra=1.3'],
  ['m-7-tipo2-estable', MOVIL, '?caso=tipo2&escala=estable'],
  ['m-9-estres-minutos', MOVIL, '?caso=estres&escala=minutos'],
  ['m-9-estres-dias', MOVIL, '?caso=estres&escala=dias'],
  ['e-1-sano', ESCRITORIO, '?caso=sano'],
  ['e-2-comida-minutos', ESCRITORIO, '?caso=comida&escala=minutos'],
  ['e-3-ayuno-dias', ESCRITORIO, '?caso=ayuno&escala=dias'],
  ['e-4-tipo1-dias', ESCRITORIO, '?caso=tipo1&escala=dias'],
  ['e-7-tipo2-estable', ESCRITORIO, '?caso=tipo2&escala=estable'],
  ['e-9-estres-minutos', ESCRITORIO, '?caso=estres&escala=minutos'],
  ['e-11-tipo1-infeccion-clasico', ESCRITORIO, '?caso=tipo1infeccion&escala=dias&tema=clasico'],
  ['e-15-renal-letra-grande', ESCRITORIO, '?caso=renal&escala=estable&letra=1.3'],
];
const GALERIAS = [
  ['galeria-estados', 'GlucemiaVista.html', 'comprobarTodo'],
  ['mapa-casos', 'GlucemiaMapa.html', null],
  ['piezas', 'GlucemiaPiezas.html', null],
];

const navegador = await chromium.launch();
const fallos = [];
async function abrir(vista, direccion, nombre, scroll = true) {
  const contexto = await navegador.newContext({ ...vista, reducedMotion: 'reduce' });
  const page = await contexto.newPage();
  page.on('pageerror', (e) => fallos.push(`${nombre}: ${e.message}`));
  page.on('console', (m) => m.type() === 'error' && fallos.push(`${nombre}: ${m.text()}`));
  await page.goto(direccion);
  await page.waitForTimeout(300);
  const ancho = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  if (scroll && ancho > 0) fallos.push(`${nombre}: scroll horizontal de ${ancho} px`);
  return { contexto, page };
}
for (const [nombre, vista, q] of ESCENAS) {
  const { contexto, page } = await abrir(vista, url('Glucemia.html', q), nombre);
  for (const f of await page.evaluate(() => window.comprobarRotulos())) fallos.push(`${nombre}: ${f}`);
  await page.screenshot({ path: `${carpeta}/${nombre}.png` });
  await page.locator('.gl-vista').first().screenshot({ path: `${carpeta}/${nombre}-dibujo.png` });
  if (vista === MOVIL) await page.screenshot({ path: `${carpeta}/${nombre}-pagina.png`, fullPage: true });
  await contexto.close();
}
for (const [nombre, pagina, comprobar] of GALERIAS) {
  // Las galerías son lienzos de revisión, no la app: no se mira su scroll.
  const { contexto, page } = await abrir({ viewport: { width: 1366, height: 768 } }, url(pagina), nombre, false);
  if (comprobar) for (const f of await page.evaluate((fn) => window[fn](), comprobar)) fallos.push(`${nombre}: ${f}`);
  await page.screenshot({ path: `${carpeta}/${nombre}.png`, fullPage: true });
  await contexto.close();
}
await navegador.close();
console.log(fallos.length ? fallos.join('\n') : `Sin fallos (${ESCENAS.length} escenas y ${GALERIAS.length} galerías) en ${carpeta}`);
process.exit(fallos.length ? 1 : 0);
