import { simular } from '../../src/motor/motor';
import type { Escala, Estado } from '../../src/motor/tipos';
import { glucemia } from '../../src/temas/glucemia';

/**
 * Fase G3: instantánea numérica de los casos 1–15 de la glucemia, guardada el
 * 28 nov 2026 al acabar la calibración y regenerada en la G3c (revisión de la
 * calibración, G6–G12, G15 y G18). Los tratamientos (G6) y el ejercicio
 * (G7) no deben cambiar estos valores. Cada caso se simula en cada una de sus
 * expectativas y, además, en las tres escalas de siempre. Se regenera con
 * `npm run instantanea -- glucemia`, solo con el visto bueno de Edu.
 */
export interface SimulacionGlucemia {
  id: string;
  valores: Estado;
  iteraciones: number;
  convergido: boolean;
}

/** Casos de la glucemia de la G2–G3. */
export const ULTIMO_CASO_ANTERIOR = 15;

export function simulacionesGlucemia(): SimulacionGlucemia[] {
  const lista: SimulacionGlucemia[] = [];
  const una = (id: string, entradas: Record<string, number>, escala: Escala) => {
    const r = simular(glucemia, entradas, escala);
    lista.push({ id, valores: r.valores, iteraciones: r.iteraciones, convergido: r.convergido });
  };
  for (const c of glucemia.casos.filter((x) => x.id <= ULTIMO_CASO_ANTERIOR)) {
    const entradas = { ...c.causas, ...c.farmacos, ...c.ejercicio };
    c.esperado.forEach((e, i) => una(`caso ${c.id} expectativa ${i}`, { ...entradas, ...e.ajustes }, e.escala));
    for (const escala of ['minutos', 'dias', 'estable'] as const) una(`caso ${c.id} ${escala}`, entradas, escala);
  }
  return lista;
}
