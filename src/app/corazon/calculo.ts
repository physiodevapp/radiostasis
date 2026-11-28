import { flecha } from '../../motor/motor';
import type { Escala, Estado } from '../../motor/tipos';
import { cercaDelLimite, CORTE_PERFIL, LIMITE_PERFIL, NOMBRE_PERFIL, perfilHemodinamico, type Perfil } from '../../temas/insuficiencia-cardiaca/perfil';

/**
 * Vista «corazón» de la insuficiencia cardíaca (fase IC5): de los valores del
 * modelo (−1 a +1, 0 = normal; rigidez, remodelado y las ruedas de estenosis y
 * fibrilación, de 0 a 1) a las propiedades del dibujo y del perfil. Es la tabla
 * «valor del modelo → propiedad visual» de docs/insuficiencia-cardiaca/vista-ic4.md
 * (en el prototipo, `corazon.js`, `calcular`), sin DOM: lo usan el dibujo
 * (vista.ts), el perfil (perfil.ts) y los tests.
 *
 * Coordenadas en el viewBox de la vista (800 × 380); el móvil recorta a
 * `VIEWBOX_MOVIL`.
 */

export const ANCHO = 800;
export const ALTO = 380;
/**
 * Móvil (IC9): arriba, el recorte de la decisión 5 (pulmón, aurícula, ventrículo,
 * válvula y el arranque de la aorta, x 8–460 e y 20–372); debajo, una segunda
 * franja solo del móvil con la circulación (`FRANJA_MOVIL`). Así se ve todo lo
 * que se ve en el escritorio sin encoger los rótulos.
 */
export const VIEWBOX_MOVIL = '8 20 452 652';
export const CAJA_MOVIL = { x: 8, y: 20, w: 452, h: 652 };

/**
 * Segunda franja del móvil (IC9), en coordenadas del mismo viewBox, debajo del
 * recorte de arriba (desde y 384). La aorta baja por el borde derecho y entra en
 * la franja; de ahí, las arterias a los tejidos (izquierda), la vena a la pierna,
 * y la vuelta por abajo hasta el corazón derecho y la yugular (derecha). En medio,
 * la tira de ritmo. La pierna es la del escritorio desplazada (`pierna`).
 */
export const FRANJA_MOVIL = {
  /** Aorta: baja por x 446 desde la del recorte (y 64) y gira a la izquierda en y 412 hasta x 250. */
  aorta: 'M446 64V396Q446 412 430 412H250',
  arterias: 'M256 412C200 412 180 404 120 404M256 412C200 412 180 448 120 448',
  tejidos: { x: 36, y: 394, w: 84, h: 66 },
  /** Desplazamiento de la pierna del escritorio (su borde de arriba, x 708–748 e y 196, queda en x 58–98 e y 500). */
  pierna: { dx: -650, dy: 304 },
  bajada: 'M78 460V502',
  vena: 'M112 648H346V598',
  derecho: { x: 312, y: 540, w: 68, h: 58 },
  yugular: { x: 424, y: 500, w: 16, h: 92 },
  tira: { x: 136, y: 552, w: 164, h: 44 },
};

/**
 * Rótulos de la franja del móvil (IC9): posición, letra y el texto más largo que
 * pueden llevar. El test comprueba que caben en el viewBox y no se pisan.
 */
export interface RotuloMovil {
  id: string;
  x: number;
  y: number;
  tam: number;
  ancla: 'start' | 'middle' | 'end';
  /** El texto más largo posible (con «↑↑» y « · irregular»). */
  largo: string;
}
export const ROTULOS_FRANJA: RotuloMovil[] = [
  { id: 'gasto', x: 452, y: 452, tam: 20, ancla: 'end', largo: 'Gasto ↓↓' },
  { id: 'gastoSub', x: 452, y: 472, tam: 15, ancla: 'end', largo: 'lo que sale por la válvula' },
  { id: 'arterias', x: 136, y: 496, tam: 20, ancla: 'start', largo: 'Arterias ↑↑' },
  { id: 'presion', x: 136, y: 516, tam: 16, ancla: 'start', largo: 'presión ↑↑' },
  { id: 'tejidos', x: 78, y: 480, tam: 15, ancla: 'middle', largo: 'tejidos' },
  { id: 'ritmo', x: 136, y: 544, tam: 18, ancla: 'start', largo: 'Ritmo ↑↑ · irregular' },
  { id: 'venas', x: 414, y: 524, tam: 20, ancla: 'end', largo: 'Venas ↑↑' },
  { id: 'yugular', x: 452, y: 614, tam: 15, ancla: 'end', largo: 'yugular' },
  { id: 'derecho1', x: 346, y: 566, tam: 13, ancla: 'middle', largo: 'corazón' },
  { id: 'derecho2', x: 346, y: 582, tam: 13, ancla: 'middle', largo: 'derecho' },
  { id: 'tobillos', x: 136, y: 628, tam: 20, ancla: 'start', largo: 'Tobillos ↑↑' },
];

/** Caja aproximada de un rótulo (ancho medio de un carácter, 0,55 de la letra). */
export function cajaRotulo(r: RotuloMovil) {
  const w = r.largo.length * r.tam * 0.55;
  const x = r.ancla === 'start' ? r.x : r.ancla === 'end' ? r.x - w : r.x - w / 2;
  return { x, y: r.y - r.tam * 0.8, w, h: r.tam };
}

/** Limita x al intervalo [a, b] (por defecto, de −1 a +1). Un valor que no es un número cuenta como 0. */
export const recorte = (x: number | undefined, a = -1, b = 1) => (Number.isFinite(x) ? Math.max(a, Math.min(b, x as number)) : 0);
export const f1 = (n: number) => Math.round(n * 10) / 10;
const f2 = (n: number) => Math.round(n * 100) / 100;

/** Ventrículo izquierdo: centro, cavidad normal en diástole y giro (la punta abajo a la izquierda). */
export const VI = { cx: 298, cy: 258, rx: 34, ry: 56, giro: 24 };
/** Aurícula izquierda (radio normal). */
export const AI = { cx: 236, cy: 104, r: 30 };
export const PULMON = { x: 22, y: 34, w: 156, h: 172 };
/** Nueve alvéolos de radio 15, en tres filas desplazadas. */
export const ALVEOLOS: [number, number][] = [];
for (let f = 0; f < 3; f++) for (let c = 0; c < 3; c++) ALVEOLOS.push([52 + c * 44 + (f % 2) * 8, 76 + f * 44]);
export const R_ALVEOLO = 15;
export const TOBILLO = { x: 690, y: 300 };
/** Orden de las 14 marcas de fibrosis: con pocas, se reparten parejas por la pared. */
export const ORDEN_FIBROSIS = [0, 7, 3, 10, 5, 12, 1, 8, 4, 11, 6, 13, 2, 9];
/** Desde aquí una rueda cuenta como girada (fibrilación, estenosis): la flecha «↑». */
export const RUEDA_ACTIVA = 0.15;
/** Edema que se dibuja (ondas, chip del móvil) y con fóvea. */
export const EDEMA_VISIBLE = 0.05;
export const EDEMA_FOVEA = 0.3;
/** Intervalos de los seis latidos de un ciclo con fibrilación (suman 6). */
export const RR_FIBRILACION = [0.7, 1.3, 0.85, 1.15, 0.6, 1.4];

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
  /** Bases del ventrículo: la válvula aórtica y la mitral. */
  valvula: Punto;
  mitral: Punto;
  /** Fracción del área que sale en cada latido (de 0,1 a 0,75) y escala lineal de la cavidad en sístole. */
  feDibujo: number;
  sSist: number;
  /** Escala de la pared en sístole: conserva su área y engrosa. */
  sPared: number;
  /** Trama de fibrosis (trazado en coordenadas del ventrículo) y cuántas marcas. */
  fibrosis: string;
  nFibrosis: number;
  /** Aurícula: radio, grosor del borde, tensa (presión de llenado ≥ 0,15) y fibrilación. */
  rA: number;
  bordeA: number;
  tensa: boolean;
  conFA: boolean;
  contornoA: string;
  /** Líquido en los alvéolos, de 0 a 1 (desde el corte del perfil). */
  liquido: number;
  /** Apertura de la válvula aórtica (de 22 a 5,5), largo del chorro, calibre de las arterias y pared de la aorta. */
  apertura: number;
  chorro: number;
  calibreArt: number;
  paredAorta: number;
  /** Luz de las venas (venoconstricción del simpático), altura de la columna de la yugular y edema de 0 a 1. */
  luzVena: number;
  yugular: number;
  edema: number;
  /** Periodo del latido (s) e intervalos de los seis latidos del ciclo (en periodos). */
  T: number;
  RR: number[];
  /** Flechas de los rótulos. */
  f: Record<'precarga' | 'fevi' | 'pll' | 'gc' | 'fc' | 'rvp' | 'pam' | 'pv' | 'vec', string>;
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

  // Ventrículo: tamaño (precarga) y vaciado (FEVI).
  const k = 1 + 0.35 * precarga;
  const rx = f1(VI.rx * k);
  const ry = f1(VI.ry * k);
  const feDibujo = recorte(0.6 * (1 + 0.8 * fevi), 0.1, 0.75);
  const sSist = Math.sqrt(1 - feDibujo);
  // Regla 3, con el adelgazamiento por remodelado de la decisión 8.
  const grosor = Math.max(0, rig - 0.3 * rem);
  const g = f1(Math.max(7, 12 * (1 + 1.2 * grosor - 0.25 * rem)));
  const W = (rx + g) * (ry + g) - rx * ry;
  const sPared = Math.sqrt((rx * ry * sSist * sSist + W) / ((rx + g) * (ry + g)));
  const base = (lado: number): Punto => {
    const xl = lado * 0.4 * (rx + g);
    const yl = -0.917 * (ry + g);
    const t = (VI.giro * Math.PI) / 180;
    return { x: f1(VI.cx + xl * Math.cos(t) - yl * Math.sin(t)), y: f1(VI.cy + xl * Math.sin(t) + yl * Math.cos(t)) };
  };
  const nFibrosis = Math.round(14 * rem);
  let fibrosis = '';
  for (let i = 0; i < nFibrosis; i++) {
    const a = (((ORDEN_FIBROSIS[i] * 360) / 14) * Math.PI) / 180;
    const x = (rx + g / 2) * Math.cos(a);
    const y = (ry + g / 2) * Math.sin(a);
    const nx = Math.cos(a);
    const ny = Math.sin(a);
    const tx = -ny;
    const ty = nx;
    const l = Math.min(4, g / 2 - 1);
    fibrosis += `M${f1(x - nx * l - tx * 2)} ${f1(y - ny * l - ty * 2)}L${f1(x + tx * 2)} ${f1(y + ty * 2)}L${f1(x + nx * l - tx * 2)} ${f1(y + ny * l - ty * 2)}`;
  }

  // Aurícula y pulmón: la presión de llenado.
  const tensa = pll >= CORTE_PERFIL;
  const rA = f1(AI.r * (1 + 0.3 * pll));
  const bordeA = f1(2 + 4 * Math.max(0, pll));
  const conFA = fa >= RUEDA_ACTIVA;
  const amp = 1.2 + 1.8 * fa;
  let contornoA = '';
  const n = 56;
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * 2 * Math.PI;
    const rr = rA + (conFA ? (i % 2 ? amp : -amp) * (0.6 + 0.4 * Math.sin(i * 2.3)) : 0);
    contornoA += `${i ? 'L' : 'M'}${f1(AI.cx + rr * Math.cos(a))} ${f1(AI.cy + rr * Math.sin(a))}`;
  }
  contornoA += 'Z';
  const liquido = recorte((pll - CORTE_PERFIL) / 0.75, 0, 1);

  // Válvula, chorro, aorta y arterias.
  const apertura = f1(22 * (1 - 0.75 * est));
  const chorro = f1(70 * (1 + 0.7 * gc));
  const calibreArt = f1(14 * (1 - 0.4 * rvp));
  const paredAorta = f1(2.5 + 3 * Math.max(0, pam));

  // Venas, yugular y tobillos.
  const luzVena = f1(12 * (1 - 0.35 * recorte(simp, 0, 1)));
  const yugular = f1(recorte(34 * (1 + 1.5 * pv), 6, 92));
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
    `Ventrículo ${tamano} (precarga ${f.precarga}), se vacía ${fevi <= -0.15 ? 'poco' : 'bien'} (FEVI ${f.fevi})` +
    `${grosor >= 0.15 ? ', pared gruesa' : ''}${rem >= 0.15 ? ', con fibrosis' : ''}. ` +
    `Aurícula ${tensa ? 'tensa' : 'normal'}${conFA ? (causasOcultas ? ', no se contrae' : ' y fibrilando') : ''}; pulmón ${liquido > 0 ? 'con líquido' : 'seco'} (presión de llenado ${f.pll}). ` +
    `${est >= RUEDA_ACTIVA ? (causasOcultas ? 'Chorro aórtico fino. ' : 'Válvula aórtica estrecha. ') : ''}` +
    `Gasto ${f.gc}, arterias ${rvp >= 0.15 ? 'estrechas' : rvp <= -0.15 ? 'anchas' : 'normales'}, presión arterial ${f.pam}. ` +
    `Presión venosa ${f.pv}${edema > EDEMA_VISIBLE ? ', edemas' : ''}. Ritmo ${conFA ? 'rápido e irregular' : fc >= 0.15 ? 'rápido y regular' : 'regular'}.`;

  return {
    escala, rx, ry, g, grosor, valvula: base(1), mitral: base(-1), feDibujo, sSist: f2(sSist), sPared: f2(sPared), fibrosis, nFibrosis,
    rA, bordeA, tensa, conFA, contornoA, liquido, apertura, chorro, calibreArt, paredAorta,
    luzVena, yugular, edema, T, RR, f, descripcion,
  };
}

/** Fotograma de una animación del latido (Web Animations): `offset` de 0 a 1. */
export interface Fotograma {
  offset: number;
  transform?: string;
  opacity?: number;
}

/**
 * Fases del latido (decisión 4 y «Ritmo»): un ciclo de seis latidos con sus
 * intervalos (iguales sin fibrilación). En cada latido la cavidad va de 1 a
 * `sSist` y vuelve (sístole en el 45 % de 0,55 · intervalo); la pared, de 1 a
 * `sPared`; el chorro aparece en la sístole; la aurícula se contrae a 0,88 justo
 * antes del latido siguiente (solo sin fibrilación).
 */
export function fasesLatido(d: Pick<DibujoCorazon, 'RR' | 'T' | 'sSist' | 'sPared' | 'conFA'>) {
  const total = d.RR.reduce((a, b) => a + b, 0);
  const o = (t: number) => Math.min(1, Math.max(0, f2((t / total) * 1000) / 1000));
  const cavidad: Fotograma[] = [];
  const pared: Fotograma[] = [];
  const chorro: Fotograma[] = [{ offset: 0, opacity: 0, transform: 'scaleX(0.2)' }];
  const auricula: Fotograma[] = [{ offset: 0, transform: 'scale(1)' }];
  let t = 0;
  for (const rr of d.RR) {
    const dur = Math.min(rr, 1) * 0.55;
    cavidad.push({ offset: o(t), transform: 'scale(1)' }, { offset: o(t + dur * 0.45), transform: `scale(${d.sSist})` }, { offset: o(t + dur), transform: 'scale(1)' });
    pared.push({ offset: o(t), transform: 'scale(1)' }, { offset: o(t + dur * 0.45), transform: `scale(${d.sPared})` }, { offset: o(t + dur), transform: 'scale(1)' });
    chorro.push(
      { offset: o(t), opacity: 0, transform: 'scaleX(0.2)' },
      { offset: o(t + dur * 0.3), opacity: 1, transform: 'scaleX(1)' },
      { offset: o(t + dur * 0.6), opacity: 0, transform: 'scaleX(1)' },
    );
    t += rr;
    const tA = t - 0.16;
    auricula.push({ offset: o(tA - 0.1), transform: 'scale(1)' }, { offset: o(tA), transform: 'scale(0.88)' }, { offset: o(t), transform: 'scale(1)' });
  }
  const cerrar = (l: Fotograma[], ultimo: Fotograma) => {
    // Web Animations exige offsets no decrecientes y termina en 1.
    const orden = l.filter((x, i) => i === 0 || x.offset >= l[i - 1].offset);
    if (orden[orden.length - 1].offset < 1) orden.push({ ...ultimo, offset: 1 });
    if (orden[0].offset > 0) orden.unshift({ ...ultimo, offset: 0 });
    return orden;
  };
  return {
    /** Duración del ciclo de seis latidos, en milisegundos. */
    duracion: Math.round(d.T * total * 1000),
    cavidad: cerrar(cavidad, { offset: 1, transform: 'scale(1)' }),
    pared: cerrar(pared, { offset: 1, transform: 'scale(1)' }),
    chorro: cerrar(chorro, { offset: 1, opacity: 0, transform: 'scaleX(1)' }),
    auricula: d.conFA ? [] : cerrar(auricula, { offset: 1, transform: 'scale(1)' }),
  };
}

/**
 * Tira de ritmo estática (3 s en `ancho` px): un complejo en cada intervalo; sin
 * fibrilación, onda P antes de cada uno; con ella, sin P y con la línea de base
 * dentada. El ritmo se lee sin animación.
 */
export function tiraRitmo(d: Pick<DibujoCorazon, 'T' | 'RR' | 'conFA'>, x0: number, y0: number, ancho: number): string {
  const seg = 3;
  const px = ancho / seg;
  let tiempo = 0;
  let i = 0;
  let o = `M${x0} ${y0}`;
  while (tiempo < seg - 0.05) {
    const rr = d.T * d.RR[i % 6];
    const xs = x0 + tiempo * px;
    const xq = xs + rr * px * 0.45;
    if (xq + 21 > x0 + ancho) break;
    if (d.conFA) {
      for (let xx = xs + 3; xx < xq - 2; xx += 4) o += `L${f1(xx)} ${f1(y0 + ((Math.floor(xx / 4) % 2) ? -1.6 : 1.4))}`;
    } else {
      const xp = xq - rr * px * 0.18;
      o += `L${f1(xp - 4)} ${y0}Q${f1(xp)} ${y0 - 5} ${f1(xp + 4)} ${y0}`;
    }
    o += `L${f1(xq - 2)} ${y0}L${f1(xq)} ${y0 + 3}L${f1(xq + 2.5)} ${y0 - 18}L${f1(xq + 5)} ${y0 + 6}L${f1(xq + 7)} ${y0}`;
    o += `Q${f1(xq + 14)} ${y0 - 5} ${f1(xq + 21)} ${y0}`;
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

/** Letra de cada escala en la estela del perfil. */
export const LETRA_ESCALA: Record<Escala, string> = { minutos: 'M', horas: 'H', dias: 'D', estable: 'E' };

/** Grupos de puntos consecutivos de la estela a menos de un radio (P3 de la IC5). El último grupo lleva el punto actual. */
export function agruparEstela<T extends { x: number; y: number; letra: string }>(lista: T[], radioHueco: number, radioActual: number): { x: number; y: number; letras: string[]; actual: boolean }[] {
  const grupos: { x: number; y: number; letras: string[]; actual: boolean }[] = [];
  lista.forEach((e, i) => {
    const actual = i === lista.length - 1;
    const g = grupos[grupos.length - 1];
    const radio = actual ? radioActual : radioHueco;
    if (g && Math.hypot(e.x - g.x, e.y - g.y) < radio) {
      g.letras.push(e.letra);
      // El punto actual manda: el grupo se dibuja donde está él.
      if (actual) Object.assign(g, { x: e.x, y: e.y, actual: true });
    } else grupos.push({ x: e.x, y: e.y, letras: [e.letra], actual });
  });
  return grupos;
}

/** Nombre de cada escala en la leyenda del perfil (IC9). */
export const NOMBRE_ESCALA: Record<Escala, string> = { minutos: 'Minutos', horas: 'Horas', dias: 'Días', estable: 'Estado estable' };

/**
 * Leyenda corta bajo el plano del perfil (IC9; textos revisados por Fable 5.2 en la IC9b,
 * docs/insuficiencia-cardiaca/revision-ic9-fable.md, L1–L4): la cruz de lo normal, las marcas
 * de la estela tal como salen en el plano y en su orden (una letra suelta, o las letras
 * fundidas, «M·D», con las escalas que coinciden) y el punto lleno (la escala elegida).
 * Una letra fundida no sale además suelta: la leyenda solo enseña marcas que están en el plano.
 */
export function leyendaPerfil(grupos: { letras: string[]; actual: boolean }[], escala: Escala): { marca: string; texto: string }[] {
  const porLetra = Object.fromEntries(Object.entries(LETRA_ESCALA).map(([e, l]) => [l, e as Escala]));
  const fundidas = (letras: string[]) => {
    const nombres = letras.map((l) => NOMBRE_ESCALA[porLetra[l]]);
    return { marca: letras.join('·'), texto: `${nombres.slice(0, -1).join(', ')} y ${nombres[nombres.length - 1]} coinciden` };
  };
  const items: { marca: string; texto: string }[] = [{ marca: '+', texto: 'normal' }];
  for (const g of grupos) {
    if (g.actual) continue;
    items.push(g.letras.length > 1 ? fundidas(g.letras) : { marca: g.letras[0], texto: NOMBRE_ESCALA[porLetra[g.letras[0]]] });
  }
  items.push({ marca: '●', texto: `${NOMBRE_ESCALA[escala]} (la escala elegida)` });
  // Las letras que coinciden con el punto lleno van escritas encima de él: después de su entrada.
  for (const g of grupos) if (g.actual && g.letras.length > 1) items.push(fundidas(g.letras));
  return items;
}
