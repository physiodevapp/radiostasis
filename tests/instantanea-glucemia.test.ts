import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { simulacionesGlucemia, type SimulacionGlucemia } from './instantaneas/glucemia';

/**
 * Fase G3: los casos 1–15 de la glucemia no cambian de valor al añadir los
 * tratamientos (G6) ni el ejercicio (G7). tests/instantaneas/glucemia.json se
 * generó el 28 nov 2026 al acabar la calibración de la G3 y se regeneró el mismo
 * día en la G3c, con el visto bueno de Edu, por G6–G12, G15 y G18 de la revisión
 * de la calibración (docs/glucemia/revision-g3-fable.md). Cada valor de los
 * nodos que ya existían tiene que coincidir (diferencia máxima 1e-12); los
 * nodos nuevos valen 0. No se regenera (`npm run instantanea -- glucemia`) sin
 * el visto bueno de Edu.
 */
const guardada: SimulacionGlucemia[] = JSON.parse(readFileSync(new URL('./instantaneas/glucemia.json', import.meta.url), 'utf8'));
const TOLERANCIA = 1e-12;

describe('instantánea numérica de los casos 1–15 de la glucemia', () => {
  const actuales = simulacionesGlucemia();

  it('se simulan las mismas situaciones', () => {
    expect(actuales.map((s) => s.id)).toEqual(guardada.map((s) => s.id));
  });

  it('cada valor coincide, también las iteraciones y la convergencia', () => {
    let peor = 0;
    guardada.forEach((g, i) => {
      const a = actuales[i];
      expect(a.iteraciones, g.id).toBe(g.iteraciones);
      expect(a.convergido, g.id).toBe(g.convergido);
      for (const [id, v] of Object.entries(g.valores)) {
        const d = Math.abs(v - a.valores[id]);
        peor = Math.max(peor, d);
        expect(d, `${g.id} ${id}`).toBeLessThanOrEqual(TOLERANCIA);
      }
      for (const id of Object.keys(a.valores)) if (!(id in g.valores)) expect(a.valores[id], `${g.id} ${id} (nodo nuevo)`).toBe(0);
    });
    expect(peor).toBeLessThanOrEqual(TOLERANCIA);
  });
});
