import { describe, expect, it } from 'vitest';
import { relacionDe } from '../src/fisiologia';
import { comprobarExpectativa } from '../src/motor/evaluar';
import { flecha, simular } from '../src/motor/motor';
import type { RelacionModula, RelacionSuma } from '../src/motor/tipos';
import { natremia, natremiaSinCalibrar, relacionesSinCalibrar } from '../src/temas/natremia';
import { ajustes } from '../src/temas/natremia/calibracion';

/**
 * Fase N3: el modelo de natremia (docs/natremia/propuesta-modelo.md, v0.2). Los
 * 14 casos son la batería de tests; los resultados que el modelo no puede
 * cumplir sin una decisión de Edu quedan como pendientes (omitidos).
 */
const EXCEPCION_44 = ['adh', 'reabAgua', 'diuresis', 'osmU'];
const NOMBRE_ESCALA = { minutos: 'minutos', horas: 'horas', dias: 'días', estable: 'estado estable' } as const;
const simularCaso = (id: number, escala: 'minutos' | 'dias' | 'estable', ajustesCaso: Record<string, number> = {}) => {
  const c = natremia.casos.find((x) => x.id === id)!;
  return simular(natremia, { ...c.causas, ...ajustesCaso }, escala).valores;
};

describe('modelo de natremia: datos', () => {
  it('tiene 11 causas, 16 mecanismos (el sudor, de la N7), 4 salidas y 5 valores propios de analítica (la natremia es la S4 y el A1)', () => {
    const cuenta = (t: string) => natremia.nodos.filter((n) => n.tipo === t).length;
    expect([cuenta('causa'), cuenta('mecanismo'), cuenta('salida'), cuenta('analitica')]).toEqual([11, 16, 4, 5]);
  });

  it('sin tratamientos tiene 72 relaciones: 36 de la hipertensión (10 con asterisco) y 36 nuevas, desde la 201 (las 233–236, de la revisión de la N3)', () => {
    const ns = natremia.relaciones.filter((r) => r.n < 237 && ![82, 83, 84, 85].includes(r.n)).map((r) => r.n);
    expect(new Set(ns).size).toBe(72);
    expect(ns.filter((n) => n < 200)).toHaveLength(36);
    expect(ns.filter((n) => n > 200 && n < 237)).toHaveLength(36);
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
      const valor = r!.tipo === 'modula' ? (r as RelacionModula).intensidad : (r as RelacionSuma)[a.campo as 'intensidad' | 'intensidadNegativa'];
      expect(valor, `relación ${a.n} ${a.campo}`).toBe(a.antes);
      expect(a.motivo.length, `motivo de la ${a.n}`).toBeGreaterThan(20);
    }
  });

  it('las relaciones sin calibrar tienen las intensidades de la propuesta (las de la biblioteca o los cambios del tema)', () => {
    const r = (n: number) => relacionesSinCalibrar.find((x) => x.n === n) as RelacionSuma;
    expect(r(13).intensidad).toBe(1);
    expect([r(63).intensidad, r(63).intensidadNegativa]).toEqual([0.3, 1]);
    expect([r(16).intensidad, r(16).intensidadNegativa]).toEqual([1, 0]);
    // D6: la 8 solo por encima de 0; por debajo, la 235 («8b»), que modula la 236.
    expect([r(8).intensidad, r(8).intensidadNegativa]).toEqual([1, 0]);
    expect([r(235).intensidad, r(235).intensidadNegativa]).toEqual([0, 1]);
    expect((relacionDe(8) as RelacionSuma).intensidadNegativa).toBeUndefined();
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

  it('«días» apenas cambia con medio paso de integración, y el estado estable no cambia', () => {
    // En «días» el número de pasos es horizonte / paso y los nodos rápidos se
    // relajan una vez por paso: el resultado depende algo del paso (D11 de la
    // revisión de la N3). Con 0,005 frente a 0,0025 la diferencia máxima es 0,06 (renina del caso 11).
    const p = natremia.parametros;
    const medio = { ...natremia, parametros: { ...p, paso: p.paso / 2, maxIteraciones: p.maxIteraciones * 2 } };
    for (const c of natremia.casos)
      for (const e of c.esperado) {
        const causas = { ...c.causas, ...c.farmacos, ...c.ejercicio, ...e.ajustes };
        const a = simular(natremia, causas, e.escala, { partida: e.partida }).valores;
        const b = simular(medio, causas, e.escala, { partida: e.partida }).valores;
        // K9 (docs/natremia/revision-n7b-fable.md): 0,1 también en «horas», con una
        // excepción por nombre: el caso 44 (hiponatremia del ejercicio con salino 0,9 %)
        // mueve la ADH, la reabsorción de agua, la diuresis y la osmolaridad urinaria
        // hasta 0,15 con medio paso, sin que sus celdas cambien de flecha
        // (tests/natremia-ejercicio.test.ts lo vigila en los casos 37–48).
        const excepcion = (id: string) => c.id === 44 && e.escala === 'horas' && EXCEPCION_44.includes(id);
        const tolerancia = (id: string) => (e.escala === 'estable' ? 1e-4 : excepcion(id) ? 0.15 : 0.1);
        for (const id of Object.keys(a)) expect(Math.abs(a[id] - b[id]), `caso ${c.id} ${e.escala} ${id}`).toBeLessThan(tolerancia(id));
      }
   }, 30000); // 36 casos con dos pasos: más de 5 s en un equipo lento.

  it('sin glucosa, la natremia y la osmolaridad tienen la misma flecha (D9 de la revisión de la N3)', () => {
    // Sin glucosa la osmolaridad efectiva solo sigue a la natremia (210): un
    // alumno no debe ver «sodio algo bajo» y «osmolaridad muy baja» a la vez.
    for (const c of natremia.casos) {
      const variantes = [
        ...(['minutos', 'dias', 'estable'] as const).map((escala) => ({ escala, ajustes: {} as Record<string, number>, titulo: escala as string })),
        ...c.esperado.filter((e) => e.ajustes).map((e) => ({ escala: e.escala, ajustes: e.ajustes!, titulo: `${e.escala}, ${e.condicion}` })),
      ];
      for (const { escala, ajustes: a, titulo } of variantes) {
        const causas = { ...c.causas, ...a };
        if ((causas.hiperglucemia ?? 0) !== 0) continue;
        const v = simular(natremia, causas, escala).valores;
        expect(flecha(v.osmP), `caso ${c.id} ${titulo}: natremia ${v.natremia.toFixed(2)}, osmolaridad ${v.osmP.toFixed(2)}`).toBe(flecha(v.natremia));
      }
    }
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
        const titulo = `${NOMBRE_ESCALA[e.escala]}${e.partida ? ` (partida ${e.partida})` : ''}${e.condicion ? `, ${e.condicion}` : ''}`;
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

  it('con la misma falta de agua, el mayor tiene menos sed que el joven (233, PMID 1858944)', () => {
    for (const e of ['dias', 'estable'] as const) {
      const mayor = simular(natremia, { accesoAgua: -1, edad: 1 }, e).valores;
      const joven = simular(natremia, { accesoAgua: -1 }, e).valores;
      expect(mayor.sed, e).toBeLessThan(joven.sed);
      // Y no porque esté menos deshidratado: su osmolaridad es igual o más alta.
      expect(mayor.osmP, e).toBeGreaterThanOrEqual(joven.osmP - 1e-3);
    }
  });

  it('caso 12: la sal da sed, como dice su nota («da sed, se bebe»; D14 de la revisión de la N3)', () => {
    expect(simularCaso(12, 'estable').sed).toBeGreaterThan(0.15);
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
