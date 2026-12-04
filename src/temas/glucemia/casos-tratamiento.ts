import type { Caso, Escala, Esperado, Expectativa, Partida } from '../../motor/tipos';
import type { Comparacion, Situacion } from '../insuficiencia-cardiaca/casos-tratamiento';

/**
 * Fase G6c: los casos de tratamiento 16–44 de la glucemia
 * (docs/glucemia/propuesta-g6.md, v0.2, «Casos de tratamiento», con las
 * decisiones J1–J29 de docs/glucemia/revision-g6-fable.md y su tabla 5.1). Como
 * siempre, las flechas comparan con la persona sana. En estado estable salvo que
 * se diga; en «horas», la partida va escrita en cada expectativa (por defecto
 * del tema, la crónica: «su día a día»). Las filas a, b, c… de la revisión son
 * expectativas del mismo caso, con `condicion` y `ajustes`.
 *
 * Lo que la tabla dice «frente a» otro caso, la partida o las mismas horas sin
 * el tratamiento está en `comparaciones` (el tipo y `compararSituaciones` son
 * los de la insuficiencia cardíaca, que no saben de ningún tema); los límites
 * con un número («por debajo de 0,5»), en `limites`. Margen mínimo (J20): 0,015
 * en celdas y comparaciones y 0,03 en lo que decide un aviso
 * (tests/glucemia-tratamientos.test.ts). Las celdas que no caben con ninguna
 * intensidad van en `pendientes` o como comparación `pendiente`, con su motivo.
 */

/** J9: la dosis de insulina basal que repone lo que falta en la tipo 1 de este simulador. */
export const DOSIS_BASAL_T1 = 0.7;
/** J4: el bolo que cubre una comida grande (casos 18). */
export const BOLO_COMIDA = 0.6;
/** El bolo sin comer de los casos 19–21 y 22b. */
export const BOLO_SIN_COMER = 0.4;
/** J12: el bolo de los casos 22a y 23 (una hipoglucemia de −0,35, ya en el segundo grado). */
export const BOLO_MENOR = 0.25;
/** J19 con J1: el suplemento de insulina rápida de los días de enfermedad (caso 44c). */
export const SUPLEMENTO_ENFERMEDAD = 0.2;
/** K5 (G6e): la sulfonilurea del sano del caso 42a, lejos del cambio de grado del aviso (con 1, −0,300). */
export const SULFONILUREA_SANO = 0.85;
/** K6 (G6e): la basal de los días de enfermedad del caso 44b; sola da cetosis, con la infección cetoacidosis (con 0,35, ya la daba sola). */
export const BASAL_POCA = 0.5;

const T1 = { deficitInsulina: 1 };
const T2 = { resistenciaInsulina: 1, deficitInsulina: 0.3 };
const BASAL_T1 = { insulinaBasal: DOSIS_BASAL_T1 };

const estable = (valores: Expectativa['valores'], extra: Partial<Expectativa> = {}): Expectativa => ({ escala: 'estable', valores, ...extra });
const dias = (valores: Expectativa['valores'], extra: Partial<Expectativa> = {}): Expectativa => ({ escala: 'dias', valores, ...extra });
const horas = (partida: Partida, valores: Expectativa['valores'], extra: Partial<Expectativa> = {}): Expectativa => ({ escala: 'horas', partida, valores, ...extra });
const B: Esperado = ['=', '↓'];
const DD: Esperado = ['↓', '↓↓'];
const U: Esperado = ['↑', '↑↑'];
const S: Esperado = ['=', '↑'];

const TOPE_GLUCOGENO = 'Días de ayuno dejan el glucógeno del hígado vacío: es la lección (el glucagón no tiene de dónde sacar)';

export const casosTratamiento: Caso[] = [
  {
    id: 16, nombre: 'La tipo 1 con insulina basal', causas: { ...T1 }, farmacos: { ...BASAL_T1 },
    esperado: [estable({ glucemia: '=', insulina: '=', peptidoC: '↓↓', glucagon: '=', cetonas: '=', bicarbonato: '=', hba1c: '=' }, { avisoHipoglucemia: 'no', avisoCetonas: 'no' })],
    nota: 'La insulina inyectada repone la que la célula β ya no fabrica: la glucosa, las cetonas y la HbA1c vuelven a lo normal. El péptido C sigue en el fondo: la insulina no es propia.',
    fuentes: [
      { pmid: '27196896', frase: 'Since, in contrast to insulin, C-peptide is not extracted by the liver and other organs, C-peptide reflects endogenous insulin secretion more accurately than insulin.' },
      { pmid: '20811038', frase: 'These data indicate that an increase in insulin per se suppresses glucagon secretion and a decrease in insulin per se, in concert with a low glucose concentration, stimulates glucagon secretion.' },
      { pmid: '6134753', frase: 'When basal plasma insulin concentrations were maintained, hyperglucagonemia did not further increase KB production' },
    ],
  },
  {
    id: 17, nombre: 'Comer sin el bolo', causas: { ...T1, comida: 1 }, farmacos: { ...BASAL_T1 },
    esperado: [horas('cronica', { glucemia: '↑↑', glucosuria: ['↑', '↑↑'], peptidoC: '↓↓' }, { avisoHipoglucemia: 'no' })],
    nota: 'Sin célula β, la comida no saca insulina propia: la glucosa de la comida se queda en la sangre y rebosa por el riñón. La basal cubre las horas entre comidas, no la comida.',
    fuentes: [
      { pmid: '30929185', frase: 'While prandial insulins are designed to have quick time-action profiles that minimize postprandial glucose excursions, basal insulins are designed to have a protracted time-action profile to facilitate basal glucose control over 24 h.' },
    ],
  },
  {
    id: 18, nombre: 'Comer con el bolo', causas: { ...T1, comida: 1 }, farmacos: { ...BASAL_T1, insulinaRapida: BOLO_COMIDA },
    esperado: [horas('cronica', { glucemia: ['=', '↑'], cetonas: '=', peptidoC: '↓↓' }, { avisoHipoglucemia: 'no' })],
    nota: 'El bolo de insulina rápida pone la insulina que la comida pedía: la glucosa sube como en una persona sana tras comer. El péptido C sigue en el fondo.',
    fuentes: [
      { pmid: '30929185', frase: 'While prandial insulins are designed to have quick time-action profiles that minimize postprandial glucose excursions, basal insulins are designed to have a protracted time-action profile to facilitate basal glucose control over 24 h.' },
    ],
  },
  {
    id: 19, nombre: 'El bolo sin comer: hipoglucemia', causas: { ...T1 }, farmacos: { ...BASAL_T1, insulinaRapida: BOLO_SIN_COMER },
    esperado: [horas('cronica', { glucemia: DD, simpatico: '↑', peptidoC: '↓↓' }, { avisoHipoglucemia: 'importante' })],
    nota: 'La insulina inyectada no baja cuando baja la glucosa y, sin célula β, el glucagón no sube: la primera y la segunda defensa fallan. Solo queda la adrenalina.',
    fuentes: [
      { pmid: '12766131', frase: 'In insulin-deficient diabetes (exogenous) insulin levels do not decrease as glucose levels fall, and the combination of deficient glucagon and epinephrine responses causes defective glucose counterregulation.' },
    ],
  },
  {
    id: 20, nombre: 'El sano con la misma dosis', causas: {}, farmacos: { insulinaRapida: BOLO_SIN_COMER },
    esperado: [horas('cronica', { glucemia: '↓', glucagon: '↑', peptidoC: '↓' }, { avisoHipoglucemia: 'hipoglucemia' })],
    nota: 'El mismo bolo en una persona sin diabetes: el páncreas deja de soltar insulina (el péptido C baja) y el glucagón sube. La glucosa baja menos que en el caso 19.',
    fuentes: [
      { pmid: '19729529', frase: 'glucagon secretion was prevented when beta-cell secretion was sufficient but not when beta-cell secretion was deficient.' },
      { pmid: '12766131', frase: 'In insulin-deficient diabetes (exogenous) insulin levels do not decrease as glucose levels fall, and the combination of deficient glucagon and epinephrine responses causes defective glucose counterregulation.' },
    ],
  },
  {
    id: 21, nombre: 'Glucosa por boca', causas: { ...T1 }, farmacos: { ...BASAL_T1, insulinaRapida: BOLO_SIN_COMER, glucosaOral: 0.5 },
    esperado: [
      horas('cronica', { glucemia: '↓' }, { condicion: 'Una toma (15 g)', avisoHipoglucemia: 'hipoglucemia' }),
      horas('cronica', { glucemia: '=' }, { condicion: 'Dos tomas (30 g)', ajustes: { glucosaOral: 1 }, avisoHipoglucemia: 'no' }),
    ],
    nota: 'La regla de los 15: una toma de 15 g saca la glucosa del grado importante, pero con este bolo no basta; se vuelve a medir y se repite. Con dos, sale de la hipoglucemia.',
    fuentes: [
      { pmid: '41821607', frase: 'The general recommendation for hypoglycemia treatment is 15 grams (g) of simple carbohydrates, with re-check in 15 minutes.' },
      { pmid: '35775070', frase: 'Rapid-acting glucose is the preferred treatment for a conscious patient regardless of the setting.' },
    ],
  },
  {
    id: 22, nombre: 'Glucagón de rescate', causas: { ...T1 }, farmacos: { ...BASAL_T1, insulinaRapida: BOLO_MENOR, glucagonRescate: 1 },
    esperado: [
      horas('cronica', { glucemia: '=', glucogenolisis: '↑↑' }, { condicion: 'Con poca insulina encima (22a)', avisoHipoglucemia: 'no' }),
      horas('cronica', { glucemia: '↓', glucogenolisis: '↑↑' }, { condicion: 'Con mucha insulina encima (22b)', ajustes: { insulinaRapida: BOLO_SIN_COMER }, avisoHipoglucemia: 'hipoglucemia' }),
    ],
    nota: 'El glucagón saca glucosa del glucógeno del hígado y resuelve la hipoglucemia. Con mucha insulina actuando se queda corto: sube la glucosa, pero sigue baja. Después, comer: el efecto se agota.',
    fuentes: [
      { pmid: '32115879', frase: 'All NG- and IMG-treated patients achieved treatment success' },
      { pmid: '29393039', frase: 'We showed that the glucose response to low-dose glucagon was dose-dependent but was impaired during high blood levels of insulin, after one week of low carbohydrate diet and perhaps 8-9 hours after ethanol intake.' },
      { pmid: '21824265', frase: 'This dramatic rise in glycogenolysis in response to hyperglucagonemia wanes with time.' },
    ],
  },
  {
    id: 23, nombre: 'Glucagón con el depósito vacío', causas: { ...T1, ayuno: 1 }, farmacos: { ...BASAL_T1, insulinaRapida: BOLO_MENOR, glucagonRescate: 1 },
    esperado: [horas('cronica', { glucemia: DD, glucogeno: '↓↓' }, { avisoHipoglucemia: 'importante' })],
    nota: 'Tras días comiendo poco el glucógeno está vacío: el glucagón no tiene de dónde sacar glucosa y no hace nada. Hace falta glucosa.',
    topes: { glucogeno: TOPE_GLUCOGENO },
    fuentes: [
      { pmid: '27797928', frase: 'The LCD reduces the treatment effect of glucagon on mild hypoglycemia.' },
      { pmid: '29393039', frase: 'We showed that the glucose response to low-dose glucagon was dose-dependent but was impaired during high blood levels of insulin, after one week of low carbohydrate diet and perhaps 8-9 hours after ethanol intake.' },
    ],
  },
  {
    id: 24, nombre: 'Cetoacidosis: la insulina', causas: { ...T1 }, farmacos: { insulinaRapida: BOLO_COMIDA },
    esperado: [horas('aguda', { glucemia: S, cetonas: '=', bicarbonato: '=', potasio: '=' }, { avisoCetonas: 'no', avisoHipoglucemia: 'no' })],
    nota: 'La insulina cierra la grasa y el hígado: bajan las cetonas y la glucosa, y el bicarbonato vuelve. El potasio, que estaba alto, baja al entrar en las células. En el simulador las cetonas y la glucosa bajan a la vez; en el paciente las cetonas tardan horas más.',
    fuentes: [
      { pmid: '28183452', frase: 'Insulin therapy should be guided by β-hydroxybutyrate normalization and not by blood glucose.' },
      { pmid: '21255074', frase: 'The method of choice for monitoring the response to treatment is bedside measurement of capillary blood ketones using a ketone meter.' },
      { pmid: '2509198', frase: 'Failure to recognize the magnitude of total-body potassium depletion and to begin replacement despite an initially normal serum potassium level may lead to fatal cardiac arrhythmia.' },
    ],
  },
  {
    id: 25, nombre: '… y la glucosa por vena', causas: { ...T1 }, farmacos: { insulinaRapida: 1, glucosaIV: 0.7 },
    esperado: [
      horas('aguda', { glucemia: '=', cetonas: '=' }, { condicion: 'Con la glucosa por vena', avisoHipoglucemia: 'no', avisoCetonas: 'no' }),
      horas('aguda', { glucemia: DD }, { condicion: 'La misma insulina sin glucosa', ajustes: { glucosaIV: 0 }, avisoHipoglucemia: 'importante' }),
    ],
    nota: 'En el paciente las cetonas tardan más que la glucosa: la insulina tiene que seguir cuando la glucosa ya es normal. Sin glucosa por vena, hipoglucemia; con ella, se sigue con la insulina.',
    fuentes: [
      { pmid: '21255074', frase: 'When the blood glucose falls below 14 mmol/l, 10% glucose should be added to allow the fixed-rate insulin to be continued.' },
      { pmid: '28183452', frase: 'fixed rate insulin infusion represents the best option to suppress hepatic glucose production, ketogenesis, and lipolysis.' },
      { pmid: '21255074', frase: 'Insulin should be infused intravenously at a weight-based fixed rate until the ketosis has resolved.' },
      { pmid: '21255074', frase: 'Intermittent laboratory confirmation of pH, bicarbonate and electrolytes only.' },
    ],
  },
  {
    id: 26, nombre: 'Glucosa sin insulina en la cetoacidosis', causas: { ...T1 }, farmacos: { glucosaIV: 1 },
    esperado: [horas('aguda', { glucemia: '↑↑' }, { avisoCetonas: 'cetoacidosis' })],
    nota: 'El error: glucosa sin insulina. La glucosa sube más y las cetonas y el bicarbonato siguen igual: lo que cierra la cetogénesis es la insulina.',
    fuentes: [
      { pmid: '28183452', frase: 'fixed rate insulin infusion represents the best option to suppress hepatic glucose production, ketogenesis, and lipolysis.' },
    ],
  },
  {
    id: 27, nombre: 'Tipo 2 con metformina', causas: { ...T2 }, farmacos: { metformina: 1 },
    esperado: [estable({ insulina: B, lactato: '=', cetonas: '=' }, { avisoHipoglucemia: 'no', avisoCetonas: 'no' })],
    nota: 'La metformina frena la fábrica de glucosa del hígado: la glucosa y la HbA1c bajan sin subir la insulina. A dosis normales el lactato no sube.',
    fuentes: [
      { pmid: '32897388', frase: 'there is a general consensus that the major glucose-lowering effect in patients with type 2 diabetes is mostly mediated through inhibition of hepatic gluconeogenesis.' },
      { pmid: '20393934', frase: 'There was no difference in lactate levels, either as mean treatment levels or as a net change from baseline, for metformin compared to non-metformin therapies.' },
    ],
  },
  {
    id: 28, nombre: 'Metformina, riñón y un segundo golpe', causas: { ...T2, caidaFiltracion: 1 }, farmacos: { metformina: 1 },
    esperado: [
      estable({ lactato: '↑', bicarbonato: '=' }, { condicion: 'Con enfermedad renal (28a)' }),
      horas('cronica', { lactato: U, bicarbonato: '↓' }, { condicion: 'Y una infección grave (28b)', ajustes: { estresAgudo: 1 }, avisoCetonas: 'no' }),
      horas('cronica', { bicarbonato: '=' }, { condicion: 'La infección sin metformina (28c)', ajustes: { estresAgudo: 1, metformina: 0 } }),
      horas('cronica', { bicarbonato: '=' }, { condicion: 'La infección sin enfermedad renal (28d)', ajustes: { estresAgudo: 1, caidaFiltracion: 0 } }),
    ],
    nota: 'Con el riñón enfermo la metformina se acumula y el lactato sube. La acidosis láctica pide además un segundo golpe, como una infección grave: entonces el bicarbonato baja. Es rara.',
    fuentes: [
      { pmid: '26773926', frase: 'Elevated plasma metformin concentrations (as occur in individuals with renal impairment) and a secondary event or condition that further disrupts lactate production or clearance (e.g., cirrhosis, sepsis, or hypoperfusion), are typically necessary to cause metformin-associated lactic acidosis (MALA).' },
      { pmid: '25536258', frase: 'Although metformin is renally cleared, drug levels generally remain within the therapeutic range and lactate concentrations are not substantially increased when used in patients with mild to moderate chronic kidney disease (estimated glomerular filtration rates, 30-60 mL/min per 1.73 m2).' },
    ],
  },
  {
    id: 29, nombre: 'Tipo 2 con sulfonilurea', causas: { ...T2 }, farmacos: { sulfonilurea: 1 },
    esperado: [estable({ insulina: U, peptidoC: U }, { avisoHipoglucemia: 'no' })],
    nota: 'La sulfonilurea hace que la célula β suelte más insulina: suben la insulina y el péptido C, y la glucosa baja.',
    fuentes: [
      { pmid: '15200348', frase: 'The sulphonylureas act by triggering insulin release from the pancreatic beta cell.' },
      { pmid: '26615015', frase: 'An important clinical role of C-peptide is differentiating between type 1 and type 2 diabetes.' },
    ],
  },
  {
    id: 30, nombre: 'Tipo 2 con insulina basal', causas: { ...T2 }, farmacos: { insulinaBasal: 0.4 },
    esperado: [estable({ insulina: '↑↑', peptidoC: '=' }, { avisoHipoglucemia: 'no' })],
    nota: 'La glucosa baja como con la sulfonilurea, pero la insulina de más es inyectada: sube la insulina y el péptido C no. Es lo que separa la insulina propia de la inyectada.',
    fuentes: [
      { pmid: '27196896', frase: 'Since, in contrast to insulin, C-peptide is not extracted by the liver and other organs, C-peptide reflects endogenous insulin secretion more accurately than insulin.' },
      { pmid: '26615015', frase: 'An important clinical role of C-peptide is differentiating between type 1 and type 2 diabetes.' },
    ],
  },
  {
    id: 31, nombre: 'La hipoglucemia de la sulfonilurea', causas: { resistenciaInsulina: 0.6, deficitInsulina: 0.3, caidaFiltracion: 1, ayuno: 1 }, farmacos: { sulfonilurea: 1 },
    esperado: [estable({ glucemia: '↓', peptidoC: '↑↑', glucagon: '=' }, { avisoHipoglucemia: 'hipoglucemia' })],
    nota: 'Una persona mayor con enfermedad renal que lleva semanas comiendo poco: la sulfonilurea sigue soltando insulina aunque la glucosa baje. El péptido C está alto y el glucagón no responde: lo frena la insulina del propio islote.',
    topes: { glucogeno: TOPE_GLUCOGENO },
    fuentes: [
      { pmid: '2645125', frase: 'The clinical factors that set the stage for drug-induced hypoglycemia are still restricted food intake, age, hepatic disease, and renal disease, both individually and even more so in combination.' },
      { pmid: '11916913', frase: 'We conclude that intraislet hyperinsulinemia prevents the glucagon response to hypoglycemia despite an intact autonomic response and a low alpha-cell glucose concentration.' },
    ],
  },
  {
    id: 32, nombre: 'Sulfonilurea sin célula β', causas: { ...T1 }, farmacos: { sulfonilurea: 1 },
    esperado: [estable({ glucemia: '↑↑', peptidoC: '↓↓', cetonas: '↑↑' }, { avisoCetonas: 'cetoacidosis' })],
    nota: 'Sin célula β la sulfonilurea no tiene a quién estimular: la tipo 1 sigue en cetoacidosis, como en el caso 4.',
    fuentes: [
      { pmid: '15200348', frase: 'This loss of effect is the result of a reduction in insulin-producing capacity by the pancreatic beta cell and is also seen with other antihyperglycaemic agents.' },
    ],
  },
  {
    id: 33, nombre: 'GLP-1 y la comida', causas: { ...T2, comida: 1 }, farmacos: { glp1: 1 },
    esperado: [horas('cronica', { glucagon: DD }, { avisoHipoglucemia: 'no' })],
    nota: 'El agonista de GLP-1 vacía el estómago más despacio, frena el glucagón y potencia la insulina de la comida: casi la misma insulina con mucha menos glucosa.',
    fuentes: [
      { pmid: '33068776', frase: 'All GLP-1 RAs share common mechanisms of action: augmentation of hyperglycemia-induced insulin secretion, suppression of glucagon secretion at hyper- or euglycemia, deceleration of gastric emptying preventing large post-meal glycemic increments, and a reduction in calorie intake and body weight.' },
    ],
  },
  {
    id: 34, nombre: 'Tipo 2 con GLP-1', causas: { ...T2 }, farmacos: { glp1: 1 },
    esperado: [estable({ glucagon: '↓' }, { avisoHipoglucemia: 'no' })],
    nota: 'En ayunas, en el simulador, el agonista de GLP-1 solo frena el glucagón: el hígado suelta algo menos glucosa. Su efecto mayor está en la comida (caso 33).',
    fuentes: [
      { pmid: '33068776', frase: 'All GLP-1 RAs share common mechanisms of action: augmentation of hyperglycemia-induced insulin secretion, suppression of glucagon secretion at hyper- or euglycemia, deceleration of gastric emptying preventing large post-meal glycemic increments, and a reduction in calorie intake and body weight.' },
    ],
  },
  {
    id: 35, nombre: 'Tipo 2 con iSGLT2', causas: { ...T2 }, farmacos: { isglt2: 1 },
    esperado: [estable({ glucosuria: '↑', cetonas: '=' }, { avisoHipoglucemia: 'no', avisoCetonas: 'no' })],
    nota: 'El iSGLT2 saca glucosa por la orina: la glucosa baja sin subir la insulina. El glucagón y la producción del hígado suben algo para compensar.',
    fuentes: [
      { pmid: '24463454', frase: 'Sodium-glucose cotransporter 2 (SGLT2) inhibitors lower glycemia by enhancing urinary glucose excretion.' },
      { pmid: '26861783', frase: 'In both groups, empagliflozin administration raised EGP, lowered TGD, and stimulated lipolysis, LOx, and ketogenesis.' },
    ],
  },
  {
    id: 36, nombre: 'iSGLT2 con enfermedad renal', causas: { ...T2, caidaFiltracion: 1 }, farmacos: { isglt2: 1 },
    esperado: [estable({ glucosuria: '↑' })],
    nota: 'El iSGLT2 saca la glucosa que se filtra: con el riñón enfermo se filtra menos y baja menos la glucosa.',
    fuentes: [
      { pmid: '27878313', frase: 'Thus, the kidney provides a safety valve that can prevent extreme hyperglycaemia as long as glomerular filtration is maintained.' },
    ],
  },
  {
    id: 37, nombre: 'Cetoacidosis euglucémica en la tipo 1', causas: { ...T1 }, farmacos: { insulinaBasal: 0.2, isglt2: 1 },
    esperado: [
      estable({ glucemia: '↑', cetonas: '↑↑', bicarbonato: '↓↓' }, { condicion: 'Con poca insulina y el iSGLT2', avisoCetonas: 'euglucemica' }),
      estable({ glucemia: '↑↑' }, { condicion: 'La misma insulina sin el iSGLT2', ajustes: { isglt2: 0 }, avisoCetonas: 'cetoacidosis' }),
    ],
    nota: 'Con poca insulina hay cetoacidosis, con y sin el iSGLT2; lo que el iSGLT2 cambia es la glucosa, que sale por la orina y deja de avisar. Por este riesgo, en Europa se retiró la indicación de la dapagliflozina en la tipo 1.',
    fuentes: [
      { pmid: '26078479', frase: 'SGLT-2 inhibitors seem to be associated with euglycemic DKA and ketosis, perhaps as a consequence of their noninsulin-dependent glucose clearance, hyperglucagonemia, and volume depletion.' },
      { pmid: '26078479', frase: 'SGLT-2 inhibitors should only be used with great caution, extensive counseling, and close monitoring in the setting of type 1 diabetes.' },
      { pmid: '42340294', frase: 'Diabetic ketoacidosis is a severe complication of diabetes mellitus resulting from profound absolute or relative insulin deficiency and counterregulatory hormone excess.' },
      { pmid: '36262089', frase: 'The indication for treatment of type 1 diabetes(T1D) with the sodium-glucose cotransporter 2 inhibitor (SGLT2i) dapagliflozin has been withdrawn in Europe likely because of concern for diabetic ketoacidosis (DKA).' },
    ],
  },
  {
    id: 38, nombre: 'iSGLT2 y unos días sin comer', causas: { ...T2, ayuno: 1 }, farmacos: { isglt2: 1 },
    esperado: [
      dias({ glucemia: '=', cetonas: '↑', bicarbonato: '=' }, { condicion: 'Tipo 2 (38a)', avisoCetonas: 'cetosis-isglt2' }),
      dias({ glucemia: '↑', bicarbonato: '↓' }, { condicion: 'Tipo 2 con poca reserva (38b)', ajustes: { deficitInsulina: 0.5 }, avisoCetonas: 'euglucemica' }),
    ],
    nota: 'Sin comer y con el iSGLT2, la glucosa baja, baja la insulina y sube el glucagón: la grasa se rompe y suben las cetonas con la glucosa casi normal. Con poca célula β, cetoacidosis.',
    topes: { glucogeno: TOPE_GLUCOGENO },
    fuentes: [
      { pmid: '42882058', frase: 'Fasting or poor oral intake was the commonest precipitant (11/15).' },
      { pmid: '26861783', frase: 'The associated hormonal milieu (lower insulin-to-glucagon ratio) favors glucose release and ketogenesis.' },
      { pmid: '26078479', frase: 'We identified 13 episodes of SGLT-2 inhibitor-associated euDKA or ketosis in nine individuals, seven with type 1 diabetes and two with type 2 diabetes, from various practices across the U.S.' },
    ],
  },
  {
    id: 39, nombre: 'Control: sano con iSGLT2', causas: {}, farmacos: { isglt2: 1 },
    esperado: [estable({ glucemia: '=', glucosuria: '↑', phg: '=', cetonas: '=' }, { avisoCetonas: 'no' })],
    nota: 'Glucosa en la orina con la glucosa normal. Cuando la glucosa baja se filtra menos y el iSGLT2 deja de sacarla: solo no da hipoglucemia.',
    fuentes: [
      { pmid: '25488697', frase: 'The risk of hypoglycaemia was much lower with SGLT2 inhibitors than with sulphonylureas and was similarly low as that reported with metformin, pioglitazone or sitagliptin.' },
      { pmid: '26861783', frase: 'In both groups, empagliflozin administration raised EGP, lowered TGD, and stimulated lipolysis, LOx, and ketogenesis.' },
    ],
  },
  {
    id: 40, nombre: 'Control: sano con metformina', causas: {}, farmacos: { metformina: 1 },
    esperado: [estable({ glucemia: '=', lactato: '=', cetonas: '=' }, { avisoHipoglucemia: 'no' })],
    nota: 'Sin diabetes, la metformina apenas mueve la glucosa: no sube la insulina y no da hipoglucemia.',
    fuentes: [
      { pmid: '32897388', frase: 'there is a general consensus that the major glucose-lowering effect in patients with type 2 diabetes is mostly mediated through inhibition of hepatic gluconeogenesis.' },
      { pmid: '20393934', frase: 'There was no difference in lactate levels, either as mean treatment levels or as a net change from baseline, for metformin compared to non-metformin therapies.' },
    ],
  },
  {
    id: 41, nombre: 'Control: sano con GLP-1', causas: {}, farmacos: { glp1: 1 },
    esperado: [estable({ glucemia: '=', glucagon: '↓' }, { avisoHipoglucemia: 'no' })],
    nota: 'En ayunas, sin comida que potenciar, el agonista de GLP-1 no da hipoglucemia.',
    fuentes: [
      { pmid: '33068776', frase: 'no intrinsic risk of hypoglycemic episodes' },
    ],
  },
  {
    id: 42, nombre: '¿Insulina inyectada o sulfonilurea?', causas: {}, farmacos: { sulfonilurea: SULFONILUREA_SANO },
    esperado: [
      estable({ glucemia: '↓', peptidoC: '↑' }, { condicion: 'Con sulfonilurea', avisoHipoglucemia: 'hipoglucemia' }),
      estable({ glucemia: '↓', peptidoC: '↓' }, { condicion: 'Con insulina basal', ajustes: { sulfonilurea: 0, insulinaBasal: 0.4 }, avisoHipoglucemia: 'hipoglucemia' }),
    ],
    nota: 'Las dos dan hipoglucemia a una persona sin diabetes. El péptido C las separa: alto con la sulfonilurea (insulina propia), bajo con la insulina inyectada.',
    fuentes: [
      { pmid: '11916913', frase: 'Hypoglycemia with tolbutamide infusion, compared with similar hypoglycemia alone, was associated with higher (P < 0.0001) C-peptide levels' },
      { pmid: '27196896', frase: 'Since, in contrast to insulin, C-peptide is not extracted by the liver and other organs, C-peptide reflects endogenous insulin secretion more accurately than insulin.' },
    ],
  },
  {
    id: 43, nombre: 'Insulina y enfermedad renal', causas: { ...T1, caidaFiltracion: 1 }, farmacos: { ...BASAL_T1 },
    esperado: [estable({}, { avisoHipoglucemia: 'no' })],
    nota: 'El riñón enfermo aclara menos la insulina: con la misma dosis hay más insulina y la glucosa baja más. Con enfermedad renal, la dosis se ajusta.',
    fuentes: [
      { pmid: '32455432', frase: 'Risk of hypoglycemia is increased by failure of kidney gluconeogenesis, impaired insulin clearance by the kidney, defective insulin degradation due to uremia' },
    ],
  },
  {
    id: 44, nombre: 'Días de enfermedad con la insulina', causas: { ...T1, estresAgudo: 0.7 }, farmacos: { ...BASAL_T1 },
    esperado: [
      horas('cronica', { glucemia: '↑', cetonas: '↑', bicarbonato: '=' }, { condicion: 'Con la insulina de siempre (44a)', avisoCetonas: 'no' }),
      // J1: la basal es de base y va en la partida. «Menos insulina» es, por eso, desde hace unos días (partida aguda), y
      // «más insulina», un suplemento de rápida encima (S7); con la basal subida, la partida sin la infección ya sería
      // una hipoglucemia (ver calibracion.md, sección «G6c»). K6 (G6e): la basal al 50 %; sola, cetosis sin acidosis.
      horas('aguda', { bicarbonato: '↓' }, { condicion: 'Lleva unos días poniéndose menos «porque no come» (44b)', ajustes: { insulinaBasal: BASAL_POCA }, avisoCetonas: 'cetoacidosis' }),
      horas('cronica', { cetonas: '=' }, { condicion: 'Con un suplemento de insulina rápida (44c)', ajustes: { insulinaRapida: SUPLEMENTO_ENFERMEDAD }, avisoCetonas: 'no', avisoHipoglucemia: 'no' }),
    ],
    nota: 'Una infección en la tipo 1: con la insulina de siempre, la glucosa y las cetonas suben; con un suplemento de insulina rápida, se controla; si llevaba días poniéndose menos, cetoacidosis. En los días de enfermedad la insulina no se baja ni se deja.',
    fuentes: [
      { pmid: '34838266', frase: 'In established T1D patients, DKA is frequently a result of insulin omission or inadequate insulin administration during illness or stress.' },
      // G9b (fuentes-supuestos.md, apartado 2): S7, el suplemento de rápida de los días de enfermedad, deja de ser supuesto.
      { pmid: '16492211', frase: 'Diabetic ketoacidosis (DKA), a life-threatening acute complication of Type 1 diabetes, may be preventable with frequent monitoring of glycaemia and ketosis along with timely supplemental insulin.' },
      { pmid: '38907161', frase: 'Omission or insufficient use of insulin therapy is a major cause of DKA admissions and readmissions.' },
      { pmid: '38907161', frase: "Thus, education on insulin administration and 'sick day advice' must be provided or reinforced." },
      { pmid: '41438310', frase: 'People with diabetes may be at risk for severe hypoglycemia and hyperglycemic crisis during illness unless mitigated by close monitoring and medication adjustment.' },
      { pmid: '11149158', frase: 'Sick-day management requires increased monitoring of blood glucose and assessment for ketosis.' },
      { pmid: '42340294', frase: 'Diabetic ketoacidosis is a severe complication of diabetes mellitus resulting from profound absolute or relative insulin deficiency and counterregulatory hormone excess.' },
    ],
  },
];

/** Un límite con número: el nodo de una expectativa, por debajo de `menor` o por encima de `mayor`. */
export interface Limite {
  caso: number;
  expectativa?: number;
  /** El límite es de la partida de la expectativa (en «horas»), no del final (K6). */
  partida?: true;
  texto: string;
  nodo: string;
  menor?: number;
  mayor?: number;
}

const de = (caso: number, expectativa = 0): Situacion => ({ caso, expectativa });
const partidaDe = (caso: number, expectativa = 0): Situacion => ({ caso, expectativa, partidaDe: true });
const sin = (entradas: Record<string, number>, escala: Escala, nombre: string, partida?: Partida): Situacion => ({ entradas, escala, partida, nombre });
const C = (caso: number, texto: string, a: Situacion, b: Situacion, nodo: string, tipo: Comparacion['tipo'], dif: number, pendiente?: string): Comparacion =>
  ({ caso, texto, a, b, nodo, tipo, dif, ...(pendiente ? { pendiente } : {}) });

const CASO_4 = sin({ ...T1 }, 'estable', 'caso 4 (estado estable)');
const CASO_7 = sin({ ...T2 }, 'estable', 'caso 7');
const CASO_14 = sin({ ...T2, caidaFiltracion: 1 }, 'estable', 'caso 14');
const T1B_HORAS = sin({ ...T1, ...BASAL_T1 }, 'horas', 'las mismas horas sin comer', 'cronica');
const T1_HORAS_AGUDA = sin({ ...T1 }, 'horas', 'las mismas horas sin tratar', 'aguda');
const SANO_COMIDA_HORAS = sin({ comida: 1 }, 'horas', 'el sano tras comer', 'cronica');

export const comparaciones: Comparacion[] = [
  C(16, 'Glucemia al menos 0,4 más baja que en el caso 4', de(16), CASO_4, 'glucemia', 'menor', 0.4),
  C(16, 'Cetonas al menos 0,4 más bajas que en el caso 4', de(16), CASO_4, 'cetonas', 'menor', 0.4),
  C(17, 'Glucemia al menos 0,3 más alta que las mismas horas sin comer', de(17), T1B_HORAS, 'glucemia', 'mayor', 0.3),
  C(17, 'Péptido C como la partida (±0,01): sin célula β, comer no saca insulina propia (J4)', de(17), partidaDe(17), 'peptidoC', 'igual', 0.01),
  C(17, 'Insulina como la partida (±0,01) (J4)', de(17), partidaDe(17), 'insulina', 'igual', 0.01),
  C(18, 'Glucemia al menos 0,3 más baja que en el 17', de(18), de(17), 'glucemia', 'menor', 0.3),
  C(18, 'Glucemia no más alta que la del sano tras comer en más de 0,05 (R6)', de(18), SANO_COMIDA_HORAS, 'glucemia', 'noMayor', 0.05),
  C(19, 'El glucagón no sube sobre la partida', de(19), partidaDe(19), 'glucagon', 'noMayor', 0),
  C(20, 'El glucagón sube al menos 0,1 sobre la partida', de(20), partidaDe(20), 'glucagon', 'mayor', 0.1),
  C(20, 'Glucemia al menos 0,15 menos baja que en el 19 (G-E10)', de(20), de(19), 'glucemia', 'mayor', 0.15),
  C(21, 'Una toma: la glucemia sube al menos 0,1 sobre el 19', de(21, 0), de(19), 'glucemia', 'mayor', 0.1),
  C(21, 'Dos tomas: la glucemia sube al menos 0,3 sobre el 19', de(21, 1), de(19), 'glucemia', 'mayor', 0.3),
  C(22, '22a: glucemia al menos 0,15 más alta que sin el glucagón', de(22, 0), sin({ ...T1, ...BASAL_T1, insulinaRapida: BOLO_MENOR }, 'horas', 'las mismas horas sin glucagón', 'cronica'), 'glucemia', 'mayor', 0.15),
  C(22, '22a: glucógeno más bajo que sin el glucagón (gasta parte del depósito)', de(22, 0), sin({ ...T1, ...BASAL_T1, insulinaRapida: BOLO_MENOR }, 'horas', 'las mismas horas sin glucagón', 'cronica'), 'glucogeno', 'menor', 0),
  C(22, '22b: glucemia al menos 0,15 más alta que en el 19', de(22, 1), de(19), 'glucemia', 'mayor', 0.15),
  C(23, 'Glucemia igual que sin el glucagón (±0,05): el depósito vacío', de(23), sin({ ...T1, ayuno: 1, ...BASAL_T1, insulinaRapida: BOLO_MENOR }, 'horas', 'las mismas horas sin glucagón', 'cronica'), 'glucemia', 'igual', 0.05),
  C(24, 'Glucemia al menos 0,3 más baja que las mismas horas sin tratar', de(24), T1_HORAS_AGUDA, 'glucemia', 'menor', 0.3),
  C(24, 'Cetonas al menos 0,3 más bajas que las mismas horas sin tratar', de(24), T1_HORAS_AGUDA, 'cetonas', 'menor', 0.3),
  C(24, 'Potasio al menos 0,15 más bajo que las mismas horas sin tratar (G-E24)', de(24), T1_HORAS_AGUDA, 'potasio', 'menor', 0.15),
  C(25, 'Glucemia al menos 0,2 más alta que con la misma insulina sin glucosa', de(25, 0), de(25, 1), 'glucemia', 'mayor', 0.2),
  C(25, 'Cetonas no más altas que en el 24', de(25, 0), de(24), 'cetonas', 'noMayor', 0),
  C(25, 'Potasio al menos 0,3 más bajo que las mismas horas sin tratar (G-E24)', de(25, 0), T1_HORAS_AGUDA, 'potasio', 'menor', 0.3),
  C(26, 'Glucemia al menos 0,2 más alta que las mismas horas sin tratar', de(26), T1_HORAS_AGUDA, 'glucemia', 'mayor', 0.2),
  C(26, 'Cetonas como sin ella (±0,05)', de(26), T1_HORAS_AGUDA, 'cetonas', 'igual', 0.05),
  C(26, 'Bicarbonato como sin ella (±0,05)', de(26), T1_HORAS_AGUDA, 'bicarbonato', 'igual', 0.05),
  C(27, 'Glucemia al menos 0,1 más baja que en el caso 7', de(27), CASO_7, 'glucemia', 'menor', 0.1),
  C(27, 'HbA1c al menos 0,09 más baja que en el caso 7', de(27), CASO_7, 'hba1c', 'menor', 0.09),
  C(28, '28a: lactato al menos 0,1 más alto que en el 27', de(28, 0), de(27), 'lactato', 'mayor', 0.1),
  C(28, '28b: lactato al menos 0,15 más alto que en el 28a', de(28, 1), de(28, 0), 'lactato', 'mayor', 0.15),
  C(28, '28b: la HbA1c es la del paciente (la de 28a, ±0,02), no la de una infección eterna (J3)', de(28, 1), de(28, 0), 'hba1c', 'igual', 0.02),
  C(29, 'Glucemia al menos 0,1 más baja que en el caso 7', de(29), CASO_7, 'glucemia', 'menor', 0.1),
  C(30, 'Glucemia al menos 0,1 más baja que en el caso 7', de(30), CASO_7, 'glucemia', 'menor', 0.1),
  C(30, 'Péptido C no más alto que en el caso 7', de(30), CASO_7, 'peptidoC', 'noMayor', 0),
  C(30, 'Péptido C al menos 0,3 más bajo que en el 29', de(30), de(29), 'peptidoC', 'menor', 0.3),
  C(31, 'Glucemia al menos 0,2 más baja que sin la sulfonilurea', de(31), sin({ resistenciaInsulina: 0.6, deficitInsulina: 0.3, caidaFiltracion: 1, ayuno: 1 }, 'estable', 'el mismo sin sulfonilurea'), 'glucemia', 'menor', 0.2),
  ...(['glucemia', 'insulina', 'peptidoC', 'cetonas'] as const).map((n) => C(32, `${n} como en el caso 4 (±0,05)`, de(32), CASO_4, n, 'igual', 0.05)),
  C(33, 'Glucemia al menos 0,15 más baja que con la misma comida sin GLP-1', de(33), sin({ ...T2, comida: 1 }, 'horas', 'la misma comida sin GLP-1', 'cronica'), 'glucemia', 'menor', 0.15),
  C(33, 'Insulina no más de 0,1 por debajo de la de la misma comida sin GLP-1 (J6)', de(33), sin({ ...T2, comida: 1 }, 'horas', 'la misma comida sin GLP-1', 'cronica'), 'insulina', 'noMenor', 0.1),
  C(33, 'Glucagón más bajo que con la misma comida sin GLP-1', de(33), sin({ ...T2, comida: 1 }, 'horas', 'la misma comida sin GLP-1', 'cronica'), 'glucagon', 'menor', 0),
  C(33, 'Glucosuria más baja que con la misma comida sin GLP-1', de(33), sin({ ...T2, comida: 1 }, 'horas', 'la misma comida sin GLP-1', 'cronica'), 'glucosuria', 'menor', 0),
  // K7 (G6e): sin S1, el caso 34 se cierra como límite (la HbA1c del simulador solo ve la glucosa de ayunas; test de límite).
  C(34, 'Glucemia al menos 0,07 más baja que en el caso 7', de(34), CASO_7, 'glucemia', 'menor', 0.07),
  // La HbA1c, a 0,065 y no a 0,07 como propuso la revisión: baja 0,083 y con 0,07 el margen (0,013) no llega al 0,015 de J20.
  C(34, 'HbA1c al menos 0,065 más baja que en el caso 7', de(34), CASO_7, 'hba1c', 'menor', 0.065),
  C(35, 'Glucemia al menos 0,15 más baja que en el caso 7', de(35), CASO_7, 'glucemia', 'menor', 0.15),
  C(35, 'HbA1c al menos 0,1 más baja que en el caso 7', de(35), CASO_7, 'hba1c', 'menor', 0.1),
  C(35, 'Producción hepática más alta que en el caso 7', de(35), CASO_7, 'phg', 'mayor', 0),
  C(35, 'Glucagón no más bajo que en el caso 7', de(35), CASO_7, 'glucagon', 'noMenor', 0),
  C(35, 'Cetonas no más bajas que en el caso 7', de(35), CASO_7, 'cetonas', 'noMenor', 0),
  C(36, 'Glucemia más baja que en el caso 14', de(36), CASO_14, 'glucemia', 'menor', 0.05),
  C(36, 'Glucosuria al menos 0,1 más baja que en el 35', de(36), de(35), 'glucosuria', 'menor', 0.1),
  C(37, 'Glucemia al menos 0,15 más baja que sin el iSGLT2', de(37, 0), de(37, 1), 'glucemia', 'menor', 0.15),
  C(37, 'Cetonas como sin el iSGLT2 (±0,05): tapa la glucosa, no sube las cetonas de la tipo 1', de(37, 0), de(37, 1), 'cetonas', 'igual', 0.05),
  C(38, '38a: glucemia al menos 0,15 más baja que sin el iSGLT2', de(38, 0), sin({ ...T2, ayuno: 1 }, 'dias', 'el mismo sin iSGLT2'), 'glucemia', 'menor', 0.15),
  C(38, '38a: cetonas más altas que sin el iSGLT2', de(38, 0), sin({ ...T2, ayuno: 1 }, 'dias', 'el mismo sin iSGLT2'), 'cetonas', 'mayor', 0.05),
  C(38, '38b: glucemia al menos 0,15 más baja que sin el iSGLT2', de(38, 1), sin({ resistenciaInsulina: 1, deficitInsulina: 0.5, ayuno: 1 }, 'dias', 'el mismo sin iSGLT2'), 'glucemia', 'menor', 0.15),
  C(43, 'Insulina al menos 0,1 más alta que en el 16 con la misma dosis', de(43), de(16), 'insulina', 'mayor', 0.1),
  C(43, 'Glucemia al menos 0,08 más baja que en el 16', de(43), de(16), 'glucemia', 'menor', 0.08),
  C(44, '44a: glucemia al menos 0,3 más alta que las mismas horas sin la infección', de(44, 0), T1B_HORAS, 'glucemia', 'mayor', 0.3),
  C(44, '44a: cetonas al menos 0,2 más altas que las mismas horas sin la infección', de(44, 0), T1B_HORAS, 'cetonas', 'mayor', 0.2),
  C(44, '44c: glucemia al menos 0,15 más baja que en 44a', de(44, 2), de(44, 0), 'glucemia', 'menor', 0.15),
  C(44, '44c: cetonas al menos 0,15 más bajas que en 44a', de(44, 2), de(44, 0), 'cetonas', 'menor', 0.15),
];

/** Límites con número (J16, J18, J19). */
export const limites: Limite[] = [
  { caso: 18, texto: 'Glucemia ≤ +0,3, como el sano tras comer (R6)', nodo: 'glucemia', menor: 0.3 },
  { caso: 24, texto: 'Cetonas por debajo del umbral de la acidosis (0,35)', nodo: 'cetonas', menor: 0.35 },
  { caso: 37, texto: 'Glucemia < 0,5: la euglucémica (J16)', nodo: 'glucemia', menor: 0.5 },
  { caso: 38, expectativa: 1, texto: '38b: glucemia < 0,5 (euglucémica)', nodo: 'glucemia', menor: 0.5 },
  { caso: 44, texto: '44a: cetonas por debajo del umbral de la acidosis (0,35): todavía no es cetoacidosis', nodo: 'cetonas', menor: 0.35 },
  { caso: 44, expectativa: 1, partida: true, texto: '44b: la partida, con la basal al 50 % y sin la infección, no tiene cetoacidosis (cetonas < 0,35) (K6)', nodo: 'cetonas', menor: 0.35 },
];

/** Diferencia de dos comparaciones: el caso 36 baja menos frente al 14 que el 35 frente al 7 (el riñón). */
export const menosQue: { caso: number; texto: string; a: [Situacion, Situacion]; b: [Situacion, Situacion]; nodo: string }[] = [
  { caso: 36, texto: 'Con enfermedad renal el iSGLT2 baja la glucemia menos que sin ella (36 − 14 frente a 35 − 7)', a: [de(36), CASO_14], b: [de(35), CASO_7], nodo: 'glucemia' },
];

/** Zona del mapa esperada en la primera expectativa (o en la dicha) de los casos de tratamiento. */
export const mapasTratamiento: { caso: number; expectativa?: number; nombre: string }[] = [
  { caso: 16, nombre: 'Glucosa normal, sin cetosis' },
  { caso: 28, expectativa: 1, nombre: 'Hiperglucemia con cetosis' },
  { caso: 37, nombre: 'Cetoacidosis con la glucosa poco alta' },
  { caso: 38, nombre: 'Cetosis con glucosa normal' },
  { caso: 38, expectativa: 1, nombre: 'Cetoacidosis con la glucosa poco alta' },
];
