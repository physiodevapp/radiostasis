import { biblioteca } from '../../fisiologia';
import { filtrarReferencias, importarNodos, importarRelaciones, type ImportacionRelacion } from '../../fisiologia/importar';
import { aplicarAjustes } from '../../motor/ajustes';
import { ejercicios } from '../../motor/motor';
import type { AvisosTema, Modelo, ParametrosMotor } from '../../motor/tipos';
import { ajustes } from './calibracion';
import { casos } from './casos';
import { casosEjercicio } from './casos-ejercicio';
import { casosTratamiento } from './casos-tratamiento';
import { frasesNatremia } from './frases';
import { interacciones, notas } from './notas';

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
 *
 * Fase N6b (docs/natremia/revision-n6-fable.md, R1–R20): 8 tratamientos (6
 * nuevos, la tiazida y el asa de la fase 4), las relaciones 237–250 (sin la 243
 * ni la 247) y la 82–85, la escala «horas» (`horizonteHoras`), el aviso de
 * corrección rápida y los casos 15–36 (`casos-tratamiento.ts`). Desde la N6c la
 * interfaz usa este mismo modelo, con la pestaña «Tratamientos».
 *
 * Fase N7b (docs/natremia/revision-n7-fable.md, S1–S24): 3 ruedas de ejercicio
 * (prueba de resistencia, bebida durante la prueba y calor), el mecanismo
 * «sudor», las relaciones 251–260, el aviso de hiponatremia del ejercicio y los
 * casos 37–48 (`casos-ejercicio.ts`). Solo actúan en «horas», encima de la
 * partida, como los tratamientos. Hasta la N7c la interfaz usa
 * `natremiaInterfaz`: el mismo modelo sin el ejercicio.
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
  // Fase N6: 8 tratamientos (T1–T6 y los diuréticos de la fase 4)
  'salinoIsotonico', 'salinoHipertonico', 'restriccionHidrica', 'vaptan', 'desmopresina', 'urea',
  'tiazida', 'diureticoAsa',
  // Fase N7: ejercicio (E6–E8) y el sudor (M16)
  'pruebaResistencia', 'bebidaPrueba', 'calor', 'sudor',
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
  // Fase N6: tratamientos. Los sueros solo actúan en «horas» (R5).
  237, 238, 239, 240, 241, 242, 244, 249, 250, 245,
  // Diuréticos (fase 4): la tiazida no deja diluir la orina (246); el asa no deja concentrarla (248).
  82, 83, 246, 84, 85, 248,
  // Fase N7: ejercicio. Solo actúan en «horas» (S4); 259 es un supuesto validado por Edu (S9).
  251, 252, 253, 254, 255, 256, 257, 258, 259, 260,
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
  // Fase N6 (R4): «horas» = las primeras 24 horas de un tratamiento. Fijado con
  // el vaptán, que no tiene intensidad libre (es un bloqueo).
  horizonteHoras: 0.2,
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
  // Fase N6 (R12–R14): solo en «horas» con partida crónica. Textos de la N6c (H10: «el riesgo es menor»), revisados por Fable 5.2 (U24, U27 de docs/natremia/revision-n6c-fable.md).
  correccionRapida: {
    celula: 'volCerebro',
    natremia: 'natremia',
    // Revisión de la N8 (U3, U4 de docs/natremia/revision-n8-fable.md): «riesgo» exige además una
    // subida de la natremia de 0,4 o más (≈ 8 mmol/L con los valores orientativos); por debajo, «precaución».
    niveles: [
      {
        nivel: 'riesgo', natremiaPartida: ['↓↓'], subidaMinima: 0.4, titulo: 'Corrección demasiado rápida',
        texto: 'En 24 horas la natremia ha subido el equivalente a unos 8 mmol/L o más desde una hiponatremia crónica con la natremia muy baja. La célula del cerebro había soltado osmolitos y no los recupera en horas: se encoge por debajo de su tamaño normal. Riesgo de desmielinización osmótica. Las guías ponen el límite en unos 10 mmol/L en las primeras 24 horas, y en 8 si el riesgo es alto; el objetivo es quedarse por debajo. Si se ha pasado, la natremia se puede volver a bajar: mira la ficha de la desmopresina.',
      },
      {
        nivel: 'precaucion', natremiaPartida: ['↓', '↓↓'], titulo: 'La célula del cerebro se encoge',
        texto: 'La célula del cerebro, adaptada a la hiponatremia crónica, se encoge por debajo de su tamaño normal al subir la natremia: es lo que hace daño cuando se corrige demasiado deprisa. Si la subida no llega al límite o la natremia de partida era poco baja, el riesgo de desmielinización es menor. Las guías ponen el límite en unos 10 mmol/L en las primeras 24 horas, y en 8 si el riesgo es alto.',
      },
    ],
    fuentes: [
      { pmid: '35852524', frase: 'US and European guidelines recommend treating severely symptomatic hyponatremia with bolus hypertonic saline to reverse hyponatremic encephalopathy by increasing the serum sodium level by 4 mEq/L to 6 mEq/L within 1 to 2 hours but by no more than 10 mEq/L (correction limit) within the first 24 hours.' },
      { pmid: '3713747', frase: 'We suggest that the osmotic demyelination syndrome is a preventable complication of overly rapid correction of chronic hyponatremia.' },
      { pmid: '16410747', frase: 'When chronic hyponatremia is rapidly corrected, reaccumulation of brain organic osmolytes is delayed and brain cell shrinkage occurs, leading to the osmotic demyelination syndrome (ODS).' },
      // R12: el riesgo es mayor cuanto más baja estaba la natremia (dos niveles).
      { pmid: '42946956', frase: 'initial serum sodium ≤ 105 meq/L [aOR 10.3, 95% confidence interval (CI) 3.3-32.3]' },
      // Q3 de la revisión de la N6c: unos 10, y 8 si el riesgo es alto (revisión de 2026; sustituye a 41589540, que se queda en el caso 20).
      { pmid: '41219109', frase: 'Current guidelines recommend limiting sodium correction to ≤ 10-12 mmol/L per 24 h (≤8 mmol/L in high-risk patients).' },
      // U4 de la revisión de la N8: el objetivo (6 a 8) está por debajo del límite; definición de sobrecorrección.
      { pmid: '19523575', frase: 'Accordingly, we suggest therapeutic goals of 6 to 8 mmol/L in 24 hours, 12 to 14 mmol/L in 48 hours, and 14 to 16 mmol/L in 72 hours.' },
      { pmid: '19523575', frase: 'Virtually all investigators now agree that overcorrection of hyponatremia (which we define as 10 mmol/L in 24 hours, 18 mmol/L in 48 hours, and 20 mmol/L in 72 hours) risks iatrogenic brain damage.' },
      // R14: sin aviso al corregir deprisa una hipernatremia en adultos.
      { pmid: '30948456', frase: 'We did not find any evidence that rapid correction of hypernatremia is associated with a higher risk for mortality, seizure, alteration of consciousness, and/or cerebral edema in critically ill adult patients' },
    ],
  },
  // Fase N7 (S15–S17): un nivel; solo con la natremia de partida «=». Texto del apartado 4 de la revisión; N7c: «pueden empezar horas después de la meta» (17465635, error 5 del apartado 6).
  // Revisión de la N7c (docs/natremia/revision-n7c-fable.md): V21 (la ADH «no se frena del todo», el golpe de calor, D1, y la forma leve, D4) y D3 (exige la bebida por encima de «según la sed»).
  hiponatremiaEjercicio: {
    prueba: 'pruebaResistencia',
    bebida: 'bebidaPrueba',
    natremia: 'natremia',
    titulo: 'Hiponatremia del ejercicio',
    texto: 'Ha entrado más agua de la que se pierde y el riñón no elimina el exceso, porque la ADH del esfuerzo no se frena del todo: las células del cerebro se hinchan. Los síntomas son vagos (sensación de hinchazón, vómitos, dolor de cabeza, confusión), pueden empezar horas después de la meta y se confunden con los del golpe de calor: solo un análisis la confirma. No se trata bebiendo: el agua, las bebidas deportivas y el suero salino 0,9 % aumentan la sobrecarga. Si es leve, se trata dejando de beber. Con confusión u otros síntomas del cerebro es una urgencia: salino al 3 % en bolos.',
    fuentes: [
      { pmid: '17465635', frase: 'Both excessive fluid intake and a concurrent decrease in urine formation contribute to this rapid-onset, predominantly dilutional, decrease in serum sodium, which can result in life-threatening pulmonary and cerebral oedema.' },
      { pmid: '17465635', frase: 'cases occurring after only moderate fluid intake or presenting hours after races' },
      { pmid: '32097926', frase: 'The signs and symptoms of EAH are vague, and include bloating, vomiting, headache, and altered mental status.' },
      { pmid: '32097926', frase: 'A diagnosis of EAH can only be confirmed by a blood test, whereas signs/symptoms guide the most appropriate treatment strategy.' },
      { pmid: '32097926', frase: 'Severe EAH (with encephalopathy) is a life-threatening emergency and should be urgently treated with intravenous 100 mL boluses of 3% saline until the resolution of encephalopathy symptoms.' },
      { pmid: '16180947', frase: 'Administration of a sports drink to an athlete with fluid overload hyponatraemia further lowers [Na+]p and increases fluid overload.' },
      { pmid: '16180947', frase: 'Administration of either a sports drink or normal (0.9%) saline increases fluid overload.' },
      // V21 (D1): se confunde con el golpe de calor.
      { pmid: '29365179', frase: 'Symptoms of hyponatremia can be mistaken for heat exhaustion or heat stroke.' },
      // V21 (D4): la forma leve se trata dejando de beber.
      { pmid: '32097926', frase: 'Mild-to-moderate EAH (without encephalopathy) can be treated with either fluid restriction or an oral bolus of a hypertonic saline solution.' },
    ],
  },
  // Fase N8: notas entre causas e interacciones de los tratamientos (src/temas/natremia/notas.ts).
  notas,
  interacciones,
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
  casos: [...casos, ...casosTratamiento, ...casosEjercicio],
  parametros,
  avisos,
  frases: frasesNatremia,
};

export const natremia: Modelo = { ...base, relaciones: aplicarAjustes(relacionesSinCalibrar, ajustes) };

/** Modelo sin calibrar: punto de partida de `npm run calibrar -- natremia`. */
export const natremiaSinCalibrar: Modelo = { ...base, relaciones: relacionesSinCalibrar };

/**
 * Fase N7b: el modelo sin el ejercicio (nodos `ejercicio`, el sudor, las
 * relaciones 251–260, los casos con ejercicio y su aviso). Con las ruedas de
 * ejercicio a 0 da exactamente lo mismo que el modelo completo (un test lo
 * vigila, S20). La interfaz lo usó hasta la N7c; desde entonces usa el completo.
 */
export function sinEjercicio(m: Modelo): Modelo {
  const e = ejercicios(m);
  // El sudor solo lo mueve el ejercicio: sale con él.
  const fuera = new Set([...e, ...m.nodos.filter((n) => n.id === 'sudor').map((n) => n.id)]);
  const relaciones = m.relaciones.filter((r) => !fuera.has(r.origen) && !fuera.has(r.destino) && !(r.n >= 251 && r.n <= 260));
  const avisosSin = m.avisos ? (({ hiponatremiaEjercicio: _h, ...resto }) => resto)(m.avisos) : undefined;
  return {
    ...m,
    nodos: m.nodos.filter((n) => !fuera.has(n.id)),
    relaciones: filtrarReferencias(relaciones),
    casos: m.casos.filter((c) => !c.ejercicio),
    ...(avisosSin ? { avisos: avisosSin } : {}),
  };
}

