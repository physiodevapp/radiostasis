import { describe, expect, it } from 'vitest';
import { relacionDe } from '../src/fisiologia';
import { avisoPotasioAlto, enTope, interaccionesActivas } from '../src/motor/avisos';
import { comprobarExpectativa } from '../src/motor/evaluar';
import { bloqueoEnEscala, encimaDeHoras, relacionActiva, simular, tieneHoras } from '../src/motor/motor';
import type { RelacionBloquea, RelacionSuma } from '../src/motor/tipos';
import { insuficienciaCardiaca as m } from '../src/temas/insuficiencia-cardiaca';
import { casosTratamiento, comparaciones, conTope, perfilesTratamiento, sinTope } from '../src/temas/insuficiencia-cardiaca/casos-tratamiento';
import { compararSituaciones, simularSituacion } from '../src/temas/insuficiencia-cardiaca/comparar';
import { perfilHemodinamico } from '../src/temas/insuficiencia-cardiaca/perfil';

/**
 * Fase IC6b: tratamientos de la insuficiencia cardíaca, «horas» y avisos
 * (docs/insuficiencia-cardiaca/propuesta-ic6.md, v0.2, con J1–J24 de
 * docs/insuficiencia-cardiaca/revision-ic6-fable.md). Las celdas de los casos
 * 16–40, sus comparaciones («frente a» otro caso, la partida o las mismas horas
 * sin tratar), los parámetros atados y los avisos.
 */
const TRATAMIENTOS = ['arni', 'ieca', 'ara2', 'betabloqueante', 'espironolactona', 'isglt2', 'diureticoAsa', 'tiazida', 'asaIntravenosa', 'nitroglicerina'];
const PILARES = { arni: 1, betabloqueante: 1, espironolactona: 1, isglt2: 1 };
const rel = (n: number) => m.relaciones.find((r) => r.n === n)!;
const bloq = (n: number) => rel(n) as RelacionBloquea;
const suma = (n: number) => rel(n) as RelacionSuma;

describe('tratamientos: datos', () => {
  it('10 tratamientos con rueda de 0 a 1 (J16): 4 pilares (con el IECA y el ARA-II), 2 diuréticos y 2 intravenosos', () => {
    const t = m.nodos.filter((n) => n.tipo === 'farmaco');
    expect(t.map((n) => n.id)).toEqual(TRATAMIENTOS);
    for (const n of t) expect([n.rango, n.etiquetas], n.id).toEqual([[0, 1], ['sin', 'dosis plena']]);
    expect(m.nodos.find((n) => n.id === 'espironolactona')!.nombre).toBe('Antagonista de mineralocorticoides');
  });

  it('las 20 relaciones nuevas (350–369) y las reutilizadas 82–85, 87–89, 91 y 248; sin el calcioantagonista, el alfabloqueante ni la 246 (J12, J17)', () => {
    const ns = new Set(m.relaciones.map((r) => r.n));
    for (let n = 350; n <= 369; n++) expect(ns.has(n), `relación ${n}`).toBe(true);
    for (const n of [82, 83, 84, 85, 87, 88, 89, 91, 248]) expect(ns.has(n), `relación ${n}`).toBe(true);
    for (const n of [86, 90, 92, 93, 246]) expect(ns.has(n), `relación ${n}`).toBe(false);
  });

  it('las listas de bloqueo de la biblioteca no se amplían (C40): se filtran a las del tema', () => {
    expect(bloq(88).relaciones).toEqual([27, 28, 29, 30, 31, 74]);
    expect(bloq(89).relaciones).toEqual([23, 51, 52]);
    expect(bloq(91).relaciones).toEqual([34]);
    expect(bloq(352).relaciones).toEqual([...bloq(88).relaciones, 329]);
    // La biblioteca, igual que antes.
    expect((relacionDe(88) as RelacionBloquea).relaciones).toEqual([27, 28, 29, 30, 31, 32, 74]);
    expect((relacionDe(88) as RelacionBloquea).maximo).toBe(0.35);
  });

  it('un eje, una fracción (J6): la 87, la 88, la 350 y la 352, el mismo máximo', () => {
    const f = bloq(87).maximo;
    for (const n of [88, 350, 352]) expect(bloq(n).maximo, `relación ${n}`).toBe(f);
  });

  it('354 = 353 × 336 (J7)', () => {
    expect(suma(354).intensidad).toBeCloseTo(suma(353).intensidad * suma(336).intensidad, 12);
    expect([suma(353).signo, suma(354).signo, suma(354).destino]).toEqual(['+', '-', 'ntprobnp']);
  });

  it('los bloqueos de la 302 que van juntos suman como mucho 0,6, con el orden 364 ≥ 362 ≥ 360 = 361 > 363 y 357 (J5)', () => {
    const x = (n: number) => bloq(n).maximo;
    for (const n of [357, 360, 361, 362, 363, 364]) expect(bloq(n).relaciones, `relación ${n}`).toEqual([302]);
    expect(Math.max(x(360), x(361), x(362)) + x(364) + x(363) + x(357)).toBeLessThanOrEqual(0.6 + 1e-12);
    expect(x(364)).toBeGreaterThanOrEqual(x(362));
    expect(x(362)).toBeGreaterThanOrEqual(x(360));
    expect(x(360)).toBe(x(361));
    for (const n of [363, 357]) expect(x(n), `relación ${n}`).toBeLessThan(x(360));
  });

  it('la búsqueda no apaga ningún pilar: su acción principal, al menos 0,1 (J24)', () => {
    for (const n of [87, 89, 91, 351, 359, 362, 364]) expect(bloq(n).maximo, `relación ${n}`).toBeGreaterThanOrEqual(0.1);
  });

  it('la 359 bloquea la 301 solo desde el estado estable (J9); la 358, la frecuencia de la fibrilación, que es una causa (J10)', () => {
    expect([bloq(359).relaciones, bloq(359).desde]).toEqual([[301], 'estable']);
    for (const e of ['minutos', 'horas', 'dias'] as const) expect(bloqueoEnEscala(bloq(359), e), e).toBe(false);
    expect(bloqueoEnEscala(bloq(359), 'estable')).toBe(true);
    expect(bloq(358).relaciones).toEqual([308, 310]);
    expect(m.nodos.find((n) => n.id === 'fibrilacionAuricular')!.tipo).toBe('causa');
  });

  it('el asa y la nitroglicerina intravenosas solo actúan en «horas» (365–369)', () => {
    for (let n = 365; n <= 369; n++) {
      for (const e of ['minutos', 'dias', 'estable'] as const) expect(relacionActiva(rel(n), e), `${n} en ${e}`).toBe(false);
      expect(relacionActiva(rel(n), 'horas'), `${n} en horas`).toBe(true);
    }
  });

  it('«horas» (J1, J3): el tema la tiene, y la fibrilación se pone encima de la partida', () => {
    expect(tieneHoras(m)).toBe(true);
    expect(m.horas?.desencadenantes).toEqual(['fibrilacionAuricular']);
    expect(encimaDeHoras(m).has('fibrilacionAuricular')).toBe(true);
    const r = simular(m, { fibrilacionAuricular: 1 }, 'horas', { partida: 'cronica' });
    expect(r.base!.fc).toBe(0);
    expect(r.valores.fc).toBeGreaterThan(0.5);
  });

  it('el caso 16 con los pilares a 0 es el 38 (el abandono)', () => {
    const a = simular(m, { danoMiocardio: 0.6, arni: 0, betabloqueante: 0, espironolactona: 0, isglt2: 0 }, 'estable').valores;
    const b = simular(m, { danoMiocardio: 0.6 }, 'estable').valores;
    expect(a).toEqual(b);
  });
});

describe('los casos de tratamiento (16–40)', () => {
  it('son 25, del 16 al 40', () => expect(casosTratamiento.map((c) => c.id)).toEqual(Array.from({ length: 25 }, (_, i) => 16 + i)));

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
      });
      for (const comp of comparaciones.filter((x) => x.caso === c.id)) {
        if (comp.pendiente) it.skip(`${comp.texto}: pendiente (${comp.pendiente.slice(0, 60)}…)`, () => {});
        else
          it(comp.texto, () => {
            const r = compararSituaciones(m, comp);
            expect(r.ok, `${r.a.toFixed(3)} frente a ${r.b.toFixed(3)} (margen ${r.margen.toFixed(3)})`).toBe(true);
          });
      }
    });
  }

  it('topes: sin tope donde la tabla lo pide y con tope donde es la lección', () => {
    for (const t of sinTope) expect(enTope(simularSituacion(m, { caso: t.caso, expectativa: t.expectativa }).valores, m.avisos!), t.texto).not.toContain('sodio');
    for (const t of conTope) expect(enTope(simularSituacion(m, { caso: t.caso, expectativa: t.expectativa }).valores, m.avisos!), t.texto).toContain('sodio');
  });

  for (const [id, perfil] of Object.entries(perfilesTratamiento))
    it(`perfil del caso ${id}: ${[perfil].flat().join(' o ')}`, () =>
      expect([perfil].flat()).toContain(perfilHemodinamico(simularSituacion(m, { caso: Number(id) }).valores).perfil));
});

describe('límites conocidos (K1, K5)', () => {
  it('K1: en el caso 21, la angiotensina II con el IECA queda al menos 0,08 más baja que con el ARA-II (con el suelo del eje en 0,1, las dos son «=»)', () => {
    const ieca = simularSituacion(m, { caso: 21, expectativa: 0 }).valores.angII;
    const ara2 = simularSituacion(m, { caso: 21, expectativa: 1 }).valores.angII;
    expect(ara2 - ieca).toBeGreaterThanOrEqual(0.08);
  });

  it('K5 (J13): con el iSGLT2, la presión de llenado de la FE conservada (caso 32) no es más alta que en el 6 y cambia menos de 0,03', () => {
    const c32 = simularSituacion(m, { caso: 32 }).valores.presionLlenado;
    const c6 = simular(m, { edad: 1, hipertensionCronica: 0.6 }, 'estable').valores.presionLlenado;
    expect(c32).toBeLessThanOrEqual(c6);
    expect(c6 - c32).toBeLessThan(0.03);
  });
});

describe('el sano con los tratamientos (J24)', () => {
  it('con cada pilar solo, el volumen extracelular se queda en «=»', () => {
    for (const f of ['ieca', 'ara2', 'arni', 'betabloqueante', 'espironolactona', 'isglt2'])
      expect(simular(m, { [f]: 1 }, 'estable').valores.vec, f).toBeGreaterThan(-0.15);
  });

  it('el betabloqueante no mejora la contractilidad de un corazón sano ni la del ventrículo rígido (J9)', () => {
    expect(simular(m, { betabloqueante: 1 }, 'estable').valores.contractilidad).toBeLessThan(0.15);
    expect(simular(m, { edad: 1, hipertensionCronica: 0.6, betabloqueante: 1 }, 'estable').valores.contractilidad).toBeLessThan(0.15);
  });
});

describe('avisos (J8, J21)', () => {
  const potasio = (e: Record<string, number>) => avisoPotasioAlto(m.avisos!, e, simular(m, e, 'estable').valores);

  it('potasio alto: sale en el caso 33 y no sin el antagonista, ni en el 16', () => {
    const c33 = casosTratamiento.find((c) => c.id === 33)!;
    expect(potasio({ ...c33.causas, ...c33.farmacos })).toBeDefined();
    expect(potasio({ ...c33.causas, ...c33.farmacos, espironolactona: 0 })).toBeUndefined();
    expect(potasio({ danoMiocardio: 0.6, ...PILARES })).toBeUndefined();
  });

  it('K3: el aviso de potasio solo con el riñón enfermo: no en los casos 18, 19 y 30 ni con el antagonista solo en el 21; sí en el 33 con media dosis', () => {
    const entradas = (id: number, i = 0) => {
      const c = casosTratamiento.find((x) => x.id === id)!;
      return { ...c.causas, ...c.farmacos, ...(c.esperado[i].ajustes ?? {}) };
    };
    for (const [id, i] of [[18, 0], [19, 0], [30, 0], [21, 4]] as const)
      expect(potasio(entradas(id, i)), `caso ${id} [${i}]`).toBeUndefined();
    expect(potasio({ ...entradas(33), espironolactona: 0.5 })).toBeDefined();
  });

  it('K4: el potasio del antagonista (356) solo en estado estable: en «Horas» queda congelado con la partida y no sale el aviso (caso 26)', () => {
    expect(suma(356).tiempo).toBe('estable');
    const c26 = casosTratamiento.find((c) => c.id === 26)!;
    const r = simularSituacion(m, { caso: 26 });
    expect(r.valores.potasio).toBeLessThan(0.5);
    expect(avisoPotasioAlto(m.avisos!, { ...c26.causas, ...c26.farmacos }, r.valores)).toBeUndefined();
  });

  it('mira el potasio y el antagonista: con el mismo potasio alto y sin el antagonista no sale', () => {
    expect(avisoPotasioAlto(m.avisos!, { ieca: 1 }, { potasio: 0.9 })).toBeUndefined();
    expect(avisoPotasioAlto(m.avisos!, { espironolactona: 0.2 }, { potasio: 0.5 })).toBeDefined();
    expect(avisoPotasioAlto(m.avisos!, { espironolactona: 1 }, { potasio: 0.49 })).toBeUndefined();
  });

  it('combinaciones que no se hacen: IECA con ARNI y ARA-II con ARNI; IECA con ARA-II, precaución desde la IC8b (T19)', () => {
    const ids = (e: Record<string, number>) => interaccionesActivas(e, m.avisos!).map((i) => i.id);
    expect(ids({ ieca: 1, arni: 1 })).toEqual(['ieca-arni']);
    expect(ids({ ara2: 0.5, arni: 0.5 })).toEqual(['ara2-arni']);
    expect(ids({ ieca: 1, ara2: 1 })).toEqual(['ieca-ara2']);
    expect(ids({ ieca: 0.1, arni: 1 })).toEqual([]);
  });
});

describe('«horas»: convergencia y banda (G3, J11)', () => {
  const enHoras = casosTratamiento.flatMap((c) => c.esperado.map((e, i) => ({ c, e, i }))).filter(({ e }) => e.escala === 'horas');

  it('las flechas de los casos en «horas» no cambian con la amortiguación 0,1 y 0,2', () => {
    for (const amortiguacion of [0.1, 0.2]) {
      const otro = { ...m, parametros: { ...m.parametros, amortiguacion } };
      for (const { c, e } of enHoras) {
        const r = comprobarExpectativa(otro, c, e).filter((x) => !x.pendiente);
        for (const x of r) expect(x.ok, `amortiguación ${amortiguacion}, caso ${c.id} ${x.nodo} ${x.valor.toFixed(3)}`).toBe(true);
      }
    }
  }, 60000);

  it('sin tratamientos ni desencadenante, la partida crónica no cambia en horas (está en equilibrio)', () => {
    for (const causas of [{ danoMiocardio: 0.4 }, { edad: 1, hipertensionCronica: 0.6 }] as Record<string, number>[]) {
      const r = simular(m, causas, 'horas', { partida: 'cronica' });
      for (const [id, v] of Object.entries(r.base!)) expect(Math.abs(r.valores[id] - v), `${JSON.stringify(causas)} ${id}`).toBeLessThan(1e-3);
    }
  });
});
