import { INTENSIDAD, type Nodo, type Relacion, type RelacionSuma } from '../motor/tipos';

/**
 * Biblioteca común (fase N6 de la natremia): tratamientos de los trastornos del
 * agua y el sodio. Seis nodos nuevos (T1–T6) y las relaciones 237–250
 * (docs/natremia/propuesta-n6.md, corregida por la revisión de Fable 5.2,
 * docs/natremia/revision-n6-fable.md, R1–R20, aprobadas por Edu el 25 nov 2026).
 * La tiazida y el diurético de asa son los de la fase 4 (`farmacos.ts`, 82–85).
 *
 * Como los fármacos de la hipertensión, cada tratamiento es un nodo `farmaco`
 * con su rueda de 0 (sin) a 1 (dosis plena). Las intensidades escritas aquí son
 * las de partida de la propuesta con las correcciones de la revisión; los
 * ajustes de la calibración están en src/temas/natremia/calibracion.ts.
 *
 * - Los sueros (237–240) solo actúan en la escala «horas» (`tiempo` y `hasta` en
 *   «horas», R5): un suero se pone unas horas. Mantenido en «días» o en estado
 *   estable lleva el sodio al tope y da la lección contraria.
 * - 237 = 238 / 1,21 (R7): en el modelo, la natremia es sodio menos 1,21 × agua
 *   (207 y 208); un suero igual al plasma no la cambia. La 240 sale de la 239
 *   con la misma cuenta y la proporción de agua por sodio del salino al 3 %
 *   (154 / 513 mmol/L): es aritmética, como la 237.
 * - 249 y 250 son «modula», no «bloquea» (R6): el motor ve el origen de una
 *   relación bloqueada con tono normal si no es una causa, y un fármaco a dosis 0
 *   con la relación bloqueada del todo restaría reabsorción de agua.
 * - 248 es una suma, asa → reabsorción de agua (−) (R8): la del borrador
 *   (modula la 11) empujaba al revés.
 * - Revisión de «Horas» (docs/natremia/revision-horas-fable.md, H6–H8, aprobadas
 *   por Edu el 25 nov 2026): la 250 vale lo mismo que el máximo de la 242 (un
 *   receptor V2, un bloqueo; un test las ata), la 248 se calibra en 0,6 y la 246
 *   modula también la 18 (la orina sale menos diluida con tiazida).
 * - Fuera: la 243 (vaptán → sed; la sed sale sola, R10) y la 247 (tiazida →
 *   ADH; no hace falta para el caso 27, R11).
 */

const { moderada: M, fuerte: F } = INTENSIDAD;

/** La natremia es sodio menos 1,21 × agua (208, calibrada en la natremia). */
export const PESO_AGUA_NATREMIA = 1.21;
/** Agua por sodio del salino al 3 % frente al 0,9 %: 154 / 513 mmol/L. */
export const AGUA_HIPERTONICO = 154 / 513;

const tratamiento = (id: string, codigo: string, nombre: string, explicacion: string): Nodo => ({
  id, codigo, nombre, tipo: 'farmaco', calculo: 'entrada', rango: [0, 1], etiquetas: ['sin', 'dosis plena'], explicacion,
});

export const nodosTratamientos: Nodo[] = [
  tratamiento('salinoIsotonico', 'T1', 'Suero salino 0,9 %', 'Suero con el mismo sodio que el plasma (154 mmol/L), por vena.'),
  tratamiento('salinoHipertonico', 'T2', 'Salino hipertónico 3 %', 'Suero con más del triple de sodio que el plasma (513 mmol/L), por vena.'),
  tratamiento('restriccionHidrica', 'T3', 'Restricción hídrica', 'Beber menos de lo que pide la sed, por indicación médica.'),
  tratamiento('vaptan', 'T4', 'Vaptán (tolvaptán)', 'Antagonista del receptor V2 de la ADH en el riñón.'),
  tratamiento('desmopresina', 'T5', 'Desmopresina', 'Análogo sintético de la ADH que solo activa el receptor V2.'),
  tratamiento('urea', 'T6', 'Urea oral', 'Soluto que se toma por boca y sale por la orina arrastrando agua.'),
];

function s(
  n: number, origen: string, destino: string, signo: '+' | '-', intensidad: number,
  tiempo: RelacionSuma['tiempo'], pmid: string[], explicacion: string, extra: Partial<RelacionSuma> = {},
): RelacionSuma {
  return { n, tipo: 'suma', origen, destino, signo, intensidad, tiempo, fuente: 'PubMed', pmid, explicacion, ...extra };
}

/** Solo en «horas» (R5). */
const HORAS = { hasta: 'horas' } as const;

/** Relaciones 237–250 (sin la 243 ni la 247). */
export const relacionesTratamientos: Relacion[] = [
  // Sueros: solo en «horas».
  s(237, 'salinoIsotonico', 'agua', '+', M / PESO_AGUA_NATREMIA, 'horas', ['23905047', '28806046'],
    'Entra agua con el sodio en la proporción del plasma: por sí solo no cambia la natremia (237 = 238 / 1,21)', HORAS),
  s(238, 'salinoIsotonico', 'sodio', '+', M, 'horas', ['23905047', '28806046'],
    'Entra sodio y repone el volumen extracelular perdido', HORAS),
  s(239, 'salinoHipertonico', 'sodio', '+', F, 'horas', ['39009016'], 'Mucho sodio en poca agua', HORAS),
  s(240, 'salinoHipertonico', 'agua', '+', (F * AGUA_HIPERTONICO) / PESO_AGUA_NATREMIA, 'horas', ['39009016'],
    'Con cada sodio entra menos de un tercio del agua del salino 0,9 % (154 frente a 513 mmol/L)', HORAS),

  // Lo que se bebe.
  { n: 241, tipo: 'bloquea', origen: 'restriccionHidrica', destino: 'agua', relaciones: [13, 201], maximo: 0.6, fuente: 'PubMed', pmid: ['39009016', '31606239'],
    explicacion: 'Se bebe menos, con o sin sed: corta también lo que se bebe normalmente' },

  // ADH y colector.
  { n: 242, tipo: 'bloquea', origen: 'vaptan', destino: 'reabAgua', relaciones: [11], maximo: 0.6, fuente: 'PubMed', pmid: ['17105757'],
    explicacion: 'Bloquea el receptor V2: el colector deja de reabsorber agua aunque haya ADH (acuaresis)' },
  s(244, 'desmopresina', 'reabAgua', '+', F, 'minutos', ['38693275'],
    'Hace en el colector lo mismo que la ADH. A dosis plena sustituye del todo a la ADH que falta (la misma intensidad que la 11)'),
  { n: 249, tipo: 'modula', origen: 'diNefrogenica', destino: 'reabAgua', relaciones: [244], signo: '-', intensidad: 1, fuente: 'PubMed', pmid: ['28967192', '41631218'],
    explicacion: 'Si el riñón no responde a la ADH, tampoco responde a la desmopresina' },
  { n: 250, tipo: 'modula', origen: 'vaptan', destino: 'reabAgua', relaciones: [244], signo: '-', intensidad: 0.8, fuente: 'PubMed', pmid: ['17105757', '38693275'],
    explicacion: 'El vaptán ocupa el mismo receptor que la desmopresina: juntos no se suman' },

  // Orina.
  s(245, 'urea', 'diuresis', '+', M, 'dias', ['31851974'], 'Diurético osmótico: la urea que sale por la orina arrastra agua'),
  { n: 246, tipo: 'modula', origen: 'tiazida', destino: 'diuresis', relaciones: [232, 18], signo: '-', intensidad: 0.5, fuente: 'PubMed', pmid: ['22099512', '21468197'],
    explicacion: 'Bloquea el segmento que diluye la orina: con la ADH frenada, la orina no sale tan abundante ni tan diluida (como la dieta pobre en solutos, 221). Modula la diuresis (232) y la osmolaridad urinaria (18, H8)' },
  s(248, 'diureticoAsa', 'reabAgua', '-', 0.3, 'minutos', ['40328519', '11961000', '24482024'],
    'Sin el gradiente de la médula el colector no puede concentrar la orina, aunque haya ADH: se pierde agua'),
];
