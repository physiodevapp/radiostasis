import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { simulacionesTratamientosIC, type SimulacionICT } from './instantaneas/insuficiencia-cardiaca-tratamientos';
import { NODOS_SIN_VUELTA } from './instantaneas/insuficiencia-cardiaca';

/**
 * Fase IC7b (requisito duro de la IC7): los casos 16–40 de la insuficiencia
 * cardíaca no cambian de valor al añadir el ejercicio.
 * tests/instantaneas/insuficiencia-cardiaca-tratamientos.json se generó el 27
 * nov 2026 con el código de la IC6b, antes del cambio de motor D1 y de las
 * relaciones 370–388. Cada valor de los nodos que ya existían tiene que
 * coincidir (diferencia máxima 1e-12); los nodos nuevos valen 0, salvo el
 * músculo y la capacidad (`NODOS_SIN_VUELTA`), que son de estado estable y no
 * vuelven al resto del modelo fuera de la sesión.
 */
const guardada: SimulacionICT[] = JSON.parse(readFileSync(new URL('./instantaneas/insuficiencia-cardiaca-tratamientos.json', import.meta.url), 'utf8'));
const TOLERANCIA = 1e-12;

describe('instantánea numérica de los casos 16–40 de la insuficiencia cardíaca', () => {
  const actuales = simulacionesTratamientosIC();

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
        for (const id of Object.keys(nuevo!)) if (!(id in viejo) && !NODOS_SIN_VUELTA.includes(id)) expect(nuevo![id], `${g.id} ${clave} ${id} (nodo nuevo)`).toBe(0);
      }
    });
    expect(peor).toBeLessThanOrEqual(TOLERANCIA);
  });
});
