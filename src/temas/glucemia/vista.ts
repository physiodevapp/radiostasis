/**
 * Datos de presentación del tema de glucemia (fase G5): textos de la
 * interfaz, nombres cortos, grupos de mecanismos, salidas, lo que muestra la
 * vista, «Qué mirar en este caso» y la ficha del mapa glucosa–cetonas. Sin
 * lógica ni DOM. El dibujo lo programa src/app/glucemia/ con la tabla de
 * docs/glucemia/vista-g4.md.
 *
 * Textos de Opus 5.5 (28 nov 2026), redactados a partir de lo que
 * muestra el modelo calibrado (G3c), de las notas de los casos, de los errores
 * frecuentes G-E1–G-E16 de la propuesta y de los textos provisionales de la G4
 * (vista-g4.md, «Textos nuevos»), con las reglas de redacción de los otros
 * temas: frases cortas, sin cifras que el modelo no da. Revisados por Fable
 * 5.2 (docs/glucemia/revision-g5-fable.md: T, V, M y D) y aplicados en la G5c.
 */
import type { TextosTema, VistaCentralTema, VistaTema } from '../tema';
import { panelAnalitica } from './index';

export const fuentes = 'Basado en artículos científicos indexados en PubMed.';

export const textos: TextosTema = {
  subtitulo: 'Simulador de la glucemia: la insulina, el hígado, la grasa y las cetonas · modelo cualitativo',
  simuladorIA: 'un simulador docente y cualitativo de la glucemia y la diabetes: la insulina, el glucagón, el hígado, el músculo, la grasa y las cetonas',
  dondeMirar: 'el mapa glucosa–cetonas, los mecanismos y la analítica',
  // G8b (T2 de docs/glucemia/revision-g8-fable.md): la regla del tipo de diabetes, en el panel del reto;
  // desde la G8d (Y1 de revision-g8c-fable.md), solo si el enunciado nombra el tipo, con el texto de ese tipo.
  reglaReto: (enunciado) =>
    /tipo 2/.test(enunciado)
      ? 'El enunciado dice «diabetes tipo 2»: marca también sus dos causas, resistencia a la insulina y déficit de insulina.'
      : /tipo 1/.test(enunciado)
        ? 'El enunciado dice «diabetes tipo 1»: marca también su causa, déficit de insulina.'
        : undefined,
  tituloIndicador: 'Mapa glucosa–cetonas',
  tituloSalidas: 'Combustible en la sangre',
  salidasEnFrase: 'glucemia, cetonas, glucosuria y lactato',
  sonido: 'Sonido: sintonía al girar los mandos',
  comoEmpezar:
    'Elige un caso en la cabecera o gira un mando de causa. Después cambia la escala de tiempo. «Minutos» enseña la primera hora: las hormonas y la comida. «Horas», las que siguen a una comida, a un bolo o a una hipoglucemia, con los tratamientos de la pestaña «Tratamientos». «Días», el glucógeno que se vacía y las cetonas que se acumulan. «Estado estable», semanas o meses: la HbA1c y el riñón enfermo. Mira dónde cae el punto en el mapa glucosa–cetonas. En la pestaña «Ejercicio», la sesión: antes, durante y al terminar.',
  comoLeer:
    'La sangre es el tronco del centro: los círculos son glucosa y los rombos, cetonas; si se acidifica, vira a violeta. El hígado suelta glucosa por dos grifos: uno sale del depósito de glucógeno y otro de la fábrica (la gluconeogénesis, el engranaje). Con la grasa que le llega hace cetonas (el matraz). ' +
    'El islote del páncreas suelta insulina (hexágonos) y glucagón (triángulos). La insulina es la llave que abre las puertas del músculo; si hay resistencia (rayado), las llaves están y las puertas no se abren. ' +
    'El riñón es un rebosadero: por encima de la raya ámbar, la glucosa pasa a la orina. Los hematíes llevan los gránulos de la HbA1c. El reloj marca lo que en esta escala todavía no se mueve. ' +
    'En los rótulos, «insulina» es la que sale del islote en el páncreas y la que llega a los tejidos en la grasa; «cetonas» es lo que fabrica el hígado en su rótulo y lo que hay en la sangre en el de arriba. Con la pausa, o con las animaciones reducidas, todo se lee igual sin movimiento.',
  // Fase G6c: tratamientos y escala «Horas» (J1, J2 y J29 de docs/glucemia/revision-g6-fable.md). Textos de Opus 5.5,
  // pendientes de la revisión de Fable 5.2.
  farmacos: { pestana: 'Tratamientos', grupoCasos: 'Tratamientos', rotuloNota: 'El tratamiento.', tipo: 'Tratamiento', quitar: 'Quitar tratamiento' },
  horas: {
    nota: {
      cronica: 'Las horas tras una comida, un bolo o una hipoglucemia. La basal y los fármacos de cada día ya van en la partida',
      aguda: 'Desde hace unos días: un debut o una descompensación. La basal y los fármacos de cada día, también desde entonces',
    },
    partida: {
      titulo: 'Partida',
      cronica: 'Su día a día (estado estable)',
      aguda: 'Desde hace unos días (debut o descompensación)',
      ayuda: 'De dónde parte el paciente: su día a día, con sus tratamientos de siempre, o desde hace unos días (la cetoacidosis del debut o una descompensación). La HbA1c y la enfermedad renal no cambian en horas',
    },
    soloHoras: 'solo en Horas',
    soloHorasFuera: 'La insulina rápida, el glucagón de rescate y la glucosa oral e intravenosa solo actúan en «Horas»: son de unas horas. En esta escala no hacen nada.',
    porDefecto: 'cronica',
    enPartida: 'en la partida',
    empiezaAhora: 'empieza ahora',
  },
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
      { titulo: 'Cómo se lee aquí', texto: 'El punto va a la derecha cuando sube la glucemia y hacia arriba cuando suben las cetonas. Los cortes son los de la flecha «↑» o «↓» del simulador, no cifras de laboratorio. Por eso «hiperglucemia» aquí es solo «glucosa en ↑»: también sale en el sano después de comer.\n\nEn la franja rayada el punto está junto a un corte y la etiqueta añade «cerca de…». Un anillo discontinuo alrededor del punto es la cetoacidosis: cetonas altas y bicarbonato bajo. La muesca ámbar «riñón» es el umbral del riñón: desde ahí la glucosa pasa a la orina. Es la raya del rebosadero del dibujo.\n\nLa cruz «+» es lo normal y el punto lleno, la escala elegida. Las letras dicen dónde estaba el punto antes con las mismas causas: «M» en minutos, «D» en días; «M·D» si coinciden. En «Minutos» las cetonas aún no suben: tardan horas.' },
      { titulo: 'En la clínica', texto: 'La cetosis del ayuno es fisiológica: lo que la separa de la cetoacidosis es el bicarbonato, no las cetonas solas. La cetoacidosis de la diabetes suele llevar la glucosa muy alta; con un iSGLT2, o con poca insulina y sin comer, puede llevarla poco alta o normal (euglucémica): el mapa la llama «Cetoacidosis con la glucosa poco alta» o «con glucosa normal».' },
    ],
    tituloEnlaces: 'Se lee con',
    enlaces: [
      { id: 'glucemia', explicacion: 'El eje horizontal: hipoglucemia, normal o hiperglucemia' },
      { id: 'cetonas', explicacion: 'El eje vertical: con cetosis o sin ella' },
      { id: 'bicarbonato', explicacion: 'El anillo de la cetoacidosis' },
    ],
    aviso: 'Límite del simulador: los cortes son las flechas, no los de las guías, y el mapa no da cifras. La crisis hiperosmolar de la diabetes tipo 2 (glucosa muy alta sin cetosis) no se distingue de una hiperglucemia sin cetosis.',
  },
  fichaEstudio: {
    titulo: 'Mapa glucosa–cetonas',
    valores: [['Glucemia', 'glucemia'], ['Cetonas', 'cetonas'], ['Bicarbonato', 'bicarbonato']],
    salidas: 'Combustible en la sangre',
    preguntas: [
      '¿Falta insulina, no hace efecto o las dos cosas? ¿En qué se nota en el péptido C y en la insulina?',
      '¿Hay cetosis? ¿Es fisiológica (ayuno) o una cetoacidosis? ¿Qué te lo dice el bicarbonato?',
      '¿Qué vigilarías en la consulta de fisioterapia (síntomas de glucosa muy alta: sed y orina abundante) y cuándo avisarías al médico?',
    ],
  },
};

/** Dibujo central: «el combustible» (vista-g4.md), con las notas de cada escala y la leyenda de formas. */
export const central: VistaCentralTema = {
  tipo: 'glucemia',
  notasEscala: {
    minutos: 'Minutos: la primera hora. Se mueven las hormonas y la glucosa. El glucógeno, el cortisol y la HbA1c todavía no (reloj); las cetonas de la sangre, tampoco.',
    dias: 'Días: de uno a tres días. El glucógeno se vacía o se llena y las cetonas se acumulan; la HbA1c todavía no se mueve (reloj).',
    estable: 'Estado estable: semanas o meses. Solo aquí se mueve la HbA1c (gránulos en los hematíes) y actúa la enfermedad renal.',
    horas: 'Horas: las que siguen a una comida, a un bolo, a una hipoglucemia o al primer tratamiento de una cetoacidosis. El dibujo es el final de esas horas, no una película. La HbA1c no se mueve (reloj).',
  },
  // Fase G7c (X3 de docs/glucemia/revision-g7-fable.md); revisadas en la G7d (W27–W29 de docs/glucemia/revision-g7b-fable.md).
  notasSesion: {
    antes: 'Antes de empezar: la glucosa de ahora, con la comida, el bolo o los hidratos que ya lleva. Es lo que marcaría el glucómetro al llegar. Las cetonas y el glucógeno son los de reposo.',
    durante: 'Durante la sesión: minutos de esfuerzo sobre el paciente en reposo. El hígado hace más cetonas con la grasa que le llega, pero las de la sangre no suben durante el esfuerzo. El glucógeno y la HbA1c no se mueven (reloj).',
    despues: 'Al terminar: las primeras horas. El músculo sigue captando para rellenar su glucógeno; la noche no está en el simulador.',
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
    { forma: 'inyeccion', texto: 'se inyecta (sin pasar por el islote)' },
  ],
  // G8b (T1 de docs/glucemia/revision-g8-fable.md): mientras el reto está sin corregir; G8d (Y15): las tres que calla.
  leyendaReto: 'Reto sin corregir: el dibujo no enseña el déficit de insulina, la resistencia ni el ayuno.',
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

  // Fase G6c: tratamientos.
  insulinaBasal: 'Insulina basal',
  insulinaRapida: 'Insulina rápida',
  metformina: 'Met­formina',
  isglt2: 'iSGLT2',
  glp1: 'Agonista de GLP-1',
  sulfonilurea: 'Sulfo­nil­urea',
  glucagonRescate: 'Glucagón de rescate',
  glucosaOral: 'Glucosa oral',
  glucosaIV: 'Glucosa intra­venosa',
  sesionAerobica: 'Aeróbica',
  entrenoAerobico: 'Aeróbico',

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

/**
 * Fase G6c: pastilla («dónde actúa») e insignia de cada tratamiento. Los cuatro
 * «solo en Horas» llevan esa pastilla (la pone la interfaz, por el dato:
 * `tratamientosSoloEnHoras`); en «Horas», los de base, «en la partida» (J1).
 */
export const farmacosVista: Record<string, { pastilla: string; insignia: string }> = {
  insulinaBasal: { pastilla: 'inyección', insignia: 'basal' },
  insulinaRapida: { pastilla: 'inyección', insignia: 'rápida' },
  metformina: { pastilla: 'hígado', insignia: 'metf.' },
  isglt2: { pastilla: 'túbulo proximal', insignia: 'iSGLT2' },
  glp1: { pastilla: 'islote · estómago', insignia: 'GLP-1' },
  sulfonilurea: { pastilla: 'célula β', insignia: 'SU' },
  glucagonRescate: { pastilla: 'hígado', insignia: 'glucagón' },
  glucosaOral: { pastilla: 'boca', insignia: 'glucosa VO' },
  glucosaIV: { pastilla: 'vena', insignia: 'glucosa IV' },
};
/** Fase G6c: los 9 tratamientos en la rejilla de 3: las insulinas y la metformina; los otros fármacos de la tipo 2; los rescates. */
export const ordenFarmacos: string[] = [
  'insulinaBasal', 'insulinaRapida', 'metformina',
  'isglt2', 'glp1', 'sulfonilurea',
  'glucagonRescate', 'glucosaOral', 'glucosaIV',
];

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

/** Nodos que la pista automática de un reto del profesor no nombra: ninguno. */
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
  { propiedad: 'Hexágonos del islote', nodo: 'secrecionInsulina', texto: 'secreción de insulina' },
  { propiedad: 'Triángulos del islote', nodo: 'glucagon', texto: 'glucagón' },
  { propiedad: 'Llaves de los tejidos', nodo: 'insulina', texto: 'insulina' },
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

/** «Qué mirar en este caso», por id de caso (revisados en la G5c, ver arriba). */
export const queMirar: Record<number, string> = {
  1: 'Entre comidas todo está en su sitio: el hígado suelta por sus dos grifos la glucosa que gastan el cerebro y los músculos, y la insulina y el glucagón la ajustan. Fíjate en lo normal de cada pieza: once gránulos en el depósito, tres puertas abiertas, dos llaves y dos triángulos. El punto está en la cruz del mapa.',
  2: 'La comida entra por el intestino y las incretinas suben al páncreas: sale mucha insulina y baja el glucagón. El hígado casi cierra los dos grifos, el músculo abre una puerta más y la grasa suelta menos ácidos grasos. La glucosa sube un poco, sin llegar a la raya del riñón: no hay glucosa en la orina. El mapa dice «Hiperglucemia sin cetosis»: aquí es la subida normal tras comer. Cambia a «Días»: la comida ya no está.',
  3: 'En días de ayuno el depósito de glucógeno se queda casi vacío (vacío del todo en «Estado estable») y el engranaje sostiene la glucosa: la glucemia no baja. La insulina baja («↓» en el rótulo de la grasa), la grasa suelta ácidos grasos y el matraz saca cetonas. El punto sube a la cetosis, pero el tronco no vira a violeta: el bicarbonato es normal. Es una cetosis fisiológica. Compara con el caso 4.',
  4: 'Sin células β no sale insulina: no hay llaves en el hígado, la grasa ni el músculo. El músculo cierra una puerta, el hígado acelera la fábrica y la grasa suelta ácidos grasos que el hígado convierte en cetonas. La glucosa rebosa por el riñón (más gotas de orina, con glucosa) y la sangre se acidifica: cetoacidosis. El glucagón sube: nada lo frena. Cambia a «Minutos»: el matraz ya trabaja («cetonas ↑↑» en el hígado) y la sangre aún no tiene cetonas.',
  5: 'Queda la mitad de las células β. La glucosa sube, pero la grasa sigue casi frenada (ácidos grasos «↑» por poco): para eso basta poca insulina, y casi no hay cetonas. Por eso la diabetes que conserva algo de célula β casi no hace cetosis. Compara con el caso 4.',
  6: 'Las llaves están (la insulina sube), pero hay rayado: el músculo abre menos puertas. El páncreas compensa fabricando más: la glucosa sube poco («↑») a costa de una insulina alta. Mira el péptido C: alto. La grasa sigue frenada (ácidos grasos «=»).',
  7: 'La resistencia ya no se compensa porque la célula β no alcanza. La insulina sale «=»: parece normal, pero es poca para esta resistencia (en el caso 6 estaba en «↑»). El engranaje del hígado gira de más y la glucosa en ayunas sube. Sin cetonas: la insulina que queda frena la grasa. En «Estado estable» sube la HbA1c. Compara con los casos 6 y 4.',
  8: 'La misma comida del caso 2 en la diabetes tipo 2: sale insulina («↑↑», como en el sano), pero el músculo no abre más puertas. La glucosa sube mucho, pasa la raya del riñón y aparece glucosa en la orina, con más orina. Compara con el caso 2.',
  9: 'La adrenalina (rayos de la suprarrenal) saca glucosa del hígado y rompe grasa; el lactato sube. La insulina no sube con la glucosa («=»): la adrenalina la frena. Las cetonas casi no suben: la insulina que queda frena el matraz. En «Minutos» el cortisol aún no actúa (reloj); cambia a «Días»: se suma y la glucosa sube algo más, sin cambiar de flecha. La HbA1c no se mueve: es hiperglucemia de estrés, no diabetes. No mires este caso en «Estado estable»: un estrés agudo no dura meses.',
  10: 'En la diabetes tipo 2, la infección sube la glucosa mucho más que en el sano (caso 9): pasa la raya del riñón y hay más orina. En «Días» aparece algo de cetosis, pero el bicarbonato no baja: hiperglucemia con cetosis, sin acidosis. Lejos de la cetoacidosis de la diabetes tipo 1 (caso 11).',
  11: 'La infección en la diabetes tipo 1: a la falta de insulina se suman la adrenalina y el cortisol. En «Días», la glucosa sube mucho, la grasa se rompe sin freno y las cetonas acidifican la sangre: cetoacidosis. La infección es su desencadenante más frecuente. Compara con el caso 10.',
  12: 'El cortisol (puntos de la suprarrenal) hace que el músculo responda menos a la insulina y empuja al hígado a fabricar glucosa. En el sano, el páncreas lo compensa con más insulina: el engranaje casi no cambia, la glucosa sube poco y el glucógeno se llena. Se ve desde «Días».',
  13: 'Con resistencia de base, el páncreas fabrica aún más insulina que en el caso 12 y no alcanza: la glucosa sube mucho, el engranaje gira de más y aparece algo de glucosa en la orina. Es la diabetes esteroidea. Compara con el caso 12.',
  14: 'El riñón enfermo filtra menos (glomérulos apagados) y elimina menos insulina y péptido C: suben sin que el páncreas fabrique más (en el rótulo del páncreas la insulina sigue en «=»). Antes de leerlos, mira la creatinina. Con enfermedad renal la HbA1c puede engañar; el simulador no lo enseña. Compara con el caso 7. Solo en «Estado estable».',
  15: 'La enfermedad renal sola apenas mueve la glucosa, pero sube el péptido C sin que el páncreas fabrique más (el riñón lo elimina menos). La creatinina lo delata.',
  // Fase G6c: casos de tratamiento (textos de Opus 5.5, 28 nov 2026), con las reglas de J22 (las cetonas bajan a la vez
  // que la glucosa en el simulador; el iSGLT2 tapa la glucosa de la tipo 1). Revisados por Fable 5.2 en la G6d
  // (W23–W37) y aplicados en la G6e: la interfaz carga la primera fila del caso, así que cada «segunda situación» dice
  // qué rueda girar para verla (W23); ningún texto de los casos 19, 23 y 25 nombra la flecha de la glucosa (K3).
  16: 'La tipo 1 del caso 4 con su insulina basal. Mira el islote: sigue sin hexágonos y el péptido C, en el fondo. La insulina entra por la jeringa, bajo el páncreas, y vuelven las llaves al hígado, la grasa y el músculo. La glucosa, las cetonas y la HbA1c vuelven a lo normal y el punto vuelve a la cruz del mapa. Compara con el caso 4.',
  17: 'En «Horas», la tipo 1 del caso 16 come sin ponerse el bolo. El intestino mete glucosa, pero el islote no responde: la insulina y el péptido C se quedan como estaban. La glucosa sube mucho («↑↑»), pasa la raya del riñón y aparece glucosa en la orina. Compara con el caso 18.',
  18: 'La misma comida con el bolo de insulina rápida. Las llaves aumentan sin que el islote suelte nada (el péptido C sigue en el fondo): el músculo abre puertas, el hígado cierra los grifos y la glucosa sube como en una persona sana tras comer. Compara con el caso 17.',
  19: 'El bolo sin comer. La insulina inyectada sigue actuando aunque la glucosa baje, y sin célula β el glucagón no sube sobre su partida: fallan las dos primeras defensas. Solo sube la adrenalina (rayos de la suprarrenal). Sale el aviso de hipoglucemia importante. Compara con el caso 20, el mismo bolo en una persona sana.',
  20: 'El mismo bolo en una persona sin diabetes. La glucosa baja menos que en el caso 19: el páncreas deja de soltar insulina (el péptido C baja) y el glucagón sube. Sale el aviso «Hipoglucemia», no «Hipoglucemia importante».',
  21: 'La hipoglucemia del caso 19 con glucosa por boca. Con una toma de 15 g (media rueda) la glucosa sube y el aviso pasa a «Hipoglucemia»: sigue baja, se vuelve a medir y se repite. Sube la glucosa oral al 100 % (dos tomas): sale de la hipoglucemia. Después, algo de comer.',
  22: 'El glucagón de rescate. Mira el hígado: el grifo del glucógeno se abre del todo. Con un bolo menor (22a) la glucosa sale de la hipoglucemia. Sube la insulina rápida al 40 %, el bolo del caso 19 (22b): la glucosa sube, pero sigue baja; con mucha insulina actuando, el glucagón se queda corto. En el simulador una dosis gasta mucho depósito («↓↓»); en la persona, solo una parte. Después, comer.',
  23: 'La tipo 1 que lleva días comiendo poco: el depósito de glucógeno está vacío (aviso «glucógeno vacío»). El glucagón de rescate no tiene de dónde sacar: la glucosa queda igual que sin él y sigue el aviso de hipoglucemia importante. Hace falta glucosa. Compara con el caso 22.',
  24: 'En «Horas», desde la cetoacidosis de unos días (partida aguda), con insulina rápida. Vuelven llaves, aunque todavía menos que en el sano, la grasa se cierra y bajan las cetonas y la glucosa; el bicarbonato vuelve y el tronco deja de ser violeta. El potasio, que estaba alto, baja al entrar en las células. En el simulador las cetonas y la glucosa bajan a la vez; en el paciente las cetonas tardan horas más, y el tratamiento se guía por ellas.',
  25: 'La cetoacidosis con más insulina (100 %) y glucosa por vena. En el paciente las cetonas tardan más que la glucosa: la insulina tiene que seguir cuando la glucosa ya es normal, y esa insulina es más de la que la glucosa aguanta sola. Quita la glucosa por vena: hipoglucemia importante. Con ella se sigue con la insulina sin hipoglucemia. El potasio baja: en el hospital se vigila.',
  26: 'El error: glucosa por vena sin insulina. La glucosa sube aún más, y las cetonas, el bicarbonato y el aviso de cetoacidosis siguen como sin tratar: lo que cierra la cetogénesis es la insulina.',
  27: 'La diabetes tipo 2 del caso 7 con metformina. El engranaje del hígado gira menos: la glucosa y la HbA1c bajan sin que suba la insulina, y sin hipoglucemia. A dosis normales el lactato no sube. Compara con el caso 7.',
  28: 'Metformina con el riñón enfermo (28a): el lactato sube («↑»), pero el bicarbonato no baja. Pasa a «Horas» y sube el estrés agudo a +1, una infección grave que empieza (28b): el lactato sube más y el bicarbonato baja: es la acidosis láctica, rara, que pide el riñón enfermo y un segundo golpe. No es cetoacidosis: el mapa no dibuja el anillo. Quita la metformina (28c) o la enfermedad renal (28d): el bicarbonato no baja. La HbA1c es la del paciente: en «Horas» la infección empieza ahora.',
  29: 'La diabetes tipo 2 con sulfonilurea: el islote suelta más insulina («↑↑» en el páncreas) y el péptido C sube con ella. La glucosa baja. Compara con el caso 30.',
  30: 'La misma diabetes tipo 2 con insulina basal: la glucosa baja como con la sulfonilurea y la insulina sube también, pero el péptido C no sube («=»): la insulina de más es inyectada. El péptido C separa la insulina propia de la inyectada. Compara con el caso 29.',
  31: 'Una persona mayor con enfermedad renal que lleva semanas comiendo poco, con sulfonilurea. El islote sigue soltando insulina aunque la glucosa baje: hipoglucemia con el péptido C alto. El glucagón no responde: lo frena la insulina del propio islote. El depósito está vacío (aviso «glucógeno vacío»). Compara con el caso 42: la misma sulfonilurea en una persona sana.',
  32: 'La sulfonilurea en la tipo 1: sin células β no hay a quién estimular. Todo es como en el caso 4: cetoacidosis.',
  33: 'En «Horas», la comida de la tipo 2 con el agonista de GLP-1. La glucosa sube mucho menos que con la misma comida sin él, con casi la misma insulina: frena el glucagón (triángulos del islote) y vacía el estómago más despacio. Pasa menos glucosa a la orina.',
  34: 'La diabetes tipo 2 con el agonista de GLP-1, en ayunas. Baja el glucagón y el hígado suelta algo menos glucosa; la insulina casi no cambia: lo que potencia es la insulina de la comida (caso 33). La glucosa y la HbA1c bajan algo, sin hipoglucemia. En los pacientes bajan más: el simulador solo cuenta la glucosa de ayunas, y este fármaco actúa sobre todo después de comer. Compara con el caso 7.',
  35: 'La diabetes tipo 2 con iSGLT2. Mira el riñón: sale glucosa a la orina. La glucosa y la HbA1c bajan sin subir la insulina; el glucagón y la producción del hígado suben algo para compensar. Compara con el caso 7 y con el 36.',
  36: 'El iSGLT2 con el riñón enfermo (glomérulos apagados): se filtra menos glucosa, sale menos por la orina y la glucosa baja menos que en el caso 35. Compara con el caso 14.',
  37: 'La tipo 1 con poca insulina y un iSGLT2: cetoacidosis (el tronco vira a violeta) con la glucosa poco alta. Sale el aviso de cetoacidosis sin la glucosa muy alta. Quita el iSGLT2: con la misma insulina, las cetonas son las mismas y la glucosa, mucho más alta. En la tipo 1 el iSGLT2 no sube las cetonas: tapa la glucosa, que deja de avisar.',
  38: 'En «Días», la tipo 2 con un iSGLT2 que deja de comer. La insulina cae, la grasa se rompe y suben las cetonas con la glucosa casi normal: sale el aviso de cetosis con un iSGLT2 (38a). Sube el déficit de insulina a +0,5, menos reserva de célula β (38b): cetoacidosis con la glucosa poco alta. Quita el iSGLT2: con el mismo ayuno hay cetosis, pero la sangre no se acidifica. El depósito está vacío (aviso «glucógeno vacío»).',
  39: 'Control: el iSGLT2 en una persona sana. Sale glucosa por la orina con la glucosa normal y no hay hipoglucemia: cuando la glucosa baja, se filtra menos y deja de sacarla. Las cetonas apenas se mueven.',
  40: 'Control: la metformina en una persona sana. La glucosa apenas baja y no hay hipoglucemia: no sube la insulina. El lactato no sube.',
  41: 'Control: el agonista de GLP-1 en una persona sana en ayunas. Baja el glucagón; la glucosa apenas se mueve: por sí solo no da hipoglucemia.',
  42: 'Las dos dan una hipoglucemia a una persona sin diabetes. Con la sulfonilurea, el islote suelta insulina y el péptido C sube. Quita la sulfonilurea y pon la insulina basal al 40 %: las llaves suben sin el islote y el péptido C baja; el páncreas deja de soltar la suya. Es la pista de la hipoglucemia «que no cuadra».',
  43: 'La tipo 1 del caso 16 con enfermedad renal. La misma dosis de insulina da más insulina en la sangre (el riñón la elimina menos) y la glucosa baja algo más. Con enfermedad renal la dosis se ajusta. Compara con el caso 16.',
  44: 'En «Horas», una infección con fiebre que empieza en la tipo 1 tratada. Con la insulina de siempre (44a), la glucosa y las cetonas suben, sin acidosis todavía: hay que medir las cetonas, y con cetonas altas no se hace ejercicio. Añade insulina rápida al 20 %, un suplemento (44c): la glucosa y las cetonas bajan. Ahora quítalo, elige la partida «Desde hace unos días» y baja la basal al 50 % (44b): lleva días poniéndose menos «porque no come», y con la infección hay cetoacidosis. En los días de enfermedad la insulina no se baja ni se deja.',
  // Fase G7c: casos de ejercicio (provisionales, para la revisión de Fable 5.2 de la G7d).
  45: 'La sesión moderada en el sano. Mira el músculo: capta mucha más glucosa. Y la glucosa no se mueve: la insulina y el péptido C bajan (la adrenalina frena la célula β), el glucagón sube algo y el hígado produce lo que el músculo gasta. Pasa a «Al terminar»: casi igual. Compáralo con el caso 48.',
  46: 'El sano en una sesión vigorosa. El lactato sube mucho y el bicarbonato baja algo: es la acidez del esfuerzo, sin cetonas (el mapa no dice cetoacidosis). Baja la rueda a suave (46b): casi nada salvo la captación.',
  47: 'La tipo 2 en una sesión moderada. El músculo capta por su propia vía, aunque la insulina le funcione mal: la glucosa baja. Pasa a «Al terminar»: sigue algo más baja. Sin insulina ni sulfonilurea, no hay hipoglucemia.',
  48: 'La tipo 1 con su basal en la sesión moderada. En «Antes» sale una nota: con insulina, empieza por debajo de lo recomendado. «Durante»: la insulina no baja (es inyectada) y la glucosa cae a la hipoglucemia; el glucagón sube por la adrenalina, sin bastar. «Al terminar»: no ha vuelto a su sitio, y sale la nota de las horas siguientes. Sube la rueda a intensa (48c): hipoglucemia también al terminar. Compáralo con el caso 45.',
  49: 'Tenía la glucosa alta y se puso una corrección. En «Antes» está normal: la corrección ha hecho su trabajo, y sale la nota: con esa insulina todavía actuando, empieza por debajo de lo recomendado. Pasa a «Durante»: llega la hipoglucemia, y sigue al terminar. Con hidratos antes no llega (caso 51).',
  50: 'Una comida ligera con su bolo de siempre (50a). En «Antes» la glucosa está bien; en «Durante», hipoglucemia. Baja la insulina rápida al 15 %, la mitad (50b): llega algo alta y la sesión la deja normal. Quien entrena después de comer suele bajar el bolo; cuánto, lo dice su equipo.',
  51: 'La tipo 1 del caso 48 con 15 g de hidratos antes. En «Antes» la glucosa está algo alta; en «Durante» la sesión la gasta y no llega a la hipoglucemia.',
  52: 'La tipo 1 con poca insulina: en reposo, glucosa alta y cetonas (sale el aviso de no empezar). Pasa a «Durante» para ver por qué: la glucosa no baja, sube un poco, y la grasa se rompe más. Mira el músculo: se contrae y no capta más. Baja la insulina basal al 30 % (52b): ya es una cetoacidosis, una urgencia.',
  53: 'La tipo 2 con sulfonilurea en la sesión. La célula β sigue soltando insulina: baja algo, pero se queda alta, y la glucosa queda más baja que en el caso 47: de alta a normal. Sube la enfermedad renal a +1 y baja la resistencia a +0,6 (53b): la sulfonilurea se acumula y llega la hipoglucemia.',
  54: 'La tipo 2 con metformina: la glucosa baja con la sesión y no llega a la hipoglucemia. Baja la resistencia a +0,6 y añade el agonista de GLP-1 y el iSGLT2 al 100 % (54b): tampoco con la sesión moderada.',
  55: 'La tipo 2 después de una comida grande, andando a buen paso. Compara «Antes» y «Durante»: baja el pico, no lo hace desaparecer. Baja la rueda a suave, un paseo tranquilo: baja la mitad. Quita el déficit y la resistencia, el sano (55b): la sesión casi no cambia nada.',
  56: 'La tipo 1 con su basal tras días sin comer: glucosa normal, cetonas altas. Sale el aviso de no empezar: con cetonas no se entrena, esté como esté la glucosa. En el paciente las cetonas no se ven: hay que medirlas. Compáralo con el caso 60: las mismas cetonas en una persona sana, sin aviso.',
  57: 'La tipo 2 entrenada, en estado estable. Compara con el caso 7: la glucosa y la HbA1c bajan con algo menos de insulina.',
  58: 'La tipo 1 con su basal, entrenada. En «Antes» está más baja que en el caso 48 y en «Durante» baja más: con la misma insulina le sobra. Quien entrena suele necesitar menos.',
  59: 'La tipo 1 con su basal y una infección: glucosa alta y cetonas en reposo. Sale el aviso de no empezar. Con la sesión la glucosa no baja. No es día de ejercicio.',
  60: 'El sano tras días sin comer: cetonas del ayuno, sin aviso (no hay diabetes). Con la sesión la glucosa no baja. Mira el músculo: se contrae, pero casi no capta glucosa; en ayunas tira de la grasa y de las cetonas.',
};

export const notaRetencion = '';
export const casosConRetencion: number[] = [];
