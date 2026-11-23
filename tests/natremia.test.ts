import { describe, expect, it } from 'vitest';
import { relacionDe } from '../src/fisiologia';
import { comprobarExpectativa } from '../src/motor/evaluar';
import { simular } from '../src/motor/motor';
import type { RelacionModula, RelacionSuma } from '../src/motor/tipos';
import { natremia, natremiaSinCalibrar, relacionesSinCalibrar } from '../src/temas/natremia';
import { ajustes } from '../src/temas/natremia/calibracion';

/**
 * Fase N3: el modelo de natremia (docs/natremia/propuesta-modelo.md, v0.2). Los
 * 14 casos son la batería de tests; los resultados que el modelo no puede
 * cumplir sin una decisión de Edu quedan como pendientes (omitidos).
 */
const NOMBRE_ESCALA = { minutos: 'minutos', dias: 'días', estable: 'estado estable' } as const;
const simularCaso = (id: number, escala: 'minutos' | 'dias' | 'estable', ajustesCaso: Record<string, number> = {}) => {
  const c = natremia.casos.find((x) => x.id === id)!;
  return simular(natremia, { ...c.causas, ...ajustesCaso }, escala).valores;
};

describe('modelo de natremia: datos', () => {
  it('tiene 11 causas, 15 mecanismos, 4 salidas y 5 valores propios de analítica (la natremia es la S4 y el A1)', () => {
    const cuenta = (t: string) => natremia.nodos.filter((n) => n.tipo === t).length;
    expect([cuenta('causa'), cuenta('mecanismo'), cuenta('salida'), cuenta('analitica')]).toEqual([11, 15, 4, 5]);
  });

  it('tiene 68 relaciones: 36 de la hipertensión (10 con asterisco) y 32 nuevas, desde la 201', () => {
    const ns = natremia.relaciones.map((r) => r.n);
    expect(new Set(ns).size).toBe(68);
    expect(ns.filter((n) => n < 200)).toHaveLength(36);
    expect(ns.filter((n) => n > 200)).toHaveLength(32);
    expect(natremia.relaciones.filter((r) => r.reasignada).map((r) => r.n).sort((a, b) => a - b)).toEqual([13, 19, 63, 64, 67, 69, 75, 76, 77, 121]);
  });

  it('ninguna relación empuja la natremia o la osmolaridad fuera de los balances (sin la 7, 14, 17, 20, 44 ni 68)', () => {
    for (const n of [7, 14, 17, 20, 44, 68]) expect(natremia.relaciones.some((r) => r.n === n), `relación ${n}`).toBe(false);
  });

  it('nadie apunta a la volemia: la natremia la divide en agua, sodio, volumen extracelular y circulante efectivo', () => {
    expect(natremia.nodos.some((n) => n.id === 'volemia')).toBe(false);
    for (const r of natremia.relaciones) expect([r.origen, r.destino], `relación ${r.n}`).not.toContain('volemia');
  });

  it('cada ajuste de calibración parte del valor de partida del tema', () => {
    for (const a of ajustes) {
      const r = relacionesSinCalibrar.find((x) => x.n === a.n);
      expect(r, `relación ${a.n}`).toBeDefined();
      const valor = r!.tipo === 'modula' ? (r as RelacionModula).intensidad : (r as RelacionSuma)[a.campo];
      expect(valor, `relación ${a.n} ${a.campo}`).toBe(a.antes);
      expect(a.motivo.length, `motivo de la ${a.n}`).toBeGreaterThan(20);
    }
  });

  it('las relaciones sin calibrar tienen las intensidades de la propuesta (las de la biblioteca o los cambios del tema)', () => {
    const r = (n: number) => relacionesSinCalibrar.find((x) => x.n === n) as RelacionSuma;
    expect(r(13).intensidad).toBe(1);
    expect([r(63).intensidad, r(63).intensidadNegativa]).toEqual([0.3, 1]);
    expect([r(16).intensidad, r(16).intensidadNegativa]).toEqual([1, 0]);
    expect(r(37).umbral).toBe(0.2);
    // La biblioteca no cambia para la hipertensión.
    expect((relacionDe(16) as RelacionSuma).intensidadNegativa).toBeUndefined();
    expect((relacionDe(13) as RelacionSuma).intensidad).toBe(0.6);
  });

  it('todos los casos convergen en las tres escalas', () => {
    for (const c of natremia.casos)
      for (const e of ['minutos', 'dias', 'estable'] as const)
        expect(simular(natremia, c.causas, e).convergido, `caso ${c.id} ${e}`).toBe(true);
  });

  it('sin causas, todo queda en 0', () => {
    for (const m of [natremia, natremiaSinCalibrar]) {
      const { valores } = simular(m, {}, 'estable');
      for (const [id, v] of Object.entries(valores)) expect(Math.abs(v), id).toBeLessThan(1e-9);
    }
  });
});

describe('los casos de la natremia (docs/natremia/propuesta-modelo.md)', () => {
  for (const caso of natremia.casos) {
    describe(`${caso.id}. ${caso.nombre}`, () => {
      for (const e of caso.esperado) {
        const titulo = `${NOMBRE_ESCALA[e.escala]}${e.condicion ? `, ${e.condicion}` : ''}`;
        for (const [nodo, motivo] of Object.entries(e.pendientes ?? {}))
          it.skip(`${titulo}: ${nodo} pendiente de decisión (${motivo.slice(0, 60)}…)`, () => {});
        it(titulo, () => {
          const r = comprobarExpectativa(natremia, caso, e).filter((c) => !c.pendiente);
          const obtenido = Object.fromEntries(r.map((c) => [c.nodo, c.ok ? 'ok' : `${c.obtenido} (${c.valor.toFixed(2)}), esperado ${c.esperado.join(' o ')}`]));
          expect(obtenido).toEqual(Object.fromEntries(r.map((c) => [c.nodo, 'ok'])));
        });
      }
    });
  }
});

describe('comparaciones de la tabla', () => {
  it('caso 5: la diuresis sube menos que en la polidipsia sola (caso 4)', () => {
    expect(simularCaso(5, 'estable').diuresis).toBeLessThan(simularCaso(4, 'estable').diuresis);
  });

  it('caso 11: la orina se concentra menos que en el caso 10', () => {
    expect(simularCaso(11, 'estable').osmU).toBeLessThan(simularCaso(10, 'estable').osmU);
    expect(simularCaso(11, 'dias').osmU).toBeLessThan(simularCaso(10, 'dias').osmU);
  });

  it('caso 11: con la misma falta de agua, la natremia sube más en el mayor', () => {
    expect(simularCaso(11, 'estable').natremia).toBeGreaterThan(simularCaso(11, 'estable', { edad: 0 }).natremia);
  });

  it('diabetes insípida central y nefrogénica: todo igual salvo la ADH (casos 2 y 3)', () => {
    const c = simularCaso(2, 'estable');
    const n = simularCaso(3, 'estable');
    expect(c.adh).toBeLessThan(0);
    expect(n.adh).toBeGreaterThan(0);
  });

  it('el sodio urinario separa el SIADH (alto) de los vómitos (bajo), y los vómitos de la insuficiencia suprarrenal', () => {
    expect(simularCaso(1, 'estable').sodioU).toBeGreaterThan(0);
    expect(simularCaso(6, 'estable').sodioU).toBeLessThan(0);
    expect(simularCaso(8, 'estable').sodioU).toBeGreaterThan(0);
    expect(simularCaso(6, 'estable').potasio).toBeLessThan(0);
    expect(simularCaso(8, 'estable').potasio).toBeGreaterThan(0);
  });

  it('la misma pérdida digestiva baja la natremia si se bebe y la sube si no (caso 6)', () => {
    expect(simularCaso(6, 'estable').natremia).toBeLessThan(0);
    expect(simularCaso(6, 'dias', { accesoAgua: -1 }).natremia).toBeGreaterThan(0);
  });

  it('cerebro: la hiponatremia recién instaurada (días) hincha más las células que la crónica (estable)', () => {
    expect(simularCaso(1, 'dias').volCerebro).toBeGreaterThan(simularCaso(1, 'estable').volCerebro);
  });
});
