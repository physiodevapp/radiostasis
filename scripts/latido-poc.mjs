// Fotogramas del latido de la vista «corazón» (rediseño gráfico). Uso:
//   node scripts/latido-poc.mjs <carpeta> [url]
// Necesita el servidor en marcha (npx vite preview) y Playwright. Es una herramienta de revisión.
// Para cada escena, para todas las animaciones (Web Animations) en unos instantes del primer latido
// del ciclo —en fracciones del periodo T— y recorta el corazón del móvil (412 × 915, deviceScaleFactor 1).
// Deja un PNG por fotograma (`<escena>-<fase>.png`); `tools/fondos/tira.py` los junta en una tira.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { mkdirSync } from 'node:fs';

const [carpeta, base = 'http://127.0.0.1:4173/'] = process.argv.slice(2);
mkdirSync(carpeta, { recursive: true });
const IC = 'tema=insuficiencia-cardiaca';
// Instantes (en periodos desde el inicio del ciclo) y su nombre. El ciclo empieza con la sístole del primer latido;
// la contracción de la aurícula es la del final del intervalo anterior (al final del ciclo).
const FASES_NORMAL = [
  ['1-diastasis', 5.7],
  ['2-auricula', 5.95],
  ['3-isovolumetrica', 0.05],
  ['4-eyeccion', 0.2],
  ['5-fin-sistole', 0.32],
  ['6-final-oleada', 0.4],
  ['7-llenado-rapido', 0.5],
];
const ESCENAS = [
  ['latido-caso-1', `${IC}&c=danoMiocardio:1&t=minutos`, FASES_NORMAL],
  ['latido-normal', `${IC}`, FASES_NORMAL],
  // Con fibrilación: intervalos irregulares; la aurícula tiembla (no se contrae).
  ['latido-caso-9', `${IC}&c=fibrilacionAuricular:1,edad:1,hipertensionCronica:0.6`, [['1-diastole', 0.6], ['2-sistole', 0.2], ['3-fin-sistole', 0.3], ['4-otro-latido', 0.7 + 0.15], ['5-diastole-larga', 1.9]]],
];

const browser = await chromium.launch();
for (const [nombre, fragmento, fases] of ESCENAS) {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.goto(`${base}#${fragmento}`);
  await page.waitForTimeout(1200);
  await page.evaluate(() => document.querySelector('.tira-compartido:not([hidden]) .boton-ocultar')?.click());
  const el = page.locator('.vista-corazon-svg').first();
  await el.evaluate((e) => e.scrollIntoView({ block: 'center' }));
  for (const [fase, t] of fases) {
    const info = await page.evaluate((t) => {
      const svg = document.querySelector('.vista-corazon-svg');
      const anims = svg.getAnimations({ subtree: true });
      // La duración de las del latido es la del ciclo de seis latidos; el periodo T, la de un intervalo medio.
      const ciclo = Math.max(...anims.map((a) => a.effect.getTiming().duration).filter((d) => d < 60000));
      const T = ciclo / 6;
      for (const a of anims) {
        a.pause();
        const d = a.effect.getTiming().duration;
        a.currentTime = d === ciclo ? t * T : (t * T) % d;
      }
      return `${anims.length} animaciones · ciclo ${Math.round(ciclo)} ms`;
    }, t);
    await page.waitForTimeout(80);
    await el.screenshot({ path: `${carpeta}/${nombre}-${fase}.png` });
    console.log(`${nombre}-${fase}`, info);
  }
  await ctx.close();
}
await browser.close();
