import type { Nodo, Relacion, RelacionModula, RelacionSuma } from '../motor/tipos';
import { PESO_AGUA_NATREMIA } from './tratamientos';

/**
 * Biblioteca común (fase N7 de la natremia): ejercicio de resistencia y agua.
 * Tres ruedas de ejercicio (E6–E8), el mecanismo «sudor» y las relaciones
 * 251–260 (docs/natremia/propuesta-n7.md, corregida por la revisión de Fable
 * 5.2, docs/natremia/revision-n7-fable.md, S1–S24, aprobadas por Edu el 26 nov
 * 2026 con la opción principal).
 *
 * - Opción A (S2): la prueba, la bebida y el calor son ruedas que «Horas» pone
 *   encima de la partida, como los tratamientos (`encimaDeHoras` del motor). Con
 *   ruedas de ejercicio, «Horas» es el día de la prueba: la prueba y las horas
 *   siguientes (S3). Cada rueda es el total del día, no un ritmo por hora.
 * - Solo actúan en «Horas» (S4): las sumas llevan `tiempo` y `hasta` en
 *   «horas», como los sueros, y el motor quita las ruedas de ejercicio en las
 *   demás escalas de un tema con «horas».
 * - La prueba (E6) no reutiliza la sesión aeróbica de la fase 5 (S1): es otro
 *   «qué es» (horas, no minutos) y sus relaciones no llevan `momento`.
 * - 251 también por debajo de 0 (S6): sin beber se pierde lo que se bebe
 *   normalmente. 252, `modula` solo por debajo de 0 (S5): sin beber, la sed no
 *   se traduce en agua.
 * - 256 = 255 × 1,21 × 0,27 (S10): el sudor lleva el 27 % del sodio de una
 *   pérdida igual al plasma (36 mmol/L de cuerpo entero frente a 140; PMID
 *   26070030), con la convención isotónica de la N6 (237 = 238 / 1,21).
 * - 257 con umbral (S7): una prueba corta apenas sube la ADH.
 * - 258 se queda para la analítica (S8): creatinina, renina y aldosterona. En
 *   este modelo no llega al agua (la 42 está en 0,05 desde la N3). Lleva el
 *   umbral de la 257 (2.3 de la revisión): el flujo renal no baja hasta
 *   esfuerzos altos.
 * - 259 (S9): supuesto validado por Edu. Sus frases respaldan el resultado (más
 *   duración, más hiponatremia), no el mecanismo (más bebida total).
 * - 260 (S11): la restricción hídrica corta también la bebida de más; `modula`,
 *   no `bloquea`, por la misma razón que la R6 de la N6.
 *
 * Las intensidades escritas aquí son las de partida (borrador con las
 * correcciones de la revisión); los ajustes de la calibración están en
 * src/temas/natremia/calibracion.ts, con su motivo.
 */

/** Sodio del sudor frente a una pérdida igual al plasma (S10): 36–38 mmol/L de cuerpo entero frente a 140. */
export const SODIO_SUDOR = 0.27;

/**
 * Niveles de las ruedas (fase N7c). La rueda de la prueba es la carga del día:
 * duración por intensidad (0,3 corta, 0,6 maratón, 1 ultra en los casos). La de
 * la bebida es lo que se bebe el día de la prueba frente a lo que pide la sed
 * (K3): «de más» empieza en 0,5, donde la maratón en fresco da el aviso de
 * hiponatremia del ejercicio (natremia −0,16; la ultra ya lo da con 0,45).
 */
const NIVELES_PRUEBA: [number, string][] = [[0, 'sin prueba'], [0.01, 'corta'], [0.4, 'media maratón'], [0.55, 'maratón'], [0.8, 'ultra']];
const NIVELES_BEBIDA: [number, string][] = [[-1, 'nada'], [-0.7, 'poco'], [-0.1, 'según la sed'], [0.1, 'algo de más'], [0.5, 'de más']];
const NIVELES_CALOR: [number, string][] = [[0, 'fresco'], [0.01, 'templado'], [0.4, 'calor'], [0.8, 'calor húmedo']];

export const nodosEjercicioAgua: Nodo[] = [
  { id: 'pruebaResistencia', codigo: 'E6', nombre: 'Prueba de resistencia', tipo: 'ejercicio', calculo: 'entrada', rango: [0, 1],
    etiquetas: ['sin prueba', 'ultra'], niveles: NIVELES_PRUEBA,
    explicacion: 'Una prueba larga: carrera, triatlón, marcha. La rueda es la carga del día: duración por intensidad.' },
  { id: 'bebidaPrueba', codigo: 'E7', nombre: 'Bebida el día de la prueba', tipo: 'ejercicio', calculo: 'entrada', rango: [-1, 1],
    etiquetas: ['nada', 'de más'], niveles: NIVELES_BEBIDA,
    explicacion: 'Lo que se bebe el día de la prueba (todo el día, K3) frente a lo que pide la sed: en 0, según la sed.' },
  { id: 'calor', codigo: 'E8', nombre: 'Calor', tipo: 'ejercicio', calculo: 'entrada', rango: [0, 1],
    etiquetas: ['fresco', 'calor húmedo'], niveles: NIVELES_CALOR,
    explicacion: 'Temperatura y humedad durante la prueba. En el modelo solo mueve el sudor.' },
  { id: 'sudor', codigo: 'M16', nombre: 'Sudor', tipo: 'mecanismo', calculo: 'suma', rango: [-1, 1],
    explicacion: 'Lo que se suda por encima del reposo. Es hipotónico: lleva más agua que sodio.' },
];

/** Solo en «horas» (S4), como los sueros. */
const HORAS = { tiempo: 'horas', hasta: 'horas' } as const;

function s(
  n: number, origen: string, destino: string, signo: '+' | '-', intensidad: number,
  pmid: string[], explicacion: string, extra: Partial<RelacionSuma> = {},
): RelacionSuma {
  return { n, tipo: 'suma', origen, destino, signo, intensidad, ...HORAS, fuente: 'PubMed', pmid, explicacion, ...extra };
}

function m(
  n: number, origen: string, destino: string, relaciones: number[], signo: '+' | '-', intensidad: number,
  pmid: string[], explicacion: string, extra: Partial<RelacionModula> = {},
): RelacionModula {
  return { n, tipo: 'modula', origen, destino, relaciones, signo, intensidad, fuente: 'PubMed', pmid, explicacion, ...extra };
}

/** Intensidad de partida de la 255 (la 256 sale de ella). */
const SUDOR_AGUA = 3.5;

/** Relaciones 251–260. */
export const relacionesEjercicioAgua: Relacion[] = [
  // Bebida.
  s(251, 'bebidaPrueba', 'agua', '+', 0.5, ['16180947', '15829535', '28781178', '16344476', '34867470', '23099986'],
    'Lo que se bebe por encima de la sed entra como agua; sin beber se pierde también lo que se bebe normalmente',
    { intensidadNegativa: 0.5 }),
  m(252, 'bebidaPrueba', 'agua', [13], '+', 1, ['29955376'],
    'Sin beber, la sed no se traduce en agua (como la falta de acceso al agua, 15). Beber de más no cambia lo que se bebe por sed',
    { soloNegativo: true }),
  // Sudor.
  s(253, 'pruebaResistencia', 'sudor', '+', 0.4, ['28332116'], 'Cuanto más dura e intensa la prueba, más calor produce el músculo y más se suda'),
  s(254, 'calor', 'sudor', '+', 0.8, ['28332116'], 'Con calor y humedad se suda más para perder el calor'),
  s(255, 'sudor', 'agua', '-', SUDOR_AGUA, ['31608304', '28332116'],
    'El sudor saca agua del cuerpo; la glándula no la ahorra aunque haya ADH'),
  s(256, 'sudor', 'sodio', '-', SUDOR_AGUA * PESO_AGUA_NATREMIA * SODIO_SUDOR, ['28332116', '26070030', '16180947', '23099986'],
    'El sudor es hipotónico: lleva sodio, pero mucho menos que el plasma (unos 36 mmol/L frente a 140). Pierde más agua que sodio (256 = 255 × 1,21 × 0,27)'),
  // ADH y riñón.
  s(257, 'pruebaResistencia', 'adh', '+', 2, ['20524712', '18349067', '32097926', '34867470', '23099986'],
    'ADH no osmótica del esfuerzo: sube con la intensidad y la duración de la prueba y no se frena del todo aunque baje la osmolaridad. Una prueba corta apenas la sube (umbral)',
    { umbral: 0.3 }),
  s(258, 'pruebaResistencia', 'perfRenal', '-', 0.6, ['11560078', '29525855', '28363731'],
    'Durante el esfuerzo llega menos sangre al riñón: baja el aclaramiento de creatinina y suben la renina y la aldosterona. Como la ADH, solo con una prueba larga (umbral)',
    // 2.3 de la revisión: el flujo renal no baja hasta esfuerzos altos (PMID 29525855); el mismo umbral que la 257.
    { umbral: 0.3 }),
  // Supuesto validado por Edu (26 nov 2026, S9): las frases respaldan el resultado (más duración, más hiponatremia), no el mecanismo.
  m(259, 'pruebaResistencia', 'agua', [251], '+', 1, ['23099986', '15829535'],
    'Supuesto validado por Edu: se bebe de más durante toda la prueba; cuanto más larga, más agua de más en total'),
  m(260, 'restriccionHidrica', 'agua', [251], '-', 1, ['32097926'],
    'La restricción hídrica corta también la bebida de más: es el primer tratamiento de la forma leve'),
];
