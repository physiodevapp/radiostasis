// Capturas de la prueba de concepto del rediseño gráfico (la vista «corazón» sobre el fondo anatómico). Uso:
//   node scripts/capturas-poc.mjs <carpeta> [url] [filtro]
// Necesita el servidor en marcha (npx vite preview) y Playwright. Es una herramienta de revisión.
// Móvil 412 × 915 y escritorio 1366 × 768 a media resolución (deviceScaleFactor 1); en el repositorio
// (docs/rediseno/capturas-poc/) quedan con 256 colores (Pillow: `quantize(256)`). Por escena, la página y el dibujo
// (`-dibujo.png`). Comprueba el scroll horizontal, los errores de la página, que el fondo se ha cargado y que los
// rótulos del dibujo caben en el viewBox y no se pisan (con `getBBox`, la medida real).
// El latido se captura en pausa (como se lee sin animación); sus fotogramas, con scripts/latido-poc.mjs.
// «escritorio-letra-grande» multiplica por 1,3 la letra de todo el HTML (como Chrome en Android); el SVG no crece.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { mkdirSync } from 'node:fs';

const [carpeta, base = 'http://127.0.0.1:4173/', filtro = ''] = process.argv.slice(2);
mkdirSync(carpeta, { recursive: true });
const VISTAS = {
  movil: { viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 },
  escritorio: { viewport: { width: 1366, height: 768 }, deviceScaleFactor: 1 },
  'escritorio-letra-grande': { viewport: { width: 1366, height: 768 }, deviceScaleFactor: 1, letraGrande: 1.3, solo: ['ic-caso-3'] },
  'movil-letra-grande': { viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1, letraGrande: 1.3, solo: ['ic-caso-9'] },
};
const IC = 'tema=insuficiencia-cardiaca';
// [nombre, fragmento]
const ESCENAS = [
  ['ic-caso-2', `${IC}&c=danoMiocardio:1&t=dias`],
  ['ic-caso-3', `${IC}&c=danoMiocardio:1`],
  ['ic-caso-5', `${IC}&c=hipertensionCronica:1`],
  ['ic-caso-9', `${IC}&c=fibrilacionAuricular:1,edad:1,hipertensionCronica:0.6`],
  ['ic-caso-11', `${IC}&c=danoMiocardio:0.4,sal:1`],
  ['ic-caso-13', `${IC}&c=sal:1`],
  ['ic-caso-7-estenosis', `${IC}&c=estenosisAortica:1`],
  ['ic-reto-5-sin-corregir', `${IC}&reto=5`],
  ['ic-normal', `${IC}`],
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

/** Rótulos del dibujo: los que se salen del viewBox y los que se pisan (cajas reales, no la estimación de los tests). */
const revisarRotulos = () => {
  const svg = document.querySelector('.vista-corazon-svg');
  if (!svg) return 'sin dibujo';
  const [x, y, w, hh] = svg.getAttribute('viewBox').split(' ').map(Number);
  const textos = [...svg.querySelectorAll('text[data-rotulo]')].filter((t) => t.getAttribute('display') !== 'none');
  const cajas = textos.map((t) => ({ id: t.dataset.rotulo, b: t.getBBox() }));
  const fuera = cajas.filter(({ b }) => b.x < x || b.y < y || b.x + b.width > x + w || b.y + b.height > y + hh).map((c) => c.id);
  const base = (id) => id.replace(/2$/, '');
  const pisan = [];
  for (let i = 0; i < cajas.length; i++)
    for (let j = i + 1; j < cajas.length; j++) {
      const a = cajas[i].b;
      const b = cajas[j].b;
      if (base(cajas[i].id) !== base(cajas[j].id) && a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height) pisan.push(`${cajas[i].id}/${cajas[j].id}`);
    }
  const img = svg.querySelector('image');
  return `${textos.length} rótulos${fuera.length ? ` · FUERA ${fuera}` : ''}${pisan.length ? ` · PISAN ${pisan}` : ''}${img ? '' : ' · SIN FONDO'}`;
};

const browser = await chromium.launch();
for (const [vista, { letraGrande, solo, ...opciones }] of Object.entries(VISTAS)) {
  for (const [nombre, fragmento] of ESCENAS) {
    if (solo && !solo.includes(nombre)) continue;
    if (filtro && !`${vista}-${nombre}`.includes(filtro)) continue;
    const ctx = await browser.newContext({ ...opciones, ...(process.env.REDUCIR ? { reducedMotion: 'reduce' } : {}) });
    const page = await ctx.newPage();
    const errores = [];
    page.on('pageerror', (e) => errores.push(e.message));
    const fondo = page.waitForResponse((r) => r.url().includes('fondos/corazon.webp'), { timeout: 5000 }).then((r) => r.status()).catch(() => 'no pedido');
    await page.goto(`${base}#${fragmento}`);
    await page.waitForTimeout(900);
    await page.evaluate(() => document.querySelector('.tira-compartido:not([hidden]) .boton-ocultar')?.click());
    if (letraGrande) await page.evaluate(escalarTexto, letraGrande);
    await page.addStyleTag({ content: '*{animation-play-state:paused!important;transition:none!important}' });
    // El latido es de Web Animations (no lo para el estilo de arriba): se captura en pausa, que es como se lee en estático.
    await page.evaluate(() => {
      const b = document.querySelector('.vista-corazon .boton-pausa');
      if (b && /Pausar/.test(b.textContent ?? '')) b.click();
    });
    await page.waitForTimeout(700);
    const desborda = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    const rotulos = await page.evaluate(revisarRotulos);
    const alto = await page.evaluate(() => Math.round(document.querySelector('.vista-corazon-svg')?.getBoundingClientRect().height ?? 0));
    await page.screenshot({ path: `${carpeta}/${vista}-${nombre}.png`, fullPage: vista.startsWith('movil') });
    const el = page.locator('.vista-corazon').first();
    if (await el.count()) {
      await el.evaluate((e) => e.scrollIntoView({ block: 'center' }));
      await el.screenshot({ path: `${carpeta}/${vista}-${nombre}-dibujo.png` }).catch(() => {});
    }
    console.log(`${vista}-${nombre}`, desborda > 0 ? `DESBORDA +${desborda}px` : 'sin scroll horizontal', `· fondo ${await fondo}`, `· dibujo ${alto} px`, `· ${rotulos}`, errores.join(' | '));
    await ctx.close();
  }
}
await browser.close();
