import type { Nodo, Relacion, RelacionModula, RelacionSuma } from '../motor/tipos';

/**
 * Biblioteca común (fase G6 de la glucemia): los tratamientos de la glucemia.
 * Ocho nodos nuevos (la insulina basal, la metformina, el agonista de GLP-1, la
 * sulfonilurea y, solo en «horas», la insulina rápida, el glucagón de rescate y
 * la glucosa oral e intravenosa; el iSGLT2 es el de la insuficiencia cardíaca,
 * `tratamientos-corazon.ts`, sin duplicar) y las relaciones 450–469
 * (docs/glucemia/propuesta-g6.md, v0.2, con las decisiones J1–J29 de
 * docs/glucemia/revision-g6-fable.md, aprobadas por Edu con las opciones
 * principales el 28 nov 2026). La comida de «horas» (497 y 498) es del modelo
 * y está en `glucosa.ts`.
 *
 * - J5: la 463 (sulfonilurea) y la 498 entran en la lista de la 402 (sin célula
 *   β no hay a quién estimular) y la 466 (glucagón de rescate) en la de la 419
 *   (con el depósito vacío no saca glucosa); no hay moduladores gemelos. La 464
 *   es ahora glucemia ⊗ 457 y 458 (J7) y la 467 queda libre.
 * - Supuesto S1 de la revisión, no aceptado sin artículo: la 461 (GLP-1 →
 *   glucagón) NO entra en la lista de la 402. Va sola, con 0,3 (la alternativa
 *   de la revisión): la tipo 1 sin insulina con GLP-1 sigue en cetoacidosis
 *   (test de límite) y la ficha lo dice. Ver docs/glucemia/cambios-contenido.md.
 * - 450 = 451 y 452 = 453 (J9): la misma insulina, otro horario; un test las ata.
 * - 458: la misma glucosa que la 457, contada dos veces y declarada (J7): va
 *   aparte porque la 435 está calibrada para la poliuria del debut (G12).
 * - 451, 453, 466, 468 y 469 solo actúan en «horas» (`tiempo` y `hasta` en
 *   «horas», como los sueros): la insulina rápida, el glucagón de rescate y la
 *   glucosa oral e intravenosa son «solo en Horas» por el dato.
 *
 * Las intensidades escritas aquí son las de partida (propuesta v0.2 con la
 * revisión); los ajustes de la calibración están en
 * src/temas/glucemia/calibracion.ts, con su motivo.
 */

const tratamiento = (id: string, codigo: string, nombre: string, explicacion: string, etiquetas: [string, string] = ['sin', 'dosis plena']): Nodo => ({
  id, codigo, nombre, tipo: 'farmaco', calculo: 'entrada', rango: [0, 1], etiquetas, explicacion,
});

/** J9: la insulina no tiene dosis plena, se ajusta. */
const INSULINA: [string, string] = ['sin', 'dosis alta'];

export const nodosTratamientosGlucosa: Nodo[] = [
  tratamiento('insulinaBasal', 'G1', 'Insulina basal',
    'Insulina de acción larga (glargina, degludec, detemir): una o dos inyecciones al día que cubren lo que el cuerpo necesita entre comidas.', INSULINA),
  tratamiento('insulinaRapida', 'G2', 'Insulina rápida',
    'Insulina de acción corta (lispro, aspart, glulisina; regular por vena en la cetoacidosis): el bolo de la comida, la corrección o la perfusión.', INSULINA),
  tratamiento('metformina', 'G3', 'Metformina', 'Biguanida: frena la producción de glucosa del hígado.'),
  tratamiento('glp1', 'G4', 'Agonista de GLP-1',
    'Semaglutida, liraglutida, dulaglutida: imita la hormona del intestino que potencia la insulina de la comida.'),
  tratamiento('sulfonilurea', 'G5', 'Sulfonilurea',
    'Gliclazida, glimepirida, glibenclamida: hace que la célula β suelte insulina, aunque la glucosa no lo pida.'),
  tratamiento('glucagonRescate', 'G6', 'Glucagón de rescate',
    'Glucagón inyectado o nasal para la hipoglucemia grave cuando la persona no puede tragar.'),
  // J13 (S3): la rueda va de «sin» a dos tomas; 0,5 es una toma de 15 g.
  tratamiento('glucosaOral', 'G7', 'Glucosa oral',
    'Glucosa por boca (pastillas, zumo, azúcar) para la hipoglucemia de quien puede tragar. Media rueda es una toma de 15 g; la rueda entera, dos.', ['sin', 'dos tomas (30 g)']),
  tratamiento('glucosaIV', 'G8', 'Glucosa intravenosa',
    'Suero glucosado por vena: la hipoglucemia grave en el hospital y la cetoacidosis cuando la glucosa ya ha bajado.'),
];

function s(
  n: number, origen: string, destino: string, signo: '+' | '-', intensidad: number,
  tiempo: RelacionSuma['tiempo'], pmid: string[], explicacion: string, extra: Partial<RelacionSuma> = {},
): RelacionSuma {
  return { n, tipo: 'suma', origen, destino, signo, intensidad, tiempo, fuente: 'PubMed', pmid, explicacion, ...extra };
}

function m(n: number, origen: string, relaciones: number[], signo: '+' | '-', intensidad: number, pmid: string[], explicacion: string, extra: Partial<RelacionModula> = {}): RelacionModula {
  return { n, tipo: 'modula', origen, destino: origen, relaciones, signo, intensidad, fuente: 'PubMed', pmid, explicacion, ...extra };
}

/** Solo en «horas». */
const HORAS = { hasta: 'horas' } as const;

/** Relaciones 450–469 (sin la 467, libre): 13 de suma y 5 `modula`. */
export const relacionesTratamientosGlucosa: Relacion[] = [
  // Insulina inyectada: llega a los tejidos sin pasar por la célula β (el péptido C no sube).
  s(450, 'insulinaBasal', 'insulina', '+', 2, 'minutos', ['30929185', '27196896'],
    'La basal cubre las 24 horas entre comidas; entra en la sangre sin pasar por la célula β: la insulina sube y el péptido C no'),
  s(451, 'insulinaRapida', 'insulina', '+', 2, 'horas', ['30929185', '28183452'],
    'El bolo de la comida, la corrección o la perfusión, en las horas que actúa. La misma insulina que la basal, con otro horario (450 = 451)', HORAS),
  // C40: la insulina de la sangre también frena la célula α.
  s(452, 'insulinaBasal', 'glucagon', '-', 0.3, 'minutos', ['20811038'],
    'La insulina de la sangre también frena la célula α, menos que la del islote (412)'),
  s(453, 'insulinaRapida', 'glucagon', '-', 0.3, 'horas', ['20811038'],
    'La de la insulina rápida, en las horas que actúa (452 = 453)', HORAS),
  // Metformina.
  s(454, 'metformina', 'gluconeogenesis', '-', 0.3, 'minutos', ['32897388'],
    'Frena la gluconeogénesis del hígado: su efecto principal. No toca la insulina'),
  s(455, 'metformina', 'lactato', '+', 0.1, 'minutos', ['26773926', '20393934'],
    'Frena la respiración mitocondrial del hígado y sube el lactato según su concentración; a dosis normales no se nota'),
  m(456, 'tfg', [455], '-', 3, ['26773926', '25536258'],
    'Con el riñón enfermo la metformina se acumula y sube el lactato; la acidosis láctica pide además un segundo golpe', { soloNegativo: true }),
  // iSGLT2 (el nodo de la insuficiencia cardíaca).
  s(457, 'isglt2', 'glucosuria', '+', 0.4, 'minutos', ['33190567'],
    'Baja el umbral y el máximo de reabsorción de glucosa del túbulo proximal: glucosa en la orina con la glucemia normal'),
  s(458, 'isglt2', 'glucemia', '-', 0.25, 'minutos', ['33190567', '24463454'],
    'La glucosa que sale por la orina baja la glucemia. Es la misma glucosa de la 457 contada otra vez (declarado): la 435 está calibrada para la poliuria del debut'),
  m(459, 'tfg', [457, 458], '+', 0.6, ['27878313', '26511213', '25488697'],
    'Como la 434: la válvula funciona mientras se filtre. Con el riñón enfermo el iSGLT2 saca menos glucosa'),
  // Agonista de GLP-1 (J6): una incretina farmacológica.
  m(460, 'glp1', [404, 498], '+', 0.5, ['33068776', '29364588', '15331551'],
    'Potencia la insulina que pide la comida (el efecto incretina): no actúa en ayunas ni sin célula β'),
  s(461, 'glp1', 'glucagon', '-', 0.3, 'minutos', ['33068776', '15331551'],
    'Frena el glucagón con la glucosa alta o normal'),
  m(462, 'glp1', [431, 497], '-', 0.4, ['33068776'],
    'Vacía el estómago más despacio: la glucosa de la comida sube menos'),
  // Sulfonilurea (en la lista de la 402, J5).
  s(463, 'sulfonilurea', 'secrecionInsulina', '+', 0.8, 'minutos', ['15200348', '11916913'],
    'Cierra el canal de potasio de la célula β y suelta insulina y péptido C, también con la glucosa baja'),
  // J7: el iSGLT2 deja de actuar cuando lo filtrado baja.
  m(464, 'glucemia', [457, 458], '+', 5, ['27878313', '25488697', '25598831'],
    'Con la glucosa por debajo de lo normal se filtra menos glucosa y el iSGLT2 deja de sacarla: por eso solo no da hipoglucemia', { soloNegativo: true }),
  m(465, 'tfg', [463], '-', 1, ['2645125'],
    'La enfermedad renal (y comer poco, la edad) prepara la hipoglucemia de la sulfonilurea; más con las que se acumulan', { soloNegativo: true }),
  // Solo en «horas»: los rescates.
  s(466, 'glucagonRescate', 'glucogenolisis', '+', 8, 'horas', ['12626323', '21824265', '35775070', '32115879'],
    'Saca glucosa del glucógeno del hígado. Con el depósito vacío no saca nada (419) y la insulina alta lo frena (415)', HORAS),
  s(468, 'glucosaOral', 'glucemia', '+', 0.6, 'horas', ['35775070', '41821607'],
    '15 g de glucosa y volver a medir a los 15 minutos; si sigue baja, otra toma', HORAS),
  s(469, 'glucosaIV', 'glucemia', '+', 1, 'horas', ['35775070', '2645125', '21255074'],
    'Por vena, si hay vía; en la cetoacidosis, para seguir con la insulina cuando la glucosa ha bajado', HORAS),
];
