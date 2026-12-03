import type { Tema } from '../tema';
import { fichas } from './fichas';
import { glucemia, panelAnalitica } from './index';
import { retos } from './retos';
import { terminos } from './terminos';
import { fuentesValores, notaValores, valoresOrientativos } from './valores';
import {
  analiticaSoloEstable, casosConRetencion, central, determinantes, evitaEnPista, farmacosVista, fuentes, gruposClavesReto, gruposMecanismos,
  nombreAnalitica, nombreCorto, notaRetencion, ordenCausas, ordenFarmacos, propiedades, queMirar, textos,
} from './vista';

/**
 * El tema de glucemia en el registro de temas (fase G5): `#tema=glucemia`.
 * Vista central «el combustible» e indicador «mapa» glucosa–cetonas
 * (docs/glucemia/vista-g4.md). Tratamientos desde la G6c y ejercicio desde la
 * G7c (pestaña «Ejercicio»: la sesión y el entrenamiento). Fase G8b: los 13
 * retos, las notas entre causas, las interacciones de los tratamientos y los
 * valores orientativos (docs/glucemia/revision-g8-fable.md).
 */
export const temaGlucemia: Tema = {
  id: 'glucemia',
  nombre: glucemia.nombre,
  modelo: glucemia,
  fichas,
  vista: {
    fuentes, nombreCorto, farmacosVista, nombreAnalitica, gruposMecanismos, determinantes, evitaEnPista,
    gruposClavesReto, propiedadesVaso: propiedades, queMirar, notaRetencion, casosConRetencion, capasVaso: [],
    central,
    indicador: 'mapa',
    analiticaSoloEstable,
    textos,
  },
  panelAnalitica,
  valores: { orientativos: valoresOrientativos, nota: notaValores, fuentes: fuentesValores },
  retos,
  terminos,
  mandos: { causas: ordenCausas, farmacos: ordenFarmacos, sesion: ['sesionAerobica'], entrenamiento: ['entrenoAerobico'] },
};
