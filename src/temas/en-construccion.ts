import type { Modelo } from '../motor/tipos';
import { temas } from './registro';
import { natremia } from './natremia';

/**
 * Temas cuyo modelo ya existe pero que todavía no tienen vista ni fichas (la
 * natremia desde la fase N3, hasta la N5). Los usan los tests y los scripts
 * (`npm run calibrar -- natremia`, `npm run fuentes -- natremia`); la interfaz
 * no los importa ni los abre la dirección, para no cargar en la aplicación un
 * modelo que aún no se ve.
 */
export interface ModeloDeTema {
  id: string;
  nombre: string;
  modelo: Modelo;
}

export const modelosEnConstruccion: readonly ModeloDeTema[] = [{ id: 'natremia', nombre: 'Natremia', modelo: natremia }];

/** Todos los modelos: los de los temas de la interfaz y los que están en construcción. */
export const todosLosModelos: readonly ModeloDeTema[] = [
  ...temas.map(({ id, nombre, modelo }) => ({ id, nombre, modelo })),
  ...modelosEnConstruccion,
];
