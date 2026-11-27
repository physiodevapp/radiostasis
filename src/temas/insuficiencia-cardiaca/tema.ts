import type { Tema } from '../tema';
import { fichas } from './fichas';
import { insuficienciaCardiaca, panelAnalitica } from './index';
import { retos } from './retos';
import { terminos } from './terminos';
import { fuentesValores, notaValores, valoresOrientativos } from './valores';
import {
  casosConRetencion, central, determinantes, evitaEnPista, farmacosVista, fuentes, gruposClavesReto, gruposMecanismos,
  nombreAnalitica, nombreCorto, notaRetencion, ordenCausas, ordenFarmacos, propiedades, queMirar, textos,
} from './vista';

/**
 * El tema de insuficiencia cardíaca en el registro de temas (fase IC5):
 * `#tema=insuficiencia-cardiaca`. Vista central «corazón» e indicador «perfil»
 * (docs/insuficiencia-cardiaca/vista-ic4.md). Fase IC6c: los tratamientos.
 * Fase IC7c: la pestaña «Ejercicio» (la sesión aeróbica, con su momento, y el
 * entrenamiento aeróbico). Fase IC8b: los 13 retos, las notas entre causas, las
 * interacciones de los tratamientos y los valores orientativos.
 */
export const temaInsuficienciaCardiaca: Tema = {
  id: 'insuficiencia-cardiaca',
  nombre: insuficienciaCardiaca.nombre,
  modelo: insuficienciaCardiaca,
  fichas,
  vista: {
    fuentes, nombreCorto, farmacosVista, nombreAnalitica, gruposMecanismos, determinantes, evitaEnPista,
    gruposClavesReto, propiedadesVaso: propiedades, queMirar, notaRetencion, casosConRetencion, capasVaso: [],
    central,
    indicador: 'perfil',
    textos,
  },
  panelAnalitica,
  valores: { orientativos: valoresOrientativos, nota: notaValores, fuentes: fuentesValores },
  retos,
  terminos,
  mandos: { causas: ordenCausas, farmacos: ordenFarmacos, sesion: ['sesionAerobica'], entrenamiento: ['entrenoAerobico'] },
};
