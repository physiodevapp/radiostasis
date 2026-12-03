import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { relacionDe } from '../src/fisiologia';
import { comprobarExpectativa } from '../src/motor/evaluar';
import { UMBRAL_DOBLE, UMBRAL_IGUAL, aporteRelacion, entradaEfectiva, simular } from '../src/motor/motor';
import type { Modelo, Nodo, RelacionBloquea, RelacionModula, RelacionSuma } from '../src/motor/tipos';
import { glucemia as m, glucemiaSinCalibrar, relacionesSinCalibrar } from '../src/temas/glucemia';
import { ajustes } from '../src/temas/glucemia/calibracion';
import { comparaciones, mapasEsperados, type Situacion } from '../src/temas/glucemia/casos';
import { CETONAS_ACIDOSIS, CORTE_MAPA, LIMITE_MAPA, NOMBRE_ZONA, cercaDelLimite, mapaGlucosaCetonas, nombreMapa, subtituloMapa } from '../src/temas/glucemia/mapa';

/**
 * Fases G2 y G3: el modelo de glucemia (docs/glucemia/propuesta-modelo.md,
 * v0.2, con la revisión de Fable 5.2, C1–C48). Los 15 casos (19 filas) son la
 * batería de tests, con las reglas con margen R1–R15, las comparaciones entre
 * casos, la monotonía de la tipo 1, la convergencia y la banda de
 * amortiguación (C47). Los resultados que el modelo no puede cumplir sin una
 * decisión de Edu quedan como pendientes (omitidos). Desde la G3c, también las
 * reglas R16–R20 de la revisión de la calibración (G26 de
 * docs/glucemia/revision-g3-fable.md) y el margen mínimo de 0,015 (G19).
 */
const NOMBRE_ESCALA = { minutos: 'minutos', horas: 'horas', dias: 'días', estable: 'estado estable' } as const;
const ESCALAS = ['minutos', 'dias', 'estable'] as const;
const caso = (id: number) => m.casos.find((c) => c.id === id)!;
/** Los casos 1–15 del modelo; los de tratamiento (16–44, G6c) están en tests/glucemia-tratamientos.test.ts. */
const casosModelo = m.casos.filter((c) => c.id <= 15);
const rel = (n: number) => m.relaciones.find((r) => r.n === n)!;
const suma = (n: number) => rel(n) as RelacionSuma;

function valoresDe(s: Situacion, modelo: Modelo = m) {
  if ('causas' in s) return simular(modelo, s.causas, s.escala).valores;
  const c = caso(s.caso);
  return simular(modelo, c.causas, c.esperado[s.fila ?? 0].escala).valores;
}

/** Todas las filas de la tabla: [caso, fila]. */
const filas = casosModelo.flatMap((c) => c.esperado.map((e, i) => ({ c, e, i })));

describe('modelo de glucemia: datos', () => {
  it('tiene 7 causas, 16 mecanismos, 4 salidas y 6 valores de analítica (3 propios)', () => {
    const cuenta = (t: string) => m.nodos.filter((n) => n.tipo === t).length;
    expect([cuenta('causa'), cuenta('mecanismo'), cuenta('salida'), cuenta('analitica')]).toEqual([7, 16, 4, 6]);
  });

  it('tiene 88 relaciones: 6 reutilizadas (3 con asterisco), 55 nuevas del modelo (401–449, 492–496 y 499), desde la G6c, 21 de los tratamientos (450–469 sin la 467) y la comida de «Horas» (497 y 498) y, desde la G7c, la 94 y las 470–474 del ejercicio', () => {
    const ns = m.relaciones.map((r) => r.n);
    expect(ns).toHaveLength(88);
    expect(ns.filter((n) => n < 400).sort((a, b) => a - b)).toEqual([9, 41, 45, 94, 203, 209, 211]);
    const nuevas = [...Array.from({ length: 49 }, (_, i) => 401 + i), 492, 493, 494, 495, 496, 499];
    const tratamientos = [...Array.from({ length: 20 }, (_, i) => 450 + i).filter((n) => n !== 467), 497, 498, 470, 471, 472, 473, 474];
    expect(ns.filter((n) => n > 400).sort((a, b) => a - b)).toEqual([...nuevas, ...tratamientos].sort((a, b) => a - b));
    expect(m.relaciones.filter((r) => r.reasignada).map((r) => r.n).sort((a, b) => a - b)).toEqual([203, 209, 211]);
    expect(m.relaciones.filter((r) => r.tipo === 'modula').map((r) => r.n).sort((a, b) => a - b)).toEqual([402, 419, 434, 456, 459, 460, 462, 464, 465, 471, 499]);
    expect(m.relaciones.filter((r) => r.tipo === 'bloquea').map((r) => r.n).sort((a, b) => a - b)).toEqual([410, 493, 496]);
  });

  it('las 203*, 209* y 211* salen de la glucosuria y de la glucemia; la rueda «Hiperglucemia» de la natremia no cambia', () => {
    expect([rel(203).origen, rel(209).origen, rel(211).origen]).toEqual(['glucosuria', 'glucemia', 'glucemia']);
    expect([relacionDe(203).origen, relacionDe(209).origen, relacionDe(211).origen]).toEqual(['hiperglucemia', 'hiperglucemia', 'hiperglucemia']);
    expect([suma(203).umbral, suma(209).umbral, suma(211).umbral]).toEqual([undefined, 0.4, 0.4]);
    expect((relacionDe(203) as RelacionSuma).umbral).toBe(0.25);
    // G12 (G3c): la 203* con peso 1 en los cambios del tema; la de la natremia no cambia.
    expect(suma(203).intensidad).toBe(1);
    expect((relacionDe(203) as RelacionSuma).intensidad).toBe(0.6);
  });

  it('las cetonas van de 0 a 1, como la glucosuria: no bajan de lo normal (G8)', () => {
    for (const id of ['cetonas', 'glucosuria']) expect(m.nodos.find((n) => n.id === id)!.rango, id).toEqual([0, 1]);
    for (const c of casosModelo) for (const e of ESCALAS) expect(simular(m, c.causas, e).valores.cetonas, `caso ${c.id} ${e}`).toBeGreaterThanOrEqual(0);
  });

  it('la 499 (insulina ⊗ 439) solo actúa cuando falta insulina, y la 439 tiene dos tramos (G6)', () => {
    const r = rel(499) as RelacionModula;
    expect([r.origen, r.destino, r.signo, r.soloNegativo, r.relaciones]).toEqual(['insulina', 'cetogenesis', '-', true, [439]]);
    expect(r.pmid).toEqual(['6134753', '7042239']);
    // Por encima de lo normal el glucagón abre poco el hígado (y lo multiplica la 499); por debajo lo cierra.
    expect(suma(439).intensidadNegativa!).toBeGreaterThan(suma(439).intensidad);
  });

  it('la 442 empieza en las cetonas del mapa (G24): CETONAS_ACIDOSIS es su umbral', () => {
    expect(suma(442).umbral).toBe(CETONAS_ACIDOSIS);
    expect(CETONAS_ACIDOSIS).toBe(0.35);
  });

  it('la 407 vuelve a su partida (G11): sin ajuste', () => {
    expect(ajustes.some((a) => a.n === 407)).toBe(false);
    expect(suma(407).intensidad).toBe(0.3);
  });

  it('el glucógeno es un acumulador (mecanismo) y la producción hepática, un derivado con la gluconeogénesis de más peso (C5: entre 0,4/0,6 y 0,3/0,7)', () => {
    const glucogeno = m.nodos.find((n) => n.id === 'glucogeno')!;
    expect([glucogeno.tipo, glucogeno.calculo]).toEqual(['mecanismo', 'acumulador']);
    const phg = m.nodos.find((n) => n.id === 'phg')!;
    expect(phg.calculo).toBe('derivado');
    const { glucogenolisis: a, gluconeogenesis: b } = phg.formula!;
    expect(a + b).toBeCloseTo(1, 12);
    expect(a).toBeGreaterThanOrEqual(0.3 - 1e-12);
    expect(a).toBeLessThanOrEqual(0.4 + 1e-12);
  });

  it('escalas: la comida solo en «minutos» (C2), el ayuno desde «días», las cetonas y el cortisol en «horas», la HbA1c en estado estable', () => {
    for (const n of [404, 431]) expect([suma(n).tiempo, suma(n).hasta], `relación ${n}`).toEqual(['minutos', 'minutos']);
    for (const n of [425, 432, 495, 420, 421]) expect(suma(n).tiempo, `relación ${n}`).toBe('dias');
    for (const n of [441, 448, 449]) expect(suma(n).tiempo, `relación ${n}`).toBe('horas');
    expect(suma(446).tiempo).toBe('estable');
    expect(suma(41).tiempo).toBe('estable');
  });

  it('la comida no hace nada en «días» ni en estado estable (en «horas», con la 497 y la 498, desde la G6c); el ayuno y los corticoides, nada en «minutos»; la enfermedad renal, solo en estado estable', () => {
    const quieto = (v: Record<string, number>, quien: string) => {
      for (const [id, x] of Object.entries(v)) if (m.nodos.find((n) => n.id === id)!.tipo !== 'causa') expect(Math.abs(x), `${quien}: ${id}`).toBeLessThan(1e-9);
    };
    for (const e of ['dias', 'estable'] as const) quieto(simular(m, { comida: 1 }, e).valores, `comida en ${e}`);
    quieto(simular(m, { ayuno: 1 }, 'minutos').valores, 'ayuno en minutos');
    quieto(simular(m, { corticoides: 1 }, 'minutos').valores, 'corticoides en minutos');
    for (const e of ['minutos', 'dias'] as const) quieto(simular(m, { caidaFiltracion: 1 }, e).valores, `enfermedad renal en ${e}`);
  });

  it('la resistencia corta el tono (410, 493 y 496 son bloqueos con origen en la causa) y la 496 bloquea entre 0,3 y 0,5 (C12)', () => {
    expect((rel(410) as RelacionBloquea).relaciones).toEqual([415, 422, 427]);
    expect((rel(493) as RelacionBloquea).relaciones).toEqual([494]);
    expect((rel(496) as RelacionBloquea).relaciones).toEqual([412]);
    for (const n of [410, 493, 496]) expect(rel(n).origen).toBe('resistenciaInsulina');
    const max496 = (rel(496) as RelacionBloquea).maximo;
    expect(max496).toBeGreaterThanOrEqual(0.3);
    expect(max496).toBeLessThanOrEqual(0.5);
    // La 493 no bloquea la 436 (C11): daría cetosis en la resistencia sola.
    expect((rel(493) as RelacionBloquea).relaciones).not.toContain(436);
  });

  it('sin célula β, la célula α no lee la glucosa (402 sobre la 403, 404, 405 y 411; C6) y la 419 modula la 416 y la 417 (C13 no entra); desde la G6c (J4, J5), la 402 también la 498 y la 463, y la 419 la 466; la 461 no (S1)', () => {
    expect((rel(402) as RelacionModula).relaciones).toEqual([403, 404, 405, 411, 498, 463]);
    expect((rel(419) as RelacionModula).relaciones).toEqual([416, 417, 466]);
    expect((rel(419) as RelacionModula).soloNegativo).toBe(true);
  });

  it('el lazo glucosa–insulina no pasa de 1,2 en la 403, la 426 ni la 429 (C17)', () => {
    for (const n of [403, 426, 429]) expect(suma(n).intensidad, `relación ${n}`).toBeLessThanOrEqual(1.2);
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

  it('sin causas, todo queda en 0', () => {
    for (const modelo of [m, glucemiaSinCalibrar])
      for (const e of ESCALAS) {
        const { valores } = simular(modelo, {}, e);
        for (const [id, v] of Object.entries(valores)) expect(Math.abs(v), `${e} ${id}`).toBeLessThan(1e-9);
      }
  });
});

describe('R15: dos relaciones sobre el mismo par (436 y 494, insulina → lipólisis; C10)', () => {
  it('son dos relaciones distintas, con el mismo origen y destino, cada una con su tramo, sus PMID y su frase', () => {
    const [abajo, arriba] = [suma(436), suma(494)];
    expect([abajo.origen, abajo.destino]).toEqual(['insulina', 'lipolisis']);
    expect([arriba.origen, arriba.destino]).toEqual(['insulina', 'lipolisis']);
    expect(abajo.explicacion).not.toBe(arriba.explicacion);
    // Tramo de abajo: solo con la insulina por debajo de −0,3. Tramo de arriba: solo por encima de 0.
    expect(Math.abs(entradaEfectiva(abajo, -0.2))).toBe(0);
    expect(entradaEfectiva(abajo, -0.6)).toBeGreaterThan(0);
    expect(Math.abs(entradaEfectiva(abajo, 0.5))).toBe(0);
    expect(Math.abs(entradaEfectiva(arriba, -0.6))).toBe(0);
    expect(entradaEfectiva(arriba, 0.5)).toBeLessThan(0);
  });

  it('la ficha (aporte de cada relación) las distingue: tras comer actúa la 494; sin insulina, la 436', () => {
    const comida = valoresDe({ caso: 2 });
    const tipo1 = valoresDe({ caso: 4 });
    expect(aporteRelacion(m, suma(494), comida)).toBeLessThan(-0.1);
    expect(Math.abs(aporteRelacion(m, suma(436), comida))).toBe(0);
    expect(aporteRelacion(m, suma(436), tipo1)).toBeGreaterThan(0.3);
    expect(Math.abs(aporteRelacion(m, suma(494), tipo1))).toBe(0);
    // En la resistencia la 493 corta a medias la 494, no la 436.
    const resistencia = valoresDe({ caso: 6 });
    const sinBloqueo = entradaEfectiva(suma(494), resistencia.insulina);
    expect(aporteRelacion(m, suma(494), resistencia)).toBeGreaterThan(sinBloqueo);
  });

  it('el documento de fuentes (npm run fuentes -- glucemia) lleva las dos filas y las dos frases', () => {
    const doc = readFileSync(new URL('../docs/glucemia/fuentes.md', import.meta.url), 'utf8');
    for (const n of [436, 494]) {
      expect(doc, `fila de la ${n}`).toMatch(new RegExp(`^\\| ${n} \\| Insulina [^|]*→ Lipólisis`, 'm'));
      expect(doc, `frase de la ${n}`).toContain(`**Relación ${n}**`);
    }
  });
});

describe('convergencia y banda de amortiguación (R8, C17)', () => {
  it('todos los casos convergen en sus escalas y en las tres de siempre', () => {
    for (const c of casosModelo)
      for (const e of new Set([...c.esperado.map((x) => x.escala), ...ESCALAS]))
        expect(simular(m, c.causas, e).convergido, `caso ${c.id} ${e}`).toBe(true);
  });

  it('banda de amortiguación: los 15 casos convergen en las tres escalas también con 0,1 y 0,2', () => {
    for (const amortiguacion of [0.1, 0.2]) {
      const otro = { ...m, parametros: { ...m.parametros, amortiguacion } };
      for (const c of casosModelo)
        for (const e of ESCALAS) expect(simular(otro, c.causas, e).convergido, `amortiguación ${amortiguacion}, caso ${c.id} ${e}`).toBe(true);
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
});

describe('los casos de la glucemia (docs/glucemia/propuesta-modelo.md)', () => {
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

describe('reglas con margen y comparaciones entre casos (R1–R14, C32)', () => {
  for (const k of comparaciones) {
    it(`${k.regla}: ${k.texto}`, () => {
      const a = valoresDe(k.a)[k.nodo];
      const b = typeof k.b === 'number' ? k.b : valoresDe(k.b)[k.nodo];
      if (k.tipo === 'mayor') expect(a, k.texto).toBeGreaterThanOrEqual(b + k.dif);
      else expect(a, k.texto).toBeLessThanOrEqual(b - k.dif);
      // Entre dos situaciones del modelo, «mayor» y «menor» piden una diferencia de verdad.
      if (typeof k.b !== 'number' && k.dif === 0) expect(a, k.texto).not.toBe(b);
    });
  }

  it('R4 · monotonía de la tipo 1 (C5): con el déficit ≥ 0,8 la glucemia y la producción hepática no bajan más de 0,05 de «días» a estado estable', () => {
    for (const d of [0.8, 0.9, 1]) {
      const [dias, est] = (['dias', 'estable'] as const).map((e) => simular(m, { deficitInsulina: d }, e).valores);
      for (const id of ['glucemia', 'phg']) expect(est[id], `déficit ${d}, ${id}`).toBeGreaterThanOrEqual(dias[id] - 0.05);
    }
  });

  it('R4 · monotonía de la tipo 1 (C5 y G9): con el déficit ≥ 0,8, de «minutos» a «días» la glucemia no baja más de 0,1 y la producción hepática no más de 0,2', () => {
    // El pico de glucogenólisis de «minutos» es real y se apaga con el tiempo (21824265): lo que no
    // debe verse es que la glucosa de la tipo 1 mejore sola.
    for (const d of [0.8, 0.9, 1]) {
      const [min, dias] = (['minutos', 'dias'] as const).map((e) => simular(m, { deficitInsulina: d }, e).valores);
      expect(dias.glucemia, `déficit ${d}, glucemia`).toBeGreaterThanOrEqual(min.glucemia - 0.1);
      expect(dias.phg, `déficit ${d}, producción hepática`).toBeGreaterThanOrEqual(min.phg - 0.2);
    }
  });

  it('el glucógeno del ayuno se vacía casi del todo en «días» sin llegar al tope, y el de la tipo 1 sin insulina no llega al tope ni en estado estable (sin C13)', () => {
    expect(valoresDe({ caso: 3 }).glucogeno).toBeLessThanOrEqual(-0.5);
    expect(valoresDe({ caso: 3 }).glucogeno).toBeGreaterThan(-0.95);
    expect(valoresDe({ caso: 4, fila: 1 }).glucogeno).toBeGreaterThan(-0.95);
  });

  it('R5 · en el ayuno la insulina baja en estado estable («↓»)', () => {
    expect(valoresDe({ caso: 3, fila: 1 }).insulina).toBeLessThanOrEqual(-0.15);
  });

  it('R3 · la poliuria del debut se ve en «días»: glucosuria y diuresis «↑» o más', () => {
    const v = valoresDe({ caso: 4 });
    expect(v.glucosuria).toBeGreaterThanOrEqual(0.15);
    expect(v.diuresis).toBeGreaterThanOrEqual(0.15);
  });

  it('R14 · la acidosis láctica (443) no se alcanza en ningún caso: lactato por debajo de 0,4', () => {
    for (const { c, i } of filas) expect(valoresDe({ caso: c.id, fila: i }).lactato, `caso ${c.id}`).toBeLessThan(0.4);
  });

  it('la HbA1c solo se mueve en estado estable, y las cetonas no se mueven en «minutos» (regla 3 y 5)', () => {
    for (const c of casosModelo) {
      for (const e of ['minutos', 'dias'] as const) expect(simular(m, c.causas, e).valores.hba1c, `caso ${c.id} ${e}`).toBe(0);
      expect(simular(m, c.causas, 'minutos').valores.cetonas, `caso ${c.id}`).toBe(0);
    }
  });

  it('la HbA1c separa la glucosa de días de la de meses: el caso 4 en «días» y el caso 9 en «días» con la glucemia «↑» o más y la HbA1c «=»; el caso 7, con la HbA1c «↑» o más', () => {
    for (const s of [{ caso: 4 }, { caso: 9, fila: 1 }]) {
      const v = valoresDe(s);
      expect(v.glucemia).toBeGreaterThanOrEqual(0.15);
      expect(v.hba1c).toBe(0);
    }
    expect(valoresDe({ caso: 7 }).hba1c).toBeGreaterThanOrEqual(0.15);
  });
});

/**
 * Ruedas de ensayo de la revisión de la calibración (G26): la fase G6 las
 * sustituye por sus tratamientos (la 450 para la insulina). Viven solo en el test.
 */
function conRuedasDeEnsayo(modelo: Modelo): Modelo {
  const causa = (id: string): Nodo => ({ id, codigo: id, nombre: id, tipo: 'causa', calculo: 'entrada', rango: [0, 1], etiquetas: ['no', 'sí'], frecuencia: 'comun', explicacion: 'Rueda de ensayo' });
  const ensayo = (n: number, origen: string, destino: string, intensidad: number): RelacionSuma =>
    ({ n, tipo: 'suma', origen, destino, signo: '+', intensidad, tiempo: 'minutos', fuente: 'PubMed', pmid: [], explicacion: 'Rueda de ensayo' });
  return {
    ...modelo,
    nodos: [...modelo.nodos, causa('insulinaEnsayo'), causa('glucagonEnsayo')],
    relaciones: [...modelo.relaciones, ensayo(901, 'insulinaEnsayo', 'insulina', 2), ensayo(902, 'glucagonEnsayo', 'glucagon', 1.5)],
  };
}

describe('reglas de la revisión de la calibración (R16–R20, G26)', () => {
  const ensayo = conRuedasDeEnsayo(m);

  it('R16 · la tipo 1 bien tratada no sale en cetosis (G6): con la dosis que deja la glucemia entre −0,05 y +0,05, cetonas ≤ 0,10 y zona «normal»', () => {
    let mejor: { dosis: number; v: Record<string, number> } | undefined;
    for (let i = 40; i <= 100; i++) {
      const v = simular(ensayo, { deficitInsulina: 1, insulinaEnsayo: i / 100 }, 'estable').valores;
      if (!mejor || Math.abs(v.glucemia) < Math.abs(mejor.v.glucemia)) mejor = { dosis: i / 100, v };
    }
    const { dosis, v } = mejor!;
    expect(Math.abs(v.glucemia), `dosis ${dosis}`).toBeLessThanOrEqual(0.05);
    expect(v.cetonas, `dosis ${dosis}`).toBeLessThanOrEqual(0.1);
    expect(mapaGlucosaCetonas(v).zona).toBe('normal');
    // Si se queda corta de insulina, las cetonas vuelven (el glucagón abre el hígado cuando falta insulina).
    expect(simular(ensayo, { deficitInsulina: 1, insulinaEnsayo: dosis - 0.2 }, 'estable').valores.cetonas).toBeGreaterThan(v.cetonas + 0.1);
  });

  it('R17 · la acidosis es gradual (G7): en estado estable, bicarbonato «=» con el déficit en 0,6 y «↓» o más con 0,8', () => {
    expect(Math.abs(simular(m, { deficitInsulina: 0.6 }, 'estable').valores.bicarbonato)).toBeLessThan(UMBRAL_IGUAL);
    expect(simular(m, { deficitInsulina: 0.8 }, 'estable').valores.bicarbonato).toBeLessThanOrEqual(-UMBRAL_IGUAL);
    // Y no de golpe: con 0,8 no está ya en el fondo de la tipo 1 sin insulina.
    expect(simular(m, { deficitInsulina: 0.8 }, 'estable').valores.bicarbonato).toBeGreaterThan(simular(m, { deficitInsulina: 1 }, 'estable').valores.bicarbonato + 0.1);
  });

  it('R18 · el glucagón abre el grifo del glucógeno (G9): 416 ≥ 0,8; con glucagón de ensayo la glucogenólisis sube al menos 0,3 en «minutos» y no sube con el ayuno de «días» (depósito vacío, 419)', () => {
    expect(suma(416).intensidad).toBeGreaterThanOrEqual(0.8);
    const lleno = simular(ensayo, { glucagonEnsayo: 1 }, 'minutos').valores.glucogenolisis;
    expect(lleno).toBeGreaterThanOrEqual(0.3);
    const ayuno = simular(m, { ayuno: 1 }, 'dias').valores.glucogenolisis;
    const vacio = simular(ensayo, { ayuno: 1, glucagonEnsayo: 1 }, 'dias').valores.glucogenolisis;
    expect(vacio).toBeLessThanOrEqual(ayuno);
  });

  it('R20 · el músculo cuenta tras comer (G10): 429 ≥ 0,7', () => {
    expect(suma(429).intensidad).toBeGreaterThanOrEqual(0.7);
  });

  it('G19 · ninguna celda ni comparación a menos de 0,015 de su frontera', () => {
    const MARGEN = 0.015;
    const banda = (f: string): [number, number] =>
      f === '↑↑' ? [UMBRAL_DOBLE, Infinity] : f === '↑' ? [UMBRAL_IGUAL, UMBRAL_DOBLE] : f === '=' ? [-UMBRAL_IGUAL, UMBRAL_IGUAL] : f === '↓' ? [-UMBRAL_DOBLE, -UMBRAL_IGUAL] : [-Infinity, -UMBRAL_DOBLE];
    const estrechos: string[] = [];
    for (const { c, e } of filas)
      for (const x of comprobarExpectativa(m, c, e)) {
        const lo = Math.min(...x.esperado.map((f) => banda(f)[0]));
        const hi = Math.max(...x.esperado.map((f) => banda(f)[1]));
        if (Math.min(x.valor - lo, hi - x.valor) < MARGEN) estrechos.push(`caso ${c.id} ${e.escala} ${x.nodo}: ${x.valor.toFixed(3)}`);
      }
    for (const k of comparaciones) {
      const a = valoresDe(k.a)[k.nodo];
      const b = typeof k.b === 'number' ? k.b : valoresDe(k.b)[k.nodo];
      if ((k.tipo === 'mayor' ? a - (b + k.dif) : b - k.dif - a) < MARGEN) estrechos.push(`${k.regla}: ${k.texto}`);
    }
    expect(estrechos).toEqual([]);
  });

  it('ninguna celda pendiente (G17: la glucogenólisis del caso 13, «= o ↑»)', () => {
    for (const c of casosModelo) for (const e of c.esperado) expect(e.pendientes, `caso ${c.id}`).toBeUndefined();
  });
});

describe('mapa glucosa–cetonas (P5, C33)', () => {
  it('cortes en 0,15 y franja de 0,03', () => {
    expect([CORTE_MAPA, LIMITE_MAPA]).toEqual([0.15, 0.03]);
    expect(mapaGlucosaCetonas({ glucemia: 0.15, cetonas: 0.35, bicarbonato: -0.15 })).toMatchObject({ zona: 'hiperglucemia-cetosis', cetoacidosis: true });
    // G24: con las cetonas por debajo del umbral de la 442, el bicarbonato bajo no es cetoacidosis (el lactato, 443).
    expect(mapaGlucosaCetonas({ glucemia: 0.15, cetonas: 0.2, bicarbonato: -0.5 })).toMatchObject({ zona: 'hiperglucemia-cetosis', cetoacidosis: false });
    expect(mapaGlucosaCetonas({ glucemia: 0.149, cetonas: 0.149, bicarbonato: -0.5 })).toMatchObject({ zona: 'normal', cetoacidosis: false });
    expect(mapaGlucosaCetonas({ glucemia: -0.15, cetonas: 0, bicarbonato: 0 }).zona).toBe('hipoglucemia');
    expect(mapaGlucosaCetonas({ glucemia: 0, cetonas: 0.3, bicarbonato: 0 }).zona).toBe('cetosis');
    expect(cercaDelLimite(mapaGlucosaCetonas({ glucemia: 0, cetonas: 0.13, bicarbonato: 0 }))).toBe('cerca de la cetosis');
    expect(cercaDelLimite(mapaGlucosaCetonas({ glucemia: 0, cetonas: 0.16, bicarbonato: 0 }))).toBe('cetosis en el límite');
    expect(cercaDelLimite(mapaGlucosaCetonas({ glucemia: 0, cetonas: 0, bicarbonato: 0 }))).toBe('');
    // G24: la franja del bicarbonato, solo con las cetonas por encima del umbral de la 442.
    expect(cercaDelLimite(mapaGlucosaCetonas({ glucemia: 0.5, cetonas: 0.5, bicarbonato: -0.13 }))).toBe('cerca de la acidosis');
    expect(cercaDelLimite(mapaGlucosaCetonas({ glucemia: 0.5, cetonas: 0.5, bicarbonato: -0.16 }))).toBe('acidosis en el límite');
    expect(cercaDelLimite(mapaGlucosaCetonas({ glucemia: 0.5, cetonas: 0.3, bicarbonato: -0.13 }))).toBe('');
  });

  it('nombres de las zonas (G23): dicen siempre la glucosa y las cetonas; la cetoacidosis tiene los suyos', () => {
    expect(NOMBRE_ZONA).toEqual({
      normal: 'Glucosa normal, sin cetosis',
      hiperglucemia: 'Hiperglucemia sin cetosis',
      cetosis: 'Cetosis con glucosa normal',
      'hiperglucemia-cetosis': 'Hiperglucemia con cetosis',
      hipoglucemia: 'Hipoglucemia',
      'hipoglucemia-cetosis': 'Hipoglucemia con cetosis',
    });
    const p = (glucemia: number, cetonas: number, bicarbonato: number) => mapaGlucosaCetonas({ glucemia, cetonas, bicarbonato });
    expect(nombreMapa(p(0.6, 0.6, -0.5))).toBe('Cetoacidosis');
    expect(nombreMapa(p(0, 0.6, -0.5))).toBe('Cetoacidosis con glucosa normal');
    expect(nombreMapa(p(-0.3, 0.6, -0.5))).toBe('Cetoacidosis con glucosa baja');
    expect(nombreMapa(p(0.6, 0.25, 0))).toBe('Hiperglucemia con cetosis');
    expect(nombreMapa(p(0, 0, 0))).toBe('Glucosa normal, sin cetosis');
    expect(subtituloMapa(p(0.6, 0.6, -0.5))).toBe('cetonas altas y bicarbonato bajo: la sangre se acidifica');
    expect(subtituloMapa(p(0.6, 0.25, 0))).toBe('sin acidosis: el bicarbonato no baja');
    expect(subtituloMapa(p(0.6, 0, 0))).toBe('');
    // Los casos: el 4 y el 11, «Cetoacidosis»; el 10, hiperglucemia con cetosis sin acidosis; el 3, cetosis con glucosa normal.
    expect(nombreMapa(mapaGlucosaCetonas(valoresDe({ caso: 4 })))).toBe('Cetoacidosis');
    expect(nombreMapa(mapaGlucosaCetonas(valoresDe({ caso: 11 })))).toBe('Cetoacidosis');
    const c10 = mapaGlucosaCetonas(valoresDe({ caso: 10 }));
    expect([nombreMapa(c10), subtituloMapa(c10)]).toEqual(['Hiperglucemia con cetosis', 'sin acidosis: el bicarbonato no baja']);
    expect(nombreMapa(mapaGlucosaCetonas(valoresDe({ caso: 3 })))).toBe('Cetosis con glucosa normal');
  });

  for (const x of mapasEsperados) {
    const escala = caso(x.caso).esperado[x.fila ?? 0].escala;
    it(`caso ${x.caso} (${NOMBRE_ESCALA[escala]}): ${x.zona}${x.cetoacidosis ? ' con cetoacidosis' : ''}`, () => {
      const p = mapaGlucosaCetonas(valoresDe({ caso: x.caso, fila: x.fila }));
      expect(p.zona).toBe(x.zona);
      if (x.cetoacidosis !== undefined) expect(p.cetoacidosis).toBe(x.cetoacidosis);
      if (x.fueraDeLaFranja) expect(cercaDelLimite(p)).toBe('');
    });
  }
});
