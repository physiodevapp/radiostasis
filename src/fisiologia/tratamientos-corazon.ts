import type { Nodo, Relacion, RelacionBloquea, RelacionSuma } from '../motor/tipos';

/**
 * Biblioteca común (fase IC6b de la insuficiencia cardíaca): tratamientos de la
 * insuficiencia cardíaca. Cuatro nodos nuevos (el ARNI, el iSGLT2 y, solo en
 * «horas», el asa y la nitroglicerina intravenosas) y las relaciones 350–369
 * (docs/insuficiencia-cardiaca/propuesta-ic6.md, v0.2, con las decisiones J1–J24
 * de docs/insuficiencia-cardiaca/revision-ic6-fable.md, aprobadas por Edu el
 * 27 nov 2026). El IECA, el ARA-II, el betabloqueante, el antagonista de
 * mineralocorticoides, la tiazida y el asa son los de la fase 4 (`farmacos.ts`,
 * 82–85, 87–89 y 91), sin cambiarlos: lo propio del tema va en sus `cambios`.
 *
 * Las intensidades escritas aquí son las de partida de la v0.2 («Pesos de
 * partida para la IC6b»); los ajustes de la calibración están en
 * src/temas/insuficiencia-cardiaca/calibracion.ts, con su motivo. Las usa solo
 * la insuficiencia cardíaca, como `corazon.ts`.
 *
 * - Un eje, una fracción (J6): el máximo de la 350 y la parte AT1 de la 352 son
 *   el del IECA (87) y el ARA-II (88) en el tema; un test las ata.
 * - 354 = 353 × 336 (J7): el NT-proBNP no es sustrato de la neprilisina, así que
 *   el modelo le descuenta lo que el ARNI sube del BNP. Un test la ata.
 * - Los bloqueos de la 302 que van juntos suman como mucho 0,6 (J5), con el orden
 *   364 ≥ 362 ≥ 360 = 361 > 363 y 357. Dicen lo que se ve (remodelado inverso
 *   con cada pilar), no por qué: «frenan el remodelado que sigue al daño».
 * - 359, `desde: 'estable'` (J9): mantenido, el betabloqueante devuelve parte de
 *   la contractilidad perdida. Solo donde hay daño (la 301 sale de una causa) y
 *   solo en estado estable.
 * - 365–369 solo actúan en «horas» (`tiempo` y `hasta` en «horas», como los
 *   sueros de la natremia).
 */

const tratamiento = (id: string, codigo: string, nombre: string, explicacion: string): Nodo => ({
  id, codigo, nombre, tipo: 'farmaco', calculo: 'entrada', rango: [0, 1], etiquetas: ['sin', 'dosis plena'], explicacion,
});

export const nodosTratamientosCorazon: Nodo[] = [
  tratamiento('arni', 'F9', 'ARNI (sacubitrilo-valsartán)', 'Valsartán, que bloquea el receptor AT1 de la angiotensina II, más sacubitrilo, que inhibe la neprilisina, la enzima que degrada los péptidos natriuréticos.'),
  tratamiento('isglt2', 'F10', 'iSGLT2', 'Inhibidor del cotransportador de sodio y glucosa 2 del túbulo proximal (dapagliflozina, empagliflozina).'),
  tratamiento('asaIntravenosa', 'T7', 'Diurético de asa intravenoso', 'Furosemida por vena en la descompensación aguda.'),
  tratamiento('nitroglicerina', 'T8', 'Nitroglicerina intravenosa', 'Vasodilatador venoso (y arterial a dosis altas) por vena en la descompensación aguda.'),
];

function s(
  n: number, origen: string, destino: string, signo: '+' | '-', intensidad: number,
  tiempo: RelacionSuma['tiempo'], pmid: string[], explicacion: string, extra: Partial<RelacionSuma> = {},
): RelacionSuma {
  return { n, tipo: 'suma', origen, destino, signo, intensidad, tiempo, fuente: 'PubMed', pmid, explicacion, ...extra };
}

function b(n: number, origen: string, destino: string, relaciones: number[], maximo: number, pmid: string[], explicacion: string, extra: Partial<RelacionBloquea> = {}): RelacionBloquea {
  return { n, tipo: 'bloquea', origen, destino, relaciones, maximo, fuente: 'PubMed', pmid, explicacion, ...extra };
}

/** Solo en «horas». */
const HORAS = { hasta: 'horas' } as const;

/** Fracción de partida del eje renina-angiotensina (J6): la de la 87, la 88, la 350 y la 352. */
export const FRACCION_EJE_PARTIDA = 0.2;

/** Relaciones 350–369. */
export const relacionesTratamientosCorazon: Relacion[] = [
  // Freno del remodelado por las neurohormonas (bloquean el receptor, no bajan la hormona).
  b(350, 'ara2', 'remodelado', [329], FRACCION_EJE_PARTIDA, ['13678869'],
    'Bloquea el receptor AT1: la angiotensina II está alta, pero no remodela. Pareja de la 88'),
  b(351, 'betabloqueante', 'remodelado', [331], 0.73, ['7897129', '24623099'],
    'El simpático mantenido es tóxico para el miocardio: bloquear el receptor β frena el remodelado que da'),
  b(352, 'arni', 'angII', [27, 28, 29, 30, 31, 74, 329], FRACCION_EJE_PARTIDA, ['25176015'],
    'El valsartán del ARNI es un ARA-II: bloquea lo que hace la angiotensina II (también el remodelado), con la misma fracción'),
  // Péptidos y NT-proBNP con el ARNI.
  s(353, 'arni', 'peptidos', '+', 0.15, 'minutos', ['30846338'],
    'La neprilisina degrada los péptidos natriuréticos: al inhibirla, el BNP sube y elimina más sodio, frena la renina y dilata'),
  s(354, 'arni', 'ntprobnp', '-', 0.15, 'minutos', ['30846338', '25403646'],
    'El NT-proBNP no es sustrato de la neprilisina: el modelo le descuenta lo que el fármaco sube del BNP (354 = 353 × 336)'),
  // iSGLT2.
  s(355, 'isglt2', 'reabNa', '-', 0.06, 'minutos', ['32410463'],
    'Natriuresis en el túbulo proximal, sin activar las neurohormonas'),
  // Antagonista de mineralocorticoides y potasio.
  s(356, 'espironolactona', 'potasio', '+', 0.25, 'dias', ['24716680', '15295047'],
    'Retiene potasio; más con un IECA, un ARA-II o un ARNI y con el riñón que filtra poco'),
  b(357, 'isglt2', 'remodelado', [302], 0.1, ['33197559'],
    'Frena el remodelado que sigue al daño (remodelado inverso). Cómo lo hace no está claro'),
  b(358, 'betabloqueante', 'fc', [308, 310], 0.6, ['11975840', '31456374'],
    'Frena el nódulo auriculoventricular: controla la frecuencia de la fibrilación y, con ella, revierte la taquimiocardiopatía'),
  b(359, 'betabloqueante', 'contractilidad', [301], 0.3, ['7897129'],
    'Mantenido durante meses, devuelve parte de la contractilidad que el corazón dañado había perdido. Solo en estado estable: el primer día la función baja algo',
    { desde: 'estable' }),
  // Freno del remodelado que sigue al daño (302), los pilares.
  b(360, 'ieca', 'remodelado', [302], 0.15, ['2967917'], 'Tras el infarto el ventrículo se dilata poco a poco; el IECA lo frena'),
  b(361, 'ara2', 'remodelado', [302], 0.15, ['12225725'], 'El valsartán revierte el remodelado del ventrículo'),
  b(362, 'arni', 'remodelado', [302], 0.2, ['31475295'], 'Con sacubitrilo-valsartán, remodelado inverso'),
  b(363, 'espironolactona', 'remodelado', [302], 0.1, ['11094035'], 'Limita la fibrosis (el recambio de la matriz), aparte de su efecto en el riñón'),
  b(364, 'betabloqueante', 'remodelado', [302], 0.2, ['14707020', '7897129'], 'Frena el remodelado que sigue al infarto y, mantenido, lo revierte'),
  // Solo en «horas»: la descompensación aguda.
  s(365, 'asaIntravenosa', 'reabNa', '-', 2.5, 'horas', ['2860833', '30600580'],
    'En unas horas, varios litros de orina y la presión de llenado baja. Es la 84 por vena y a dosis de ataque', HORAS),
  s(366, 'asaIntravenosa', 'potasio', '-', 0.3, 'horas', ['29540487', '7388366'],
    'Como la 85: llega mucho sodio al colector y se secreta más potasio', HORAS),
  s(367, 'asaIntravenosa', 'reabAgua', '-', 0.6, 'horas', ['2860833'],
    'Como la 248: sin el gradiente de la médula la orina sale abundante y poco concentrada', HORAS),
  s(368, 'nitroglicerina', 'precarga', '-', 0.4, 'horas', ['99030'],
    'Los nitratos dilatan sobre todo las venas: baja el llenado del ventrículo y la presión de llenado', HORAS),
  s(369, 'nitroglicerina', 'rvp', '-', 0.2, 'horas', ['99030'],
    'A dosis altas dilata también las arteriolas: con la contractilidad baja, el gasto sube algo (desajuste de poscarga, 343)', HORAS),
];
