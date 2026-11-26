import { simular } from '../../src/motor/motor';
import type { Escala, Estado, Partida } from '../../src/motor/tipos';
import { natremia } from '../../src/temas/natremia';

/**
 * Fase N7b: instantánea numérica de los casos 1–36 de la natremia, guardada
 * antes de añadir el ejercicio (relaciones 251–260). Requisito duro de la N7:
 * los casos 1–36 no cambian de valor. Cada caso se simula en cada una de sus
 * expectativas y, además, en las cuatro escalas (las «horas» con las dos
 * partidas). Se regenera con `npm run instantanea -- natremia`, solo con el
 * visto bueno de Edu.
 */
export interface SimulacionNatremia {
  id: string;
  valores: Estado;
  base?: Estado;
  iteraciones: number;
  convergido: boolean;
}

/** Casos de la natremia anteriores a la N7. */
export const ULTIMO_CASO_ANTERIOR = 36;

export function simulacionesNatremia(): SimulacionNatremia[] {
  const lista: SimulacionNatremia[] = [];
  const una = (id: string, entradas: Record<string, number>, escala: Escala, partida?: Partida) => {
    const r = simular(natremia, entradas, escala, { partida });
    lista.push({ id, valores: r.valores, ...(r.base ? { base: r.base } : {}), iteraciones: r.iteraciones, convergido: r.convergido });
  };
  for (const c of natremia.casos.filter((x) => x.id <= ULTIMO_CASO_ANTERIOR)) {
    const entradas = { ...c.causas, ...c.farmacos };
    c.esperado.forEach((e, i) => una(`caso ${c.id} expectativa ${i}`, { ...entradas, ...e.ajustes }, e.escala, e.partida));
    for (const escala of ['minutos', 'dias', 'estable'] as const) una(`caso ${c.id} ${escala}`, entradas, escala);
    for (const partida of ['cronica', 'aguda'] as const) una(`caso ${c.id} horas ${partida}`, entradas, 'horas', partida);
  }
  return lista;
}
