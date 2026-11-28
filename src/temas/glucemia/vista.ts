/**
 * Datos de presentación del tema de glucemia (fase G5): textos de la
 * interfaz, nombres cortos, grupos de mecanismos, salidas, lo que muestra la
 * vista, «Qué mirar en este caso» y la ficha del mapa glucosa–cetonas. Sin
 * lógica ni DOM. El dibujo lo programa src/app/glucemia/ con la tabla de
 * docs/glucemia/vista-g4.md.
 *
 * TEXTOS PROVISIONALES (Opus 5.5, 28 nov 2026), redactados a partir de lo que
 * muestra el modelo calibrado (G3c), de las notas de los casos, de los errores
 * frecuentes G-E1–G-E16 de la propuesta y de los textos provisionales de la G4
 * (vista-g4.md, «Textos nuevos»), con las reglas de redacción de los otros
 * temas: frases cortas, sin cifras que el modelo no da. Pendientes de la
 * revisión de Fable 5.2 (`npm run revision-fichas -- glucemia`).
 */
import type { TextosTema, VistaCentralTema, VistaTema } from '../tema';
import { panelAnalitica } from './index';

export const fuentes = 'Basado en artículos científicos indexados en PubMed.';

export const textos: TextosTema = {
  subtitulo: 'Simulador de la glucemia: la insulina, el hígado, la grasa y las cetonas · modelo cualitativo',
  simuladorIA: 'un simulador docente y cualitativo de la glucemia y la diabetes: la insulina, el glucagón, el hígado, el músculo, la grasa y las cetonas',
  dondeMirar: 'el mapa glucosa–cetonas, los mecanismos y la analítica',
  tituloIndicador: 'Mapa glucosa–cetonas',
  tituloSalidas: 'Combustible en la sangre',
  salidasEnFrase: 'glucemia, cetonas, glucosuria y lactato',
  sonido: 'Sonido: sintonía al girar los mandos',
  comoEmpezar:
    'Elige un caso en la cabecera o gira un mando de causa. Después cambia la escala de tiempo. «Minutos» enseña la primera hora: las hormonas y la comida. «Días», el glucógeno que se vacía y las cetonas que se acumulan. «Estado estable», semanas o meses: la HbA1c y el riñón enfermo. Mira dónde cae el punto en el mapa glucosa–cetonas.',
  comoLeer:
    'La sangre baja por el centro: los círculos son glucosa y los rombos, cetonas; si se acidifica, el tronco vira a violeta. El hígado suelta glucosa por dos grifos: uno sale del depósito de glucógeno y otro de la fábrica (gluconeogénesis, el engranaje); con la grasa que le llega hace cetonas (el matraz). ' +
    'El islote del páncreas suelta insulina (hexágonos) y glucagón (triángulos). La insulina es la llave que abre las puertas del músculo; si hay resistencia (rayado), las llaves están y las puertas no se abren. ' +
    'El riñón es un rebosadero: por encima de la raya ámbar, la glucosa pasa a la orina. Los hematíes llevan la HbA1c. El reloj marca lo que en esta escala todavía no se mueve. Con la pausa, o si el dispositivo tiene las animaciones reducidas, todo se lee igual sin movimiento.',
  notaVista: {
    titular: 'Cetosis no es cetoacidosis.',
    texto: 'El ayuno también hace cetonas y la sangre no se acidifica: lo que las separa es el bicarbonato. Las flechas son cualitativas: no son cifras de la analítica.',
  },
  fichaIndicador: {
    id: 'mapa',
    tipo: 'Indicador principal · se lee solo',
    titulo: 'Mapa glucosa–cetonas',
    terminos: ['mapa glucosa–cetonas', 'mapa glucosa-cetonas'],
    apartados: [
      { titulo: 'Qué es', texto: 'Dos analíticas en un plano: la glucemia y las cetonas de la sangre. Ordena el combustible con dos preguntas: ¿la glucosa está alta, normal o baja? ¿Hay cetosis? Un tercer dato, el bicarbonato, dice si la cetosis acidifica la sangre.' },
      { titulo: 'Cómo se lee aquí', texto: 'El punto va a la derecha cuando sube la glucemia y hacia arriba cuando suben las cetonas. Los cortes son los de la flecha «↑» o «↓» del simulador, no cifras de laboratorio. En la franja rayada el punto está junto a un corte y la etiqueta añade «cerca de…». Un anillo discontinuo alrededor del punto es la cetoacidosis: cetonas altas y bicarbonato bajo. La muesca ámbar «riñón» es el umbral a partir del cual la glucosa pasa a la orina, la misma raya que el rebosadero del dibujo. La cruz «+» es lo normal; el punto lleno, la escala elegida; las letras, dónde estaba el punto antes con las mismas causas («M» en minutos, «D» en días; «M·D» si coinciden). En «Minutos» las cetonas todavía no se mueven: tardan horas.' },
      { titulo: 'En la clínica', texto: 'La cetosis del ayuno es sana: lo que la separa de la cetoacidosis es el bicarbonato, no las cetonas solas. Casi toda cetoacidosis lleva la glucosa muy alta, pero no siempre.' },
    ],
    tituloEnlaces: 'Se lee con',
    enlaces: [
      { id: 'glucemia', explicacion: 'El eje horizontal: hipoglucemia, normal o hiperglucemia' },
      { id: 'cetonas', explicacion: 'El eje vertical: con cetosis o sin ella' },
      { id: 'bicarbonato', explicacion: 'El anillo de la cetoacidosis' },
    ],
    aviso: 'Límite del simulador: los cortes son las flechas, no los de las guías; las cifras en mg/dL y mmol/L llegan con los valores orientativos. La crisis hiperosmolar de la tipo 2 (glucosa muy alta sin cetosis) no se distingue de una hiperglucemia sin cetosis.',
  },
  fichaEstudio: {
    titulo: 'Mapa glucosa–cetonas',
    valores: [['Glucemia', 'glucemia'], ['Cetonas', 'cetonas'], ['Bicarbonato', 'bicarbonato']],
    salidas: 'Combustible en la sangre',
    preguntas: [
      '¿Falta insulina, no hace efecto o las dos cosas? ¿Qué lo delata en el péptido C y en la insulina?',
      '¿Hay cetosis? ¿Es sana (ayuno) o una cetoacidosis? ¿Qué te lo dice el bicarbonato?',
      '¿Qué vigilarías en la consulta de fisioterapia (síntomas de hipoglucemia o de glucosa muy alta, sed y orina abundante) y cuándo avisarías al médico?',
    ],
  },
};

/** Dibujo central: «el combustible» (vista-g4.md), con las notas de cada escala y la leyenda de formas. */
export const central: VistaCentralTema = {
  tipo: 'glucemia',
  notasEscala: {
    minutos: 'Minutos: la primera hora. Se mueven las hormonas y la glucosa; el glucógeno, el cortisol, las cetonas y la HbA1c todavía no (reloj).',
    dias: 'Días: de uno a tres días. El glucógeno se vacía o se llena y las cetonas se instauran; la HbA1c todavía no se mueve (reloj).',
    estable: 'Estado estable: semanas o meses. Solo aquí se mueven la HbA1c (gránulos en los hematíes) y la enfermedad renal.',
  },
  leyenda: [
    { forma: 'glucosa', texto: 'glucosa' },
    { forma: 'cetonas', texto: 'cetonas' },
    { forma: 'insulina', texto: 'insulina' },
    { forma: 'glucagon', texto: 'glucagón' },
    { forma: 'acidos', texto: 'ácidos grasos' },
    { forma: 'incretinas', texto: 'incretinas' },
    { forma: 'resiste', texto: 'resiste a la insulina' },
    { forma: 'reloj', texto: 'aún no se mueve' },
  ],
};

/** Fase G5 (G-E6): la HbA1c solo se mueve en estado estable. */
export const analiticaSoloEstable: VistaTema['analiticaSoloEstable'] = { nodos: ['hba1c'], texto: 'solo en estable' };

/** Nombre corto en la placa del mando o dentro de la ventana. */
export const nombreCorto: Record<string, string> = {
  deficitInsulina: 'Déficit de insulina',
  resistenciaInsulina: 'Resis­tencia a la insulina',
  comida: 'Comida rica en hidratos',
  ayuno: 'Ayuno',
  estresAgudo: 'Estrés agudo',
  corticoides: 'Corti­coides',
  caidaFiltracion: 'Enfer­medad renal',

  secrecionInsulina: 'Secreción de insulina',
  insulina: 'Insulina',
  glucagon: 'Glucagón',
  simpatico: 'Adrenalina',
  glucocorticoide: 'Cortisol',
  glucogeno: 'Glucógeno',
  glucogenolisis: 'Gluco­geno­lisis',
  gluconeogenesis: 'Gluco­neo­génesis',
  phg: 'Producción hepática',
  captacionMuscular: 'Captación muscular',
  lipolisis: 'Lipólisis',
  cetogenesis: 'Ceto­génesis',
  tfg: 'TFG',
  diuresis: 'Diuresis',
  osmP: 'Osmo­laridad',
  sed: 'Sed',

  glucemia: 'Glucemia',
  cetonas: 'Cetonas',
  lactato: 'Lactato',
  glucosuria: 'Glucosuria',

  hba1c: 'HbA1c',
  peptidoC: 'Péptido C',
  bicarbonato: 'Bicarbonato',
  potasio: 'Potasio',
  natremia: 'Natremia',
  creatinina: 'Creatinina',
};

/** Nombre en el panel de analítica, si difiere del corto. */
export const nombreAnalitica: Record<string, string> = {};

/** Sin tratamientos todavía (G6). */
export const farmacosVista: Record<string, { pastilla: string; insignia: string }> = {};
export const ordenFarmacos: string[] = [];

/** Orden de las 7 causas en la rejilla de 3: la diabetes, lo que se come y el estrés; después, el riñón. */
export const ordenCausas = [
  'deficitInsulina', 'resistenciaInsulina', 'comida',
  'ayuno', 'estresAgudo', 'corticoides',
  'caidaFiltracion',
];

/** Los 16 mecanismos agrupados por pieza del dibujo. */
export const gruposMecanismos: { nombre: string; nodos: string[] }[] = [
  { nombre: 'Páncreas y hormonas', nodos: ['secrecionInsulina', 'insulina', 'glucagon', 'simpatico', 'glucocorticoide'] },
  { nombre: 'Hígado', nodos: ['glucogeno', 'glucogenolisis', 'gluconeogenesis', 'phg', 'cetogenesis'] },
  { nombre: 'Músculo y grasa', nodos: ['captacionMuscular', 'lipolisis'] },
  { nombre: 'Riñón y agua', nodos: ['tfg', 'diuresis', 'osmP', 'sed'] },
];

/** Salidas en ventanas anchas junto al mapa. */
export const determinantes = ['glucemia', 'cetonas', 'glucosuria', 'lactato'];

/** Sin retos todavía (G8). */
export const evitaEnPista: string[] = [];
export const gruposClavesReto: string[][] = [
  panelAnalitica,
  [...determinantes, ...gruposMecanismos.flatMap((g) => g.nodos)].filter((id) => !panelAnalitica.includes(id)),
];

/** «Qué muestra la vista»: lo que muestra el dibujo y el nodo que lo mueve (vista-g4.md, «Para programarlo»). */
export const propiedades: { propiedad: string; nodo: string; texto: string }[] = [
  { propiedad: 'Depósito de glucógeno', nodo: 'glucogeno', texto: 'glucógeno' },
  { propiedad: 'Grifos del hígado', nodo: 'phg', texto: 'producción hepática' },
  { propiedad: 'Matraz del hígado', nodo: 'cetogenesis', texto: 'cetogénesis' },
  { propiedad: 'Lo que sale del islote', nodo: 'secrecionInsulina', texto: 'secreción de insulina' },
  { propiedad: 'Triángulos del islote', nodo: 'glucagon', texto: 'glucagón' },
  { propiedad: 'Llaves de las dianas', nodo: 'insulina', texto: 'insulina' },
  { propiedad: 'Puertas del músculo', nodo: 'captacionMuscular', texto: 'captación muscular' },
  { propiedad: 'Gota y ácidos grasos', nodo: 'lipolisis', texto: 'lipólisis' },
  { propiedad: 'Rebose y orina', nodo: 'glucosuria', texto: 'glucosuria' },
  { propiedad: 'Glomérulos', nodo: 'tfg', texto: 'TFG' },
  { propiedad: 'Rayos de la suprarrenal', nodo: 'simpatico', texto: 'adrenalina' },
  { propiedad: 'Puntos de la suprarrenal', nodo: 'glucocorticoide', texto: 'cortisol' },
  { propiedad: 'Círculos de la sangre', nodo: 'glucemia', texto: 'glucemia' },
  { propiedad: 'Rombos de la sangre', nodo: 'cetonas', texto: 'cetonas' },
  { propiedad: 'Gránulos de los hematíes', nodo: 'hba1c', texto: 'HbA1c' },
];

/** «Qué mirar en este caso», por id de caso (provisionales, ver arriba). */
export const queMirar: Record<number, string> = {
  1: 'Entre comidas todo está en su sitio: el hígado suelta por sus dos grifos la glucosa que gastan el cerebro y los músculos, y la insulina y el glucagón la ajustan. Fíjate en lo normal de cada pieza: once gránulos en el depósito, tres puertas abiertas, dos llaves y dos triángulos. El punto está en la cruz del mapa.',
  2: 'La comida entra por el intestino y las incretinas suben al páncreas: sale mucha insulina y baja el glucagón. El hígado cierra los dos grifos, el músculo abre más puertas y la grasa deja de soltar ácidos grasos. La glucosa sube un poco, sin llegar a la raya del riñón: no hay glucosa en la orina. Cambia a «Días»: la comida ya no está.',
  3: 'En días de ayuno el depósito de glucógeno se queda casi vacío y el engranaje sostiene la glucosa: la glucemia casi no baja. La grasa suelta ácidos grasos y el matraz saca cetonas. El punto sube a la cetosis, pero el tronco no vira a violeta: el bicarbonato es normal. Es una cetosis sana. Compara con el caso 4.',
  4: 'Sin células β no sale insulina: no hay llaves en el hígado, la grasa ni el músculo. El músculo cierra sus puertas, el hígado abre la fábrica y la grasa suelta ácidos grasos que el hígado convierte en cetonas. La glucosa rebosa por el riñón (más gotas de orina, con glucosa) y la sangre se acidifica: cetoacidosis. El glucagón sube sin freno. Cambia a «Minutos»: el matraz ya trabaja y la sangre aún no tiene cetonas.',
  5: 'Queda la mitad de las células β. La glucosa sube, pero la grasa sigue frenada: la poca insulina que queda basta para eso, y casi no hay cetonas. Por eso la diabetes que conserva algo de célula β casi no hace cetosis. Compara con el caso 4.',
  6: 'Las llaves están (la insulina sube) pero hay rayado: el músculo abre menos puertas. El páncreas compensa fabricando más: la glucosa se queda casi normal a costa de una insulina alta. Mira el péptido C: alto.',
  7: 'La resistencia ya no se compensa porque la célula β no alcanza. La insulina está normal y es poca para lo que hace falta: el engranaje del hígado gira de más y la glucosa en ayunas sube. Sin cetonas: la insulina que queda frena la grasa. La HbA1c sube. Compara con los casos 6 y 4.',
  8: 'La misma comida del caso 2 en la tipo 2: la insulina sale, pero el músculo responde poco. La glucosa sube mucho, pasa la raya del riñón y aparece glucosa en la orina, con más orina. Compara con el caso 2.',
  9: 'La adrenalina (rayos de la suprarrenal) saca glucosa del hígado, frena la insulina y rompe grasa; el lactato sube. Las cetonas casi no suben: la insulina que queda mantiene cerrado el hígado. En «Minutos» el cortisol aún no actúa (reloj); cambia a «Días»: se suma y la glucosa sube algo más. La HbA1c no se mueve: es hiperglucemia de estrés, no diabetes.',
  10: 'En la tipo 2, la infección sube la glucosa mucho más que en el sano (caso 9): pasa la raya del riñón y hay mucha orina. Aparece algo de cetosis, pero el bicarbonato no baja: hiperglucemia con cetosis, sin acidosis. Lejos de la cetoacidosis de la tipo 1 (caso 11).',
  11: 'La infección en la tipo 1: a la falta de insulina se suman la adrenalina y el cortisol. La glucosa sube mucho, la grasa se rompe sin freno y las cetonas acidifican la sangre: cetoacidosis. Es la forma más frecuente de empezar una. Compara con el caso 10.',
  12: 'El cortisol (puntos de la suprarrenal) hace que el músculo responda menos y que el hígado fabrique más glucosa. En el sano, el páncreas lo compensa con más insulina: la glucosa sube poco y el glucógeno se llena.',
  13: 'Con resistencia de base, el páncreas no compensa los corticoides: la glucosa sube mucho, el músculo cierra puertas y aparece algo de glucosa en la orina. Es la diabetes esteroidea. Compara con el caso 12.',
  14: 'El riñón enfermo filtra menos (glomérulos apagados) y aclara menos la insulina y el péptido C: suben sin que el páncreas fabrique más. Antes de leerlos, mira la creatinina. La HbA1c, con enfermedad renal, puede engañar. Compara con el caso 7.',
  15: 'La enfermedad renal sola apenas mueve la glucosa, pero sube el péptido C sin que el páncreas fabrique más (el riñón lo aclara menos). La creatinina lo delata.',
};

export const notaRetencion = '';
export const casosConRetencion: number[] = [];
