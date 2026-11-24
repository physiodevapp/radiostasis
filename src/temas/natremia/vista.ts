/**
 * Datos de presentación del tema de natremia (fase N5): nombres cortos, grupos
 * de mecanismos, salidas, lo que muestra la vista y «Qué mirar en este caso».
 * Sin lógica ni DOM. El dibujo lo programa src/app/natremia/ con la tabla de
 * docs/natremia/vista-n4.md.
 *
 * TEXTOS PROVISIONALES (Opus 5.5, 24 nov 2026), redactados a partir de lo que
 * muestra el modelo calibrado y de las notas de la propuesta. Pendientes de
 * revisión con Fable 5.2 en una sesión aparte: docs/natremia/revision-fichas.md
 * (`npm run revision-fichas -- natremia`).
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
  comoEmpezar: 'Elige un caso en la cabecera o gira un mando de causa. Después cambia la escala de tiempo: en «Días» el cerebro aún no se ha adaptado; en estado estable, sí.',
  comoLeer:
    'La densidad de los puntos es la natremia; la altura del líquido, el volumen; la línea discontinua, lo normal. El plasma se llena según el volumen circulante efectivo, no según el extracelular. Las flechas blancas son agua que pasa de un sitio a otro.',
  notaVista: {
    titular: 'Concentración no es cantidad.',
    texto: 'Las células del cuerpo se dibujan según la osmolaridad: el modelo solo calcula la adaptación de la célula del cerebro.',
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

/** Dibujo central: compartimentos de agua y célula del cerebro. La bebida sale de las relaciones 13, 201 y 67 (corrección 1 de vista-n4.md). */
export const central: VistaCentralTema = { tipo: 'agua-sodio', bebida: [13, 201, 67], referenciaBebida: 67 };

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
  osmolitos: 'Osmolitos cerebrales',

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

/** Orden de los 11 mandos en la rejilla de 3 (el del encargo de la N4). */
export const ordenCausas = [
  'accesoAgua', 'polidipsia', 'sal',
  'adhAutonoma', 'diNefrogenica', 'perdidasDigestivas',
  'icCirrosis', 'suprarrenal', 'hiperglucemia',
  'edad', 'dietaSolutos',
];

/** Los 15 mecanismos, agrupados por su sensor (diseño de la N4). */
export const gruposMecanismos: { nombre: string; nodos: string[] }[] = [
  { nombre: 'Osmorregulación · sensor: osmolaridad', nodos: ['osmP', 'adh', 'sed', 'reabAgua', 'diuresis'] },
  { nombre: 'Volumen · sensor: volumen circulante', nodos: ['vce', 'renina', 'angII', 'aldo', 'mineralo', 'simpatico'] },
  { nombre: 'Riñón', nodos: ['perfRenal', 'tfg', 'reabNa'] },
  { nombre: 'Cerebro', nodos: ['osmolitos'] },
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
export const propiedades: { propiedad: string; nodo: string; texto: string }[] = [
  { propiedad: 'Densidad del sodio', nodo: 'natremia', texto: 'natremia' },
  { propiedad: 'Intersticio y plasma', nodo: 'vec', texto: 'vol. extracelular' },
  { propiedad: 'Llenado del plasma', nodo: 'vce', texto: 'vol. circulante' },
  { propiedad: 'Célula del cerebro', nodo: 'volCerebro', texto: 'volumen' },
  { propiedad: 'Gotas de la bebida', nodo: 'sed', texto: 'sed' },
  { propiedad: 'Gotas y color de la orina', nodo: 'diuresis', texto: 'diuresis' },
];

/** «Qué mirar en este caso», por id de caso. Provisionales (ver arriba). */
export const queMirar: Record<number, string> = {
  1: 'El sodio está muy bajo, pero el sodio del cuerpo apenas cambia: lo que sobra es agua. Los volúmenes casi no se mueven y no hay edemas. La ADH está alta con la osmolaridad baja, cuando debería estar frenada, y la orina sale concentrada. Cambia a «Días»: la célula del cerebro está muy hinchada y aún no se ha adaptado. En estado estable ha soltado osmolitos y casi recupera su tamaño. Las células del cuerpo del dibujo siguen hinchadas: el simulador solo calcula la adaptación de la célula del cerebro.',
  2: 'Mucha orina y muy diluida, con la ADH muy baja. La sed compensa: el agua y la natremia cambian algo, pero poco. Gira el acceso al agua hasta «nulo» y cambia a «Días»: falta agua, la natremia sube mucho y la célula del cerebro se encoge.',
  3: 'Se parece a la diabetes insípida central: mucha orina muy diluida y mucha sed. La diferencia está en la ADH, que aquí sube: el riñón no le responde.',
  4: 'Entra mucha agua (mira la bebida) y el riñón la elimina con una orina abundante y muy diluida. La natremia baja poco. La ADH y la sed están frenadas: es la respuesta adecuada.',
  5: 'Se bebe casi como en la polidipsia, pero aquí la natremia baja mucho. La orina es muy diluida y no aumenta: sin solutos, el riñón no puede eliminar más agua. Cambia a «Días» para ver la célula del cerebro hinchada.',
  6: 'Se vacía el extracelular: bajan el intersticio y el plasma, y el sodio del cuerpo cae mucho. La renina y la aldosterona suben y el sodio urinario baja: el riñón retiene sodio. La ADH sube aunque la osmolaridad sea baja: manda el volumen. Gira el acceso al agua hasta «nulo» y cambia a «Días»: con la misma pérdida, sin beber, la natremia sube.',
  7: 'Sobran agua y sodio: el intersticio rebosa (edema). Pero el plasma queda bajo su línea: el volumen circulante efectivo baja. El riñón responde como si faltara volumen: renina y aldosterona muy altas, sodio urinario muy bajo y ADH alta. Por eso la natremia baja aunque sobre sodio. Compáralo con el SIADH.',
  8: 'Falta volumen y la natremia baja mucho, pero el sodio urinario no baja como en los vómitos: sin aldosterona, el riñón no puede retener sodio. La renina sube mucho, la aldosterona baja mucho y el potasio sube.',
  9: 'Sodio bajo con osmolaridad alta: la glucosa saca agua de las células y diluye el sodio. La orina arrastra agua y el cuerpo la pierde. Cambia a «Minutos»: la célula del cerebro se encoge antes de adaptarse. En estado estable ha ganado osmolitos y recupera su tamaño.',
  10: 'Falta agua, no sodio: la natremia y la osmolaridad suben mucho. La ADH y la sed están muy altas y la orina sale escasa y muy concentrada. Cambia a «Días»: baja sobre todo el agua de las células, el extracelular baja poco y la célula del cerebro se encoge.',
  11: 'La misma falta de agua da más hipernatremia en la persona mayor: nota menos la sed y concentra peor la orina. Gira la edad hasta «joven» y compara la natremia.',
  12: 'La sal cambia el volumen, no la natremia: suben el sodio del cuerpo y el extracelular, y el sodio urinario sube mucho. Da sed, se bebe y se orina más: la natremia queda casi igual. La renina y la aldosterona bajan.',
  13: 'Con poca sal el riñón la conserva: suben la renina y la aldosterona y baja el sodio urinario. El volumen extracelular baja algo, pero la natremia no cambia.',
  14: 'La edad sola no mueve nada. Hace falta otra causa, como la falta de agua: compara con el caso 11.',
};

export const notaRetencion = '';
export const casosConRetencion: number[] = [];
