import type { Frase } from '../../motor/tipos';
import type { ValorOrientativo } from '../../motor/valores';
import { valoresOrientativos as deLaNatremia } from '../natremia/valores';

/**
 * Valores orientativos de la insuficiencia cardíaca (fase IC8b). Propuesta y
 * fuentes en docs/insuficiencia-cardiaca/valores-orientativos.md; revisión de
 * Fable 5.2 en docs/insuficiencia-cardiaca/revision-ic8-fable.md (U1–U14),
 * aprobada por Edu el 27 nov 2026 con las opciones principales. Es una capa de
 * vista, como datos del tema: el motor no cambia.
 *
 * - U1: natremia, potasio, creatinina, sodio urinario y diuresis con las anclas
 *   de la natremia y la hipertensión: el mismo paciente sale igual en los tres temas.
 * - U2: el NT-proBNP con interpolación logarítmica (10 · 25 · 50 · 1000 ·
 *   10 000) y dos cifras significativas: el 125 cae donde empieza «↑» y el
 *   900–1000, donde empieza «↑↑». U7: sin cifra en «Minutos», «Horas» y la sesión.
 * - U3: la presión capilar pulmonar con anclas 3 · 7 · 12 · 22 · 35: «húmedo»
 *   (v ≥ 0,15) empieza en 15 mmHg, el límite de lo normal en reposo.
 * - U4: el índice cardíaco con las anclas del borrador y la frase «frío no es 2,2».
 * - U5: la FEVI con anclas 15 · 30 · 60 · 68 · 75 (40 % en v ≈ −0,33).
 * - U6: el potasio con los pilares, aclarado. U8: la capacidad como banda sin
 *   cifra (VO2 pico), con el límite dicho. U9: el corte del sodio urinario tras
 *   el diurético. U11: en «Horas», partida y final de la presión capilar, la
 *   natremia y el potasio. V9: las presiones arteriales no se traducen.
 *
 * Revisión de los textos de Fable 5.2 en la IC8c (revision-ic8c-fable.md,
 * Z10–Z16), aprobada por Edu el 27 nov 2026 y aplicada en la IC8d: las
 * aclaraciones dicen lo que dicen sus frases, «Horas» sin «apenas» (Z11), el
 * rango normal del índice cardíaco con frase (Z13) y la flecha sola en la nota (Z16).
 */
const BANDAS = (nombres: [string, string, string, string, string], intervalos?: (string | undefined)[]) =>
  [-0.5, -0.15, 0.15, 0.5, undefined].map((hasta, i) => ({ hasta, texto: nombres[i], intervalo: intervalos?.[i] }));

export const valoresOrientativos: Record<string, ValorOrientativo> = {
  ntprobnp: {
    unidad: 'pg/mL', normal: '< 125',
    aclaracion: 'fuera de la urgencia, por debajo de 125 la insuficiencia cardíaca es poco probable; en la urgencia, por debajo de 300 prácticamente se descarta, y la apoyan valores por encima de 450, 900 o 1800 según la edad (menos de 50, de 50 a 75 y más de 75 años). Sube con la edad, con la enfermedad renal y con la fibrilación auricular; la obesidad lo baja',
    anclas: [10, 25, 50, 1000, 10000], modo: 'numero', paso: 1, interpolacion: 'log', cifras: 2,
    // U7: el modelo no tiene la vida media del péptido.
    sinCifra: { minutos: 'tarda horas en subir', horas: 'en el paciente cambia más despacio', sesion: 'no se mide durante la sesión' },
  },
  fevi: {
    unidad: '%', normal: '≥ 50',
    aclaracion: 'reducida hasta 40 %, ligeramente reducida de 41 a 49 % y conservada desde 50 %. «Mejorada»: la que estaba en 40 % o menos, sube al menos 10 puntos y pasa de 40 %',
    anclas: [15, 30, 60, 68, 75], modo: 'numero', paso: 1,
  },
  presionLlenado: {
    unidad: 'mmHg', normal: '< 15',
    aclaracion: 'como presión capilar pulmonar, en reposo. En el catéter, la congestión se marca por encima de 18; en el esfuerzo, llegar a 25 o más apoya el diagnóstico de FE conservada. En la clínica se estima con la exploración, no con un catéter',
    anclas: [3, 7, 12, 22, 35], modo: 'numero', paso: 1, conPartida: true,
  },
  gc: {
    unidad: 'L/min/m²', normal: '≈ 2,6–4,2',
    // U4
    aclaracion: 'como índice cardíaco, en reposo. El simulador llama «frío» a cualquier gasto por debajo de lo normal; el corte clásico del catéter, 2,2 L/min/m², es mucho más bajo: aquí es la flecha doble',
    anclas: [1.5, 2.2, 3.0, 5.0, 8.0], modo: 'numero', paso: 0.1,
  },
  natremia: {
    ...deLaNatremia.natremia,
    aclaracion: 'en la insuficiencia cardíaca la hiponatremia (por debajo de 135) es frecuente al ingreso y se asocia a peor pronóstico; suele ser por dilución',
  },
  potasio: {
    ...deLaNatremia.potasio, conPartida: true,
    // U6
    aclaracion: 'en la insuficiencia cardíaca, el más seguro está entre 4,2 y 5,0. Con los pilares el simulador lo deja en 5,0–5,4 en todos los pacientes; en un ensayo del antagonista, solo un 12 % pasó de 5,5',
  },
  creatinina: deLaNatremia.creatinina,
  sodioU: {
    ...deLaNatremia.sodioU,
    // U9
    aclaracion: 'en una muestra aislada no tiene rango normal: depende de la sal y del diurético. Por debajo de 30 el riñón guarda sodio. A las pocas horas de un diurético de asa por la vena, por debajo de 50–70 mmol/L la respuesta es insuficiente',
  },
  diuresis: deLaNatremia.diuresis,
  capacidad: {
    unidad: 'mL/kg/min', normal: 'según la edad y el sexo',
    // U8
    aclaracion: 'como consumo de oxígeno pico (VO₂ pico). Por debajo de 14 es muy baja (el corte clásico para valorar el trasplante). El simulador exagera la subida con el entrenamiento: en el mayor ensayo la mejora fue modesta, de unos 0,4 mL/kg/min de mediana, y aun así se asoció a mejor pronóstico',
    anclas: [8, 14, 28, 36, 45], modo: 'banda', paso: 1,
    bandas: BANDAS(['muy baja', 'baja', 'normal para la edad', 'alta', 'muy alta'], ['≤ 14', '≈ 14–20']),
  },
};

/** Nota fija de la opción en Ajustes (U14 de la revisión de la IC8; como la U11 de la natremia). */
export const notaValores =
  'El simulador calcula flechas, no cifras. Con esta opción, cada flecha se traduce a una cifra típica para dar una idea del orden de magnitud. Una flecha sola («↑» o «↓») dice hacia dónde se mueve el valor, y la cifra puede seguir dentro de lo normal. Son cifras orientativas: sirven para situar el cuadro, no para decidir sobre un paciente. El NT-proBNP no lleva cifra en «Minutos», en «Horas» ni durante la sesión: en el paciente cambia más despacio que en el simulador.';

/**
 * Frases que respaldan las anclas, las bandas y las aclaraciones (tabla de
 * fuentes de docs/insuficiencia-cardiaca/valores-orientativos.md, sin la 30600580,
 * U9; con las nuevas de U6 y U9 y, para las anclas compartidas, las de la
 * natremia). Se cotejan con `npm run cotejar -- insuficiencia-cardiaca`.
 */
export const fuentesValores: (Frase & { para: string })[] = [
  { para: 'NT-proBNP: refleja las presiones de llenado', pmid: '31222929', frase: 'NPs are reasonable surrogates for intracardiac volumes and filling pressures.' },
  { para: 'NT-proBNP: cortes más altos en la urgencia', pmid: '31222929', frase: 'Optimal NP cut-off concentrations for the diagnosis of acute HF (very high filling pressures) in patients presenting to the emergency department with acute dyspnoea are higher compared with those used in the diagnosis of chronic HF in patients with dyspnoea on exertion (mild increase in filling pressures at rest).' },
  { para: 'NT-proBNP: la obesidad lo baja', pmid: '31222929', frase: 'Obese patients have lower NP concentrations, mandating the use of lower cut-off concentrations (about 50% lower).' },
  { para: 'NT-proBNP: 450, 900 y 1800 según la edad', pmid: '16293638', frase: 'An optimal strategy to identify acute HF was to use age-related cut-points of 450, 900, and 1800 pg/mL for ages <50, 50-75, and >75, which yielded 90% sensitivity and 84% specificity for acute HF.' },
  { para: 'NT-proBNP: 300 descarta la aguda', pmid: '16293638', frase: 'An age-independent cut-point of 300 pg/mL had 98% negative predictive value to exclude acute HF.' },
  { para: 'NT-proBNP: > 5180, peor pronóstico', pmid: '16293638', frase: 'Among those with acute HF, a presenting NT-proBNP concentration >5180 pg/mL was strongly predictive of death by 76 days' },
  { para: 'NT-proBNP: 125 fuera de la urgencia', pmid: '36543554', frase: 'The ESC NT-proBNP threshold ≥125 pg/mL had a sensitivity of 94.6%' },
  { para: 'NT-proBNP: sube con la edad (mayores)', pmid: '41143903', frase: 'More than 50% of healthy subjects aged 70 years and older have NT-proBNP values above the decision-making cut-off at 125 pg/mL, potentially causing unnecessary further diagnostics and referrals.' },
  { para: 'Péptidos: suben con la edad (BNP, de apoyo)', pmid: '12225726', frase: 'With both assays, BNP increased significantly with age and was significantly higher in women than men, leading to age-, gender-, and assay-specific reference ranges.' },
  { para: 'NT-proBNP: la enfermedad renal', pmid: '15689309', frase: 'In renal insufficiency, the interpretation of the increase in these two peptide concentrations may be difficult, particularly with the NT-proBNP which is mainly excreted by the kidneys.' },
  { para: 'NT-proBNP: la fibrilación auricular', pmid: '16919342', frase: 'Brain natriuretic peptides are elevated in patients with systolic heart failure (HF) as well as in patients with atrial fibrillation (AF) and normal left ventricular ejection fraction (LVEF) and are strong predictors of death in HF patients.' },
  { para: 'FEVI: las cuatro categorías', pmid: '33663906', frase: 'The classification includes HF with reduced EF (HFrEF): HF with an LVEF of ≤40%; HF with mildly reduced EF (HFmrEF): HF with an LVEF of 41% to 49%; HF with preserved EF (HFpEF): HF with an LVEF of ≥50%; and HF with improved EF (HFimpEF): HF with a baseline LVEF of ≤40%, a ≥10-point increase from baseline LVEF, and a second measurement of LVEF of >40%.' },
  { para: 'Presión capilar e índice: los cortes 18 y 2,2 (los cita)', pmid: '10190514', frase: 'subset I: normal hemodynamics (CI >2.2 L/min/m2, PA wedge pressure < or =18 mm Hg); subset II: pulmonary congestion (CI >2.2 L/min/m2, PA wedge pressure >18 mm Hg); subset III: peripheral hypoperfusion (CI < or =2.2 L/min/m2, PA wedge pressure < or =18 mm Hg); and subset IV: pulmonary congestion and peripheral hypoperfusion (CI < or =2.2 L/min/m2, PA wedge pressure >18 mm Hg).' },
  { para: 'Presión capilar: < 15 en reposo', pmid: '20543134', frase: 'normal resting hemodynamics (mean pulmonary artery pressure <25 mm Hg and pulmonary capillary wedge pressure [PCWP] <15 mm Hg)' },
  { para: 'Presión capilar: ≥ 25 en el esfuerzo', pmid: '20543134', frase: 'The exercise PCWP was used to classify patients as having HFpEF (PCWP ≥25 mm Hg) (n=32) or noncardiac dyspnea (PCWP <25 mm Hg) (n=23).' },
  { para: 'Perfiles con la exploración', pmid: '12767667', frase: 'profile A, patients with no evidence of congestion or hypoperfusion (dry-warm, n = 123); profile B, congestion with adequate perfusion (wet-warm, n = 222); profile C, congestion and hypoperfusion (wet-cold, n = 91); and profile L, hypoperfusion without congestion (dry-cold, n = 16).' },
  { para: 'Índice cardíaco ≤ 2,2', pmid: '12724481', frase: 'a depressed cardiac index (<or=2.2 liters per minute per square meter)' },
  // Z13 de la IC8c: un caso clínico que cita el rango de referencia de su laboratorio.
  { para: 'Índice cardíaco: normal ≈ 2,6–4,2 (lo cita)', pmid: '33690260', frase: 'The cardiac index was calculated to be 0.8 L/min/m² (normal range 2.6-4.2 L/min/m²), which confirmed cardiogenic shock due to myxedema coma.' },
  { para: 'Natremia: < 135 al ingreso', pmid: '17309900', frase: 'Admission serum sodium levels were analysed both as a continuous variable and by grouping patients with admission Na < 135 and Na > or = 135 mmol/L.' },
  { para: 'Natremia: la hiponatremia se asocia a peor pronóstico', pmid: '17309900', frase: 'Hyponatraemia in hospitalized patients with heart failure is relatively common and is associated with longer hospital stays and higher in-hospital and early post-discharge mortality.' },
  { para: 'Natremia: hiponatremia < 135 (anclas de la natremia)', pmid: '24569125', frase: 'Hyponatraemia, defined as a serum sodium concentration <135 mmol/l, is the most common disorder of body fluid and electrolyte balance encountered in clinical practice.' },
  { para: 'Natremia: rango y clases (anclas de la natremia)', pmid: '41493707', frase: 'serum sodium concentrations categorized as normal (135–145 mmol/L), mild hyponatremia (130–134 mmol/L), moderate hyponatremia (125–129 mmol/L), and profound hyponatremia (< 125 mmol/L)' },
  { para: 'Potasio 3,5–5,0 (anclas compartidas)', pmid: '30036897', frase: 'Changes in the blood serum potassium concentration are defined as hypokalemia (< 3,5 mmol/l) or hyperkalemia (> 5,0 mmol/l).' },
  { para: 'Potasio: 4,2–5,0 en la insuficiencia', pmid: '42206478', frase: 'In terms of safety, the optimal serum potassium concentration in both HFrEF and HFpEF appears to be in the range 4.2-5.0 mmol/L.' },
  { para: 'Potasio: la hipopotasemia empeora el pronóstico', pmid: '42206478', frase: 'In HFrEF, hypokalaemia is strongly associated with worse outcomes and should be avoided.' },
  { para: 'Potasio: la hiperpotasemia leve no empeora el pronóstico', pmid: '42206478', frase: "The lowest risk for all outcomes was observed within the baseline serum potassium range of 4.2-5.0 mmol/L, but even 'mild hyperkalaemia' (5.0-5.5 mmol/L) was not associated with worse outcomes in HFrEF." },
  { para: 'Potasio: > 5,5 con la eplerenona (un 12 %)', pmid: '21073363', frase: 'A serum potassium level exceeding 5.5 mmol per liter occurred in 11.8% of patients in the eplerenone group and 7.2% of those in the placebo group (P<0.001).' },
  { para: 'Potasio: el antagonista dobla la hiperpotasemia', pmid: '24716680', frase: 'Treatment with spironolactone was associated with increased serum creatinine levels and a doubling of the rate of hyperkalemia (18.7%, vs. 9.1% in the placebo group) but reduced hypokalemia.' },
  { para: 'Potasio: el bloqueo del eje con el riñón enfermo', pmid: '16493245', frase: 'Renal failure and hyperkalemia are the most important complications of suppression of the renin-angiotensin-aldosterone system (RAAS), and an increase in hospital admissions and death from hyperkalemia after publication of the RALES trial illustrates the danger of "casual" use of neurohormonal blockers.' },
  { para: 'Potasio: hipopotasemia con asa y tiazida', pmid: '40590131', frase: 'The incidence of hypokalemia was significantly higher in the HCTZ group (compared with the placebo group) at 48 and 96 hours after randomization, and at discharge (P<0.001).' },
  { para: 'Creatinina (KDIGO 1, anclas compartidas)', pmid: '33931017', frase: 'a mild injury corresponds to a KIDIGO stage 1, characterized by an increase in creatinine of at least 0.3 mg/dl within a 48-h window or 1.5 to 1.9 times the baseline level within the first week post-surgery' },
  { para: 'Creatinina: la congestión venosa', pmid: '19215833', frase: 'Venous congestion is the most important hemodynamic factor driving WRF in decompensated patients with advanced heart failure.' },
  { para: 'Sodio urinario < 30 (bandas de la natremia)', pmid: '35602488', frase: 'Although a low urine sodium of <30 mmol/L is highly suggestive of hypovolemic hyponatremia and good response to saline infusion' },
  { para: 'Sodio urinario < 70 tras el diurético', pmid: '37640861', frase: 'In the natriuresis-guided arm, natriuresis was determined at set timepoints, prompting treatment intensification if spot urinary sodium levels were <70 mmol l-1.' },
  { para: 'Sodio urinario < 50 tras el diurético', pmid: '38632053', frase: 'Diuretic insufficiency was defined as UNa <50 mmol/L.' },
  { para: 'VO2 pico: clases de Weber', pmid: '6804111', frase: 'As the severity of heart failure increased from class A to D, there was a progressive decrease in exercise capacity (from 1157 +/- 154 to 373 +/- 157 seconds) and maximum VO2 (23 +/- 3.2 to 8.4 +/- 1.5 ml/min/kg).' },
  { para: 'VO2 pico: 14, el corte del trasplante', pmid: '1999029', frase: 'These data suggest that cardiac transplantation can be safely deferred in ambulatory patients with severe left ventricular dysfunction and peak exercise VO2 of more than 14 ml/min/kg.' },
  { para: 'VO2 pico: la subida del entrenamiento es pequeña', pmid: '22773109', frase: 'Median peak VO(2) in the combined sample increased from 15.0 (11.9-18.0 Q1-Q3) to 15.4 (12.3-18.7 Q1-Q3) mL·kg(-1)·min(-1).' },
  { para: 'VO2 pico: y aun así se asocia a mejor pronóstico', pmid: '22773109', frase: 'Among patients with chronic systolic heart failure, a modest increase in peak VO(2) over 3 months was associated with a more favorable outcome.' },
  { para: 'Entrenamiento para el paciente estable', pmid: '19351941', frase: 'Guidelines recommend that exercise training be considered for medically stable outpatients with heart failure.' },
];
