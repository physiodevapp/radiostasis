import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { simulacionesNatremia, type SimulacionNatremia } from './instantaneas/natremia';

/**
 * Fase N7b (requisito duro de la N7): los casos 1–36 de la natremia no cambian
 * de valor al añadir el ejercicio. tests/instantaneas/natremia.json se generó
 * el 26 nov 2026 con el código de la N6, antes de las relaciones 251–260. Cada
 * valor de los nodos que ya existían tiene que coincidir (diferencia máxima
 * 1e-12); los nodos nuevos (ejercicio y sudor) valen 0.
 */
const guardada: SimulacionNatremia[] = JSON.parse(readFileSync(new URL('./instantaneas/natremia.json', import.meta.url), 'utf8'));
const TOLERANCIA = 1e-12;

describe('instantánea numérica de los casos 1–36 de la natremia', () => {
  const actuales = simulacionesNatremia();

  it('se simulan las mismas situaciones', () => {
    expect(actuales.map((s) => s.id)).toEqual(guardada.map((s) => s.id));
  });

  it('cada valor coincide, también la partida, las iteraciones y la convergencia', () => {
    let peor = 0;
    guardada.forEach((g, i) => {
      const a = actuales[i];
      expect(a.iteraciones, g.id).toBe(g.iteraciones);
      expect(a.convergido, g.id).toBe(g.convergido);
      for (const [clave, viejo, nuevo] of [['valores', g.valores, a.valores], ['base', g.base, a.base]] as const) {
        if (!viejo) {
          expect(nuevo, `${g.id} ${clave}`).toBeUndefined();
          continue;
        }
        for (const [id, v] of Object.entries(viejo)) {
          const d = Math.abs(v - nuevo![id]);
          peor = Math.max(peor, d);
          expect(d, `${g.id} ${clave} ${id}`).toBeLessThanOrEqual(TOLERANCIA);
        }
        for (const id of Object.keys(nuevo!)) if (!(id in viejo)) expect(nuevo![id], `${g.id} ${clave} ${id} (nodo nuevo)`).toBe(0);
      }
    });
    expect(peor).toBeLessThanOrEqual(TOLERANCIA);
  });
});
