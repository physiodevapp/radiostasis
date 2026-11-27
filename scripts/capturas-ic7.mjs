// Capturas del ejercicio de la insuficiencia cardíaca (fase IC7c,
// docs/insuficiencia-cardiaca/propuesta-ic7.md v0.2): la sesión en el sano, la FE
// reducida y la conservada; los dos avisos (descompensado y presión que no sube),
// la estenosis aórtica, al terminar, el entrenamiento, el betabloqueante, la pestaña
// «Ejercicio», la ficha del entrenamiento y la hipertensión y la natremia sin cambios. Uso:
//   node scripts/capturas-ic7.mjs <carpeta> [url] [filtro]
// Hecho a partir de scripts/capturas-ic6.mjs (tratamientos, IC6c).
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
  ['ic-c41-sano-sesion', `${IC}&e=sesionAerobica:0.5&m=durante`],
  ['ic-c42-fe-reducida-sesion', `${IC}&c=danoMiocardio:0.4&e=sesionAerobica:0.5&m=durante`],
  ['ic-c42-pestana-ejercicio', `${IC}&c=danoMiocardio:0.4&e=sesionAerobica:0.5&m=durante`, 'ejercicio'],
  ['ic-c43-fe-conservada-sesion', `${IC}&c=edad:1,hipertensionCronica:0.6&e=sesionAerobica:0.5&m=durante`],
  ['ic-c44-edad-sesion', `${IC}&c=edad:1&e=sesionAerobica:0.5&m=durante`],
  ['ic-c45-descompensado-dos-avisos', `${IC}&c=danoMiocardio:1&e=sesionAerobica:0.5&m=durante`],
  ['ic-c46-sal-aviso-tope', `${IC}&c=danoMiocardio:0.4,sal:1&e=sesionAerobica:0.5&m=durante`],
  ['ic-c47-al-terminar', `${IC}&c=danoMiocardio:0.4&e=sesionAerobica:0.5&m=despues`],
  ['ic-c48-rehabilitacion', `${IC}&c=danoMiocardio:0.4&e=entrenoAerobico:1`],
  ['ic-c48-rehabilitacion-pestana', `${IC}&c=danoMiocardio:0.4&e=entrenoAerobico:1`, 'ejercicio'],
  ['ic-c49-rehabilitacion-fe-conservada', `${IC}&c=edad:1,hipertensionCronica:0.6&e=entrenoAerobico:1`],
  ['ic-c50-entrenado-en-la-sesion', `${IC}&c=danoMiocardio:0.4&e=entrenoAerobico:1,sesionAerobica:0.5&m=durante`],
  ['ic-c52-betabloqueante-sesion', `${IC}&c=danoMiocardio:0.4&f=betabloqueante:1&e=sesionAerobica:0.5&m=durante`],
  ['ic-c53-sano-a-tope', `${IC}&e=sesionAerobica:1&m=durante`],
  // IC7d (L5): el entrenamiento a tope con la sal; el aviso sale aunque el sodio baje del tope.
  ['ic-c54-sal-entrenado-aviso', `${IC}&c=danoMiocardio:0.4,sal:1&e=entrenoAerobico:1`],
  ['ic-c55-estenosis-aviso', `${IC}&c=estenosisAortica:1&e=sesionAerobica:0.5&m=durante`],
  ['ic-c3-entrenamiento-aviso', `${IC}&c=danoMiocardio:1&e=entrenoAerobico:1`],
  ['ic-ficha-entrenamiento', `${IC}&c=danoMiocardio:0.4&e=entrenoAerobico:1`, 'ficha:entrenoAerobico'],
  ['h-hipertension-sin-cambios', 'c=sal:1&e=sesionAerobica:0.5&m=durante'],
  ['n-natremia-sin-cambios', 'tema=natremia&e=pruebaResistencia:0.6,bebidaPrueba:1&t=horas'],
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
    else if (pestana?.startsWith('ficha:')) await page.evaluate((id) => document.querySelector(`.placa[data-ficha="${id}"]`)?.click(), pestana.slice(6));
    else if (pestana) await page.evaluate((p) => (document.getElementById(`pestana-${p}`) ?? document.getElementById(`pestana-panel-${p}`))?.click(), pestana);
    if (letraGrande) await page.evaluate(escalarTexto, letraGrande);
    await page.addStyleTag({ content: '*{animation-play-state:paused!important;transition:none!important}' });
    await page.waitForTimeout(500);
    const desborda = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    await page.screenshot({ path: `${carpeta}/${vista}-${nombre}.png`, fullPage: vista !== 'escritorio' && vista !== 'escritorio-1920-letra-grande' });
    const dibujo = page.locator('.vista-corazon, .vista-natremia, .vasos').first();
    if (await dibujo.count()) await dibujo.screenshot({ path: `${carpeta}/${vista}-${nombre}-dibujo.png` });
    if (pestana === 'ficha-perfil' || pestana?.startsWith('ficha:')) await page.locator('dialog.ficha[open]').first().screenshot({ path: `${carpeta}/${vista}-${nombre}-ficha.png` });
    const perfil = page.locator('.dial-perfil').first();
    if (await perfil.count()) await perfil.screenshot({ path: `${carpeta}/${vista}-${nombre}-perfil.png`, timeout: 3000 }).catch(() => {});
    console.log(`${vista}-${nombre}`, desborda > 0 ? `DESBORDA +${desborda}px` : 'ok', errores.join(' | '));
    await ctx.close();
  }
}
await browser.close();
