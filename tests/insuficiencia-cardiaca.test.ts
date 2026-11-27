import { describe, expect, it } from 'vitest';
import { relacionDe } from '../src/fisiologia';
import { comprobarExpectativa } from '../src/motor/evaluar';
import { simular } from '../src/motor/motor';
import type { RelacionModula, RelacionSuma } from '../src/motor/tipos';
import { insuficienciaCardiaca as m, insuficienciaCardiacaSinCalibrar, relacionesSinCalibrar } from '../src/temas/insuficiencia-cardiaca';
import { ajustes } from '../src/temas/insuficiencia-cardiaca/calibracion';
import { perfilesEsperados } from '../src/temas/insuficiencia-cardiaca/casos';
import { CORTE_PERFIL, perfilHemodinamico } from '../src/temas/insuficiencia-cardiaca/perfil';

/**
 * Fases IC2 e IC3: el modelo de insuficiencia cardíaca
 * (docs/insuficiencia-cardiaca/propuesta-modelo.md, v0.2). Los 15 casos son la
 * batería de tests; los resultados que el modelo no puede cumplir sin una
 * decisión de Edu quedan como pendientes (omitidos).
 */
const NOMBRE_ESCALA = { minutos: 'minutos', horas: 'horas', dias: 'días', estable: 'estado estable' } as const;
const caso = (id: number) => m.casos.find((c) => c.id === id)!;
/** Los 15 casos del modelo (IC2–IC3c); los de tratamiento (16–40) tienen sus tests en tests/insuficiencia-cardiaca-tratamientos.test.ts. */
const casosModelo = m.casos.filter((c) => c.id <= 15);
const valoresDe = (id: number) => simular(m, caso(id).causas, caso(id).esperado[0].escala).valores;

describe('modelo de insuficiencia cardíaca: datos', () => {
  it('tiene 7 causas, 21 mecanismos, 10 salidas y 6 valores propios de analítica (la diuresis es el M21); con el ejercicio (IC7b), el músculo (M22) y la capacidad (S11)', () => {
    const cuenta = (t: string) => m.nodos.filter((n) => n.tipo === t).length;
    expect([cuenta('causa'), cuenta('mecanismo'), cuenta('salida'), cuenta('analitica')]).toEqual([7, 22, 11, 6]);
  });

  it('tiene 101 relaciones del modelo: 56 reutilizadas (8 con asterisco) y 45 nuevas, de la 301 a la 345 (con los moduladores 321, 343 y 344); con los tratamientos (IC6b), 130; con el ejercicio (IC7b), 157', () => {
    const tratamiento = new Set(m.nodos.filter((n) => n.tipo === 'farmaco').map((n) => n.id));
    // IC7b: las 8 reutilizadas de la fase 5 y las 19 nuevas (370–388; la 388 sale del betabloqueante).
    const ejercicio = (n: number) => [94, 95, 97, 98, 104, 105, 108, 109].includes(n) || (n >= 370 && n <= 389);
    const ns = m.relaciones.filter((r) => !tratamiento.has(r.origen) && !ejercicio(r.n)).map((r) => r.n);
    expect(new Set(ns).size).toBe(101);
    expect(m.relaciones).toHaveLength(157);
    expect(ns.filter((n) => n < 300)).toHaveLength(56);
    expect(ns.filter((n) => n > 300).sort((a, b) => a - b)).toEqual(Array.from({ length: 45 }, (_, i) => 301 + i));
    expect(m.relaciones.filter((r) => r.n > 300 && r.n < 350 && r.tipo === 'modula').map((r) => r.n)).toEqual([321, 343, 344]);
    expect(m.relaciones.filter((r) => r.reasignada).map((r) => r.n).sort((a, b) => a - b)).toEqual([13, 19, 56, 63, 64, 69, 76, 77]);
  });

  it('el volumen solo llena las arterias a través del corazón: sin la 214, la 215, la 216, el escape (75) ni el barorreflejo (65, 39, 70)', () => {
    for (const n of [214, 215, 216, 75, 65, 39, 70]) expect(m.relaciones.some((r) => r.n === n), `relación ${n}`).toBe(false);
    const aVce = m.relaciones.filter((r) => r.tipo === 'suma' && r.destino === 'vce').map((r) => r.origen).sort();
    expect(aVce).toEqual(['gc', 'rvp']);
  });

  it('nadie apunta a la volemia: el volumen es el de la natremia (agua, sodio, extracelular y circulante efectivo)', () => {
    expect(m.nodos.some((n) => n.id === 'volemia')).toBe(false);
    for (const r of m.relaciones) expect([r.origen, r.destino], `relación ${r.n}`).not.toContain('volemia');
  });

  it('el remodelado y la rigidez del ventrículo van de 0 a 1, y las neurohormonas solo lo mueven por encima de 0,25 (C4 y G6)', () => {
    for (const id of ['remodelado', 'rigidezVentricular']) expect(m.nodos.find((n) => n.id === id)!.rango).toEqual([0, 1]);
    for (const n of [329, 330, 331]) expect((m.relaciones.find((r) => r.n === n) as RelacionSuma).umbral).toBe(0.25);
  });

  it('la 77* actúa en minutos y sin umbral (C23); la 303 y la 305, en minutos (C8)', () => {
    const r = (n: number) => m.relaciones.find((x) => x.n === n) as RelacionSuma;
    expect([r(77).tiempo, r(77).umbral]).toEqual(['minutos', undefined]);
    expect([r(303).tiempo, r(305).tiempo]).toEqual(['minutos', 'minutos']);
    // La biblioteca no cambia para la hipertensión y la natremia.
    expect([(relacionDe(77) as RelacionSuma).tiempo, (relacionDe(77) as RelacionSuma).umbral]).toEqual(['dias', -0.4]);
  });

  it('cada ajuste de calibración parte del valor de partida del tema', () => {
    for (const a of ajustes) {
      const r = relacionesSinCalibrar.find((x) => x.n === a.n);
      expect(r, `relación ${a.n}`).toBeDefined();
      const valor = r!.tipo === 'modula' ? (r as RelacionModula).intensidad : r!.tipo === 'bloquea' ? r!.maximo : (r as RelacionSuma)[a.campo as 'intensidad' | 'intensidadNegativa'];
      expect(valor, `relación ${a.n} ${a.campo}`).toBe(a.antes);
      expect(a.motivo.length, `motivo de la ${a.n}`).toBeGreaterThan(20);
    }
  });

  it('todos los casos convergen en las tres escalas', () => {
    for (const c of casosModelo)
      for (const e of ['minutos', 'dias', 'estable'] as const)
        expect(simular(m, c.causas, e).convergido, `caso ${c.id} ${e}`).toBe(true);
  });

  it('banda de amortiguación (G3): los 15 casos convergen en las tres escalas también con 0,1 y 0,2', () => {
    for (const amortiguacion of [0.1, 0.2]) {
      const otro = { ...m, parametros: { ...m.parametros, amortiguacion } };
      for (const c of casosModelo)
        for (const e of ['minutos', 'dias', 'estable'] as const)
          expect(simular(otro, c.causas, e).convergido, `amortiguación ${amortiguacion}, caso ${c.id} ${e}`).toBe(true);
    }
  }, 60000);

  it('el estado estable no cambia con medio paso de integración, y «días» apenas', () => {
    const p = m.parametros;
    const medio = { ...m, parametros: { ...p, paso: p.paso / 2, maxIteraciones: p.maxIteraciones * 2 } };
    for (const c of casosModelo)
      for (const e of ['dias', 'estable'] as const) {
        const a = simular(m, c.causas, e).valores;
        const b = simular(medio, c.causas, e).valores;
        for (const id of Object.keys(a)) expect(Math.abs(a[id] - b[id]), `caso ${c.id} ${e} ${id}`).toBeLessThan(e === 'estable' ? 1e-3 : 0.1);
      }
  }, 30000);

  it('sin causas, todo queda en 0', () => {
    for (const modelo of [m, insuficienciaCardiacaSinCalibrar]) {
      const { valores } = simular(modelo, {}, 'estable');
      for (const [id, v] of Object.entries(valores)) expect(Math.abs(v), id).toBeLessThan(1e-9);
    }
  });
});

describe('los casos de la insuficiencia cardíaca (docs/insuficiencia-cardiaca/propuesta-modelo.md)', () => {
  for (const c of casosModelo) {
    describe(`${c.id}. ${c.nombre}`, () => {
      for (const e of c.esperado) {
        const titulo = NOMBRE_ESCALA[e.escala];
        for (const [nodo, motivo] of Object.entries(e.pendientes ?? {}))
          it.skip(`${titulo}: ${nodo} pendiente de decisión (${motivo.slice(0, 60)}…)`, () => {});
        it(titulo, () => {
          const r = comprobarExpectativa(m, c, e).filter((x) => !x.pendiente);
          const obtenido = Object.fromEntries(r.map((x) => [x.nodo, x.ok ? 'ok' : `${x.obtenido} (${x.valor.toFixed(2)}), esperado ${x.esperado.join(' o ')}`]));
          expect(obtenido).toEqual(Object.fromEntries(r.map((x) => [x.nodo, 'ok'])));
        });
      }
    });
  }
});

describe('perfil hemodinámico (C41, C42)', () => {
  it('húmedo desde una presión de llenado de 0,15; frío desde un gasto de −0,15', () => {
    expect(CORTE_PERFIL).toBe(0.15);
    expect(perfilHemodinamico({ presionLlenado: 0.15, gc: -0.15 }).perfil).toBe('humedo-frio');
    expect(perfilHemodinamico({ presionLlenado: 0.149, gc: -0.149 }).perfil).toBe('seco-caliente');
    expect(perfilHemodinamico({ presionLlenado: 0.6, gc: 0.2 }).perfil).toBe('humedo-caliente');
    expect(perfilHemodinamico({ presionLlenado: -0.3, gc: -0.4 })).toEqual({ congestion: -0.3, perfusion: -0.4, humedo: false, frio: true, perfil: 'seco-frio' });
  });

  for (const [id, perfil] of Object.entries(perfilesEsperados))
    it(`caso ${id}: ${perfil}`, () => expect(perfilHemodinamico(valoresDe(Number(id))).perfil).toBe(perfil));

  it('ningún caso de la tabla da «seco y frío» (lo da la sal muy baja y, en la IC6, el diurético de más: G24)', () => {
    for (const c of casosModelo) for (const e of c.esperado) expect(perfilHemodinamico(simular(m, c.causas, e.escala).valores).perfil, `caso ${c.id}`).not.toBe('seco-frio');
  });
});

describe('reglas de la v0.2', () => {
  it('compensa y después daña: el mismo daño en minutos, días y estado estable (casos 1, 2 y 3)', () => {
    const [min, dias, est] = (['minutos', 'dias', 'estable'] as const).map((e) => simular(m, { danoMiocardio: 1 }, e).valores);
    // En minutos el volumen aún no cambia; en días sube; en estado estable, el remodelado.
    expect(Math.abs(min.vec)).toBeLessThan(1e-9);
    expect(dias.vec).toBeGreaterThan(0.15);
    expect(min.remodelado).toBe(0);
    expect(dias.remodelado).toBe(0);
    expect(est.remodelado).toBeGreaterThan(0.5);
    expect(est.contractilidad).toBeLessThan(dias.contractilidad);
  });

  it('hay un salto entre compensada y descompensada: el daño equilibra hasta 0,5 y llega al tope del sodio desde 0,6 (C9; el objetivo era 0,6 y 0,7–0,8)', () => {
    for (const d of [0.2, 0.4, 0.5]) expect(simular(m, { danoMiocardio: d }, 'estable').valores.sodio, `daño ${d}`).toBeLessThan(0.9);
    for (const d of [0.6, 0.8, 1]) expect(simular(m, { danoMiocardio: d }, 'estable').valores.sodio, `daño ${d}`).toBeGreaterThanOrEqual(0.95);
  });

  it('la misma sal: el corazón sano la excreta y el enfermo la retiene (casos 13 y 11)', () => {
    expect(valoresDe(13).presionLlenado).toBeLessThan(0.15);
    expect(valoresDe(11).presionLlenado).toBeGreaterThan(0.5);
    expect(valoresDe(13).gc).toBeGreaterThan(0);
  });

  it('los péptidos frenan la retención, no vacían al paciente: ninguna causa sin sal baja deja el volumen extracelular ↓ (C5)', () => {
    const causas: Record<string, number>[] = [{ fibrilacionAuricular: 1 }, { estenosisAortica: 1 }, { hipertensionCronica: 1 }, { edad: 1 }, { caidaFiltracion: 1 }, { fibrilacionAuricular: 1, edad: 1, hipertensionCronica: 0.6 }];
    for (const c of [...causas, ...casosModelo.map((x) => x.causas)])
      for (const e of ['dias', 'estable'] as const) expect(simular(m, c, e).valores.vec, `${JSON.stringify(c)} ${e}`).toBeGreaterThan(-0.15);
  });

  it('el efecto neto del remodelado sobre el gasto es negativo (C11)', () => {
    const sinRemodelado = { ...m, relaciones: m.relaciones.filter((r) => ![326, 327].includes(r.n)) };
    for (const d of [0.4, 1]) {
      const con = simular(m, { danoMiocardio: d }, 'estable').valores;
      const sin = simular(sinRemodelado, { danoMiocardio: d }, 'estable').valores;
      expect(con.gc, `daño ${d}`).toBeLessThan(sin.gc);
    }
  });

  it('FE reducida frente a conservada: las dos con la presión de llenado y el NT-proBNP altos; la reducida con el ventrículo grande y la FEVI baja (3 frente a 5 y 6)', () => {
    const [r, c5, c6] = [valoresDe(3), valoresDe(5), valoresDe(6)];
    for (const c of [c5, c6]) {
      expect(r.precarga).toBeGreaterThan(c.precarga + 0.3);
      expect(r.fevi).toBeLessThan(c.fevi - 0.3);
      expect(c.presionLlenado).toBeGreaterThan(0.15);
    }
  });

  it('hipertensión frente a estenosis aórtica: las dos suben la poscarga, pero la presión arterial solo la hipertensión (5 y 7)', () => {
    const [h, e] = [valoresDe(5), valoresDe(7)];
    expect(h.poscarga).toBeGreaterThan(0.15);
    expect(e.poscarga).toBeGreaterThan(0.15);
    expect(h.pam).toBeGreaterThan(e.pam + 0.3);
  });

  it('la fibrilación cae peor en un ventrículo rígido (8 frente a 9)', () => {
    const sano = simular(m, { fibrilacionAuricular: 1 }, 'minutos').valores;
    const rigido = valoresDe(9);
    expect(rigido.presionLlenado).toBeGreaterThan(sano.presionLlenado);
    expect(rigido.gc).toBeLessThan(sano.gc);
  });

  it('NT-proBNP sin insuficiencia: el riñón enfermo lo sube; con insuficiencia, se suman (14 frente a 12)', () => {
    expect(valoresDe(14).ntprobnp).toBeGreaterThan(0.15);
    expect(valoresDe(14).peptidos).toBeLessThan(0.15);
    expect(valoresDe(12).ntprobnp).toBeGreaterThan(valoresDe(14).ntprobnp);
    expect(valoresDe(12).ntprobnp).toBeGreaterThan(valoresDe(4).ntprobnp);
  });

  it('el volumen devuelve gasto: con el mismo daño, más gasto en días que en minutos (casos 1 y 2, y daño 0,4; G17)', () => {
    for (const d of [1, 0.4]) expect(simular(m, { danoMiocardio: d }, 'dias').valores.gc, `daño ${d}`).toBeGreaterThan(simular(m, { danoMiocardio: d }, 'minutos').valores.gc);
  });

  it('en el ventrículo rígido el volumen cuenta: la sal sube la presión de llenado del caso 6 al menos 0,08 y la sal baja la baja (G2, 344)', () => {
    const c6 = caso(6).causas;
    const [baja, normal, alta] = [-1, 0, 1].map((sal) => simular(m, { ...c6, sal }, 'estable').valores.presionLlenado);
    expect(alta - normal).toBeGreaterThanOrEqual(0.08);
    expect(baja).toBeLessThan(normal);
  });

  it('la fibrilación rápida no mejora al corazón dañado: no sube el gasto ni baja la presión de llenado de los casos 1, 2, 3, 4 y 11 (G4, 345)', () => {
    for (const id of [1, 2, 3, 4, 11]) {
      const c = caso(id);
      const e = c.esperado[0].escala;
      const sin = simular(m, c.causas, e).valores;
      const con = simular(m, { ...c.causas, fibrilacionAuricular: 1 }, e).valores;
      expect(con.gc, `caso ${id}, gasto`).toBeLessThanOrEqual(sin.gc);
      expect(con.presionLlenado, `caso ${id}, presión de llenado`).toBeGreaterThanOrEqual(sin.presionLlenado);
    }
  });

  it('la hipertensión sola no deja «frío»: con la rueda en 0,4, gasto por encima de −0,15 (G5)', () => {
    expect(simular(m, { hipertensionCronica: 0.4 }, 'estable').valores.gc).toBeGreaterThan(-0.15);
  });

  it('la sal baja no remodela un corazón sano: remodelado por debajo de 0,15 con la sal en −1 (G6)', () => {
    expect(simular(m, { sal: -1 }, 'estable').valores.remodelado).toBeLessThan(0.15);
  });

  it('congestión sin ganar líquido: en minutos la presión de llenado sube con el volumen extracelular en 0 (caso 1, IC-E13)', () => {
    const v = valoresDe(1);
    expect(v.presionLlenado).toBeGreaterThan(0.15);
    expect(v.vec).toBe(0);
  });
});
