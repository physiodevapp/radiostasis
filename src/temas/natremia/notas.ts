import type { Interaccion } from '../../motor/tipos';

/**
 * Fase N8 (uso docente): notas de interacción entre causas e interacciones de
 * los tratamientos de la natremia. Borrador en docs/natremia/propuesta-n8.md
 * (apartados 3.2 y 3.3) y revisión de Fable 5.2 en
 * docs/natremia/revision-n8-fable.md (T13–T21), aprobada por Edu el 27 nov 2026
 * con las opciones principales: nueve notas (la 10, edad y calor, se queda
 * fuera, T16), la 7 con el texto de la T14, y las cinco interacciones con la I1
 * solo con la polidipsia (T17), el límite del modelo en la I3 (T18) y frases
 * nuevas en la I4 (T19). Textos revisados en la N8c
 * (docs/natremia/revision-n8c-fable.md, Z8, Z9, Z11 y Z12).
 *
 * A diferencia de la hipertensión, cada una lleva sus fuentes con la frase
 * literal (`frases`), que `npm run cotejar -- natremia` coteja con PubMed.
 * `tests/notas-natremia.test.ts` comprueba que saltan con su pareja y que el
 * modelo sigue mostrando lo que cuentan.
 */
export const notas: Interaccion[] = [
  {
    id: 'polidipsia-solutos', nivel: 'nota', titulo: 'Pocos solutos, poca orina',
    texto: 'Cada litro de orina necesita un mínimo de solutos. Quien bebe mucho y come muy poco (mucha cerveza, «té con tostadas») no puede orinar todo lo que bebe, aunque su orina sea la más diluida posible: el agua de más se queda y la natremia baja.',
    todas: ['polidipsia', 'dietaSolutos'],
    frases: [
      { pmid: '9631849', frase: 'We postulated that the very low intake of solute limited her water excretion and caused the hyponatremia despite only a modest increase in fluid intake.' },
      { pmid: '18337482', frase: 'a decrement in solute intake markedly reduces the above-mentioned flexibility and puts the individual at risk for the unexpected development of hyponatremia' },
    ],
  },
  {
    id: 'edad-polidipsia', nivel: 'nota', titulo: 'La persona mayor diluye peor',
    texto: 'Con los años el riñón diluye y concentra peor la orina. Si una persona mayor bebe mucho, elimina peor el agua de más y la natremia baja más que en una joven.',
    todas: ['edad', 'polidipsia'],
    frases: [
      { pmid: '3885698', frase: 'These changes make the elderly patient more susceptible both to hyponatremic and to hypernatremic states.' },
      { pmid: '9050029', frase: 'Hyponatraemia (Nas < 130 mmol/l) is frequent among the elderly (7-11%) and is mainly due to water overload, which is usually iatrogenic.' },
    ],
  },
  {
    id: 'edad-agua', nivel: 'nota', titulo: 'Menos sed con la edad',
    texto: 'La persona mayor nota menos la sed y bebe menos de lo que pierde: con la misma falta de agua, la natremia sube más. Límite del simulador: no le baja la sed, que sale muy alta; solo hace que la natremia suba más.',
    todas: ['edad', 'accesoAgua'],
    frases: [
      { pmid: '12152926', frase: 'Elderly persons have decreased thirst, and therefore, ingest less amounts of water than their younger counterparts.' },
    ],
  },
  {
    id: 'diabetes-insipida-agua', nivel: 'nota', titulo: 'La sed compensa la diabetes insípida',
    texto: 'Mientras pueda beber, la sed repone el agua que se orina y la natremia apenas sube. Si no puede beber (inconsciente, sin acceso al agua), la natremia sube deprisa. Vale para la central y para la nefrogénica.',
    todas: ['accesoAgua'], alguna: ['adhAutonoma', 'diNefrogenica'], signo: { adhAutonoma: -1 },
    frases: [
      { pmid: '12152926', frase: 'Persistent hypernatremia, therefore, implies an inability to sense thirst or lack of access to water, since ingestion of water will prevent development of significant hypernatremia even in the absence of antidiuretic hormone release or lack of renal response to its effect.' },
      { pmid: '35771962', frase: 'resulting in a clinical syndrome of hypotonic polyuria with compensatory thirst' },
    ],
  },
  {
    id: 'perdidas-agua', nivel: 'nota', titulo: 'Sin agua, la diarrea sube el sodio',
    texto: 'Lo que se pierde por el intestino lleva menos sodio que el plasma. Si se bebe agua, la natremia baja; si no se puede beber, se pierde más agua que sodio y la natremia sube.',
    todas: ['perdidasDigestivas', 'accesoAgua'],
    frases: [
      { pmid: '2701836', frase: 'Although water loss may be high, the mean sodium loss is close to 40 mmol/l of stool in rotaviral diarrhoea' },
      { pmid: '30203382', frase: 'Hypernatremia usually follows hypotonic fluid losses due to osmotic diuresis (glycosuria) or lactulose-induced diarrhea.' },
    ],
  },
  {
    id: 'hiperglucemia-agua', nivel: 'nota', titulo: 'Hiperglucemia sin beber',
    texto: 'La glucosa arrastra agua por la orina. Si no se repone, se pierde más agua que sodio: la natremia pasa de baja a alta y la osmolaridad sube mucho. Es el estado hiperosmolar, sobre todo en personas mayores con diabetes tipo 2.',
    todas: ['hiperglucemia', 'accesoAgua'],
    frases: [
      { pmid: '32984372', frase: 'In hyperglycemia, hypertonicity results from solute (glucose) gain and loss of water in excess of sodium plus potassium through osmotic diuresis.' },
      { pmid: '28372715', frase: 'DKA is more common in young people with type 1 diabetes and HHS in adult and elderly patients with type 2 diabetes.' },
    ],
  },
  {
    // T14: la explicación de los solutos (la de `siadh-sal-baja` en la hipertensión) y la pérdida de sodio que muestra el modelo.
    id: 'siadh-sal-baja', nivel: 'nota', titulo: 'Poca sal empeora el SIADH',
    texto: 'Con la ADH alta, el agua que sale depende de los solutos que se eliminan: con poca sal se orina menos y se retiene más agua. Además, el riñón sigue perdiendo algo de sodio que la dieta no repone. La natremia baja más y el sodio urinario deja de estar alto.',
    todas: ['adhAutonoma', 'sal'], signo: { adhAutonoma: 1, sal: -1 },
    frases: [
      { pmid: '39009016', frase: 'Mild and asymptomatic hyponatraemia is treated with adequate solute intake (salt and protein) and initial FR with adjustments based on sNa levels.' },
    ],
  },
  {
    id: 'siadh-sal-alta', nivel: 'nota', titulo: 'La sal ayuda en el SIADH',
    texto: 'Más sal es más soluto que eliminar: el riñón lo saca con agua y la natremia sube. Por eso los comprimidos de sal son uno de los tratamientos del SIADH.',
    todas: ['adhAutonoma', 'sal'], signo: { adhAutonoma: 1, sal: 1 },
    frases: [
      { pmid: '30454744', frase: 'Treatment options include fluid restriction, intravenous saline solutions, oral sodium supplements, loop diuretics, oral urea, and vasopressin receptor antagonists (vaptans).' },
      { pmid: '39009016', frase: 'Mild and asymptomatic hyponatraemia is treated with adequate solute intake (salt and protein) and initial FR with adjustments based on sNa levels.' },
    ],
  },
  {
    id: 'siadh-solutos', nivel: 'nota', titulo: 'Pocos solutos también cuentan en el SIADH',
    texto: 'En el SIADH la orina no se diluye: cuantos menos solutos se eliminan, menos agua sale, y la natremia baja más. Por eso se trata con urea. El simulador no lo recoge: la dieta pobre en solutos solo actúa cuando la orina está diluida.',
    todas: ['adhAutonoma', 'dietaSolutos'], signo: { adhAutonoma: 1 },
    frases: [
      { pmid: '18337482', frase: 'In contrast, an increment in solute intake can be used therapeutically to treat this electrolyte disorder and allow those prone to it to liberalize their water intake.' },
      { pmid: '39009016', frase: 'Mild and asymptomatic hyponatraemia is treated with adequate solute intake (salt and protein) and initial FR with adjustments based on sNa levels.' },
    ],
  },
];

export const interacciones: Interaccion[] = [
  {
    // T17: solo con la polidipsia (con la dieta pobre en solutos sola la natremia apenas cambia).
    id: 'tiazida-polidipsia', nivel: 'precaucion', titulo: 'Tiazida y mucha bebida',
    texto: 'La tiazida no deja diluir la orina. Quien bebe mucho (polidipsia, mucha cerveza) depende de diluirla para eliminar el agua: con la tiazida el agua se queda y la natremia baja. Mejor evitarla.',
    todas: ['tiazida', 'polidipsia'],
    frases: [
      { pmid: '22099512', frase: 'Thiazides should be avoided in frail elderly patients with chronically high water intake or in others who depend on the excretion of maximally dilute urine to maintain fluid balance, such as patients with psychogenic polydipsia or heavy beer drinking.' },
    ],
  },
  {
    id: 'tiazida-edad', nivel: 'precaucion', titulo: 'Tiazida en la persona mayor',
    texto: 'La edad es un factor de riesgo de la hiponatremia por tiazida: conviene vigilar el sodio. En el simulador la natremia apenas baja más con la edad.',
    todas: ['tiazida', 'edad'],
    frases: [
      { pmid: '31606239', frase: 'Risk factors for thiazide-associated hyponatremia include age, female sex, and possibly low body mass.' },
      { pmid: '21468197', frase: 'While taking thiazides, the elderly may have a greater defect in water excretion after a water load compared with young subjects.' },
    ],
  },
  {
    // T18: dice lo que el modelo apenas muestra, como la I2.
    id: 'tiazida-insuficiencia-cardiaca', nivel: 'precaucion', titulo: 'Tiazida con el sodio bajo en la insuficiencia cardíaca',
    texto: 'Con una hiponatremia por agua retenida, la tiazida no deja diluir la orina y se retiene más agua; el diurético de asa no. En el simulador la natremia apenas baja más con la tiazida; con el diurético de asa mejora.',
    todas: ['tiazida', 'icCirrosis'],
    frases: [
      { pmid: '25660927', frase: 'diuretic agents that impair this mechanism (e.g., thiazide-type diuretic agents and mineralocorticoid receptor antagonists) should be avoided, and proximally acting agents (e.g., acetazolamide and loop diuretic agents) are preferred' },
      { pmid: '29897275', frase: 'However, they limit free water excretion and are relatively contraindicated in cases of hypotonic hyponatremia, where acetazolamide is the better option.' },
    ],
  },
  {
    // T19: frases que dicen «contraindicado» y que hay que descartar la polidipsia.
    id: 'desmopresina-polidipsia', nivel: 'contraindicado', titulo: 'Desmopresina con mucha bebida',
    texto: 'La desmopresina retiene agua; si se sigue bebiendo mucho, el agua no sale: intoxicación por agua. Antes de darla hay que descartar la polidipsia primaria.',
    todas: ['desmopresina', 'polidipsia'],
    frases: [
      { pmid: '16544179', frase: 'Therapy with antidiuretic hormone in patients with dipsogenic diabetes insipidus is thought to be contraindicated for fear of inducing water intoxication.' },
      { pmid: '2273207', frase: 'The importance of ruling out primary polydipsia when this drug is used, not only for central diabetes insipidus but also for other current indications such as classic hemophilia, is stressed.' },
    ],
  },
  {
    // Solo en «horas», como el suero (T20).
    id: 'salino-siadh', nivel: 'precaucion', titulo: 'Suero fisiológico en el SIADH',
    texto: 'En el SIADH la orina está más concentrada que el suero: su sodio sale por la orina y su agua se queda. La natremia no mejora y puede bajar más.',
    todas: ['salinoIsotonico', 'adhAutonoma'], signo: { adhAutonoma: 1 }, escalas: ['horas'],
    frases: [
      { pmid: '23229664', frase: 'Worsening of hyponatremia may result from parenteral isotonic fluid administration' },
    ],
  },
];
