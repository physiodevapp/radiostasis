import type { Escala, Interaccion } from '../../motor/tipos';

/**
 * Fase G8b (uso docente): notas de interacción entre causas e interacciones de
 * los tratamientos de la glucemia. Borrador en docs/glucemia/propuesta-g8.md
 * (apartados 3.2 y 3.3) y revisión de Fable 5.2 en
 * docs/glucemia/revision-g8-fable.md (T16–T27), aprobada por Edu el 3 dic 2026
 * con las opciones principales: las cinco notas, con `escalas` (T16), las
 * frases nuevas de la 3 (T17), el texto de la 2 (T18) y «el corticoide» en la
 * 4 (T5); y las siete interacciones, con el texto y las frases nuevas de la I1
 * (T20), la frase de más de la I4 (T23) y la condición de la I7 (T26).
 * Textos revisados por Fable 5.2 en la G8c (docs/glucemia/revision-g8c-fable.md,
 * Z7–Z10), aprobada por Edu el 3 dic 2026 con las opciones principales y
 * aplicada en la G8d.
 *
 * T16: dónde actúa cada rueda (comprobado en el modelo): el ayuno, los
 * corticoides y las cetonas del estrés agudo, desde «Días» (en «Minutos», nada);
 * la enfermedad renal, solo en estado estable (y en «Horas», con la partida
 * crónica). Una nota o una interacción con una de ellas no salta donde no actúa.
 *
 * Cada una lleva sus fuentes con la frase literal (`frases`), que
 * `npm run cotejar -- glucemia` coteja con PubMed. `tests/notas-glucemia.test.ts`
 * comprueba que saltan con su pareja y que el modelo sigue mostrando lo que cuentan.
 */
const SIN_MINUTOS: Escala[] = ['dias', 'estable', 'horas'];
const CON_RINON: Escala[] = ['estable', 'horas'];
const DIABETES = ['resistenciaInsulina', 'deficitInsulina'];

export const notas: Interaccion[] = [
  {
    id: 'dos-defectos', nivel: 'nota', titulo: 'Dos defectos',
    texto: 'La resistencia sola la compensa la célula β con más insulina. Si además falta célula β, ya no puede: la glucosa sube más que con cada defecto por separado. Es la diabetes tipo 2.',
    todas: ['resistenciaInsulina', 'deficitInsulina'],
    frases: [{ pmid: '32872570', frase: 'is caused by a combination of two primary factors: defective insulin secretion by pancreatic β-cells and the inability of insulin-sensitive tissues to respond appropriately to insulin.' }],
  },
  {
    // T18
    id: 'estres-deficit', nivel: 'nota', titulo: 'Un estrés agudo con poca insulina',
    texto: 'El estrés agudo (una infección, sobre todo) sube la adrenalina y el cortisol, que piden más insulina. Con poca reserva, la grasa se suelta y suben las cetonas: la infección es el desencadenante más frecuente de la cetoacidosis.',
    todas: ['estresAgudo', 'deficitInsulina'], escalas: SIN_MINUTOS,
    frases: [{ pmid: '18939392', frase: 'Diabetic ketoacidosis can be the initial presentation of diabetes mellitus or precipitated in known patients with diabetes mellitus by many factors, most commonly infection.' }],
  },
  {
    // T17: dos revisiones en lugar del caso clínico del borrador.
    id: 'ayuno-deficit', nivel: 'nota', titulo: 'Sin comer y con poca insulina',
    texto: 'Sin comer, la insulina baja y la grasa se suelta. Si además falta célula β, las cetonas pueden subir hasta acidificar la sangre aunque la glucosa no sea muy alta.',
    todas: ['ayuno', 'deficitInsulina'], escalas: SIN_MINUTOS,
    frases: [
      { pmid: '33995841', frase: 'The pathophysiology of euglycemic DKA involves a relative or absolute carbohydrate deficit, milder degree of insulin deficiency or resistance and increased glucagon/insulin ratio.' },
      { pmid: '27097605', frase: 'The possible etiology of euglycemic DKA includes the recent use of insulin, decreased caloric intake, heavy alcohol consumption, chronic liver disease and glycogen storage disorders.' },
    ],
  },
  {
    // T5: «el corticoide», no «el cortisol» (con corticoides de fuera el cortisol propio baja).
    id: 'corticoides-diabetes', nivel: 'nota', titulo: 'Corticoides sobre una diabetes',
    texto: 'El corticoide aumenta la resistencia y el hígado fabrica más glucosa. Con resistencia o poca célula β de antes, la glucosa sube mucho más. Si se toma por la mañana, sobre todo por la tarde y después de comer.',
    todas: ['corticoides'], alguna: DIABETES, escalas: SIN_MINUTOS,
    frases: [
      { pmid: '41621661', frase: 'Key mechanisms include enhanced insulin resistance, increased hepatic gluconeogenesis, and β-cell dysfunction.' },
      { pmid: '41621661', frase: 'Afternoon and postprandial hyperglycemia are typical due to the pharmacodynamics of once-daily morning glucocorticoids.' },
      { pmid: '37353344', frase: 'Individuals with increased genetic risk of T2D have a higher risk of glucocorticoid-induced hyperglycemia.' },
    ],
  },
  {
    id: 'rinon-peptido', nivel: 'nota', titulo: 'El riñón y el péptido C',
    texto: 'El riñón elimina el péptido C y parte de la insulina. Con la filtración baja, el péptido C sale más alto sin que el páncreas fabrique más: hay que leerlo sabiendo cómo filtra el riñón.',
    todas: ['caidaFiltracion'], alguna: DIABETES, escalas: CON_RINON,
    frases: [
      { pmid: '477046', frase: 'We have demonstrated persistently elevated serum C-peptide concentrations in patients with chronic renal failure on chronic hemodialysis.' },
      { pmid: '477046', frase: 'These observations suggest the existence of a defect in the renal clearance of C-peptide although an abnormality in C-peptide secretion cannot be excluded.' },
    ],
  },
];

/** Interacciones de los tratamientos (I1–I7 de la propuesta, con T20–T26). */
export const interacciones: Interaccion[] = [
  {
    // T20: el texto no dice «se baja o se deja»; dos frases de la pareja.
    id: 'sulfonilurea-insulina', nivel: 'precaucion', titulo: 'Sulfonilurea con insulina',
    texto: 'Las dos bajan la glucosa sin mirar cuánta hay: juntas dan más hipoglucemias, también de las que acaban en urgencias. Al juntarlas se revisan las dosis.',
    todas: ['sulfonilurea'], alguna: ['insulinaBasal', 'insulinaRapida'],
    frases: [
      { pmid: '29939502', frase: 'Use of combination therapy with insulin and sulfonylurea was highly associated with severe hypoglycemia (aOR, 15.09; 95% CI, 13.60-16.74).' },
      { pmid: '28156156', frase: 'Risk of hypoglycemia was highest with concomitant sulfonylurea and prandial or sliding-scale insulin.' },
      { pmid: '40813122', frase: 'Sulfonylureas, insulin, and dipeptidyl peptidase-4 inhibitors probably increase the risk of severe hypoglycaemia.' },
    ],
  },
  {
    id: 'sulfonilurea-rinon', nivel: 'precaucion', titulo: 'Sulfonilurea y riñón',
    texto: 'Con el riñón enfermo la sulfonilurea y la insulina duran más: la hipoglucemia es más frecuente y más larga. Algunas no se usan con la filtración baja.',
    todas: ['sulfonilurea', 'caidaFiltracion'], escalas: CON_RINON,
    frases: [
      { pmid: '25722307', frase: 'The risk for hypoglycemia is particularly high for the sulfonylureas glibenclamide and glimepiride and they are contraindicated once the GFR is < 60 ml/min/1.73 m2.' },
      { pmid: '33354145', frase: 'Females, patients who had diabetes mellitus of long duration, and those on antidiabetic drugs such as insulin and sulfonylureas were at risk of developing hypoglycemia in CKD as per narrative review.' },
    ],
  },
  {
    // T22 (P8): precaución; la enfermedad renal del tema no llega a 30 mL/min.
    id: 'metformina-rinon', nivel: 'precaucion', titulo: 'Metformina y riñón',
    texto: 'Con la filtración baja la metformina se acumula: se ajusta la dosis y por debajo de 30 mL/min no se usa.',
    todas: ['metformina', 'caidaFiltracion'], escalas: CON_RINON,
    frases: [
      { pmid: '32097995', frase: 'Metformin is contraindicated when the eGFR is <30 mL/min/1.73 m².' },
      { pmid: '38987983', frase: 'When eGFR is 30-60 mL/min/1.73m2, the dose should be reconsidered, and sick-days education provided.' },
    ],
  },
  {
    // T23: con la frase de 38835925.
    id: 'glp1-hipoglucemiantes', nivel: 'precaucion', titulo: 'GLP-1 con sulfonilurea o insulina',
    texto: 'El GLP-1 solo no da hipoglucemia, pero suma a las que sí la dan: a menudo hay que bajar la dosis de la sulfonilurea o de la insulina.',
    todas: ['glp1'], alguna: ['sulfonilurea', 'insulinaBasal', 'insulinaRapida'],
    frases: [
      { pmid: '26177483', frase: 'One benefit of GLP-1 receptor agonists is that they do not cause hypoglycemia when combined with metformin or thiazolidinediones, but the dose of concomitant sulphonylurea or insulin may have to be decreased to reduce the risk of hypoglycemic episodes.' },
      { pmid: '38835925', frase: 'Glucagon-like peptide-1 (GLP-1) agonist monotherapy has a low incidence of hypoglycemia, but when combined with insulin or sulfonylureas, patients have higher rates of hypoglycemia.' },
    ],
  },
  {
    // T24: como está; el glucagón solo actúa en «Horas».
    id: 'glucagon-ayuno', nivel: 'precaucion', titulo: 'Glucagón sin reserva',
    texto: 'El glucagón sube la glucosa vaciando el glucógeno del hígado. Tras días sin comer o con pocos hidratos casi no queda y el glucagón apenas la sube: hace falta glucosa.',
    todas: ['glucagonRescate', 'ayuno'], escalas: ['horas'],
    frases: [
      { pmid: '27797928', frase: 'The LCD reduces the treatment effect of glucagon on mild hypoglycemia.' },
      { pmid: '29393039', frase: 'We showed that the glucose response to low-dose glucagon was dose-dependent but was impaired during high blood levels of insulin, after one week of low carbohydrate diet and perhaps 8-9 hours after ethanol intake.' },
    ],
  },
  {
    // T25
    id: 'isglt2-ayuno', nivel: 'precaucion', titulo: 'iSGLT2 sin comer',
    texto: 'Sin comer, o con muy pocos hidratos, el iSGLT2 favorece las cetonas aunque la glucosa sea normal. En los días de enfermedad o de ayuno se deja hasta recuperarse.',
    todas: ['isglt2', 'ayuno'], escalas: SIN_MINUTOS,
    frases: [
      { pmid: '33244632', frase: 'The review has revealed that predisposing factors include (excess) alcohol consumption, female gender, starvation due to illness or fasting, withholding the use of SGLT2i for less than 48 h peri-operatively, and the existence of a variations in the expression of SGLT2 receptors.' },
      { pmid: '33244632', frase: 'Patients should be advised on "sick day rules," and if a patient becomes unwell while on an SGLT2i, they should be advised to withhold the medication for the duration of the intercurrent illness.' },
    ],
  },
  {
    // T26: la condición «si es una infección grave».
    id: 'metformina-estres', nivel: 'precaucion', titulo: 'Metformina y estrés agudo',
    texto: 'El estrés agudo sube el lactato y la metformina lo sube algo más. Si es una infección grave (sepsis), la metformina se deja hasta que pase.',
    todas: ['metformina', 'estresAgudo'],
    frases: [{ pmid: '38987983', frase: 'Metformin accumulation may increase the risk for lactic acidosis if concomitant risk factors for hyperlactataemia (liver or respiratory insufficiency, sepsis, acute heart failure) are present; in these conditions, metformin is contraindicated, even although the available evidence is reassuring.' }],
  },
];
