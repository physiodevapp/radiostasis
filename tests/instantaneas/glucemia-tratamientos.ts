import { simular } from '../../src/motor/motor';
import type { Escala, Estado, Partida } from '../../src/motor/tipos';
import { glucemia } from '../../src/temas/glucemia';

/**
 * Fase G6c: instantánea numérica de los casos 16–44 de la glucemia (los
 * tratamientos), guardada el 28 nov 2026 al acabar la G6c, antes del ejercicio
 * (G7). Cada caso se simula en cada una de sus expectativas y, además, en las
 * cuatro escalas («horas» con las dos partidas). Se regenera con `npm run
 * instantanea -- glucemia-tratamientos`, solo con el visto bueno de Edu.
 */
export interface SimulacionGT {
  id: string;
  valores: Estado;
  base?: Estado;
  iteraciones: number;
  convergido: boolean;
}

export const PRIMER_CASO = 16;
export const ULTIMO_CASO = 44;

export function simulacionesTratamientosGlucemia(): SimulacionGT[] {
  const lista: SimulacionGT[] = [];
  const una = (id: string, entradas: Record<string, number>, escala: Escala, partida?: Partida) => {
    const r = simular(glucemia, entradas, escala, { partida });
    lista.push({ id, valores: r.valores, ...(r.base ? { base: r.base } : {}), iteraciones: r.iteraciones, convergido: r.convergido });
  };
  for (const c of glucemia.casos.filter((x) => x.id >= PRIMER_CASO && x.id <= ULTIMO_CASO)) {
    const entradas = { ...c.causas, ...c.farmacos };
    c.esperado.forEach((e, i) => una(`caso ${c.id} expectativa ${i}`, { ...entradas, ...e.ajustes }, e.escala, e.partida));
    for (const escala of ['minutos', 'dias', 'estable'] as const) una(`caso ${c.id} ${escala}`, entradas, escala);
    for (const partida of ['cronica', 'aguda'] as const) una(`caso ${c.id} horas ${partida}`, entradas, 'horas', partida);
  }
  return lista;
}
