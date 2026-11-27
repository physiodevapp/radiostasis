import { simular } from '../../src/motor/motor';
import type { Escala, Estado, Partida } from '../../src/motor/tipos';
import { insuficienciaCardiaca } from '../../src/temas/insuficiencia-cardiaca';

/**
 * Fase IC7b: instantánea numérica de los casos 16–40 de la insuficiencia
 * cardíaca (los tratamientos de la IC6b), guardada el 27 nov 2026 antes de
 * tocar nada del ejercicio (cambio de motor D1 y relaciones 370–388).
 * Requisito duro de la IC7: los casos 1–40 no cambian de valor. Cada caso se
 * simula en cada una de sus expectativas y, además, en las cuatro escalas
 * («horas» con las dos partidas). Se regenera con `npm run instantanea --
 * insuficiencia-cardiaca-tratamientos`, solo con el visto bueno de Edu.
 */
export interface SimulacionICT {
  id: string;
  valores: Estado;
  base?: Estado;
  iteraciones: number;
  convergido: boolean;
}

/** Primer y último caso de la IC6. */
export const PRIMER_CASO = 16;
export const ULTIMO_CASO = 40;

export function simulacionesTratamientosIC(): SimulacionICT[] {
  const lista: SimulacionICT[] = [];
  const una = (id: string, entradas: Record<string, number>, escala: Escala, partida?: Partida) => {
    const r = simular(insuficienciaCardiaca, entradas, escala, { partida });
    lista.push({ id, valores: r.valores, ...(r.base ? { base: r.base } : {}), iteraciones: r.iteraciones, convergido: r.convergido });
  };
  for (const c of insuficienciaCardiaca.casos.filter((x) => x.id >= PRIMER_CASO && x.id <= ULTIMO_CASO)) {
    const entradas = { ...c.causas, ...c.farmacos };
    c.esperado.forEach((e, i) => una(`caso ${c.id} expectativa ${i}`, { ...entradas, ...e.ajustes }, e.escala, e.partida));
    for (const escala of ['minutos', 'dias', 'estable'] as const) una(`caso ${c.id} ${escala}`, entradas, escala);
    for (const partida of ['cronica', 'aguda'] as const) una(`caso ${c.id} horas ${partida}`, entradas, 'horas', partida);
  }
  return lista;
}
