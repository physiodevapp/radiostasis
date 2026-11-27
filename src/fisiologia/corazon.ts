import { INTENSIDAD, type Nodo, type Relacion, type RelacionSuma } from '../motor/tipos';

/**
 * Biblioteca común (fase IC2 de la insuficiencia cardíaca): la bomba, la
 * congestión, el remodelado y los péptidos natriuréticos. Las relaciones se
 * numeran desde la 301 (P12 de docs/insuficiencia-cardiaca/propuesta-modelo.md,
 * v0.2: 301–349 modelo, 350–369 tratamientos, 370–389 ejercicio). Las
 * intensidades escritas aquí son las de partida de la v0.2 (con las decisiones
 * C1–C44 de docs/insuficiencia-cardiaca/revision-ic1-fable.md); los ajustes de
 * la calibración están en src/temas/insuficiencia-cardiaca/calibracion.ts, con
 * su motivo. Los textos son los del tema de insuficiencia cardíaca, el primero
 * que los usa.
 *
 * Las 338 y 339 van fuera de orden (las añadió la v0.1 al final del bloque); las
 * 340–343 son de la revisión de Fable 5.2 (C1, C3, C6 y C7), y la 344 y la 345, de
 * la de la IC3 (G2 y G4). La 321, la 343 y la 344 son moduladores: la
 * contractilidad aplana la curva de Frank-Starling (56*) y hace que la poscarga
 * reste más gasto (312); el volumen extracelular hace que la rigidez suba más la
 * presión de llenado (318).
 */

const { debil: D, moderada: M, fuerte: F } = INTENSIDAD;
const UNI: [number, number] = [0, 1];
const BI: [number, number] = [-1, 1];

const causa = (id: string, codigo: string, nombre: string, frecuencia: Nodo['frecuencia'], explicacion: string): Nodo => ({
  id, codigo, nombre, tipo: 'causa', calculo: 'entrada', rango: UNI, etiquetas: ['no', 'sí'], frecuencia, explicacion,
});

/** 4 causas nuevas (la sal, la edad y la enfermedad renal son de la biblioteca). */
const causas: Nodo[] = [
  causa('danoMiocardio', 'C1', 'Daño del miocardio', 'comun',
    'Infarto o miocardiopatía dilatada: menos músculo que se contrae, o músculo que se contrae mal.'),
  causa('hipertensionCronica', 'C2', 'Hipertensión mantenida', 'comun',
    'Resistencia periférica alta durante años. Este tema no explica por qué sube la presión: eso lo hace el primero.'),
  causa('estenosisAortica', 'C3', 'Estenosis aórtica', 'comun',
    'La válvula aórtica estrecha estorba la salida de la sangre del ventrículo izquierdo.'),
  causa('fibrilacionAuricular', 'C4', 'Fibrilación auricular rápida', 'comun',
    'La aurícula no se contrae y el ventrículo late deprisa e irregular.'),
];

const mecanismo = (id: string, codigo: string, nombre: string, explicacion: string, rango: [number, number] = BI): Nodo => ({
  id, codigo, nombre, tipo: 'mecanismo', calculo: 'suma', rango, explicacion,
});

/** 5 mecanismos nuevos. La rigidez y el remodelado, de 0 a 1: no bajan de lo normal (C4). */
const mecanismos: Nodo[] = [
  mecanismo('precarga', 'M3', 'Precarga (volumen al final de la diástole)',
    'Lo lleno que está el ventrículo cuando empieza a contraerse. Es lo que estira el músculo (Frank-Starling) y el tamaño del ventrículo.'),
  mecanismo('poscarga', 'M4', 'Poscarga',
    'La tensión de la pared del ventrículo al expulsar la sangre. Sigue a la presión arterial; la sube también la estenosis aórtica.'),
  mecanismo('rigidezVentricular', 'M5', 'Rigidez del ventrículo (función diastólica)',
    'Lo que cuesta llenar el ventrículo: pared engrosada o fibrosa. No es la rigidez de las arterias.', UNI),
  mecanismo('remodelado', 'M6', 'Remodelado del ventrículo (dilatación y fibrosis)',
    'Cambio de forma y de estructura del ventrículo: se dilata y se vuelve fibroso. Tarda semanas o meses.', UNI),
  mecanismo('peptidos', 'M7', 'Péptidos natriuréticos (BNP y ANP)',
    'Hormonas del corazón que se liberan cuando se estiran sus paredes: eliminan sodio, dilatan los vasos y frenan la renina.'),
];

/** 2 salidas nuevas. */
const salidas: Nodo[] = [
  { id: 'presionLlenado', codigo: 'S5', nombre: 'Presión de llenado izquierda (congestión pulmonar)', tipo: 'salida', calculo: 'suma', rango: BI,
    explicacion: 'La presión con la que el ventrículo izquierdo recibe la sangre: la de la aurícula izquierda y los capilares del pulmón.' },
  { id: 'presionVenosa', codigo: 'S6', nombre: 'Presión venosa (congestión sistémica)', tipo: 'salida', calculo: 'suma', rango: BI,
    explicacion: 'La presión de las venas del cuerpo: ingurgitación yugular, edemas y congestión del riñón y del hígado.' },
];

/** 2 valores de analítica nuevos. */
const analitica: Nodo[] = [
  { id: 'ntprobnp', codigo: 'A1', nombre: 'NT-proBNP', tipo: 'analitica', calculo: 'suma', rango: BI,
    explicacion: 'Fragmento del precursor del BNP. Sigue a la presión y el volumen de llenado; se elimina sobre todo por el riñón.' },
  { id: 'fevi', codigo: 'A2', nombre: 'Fracción de eyección (FEVI)', tipo: 'analitica', calculo: 'suma', rango: BI,
    explicacion: 'Qué parte del volumen del ventrículo sale en cada latido. Índice clínico de la contractilidad, que depende algo de la carga.' },
];

export const nodosCorazon: Nodo[] = [...causas, ...mecanismos, ...salidas, ...analitica];

function s(
  n: number, origen: string, destino: string, signo: '+' | '-', intensidad: number,
  tiempo: RelacionSuma['tiempo'], pmid: string[], explicacion: string, extra: Partial<RelacionSuma> = {},
): RelacionSuma {
  return { n, tipo: 'suma', origen, destino, signo, intensidad, tiempo, fuente: 'PubMed', pmid, explicacion, ...extra };
}

/** Relaciones 301–345 (45 nuevas: 42 de suma y los moduladores 321, 343 y 344). */
export const relacionesCorazon: Relacion[] = [
  // Causas
  s(301, 'danoMiocardio', 'contractilidad', '-', F, 'minutos', ['22108726', '37716772'], 'Menos músculo que se contrae, o músculo que se contrae mal: es la insuficiencia con fracción de eyección reducida'),
  s(302, 'danoMiocardio', 'remodelado', '+', M, 'estable', ['22108726'], 'Tras el infarto el ventrículo cambia de forma y se dilata: más dilatación, más tensión de la pared y más dilatación'),
  s(303, 'hipertensionCronica', 'rvp', '+', F, 'minutos', ['15607629', '1791878'], 'La hipertensión esencial es sobre todo una resistencia periférica alta. La carga está desde el principio; la rigidez del ventrículo (304) tarda'),
  s(304, 'hipertensionCronica', 'rigidezVentricular', '+', M, 'estable', ['28711447', '30917641'], 'La sobrecarga de presión engrosa la pared (hipertrofia concéntrica) y la vuelve rígida: es la causa más frecuente de fracción de eyección conservada'),
  s(305, 'estenosisAortica', 'poscarga', '+', F, 'minutos', ['26926974'], 'La válvula estrecha es un obstáculo a la salida de la sangre, aunque la presión de las arterias sea normal'),
  s(306, 'estenosisAortica', 'rigidezVentricular', '+', M, 'estable', ['30603022', '33588124'], 'La hipertrofia que compensa la poscarga, con fibrosis, acaba en disfunción'),
  s(307, 'edad', 'rigidezVentricular', '+', D, 'estable', ['39034866'], 'Con los años, más hipertrofia, peor función diastólica y más fibrosis'),
  s(308, 'fibrilacionAuricular', 'fc', '+', F, 'minutos', ['29627355'], 'Respuesta ventricular rápida'),
  s(309, 'fibrilacionAuricular', 'precarga', '-', M, 'minutos', ['36069129', '8235402', '38560658'], 'Se pierde la contracción de la aurícula, que aporta parte del llenado'),
  s(339, 'fibrilacionAuricular', 'presionLlenado', '+', F, 'minutos', ['39189473', '36069129'], 'La aurícula no se vacía bien: sube su presión y da disnea, sobre todo con un ventrículo rígido. Pareja de la 309 (obstáculo al llenado)'),
  s(310, 'fibrilacionAuricular', 'contractilidad', '-', D, 'estable', ['31456374'], 'Taquimiocardiopatía: la taquicardia mantenida debilita el ventrículo (y es reversible)'),
  // IC3c (G4): lo que la fibrilación quita sin pasar por el volumen del ventrículo; no la aplana la 321.
  s(345, 'fibrilacionAuricular', 'gc', '-', 0.4, 'minutos', ['9316536', '36069129', '29627355'], 'El ritmo irregular y la pérdida del empuje de la aurícula restan gasto a igual frecuencia'),
  s(338, 'fibrilacionAuricular', 'peptidos', '+', D, 'minutos', ['16919342'], 'Los péptidos suben con la fibrilación aunque la fracción de eyección sea normal: es una de sus trampas'),

  // La bomba
  s(315, 'vec', 'precarga', '+', F, 'minutos', ['30370277', '9822173'], 'El retorno venoso depende del volumen de los vasos: más volumen, más llenado'),
  s(316, 'contractilidad', 'precarga', '-', D, 'minutos', ['2668474'], 'El ventrículo que se vacía peor queda más lleno al empezar el latido siguiente (y al revés). Respaldo en animales (cerdos)'),
  s(317, 'rigidezVentricular', 'precarga', '-', M, 'minutos', ['28711447', '36994635', '2007704'], 'El ventrículo rígido se llena menos: con el esfuerzo sube la presión y no el volumen'),
  s(320, 'fc', 'precarga', '-', M, 'minutos', ['8235402', '29621054'], 'La taquicardia acorta la diástole y el ventrículo se llena menos', { umbral: 0.3 }),
  s(341, 'fc', 'presionLlenado', '+', M, 'minutos', ['36837412', '29621054'], 'Con menos tiempo para llenarse, la sangre se queda en la aurícula y sube su presión, más cuanto peor es la función diastólica. Pareja de la 320', { umbral: 0.3 }),
  s(342, 'simpatico', 'precarga', '+', D, 'minutos', ['35290092', '23504401'], 'Venoconstricción: el simpático pasa sangre del territorio esplácnico al tórax y sube el llenado sin que se gane líquido'),
  s(327, 'remodelado', 'precarga', '+', M, 'estable', ['8370360', '41303447'], 'La dilatación primero compensa (devuelve el volumen sistólico) y después empeora'),
  s(319, 'precarga', 'presionLlenado', '+', F, 'minutos', ['16624328', '12034145'], 'Más volumen, más presión; en el corazón que falla la curva es más empinada'),
  s(318, 'rigidezVentricular', 'presionLlenado', '+', F, 'minutos', ['10728407', '30917641', '2007704'], 'El mismo volumen necesita más presión: sube la presión de la aurícula y de los capilares pulmonares y aparece la congestión pulmonar'),
  { n: 321, tipo: 'modula', origen: 'contractilidad', destino: 'gc', relaciones: [56], signo: '+', intensidad: 0.9, fuente: 'PubMed', pmid: ['128034', '8772688', '16624328'],
    explicacion: 'Con la contractilidad baja la curva de Frank-Starling es más baja y más plana: se agota la reserva de precarga y más volumen apenas da más gasto. El mecanismo en sí se conserva' },
  s(311, 'pam', 'poscarga', '+', F, 'minutos', ['9822173'], 'La poscarga es la tensión de la pared al expulsar; en la clínica se sigue con la presión arterial'),
  s(312, 'poscarga', 'gc', '-', M, 'minutos', ['26124691', '128034'], 'El volumen sistólico depende de la carga arterial'),
  { n: 343, tipo: 'modula', origen: 'contractilidad', destino: 'gc', relaciones: [312], signo: '-', intensidad: M, fuente: 'PubMed', pmid: ['128034', '12034145'],
    explicacion: 'Desajuste de poscarga: con la contractilidad baja, la misma poscarga resta más gasto. En el corazón que falla, bajar la presión (vasodilatadores) devuelve gasto; con la presión sostenida, apenas resta' },
  // IC3c (G2 de docs/insuficiencia-cardiaca/revision-ic3-fable.md): en el ventrículo rígido el volumen se convierte en presión.
  { n: 344, tipo: 'modula', origen: 'vec', destino: 'presionLlenado', relaciones: [318], signo: '+', intensidad: 1.2, fuente: 'PubMed', pmid: ['23172838', '2007704'],
    explicacion: 'El ventrículo rígido no admite más volumen sin que suba la presión: lo que se retiene pasa a la aurícula y al pulmón' },
  s(314, 'contractilidad', 'fevi', '+', F, 'minutos', ['26124691', '33605000'], 'La fracción de eyección es el índice clínico de la contractilidad; sus cortes separan la reducida, la ligeramente reducida y la conservada'),
  s(313, 'poscarga', 'fevi', '-', D, 'minutos', ['128034', '36675622', '9822173'], 'La fracción de eyección es un índice de la fase de eyección y depende de la carga: con una poscarga muy alta baja algo'),
  s(322, 'gc', 'vce', '+', F, 'minutos', ['2193561', '26239456', '9834976'], 'Si cae el gasto, las arterias quedan poco llenas aunque sobre volumen'),
  s(340, 'rvp', 'vce', '+', D, 'minutos', ['9834976', '2193561', '11245778'], 'El llenado de las arterias depende de lo que entra (el gasto) y de lo que la resistencia retiene en ellas: la vasoconstricción lo sostiene y la vasodilatación lo vacía'),
  s(323, 'presionLlenado', 'presionVenosa', '+', M, 'minutos', ['41136070', '36284079'], 'La presión alta de la aurícula izquierda pasa al pulmón y sobrecarga el ventrículo derecho: hipertensión venosa sistémica y edemas'),
  s(324, 'vec', 'presionVenosa', '+', M, 'minutos', ['30370277', '36284079'], 'La presión de llenado de las venas depende del volumen; el corazón derecho que falla no la mantiene baja'),
  s(325, 'presionVenosa', 'tfg', '-', M, 'dias', ['19215833'], 'La congestión venosa es lo que más empeora la función renal en la insuficiencia descompensada, más que el bajo gasto'),

  // Remodelado: compensa y después daña. Las 329–331 solo por encima de 0,25 (C4 y G6: el daño de
  // las neurohormonas necesita un exceso inapropiado; la renina de la dieta sin sal no remodela).
  s(329, 'angII', 'remodelado', '+', M, 'estable', ['8682074', '27708278', '20234356'], 'La angiotensina II y la aldosterona estimulan el colágeno del miocardio; mantenidas, dañan el corazón', { umbral: 0.25 }),
  s(330, 'mineralo', 'remodelado', '+', M, 'estable', ['17683282', '20234356'], 'El receptor mineralocorticoide activado da inflamación y fibrosis', { umbral: 0.25 }),
  s(331, 'simpatico', 'remodelado', '+', M, 'estable', ['24623099'], 'La hiperactividad adrenérgica mantenida es tóxica para el miocardio y empeora el remodelado', { umbral: 0.25 }),
  s(326, 'remodelado', 'contractilidad', '-', M, 'estable', ['8829958', '41303447'], 'El ventrículo dilatado y con más tensión de la pared se contrae peor, también en el miocardio sano'),
  s(328, 'remodelado', 'rigidezVentricular', '+', D, 'estable', ['8682074'], 'La fibrosis del intersticio vuelve el miocardio rígido'),

  // Péptidos natriuréticos
  s(332, 'presionLlenado', 'peptidos', '+', F, 'minutos', ['15385748', '31222929'], 'Se liberan por el estiramiento de la aurícula y del ventrículo: la presión y el volumen de llenado son sus estímulos principales'),
  s(333, 'peptidos', 'reabNa', '-', D, 'minutos', ['17440808', '15385748', '12925036', '25881664', '9834976'], 'Natriuresis. Débil: en la insuficiencia el riñón responde poco a los péptidos, que no pueden vaciar el sodio'),
  s(334, 'peptidos', 'renina', '-', 0.15, 'minutos', ['17440808', '29344085'], 'Frenan la renina y la aldosterona: el contrapeso de la retención'),
  s(335, 'peptidos', 'rvp', '-', D, 'minutos', ['29344085', '15385748'], 'Vasodilatación'),
  s(336, 'peptidos', 'ntprobnp', '+', F, 'minutos', ['23470072', '31222929'], 'El NT-proBNP sale de la misma molécula que el BNP y sigue a la presión y el volumen de llenado'),
  s(337, 'tfg', 'ntprobnp', '-', M, 'dias', ['15689309', '23470072'], 'El NT-proBNP se elimina sobre todo por el riñón: con la filtración baja sube sin que haya más péptido activo'),
];
