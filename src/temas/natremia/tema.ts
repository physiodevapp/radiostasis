import type { Tema } from '../tema';
import { natremia, panelAnalitica } from './index';
import { fichas } from './fichas';
import { terminos } from './terminos';
import {
  casosConRetencion, central, determinantes, evitaEnPista, farmacosVista, fuentes, gruposClavesReto, gruposMecanismos,
  nombreAnalitica, nombreCorto, notaRetencion, ordenCausas, ordenFarmacos, ordenPrueba, propiedades, queMirar, textos,
} from './vista';

/**
 * El tema de natremia en el registro de temas (fase N5): `#tema=natremia`.
 * Sin ejercicio, valores orientativos ni retos todavía (fase N7): la interfaz
 * oculta lo que el tema no tiene. Fase N6c: el modelo completo, con la pestaña
 * «Tratamientos» (8 ruedas), la escala «Horas» con su partida y el aviso de
 * corrección rápida. Fase N7c: el modelo completo, con el ejercicio: pestaña
 * «Ejercicio» con las tres ruedas del día de la prueba (solo en «Horas»), el
 * mecanismo «Sudor» y el aviso de hiponatremia del ejercicio.
 */
export const temaNatremia: Tema = {
  id: 'natremia',
  nombre: natremia.nombre,
  modelo: natremia,
  fichas,
  vista: {
    fuentes, nombreCorto, farmacosVista, nombreAnalitica, gruposMecanismos, determinantes, evitaEnPista,
    gruposClavesReto, propiedadesVaso: propiedades, queMirar, notaRetencion, casosConRetencion, capasVaso: [],
    central,
    indicador: 'natremia',
    textos,
  },
  panelAnalitica,
  valores: { orientativos: {}, nota: '' },
  retos: [],
  terminos,
  mandos: { causas: ordenCausas, farmacos: ordenFarmacos, sesion: [], entrenamiento: [], prueba: ordenPrueba },
};
