import { biblioteca } from '../../fisiologia';
import { filtrarReferencias, importarNodos, importarRelaciones, type ImportacionRelacion } from '../../fisiologia/importar';
import { aplicarAjustes } from '../../motor/ajustes';
import type { AvisosTema, Modelo, ParametrosMotor } from '../../motor/tipos';
import { ajustes } from './calibracion';
import { casos } from './casos';
import { frasesNatremia } from './frases';

/**
 * Tema de natremia (fase N3): el modelo como datos. Todo sale de la biblioteca
 * común (src/fisiologia/): 36 relaciones que ya usaba la hipertensión (10 con
 * asterisco, porque la volemia se divide en agua corporal, sodio corporal,
 * volumen extracelular y volumen circulante efectivo) y 36 nuevas (201–236; las
 * 233–236, de la revisión de la N3).
 * Encima, lo del tema: intensidades, umbrales y escalas de partida de la
 * propuesta (docs/natremia/propuesta-modelo.md, v0.2) y la calibración
 * (`calibracion.ts`, con su motivo).
 *
 * Su vista, fichas y textos (fase N5) están en tema.ts, vista.ts, fichas.ts y
 * terminos.ts; el tema está en el registro de la interfaz (src/temas/registro.ts).
 */

/** Panel de analítica: los cuatro valores del diagnóstico (PMID 28174217) y los demás. */
export const panelAnalitica = ['natremia', 'osmP', 'osmU', 'sodioU', 'potasio', 'creatinina', 'diuresis', 'renina'];

export const nodos = importarNodos(biblioteca, [
  // 11 causas
  { id: 'accesoAgua', codigo: 'C1' },
  'polidipsia',
  'sal',
  { id: 'adhAutonoma', codigo: 'C4' },
  'diNefrogenica',
  'perdidasDigestivas',
  'icCirrosis',
  'suprarrenal',
  'hiperglucemia',
  { id: 'edad', codigo: 'C10' },
  'dietaSolutos',
  // 15 mecanismos
  { id: 'osmP', nombre: 'Osmolaridad plasmática efectiva (tonicidad)',
    explicacion: 'Concentración de solutos que mueven agua entre las células y el plasma; la leen los osmorreceptores. La urea cuenta en la osmolaridad que mide el laboratorio, pero no mueve agua entre compartimentos.' },
  'adh', 'sed', 'renina', 'angII', 'aldo', 'mineralo', 'simpatico', 'perfRenal', 'tfg', 'reabNa', 'reabAgua', 'diuresis',
  'vce', 'osmolitos',
  // 5 salidas (la natremia es la S4 y también el primer valor de la analítica)
  'agua', 'sodio', 'vec',
  { id: 'natremia', codigo: 'S4', explicacion: 'Concentración de sodio en el plasma: sube con el sodio corporal y baja con el agua corporal.' },
  'volCerebro',
  // Analítica
  'osmU',
  'sodioU',
  { id: 'potasio', codigo: 'A5' },
  { id: 'creatinina', codigo: 'A6' },
]);

const NO_OSMOTICA = 'ADH no osmótica: una pérdida importante de volumen circulante efectivo la libera aunque la osmolaridad sea baja; con volumen alto el efecto es pequeño';

/**
 * Las 72 relaciones, en el orden de la propuesta. Las reutilizadas con
 * asterisco llevan `reasignar` y la explicación del tema; su frase está en
 * `frases.ts`. Los `cambios` son intensidades, umbrales y escalas de partida
 * de la propuesta, distintos de los de la biblioteca.
 */
const importadas: (number | ImportacionRelacion)[] = [
  // Balance de agua
  { n: 13, reasignar: { volemia: 'agua' }, explicacion: 'Beber repone agua. Tiene que poder igualar a la orina abundante: con agua a mano, la sed compensa la diabetes insípida', cambios: { intensidad: 1 } },
  15,
  { n: 67, reasignar: { volemia: 'agua' }, explicacion: 'Sin beber se sigue perdiendo agua por la piel, la respiración y la orina' },
  { n: 121, reasignar: { volemia: 'agua' }, explicacion: 'Con los años se nota menos la sed: ante la misma falta de agua se bebe menos' },
  201,
  { n: 19, reasignar: { volemia: 'agua' }, explicacion: 'Lo que se orina sale del agua corporal' },
  202,
  203,
  // Balance de sodio
  204, 205, 206,
  // Concentración y volúmenes
  207, 208, 209, 210, 211, 212, 213, 214, 215, 216,
  // ADH y sed. La 8 solo actúa por encima de 0; por debajo, la 235 (la «8b»),
  // que el volumen circulante efectivo modula (236): la regla N4 como datos.
  { n: 8, cambios: { intensidadNegativa: 0 } },
  235, 236,
  9, 233, 10,
  // Umbral −0,2: la ADH no osmótica no es significativa hasta perder un 8 % del volumen (PMID 4750450).
  { n: 63, reasignar: { volemia: 'vce' }, explicacion: NO_OSMOTICA, cambios: { intensidad: 0.3, intensidadNegativa: 1, umbral: -0.2 } },
  { n: 64, reasignar: { volemia: 'vce' }, explicacion: 'Con poco volumen circulante efectivo hay sed' },
  30, 31, 217, 218, 11, 219, 220,
  { n: 75, reasignar: { volemia: 'agua' }, explicacion: 'Escape de la antidiuresis: con agua retenida, el colector pierde acuaporina 2 aunque la ADH siga alta' },
  { n: 16, cambios: { intensidadNegativa: 0 } },
  232, 18, 221,
  // Riñón, sodio y sistema renina-angiotensina-aldosterona
  21, 22,
  { n: 69, reasignar: { volemia: 'vce' }, explicacion: 'El volumen circulante efectivo es el principal regulador de la renina' },
  23,
  { n: 77, reasignar: { volemia: 'vce' }, explicacion: 'Reflejo de volumen bajo: cuando el volumen circulante efectivo cae de forma moderada o mayor, se activa el simpático', cambios: { umbral: -0.2 } },
  26, 28, 73, 74, 222, 223, 34, 29, 36,
  { n: 37, cambios: { umbral: 0.2 } },
  81, 224, 231,
  { n: 76, reasignar: { volemia: 'vce' }, explicacion: 'Con poco volumen circulante efectivo, la vasoconstricción renal reduce el flujo al riñón (azotemia prerrenal)' },
  40, 42, 43, 45, 66, 225, 230, 234, 226,
  // Cerebro
  227, 228, 229,
];

/** Relaciones del tema con las intensidades de partida de la propuesta (sin calibrar). */
export const relacionesSinCalibrar = filtrarReferencias(importarRelaciones(biblioteca, importadas));

/**
 * Paso de los acumuladores más fino que en la hipertensión (0,02): el bucle del
 * agua (natremia → osmolaridad → sed y ADH → agua) tiene mucha ganancia y, con
 * el paso de la hipertensión, los nodos rápidos van por detrás de los
 * acumuladores y el estado estable oscila sin llegar a converger.
 */
export const parametros: ParametrosMotor = {
  amortiguacion: 0.3,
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
    nodos: ['agua', 'sodio', 'vec', 'volCerebro', ...panelAnalitica],
    // Un tope solo es parte de la lección donde el caso lo declara (sin agua; insuficiencia cardíaca o cirrosis).
    casos: 'declarados',
  },
};

const base: Omit<Modelo, 'relaciones'> = {
  id: 'natremia',
  nombre: 'Natremia',
  nodos,
  casos,
  parametros,
  avisos,
  frases: frasesNatremia,
};

export const natremia: Modelo = { ...base, relaciones: aplicarAjustes(relacionesSinCalibrar, ajustes) };

/** Modelo sin calibrar: punto de partida de `npm run calibrar -- natremia`. */
export const natremiaSinCalibrar: Modelo = { ...base, relaciones: relacionesSinCalibrar };
