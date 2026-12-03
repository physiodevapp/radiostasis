import { simular } from '../../src/motor/motor';
import type { Estado } from '../../src/motor/tipos';
import { glucemia } from '../../src/temas/glucemia';

/**
 * Fase G7c: instantánea numérica de los casos 45–60 de la glucemia (el
 * ejercicio), guardada el 3 dic 2026 al acabar la G7c. Cada caso se simula en
 * cada una de sus expectativas y, además, en estado estable, «Durante» y «Al
 * terminar» (con el reposo y el estado «sin la sesión»). Se regenera con `npm
 * run instantanea -- glucemia-ejercicio`, solo con el visto bueno de Edu.
 */
export interface SimulacionGE {
  id: string;
  valores: Estado;
  base?: Estado;
  sinSesion?: Estado;
  iteraciones: number;
  convergido: boolean;
}

export const PRIMER_CASO = 45;
export const ULTIMO_CASO = 60;

export function simulacionesEjercicioGlucemia(): SimulacionGE[] {
  const lista: SimulacionGE[] = [];
  const una = (id: string, entradas: Record<string, number>, momento?: 'durante' | 'despues') => {
    const r = simular(glucemia, entradas, 'estable', { momento });
    lista.push({ id, valores: r.valores, ...(r.base ? { base: r.base } : {}), ...(r.sinSesion ? { sinSesion: r.sinSesion } : {}), iteraciones: r.iteraciones, convergido: r.convergido });
  };
  for (const c of glucemia.casos.filter((x) => x.id >= PRIMER_CASO && x.id <= ULTIMO_CASO)) {
    const entradas = { ...c.causas, ...c.farmacos, ...c.ejercicio };
    c.esperado.forEach((e, i) => una(`caso ${c.id} expectativa ${i}`, { ...entradas, ...e.ajustes }, e.momento === 'antes' ? undefined : e.momento));
    una(`caso ${c.id} estable`, entradas);
    for (const momento of ['durante', 'despues'] as const) una(`caso ${c.id} ${momento}`, entradas, momento);
  }
  return lista;
}
