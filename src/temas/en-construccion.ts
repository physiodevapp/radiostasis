import type { Modelo } from '../motor/tipos';
import { natremia } from './natremia';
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

/**
 * Fase N6b: modelos más completos que el que usa la interfaz de su tema. La
 * natremia ya tiene los tratamientos y la escala «horas», pero su interfaz no
 * los enseña hasta la N6c (usa `natremiaInterfaz`). Los tests y los scripts
 * usan el modelo completo.
 */
export const modelosAmpliados: Readonly<Record<string, Modelo>> = { natremia };

/** Todos los modelos: los de los temas de la interfaz (ampliados, si lo están) y los que están en construcción. */
export const todosLosModelos: readonly ModeloDeTema[] = [
  ...temas.map(({ id, nombre, modelo }) => ({ id, nombre, modelo: modelosAmpliados[id] ?? modelo })),
  ...modelosEnConstruccion,
];
