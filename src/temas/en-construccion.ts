import type { Modelo } from '../motor/tipos';
import { insuficienciaCardiaca } from './insuficiencia-cardiaca';
import { temas } from './registro';

/**
 * Temas cuyo modelo ya existe pero que todavía no tienen vista ni fichas. Los
 * usan los tests y los scripts (`npm run calibrar -- <tema>`, `npm run fuentes
 * -- <tema>`); la interfaz no los importa ni los abre la dirección, para no
 * cargar en la aplicación un modelo que aún no se ve. La natremia estuvo aquí
 * de la fase N3 a la N5; la insuficiencia cardíaca, desde la IC2 (hasta que
 * tenga vista, en la IC5).
 */
export interface ModeloDeTema {
  id: string;
  nombre: string;
  modelo: Modelo;
}

export const modelosEnConstruccion: readonly ModeloDeTema[] = [
  { id: insuficienciaCardiaca.id, nombre: insuficienciaCardiaca.nombre, modelo: insuficienciaCardiaca },
];

/**
 * Modelos más completos que el que usa la interfaz de su tema (los tests y los
 * scripts usan el completo). La natremia estuvo aquí en la N6b (tratamientos) y
 * en la N7b (ejercicio); desde la N7c la interfaz usa su modelo completo.
 */
export const modelosAmpliados: Readonly<Record<string, Modelo>> = {};

/** Todos los modelos: los de los temas de la interfaz (ampliados, si lo están) y los que están en construcción. */
export const todosLosModelos: readonly ModeloDeTema[] = [
  ...temas.map(({ id, nombre, modelo }) => ({ id, nombre, modelo: modelosAmpliados[id] ?? modelo })),
  ...modelosEnConstruccion,
];
