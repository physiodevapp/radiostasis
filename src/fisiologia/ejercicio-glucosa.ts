import type { Relacion, RelacionModula, RelacionSuma } from '../motor/tipos';

/**
 * Biblioteca común (fase G7c de la glucemia): el ejercicio y el combustible.
 * Relaciones 470–474 (docs/glucemia/propuesta-g7.md, v0.1, con las decisiones
 * X1–X30 de docs/glucemia/revision-g7-fable.md, aprobadas por Edu el 28 nov 2026
 * con las opciones principales). La sesión y el entrenamiento son las ruedas E1
 * y E3 de la fase 5 (`ejercicio.ts`), sin cambiarlas; la 94 (sesión →
 * simpático) se reutiliza tal cual. Libres: 475–489.
 *
 * - 470: el músculo que se contrae capta glucosa sin insulina («durante»).
 * - 471 (C41, X6): con poca insulina al empezar (las cetonas de reposo, que en la
 *   sesión no se mueven), el ejercicio no baja la glucosa. El signo, en personas;
 *   el sitio (el músculo) y el marcador (las cetonas), decisión de modelo (S-c).
 * - 472 (X8): el lactato del esfuerzo, por encima de lo moderado.
 * - 473 (X9): al terminar, el músculo sigue captando («despues»).
 * - 474 (X10): el entrenamiento sube la captación de reposo (más sensibilidad).
 *
 * Las intensidades escritas aquí son las de partida del borrador; los ajustes de
 * la calibración están en src/temas/glucemia/calibracion.ts, con su motivo.
 */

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

export const relacionesEjercicioGlucosa: Relacion[] = [
  s(470, 'sesionAerobica', 'captacionMuscular', '+', 1.7, 'minutos', ['23899560', '10683091', '16036906', '18401805', '19662620', '3526507', '10526729'],
    'El músculo que se contrae lleva el GLUT4 a la membrana por una vía propia, sin insulina, y capta glucosa: también en la tipo 2 y con poca insulina. Por eso el ejercicio baja la glucosa aunque haya resistencia (la 410 frena la de la insulina, no esta)',
    { momento: 'durante' }),
  m(471, 'cetonas', 'captacionMuscular', [470, 473], '-', 3, ['6768605', '3883072', '6938114', '3526507', '371613', '1133176', '9356030', '1996330', '36537529'],
    'Con poca insulina al empezar (cetonas altas en reposo), el ejercicio no baja la glucosa: el hígado y la grasa responden al esfuerzo sin freno y el músculo no saca de la sangre más glucosa de la que entra. En el simulador se ve como un músculo que no capta más; en las personas es sobre todo el hígado. Las cetonas no se mueven en la sesión: marcan el déficit de reposo'),
  s(472, 'sesionAerobica', 'lactato', '+', 1, 'minutos', ['24703052', '9659671'],
    'El lactato sube con el esfuerzo cuando se forma más piruvato del que se oxida; por encima de lo moderado sube deprisa',
    { momento: 'durante', umbral: 0.5 }),
  s(473, 'sesionAerobica', 'captacionMuscular', '+', 0.8, 'minutos', ['10683091', '34751700', '22199166', '2011684', '21812215'],
    'Al terminar el músculo sigue captando: hasta dos horas por la misma vía de la contracción, y durante horas porque es más sensible a la insulina mientras rellena su glucógeno. En el sano lo compensa la insulina que baja; con insulina inyectada, la glucosa sigue bajando',
    { momento: 'despues' }),
  s(474, 'entrenoAerobico', 'captacionMuscular', '+', 0.25, 'estable', ['23899560', '34751700', '10683091', '371613', '21540423'],
    'El entrenamiento es el estímulo que más sube el GLUT4 del músculo: el entrenado es más sensible a la insulina y necesita menos para la misma glucosa. En la tipo 2 baja la glucosa y la HbA1c'),
];
