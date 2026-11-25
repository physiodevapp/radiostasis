import type { Modelo } from '../motor/tipos';
import { temas } from './registro';

/**
 * Temas cuyo modelo ya existe pero que todavía no tienen vista ni fichas. Los
 * usan los tests y los scripts (`npm run calibrar -- <tema>`, `npm run fuentes
 * -- <tema>`); la interfaz no los importa ni los abre la dirección, para no
 * cargar en la aplicación un modelo que aún no se ve. La natremia estuvo aquí
 * de la fase N3 a la N5; ahora no hay ninguno.
 */
export interface ModeloDeTema {
  id: string;
  nombre: string;
  modelo: Modelo;
}

export const modelosEnConstruccion: readonly ModeloDeTema[] = [];

/** Todos los modelos: los de los temas de la interfaz y los que están en construcción. */
export const todosLosModelos: readonly ModeloDeTema[] = [
  ...temas.map(({ id, nombre, modelo }) => ({ id, nombre, modelo })),
  ...modelosEnConstruccion,
];
