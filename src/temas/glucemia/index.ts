import { biblioteca } from '../../fisiologia';
import { filtrarReferencias, importarNodos, importarRelaciones, type ImportacionRelacion } from '../../fisiologia/importar';
import { aplicarAjustes } from '../../motor/ajustes';
import type { AvisosTema, Modelo, ParametrosMotor } from '../../motor/tipos';
import { ajustes } from './calibracion';
import { casos } from './casos';
import { frasesGlucemia } from './frases';

/**
 * Tema de glucemia, diabetes y ejercicio (fases G2 y G3): el modelo como datos.
 * Todo sale de la biblioteca común (src/fisiologia/): 6 relaciones que ya
 * usaban otros temas (la 9, la 41 y la 45, y la 203*, la 209* y la 211*, que en
 * la natremia salen de la rueda «Hiperglucemia» y aquí de la glucosuria y de la
 * glucemia) y 55 nuevas (401–449, 492–496 y 499, `glucosa.ts`). Encima, lo del
 * tema: los umbrales y las escalas de las reutilizadas y la calibración
 * (`calibracion.ts`, con su motivo).
 *
 * Desde la G5, en el registro de la interfaz (`tema.ts`): `#tema=glucemia`
 * (P10), nombre corto «Glucemia y diabetes».
 */

/** Panel de analítica previsto (A1–A9 de la propuesta). */
export const panelAnalitica = ['glucemia', 'cetonas', 'hba1c', 'peptidoC', 'bicarbonato', 'potasio', 'natremia', 'creatinina', 'glucosuria', 'lactato', 'diuresis'];

export const nodos = importarNodos(biblioteca, [
  // 7 causas
  'deficitInsulina', 'resistenciaInsulina', 'comida', 'ayuno', 'estresAgudo', 'corticoides',
  { id: 'caidaFiltracion', codigo: 'C7', nombre: 'Enfermedad renal', frecuencia: 'comun',
    explicacion: 'Enfermedad renal crónica: menos filtración. El riñón aclara menos la insulina y el péptido C. Solo actúa en estado estable.' },
  // 16 mecanismos
  'secrecionInsulina', 'insulina', 'glucagon',
  { id: 'simpatico', codigo: 'M4', nombre: 'Adrenalina (simpático)',
    explicacion: 'La adrenalina y el simpático: saltan con el estrés y con la glucosa baja. Aquí solo actúan sobre el combustible.' },
  'glucocorticoide', 'glucogeno', 'glucogenolisis', 'gluconeogenesis', 'phg', 'captacionMuscular', 'lipolisis', 'cetogenesis',
  { id: 'tfg', codigo: 'M13' },
  { id: 'diuresis', codigo: 'M14', explicacion: 'Volumen de orina: lo sube la glucosa que pasa a la orina y arrastra agua (diuresis osmótica). También se ve en la analítica.' },
  { id: 'osmP', codigo: 'M15', explicacion: 'Concentración de solutos del plasma: la sube la glucosa alta. La detectan los osmorreceptores (sed).' },
  { id: 'sed', codigo: 'M16' },
  // 4 salidas
  'glucemia', 'cetonas', 'lactato', 'glucosuria',
  // Analítica (glucemia, glucosuria y diuresis son salidas o mecanismos)
  'hba1c', 'peptidoC', 'bicarbonato',
  { id: 'potasio', codigo: 'A4', explicacion: 'Potasio de la sangre: la insulina lo mete en las células. Sin insulina sale normal o alto aunque falte en el cuerpo.' },
  { id: 'natremia', codigo: 'A5', explicacion: 'Sodio de la sangre: la glucosa muy alta saca agua de las células y lo diluye.' },
  { id: 'creatinina', codigo: 'A6' },
]);

/**
 * Las 61 relaciones, en el orden de la propuesta. Las tres con asterisco llevan
 * `reasignar`, la explicación del tema y su umbral; su frase está en `frases.ts`.
 */
const importadas: (number | ImportacionRelacion)[] = [
  // Páncreas e insulina
  // G3: la 401 con umbral 0,2. La rueda empieza a quitar secreción basal pasado un quinto de la célula β:
  // con una sola recta, la tipo 1 sin insulina (≤ −0,85, R1) y la insulina residual (≥ −0,45) no caben a la vez.
  // Por debajo, el déficit quita solo la respuesta a la glucosa y a las incretinas (402). Ver calibracion.md.
  // Es la reserva de la célula β (G1 de revision-g3-fable.md): la tolerancia a la glucosa se altera con un 21 % de
  // célula β perdida y la diabetes aparece hacia el 65 % (22286529); con medio páncreas, glucosa en ayunas normal (2179721).
  { n: 401, cambios: { umbral: 0.2 } },
  402, 403, 404, 405, 406, 407, 408, 409, 410, 495,
  // Glucagón y contrarregulación
  411, 412, 496, 413, 414,
  // Hígado
  415, 416, 417, 418, 419, 420, 421, 422, 423, 424, 426, 492,
  // Músculo
  427, 428, 429, 430,
  // Comida, ayuno y riñón
  425, 431, 432, 433, 434, 435,
  // Grasa, cetonas y ácido-base
  // G3c: la 499 (insulina ⊗ 439) y la 442 con umbral 0,35 (G6 y G7 de docs/glucemia/revision-g3-fable.md):
  // el glucagón solo abre la cetogénesis cuando falta insulina, y la acidosis empieza con las cetonas
  // en 0,35 (≈ 3 mmol/L de β-hidroxibutirato, 18184896) y es gradual, no un interruptor.
  436, 494, 493, 437, 438, 439, 499, 440, 441, { n: 442, cambios: { umbral: 0.35 } }, 443, 444, 445, 446,
  // Estrés y corticoides
  447, 448, 449,
  // Reutilizadas
  41, 45,
  // G12 (G3c): con peso 1, la orina de la diuresis osmótica sigue a la glucosa que sale (el 0,6 es de la natremia).
  { n: 203, reasignar: { hiperglucemia: 'glucosuria' }, cambios: { umbral: undefined, tiempo: 'minutos', intensidad: 1 },
    explicacion: 'La glucosa en la orina arrastra agua (diuresis osmótica); la poliuria cede al bajar la glucosa hacia el umbral. Sin umbral propio: la glucosuria ya lo lleva' },
  { n: 209, reasignar: { hiperglucemia: 'glucemia' }, cambios: { umbral: 0.4 },
    explicacion: 'La glucosa saca agua de las células y diluye el sodio; con el umbral, la glucemia de una comida no la mueve' },
  { n: 211, reasignar: { hiperglucemia: 'glucemia' }, cambios: { umbral: 0.4 },
    explicacion: 'La glucosa alta sube la tonicidad del plasma' },
  9,
];

/** Relaciones del tema con las intensidades de partida de la propuesta (sin calibrar). */
export const relacionesSinCalibrar = filtrarReferencias(importarRelaciones(biblioteca, importadas));

/**
 * Parámetros propios del tema (punto 15 de «Qué necesita el motor»), de partida
 * los de la insuficiencia cardíaca. Sin «horas» hasta la G6: la 441, la 448 y la
 * 449 («horas») actúan desde «días».
 */
export const parametros: ParametrosMotor = {
  amortiguacion: 0.15,
  paso: 0.005,
  horizonteDias: 0.45,
  tolerancia: 1e-6,
  maxIteraciones: 200000,
};

export const avisos: AvisosTema = {
  queMideFrecuencia: 'Frecuencia con que se ve en la práctica clínica.',
  frecuencia: {
    poco_frecuente: { pastilla: 'poco frecuente', chip: 'causa poco frecuente', plural: 'causas poco frecuentes' },
    rara: { pastilla: 'causa rara', chip: 'causa rara', plural: 'causas raras' },
  },
  causaActiva: 0.15,
  hipotetica: {
    titulo: 'Combinación hipotética',
    texto: 'Es muy improbable que estas causas coincidan en un mismo paciente. Sirve para ver cómo interactúan los mecanismos, no como caso clínico.',
    minRaras: 2,
    minNoComunes: 3,
  },
  fueraDeRango: {
    etiqueta: 'tope de escala',
    texto: 'Tope de la escala del simulador: indica un valor muy alterado, pero no cuánto. Más allá de aquí el simulador no distingue.',
    umbral: 0.95,
    // El glucógeno es un mecanismo, pero su tope es parte de la lección en dos casos (regla 5).
    nodos: ['glucogeno', 'glucemia', 'cetonas', 'lactato', 'glucosuria', 'hba1c', 'peptidoC', 'bicarbonato', 'potasio', 'natremia', 'creatinina', 'diuresis'],
    casos: 'declarados',
    // G3 de docs/glucemia/revision-g3-fable.md (fase G5): el glucógeno en −1 es un depósito vacío, un suelo
    // físico, no un valor «muy alterado» que el simulador no distingue.
    textoNodo: {
      glucogeno: { signo: -1, etiqueta: 'glucógeno vacío', texto: 'Glucógeno vacío: el hígado ya no tiene reserva; la glucosa sale de la gluconeogénesis.' },
    },
  },
};

const base: Omit<Modelo, 'relaciones'> = {
  id: 'glucemia',
  nombre: 'Glucemia y diabetes',
  nodos,
  casos,
  parametros,
  avisos,
  frases: frasesGlucemia,
};

export const glucemia: Modelo = { ...base, relaciones: aplicarAjustes(relacionesSinCalibrar, ajustes) };

/** Modelo sin calibrar: punto de partida de `npm run calibrar -- glucemia`. */
export const glucemiaSinCalibrar: Modelo = { ...base, relaciones: relacionesSinCalibrar };
