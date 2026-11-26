import type { Caso, Expectativa } from '../../motor/tipos';

/**
 * Fase N6b: los casos de tratamiento 15–36 (docs/natremia/propuesta-n6.md, con
 * las celdas de la revisión de Fable 5.2, docs/natremia/revision-n6-fable.md,
 * apartado 5, R16–R19, aprobadas por Edu el 25 nov 2026). Como siempre, las
 * flechas comparan con la persona sana. En «horas» la partida es crónica salvo
 * que se diga; las comparaciones con la partida, con «las mismas horas sin
 * tratar» (partida aguda, R3) o con otro caso están en tests/natremia-tratamientos.test.ts.
 *
 * `aviso` es el aviso de corrección rápida (R12): «riesgo», «precaucion» o «no».
 * Los casos 20 y 22 no lo exigen (R17): lo decide la calibración.
 */

const horas = (valores: Expectativa['valores'], extra: Partial<Expectativa> = {}): Expectativa => ({ escala: 'horas', partida: 'cronica', valores, ...extra });
const estable = (valores: Expectativa['valores']): Expectativa => ({ escala: 'estable', valores });

export const casosTratamiento: Caso[] = [
  {
    id: 15, nombre: 'SIADH con restricción hídrica', causas: { adhAutonoma: 1 }, farmacos: { restriccionHidrica: 1 },
    esperado: [estable({ natremia: '↓', volCerebro: '=', diuresis: ['↓', '↓↓'], osmU: ['↑', '↑↑'] })],
    nota: 'Beber menos mejora el SIADH, pero despacio y no del todo: la natremia sube de «↓↓» a «↓» en estado estable y apenas se mueve en horas.',
  },
  {
    id: 16, nombre: 'SIADH crónico con salino hipertónico a dosis plena', causas: { adhAutonoma: 1 }, farmacos: { salinoHipertonico: 1 },
    esperado: [horas({ natremia: ['↓', '='], volCerebro: '↓', osmolitos: '↓↓' }, { aviso: 'riesgo' })],
    fuentes: [
      { pmid: '8096428', frase: 'In contrast, organic osmolyte reaccumulation occurs more slowly, requiring 5 or more days for a return to normal control brain contents in most cases.' },
      { pmid: '2056123', frase: 'Reaccumulation of most organic osmolytes except glycerophosphorylcholine is delayed during the correction of hyponatremia and is independent of the correction rate of serum sodium.' },
    ],
  },
  {
    id: 17, nombre: 'SIADH crónico con salino hipertónico a dosis baja', causas: { adhAutonoma: 1 }, farmacos: { salinoHipertonico: 0.3 },
    esperado: [horas({ natremia: '↓', volCerebro: '=' }, { aviso: 'no' })],
  },
  {
    id: 18, nombre: 'SIADH agudo con salino hipertónico a dosis plena', causas: { adhAutonoma: 1 }, farmacos: { salinoHipertonico: 1 },
    esperado: [horas({ natremia: ['↓', '='], volCerebro: ['=', '↑'], osmolitos: '=' }, { partida: 'aguda', aviso: 'no' })],
    fuentes: [{ pmid: '19769706', frase: 'Symptomatic acute hyponatraemia (< 48 h) is a medical emergency requiring rapid correction to prevent the worsening of brain oedema.' }],
  },
  {
    id: 19, nombre: 'SIADH con salino 0,9 %', causas: { adhAutonoma: 1 }, farmacos: { salinoIsotonico: 1 },
    esperado: [horas({ natremia: '↓↓', volCerebro: '↑', sodioU: '↑↑', osmU: '↑' }, { aviso: 'no' })],
    fuentes: [
      { pmid: '23229664', frase: 'Worsening of hyponatremia may result from parenteral isotonic fluid administration' },
      { pmid: '20935451', frase: 'Effective treatment of SIADH with water restriction, aquaretics, or hypertonic saline + loop diuretics, as opposed to worsening of hyponatremia during parenteral isotonic fluid administration, underscores the importance of an early accurate diagnosis and careful follow-up of these patients.' },
    ],
  },
  {
    id: 20, nombre: 'Vómitos con salino 0,9 %', causas: { perdidasDigestivas: 1 }, farmacos: { salinoIsotonico: 1 },
    esperado: [horas({ natremia: '↓', volCerebro: '=', vce: ['=', '↓'], adh: ['↓', '↓↓'], diuresis: ['↑', '↑↑'], osmU: ['↓', '↓↓'] })],
    fuentes: [
      { pmid: '17913972', frase: 'Unrecognized hypovolemia and other reversible causes of water retention pose a risk for inadvertent overcorrection.' },
      { pmid: '42812502', frase: 'saline infusion and water diuresis are 2 common factors underlying the overcorrection of hyponatremia' },
      // H10–H11: predictores de sobrecorrección (cohorte retrospectiva).
      { pmid: '41589540', frase: 'Independent predictors of overcorrection included younger age, lower admission sodium levels, and higher volumes of 0.9% NaCl administered in the emergency room' },
    ],
  },
  {
    id: 21, nombre: 'Vómitos con salino 0,9 % y desmopresina', causas: { perdidasDigestivas: 1 }, farmacos: { salinoIsotonico: 1, desmopresina: 1 },
    esperado: [horas({ natremia: ['↓', '↓↓'] }, { aviso: 'no' })],
    fuentes: [
      // H10–H11: si se ha pasado, volver a bajar la natremia.
      { pmid: '12861122', frase: 'When patients are overtreated, neurologic damage can be prevented by relowering the serum sodium (SNa) so that the daily increase in SNa remains below 10 mmol/L/24 hours.' },
      { pmid: '39009016', frase: 'In order to ensure optimal patient outcome, close monitoring and readiness for administration of either hypotonic fluids or desmopressin may be crucial in the decision-making process for specific treatment and eventual overcorrection consequences.' }],
  },
  {
    id: 22, nombre: 'SIADH con vaptán', causas: { adhAutonoma: 1 }, farmacos: { vaptan: 1 },
    esperado: [
      horas({ natremia: '↓', volCerebro: '=' }),
      estable({ natremia: '=', sed: '↑', diuresis: '↑', osmU: '↓' }),
    ],
    fuentes: [{ pmid: '17105757', frase: 'Side effects associated with tolvaptan included increased thirst, dry mouth, and increased urination.' }],
  },
  {
    id: 23, nombre: 'SIADH con urea', causas: { adhAutonoma: 1 }, farmacos: { urea: 1 },
    esperado: [
      horas({ natremia: ['↓↓', '↓'], volCerebro: '=', diuresis: '↑' }, { aviso: 'no' }),
      estable({ natremia: '↓', diuresis: ['↓', '='] }),
    ],
    fuentes: [{ pmid: '38652561', frase: 'After 12 hours, tolvaptan was associated with a significantly higher rate of serum sodium increase compared with urea (5.05 mEq/L vs 1.10 mEq/L; P = .001).' }],
  },
  {
    id: 24, nombre: 'Diabetes insípida central con desmopresina', causas: { adhAutonoma: -1 }, farmacos: { desmopresina: 1 },
    esperado: [estable({ natremia: '=', volCerebro: '=', diuresis: '=', osmU: '=', sed: '=', adh: '↓↓' })],
  },
  {
    id: 25, nombre: 'Diabetes insípida nefrogénica con desmopresina', causas: { diNefrogenica: 1 }, farmacos: { desmopresina: 1 },
    esperado: [estable({ natremia: ['=', '↑'], volCerebro: '=', diuresis: '↑↑' })],
  },
  {
    id: 26, nombre: 'Polidipsia con desmopresina', causas: { polidipsia: 1 }, farmacos: { desmopresina: 1 },
    // R16: en «días». No hay equilibrio real: es una intoxicación por agua.
    esperado: [{ escala: 'dias', valores: { natremia: '↓↓', volCerebro: '↑↑', diuresis: '=', osmU: '=' } }],
    nota: 'La diuresis y la osmolaridad urinaria salen «=», pero no son normales: con la natremia tan baja la orina debería salir abundante y muy diluida (caso 4). Son inadecuadamente normales.',
    fuentes: [{ pmid: '38693275', frase: 'The main adverse effect of desmopressin is dilutional hyponatraemia, which can be reduced by regularly performing the so-called desmopressin escape method.' }],
  },
  {
    id: 27, nombre: 'Tiazida en el mayor', causas: { edad: 1 }, farmacos: { tiazida: 1 },
    esperado: [
      estable({ natremia: ['=', '↓'], volCerebro: '=', sodioU: '=', osmU: '=', vec: '↓', potasio: '↓' }),
      { escala: 'dias', valores: { sodioU: '↑' } },
    ],
  },
  {
    id: 28, nombre: 'Tiazida con polidipsia', causas: { polidipsia: 0.5 }, farmacos: { tiazida: 1 },
    esperado: [estable({ natremia: ['↓', '↓↓'], volCerebro: ['=', '↑'], diuresis: '↑' })],
    fuentes: [{ pmid: '22099512', frase: 'Thiazides should be avoided in frail elderly patients with chronically high water intake or in others who depend on the excretion of maximally dilute urine to maintain fluid balance, such as patients with psychogenic polydipsia or heavy beer drinking.' }],
  },
  {
    id: 29, nombre: 'Diurético de asa', causas: {}, farmacos: { diureticoAsa: 1 },
    esperado: [estable({ natremia: '=', volCerebro: '=', vec: '↓', potasio: '↓', osmU: '↓', renina: '↑' })],
  },
  {
    id: 30, nombre: 'Insuficiencia cardíaca o cirrosis con diurético de asa', causas: { icCirrosis: 1 }, farmacos: { diureticoAsa: 1 },
    // R16: en estado estable el caso 7 está en el tope; en «horas» con partida aguda.
    esperado: [horas({ natremia: '↓' }, { partida: 'aguda', aviso: 'no' })],
  },
  {
    id: 31, nombre: 'Control: salino 0,9 % solo', causas: {}, farmacos: { salinoIsotonico: 1 },
    esperado: [horas({ natremia: '=', vec: ['↑', '↑↑'], sodioU: '↑↑' }, { aviso: 'no' })],
    fuentes: [{ pmid: '28806046', frase: 'Hypovolemic hyponatremia is managed by rehydration with isotonic saline.' }],
  },
  {
    id: 32, nombre: 'Control: salino hipertónico solo', causas: {}, farmacos: { salinoHipertonico: 1 },
    esperado: [horas({ natremia: '↑', volCerebro: '↓', sed: ['↑', '↑↑'], adh: '↑' }, { aviso: 'no' })],
  },
  {
    id: 33, nombre: 'Control: vaptán solo', causas: {}, farmacos: { vaptan: 1 },
    esperado: [estable({ natremia: ['=', '↑'], volCerebro: '=', sed: ['↑', '↑↑'], diuresis: ['↑', '↑↑'] })],
  },
  {
    id: 34, nombre: 'Control: desmopresina sola', causas: {}, farmacos: { desmopresina: 1 },
    esperado: [estable({ natremia: '↓', adh: '↓↓', sed: '↓' })],
  },
  {
    id: 35, nombre: 'Diurético de asa con polidipsia', causas: { polidipsia: 0.5 }, farmacos: { diureticoAsa: 1 },
    esperado: [estable({ natremia: ['=', '↓'] })],
    fuentes: [{ pmid: '40328519', frase: 'Several drugs that promote a negative water balance such as loop diuretics, lithium and of sodium-glucose cotransporter-2 inhibitors appear to decrease the risk for hyponatremia.' }],
  },
  {
    id: 36, nombre: 'Polidipsia crónica con salino hipertónico', causas: { polidipsia: 1 }, farmacos: { salinoHipertonico: 0.5 },
    esperado: [horas({ natremia: '=', volCerebro: '↓' }, { aviso: 'precaucion' })],
  },
];
