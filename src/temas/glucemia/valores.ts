import type { Frase } from '../../motor/tipos';
import { anclasDePuntos, type ValorOrientativo } from '../../motor/valores';
import { valoresOrientativos as deLaNatremia } from '../natremia/valores';

/**
 * Valores orientativos de la glucemia (fase G8b). Propuesta y fuentes en
 * docs/glucemia/valores-orientativos.md; revisión de Fable 5.2 en
 * docs/glucemia/revision-g8-fable.md (U1–U15), aprobada por Edu el 3 dic 2026
 * con las opciones principales. Es una capa de vista, como datos del tema: el
 * modelo no cambia.
 *
 * - U1: la glucemia con `puntos` (las anclas de C15 tal cual: 0 ≈ 90, +0,15 ≈ 126,
 *   +0,3 ≈ 140, +0,4 ≈ 180, −0,15 ≈ 70; S4: +0,5 ≈ 250; y S-g: +0,06 ≈ 100, el
 *   corte de la nota de precaución de la sesión). Segunda unidad, mmol/L (U11).
 * - U2: en estado estable la glucemia es la glucosa habitual (la media que resume
 *   la HbA1c); la diabetes se dice con la HbA1c, no con «126 en ayunas».
 * - U3: la HbA1c de la glucosa media de los mismos puntos (ADAG), 5,3 % en 0 y
 *   recortada en 14–15 %; segunda unidad, mmol/mol.
 * - U4: cetonas con un punto más (+0,12 → 0,6 mmol/L): toda flecha «=» es una cifra normal.
 * - U5: bicarbonato −0,15 ≈ 21 y −0,3 ≈ 18, con el criterio clínico en la aclaración.
 * - U6: lactato con la frase de 34224051. U7: péptido C en nmol/L, logarítmico
 *   (segunda unidad, ng/mL). U8: glucosuria en bandas de la tira. U9: el pico
 *   tras comer, dicho. U10: potasio, creatinina, natremia y diuresis como en los
 *   otros temas. U12: en «Horas», partida → final en la glucemia, las cetonas,
 *   el bicarbonato y el potasio.
 *
 * G8d (docs/glucemia/revision-g8c-fable.md, aprobada por Edu el 3 dic 2026 con
 * las opciones principales): Z1, la glucemia con dos aclaraciones, la de estado
 * estable y la del momento (`aclaracionMomento`), sin la intolerancia a las dos
 * horas (fuera 33651569); Z2, «Días» con el momento en la nota de Ajustes; Z3,
 * los cortes del péptido C son para quien ya tiene diabetes (23413806); Z4, la
 * tira que el simulador marca «positiva» desde unos 250; Z5, cuándo dice el mapa
 * «cetoacidosis». Las cifras no cambian.
 */
const PUNTOS_GLUCEMIA = [[-1, 30], [-0.5, 40], [-0.3, 54], [-0.15, 70], [0, 90], [0.06, 100], [0.15, 126], [0.3, 140], [0.4, 180], [0.5, 250], [0.75, 400], [1, 600]] as const;
const PUNTOS_CETONAS = [[0, 0.1], [0.12, 0.6], [0.15, 1.5], [0.35, 3.0], [0.6, 6.0], [1, 10]] as const;
const PUNTOS_HBA1C = [[-1, 4.0], [-0.3, 4.5], [-0.15, 4.8], [0, 5.3], [0.15, 6.0], [0.3, 6.5], [0.4, 7.9], [0.5, 10.3], [0.75, 14], [1, 15]] as const;
const PUNTOS_BICARBONATO = [[-1, 5], [-0.7, 10], [-0.5, 15], [-0.3, 18], [-0.15, 21], [0, 24], [0.5, 28], [1, 32]] as const;
const PUNTOS_LACTATO = [[-1, 0.5], [0, 1.0], [0.15, 2.0], [0.5, 4.0], [1, 8]] as const;

export const valoresOrientativos: Record<string, ValorOrientativo> = {
  glucemia: {
    unidad: 'mg/dL', normal: '70–130',
    aclaracion: 'La glucosa habitual del paciente, la que resume la HbA1c. En el sano, unos 90–100 de media. Una media de unos 140 corresponde a una HbA1c de 6,5 %, el corte de la diabetes.',
    aclaracionMomento: 'La glucosa de ese momento. En el sano va de 70 a 130 a lo largo del día. En ayunas, diabetes desde 126; dos horas tras una sobrecarga de glucosa, desde 200. Hipoglucemia por debajo de 70; importante por debajo de 54. Tras una comida el simulador exagera el pico.',
    anclas: anclasDePuntos(PUNTOS_GLUCEMIA), puntos: PUNTOS_GLUCEMIA, modo: 'numero', paso: 5, conPartida: true,
    segunda: { unidad: 'mmol/L', factor: 1 / 18, paso: 0.1 },
  },
  cetonas: {
    unidad: 'mmol/L', normal: '< 0,6',
    aclaracion: 'β-hidroxibutirato en sangre. De 0,6 a 1,5, cetosis leve: el simulador la marca «=» y el mapa la pone en la franja «cerca de la cetosis». Desde 1,5 no se hace ejercicio; desde 3,0, con el bicarbonato bajo, cetoacidosis',
    anclas: anclasDePuntos(PUNTOS_CETONAS), puntos: PUNTOS_CETONAS, modo: 'numero', paso: 0.1, conPartida: true,
  },
  hba1c: {
    unidad: '%', normal: '< 5,7',
    aclaracion: 'la glucosa media de los últimos meses: 6,0 % es una media de unos 126 mg/dL; 6,5 %, de 140; 7,9 %, de 180. Prediabetes de 5,7 a 6,4 % y diabetes desde 6,5 %. Solo en estado estable',
    anclas: anclasDePuntos(PUNTOS_HBA1C), puntos: PUNTOS_HBA1C, modo: 'numero', paso: 0.1,
    segunda: { unidad: 'mmol/mol', factor: 10.929, desplazamiento: -2.15, paso: 1 },
  },
  peptidoC: {
    unidad: 'nmol/L', normal: '0,17–0,85',
    aclaracion: 'sale del páncreas con la insulina propia: la inyectada no lo lleva. Sirve para clasificar a quien ya tiene diabetes: por debajo de 0,2 sugiere una tipo 1 y por encima de 0,6, una tipo 2. Sin diabetes, 0,6 es lo normal. Con la enfermedad renal sale más alto, porque se elimina por el riñón. Los cortes dependen del laboratorio',
    anclas: [0.02, 0.2, 0.6, 1.5, 3], modo: 'numero', paso: 0.01, interpolacion: 'log',
    segunda: { unidad: 'ng/mL', factor: 3, paso: 0.1 },
  },
  bicarbonato: {
    unidad: 'mEq/L', normal: '22–26',
    aclaracion: 'lo bajan las cetonas y el lactato. El mapa dice «cetoacidosis» con las cetonas desde 3,0 mmol/L y el bicarbonato ya en «↓» (unos 21 mEq/L); el criterio clínico es 18 mEq/L o menos (leve de 15 a 18, moderada de 10 a 15, grave por debajo de 10)',
    anclas: anclasDePuntos(PUNTOS_BICARBONATO), puntos: PUNTOS_BICARBONATO, modo: 'numero', paso: 1, conPartida: true,
  },
  lactato: {
    unidad: 'mmol/L', normal: '< 2',
    aclaracion: 'por encima de 2, hiperlactatemia (de 2 a 4, leve); la suben el esfuerzo intenso y el estrés. El simulador no llega a la acidosis láctica de la metformina (lactato por encima de 5 con acidosis)',
    anclas: anclasDePuntos(PUNTOS_LACTATO), puntos: PUNTOS_LACTATO, modo: 'numero', paso: 0.1,
  },
  potasio: { ...deLaNatremia.potasio, conPartida: true },
  natremia: deLaNatremia.natremia,
  creatinina: deLaNatremia.creatinina,
  glucosuria: {
    unidad: 'en la tira', normal: 'negativa',
    aclaracion: 'aparece por encima del umbral del riñón, unos 180 mg/dL; el simulador no la marca «positiva» hasta unos 250. Con un iSGLT2 la tira sale muy positiva siempre: es el efecto del fármaco, no mal control; el simulador la deja en «positiva»',
    anclas: [0, 0, 0, 0.5, 1], modo: 'banda', paso: 0.1,
    bandas: [{ hasta: 0.15, texto: 'negativa' }, { hasta: 0.5, texto: 'positiva' }, { texto: 'muy positiva' }],
  },
  diuresis: deLaNatremia.diuresis,
};

/** Nota fija de la opción en Ajustes (U15; como la de los otros temas, con la frase propia de U2). */
export const notaValores =
  'El simulador calcula flechas, no cifras. Con esta opción, cada flecha se traduce a una cifra típica para dar una idea del orden de magnitud. Una flecha sola («↑» o «↓») dice hacia dónde se mueve el valor, y la cifra puede seguir dentro de lo normal. En estado estable, la glucemia es la habitual del paciente; en las demás escalas y en la sesión, la de ese momento. La HbA1c solo tiene cifra en estado estable. Son cifras orientativas: sirven para situar el cuadro, no para decidir sobre un paciente.';

/**
 * Frases que respaldan los puntos, las bandas y las aclaraciones (tabla de
 * fuentes de docs/glucemia/valores-orientativos.md, sin la 23649098, U6; con las
 * nuevas de U2, U4 y U6 y, para las anclas compartidas, las de los otros temas).
 * Se cotejan con `npm run cotejar -- glucemia`.
 */
export const fuentesValores: (Frase & { para: string })[] = [
  { para: 'Glucemia: 70–130 en el sano', pmid: '3524617', frase: 'In healthy persons, glucose homeostasis maintains blood glucose levels between 70 and 130 mg/dl despite perturbations by meals, fasting, and exercise.' },
  { para: 'Glucemia: la media del sano con sensor (U2)', pmid: '31127824', frase: 'Mean average glucose was 98 to 99 mg/dL (5.4 to 5.5 mmol/L) for all age groups except those over 60 years, in whom mean average glucose was 104 mg/dL (5.8 mmol/L).' },
  { para: 'Glucemia y HbA1c: cortes de la diabetes', pmid: '28613650', frase: 'Diabetes mellitus is diagnosed by a fasting plasma glucose of 126 mg/dL (7.0 mmol/L) or higher, a 2-hour plasma glucose of 200 mg/dL (11.1 mmol/L) or higher during a 75-g oral glucose tolerance test, an HbA1c of 6.5% or higher, or a random plasma glucose of 200 mg/dL or higher in a patient with classic symptoms or hyperglycemic crisis.' },
  { para: 'Glucemia y HbA1c: la prediabetes', pmid: '28613650', frase: 'Prediabetes is defined as fasting plasma glucose 100 to 125 mg/dL, 2-hour plasma glucose 140 to 199 mg/dL, or HbA1c 5.7% to 6.4%.' },
  { para: 'Glucemia: −0,15 ≈ 70 y −0,3 ≈ 54 (los cita)', pmid: '42383405', frase: 'classified as level 1 (54-69 mg/dL), level 2 (<54 mg/dl), or level 3 (any hypoglycemic episode characterized by altered mental and/or physical functioning requiring assistance)' },
  { para: 'Glucemia +0,5 ≈ 250 (S4) y bicarbonato ≤ 18', pmid: '15887449', frase: 'A diagnosis of diabetic ketoacidosis requires the patient\'s plasma glucose concentration to be above 250 mg per dL (although it usually is much higher), the pH level to be less than 7.30, and the bicarbonate level to be 18 mEq per L or less.' },
  { para: 'Glucemia +0,4 ≈ 180: el umbral del riñón', pmid: '31770476', frase: 'The renal threshold for glucose (RTg) corresponds to a blood glucose level of ~180 mg/dL' },
  { para: 'Cetonas: cetosis desde 0,6', pmid: '28685968', frase: '242 (19.6%) had DK (blood ketone levels ≥0.6 mmol/L)' },
  { para: 'Cetonas < 0,6 y HbA1c < 5,7 (< 39 mmol/mol): rango de un laboratorio (U4)', pmid: '40786996', frase: 'a β-hydroxybutyrate level of 1.0 mmol/L (reference: <0.6 mmol/L), and a hemoglobin A1C level of 8% (64 mmol/mol) (reference: <5.7% [<39 mmol/mol])' },
  { para: 'Cetonas +0,15 ≈ 1,5: no se hace ejercicio (S-a)', pmid: '36537529', frase: 'Ketonemia ≥1.5 mmol/L is an absolute contraindication to initiation and continuation of physical exercise.' },
  { para: 'Cetonas +0,15 ≈ 1,5: el mismo corte en la tipo 1, sin limitarse a niños, con hiperglucemia o sospecha de falta de insulina (S-a, G9b; V5 de la G9c)', pmid: '43081385', frase: 'Exercise should be deferred and ketones assessed in the setting of marked hyperglycemia or suspected insulin deficiency; blood ketones ≥1.5 mmol/L are a clear reason to avoid exercise until metabolic correction' },
  { para: 'Cetonas +0,35 ≈ 3,0 (umbral de la 442)', pmid: '18184896', frase: 'A HCO(3) level of 18 mEq/l corresponded with betaOHB levels of 3.0 and 3.8 mmol/l in children and adults, respectively.' },
  { para: 'HbA1c desde la glucosa media (ADAG)', pmid: '18540046', frase: 'Linear regression analysis between the A1C and AG values provided the tightest correlations (AG(mg/dl) = 28.7 x A1C - 46.7, R(2) = 0.84, P < 0.0001), allowing calculation of an estimated average glucose (eAG) for A1C values.' },
  { para: 'HbA1c: vale en las dos diabetes', pmid: '18540046', frase: 'A1C levels can be expressed as eAG for most patients with type 1 and type 2 diabetes.' },
  { para: 'HbA1c en mmol/mol', pmid: '29921132', frase: 'at 48 and 75 mmol/mol (6.5 and 9.0% NGSP)' },
  { para: 'Péptido C: cortes de la tipo 1 y la tipo 2', pmid: '40781799', frase: '<0.2 nmol/L C-peptide levels suggest the presence of type 1 DM while C-peptide levels >0.6 nmol/L indicate type 2 DM.' },
  { para: 'Péptido C: los cortes son para quien ya tiene diabetes (Z3)', pmid: '23413806', frase: 'The key current clinical role of C-peptide is to assist classification and management of insulin-treated patients.' },
  { para: 'Péptido C: rango de un laboratorio', pmid: '30027696', frase: 'Reference intervals of insulin and C-peptide were 7.64-70.14 pmol/L and 0.17-0.85 nmol/L, respectively.' },
  { para: 'Bicarbonato: gravedad de la cetoacidosis', pmid: '41375809', frase: 'mild (pH 7.25-7.30; HCO3- 15-18 mmol/L), moderate (pH 7.00-7.24; HCO3- 10-15 mmol/L), and severe (pH < 7.00; HCO3- < 10 mmol/L)' },
  { para: 'Lactato: normal < 2, leve 2–4 (U6)', pmid: '34224051', frase: 'Three subgroups were defined based on the initial lactate levels: (i) normal group (< 2 mmol/L), (ii) mild group (2-4 mmol/L), and (iii) severe group (> 4 mmol/L).' },
  { para: 'Lactato: la acidosis láctica de la metformina', pmid: '36040976', frase: 'MALA was defined by a history of metformin administration, metabolic acidosis (arterial blood gas pH <7.35 or HCO3 <15 mmol/L), and elevated plasma lactate level (>5 mmol/L).' },
  { para: 'Lactato: ejercicio y estrés', pmid: '24703052', frase: 'An increased blood lactate concentration is common during physiological (exercise) and pathophysiological stress (stress hyperlactataemia).' },
  { para: 'Potasio 3,5–5,0 (anclas compartidas)', pmid: '30036897', frase: 'Changes in the blood serum potassium concentration are defined as hypokalemia (< 3,5 mmol/l) or hyperkalemia (> 5,0 mmol/l).' },
  { para: 'Natremia: rango y clases (anclas compartidas)', pmid: '41493707', frase: 'serum sodium concentrations categorized as normal (135–145 mmol/L), mild hyponatremia (130–134 mmol/L), moderate hyponatremia (125–129 mmol/L), and profound hyponatremia (< 125 mmol/L)' },
  { para: 'Creatinina (KDIGO 1, anclas compartidas)', pmid: '33931017', frase: 'a mild injury corresponds to a KIDIGO stage 1, characterized by an increase in creatinine of at least 0.3 mg/dl within a 48-h window or 1.5 to 1.9 times the baseline level within the first week post-surgery' },
];
