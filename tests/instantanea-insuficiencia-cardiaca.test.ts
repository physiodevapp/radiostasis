import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { NODOS_SIN_VUELTA, simulacionesInsuficienciaCardiaca, type SimulacionIC } from './instantaneas/insuficiencia-cardiaca';

/**
 * Fase IC6b (requisito duro de la IC6): los casos 1–15 de la insuficiencia
 * cardíaca no cambian de valor al añadir los tratamientos.
 * tests/instantaneas/insuficiencia-cardiaca.json se generó el 27 nov 2026 con el
 * código de la IC5b, antes de las relaciones 350–369. Cada valor de los nodos
 * que ya existían tiene que coincidir (diferencia máxima 1e-12); los nodos
 * nuevos (los tratamientos) valen 0; desde la IC7b, salvo el músculo y la
 * capacidad (`NODOS_SIN_VUELTA`), que no vuelven al resto del modelo.
 */
const guardada: SimulacionIC[] = JSON.parse(readFileSync(new URL('./instantaneas/insuficiencia-cardiaca.json', import.meta.url), 'utf8'));
const TOLERANCIA = 1e-12;

describe('instantánea numérica de los casos 1–15 de la insuficiencia cardíaca', () => {
  const actuales = simulacionesInsuficienciaCardiaca();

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
      for (const id of Object.keys(a.valores)) if (!(id in g.valores) && !NODOS_SIN_VUELTA.includes(id)) expect(a.valores[id], `${g.id} ${id} (nodo nuevo)`).toBe(0);
    });
    expect(peor).toBeLessThanOrEqual(TOLERANCIA);
  });
});
