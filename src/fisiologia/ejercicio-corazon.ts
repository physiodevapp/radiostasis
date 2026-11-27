import type { Nodo, Relacion, RelacionBloquea, RelacionModula, RelacionSuma } from '../motor/tipos';

/**
 * Biblioteca común (fase IC7b de la insuficiencia cardíaca): ejercicio y
 * rehabilitación cardíaca. Dos nodos nuevos (el músculo periférico, M22, y la
 * capacidad funcional, S11) y las relaciones 370–388
 * (docs/insuficiencia-cardiaca/propuesta-ic7.md, v0.2, con las decisiones
 * X1–X28 de docs/insuficiencia-cardiaca/revision-ic7-fable.md, aprobadas por
 * Edu el 27 nov 2026 con la opción principal). La sesión y el entrenamiento son
 * las ruedas E1 y E3 de la fase 5 (`ejercicio.ts`), sin cambiarlas.
 *
 * - Opción A (X1): la sesión de la fase 5 («Antes · Durante · Al terminar»,
 *   `simularSesion`) y el entrenamiento como rueda de estado estable. Sin la 96
 *   (X4): la sesión llega a la precarga (373) y el gasto sale de la bomba.
 * - La 375 (X5) hace más rígido el ventrículo rígido con el esfuerzo (modula la
 *   318); la 376 (X6) quita la 341 en el esfuerzo (el corazón sano se llena más
 *   deprisa sin que suba la presión de la aurícula); la 377 es la 99 de la
 *   hipertensión sobre el sensor de este tema (la 77*).
 * - El músculo y la capacidad son de estado estable y no vuelven al resto del
 *   modelo fuera de la sesión: el músculo solo modula la 94 (que solo actúa
 *   «durante») y la capacidad solo va al músculo (387, el desuso; X13).
 * - 388 (X8): el betabloqueante recorta la reserva inotrópica del esfuerzo.
 * - Respaldo débil (lo dice la propuesta): 371, 372, 379 y 387.
 * - 378 con `soloNegativo` (L2 de docs/insuficiencia-cardiaca/revision-ic7b-fable.md):
 *   solo el músculo por debajo de lo normal exagera la orden simpática de la
 *   sesión; el entrenado se comporta como el sano.
 *
 * Las intensidades escritas aquí son las de partida de la v0.2; los ajustes de
 * la calibración están en src/temas/insuficiencia-cardiaca/calibracion.ts, con
 * su motivo. Las usa solo la insuficiencia cardíaca.
 */

export const nodosEjercicioCorazon: Nodo[] = [
  { id: 'musculo', codigo: 'M22', nombre: 'Músculo periférico', tipo: 'mecanismo', calculo: 'suma', rango: [-1, 1],
    explicacion: 'Lo bien que el músculo esquelético usa el oxígeno: fibras oxidativas, mitocondrias y capilares. Por debajo de 0, el músculo de la insuficiencia o del mayor; por encima, el entrenado.' },
  { id: 'capacidad', codigo: 'S11', nombre: 'Capacidad funcional (VO₂ pico)', tipo: 'salida', calculo: 'suma', rango: [-1, 1],
    explicacion: 'El esfuerzo máximo que se puede hacer: lo que miden la prueba de esfuerzo con gases y, de forma indirecta, la marcha de 6 minutos. Es un rasgo del paciente en reposo, no un valor de la sesión.' },
];

const durante = { momento: 'durante' } as const;

function s(
  n: number, origen: string, destino: string, signo: '+' | '-', intensidad: number,
  tiempo: RelacionSuma['tiempo'], pmid: string[], explicacion: string, extra: Partial<RelacionSuma> = {},
): RelacionSuma {
  return { n, tipo: 'suma', origen, destino, signo, intensidad, tiempo, fuente: 'PubMed', pmid, explicacion, ...extra };
}

function m(
  n: number, origen: string, destino: string, relaciones: number[], signo: '+' | '-', intensidad: number,
  pmid: string[], explicacion: string, extra: Partial<RelacionModula> = {},
): RelacionModula {
  return { n, tipo: 'modula', origen, destino, relaciones, signo, intensidad, fuente: 'PubMed', pmid, explicacion, ...extra };
}

function b(n: number, origen: string, destino: string, relaciones: number[], maximo: number, pmid: string[], explicacion: string, extra: Partial<RelacionBloquea> = {}): RelacionBloquea {
  return { n, tipo: 'bloquea', origen, destino, relaciones, maximo, fuente: 'PubMed', pmid, explicacion, ...extra };
}

/** Relaciones 370–388 (la 389 queda libre, X21). */
export const relacionesEjercicioCorazon: Relacion[] = [
  // La sesión: reserva del corazón y presión de llenado.
  s(370, 'sesionAerobica', 'contractilidad', '+', 0.4, 'minutos', ['1975152'],
    'Reserva inotrópica: con el esfuerzo el ventrículo se contrae más (y se llena más) y sube el volumen sistólico. El betabloqueante la recorta (388)', durante),
  m(371, 'danoMiocardio', 'contractilidad', [370], '-', 0.8, ['37348013'],
    'Reserva contráctil perdida: el miocardio dañado apenas puede contraerse más con el esfuerzo'),
  m(372, 'remodelado', 'contractilidad', [370], '-', 0.8, ['37348013'],
    'El ventrículo dilatado y fibroso tampoco tiene reserva contráctil'),
  s(373, 'sesionAerobica', 'precarga', '+', 0.25, 'minutos', ['35290092', '1975152'],
    'Más retorno venoso: la bomba muscular y la venoconstricción pasan sangre al tórax. En el corazón sano da gasto; en el que falla, con la presión de llenado ya alta, congestiona', durante),
  m(374, 'rigidezVentricular', 'precarga', [373], '-', 1, ['2007704'],
    'El ventrículo rígido no admite más volumen con el esfuerzo: el volumen al final de la diástole no sube'),
  m(375, 'sesionAerobica', 'presionLlenado', [318], '+', 1, ['21478380', '2007704', '36917048', '35775383'],
    'Con el esfuerzo el ventrículo rígido se vuelve todavía más rígido: no se relaja a tiempo y el mismo volumen necesita aún más presión. En el corazón sano (rigidez 0) no hace nada', durante),
  b(376, 'sesionAerobica', 'presionLlenado', [341], 1, ['22974796'],
    'En el esfuerzo el corazón sano se relaja más deprisa y aspira la sangre: se llena en menos tiempo sin que suba la presión de la aurícula (la 341 es la taquicardia de la fibrilación)', durante),
  b(377, 'sesionAerobica', 'simpatico', [77], 0.4, ['22002871'],
    'El barorreflejo se reajusta al alza durante el esfuerzo y deja subir el simpático, pero sigue regulando', durante),

  // El músculo y el ergorreflejo.
  m(378, 'musculo', 'simpatico', [94], '-', 1, ['8890800', '31365304', '10347330'],
    'Ergorreflejo: el músculo que usa mal el oxígeno manda más señal al tronco y el mismo esfuerzo sube más el simpático (y la ventilación, que el modelo no tiene). El entrenamiento quita ese exceso (el reflejo vuelve a lo normal)',
    { soloNegativo: true }),
  s(379, 'simpatico', 'musculo', '-', 0.5, 'estable', ['32743732'],
    'La pérdida de músculo de la insuficiencia no es solo desuso: el ambiente hormonal favorece el catabolismo'),
  s(380, 'edad', 'musculo', '-', 0.2, 'estable', ['18347663'],
    'Con los años baja la capacidad oxidativa del músculo, en parte por las mitocondrias'),
  s(381, 'entrenoAerobico', 'musculo', '+', 0.6, 'estable', ['9352972', '32743732', '30178183'],
    'El entrenamiento mejora la capacidad oxidativa del músculo y revierte sus alteraciones en la insuficiencia'),
  s(387, 'capacidad', 'musculo', '+', 0.4, 'estable', ['32743732', '8938579'],
    'El desuso: quien puede menos se mueve menos, y el músculo que no se usa pierde capacidad oxidativa. Cierra un círculo con la 382 que el entrenamiento rompe'),

  // La capacidad funcional.
  s(382, 'musculo', 'capacidad', '+', 0.6, 'estable', ['30178183', '35353269'],
    'Las alteraciones del músculo se asocian con fuerza a la intolerancia al esfuerzo, y la mejora tras entrenar es sobre todo periférica'),
  s(383, 'contractilidad', 'capacidad', '+', 0.4, 'estable', ['28870770', '24975908'],
    'Se llega menos lejos si el corazón no aporta el oxígeno (la mitad de Fick). No manda: la función del ventrículo en reposo no predice la capacidad'),
  s(384, 'rigidezVentricular', 'capacidad', '-', 0.6, 'estable', ['2007704'],
    'En la FE conservada el VO₂ pico baja casi a la mitad, sobre todo porque el gasto máximo no sube'),

  // El entrenamiento.
  b(385, 'entrenoAerobico', 'simpatico', [23, 53, 331, 342], 0.4, ['28733092', '31365304'],
    'Baja el exceso de actividad simpática de la insuficiencia: menos renina, menos vasoconstricción, menos venoconstricción y menos daño simpático al miocardio',
    { soloExceso: true }),
  b(386, 'entrenoAerobico', 'remodelado', [302], 0.2, ['17572248', '30227187'],
    'El entrenamiento aeróbico revierte algo el remodelado en la FE reducida estable (la fracción de eyección sube unos 2,6 puntos)'),

  // El betabloqueante en la sesión.
  b(388, 'betabloqueante', 'contractilidad', [370], 0.12, ['1975152'],
    'La reserva inotrópica del esfuerzo es adrenérgica y el betabloqueante la recorta'),
];
