import { flecha } from '../../motor/motor';
import type { Escala, Estado } from '../../motor/tipos';
import { cercaDelLimite, CETONAS_ACIDOSIS, CORTE_MAPA, LIMITE_MAPA, mapaGlucosaCetonas, nombreMapa, subtituloMapa, type Zona } from '../../temas/glucemia/mapa';

/**
 * Vista «el combustible» de la glucemia (fase G5): de los valores del modelo
 * (−1 a +1, 0 = normal; las cetonas y la glucosuria, de 0 a 1; las ruedas de
 * causa, de 0 a 1) a las propiedades del dibujo y del mapa glucosa–cetonas. Es
 * la tabla «valor del modelo → propiedad visual» de docs/glucemia/vista-g4.md,
 * con las correcciones de la G3b (G25 de docs/glucemia/revision-g3-fable.md):
 * en el prototipo, `calcular` de docs/glucemia/prototipo/glucemia.js. Sin DOM:
 * lo usan el dibujo (vista.ts y piezas.ts), el mapa (mapa.ts) y los tests.
 *
 * Seis PIEZAS (hígado, páncreas, grasa, intestino, músculo y riñón con la
 * suprarrenal) en cajas de 176 × 120 con el puerto a la sangre a la derecha, y
 * un TRONCO (la sangre) que las une. La disposición (móvil o escritorio) solo
 * cambia dónde van las piezas y los rótulos.
 */

export const recorte = (x: number | undefined, a = -1, b = 1) => (Number.isFinite(x) ? Math.max(a, Math.min(b, x as number)) : 0);
export const f1 = (n: number) => Math.round(n * 10) / 10;

/** Colores (iguales en Retro y en Clásico: el dibujo es fisiología). */
export const COL = {
  fondo: '#1C1916', texto: '#EDE6D6', texto2: '#CFC6B6', tenue: '#A89F91', acento: '#F2B544',
  glucosa: '#F3E7C6', cetona: '#B58BD9', insulina: '#7FC8A9', glucagon: '#E38A6B', grasa: '#E3C26A', incretina: '#9FC9E0', glucogeno: '#E3B95C',
  higado: '#6B2B27', higadoBorde: '#B0645A',
  pancreas: '#B98A5E', pancreasBorde: '#D9B48A', islote: '#2E2320',
  intestino: '#9C5A4C', luz: '#5E2A24', estomago: '#B8705E', estomagoBorde: '#D99A88',
  musculo: '#8E3A34', estria: '#A8574D', membrana: '#E8DCC4',
  adiposo: '#3A2E22', adipocito: '#D9CBB0',
  rinon: '#7A3A36', rinonBorde: '#C98C80', corteza: '#D9B45A', medula: '#8E443C', orina: '#D9C76A',
  sangre: '#4A1416', sangreAcida: '#3B2152', pared: '#C98C80', hematie: '#B3362F', hematieBorde: '#D04A42',
  vacio: '#6E5A4E',
} as const;

/** Mezcla de dos colores «#rrggbb» (t de 0 a 1). */
export function mezcla(a: string, b: string, t: number): string {
  const c = (x: string, i: number) => parseInt(x.slice(1 + 2 * i, 3 + 2 * i), 16);
  return '#' + [0, 1, 2].map((i) => Math.round(c(a, i) + (c(b, i) - c(a, i)) * recorte(t, 0, 1)).toString(16).padStart(2, '0')).join('');
}

// ---------- Geometría ----------
export type IdPieza = 'higado' | 'pancreas' | 'grasa' | 'intestino' | 'musculo' | 'rinon';
/** Caja de cada pieza (coordenadas locales); el puerto (salida a la sangre) en (176, 60). */
export const PIEZA = { w: 176, h: 120, puerto: 60 };
/** Dónde va cada pieza: columna izquierda (puerto a la derecha) o derecha (en espejo) y fila. */
export const SITIO: Record<IdPieza, { col: 'izq' | 'der'; fila: number }> = {
  higado: { col: 'izq', fila: 0 }, pancreas: { col: 'der', fila: 0 },
  grasa: { col: 'izq', fila: 1 }, intestino: { col: 'der', fila: 1 },
  musculo: { col: 'izq', fila: 2 }, rinon: { col: 'der', fila: 2 },
};
export const PIEZAS: IdPieza[] = ['higado', 'pancreas', 'grasa', 'intestino', 'musculo', 'rinon'];
/** Puertos secundarios (y local) que unen las piezas por los carriles del tronco. */
export const PUERTO = { higadoAG: 80, grasaAG: 64, intestinoIncretinas: 40, pancreasIncretinas: 100 };

export interface Disposicion {
  ancho: number;
  alto: number;
  cabecera: { x: number; y: number; tam: number };
  col: { izq: number; der: number };
  tronco: { x: number; w: number };
  piezaY(fila: number): number;
  rotulo(col: 'izq' | 'der', fila: number): { x: number; y: number; ancla: 'start' | 'end'; lineas: number[]; tam: number[]; ancho: number };
}

/**
 * Móvil (412 × 915: el SVG a todo el ancho, unos 380 px): viewBox 400 × 562,
 * dos columnas de piezas a los lados del tronco y los rótulos encima de cada
 * pieza. Escritorio: viewBox 800 × 424, las mismas columnas en el centro y los
 * rótulos a los lados. `ancho` es el sitio de cada rótulo (la banda hasta el
 * tronco o hasta el borde).
 */
export const DISPOSICION: Record<'movil' | 'escritorio', Disposicion> = {
  movil: {
    ancho: 400, alto: 562, cabecera: { x: 200, y: 22, tam: 16 },
    col: { izq: 6, der: 218 }, tronco: { x: 186, w: 28 },
    piezaY: (fila) => 34 + fila * 176 + 50,
    rotulo: (col, fila) => ({ x: col === 'izq' ? 6 : 220, y: 34 + fila * 176, ancla: 'start', lineas: [16, 32, 46.5], tam: [17, 13, 13], ancho: col === 'izq' ? 178 : 180 }),
  },
  escritorio: {
    ancho: 800, alto: 424, cabecera: { x: 400, y: 21, tam: 15 },
    col: { izq: 206, der: 418 }, tronco: { x: 386, w: 28 },
    piezaY: (fila) => 32 + fila * 132,
    rotulo: (col, fila) => ({ x: col === 'izq' ? 196 : 604, y: 32 + fila * 132, ancla: col === 'izq' ? 'end' : 'start', lineas: [42, 61, 79], tam: [15, 13, 13], ancho: 194 }),
  },
};

// ---------- Cortes ----------
/** Cortes del dibujo: los de la flecha (0,15), la acidez, el umbral del riñón (0,4, unos 180 mg/dL) y lo que activa una rueda. */
export const CORTE = { acido: -0.15, umbralRinon: 0.4, activa: 0.15 };
/** Qué no se mueve en cada escala (el icono del reloj). */
export const QUIETO: Record<Escala, { glucogeno?: boolean; cortisol?: boolean; cetonas?: boolean; hba1c?: boolean }> = {
  minutos: { glucogeno: true, cortisol: true, cetonas: true, hba1c: true },
  horas: { hba1c: true },
  dias: { hba1c: true },
  estable: {},
};

/** Ancho de un caudal: de 0,8 (cerrado) a 5,8 (al máximo); 3,3 lo normal. */
export const ancho = (v: number) => f1(0.8 + 5 * recorte((1 + v) / 2, 0, 1));
/** Periodo de la animación de un caudal en milisegundos (más caudal, más rápido). */
export const periodo = (v: number) => Math.round(2400 / (0.3 + recorte((1 + v) / 2, 0, 1) * 1.4));
/** Recuento en ranuras de 0 a 4 (2 lo normal): «↑↑» 3, +1 → 4, −0,5 → 1, −1 → 0. */
export const ranuras4 = (v: number) => Math.round(recorte(2 + 2 * v, 0, 4));

export interface DibujoGlucemia {
  escala: Escala;
  sangre: { relleno: string; acida: boolean; fracGlucosa: number; fracCetonas: number; glucados: number; relojHematies: boolean };
  higado: {
    llenado: number; granulos: number; reloj: boolean;
    wGlucogenolisis: number; tGlucogenolisis: number; wGluconeogenesis: number; tGluconeogenesis: number; giro: number;
    wCetonas: number; tCetonas: number; rombos: number; wAG: number; tAG: number;
    insulina: number; glucagon: number; resistencia: number;
  };
  /** G8b (T1): `betaNeutras`, en un reto sin corregir las células β salen en contorno (ni vivas ni perdidas). */
  pancreas: { betaVivas: number; betaNeutras: boolean; insulina: number; glucagon: number; incretinas: number };
  intestino: { comidaActiva: number; comidaFantasma: boolean; ayunoActivo: boolean; bocados: number; wSalida: number; tSalida: number; wIncretinas: number };
  grasa: { rGota: number; acidos: number; wAG: number; tAG: number; insulina: number; resistencia: number };
  musculo: { abiertas: number; wEntrada: number; tEntrada: number; insulina: number; resistencia: number };
  rinon: { nivel: number; rebosa: boolean; wRebose: number; tRebose: number; gotas: number; glucosaEnOrina: boolean; apagados: number; rayos: number; cortisol: number; relojCortisol: boolean };
  carriles: { acidos: number; incretinas: number };
  /**
   * Fase G6c (duda 1 de docs/glucemia/vista-g4.md): la entrada de lo que se
   * inyecta (la insulina basal y, en «Horas», la rápida, el glucagón de rescate y
   * la glucosa por vena) por el carril derecho del tronco, entre el páncreas y el
   * intestino, sin pasar por el islote. `contenido`: una forma por cada cosa.
   */
  inyeccion: { visible: boolean; contenido: ('insulina' | 'glucagon' | 'glucosa')[] };
  /** Rótulos fuera de las piezas: la cabecera de la sangre y tres líneas por pieza (vacías si no hay nada que decir). */
  rotulos: { cabecera: string } & Record<IdPieza, [string, string, string]>;
  /** Texto para el lector de pantalla, con las flechas en palabras. */
  aria: string;
  /** Resumen corto para la barra del dibujo plegado en el móvil. */
  resumen: string;
}

const PALABRA: Record<string, string> = { '↑↑': 'sube mucho', '↑': 'sube', '↓↓': 'baja mucho', '↓': 'baja', '=': 'normal' };
/** Las flechas de un rótulo, en palabras (para el lector de pantalla). */
export const enPalabrasRotulo = (t: string) => t.replace(/↑↑|↓↓|↑|↓|=/g, (f) => PALABRA[f]);

/**
 * De los valores del modelo y las ruedas de causa (las entradas) a las
 * propiedades del dibujo. La comida solo actúa en «Minutos»; el ayuno, desde
 * «Días»; la resistencia se dibuja con su rueda (no tiene nodo: corta el tono).
 */
/**
 * Fase G7c: la sesión de ejercicio. `momento` («durante» o «despues») con la
 * rueda de la sesión girada; `encima` (M1): la comida, la insulina rápida y la
 * glucosa oral actúan en la sesión aunque la escala sea el estado estable.
 */
export interface SesionDibujo {
  momento: 'antes' | 'durante' | 'despues';
  encima: boolean;
  /** G7e (D1): la captación del músculo justo antes de empezar («Antes»), para el rótulo «repone glucógeno». */
  captacionAntes?: number;
}

/**
 * G7e (D1 de docs/glucemia/revision-g7b-fable.md): «repone glucógeno» solo si,
 * al terminar, el músculo capta al menos esto más que antes de empezar. Con
 * cetonas (la 471 frena también la 473) no capta más y el rótulo no sale.
 */
export const REPONE_GLUCOGENO = 0.15;

/**
 * G8b (T1 de docs/glucemia/revision-g8-fable.md): ruedas de causa que el dibujo
 * no enseña en un reto sin corregir (`causasOcultas`): el déficit (células β),
 * la resistencia (candados y «resiste») y el ayuno (el intestino vacío). La
 * comida se ve: es un flujo que entra y la dicen los enunciados.
 */
export const RUEDAS_OCULTAS_RETO = ['deficitInsulina', 'resistenciaInsulina', 'ayuno'] as const;

export function calcularDibujo(valores: Estado, entradas: Readonly<Record<string, number>>, escala: Escala, sesion?: SesionDibujo, causasOcultas = false): DibujoGlucemia {
  const v = (id: string) => recorte(valores[id] ?? 0);
  const rueda = (id: string) => (causasOcultas && (RUEDAS_OCULTAS_RETO as readonly string[]).includes(id) ? 0 : recorte(entradas[id] ?? 0, 0, 1));
  const quieto = QUIETO[escala];
  const g = v('glucemia'), k = recorte(valores.cetonas ?? 0, 0, 1), bic = v('bicarbonato');
  const ins = v('insulina'), secr = v('secrecionInsulina'), glucag = v('glucagon');
  const glucogeno = v('glucogeno'), ggl = v('glucogenolisis'), gng = v('gluconeogenesis'), phg = v('phg');
  const capt = v('captacionMuscular'), lip = v('lipolisis'), cetog = v('cetogenesis');
  const tfg = v('tfg'), diur = v('diuresis'), gu = recorte(valores.glucosuria ?? 0, 0, 1);
  const adr = v('simpatico'), cort = v('glucocorticoide'), lact = v('lactato'), hba1c = v('hba1c');
  const deficit = rueda('deficitInsulina'), resist = rueda('resistenciaInsulina');
  const comida = rueda('comida'), ayuno = rueda('ayuno');
  const F = flecha;

  const acida = bic <= CORTE.acido;
  const sangre = {
    relleno: mezcla(COL.sangre, COL.sangreAcida, (-bic - 0.1) / 0.6),
    acida,
    fracGlucosa: recorte(0.16 * (1 + 1.1 * g), 0.03, 0.4),
    fracCetonas: recorte(0.3 * Math.max(0, k), 0, 0.3),
    glucados: escala === 'estable' ? Math.round(recorte(4 * Math.max(0, hba1c), 0, 4)) : 0,
    relojHematies: !!quieto.hba1c,
  };

  // G25 (b): dos tramos; el depósito vacío (−1) es 0 gránulos y lo normal, 11.
  const llenado = glucogeno < 0 ? recorte(0.55 * (1 + glucogeno), 0, 1) : recorte(0.55 + 0.45 * glucogeno, 0, 1);
  const higado = {
    llenado, granulos: Math.round(20 * llenado), reloj: !!quieto.glucogeno,
    wGlucogenolisis: ancho(ggl), tGlucogenolisis: periodo(ggl),
    wGluconeogenesis: ancho(gng), tGluconeogenesis: periodo(gng),
    giro: Math.round(6000 / (0.3 + recorte((1 + gng) / 2, 0, 1) * 1.4)),
    wCetonas: ancho(cetog), tCetonas: periodo(cetog), rombos: Math.round(recorte(4 * cetog, 0, 4)),
    wAG: ancho(lip), tAG: periodo(lip),
    insulina: ranuras4(ins), glucagon: ranuras4(glucag), resistencia: f1(0.85 * resist),
  };

  // Fase G6c: la comida actúa en «Minutos» y en «Horas» (497 y 498); la glucosa oral, solo en «Horas», entra por el mismo sitio.
  // Fase G7c (M1): con la sesión, lo de encima actúa como en «Horas».
  const enHoras = escala === 'horas' || !!sesion?.encima;
  const comidaActiva = escala === 'minutos' || enHoras ? comida : 0;
  const glucosaOral = enHoras ? rueda('glucosaOral') : 0;
  const entraPorBoca = Math.max(comidaActiva, glucosaOral);
  const DOSIS = 0.02;
  const contenido: DibujoGlucemia['inyeccion']['contenido'] = [];
  if (rueda('insulinaBasal') > DOSIS || (enHoras && rueda('insulinaRapida') > DOSIS)) contenido.push('insulina');
  if (enHoras && rueda('glucagonRescate') > DOSIS) contenido.push('glucagon');
  if (enHoras && rueda('glucosaIV') > DOSIS) contenido.push('glucosa');
  const inyeccion = { visible: contenido.length > 0, contenido };
  const insulinaInyectada = contenido.includes('insulina');
  const pancreas = { betaVivas: Math.round(8 * (1 - deficit)), betaNeutras: causasOcultas, insulina: ranuras4(secr), glucagon: ranuras4(glucag), incretinas: comidaActiva };
  const intestino = {
    comidaActiva,
    comidaFantasma: comida >= CORTE.activa && escala !== 'minutos' && !enHoras,
    ayunoActivo: ayuno >= CORTE.activa && escala !== 'minutos',
    bocados: Math.round(10 * comida),
    wSalida: entraPorBoca > 0.02 ? f1(0.8 + 5 * entraPorBoca) : 0,
    tSalida: periodo(entraPorBoca * 2 - 1),
    wIncretinas: comidaActiva > 0.02 ? f1(1 + 2.5 * comidaActiva) : 0,
  };
  const ayunoFantasma = ayuno >= CORTE.activa && escala === 'minutos';

  const fa = recorte((1 + lip) / 2, 0, 1);
  const grasa = { rGota: f1(15 * (1 - 0.3 * Math.max(0, lip))), acidos: Math.round(6 * fa), wAG: ancho(lip), tAG: periodo(lip), insulina: ranuras4(ins), resistencia: f1(0.85 * resist) };
  const musculo = { abiertas: Math.round(recorte(3 + 3 * capt, 0, 6)), wEntrada: ancho(capt), tEntrada: periodo(capt), insulina: ranuras4(ins), resistencia: f1(0.85 * resist) };
  const rinon = {
    nivel: recorte((g + 1) / 2, 0, 1), rebosa: gu > 0.02, wRebose: f1(0.8 + 4 * gu), tRebose: periodo(gu * 2 - 1),
    // G25 (a): la poliuria del debut tiene que dar más gotas que lo normal.
    gotas: Math.round(recorte(2 + 4 * diur, 0, 4)), glucosaEnOrina: gu > 0.05,
    apagados: Math.round(recorte(4.6 * Math.max(0, -tfg), 0, 4)),
    rayos: Math.round(recorte(4 * Math.max(0, adr), 0, 4)), cortisol: Math.round(recorte(6 * Math.max(0, cort), 0, 6)),
    relojCortisol: !!quieto.cortisol,
  };
  const carriles = { acidos: Math.round(6 * fa), incretinas: Math.round(5 * comidaActiva) };

  // Rótulos (fuera de las piezas). G25 (d): la insulina de la sangre (las llaves) lleva su flecha en la grasa.
  const cabecera = `Sangre · glucosa ${F(g)} · cetonas ${F(k)}${acida ? ' · ácida' : ''}`;
  let int2 = 'entre comidas', int3 = '';
  if (comidaActiva >= CORTE.activa) {
    int2 = `entra glucosa ${F(comidaActiva)}`;
    int3 = 'incretinas al páncreas';
  } else if (glucosaOral >= CORTE.activa) int2 = 'glucosa por boca';
  else if (intestino.comidaFantasma) int2 = 'comida: en Minutos y Horas';
  else if (intestino.ayunoActivo) int2 = 'en ayuno: no entra nada';
  else if (ayunoFantasma) int2 = 'ayuno: desde Días';
  const resiste = resist >= CORTE.activa;
  const conSesion = (entradas.sesionAerobica ?? 0) > 0;
  const enEsfuerzo = conSesion && sesion?.momento === 'durante';
  const alTerminar = conSesion && sesion?.momento === 'despues';
  const repone = alTerminar && sesion?.captacionAntes !== undefined && (valores.captacionMuscular ?? 0) - sesion.captacionAntes >= REPONE_GLUCOGENO - 1e-9;
  const lactatoAlto = lact >= CORTE.activa;
  const filtraMal = tfg <= -CORTE.activa;
  // V1 de la revisión de la G5: «sin células β» solo si el islote no dibuja ninguna viva.
  const rotulos: DibujoGlucemia['rotulos'] = {
    cabecera,
    // V2 de la revisión de la G5: la cetogénesis solo sale en «↑» o más; las cetonas no bajan de lo normal.
    higado: ['Hígado', `sale glucosa ${F(phg)}`, `glucógeno ${F(glucogeno)}${cetog >= CORTE.activa ? ` · cetonas ${F(cetog)}` : ''}`],
    // G6c: la insulina inyectada no sale del islote; el rótulo lo dice junto a las células β.
    pancreas: ['Páncreas (islote)', `insulina ${F(secr)} · glucagón ${F(glucag)}`,
      deficit >= CORTE.activa
        ? insulinaInyectada
          // Más corto con la inyección: cabe en la banda del móvil (180 px a 13 px).
          // D2 de la revisión de la G6d: «se inyecta», como la leyenda («inyectada» junto a «insulina ↓↓» se leía baja).
          // «pocas células β · se inyecta» (28 caracteres) no cabe en la banda del móvil (180 a 13 px): «inyección».
          ? (pancreas.betaVivas === 0 ? 'sin células β · se inyecta' : 'pocas células β · inyección')
          : (pancreas.betaVivas === 0 ? 'sin células β' : 'faltan células β')
        : insulinaInyectada ? 'insulina: se inyecta' : ''],
    intestino: ['Intestino', int2, int3],
    // D1 de la revisión de la G5: «resiste» delante, como en el músculo (el sujeto es la grasa).
    grasa: ['Grasa', `ácidos grasos ${F(lip)}`, `${resiste ? 'resiste · ' : ''}insulina ${F(ins)}`],
    // Fase G7c: con la sesión, el músculo se contrae («durante») o rellena su glucógeno («al terminar»; G7e, D1: si capta más que antes).
    // Dos cosas como mucho (cabe en la banda del móvil): durante, la contracción y el lactato o la resistencia; al terminar, el glucógeno.
    musculo: ['Músculo', `capta glucosa ${F(capt)}`,
      enEsfuerzo ? ['se contrae', lactatoAlto ? `lactato ${F(lact)}` : resiste ? 'resiste' : ''].filter(Boolean).join(' · ')
      : repone ? 'repone glucógeno'
      : [resiste ? (lactatoAlto ? 'resiste' : 'resiste a la insulina') : '', lactatoAlto ? `lactato ${F(lact)}` : ''].filter(Boolean).join(' · ')],
    rinon: [
      'Riñón y suprarrenal',
      filtraMal ? `filtra ${F(tfg)} · glucosuria ${F(gu)}` : `glucosa en orina ${F(gu)}`,
      adr >= CORTE.activa || cort >= CORTE.activa ? `adrenalina ${F(adr)} · cortisol ${F(cort)}` : '',
    ],
  };
  const NOMBRE: Record<IdPieza, string> = { higado: 'Hígado', pancreas: 'Páncreas', grasa: 'Grasa', intestino: 'Intestino', musculo: 'Músculo', rinon: 'Riñón y suprarrenal' };
  const QUE: Record<DibujoGlucemia['inyeccion']['contenido'][number], string> = { insulina: 'insulina', glucagon: 'glucagón', glucosa: 'glucosa' };
  const aria = enPalabrasRotulo([
    cabecera,
    ...(inyeccion.visible ? [`Se inyecta ${contenido.map((c) => QUE[c]).join(', ')}`] : []),
    ...PIEZAS.map((p) => [NOMBRE[p], ...rotulos[p].slice(1).filter(Boolean)].join(', ')),
  ].join('. ') + '.');
  return {
    escala, sangre, higado, pancreas, intestino, grasa, musculo, rinon, carriles, inyeccion, rotulos, aria,
    resumen: `glucosa ${F(g)} · cetonas ${F(k)} · insulina ${F(ins)}`,
  };
}

// ---------- Tronco: ranuras de la glucosa y las cetonas ----------
/** Altura de los tres hematíes, en fracción del tronco. */
export const HEMATIES = [0.17, 0.5, 0.83];

/**
 * Ranuras del tronco de una disposición (dos columnas al tresbolillo cada 8,
 * sin pisar los hematíes): coordenadas absolutas. Siempre las mismas: el dibujo
 * crea un círculo y un rombo por ranura una vez y enseña los que tocan.
 */
export function ranurasTronco(D: Disposicion): { x: number; y: number }[] {
  const y0 = D.piezaY(0), y1 = D.piezaY(2) + PIEZA.h, x = D.tronco.x;
  const yh = HEMATIES.map((f) => f1(y0 + f * (y1 - y0)));
  const ranuras: { x: number; y: number }[] = [];
  for (let y = y0 + 2; y <= y1 - 2; y += 8) {
    for (const [dx, dy] of [[10, 0], [18, 4]]) {
      const yy = y + dy;
      if (yy <= y1 - 2 && yh.every((h) => Math.abs(h - yy) > 11)) ranuras.push({ x: x + dx, y: yy });
    }
  }
  return ranuras;
}

/**
 * Qué lleva cada ranura (reparto parejo a lo largo del tronco): la glucosa en
 * las ranuras donde ⌊(i + 1) · f⌋ cambia; las cetonas, igual pero desplazadas
 * media ranura y sin pisar la glucosa.
 */
export function repartoTronco(n: number, fGlucosa: number, fCetonas: number): ('glucosa' | 'cetona' | null)[] {
  const r: ('glucosa' | 'cetona' | null)[] = Array(n).fill(null);
  for (let i = 0; i < n; i++) if (Math.floor((i + 1) * fGlucosa) > Math.floor(i * fGlucosa)) r[i] = 'glucosa';
  for (let i = 0; i < n; i++) if (!r[i] && Math.floor((i + 1.5) * fCetonas) > Math.floor((i + 0.5) * fCetonas)) r[i] = 'cetona';
  return r;
}

// ---------- Rótulos: cajas para comprobar que caben y no se pisan ----------
/**
 * Caja estimada de un rótulo (como `cajaRotulo` de la IC9): 0,5 de la letra por
 * carácter (la letra de la app es la condensada; las capturas lo miden además
 * con getBBox) y la tinta, de 0,8 de la letra por encima de la línea base a 0,2
 * por debajo.
 */
export function cajaRotulo(texto: string, x: number, y: number, tam: number, ancla: 'start' | 'end' | 'middle') {
  const w = texto.length * 0.5 * tam;
  const x0 = ancla === 'start' ? x : ancla === 'end' ? x - w : x - w / 2;
  return { x: x0, y: y - 0.8 * tam, w, h: tam };
}

/** Las cajas de los rótulos de un dibujo en una disposición (las líneas vacías no cuentan). */
export function cajasRotulos(D: Disposicion, rotulos: DibujoGlucemia['rotulos']) {
  const cajas: { id: string; x: number; y: number; w: number; h: number }[] = [];
  const c = D.cabecera;
  cajas.push({ id: 'cabecera', ...cajaRotulo(rotulos.cabecera, c.x, c.y, c.tam, 'middle') });
  for (const p of PIEZAS) {
    const R = D.rotulo(SITIO[p].col, SITIO[p].fila);
    rotulos[p].forEach((t, i) => t && cajas.push({ id: `${p}-${i}`, ...cajaRotulo(t, R.x, R.y + R.lineas[i], R.tam[i], R.ancla) }));
  }
  return cajas;
}

/**
 * Fase G6c: la jeringa de lo que se inyecta, en el carril derecho del tronco,
 * justo bajo el páncreas (en el móvil, por encima del rótulo del intestino).
 * `x`, `y`: la punta de la aguja, dentro del tronco.
 */
export function cajaInyeccion(D: Disposicion) {
  // D1 de la revisión de la G6d: 1,5 veces mayor en el móvil y el doble en el escritorio (con 1 se leía como una raya).
  // En el móvil, así, tocaba el título del intestino: sube 4 unidades hacia el páncreas, como pedía la revisión.
  const k = D.ancho > 500 ? 2 : 1.5;
  const x = D.tronco.x + D.tronco.w;
  const y = D.piezaY(0) + PIEZA.h + 2.5 * k - (k < 2 ? 4 : 0);
  return { id: 'inyeccion', x: x - 8, y: y - 4 * k, w: 8 + 26 * k, h: 8 * k, k, punta: { x: x - 8, y } };
}

/** Caja de cada pieza, del tronco y de la jeringa en una disposición. */
export function cajasPiezas(D: Disposicion) {
  const { punta, k, ...iny } = cajaInyeccion(D);
  return [
    ...PIEZAS.map((p) => ({ id: p, x: D.col[SITIO[p].col], y: D.piezaY(SITIO[p].fila), w: PIEZA.w, h: PIEZA.h })),
    { id: 'tronco', x: D.tronco.x, y: D.piezaY(0) - 6, w: D.tronco.w, h: D.piezaY(2) + PIEZA.h - D.piezaY(0) + 12 },
    iny,
  ];
}

// ---------- Mapa glucosa–cetonas ----------
/**
 * G25 (c): el plano, con las cetonas de −0,05 a 0,8; la glucemia, de −0,7 a 1 (G25 decía −0,6: con los
 * tratamientos de la G6 la hipoglucemia llega a −0,62, caso 23 de la propuesta, y así cabe con margen).
 * Fuera del plano, el punto se queda en el borde con la muesca. viewBox 320 × 246 (móvil 320 × 252).
 */
export const PLANO = { x0: 44, x1: 304, y0: 212, y1: 18, gMin: -0.7, gMax: 1, kMin: -0.05, kMax: 0.8 };
export const gx = (g: number) => f1(PLANO.x0 + ((recorte(g, PLANO.gMin, PLANO.gMax) - PLANO.gMin) / (PLANO.gMax - PLANO.gMin)) * (PLANO.x1 - PLANO.x0));
export const ky = (k: number) => f1(PLANO.y0 - ((recorte(k, PLANO.kMin, PLANO.kMax) - PLANO.kMin) / (PLANO.kMax - PLANO.kMin)) * (PLANO.y0 - PLANO.y1));
export { CETONAS_ACIDOSIS, CORTE_MAPA, LIMITE_MAPA };

export interface LecturaMapa {
  zona: Zona;
  nombre: string;
  subtitulo: string;
  cerca: string;
  cetoacidosis: boolean;
  glucemia: number;
  cetonas: number;
  bicarbonato: number;
  x: number;
  y: number;
  /** El valor se sale del plano (muesca «›»). */
  fuera: boolean;
}

/** Lectura del mapa: la del tema (`mapa.ts`) y dónde cae el punto. */
export function leerMapa(valores: Estado): LecturaMapa {
  const p = mapaGlucosaCetonas({ glucemia: valores.glucemia ?? 0, cetonas: valores.cetonas ?? 0, bicarbonato: valores.bicarbonato ?? 0 });
  const g = p.glucemia, k = p.cetonas;
  return {
    zona: p.zona, nombre: nombreMapa(p), subtitulo: subtituloMapa(p), cerca: cercaDelLimite(p), cetoacidosis: p.cetoacidosis,
    glucemia: g, cetonas: k, bicarbonato: p.bicarbonato,
    x: gx(g), y: ky(k),
    fuera: g > PLANO.gMax || g < PLANO.gMin || k > PLANO.kMax || k < PLANO.kMin,
  };
}
