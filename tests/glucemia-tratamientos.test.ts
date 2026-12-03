import { describe, expect, it } from 'vitest';
import { avisoCetonas, avisoHipoglucemia, enTope } from '../src/motor/avisos';
import { comprobarExpectativa } from '../src/motor/evaluar';
import { encimaDeHoras, flecha, relacionActiva, simular, tieneHoras, tratamientosSoloEnHoras } from '../src/motor/motor';
import type { Expectativa, RelacionModula, RelacionSuma } from '../src/motor/tipos';
import { biblioteca } from '../src/fisiologia';
import { glucemia as m } from '../src/temas/glucemia';
import {
  BOLO_SIN_COMER, casosTratamiento, comparaciones, DOSIS_BASAL_T1, limites, mapasTratamiento, menosQue,
} from '../src/temas/glucemia/casos-tratamiento';
import { CETONAS_ACIDOSIS, CORTE_MAPA, GLUCEMIA_CETOACIDOSIS_CLASICA, mapaGlucosaCetonas, nombreMapa } from '../src/temas/glucemia/mapa';
import { compararSituaciones, simularSituacion } from '../src/temas/insuficiencia-cardiaca/comparar';

/**
 * Fase G6c: tratamientos de la glucemia, «Horas» y avisos
 * (docs/glucemia/propuesta-g6.md, v0.2, con J1–J29 de
 * docs/glucemia/revision-g6-fable.md). Las celdas de los casos 16–44, sus
 * comparaciones y límites, los márgenes de J20, los parámetros atados, los
 * avisos y las reglas y límites de la revisión (J6, J7, S1, C40). La rejilla de
 * convergencia (J21) está en tests/glucemia-convergencia.test.ts.
 */
const TRATAMIENTOS = ['insulinaBasal', 'insulinaRapida', 'metformina', 'isglt2', 'glp1', 'sulfonilurea', 'glucagonRescate', 'glucosaOral', 'glucosaIV'];
const SOLO_HORAS = ['insulinaRapida', 'glucagonRescate', 'glucosaOral', 'glucosaIV'];
const rel = (n: number) => m.relaciones.find((r) => r.n === n)!;
const suma = (n: number) => rel(n) as RelacionSuma;
const modula = (n: number) => rel(n) as RelacionModula;
const T1 = { deficitInsulina: 1 };
const T1B = { ...T1, insulinaBasal: DOSIS_BASAL_T1 };
const T2 = { resistenciaInsulina: 1, deficitInsulina: 0.3 };
const T2_LEVE = { resistenciaInsulina: 0.5, deficitInsulina: 0.2 };
const filas = casosTratamiento.flatMap((c) => c.esperado.map((e, i) => ({ c, e, i })));
const entradas = (c: (typeof casosTratamiento)[number], e: Expectativa) => ({ ...c.causas, ...c.farmacos, ...e.ajustes });

describe('tratamientos de la glucemia: datos', () => {
  it('9 tratamientos con rueda de 0 a 1; las insulinas, «sin · dosis alta» (J9), y la glucosa oral, «sin · dos tomas (30 g)» (J13)', () => {
    const t = m.nodos.filter((n) => n.tipo === 'farmaco');
    expect(t.map((n) => n.id)).toEqual(TRATAMIENTOS);
    for (const n of t) expect(n.rango, n.id).toEqual([0, 1]);
    expect(t.find((n) => n.id === 'insulinaBasal')!.etiquetas).toEqual(['sin', 'dosis alta']);
    expect(t.find((n) => n.id === 'insulinaRapida')!.etiquetas).toEqual(['sin', 'dosis alta']);
    expect(t.find((n) => n.id === 'glucosaOral')!.etiquetas).toEqual(['sin', 'dos tomas (30 g)']);
  });

  it('el iSGLT2 es el nodo de la insuficiencia cardíaca, una sola vez en la biblioteca, sin sus relaciones 355 y 357', () => {
    expect(biblioteca.nodos.filter((n) => n.id === 'isglt2')).toHaveLength(1);
    const ns = new Set(m.relaciones.map((r) => r.n));
    for (const n of [355, 357]) expect(ns.has(n), `relación ${n}`).toBe(false);
  });

  it('los cuatro «solo en Horas» salen del dato (J1 c): todas sus sumas con `hasta: horas`, y no actúan fuera de «horas»', () => {
    expect([...tratamientosSoloEnHoras(m)].sort()).toEqual([...SOLO_HORAS].sort());
    for (const n of [451, 453, 466, 468, 469, 497, 498]) {
      for (const e of ['minutos', 'dias', 'estable'] as const) expect(relacionActiva(rel(n), e), `${n} en ${e}`).toBe(false);
      expect(relacionActiva(rel(n), 'horas'), `${n} en horas`).toBe(true);
    }
  });

  it('«Horas» (J1, J3): el tema la tiene, con los tratamientos de base en la partida y la comida y el estrés como desencadenantes', () => {
    expect(tieneHoras(m)).toBe(true);
    expect(m.parametros.horizonteHoras).toBe(0.2);
    expect(m.horas).toEqual({ desencadenantes: ['comida', 'estresAgudo'], tratamientosEnPartida: true });
    expect([...encimaDeHoras(m)].sort()).toEqual([...SOLO_HORAS, 'comida', 'estresAgudo'].sort());
  });

  it('atadas con test: 450 = 451 y 452 = 453 (J9), 497 = 431 y 498 = 404 (J14)', () => {
    expect(suma(450).intensidad).toBe(suma(451).intensidad);
    expect(suma(452).intensidad).toBe(suma(453).intensidad);
    expect(suma(497).intensidad).toBe(suma(431).intensidad);
    expect(suma(498).intensidad).toBe(suma(404).intensidad);
    expect(suma(450).intensidad).toBe(2);
  });

  it('listas (J4, J5, S1): la 402 con la 498 y la 463 y sin la 461; la 419 con la 466; la 464 modula la 457 y la 458 con `soloNegativo`; la 467 libre', () => {
    expect(modula(402).relaciones).toEqual([403, 404, 405, 411, 498, 463]);
    expect(modula(402).relaciones).not.toContain(461);
    expect(modula(419).relaciones).toEqual([416, 417, 466]);
    expect([modula(464).origen, modula(464).relaciones, modula(464).soloNegativo]).toEqual(['glucemia', [457, 458], true]);
    expect(biblioteca.relaciones.some((r) => r.n === 467)).toBe(false);
    expect(modula(460).relaciones).toEqual([404, 498]);
    expect(suma(461).intensidad).toBeLessThanOrEqual(0.3);
  });

  it('J8: el lactato de la metformina (455) en 0,1 y la TFG lo multiplica por 3 (456); la 443 en 2', () => {
    expect([suma(455).intensidad, modula(456).intensidad, modula(456).soloNegativo, suma(443).intensidad]).toEqual([0.1, 3, true, 2]);
  });
});

describe('J1 (b): «Horas» crónica sin nada encima es el estado estable con los tratamientos de base', () => {
  const pacientes: Record<string, number>[] = [
    T1B, { ...T2, metformina: 1 }, { ...T2, isglt2: 1 }, { ...T2, glp1: 1 }, { ...T2, sulfonilurea: 1 }, { ...T2, insulinaBasal: 0.4 },
  ];
  for (const p of pacientes)
    it(JSON.stringify(p), () => {
      const h = simular(m, p, 'horas', { partida: 'cronica' });
      const e = simular(m, p, 'estable').valores;
      for (const [id, v] of Object.entries(e)) {
        expect(Math.abs(h.base![id] - v), `partida ${id}`).toBeLessThan(1e-9);
        expect(Math.abs(h.valores[id] - v), `final ${id}`).toBeLessThan(1e-4);
      }
    });
});

describe('los casos de tratamiento (16–44)', () => {
  it('son 29, del 16 al 44', () => expect(casosTratamiento.map((c) => c.id)).toEqual(Array.from({ length: 29 }, (_, i) => 16 + i)));

  for (const c of casosTratamiento) {
    describe(`${c.id}. ${c.nombre}`, () => {
      c.esperado.forEach((e, i) => {
        const titulo = `${e.condicion ?? e.escala}${e.partida ? ` (partida ${e.partida})` : ''}`;
        for (const [nodo, motivo] of Object.entries(e.pendientes ?? {}))
          it.skip(`${titulo}: ${nodo} pendiente de decisión (${motivo.slice(0, 60)}…)`, () => {});
        it(`${titulo} [${i}]`, () => {
          const r = comprobarExpectativa(m, c, e).filter((x) => !x.pendiente);
          const obtenido = Object.fromEntries(r.map((x) => [x.nodo, x.ok ? 'ok' : `${x.obtenido} (${x.valor.toFixed(2)}), esperado ${x.esperado.join(' o ')}`]));
          expect(obtenido).toEqual(Object.fromEntries(r.map((x) => [x.nodo, 'ok'])));
          expect(simularSituacion(m, { caso: c.id, expectativa: i }).convergido).toBe(true);
        });
        if (e.avisoHipoglucemia !== undefined || e.avisoCetonas !== undefined)
          it(`${titulo} [${i}]: avisos`, () => {
            const v = simularSituacion(m, { caso: c.id, expectativa: i }).valores;
            const ent = entradas(c, e);
            if (e.avisoHipoglucemia !== undefined) {
              const nivel = avisoHipoglucemia(m.avisos!, ent, v)?.nivel ?? 'no';
              expect([e.avisoHipoglucemia].flat(), `hipoglucemia ${v.glucemia.toFixed(3)}`).toContain(nivel);
            }
            if (e.avisoCetonas !== undefined) expect(avisoCetonas(m.avisos!, ent, v)?.tipo ?? 'no').toBe(e.avisoCetonas);
          });
      });
      for (const comp of comparaciones.filter((x) => x.caso === c.id)) {
        if (comp.pendiente) it.skip(`${comp.texto}: pendiente (${comp.pendiente.slice(0, 60)}…)`, () => {});
        else
          it(comp.texto, () => {
            const r = compararSituaciones(m, comp);
            expect(r.ok, `${r.a.toFixed(3)} frente a ${r.b.toFixed(3)} (margen ${r.margen.toFixed(3)})`).toBe(true);
          });
      }
      for (const l of limites.filter((x) => x.caso === c.id))
        it(l.texto, () => {
          const v = simularSituacion(m, { caso: c.id, expectativa: l.expectativa ?? 0, ...(l.partida ? { partidaDe: true as const } : {}) }).valores[l.nodo];
          if (l.menor !== undefined) expect(v).toBeLessThan(l.menor);
          if (l.mayor !== undefined) expect(v).toBeGreaterThan(l.mayor);
        });
      for (const d of menosQue.filter((x) => x.caso === c.id))
        it(d.texto, () => {
          const baja = ([a, b]: typeof d.a) => simularSituacion(m, b).valores[d.nodo] - simularSituacion(m, a).valores[d.nodo];
          expect(baja(d.a)).toBeGreaterThan(0);
          expect(baja(d.a)).toBeLessThan(baja(d.b));
        });
    });
  }

  it('nombres del mapa (J16)', () => {
    for (const x of mapasTratamiento) {
      const v = simularSituacion(m, { caso: x.caso, expectativa: x.expectativa ?? 0 }).valores;
      expect(nombreMapa(mapaGlucosaCetonas(v)), `caso ${x.caso}`).toBe(x.nombre);
    }
  });

  it('topes: el glucógeno de los casos 23, 31 y 38, declarado; ningún otro (J18)', () => {
    for (const { c, i } of filas) {
      const tope = enTope(simularSituacion(m, { caso: c.id, expectativa: i }).valores, m.avisos!);
      for (const id of tope) expect(c.topes?.[id], `caso ${c.id} [${i}]: ${id}`).toBeDefined();
    }
    expect(casosTratamiento.filter((c) => c.topes).map((c) => c.id)).toEqual([23, 31, 38]);
  });

  it('«En este caso» y «En la consulta de fisioterapia»: cada tratamiento girado en un caso tiene su texto, y cada tratamiento su consulta', async () => {
    const { fichas } = await import('../src/temas/glucemia/fichas');
    for (const id of TRATAMIENTOS) expect(fichas[id]?.consulta, id).toBeTruthy();
    for (const { c, e } of filas)
      for (const [id, v] of Object.entries({ ...c.farmacos, ...e.ajustes }))
        if (TRATAMIENTOS.includes(id) && v > 0) expect(fichas[id]?.enCaso?.[c.id], `${id} en el caso ${c.id}`).toBeTruthy();
  });
});

describe('márgenes (J20): 0,015 en celdas y comparaciones; 0,03 en lo que decide un aviso', () => {
  it('ninguna celda a menos de 0,015 de una frontera que la cambie de flecha aceptada a no aceptada', () => {
    const malas: string[] = [];
    for (const { c, e } of filas)
      for (const r of comprobarExpectativa(m, c, e))
        if (![r.valor - 0.015, r.valor + 0.015].every((x) => r.esperado.includes(flecha(x)))) malas.push(`caso ${c.id} ${e.condicion ?? e.escala} ${r.nodo}: ${r.valor.toFixed(3)}`);
    expect(malas).toEqual([]);
  });

  it('ninguna comparación con menos de 0,015 de margen', () => {
    const malas = comparaciones.filter((k) => !k.pendiente).map((k) => ({ k, r: compararSituaciones(m, k) }))
      .filter(({ k, r }) => r.margen < 0.015 && !(k.tipo === 'igual' && k.dif <= 0.02))
      .map(({ k, r }) => `caso ${k.caso}: ${k.texto} (${r.margen.toFixed(3)})`);
    expect(malas).toEqual([]);
  });

  it('los avisos: el valor que decide, al menos a 0,03 de su umbral', () => {
    const malas: string[] = [];
    const lejos = (x: number, umbral: number, quien: string) => Math.abs(x - umbral) < 0.03 && malas.push(`${quien}: ${x.toFixed(3)} frente a ${umbral}`);
    for (const { c, e, i } of filas) {
      const v = simularSituacion(m, { caso: c.id, expectativa: i }).valores;
      const ent = entradas(c, e);
      const quien = `caso ${c.id} [${i}]`;
      const conFarmaco = m.avisos!.hipoglucemia!.farmacos.some((id) => (ent[id] ?? 0) >= 0.15);
      if (e.avisoHipoglucemia !== undefined && conFarmaco) {
        lejos(v.glucemia, -CORTE_MAPA, `${quien} glucemia`);
        if (!Array.isArray(e.avisoHipoglucemia) && e.avisoHipoglucemia !== 'no') lejos(v.glucemia, -0.3, `${quien} glucemia (grado)`);
      }
      if (e.avisoCetonas !== undefined) {
        const p = mapaGlucosaCetonas(v);
        if (p.cetoacidosis || v.cetonas >= CETONAS_ACIDOSIS - 0.03) {
          if (!(p.cetoacidosis && v.bicarbonato <= -CORTE_MAPA - 0.03)) lejos(v.cetonas, CETONAS_ACIDOSIS, `${quien} cetonas`);
          if (p.cetoacidosis) lejos(v.glucemia, GLUCEMIA_CETOACIDOSIS_CLASICA, `${quien} glucemia (euglucémica)`);
          if (v.cetonas >= CETONAS_ACIDOSIS) lejos(v.bicarbonato, -CORTE_MAPA, `${quien} bicarbonato`);
        }
        if (e.avisoCetonas === 'cetosis-isglt2' || (ent.isglt2 ?? 0) > 0) lejos(v.cetonas, CORTE_MAPA, `${quien} cetonas (cetosis)`);
      }
    }
    expect(malas).toEqual([]);
  });
});

describe('avisos (J15, J16)', () => {
  it('hipoglucemia: dos grados, «Hipoglucemia» e «Hipoglucemia importante» (nunca «grave»), con insulina o sulfonilurea', () => {
    const a = m.avisos!.hipoglucemia!;
    expect(a.niveles.map((n) => [n.nivel, n.umbral, n.titulo])).toEqual([['importante', -0.3, 'Hipoglucemia importante'], ['hipoglucemia', -CORTE_MAPA, 'Hipoglucemia']]);
    for (const n of a.niveles) expect(n.titulo.toLowerCase()).not.toContain('grave');
    expect(avisoHipoglucemia(m.avisos!, { insulinaRapida: 0.4 }, { glucemia: -0.2 })?.nivel).toBe('hipoglucemia');
    expect(avisoHipoglucemia(m.avisos!, { sulfonilurea: 1 }, { glucemia: -0.35 })?.nivel).toBe('importante');
    expect(avisoHipoglucemia(m.avisos!, { metformina: 1 }, { glucemia: -0.35 })).toBeUndefined();
    expect(avisoHipoglucemia(m.avisos!, { insulinaBasal: 0.1 }, { glucemia: -0.35 })).toBeUndefined();
    expect(avisoHipoglucemia(m.avisos!, { insulinaBasal: 0.7 }, { glucemia: -0.1 })).toBeUndefined();
  });

  it('cetonas: el aviso lee el mapa (un solo corte de «euglucémica», 0,5)', () => {
    const lee = (v: Record<string, number>, e: Record<string, number> = {}) => avisoCetonas(m.avisos!, e, v)?.tipo ?? 'no';
    expect(lee({ glucemia: 0.6, cetonas: 0.6, bicarbonato: -0.5 })).toBe('cetoacidosis');
    expect(lee({ glucemia: 0.45, cetonas: 0.6, bicarbonato: -0.5 })).toBe('euglucemica');
    expect(lee({ glucemia: 0, cetonas: 0.6, bicarbonato: -0.5 })).toBe('euglucemica');
    expect(lee({ glucemia: 0, cetonas: 0.3, bicarbonato: 0 }, { isglt2: 1 })).toBe('cetosis-isglt2');
    expect(lee({ glucemia: 0, cetonas: 0.3, bicarbonato: 0 })).toBe('no');
    expect(lee({ glucemia: 0.3, cetonas: 0.3, bicarbonato: -0.3 }, { isglt2: 1 })).toBe('cetosis-isglt2');
    // En cualquier punto, el aviso y el mapa dicen lo mismo.
    for (let g = -0.6; g <= 1; g += 0.1)
      for (let k = 0; k <= 0.8; k += 0.1)
        for (const b of [0, -0.1, -0.2, -0.6]) {
          const v = { glucemia: g, cetonas: k, bicarbonato: b };
          const p = mapaGlucosaCetonas(v);
          expect(lee(v) !== 'no').toBe(p.cetoacidosis);
          if (p.cetoacidosis) expect(lee(v) === 'euglucemica').toBe(nombreMapa(p) !== 'Cetoacidosis');
        }
  });

  it('en toda la batería (casos 1–44), la zona «Hipoglucemia» del mapa sale con su aviso (ningún caso baja de −0,15 sin insulina ni sulfonilurea)', () => {
    for (const c of m.casos)
      c.esperado.forEach((e, i) => {
        const v = simularSituacion(m, { caso: c.id, expectativa: i }).valores;
        if (mapaGlucosaCetonas(v).hipoglucemia) expect(avisoHipoglucemia(m.avisos!, entradas(c, e), v), `caso ${c.id} [${i}]`).toBeDefined();
      });
  });
});

describe('reglas y límites de la revisión', () => {
  it('J7 · sin insulina ni sulfonilurea, ninguna combinación de metformina, iSGLT2 y GLP-1 baja de −0,13 en la tipo 2 ni en la tipo 2 leve; el sano, fuera de la hipoglucemia', () => {
    for (const [nombre, p, minimo] of [['tipo 2', T2, -0.13], ['tipo 2 leve', T2_LEVE, -0.13], ['sano', {}, -CORTE_MAPA]] as const)
      for (const met of [0, 0.5, 1]) for (const sg of [0, 0.5, 1]) for (const gl of [0, 0.5, 1]) {
        const v = simular(m, { ...p, metformina: met, isglt2: sg, glp1: gl }, 'estable').valores;
        expect(v.glucemia, `${nombre}: metformina ${met}, iSGLT2 ${sg}, GLP-1 ${gl}`).toBeGreaterThan(minimo);
      }
  });

  it('J6 (límite) · el GLP-1 añadido a la insulina o a la sulfonilurea no baja la glucemia más de 0,15', () => {
    const casos: Record<string, number>[] = [{ sulfonilurea: 1 }, { ...T2_LEVE, sulfonilurea: 1 }, { insulinaBasal: 0.4 }, { ...T2, insulinaBasal: 0.4 }];
    for (const p of casos) {
      const sin = simular(m, p, 'estable').valores.glucemia;
      const con = simular(m, { ...p, glp1: 1 }, 'estable').valores.glucemia;
      expect(sin - con, JSON.stringify(p)).toBeLessThanOrEqual(0.15);
    }
  });

  it('S1 sin aceptar (límite) · la tipo 1 sin insulina con el GLP-1 sigue en cetoacidosis', () => {
    const v = simular(m, { ...T1, glp1: 1 }, 'estable').valores;
    expect(mapaGlucosaCetonas(v).cetoacidosis).toBe(true);
  });

  it('S1 sin aceptar (límite) · en la tipo 1 tratada el GLP-1 frena el glucagón y baja algo la glucemia (0,16), sin llegar a la hipoglucemia', () => {
    const sin = simular(m, T1B, 'estable').valores.glucemia;
    const con = simular(m, { ...T1B, glp1: 1 }, 'estable').valores.glucemia;
    expect(sin - con).toBeLessThan(0.2);
    expect(con).toBeGreaterThan(-CORTE_MAPA);
  });

  it('K7 (límite) · el agonista de GLP-1 baja la glucemia de ayunas de la tipo 2 menos de 0,1: solo potencia la insulina de la comida y la HbA1c solo ve la glucosa de ayunas', () => {
    const sin = simular(m, T2, 'estable').valores;
    const con = simular(m, { ...T2, glp1: 1 }, 'estable').valores;
    expect(sin.glucemia - con.glucemia).toBeLessThan(0.1);
    expect(sin.hba1c - con.hba1c).toBeLessThan(0.1);
  });

  it('J10 · las cetonas del caso 16 quedan fuera de la franja también sin C40 (452 y 453 a 0)', () => {
    const sinC40 = { ...m, relaciones: m.relaciones.filter((r) => r.n !== 452 && r.n !== 453) };
    expect(simular(sinC40, T1B, 'estable').valores.cetonas).toBeLessThan(CORTE_MAPA - 0.015);
  });

  it('J7 · el iSGLT2 pierde efecto con la glucosa baja: añadido a la tipo 1 tratada no da hipoglucemia', () => {
    expect(simular(m, { ...T1B, isglt2: 1 }, 'estable').valores.glucemia).toBeGreaterThan(-CORTE_MAPA);
  });

  it('J4 · en la tipo 1 con déficit 1, comer en «Horas» no mueve la secreción ni el péptido C (±0,01)', () => {
    const r = simular(m, { ...T1B, comida: 1 }, 'horas', { partida: 'cronica' });
    for (const id of ['secrecionInsulina', 'peptidoC']) expect(Math.abs(r.valores[id] - r.base![id]), id).toBeLessThan(0.01);
  });

  it('J12 · el techo del rescate es de estructura: con el bolo del caso 19, el glucagón sube la glucosa pero no la saca de la hipoglucemia', () => {
    const v = simular(m, { ...T1B, insulinaRapida: BOLO_SIN_COMER, glucagonRescate: 1 }, 'horas', { partida: 'cronica' }).valores;
    expect(v.glucemia).toBeLessThan(-CORTE_MAPA);
  });
});

describe('«horas»: banda de amortiguación', () => {
  it('las flechas de los casos en «horas» no cambian con la amortiguación 0,1 y 0,2', () => {
    for (const amortiguacion of [0.1, 0.2]) {
      const otro = { ...m, parametros: { ...m.parametros, amortiguacion } };
      for (const { c, e } of filas.filter(({ e }) => e.escala === 'horas'))
        for (const x of comprobarExpectativa(otro, c, e).filter((x) => !x.pendiente))
          expect(x.ok, `amortiguación ${amortiguacion}, caso ${c.id} ${x.nodo} ${x.valor.toFixed(3)}`).toBe(true);
    }
  }, 60000);
});
