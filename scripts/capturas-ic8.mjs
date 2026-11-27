// Capturas de la fase IC8b (uso docente de la insuficiencia cardíaca; la hipertensión y la natremia, sin cambios), con las de la IC8d. Uso:
//   node scripts/capturas-ic8.mjs <carpeta> [url] [filtro]
// Necesita el servidor en marcha (npm run dev o npx vite preview) y Playwright. Es una herramienta de revisión.
// Además de la página, guarda la ficha abierta (`-ficha.png`) si la escena abre una, y el dibujo (`-dibujo.png`) en las escenas que lo piden.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { mkdirSync } from 'node:fs';

const [carpeta, base = 'http://127.0.0.1:5173/', filtro = ''] = process.argv.slice(2);
mkdirSync(carpeta, { recursive: true });
const VISTAS = {
  movil: { viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
  escritorio: { viewport: { width: 1366, height: 768 }, deviceScaleFactor: 2 },
};
const IC = 'tema=insuficiencia-cardiaca';
const N = 'tema=natremia';
const pestana = (p) => (page) => page.evaluate((x) => (document.getElementById(`pestana-${x}`) ?? document.getElementById(`pestana-panel-${x}`))?.click(), p);
const tocar = (sel) => (page) => page.evaluate((s) => document.querySelector(s)?.click(), sel);
const elegir = (id) => tocar(`.mando[data-causa="${id}"] .placa`);
// IC8d: en el móvil, «Comprobar» está en la nota del reto, que se abre con la barra.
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
const verAnalitica = (page, vista) => page.evaluate((movil) => {
  if (movil) document.getElementById('pestana-analitica')?.click();
  else document.querySelector('.panel-analitica')?.scrollIntoView({ block: 'center' });
}, vista === 'movil');
const fichaPerfil = (page) => page.evaluate(() => document.querySelector('.cz-perfil-boton')?.click());
const ficha = (id) => (page) => page.evaluate((x) => document.querySelector(`.placa[data-ficha="${x}"], [data-ficha="${x}"]`)?.click(), id);
// [nombre, fragmento, acciones (en orden), valores orientativos activados, captura del dibujo]
const ESCENAS = [
  ['ic-reto-1-minutos-sin-corregir', `${IC}&reto=1`, []],
  ['ic-reto-1-corregido', `${IC}&reto=1`, [elegir('danoMiocardio'), comprobar]],
  // IC8d (Y1 de la IC8c): los rótulos del dibujo sin «fibrila» ni «estrecha» hasta corregir.
  ['ic-reto-2-fibrilacion-sin-corregir', `${IC}&reto=2`, [], false, true],
  ['ic-reto-2-corregido', `${IC}&reto=2`, [elegir('fibrilacionAuricular'), comprobar], false, true],
  ['ic-reto-5-estenosis-sin-corregir', `${IC}&reto=5`, [], false, true],
  ['ic-reto-5-corregido', `${IC}&reto=5`, [elegir('estenosisAortica'), comprobar], false, true],
  ['ic-reto-11-tres-causas-sin-corregir', `${IC}&reto=11`, [], false, true],
  ['ic-reto-7-a-medias', `${IC}&reto=7`, [elegir('danoMiocardio'), elegir('sal'), comprobar]],
  ['ic-reto-10-horas-aguda-sin-corregir', `${IC}&reto=10`, []],
  ['ic-reto-10-horas-aguda-corregido', `${IC}&reto=10`, [elegir('danoMiocardio'), comprobar]],
  ['ic-reto-11-tres-causas-corregido', `${IC}&reto=11`, [elegir('edad'), elegir('hipertensionCronica'), elegir('fibrilacionAuricular'), comprobar], false, true],
  ['ic-reto-12-durante-sin-corregir', `${IC}&reto=12`, []],
  ['ic-reto-12-antes-nota-momento', `${IC}&reto=12`, [tocar('button[data-momento="antes"]')]],
  ['ic-reto-12-corregido', `${IC}&reto=12`, [elegir('danoMiocardio'), comprobar]],
  ['ic-reto-13-entrenamiento-corregido', `${IC}&reto=13`, [elegir('danoMiocardio'), comprobar]],
  ['ic-valores-descompensada-dias', `${IC}&c=danoMiocardio:1&t=dias`, [verAnalitica], true],
  ['ic-valores-minutos-sin-cifra', `${IC}&c=danoMiocardio:1&t=minutos`, [verAnalitica], true],
  ['ic-valores-horas-reto-10', `${IC}&c=danoMiocardio:1&f=asaIntravenosa:1,nitroglicerina:0.7&t=horas`, [verAnalitica], true],
  ['ic-valores-sesion-fe-conservada', `${IC}&c=edad:1,hipertensionCronica:0.6&e=sesionAerobica:0.5&m=durante`, [verAnalitica], true],
  ['ic-valores-frio-ficha-perfil', `${IC}&c=edad:1,hipertensionCronica:0.6`, [fichaPerfil], true],
  ['ic-valores-ficha-presion-llenado', `${IC}&c=danoMiocardio:0.4`, [ficha('presionLlenado')], true],
  ['ic-ajustes-nota-valores', `${IC}&c=danoMiocardio:0.4`, [tocar('.boton-ajustes')], true],
  ['ic-nota-fibrilacion-rigido', `${IC}&c=edad:1,hipertensionCronica:0.6,fibrilacionAuricular:1&t=horas&pa=cronica`, []],
  ['ic-nota-muy-poca-sal', `${IC}&c=danoMiocardio:0.4,sal:-1`, []],
  // IC8d (Z1 de la IC8c): una nota que cuenta algo que tarda años, en «Minutos».
  ['ic-nota-edad-hipertension-minutos', `${IC}&c=edad:1,hipertensionCronica:0.6&t=minutos`, []],
  ['ic-interaccion-ieca-ara2', `${IC}&c=danoMiocardio:0.6&f=ieca:1,ara2:1`, []],
  ['ic-interaccion-asa-iv-tiazida-horas', `${IC}&c=danoMiocardio:1&f=asaIntravenosa:1,tiazida:1&t=horas`, []],
  ['n-natremia-reto-1', `${N}&reto=1`, []],
  ['n-natremia-valores-siadh', `${N}&c=adhAutonoma:1`, [verAnalitica], true],
  ['h-hipertension-sin-cambios', 'c=hiperaldo:1&f=espironolactona:1', []],
  ['h-hipertension-reto-1', 'reto=1', []],
];

const browser = await chromium.launch();
for (const [vista, opciones] of Object.entries(VISTAS)) {
  for (const [nombre, fragmento, acciones, valores, dibujo] of ESCENAS) {
    if (filtro && !`${vista}-${nombre}`.includes(filtro)) continue;
    const ctx = await browser.newContext(opciones);
    if (valores) await ctx.addInitScript(() => {
      for (const t of ['', 'natremia-', 'insuficiencia-cardiaca-']) localStorage.setItem(`radiostasis-${t}valores`, 'si');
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
    await page.screenshot({ path: `${carpeta}/${vista}-${nombre}.png`, fullPage: vista !== 'escritorio' });
    if (dibujo) await page.locator('.vista-corazon').first().screenshot({ path: `${carpeta}/${vista}-${nombre}-dibujo.png` }).catch(() => {});
    const abierta = page.locator('dialog.ficha[open]').first();
    if (await abierta.count()) await abierta.screenshot({ path: `${carpeta}/${vista}-${nombre}-ficha.png` }).catch(() => {});
    console.log(`${vista}-${nombre}`, desborda > 0 ? `DESBORDA +${desborda}px` : 'ok', errores.join(' | '));
    await ctx.close();
  }
}
await browser.close();
