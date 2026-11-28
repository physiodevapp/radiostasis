import { INTENSIDAD, type Nodo, type Relacion, type RelacionSuma } from '../motor/tipos';

/**
 * Biblioteca común (fase G2 de la glucemia): el páncreas, el hígado, el músculo,
 * la grasa, las cetonas y el riñón que pierde glucosa. Las relaciones se
 * numeran desde la 401 (P4 y C46 de docs/glucemia/propuesta-modelo.md, v0.2:
 * 401–449 modelo, 450–469 tratamientos, 470–489 ejercicio, 490–499 reserva; al
 * llenarse un bloque, 500–519, 520–539 y 540–559, sin renumerar). Lo que añadió
 * la revisión de Fable 5.2 (docs/glucemia/revision-g1-fable.md, C1–C48) está en
 * la reserva: 492–496; la 499 (insulina ⊗ 439), de la revisión de la
 * calibración (docs/glucemia/revision-g3-fable.md, G6). La 497 y la 498 quedan
 * para la comida de «Horas» (fase G6). Las intensidades escritas aquí son las de partida de la
 * v0.2; los ajustes de la calibración están en src/temas/glucemia/calibracion.ts,
 * con su motivo. Los textos son los del tema de glucemia, el primero que los usa.
 *
 * La 425 va fuera de su bloque (en «Comida, ayuno y riñón»). La 436 y la 494 son
 * dos relaciones sobre el mismo par (insulina → lipólisis): una curva con dos
 * tramos, no dos mecanismos (regla 2 de la propuesta).
 */

const { debil: D, moderada: M, fuerte: F } = INTENSIDAD;
const UNI: [number, number] = [0, 1];
const BI: [number, number] = [-1, 1];

const causa = (id: string, codigo: string, nombre: string, explicacion: string): Nodo => ({
  id, codigo, nombre, tipo: 'causa', calculo: 'entrada', rango: UNI, etiquetas: ['no', 'sí'], frecuencia: 'comun', explicacion,
});

/** 6 causas nuevas (la enfermedad renal es de la biblioteca). */
const causas: Nodo[] = [
  causa('deficitInsulina', 'C1', 'Déficit de insulina (fallo de la célula β)',
    'La célula β del páncreas fabrica poca insulina o ninguna. +1: diabetes tipo 1 sin insulina; 0,3–0,5: la célula β que ya no alcanza de la tipo 2.'),
  causa('resistenciaInsulina', 'C2', 'Resistencia a la insulina',
    'El músculo, el hígado y la grasa responden menos a la insulina: obesidad visceral, sedentarismo, genética.'),
  causa('comida', 'C3', 'Comida rica en hidratos',
    'Una comida con mucho almidón o azúcar. Actúa en «Minutos» (la primera hora tras comer) y en «Horas» (las horas que siguen); en «Días» y en estado estable, no.'),
  causa('ayuno', 'C4', 'Ayuno',
    'Días sin comer. Actúa desde «Días» (+1: dos o tres días sin comer); en estado estable, semanas.'),
  causa('estresAgudo', 'C5', 'Estrés agudo',
    'Una enfermedad aguda: infección, cirugía, traumatismo, infarto. +1 es una enfermedad grave, no un susto.'),
  causa('corticoides', 'C6', 'Corticoides',
    'Tratamiento con glucocorticoides (o síndrome de Cushing). Su efecto sobre la glucosa tarda horas.'),
];

const mecanismo = (id: string, codigo: string, nombre: string, explicacion: string, extra: Partial<Nodo> = {}): Nodo => ({
  id, codigo, nombre, tipo: 'mecanismo', calculo: 'suma', rango: BI, explicacion, ...extra,
});

/**
 * 11 mecanismos nuevos (el simpático, la TFG, la diuresis, la osmolaridad y la
 * sed son de la biblioteca). El glucógeno es un acumulador; la producción
 * hepática, un derivado: 0,3 · glucogenólisis + 0,7 · gluconeogénesis (C5; 0,4 y 0,6
 * de partida, 0,3 y 0,7 desde la G3).
 */
const mecanismos: Nodo[] = [
  mecanismo('secrecionInsulina', 'M1', 'Secreción de insulina (célula β)',
    'Lo que fabrica y suelta la célula β del páncreas. Es lo que mide el péptido C.'),
  mecanismo('insulina', 'M2', 'Insulina (en la sangre y en los tejidos)',
    'La insulina que llega a los tejidos, después de que el hígado retenga la mayor parte en el primer paso.'),
  mecanismo('glucagon', 'M3', 'Glucagón',
    'Hormona de la célula α del páncreas: saca glucosa del hígado. La frena sobre todo la insulina de la célula β vecina.'),
  mecanismo('glucocorticoide', 'M5', 'Cortisol (actividad glucocorticoide)',
    'El cortisol propio y los corticoides que se toman. Su efecto sobre la glucosa tarda horas.'),
  mecanismo('glucogeno', 'M6', 'Glucógeno hepático',
    'El almacén de glucosa del hígado. Se llena con la insulina y se vacía en el ayuno: a los dos o tres días está casi vacío.',
    { calculo: 'acumulador' }),
  mecanismo('glucogenolisis', 'M7', 'Glucogenólisis',
    'El hígado rompe glucógeno y suelta glucosa. Cuanto más glucógeno hay, más se rompe.'),
  mecanismo('gluconeogenesis', 'M8', 'Gluconeogénesis',
    'El hígado fabrica glucosa nueva (a partir del glicerol de la grasa, el lactato y los aminoácidos).'),
  mecanismo('phg', 'M9', 'Producción hepática de glucosa',
    'La glucosa que sale del hígado: 0,3 de glucogenólisis y 0,7 de gluconeogénesis. Tras la noche, la gluconeogénesis ya pone más de la mitad.',
    // G3: 0,3 y 0,7, el extremo que permite C5 (de partida, 0,4 y 0,6): la hiperglucemia de la tipo 1
    // no se apaga al vaciarse el glucógeno (R4) y la poliuria del debut se ve (docs/glucemia/calibracion.md).
    { calculo: 'derivado', formula: { glucogenolisis: 0.3, gluconeogenesis: 0.7 } }),
  mecanismo('captacionMuscular', 'M10', 'Captación de glucosa por el músculo (GLUT4)',
    'La glucosa que entra en el músculo: la lleva la insulina (GLUT4) y, algo, la propia glucosa alta.'),
  mecanismo('lipolisis', 'M11', 'Lipólisis (ácidos grasos libres)',
    'La grasa se rompe y suelta ácidos grasos. Muy poca insulina basta para frenarla.'),
  mecanismo('cetogenesis', 'M12', 'Cetogénesis',
    'El hígado convierte los ácidos grasos en cuerpos cetónicos. Pide grasa que llega y el hígado abierto por el glucagón.'),
];

/** 4 salidas nuevas. La glucosuria y las cetonas van de 0 a 1: no bajan de lo normal. */
const salidas: Nodo[] = [
  { id: 'glucemia', codigo: 'S1', nombre: 'Glucemia', tipo: 'salida', calculo: 'suma', rango: BI,
    explicacion: 'La glucosa en la sangre: sube con la que suelta el hígado y la de la comida; baja con la que entra en el músculo y la que se pierde por la orina.' },
  // G8 (revision-g3-fable.md): de 0 a 1, como la glucosuria. La lección «la insulina alta cierra el hígado» la da la cetogénesis.
  { id: 'cetonas', codigo: 'S2', nombre: 'Cuerpos cetónicos (β-hidroxibutirato)', tipo: 'salida', calculo: 'suma', rango: UNI,
    explicacion: 'Combustible que el hígado fabrica con la grasa. Se acumulan en horas. No bajan de lo normal: sin cetosis ya son casi cero.' },
  { id: 'lactato', codigo: 'S3', nombre: 'Lactato', tipo: 'salida', calculo: 'suma', rango: BI,
    explicacion: 'Lo sube la adrenalina del estrés, sin que falte oxígeno.' },
  { id: 'glucosuria', codigo: 'S4', nombre: 'Glucosuria', tipo: 'salida', calculo: 'suma', rango: UNI,
    explicacion: 'Glucosa en la orina: solo aparece cuando la glucemia pasa el umbral del riñón (unos 180 mg/dL en el sano).' },
];

/** 3 valores de analítica nuevos. */
const analitica: Nodo[] = [
  { id: 'hba1c', codigo: 'A1', nombre: 'HbA1c (hemoglobina glicada)', tipo: 'analitica', calculo: 'suma', rango: BI,
    explicacion: 'La parte de la hemoglobina que lleva glucosa pegada: la media de la glucemia de los tres meses anteriores. Solo se mueve en estado estable.' },
  { id: 'peptidoC', codigo: 'A2', nombre: 'Péptido C', tipo: 'analitica', calculo: 'suma', rango: BI,
    explicacion: 'Sale de la célula β a la vez que la insulina y el hígado no lo retiene: mide la insulina que fabrica el páncreas. Se elimina por el riñón.' },
  { id: 'bicarbonato', codigo: 'A3', nombre: 'Bicarbonato', tipo: 'analitica', calculo: 'suma', rango: BI,
    explicacion: 'La reserva de base de la sangre: baja cuando se acumulan ácidos (cetoácidos o lactato). Bajo con cetonas altas es cetoacidosis.' },
];

export const nodosGlucosa: Nodo[] = [...causas, ...mecanismos, ...salidas, ...analitica];

function s(
  n: number, origen: string, destino: string, signo: '+' | '-', intensidad: number,
  tiempo: RelacionSuma['tiempo'], pmid: string[], explicacion: string, extra: Partial<RelacionSuma> = {},
): RelacionSuma {
  return { n, tipo: 'suma', origen, destino, signo, intensidad, tiempo, fuente: 'PubMed', pmid, explicacion, ...extra };
}

/** Relaciones 401–449, 492–496 y 499 (55 nuevas: 48 de suma, 4 `modula` y 3 `bloquea`). */
export const relacionesGlucosa: Relacion[] = [
  // Páncreas e insulina
  s(401, 'deficitInsulina', 'secrecionInsulina', '-', F, 'minutos', ['40734585', '32872570', '27189025', '22286529', '2179721'],
    'Tipo 1: destrucción autoinmune de las células β, déficit absoluto. Tipo 2: la secreción no alcanza. La célula β tiene reserva: perder hasta un quinto no baja la insulina en ayunas, solo la respuesta a la comida'),
  { n: 402, tipo: 'modula', origen: 'deficitInsulina', destino: 'secrecionInsulina', relaciones: [403, 404, 405, 411, 498, 463], signo: '-', intensidad: 1,
    fuente: 'PubMed', pmid: ['33398164', '26876794', '16876586', '24367972', '12766131', '15200348', '19729529'],
    explicacion: 'La célula β perdida tampoco responde a la glucosa ni a las incretinas: se pierde la respuesta, no solo el tono. Sin célula β, la célula α no lee la glucosa, la adrenalina no tiene secreción que frenar y la sulfonilurea no tiene a quién estimular (G6, J5)' },
  s(403, 'glucemia', 'secrecionInsulina', '+', F, 'minutos', ['33398164'], 'La glucosa es el estímulo principal de la célula β'),
  s(404, 'comida', 'secrecionInsulina', '+', 0.4, 'minutos', ['29364588', '26876794'],
    'Efecto incretina: la glucosa por boca da dos o tres veces más insulina que la misma glucosa por vena (GIP y GLP-1)', { hasta: 'minutos' }),
  s(405, 'simpatico', 'secrecionInsulina', '-', M, 'minutos', ['36387857', '28028077', '10855527'],
    'Receptores α2 de la célula β: en el estrés y el esfuerzo, menos insulina para liberar reservas'),
  s(406, 'secrecionInsulina', 'insulina', '+', F, 'minutos', ['15919785', '29752425'],
    'Lo que sale del páncreas pasa por el hígado, que retiene la mayor parte en el primer paso'),
  s(407, 'tfg', 'insulina', '-', D, 'minutos', ['6389240', '1101090', '32455432'],
    'El riñón aclara y degrada la insulina: con la filtración baja dura más (y el diabético necesita menos insulina)', { umbral: -0.3 }),
  s(408, 'secrecionInsulina', 'peptidoC', '+', F, 'minutos', ['27196896', '26615015'],
    'Se segrega a la vez que la insulina y el hígado no lo retiene: mide la secreción propia y separa la tipo 1 de la tipo 2'),
  s(409, 'tfg', 'peptidoC', '-', M, 'minutos', ['477046'],
    'El péptido C se elimina por el riñón: en la insuficiencia renal está alto sin más secreción', { umbral: -0.3 }),
  { n: 410, tipo: 'bloquea', origen: 'resistenciaInsulina', destino: 'captacionMuscular', relaciones: [415, 422, 427], maximo: 0.5,
    fuente: 'PubMed', pmid: ['37248992', '12643178', '32872570', '27189025'],
    explicacion: 'La insulina actúa menos en el músculo (GLUT4) y en el hígado (frena menos la producción). Corta también el tono normal de esas acciones' },
  s(495, 'ayuno', 'secrecionInsulina', '-', 0.25, 'dias', ['2405701'],
    'Sin nutrientes ni incretinas la célula β segrega menos, aunque la glucosa apenas baje: con la glucosa mantenida, la insulina bajó igual'),

  // Glucagón y contrarregulación
  s(411, 'glucemia', 'glucagon', '-', M, 'minutos', ['24367972', '12766131'],
    'La glucosa baja sube el glucagón, primera hormona que corrige la hipoglucemia; la alta lo frena'),
  s(412, 'secrecionInsulina', 'glucagon', '-', M, 'minutos', ['24367972', '16876586', '29412832', '25177371'],
    'La insulina del propio islote frena la célula α. Sale de la secreción, no de la insulina en sangre'),
  { n: 496, tipo: 'bloquea', origen: 'resistenciaInsulina', destino: 'glucagon', relaciones: [412], maximo: 0.5,
    fuente: 'PubMed', pmid: ['25177371'],
    explicacion: 'La célula α también resiste a la insulina del islote: glucagón «inadecuadamente normal» en la tipo 2' },
  s(413, 'simpatico', 'glucagon', '+', D, 'minutos', ['6841561', '29563152'],
    'La adrenalina amplifica la secreción de glucagón; la glucosa alta tapa ese efecto'),
  s(414, 'glucemia', 'simpatico', '-', F, 'minutos', ['23506375', '12766131', '2767340', '8447379'],
    'Tercera defensa contra la hipoglucemia; se vuelve crítica cuando falta el glucagón. Salta por debajo del corte de hipoglucemia', { umbral: -0.15 }),

  // Hígado
  s(415, 'insulina', 'glucogenolisis', '-', F, 'minutos', ['9502760', '8550823'],
    'La insulina frena la salida neta de glucosa del glucógeno; tras una comida la producción hepática se suprime en media hora'),
  s(416, 'glucagon', 'glucogenolisis', '+', F, 'minutos', ['12626323', '21824265'],
    'El glucagón saca glucosa del glucógeno y frena su síntesis: la subida rápida de la producción hepática con el glucagón es glucogenólisis'),
  s(417, 'simpatico', 'glucogenolisis', '+', D, 'minutos', ['10855527', '9781319'],
    'La adrenalina sube la producción hepática; en las personas, su efecto directo es pequeño'),
  s(418, 'glucogeno', 'glucogenolisis', '+', 1.2, 'minutos', ['8203517'],
    'El glucógeno regula su propia salida: cuanto más hay, más se rompe'),
  { n: 419, tipo: 'modula', origen: 'glucogeno', destino: 'glucogenolisis', relaciones: [416, 417, 466], signo: '+', intensidad: 1, soloNegativo: true,
    fuente: 'PubMed', pmid: ['404888', '8203517', '27797928', '21824265', '29393039'],
    explicacion: 'Con el glucógeno vacío, ni el glucagón (tampoco el de rescate, G6, J5) ni la adrenalina sacan glucosa de él' },
  s(420, 'insulina', 'glucogeno', '+', 1.8, 'dias', ['11237214'],
    'La insulina llena el depósito: con la tipo 1 mal controlada el hígado guarda un 30 % de lo normal'),
  s(421, 'glucogenolisis', 'glucogeno', '-', 3, 'dias', ['11237214', '32157774', '1948033'],
    'Lo que sale vacía el depósito: en el ayuno el glucógeno baja de forma lineal y a los dos o tres días está casi vacío'),
  s(422, 'insulina', 'gluconeogenesis', '-', M, 'minutos', ['24692138'], 'La insulina frena la gluconeogénesis; el glucagón la contrarresta'),
  s(423, 'glucagon', 'gluconeogenesis', '+', F, 'minutos', ['12626323'], 'El glucagón sube la gluconeogénesis'),
  s(424, 'glucocorticoide', 'gluconeogenesis', '+', M, 'minutos', ['26215992', '41621661'],
    'Los glucocorticoides inducen las enzimas de la gluconeogénesis'),
  s(426, 'phg', 'glucemia', '+', F, 'minutos', ['26549348'],
    'La glucemia es el equilibrio entre la producción del hígado y la captación; el exceso de producción es la mayor causa de la glucosa alta en ayunas de la tipo 2'),
  s(492, 'lipolisis', 'gluconeogenesis', '+', 0.4, 'minutos', ['9399959'],
    'La grasa que se rompe alimenta la gluconeogénesis: es la «puerta única» por la que la insulina frena al hígado desde fuera'),

  // Músculo
  s(427, 'insulina', 'captacionMuscular', '+', F, 'minutos', ['37248992'], 'La insulina lleva el GLUT4 a la membrana'),
  s(428, 'glucemia', 'captacionMuscular', '+', D, 'minutos', ['12643178'],
    'Captación por la propia glucosa: si falla la de la insulina, la glucosa sube hasta que la compensa'),
  s(429, 'captacionMuscular', 'glucemia', '-', F, 'minutos', ['17403369'],
    'El músculo es el mayor destino de la glucosa de una comida'),
  s(430, 'glucocorticoide', 'captacionMuscular', '-', M, 'minutos', ['26215992'],
    'Los glucocorticoides antagonizan la insulina en el músculo y la grasa: resistencia e hiperglucemia'),

  // Comida, ayuno y riñón
  s(425, 'ayuno', 'lipolisis', '+', 0.4, 'dias', ['2405701', '24692138'],
    'En el ayuno sube la lipólisis aunque la glucosa no baje: lo que el ayuno añade además de bajar la insulina'),
  s(431, 'comida', 'glucemia', '+', 1.6, 'minutos', ['3524617'],
    'La glucosa absorbida de la comida; el sano la mantiene entre 70 y 130 mg/dL', { hasta: 'minutos' }),
  s(432, 'ayuno', 'glucogeno', '-', 1.8, 'dias', ['8550823', '32157774'], 'El ayuno deja de llenar el glucógeno'),
  s(433, 'glucemia', 'glucosuria', '+', F, 'minutos', ['27878313', '33190567', '31197753'],
    'Por encima del umbral de reabsorción, lo filtrado de más sale por la orina', { umbral: 0.4 }),
  { n: 434, tipo: 'modula', origen: 'tfg', destino: 'glucosuria', relaciones: [433], signo: '+', intensidad: 0.6,
    fuente: 'PubMed', pmid: ['27878313', '26511213'],
    explicacion: 'La glucosuria depende de lo filtrado: la válvula funciona mientras se mantenga la filtración' },
  s(435, 'glucosuria', 'glucemia', '-', M, 'minutos', ['27878313', '33190567'],
    'La glucosa que se pierde por la orina baja la glucemia: válvula de seguridad contra la hiperglucemia extrema'),

  // Grasa, cetonas y ácido-base
  s(436, 'insulina', 'lipolisis', '-', 1.5, 'minutos', ['22474039', '8741810', '17161228', '6122545'],
    'Sin insulina, el tejido adiposo suelta ácidos grasos; la lipólisis se frena con muy poca insulina (el tramo de abajo)', { umbral: -0.3 }),
  s(494, 'insulina', 'lipolisis', '-', 0.6, 'minutos', ['22474039', '6122545'],
    'La lipólisis es muy sensible a pequeñas subidas de insulina: tras comer, los ácidos grasos caen (el tramo de arriba)', { intensidadNegativa: 0 }),
  { n: 493, tipo: 'bloquea', origen: 'resistenciaInsulina', destino: 'lipolisis', relaciones: [494], maximo: 0.5,
    fuente: 'PubMed', pmid: ['22474039'],
    explicacion: 'En la resistencia la grasa también responde menos a la insulina alta, y la hiperinsulinemia lo compensa justo' },
  s(437, 'simpatico', 'lipolisis', '+', M, 'minutos', ['10855527', '8896990'],
    'Las catecolaminas activan la lipólisis; su efecto cetogénico es solo a través de ella'),
  s(438, 'lipolisis', 'cetogenesis', '+', M, 'minutos', ['24692138', '8896990', '6134753'],
    'Más ácidos grasos en el hígado, más cuerpos cetónicos: por masa y porque se desvían hacia la cetogénesis'),
  s(439, 'glucagon', 'cetogenesis', '+', M, 'minutos', ['6122545', '8896990', '42340294', '7042239'],
    'El glucagón abre la oxidación de los ácidos grasos en el hígado; lo que manda es la relación insulina/glucagón. Por encima de lo normal, solo abre si falta insulina (499); por debajo, cierra el hígado'),
  { n: 499, tipo: 'modula', origen: 'insulina', destino: 'cetogenesis', relaciones: [439], signo: '-', intensidad: 2.3, soloNegativo: true,
    fuente: 'PubMed', pmid: ['6134753', '7042239'],
    explicacion: 'El glucagón abre la cetogénesis solo si falta insulina; si el glucagón baja, el hígado se cierra' },
  s(440, 'insulina', 'cetogenesis', '-', M, 'minutos', ['6122545', '6134753'],
    'La insulina sube el malonil-CoA, frena la carnitina aciltransferasa I y revierte la cetogénesis'),
  s(441, 'cetogenesis', 'cetonas', '+', F, 'horas', ['42340294', '6122545'],
    'Acetoacetato, β-hidroxibutirato y acetona se acumulan en horas'),
  s(442, 'cetonas', 'bicarbonato', '-', 3, 'minutos', ['42340294', '20308999', '18184896'],
    'Los cetoácidos consumen bicarbonato: la cetosis del ayuno no acidifica; pasado el umbral, el bicarbonato baja cada vez más (cetoacidosis)', { umbral: 0.5 }),
  s(443, 'lactato', 'bicarbonato', '-', F, 'minutos', ['20308999'], 'Acidosis láctica: el lactato muy alto consume bicarbonato', { umbral: 0.4 }),
  s(444, 'simpatico', 'lactato', '+', D, 'minutos', ['24703052'],
    'El lactato del estrés es sobre todo producción aeróbica por estímulo adrenérgico, no falta de oxígeno'),
  s(445, 'insulina', 'potasio', '-', D, 'minutos', ['6111930', '2509198'],
    'La insulina mete el potasio en el hígado y el músculo: sin insulina el potasio de la sangre es normal o alto aunque falte en el cuerpo'),
  s(446, 'glucemia', 'hba1c', '+', F, 'estable', ['18540046'], 'La HbA1c mide la glucemia crónica: la media de los tres meses anteriores'),

  // Estrés y corticoides
  s(447, 'estresAgudo', 'simpatico', '+', F, 'minutos', ['40317019', '19465235', '40757696'],
    'La respuesta al estrés es neuroendocrina y simpática; la hiperglucemia de estrés cede cuando pasa la enfermedad'),
  s(448, 'estresAgudo', 'glucocorticoide', '+', M, 'horas', ['20053534', '40317019'],
    'Sube el cortisol (con la ACTH, la adrenalina y la noradrenalina); su efecto sobre la glucosa tarda horas'),
  s(449, 'corticoides', 'glucocorticoide', '+', F, 'horas', ['41621661', '26215992'],
    'La hiperglucemia de los corticoides es frecuente también sin diabetes previa: resistencia, gluconeogénesis y célula β'),

  // Fase G6 (C2 de revision-g1-fable.md, P6 y J14 de revision-g6-fable.md): la comida en «horas». La 431 y la 404
  // tienen `hasta: 'minutos'`; estas son la misma comida en las horas que siguen, con el mismo peso (test).
  s(497, 'comida', 'glucemia', '+', 1.6, 'horas', ['3524617'],
    'La comida en las horas que siguen: la glucosa sube y vuelve a su sitio. La misma que la 431, en «horas»', { hasta: 'horas' }),
  s(498, 'comida', 'secrecionInsulina', '+', 0.4, 'horas', ['29364588'],
    'El efecto incretina en las horas que siguen a la comida. La misma que la 404, en «horas»', { hasta: 'horas' }),
];
