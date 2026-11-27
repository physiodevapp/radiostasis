import type { Tema } from '../tema';
import { fichas } from './fichas';
import { natremia, panelAnalitica } from './index';
import { retos } from './retos';
import { terminos } from './terminos';
import { fuentesValores, notaValores, valoresOrientativos } from './valores';
import {
  casosConRetencion, central, determinantes, evitaEnPista, farmacosVista, fuentes, gruposClavesReto, gruposMecanismos,
  nombreAnalitica, nombreCorto, notaRetencion, ordenCausas, ordenFarmacos, ordenPrueba, propiedades, queMirar, textos,
} from './vista';

/**
 * El tema de natremia en el registro de temas (fase N5): `#tema=natremia`.
 * La interfaz oculta lo que el tema no tiene. Fase N6c: el modelo completo, con la pestaña
 * «Tratamientos» (8 ruedas), la escala «Horas» con su partida y el aviso de
 * corrección rápida. Fase N7c: el modelo completo, con el ejercicio: pestaña
 * «Ejercicio» con las tres ruedas del día de la prueba (solo en «Horas»), el
 * mecanismo «Sudor» y el aviso de hiponatremia del ejercicio. Fase N8: los 13
 * retos, las notas entre causas, las interacciones de los tratamientos y los
 * valores orientativos.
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
  valores: { orientativos: valoresOrientativos, nota: notaValores, fuentes: fuentesValores },
  retos,
  terminos,
  mandos: { causas: ordenCausas, farmacos: ordenFarmacos, sesion: [], entrenamiento: [], prueba: ordenPrueba },
};
