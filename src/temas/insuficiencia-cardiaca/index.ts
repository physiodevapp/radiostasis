import { biblioteca } from '../../fisiologia';
import { FRACCION_EJE_PARTIDA } from '../../fisiologia/tratamientos-corazon';
import { filtrarReferencias, importarNodos, importarRelaciones, type ImportacionRelacion } from '../../fisiologia/importar';
import { aplicarAjustes } from '../../motor/ajustes';
import type { AvisosTema, Modelo, ParametrosMotor } from '../../motor/tipos';
import { ajustes } from './calibracion';
import { casos } from './casos';
import { casosEjercicio } from './casos-ejercicio';
import { casosTratamiento } from './casos-tratamiento';
import { frasesInsuficienciaCardiaca } from './frases';
import { interaccionesIC8, notas } from './notas';

/**
 * Tema de insuficiencia cardíaca (fases IC2 e IC3): el modelo como datos.
 * Todo sale de la biblioteca común (src/fisiologia/): 56 relaciones que ya
 * usaban la hipertensión y la natremia (8 con asterisco: 7 reasignadas como en
 * la natremia y la 56*, de la volemia a la precarga) y 45 nuevas (301–345,
 * `corazon.ts`; la 344 y la 345, de la IC3c). Encima, lo del tema: intensidades, umbrales y escalas de
 * partida de la propuesta (docs/insuficiencia-cardiaca/propuesta-modelo.md,
 * v0.2) y la calibración (`calibracion.ts`, con su motivo).
 *
 * Intensidades de partida (C12 de la revisión de Fable 5.2): las reutilizadas
 * del riñón, el agua y el sodio parten de las ya calibradas de la natremia
 * (src/temas/natremia/calibracion.ts, copiadas aquí como `cambios`); las de la
 * bomba y los vasos (51–60, 12, 27 y 53), de la biblioteca, con la 55 fuerte (C2).
 *
 * Sin vista ni fichas todavía: está en src/temas/en-construccion.ts (los tests
 * y los scripts lo usan; la interfaz no). Id en la dirección, cuando tenga vista:
 * `#tema=insuficiencia-cardiaca` (P10).
 */

/** Panel de analítica previsto (A1–A7 de la propuesta). */
export const panelAnalitica = ['ntprobnp', 'fevi', 'natremia', 'creatinina', 'potasio', 'sodioU', 'diuresis'];

export const nodos = importarNodos(biblioteca, [
  // 7 causas
  'danoMiocardio', 'hipertensionCronica', 'estenosisAortica', 'fibrilacionAuricular',
  { id: 'sal', codigo: 'C5' },
  { id: 'edad', codigo: 'C6' },
  // P7 de la revisión de la IC5: aquí no es poco frecuente, acompaña a menudo a la insuficiencia (PMID 38704338).
  { id: 'caidaFiltracion', codigo: 'C7', nombre: 'Enfermedad renal', frecuencia: 'comun',
    explicacion: 'Enfermedad renal crónica: menos filtración. Retiene sodio y agua y sube el NT-proBNP, que se elimina por el riñón.' },
  // 21 mecanismos
  { id: 'contractilidad', codigo: 'M1' },
  { id: 'fc', codigo: 'M2' },
  'precarga', 'poscarga', 'rigidezVentricular', 'remodelado', 'peptidos',
  { id: 'simpatico', codigo: 'M8' },
  { id: 'renina', codigo: 'M9' },
  { id: 'angII', codigo: 'M10' },
  { id: 'aldo', codigo: 'M11' },
  { id: 'mineralo', codigo: 'M12' },
  { id: 'adh', codigo: 'M13' },
  { id: 'sed', codigo: 'M14' },
  { id: 'osmP', codigo: 'M15', nombre: 'Osmolaridad plasmática efectiva (tonicidad)' },
  { id: 'vce', codigo: 'M16',
    explicacion: 'Lo bien llenas que están las arterias: lo que notan los barorreceptores y el riñón. En este tema sale del gasto cardíaco y de la resistencia, no del volumen extracelular.' },
  { id: 'perfRenal', codigo: 'M17' },
  { id: 'tfg', codigo: 'M18' },
  { id: 'reabNa', codigo: 'M19' },
  { id: 'reabAgua', codigo: 'M20' },
  { id: 'diuresis', codigo: 'M21' },
  // 10 salidas
  'agua', 'sodio',
  { id: 'vec', explicacion: 'Plasma y líquido entre las células. Sigue al sodio corporal: edemas.' },
  { id: 'gc', codigo: 'S4' },
  'presionLlenado', 'presionVenosa',
  { id: 'rvp', codigo: 'S7' },
  { id: 'pas', codigo: 'S8' },
  { id: 'pad', codigo: 'S9' },
  { id: 'pam', codigo: 'S10' },
  // Analítica (la diuresis es el M21)
  'ntprobnp', 'fevi',
  { id: 'natremia', codigo: 'A3', explicacion: 'Concentración de sodio en el plasma: sube con el sodio corporal y baja con el agua corporal. En la insuficiencia cardíaca baja por dilución.' },
  { id: 'creatinina', codigo: 'A4' },
  { id: 'potasio', codigo: 'A5' },
  { id: 'sodioU', codigo: 'A6' },
  // Fase IC6b: 10 tratamientos (J16), en el orden de la clínica: pilares, diuréticos y, solo en «horas», los intravenosos.
  'arni',
  { id: 'ieca', explicacion: 'Inhibidor de la enzima convertidora de angiotensina (enalapril, ramipril…). En la insuficiencia con FE reducida, si no se da el ARNI.' },
  { id: 'ara2', explicacion: 'Antagonista del receptor AT1 de la angiotensina II (en la insuficiencia, candesartán, valsartán, losartán). Si no se toleran el IECA ni el ARNI.' },
  { id: 'betabloqueante', explicacion: 'Los de la insuficiencia (bisoprolol, carvedilol, metoprolol de liberación prolongada, nebivolol). Se empiezan a dosis baja y se suben despacio.' },
  { id: 'espironolactona', nombre: 'Antagonista de mineralocorticoides', explicacion: 'Ocupa el receptor mineralocorticoide (espironolactona, eplerenona).' },
  'isglt2',
  { id: 'diureticoAsa', explicacion: 'Furosemida o torasemida por boca, a diario.' },
  { id: 'tiazida', explicacion: 'Diurético tiazídico. En la insuficiencia se añade al asa cuando no basta (bloqueo secuencial de la nefrona).' },
  'asaIntravenosa', 'nitroglicerina',
  // Fase IC7b: la sesión aeróbica y el entrenamiento aeróbico de la fase 5 (X1), el músculo (M22) y la capacidad (S11).
  { id: 'sesionAerobica', explicacion: 'Ejercicio dinámico con grandes grupos musculares: andar rápido, bicicleta, nadar. La rueda es la intensidad de la sesión.' },
  { id: 'entrenoAerobico', explicacion: 'Programa de ejercicio aeróbico regular durante meses, como la rehabilitación cardíaca. Solo se ve en estado estable.' },
  'musculo', 'capacidad',
]);

/**
 * Las 101 relaciones, en el orden de la propuesta. Las reutilizadas con
 * asterisco llevan `reasignar` y la explicación del tema; su frase está en
 * `frases.ts`. Los `cambios` del riñón, el agua y el sodio son las intensidades
 * calibradas de la natremia (C12); los demás, los de la v0.2.
 */
const importadas: (number | ImportacionRelacion)[] = [
  // Causas
  301, 302, 303, 304, 305, 306, 307, 308, 309, 339, 345, 310, 338, 41,
  { n: 204, cambios: { intensidad: 0.35 } },

  // La bomba
  315, 316, 317, 320, 341, 342, 327,
  // IC3: la 319 con umbral 0,15. La curva presión-volumen es exponencial: con poco
  // volumen de más la presión apenas sube; desde ahí, mucho (ver calibracion.md).
  { n: 319, cambios: { umbral: 0.15 } },
  318,
  54,
  // C2: fuerte de partida; con moderada el corazón dañado no perdía gasto.
  { n: 55, cambios: { intensidad: 1 } },
  { n: 56, reasignar: { volemia: 'precarga' }, explicacion: 'Frank-Starling: más llenado, más volumen sistólico. En la hipertensión sale de la volemia; aquí, de la precarga' },
  321, 311, 312, 343, 344, 314, 313, 322, 340, 323, 324, 325,

  // Remodelado: compensa y después daña
  329, 330, 331, 326, 328,

  // Péptidos natriuréticos
  332, 333, 334, 335, 336, 337,

  // Reflejos: el volumen circulante efectivo, el único sensor (sin la 65: C1).
  // C23: la 77* sin umbral y en los dos sentidos (moderada por debajo de 0, débil por encima), en minutos.
  { n: 77, reasignar: { volemia: 'vce' }, explicacion: 'La primera respuesta a la caída del gasto: más frecuencia, más contractilidad y vasoconstricción de arterias y venas para sostener la presión',
    cambios: { intensidad: 0.3, intensidadNegativa: 0.6, umbral: undefined, tiempo: 'minutos' } },
  { n: 69, reasignar: { volemia: 'vce' }, explicacion: 'El llenado arterial insuficiente activa la renina y retiene sodio y agua', cambios: { intensidad: 0.82 } },
  { n: 76, reasignar: { volemia: 'vce' }, explicacion: 'Con el gasto bajo llega menos sangre al riñón', cambios: { intensidadNegativa: 1.97 } },
  { n: 63, reasignar: { volemia: 'vce' }, explicacion: 'ADH no osmótica: con el gasto bajo, los barorreceptores la liberan aunque la natremia sea baja',
    cambios: { intensidad: 0.3, intensidadNegativa: 1.58, umbral: -0.2 } },
  { n: 64, reasignar: { volemia: 'vce' }, explicacion: 'La sed nace también de la falta de volumen; es frecuente en la insuficiencia cardíaca, aunque sus causas en ella no están bien establecidas',
    cambios: { intensidad: 0.44, intensidadNegativa: 0.77 } },
  { n: 224, cambios: { intensidad: 0.86 } },

  // Agua y sodio (como en la natremia, con sus intensidades calibradas)
  { n: 13, reasignar: { volemia: 'agua' }, explicacion: 'Beber repone agua', cambios: { intensidad: 1.31 } },
  { n: 19, reasignar: { volemia: 'agua' }, explicacion: 'Lo que se orina sale del agua corporal', cambios: { intensidad: 1.51 } },
  { n: 8, cambios: { intensidad: 0.94, intensidadNegativa: 0 } },
  { n: 235, cambios: { intensidadNegativa: 2.35 } },
  236, // Su 1,1 de la natremia va en la calibración: un `modula` solo cambia de peso con un ajuste.
  { n: 9, cambios: { intensidad: 3, intensidadNegativa: 0.86 } },
  { n: 11, cambios: { intensidad: 1.26 } },
  { n: 16, cambios: { intensidad: 1.25, intensidadNegativa: 0 } },
  { n: 232, cambios: { intensidadNegativa: 0.9 } },
  207,
  { n: 208, cambios: { intensidad: 1.21 } },
  { n: 210, cambios: { intensidad: 1.12 } },
  { n: 205, cambios: { intensidad: 0.7 } },
  { n: 212, cambios: { intensidad: 1.17 } },
  { n: 213, cambios: { intensidad: 0.48 } },

  // Renina-angiotensina-aldosterona y reabsorción de sodio
  { n: 21, cambios: { intensidad: 0.21 } },
  { n: 22, cambios: { intensidad: 0.09 } },
  { n: 23, cambios: { intensidad: 1.65 } },
  26,
  { n: 28, cambios: { intensidadNegativa: 1.41 } },
  { n: 73, cambios: { intensidad: 0.31 } },
  34,
  { n: 29, cambios: { intensidad: 0.49 } },
  36,

  // Angiotensina II, ADH y simpático → resistencia; angiotensina II → ADH y sed
  27, 12, 53,
  { n: 30, cambios: { intensidad: 0.08 } },
  { n: 31, cambios: { intensidad: 0.07 } },
  51, 52,
  57, 58, 59, 60,

  // Riñón, creatinina y potasio
  { n: 40, cambios: { intensidad: 1.26 } },
  { n: 42, cambios: { intensidad: 0.05 } },
  { n: 43, cambios: { intensidad: 0.05 } },
  { n: 45, cambios: { intensidad: 1.1 } },
  { n: 66, cambios: { intensidad: 0.69 } },
  { n: 74, cambios: { intensidad: 0.12 } },
  { n: 37, cambios: { umbral: 0.2 } },
  81,
  { n: 225, cambios: { intensidad: 0.86, intensidadNegativa: 1.47 } },
  { n: 230, cambios: { intensidad: 0.57 } },

  // Fase IC6b: tratamientos (docs/insuficiencia-cardiaca/propuesta-ic6.md, v0.2), con los pesos de partida
  // de la v0.2. Sin la 86, la 90, la 92 ni la 93 (calcioantagonista y alfabloqueante, J17) ni la 246 (J12).
  // Diuréticos: la tiazida de la biblioteca; el asa por debajo de 0,8 (F6); la 248 con su 0,6 de la natremia (C12).
  82, 83,
  { n: 84, cambios: { intensidad: 0.69 } },
  { n: 85, cambios: { intensidad: 0.07 } },
  { n: 248, cambios: { intensidad: 0.6 } },
  // Un eje, una fracción (J6): la 87, la 88, la 350 y la 352, el mismo máximo (test).
  { n: 87, cambios: { maximo: FRACCION_EJE_PARTIDA } },
  { n: 88, cambios: { maximo: FRACCION_EJE_PARTIDA } },
  350, 352, 353, 354,
  { n: 89, cambios: { maximo: 0.26 } },
  351, 358, 359,
  { n: 91, cambios: { maximo: 0.25 } },
  // IC6d (K4): el potasio del antagonista tarda días o semanas: solo en estado estable (en «Horas», congelada con la partida).
  { n: 356, cambios: { tiempo: 'estable' } },
  355, 357,
  // Freno del remodelado que sigue al daño: los que van juntos, como mucho 0,6 (J5).
  360, 361, 362, 363, 364,
  // Solo en «horas»: la descompensación aguda.
  365, 366, 367, 368, 369,

  // Fase IC7b: ejercicio y rehabilitación cardíaca (docs/insuficiencia-cardiaca/propuesta-ic7.md, v0.2, X1–X28).
  // De la fase 5, la sesión sin la 96 (X4) ni la 99 y la 106 (la 65 no está, X10), y el entrenamiento sin la 107
  // (la sustituye la 385) ni las 110, 111, 116 y 117. La 109 con peso del tema (X11): el que deja neutro al sano entrenado.
  94, 95, 97, 98, 104, 105, 108,
  { n: 109, cambios: { intensidad: 0.2 } },
  370, 371, 372, 373, 374, 375, 376, 377,
  378, 379, 380, 381, 387,
  382, 383, 384,
  385, 386,
  388,
];

/** Relaciones del tema con las intensidades de partida de la propuesta (sin calibrar). */
export const relacionesSinCalibrar = filtrarReferencias(importarRelaciones(biblioteca, importadas));

/**
 * Parámetros propios del tema (C10), de partida los de la natremia: paso 0,005
 * y horizonte de «días» 0,45. Sin «horas» hasta la IC6.
 */
export const parametros: ParametrosMotor = {
  // IC3: 0,15 y no 0,3. Con la 77* en minutos, el simpático, la renina, la perfusión
  // renal y el volumen circulante efectivo forman un bucle rápido de mucha ganancia
  // que oscilaba con 0,3. Es numérica: el estado estable no cambia, «días» algo (G3).
  // Desde la IC3c (343 en 1,2) converge también con 0,1, 0,2 y 0,3 (test de banda).
  amortiguacion: 0.15,
  paso: 0.005,
  horizonteDias: 0.45,
  // Fase IC6b: «horas» = las primeras horas de una descompensación aguda en urgencias (como en la natremia).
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
  // Fase IC6b (J8): el potasio y el antagonista, no la combinación (en el modelo el IECA no suma al potasio).
  potasioAlto: {
    potasio: 'potasio',
    farmaco: 'espironolactona',
    umbral: 0.5,
    dosisMinima: 0.15,
    titulo: 'Potasio muy alto',
    texto: 'El antagonista de mineralocorticoides retiene potasio, y más si el riñón filtra poco o se da con un IECA, un ARA-II o un ARNI. Hay que medirlo. En el simulador lo suben el antagonista y el riñón.',
    fuentes: [
      { pmid: '15295047', frase: 'However, life-threatening hyperkalemia can occur when these drugs are used together.' },
      { pmid: '24716680', frase: 'Treatment with spironolactone was associated with increased serum creatinine levels and a doubling of the rate of hyperkalemia (18.7%, vs. 9.1% in the placebo group) but reduced hypokalemia.' },
    ],
  },
  // Fase IC6b (J21): combinaciones que no se hacen. Son de interfaz: no miran ningún valor del modelo.
  interacciones: [
    {
      id: 'ieca-arni', nivel: 'contraindicado', titulo: 'IECA con ARNI',
      texto: 'El IECA y el ARNI no se dan juntos: los dos suben la bradicinina y el riesgo de angioedema.',
      todas: ['ieca', 'arni'],
      frases: [{ pmid: '30283782', frase: 'Peptidase inhibitor therapies such as angiotensin converting enzyme (ACE) and neprilysin inhibitors increase bradykinin levels, and the challenge for such therapies is to achieve the beneficial cardiovascular and renal effects without the adverse consequences such as angioedema that may result from increased bradykinin levels.' }],
    },
    {
      id: 'ara2-arni', nivel: 'contraindicado', titulo: 'ARA-II con ARNI',
      texto: 'El ARNI ya lleva un ARA-II (el valsartán): juntos doblan el bloqueo.',
      todas: ['ara2', 'arni'],
      frases: [{ pmid: '25176015', frase: 'We compared the angiotensin receptor-neprilysin inhibitor LCZ696 with enalapril in patients who had heart failure with a reduced ejection fraction.' }],
    },

    // Fase IC8b (T19–T23): IECA con ARA-II, asa con tiazida, nitroglicerina con estenosis, betabloqueante en «Horas» y nitroglicerina en la FE conservada.
    ...interaccionesIC8,
  ],
  // Fase IC8b (T14–T18): notas entre causas (src/temas/insuficiencia-cardiaca/notas.ts).
  notas,
  // Fase IC7b (X17–X20): los dos avisos de la sesión de ejercicio. Textos provisionales hasta la revisión de Fable 5.2 (IC7c).
  sesionNoIndicada: {
    sesion: 'sesionAerobica',
    entrenamiento: 'entrenoAerobico',
    nodosTope: ['sodio', 'agua'],
    estenosis: { causa: 'estenosisAortica', minimo: 0.5, presionLlenado: 'presionLlenado', umbral: 0.15 },
    textos: {
      tope: {
        titulo: 'Sesión no indicada: paciente descompensado',
        texto: 'Este paciente está descompensado: retiene sodio y agua sin llegar a un equilibrio. No es momento de una sesión de entrenamiento. Primero hay que tratar la congestión; el entrenamiento es para el paciente estable.',
      },
      entrenamiento: {
        titulo: 'Programa no indicado: paciente descompensado',
        texto: 'El entrenamiento es para el paciente estable. Lo que dibuja aquí el simulador no vale para un paciente descompensado.',
      },
      estenosis: {
        titulo: 'Sesión no indicada: estenosis aórtica grave',
        texto: 'Estenosis aórtica grave con síntomas: el esfuerzo está contraindicado hasta que se trate la válvula. El simulador no dibuja bien esta sesión.',
      },
    },
    fuentes: [
      { pmid: '19351941', frase: 'Guidelines recommend that exercise training be considered for medically stable outpatients with heart failure.' },
      { pmid: '24524744', frase: 'Exercise stress testing with or without imaging is strictly contraindicated in symptomatic patients with severe aortic stenosis.' },
    ],
  },
  presionNoSube: {
    sesion: 'sesionAerobica',
    pas: 'pas',
    gc: 'gc',
    sesionMinima: 0.35,
    subidaMaxima: 0.1,
    gastoMaximo: 0.15,
    titulo: 'La presión no sube con el esfuerzo',
    // Z30 (revision-ic7b-fable.md): es la condición del gasto tal como es (por debajo de «↑»); «antes de empezar», como la fuente.
    texto: 'La presión sistólica casi no sube y el gasto no llega ni al de una persona sana en reposo: el corazón no responde al esfuerzo. Es un signo de alarma. Si la sistólica baja por debajo de la de antes de empezar, hay que parar la sesión y avisar.',
    fuentes: [
      { pmid: '20379044', frase: 'SBP response to exercise, HR recovery after exercise, and METs obtained from the routine exercise test predicted mortality in patients with CHF irrespective of the use of beta-adrenergic blocking agents.' },
      { pmid: '29470280', frase: 'changes in SBP during CPX testing provide additional prognostic information above standard clinical variables.' },
      { pmid: '3191592', frase: 'a drop in systolic blood pressure below standing preexercise values during treadmill testing indicates an increased risk for cardiac events' },
      { pmid: '24778550', frase: 'Some subjects exhibited clinical symptoms (e.g. fall of systolic blood pressure, ST depression/elevation) despite relatively low RPE.' },
    ],
  },
  fueraDeRango: {
    etiqueta: 'tope de escala',
    texto: 'Tope de la escala del simulador: indica un valor muy alterado, pero no cuánto. Más allá de aquí el simulador no distingue.',
    umbral: 0.95,
    nodos: ['agua', 'sodio', 'vec', 'presionLlenado', 'presionVenosa', ...panelAnalitica],
    // Un tope solo es parte de la lección donde el caso lo declara (P11: la insuficiencia descompensada y la sal).
    casos: 'declarados',
  },
};

const base: Omit<Modelo, 'relaciones'> = {
  id: 'insuficiencia-cardiaca',
  nombre: 'Insuficiencia cardíaca',
  nodos,
  casos: [...casos, ...casosTratamiento, ...casosEjercicio],
  parametros,
  avisos,
  frases: frasesInsuficienciaCardiaca,
  // J3: en «horas» la fibrilación es «la que empieza»: la partida no la lleva y se pone encima.
  horas: { desencadenantes: ['fibrilacionAuricular'] },
};

export const insuficienciaCardiaca: Modelo = { ...base, relaciones: aplicarAjustes(relacionesSinCalibrar, ajustes) };

/** Modelo sin calibrar: punto de partida de `npm run calibrar -- insuficiencia-cardiaca`. */
export const insuficienciaCardiacaSinCalibrar: Modelo = { ...base, relaciones: relacionesSinCalibrar };
