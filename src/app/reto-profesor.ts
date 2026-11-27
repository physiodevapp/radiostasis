import { simular } from '../motor/motor';
import { clavesAutomaticas, valoresPista } from '../motor/reto';
import type { Modelo, Reto } from '../motor/tipos';
import { causasActivas, type EstadoCompartido } from './enlace-caso';

const enumerar = (x: string[]) => (x.length < 2 ? x.join('') : `${x.slice(0, -1).join(', ')} y ${x[x.length - 1]}`);

/**
 * Retos por enlace: el profesor convierte un estado en reto. Las claves y la
 * pista salen del modelo, en la escala, el momento y (en «Horas») la partida
 * del estado; `profesor` las guarda para que el reto se abra igual (revisión de
 * la N8, apartado 5.2: antes no guardaba la partida y un reto hecho con la
 * aguda se abría con la crónica).
 */
export function retoDelProfesor(
  modelo: Modelo,
  e: EstadoCompartido,
  explicacion: string,
  opciones: { grupos: readonly (readonly string[])[]; evita: readonly string[]; nombre: (id: string) => string },
): Reto {
  const activas = Object.fromEntries(Object.entries({ ...e.causas, ...e.farmacos, ...e.ejercicio }).filter(([, v]) => v !== 0));
  const partida = e.escala === 'horas' ? e.partida ?? 'cronica' : undefined;
  const { valores } = simular(modelo, activas, e.escala, { momento: e.momento, variantes: e.variantes, ...(partida ? { partida } : {}) });
  const claves = clavesAutomaticas(valores, opciones.grupos);
  // La pista no nombra los valores que se llaman como una causa (evitaEnPista), y
  // usa el nombre completo («Actividad mineralocorticoide», no «Act. mineralocort.»).
  const dos = valoresPista(valores, opciones.grupos, opciones.evita).map((id) => `«${opciones.nombre(id)}»`);
  return {
    id: 0,
    nivel: Object.keys(e.farmacos).length ? 'farmaco' : causasActivas(e).length > 1 ? 'dos' : 'una',
    causas: e.causas,
    farmacos: e.farmacos,
    variantes: e.variantes,
    enunciado: e.pregunta,
    pistas: dos.length ? [`Fíjate en ${enumerar(dos)}: ${dos.length > 1 ? 'son los valores que más se mueven' : 'es el valor que más se mueve'}.`] : [],
    delata: [],
    claves,
    profesor: { explicacion, ejercicio: e.ejercicio, momento: e.momento, escala: e.escala, ...(partida ? { partida } : {}) },
  };
}
