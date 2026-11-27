// Capturas de los tratamientos de la insuficiencia cardíaca (fase IC6c,
// docs/insuficiencia-cardiaca/propuesta-ic6.md): casos de los pilares, «Horas» con la
// partida aguda (la del tema) y la crónica desde el tope, el aviso de potasio, la
// pestaña «Tratamientos» y la hipertensión y la natremia sin cambios. Uso:
//   node scripts/capturas-ic6.mjs <carpeta> [url] [filtro]
// Hecho a partir de scripts/capturas-ic5.mjs (vista «corazón», IC5).
// Además de la página, guarda el dibujo solo (`-dibujo.png`) y el perfil (`-perfil.png`).
// Necesita el servidor en marcha (npm run dev o vite preview) y Playwright. Es una herramienta de revisión.
// Con `reducedMotion: 'reduce'` el latido no arranca: la captura enseña los dos contornos fijos.
// IC5b (revisión de Fable, P1–P3): `ficha-perfil` abre la ficha del perfil tocando el plano
// (guarda también `-ficha.png`); `bajar-perfil` toca la etiqueta de la cabecera de «Corazón».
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
const IC = 'tema=insuficiencia-cardiaca';
// [nombre, fragmento, pestaña que se abre (opcional)]
const ESCENAS = [
  ['ic-c16-pilares', `${IC}&c=danoMiocardio:0.6&f=arni:1,betabloqueante:1,espironolactona:1,isglt2:1`],
  ['ic-c16-pilares-pestana', `${IC}&c=danoMiocardio:0.6&f=arni:1,betabloqueante:1,espironolactona:1,isglt2:1`, 'farmacos'],
  ['ic-c38-abandono', `${IC}&c=danoMiocardio:0.6`],
  ['ic-c17-pilares-y-asa-de-mas', `${IC}&c=danoMiocardio:0.6&f=arni:1,betabloqueante:1,espironolactona:1,isglt2:1,diureticoAsa:0.5`],
  ['ic-c18-pilares-dano-a-tope', `${IC}&c=danoMiocardio:1&f=arni:1,betabloqueante:1,espironolactona:1,isglt2:1`],
  ['ic-c19-pilares-y-asa', `${IC}&c=danoMiocardio:1&f=arni:1,betabloqueante:1,espironolactona:1,isglt2:1,diureticoAsa:0.5`],
  ['ic-c22-arni-bnp', `${IC}&c=danoMiocardio:0.6&f=arni:1,betabloqueante:1,espironolactona:1,isglt2:1`],
  ['ic-c30-fe-conservada-pilares', `${IC}&c=edad:1,hipertensionCronica:0.6&f=arni:1,betabloqueante:1,espironolactona:1,isglt2:1`],
  ['ic-c27-asa-iv-horas-aguda', `${IC}&c=danoMiocardio:1&f=asaIntravenosa:1&t=horas`],
  ['ic-c28-asa-y-nitroglicerina-horas', `${IC}&c=danoMiocardio:1&f=asaIntravenosa:1,nitroglicerina:1&t=horas`, 'farmacos'],
  ['ic-c40-asa-iv-desde-el-tope', `${IC}&c=danoMiocardio:1&f=asaIntravenosa:1&t=horas&pa=cronica`],
  ['ic-c25-betabloqueante-horas', `${IC}&c=danoMiocardio:1&f=betabloqueante:1&t=horas`],
  ['ic-c35-fibrilacion-que-empieza', `${IC}&c=edad:1,hipertensionCronica:0.6,fibrilacionAuricular:1&t=horas&pa=cronica`],
  ['ic-c33-aviso-potasio', `${IC}&c=danoMiocardio:0.4,caidaFiltracion:1&f=ieca:1,espironolactona:1`],
  ['ic-asa-iv-fuera-de-horas', `${IC}&c=danoMiocardio:1&f=asaIntravenosa:1`, 'farmacos'],
  ['ic-ieca-con-arni', `${IC}&c=danoMiocardio:0.6&f=ieca:1,arni:1`],
  ['h-hipertension-sin-cambios', 'c=hiperaldo:1&f=espironolactona:1'],
  ['n-natremia-sin-cambios', 'tema=natremia&c=adhAutonoma:1&f=salinoHipertonico:1&t=horas'],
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
    const ctx = await browser.newContext({ ...opciones, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    const errores = [];
    page.on('pageerror', (e) => errores.push(e.message));
    await page.goto(`${base}#${fragmento}`);
    await page.waitForTimeout(800);
    // Sin la tira «Caso compartido» (se abrió por enlace).
    await page.evaluate(() => document.querySelector('.tira-compartido:not([hidden]) .boton-ocultar')?.click());
    if (pestana === 'ficha-perfil') await page.click('.cz-perfil-boton');
    else if (pestana === 'bajar-perfil') await page.evaluate(() => document.querySelector('.cz-cabecera-perfil')?.click());
    else if (pestana) await page.evaluate((p) => (document.getElementById(`pestana-${p}`) ?? document.getElementById(`pestana-panel-${p}`))?.click(), pestana);
    if (letraGrande) await page.evaluate(escalarTexto, letraGrande);
    await page.addStyleTag({ content: '*{animation-play-state:paused!important;transition:none!important}' });
    await page.waitForTimeout(500);
    const desborda = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    await page.screenshot({ path: `${carpeta}/${vista}-${nombre}.png`, fullPage: vista !== 'escritorio' && vista !== 'escritorio-1920-letra-grande' });
    const dibujo = page.locator('.vista-corazon, .vista-natremia, .vasos').first();
    if (await dibujo.count()) await dibujo.screenshot({ path: `${carpeta}/${vista}-${nombre}-dibujo.png` });
    if (pestana === 'ficha-perfil') await page.locator('dialog.ficha[open]').first().screenshot({ path: `${carpeta}/${vista}-${nombre}-ficha.png` });
    const perfil = page.locator('.dial-perfil').first();
    if (await perfil.count()) await perfil.screenshot({ path: `${carpeta}/${vista}-${nombre}-perfil.png`, timeout: 3000 }).catch(() => {});
    console.log(`${vista}-${nombre}`, desborda > 0 ? `DESBORDA +${desborda}px` : 'ok', errores.join(' | '));
    await ctx.close();
  }
}
await browser.close();
