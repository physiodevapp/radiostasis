import { aporteRelacion, factorModula, flecha } from '../../motor/motor';
import type { Escala, Estado, Modelo, RelacionSuma } from '../../motor/tipos';

/**
 * Vista de la natremia (fase N5): de los valores del modelo (−1 a +1, 0 =
 * normal) a las propiedades del dibujo. Es la tabla «valor del modelo →
 * propiedad visual» de docs/natremia/vista-n4.md, con sus dos correcciones.
 * Sin DOM: lo usan el dibujo (vista.ts) y los tests.
 *
 * Coordenadas en el viewBox de la vista (800 × 380).
 */

export const ANCHO = 800;
export const ALTO = 380;
/** Depósitos: alto 180 (y de 70 a 250); lo normal, al 60 % (y = 142). */
export const NIVEL_NORMAL = 142;
/** Astrocito: centro y radio normal. */
export const CEREBRO = { cx: 690, cy: 172, r: 56 };
/** Osmolitos dentro de la célula del cerebro en lo normal. */
export const OSMOLITOS_NORMALES = 12;

/** Limita x al intervalo [a, b] (por defecto, de −1 a +1). Un valor que no es un número cuenta como 0. */
export const recorte = (x: number, a = -1, b = 1) => (Number.isFinite(x) ? Math.max(a, Math.min(b, x)) : 0);
const f1 = (n: number) => Math.round(n * 10) / 10;

/** Altura (y) del líquido de un depósito con el volumen v. */
export const nivel = (v: number) => f1(250 - 108 * (1 + 0.55 * recorte(v)));

/** Relaciones que meten agua en el cuerpo al beber, y la que da la referencia (la ingesta basal). */
export interface ConfigBebida {
  bebida: number[];
  referenciaBebida: number;
}

/**
 * Corrección 1 de vista-n4.md: lo que se bebe sale de los aportes del propio
 * modelo al agua corporal (la sed, modulada por el acceso al agua; la
 * polidipsia; y la falta de acceso), con `aporteRelacion` del motor y la misma
 * modulación que aplica el motor. Es una desviación respecto a lo normal (0).
 */
export function aporteBebida(modelo: Modelo, valores: Estado, config: ConfigBebida): number {
  let total = 0;
  for (const n of config.bebida) {
    const r = modelo.relaciones.find((x): x is RelacionSuma => x.n === n && x.tipo === 'suma');
    if (!r) continue;
    let a = aporteRelacion(modelo, r, valores);
    for (const m of modelo.relaciones) {
      if (m.tipo !== 'modula' || !m.relaciones.includes(n)) continue;
      a *= factorModula(m, valores[m.origen] ?? 0);
    }
    total += a;
  }
  return total;
}

/**
 * Ingesta de 0 (nada) a 1 (mucha); lo normal, 0,5. Se normaliza con la
 * intensidad de la relación de referencia (la 67, acceso al agua → agua): sin
 * ningún acceso al agua se pierde toda la ingesta basal y queda en 0 («sin agua»).
 */
export function ingesta(modelo: Modelo, valores: Estado, config: ConfigBebida): number {
  const ref = modelo.relaciones.find((x): x is RelacionSuma => x.n === config.referenciaBebida && x.tipo === 'suma');
  const escala = ref ? Math.abs(ref.intensidad) : 1;
  return recorte(0.5 + (0.5 * aporteBebida(modelo, valores, config)) / escala, 0, 1);
}

/**
 * Rótulos de la bebida en el móvil (retoque N5d). La flecha de «Bebida» sale de
 * lo que se bebe (la ingesta, con la desviación (ing − 0,5) × 2 y los umbrales
 * de siempre), no de la sed: en la polidipsia la sed baja y se bebe mucho; sin
 * agua la sed sube y no se bebe nada. Sin agua, «Bebida» no lleva flecha. La
 * sed va aparte, en su propio rótulo.
 */
export function rotulosBebida(ing: number, sinAgua: boolean, sed: number): { bebida: string; sed: string } {
  return {
    bebida: sinAgua ? 'Bebida · sin agua' : `Bebida ${flecha(valorBebida(ing))}`,
    sed: `sed ${flecha(recorte(sed))}`,
  };
}

/** Periodo de las gotas del grifo (s) para una ingesta de 0 a 1. */
const periodoDeBebida = (ing: number) => f1(3.2 / (0.3 + 1.4 * ing));

/**
 * Y18 de la revisión de la N8c: la bebida del dibujo, neutralizada en un reto
 * sin corregir con la bebida oculta. Las gotas caen al ritmo de lo normal
 * (ingesta 0,5, la de «=»): no mienten ni informan. Lo demás (la sed, el agua,
 * la célula, la orina y el sudor) es efecto y se queda.
 */
export function neutralizarBebida(d: Dibujo): Dibujo {
  const ing = 0.5;
  return { ...d, ingesta: ing, sinAgua: false, periodoBebida: periodoDeBebida(ing), descripcion: d.descripcion.replace('Sin agua para beber. ', '') };
}

/** Lo que se bebe como desviación de lo normal (−1 a +1): la que llevan «Bebida» del dibujo y su fila de «Cómo leerla». */
export const valorBebida = (ing: number) => recorte((ing - 0.5) * 2);

/** Mezcla dos colores #RRGGBB. */
export function mezcla(c1: string, c2: string, t: number): string {
  const a = [1, 3, 5].map((k) => parseInt(c1.slice(k, k + 2), 16));
  const b = [1, 3, 5].map((k) => parseInt(c2.slice(k, k + 2), 16));
  return `#${a.map((x, k) => Math.round(x + (b[k] - x) * recorte(t, 0, 1)).toString(16).padStart(2, '0')).join('')}`;
}

/** Todo lo que el dibujo necesita, ya calculado. */
export interface Dibujo {
  /** Agua dentro de las células, derivada de la osmolaridad (vIC = −osm): el modelo no tiene ese nodo. */
  vIC: number;
  /** Intersticio: volumen extracelular más el edema. */
  vInt: number;
  /** Exceso del extracelular sobre el circulante efectivo (0 a 1). */
  edema: number;
  /** Si se rotula «edema» (chip y lector de pantalla); ver `SUEROS`. */
  rotuloEdema: boolean;
  /** Altura del líquido de la célula, el intersticio y el plasma. */
  lvC: number;
  lvI: number;
  lvP: number;
  /** Paso de la rejilla del sodio (densidad = natremia). */
  paso: number;
  /** Hexágonos de glucosa. */
  glucosa: number;
  /** Radio del astrocito y largo de sus brazos. */
  radio: number;
  brazo: number;
  /** Osmolitos dentro y soltados. */
  osmolitosDentro: number;
  osmolitosFuera: number;
  /** Paso de agua entre la célula y el extracelular: 1 sale de la célula, −1 entra, 0 nada; quieto en estado estable. */
  aguaCelula: -1 | 0 | 1;
  aguaCelulaQuieta: boolean;
  /** Agua que entra (1) o sale (−1) del astrocito; 0 si no se mueve o en estado estable. */
  aguaCerebro: -1 | 0 | 1;
  /** Bebida: ingesta (0 a 1) y periodo de las gotas; `sinAgua` si no se bebe. */
  ingesta: number;
  sinAgua: boolean;
  periodoBebida: number;
  /** Orina: periodo de las gotas, color y posición de la aguja en su escala (0 diluida, 1 concentrada). */
  periodoOrina: number;
  colorOrina: string;
  concentracion: number;
  /**
   * Sudor (fase N7c, docs/natremia/vista-n7.md): solo en «Horas» y con sudor
   * > 0,01; poros activos (1, 2 o 3, con los umbrales de las flechas) y periodo
   * de sus gotas.
   */
  sudor: boolean;
  valorSudor: number;
  porosSudor: 1 | 2 | 3;
  periodoSudor: number;
  /** Pérdidas digestivas: visibles y periodo de sus gotas. */
  perdidas: boolean;
  periodoPerdidas: number;
  /** Estado de la célula del cerebro y chip de adaptación. */
  estadoCerebro: 'hinchada' | 'encogida' | 'volumen normal';
  adaptacion: '' | 'adaptada · ha soltado osmolitos' | 'adaptada · ha ganado osmolitos' | 'aún sin adaptar';
  /** Texto para el lector de pantalla. */
  descripcion: string;
}

/**
 * Sueros por vena (relaciones 237–240): solo actúan en «horas».
 *
 * Q5 de la revisión de la N6c (docs/natremia/revision-n6c-fable.md, opción (a)):
 * con un suero puesto, el extracelular supera al circulante porque el suero se
 * reparte por el intersticio (y a dosis plena es excesivo a propósito, H2), no
 * por una insuficiencia cardíaca o una cirrosis, para las que se pensó el rótulo.
 * En una persona sana con salino (caso 31) «edema» se leería como una enfermedad.
 * Por eso no se rotula: el intersticio sigue dibujándose lleno (ondas y fuga),
 * que es lo que pasa, pero sin la palabra.
 */
export const SUEROS = ['salinoIsotonico', 'salinoHipertonico'];

/** Altura de los poros del sudor, del primero al tercero (vista-n7.md). */
export const POROS_SUDOR = [168, 140, 112];
/** Por debajo de este sudor (el umbral de «=») caen gotas pero el rótulo sale sin flecha: «Sudor», no «Sudor =» (revision-sudor-fable.md, duda 1). */
export const SUDOR_SIN_FLECHA = 0.15;
/** Conducto de la glándula del sudor: sale de la pared del plasma, da tres medias vueltas y sube hasta el poro más alto, con una rama por poro activo. */
export const conductoSudor = (poros: number) =>
  `M490 214H522c-7 0-7-6 0-6s7-6 0-6s-7-6 0-6V${POROS_SUDOR[poros - 1]}` + POROS_SUDOR.slice(0, poros).map((y) => `M522 ${y}H561`).join('');

/**
 * Valores del modelo → dibujo. `entradas`: las causas (la glucosa y las
 * pérdidas digestivas son ruedas, no nodos calculados).
 */
export function calcularDibujo(modelo: Modelo, config: ConfigBebida, valores: Estado, entradas: Record<string, number>, escala: Escala): Dibujo {
  const v = (id: string) => recorte(valores[id] ?? 0);
  const estable = escala === 'estable';
  const osm = v('osmP');
  const vec = v('vec');
  const vce = v('vce');
  const cer = v('volCerebro');
  const o = v('osmolitos');

  const vIC = recorte(-osm);
  const edema = recorte((vec - vce - 0.15) / 0.8, 0, 1);
  const vInt = recorte(vec + 0.5 * edema);
  const conSuero = escala === 'horas' && SUEROS.some((id) => (entradas[id] ?? 0) > 0);
  const rotuloEdema = edema > 0.05 && !conSuero;
  const radio = f1(CEREBRO.r * (1 + 0.3 * cer));
  const dentro = Math.max(0, Math.min(2 * OSMOLITOS_NORMALES, Math.round(OSMOLITOS_NORMALES * (1 + o))));
  const ing = ingesta(modelo, valores, config);
  const per = recorte(entradas.perdidasDigestivas ?? 0, 0, 1);
  const concentracion = (v('osmU') + 1) / 2;
  const estadoCerebro = cer >= 0.15 ? 'hinchada' : cer <= -0.15 ? 'encogida' : 'volumen normal';
  const adaptacion =
    Math.abs(o) >= 0.15 ? (o < 0 ? 'adaptada · ha soltado osmolitos' : 'adaptada · ha ganado osmolitos')
    : !estable && Math.abs(cer) >= 0.15 ? 'aún sin adaptar'
    : '';
  const sentido = (x: number): -1 | 0 | 1 => (x >= 0.15 ? 1 : x <= -0.15 ? -1 : 0);
  const sud = recorte(valores.sudor ?? 0, 0, 1);
  const conSudor = escala === 'horas' && sud > 0.01;
  const orina = concentracion > 0.6 ? 'concentrada' : concentracion < 0.4 ? 'diluida' : 'normal';
  return {
    vIC,
    vInt,
    edema,
    rotuloEdema,
    lvC: nivel(vIC),
    lvI: nivel(vInt),
    lvP: nivel(vce),
    paso: 14 / Math.sqrt(1 + 0.8 * v('natremia')),
    glucosa: Math.round(14 * recorte(entradas.hiperglucemia ?? 0, 0, 1)),
    radio,
    brazo: f1(radio + 16 * (radio / CEREBRO.r)),
    osmolitosDentro: dentro,
    osmolitosFuera: Math.max(0, OSMOLITOS_NORMALES - dentro),
    aguaCelula: sentido(osm),
    aguaCelulaQuieta: estable,
    aguaCerebro: estable ? 0 : sentido(cer),
    ingesta: ing,
    sinAgua: ing < 0.05,
    periodoBebida: periodoDeBebida(ing),
    periodoOrina: f1(recorte(2.4 / (1 + 0.8 * v('diuresis')), 0.9, 8)),
    colorOrina: mezcla('#F5EFCF', '#C47F1E', concentracion),
    concentracion,
    sudor: conSudor,
    valorSudor: sud,
    porosSudor: sud < 0.15 ? 1 : sud < 0.5 ? 2 : 3,
    periodoSudor: f1(1.8 / (0.4 + sud)),
    perdidas: per > 0.05,
    periodoPerdidas: f1(1.8 / (0.4 + per)),
    estadoCerebro,
    adaptacion,
    descripcion:
      `Natremia ${flecha(v('natremia'))}. Células del cuerpo ${vIC >= 0.15 ? 'con más agua' : vIC <= -0.15 ? 'con menos agua' : 'con su agua normal'}; ` +
      `extracelular ${flecha(vec)}; plasma ${flecha(vce)}${rotuloEdema ? ', con edema' : ''}. ` +
      `Célula del cerebro ${estadoCerebro}${adaptacion ? `, ${adaptacion}` : ''}. ` +
      `${ing < 0.05 ? 'Sin agua para beber. ' : ''}${conSudor ? (sud < SUDOR_SIN_FLECHA ? 'Algo de sudor, con poco sodio. ' : `Sudor ${flecha(sud)}, con poco sodio. `) : ''}Orina ${orina}.`,
  };
}

/** Pseudoaleatorio fijo (el dibujo no cambia entre llamadas con los mismos valores). */
export const azar = (i: number, semilla: number) => {
  const t = Math.sin(i * 12.9898 + semilla * 78.233) * 43758.5453;
  return t - Math.floor(t);
};

/** Rejilla con desorden del 55 % del paso en un rectángulo: las partículas del sodio y de los solutos. */
export function rejilla(x0: number, y0: number, w: number, h: number, paso: number, semilla: number): [number, number][] {
  const puntos: [number, number][] = [];
  if (!(w > 0) || !(h > 0) || !(paso > 0)) return puntos;
  const nx = Math.max(1, Math.floor(w / paso));
  const ny = Math.max(1, Math.floor(h / paso));
  const px = w / nx;
  const py = h / ny;
  let i = 0;
  for (let a = 0; a < ny; a++)
    for (let b = 0; b < nx; b++) {
      i++;
      puntos.push([x0 + px * (b + 0.5) + (azar(i, semilla) - 0.5) * px * 0.55, y0 + py * (a + 0.5) + (azar(i, semilla + 7) - 0.5) * py * 0.55]);
    }
  return puntos;
}
