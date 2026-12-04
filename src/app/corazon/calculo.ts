import { flecha } from '../../motor/motor';
import type { Escala, Estado } from '../../motor/tipos';
import { cercaDelLimite, CORTE_PERFIL, LIMITE_PERFIL, NOMBRE_PERFIL, perfilHemodinamico, type Perfil } from '../../temas/insuficiencia-cardiaca/perfil';

/**
 * Vista «corazón» de la insuficiencia cardíaca (fase IC5; rediseño gráfico del
 * 4 dic 2026, docs/rediseno/vista-rediseno.md): de los valores del modelo (−1 a
 * +1, 0 = normal; rigidez, remodelado y las ruedas de estenosis y fibrilación,
 * de 0 a 1) a las propiedades del dibujo y del perfil. Es la tabla «valor del
 * modelo → propiedad visual» (en el prototipo, `corazon-rediseno.js`), sin DOM:
 * lo usan el dibujo (vista.ts), el perfil (perfil.ts) y los tests.
 *
 * Coordenadas en píxeles del fondo anatómico (`public/fondos/corazon.webp`,
 * 824 × 1188, de Z-Anatomy). Las fórmulas son las de la IC4 multiplicadas por
 * la escala del fondo; el móvil y el escritorio usan el mismo fondo y las mismas
 * coordenadas del corazón, con distinto viewBox y las piezas de la circulación en
 * otro sitio (`DISPOSICION`). Ninguna coordenada calca un contorno del render:
 * el fondo enseña lo que no cambia y la capa, lo que cambia.
 */

/** El fondo: ruta relativa (la build usa `base: './'`) y su tamaño en píxeles. */
export const FONDO = { href: 'fondos/corazon.webp', licencia: 'fondos/LICENCIA.txt', w: 824, h: 1188 };
/** Crédito bajo el dibujo (R16 de la revisión del rediseño: la licencia cubre solo el fondo) y atribución completa (Ajustes, R17). */
export const CREDITO = 'Fondo anatómico: Z-Anatomy, a partir de BodyParts3D · CC BY-SA 4.0';
export const CREDITO_MOVIL = 'Fondo: Z-Anatomy · CC BY-SA 4.0';
export const ATRIBUCION =
  'Los fondos anatómicos son una obra derivada de Z-Anatomy (Gauthier Kervyn, Marcin Zielinski y colaboradores, CC BY-SA 4.0), ' +
  'que parte de BodyParts3D (The Database Center for Life Science, CC BY-SA 2.1 Japón). Se publican con la licencia CC BY-SA 4.0. ' +
  'Lo que se dibuja encima (cámaras que cambian, flechas, medidas) es de Radiostasis.';
/** Leyenda corta bajo el dibujo en el móvil (R15): cada trazo, nombrado, no solo su color. */
export const LEYENDA_MOVIL = 'Línea continua: lleno · ámbar a trazos: hasta dónde se vacía · punteada: lo normal';

/** Limita x al intervalo [a, b] (por defecto, de −1 a +1). Un valor que no es un número cuenta como 0. */
export const recorte = (x: number | undefined, a = -1, b = 1) => (Number.isFinite(x) ? Math.max(a, Math.min(b, x as number)) : 0);
export const f1 = (n: number) => Math.round(n * 10) / 10;
const f2 = (n: number) => Math.round(n * 100) / 100;

/**
 * Ventrículo izquierdo: la base, en el plano de las válvulas del fondo, no se
 * mueve; el eje va hacia la punta, abajo a la derecha (girado `giro` grados).
 * Cavidad normal en diástole `rx` × `ry` y pared normal `g`.
 */
export const VI = { base: { x: 424, y: 600 }, giro: 37, rx: 70, ry: 115, g: 25 };
/** El centro de la cavidad está a esta fracción de (ry + g) de la base, por el eje. */
export const CENTRO_VI = 0.86;
/** Aurícula izquierda (radio normal), sobre su cavidad abierta en el fondo. */
export const AI = { cx: 454, cy: 533, r: 34 };
/**
 * Válvula aórtica (rama `corazon-conexiones`, 4 dic 2026): ya no es la del fondo, suelta, sino
 * la del tracto de salida, en la base del ventrículo y vecina de la mitral (`geometriaCamaras`):
 * sus dos bisagras, a ±`semi` del centro por la cuerda del anillo, y la punta de cada velo
 * abierto, `alto` hacia la aorta. `hueco`: lo que la separa de la bisagra anterior de la mitral;
 * `inclina`: cuánto se ladea la salida, de la normal de la pared hacia la entrada de la aorta.
 * Apertura normal entre las puntas: `APERTURA`.
 */
export const VALVULA = { semi: 25, alto: 28, hueco: 3, inclina: 0.6 };
export const APERTURA = 34;
/**
 * Trayecto de la onda del gasto por la aorta del fondo: de la entrada de la aorta ascendente
 * (`AORTA[0]`, donde acaba la raíz que sale de la válvula) hasta el cayado. Es una línea por
 * dentro del vaso, no su contorno. La raíz (`raizAortica`) va de la válvula a `AORTA[0]`. El último punto queda
 * dentro del cayado del fondo, a más de `MARGEN_CAYADO` del borde (`lugares.borde_cayado`): el frente de la oleada
 * se corta ahí, no pasa del final del vaso (retoque tras la K).
 */
export const AORTA: [number, number][] = [[398, 556], [386, 500], [364, 440], [378, 382], [390, 336], [418, 318], [430, 330]];
export const caminoAorta = () => `M${AORTA[0].join(' ')}C${AORTA.slice(1, 4).flat().join(' ')} ${AORTA.slice(4).flat().join(' ')}`;
/** Lo que el último punto de `AORTA` queda por dentro del borde derecho del cayado del fondo. */
export const MARGEN_CAYADO = 10;
/** Largo de una cúbica (medida a trozos). */
function largoCubica(p0: number[], p1: number[], p2: number[], p3: number[]): number {
  let largo = 0;
  let prev = p0;
  for (let k = 1; k <= 200; k++) {
    const t = k / 200;
    const u = 1 - t;
    const q = [0, 1].map((j) => u * u * u * p0[j] + 3 * u * u * t * p1[j] + 3 * u * t * t * p2[j] + t * t * t * p3[j]);
    largo += Math.hypot(q[0] - prev[0], q[1] - prev[1]);
    prev = q;
  }
  return largo;
}
/** Largo del trayecto por la aorta del fondo (sin la raíz): dos curvas de Bézier cúbicas. */
export const LARGO_AORTA = Math.round(largoCubica(AORTA[0], AORTA[1], AORTA[2], AORTA[3]) + largoCubica(AORTA[3], AORTA[4], AORTA[5], AORTA[6]));
/**
 * Siete alvéolos por racimo (desplazamientos desde el centro del racimo, en hexágono) y su radio.
 * Desde la rama `corazon-conexiones` (antes, diez de radio 17): así los dos racimos caben dentro de
 * la silueta de su pulmón en el fondo (`corazon.json`, `lugares.siluetas`) sin tocar el ventrículo.
 */
export const ALVEOLOS: [number, number][] = [[-16, -28], [16, -28], [-32, 0], [0, 0], [32, 0], [-16, 28], [16, 28]];
export const R_ALVEOLO = 15;
/** Orden de las 14 marcas de fibrosis: con pocas, se reparten parejas por la pared. */
export const ORDEN_FIBROSIS = [0, 7, 3, 10, 5, 12, 1, 8, 4, 11, 6, 13, 2, 9];
/** Desde aquí una rueda cuenta como girada (fibrilación, estenosis): la flecha «↑». */
export const RUEDA_ACTIVA = 0.15;
/** Edema que se dibuja (ondas) y con fóvea. */
export const EDEMA_VISIBLE = 0.05;
export const EDEMA_FOVEA = 0.3;
/** Intervalos de los seis latidos de un ciclo con fibrilación (suman 6). */
export const RR_FIBRILACION = [0.7, 1.3, 0.85, 1.15, 0.6, 1.4];

export interface Caja {
  x: number;
  y: number;
  w: number;
  h: number;
}
export type Disposicion = 'movil' | 'escritorio';
export interface DisposicionCorazon {
  viewBox: string;
  caja: Caja;
  /** Factor de la letra de los rótulos (30 unidades en el móvil). */
  letra: number;
  pulmones: { cx: number; cy: number }[];
  yugular: Caja;
  /** Corte de una arteria; el rótulo, debajo (centrado o con su ancla en `rx`). */
  arterias: { cx: number; cy: number; ancla: 'start' | 'middle' | 'end'; rx: number };
  /** Esquina de arriba a la izquierda del tobillo (la pierna mide 108 × 140). */
  tobillo: { x: number; y: number };
  ritmo: Caja;
  ventriculo: { x: number; y: number };
  gasto: { x: number; y: number };
  auricula: { x: number; y: number };
  valvula: { x: number; y: number };
  /** La vena (simpático), de la pierna a la cava inferior: en el móvil y en el escritorio. */
  vena: string;
}
/**
 * Vena de la pierna a la cava inferior (móvil y escritorio; rama corazon-conexiones). Sale de dentro de la
 * pierna por el centro de su borde de arriba, sube, gira y entra en la cava del fondo de lado, en
 * horizontal (como entran las venas renales), a media altura: `CAVA` está en el eje de la cava
 * inferior que da `corazon.json` (`lugares.eje_cava_inferior`, de tools/fondos/exportar.py). Una
 * sola cúbica, sin ondas; la vista la funde con la cava (`fundido`).
 */
export const CAVA = { x: 300, y: 808 };
export function caminoVena(tobillo: Punto): { d: string; fundido: [Punto, Punto] } {
  const x0 = tobillo.x + 48;
  const y0 = tobillo.y + 12;
  return {
    d: `M${x0} ${y0}C${x0} ${tobillo.y - 64} ${f1(CAVA.x - 150)} ${CAVA.y - 3} ${CAVA.x} ${CAVA.y}`,
    fundido: [{ x: CAVA.x - 40, y: CAVA.y }, { x: CAVA.x - 4, y: CAVA.y }],
  };
}
const caja = (vb: string): Caja => {
  const [x, y, w, h] = vb.split(' ').map(Number);
  return { x, y, w, h };
};
/**
 * Móvil (≤ 720 px) y escritorio. Un solo fondo para los dos (decisión de Edu): el
 * escritorio tiene un viewBox más ancho que la imagen, con orillas que la funden
 * con la página, y la circulación va en los márgenes. Sin segunda franja en el
 * móvil: cada pieza junto al vaso del fondo del que sale (la vena sí sale en el móvil).
 */
export const DISPOSICION: Record<Disposicion, DisposicionCorazon> = {
  movil: {
    viewBox: '40 236 744 760', caja: caja('40 236 744 760'), letra: 1,
    pulmones: [{ cx: 150, cy: 690 }, { cx: 688, cy: 640 }],
    yugular: { x: 266, y: 272, w: 24, h: 152 },
    arterias: { cx: 712, cy: 298, ancla: 'end', rx: 776 },
    tobillo: { x: 70, y: 846 },
    ritmo: { x: 474, y: 946, w: 296, h: 48 },
    ventriculo: { x: 470, y: 868 },
    gasto: { x: 474, y: 330 },
    auricula: { x: 582, y: 470 },
    valvula: { x: 364, y: 588 },
    vena: caminoVena({ x: 70, y: 846 }).d,
  },
  escritorio: {
    viewBox: '-290 236 1404 760', caja: caja('-290 236 1404 760'), letra: 0.92,
    pulmones: [{ cx: 150, cy: 690 }, { cx: 688, cy: 640 }],
    yugular: { x: 266, y: 272, w: 24, h: 152 },
    arterias: { cx: 930, cy: 330, ancla: 'middle', rx: 930 },
    tobillo: { x: -230, y: 824 },
    ritmo: { x: 820, y: 914, w: 270, h: 56 },
    ventriculo: { x: 560, y: 880 },
    gasto: { x: 474, y: 336 },
    auricula: { x: 582, y: 470 },
    valvula: { x: 364, y: 588 },
    vena: caminoVena({ x: -230, y: 824 }).d,
  },
};
/** Radio del corte de la arteria normal (luz + pared) y medidas de la pierna. */
export const ARTERIA = { luz: 24, pared: 7 };
export const PIERNA = { w: 108, h: 140 };

export interface Punto {
  x: number;
  y: number;
}

export interface DibujoCorazon {
  escala: Escala;
  /** Cavidad llena (radios en diástole). */
  rx: number;
  ry: number;
  /** Grosor de la pared. */
  g: number;
  /** Rigidez sin remodelado (regla 3), de 0 a 1. */
  grosor: number;
  /** Distancia de la base al centro de la cavidad, por el eje (crece hacia la punta). */
  centro: number;
  /** Centro de la válvula aórtica (en la base del ventrículo, en diástole) y la base del ventrículo (fija). */
  valvula: Punto;
  mitral: Punto;
  /** Raíz aórtica y trayecto de la oleada (rama corazon-conexiones, `raizAortica`). */
  aorta: RaizAortica;
  /** Fracción del área que sale en cada latido (de 0,1 a 0,75) y escala lineal de la cavidad en sístole. */
  feDibujo: number;
  sSist: number;
  /** Escala de la pared en sístole: conserva su área y engrosa. */
  sPared: number;
  /** Trama de fibrosis (trazado en coordenadas del centro de la cavidad, sin girar) y cuántas marcas. */
  fibrosis: string;
  nFibrosis: number;
  /** Aurícula: radio, grosor del borde, tensa (presión de llenado ≥ 0,15) y fibrilación. */
  rA: number;
  bordeA: number;
  tensa: boolean;
  conFA: boolean;
  contornoA: string;
  /** Cámaras (rama corazon-camaras): cavidad de la aurícula, su contorno normal (punteado) y la geometría de la mitral. */
  interiorA: string;
  normalA: string;
  camaras: Camaras;
  /** Líquido en los alvéolos, de 0 a 1 (desde el corte del perfil). */
  liquido: number;
  /** Apertura de la válvula aórtica (de 34 a 8,5), largo de la onda del gasto y, en el corte de la arteria, luz y halo de la presión. */
  apertura: number;
  /** Grosor de los velos aórticos: se engruesan con la estenosis (duda 5 del diseño: que se vea en el móvil sin rótulo). */
  grosorVelos: number;
  /** Largo de la onda que recorre la aorta en cada sístole (el gasto) y su ancho (lo que abre la válvula). */
  chorro: number;
  anchoOnda: number;
  /** Intensidad de la onda (opacidad, de 0,55 a 1): también sigue al gasto. */
  intensidadOnda: number;
  /** Cuánto giran los velos aórticos (grados, el izquierdo; el derecho al revés) para cerrar en diástole. */
  cierreVelos: number;
  calibreArt: number;
  /** R3: la presión arterial es un halo ámbar por fuera de la pared (fija) del corte de la arteria. */
  haloPresion: number;
  /** Luz de las venas (venoconstricción del simpático), altura de la columna de la yugular y edema de 0 a 1. */
  luzVena: number;
  yugular: number;
  edema: number;
  /** Periodo del latido (s) e intervalos de los seis latidos del ciclo (en periodos). */
  T: number;
  RR: number[];
  /** Flechas de los rótulos. */
  f: Record<'precarga' | 'fevi' | 'pll' | 'gc' | 'fc' | 'rvp' | 'pam' | 'pv' | 'vec', string>;
  /** Estenosis aórtica girada (rótulo «válvula estrecha» fuera de los retos). */
  estenosis: boolean;
  /** Remodelado visible (rótulo «fibrosis»). */
  conFibrosis: boolean;
  /** Para el lector de pantalla. */
  descripcion: string;
}

const v = (s: Estado, id: string) => recorte(s[id] ?? 0);

/**
 * De los valores del modelo a las propiedades del dibujo. Las ruedas de la
 * estenosis aórtica y de la fibrilación auricular son causas: se toman de las
 * entradas (y, si no están, de los valores).
 */
export function calcularDibujo(
  s: Estado,
  entradas: Readonly<Record<string, number>>,
  escala: Escala,
  /** Y1 de la IC8c: en un reto sin corregir, la descripción no nombra la causa (la forma no cambia). */
  causasOcultas = false,
): DibujoCorazon {
  const precarga = v(s, 'precarga');
  const fevi = v(s, 'fevi');
  const rig = recorte(s.rigidezVentricular, 0, 1);
  const rem = recorte(s.remodelado, 0, 1);
  const pll = v(s, 'presionLlenado');
  const gc = v(s, 'gc');
  const fc = v(s, 'fc');
  const rvp = v(s, 'rvp');
  const pam = v(s, 'pam');
  const pv = v(s, 'presionVenosa');
  const vec = v(s, 'vec');
  const simp = v(s, 'simpatico');
  const est = recorte(entradas.estenosisAortica ?? s.estenosisAortica ?? 0, 0, 1);
  const fa = recorte(entradas.fibrilacionAuricular ?? s.fibrilacionAuricular ?? 0, 0, 1);

  // Ventrículo: tamaño (precarga) y vaciado (FEVI). Crece hacia la punta desde la base.
  const k = 1 + 0.35 * precarga;
  const rx = f1(VI.rx * k);
  const ry = f1(VI.ry * k);
  const feDibujo = recorte(0.6 * (1 + 0.8 * fevi), 0.1, 0.75);
  const sSist = Math.sqrt(1 - feDibujo);
  // Regla 3, con el adelgazamiento por remodelado de la decisión 8 de la IC4.
  const grosor = Math.max(0, rig - 0.3 * rem);
  const g = f1(Math.max(14, VI.g * (1 + 1.2 * grosor - 0.25 * rem)));
  const centro = f1(CENTRO_VI * (ry + g));
  const W = (rx + g) * (ry + g) - rx * ry;
  const sPared = Math.sqrt((rx * ry * sSist * sSist + W) / ((rx + g) * (ry + g)));
  const nFibrosis = Math.round(14 * rem);
  let fibrosis = '';
  for (let i = 0; i < nFibrosis; i++) {
    const a = (((ORDEN_FIBROSIS[i] * 360) / 14) * Math.PI) / 180;
    const nx = Math.cos(a);
    const ny = Math.sin(a);
    const x = (rx + g / 2) * nx;
    const y = (ry + g / 2) * ny;
    const l = Math.min(7, g / 2 - 2);
    fibrosis += `M${f1(x - nx * l + ny * 3)} ${f1(y - ny * l - nx * 3)}L${f1(x - ny * 3)} ${f1(y + nx * 3)}L${f1(x + nx * l + ny * 3)} ${f1(y + ny * l - nx * 3)}`;
  }

  // Aurícula y pulmón: la presión de llenado.
  const tensa = pll >= CORTE_PERFIL;
  const rA = f1(AI.r * (1 + 0.3 * pll));
  const bordeA = f1(3 + 7 * Math.max(0, pll));
  const conFA = fa >= RUEDA_ACTIVA;
  const camaras = geometriaCamaras(rx, ry, g, centro, rA);
  const aorta = raizAortica(camaras, g, sPared);
  const contornoA = contornoAuricula(camaras, rA, 0, conFA ? 2 + 3 * fa : 0);
  const interiorA = contornoAuricula(camaras, rA, GROSOR_AURICULA, 0);
  const normalA = contornoAuricula(camaras, AI.r, 0, 0);
  const liquido = recorte((pll - CORTE_PERFIL) / 0.75, 0, 1);

  // Válvula, chorro y arterias.
  const apertura = f1(APERTURA * (1 - 0.75 * est));
  const grosorVelos = f1(8 + 8 * est);
  const chorro = f1(130 * (1 + 0.7 * gc));
  const anchoOnda = f1(0.8 * apertura);
  const intensidadOnda = f2(0.55 + 0.45 * recorte((gc + 1) / 2, 0, 1));
  const cierreVelos = f1(giroCierre(apertura, grosorVelos));
  const calibreArt = f1(ARTERIA.luz * (1 - 0.4 * rvp));
  const haloPresion = f1(9 * Math.max(0, pam));

  // Venas, yugular y tobillos.
  const luzVena = f1(14 * (1 - 0.35 * recorte(simp, 0, 1)));
  const YG = DISPOSICION.movil.yugular;
  const yugular = f1(recorte(YG.h * 0.37 * (1 + 1.5 * pv), 8, YG.h));
  const edema = recorte((vec - 0.15) / 0.8, 0, 1);

  // Ritmo.
  const T = f2(0.92 / (1 + 0.6 * fc));
  const RR = conFA ? RR_FIBRILACION : [1, 1, 1, 1, 1, 1];

  const f = {
    precarga: flecha(precarga), fevi: flecha(fevi), pll: flecha(pll), gc: flecha(gc), fc: flecha(fc),
    rvp: flecha(rvp), pam: flecha(pam), pv: flecha(pv), vec: flecha(vec),
  };
  const tamano = precarga >= 0.15 ? 'grande' : precarga <= -0.15 ? 'pequeño' : 'de tamaño normal';
  const descripcion =
    `Ventrículo izquierdo ${tamano} (precarga ${f.precarga}), se vacía ${fevi <= -0.15 ? 'poco' : 'bien'} (FEVI ${f.fevi})` +
    `${grosor >= 0.15 ? ', pared gruesa' : ''}${rem >= 0.15 ? ', con fibrosis' : ''}. ` +
    `Aurícula ${tensa ? 'tensa' : 'normal'}${conFA ? (causasOcultas ? ', no se contrae' : ' y fibrilando') : ''}; pulmón ${liquido > 0 ? 'con líquido' : 'seco'} (presión de llenado ${f.pll}). ` +
    `${est >= RUEDA_ACTIVA ? (causasOcultas ? 'Oleada aórtica fina. ' : 'Válvula aórtica estrecha. ') : ''}` +
    `Gasto ${f.gc}, arterias ${rvp >= 0.15 ? 'estrechas' : rvp <= -0.15 ? 'anchas' : 'normales'}, presión arterial ${f.pam}. ` +
    `Presión venosa ${f.pv}${edema > EDEMA_VISIBLE ? ', edemas' : ''}. Ritmo ${conFA ? 'rápido e irregular' : fc >= 0.15 ? 'rápido y regular' : 'regular'}.`;

  return {
    escala, rx, ry, g, grosor, centro, valvula: { ...camaras.aortica.A }, mitral: { ...VI.base }, aorta, feDibujo, sSist: f2(sSist), sPared: f2(sPared), fibrosis, nFibrosis,
    rA, bordeA, tensa, conFA, contornoA, interiorA, normalA, camaras, liquido, apertura, grosorVelos, chorro, anchoOnda, intensidadOnda, cierreVelos, calibreArt, haloPresion,
    luzVena, yugular, edema, T, RR, f, estenosis: est >= RUEDA_ACTIVA, conFibrosis: rem >= 0.15, descripcion,
  };
}

/**
 * Velo aórtico izquierdo (en coordenadas de la válvula, con la aorta hacia −y): de la
 * bisagra (−semi, 0) a la punta (−ab, −alto), con ab = apertura / 2 + grosor / 2. Cuánto
 * gira sobre la bisagra para que su punta toque la del otro velo en el centro (válvula cerrada).
 */
export function giroCierre(apertura: number, grosor: number): number {
  const { semi, alto } = VALVULA;
  const ab = apertura / 2 + grosor / 2;
  const r = Math.hypot(semi - ab, alto);
  const xc = Math.min(r, semi - grosor / 2);
  const abierto = Math.atan2(-alto, semi - ab);
  const cerrado = Math.atan2(-Math.sqrt(Math.max(0, r * r - xc * xc)), xc);
  return ((cerrado - abierto) * 180) / Math.PI;
}

/** Velo aórtico (izquierdo, o derecho con `lado` = 1) en coordenadas de la válvula. */
export function caminoVelo(apertura: number, grosor: number, lado: -1 | 1): string {
  const { semi, alto } = VALVULA;
  const ab = apertura / 2 + grosor / 2;
  return `M${lado * semi} 0Q${f1(lado * (semi - 2))} -12 ${f1(lado * ab)} ${-alto}`;
}

/** Raíz aórtica: de la válvula a la aorta ascendente del fondo; y el trayecto de la oleada. */
export interface RaizAortica {
  /** La raíz (en el fondo), de dentro de la pared, por la válvula, hasta la aorta: su luz, su pared y su borde (rellenos). */
  raiz: { luz: string; pared: string; borde: string };
  /** Trayecto de la oleada: desde donde queda la válvula al final de la eyección, por la raíz y la aorta del fondo. */
  camino: string;
  /** Largo del trayecto entero y del tramo previo (de la válvula en sístole a la válvula en diástole). */
  largo: number;
  previo: number;
  /** Donde la raíz entra en la aorta del fondo (`AORTA[0]`). */
  T: Punto;
  /** Tramo donde la raíz se funde con la aorta del fondo (de opaca a transparente). */
  fundido: [Punto, Punto];
}

/** Media anchura de la luz de la raíz en la válvula y en la entrada de la aorta del fondo (se ensancha), y grosor de su pared. */
export const RAIZ = { luz: VALVULA.semi, luzAorta: 31, pared: 6 };

/** Cúbica en t. */
const enCubica = (p0: Punto, p1: Punto, p2: Punto, p3: Punto, t: number): Punto => {
  const u = 1 - t;
  return {
    x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
    y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y,
  };
};
/** Tubo relleno alrededor de una línea (puntos con su media anchura): ida por un lado y vuelta por el otro. */
function tubo(linea: { p: Punto; w: number }[]): string {
  const lado = (sg: number) => linea.map(({ p, w }, i) => {
    const a = linea[Math.max(0, i - 1)].p;
    const b = linea[Math.min(linea.length - 1, i + 1)].p;
    const l = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    return { x: f1(p.x + (sg * w * -(b.y - a.y)) / l), y: f1(p.y + (sg * w * (b.x - a.x)) / l) };
  });
  const pts = [...lado(1), ...lado(-1).reverse()];
  return pts.map((q, i) => `${i ? 'L' : 'M'}${q.x} ${q.y}`).join('') + 'Z';
}

/** Un punto de la pared en un momento del latido: giro y escala sobre el origen de la contracción. */
export function puntoEnLatido(p: Punto, O: Punto, escala: number, giro: number): Punto {
  const a = (giro * Math.PI) / 180;
  const dx = (p.x - O.x) * escala;
  const dy = (p.y - O.y) * escala;
  return { x: O.x + dx * Math.cos(a) - dy * Math.sin(a), y: O.y + dx * Math.sin(a) + dy * Math.cos(a) };
}

/**
 * La raíz sale de la válvula por la normal de la pared y entra en la aorta del fondo con la
 * dirección del vaso (una cúbica). La oleada empieza donde queda la válvula al final de la
 * eyección (la base baja), para que salga de ella también en la sístole.
 */
export function raizAortica(c: Pick<Camaras, 'aortica' | 'O'>, g: number, sPared: number): RaizAortica {
  const { A, n } = c.aortica;
  const T = { x: AORTA[0][0], y: AORTA[0][1] };
  const uT0 = { x: AORTA[1][0] - T.x, y: AORTA[1][1] - T.y };
  const lu = Math.hypot(uT0.x, uT0.y);
  const uT = { x: uT0.x / lu, y: uT0.y / lu };
  const k = 0.45 * Math.hypot(T.x - A.x, T.y - A.y);
  const c1 = { x: f1(A.x + n.x * k), y: f1(A.y + n.y * k) };
  const c2 = { x: f1(T.x - uT.x * k), y: f1(T.y - uT.y * k) };
  const dentro = { x: A.x - n.x * (g / 2 + 4), y: A.y - n.y * (g / 2 + 4) };
  const fuera = { x: T.x + uT.x * 16, y: T.y + uT.y * 16 };
  const S = puntoEnLatido(A, c.O, sPared, FASES.giro * 0.6);
  const Sp = { x: f1(S.x), y: f1(S.y) };
  const tramo = `C${c1.x} ${c1.y} ${c2.x} ${c2.y} ${T.x} ${T.y}`;
  const previo = f1(Math.hypot(A.x - Sp.x, A.y - Sp.y));
  const largo = Math.round(previo + largoCubica([A.x, A.y], [c1.x, c1.y], [c2.x, c2.y], [T.x, T.y]) + LARGO_AORTA);
  // La línea de la raíz: de dentro de la pared a la válvula, la cúbica y un poco de aorta; se ensancha suave hacia la aorta.
  const linea: Punto[] = [dentro, A];
  for (let i = 1; i <= 16; i++) linea.push(enCubica(A, c1, c2, T, i / 16));
  linea.push(fuera);
  const ancho = (i: number, extra: number) => {
    const t = Math.max(0, Math.min(1, (i - 1) / 17));
    const suave = t * t * (3 - 2 * t);
    return { p: linea[i], w: RAIZ.luz + (RAIZ.luzAorta - RAIZ.luz) * suave + extra };
  };
  const conAncho = (extra: number) => tubo(linea.map((_, i) => ancho(i, extra)));
  return {
    raiz: { luz: conAncho(0), pared: conAncho(RAIZ.pared), borde: conAncho(RAIZ.pared + 1.4) },
    camino: `M${Sp.x} ${Sp.y}L${A.x} ${A.y}${tramo}${caminoAorta().replace(/^M[^C]*/, '')}`,
    largo, previo, T,
    fundido: [{ x: f1(T.x - uT.x * 10), y: f1(T.y - uT.y * 10) }, { x: f1(fuera.x), y: f1(fuera.y) }],
  };
}

/** Punto (en unidades del eje, hacia la punta desde el centro) sobre el que se contrae el ventrículo: la base baja hacia la punta. */
export const ORIGEN_CONTRACCION = 0.4;
/** Centro del contorno «hasta dónde se vacía»: la cavidad en sístole, contraída hacia la punta. */
export const centroSistole = (d: Pick<DibujoCorazon, 'ry' | 'sSist'>) => f1(ORIGEN_CONTRACCION * d.ry * (1 - d.sSist));

/** Transformación del grupo del ventrículo: de la base, girado, al centro de la cavidad. */
export const transformVentriculo = (centro: number) => `translate(${VI.base.x} ${VI.base.y}) rotate(${-VI.giro}) translate(0 ${centro})`;

// ─────────────────────────── Cámaras: aurícula y mitral ───────────────────────────

/**
 * Aurícula izquierda como cámara y mitral con dos valvas (rama `corazon-camaras`,
 * 4 dic 2026). Nada de esto cambia una fórmula del modelo: el tamaño de la aurícula
 * sigue siendo `rA` (la presión de llenado), su borde `bordeA` y su tensión `tensa`.
 * Lo nuevo es la forma, que sale de la del ventrículo:
 *
 * - La mitral está en el hombro de la base, donde la recta que va del punto sobre el
 *   que se contrae el ventrículo (`ORIGEN_CONTRACCION`) hacia la aurícula del fondo
 *   (`AI`) corta la mitad de la pared. Sus dos bisagras (el anillo) están en la mitad
 *   de la pared, a ±`MITRAL.abertura` radianes de ese punto; la valva anterior (la del
 *   lado de la aorta) es más larga que la posterior.
 * - La aurícula se apoya en el anillo y crece por esa recta (`u`), con su techo en `R`.
 *   Como `R`, el anillo `M` y el origen `O` están en la misma recta, la aurícula puede
 *   seguir al anillo en el latido con una escala sobre `R` y el giro de la pared sobre
 *   `O` (`fasesLatido`): el anillo baja en la sístole y la aurícula se estira sin
 *   despegarse.
 *
 * Las coordenadas `local` son las del grupo del ventrículo (centro de la cavidad, eje
 * hacia la punta, `transformVentriculo`); las demás, las del fondo. Ningún contorno
 * del render se calca: la forma es una gota con cuello, de Bézier.
 */
export const MITRAL = {
  /** Media abertura del anillo, en radianes de la elipse de la mitad de la pared. */
  abertura: 0.24,
  /** Fracción del anillo que cubre la valva anterior (la posterior, el resto) y grosor de las valvas en la bisagra. */
  anterior: 0.58,
  grosor: 5,
  /** Lo que se separan las dos valvas abiertas de la dirección del llenado (grados). */
  divergencia: 14,
};
/** Hacia dónde crece la aurícula desde el anillo: su cavidad en el fondo, algo a la derecha de `AI` para dejar libre la válvula aórtica. */
export const EJE_AURICULA = { x: 480, y: 524 };
/** Grosor de la pared de la aurícula (la cavidad, por dentro). */
export const GROSOR_AURICULA = 6.5;

export interface Valva {
  /** Bisagra en coordenadas locales del ventrículo. */
  bisagra: Punto;
  /** Ángulo de la valva cerrada (grados, en coordenadas locales) y largo. */
  angulo: number;
  largo: number;
  /** Cuánto gira sobre la bisagra para abrirse hacia el ventrículo (grados). */
  abrir: number;
  /** La valva, dibujada cerrada desde su bisagra (0, 0). */
  d: string;
}

export interface Camaras {
  /** Origen de la contracción, anillo y techo de la aurícula, en el fondo; `u`, dirección del anillo al techo; `e`, perpendicular. */
  O: Punto;
  M: Punto;
  u: Punto;
  e: Punto;
  /** Distancia del origen al anillo y del anillo al techo. */
  m: number;
  h: number;
  /** Origen de la contracción en coordenadas locales (y = ORIGEN_CONTRACCION · ry). */
  origenLocal: number;
  /** Boca de la mitral en la pared (coordenadas locales), del color de la cavidad. */
  boca: string;
  /** Anillo: las dos bisagras (locales). */
  anillo: [Punto, Punto];
  /** Valva anterior y posterior. */
  valvas: [Valva, Valva];
  /** Media anchura del anillo, para el cuello de la aurícula. */
  cuello: number;
  /** Válvula aórtica (rama corazon-conexiones), vecina de la mitral en la base. */
  aortica: Aortica;
}

/** Válvula aórtica en el tracto de salida, en la base del ventrículo, al lado de la bisagra anterior de la mitral. */
export interface Aortica {
  /** Centro de la cuerda del anillo y sus dos bisagras, en coordenadas locales del ventrículo. */
  centro: Punto;
  bisagras: [Punto, Punto];
  /** Giro (grados, local) que lleva el «arriba» de la válvula (−y) hacia la aorta: la normal de la pared hacia fuera. */
  giro: number;
  /** El centro y la salida (hacia la aorta), en el fondo. */
  A: Punto;
  n: Punto;
  /** Boca de la válvula en la pared (local), del color de la cavidad: por ella sale la raíz. */
  boca: string;
}

const C37 = Math.cos((VI.giro * Math.PI) / 180);
const S37 = Math.sin((VI.giro * Math.PI) / 180);
/** De coordenadas locales del ventrículo (con su `centro`) al fondo, y al revés. */
export const aFondo = (p: Punto, centro: number): Punto => ({ x: VI.base.x + p.x * C37 + (p.y + centro) * S37, y: VI.base.y - p.x * S37 + (p.y + centro) * C37 });
export const aLocal = (p: Punto, centro: number): Punto => {
  const dx = p.x - VI.base.x;
  const dy = p.y - VI.base.y;
  return { x: dx * C37 - dy * S37, y: dx * S37 + dy * C37 - centro };
};
/** Corte del rayo O + t·d (t > 0) con la elipse de semiejes a, b centrada en el origen. */
function corteElipse(O: Punto, d: Punto, a: number, b: number): number {
  const A = (d.x * d.x) / (a * a) + (d.y * d.y) / (b * b);
  const B = 2 * ((O.x * d.x) / (a * a) + (O.y * d.y) / (b * b));
  const Cc = (O.x * O.x) / (a * a) + (O.y * O.y) / (b * b) - 1;
  return (-B + Math.sqrt(Math.max(0, B * B - 4 * A * Cc))) / (2 * A);
}
const grados = (r: number) => (r * 180) / Math.PI;
const normalizar = (a: number) => ((((a + 180) % 360) + 360) % 360) - 180;

export function geometriaCamaras(rx: number, ry: number, g: number, centro: number, rA: number): Camaras {
  const origenLocal = ORIGEN_CONTRACCION * ry;
  const Ol = { x: 0, y: origenLocal };
  const Al = aLocal(EJE_AURICULA, centro);
  const largo = Math.hypot(Al.x - Ol.x, Al.y - Ol.y);
  const dl = { x: (Al.x - Ol.x) / largo, y: (Al.y - Ol.y) / largo };
  // Anillo: en la mitad de la pared.
  const a = rx + g / 2;
  const b = ry + g / 2;
  const t = corteElipse(Ol, dl, a, b);
  const Ml = { x: Ol.x + t * dl.x, y: Ol.y + t * dl.y };
  const fi = Math.atan2(Ml.y / b, Ml.x / a);
  const enElipse = (aa: number, bb: number, f: number): Punto => ({ x: aa * Math.cos(f), y: bb * Math.sin(f) });
  const da = MITRAL.abertura;
  // La bisagra anterior es la del lado de la aorta (x local menor: hacia el tabique y la válvula aórtica).
  const h1 = enElipse(a, b, fi - da);
  const h2 = enElipse(a, b, fi + da);
  const [ant, post] = h1.x < h2.x ? [h1, h2] : [h2, h1];
  // Boca: de fuera de la pared a bien dentro de la cavidad (la tapa la cavidad en la diástole).
  const fuera = (f: number) => enElipse(rx + g + 1.5, ry + g + 1.5, f);
  const dentro = (f: number) => enElipse(rx * 0.55, ry * 0.7, f);
  const boca = [fuera(fi - da * 0.82), fuera(fi + da * 0.82), dentro(fi + da * 0.9), dentro(fi - da * 0.9)]
    .map((p, i) => `${i ? 'L' : 'M'}${f1(p.x)} ${f1(p.y)}`).join('') + 'Z';
  // Valvas: cerradas se tocan en el punto de coaptación, un poco abombadas hacia la aurícula; abiertas, hacia el ventrículo.
  const cuerda = { x: post.x - ant.x, y: post.y - ant.y };
  const ancho = Math.hypot(cuerda.x, cuerda.y);
  const coapta = { x: ant.x + MITRAL.anterior * cuerda.x + dl.x * 12, y: ant.y + MITRAL.anterior * cuerda.y + dl.y * 12 };
  const llenado = grados(Math.atan2(-dl.y, -dl.x));
  const valva = (bis: Punto, lado: number): Valva => {
    const vx = coapta.x - bis.x;
    const vy = coapta.y - bis.y;
    const largoV = Math.hypot(vx, vy) + 2;
    const angulo = grados(Math.atan2(vy, vx));
    const abrir = normalizar(llenado + lado * MITRAL.divergencia - angulo);
    const w = MITRAL.grosor;
    // Hoja: gruesa en la bisagra, fina en el borde libre, algo curva.
    const d = `M0 ${-w}C${f1(largoV * 0.45)} ${f1(-w * 1.1)} ${f1(largoV * 0.85)} ${f1(-w * 0.5)} ${f1(largoV)} 0` +
      `C${f1(largoV * 0.8)} ${f1(w * 0.45)} ${f1(largoV * 0.4)} ${f1(w * 0.8)} 0 ${w}Z`;
    return { bisagra: { x: f1(bis.x), y: f1(bis.y) }, angulo: f1(angulo), largo: f1(largoV), abrir: f1(abrir), d };
  };
  // Lado: la anterior se abre hacia el tabique y la posterior hacia la pared libre.
  const lado = Math.sign(cuerda.x * dl.y - cuerda.y * dl.x) || 1;
  const valvas: [Valva, Valva] = [valva(ant, lado), valva(post, -lado)];
  // Válvula aórtica: por la mitad de la pared, desde la bisagra anterior de la mitral y alejándose de ella,
  // un hueco y una cuerda de 2 · semi (la continuidad mitroaórtica: las dos válvulas comparten el anillo).
  const fiAnt = h1.x < h2.x ? fi - da : fi + da;
  const sentido = fiAnt < fi ? -1 : 1;
  const avanzar = (desde: number, cuerdaBuscada: number) => {
    const p0 = enElipse(a, b, desde);
    let f = desde;
    while (Math.hypot(enElipse(a, b, f).x - p0.x, enElipse(a, b, f).y - p0.y) < cuerdaBuscada) f += sentido * 0.002;
    return f;
  };
  const fA1 = avanzar(fiAnt, VALVULA.hueco);
  const fA2 = avanzar(fA1, 2 * VALVULA.semi);
  const b1 = enElipse(a, b, fA1);
  const b2 = enElipse(a, b, fA2);
  const cA = { x: (b1.x + b2.x) / 2, y: (b1.y + b2.y) / 2 };
  // Normal a la cuerda, hacia fuera de la cavidad (lejos del centro de la elipse).
  let nl = { x: -(b2.y - b1.y), y: b2.x - b1.x };
  const ln = Math.hypot(nl.x, nl.y);
  nl = { x: nl.x / ln, y: nl.y / ln };
  if (nl.x * cA.x + nl.y * cA.y < 0) nl = { x: -nl.x, y: -nl.y };
  // El tracto de salida apunta a la aorta: la salida se ladea de la normal hacia la entrada de la aorta del fondo.
  const Tl = aLocal({ x: AORTA[0][0], y: AORTA[0][1] }, centro);
  const lt = Math.hypot(Tl.x - cA.x, Tl.y - cA.y);
  nl = { x: nl.x + (VALVULA.inclina * (Tl.x - cA.x)) / lt, y: nl.y + (VALVULA.inclina * (Tl.y - cA.y)) / lt };
  const ln2 = Math.hypot(nl.x, nl.y);
  nl = { x: nl.x / ln2, y: nl.y / ln2 };
  const Afondo = aFondo(cA, centro);
  const nFondo = { x: nl.x * C37 + nl.y * S37, y: -nl.x * S37 + nl.y * C37 };
  const bocaA = [fuera(fA1), fuera(fA2), dentro(fA2), dentro(fA1)].map((p, i) => `${i ? 'L' : 'M'}${f1(p.x)} ${f1(p.y)}`).join('') + 'Z';
  const aortica: Aortica = {
    centro: { x: f1(cA.x), y: f1(cA.y) }, bisagras: [{ x: f1(b1.x), y: f1(b1.y) }, { x: f1(b2.x), y: f1(b2.y) }],
    giro: f1(grados(Math.atan2(nl.x, -nl.y))), A: { x: f1(Afondo.x), y: f1(Afondo.y) }, n: { x: f2(nFondo.x), y: f2(nFondo.y) }, boca: bocaA,
  };
  // Del ventrículo al fondo.
  const O = aFondo(Ol, centro);
  const M = aFondo(Ml, centro);
  const Ag = EJE_AURICULA;
  const lg = Math.hypot(Ag.x - O.x, Ag.y - O.y);
  const u = { x: (Ag.x - O.x) / lg, y: (Ag.y - O.y) / lg };
  const e = { x: -u.y, y: u.x };
  const forma = formaAuricula(rA);
  return {
    O: { x: f1(O.x), y: f1(O.y) }, M: { x: f1(M.x), y: f1(M.y) }, u: { x: f2(u.x), y: f2(u.y) }, e: { x: f2(e.x), y: f2(e.y) },
    m: f1(Math.hypot(M.x - O.x, M.y - O.y)), h: f1(forma.techo), origenLocal: f1(origenLocal), boca,
    anillo: [valvas[0].bisagra, valvas[1].bisagra], valvas, cuello: f1(ancho / 2), aortica,
  };
}

/** Medidas de la gota de la aurícula para un radio (el de la IC5: `rA`). */
function formaAuricula(r: number) {
  const ra = 1.4 * r;
  const rb = 1.25 * r;
  const panza = 0.7 * rb;
  return { ra, rb, panza, techo: panza + rb };
}

/**
 * Contorno de la aurícula (en el fondo): una gota con el cuello en el anillo mitral,
 * la panza a los lados y el techo redondo, algo ladeado hacia fuera. `dentro`: lo que
 * se mete hacia dentro (la cavidad); `dientes`: amplitud del borde dentado de la
 * fibrilación (0 sin ella). Se muestrea en 60 puntos, como el círculo de la IC5.
 */
export function contornoAuricula(c: Pick<Camaras, 'M' | 'u' | 'e' | 'cuello'>, r: number, dentro: number, dientes: number): string {
  const { ra, rb, panza } = formaAuricula(r);
  const A = ra - dentro;
  const B = rb - dentro;
  const n = Math.max(4, c.cuello + 4 - dentro * 0.6);
  const y0 = -4;
  const lad = 0.12 * ra;
  // Cuatro cúbicas en el marco de la aurícula (x hacia `e`, y hacia el techo).
  const P: [number, number][][] = [
    [[-n, y0], [-n - 0.15 * (A - n), y0 + 0.5 * panza], [-A, panza - 0.5 * panza], [-A, panza]],
    [[-A, panza], [-A, panza + 0.56 * B], [lad - 0.56 * A, panza + B], [lad, panza + B]],
    [[lad, panza + B], [lad + 0.56 * A, panza + B], [A, panza + 0.56 * B], [A, panza]],
    [[A, panza], [A, panza - 0.5 * panza], [n + 0.15 * (A - n), y0 + 0.5 * panza], [n, y0]],
  ];
  const pts: [number, number][] = [];
  for (const [p0, p1, p2, p3] of P)
    for (let k = 0; k < 15; k++) {
      const t = k / 15;
      const s1 = 1 - t;
      pts.push([0, 1].map((j) => s1 * s1 * s1 * p0[j] + 3 * s1 * s1 * t * p1[j] + 3 * s1 * t * t * p2[j] + t * t * t * p3[j]) as [number, number]);
    }
  pts.push([n, y0]);
  const cy = panza;
  let o = '';
  pts.forEach(([x, y], i) => {
    // Dientes de la fibrilación hacia fuera y hacia dentro, por la normal aproximada (desde la panza), salvo en el cuello.
    if (dientes && i > 2 && i < pts.length - 3) {
      const l = Math.hypot(x, y - cy) || 1;
      const k = (i % 2 ? dientes : -dientes) * (0.6 + 0.4 * Math.sin(i * 2.3));
      x += (k * x) / l;
      y += (k * (y - cy)) / l;
    }
    const gx = c.M.x + x * c.e.x + y * c.u.x;
    const gy = c.M.y + x * c.e.y + y * c.u.y;
    o += `${i ? 'L' : 'M'}${f1(gx)} ${f1(gy)}`;
  });
  return `${o}Z`;
}

// ─────────────────────────── Rótulos ───────────────────────────

/** Un rótulo del dibujo: texto corto sobre una placa del color de la página. */
export interface Rotulo {
  id: string;
  x: number;
  y: number;
  /** Letra en unidades del viewBox. */
  tam: number;
  ancla: 'start' | 'middle' | 'end';
  texto: string;
  /** Segunda línea (estado) en `texto2`; lo que hay que mirar, en ámbar. */
  tono: 'texto' | 'texto2' | 'acento';
}

/** Ancho medio de un carácter, en fracciones de la letra (las placas y el test de que caben). */
export const ANCHO_CARACTER = 0.53;

/** Placa de un rótulo (y su caja, para el test). */
export function cajaRotulo(r: Pick<Rotulo, 'x' | 'y' | 'tam' | 'ancla' | 'texto'>): Caja & { rx: number } {
  const w = r.texto.length * r.tam * ANCHO_CARACTER;
  const x0 = r.ancla === 'start' ? r.x : r.ancla === 'end' ? r.x - w : r.x - w / 2;
  return { x: f1(x0 - r.tam * 0.25), y: f1(r.y - r.tam * 0.92), w: f1(w + r.tam * 0.5), h: f1(r.tam * 1.24), rx: f1(r.tam * 0.2) };
}

/**
 * Los rótulos de la vista en una disposición: nombre y flecha, y debajo el
 * estado. En un reto sin corregir (`ocultas`) no nombran la causa: «no se
 * contrae» en lugar de «fibrila» y sin rótulo en la válvula estrecha.
 */
export function rotulosVista(d: DibujoCorazon, dis: Disposicion, ocultas = false): Rotulo[] {
  const D = DISPOSICION[dis];
  const L = D.letra;
  const r: Rotulo[] = [];
  const poner = (id: string, x: number, y: number, tam: number, ancla: Rotulo['ancla'], texto: string, tono: Rotulo['tono'] = 'texto') =>
    r.push({ id, x, y, tam: f1(tam * L), ancla, texto, tono });
  const pul = D.pulmones[0];
  poner('pulmon', pul.cx, pul.cy - 60, 30, 'middle', `Pulmón ${d.liquido > 0 ? d.f.pll : '='}`);
  poner('pulmon2', pul.cx, pul.cy + 74, 24, 'middle', d.liquido > 0 ? 'líquido' : 'seco', 'texto2');
  const yg = D.yugular;
  poner('yugular', yg.x - 14, yg.y + 30, 30, 'end', `Yugular ${d.f.pv}`);
  poner('yugular2', yg.x - 14, yg.y + 58, 22, 'end', 'presión venosa', 'texto2');
  const ar = D.arterias;
  poner('arterias', ar.rx, ar.cy + 74, 30, ar.ancla, `Arterias ${d.f.rvp}`);
  // R9: la flecha es la de la resistencia y el círculo encoge; la palabra lo aclara.
  const luz = d.f.rvp.includes('↑') ? 'estrechas · ' : d.f.rvp.includes('↓') ? 'anchas · ' : '';
  poner('arterias2', ar.rx, ar.cy + 100, 22, ar.ancla, `${luz}presión ${d.f.pam}`, 'texto2');
  const tb = D.tobillo;
  const conEdema = d.edema > EDEMA_VISIBLE;
  poner('tobillos', tb.x + 130, tb.y + 104, 30, 'start', `Tobillos ${conEdema ? d.f.vec : '='}`);
  // R12: tres estados, como el dibujo (ondas; ondas y fóvea).
  poner('tobillos2', tb.x + 130, tb.y + 130, 22, 'start', !conEdema ? 'sin edemas' : d.edema > EDEMA_FOVEA ? 'edemas' : 'algo hinchados', 'texto2');
  const ri = D.ritmo;
  poner('ritmo', ri.x, ri.y - 12, 28, 'start', `Ritmo ${d.f.fc}${d.conFA ? ' · irregular' : ''}`);
  const ve = D.ventriculo;
  poner('ventriculo', ve.x, ve.y, 30, 'middle', `Ventrículo ${d.f.precarga}`);
  // R7 («se vacía», verbo) y R6 (las dos lecturas de la pared, en este orden).
  poner('ventriculo2', ve.x, ve.y + 28, 24, 'middle', `se vacía ${d.f.fevi}${d.grosor >= 0.15 ? ' · pared gruesa' : ''}${d.conFibrosis ? ' · fibrosis' : ''}`, 'texto2');
  const au = D.auricula;
  poner('auricula', au.x, au.y, 30, 'start', `Aurícula ${d.f.pll}`);
  poner('auricula2', au.x, au.y + 28, 24, 'start', d.conFA ? (ocultas ? 'no se contrae' : 'fibrila') : d.tensa ? 'tensa' : 'normal', d.tensa || d.conFA ? 'acento' : 'texto2');
  const ga = D.gasto;
  poner('gasto', ga.x, ga.y, 30, 'start', `Gasto ${d.f.gc}`);
  // R8: en el escritorio cabe la segunda línea de la IC5; en el móvil choca con «Arterias» (B2).
  poner('gasto2', ga.x, ga.y + 26, 22, 'start', dis === 'movil' ? 'la oleada' : 'lo que sale por la válvula', 'texto2');
  // R4: en el escritorio, la válvula siempre tiene nombre; en el móvil, solo cuando está estrecha. En un reto sin corregir, sin «estrecha».
  const estrecha = d.estenosis && !ocultas;
  if (dis === 'escritorio') poner('valvula', D.valvula.x, D.valvula.y, 22, 'end', estrecha ? 'válvula aórtica estrecha' : 'válvula aórtica', estrecha ? 'acento' : 'texto2');
  else if (estrecha) poner('valvula', D.valvula.x, D.valvula.y, 22, 'end', 'válvula estrecha', 'acento');
  return r;
}

/** Fotograma de una animación del latido (Web Animations): `offset` de 0 a 1. */
export interface Fotograma {
  offset: number;
  transform?: string;
  opacity?: number;
  strokeDashoffset?: string;
  easing?: string;
}

/**
 * Fases de un latido, en fracciones de su intervalo (`s` = mín(intervalo, 1), para que
 * la sístole no se alargue con un intervalo largo de la fibrilación). Lo que no tiene
 * tiempo propio (la diástasis) se queda con lo que sobra del intervalo.
 */
export const FASES = {
  /** Contracción isovolumétrica: la pared se tensa, la válvula aún cerrada. */
  isovolumetrica: 0.06,
  /** Fin de la eyección: la cavidad llega a «hasta dónde se vacía» y la pared, a su grosor de sístole. */
  eyeccion: 0.32,
  /** Cierre de la válvula aórtica. */
  cierre: 0.36,
  /** Fin de la relajación isovolumétrica (la pared deshace el giro); se abre la mitral. */
  relajacion: 0.42,
  /** Fin del llenado rápido. */
  llenadoRapido: 0.6,
  /** La contracción auricular empieza esto antes del latido siguiente (en periodos) y dura hasta 0,04 antes. */
  auricula: 0.16,
  /** Lo que se llena el ventrículo en el llenado rápido y en la diástasis (fracción del camino de sístole a lleno). */
  rapido: 0.75,
  diastasis: 0.9,
  /** Giro de la pared en la eyección (grados; la torsión del ventrículo) y contracción de la aurícula. */
  giro: -3.5,
  contraccionAuricula: 0.84,
  /** La mitral se abre del todo esto después de la relajación isovolumétrica; en la diástasis se queda a medias (y la aurícula la vuelve a abrir). */
  abreMitral: 0.04,
  mitralDiastasis: 0.5,
};

/**
 * Los tres trazos de la oleada (cola tenue, cuerpo y cabeza). Los extremos son planos: el largo que se ve es el del
 * trazo, el del modelo (`chorro`), y no depende del ancho (K4 y K5 de `revision-conexiones-fable.md`). Un tramo de
 * largo 0 con extremo redondo se pintaba como un punto en la cola: con extremos planos no se pinta nada.
 */
export function trazosOnda(d: Pick<DibujoCorazon, 'chorro' | 'anchoOnda' | 'aorta'>) {
  const L = d.chorro;
  const hueco = f1(d.aorta.largo + L + 40);
  return {
    /** Desplazamiento de reposo: la cola en la válvula. */
    desplazamiento: f1(-d.aorta.previo),
    halo: { dasharray: `${L} ${hueco}`, ancho: f1(d.anchoOnda + 12), inicio: 0, largo: L },
    cuerpo: { dasharray: `0 ${f1(0.3 * L)} ${f1(0.7 * L)} ${hueco}`, ancho: d.anchoOnda, inicio: f1(0.3 * L), largo: f1(0.7 * L) },
    cabeza: { dasharray: `0 ${f1(0.72 * L)} ${f1(0.28 * L)} ${hueco}`, ancho: f1(Math.max(3, 0.55 * d.anchoOnda)), inicio: f1(0.72 * L), largo: f1(0.28 * L) },
  };
}

/**
 * Fases del latido (latido nuevo del rediseño, 4 dic 2026): un ciclo de seis latidos con
 * sus intervalos (iguales sin fibrilación). En cada uno:
 * contracción isovolumétrica → eyección (la cavidad va de 1 a `sSist` hacia la punta,
 * la pared engrosa hasta `sPared` y gira; los velos aórticos se abren y la onda del gasto
 * recorre la aorta) → cierre de la válvula y relajación (la pared deshace el giro) →
 * llenado rápido → diástasis → contracción de la aurícula, que completa el llenado justo
 * antes del latido siguiente. Con fibrilación la aurícula no se contrae (tiembla: lo
 * anima la vista), el llenado acaba sin ella y los intervalos son irregulares.
 * Desde la rama `corazon-camaras`, la aurícula sigue al anillo mitral, que va con la
 * pared (giro sobre el origen de la contracción y escala sobre su techo, `geometriaCamaras`),
 * y las dos valvas de la mitral se cierran en la contracción isovolumétrica y la
 * eyección, se abren del todo en el llenado rápido, se quedan a medias en la diástasis
 * y vuelven a abrirse con la contracción de la aurícula.
 * La oleada recorre el trayecto de `raizAortica` (de la válvula, por la raíz, a la aorta del fondo) y la raíz sigue a la válvula (`raiz`).
 */
export function fasesLatido(d: Pick<DibujoCorazon, 'RR' | 'T' | 'sSist' | 'sPared' | 'conFA' | 'chorro' | 'cierreVelos' | 'camaras' | 'aorta'>) {
  const largoAorta = d.aorta.largo;
  const previo = d.aorta.previo;
  const total = d.RR.reduce((a, b) => a + b, 0);
  const o = (t: number) => Math.min(1, Math.max(0, f2((t / total) * 1000) / 1000));
  const F = FASES;
  const esc = (k: number, giro = 0) => `rotate(${f2(giro)}deg) scale(${f2(k)})`;
  const ss = d.sSist;
  const preA = d.conFA ? 1 : ss + F.diastasis * (1 - ss);
  const rapido = ss + F.rapido * (preA - ss);
  const cavidad: Fotograma[] = [];
  const pared: Fotograma[] = [];
  const auricula: Fotograma[] = [];
  const velo: Fotograma[] = [];
  const onda: Fotograma[] = [];
  const valvaA: Fotograma[] = [];
  const valvaP: Fotograma[] = [];
  const raiz: Fotograma[] = [];
  // La aurícula sigue al anillo (que va con la pared): giro sobre O, escala k sobre su techo y su propia contracción c sobre el anillo.
  // En el marco con origen en O: V = techo − O, W = anillo − O (los dos por la recta u). k = 1 + m · (1 − s) / h deja el anillo donde lo pone la pared.
  const cam = d.camaras;
  const V = { x: f1((cam.m + cam.h) * cam.u.x), y: f1((cam.m + cam.h) * cam.u.y) };
  const W = { x: f1(cam.m * cam.u.x), y: f1(cam.m * cam.u.y) };
  const auriculaEn = (sPared: number, giro: number, c: number) =>
    `rotate(${f2(giro)}deg) translate(${V.x}px, ${V.y}px) scale(${f2(1 + (cam.m * (1 - sPared)) / cam.h)}) ` +
    `translate(${f1(W.x - V.x)}px, ${f1(W.y - V.y)}px) scale(${f2(c)}) translate(${-W.x}px, ${-W.y}px)`;
  const abrirValva = (v: Valva, a: number) => `rotate(${f1(v.abrir * a)}deg)`;
  // La raíz sigue a la válvula, que va con la pared: giro y estiramiento por su eje sobre la entrada de la aorta (T),
  // que no se mueve. Así su punta queda en la válvula y su luz no cambia de ancho.
  const { A } = cam.aortica;
  const T = d.aorta.T;
  const th0 = Math.atan2(A.y - T.y, A.x - T.x);
  const l0 = Math.hypot(A.x - T.x, A.y - T.y);
  const raizEn = (k: number, giro: number) => {
    const P = puntoEnLatido(A, cam.O, k, giro);
    const th = Math.atan2(P.y - T.y, P.x - T.x);
    return `translate(${T.x}px, ${T.y}px) rotate(${f2(grados(th))}deg) scale(${f2(Math.hypot(P.x - T.x, P.y - T.y) / l0)}, 1) ` +
      `rotate(${f2(-grados(th0))}deg) translate(${-T.x}px, ${-T.y}px)`;
  };
  const L = d.chorro;
  // La onda: el trazo mide L y recorre la aorta; dashoffset L = la cabeza en la válvula; −largo = la cola al final.
  const dash = (x: number) => `${f1(x)}px`;
  const cerrado = `rotate(${d.cierreVelos}deg)`;
  let t = 0;
  for (const rr of d.RR) {
    const s = Math.min(rr, 1);
    const tI = t + F.isovolumetrica * s;
    const tE = t + F.eyeccion * s;
    const tC = t + F.cierre * s;
    const tR = t + F.relajacion * s;
    const tL = t + F.llenadoRapido * s;
    const tA = t + rr - F.auricula;
    const fin = t + rr;
    const pPared = (k: number) => f2(1 - (1 - d.sPared) * k);
    const tAm = fin - 0.04;
    // La pared en cada momento: [instante, escala, giro, contracción de la aurícula, apertura de la mitral (0 cerrada, 1 abierta)].
    const sA = pPared(1 - (preA - ss) / (1 - ss || 1));
    const conA = !d.conFA;
    const momentos: [number, number, number, number, number][] = [
      [t, 1, 0, conA ? 0.92 : 1, 0],
      [tI, pPared(0.15), 0, 1, 0],
      [t + F.eyeccion * s * 0.7, pPared(0.8), F.giro, 1, 0],
      [tE, d.sPared, F.giro * 0.6, 1, 0],
      [tR, pPared(0.9), 0, 1, 0],
      [tR + F.abreMitral * s, pPared(0.9 + (F.abreMitral / (F.llenadoRapido - F.relajacion)) * (0.1 - (rapido - ss) / (1 - ss || 1))), 0, 1, 1],
      [tL, pPared(1 - (rapido - ss) / (1 - ss || 1)), 0, 1, F.mitralDiastasis + 0.25],
      [tA, sA, 0, 1, conA ? F.mitralDiastasis : F.mitralDiastasis + 0.1],
      [tAm, f2(sA + 0.75 * (1 - sA)), 0, conA ? F.contraccionAuricula : 1, conA ? 1 : F.mitralDiastasis + 0.1],
      [fin, 1, 0, conA ? 0.92 : 1, 0],
    ];
    for (const [ti, k, giro, c, a] of momentos) {
      pared.push({ offset: o(ti), transform: esc(k, giro) });
      auricula.push({ offset: o(ti), transform: auriculaEn(k, giro, c) });
      valvaA.push({ offset: o(ti), transform: abrirValva(cam.valvas[0], a) });
      valvaP.push({ offset: o(ti), transform: abrirValva(cam.valvas[1], a) });
      raiz.push({ offset: o(ti), transform: raizEn(k, giro) });
    }
    cavidad.push(
      { offset: o(t), transform: esc(1) },
      { offset: o(tI), transform: esc(1) },
      { offset: o(tE), transform: esc(ss, F.giro * 0.6) },
      { offset: o(tR), transform: esc(ss) },
      { offset: o(tL), transform: esc(rapido) },
      { offset: o(tA), transform: esc(preA) },
      { offset: o(fin), transform: esc(1) },
    );
    velo.push(
      { offset: o(t), transform: cerrado },
      { offset: o(tI), transform: cerrado },
      { offset: o(tI + 0.04 * s), transform: 'rotate(0deg)' },
      { offset: o(tE), transform: 'rotate(0deg)' },
      { offset: o(tC), transform: cerrado },
      { offset: o(fin), transform: cerrado },
    );
    // La oleada (camino de `raizAortica`): sale de la válvula, que ha bajado un poco (de `previo` a 0 en la eyección), y la recorre.
    const salida = dash(L - 0.85 * previo);
    onda.push(
      { offset: o(t), opacity: 0, strokeDashoffset: salida },
      { offset: o(tI), opacity: 0, strokeDashoffset: salida },
      { offset: o(tI + 0.04 * s), opacity: 1, strokeDashoffset: dash(L - previo - 0.12 * (largoAorta - previo + L)) },
      { offset: o(tC), opacity: 0.85, strokeDashoffset: dash(-previo - 0.75 * (largoAorta - previo)) },
      { offset: o(tR + 0.04 * s), opacity: 0, strokeDashoffset: dash(-largoAorta) },
      { offset: o(fin), opacity: 0, strokeDashoffset: salida },
    );
    t = fin;
  }
  const cerrar = (l: Fotograma[]) => {
    // Web Animations exige offsets no decrecientes, de 0 a 1.
    const orden = l.filter((x, i) => i === 0 || x.offset >= l[i - 1].offset);
    if (orden[orden.length - 1].offset < 1) orden.push({ ...orden[orden.length - 1], offset: 1 });
    if (orden[0].offset > 0) orden.unshift({ ...orden[0], offset: 0 });
    return orden;
  };
  return {
    /** Duración del ciclo de seis latidos, en milisegundos. */
    duracion: Math.round(d.T * total * 1000),
    cavidad: cerrar(cavidad),
    pared: cerrar(pared),
    velo: cerrar(velo),
    onda: cerrar(onda),
    /** La aurícula sigue al anillo; con fibrilación no se contrae (tiembla: lo anima la vista). */
    auricula: cerrar(auricula),
    /** Valvas de la mitral (anterior y posterior): cerradas en la sístole, abiertas en el llenado rápido y con la aurícula. */
    valvas: [cerrar(valvaA), cerrar(valvaP)] as [Fotograma[], Fotograma[]],
    /** La raíz aórtica sigue a la válvula (rama corazon-conexiones). */
    raiz: cerrar(raiz),
  };
}

/**
 * Tira de ritmo estática (3 s en `ancho` px): un complejo en cada intervalo; sin
 * fibrilación, onda P antes de cada uno; con ella, sin P y con la línea de base
 * dentada. El ritmo se lee sin animación.
 */
export function tiraRitmo(d: Pick<DibujoCorazon, 'T' | 'RR' | 'conFA'>, x0: number, y0: number, ancho: number, k = 1): string {
  // `k` agranda la forma de cada complejo (no el tiempo): 1,5 sobre el fondo.
  const seg = 3;
  const px = ancho / seg;
  const y = (dy: number) => f1(y0 + dy * k);
  const x = (dx: number) => dx * k;
  let tiempo = 0;
  let i = 0;
  let o = `M${x0} ${y0}`;
  while (tiempo < seg - 0.05) {
    const rr = d.T * d.RR[i % 6];
    const xs = x0 + tiempo * px;
    const xq = xs + rr * px * 0.45;
    if (xq + x(21) > x0 + ancho) break;
    if (d.conFA) {
      for (let xx = xs + x(3); xx < xq - x(2); xx += x(4)) o += `L${f1(xx)} ${y((Math.floor((xx - x0) / x(4)) % 2) ? -1.6 : 1.4)}`;
    } else {
      const xp = xq - rr * px * 0.18;
      o += `L${f1(xp - x(4))} ${y0}Q${f1(xp)} ${y(-5)} ${f1(xp + x(4))} ${y0}`;
    }
    o += `L${f1(xq - x(2))} ${y0}L${f1(xq)} ${y(3)}L${f1(xq + x(2.5))} ${y(-18)}L${f1(xq + x(5))} ${y(6)}L${f1(xq + x(7))} ${y0}`;
    o += `Q${f1(xq + x(14))} ${y(-5)} ${f1(xq + x(21))} ${y0}`;
    tiempo += rr;
    i++;
  }
  return `${o}L${x0 + ancho} ${y0}`;
}

// ─────────────────────────── Perfil hemodinámico ───────────────────────────

/** Plano del perfil: congestión de −0,4 a 1 (x 44 → 304); perfusión de −0,8 a 0,4 (y 224 → 20). */
export const PLANO = { x0: 44, x1: 304, y0: 224, y1: 20, cMin: -0.4, cMax: 1, pMin: -0.8, pMax: 0.4 };
export const px = (c: number) => f1(PLANO.x0 + ((recorte(c, PLANO.cMin, PLANO.cMax) - PLANO.cMin) / (PLANO.cMax - PLANO.cMin)) * (PLANO.x1 - PLANO.x0));
export const py = (p: number) => f1(PLANO.y0 - ((recorte(p, PLANO.pMin, PLANO.pMax) - PLANO.pMin) / (PLANO.pMax - PLANO.pMin)) * (PLANO.y0 - PLANO.y1));
export { CORTE_PERFIL, LIMITE_PERFIL };

export interface LecturaPerfil {
  perfil: Perfil;
  nombre: string;
  /** «cerca de frío»…, o vacío. */
  cerca: string;
  /** Posición del punto en el plano y si se sale (muesca «›»). */
  x: number;
  y: number;
  fuera: boolean;
  congestion: number;
  perfusion: number;
}

export function leerPerfil(valores: Estado): LecturaPerfil {
  const p = perfilHemodinamico({ presionLlenado: valores.presionLlenado ?? 0, gc: valores.gc ?? 0 });
  const c = p.congestion;
  const g = p.perfusion;
  return {
    perfil: p.perfil,
    nombre: NOMBRE_PERFIL[p.perfil],
    cerca: cercaDelLimite(p),
    x: px(c),
    y: py(g),
    fuera: c > PLANO.cMax || c < PLANO.cMin || g < PLANO.pMin || g > PLANO.pMax,
    congestion: c,
    perfusion: g,
  };
}

// Fase G5: la estela y su leyenda son comunes al perfil y al mapa glucosa–cetonas (src/app/estela.ts).
export { agruparEstela, LETRA_ESCALA, NOMBRE_ESCALA, leyendaEstela as leyendaPerfil } from '../estela';
