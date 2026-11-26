import type { Caso, Expectativa } from '../../motor/tipos';

/**
 * Fase N7b: los casos de ejercicio 37–48 (docs/natremia/propuesta-n7.md, con
 * las celdas de la revisión de Fable 5.2, docs/natremia/revision-n7-fable.md,
 * apartado 5, S18–S22, aprobadas por Edu el 26 nov 2026). Todos en «horas» con
 * partida crónica: la persona en su estado habitual y, encima, el día de la
 * prueba (S3). Como siempre, las flechas comparan con la persona sana. Las
 * comparaciones entre casos, las «dos llaves» y la invariancia están en
 * tests/natremia-ejercicio.test.ts.
 *
 * - 37 sin calor (S18): con el 38 solo cambia la bebida.
 * - 46, 47 y 48 son los casos nuevos B, C y D de la revisión (S20); los casos
 *   46 y 47 del borrador (hipertónico a dosis plena y sudor salado) quedan
 *   fuera (S21).
 *
 * Revisión de la calibración (docs/natremia/revision-n7b-fable.md, K1–K11,
 * opciones principales, N7b'): nombre del caso 39 (K2), renina del 40 «↑ o ↑↑»
 * (K5) y célula del 41 «= o ↓», como su natremia (K10).
 *
 * `avisoEjercicio`: aviso de hiponatremia del ejercicio (S15–S16). `aviso`: el
 * de corrección rápida de la N6.
 */

const horas = (valores: Expectativa['valores'], extra: Partial<Expectativa> = {}): Expectativa => ({ escala: 'horas', partida: 'cronica', valores, ...extra });

/** Maratón (rueda de la prueba en 0,6), en fresco. */
const MARATON = { pruebaResistencia: 0.6 };
const MARATON_DE_MAS = { ...MARATON, bebidaPrueba: 1 };

export const casosEjercicio: Caso[] = [
  {
    id: 37, nombre: 'Maratón en fresco bebiendo según la sed', causas: {}, ejercicio: MARATON,
    esperado: [horas(
      { natremia: '=', agua: ['=', '↓'], volCerebro: '=', adh: ['↑', '↑↑'], diuresis: ['↓', '↓↓'], creatinina: ['=', '↑'] },
      { avisoEjercicio: false, aviso: 'no' },
    )],
    // La osmolaridad urinaria no se comprueba: durante el esfuerzo no sube aunque la ADH esté alta (PMID 11560078).
    // (N7c: va como comentario y no como `nota`, que la interfaz enseña en «Qué mirar».)
    fuentes: [
      { pmid: '18349067', frase: 'Fluid homeostasis during exercise (356 +/- 4 min) was maintained with ad libitum fluid intakes.' },
      { pmid: '32097926', frase: 'Drinking according to the dictates of thirst is the most individualized strategy to prevent life-threatening dysnatremia during exercise, regardless of sport.' },
      { pmid: '34867470', frase: 'Drinking to the dictate of thirst seems an adequate approach to achieve this goal.' },
      { pmid: '34867470', frase: 'regardless of race duration slight decrease in body mass and a slight increase in serum sodium concentration should be targeted to complete the race' },
      { pmid: '16344476', frase: 'Eighty-nine percent of athletes completed these events either euhydrated (39%) or with weight loss (50%) and with normal (80%) or elevated (13%) serum [Na+].' },
      { pmid: '21823061', frase: 'Serum [Na+] increased by 1.6%; body mass decreased by 1.9 kg.' },
      { pmid: '11560078', frase: 'Although plasma vasopressin was elevated during the two dehydration procedures, urine osmolality did not change and, moreover, free water clearance increased during exercise (P < 0.05).' },
    ],
  },
  {
    id: 38, nombre: 'Maratón en fresco bebiendo de más', causas: {}, ejercicio: MARATON_DE_MAS,
    esperado: [horas(
      { natremia: '↓', agua: '↑', volCerebro: '↑', adh: ['=', '↑'], diuresis: ['=', '↓', '↓↓'], osmU: ['=', '↑'] },
      { avisoEjercicio: true, aviso: 'no' },
    )],
    // La ADH sale «= o ↑», pero no está frenada con la osmolaridad baja (en el caso 39 está «↓»): es
    // inadecuadamente normal, como la orina del caso 26. K7: los textos no citan su signo.
    fuentes: [
      { pmid: '16344476', frase: 'Thus, EAH occurs in athletes who (i) drink to excess during exercise, (ii) retain excess fluid because of inadequate suppression of antidiuretic hormone secretion, and (iii) osmotically inactivate circulating Na+ or fail to mobilize osmotically inactive sodium from internal stores.' },
      { pmid: '18349067', frase: 'Therefore, an inability to maximally suppress (AVP)(P) during exercise as a result of nonosmotic stimulation of AVP secretion may contribute to the pathogenesis of exercise-associated hyponatremia if voluntary fluid intake were to exceed fluid output.' },
      { pmid: '17466660', frase: 'Two marathon runners with fatal cerebral edema additionally showed less than maximally dilute urines (>100 mmol/kg/H2O) and urine [Na+] greater than 25 mEq/L.' },
      { pmid: '17466660', frase: 'measurable plasma levels of arginine vasopressin (>0.5 pg/mL) in 43% of cases' },
      { pmid: '21346332', frase: 'No study found that drinking more than ad libitum during exercise produced any biological advantage, but it could cause exercise-associated hyponatremia.' },
    ],
  },
  {
    id: 39, nombre: 'Control: el mismo hábito de bebida, un día sin prueba', causas: {}, ejercicio: { bebidaPrueba: 1 },
    esperado: [horas({ natremia: '=', agua: ['=', '↑'], volCerebro: '=', adh: '↓', diuresis: '↑', osmU: '↓' }, { avisoEjercicio: false })],
    // K2 (docs/natremia/revision-n7b-fable.md): no es «la misma bebida». Con la
    // prueba, el mismo hábito suma más agua porque dura horas (259): el caso 38
    // bebe unas 2,2 veces lo de este caso.
    // Límite del modelo (K2): en reposo aguanta la rueda a tope, no el agua total de una maratón bebiendo
    // de más (con esa agua en reposo la natremia también baja, −0,19). Lo dicen su «Qué mirar» y la ficha
    // de la bebida.
    fuentes: [
      { pmid: '16344476', frase: 'Of 231 (11%) athletes who gained weight during exercise, 70% were normonatremic or hypernatremic' },
    ],
  },
  {
    id: 40, nombre: 'Calor sin beber', causas: {}, ejercicio: { ...MARATON, calor: 1, bebidaPrueba: -1 },
    esperado: [horas(
      {
        natremia: '↑', agua: '↓', volCerebro: '↓', sodio: ['=', '↓'], vec: '↓', vce: '↓', adh: '↑↑', sed: '↑↑',
        diuresis: '↓↓', osmU: '↑↑', creatinina: ['=', '↑'], renina: ['↑', '↑↑'],
      },
      { avisoEjercicio: false, aviso: 'no' },
    )],
    fuentes: [
      { pmid: '28781178', frase: 'The incidence of EAH in multistage ultramarathons was similar to marathons and single-stage ultramarathons, but the cumulative incidence of hypernatremia was 3 times greater than that of EAH.' },
      { pmid: '32097177', frase: 'Longer training distances, lower body mass, and avoidance of overhydration were shown to be the most important factors to prevent EAH and avoidance of dehydration to prevent hypernatremia.' },
    ],
  },
  {
    id: 41, nombre: 'Calor bebiendo según la sed', causas: {}, ejercicio: { ...MARATON, calor: 1 },
    esperado: [horas({ natremia: ['=', '↑'], agua: '↓', volCerebro: ['=', '↓'], sed: '↑↑', sodio: ['=', '↓'], creatinina: ['=', '↑'] }, { avisoEjercicio: false })],
  },
  {
    id: 42, nombre: 'Mayor en calor bebiendo según la sed', causas: { edad: 1 }, ejercicio: { ...MARATON, calor: 1 },
    esperado: [horas({ natremia: '↑', agua: '↓', volCerebro: '↓' }, { avisoEjercicio: false })],
  },
  {
    id: 43, nombre: 'Control: prueba corta en fresco bebiendo según la sed', causas: {}, ejercicio: { pruebaResistencia: 0.3 },
    esperado: [horas({ natremia: '=', agua: '=', volCerebro: '=', adh: '=', diuresis: '=' }, { avisoEjercicio: false })],
  },
  {
    id: 44, nombre: 'Hiponatremia del ejercicio con salino 0,9 %', causas: {}, ejercicio: MARATON_DE_MAS, farmacos: { salinoIsotonico: 1 },
    esperado: [horas({ natremia: '↓', agua: '↑↑', volCerebro: '↑', vec: '↑↑', sodioU: '↑↑' }, { avisoEjercicio: true, aviso: 'no' })],
    fuentes: [
      { pmid: '17466660', frase: 'Cases of EAH fulfill the essential diagnostic criteria for the syndrome of inappropriate antidiuretic hormone secretion (SIADH).' },
      { pmid: '16180947', frase: 'Administration of either a sports drink or normal (0.9%) saline increases fluid overload.' },
    ],
  },
  {
    id: 45, nombre: 'Hiponatremia del ejercicio con salino hipertónico a dosis baja', causas: {}, ejercicio: MARATON_DE_MAS, farmacos: { salinoHipertonico: 0.3 },
    esperado: [horas({ natremia: ['=', '↓'], agua: '↑', volCerebro: ['=', '↑'] }, { aviso: 'no' })],
    fuentes: [
      { pmid: '17466660', frase: 'which resulted in rapid clinical improvement without adverse effects' },
      { pmid: '32097926', frase: 'Severe EAH (with encephalopathy) is a life-threatening emergency and should be urgently treated with intravenous 100 mL boluses of 3% saline until the resolution of encephalopathy symptoms.' },
    ],
  },
  {
    id: 46, nombre: 'Maratón en fresco sin beber', causas: {}, ejercicio: { ...MARATON, bebidaPrueba: -1 },
    esperado: [horas({ agua: '↓', natremia: ['=', '↑'], sed: ['↑', '↑↑'] }, { avisoEjercicio: false })],
  },
  {
    id: 47, nombre: 'Ultra en fresco bebiendo de más', causas: {}, ejercicio: { pruebaResistencia: 1, bebidaPrueba: 1 },
    esperado: [horas({ natremia: '↓' }, { avisoEjercicio: true })],
    fuentes: [
      { pmid: '15829535', frase: 'Thirteen percent had hyponatremia (a serum sodium concentration of 135 mmol per liter or less); 0.6 percent had critical hyponatremia (120 mmol per liter or less).' },
    ],
  },
  {
    id: 48, nombre: 'Hiponatremia del ejercicio con restricción hídrica', causas: {}, ejercicio: MARATON_DE_MAS, farmacos: { restriccionHidrica: 1 },
    esperado: [horas({ natremia: '=' }, { avisoEjercicio: false })],
  },
];
