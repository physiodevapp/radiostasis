import type { Caso, Escala, Esperado, Expectativa, Partida } from '../../motor/tipos';
import type { Perfil } from './perfil';

/**
 * Fase IC6b: los casos de tratamiento 16–40 de la insuficiencia cardíaca
 * (docs/insuficiencia-cardiaca/propuesta-ic6.md, v0.2, «Casos de tratamiento»,
 * con las decisiones J1–J24 de docs/insuficiencia-cardiaca/revision-ic6-fable.md).
 * Como siempre, las flechas comparan con la persona sana. En estado estable
 * salvo que se diga; en «horas», la partida va escrita en cada expectativa.
 *
 * «Pilares» = ARNI, betabloqueante, antagonista de mineralocorticoides e iSGLT2
 * a dosis plena. Lo que la tabla dice «frente a» otro caso (o a «las mismas
 * horas sin tratar», o a la partida) está en `comparaciones`, abajo: lo
 * comprueban tests/insuficiencia-cardiaca-tratamientos.test.ts y la calibración.
 * Las celdas que no caben con ninguna intensidad van en `pendientes` (de la
 * expectativa) o en la comparación, con su motivo.
 */

const PILARES = { arni: 1, betabloqueante: 1, espironolactona: 1, isglt2: 1 };
/** Dosis del asa de los casos 17 y 19 (la fija la calibración; J20). */
export const DOSIS_ASA_CON_PILARES = 0.5;
/** Dosis del asa del caso 29 (la fija la calibración). */
export const DOSIS_ASA_DE_MAS = 1;
/** Dosis del asa del caso 31 (K8 de la revisión de la IC6b: a dosis plena, la angiotensina II remodela y seca de más). */
export const DOSIS_ASA_FE_CONSERVADA = 0.8;

const estable = (valores: Expectativa['valores'], extra: Partial<Expectativa> = {}): Expectativa => ({ escala: 'estable', valores, ...extra });
const horas = (partida: Partida, valores: Expectativa['valores'], extra: Partial<Expectativa> = {}): Expectativa => ({ escala: 'horas', partida, valores, ...extra });
const S: Esperado = ['=', '↑'];
const B: Esperado = ['=', '↓'];

export const casosTratamiento: Caso[] = [
  {
    id: 16, nombre: 'Los pilares compensan la FE reducida', causas: { danoMiocardio: 0.6 }, farmacos: { ...PILARES },
    esperado: [estable({ remodelado: S, presionLlenado: S, ntprobnp: '↑', contractilidad: '↓', potasio: S, pam: B })],
    nota: 'El mismo corazón del caso 38, con los cuatro pilares: el sodio deja de acumularse, el remodelado y la congestión bajan y la contractilidad mejora algo. No curan el daño: frenan la compensación que daña.',
    fuentes: [
      { pmid: '25176015', frase: 'LCZ696 was superior to enalapril in reducing the risks of death and of hospitalization for heart failure.' },
      { pmid: '10471456', frase: 'Blockade of aldosterone receptors by spironolactone, in addition to standard therapy, substantially reduces the risk of both morbidity and death among patients with severe heart failure.' },
      { pmid: '31535829', frase: 'Among patients with heart failure and a reduced ejection fraction, the risk of worsening heart failure or death from cardiovascular causes was lower among those who received dapagliflozin than among those who received placebo, regardless of the presence or absence of diabetes.' },
      { pmid: '6326629', frase: 'These findings support experimental evidence that the renin-angiotensin system is important in the pathogenesis of hyponatremia in patients with severe heart failure treated with diuretics.' },
    ],
  },
  {
    id: 17, nombre: 'Pilares y asa de más', causas: { danoMiocardio: 0.6 }, farmacos: { ...PILARES, diureticoAsa: DOSIS_ASA_CON_PILARES },
    esperado: [estable({ presionLlenado: '=' })],
    nota: 'Con los pilares el riñón ya no retiene para compensar: el diurético que hacía falta antes ahora seca de más y baja el gasto. Al entrar los pilares, el diurético se baja.',
    fuentes: [
      { pmid: '30600580', frase: 'The goal of therapy in those patients is the relief of congestion through achieving a state of euvolaemia, mainly through the use of diuretic therapy.' },
      { pmid: '22336795', frase: 'Diuretics are regarded as the first-line treatment for patients with congestive heart failure since they provide symptomatic relief.' },
    ],
  },
  {
    id: 18, nombre: 'Con el daño a tope, los pilares no bastan', causas: { danoMiocardio: 1 }, farmacos: { ...PILARES },
    esperado: [estable({ presionLlenado: '↑↑', ntprobnp: '↑↑', remodelado: '↑', contractilidad: '↓↓' })],
    nota: 'Con tanto daño, los pilares frenan el remodelado, pero el corazón sigue congestionado: hace falta además quitar líquido (caso 19).',
    fuentes: [
      { pmid: '6372563', frase: 'Treatment with furosemide is necessary to promote natriuresis and correction of hyponatremia in patients with severe heart failure treated with captopril; the renal vascular action of captopril enhances the effectiveness of furosemide.' },
    ],
  },
  {
    id: 19, nombre: '… y con el asa, sí', causas: { danoMiocardio: 1 }, farmacos: { ...PILARES, diureticoAsa: DOSIS_ASA_CON_PILARES },
    esperado: [estable({ presionLlenado: '↑', natremia: B })],
    nota: 'El mismo corazón del caso 18 con el diurético de asa: sale el líquido que sobraba y la presión de llenado baja, a costa de algo de gasto.',
    fuentes: [
      { pmid: '6372563', frase: 'Treatment with furosemide is necessary to promote natriuresis and correction of hyponatremia in patients with severe heart failure treated with captopril; the renal vascular action of captopril enhances the effectiveness of furosemide.' },
      { pmid: '6326629', frase: 'These findings support experimental evidence that the renin-angiotensin system is important in the pathogenesis of hyponatremia in patients with severe heart failure treated with diuretics.' },
    ],
  },
  {
    id: 20, nombre: 'Resistencia al diurético y bloqueo secuencial', causas: { danoMiocardio: 1 }, farmacos: { diureticoAsa: 1 },
    esperado: [
      estable({}, { condicion: 'Con el asa sola' }),
      estable({ natremia: ['↓', '↓↓'], potasio: '↓' }, { condicion: 'Con el asa y la tiazida', ajustes: { tiazida: 1 } }),
    ],
    nota: 'Con el daño a tope el asa sola no saca al sodio del tope: el túbulo distal recupera lo que el asa deja pasar. La tiazida bloquea ese tramo (bloqueo secuencial de la nefrona): el sodio sale, a costa de la natremia y del potasio.',
    topes: {
      sodio: 'Con el asa sola, el riñón del corazón descompensado sigue reteniendo: resistencia al diurético',
      agua: 'Con el sodio retenido y la ADH no osmótica, el agua sigue subiendo, como en el caso 3',
    },
    fuentes: [
      { pmid: '38934966', frase: 'Adding HCTZ to intravenous furosemide seems to be effective strategy for improving diuretic response in AHF without treatment effect modification according to baseline LVEF.' },
      { pmid: '29500794', frase: 'You need to treat patients, who are truly resistant to the loop diuretics, by administering the diuretics as intravenous bolus injection followed by continuous infusion, and/or by sequential nephron blockade by adding the thiazide diuretics.' },
    ],
  },
  {
    id: 21, nombre: 'Cada pilar, por separado', causas: { danoMiocardio: 0.6 }, farmacos: { ieca: 1 },
    esperado: [
      estable({}, { condicion: 'IECA' }),
      estable({}, { condicion: 'ARA-II', ajustes: { ieca: 0, ara2: 1 } }),
      estable({}, { condicion: 'ARNI', ajustes: { ieca: 0, arni: 1 } }),
      estable({}, { condicion: 'Betabloqueante', ajustes: { ieca: 0, betabloqueante: 1 } }),
      estable({}, { condicion: 'Antagonista de mineralocorticoides', ajustes: { ieca: 0, espironolactona: 1 } }),
      estable({}, { condicion: 'iSGLT2', ajustes: { ieca: 0, isglt2: 1 } }),
    ],
    nota: 'Cada pilar solo frena algo el remodelado y ninguno basta. En el simulador el que más hace solo es el betabloqueante, porque devuelve contractilidad. Los pilares se suman (caso 16).',
    topes: { sodio: 'Con el iSGLT2 solo (o el antagonista, según la calibración) el corazón del caso 38 no sale del tope: un pilar solo no basta' },
  },
  {
    id: 22, nombre: 'ARNI frente a IECA: la trampa del BNP', causas: { danoMiocardio: 0.6 }, farmacos: { ...PILARES },
    esperado: [
      estable({}, { condicion: 'Con el ARNI' }),
      estable({}, { condicion: 'Con el IECA en vez del ARNI', ajustes: { arni: 0, ieca: 1 } }),
      estable({ ntprobnp: '=' }, { condicion: 'Sano con el ARNI', ajustes: { danoMiocardio: 0, betabloqueante: 0, espironolactona: 0, isglt2: 0 } }),
    ],
    nota: 'Con el ARNI el BNP sube por el fármaco (la neprilisina lo degradaba) y el NT-proBNP, que no es su sustrato, sigue a la congestión. Si el BNP sube con el ARNI, no quiere decir que la insuficiencia empeore.',
    fuentes: [
      { pmid: '30846338', frase: 'Natriuretic peptides are substrates of neprilysin; hence, B-type natriuretic peptide (BNP) concentrations rise with neprilysin inhibition.' },
      { pmid: '25403646', frase: 'LCZ696 led to an early and sustained reduction in biomarkers of myocardial wall stress and injury (N-terminal pro-B-type natriuretic peptide and troponin) versus enalapril.' },
    ],
  },
  {
    id: 23, nombre: 'El betabloqueante, en minutos', causas: { danoMiocardio: 1 }, farmacos: { betabloqueante: 1 },
    esperado: [{ escala: 'minutos', valores: { contractilidad: '↓↓', fc: '=' } }],
    nota: 'Recién empezado, el betabloqueante quita al corazón dañado el empuje del simpático: la frecuencia baja y el gasto cae más que sin él.',
    fuentes: [
      { pmid: '7897129', frase: 'Patients treated with metoprolol had an initial decline (day 1 vs. day 0) in ventricular function (increase in end-systolic volume and decrease in ejection fraction).' },
    ],
  },
  {
    id: 24, nombre: '… y en estado estable', causas: { danoMiocardio: 0.6 }, farmacos: { betabloqueante: 1 },
    esperado: [estable({})],
    nota: 'Mantenido durante meses, el betabloqueante frena el remodelado y devuelve parte de la contractilidad perdida: el corazón sale del tope sin perder gasto.',
    fuentes: [
      { pmid: '7897129', frase: 'Patients with heart failure treated with metoprolol do not demonstrate an improvement in systolic performance until after 1 month of therapy and may have a mild reduction in function initially.' },
      { pmid: '10023943', frase: 'Beta-blocker therapy had benefits for survival in stable heart-failure patients.' },
      { pmid: '10376614', frase: 'Metoprolol CR/XL once daily in addition to optimum standard therapy improved survival.' },
    ],
  },
  {
    id: 25, nombre: 'El betabloqueante empezado en la descompensación', causas: { danoMiocardio: 1 }, farmacos: { betabloqueante: 1 },
    esperado: [horas('aguda', {})],
    nota: 'En las horas de una descompensación, el betabloqueante que se empieza resta gasto y no tiene tiempo de hacer nada bueno: no se empieza ahí. El que ya se tomaba, si el paciente lo tolera, no se retira.',
    fuentes: [
      { pmid: '41282304', frase: 'Nevertheless, HF guidelines clearly state that β-blockers should be used with caution during the acute decompensation phase to avoid the negative inotropic effect that may exacerbate the condition.' },
      { pmid: '10023943', frase: 'Results should not, however, be extrapolated to patients with severe class IV symptoms and recent instability because safety and efficacy has not been established in these patients.' },
      { pmid: '26251094', frase: 'These data suggest beta-blockers should be continued in ADHF patients if their clinical picture allows.' },
    ],
  },
  {
    id: 26, nombre: 'Los pilares no actúan en horas', causas: { danoMiocardio: 1 }, farmacos: { ...PILARES },
    esperado: [horas('cronica', {})],
    nota: 'Lo que hacen los pilares es de meses: en horas el remodelado, la contractilidad y la congestión siguen como estaban, y el betabloqueante recién puesto resta gasto.',
    topes: {
      sodio: 'La partida es el corazón descompensado del caso 3, en el tope del sodio: en horas no sale de ahí',
      agua: 'La partida es el corazón descompensado del caso 3, también en el tope del agua',
    },
  },
  {
    id: 27, nombre: 'Asa intravenosa', causas: { danoMiocardio: 1 }, farmacos: { asaIntravenosa: 1 },
    esperado: [horas('aguda', { diuresis: '↑', potasio: '↓' })],
    nota: 'En la descompensación reciente, la furosemida por vena saca en horas sodio y agua: baja el volumen y la presión de llenado. El ventrículo es el mismo: sigue húmedo, menos.',
    fuentes: [
      { pmid: '2860833', frase: 'During the next 3.5 hours the patients had diuresis (2085 +/- 1035 mL) and the expected fall in filling pressure (28 +/- 7 to 22 +/- 10 mm Hg, p less than 0.01).' },
      { pmid: '30600580', frase: 'The goal of therapy in those patients is the relief of congestion through achieving a state of euvolaemia, mainly through the use of diuretic therapy.' },
    ],
  },
  {
    id: 28, nombre: 'Asa y nitroglicerina', causas: { danoMiocardio: 1 }, farmacos: { asaIntravenosa: 1, nitroglicerina: 1 },
    esperado: [horas('aguda', { presionLlenado: '↑', pam: '=' })],
    nota: 'La nitroglicerina dilata las venas: baja la precarga y, con ella, la presión de llenado, mucho más deprisa que el diurético. La presión arterial se sostiene.',
    fuentes: [
      { pmid: '99030', frase: 'Thus, vasodilators increase cardiac output (CO) by diminishing peripheral vascular resistance (PVR) and/or decrease increased left ventricular end-diastolic pressure (LVEDP) (ventricular preload) by diminishing venous tone.' },
      { pmid: '27226353', frase: 'Intravenous nitrates are widely used in the management of acute heart failure syndrome (AHFS) yet with lack of robust evidence to support their use.' },
    ],
  },
  {
    id: 29, nombre: 'Asa de más en la compensada', causas: { danoMiocardio: 0.4 }, farmacos: { diureticoAsa: DOSIS_ASA_DE_MAS },
    esperado: [estable({ presionLlenado: ['=', '↓', '↓↓'], gc: ['↓', '↓↓'] })],
    nota: 'Un corazón compensado que necesita su precarga: el diurético de más la quita y el gasto cae sin congestión. Es el perfil que faltaba, seco y frío.',
    fuentes: [
      { pmid: '22336795', frase: 'Diuretics are regarded as the first-line treatment for patients with congestive heart failure since they provide symptomatic relief.' },
    ],
  },
  {
    id: 30, nombre: 'La FE conservada con los pilares', causas: { edad: 1, hipertensionCronica: 0.6 }, farmacos: { ...PILARES },
    esperado: [estable({ remodelado: '=', presionLlenado: ['↑', '↑↑'], contractilidad: '=', fevi: '=' })],
    nota: 'El ventrículo rígido sale de la sobrecarga de presión y de la edad, no de las neurohormonas: los bloqueantes neurohormonales no lo cambian. Sigue húmedo.',
    fuentes: [
      { pmid: '13678871', frase: 'Candesartan has a moderate impact in preventing admissions for CHF among patients who have heart failure and LVEF higher than 40%.' },
      { pmid: '19001508', frase: 'Irbesartan did not improve the outcomes of patients with heart failure and a preserved left ventricular ejection fraction.' },
      { pmid: '24716680', frase: 'In patients with heart failure and a preserved ejection fraction, treatment with spironolactone did not significantly reduce the incidence of the primary composite outcome of death from cardiovascular causes, aborted cardiac arrest, or hospitalization for the management of heart failure.' },
      { pmid: '31475794', frase: 'Sacubitril-valsartan did not result in a significantly lower rate of total hospitalizations for heart failure and death from cardiovascular causes among patients with heart failure and an ejection fraction of 45% or higher.' },
    ],
  },
  {
    id: 31, nombre: 'La FE conservada con asa', causas: { edad: 1, hipertensionCronica: 0.6 }, farmacos: { diureticoAsa: DOSIS_ASA_FE_CONSERVADA },
    esperado: [estable({ gc: '↓', remodelado: '=', vec: '=' })],
    nota: 'Quitar volumen baja la presión de llenado del ventrículo rígido, pero el ventrículo depende de la precarga: el gasto baja. Con cuidado.',
  },
  {
    id: 32, nombre: 'La FE conservada con iSGLT2', causas: { edad: 1, hipertensionCronica: 0.6 }, farmacos: { isglt2: 1 },
    esperado: [estable({})],
    nota: 'En los ensayos el iSGLT2 reduce los ingresos también en la FE conservada. En el simulador hace poco: solo tiene una natriuresis pequeña y el freno del remodelado, y aquí no hay remodelado que frenar.',
    fuentes: [
      { pmid: '34449189', frase: 'Empagliflozin reduced the combined risk of cardiovascular death or hospitalization for heart failure in patients with heart failure and a preserved ejection fraction, regardless of the presence or absence of diabetes.' },
      { pmid: '36027570', frase: 'Dapagliflozin reduced the combined risk of worsening heart failure or cardiovascular death among patients with heart failure and a mildly reduced or preserved ejection fraction.' },
    ],
  },
  {
    id: 33, nombre: 'Hiperpotasemia', causas: { danoMiocardio: 0.4, caidaFiltracion: 1 }, farmacos: { ieca: 1, espironolactona: 1 },
    esperado: [
      estable({ potasio: '↑↑', creatinina: '↑↑' }, { condicion: 'Con el IECA y el antagonista' }),
      estable({ potasio: '↑' }, { condicion: 'Sin el antagonista', ajustes: { espironolactona: 0 } }),
    ],
    nota: 'El antagonista retiene potasio, y más con un riñón que filtra poco y un IECA: hay que medirlo. Límite del simulador: aquí lo suben el riñón y el antagonista; en la clínica el IECA también suma.',
    fuentes: [
      { pmid: '15295047', frase: 'However, life-threatening hyperkalemia can occur when these drugs are used together.' },
      { pmid: '24716680', frase: 'Treatment with spironolactone was associated with increased serum creatinine levels and a doubling of the rate of hyperkalemia (18.7%, vs. 9.1% in the placebo group) but reduced hypokalemia.' },
    ],
  },
  {
    id: 34, nombre: 'Taquimiocardiopatía con betabloqueante', causas: { fibrilacionAuricular: 1 }, farmacos: { betabloqueante: 1 },
    esperado: [estable({ fc: '↑', fevi: B })],
    nota: 'Controlar la frecuencia de la fibrilación devuelve al ventrículo parte de lo que la taquicardia mantenida le había quitado.',
    fuentes: [
      { pmid: '11975840', frase: 'A fast ventricular rate associated with atrial fibrillation may cause tachycardia-related cardiomyopathy.' },
      { pmid: '31456374', frase: 'Early recognition of T-CMP with appropriate treatment of the arrhythmia culprit will lead to the recovery of LV function.' },
    ],
  },
  {
    id: 35, nombre: 'La fibrilación que empieza', causas: { edad: 1, hipertensionCronica: 0.6, fibrilacionAuricular: 1 },
    esperado: [horas('cronica', { presionLlenado: '↑↑', gc: '↓' })],
    nota: 'El ventrículo rígido del caso 6 depende de la aurícula y de una diástole larga: la fibrilación rápida que empieza sube en horas la presión de llenado. En «Horas» la fibrilación es siempre la que empieza.',
    fuentes: [
      { pmid: '41282304', frase: 'Rapid atrial fibrillation (rapid AF) often induces or exacerbates acute heart failure (HF).' },
    ],
  },
  {
    id: 36, nombre: 'Control: sano con los pilares', causas: {}, farmacos: { ...PILARES },
    esperado: [estable({ vec: B, gc: B, potasio: S, contractilidad: B })],
    nota: 'Sin insuficiencia, los pilares quitan algo de volumen y suben algo el potasio; no mejoran a un corazón sano.',
  },
  {
    id: 37, nombre: 'Control: sano con asa', causas: {}, farmacos: { diureticoAsa: 1 },
    esperado: [estable({ vec: '↓', potasio: '↓', renina: '↑' })],
    nota: 'El diurético saca sodio y agua también al sano: baja el volumen, se pierde potasio y la renina sube para defender el volumen.',
  },
  {
    id: 38, nombre: 'El abandono', causas: { danoMiocardio: 0.6 },
    esperado: [estable({ remodelado: '↑', presionLlenado: '↑↑', ntprobnp: '↑↑' })],
    nota: 'El corazón del caso 16 sin los pilares: vuelve a acumular sodio, a remodelarse y a congestionarse. Dejar el tratamiento es una causa frecuente de ingreso.',
    topes: { sodio: 'Sin los pilares, el corazón del caso 16 no equilibra: vuelve el tope del sodio' },
    fuentes: [
      { pmid: '18443260', frase: 'Identifiable factors contributing to HF hospitalization were captured at admission and included ischemia, arrhythmia, nonadherence to diet or medications, pneumonia/respiratory process, hypertension, and worsening renal function.' },
    ],
  },
  {
    id: 39, nombre: 'Control: sano con nitroglicerina', causas: {}, farmacos: { nitroglicerina: 1 },
    esperado: [horas('aguda', { precarga: '↓', gc: '↓', presionLlenado: '=', pam: B })],
    nota: 'Sin congestión, la nitroglicerina vacía un ventrículo que no tenía de más: baja la precarga y, con ella, el gasto.',
  },
  {
    id: 40, nombre: 'El asa intravenosa desde el tope', causas: { danoMiocardio: 1 }, farmacos: { asaIntravenosa: 1 },
    esperado: [horas('cronica', { sodioU: '↑↑' })],
    nota: 'Desde el tope de la escala el simulador no distingue cuánto líquido sobra: el diurético saca sodio, pero la presión de llenado no se mueve. Por eso se enseña desde la descompensación reciente (caso 27).',
    topes: {
      sodio: 'Desde el tope el simulador no distingue cuánto líquido sobra: la partida es el corazón descompensado del caso 3',
      agua: 'La partida es el corazón descompensado del caso 3, también en el tope del agua',
    },
  },
];

/** Una situación que se compara: un caso en una de sus expectativas, o unas entradas en una escala. */
export type Situacion =
  | { caso: number; expectativa?: number; partidaDe?: false }
  /** La partida de una expectativa de «horas» del caso (sus causas, sin tratamientos); en la sesión de ejercicio, el reposo. */
  | { caso: number; expectativa?: number; partidaDe: true }
  /** Fase G7c (X4 de docs/glucemia/revision-g7-fable.md): en la sesión de un tema con `sesion.encima`, el paciente justo antes de empezar (reposo con lo de encima). */
  | { caso: number; expectativa?: number; sinSesionDe: true }
  | { entradas: Record<string, number>; escala: Escala; partida?: Partida; nombre: string };

/**
 * Comparación de la tabla. `a` frente a `b` en el nodo:
 * - `menor`: a más bajo que b en al menos `dif`;
 * - `mayor`: a más alto que b en al menos `dif`;
 * - `noMenor`: a no más bajo que b en más de `dif`;
 * - `noMayor`: a no más alto que b en más de `dif`;
 * - `igual`: a y b a menos de `dif`.
 */
export interface Comparacion {
  caso: number;
  texto: string;
  a: Situacion;
  b: Situacion;
  nodo: string;
  tipo: 'menor' | 'mayor' | 'noMenor' | 'noMayor' | 'igual';
  dif: number;
  /**
   * Fase IC7b: compara lo que sube cada situación desde su reposo (valor de la
   * sesión menos el del paciente antes de moverse), no el valor.
   */
  subida?: boolean;
  /** Lo que no cabe con ninguna intensidad, hasta que Edu decida (no cuenta como fallo). */
  pendiente?: string;
}

const de = (caso: number, expectativa = 0): Situacion => ({ caso, expectativa });
const partidaDe = (caso: number, expectativa = 0): Situacion => ({ caso, expectativa, partidaDe: true });
const sinTratar = (causas: Record<string, number>, escala: Escala, nombre: string, partida?: Partida): Situacion => ({ entradas: causas, escala, partida, nombre });
const C = (caso: number, texto: string, a: Situacion, b: Situacion, nodo: string, tipo: Comparacion['tipo'], dif: number, pendiente?: string): Comparacion =>
  ({ caso, texto, a, b, nodo, tipo, dif, ...(pendiente ? { pendiente } : {}) });

const DANO1_MINUTOS = sinTratar({ danoMiocardio: 1 }, 'minutos', 'caso 1 (daño 1, minutos)');
const DANO1_HORAS_AGUDA = sinTratar({ danoMiocardio: 1 }, 'horas', 'las mismas horas sin tratar', 'aguda');
const FIBRILACION = sinTratar({ fibrilacionAuricular: 1 }, 'estable', 'la fibrilación sin betabloqueante (caso 9)');
const CASO_3 = sinTratar({ danoMiocardio: 1 }, 'estable', 'caso 3');
const CASO_6 = sinTratar({ edad: 1, hipertensionCronica: 0.6 }, 'estable', 'caso 6');

export const comparaciones: Comparacion[] = [
  C(16, 'Remodelado al menos 0,15 menor que en el 38', de(16), de(38), 'remodelado', 'menor', 0.15),
  C(16, 'Natremia no más baja que en el 38 en más de 0,1 (J14)', de(16), de(38), 'natremia', 'noMenor', 0.1),
  C(16, 'Gasto no más bajo que en el 38 en más de 0,1 (J14)', de(16), de(38), 'gc', 'noMenor', 0.1),
  C(17, 'Presión de llenado al menos 0,1 más baja que en el 16', de(17), de(16), 'presionLlenado', 'menor', 0.1),
  C(17, 'Gasto al menos 0,05 más bajo que en el 16', de(17), de(16), 'gc', 'menor', 0.05),
  C(18, 'Natremia no más baja que la del 3 en más de 0,1 (J14)', de(18), CASO_3, 'natremia', 'noMenor', 0.1),
  C(19, 'Presión de llenado al menos 0,15 más baja que en el 18', de(19), de(18), 'presionLlenado', 'menor', 0.15),
  C(19, 'Gasto no más bajo que en el 18 en más de 0,15', de(19), de(18), 'gc', 'noMenor', 0.15),
  ...([0, 1, 2, 3, 4, 5] as const).map((i) =>
    C(21, `${['IECA', 'ARA-II', 'ARNI', 'Betabloqueante', 'Antagonista', 'iSGLT2'][i]}: remodelado al menos 0,03 menor que sin tratamiento (caso 38)`, de(21, i), de(38), 'remodelado', 'menor', 0.03)),
  ...([0, 1, 2, 3, 4, 5] as const).map((i) =>
    C(21, `${['IECA', 'ARA-II', 'ARNI', 'Betabloqueante', 'Antagonista', 'iSGLT2'][i]}: el gasto no baja más de 0,1 (caso 38)`, de(21, i), de(38), 'gc', 'noMenor', 0.1)),
  ...(['sodio', 'presionLlenado', 'gc'] as const).map((n) => C(21, `El IECA y el ARA-II dan lo mismo (±0,03): ${n}`, de(21, 0), de(21, 1), n, 'igual', 0.03)),
  C(21, 'Con el ARNI, la presión de llenado no más alta que con el IECA', de(21, 2), de(21, 0), 'presionLlenado', 'noMayor', 0),
  C(21, 'Con el ARNI, el NT-proBNP no más alto que con el IECA', de(21, 2), de(21, 0), 'ntprobnp', 'noMayor', 0),
  C(22, 'Péptidos al menos 0,08 más altos con el ARNI que con el IECA', de(22, 0), de(22, 1), 'peptidos', 'mayor', 0.08),
  C(22, 'NT-proBNP igual o más bajo con el ARNI', de(22, 0), de(22, 1), 'ntprobnp', 'noMayor', 0),
  C(23, 'Gasto al menos 0,07 más bajo que en el caso 1 (K6)', de(23), DANO1_MINUTOS, 'gc', 'menor', 0.07),
  C(24, 'Contractilidad al menos 0,1 mejor que sin él (caso 38)', de(24), de(38), 'contractilidad', 'mayor', 0.1),
  C(24, 'Remodelado al menos 0,05 menor que sin él (caso 38)', de(24), de(38), 'remodelado', 'menor', 0.05),
  C(24, 'Gasto no peor que sin él en más de 0,05 (caso 38)', de(24), de(38), 'gc', 'noMenor', 0.05),
  C(25, 'Gasto al menos 0,05 más bajo que las mismas horas sin tratar', de(25), DANO1_HORAS_AGUDA, 'gc', 'menor', 0.05),
  ...(['remodelado', 'contractilidad', 'presionLlenado'] as const).map((n) => C(26, `${n} como la partida (±0,05)`, de(26), partidaDe(26), n, 'igual', 0.05)),
  C(26, 'Gasto más bajo que la partida', de(26), partidaDe(26), 'gc', 'menor', 0),
  C(27, 'Presión de llenado al menos 0,1 más baja que las mismas horas sin tratar', de(27), DANO1_HORAS_AGUDA, 'presionLlenado', 'menor', 0.1),
  C(27, 'Volumen extracelular al menos 0,15 más bajo que las mismas horas sin tratar', de(27), DANO1_HORAS_AGUDA, 'vec', 'menor', 0.15),
  C(27, 'Natremia no más baja que las mismas horas sin tratar en más de 0,1', de(27), DANO1_HORAS_AGUDA, 'natremia', 'noMenor', 0.1),
  C(28, 'Presión de llenado al menos 0,15 más baja que solo con el asa (caso 27)', de(28), de(27), 'presionLlenado', 'menor', 0.15),
  C(30, 'Rigidez igual que en el caso 6', de(30), CASO_6, 'rigidezVentricular', 'igual', 0.02),
  C(30, 'Gasto no más bajo que en el 6 en más de 0,19 (J14, K7)', de(30), CASO_6, 'gc', 'noMenor', 0.19),
  C(30, 'Natremia no más baja que en el 6 en más de 0,13 (J14, K7)', de(30), CASO_6, 'natremia', 'noMenor', 0.13),
  C(31, 'Presión de llenado al menos 0,1 más baja que en el 6', de(31), CASO_6, 'presionLlenado', 'menor', 0.1),
  // J13 (K5): el iSGLT2 en la FE conservada es un límite conocido, no una celda pendiente: lo vigila un test de límite
  // (tests/insuficiencia-cardiaca-tratamientos.test.ts).
  C(34, 'Contractilidad al menos 0,1 mejor que sin él', de(34), FIBRILACION, 'contractilidad', 'mayor', 0.1),
  C(34, 'Gasto no más bajo que sin él en más de 0,1', de(34), FIBRILACION, 'gc', 'noMenor', 0.1),
  C(35, 'Presión de llenado al menos 0,15 más alta que la partida', de(35), partidaDe(35), 'presionLlenado', 'mayor', 0.15),
  ...(['remodelado', 'contractilidad'] as const).map((n) => C(35, `${n} como la partida (±0,05)`, de(35), partidaDe(35), n, 'igual', 0.05)),
  C(40, 'Presión de llenado como la partida (±0,05): desde el tope no se ve', de(40), partidaDe(40), 'presionLlenado', 'igual', 0.05),
];

/** Perfil hemodinámico esperado en la primera expectativa del caso (casos de tratamiento). */
export const perfilesTratamiento: Record<number, Perfil | Perfil[]> = {
  27: ['humedo-frio', 'humedo-caliente'],
  29: 'seco-frio',
  35: ['humedo-frio', 'humedo-caliente'],
};

/**
 * Topes: en estas situaciones el sodio no puede llegar al tope (los casos 16, 18
 * y 19 no lo declaran y lo vigila `topesNoDeclarados`; estos, que sí lo
 * declaran por otra expectativa, se comprueban aparte).
 */
export const sinTope: { caso: number; expectativa: number; texto: string }[] = [
  { caso: 20, expectativa: 1, texto: 'Con el asa y la tiazida, sin tope' },
  ...[0, 1, 2, 3].map((i) => ({ caso: 21, expectativa: i, texto: `${['IECA', 'ARA-II', 'ARNI', 'Betabloqueante'][i]}: sale del tope` })),
];

/** Y en estas tiene que llegar (resistencia al diurético y el abandono). */
export const conTope: { caso: number; expectativa: number; texto: string }[] = [
  { caso: 20, expectativa: 0, texto: 'Con el asa sola, tope' },
  { caso: 38, expectativa: 0, texto: 'Sin los pilares, vuelve el tope' },
];
