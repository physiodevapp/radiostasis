import type { Nodo, Relacion } from '../motor/tipos';
import { nodosAguaSodio, relacionesAguaSodio } from './agua-sodio';
import { nodosCorazon, relacionesCorazon } from './corazon';
import { nodosEjercicio, relacionesEjercicio } from './ejercicio';
import { nodosEjercicioAgua, relacionesEjercicioAgua } from './ejercicio-agua';
import { nodosEjercicioCorazon, relacionesEjercicioCorazon } from './ejercicio-corazon';
import { relacionesEjercicioGlucosa } from './ejercicio-glucosa';
import { nodosGlucosa, relacionesGlucosa } from './glucosa';
import { nodosFarmacos, relacionesFarmacos } from './farmacos';
import type { Biblioteca } from './importar';
import { nodosBase } from './nodos';
import { relacionesEdad, relacionesLateralidad, relacionesPropuestas, relacionesV21 } from './relaciones';
import { nodosTratamientos, relacionesTratamientos } from './tratamientos';
import { nodosTratamientosCorazon, relacionesTratamientosCorazon } from './tratamientos-corazon';
import { nodosTratamientosGlucosa, relacionesTratamientosGlucosa } from './tratamientos-glucosa';

/**
 * Biblioteca común de fisiología (fase N2): los nodos y las relaciones que
 * pueden compartir los temas, cada uno una sola vez, con su número, sus PMID y
 * su frase (`bibliografia.ts`). Cada tema importa lo que usa con `importar.ts`.
 * Sale de la hipertensión, el primer tema, y de la natremia (fase N3:
 * agua y sodio corporal, `agua-sodio.ts`, relaciones 201–236; fase N6:
 * tratamientos, `tratamientos.ts`, relaciones 237–250; fase N7: ejercicio,
 * `ejercicio-agua.ts`, relaciones 251–260) y de la insuficiencia cardíaca (fase
 * IC2: la bomba, la congestión, el remodelado y los péptidos, `corazon.ts`,
 * relaciones 301–345; fase IC6b: tratamientos, `tratamientos-corazon.ts`,
 * relaciones 350–369; fase IC7b: ejercicio, `ejercicio-corazon.ts`, relaciones
 * 370–388) y de la glucemia (fase G2: el páncreas, el hígado, el músculo, la
 * grasa y las cetonas, `glucosa.ts`, relaciones 401–449 y 492–499; fase G6c:
 * tratamientos, `tratamientos-glucosa.ts`, relaciones 450–469; fase G7c: ejercicio,
 * `ejercicio-glucosa.ts`, relaciones 470–474).
 */
export const biblioteca: Biblioteca = {
  nodos: [...nodosBase, ...nodosFarmacos, ...nodosEjercicio, ...nodosAguaSodio, ...nodosTratamientos, ...nodosEjercicioAgua, ...nodosCorazon, ...nodosTratamientosCorazon, ...nodosEjercicioCorazon, ...nodosGlucosa, ...nodosTratamientosGlucosa],
  relaciones: [...relacionesV21, ...relacionesPropuestas, ...relacionesFarmacos, ...relacionesEjercicio, ...relacionesLateralidad, ...relacionesEdad, ...relacionesAguaSodio, ...relacionesTratamientos, ...relacionesEjercicioAgua, ...relacionesCorazon, ...relacionesTratamientosCorazon, ...relacionesEjercicioCorazon, ...relacionesGlucosa, ...relacionesTratamientosGlucosa, ...relacionesEjercicioGlucosa],
};

const porN = new Map(biblioteca.relaciones.map((r) => [r.n, r]));
const porId = new Map(biblioteca.nodos.map((n) => [n.id, n]));

/** Relación de la biblioteca por su número. */
export function relacionDe(n: number): Relacion {
  const r = porN.get(n);
  if (!r) throw new Error(`La relación ${n} no está en la biblioteca`);
  return r;
}

/** Nodo de la biblioteca por su id. */
export function nodoDe(id: string): Nodo {
  const x = porId.get(id);
  if (!x) throw new Error(`El nodo «${id}» no está en la biblioteca`);
  return x;
}

export { articulos, frases, frasesDeCasosYAvisos, fuentesDeTextos } from './bibliografia';
export type { Articulo, FuenteTexto } from './bibliografia';
