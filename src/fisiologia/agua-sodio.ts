import { INTENSIDAD, type Nodo, type Relacion, type RelacionSuma } from '../motor/tipos';

/**
 * Biblioteca común (fase N3 de la natremia): nodos y relaciones que separan el
 * balance de agua y el de sodio. Las relaciones se numeran desde la 201 para
 * que nunca coincidan con las de la hipertensión (docs/natremia/propuesta-modelo.md,
 * v0.2). Las intensidades escritas aquí son las de partida de la propuesta; los
 * ajustes de la calibración están en src/temas/natremia/calibracion.ts, con su
 * motivo. Los textos son los del tema de natremia, el primero que los usa.
 *
 * La 232 es la «16b» de la propuesta: la misma vía que la 16 (Reabsorción de
 * agua → Diuresis), pero solo por debajo de 0 (diluir la orina), para que la
 * dieta pobre en solutos (221) limite la dilución sin tocar la concentración.
 *
 * Las 233–236 entran con la revisión de la N3 (docs/natremia/revision-n3-fable.md,
 * D4–D6, aprobadas por Edu el 24 nov 2026). La 235 es la «8b»: la misma vía
 * que la 8 (Osmolaridad → ADH), pero solo por debajo de 0 (frenar la ADH), para
 * que el volumen circulante efectivo (236) desplace el umbral osmótico sin
 * tocar el motor. La 234 es un supuesto validado por Edu, como la 230.
 */

const { debil: D, moderada: M, fuerte: F } = INTENSIDAD;
const UNI: [number, number] = [0, 1];
const BI: [number, number] = [-1, 1];

const causa = (id: string, codigo: string, nombre: string, frecuencia: Nodo['frecuencia'], explicacion?: string): Nodo => ({
  id, codigo, nombre, tipo: 'causa', calculo: 'entrada', rango: UNI, etiquetas: ['no', 'sí'], frecuencia, ...(explicacion ? { explicacion } : {}),
});

/** 7 causas nuevas. */
const causas: Nodo[] = [
  causa('polidipsia', 'C2', 'Polidipsia primaria', 'poco_frecuente', 'Se bebe mucho más de lo que pide la sed.'),
  causa('diNefrogenica', 'C5', 'Diabetes insípida nefrogénica', 'poco_frecuente', 'El riñón no responde a la ADH: litio, hipercalcemia o causa genética (rara).'),
  causa('perdidasDigestivas', 'C6', 'Pérdidas digestivas', 'comun', 'Vómitos o diarrea.'),
  causa('icCirrosis', 'C7', 'Insuficiencia cardíaca o cirrosis', 'comun', 'Gasto cardíaco bajo (insuficiencia cardíaca) o vasodilatación arterial (cirrosis): las arterias quedan poco llenas aunque sobre líquido.'),
  causa('suprarrenal', 'C8', 'Insuficiencia suprarrenal primaria', 'rara', 'La corteza suprarrenal destruida apenas fabrica aldosterona ni cortisol (enfermedad de Addison).'),
  causa('hiperglucemia', 'C9', 'Hiperglucemia', 'comun', 'Glucosa alta en sangre (diabetes descompensada).'),
  causa('dietaSolutos', 'C11', 'Dieta pobre en solutos', 'poco_frecuente', 'Muy pocas proteínas: «té con tostadas» o mucha cerveza con poca comida.'),
];

const mecanismo = (id: string, codigo: string, nombre: string, explicacion: string): Nodo => ({
  id, codigo, nombre, tipo: 'mecanismo', calculo: 'suma', rango: BI, explicacion,
});

/** 2 mecanismos nuevos. */
const mecanismos: Nodo[] = [
  mecanismo('vce', 'M14', 'Volumen circulante efectivo', 'Lo bien llenas que están las arterias: lo que notan los barorreceptores y el riñón.'),
  mecanismo('osmolitos', 'M15', 'Osmolitos cerebrales', 'Solutos que las células del cerebro pierden o ganan para defender su volumen; tardan unos dos días.'),
];

/** 4 salidas nuevas (la natremia es un nodo de analítica que ya existía). */
const salidas: Nodo[] = [
  { id: 'agua', codigo: 'S1', nombre: 'Agua corporal total', tipo: 'salida', calculo: 'acumulador', rango: BI,
    explicacion: 'Lo que se bebe menos lo que se orina y se pierde.' },
  { id: 'sodio', codigo: 'S2', nombre: 'Sodio corporal', tipo: 'salida', calculo: 'acumulador', rango: BI,
    explicacion: 'Lo que se ingiere menos lo que se excreta o se pierde.' },
  { id: 'vec', codigo: 'S3', nombre: 'Volumen extracelular', tipo: 'salida', calculo: 'suma', rango: BI,
    explicacion: 'Plasma y líquido entre las células. Sigue al sodio corporal: edemas o falta de volumen.' },
  { id: 'volCerebro', codigo: 'S5', nombre: 'Volumen de las células del cerebro', tipo: 'salida', calculo: 'suma', rango: BI,
    explicacion: 'Se hinchan cuando baja la tonicidad y se encogen cuando sube.' },
];

/** 1 valor de analítica nuevo. */
const analitica: Nodo[] = [
  { id: 'sodioU', codigo: 'A4', nombre: 'Sodio urinario', tipo: 'analitica', calculo: 'suma', rango: BI,
    explicacion: 'Concentración de sodio en la orina: baja cuando el riñón retiene sodio y sube con la orina concentrada.' },
];

export const nodosAguaSodio: Nodo[] = [...causas, ...mecanismos, ...salidas, ...analitica];

function s(
  n: number, origen: string, destino: string, signo: '+' | '-', intensidad: number,
  tiempo: RelacionSuma['tiempo'], pmid: string[], explicacion: string, extra: Partial<RelacionSuma> = {},
): RelacionSuma {
  return { n, tipo: 'suma', origen, destino, signo, intensidad, tiempo, fuente: 'PubMed', pmid, explicacion, ...extra };
}

/** Relaciones 201–236 (36 nuevas). */
export const relacionesAguaSodio: Relacion[] = [
  // Balance de agua
  s(201, 'polidipsia', 'agua', '+', M, 'dias', ['29120013'], 'Se bebe por encima de la sed; un riñón sano elimina casi todo el exceso'),
  s(202, 'perdidasDigestivas', 'agua', '-', M, 'dias', ['2701836', '9382413'], 'Vómitos y diarrea pierden agua con sodio, en la misma proporción que la 206 (convención isotónica)'),
  s(203, 'hiperglucemia', 'diuresis', '+', M, 'dias', ['38610721', '32984372'], 'Diuresis osmótica: por encima del umbral renal, la glucosa filtrada arrastra agua a la orina', { umbral: 0.25 }),

  // Balance de sodio
  s(204, 'sal', 'sodio', '+', M, 'dias', ['23096366', '16599862'], 'Más sal ingerida, más sodio corporal, hasta que el riñón excreta lo mismo que entra'),
  s(205, 'reabNa', 'sodio', '+', F, 'dias', ['2063193', '16599862'], 'El sodio que el riñón no excreta se queda en el cuerpo'),
  s(206, 'perdidasDigestivas', 'sodio', '-', M, 'dias', ['2701836', '9382413'], 'Depleción de volumen: se pierde sodio con su agua'),

  // Concentración y volúmenes
  s(207, 'sodio', 'natremia', '+', F, 'minutos', ['16180947', '41692632'], 'La natremia depende del sodio (y del potasio) intercambiable…'),
  s(208, 'agua', 'natremia', '-', 1.2, 'minutos', ['41692632', '41087199', '41176477'], '…dividido por el agua corporal total. Pesa algo más que el sodio para que, si sobran los dos, la natremia baje'),
  s(209, 'hiperglucemia', 'natremia', '-', 0.45, 'minutos', ['10225241', '38610721'], 'La glucosa saca agua de las células y diluye el sodio'),
  s(210, 'natremia', 'osmP', '+', F, 'minutos', ['16599862'], 'El sodio es el principal soluto del plasma'),
  s(211, 'hiperglucemia', 'osmP', '+', F, 'minutos', ['32984372', '38610721', '28174217'], 'La glucosa sube la tonicidad más de lo que el agua que sale de las células la corrige: sodio bajo con osmolaridad alta'),
  s(212, 'sodio', 'vec', '+', F, 'minutos', ['16599862', '23096366'], 'El sodio se queda fuera de las células y sujeta allí el agua: más sodio corporal, más volumen extracelular'),
  s(213, 'agua', 'vec', '+', 0.45, 'minutos', ['21923421'], 'Unos dos tercios del agua corporal están dentro de las células: al volumen extracelular le toca un tercio'),
  s(214, 'vec', 'vce', '+', F, 'minutos', ['23096366'], 'En la persona sana, más volumen extracelular llena más las arterias'),
  s(215, 'icCirrosis', 'vce', '-', F, 'minutos', ['2193561', '3050523'], 'Gasto cardíaco bajo o vasodilatación arterial: las arterias quedan poco llenas'),
  { n: 216, tipo: 'modula', origen: 'icCirrosis', destino: 'vce', relaciones: [214, 75], signo: '-', intensidad: 0.7, fuente: 'PubMed', pmid: ['2193561', '21852582'],
    explicacion: 'El líquido retenido va a los edemas y la ascitis y no llena las arterias; y el riñón no escapa de la ADH' },

  // ADH y sed
  s(217, 'perdidasDigestivas', 'adh', '+', D, 'minutos', ['16322164', '20309584'], 'Las náuseas y los vómitos liberan ADH por sí mismos (la diarrea no)'),
  s(218, 'suprarrenal', 'adh', '+', M, 'dias', ['2548097'], 'Sin cortisol, la ADH se libera de más (lo comparten la forma primaria y la secundaria)'),
  { n: 219, tipo: 'bloquea', origen: 'diNefrogenica', destino: 'reabAgua', relaciones: [11], maximo: 1, fuente: 'PubMed', pmid: ['26077742'],
    explicacion: 'El colector no responde a la ADH: como un bloqueo, corta también el tono normal de la vía' },
  { n: 220, tipo: 'modula', origen: 'edad', destino: 'reabAgua', relaciones: [11], signo: '-', intensidad: 0.3, fuente: 'PubMed', pmid: ['6472364', '11528342'],
    explicacion: 'El riñón del mayor concentra peor la orina' },
  { n: 221, tipo: 'modula', origen: 'dietaSolutos', destino: 'diuresis', relaciones: [232], signo: '-', intensidad: 0.6, fuente: 'PubMed', pmid: ['18337482', '9631849', '29120013'],
    explicacion: 'El riñón no elimina agua pura: sin solutos que excretar, no puede eliminar mucha agua aunque la ADH esté suprimida' },
  s(232, 'reabAgua', 'diuresis', '-', 0, 'minutos', ['11773613', '31395885'], 'Con la ADH suprimida, la orina sale abundante y diluida (la 16b de la propuesta: la 16 solo por debajo de 0)',
    { intensidadNegativa: F }),
  { n: 233, tipo: 'modula', origen: 'edad', destino: 'sed', relaciones: [9], signo: '-', intensidad: 0.35, fuente: 'PubMed', pmid: ['1858944'],
    explicacion: 'Con los años se nota menos la sed: la misma osmolaridad alta da menos sed' },
  s(235, 'osmP', 'adh', '+', 0, 'minutos', ['4750450'], 'Con la osmolaridad baja la ADH se frena (la 8b: la 8 solo por debajo de 0)',
    { intensidadNegativa: F }),
  { n: 236, tipo: 'modula', origen: 'vce', destino: 'adh', relaciones: [235], signo: '+', intensidad: F, fuente: 'PubMed', pmid: ['4750450'],
    explicacion: 'Con poco volumen circulante efectivo, la osmolaridad baja frena menos la ADH: el umbral osmótico baja' },

  // Riñón, sodio y sistema renina-angiotensina-aldosterona
  s(222, 'suprarrenal', 'aldo', '-', F, 'minutos', ['25617169'], 'La corteza destruida apenas fabrica aldosterona'),
  { n: 223, tipo: 'modula', origen: 'suprarrenal', destino: 'aldo', relaciones: [28, 73], signo: '-', intensidad: 1, fuente: 'PubMed', pmid: ['25617169', '8977748'],
    explicacion: 'Ni la angiotensina II ni el potasio pueden estimularla: aldosterona muy baja con renina muy alta' },
  s(224, 'vce', 'reabNa', '-', M, 'dias', ['16843081', '2034926'], 'Natriuresis por volumen: con las arterias llenas, el túbulo reabsorbe menos sodio (el escape del sodio en el SIADH)'),
  s(231, 'hiperglucemia', 'reabNa', '-', M, 'dias', ['32984372'], 'La glucosa que no se reabsorbe retiene agua y sodio en el túbulo: la diuresis osmótica pierde sodio, aunque menos que agua'),
  s(225, 'reabNa', 'sodioU', '-', F, 'minutos', ['3674097', '41087199'], 'Sodio urinario bajo cuando el riñón retiene sodio (falta de volumen, edemas)'),
  s(230, 'reabAgua', 'sodioU', '+', M, 'minutos', ['41087199'], 'El sodio urinario es una concentración: la orina concentrada concentra su sodio y la diluida lo diluye (supuesto validado por Edu)'),
  s(234, 'hiperglucemia', 'sodioU', '-', 0.35, 'dias', ['38610721'], 'La orina abundante de la diuresis osmótica lleva menos sodio por litro: el mismo sodio sale en más agua (supuesto validado por Edu)',
    { umbral: 0.25 }),
  s(226, 'perdidasDigestivas', 'potasio', '-', D, 'dias', ['21278718'], 'La diarrea pierde potasio; con vómitos se pierde por el riñón, por la aldosterona alta'),

  // Cerebro
  s(227, 'osmP', 'volCerebro', '-', F, 'minutos', ['41176477', '24074529', '20417691'], 'Con tonicidad baja entra agua en las células del cerebro (edema); con tonicidad alta sale'),
  s(228, 'osmP', 'osmolitos', '+', F, 'estable', ['30554800', '20417691'], 'Las células pierden osmolitos en la hiponatremia y los acumulan en la hipernatremia'),
  s(229, 'osmolitos', 'volCerebro', '+', F, 'estable', ['30554800', '20417691', '24074529'], 'Así recuperan su volumen: la hiponatremia crónica da menos síntomas, y corregirla deprisa daña'),
];
