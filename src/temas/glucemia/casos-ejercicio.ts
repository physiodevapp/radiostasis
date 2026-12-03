import type { Caso, Esperado, Expectativa } from '../../motor/tipos';
import type { Comparacion, Situacion } from '../insuficiencia-cardiaca/casos-tratamiento';
import { DOSIS_BASAL_T1 } from './casos-tratamiento';

/**
 * Fase G7c: los casos de ejercicio 45–60 de la glucemia
 * (docs/glucemia/propuesta-g7.md, v0.1, «Casos de ejercicio», con los cambios
 * X17–X22 de docs/glucemia/revision-g7-fable.md, aprobada por Edu el 28 nov 2026
 * con las opciones principales). El reposo en estado estable; la sesión, con su
 * momento («durante» o «despues»). «Moderada» = rueda 0,5; «suave» = 0,2;
 * «intensa» = 0,8; «vigorosa» = 1; «entrenado» = 1. La comida, la insulina
 * rápida y la glucosa oral van encima del reposo (M1, `sesion.encima`): «Antes»
 * es entonces el paciente justo antes de empezar (X3, `sinSesion` del motor),
 * y se compara con él (X4, `sinSesionDe`).
 *
 * Como siempre, las flechas comparan con la persona sana en reposo. Lo que la
 * tabla dice «frente a» otro caso, «frente a antes» o «frente a lo mismo sin la
 * sesión» está en `comparacionesEjercicio`; los límites con un número, en
 * `limitesEjercicio`. Lo comprueba tests/glucemia-ejercicio.test.ts (márgenes de
 * J20: 0,015 en celdas y comparaciones, 0,03 en lo que decide un aviso o una nota).
 */

export const MODERADA = 0.5;
export const SUAVE = 0.2;
export const INTENSA = 0.8;
export const VIGOROSA = 1;
export const ENTRENADO = 1;
/** X22: la basal del caso 52, con las cetonas de reposo lejos del umbral de la acidosis (0,35). */
export const BASAL_POCA_52 = 0.48;
/** X18: la tipo 1 con la glucosa alta (basal 0,6) y la corrección que se pone antes de entrenar. */
export const BASAL_49 = 0.6;
export const CORRECCION = 0.15;
/** X17 (S-f): la comida ligera del caso 50 y sus dos bolos. */
export const COMIDA_LIGERA = 0.5;
export const BOLO_LIGERA = 0.3;
export const MEDIO_BOLO = 0.15;

const T1 = { deficitInsulina: 1 };
const T2 = { resistenciaInsulina: 1, deficitInsulina: 0.3 };

const reposo = (valores: Expectativa['valores'], extra: Partial<Expectativa> = {}): Expectativa =>
  ({ escala: 'estable', valores, condicion: 'antes (en reposo)', ajustes: { sesionAerobica: 0 }, ...extra });
const durante = (valores: Expectativa['valores'], extra: Partial<Expectativa> = {}): Expectativa => ({ escala: 'estable', momento: 'durante', valores, condicion: 'durante', ...extra });
const alTerminar = (valores: Expectativa['valores'], extra: Partial<Expectativa> = {}): Expectativa => ({ escala: 'estable', momento: 'despues', valores, condicion: 'al terminar', ...extra });
const S: Esperado = ['=', '↑'];

export const casosEjercicio: Caso[] = [
  {
    id: 45, nombre: 'El sano en una sesión moderada', causas: {}, ejercicio: { sesionAerobica: MODERADA }, momento: 'durante',
    esperado: [
      durante({ glucemia: '=', insulina: '↓', peptidoC: '↓', glucagon: S, simpatico: '↑', phg: '↑', captacionMuscular: '↑↑', lipolisis: '↑', cetonas: '=' },
        { avisoNoEmpezar: 'no', avisoHipoglucemia: 'no', notaPrecaucion: false }),
      alTerminar({ glucemia: '=' }, { notaTardia: false }),
    ],
    nota: 'El músculo que trabaja capta mucha más glucosa, pero la glucosa no se mueve: la adrenalina frena la célula β (la insulina baja), el glucagón sube algo y el hígado produce lo que el músculo gasta. Es la primera defensa del sano.',
    fuentes: [
      { pmid: '11815492', frase: 'During such exercise, insulin secretion is inhibited by beta-cell alpha-adrenergic receptor activation.' },
      { pmid: '9781319', frase: 'Hepatic glucose production increases during exercise as a sum of liver glycogenolysis and gluconeogenesis.' },
      { pmid: '34751700', frase: 'This is done primarily by inhibiting insulin secretion during exercise as well as activating local and systemic fuel mobilizing processes.' },
    ],
  },
  {
    id: 46, nombre: 'El sano en una sesión vigorosa (y suave)', causas: {}, ejercicio: { sesionAerobica: VIGOROSA }, momento: 'durante',
    esperado: [
      durante({ glucemia: '=', lactato: '↑↑', bicarbonato: '↓' }, { condicion: 'vigorosa, durante', avisoNoEmpezar: 'no' }),
      alTerminar({ glucemia: '=' }, { condicion: 'vigorosa, al terminar' }),
      durante({ glucemia: '=', lactato: '=', bicarbonato: '=' }, { condicion: 'suave (46b), durante', ajustes: { sesionAerobica: SUAVE } }),
    ],
    nota: 'Con el esfuerzo vigoroso el lactato sube deprisa y baja algo el bicarbonato: es la acidez del esfuerzo, no una cetoacidosis (las cetonas no se mueven). La glucosa del sano sigue en su sitio.',
    fuentes: [
      { pmid: '24703052', frase: 'An increased blood lactate concentration is common during physiological (exercise) and pathophysiological stress (stress hyperlactataemia).' },
      { pmid: '9659671', frase: 'Lactate accumulates if pyruvate formation exceeds pyruvate oxidation.' },
    ],
  },
  {
    id: 47, nombre: 'La tipo 2 en una sesión moderada', causas: { ...T2 }, ejercicio: { sesionAerobica: MODERADA }, momento: 'durante',
    esperado: [
      reposo({ glucemia: '↑' }),
      durante({ glucemia: '↑', insulina: '↓' }, { avisoNoEmpezar: 'no', avisoHipoglucemia: 'no', notaPrecaucion: false }),
      alTerminar({ glucemia: '↑' }, { notaTardia: false }),
    ],
    nota: 'El músculo que se contrae capta glucosa por su propia vía, aunque la insulina le funcione mal: la glucosa de la tipo 2 baja con la sesión y sigue algo más baja al terminar. Sin insulina ni sulfonilurea no llega a la hipoglucemia.',
    fuentes: [
      { pmid: '16036906', frase: 'Contracting skeletal muscles acutely increases glucose transport in both healthy individuals and in people with Type 2 diabetes, and regular physical exercise is a cornerstone in the treatment of the disease.' },
      { pmid: '34468859', frase: 'These findings may suggest a low post-exercise hypoglycemia occurrence in patients with type 2 diabetes, except when taking insulin.' },
    ],
  },
  {
    id: 48, nombre: 'La tipo 1 con su basal: hipoglucemia del ejercicio', causas: { ...T1 }, farmacos: { insulinaBasal: DOSIS_BASAL_T1 }, ejercicio: { sesionAerobica: MODERADA }, momento: 'durante',
    esperado: [
      reposo({ glucemia: '=' }),
      durante({ glucemia: '↓', insulina: '=', peptidoC: '↓↓', glucagon: '↑' }, { avisoHipoglucemia: 'hipoglucemia', avisoNoEmpezar: 'no', notaPrecaucion: true }),
      alTerminar({ glucemia: '=' }, { avisoHipoglucemia: 'no', notaTardia: true }),
      durante({ glucemia: '=' }, { condicion: 'suave (48b), durante', ajustes: { sesionAerobica: SUAVE }, avisoHipoglucemia: 'no' }),
      durante({ glucemia: '↓' }, { condicion: 'intensa (48c), durante', ajustes: { sesionAerobica: INTENSA }, avisoHipoglucemia: 'hipoglucemia' }),
      alTerminar({ glucemia: '↓' }, { condicion: 'intensa (48c), al terminar', ajustes: { sesionAerobica: INTENSA }, avisoHipoglucemia: 'hipoglucemia', notaTardia: true }),
    ],
    nota: 'La insulina inyectada no baja cuando el músculo empieza a captar: la glucosa cae y llega a la hipoglucemia. El glucagón sube por la adrenalina, pero no basta. Al terminar no ha vuelto a su sitio (el músculo rellena su glucógeno) y, con más intensidad, sigue en hipoglucemia. Empezaba por debajo de lo recomendado.',
    fuentes: [
      { pmid: '12766131', frase: 'In insulin-deficient diabetes (exogenous) insulin levels do not decrease as glucose levels fall, and the combination of deficient glucagon and epinephrine responses causes defective glucose counterregulation.' },
      { pmid: '3526507', frase: 'If the pre-exercise plasma insulin level is high, hypoglycaemia may develop during exercise whereas hyperglycaemia and ketosis may develop if pre-exercise plasma insulin levels are low.' },
      { pmid: '371613', frase: 'On the other hand exercise potentiates the blood glucose lowering effect of subcutaneously injected insulin; therefore precautions have to be taken in order to avoid hypoglycemia in insulin-dependent diabetics especially during and after more strenous exercise.' },
      { pmid: '37014379', frase: 'All exercise modalities caused consistent acute glycaemic declines, with the largest effect size for CONT HIGH and the smallest for HIIT, depending on the duration and intensity of the exercise bout.' },
    ],
  },
  {
    id: 49, nombre: 'La corrección antes de entrenar', causas: { ...T1 }, farmacos: { insulinaBasal: BASAL_49, insulinaRapida: CORRECCION }, ejercicio: { sesionAerobica: MODERADA }, momento: 'durante',
    esperado: [
      durante({ glucemia: '↓' }, { avisoHipoglucemia: 'hipoglucemia', avisoNoEmpezar: 'no', notaPrecaucion: true }),
      alTerminar({ glucemia: '↓' }, { avisoHipoglucemia: 'hipoglucemia', notaTardia: true }),
    ],
    nota: 'Tenía la glucosa alta y se puso una corrección: al llegar a la sala ya está normal. Con la sesión, la insulina de la corrección sigue actuando y el músculo capta además por su cuenta: hipoglucemia durante y al terminar.',
    fuentes: [
      { pmid: '3883072', frase: 'Exercise during insulin excess results in inhibition of hepatic glucose production and accelerated muscle glucose utilization and results in hypoglycemia.' },
      { pmid: '6768605', frase: 'In diabetics on insulin this supra-normal level of insulin during physical activity decreases hepatic glucose production and increases peripheral glucose uptake with a resultant tendency to hypoglycemia.' },
    ],
  },
  {
    id: 50, nombre: 'Entrenar después de comer: el bolo de siempre o la mitad', causas: { ...T1, comida: COMIDA_LIGERA }, farmacos: { insulinaBasal: DOSIS_BASAL_T1, insulinaRapida: BOLO_LIGERA },
    ejercicio: { sesionAerobica: MODERADA }, momento: 'durante',
    esperado: [
      durante({ glucemia: '↓' }, { condicion: 'el bolo de siempre (50a), durante', avisoHipoglucemia: 'hipoglucemia', notaPrecaucion: true }),
      alTerminar({ glucemia: '↓' }, { condicion: 'el bolo de siempre (50a), al terminar', avisoHipoglucemia: 'hipoglucemia' }),
      durante({ glucemia: '=' }, { condicion: 'la mitad del bolo (50b), durante', ajustes: { insulinaRapida: MEDIO_BOLO }, avisoHipoglucemia: 'no', notaPrecaucion: false }),
      alTerminar({ glucemia: '=' }, { condicion: 'la mitad del bolo (50b), al terminar', ajustes: { insulinaRapida: MEDIO_BOLO }, avisoHipoglucemia: 'no' }),
    ],
    nota: 'Una comida ligera con su bolo de siempre deja la glucosa bien al llegar; con la sesión, la insulina del bolo y la contracción del músculo suman y llega la hipoglucemia. Con medio bolo la glucosa llega algo alta y la sesión la deja normal: quien entrena después de comer suele tener que bajar el bolo de esa comida, y es su equipo quien dice cuánto.',
    fuentes: [
      { pmid: '7033285', frase: 'These results demonstrate that (a) insulin and exercise act synergistically to enhance glucose disposal in man, and (b) muscle is the primary tissue responsible for the increase in glucose metabolism following hyperinsulinemia and exercise.' },
      { pmid: '37014379', frase: 'In summary, individuals with type 1 diabetes exercising postprandially should substantially reduce insulin with the pre-exercise meal to avoid exercise-induced hypoglycaemia, with the magnitude of the reduction depending on the exercise duration and intensity.' },
    ],
  },
  {
    id: 51, nombre: '15 g de hidratos antes de empezar', causas: { ...T1 }, farmacos: { insulinaBasal: DOSIS_BASAL_T1, glucosaOral: 0.5 }, ejercicio: { sesionAerobica: MODERADA }, momento: 'durante',
    esperado: [
      durante({ glucemia: S }, { avisoHipoglucemia: 'no', notaPrecaucion: false }),
      alTerminar({ glucemia: S }, { avisoHipoglucemia: 'no' }),
    ],
    nota: 'La misma persona del caso 48 con 15 g de hidratos antes: empieza algo alta, la sesión gasta esa glucosa y no llega a la hipoglucemia.',
    fuentes: [
      { pmid: '21115758', frase: 'Insulin users should likely consume up to 15 g of carbohydrate before exercise for an initial BG level of 100 mg/dl or lower, with the actual amount dependent on injected insulin doses, exercise duration and intensity, and results of BG monitoring.' },
      { pmid: '19662620', frase: 'Therefore, self-monitoring of blood glucose before, during (for exercise duration of more than 1 h) and after physical exercise is highly recommended, and also carbohydrate supplementation may be required.' },
    ],
  },
  {
    id: 52, nombre: 'Con poca insulina y cetosis, el ejercicio sube la glucosa', causas: { ...T1 }, farmacos: { insulinaBasal: BASAL_POCA_52 }, ejercicio: { sesionAerobica: MODERADA }, momento: 'durante',
    esperado: [
      reposo({ glucemia: '↑', cetonas: '↑', bicarbonato: '=' }),
      durante({ glucemia: '↑', lipolisis: '↑' }, { avisoNoEmpezar: 'cetonasGlucosaAlta', avisoCetonas: 'no', notaPrecaucion: false }),
      durante({ glucemia: '↑↑', cetonas: '↑↑', bicarbonato: '↓' }, { condicion: 'con menos insulina (52b), durante', ajustes: { insulinaBasal: 0.3 }, avisoNoEmpezar: 'no', avisoCetonas: 'cetoacidosis' }),
    ],
    nota: 'Con poca insulina al empezar (las cetonas ya están altas), el ejercicio no baja la glucosa: la sube un poco, y la grasa se rompe más. Es la otra cara del caso 48 y la razón de no empezar con cetonas. En el simulador las cetonas no se mueven durante la sesión; en las personas suben después.',
    fuentes: [
      { pmid: '1133176', frase: 'exercise in diabetic patients with mild ketosis is associated with a rise in blood glucose and FFA levels as well as augmented splanchnic production and peripheral uptake of ketone bodies.' },
      { pmid: '6938114', frase: 'The accelerated rate of ketogenesis seen during exercise continues unabated in diabetics but not in healthy subjects during the post-exercise recovery period, thereby contributing to the development of post-exercise ketosis.' },
      { pmid: '6715541', frase: 'Despite the increase in ketogenesis during exercise, a rise in arterial ketone acid levels was not observed in the diabetics until postexercise recovery, during which sustained increments to values of 1.8-1.9 mmol/l and sustained increases in splanchnic ketone production were observed at 30-60 min.' },
    ],
  },
  {
    id: 53, nombre: 'La sulfonilurea en la sesión', causas: { ...T2 }, farmacos: { sulfonilurea: 1 }, ejercicio: { sesionAerobica: MODERADA }, momento: 'durante',
    esperado: [
      durante({ glucemia: '=', insulina: '↑', peptidoC: '↑' }, { avisoHipoglucemia: 'no', notaPrecaucion: false }),
      durante({ glucemia: '↓' }, { condicion: 'tipo 2 leve con enfermedad renal (53b), durante', ajustes: { resistenciaInsulina: 0.6, caidaFiltracion: 1 }, avisoHipoglucemia: 'hipoglucemia', notaPrecaucion: true }),
    ],
    nota: 'La sulfonilurea hace que la célula β siga soltando insulina: con la sesión baja algo, pero se queda alta, y la glucosa queda más baja que en el caso 47: de alta a normal. Con el riñón enfermo la sulfonilurea se acumula y la sesión llega a la hipoglucemia.',
    fuentes: [
      { pmid: '10526729', frase: 'Plasma insulin concentrations were always increased by glibenclamide, and they were lowered identically by exercise with and without glibenclamide.' },
      { pmid: '35747218', frase: 'Cardiac exercise classes resulted in significant reductions in CBG levels.' },
    ],
  },
  {
    id: 54, nombre: 'La metformina no da hipoglucemia en la sesión', causas: { ...T2 }, farmacos: { metformina: 1 }, ejercicio: { sesionAerobica: MODERADA }, momento: 'durante',
    esperado: [
      durante({ glucemia: '=' }, { avisoHipoglucemia: 'no', avisoNoEmpezar: 'no', notaPrecaucion: false }),
      durante({ glucemia: '=' }, { condicion: 'tipo 2 leve con metformina, GLP-1 e iSGLT2 (54b), durante', ajustes: { resistenciaInsulina: 0.6, glp1: 1, isglt2: 1 }, avisoHipoglucemia: 'no' }),
    ],
    nota: 'Sin insulina ni sulfonilurea la sesión baja la glucosa y no llega a la hipoglucemia: la célula β frena su insulina como en el sano. Con varios fármacos a la vez y esfuerzos más intensos, el simulador la exagera.',
    fuentes: [
      { pmid: '21115758', frase: 'Persons with type 2 diabetes not using insulin or insulin secretagogues are unlikely to experience hypoglycemia related to PA.' },
    ],
  },
  {
    id: 55, nombre: 'Andar después de comer', causas: { ...T2, comida: 1 }, ejercicio: { sesionAerobica: MODERADA }, momento: 'durante',
    esperado: [
      durante({ glucemia: '↑↑' }, { avisoHipoglucemia: 'no' }),
      durante({ glucemia: S }, { condicion: 'el sano (55b), durante', ajustes: { resistenciaInsulina: 0, deficitInsulina: 0 } }),
    ],
    nota: 'La tipo 2 después de una comida grande: andar a buen paso baja el pico de la glucosa. No lo hace desaparecer, pero el músculo se lleva una parte de la comida.',
    fuentes: [
      { pmid: '27747394', frase: 'The iAUC was significantly lower when participants walked after meals compared with on a single daily occasion (ratio of geometric means 0.88, 95% CI 0.78, 0.99).' },
    ],
  },
  {
    id: 56, nombre: 'La tipo 1 con su basal en ayunas: cetonas sin glucosa alta', causas: { ...T1, ayuno: 1 }, farmacos: { insulinaBasal: DOSIS_BASAL_T1 }, ejercicio: { sesionAerobica: MODERADA }, momento: 'durante',
    esperado: [
      reposo({ glucemia: '=', cetonas: '↑' }),
      durante({}, { avisoNoEmpezar: 'cetonas', notaPrecaucion: false }),
    ],
    topes: { glucogeno: 'Días de ayuno dejan el glucógeno del hígado vacío (como en el caso 23): es el ayuno, no la sesión' },
    nota: 'Tras un ayuno largo, la tipo 1 con su insulina tiene cetonas altas aunque la glucosa sea normal: con cetonas no se entrena, esté como esté la glucosa. En el simulador las cetonas del ayuno frenan además la captación del músculo como si faltara insulina: es un límite.',
    fuentes: [
      { pmid: '36537529', frase: 'Ketonemia ≥1.5 mmol/L is an absolute contraindication to initiation and continuation of physical exercise.' },
    ],
  },
  {
    id: 57, nombre: 'El entrenamiento en la tipo 2', causas: { ...T2 }, ejercicio: { entrenoAerobico: ENTRENADO },
    esperado: [reposo({ glucemia: '↑' }, { condicion: 'estado estable', ajustes: {} })],
    nota: 'Tras semanas de entrenamiento el músculo responde mejor a la insulina: la glucosa y la HbA1c de la tipo 2 bajan con algo menos de insulina.',
    fuentes: [
      { pmid: '21540423', frase: 'Structured exercise durations of more than 150 minutes per week were associated with HbA(1c) reductions of 0.89%, while structured exercise durations of 150 minutes or less per week were associated with HbA(1C) reductions of 0.36%.' },
    ],
  },
  {
    id: 58, nombre: 'El entrenamiento en la tipo 1 con la misma insulina', causas: { ...T1 }, farmacos: { insulinaBasal: DOSIS_BASAL_T1 }, ejercicio: { entrenoAerobico: ENTRENADO, sesionAerobica: MODERADA }, momento: 'durante',
    esperado: [
      reposo({ glucemia: '=' }),
      durante({ glucemia: '↓' }, { avisoHipoglucemia: 'hipoglucemia', notaPrecaucion: true }),
    ],
    nota: 'Entrenada, la misma insulina basal le sobra: en reposo está más baja que en el caso 48 y en la sesión baja más. Quien se pone insulina y empieza a entrenar suele necesitar menos.',
    fuentes: [
      { pmid: '371613', frase: "Physical training increases the tissues' sensitivity towards (endogenous) insulin." },
    ],
  },
  {
    id: 59, nombre: 'Días de enfermedad: no es día de ejercicio', causas: { ...T1, estresAgudo: 0.7 }, farmacos: { insulinaBasal: DOSIS_BASAL_T1 }, ejercicio: { sesionAerobica: MODERADA }, momento: 'durante',
    esperado: [
      reposo({ glucemia: '↑', cetonas: '↑' }),
      durante({ glucemia: '↑' }, { avisoNoEmpezar: 'cetonasGlucosaAlta', avisoCetonas: 'no' }),
    ],
    nota: 'Con una infección, la misma insulina no basta: glucosa alta y cetonas. Con la sesión la glucosa no baja. No es día de ejercicio. El estrés va en estado estable: la HbA1c es la de una infección que durara meses (límite).',
    fuentes: [
      { pmid: '36537529', frase: 'They may precipitate hyperglycemia in persons with diabetes because they tend to increase catecholamine and cortisol responses.' },
    ],
  },
  {
    id: 60, nombre: 'El sano en ayunas', causas: { ayuno: 1 }, ejercicio: { sesionAerobica: MODERADA }, momento: 'durante',
    esperado: [durante({ glucemia: '=' }, { avisoNoEmpezar: 'no', avisoHipoglucemia: 'no' })],
    topes: { glucogeno: 'Días de ayuno dejan el glucógeno del hígado vacío: es el ayuno, no la sesión' },
    nota: 'Las cetonas del ayuno no son una cetosis por falta de insulina: sin diabetes no hay aviso, y la glucosa no se mueve con la sesión.',
    fuentes: [
      { pmid: '2656155', frase: 'In the overnight-fasted state, a prolonged exercise (2 h) performed at moderate intensity (50% VO2 max) stimulates the capacity of muscle to extract ketones from blood as evidenced by a stimulation of the metabolic clearance rate.' },
    ],
  },
];

const de = (caso: number, expectativa = 0): Situacion => ({ caso, expectativa });
const partidaDe = (caso: number, expectativa = 0): Situacion => ({ caso, expectativa, partidaDe: true });
const sinSesionDe = (caso: number, expectativa = 0): Situacion => ({ caso, expectativa, sinSesionDe: true });
const C = (caso: number, texto: string, a: Situacion, b: Situacion, nodo: string, tipo: Comparacion['tipo'], dif: number, extra: Partial<Comparacion> = {}): Comparacion =>
  ({ caso, texto, a, b, nodo, tipo, dif, ...extra });
const CASO_7 = { entradas: { ...T2 }, escala: 'estable' as const, nombre: 'caso 7' };

export const comparacionesEjercicio: Comparacion[] = [
  C(47, 'Durante: glucemia al menos 0,1 más baja que antes', de(47, 1), partidaDe(47, 1), 'glucemia', 'menor', 0.1),
  C(47, 'Al terminar: glucemia al menos 0,08 más baja que antes', de(47, 2), partidaDe(47, 2), 'glucemia', 'menor', 0.08),
  C(48, 'Durante: glucemia al menos 0,15 más baja que en el sano (caso 45)', de(48, 1), de(45), 'glucemia', 'menor', 0.15),
  C(48, 'La insulina no baja como la del sano (al menos 0,2 menos bajada)', de(48, 1), de(45), 'insulina', 'mayor', 0.2, { subida: true }),
  C(48, 'Al terminar: glucemia al menos 0,15 más baja que antes (X9)', de(48, 2), partidaDe(48, 2), 'glucemia', 'menor', 0.15),
  C(48, '48c: durante, más baja que el 48', de(48, 4), de(48, 1), 'glucemia', 'menor', 0.03),
  C(48, '48c: al terminar, más baja que el 48', de(48, 5), de(48, 2), 'glucemia', 'menor', 0.03),
  C(49, 'Durante: al menos 0,1 más baja que lo mismo sin la sesión (X4)', de(49), sinSesionDe(49), 'glucemia', 'menor', 0.1),
  C(49, 'La corrección ha hecho su trabajo: antes de empezar, al menos 0,15 más baja que sin ella (el reposo)', sinSesionDe(49), partidaDe(49), 'glucemia', 'menor', 0.15),
  C(50, '50a: durante, al menos 0,1 más baja que lo mismo sin la sesión', de(50, 0), sinSesionDe(50, 0), 'glucemia', 'menor', 0.1),
  C(50, '50b: durante, al menos 0,2 más alta que el 50a', de(50, 2), de(50, 0), 'glucemia', 'mayor', 0.2),
  C(51, 'Durante: al menos 0,15 más baja que antes de empezar (la sesión gasta los hidratos)', de(51), sinSesionDe(51), 'glucemia', 'menor', 0.15),
  C(51, 'Durante: al menos 0,2 más alta que el caso 48', de(51), de(48, 1), 'glucemia', 'mayor', 0.2),
  C(52, 'Durante: la glucemia sube al menos 0,03 desde antes (C41)', de(52, 1), partidaDe(52, 1), 'glucemia', 'mayor', 0.03),
  C(52, 'Frente al 48: el 48 baja la glucosa al menos 0,2 en la misma sesión', de(48, 1), partidaDe(48, 1), 'glucemia', 'menor', 0.2),
  C(52, 'Lipólisis al menos 0,1 más alta que antes', de(52, 1), partidaDe(52, 1), 'lipolisis', 'mayor', 0.1),
  C(53, 'Durante: la insulina sigue al menos 0,3 más alta que en el caso 47 (X19)', de(53, 0), de(47, 1), 'insulina', 'mayor', 0.3),
  C(53, 'Durante: glucemia más baja que en el caso 47', de(53, 0), de(47, 1), 'glucemia', 'menor', 0.1),
  C(54, 'Durante: glucemia al menos 0,1 más baja que antes', de(54, 0), partidaDe(54, 0), 'glucemia', 'menor', 0.1),
  C(55, 'Durante: glucemia al menos 0,05 más baja que lo mismo sin la sesión (X4)', de(55, 0), sinSesionDe(55, 0), 'glucemia', 'menor', 0.05),
  C(55, '55b: el sano, no más alta que lo mismo sin la sesión', de(55, 1), sinSesionDe(55, 1), 'glucemia', 'noMayor', 0),
  C(56, 'Durante: glucemia más baja que antes', de(56, 1), partidaDe(56, 1), 'glucemia', 'menor', 0.015),
  C(57, 'Glucemia al menos 0,05 más baja que en el caso 7', de(57), CASO_7, 'glucemia', 'menor', 0.05),
  C(57, 'HbA1c al menos 0,05 más baja que en el caso 7', de(57), CASO_7, 'hba1c', 'menor', 0.05),
  C(57, 'Insulina no más alta que en el caso 7', de(57), CASO_7, 'insulina', 'noMayor', 0),
  C(58, 'Antes: glucemia al menos 0,1 más baja que la del caso 48 sin entrenar', de(58, 0), de(48, 0), 'glucemia', 'menor', 0.1),
  C(58, 'Durante: glucemia al menos 0,05 más baja que en el caso 48', de(58, 1), de(48, 1), 'glucemia', 'menor', 0.05),
  C(59, 'Durante: la glucemia no baja (±0,05)', de(59, 1), partidaDe(59, 1), 'glucemia', 'noMenor', 0.05),
];

/** Límites con número de los casos de ejercicio (X8, X9, X17, X18, X22). `sinSesion`: el de justo antes de empezar. */
export interface LimiteEjercicio {
  caso: number;
  expectativa?: number;
  sinSesion?: true;
  texto: string;
  nodo: string;
  menor?: number;
  mayor?: number;
}

export const limitesEjercicio: LimiteEjercicio[] = [
  { caso: 46, texto: 'X8: bicarbonato de la sesión vigorosa entre −0,30 y −0,15', nodo: 'bicarbonato', menor: -0.15, mayor: -0.3 },
  { caso: 46, expectativa: 1, texto: 'X9 (a): al terminar la vigorosa, glucemia ≥ −0,12', nodo: 'glucemia', mayor: -0.12 },
  { caso: 49, sinSesion: true, texto: 'X18: antes de empezar, glucemia normal (> −0,15)', nodo: 'glucemia', mayor: -0.15 },
  { caso: 50, sinSesion: true, texto: 'X17: 50a, antes de empezar, glucemia normal (> −0,15)', nodo: 'glucemia', mayor: -0.15 },
  { caso: 52, texto: 'X22: cetonas de reposo entre 0,25 y 0,32 (lejos del umbral de la acidosis, 0,35)', nodo: 'cetonas', mayor: 0.25, menor: 0.32 },
];
