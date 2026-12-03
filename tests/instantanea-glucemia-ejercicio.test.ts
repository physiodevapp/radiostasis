import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { simulacionesEjercicioGlucemia, type SimulacionGE } from './instantaneas/glucemia-ejercicio';

/**
 * Fase G7c: los casos 45–60 de la glucemia (el ejercicio) no cambian de valor.
 * tests/instantaneas/glucemia-ejercicio.json se generó el 3 dic 2026 al acabar la
 * G7c. Cada valor de los nodos que ya existían tiene que coincidir (diferencia
 * máxima 1e-12); los nodos nuevos valen 0. No se regenera (`npm run instantanea
 * -- glucemia-ejercicio`) sin el visto bueno de Edu.
 */
const guardada: SimulacionGE[] = JSON.parse(readFileSync(new URL('./instantaneas/glucemia-ejercicio.json', import.meta.url), 'utf8'));
const TOLERANCIA = 1e-12;

describe('instantánea numérica de los casos 45–60 de la glucemia', () => {
  const actuales = simulacionesEjercicioGlucemia();

  it('se simulan las mismas situaciones', () => expect(actuales.map((s) => s.id)).toEqual(guardada.map((s) => s.id)));

  it('cada valor coincide, también el reposo, el estado «sin la sesión», las iteraciones y la convergencia', () => {
    guardada.forEach((g, i) => {
      const a = actuales[i];
      expect(a.iteraciones, g.id).toBe(g.iteraciones);
      expect(a.convergido, g.id).toBe(g.convergido);
      for (const [clave, viejo, nuevo] of [['valores', g.valores, a.valores], ['base', g.base, a.base], ['sinSesion', g.sinSesion, a.sinSesion]] as const) {
        if (!viejo) {
          expect(nuevo, `${g.id} ${clave}`).toBeUndefined();
          continue;
        }
        for (const [id, v] of Object.entries(viejo)) expect(Math.abs(v - nuevo![id]), `${g.id} ${clave} ${id}`).toBeLessThanOrEqual(TOLERANCIA);
        for (const id of Object.keys(nuevo!)) if (!(id in viejo)) expect(nuevo![id], `${g.id} ${clave} ${id} (nodo nuevo)`).toBe(0);
      }
    });
  });
});
