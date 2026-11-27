import type { Interaccion } from '../../motor/tipos';

/**
 * Fase IC8b (uso docente): notas de interacción entre causas e interacciones
 * de los tratamientos de la insuficiencia cardíaca. Borrador en
 * docs/insuficiencia-cardiaca/propuesta-ic8.md (apartados 3.2 y 3.3) y revisión
 * de Fable 5.2 en docs/insuficiencia-cardiaca/revision-ic8-fable.md (T14–T27),
 * aprobada por Edu el 27 nov 2026 con las opciones principales: las nueve
 * notas, con el texto nuevo de la 2 (T14), la 6 (T16) y la 9 (T17) y la frase
 * del mecanismo en la 5, la 6 y la 8 (T15); y las interacciones I3–I7 (T19–T23).
 * Textos revisados por Fable 5.2 en la IC8c (docs/insuficiencia-cardiaca/
 * revision-ic8c-fable.md, Z1, Z2 y Z5–Z8), aprobada por Edu el 27 nov 2026 con
 * las opciones principales y aplicada en la IC8d: las notas 4–8 dicen en qué
 * escala se ve lo que cuentan (Z1), que tarda años.
 *
 * Cada una lleva sus fuentes con la frase literal (`frases`), que
 * `npm run cotejar -- insuficiencia-cardiaca` coteja con PubMed.
 * `tests/notas-insuficiencia-cardiaca.test.ts` comprueba que saltan con su
 * pareja y que el modelo sigue mostrando lo que cuentan.
 */
const MECANISMO_FA = { pmid: '36069129', frase: 'This hemodynamic deterioration has been explained by several mechanisms such as the loss of atrial contraction, shortening of ventricular filling, or heart rhythm irregularity.' };
const RINON_PEPTIDO = { pmid: '15689309', frase: 'In renal insufficiency, the interpretation of the increase in these two peptide concentrations may be difficult, particularly with the NT-proBNP which is mainly excreted by the kidneys.' };
const PRONOSTICO_FA = { pmid: '12771006', frase: 'Individuals with AF or CHF who subsequently develop the other condition have a poor prognosis.' };

export const notas: Interaccion[] = [
  {
    id: 'dano-sal', nivel: 'nota', titulo: 'La sal descompensa',
    texto: 'Con el corazón enfermo, la sal de más solo sale cuando ya se ha acumulado mucho volumen. Comer salado es, con dejar el tratamiento, un desencadenante frecuente de ingreso.',
    todas: ['danoMiocardio', 'sal'], signo: { sal: 1 },
    frases: [{ pmid: '19781426', frase: 'Medication and dietary nonadherence are precipitating factors for heart failure (HF) hospitalization' }],
  },
  {
    // T14
    id: 'dano-sal-baja', nivel: 'nota', titulo: 'Muy poca sal',
    texto: 'Comer muy poca sal quita congestión, pero baja algo el gasto y sube la renina, como en el corazón sano. En pacientes estables que ya comían poca, bajarla aún más no redujo los ingresos ni las muertes.',
    todas: ['danoMiocardio', 'sal'], signo: { sal: -1 },
    frases: [
      { pmid: '35381194', frase: 'In ambulatory patients with heart failure, a dietary intervention to reduce sodium intake did not reduce clinical events.' },
      { pmid: '35381194', frase: 'a low sodium diet of less than 100 mmol (ie, <1500 mg/day)' },
    ],
  },
  {
    id: 'dano-rinon', nivel: 'nota', titulo: 'El corazón y el riñón',
    texto: 'El riñón enfermo retiene sodio y agua, y la congestión de las venas lo daña más. El NT-proBNP sube por los dos: con la creatinina alta, un NT-proBNP alto dice menos del corazón.',
    todas: ['danoMiocardio', 'caidaFiltracion'],
    frases: [
      { pmid: '19215833', frase: 'Venous congestion is the most important hemodynamic factor driving WRF in decompensated patients with advanced heart failure.' },
      RINON_PEPTIDO,
    ],
  },
  {
    id: 'edad-hipertension', nivel: 'nota', titulo: 'La edad y la hipertensión',
    texto: 'Cada una vuelve algo rígido el ventrículo; juntas, lo bastante para que se llene con presión alta aunque se contraiga bien. Es la FE conservada, la más frecuente en los mayores. La rigidez tarda años: se ve en «Estado estable».',
    todas: ['edad', 'hipertensionCronica'],
    frases: [{ pmid: '28602367', frase: 'Most elderly patients, particularly women, who have heart failure, have a preserved ejection fraction.' }],
  },
  {
    id: 'fibrilacion-hipertension', nivel: 'nota', titulo: 'La fibrilación en el ventrículo rígido',
    texto: 'El ventrículo rígido necesita la contracción de la aurícula y una diástole larga. La fibrilación rápida le quita las dos: sube mucho la presión de llenado y baja el gasto. La rigidez tarda años: no se ve en «Minutos» ni en «Días».',
    todas: ['fibrilacionAuricular', 'hipertensionCronica'],
    frases: [
      // T15
      MECANISMO_FA,
      { pmid: '41282304', frase: 'Rapid atrial fibrillation (rapid AF) often induces or exacerbates acute heart failure (HF).' },
      PRONOSTICO_FA,
    ],
  },
  {
    // T16
    id: 'fibrilacion-dano', nivel: 'nota', titulo: 'La fibrilación en el corazón débil',
    texto: 'En la FE reducida la fibrilación rápida quita parte del gasto que quedaba y, mantenida, debilita más el ventrículo. Cada una sola se equilibra; juntas, en «Estado estable» el simulador no encuentra equilibrio: es una descompensación.',
    todas: ['fibrilacionAuricular', 'danoMiocardio'],
    frases: [MECANISMO_FA, PRONOSTICO_FA],
  },
  {
    id: 'estenosis-hipertension', nivel: 'nota', titulo: 'Dos cargas a la vez',
    texto: 'La estenosis aórtica y la hipertensión obligan al ventrículo a empujar contra dos obstáculos seguidos. Engruesa más y se llena con más presión. La tensión alta no quiere decir que la estenosis sea leve. Tarda años: se ve en «Estado estable».',
    todas: ['estenosisAortica', 'hipertensionCronica'],
    frases: [{ pmid: '29658439', frase: 'These diseases represent two distinct forms of left ventricular systolic overload and in combination may be associated with disadvantageous left ventricular remodeling, increased mortality and heart failure.' }],
  },
  {
    id: 'estenosis-fibrilacion', nivel: 'nota', titulo: 'La fibrilación en la estenosis aórtica',
    texto: 'El ventrículo engrosado de la estenosis depende de la aurícula para llenarse. La fibrilación sube la presión de llenado y baja el gasto, y empeora el pronóstico. El engrosamiento tarda años: no se ve en «Minutos» ni en «Días».',
    todas: ['estenosisAortica', 'fibrilacionAuricular'],
    frases: [
      { pmid: '32276775', frase: 'Patients with severe AS and concomitant AF have a distinct and significantly worse hemodynamic profile compared to patients with SR associated with worse clinical outcome.' },
      MECANISMO_FA,
    ],
  },
  {
    // T17
    id: 'edad-rinon', nivel: 'nota', titulo: 'Dos motivos para un NT-proBNP alto',
    texto: 'El NT-proBNP sube con la edad y con la enfermedad renal aunque el corazón esté bien. Con las dos, puede pasar de 125 pg/mL sin congestión. Por eso en la urgencia los cortes suben con la edad.',
    todas: ['edad', 'caidaFiltracion'],
    frases: [
      { pmid: '41143903', frase: 'More than 50% of healthy subjects aged 70 years and older have NT-proBNP values above the decision-making cut-off at 125 pg/mL, potentially causing unnecessary further diagnostics and referrals.' },
      RINON_PEPTIDO,
      { pmid: '12225726', frase: 'With both assays, BNP increased significantly with age and was significantly higher in women than men, leading to age-, gender-, and assay-specific reference ranges.' },
    ],
  },
];

/** Texto de la I4 (T20): las dos entradas dicen lo mismo. */
const ASA_TIAZIDA = {
  nivel: 'precaucion' as const, titulo: 'Asa y tiazida',
  texto: 'Juntas sacan más líquido cuando el asa sola no basta, pero bajan el potasio y pueden empeorar la función del riñón. Hay que vigilar la analítica. En el simulador la creatinina no sube, y en «Horas» solo se ve la bajada del potasio.',
  frases: [
    { pmid: '36423214', frase: 'The addition of HCTZ to loop diuretic therapy improved diuretic response in patients with AHF.' },
    { pmid: '36423214', frase: 'Patients assigned to HCTZ more frequently presented impaired renal function' },
    { pmid: '40590131', frase: 'In patients treated with furosemide and HCTZ, it is advisable to add potassium supplements or a mineralocorticoid receptor antagonist.' },
  ],
};

/** Interacciones de los tratamientos nuevas de la IC8 (I3–I7); la I1 y la I2 (IC6b) están en `index.ts`. */
export const interaccionesIC8: Interaccion[] = [
  {
    // T19 (P8 A): el texto dice que el simulador enseña lo contrario del ensayo.
    id: 'ieca-ara2', nivel: 'precaucion', titulo: 'IECA con ARA-II',
    texto: 'Juntos no mejoran la supervivencia y dan más efectos adversos (tensión baja, riñón, potasio); con un antagonista de mineralocorticoides, más riesgo de potasio alto. El simulador no lo enseña: con los dos baja algo más la congestión y el potasio no cambia.',
    todas: ['ieca', 'ara2'],
    frases: [
      { pmid: '14610160', frase: 'Combining valsartan with captopril increased the rate of adverse events without improving survival.' },
      { pmid: '14610160', frase: 'The valsartan-and-captopril group had the most drug-related adverse events.' },
      { pmid: '16493245', frase: 'Renal failure and hyperkalemia are the most important complications of suppression of the renin-angiotensin-aldosterone system (RAAS), and an increase in hospital admissions and death from hyperkalemia after publication of the RALES trial illustrates the danger of "casual" use of neurohormonal blockers.' },
    ],
  },
  // T20: con el asa oral, en todas las escalas; con la intravenosa, que solo actúa en «Horas», solo ahí (revisión, apartado 5).
  { id: 'asa-tiazida', ...ASA_TIAZIDA, todas: ['tiazida', 'diureticoAsa'] },
  { id: 'asa-iv-tiazida', ...ASA_TIAZIDA, todas: ['tiazida', 'asaIntravenosa'], ninguna: ['diureticoAsa'], escalas: ['horas'] },
  {
    // T21
    id: 'nitroglicerina-estenosis', nivel: 'precaucion', titulo: 'Nitroglicerina en la estenosis aórtica',
    texto: 'El ventrículo de la estenosis depende de su llenado: si la nitroglicerina vacía las venas, el gasto y la tensión pueden caer. Se usa con mucha precaución.',
    todas: ['nitroglicerina', 'estenosisAortica'], escalas: ['horas'],
    frases: [
      { pmid: '12724481', frase: 'Vasodilators are considered to be contraindicated in patients with severe aortic stenosis because of concern that they may precipitate life-threatening hypotension.' },
      { pmid: '12724481', frase: 'However, vasodilators such as nitroprusside may improve myocardial performance if peripheral vasoconstriction is contributing to afterload.' },
    ],
  },
  {
    // T21: «si ya lo tomaba, se mantiene» (B-CONVINCED); sin «a dosis baja», que va en la ficha.
    id: 'betabloqueante-descompensacion', nivel: 'precaucion', // Z7 de la IC8c: el título no dice «descompensación» (salta con cualquier grado de daño).
    titulo: 'Betabloqueante recién empezado',
    texto: 'Recién empezado, el betabloqueante resta fuerza al corazón en las primeras horas: en plena descompensación baja más el gasto. Se empieza con el paciente estable. Si ya lo tomaba, en general se mantiene.',
    todas: ['betabloqueante', 'danoMiocardio'], escalas: ['horas'],
    frases: [
      { pmid: '41282304', frase: 'Nevertheless, HF guidelines clearly state that β-blockers should be used with caution during the acute decompensation phase to avoid the negative inotropic effect that may exacerbate the condition.' },
      { pmid: '19717851', frase: 'In conclusion, during ADHF, continuation of beta-blocker therapy is not associated with delayed or lesser improvement, but with a higher rate of chronic prescription of beta-blocker therapy after 3 months, the benefit of which is well established.' },
    ],
  },
  {
    // T23: nivel «nota» (en el edema de pulmón del hipertenso es lo que se pone); sin hablar de la congestión.
    id: 'nitroglicerina-fe-conservada', nivel: 'nota', titulo: 'Nitroglicerina en la FE conservada',
    // Z8 de la IC8c: dice con qué partida se ve y que el gasto puede bajar.
    texto: 'Con años de hipertensión el ventrículo es rígido y depende de su llenado (partida «Estado estable»). Al quitarle precarga, la tensión cae más que en la FE reducida y el gasto puede bajar en vez de mejorar. La nitroglicerina se usa, con la tensión vigilada.',
    todas: ['nitroglicerina', 'hipertensionCronica'], ninguna: ['danoMiocardio'], escalas: ['horas'],
    frases: [
      { pmid: '22281246', frase: 'As compared to patients with HFrEF, patients with HFpEF experience greater blood pressure reduction, less enhancement in cardiac output, and greater likelihood of stroke volume drop with vasodilators.' },
      { pmid: '22281246', frase: 'HFpEF patients were fourfold more likely than HFrEF to experience a reduction in stroke volume with nitroprusside (p < 0.0001), suggesting greater vulnerability to preload reduction.' },
    ],
  },
];
