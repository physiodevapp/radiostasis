import { varianteDe } from '../motor/motor';
import type { Caso, Modelo, Partida } from '../motor/tipos';
import type { EstadoCompartido } from './enlace-caso';

/**
 * Fase N6d (retoque aprobado por Edu el 26 nov 2026): el caso que un enlace
 * reproduce exactamente, para enseñar su «Qué mirar» como si se hubiera elegido
 * en el selector en vez de la banda «Caso compartido: Abierto desde un enlace».
 *
 * Exacto quiere decir que elegir ese caso en el selector deja los mismos mandos:
 * causas, fármacos y ejercicio iguales, el mismo momento de la sesión y la misma
 * variante de cada causa girada. La escala y la partida cuentan donde el selector
 * las fija (casos de tratamiento de un tema con «Horas»: deben ser las de una de
 * sus expectativas, así se distinguen el 16 y el 18). En los demás casos el
 * selector conserva la escala, y cualquiera vale.
 *
 * Con pregunta del profesor (`p=`) no hay caso: el enlace sigue como antes.
 */
export function casoDelEnlace(modelo: Modelo, e: EstadoCompartido, conHoras: boolean, partidaPorDefecto: Partida = 'cronica'): Caso | undefined {
  if (e.pregunta) return undefined;
  const igual = (a: Record<string, number>, b: Record<string, number>) =>
    [...new Set([...Object.keys(a), ...Object.keys(b)])].every((id) => Math.abs((a[id] ?? 0) - (b[id] ?? 0)) < 1e-9);
  const conVariantes = modelo.nodos.filter((n) => n.variantes?.length).map((n) => n.id);
  const partida = e.partida ?? partidaPorDefecto;
  return modelo.casos.find(
    (c) =>
      igual(c.causas, e.causas) &&
      igual(c.farmacos ?? {}, e.farmacos) &&
      igual(c.ejercicio ?? {}, e.ejercicio) &&
      (c.momento ?? 'antes') === e.momento &&
      conVariantes.every((id) => !(e.causas[id] ?? 0) || varianteDe(modelo, id, c.variantes) === varianteDe(modelo, id, e.variantes)) &&
      (!(conHoras && (c.farmacos || c.ejercicio)) || c.esperado.some((x) => x.escala === e.escala && (e.escala !== 'horas' || (x.partida ?? 'cronica') === partida))),
  );
}
