import { describe, expect, it } from 'vitest';
import { avisoCetonas, avisoHipoglucemia, avisoNoEmpezar, enTope, notaPrecaucionSesion, notaTardiaSesion } from '../src/motor/avisos';
import { comprobarExpectativa } from '../src/motor/evaluar';
import { factorModula, flecha, simular } from '../src/motor/motor';
import type { Caso, Expectativa, Modelo, RelacionModula, RelacionSuma } from '../src/motor/tipos';
import { glucemia as m } from '../src/temas/glucemia';
import { insuficienciaCardiaca } from '../src/temas/insuficiencia-cardiaca';
import { hipertension } from '../src/temas/hipertension';
import { DOSIS_BASAL_T1 } from '../src/temas/glucemia/casos-tratamiento';
import { casosEjercicio, comparacionesEjercicio, limitesEjercicio } from '../src/temas/glucemia/casos-ejercicio';
import { CETONAS_ACIDOSIS, CORTE_MAPA, mapaGlucosaCetonas } from '../src/temas/glucemia/mapa';
import { PRECAUCION_TIPO2 } from '../src/temas/glucemia';
import { compararSituaciones, simularSituacion } from '../src/temas/insuficiencia-cardiaca/comparar';

/**
 * Fase G7c: el ejercicio de la glucemia (docs/glucemia/propuesta-g7.md con
 * X1–X30 de docs/glucemia/revision-g7-fable.md). El cambio de motor M1 (X2), las
 * relaciones 470–474, los casos 45–60 con sus comparaciones y límites, los
 * avisos y las notas de la sesión (X12–X16), los márgenes de J20 y las reglas y
 * límites de la revisión (X5, X6, X8, X9, X20, X23). La rejilla de convergencia
 * con la sesión está en tests/glucemia-convergencia.test.ts.
 */
const rel = (n: number) => m.relaciones.find((r) => r.n === n)!;
const T1 = { deficitInsulina: 1 };
const T1B = { ...T1, insulinaBasal: DOSIS_BASAL_T1 };
const T2 = { resistenciaInsulina: 1, deficitInsulina: 0.3 };
const T2_LEVE = { resistenciaInsulina: 0.6, deficitInsulina: 0.3 };
const filas = casosEjercicio.flatMap((c) => c.esperado.map((e, i) => ({ c, e, i })));
const entradas = (c: Caso, e: Expectativa) => ({ ...c.causas, ...c.farmacos, ...c.ejercicio, ...e.ajustes });
const sesion = (e: Record<string, number>, momento: 'durante' | 'despues' = 'durante', modelo: Modelo = m) => simular(modelo, e, 'estable', { momento });

/** El paciente justo antes de empezar y su reposo, con las entradas de la fila (la sesión, la de la fila o moderada). */
function antesDe(c: Caso, e: Expectativa) {
  const ent = entradas(c, e);
  const r = sesion({ ...ent, sesionAerobica: ent.sesionAerobica || 0.5 });
  return { antes: r.sinSesion!, reposo: r.base! };
}

describe('ejercicio de la glucemia: datos', () => {
  it('la sesión y el entrenamiento de la fase 5 (X1), la 94 tal cual y las 470–474', () => {
    expect(m.nodos.filter((n) => n.tipo === 'ejercicio').map((n) => n.id)).toEqual(['sesionAerobica', 'entrenoAerobico']);
    const ns = new Set(m.relaciones.map((r) => r.n));
    for (const n of [94, 470, 471, 472, 473, 474]) expect(ns.has(n), `relación ${n}`).toBe(true);
    for (const n of [95, 96, 97, 98, 99, 104, 105, 106, 107, 108, 109]) expect(ns.has(n), `relación ${n}`).toBe(false);
  });

  it('momentos: 94, 470 y 472 «durante», 473 «al terminar»; la 474 de estado estable; la 471 (cetonas ⊗ 470 y 473)', () => {
    expect([94, 470, 472].map((n) => rel(n).momento)).toEqual(['durante', 'durante', 'durante']);
    expect(rel(473).momento).toBe('despues');
    expect((rel(474) as RelacionSuma).tiempo).toBe('estable');
    const r471 = rel(471) as RelacionModula;
    expect([r471.tipo, r471.origen, r471.relaciones, r471.signo]).toEqual(['modula', 'cetonas', [470, 473], '-']);
  });

  it('calibración (X6, X8, X9): 470 en 1,7, 471 en 3,3, 472 en 0,8 desde 0,5, 473 en 0,68, 474 en 0,25', () => {
    expect((rel(470) as RelacionSuma).intensidad).toBe(1.7);
    expect((rel(471) as RelacionModula).intensidad).toBe(3.3);
    expect([(rel(472) as RelacionSuma).intensidad, (rel(472) as RelacionSuma).umbral]).toEqual([0.8, 0.5]);
    expect((rel(473) as RelacionSuma).intensidad).toBe(0.68);
    expect((rel(474) as RelacionSuma).intensidad).toBe(0.25);
    const r471 = rel(471) as RelacionModula;
    expect(factorModula(r471, 0)).toBe(1);
  });

  it('M1: la glucemia pone encima la comida, la insulina rápida y la glucosa oral; los otros temas, nada', () => {
    expect(m.sesion).toEqual({ encima: ['comida', 'insulinaRapida', 'glucosaOral'] });
    expect(hipertension.sesion).toBeUndefined();
    expect(insuficienciaCardiaca.sesion).toBeUndefined();
  });
});

describe('M1 (X2): lo que la sesión pone encima del reposo', () => {
  it('(a) sin `sesion.encima`, la sesión no da el estado «sin la sesión» (los otros temas, como siempre; las instantáneas lo vigilan)', () => {
    expect(simular(insuficienciaCardiaca, { danoMiocardio: 0.4, sesionAerobica: 0.5 }, 'estable', { momento: 'durante' }).sinSesion).toBeUndefined();
    expect(simular(hipertension, { sesionAerobica: 0.5 }, 'estable', { momento: 'durante' }).sinSesion).toBeUndefined();
  });

  const montajes: Record<string, number>[] = [T1B, { ...T1B, comida: 1, insulinaRapida: 0.6 }, { ...T1B, glucosaOral: 0.5 }, { ...T2, comida: 1 }, { insulinaRapida: 0.4 }];
  for (const e of montajes)
    it(`(b) con la sesión en 0, «Durante» = «Al terminar» = «sin la sesión»: ${JSON.stringify(e)}`, () => {
      const d = sesion({ ...e, sesionAerobica: 0 });
      const t = sesion({ ...e, sesionAerobica: 0 }, 'despues');
      for (const [id, v] of Object.entries(d.valores)) {
        expect(Math.abs(v - t.valores[id]), id).toBeLessThan(1e-6);
        expect(Math.abs(v - d.sinSesion![id]), id).toBeLessThan(1e-6);
      }
    });

  it('(c) con la sesión en 0 y nada encima, el resultado es el reposo', () => {
    for (const e of [T1B, T2, {}, { ...T2, metformina: 1 }]) {
      const d = sesion({ ...e, sesionAerobica: 0 });
      for (const [id, v] of Object.entries(d.base!)) expect(Math.abs(v - d.valores[id]), id).toBeLessThan(1e-4);
      expect(d.sinSesion).toEqual(d.base);
    }
  });

  it('(d) la 404 y la 431 siguen actuando en «Minutos»; en la sesión no (quitarlas no cambia nada)', () => {
    const sin = { ...m, relaciones: m.relaciones.filter((r) => r.n !== 404 && r.n !== 431) };
    expect(simular(m, { comida: 1 }, 'minutos').valores.glucemia - simular(sin, { comida: 1 }, 'minutos').valores.glucemia).toBeGreaterThan(0.1);
    for (const e of [{ ...T2, comida: 1, sesionAerobica: 0.5 }, { comida: 1, sesionAerobica: 0.8 }]) {
      const a = sesion(e), b = sesion(e, 'durante', sin);
      for (const [id, v] of Object.entries(a.valores)) expect(Math.abs(v - b.valores[id]), id).toBeLessThan(1e-12);
    }
  });

  it('el reposo de la sesión no lleva lo de encima; «sin la sesión» sí (la comida y el bolo cuentan)', () => {
    const r = sesion({ ...T2, comida: 1, sesionAerobica: 0.5 });
    expect(Math.abs(r.base!.glucemia - simular(m, T2, 'estable').valores.glucemia)).toBeLessThan(1e-9);
    expect(r.sinSesion!.glucemia - r.base!.glucemia).toBeGreaterThan(0.2);
  });

  it('la sesión parte del estado estable tratado (D3): la tipo 1 con su basal', () => {
    const r = sesion({ ...T1B, sesionAerobica: 0.5 });
    expect(Math.abs(r.base!.glucemia - simular(m, T1B, 'estable').valores.glucemia)).toBeLessThan(1e-9);
  });
});

describe('los casos de ejercicio (45–60)', () => {
  it('son 16, del 45 al 60', () => expect(casosEjercicio.map((c) => c.id)).toEqual(Array.from({ length: 16 }, (_, i) => 45 + i)));

  for (const c of casosEjercicio) {
    describe(`${c.id}. ${c.nombre}`, () => {
      c.esperado.forEach((e, i) => {
        const titulo = `${e.condicion ?? e.escala} [${i}]`;
        it(titulo, () => {
          const r = comprobarExpectativa(m, c, e);
          const obtenido = Object.fromEntries(r.map((x) => [x.nodo, x.ok ? 'ok' : `${x.obtenido} (${x.valor.toFixed(3)}), esperado ${x.esperado.join(' o ')}`]));
          expect(obtenido).toEqual(Object.fromEntries(r.map((x) => [x.nodo, 'ok'])));
          expect(simularSituacion(m, { caso: c.id, expectativa: i }).convergido).toBe(true);
        });
        if ([e.avisoHipoglucemia, e.avisoCetonas, e.avisoNoEmpezar, e.notaPrecaucion, e.notaTardia].some((x) => x !== undefined))
          it(`${titulo}: avisos y notas`, () => {
            const v = simularSituacion(m, { caso: c.id, expectativa: i }).valores;
            const ent = entradas(c, e);
            const momento = e.momento ?? 'antes';
            const { antes, reposo } = antesDe(c, e);
            if (e.avisoHipoglucemia !== undefined) expect(avisoHipoglucemia(m.avisos!, ent, v, momento)?.nivel ?? 'no', `glucemia ${v.glucemia.toFixed(3)}`).toBe(e.avisoHipoglucemia);
            if (e.avisoCetonas !== undefined) expect(avisoCetonas(m.avisos!, ent, v)?.tipo ?? 'no').toBe(e.avisoCetonas);
            if (e.avisoNoEmpezar !== undefined) expect(avisoNoEmpezar(m.avisos!, ent, antes, reposo)?.motivo ?? 'no').toBe(e.avisoNoEmpezar);
            if (e.notaPrecaucion !== undefined) expect(!!notaPrecaucionSesion(m.avisos!, ent, momento, antes, reposo), `antes ${antes.glucemia.toFixed(3)}`).toBe(e.notaPrecaucion);
            if (e.notaTardia !== undefined) expect(!!notaTardiaSesion(m.avisos!, ent, momento, antes, reposo)).toBe(e.notaTardia);
          });
      });
      for (const comp of comparacionesEjercicio.filter((x) => x.caso === c.id))
        it(comp.texto, () => {
          const r = compararSituaciones(m, comp);
          expect(r.ok, `${r.a.toFixed(3)} frente a ${r.b.toFixed(3)} (margen ${r.margen.toFixed(3)})`).toBe(true);
        });
      for (const l of limitesEjercicio.filter((x) => x.caso === c.id))
        it(l.texto, () => {
          const s = { caso: c.id, expectativa: l.expectativa ?? 0, ...(l.sinSesion ? { sinSesionDe: true as const } : {}) };
          const v = simularSituacion(m, s).valores[l.nodo];
          if (l.menor !== undefined) expect(v).toBeLessThan(l.menor);
          if (l.mayor !== undefined) expect(v).toBeGreaterThan(l.mayor);
        });
    });
  }

  it('topes: solo el glucógeno vacío del ayuno de los casos 56 y 60, declarado (en la sesión el glucógeno no se mueve)', () => {
    for (const { c, i } of filas)
      for (const id of enTope(simularSituacion(m, { caso: c.id, expectativa: i }).valores, m.avisos!)) expect(c.topes?.[id], `caso ${c.id} [${i}]: ${id}`).toBeDefined();
    expect(casosEjercicio.filter((c) => c.topes).map((c) => c.id)).toEqual([56, 60]);
  });

  it('X23: en ningún caso salen a la vez el aviso de cetoacidosis y el de «no empezar»', () => {
    for (const { c, e, i } of filas) {
      if (!(entradas(c, e).sesionAerobica > 0)) continue;
      const v = simularSituacion(m, { caso: c.id, expectativa: i }).valores;
      const { antes, reposo } = antesDe(c, e);
      expect(!!avisoCetonas(m.avisos!, entradas(c, e), v) && !!avisoNoEmpezar(m.avisos!, entradas(c, e), antes, reposo), `caso ${c.id} [${i}]`).toBe(false);
    }
  });

  it('«En la consulta de fisioterapia»: la sesión y el entrenamiento la tienen; cada caso, su «Qué mirar»', async () => {
    const { fichas } = await import('../src/temas/glucemia/fichas');
    const { queMirar } = await import('../src/temas/glucemia/vista');
    for (const id of ['sesionAerobica', 'entrenoAerobico']) expect(fichas[id]?.consulta, id).toBeTruthy();
    for (const c of casosEjercicio) expect(queMirar[c.id], `caso ${c.id}`).toBeTruthy();
  });
});

describe('márgenes (J20): 0,015 en celdas y comparaciones; 0,03 en lo que decide un aviso o una nota', () => {
  it('ninguna celda a menos de 0,015 de una frontera que la cambie de flecha aceptada a no aceptada', () => {
    const malas: string[] = [];
    for (const { c, e } of filas)
      for (const r of comprobarExpectativa(m, c, e))
        if (![r.valor - 0.015, r.valor + 0.015].every((x) => r.esperado.includes(flecha(x)))) malas.push(`caso ${c.id} ${e.condicion} ${r.nodo}: ${r.valor.toFixed(3)}`);
    expect(malas).toEqual([]);
  });

  it('ninguna comparación con menos de 0,015 de margen', () => {
    const malas = comparacionesEjercicio.map((k) => ({ k, r: compararSituaciones(m, k) })).filter(({ r }) => r.margen < 0.015)
      .map(({ k, r }) => `caso ${k.caso}: ${k.texto} (${r.margen.toFixed(3)})`);
    expect(malas).toEqual([]);
  });

  it('avisos y notas: el valor que decide, al menos a 0,03 de su umbral', () => {
    const a = m.avisos!.sesionGlucemia!;
    const malas: string[] = [];
    const lejos = (x: number, umbral: number, quien: string) => Math.abs(x - umbral) < 0.03 && malas.push(`${quien}: ${x.toFixed(3)} frente a ${umbral}`);
    for (const { c, e, i } of filas) {
      const quien = `caso ${c.id} [${i}]`;
      const v = simularSituacion(m, { caso: c.id, expectativa: i }).valores;
      const conFarmaco = a.farmacos.some((id) => (entradas(c, e)[id] ?? 0) >= 0.15);
      if (e.avisoHipoglucemia !== undefined && conFarmaco) {
        lejos(v.glucemia, -CORTE_MAPA, `${quien} glucemia`);
        lejos(v.glucemia, -0.3, `${quien} glucemia (grado)`);
      }
      if (e.avisoNoEmpezar !== undefined || e.notaPrecaucion !== undefined) {
        const { antes, reposo } = antesDe(c, e);
        lejos(antes.glucemia, a.glucosaBaja, `${quien} glucemia de antes`);
        // G7e (K8): el umbral del tramo del paciente (la tipo 1 o los demás).
        const tramo = (entradas(c, e)[a.precaucion.deficit.causa] ?? 0) >= a.precaucion.deficit.minimo ? a.precaucion.tipo1 : a.precaucion.otros;
        if (e.notaPrecaucion !== undefined) lejos(antes.glucemia, tramo.hasta, `${quien} glucemia de antes (nota)`);
        lejos(reposo.cetonas, a.cetosis, `${quien} cetonas de reposo`);
        if (reposo.cetonas >= a.cetosis) lejos(antes.glucemia, a.hiperglucemia, `${quien} glucemia de antes (texto)`);
      }
    }
    expect(malas).toEqual([]);
  });
});

describe('reglas y límites de la revisión', () => {
  it('X5 · sin nada encima, más intensidad baja más la glucosa (tipo 1 con basal, tipo 2, sano al terminar no sube)', () => {
    for (const p of [T1B, T2, { ...T2, sulfonilurea: 1 }]) {
      let previa = Infinity;
      for (const s of [0, 0.2, 0.5, 0.8, 1]) {
        const g = sesion({ ...p, sesionAerobica: s }).valores.glucemia;
        expect(g, `${JSON.stringify(p)} sesión ${s}`).toBeLessThanOrEqual(previa + 1e-9);
        previa = g;
      }
    }
  });

  it('X9 · el sano: ninguna intensidad ni momento lo mueve más de 0,12', () => {
    for (const s of [0.2, 0.35, 0.5, 0.8, 1]) for (const mo of ['durante', 'despues'] as const)
      expect(Math.abs(sesion({ sesionAerobica: s }, mo).valores.glucemia), `sesión ${s} ${mo}`).toBeLessThan(0.12);
  });

  it('X6 (c) · la 471 no cambia nada sin cetosis: con las cetonas de reposo en 0, quitarla no cambia la sesión del sano', () => {
    const sin = { ...m, relaciones: m.relaciones.filter((r) => r.n !== 471) };
    for (const mo of ['durante', 'despues'] as const) expect(Math.abs(sesion({ sesionAerobica: 0.5 }, mo).valores.glucemia - sesion({ sesionAerobica: 0.5 }, mo, sin).valores.glucemia)).toBeLessThan(1e-9);
  });

  it('X20 (1) · tipo 2 y tipo 2 leve, sedentarias, con metformina, GLP-1 e iSGLT2 y la sesión moderada: glucemia ≥ −0,12 durante y al terminar', () => {
    for (const p of [T2, T2_LEVE]) for (let mascara = 0; mascara < 8; mascara++) {
      const e: Record<string, number> = { ...p, sesionAerobica: 0.5 };
      ['metformina', 'glp1', 'isglt2'].forEach((id, i) => { if (mascara & (1 << i)) e[id] = 1; });
      for (const mo of ['durante', 'despues'] as const) expect(sesion(e, mo).valores.glucemia, `${JSON.stringify(e)} ${mo}`).toBeGreaterThan(-0.12);
    }
  });

  // X20 (2) pedía −0,25. Con la 473 en 0,68 el extremo de la rejilla (déficit 0,3 con los tres fármacos, entrenado, tras la
  // sesión vigorosa) llega a −0,253: el límite se escribe en −0,26 y se dice en calibracion.md (G7c).
  // G7e (K5 de docs/glucemia/revision-g7b-fable.md): −0,26 deja de ser desviación y es el límite; con resistencia
  // (tipo 2 y tipo 2 leve), el mínimo es ≥ −0,22 (con la 473 en 0,68, −0,193).
  it('X20 (2) · sin insulina ni sulfonilurea, ninguna sesión de una persona con diabetes baja de −0,26 (con resistencia, de −0,22), y nunca sale el aviso de hipoglucemia', () => {
    for (const p of [T2, T2_LEVE, { deficitInsulina: 0.3 }]) for (let mascara = 0; mascara < 8; mascara++)
      for (const entreno of [0, 1]) for (const s of [0.35, 0.5, 0.8, 1]) for (const mo of ['durante', 'despues'] as const) {
        const e: Record<string, number> = { ...p, sesionAerobica: s, entrenoAerobico: entreno };
        ['metformina', 'glp1', 'isglt2'].forEach((id, i) => { if (mascara & (1 << i)) e[id] = 1; });
        const v = sesion(e, mo).valores;
        expect(v.glucemia, `${JSON.stringify(e)} ${mo}`).toBeGreaterThan('resistenciaInsulina' in p ? -0.22 : -0.26);
        expect(avisoHipoglucemia(m.avisos!, e, v, mo)).toBeUndefined();
      }
  }, 60000);

  // G7e (K6): con el entrenamiento, la regla de J7 deja de cumplirse fuera de los pacientes (el sano con metformina y
  // GLP-1, entrenado, queda en −0,17 en reposo). Límite declarado en las fichas de la sesión y del entrenamiento; el test,
  // acotado a los pacientes: la tipo 2 y la tipo 2 leve, entrenadas, con cualquier combinación de los tres fármacos.
  it('K6 · tipo 2 y tipo 2 leve entrenadas, con metformina, GLP-1 o iSGLT2: reposo > −0,13 y sin «Glucosa baja: no empezar»', () => {
    for (const p of [T2, T2_LEVE]) for (let mascara = 0; mascara < 8; mascara++) for (const entreno of [0.5, 1]) {
      const e: Record<string, number> = { ...p, entrenoAerobico: entreno };
      ['metformina', 'glp1', 'isglt2'].forEach((id, i) => { if (mascara & (1 << i)) e[id] = 1; });
      const reposo = simular(m, e, 'estable').valores;
      expect(reposo.glucemia, JSON.stringify(e)).toBeGreaterThan(-0.13);
      for (const s of [0.2, 0.5, 1]) {
        const r = sesion({ ...e, sesionAerobica: s });
        const motivo = avisoNoEmpezar(m.avisos!, { ...e, sesionAerobica: s }, r.sinSesion!, r.base!)?.motivo;
        expect(motivo === 'glucosaBaja' || motivo === 'glucosaMuyBaja', `${JSON.stringify(e)} sesión ${s}`).toBe(false);
      }
    }
  }, 60000);

  it('K6 · el límite, dicho: el sano entrenado con metformina y GLP-1 baja de −0,15 en reposo (si deja de pasar, revisar las fichas)', () => {
    expect(simular(m, { metformina: 1, glp1: 1, entrenoAerobico: 1 }, 'estable').valores.glucemia).toBeLessThan(-0.15);
  });

  it('X8 · el bicarbonato de la sesión vigorosa del sano, al menos 0,1 por encima del de la cetoacidosis del 52b', () => {
    const sano = simularSituacion(m, { caso: 46, expectativa: 0 }).valores.bicarbonato;
    const b52 = simularSituacion(m, { caso: 52, expectativa: 2 }).valores.bicarbonato;
    expect(sano - b52).toBeGreaterThan(0.1);
  });

  it('X8 · con las cetonas de reposo por debajo de 0,32, ninguna sesión hace cetoacidosis en el mapa', () => {
    for (let basal = 0.45; basal <= 1.001; basal += 0.01) for (const extra of [{}, { ayuno: 1 }, { estresAgudo: 0.7 }] as Record<string, number>[]) {
      const p = { ...T1, ...extra, insulinaBasal: basal };
      if (simular(m, p, 'estable').valores.cetonas >= 0.32) continue;
      for (const s of [0.5, 1]) expect(mapaGlucosaCetonas(sesion({ ...p, sesionAerobica: s }).valores).cetoacidosis, `${JSON.stringify(p)} sesión ${s}`).toBe(false);
    }
    expect(CETONAS_ACIDOSIS).toBe(0.35);
  }, 30000); // Cerca de 5 s en una máquina lenta de GitHub.

  it('X13 · el aviso de «no empezar» en matriz: glucemia × cetonas × diabetes', () => {
    const a = m.avisos!;
    const motivo = (g: number, k: number, ent: Record<string, number>, b = 0) =>
      avisoNoEmpezar(a, { ...ent, sesionAerobica: 0.5 }, { glucemia: g, cetonas: k }, { glucemia: g, cetonas: k, bicarbonato: b })?.motivo ?? 'no';
    expect(motivo(-0.35, 0, {})).toBe('glucosaMuyBaja');
    expect(motivo(-0.2, 0, {})).toBe('glucosaBaja');
    expect(motivo(-0.1, 0.3, {})).toBe('no');
    for (const ent of [{ deficitInsulina: 1 }, { resistenciaInsulina: 0.6 }, { metformina: 1 }, { isglt2: 1 }, { insulinaBasal: 0.5 }] as Record<string, number>[]) {
      expect(motivo(0.3, 0.2, ent)).toBe('cetonasGlucosaAlta');
      expect(motivo(0, 0.2, ent)).toBe('cetonas');
      expect(motivo(0.3, 0.1, ent)).toBe('no');
      expect(motivo(0.6, 0.5, ent, -0.4)).toBe('no');
    }
    expect(avisoNoEmpezar(a, { deficitInsulina: 1 }, { glucemia: -0.4, cetonas: 0.3 })).toBeUndefined();
  });

  it('X14 · la nota de precaución en matriz: glucemia de antes × fármaco × sesión × momento', () => {
    const a = m.avisos!;
    const nota = (g: number, ent: Record<string, number>, s: number, mo: 'antes' | 'durante' | 'despues' = 'durante') =>
      !!notaPrecaucionSesion(a, { ...ent, sesionAerobica: s }, mo, { glucemia: g });
    for (const f of [{ insulinaBasal: 0.7 }, { insulinaRapida: 0.3 }, { sulfonilurea: 1 }] as Record<string, number>[]) {
      expect(nota(0, f, 0.5)).toBe(true);
      expect(nota(0, f, 0.5, 'antes')).toBe(true);
      expect(nota(0, f, 0.5, 'despues')).toBe(false);
      expect(nota(0.2, f, 0.5)).toBe(false);
      expect(nota(-0.2, f, 0.5)).toBe(false);
      expect(nota(0, f, 0.2)).toBe(false);
    }
    expect(nota(0, { metformina: 1 }, 0.5)).toBe(false);
    expect(nota(0, { insulinaBasal: 0.1 }, 0.5)).toBe(false);
  });

  it('K8 · la nota de precaución en matriz: tipo 1 y tipo 2 × glucemia de antes × fármaco (dos tramos, +0,15 y +0,06)', () => {
    const a = m.avisos!;
    const p = a.sesionGlucemia!.precaucion;
    expect([p.deficit.causa, p.deficit.minimo, p.tipo1.hasta, p.otros.hasta]).toEqual(['deficitInsulina', 0.5, CORTE_MAPA, PRECAUCION_TIPO2]);
    expect(PRECAUCION_TIPO2).toBe(0.06);
    const nota = (g: number, ent: Record<string, number>) => notaPrecaucionSesion(a, { ...ent, sesionAerobica: 0.5 }, 'durante', { glucemia: g });
    const tipo1: Record<string, number>[] = [{ ...T1, insulinaBasal: 0.7 }, { deficitInsulina: 0.5, insulinaRapida: 0.3 }];
    const otros: Record<string, number>[] = [{ ...T2, sulfonilurea: 1 }, { ...T2_LEVE, insulinaBasal: 0.5 }, { ...T2, insulinaRapida: 0.3 }, { deficitInsulina: 0.3, sulfonilurea: 1 }];
    for (const ent of tipo1) {
      for (const g of [-0.12, 0, 0.03, 0.09, 0.12]) expect(nota(g, ent)?.texto, `${JSON.stringify(ent)} ${g}`).toBe(p.tipo1.texto);
      for (const g of [0.18, 0.3]) expect(nota(g, ent), `${JSON.stringify(ent)} ${g}`).toBeUndefined();
    }
    for (const ent of otros) {
      for (const g of [-0.12, -0.05, 0.03]) expect(nota(g, ent)?.texto, `${JSON.stringify(ent)} ${g}`).toBe(p.otros.texto);
      for (const g of [0.09, 0.12, 0.3]) expect(nota(g, ent), `${JSON.stringify(ent)} ${g}`).toBeUndefined();
    }
    for (const ent of [T2, { ...T2, metformina: 1 }, T1]) expect(nota(0, ent), JSON.stringify(ent)).toBeUndefined();
    expect(p.tipo1.texto).toContain('126–180 mg/dL');
    expect(p.otros.texto).toContain('100 mg/dL');
  });

  it('K7 · en ningún caso salen a la vez un aviso de «no empezar» (o la cetoacidosis de reposo) y una nota de la sesión', () => {
    const a = m.avisos!;
    for (const { c, e, i } of filas) {
      const ent = entradas(c, e);
      if (!(ent.sesionAerobica > 0)) continue;
      const { antes, reposo } = antesDe(c, e);
      const callada = !!avisoNoEmpezar(a, ent, antes, reposo) || mapaGlucosaCetonas(reposo).cetoacidosis;
      for (const mo of ['antes', 'durante', 'despues'] as const) {
        const notas = !!notaPrecaucionSesion(a, ent, mo, antes, reposo) || !!notaTardiaSesion(a, ent, mo, antes, reposo);
        if (callada) expect(notas, `caso ${c.id} [${i}] ${mo}`).toBe(false);
      }
    }
  });

  it('K7 · al terminar, sin la nota tardía en los casos 52 y 59 (llevan insulina y la sesión moderada: sin K7, saldría)', () => {
    const a = m.avisos!;
    for (const id of [52, 59]) {
      const c = casosEjercicio.find((x) => x.id === id)!;
      const e = c.esperado[1];
      const ent = entradas(c, e);
      const { antes, reposo } = antesDe(c, e);
      expect(notaTardiaSesion(a, ent, 'despues'), `caso ${id} sin el estado`).toBeDefined();
      expect(notaTardiaSesion(a, ent, 'despues', antes, reposo), `caso ${id}`).toBeUndefined();
    }
  });

  it('K7 · matriz: con «no empezar» (cualquier motivo) o con cetoacidosis en reposo, ninguna nota', () => {
    const a = m.avisos!;
    const ent = { ...T1, insulinaBasal: 0.7, sesionAerobica: 0.5 };
    const notas = (antes: Record<string, number>, reposo: Record<string, number>) =>
      (['antes', 'durante', 'despues'] as const).some((mo) => !!notaPrecaucionSesion(a, ent, mo, antes, reposo) || !!notaTardiaSesion(a, ent, mo, antes, reposo));
    expect(notas({ glucemia: 0, cetonas: 0 }, { glucemia: 0, cetonas: 0 })).toBe(true);
    for (const [g, k] of [[-0.35, 0], [-0.2, 0], [0.05, 0.2], [0.3, 0.2]]) expect(notas({ glucemia: g, cetonas: k }, { glucemia: g, cetonas: k }), `${g} ${k}`).toBe(false);
    expect(notas({ glucemia: 0.05, cetonas: 0.5 }, { glucemia: 0.05, cetonas: 0.5, bicarbonato: -0.4 })).toBe(false);
  });

  it('X15 · la hipoglucemia en la sesión con el texto de la sala; fuera de ella, el de siempre', () => {
    const fuera = avisoHipoglucemia(m.avisos!, { insulinaBasal: 0.7 }, { glucemia: -0.2 })!;
    const dentro = avisoHipoglucemia(m.avisos!, { insulinaBasal: 0.7 }, { glucemia: -0.2 }, 'durante')!;
    expect(dentro.nivel).toBe(fuera.nivel);
    expect(dentro.texto).not.toBe(fuera.texto);
    expect(avisoHipoglucemia(m.avisos!, { insulinaBasal: 0.7 }, { glucemia: -0.35 }, 'despues')!.titulo).toBe('Hipoglucemia importante en la sesión');
  });

  it('X16 · la nota tardía: «Al terminar», con insulina o sulfonilurea y la sesión moderada o más', () => {
    const a = m.avisos!;
    expect(!!notaTardiaSesion(a, { insulinaBasal: 0.7, sesionAerobica: 0.5 }, 'despues')).toBe(true);
    expect(!!notaTardiaSesion(a, { insulinaBasal: 0.7, sesionAerobica: 0.5 }, 'durante')).toBe(false);
    expect(!!notaTardiaSesion(a, { insulinaBasal: 0.7, sesionAerobica: 0.2 }, 'despues')).toBe(false);
    expect(!!notaTardiaSesion(a, { metformina: 1, sesionAerobica: 1 }, 'despues')).toBe(false);
  });
});

describe('banda de amortiguación', () => {
  it('las flechas de los casos de ejercicio no cambian con la amortiguación 0,1 y 0,2', () => {
    for (const amortiguacion of [0.1, 0.2]) {
      const otro = { ...m, parametros: { ...m.parametros, amortiguacion } };
      for (const { c, e } of filas)
        for (const x of comprobarExpectativa(otro, c, e))
          expect(x.ok, `amortiguación ${amortiguacion}, caso ${c.id} ${x.nodo} ${x.valor.toFixed(3)}`).toBe(true);
    }
  }, 60000);
});
