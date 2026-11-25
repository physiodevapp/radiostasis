import type { Tema } from '../tema';
import { natremiaInterfaz, panelAnalitica } from './index';
import { fichas } from './fichas';
import { terminos } from './terminos';
import {
  casosConRetencion, central, determinantes, evitaEnPista, fuentes, gruposClavesReto, gruposMecanismos,
  nombreAnalitica, nombreCorto, notaRetencion, ordenCausas, propiedades, queMirar, textos,
} from './vista';

/**
 * El tema de natremia en el registro de temas (fase N5): `#tema=natremia`.
 * Sin fármacos, ejercicio, valores orientativos ni retos todavía (fases N6 y N7):
 * la interfaz oculta lo que el tema no tiene. Fase N6b: el modelo ya tiene los
 * tratamientos y la escala «horas», pero la interfaz usa el modelo sin ellos
 * (`natremiaInterfaz`) hasta la N6c.
 */
export const temaNatremia: Tema = {
  id: 'natremia',
  nombre: natremiaInterfaz.nombre,
  modelo: natremiaInterfaz,
  fichas,
  vista: {
    fuentes, nombreCorto, farmacosVista: {}, nombreAnalitica, gruposMecanismos, determinantes, evitaEnPista,
    gruposClavesReto, propiedadesVaso: propiedades, queMirar, notaRetencion, casosConRetencion, capasVaso: [],
    central,
    indicador: 'natremia',
    textos,
  },
  panelAnalitica,
  valores: { orientativos: {}, nota: '' },
  retos: [],
  terminos,
  mandos: { causas: ordenCausas, farmacos: [], sesion: [], entrenamiento: [] },
};
