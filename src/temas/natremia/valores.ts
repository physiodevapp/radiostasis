import type { Frase } from '../../motor/tipos';
import type { ValorOrientativo } from '../../motor/valores';
import { valoresOrientativos as deLaHipertension } from '../hipertension/valores';

/**
 * Valores orientativos de la natremia (fase N8). Propuesta y fuentes en
 * docs/natremia/valores-orientativos.md; revisión de Fable 5.2 en
 * docs/natremia/revision-n8-fable.md (U1–U12), aprobada por Edu el 27 nov 2026
 * con las opciones principales. Es una capa de vista, como datos del tema: el
 * motor no cambia.
 *
 * - U1: las anclas de la hipertensión en los analitos que comparten los dos
 *   temas (natremia 120 · 130 · 140 · 146 · 160; osmolaridad, potasio,
 *   creatinina y renina, iguales). El mismo paciente sale casi igual en los dos.
 * - Con cifra: natremia, osmolaridad plasmática efectiva, potasio y creatinina.
 *   Con banda: osmolaridad urinaria (U5, intervalo solo en «muy diluida»), sodio
 *   urinario (U6 y Z5 de la N8c: el corte de 30 en «muy bajo» y en la banda
 *   normal, no en las altas), diuresis (U7, en
 *   «Horas» solo la palabra, con palabras neutras) y renina. Sin traducción
 *   (U8): ADH, aldosterona (no está en el panel), sed, volúmenes, agua y sodio
 *   corporales, célula del cerebro y sudor.
 * - U9: en «Horas» la natremia muestra la partida, el final y la diferencia.
 * - U12: la osmolaridad aclara por qué se separa de la natremia en la hiperglucemia.
 */
const BANDAS = (nombres: [string, string, string, string, string], intervalos?: (string | undefined)[]) =>
  [-0.5, -0.15, 0.15, 0.5, undefined].map((hasta, i) => ({ hasta, texto: nombres[i], intervalo: intervalos?.[i] }));

export const valoresOrientativos: Record<string, ValorOrientativo> = {
  natremia: {
    unidad: 'mmol/L', normal: '135–145',
    aclaracion: 'hiponatremia por debajo de 135 (profunda por debajo de 125) e hipernatremia por encima de 145 (grave por encima de 160)',
    anclas: [120, 130, 140, 146, 160], modo: 'numero', paso: 1, conPartida: true,
  },
  osmP: {
    unidad: 'mOsm/kg', normal: '275–295',
    aclaracion: 'tonicidad: la osmolaridad que mueve agua (la urea no cuenta). En la hiperglucemia la glucosa saca agua de las células y baja el sodio; la diuresis que provoca se lleva agua y lo vuelve a subir: por eso la natremia y la osmolaridad se separan',
    anclas: [245, 265, 285, 297, 325], modo: 'numero', paso: 5,
  },
  osmU: {
    unidad: 'mOsm/kg', normal: '50–1200',
    aclaracion: 'según lo que se beba; se interpreta junto con la osmolaridad del plasma. Por debajo de 100 es la orina más diluida posible; en la polidipsia de larga evolución puede quedar algo por encima',
    anclas: [100, 250, 600, 800, 1000], modo: 'banda', paso: 50,
    bandas: BANDAS(['muy diluida', 'diluida', 'intermedia', 'concentrada', 'muy concentrada'], ['≈ < 100']),
  },
  sodioU: {
    unidad: 'mmol/L', normal: '> 30',
    aclaracion: 'en una muestra aislada no tiene rango normal: depende de la sal y del agua. Por debajo de 30 el riñón guarda sodio porque falta volumen. En una orina muy diluida el sodio por litro también es bajo: se mira junto con la osmolaridad urinaria',
    anclas: [10, 20, 50, 100, 150], modo: 'banda', paso: 5,
    bandas: BANDAS(['muy bajo', 'bajo', 'normal', 'alto', 'muy alto'], ['< 30', undefined, '> 30']),
  },
  potasio: deLaHipertension.potasio,
  creatinina: deLaHipertension.creatinina,
  diuresis: {
    ...deLaHipertension.diuresis,
    // U7: el día de la prueba o las primeras horas de un tratamiento, sin cifra en mL/día ni «oliguria».
    bandasHoras: ['muy escasa', 'escasa', 'normal', 'abundante', 'muy abundante'],
  },
  renina: deLaHipertension.renina,
};

/** Nota fija de la opción en Ajustes (U11 de la revisión de la N8 y Z4 de la N8c; cubre la U2). */
export const notaValores =
  'El simulador calcula flechas, no cifras. Con esta opción, cada flecha se traduce a una cifra típica para dar una idea del orden de magnitud. Una flecha sola («↑» o «↓») dice hacia dónde se mueve el valor, y la cifra puede seguir dentro de lo normal: en la natremia, «↓» empieza en ≈ 137 mmol/L y no siempre es una hiponatremia (< 135). No es el valor de un paciente ni sirve para calcular cuánto corregir.';

/**
 * Frases que respaldan las anclas, las bandas y las aclaraciones (tabla de
 * fuentes de docs/natremia/valores-orientativos.md, sin la [25] ni la [38], U10,
 * y con 27156758 para la definición de la hipernatremia). Se cotejan con
 * `npm run cotejar -- natremia`.
 */
export const fuentesValores: (Frase & { para: string })[] = [
  { para: 'Natremia: hiponatremia < 135', pmid: '24569125', frase: 'Hyponatraemia, defined as a serum sodium concentration <135 mmol/l, is the most common disorder of body fluid and electrolyte balance encountered in clinical practice.' },
  { para: 'Natremia: rango y clases', pmid: '41493707', frase: 'serum sodium concentrations categorized as normal (135–145 mmol/L), mild hyponatremia (130–134 mmol/L), moderate hyponatremia (125–129 mmol/L), and profound hyponatremia (< 125 mmol/L)' },
  { para: 'Natremia: hipernatremia > 145', pmid: '27156758', frase: 'Hypernatremia is defined as a serum sodium level above 145 mmol/L.' },
  { para: 'Natremia: hipernatremia grave > 160', pmid: '37560549', frase: 'When the serum sodium level surpasses 160 mmol/L and 190 mmol/L, it is classified as severe and extreme hypernatremia, respectively.' },
  { para: 'Natremia del SIADH ≈ 127', pmid: '32879954', frase: 'Median baseline pNa was similar in the 2 groups [127 mmol/L (interquartile range [IQR] 126-129) FR and 128 mmol/L (IQR 126-129) NoTx, P = 0.36].' },
  { para: 'SIADH con restricción hídrica: +4', pmid: '32879954', frase: 'median pNa increased from baseline by 4 mmol/L (IQR 2-6) in FR' },
  { para: 'Diabetes insípida con agua: natremia normal', pmid: '36274908', frase: 'However, patients with central DI who have functioning thirst mechanisms and access to water may initially exhibit normal sodium levels.' },
  { para: 'Falta de agua en el mayor', pmid: '33765147', frase: 'Age-related physiology and physical/cognitive barriers to accessing water predispose older patients to developing hypernatraemia.' },
  { para: 'Vaptán y urea en «Horas»', pmid: '38652561', frase: 'After 12 hours, tolvaptan was associated with a significantly higher rate of serum sodium increase compared with urea (5.05 mEq/L vs 1.10 mEq/L; P = .001).' },
  { para: 'Ejercicio: ≤ 135 y ≤ 120', pmid: '15829535', frase: 'Thirteen percent had hyponatremia (a serum sodium concentration of 135 mmol per liter or less); 0.6 percent had critical hyponatremia (120 mmol per liter or less).' },
  { para: 'Límite de 10 en 24 horas', pmid: '35852524', frase: 'by no more than 10 mEq/L (correction limit) within the first 24 hours' },
  { para: '10–12 y 8 con riesgo alto', pmid: '41219109', frase: 'Current guidelines recommend limiting sodium correction to ≤ 10-12 mmol/L per 24 h (≤8 mmol/L in high-risk patients).' },
  { para: 'Quién es de riesgo alto', pmid: '41219109', frase: 'with highest risk in patients with severe hyponatremia (≤105 mmol/L), alcoholism, malnutrition, liver disease, or hypokalemia' },
  { para: 'Riesgo por natremia de partida', pmid: '42946956', frase: 'initial serum sodium ≤ 105 meq/L' },
  { para: 'Volver a bajar la natremia', pmid: '12861122', frase: 'When patients are overtreated, neurologic damage can be prevented by relowering the serum sodium (SNa) so that the daily increase in SNa remains below 10 mmol/L/24 hours.' },
  { para: 'SIADH: osmolaridad < 275 y orina > 100', pmid: '18617466', frase: 'low plasma osmolality (<275 mosmol/kg) and inappropriate urine concentration (urine osmolality >100 mosmol/kg) are of pathognomic value' },
  { para: 'SIADH: orina > 100', pmid: '37007374', frase: 'SIADH diagnosis is confirmed by decreased serum osmolality, inappropriately elevated urine osmolality (>100 mosmol/L), and elevated urine sodium (Na) levels.' },
  { para: 'SIADH: orina > 100 y sodio urinario > 40', pmid: '19769706', frase: 'The syndrome of inappropriate ADH (SIADH) should be suspected in any patient with euvolaemic hyponatraemia with a urine osmolality above 100 mOsm/kg and urine sodium concentration above 40 mEq/l.' },
  { para: 'Hiperglucemia: hiponatremia con osmolaridad alta', pmid: '19769706', frase: 'Hyponatraemia with a normal plasma osmolality usually indicates pseudohyponatraemia, while hyponatraemia because of a high plasma osmolality is typically caused by hyperglycaemia.' },
  { para: 'Sodio urinario > 30 en el SIADH', pmid: '2257702', frase: 'urine osmolality was not maximally dilute and urine sodium concentration was greater than 30 mmol/l (30 mEq/l) suggesting inappropriate antidiuretic hormone secretion (SIADH)' },
  { para: 'Sodio urinario < 30 en la hipovolemia', pmid: '35602488', frase: 'Although a low urine sodium of <30 mmol/L is highly suggestive of hypovolemic hyponatremia and good response to saline infusion' },
  { para: 'Sodio urinario > 130 en el SIADH grave', pmid: '35602488', frase: 'very high urine sodium concentrations (>130 mmol/L)' },
  { para: 'Polidipsia: orina < 200 con copeptina baja', pmid: '18984663', frase: 'The combined information of plasma copeptin less than 3 pmol/liter and urine osmolality less than 200 mOsm/kg ensured primary polydipsia in 100% of suspected patients.' },
  { para: 'Polidipsia: orina < 100 con sobrecarga de agua', pmid: '7458496', frase: 'Urine was dilute during this water load (37 to 95 mOsm/kg)' },
  { para: 'Dilución máxima en sanos', pmid: '11128062', frase: 'Both the patients and the control subjects excreted > 90% of the ingested water and lowered urine osmolality to < 100 mosmol/kg.' },
  { para: 'La polidipsia ingresada no siempre está < 100', pmid: '28556237', frase: 'Median serum sodium of all patients was 121 mmol/L (IQR 114-123), median urine osmolality 167 mmol/L (IQR 105-184)' },
  { para: 'Dieta pobre en solutos: orina al máximo de dilución', pmid: '9631849', frase: 'She had maximally dilute urine and undetectable vasopressin levels.' },
  { para: 'Orina y diuresis según lo que se bebe', pmid: '30566641', frase: 'urine osmolality was reduced from 879 (705, 996) to 384 (319, 502) mOsm · kg-1 (P < 0.001); urine volume increased from 1.06 (0.90, 1.20) to 2.27 (1.52, 2.67) L · d-1' },
  { para: 'Poliuria', pmid: '40294614', frase: 'hypotonic polyuria (>50 mL/kg bodyweight in 24 h and urine osmolality <800 mOsm/kg)' },
  { para: 'Ejercicio: < 135 y > 145', pmid: '28781178', frase: 'exercise-associated hyponatremia (EAH) (Na+ <135 mmol·L-1) and hypernatremia (Na+ >145 mmol·L-1)' },
  { para: 'Hipernatremia en ultras por etapas', pmid: '28781178', frase: 'Per-stage prevalence of hypernatremia was 35.2% (S1), 20.2% (S3), and 19.3% (S5) with a cumulative incidence of 52.3%.' },
  { para: 'Potasio 3,5–5,0', pmid: '30036897', frase: 'Changes in the blood serum potassium concentration are defined as hypokalemia (< 3,5 mmol/l) or hyperkalemia (> 5,0 mmol/l).' },
  { para: 'Clases de hipopotasemia', pmid: '36096723', frase: 'Hypokalemia can be divided into mild (potassium level 3.0 to 3.5 mmol/L), moderate (potassium level 2.5 to 3.0 mmol/L) and severe (potassium level < 2.5 mmol/L), respectively.' },
  { para: 'Potasio en la insuficiencia suprarrenal', pmid: '33761983', frase: 'Primary adrenal insufficiency (Addison\'s disease) is a rare medical condition usually associated with hyperkalemia or normokalemia.' },
  { para: 'Hiperpotasemia en la insuficiencia suprarrenal (niños)', pmid: '33247909', frase: 'Elevated adrenocorticotropic hormone (96.4%) was the most common laboratory finding followed by hyponatremia (55%), hyperkalemia (32.7%), and hypoglycemia (33.7%).' },
  { para: 'Creatinina (KDIGO 1)', pmid: '33931017', frase: 'a mild injury corresponds to a KIDIGO stage 1, characterized by an increase in creatinine of at least 0.3 mg/dl within a 48-h window or 1.5 to 1.9 times the baseline level within the first week post-surgery' },
  { para: 'Hiperglucemia: 2,4 mmol/L por cada 100 mg/dL', pmid: '10225241', frase: 'Overall, the mean decrease in serum sodium concentration averaged 2.4 meq/L for every 100 mg/dL increase in glucose concentration.' },
  { para: 'Sodio del sudor', pmid: '28332116', frase: 'whole-body sweat [Na+] is approximately 10-70 mmol/L' },
  { para: 'Osmolaridad efectiva > 300 en el estado hiperosmolar', pmid: '40690721', frase: 'Effective serum osmolarity > 300 mOsm/L was more sensitive than total serum osmolarity > 320 mOsm/L for diagnosing HHS.' },
  { para: 'Estado hiperosmolar: > 320', pmid: '25342831', frase: 'Current diagnostic HHS criteria include a plasma glucose level >600 mg/dL and increased effective plasma osmolality >320 mOsm/kg in the absence of ketoacidosis.' },
  { para: 'Sodio de la diarrea', pmid: '2701836', frase: 'the mean sodium loss is close to 40 mmol/l of stool in rotaviral diarrhoea, and to 60 mmol/l in diarrhoeas due to invasive pathogens' },
  { para: 'La sal mueve poco la natremia', pmid: '15557392', frase: 'plasma sodium of approximately 3 mmol/L' },
];
