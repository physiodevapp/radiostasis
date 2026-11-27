/**
 * Datos de presentación del tema de natremia (fase N5): nombres cortos, grupos
 * de mecanismos, salidas, lo que muestra la vista y «Qué mirar en este caso».
 * Sin lógica ni DOM. El dibujo lo programa src/app/natremia/ con la tabla de
 * docs/natremia/vista-n4.md.
 *
 * TEXTOS PROVISIONALES (Opus 5.5, 24 nov 2026), redactados a partir de lo que
 * muestra el modelo calibrado y de las notas de la propuesta. Revisados por
 * Fable 5.2 (docs/natremia/revision-n5-fable.md, cambios aplicados el 25 nov 2026).
 */
import type { TextosTema, VistaCentralTema } from '../tema';
import { panelAnalitica } from './index';

export const fuentes = 'Basado en artículos científicos indexados en PubMed.';

export const textos: TextosTema = {
  subtitulo: 'Simulador del sodio en sangre: agua, sodio y volumen · modelo cualitativo',
  simuladorIA: 'un simulador docente y cualitativo de la natremia (el sodio en sangre): agua, sodio y volumen',
  dondeMirar: 'la natremia, los mecanismos y la analítica',
  tituloIndicador: 'Natremia',
  tituloSalidas: 'Balances y volúmenes',
  salidasEnFrase: 'balances y volúmenes',
  sonido: 'Sonido: sintonía al girar los mandos',
  comoEmpezar: 'Elige un caso en la cabecera o gira un mando de causa. Después cambia la escala de tiempo. «Días» enseña el cambio reciente: el cerebro aún no se ha adaptado. «Estado estable» enseña el equilibrio nuevo, cuando ya nada cambia: el cerebro se ha adaptado. «Horas» enseña las primeras 24 horas de un tratamiento (pestaña «Tratamientos») o el día de una prueba de resistencia (pestaña «Ejercicio»).',
  comoLeer:
    'La densidad de los puntos es la natremia; la altura del líquido, el volumen; la línea discontinua, lo normal. El plasma se llena según el volumen circulante efectivo, no según el extracelular. Las flechas blancas son agua que pasa de un sitio a otro. ' +
    // N7c: el sudor (docs/natremia/vista-n7.md); textos revisados por Fable 5.2 (revision-sudor-fable.md, X1).
    'El sudor solo sale en «Horas», con la prueba o con calor. Se forma del líquido de fuera de las células: en el dibujo sale del plasma, que es parte de ese líquido, y cruza la piel (la barra marrón). Más poros y gotas más rápidas, más sudor. Cada gota de sudor lleva un punto de sodio; cada gota de las pérdidas digestivas, cuatro. Con el sudor se va sobre todo agua: si no se repone, la natremia sube y sale agua de las células (caso 40); si se bebe más de lo que se suda, la natremia baja y entra agua en las células (caso 38).',
  notaVista: {
    titular: 'Concentración no es cantidad.',
    texto: 'La natremia es sodio por litro, no el sodio del cuerpo. Las células del cuerpo del dibujo no se adaptan con el tiempo; la del cerebro, sí. Es un límite del simulador.',
  },
  // Fase N6c: tratamientos y escala «Horas». Revisados por Fable 5.2 (revision-n6c-fable.md; U1–U27 aplicados el 26 nov 2026).
  farmacos: { pestana: 'Tratamientos', grupoCasos: 'Tratamientos', rotuloNota: 'El tratamiento.', tipo: 'Tratamiento', quitar: 'Quitar tratamiento' },
  horas: {
    nota: {
      cronica: 'Los tratamientos empiezan ahora; sin tratamiento no cambia nada',
      aguda: 'Los tratamientos empiezan ahora; sin tratamiento, la enfermedad sigue su curso',
    },
    partida: {
      titulo: 'Partida',
      aguda: 'Aguda (menos de 48 h)',
      cronica: 'Crónica',
      ayuda: 'De dónde parte el paciente: aguda, la de «Días» (el cerebro aún no se ha adaptado); crónica, la del estado estable (ya se ha adaptado)',
    },
    soloHoras: 'solo en Horas',
    soloHorasFuera: 'Los sueros solo actúan en «Horas»: un suero se pone unas horas. En esta escala no hacen nada.',
  },
  // Fase N7c: ruedas del día de la prueba (S2–S4). «Horas» con ellas es el día de la prueba: la prueba y las horas siguientes (S3).
  prueba: {
    rotulo: 'El día de la prueba',
    detalle: 'solo en «Horas»',
    notaHoras: 'El día de la prueba: la prueba y las horas siguientes. La persona parte de su estado habitual',
    tiempo: 'Horas · el día de la prueba',
    fuera: 'La prueba, la bebida y el calor solo actúan en «Horas»: el día de la prueba. En esta escala no hacen nada.',
  },
  // Fase N8 (T2): en los retos del día de la prueba la bebida está oculta y es parte de la respuesta.
  reto: {
    respuestas: { bebidaPrueba: ['No bebió', 'Bebió de más'] },
    // Y16 y Y17 de la revisión de la N8c.
    ocultas: 'La bebida durante la prueba está oculta en «Ejercicio»: toca su placa para elegir «Bebió de más» o «No bebió». Las causas de «Respuesta» son las de todos los días: elige una solo si crees que además la hay.',
    respuesta: 'Solo si crees que además hay una causa de todos los días',
    ayudaOcultas: 'Toca la placa de la bebida para elegir tu respuesta',
  },
  fichaEstudio: {
    titulo: 'Natremia',
    valores: [['Natremia', 'natremia'], ['Osmolaridad efectiva', 'osmP']],
    salidas: 'Balances y volúmenes',
    preguntas: [
      '¿Qué mueve la natremia en este caso: el agua, el sodio o los dos? Sigue el camino desde la causa.',
      '¿Cómo está el volumen extracelular? ¿Y el volumen circulante efectivo? ¿Qué valores de la analítica lo delatan?',
      '¿Qué vigilarías en la consulta de fisioterapia y cuándo avisarías al médico?',
    ],
  },
};

/**
 * Dibujo central: compartimentos de agua y célula del cerebro. La bebida sale de
 * las relaciones 13, 201 y 67 (corrección 1 de vista-n4.md) y, el día de la
 * prueba, también de la 251 (lo que se bebe de más o se deja de beber; N7c).
 */
export const central: VistaCentralTema = { tipo: 'agua-sodio', bebida: [13, 201, 67, 251], referenciaBebida: 67 };

/** Nombre corto en la placa del mando o dentro de la ventana. */
export const nombreCorto: Record<string, string> = {
  accesoAgua: 'Acceso al agua',
  polidipsia: 'Polidipsia primaria',
  sal: 'Ingesta de sal',
  adhAutonoma: 'ADH autónoma',
  diNefrogenica: 'DI nefro­génica',
  perdidasDigestivas: 'Pérdidas digestivas',
  icCirrosis: 'Insuf. cardíaca o cirrosis',
  suprarrenal: 'Insuf. supra­rrenal',
  hiperglucemia: 'Hiper­glucemia',
  edad: 'Edad',
  dietaSolutos: 'Dieta pobre en solutos',

  // Fase N6c: tratamientos.
  salinoIsotonico: 'Salino 0,9\u00a0%',
  salinoHipertonico: 'Salino hiper­tónico 3\u00a0%',
  restriccionHidrica: 'Restricción hídrica',
  vaptan: 'Vaptán',
  desmopresina: 'Desmo­presina',
  urea: 'Urea oral',
  tiazida: 'Tiazida',
  diureticoAsa: 'Diurético de asa',

  // Fase N7c: ejercicio.
  pruebaResistencia: 'Prueba de resis­tencia',
  bebidaPrueba: 'Bebida el día de la prueba',
  calor: 'Calor',
  sudor: 'Sudor',

  osmP: 'Osm. efectiva',
  adh: 'ADH',
  sed: 'Sed',
  reabAgua: 'Reabs. agua',
  diuresis: 'Diuresis',
  vce: 'Vol. circulante ef.',
  renina: 'Renina',
  angII: 'Angiotensina II',
  aldo: 'Aldosterona',
  mineralo: 'Act. mineralocort.',
  simpatico: 'Simpático',
  perfRenal: 'Perfusión renal',
  tfg: 'TFG',
  reabNa: 'Reabs. Na',
  osmolitos: 'Osmolitos',

  agua: 'Agua corporal total',
  sodio: 'Sodio corporal',
  vec: 'Volumen extracelular',
  volCerebro: 'Volumen de las células del cerebro',

  natremia: 'Natremia',
  osmU: 'Osm. urinaria',
  sodioU: 'Sodio urinario',
  potasio: 'Potasio',
  creatinina: 'Creatinina',
};

/** Nombre en el panel de analítica, si difiere del corto. */
export const nombreAnalitica: Record<string, string> = { osmP: 'Osm. plasmática' };

/** Fase N6c: pastilla («dónde actúa») e insignia de cada tratamiento. Los sueros, «solo en Horas» (la pone la interfaz). */
export const farmacosVista: Record<string, { pastilla: string; insignia: string }> = {
  salinoIsotonico: { pastilla: 'vena', insignia: 'SSF' },
  salinoHipertonico: { pastilla: 'vena', insignia: 'NaCl 3 %' },
  restriccionHidrica: { pastilla: 'bebida', insignia: 'restricción' },
  vaptan: { pastilla: 'receptor V2', insignia: 'vaptán' },
  desmopresina: { pastilla: 'receptor V2', insignia: 'DDAVP' },
  urea: { pastilla: 'orina', insignia: 'urea' },
  tiazida: { pastilla: 'túbulo distal', insignia: 'tiazida' },
  diureticoAsa: { pastilla: 'asa de Henle', insignia: 'asa' },
};

/** Orden de los 8 tratamientos en la rejilla de 3: sueros, lo que se bebe, el receptor V2, la orina y los diuréticos. */
export const ordenFarmacos = [
  'salinoIsotonico', 'salinoHipertonico', 'restriccionHidrica',
  'vaptan', 'desmopresina', 'urea',
  'tiazida', 'diureticoAsa',
];

/** Fase N7c: las tres ruedas del día de la prueba (pestaña «Ejercicio»). */
export const ordenPrueba = ['pruebaResistencia', 'bebidaPrueba', 'calor'];

/** Orden de los 11 mandos en la rejilla de 3 (el del encargo de la N4). */
export const ordenCausas = [
  'accesoAgua', 'polidipsia', 'sal',
  'adhAutonoma', 'diNefrogenica', 'perdidasDigestivas',
  'icCirrosis', 'suprarrenal', 'hiperglucemia',
  'edad', 'dietaSolutos',
];

/** Los 16 mecanismos, agrupados por su sensor (diseño de la N4). El sudor (N7c), con el ejercicio. */
export const gruposMecanismos: { nombre: string; nodos: string[] }[] = [
  { nombre: 'Osmorregulación · sensor: osmolaridad', nodos: ['osmP', 'adh', 'sed', 'reabAgua', 'diuresis'] },
  { nombre: 'Volumen · sensor: volumen circulante', nodos: ['vce', 'renina', 'angII', 'aldo', 'mineralo', 'simpatico'] },
  { nombre: 'Riñón', nodos: ['perfRenal', 'tfg', 'reabNa'] },
  { nombre: 'Cerebro', nodos: ['osmolitos'] },
  { nombre: 'Ejercicio', nodos: ['sudor'] },
];

/** Salidas en ventanas anchas junto al dial (la natremia va en el dial). */
export const determinantes = ['agua', 'sodio', 'vec', 'volCerebro'];

/** La pista automática de un reto no nombra la ADH: se llama como una causa (ADH autónoma). */
export const evitaEnPista = ['adh'];

export const gruposClavesReto: string[][] = [
  panelAnalitica,
  [...determinantes, ...gruposMecanismos.flatMap((g) => g.nodos).filter((id) => !panelAnalitica.includes(id))],
];

/** «Cómo leerla»: lo que muestra el dibujo y el nodo que lo mueve. */
export const propiedades: { propiedad: string; nodo: string; texto: string; deVista?: 'bebida' | 'sudor' }[] = [
  { propiedad: 'Densidad del sodio', nodo: 'natremia', texto: 'natremia' },
  { propiedad: 'Intersticio y plasma', nodo: 'vec', texto: 'vol. extracelular' },
  { propiedad: 'Llenado del plasma', nodo: 'vce', texto: 'vol. circulante' },
  { propiedad: 'Célula del cerebro', nodo: 'volCerebro', texto: 'volumen' },
  // N7c: la flecha es la de lo que se bebe (la del dibujo y la del móvil), no la de la sed.
  { propiedad: 'Gotas de la bebida', nodo: 'sed', texto: 'lo que se bebe', deVista: 'bebida' },
  // N7c: solo cuando el sudor se dibuja (en «Horas», con la prueba o con calor).
  { propiedad: 'Poros y gotas del sudor', nodo: 'sudor', texto: 'sudor', deVista: 'sudor' },
  { propiedad: 'Gotas y color de la orina', nodo: 'diuresis', texto: 'diuresis' },
];

/** «Qué mirar en este caso», por id de caso (revisados, ver arriba). */
export const queMirar: Record<number, string> = {
  1: 'La natremia está muy baja, pero el sodio del cuerpo baja poco: lo que sobra es agua. Los volúmenes casi no se mueven y no hay edemas. La ADH está alta con la osmolaridad baja, cuando debería estar frenada, y la orina sale concentrada. Cambia a «Días»: la célula del cerebro está muy hinchada y aún no se ha adaptado. En estado estable ha soltado osmolitos y casi recupera su tamaño. Las células del cuerpo del dibujo no se adaptan: es un límite del simulador (mira la nota bajo la vista).',
  2: 'Mucha orina y muy diluida, con la ADH muy baja. La sed compensa: el agua y la natremia cambian algo, pero poco. Gira el acceso al agua hasta «nulo» y cambia a «Días»: falta agua, la natremia sube mucho y la célula del cerebro se encoge.',
  3: 'Se parece a la diabetes insípida central: mucha orina muy diluida y mucha sed. La diferencia está en la ADH, que aquí sube: el riñón no le responde.',
  4: 'Entra mucha agua (mira la bebida) y el riñón la elimina con una orina abundante y muy diluida. La natremia baja poco. La ADH y la sed están frenadas: es la respuesta adecuada. En «Días» la célula del cerebro se hincha poco, porque la natremia baja poco: compara con el caso 1.',
  5: 'Se bebe menos que en el caso 4, y aun así la natremia baja mucho. La orina es muy diluida y no aumenta: sin solutos, el riñón no puede eliminar más agua. Quita la dieta pobre en solutos: con la misma bebida, la natremia apenas se mueve. Cambia a «Días» para ver la célula del cerebro hinchada.',
  6: 'Se vacía el extracelular: bajan el intersticio y el plasma. El sodio del cuerpo cae mucho y el agua poco: por eso baja la natremia. La renina y la aldosterona suben y el sodio urinario baja: el riñón retiene sodio. La ADH sube aunque la osmolaridad sea baja: manda el volumen. Gira el acceso al agua hasta «nulo» y cambia a «Días»: con la misma pérdida, sin beber, la natremia sube.',
  7: 'Sobran agua y sodio: el intersticio rebosa (edema). Pero el plasma queda bajo su línea: el depósito enseña lo llenas que están las arterias, no la cantidad de plasma. El riñón responde como si faltara volumen: renina y aldosterona muy altas, sodio urinario muy bajo y ADH alta. Por eso la natremia baja aunque sobre sodio. Compáralo con el SIADH.',
  8: 'Falta volumen y la natremia baja mucho, pero el sodio urinario no baja como en los vómitos: sin aldosterona, el riñón no puede retener sodio. La renina sube mucho, la aldosterona baja mucho y el potasio sube.',
  9: 'Natremia baja con osmolaridad alta: la glucosa saca agua de las células y diluye el sodio. La orina arrastra agua y el cuerpo la pierde. Cambia a «Minutos» y mira solo la célula del cerebro: se encoge antes de adaptarse. En estado estable ha ganado osmolitos y recupera su tamaño.',
  10: 'Míralo en «Días»: nadie vive en estado estable sin agua. Falta agua, no sodio: la natremia y la osmolaridad suben mucho. La ADH y la sed están muy altas y la orina sale escasa y muy concentrada. Baja sobre todo el agua de las células, el extracelular baja poco y la célula del cerebro se encoge.',
  11: 'La misma falta de agua da más hipernatremia en la persona mayor: bebe menos de lo que necesita y concentra peor la orina. Gira la edad hasta «joven» y compara la natremia.',
  12: 'La sal cambia el volumen, no la natremia: suben el sodio del cuerpo y el extracelular, y el sodio urinario sube mucho. Da sed, se bebe y se orina más: la natremia queda casi igual. La renina y la aldosterona bajan.',
  13: 'Con poca sal el riñón la conserva: suben la renina y la aldosterona y baja el sodio urinario. El volumen extracelular baja algo, pero la natremia no cambia.',
  14: 'La edad sola no mueve nada. Hace falta otra causa, como la falta de agua: compara con el caso 11.',
  // Fase N6c: casos de tratamiento. Revisados por Fable 5.2 (revision-n6c-fable.md; U1–U27 aplicados el 26 nov 2026).
  15: 'Beber menos mejora el SIADH, pero despacio y no del todo. En estado estable la natremia sube de muy baja a baja; la ADH sigue alta y la orina, concentrada. Cambia a «Horas»: en 24 horas apenas se mueve.',
  16: 'Mira la célula del cerebro. Estaba adaptada: había soltado osmolitos. A dosis plena el salino hipertónico sube la natremia a lo normal en 24 horas, los osmolitos no vuelven a tiempo y la célula se encoge: sale el aviso. El agua, el sodio y el volumen extracelular salen «↑↑» porque la dosis plena es excesiva a propósito. Compara con el caso 17 (dosis baja) y con el 18 (partida aguda).',
  17: 'La misma enfermedad con un tercio de la dosis del caso 16: la natremia sube poco a poco y la célula del cerebro mantiene su tamaño. Sin aviso.',
  18: 'Partida aguda: la célula del cerebro está hinchada y aún no ha soltado osmolitos. La misma dosis que en el caso 16 la devuelve a su tamaño sin encogerla. Cambia la partida a «Crónica» y compara.',
  19: 'El mismo suero que en los vómitos (caso 20) no mejora el SIADH: la ADH sigue alta, la orina concentrada y el sodio sale por la orina. El agua se queda y la natremia no sube. Fíjate en la ADH y en la orina, no en los volúmenes: aquí el simulador llena de más el extracelular.',
  20: 'Faltaba volumen y la ADH estaba alta. El salino llena el volumen, la ADH se apaga y sale mucha orina diluida. En estas 24 horas la natremia sube poco: la subida fuerte llega después, con la orina diluida. Es el riesgo de sobrecorrección.',
  21: 'La desmopresina se usa para frenar una subida demasiado rápida: corta la orina diluida del caso 20 (compara la diuresis). Con la orina fija, el salino 0,9 % se comporta como en el SIADH y la natremia acaba más baja que al empezar.',
  22: 'En «Horas» el vaptán sube la natremia sin encoger la célula del cerebro. En la clínica el vaptán también puede subirla de más: se vigila igual. Cambia a estado estable: la natremia se normaliza, con sed y más orina, aunque la ADH sigue alta.',
  23: 'En «Horas» la urea sube la natremia menos que el vaptán (caso 22) y la orina aumenta. En estado estable la natremia queda baja, pero menos que sin tratamiento.',
  24: 'La desmopresina a dosis plena sustituye a la ADH que falta: en estado estable todo vuelve a lo normal. Solo la ADH propia queda al mínimo. En «Horas» la célula del cerebro se hincha un poco: estaba adaptada a la natremia alta.',
  25: 'Todo igual que sin desmopresina (caso 3): el riñón no responde. Así se distingue de la diabetes insípida central (caso 24).',
  26: 'Míralo en «Días». Con desmopresina la orina no puede diluirse: el agua que se bebe se queda, la natremia baja mucho y la célula del cerebro se hincha.',
  27: 'En el mayor, la tiazida sola apenas baja la natremia. Bajan el volumen extracelular y el potasio, y sube la renina. En «Días» el sodio urinario sube: se pierde sodio.',
  28: 'Con polidipsia, la tiazida baja la natremia bastante más que la polidipsia sola: el riñón elimina peor el agua que entra. Compara con el caso 35 (asa).',
  29: 'El asa saca sodio y agua: bajan el volumen extracelular y el potasio, y sube la renina. La natremia no cambia y la orina sale menos concentrada.',
  30: 'Partida aguda, en «Horas». El asa baja algo el volumen extracelular, que sigue alto, pero la natremia sigue baja: el volumen circulante sigue bajo y la renina, muy alta.',
  31: 'Control: en una persona sana el salino 0,9 % no cambia la natremia. Sube el volumen extracelular y el sodio sale por la orina.',
  32: 'Control: el salino hipertónico sube la natremia de una persona sana y encoge la célula del cerebro. Suben la sed y la ADH. Sin aviso: la natremia no estaba baja.',
  33: 'Control: el vaptán sube algo la natremia de una persona sana; da sed y más orina.',
  34: 'Control: la desmopresina baja la natremia de una persona sana. La ADH propia y la sed se frenan.',
  35: 'Con la misma polidipsia que el caso 28, el asa apenas mueve la natremia, al contrario que la tiazida. Baja el volumen extracelular y la orina sale abundante.',
  36: 'La polidipsia crónica deja la natremia poco baja y el cerebro adaptado. El salino hipertónico la normaliza en 24 horas y la célula se encoge: el aviso es de precaución, porque la natremia de partida no era muy baja. Es un caso para ver el aviso: una hiponatremia leve sin síntomas no se trata con salino hipertónico.',
  // Fase N7c: casos de ejercicio, en «Horas»: el día de la prueba (S3). Redactados por Opus 5.5 el 26 nov 2026; revisados por Fable 5.2 (docs/natremia/revision-n7c-fable.md, W1–W8).
  37: 'El día de una maratón en fresco, bebiendo según la sed. La ADH sube con el esfuerzo y se orina poco, pero lo que se bebe cubre el sudor: la natremia y la célula del cerebro quedan normales. Es una de las dos llaves de la hiponatremia del ejercicio, el riñón que ahorra orina, sin la otra: beber de más. Gira la bebida hacia «de más» (caso 38).',
  38: 'La misma maratón bebiendo de más. Sobra agua: la natremia baja y la célula del cerebro se hincha. Sale el aviso. Mira la ADH: no está alta, pero tampoco frenada, como tendría que estar con la osmolaridad baja; por eso la orina no sale diluida. Compara con el caso 39, sin prueba.',
  39: 'Control: el mismo hábito de bebida un día sin prueba. La ADH se frena y sale más orina, y diluida: la natremia apenas se mueve. En el caso 38 cambian dos cosas: entra más agua, porque con ese hábito se bebe de más durante todas las horas de la prueba, y la ADH del esfuerzo no deja eliminarla.',
  40: 'Una maratón con calor y sin beber: el otro extremo. Se suda mucho y no se repone: la natremia sube, la célula del cerebro se encoge y baja el volumen. La sed y la ADH están muy altas, la orina sale escasa y concentrada, y suben la renina y la creatinina.',
  41: 'Con el mismo calor, bebiendo según la sed, la natremia apenas sube (sale «=»), mucho menos que sin beber (caso 40): la sed repone casi todo el sudor. El agua del cuerpo baja y la creatinina sube.',
  42: 'El mismo día de calor en una persona mayor: nota menos la sed y la natremia sube más que en el joven (caso 41): aquí ya sale «↑». La célula del cerebro se encoge.',
  43: 'Control: una prueba corta en fresco, bebiendo según la sed, apenas mueve nada: solo sube un poco la sed, porque algo se suda. La ADH del esfuerzo aparece en las pruebas largas.',
  44: 'La hiponatremia del caso 38 con salino 0,9 %: llena el volumen, la ADH se frena y sale orina diluida y con sodio, pero la natremia no mejora en estas horas. No se aconseja: aumenta la sobrecarga. Compara con el hipertónico (caso 45).',
  45: 'La misma hiponatremia con salino hipertónico a dosis baja: la natremia mejora y la célula del cerebro se hincha menos. Sin aviso de corrección rápida: es aguda, el cerebro no se había adaptado.',
  46: 'Una maratón en fresco sin beber: se pierde agua por el sudor y la natremia sube algo. La sed y la ADH están muy altas. Compara las tres bebidas en la misma maratón: nada (este caso), según la sed (caso 37) y de más (caso 38).',
  47: 'Una ultra bebiendo de más: la natremia baja más que en la maratón (caso 38), con aviso. Aquí la ADH sí está alta y la orina es escasa.',
  48: 'La misma hiponatremia del caso 38 con restricción hídrica: sin el agua de más, la natremia vuelve a lo normal y no hay aviso. El agua sobrante era la causa. La sed y la ADH salen altas: la restricción a tope corta también lo que se bebe por sed.',
};

export const notaRetencion = '';
export const casosConRetencion: number[] = [];
