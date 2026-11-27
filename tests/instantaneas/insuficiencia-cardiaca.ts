import { simular } from '../../src/motor/motor';
import type { Escala, Estado } from '../../src/motor/tipos';
import { insuficienciaCardiaca } from '../../src/temas/insuficiencia-cardiaca';

/**
 * Fase IC6b: instantánea numérica de los casos 1–15 de la insuficiencia
 * cardíaca, guardada el 27 nov 2026 antes de añadir los tratamientos
 * (relaciones 350–369). Requisito duro de la IC6: los casos 1–15 no cambian de
 * valor. Cada caso se simula en cada una de sus expectativas y, además, en las
 * tres escalas de siempre. Se regenera con `npm run instantanea --
 * insuficiencia-cardiaca`, solo con el visto bueno de Edu.
 */
export interface SimulacionIC {
  id: string;
  valores: Estado;
  iteraciones: number;
  convergido: boolean;
}

/** Casos de la insuficiencia cardíaca anteriores a la IC6. */
export const ULTIMO_CASO_ANTERIOR = 15;

export function simulacionesInsuficienciaCardiaca(): SimulacionIC[] {
  const lista: SimulacionIC[] = [];
  const una = (id: string, entradas: Record<string, number>, escala: Escala) => {
    const r = simular(insuficienciaCardiaca, entradas, escala);
    lista.push({ id, valores: r.valores, iteraciones: r.iteraciones, convergido: r.convergido });
  };
  for (const c of insuficienciaCardiaca.casos.filter((x) => x.id <= ULTIMO_CASO_ANTERIOR)) {
    const entradas = { ...c.causas, ...c.farmacos };
    c.esperado.forEach((e, i) => una(`caso ${c.id} expectativa ${i}`, { ...entradas, ...e.ajustes }, e.escala));
    for (const escala of ['minutos', 'dias', 'estable'] as const) una(`caso ${c.id} ${escala}`, entradas, escala);
  }
  return lista;
}
