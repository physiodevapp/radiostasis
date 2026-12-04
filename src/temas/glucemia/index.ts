import { biblioteca } from '../../fisiologia';
import { filtrarReferencias, importarNodos, importarRelaciones, type ImportacionRelacion } from '../../fisiologia/importar';
import { aplicarAjustes } from '../../motor/ajustes';
import type { AvisosTema, Modelo, ParametrosMotor } from '../../motor/tipos';
import { ajustes } from './calibracion';
import { casos } from './casos';
import { frasesGlucemia } from './frases';
import { CORTE_MAPA, mapaGlucosaCetonas } from './mapa';
import { casosTratamiento } from './casos-tratamiento';
import { casosEjercicio } from './casos-ejercicio';
import { interacciones, notas } from './notas';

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

/**
 * Fase G7e (K8 de docs/glucemia/revision-g7b-fable.md): el umbral de la nota de
 * precaución de la sesión en la tipo 2 con insulina o sulfonilurea, +0,06
 * ≈ 100 mg/dL (supuesto S-g, interpolando C15: 0 ≈ 90 y +0,3 ≈ 140; hasta la G8).
 */
export const PRECAUCION_TIPO2 = 0.06;

/** Panel de analítica previsto (A1–A9 de la propuesta). */
export const panelAnalitica = ['glucemia', 'cetonas', 'hba1c', 'peptidoC', 'bicarbonato', 'potasio', 'natremia', 'creatinina', 'glucosuria', 'lactato', 'diuresis'];

export const nodos = importarNodos(biblioteca, [
  // 7 causas
  'deficitInsulina', 'resistenciaInsulina', 'comida', 'ayuno', 'estresAgudo', 'corticoides',
  { id: 'caidaFiltracion', codigo: 'C7', nombre: 'Enfermedad renal', frecuencia: 'comun',
    explicacion: 'Enfermedad renal crónica: menos filtración. El riñón elimina menos insulina y péptido C. Solo actúa en estado estable.' },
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
  // Fase G6c: 9 tratamientos (J28). De base: la insulina basal y los fármacos de cada día; solo en «Horas»
  // (por el dato, `tratamientosSoloEnHoras`): la insulina rápida, el glucagón de rescate y la glucosa oral e intravenosa.
  'insulinaBasal', 'insulinaRapida', 'metformina',
  { id: 'isglt2', codigo: 'G9', explicacion: 'Inhibidor del cotransportador de sodio y glucosa 2 del túbulo proximal (dapagliflozina, empagliflozina): aquí, la glucosa que sale por la orina.' },
  'glp1', 'sulfonilurea', 'glucagonRescate', 'glucosaOral', 'glucosaIV',
  // Fase G7c: la sesión aeróbica (con «Antes · Durante · Al terminar») y el entrenamiento aeróbico de la fase 5 (X1).
  { id: 'sesionAerobica', explicacion: 'Ejercicio dinámico con grandes grupos musculares: andar rápido, bicicleta, nadar. La rueda es la intensidad de la sesión; el selector, el momento.' },
  { id: 'entrenoAerobico', explicacion: 'Ejercicio aeróbico regular durante semanas o meses. Solo se ve en estado estable: el músculo entrenado capta más glucosa en reposo.' },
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
  // Fase G6c: la comida de «Horas» (497 y 498, la misma que la 431 y la 404; J14) y los tratamientos (450–469, sin la
  // 467, libre: J5). La 402 lleva ahora la 498 y la 463 (J4, J5) y la 419, la 466 (J5); la 461 no está en la 402 (S1).
  497, 498,
  450, 451, 452, 453,
  454, 455, 456,
  457, 458, 459, 464,
  460, 461, 462,
  463, 465,
  466, 468, 469,
  // Fase G7c: el ejercicio (X1–X11 de docs/glucemia/revision-g7-fable.md). La 94 de la fase 5 tal cual (sesión → adrenalina):
  // una relación sin asterisco no cambia de explicación; lo que hace en este tema lo cuenta la ficha de la sesión.
  94,
  470, 471, 472, 473, 474,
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
  // Fase G6c: «Horas» = las horas que siguen a una comida, a un bolo, a una hipoglucemia o al primer tratamiento de una
  // cetoacidosis, como la natremia y la insuficiencia cardíaca.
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
  // Fase G6c (J15 de docs/glucemia/revision-g6-fable.md): hipoglucemia con un fármaco que la da, en dos grados.
  // El segundo no es «grave»: grave es la que necesita ayuda de otra persona (42383405, 27766794).
  hipoglucemia: {
    glucemia: 'glucemia',
    farmacos: ['insulinaBasal', 'insulinaRapida', 'sulfonilurea'],
    dosisMinima: 0.15,
    niveles: [
      {
        nivel: 'importante', umbral: -0.3, titulo: 'Hipoglucemia importante',
        texto: 'Glucosa muy baja. Si está consciente y traga, glucosa ya, y no se le deja solo. Si está confuso, no puede tragar o pierde el conocimiento, es una hipoglucemia grave: nada por boca, de lado, glucagón si lo lleva y 112. Con una sulfonilurea puede repetirse durante horas.',
      },
      {
        nivel: 'hipoglucemia', umbral: -CORTE_MAPA, titulo: 'Hipoglucemia',
        texto: 'Glucosa baja con un fármaco que la baja (insulina o sulfonilurea). Si está consciente y puede tragar: 15 g de glucosa, medir a los 15 minutos y repetir si sigue baja; después, algo de comer. No se empieza ni se sigue el ejercicio hasta que se recupere. Con muchos años de diabetes o hipoglucemias repetidas, los síntomas pueden faltar.',
      },
    ],
    // Fase G7c (X15 de docs/glucemia/revision-g7-fable.md): con «Durante» o «Al terminar», qué hacer en la sala.
    sesion: {
      hipoglucemia: {
        titulo: 'Hipoglucemia en la sesión',
        texto: 'Se para. Si está consciente y puede tragar: 15 g de glucosa, medir a los 15 minutos y repetir si sigue baja; después, algo de comer. Solo se vuelve a empezar, más suave y acompañado, si pasa de 90 mg/dL y se encuentra bien.',
      },
      importante: {
        titulo: 'Hipoglucemia importante en la sesión',
        texto: 'Se para y hoy no se sigue. Si está consciente y traga, glucosa ya, y no se le deja solo. Si está confuso, no puede tragar o pierde el conocimiento, es una hipoglucemia grave: nada por boca, de lado, glucagón si lo lleva y 112.',
      },
    },
    fuentes: [
      { pmid: '8447379', frase: 'Critical glucose counterregulatory systems are activated at glycemic thresholds of approximately 3.8 mmol/l (the level at which brain glucose uptake is first measurably reduced), well above the thresholds for symptoms of hypoglycemia (approximately 3.0 mmol/l)' },
      { pmid: '41821607', frase: 'The general recommendation for hypoglycemia treatment is 15 grams (g) of simple carbohydrates, with re-check in 15 minutes.' },
      { pmid: '12766131', frase: 'In insulin-deficient diabetes (exogenous) insulin levels do not decrease as glucose levels fall, and the combination of deficient glucagon and epinephrine responses causes defective glucose counterregulation.' },
      { pmid: '12766131', frase: 'recent antecedent hypoglycemia causes both defective glucose counterregulation and hypoglycemia unawareness' },
      { pmid: '23506375', frase: 'In T1DM and advanced T2DM, the third defense against hypoglycemia is increase in adrenomedullary sympathoadrenal epinephrine secretion, which is also compromised, causing the syndrome of defective glucose counterregulation.' },
      { pmid: '15200348', frase: 'The major adverse effect of sulphonylureas is hypoglycaemia.' },
      { pmid: '2645125', frase: 'If ruled in, the clinician should promptly start 10% intravenous glucose and plan to maintain it uninterruptedly for 1 or more days, with added glucagon, hydrocortisone, and diazoxide administration if necessary, until sustained hyperglycemia guarantees that all drug effects have worn off.' },
      { pmid: '35775070', frase: 'For an unconscious patient, glucagon is preferred if the patient does not have intravenous (IV) access and dextrose can be used for patients with IV access.' },
      { pmid: '42383405', frase: 'classified as level 1 (54-69 mg/dL), level 2 (<54 mg/dl), or level 3 (any hypoglycemic episode characterized by altered mental and/or physical functioning requiring assistance)' },
      { pmid: '27766794', frase: 'severe hypoglycemia (SH), which is defined as a hypoglycemic episode requiring the assistance of another person to raise the patient\'s glucose level' },
      // G9b (fuentes-supuestos.md, apartado 5): de lado si no está consciente, y comer tras corregirla.
      { pmid: '37628318', frase: 'Although generally underutilized, the recovery position is always indicated regardless of the cause of unconsciousness and is specifically recommended by the package leaflet of GlucaGen® HypoKit.' },
      { pmid: '42776707', frase: 'After hypoglycemia is corrected, the individual should consume their usual meal or snack to prevent recurrence.' },
    ],
  },
  // Fase G6c (J16): cetosis con iSGLT2, cetoacidosis y euglucémica, con la lectura del mapa (un solo corte, 0,5).
  cetonas: {
    leer: (v) => mapaGlucosaCetonas({ glucemia: v.glucemia ?? 0, cetonas: v.cetonas ?? 0, bicarbonato: v.bicarbonato ?? 0 }),
    isglt2: 'isglt2',
    dosisMinima: 0.15,
    textos: {
      'cetosis-isglt2': {
        titulo: 'Cetosis con un iSGLT2',
        texto: 'Cetonas altas con un iSGLT2 y la glucosa casi normal. En el paciente no se ven: con náuseas, vómitos, dolor de barriga, cansancio que no es el suyo o respiración rápida hay que medirlas aunque la glucosa sea normal. Sin sesión hasta saberlo.',
      },
      cetoacidosis: {
        titulo: 'Cetoacidosis',
        texto: 'Cetoacidosis: cetonas muy altas y la sangre se acidifica. Es una urgencia; no es momento de ejercicio.',
      },
      euglucemica: {
        titulo: 'Cetoacidosis sin la glucosa muy alta',
        texto: 'Cetoacidosis sin la glucosa muy alta. Con un iSGLT2, o con poca insulina y sin comer, la glucosa no avisa: lo que manda son las cetonas. Es una urgencia.',
      },
    },
    fuentes: [
      { pmid: '26078479', frase: 'Patients with type 1 or type 2 diabetes who experience nausea, vomiting, or malaise or develop a metabolic acidosis in the setting of SGLT-2 inhibitor therapy should be promptly evaluated for the presence of urine and/or serum ketones.' },
      { pmid: '42352947', frase: 'These drugs can cause this disorder through several mechanisms, including reduced insulin secretion and increased glucagon levels, leading to free fatty acid production, which generally occurs in the presence of some risk factors such as reduced dietary carbohydrates, intercurrent illnesses, surgical stress and alcohol consumption.' },
      { pmid: '15887449', frase: 'A diagnosis of diabetic ketoacidosis requires the patient\'s plasma glucose concentration to be above 250 mg per dL (although it usually is much higher), the pH level to be less than 7.30, and the bicarbonate level to be 18 mEq per L or less.' },
      { pmid: '42340294', frase: 'Diabetic ketoacidosis is a severe complication of diabetes mellitus resulting from profound absolute or relative insulin deficiency and counterregulatory hormone excess.' },
      { pmid: '18184896', frase: 'A HCO(3) level of 18 mEq/l corresponded with betaOHB levels of 3.0 and 3.8 mmol/l in children and adults, respectively.' },
      { pmid: '26078479', frase: 'The absence of significant hyperglycemia in these patients delayed recognition of the emergent nature of the problem by patients and providers.' },
      { pmid: '28099783', frase: 'The US Food and Drug Administration recently warned that SGLT2 inhibitors may result in euglycemic ketoacidosis.' },
      { pmid: '42882058', frase: 'clinicians should nonetheless consider ketoacidosis in exposed patients with anion-gap acidosis or ketosis even without hyperglycemia' },
    ],
  },
  // Fase G7c (X12–X16 de docs/glucemia/revision-g7-fable.md): la sesión de ejercicio. Textos provisionales para la G7d.
  sesionGlucemia: {
    sesion: 'sesionAerobica',
    glucemia: 'glucemia',
    cetonas: 'cetonas',
    glucosaBaja: -CORTE_MAPA,
    glucosaMuyBaja: -0.3,
    cetosis: CORTE_MAPA,
    hiperglucemia: CORTE_MAPA,
    diabetes: {
      causas: ['deficitInsulina', 'resistenciaInsulina'],
      minimo: 0.15,
      tratamientos: ['insulinaBasal', 'insulinaRapida', 'metformina', 'isglt2', 'glp1', 'sulfonilurea'],
    },
    farmacos: ['insulinaBasal', 'insulinaRapida', 'sulfonilurea'],
    dosisMinima: 0.15,
    sesionMinima: 0.35,
    textos: {
      glucosaMuyBaja: {
        titulo: 'Glucosa muy baja: hoy no hay sesión',
        // G7e (K9, W22): en «Antes» este aviso tapa el de «Hipoglucemia importante»: lleva lo que hay que hacer.
        texto: 'La glucosa está muy baja antes de empezar. Si está consciente y traga, glucosa ya, y no se le deja solo. Si está confuso, no puede tragar o pierde el conocimiento: nada por boca, de lado, glucagón si lo lleva y 112. Hoy no hay sesión, aunque se recupere.',
      },
      glucosaBaja: {
        titulo: 'Glucosa baja: no empezar todavía',
        texto: 'La glucosa ya está baja antes de empezar. Primero 15 g de glucosa y medir a los 15 minutos; si sigue baja, se repite. No se empieza hasta que pase de 90 mg/dL (5,0 mmol/L), y hoy no entrena solo. Si hay síntomas y no se puede medir, se trata igual.',
      },
      cetonasGlucosaAlta: {
        titulo: 'Glucosa alta con cetonas: no empezar',
        texto: 'Glucosa alta con cetonas: falta insulina. El ejercicio puede subir más la glucosa y las cetonas. Hoy no es día de ejercicio: que lo valore su equipo hoy. Si además tiene náuseas, vómitos, dolor de barriga o respira deprisa, puede ser una cetoacidosis: es una urgencia.',
      },
      cetonas: {
        titulo: 'Cetonas altas: no empezar',
        texto: 'Cetonas altas aunque la glucosa no lo esté (días sin comer, un iSGLT2, poca insulina sin comer). En el paciente no se ven: hay que medirlas. Con cetonas no se entrena: que lo valore su equipo hoy.',
      },
    },
    // G7e (K8 de docs/glucemia/revision-g7b-fable.md): dos tramos. La tipo 1, hasta +0,15 (≈ 126 mg/dL, S-b);
    // los demás (la tipo 2 con insulina o sulfonilurea), hasta +0,06 (≈ 100 mg/dL, supuesto S-g).
    precaucion: {
      deficit: { causa: 'deficitInsulina', minimo: 0.5 },
      tipo1: {
        hasta: CORTE_MAPA,
        titulo: 'Empieza por debajo de lo recomendado',
        texto: 'Lleva insulina y empieza por debajo de lo recomendado en la tipo 1 (126–180 mg/dL): unos 15 g de hidratos antes y medir durante.',
      },
      otros: {
        hasta: PRECAUCION_TIPO2,
        titulo: 'Empieza por debajo de lo recomendado',
        texto: 'Lleva insulina o sulfonilurea y empieza por debajo de 100 mg/dL, lo mínimo recomendado en la tipo 2: unos 15 g de hidratos antes y medir durante.',
      },
    },
    tardia: {
      titulo: 'La glucosa puede volver a bajar',
      texto: 'La glucosa puede volver a bajar en las 12 horas siguientes, a menudo de noche; en la tipo 1, sobre todo entre 7 y 11 horas después y tras un esfuerzo más largo o intenso de lo habitual o por la tarde. El simulador no llega a esas horas. Que mida antes de dormir y, si está por debajo de 126 mg/dL, que tome hidratos.',
    },
    fuentes: [
      { pmid: '31161377', frase: 'If glucose is between 2.9 and 3.9 mmol/L, exercise should not commence until the hypoglycaemia is treated.' },
      { pmid: '31161377', frase: 'If still wishing to exercise, ensure glucose is ≥ 5.0 mmol/L before beginning the exercise and follow up with one serve of slow-acting carbohydrate.' },
      { pmid: '31161377', frase: 'However, even after treatment, if starting glucose was 2.9–3.9 mmol/L, exercise should be avoided if alone' },
      { pmid: '31161377', frase: 'Exercise is contraindicated if glucose has been < 2.9 mmol/L or if a hypoglycaemic event that required assistance from another person to treat the event within the previous 24 h.' },
      { pmid: '31161377', frase: 'Initial hypoglycaemia treatment involves consuming one serve (15 g) of fast-acting carbohydrate and re-checking glucose after 15 min.' },
      { pmid: '31161377', frase: 'As a general guideline for most people intending to complete any type of exercise for around 1 h, a starting glucose between 7.0 and 10.0 mmol/L is recommended.' },
      { pmid: '31161377', frase: 'Hypoglycaemia during exercise, or for up to 12 h after exercise, is the main risk for individuals with type 2 diabetes taking insulin and/or sulfonylurea medication.' },
      { pmid: '31161377', frase: 'If the glucose level is < 7 mmol/L before bed, additional carbohydrates should be consumed.' },
      { pmid: '36537529', frase: 'Ketonemia ≥1.5 mmol/L is an absolute contraindication to initiation and continuation of physical exercise.' },
      // G9b (fuentes-supuestos.md, apartados 3 y 5): el corte de cetonas sin limitarse a niños, de lado y los síntomas de la cetoacidosis.
      { pmid: '43081385', frase: 'Exercise should be deferred and ketones assessed in the setting of marked hyperglycemia or suspected insulin deficiency; blood ketones ≥1.5 mmol/L are a clear reason to avoid exercise until metabolic correction' },
      { pmid: '37628318', frase: 'Although generally underutilized, the recovery position is always indicated regardless of the cause of unconsciousness and is specifically recommended by the package leaflet of GlucaGen® HypoKit.' },
      { pmid: '38907161', frase: 'Nausea, vomiting and abdominal pain are common in DKA (>50%) but are uncommon in HHS.' },
      // G9c (revision-g9b-fable.md, V7): el aviso dice también «respira deprisa».
      { pmid: '38907161', frase: 'a compensatory respiratory alkalosis caused by hyperventilation due to rapid and/or deep breathing (Kussmaul breathing)' },
      { pmid: '2662324', frase: 'On the other hand, exercise should be postponed if blood glucose is greater than 2500 mg/L and ketones are present in the urine.' },
      { pmid: '371613', frase: 'In contrast, physical activity will further deteriorate the metabolic situation in decompensated diabetic patients by an increase in blood glucose and a rapid aggravation of ketosis.' },
      { pmid: '21115758', frase: 'Insulin users should likely consume up to 15 g of carbohydrate before exercise for an initial BG level of 100 mg/dl or lower, with the actual amount dependent on injected insulin doses, exercise duration and intensity, and results of BG monitoring.' },
      { pmid: '36767477', frase: 'guidelines recommend starting exercise with blood glucose (BG) concentration at 7-10 mmol/L' },
      { pmid: '17118993', frase: 'Glucose infusion rates to maintain stable glucose levels were elevated during and shortly after exercise, compared with the rest study, and again from 7-11 h after exercise.' },
      { pmid: '16227041', frase: 'These findings indicate that overnight hypoglycemia after exercise is common in children with T1DM and support the importance of modifying diabetes management after afternoon exercise to reduce the risk of hypoglycemia.' },
      { pmid: '3677976', frase: 'Typically, hypoglycemia was nocturnal and occurred 6-15 h after the completion of unusually strenuous exercise or play.' },
      { pmid: '31161377', frase: 'The glucose target for the start of exercise for a person with type 2 diabetes treated with Insulin and/or Sulphonylureas is between 5.5 and 15.0 mmol/L.' },
      { pmid: '31161377', frase: 'A glucose level > 15.0 mmol/L is used as a threshold to investigate further.' },
      { pmid: '26078479', frase: 'Patients with type 1 or type 2 diabetes who experience nausea, vomiting, or malaise or develop a metabolic acidosis in the setting of SGLT-2 inhibitor therapy should be promptly evaluated for the presence of urine and/or serum ketones.' },
      { pmid: '19662620', frase: 'In diabetic subjects treated with insulin or insulin secretagogues, exercise may also result in complications, with too much insulin causing hypoglycaemia and not enough insulin leading to hyperglycaemia and possibly ketoacidosis; both complications may also occur several hours after exercise.' },
    ],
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
  },  // Fase G8b (T16–T26 de docs/glucemia/revision-g8-fable.md): interacciones de los tratamientos y notas entre causas
  // (src/temas/glucemia/notas.ts).
  interacciones,
  notas,
};

const base: Omit<Modelo, 'relaciones'> = {
  id: 'glucemia',
  nombre: 'Glucemia y diabetes',
  nodos,
  casos: [...casos, ...casosTratamiento, ...casosEjercicio],
  parametros,
  avisos,
  frases: frasesGlucemia,
  // Fase G6c: J1 (los tratamientos de base, en la partida) y J3 (la comida y el estrés agudo empiezan ahora).
  horas: { desencadenantes: ['comida', 'estresAgudo'], tratamientosEnPartida: true },
  // Fase G7c (M1, X2): la comida, el bolo y los hidratos van encima del reposo en la sesión.
  sesion: { encima: ['comida', 'insulinaRapida', 'glucosaOral'] },
};

export const glucemia: Modelo = { ...base, relaciones: aplicarAjustes(relacionesSinCalibrar, ajustes) };

/** Modelo sin calibrar: punto de partida de `npm run calibrar -- glucemia`. */
export const glucemiaSinCalibrar: Modelo = { ...base, relaciones: relacionesSinCalibrar };
