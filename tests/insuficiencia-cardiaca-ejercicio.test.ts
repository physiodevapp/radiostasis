import { describe, expect, it } from 'vitest';
import { relacionDe } from '../src/fisiologia';
import { avisoPresionNoSube, avisoSesionNoIndicada, reposoSinEntrenamiento } from '../src/motor/avisos';
import { comprobarExpectativa } from '../src/motor/evaluar';
import { ejerciciosSoloEnHoras, encimaDeHoras, flecha, simular } from '../src/motor/motor';
import type { Estado, Momento, RelacionBloquea, RelacionModula, RelacionSuma } from '../src/motor/tipos';
import { insuficienciaCardiaca as m } from '../src/temas/insuficiencia-cardiaca';
import { casosEjercicio, comparacionesEjercicio, perfilesEjercicio } from '../src/temas/insuficiencia-cardiaca/casos-ejercicio';
import { compararSituaciones, simularSituacion } from '../src/temas/insuficiencia-cardiaca/comparar';
import { perfilHemodinamico } from '../src/temas/insuficiencia-cardiaca/perfil';
import { natremia } from '../src/temas/natremia';

/**
 * Fase IC7b: ejercicio y rehabilitación cardíaca de la insuficiencia cardíaca
 * (docs/insuficiencia-cardiaca/propuesta-ic7.md, v0.2, con X1–X28 de
 * docs/insuficiencia-cardiaca/revision-ic7-fable.md). El cambio de motor D1,
 * los datos, los casos 41–55 con sus comparaciones, los avisos (con la matriz
 * del aviso 2) y los criterios de calibración.
 */
const rel = (n: number) => m.relaciones.find((r) => r.n === n)!;
const bloq = (n: number) => rel(n) as RelacionBloquea;
const suma = (n: number) => rel(n) as RelacionSuma;
const PILARES = { arni: 1, betabloqueante: 1, espironolactona: 1, isglt2: 1 };
const sesion = (e: Record<string, number>, momento: Momento = 'durante') => simular(m, e, 'estable', { momento });
const casoDe = (id: number) => m.casos.find((c) => c.id === id)!;

describe('D1 (X2): «solo en Horas» sale del dato', () => {
  it('en la natremia, las tres ruedas de la prueba lo son (no cambia nada: lo vigila su instantánea)', () => {
    expect([...ejerciciosSoloEnHoras(natremia)].sort()).toEqual(['bebidaPrueba', 'calor', 'pruebaResistencia']);
  });

  it('en la insuficiencia cardíaca, ni la sesión ni el entrenamiento: «Horas» no los pone encima', () => {
    expect(ejerciciosSoloEnHoras(m).size).toBe(0);
    for (const id of ['sesionAerobica', 'entrenoAerobico']) expect(encimaDeHoras(m).has(id), id).toBe(false);
  });

  it('una rueda sin relaciones de suma no es «solo en Horas» (hace falta alguna, y todas)', () => {
    const otro = { ...m, relaciones: m.relaciones.filter((r) => !(r.tipo === 'suma' && r.origen === 'entrenoAerobico')) };
    expect(ejerciciosSoloEnHoras(otro).has('entrenoAerobico')).toBe(false);
  });

  it('el entrenamiento actúa en estado estable', () => {
    const r = simular(m, { entrenoAerobico: 1 }, 'estable').valores;
    expect(r.fc).toBeLessThan(-0.15);
    expect(r.musculo).toBeGreaterThan(0.15);
  });

  it('la partida de «Horas» (crónica) lleva el entrenamiento', () => {
    const r = simular(m, { danoMiocardio: 0.4, entrenoAerobico: 1 }, 'horas', { partida: 'cronica' });
    expect(r.base!.musculo).toBeCloseTo(simular(m, { danoMiocardio: 0.4, entrenoAerobico: 1 }, 'estable').valores.musculo, 6);
  });

  it('la sesión en «Horas» no hace nada (sus relaciones son de «durante» y «al terminar»)', () => {
    for (const partida of ['cronica', 'aguda'] as const) {
      const a = simular(m, { danoMiocardio: 0.4, sesionAerobica: 1 }, 'horas', { partida }).valores;
      const b = simular(m, { danoMiocardio: 0.4 }, 'horas', { partida }).valores;
      for (const [id, v] of Object.entries(b)) if (id !== 'sesionAerobica') expect(a[id], `${partida} ${id}`).toBeCloseTo(v, 12);
    }
  });

  it('el reposo de la sesión es el estado estable con el entrenamiento', () => {
    const r = sesion({ danoMiocardio: 0.4, entrenoAerobico: 1, sesionAerobica: 0.5 });
    const reposo = simular(m, { danoMiocardio: 0.4, entrenoAerobico: 1 }, 'estable').valores;
    expect(r.base!.musculo).toBeCloseTo(reposo.musculo, 9);
    expect(r.base!.fc).toBeCloseTo(reposo.fc, 9);
  });
});

describe('ejercicio: datos', () => {
  it('las ruedas E1 y E3 de la fase 5 y los nodos M22 y S11', () => {
    expect(m.nodos.filter((n) => n.tipo === 'ejercicio').map((n) => n.id)).toEqual(['sesionAerobica', 'entrenoAerobico']);
    const musculo = m.nodos.find((n) => n.id === 'musculo')!;
    const capacidad = m.nodos.find((n) => n.id === 'capacidad')!;
    expect([musculo.codigo, musculo.tipo, capacidad.codigo, capacidad.tipo]).toEqual(['M22', 'mecanismo', 'S11', 'salida']);
  });

  it('las relaciones 370–388 y las reutilizadas 94, 95, 97, 98, 104, 105, 108 y 109; sin la 96, la 99, la 106 ni la 107 (X4, X10)', () => {
    const ns = new Set(m.relaciones.map((r) => r.n));
    for (let n = 370; n <= 388; n++) expect(ns.has(n), `relación ${n}`).toBe(true);
    for (const n of [94, 95, 97, 98, 104, 105, 108, 109]) expect(ns.has(n), `relación ${n}`).toBe(true);
    for (const n of [96, 99, 106, 107, 110, 111, 116, 117, 389]) expect(ns.has(n), `relación ${n}`).toBe(false);
  });

  it('la 109 lleva el peso del tema (X11); la biblioteca, igual que antes', () => {
    expect(suma(109).intensidad).toBeLessThan(0.3);
    expect((relacionDe(109) as RelacionSuma).intensidad).toBe(0.3);
  });

  it('la 388 bloquea la 370 con la mitad del máximo del 89 (X8)', () => {
    expect(bloq(388).relaciones).toEqual([370]);
    expect(bloq(388).maximo).toBeCloseTo(bloq(89).maximo / 2, 12);
  });

  it('el músculo y la capacidad no vuelven al resto del modelo fuera de la sesión', () => {
    for (const r of m.relaciones) {
      if (r.origen === 'musculo' && r.n !== 382) expect([r.n, r.tipo, (r as RelacionModula).relaciones], `relación ${r.n}`).toEqual([378, 'modula', [94]]);
      if (r.n === 382) expect([r.origen, r.destino]).toEqual(['musculo', 'capacidad']);
      if (r.origen === 'capacidad') expect([r.n, r.destino], `relación ${r.n}`).toEqual([387, 'musculo']);
    }
    expect(suma(94).momento).toBe('durante');
  });

  it('el bucle del músculo (382 × 387) no pasa de 0,4 (riesgo 4)', () => {
    expect(suma(382).intensidad * suma(387).intensidad).toBeLessThanOrEqual(0.4 + 1e-12);
  });

  it('las relaciones del músculo y de la capacidad son de estado estable', () => {
    for (const n of [379, 380, 381, 382, 383, 384, 387]) expect(suma(n).tiempo, `relación ${n}`).toBe('estable');
  });
});

describe('los casos de ejercicio (41–55)', () => {
  it('son 15, del 41 al 55', () => expect(casosEjercicio.map((c) => c.id)).toEqual(Array.from({ length: 15 }, (_, i) => 41 + i)));

  for (const c of casosEjercicio) {
    describe(`${c.id}. ${c.nombre}`, () => {
      c.esperado.forEach((e, i) => {
        const titulo = `${e.condicion ?? e.momento ?? e.escala} [${i}]`;
        it(titulo, () => {
          const r = comprobarExpectativa(m, c, e);
          const obtenido = Object.fromEntries(r.map((x) => [x.nodo, x.ok ? 'ok' : `${x.obtenido} (${x.valor.toFixed(2)}), esperado ${x.esperado.join(' o ')}`]));
          expect(obtenido).toEqual(Object.fromEntries(r.map((x) => [x.nodo, 'ok'])));
          const s = simularSituacion(m, { caso: c.id, expectativa: i });
          expect(s.convergido).toBe(true);
          const entradas: Estado = { ...c.causas, ...c.farmacos, ...c.ejercicio, ...e.ajustes };
          const momento = e.momento ?? 'antes';
          if (e.avisoSesion !== undefined)
            expect(avisoSesionNoIndicada(m.avisos!, entradas, momento, s.valores, s.base, reposoSinEntrenamiento(m, entradas, momento, e.escala, { variantes: c.variantes }))?.motivo ?? 'no', 'aviso de sesión no indicada').toBe(e.avisoSesion);
          if (e.avisoPresion !== undefined)
            expect(!!avisoPresionNoSube(m.avisos!, entradas, momento, s.valores, s.base), 'aviso de presión que no sube').toBe(e.avisoPresion);
        });
      });
      for (const comp of comparacionesEjercicio.filter((x) => x.caso === c.id))
        it(comp.texto, () => {
          const r = compararSituaciones(m, comp);
          expect(r.ok, `${r.a.toFixed(3)} frente a ${r.b.toFixed(3)} (margen ${r.margen.toFixed(3)})`).toBe(true);
        });
    });
  }

  for (const [id, perfil] of Object.entries(perfilesEjercicio))
    it(`perfil del caso ${id}: ${[perfil].flat().join(' o ')}`, () =>
      expect([perfil].flat()).toContain(perfilHemodinamico(simularSituacion(m, { caso: Number(id) }).valores).perfil));
});

describe('criterios de calibración (IC7b)', () => {
  it('X14: en el caso 4 el músculo aporta a la capacidad al menos tanto como la contractilidad', () => {
    const v = simular(m, casoDe(4).causas, 'estable').valores;
    expect(Math.abs(suma(382).intensidad * v.musculo)).toBeGreaterThanOrEqual(Math.abs(suma(383).intensidad * v.contractilidad));
  });

  it('L2: la 378 solo cuenta con el músculo por debajo de lo normal; en el sano entrenado, el simpático de la sesión moderada es el del sano (±0,02)', () => {
    expect((rel(378) as RelacionModula).soloNegativo).toBe(true);
    const sano = sesion({ sesionAerobica: 0.5 }).valores.simpatico;
    const entrenado = sesion({ entrenoAerobico: 1, sesionAerobica: 0.5 }).valores.simpatico;
    expect(Math.abs(entrenado - sano), `sano ${sano.toFixed(3)}, entrenado ${entrenado.toFixed(3)}`).toBeLessThanOrEqual(0.02);
  });

  it('X16: con el daño a tope, los cuatro pilares y el entrenamiento, el remodelado no baja más de 0,1 del de los pilares solos', () => {
    const pilares = simular(m, { danoMiocardio: 1, ...PILARES }, 'estable').valores.remodelado;
    const conEntreno = simular(m, { danoMiocardio: 1, ...PILARES, entrenoAerobico: 1 }, 'estable').valores.remodelado;
    expect(conEntreno).toBeGreaterThanOrEqual(pilares - 0.1 - 1e-9);
    expect(conEntreno).toBeLessThanOrEqual(pilares);
  });

  it('D4: al terminar la sesión con los cuatro pilares, la sistólica no pasa a «↓↓»', () => {
    for (const causas of [{ danoMiocardio: 0.4 }, { danoMiocardio: 0.6 }, { edad: 1, hipertensionCronica: 0.6 }] as Record<string, number>[])
      for (const s of [0.5, 1]) expect(flecha(sesion({ ...causas, ...PILARES, sesionAerobica: s }, 'despues').valores.pas), `${JSON.stringify(causas)} ${s}`).not.toBe('↓↓');
  });

  it('el sano a tope (caso 53): sin oscilar y con el gasto por debajo de 0,99 (D5)', () => {
    const r = sesion({ sesionAerobica: 1 });
    expect(r.convergido).toBe(true);
    expect(r.valores.gc).toBeLessThanOrEqual(0.99);
  });

  it('la sesión no mueve los acumuladores: el agua y el sodio, los de reposo', () => {
    for (const c of casosEjercicio)
      c.esperado.forEach((e, i) => {
        if (!e.momento || e.momento === 'antes') return;
        const s = simularSituacion(m, { caso: c.id, expectativa: i });
        for (const id of ['agua', 'sodio']) expect(s.valores[id], `caso ${c.id} ${id}`).toBe(s.base![id]);
      });
  });

  it('convergen las sesiones y los entrenamientos con la amortiguación 0,1, 0,15 y 0,3', () => {
    const pacientes: Record<string, number>[] = [{}, ...[3, 4, 6, 7, 8, 9, 11, 15].map((id) => casoDe(id).causas)];
    for (const amortiguacion of [0.1, 0.15, 0.3]) {
      const otro = { ...m, parametros: { ...m.parametros, amortiguacion } };
      for (const p of pacientes)
        for (const ent of [0, 1])
          for (const momento of ['durante', 'despues'] as const)
            for (const s of [0.5, 1]) {
              const r = simular(otro, { ...p, entrenoAerobico: ent, sesionAerobica: s }, 'estable', { momento });
              expect(r.convergido, `${amortiguacion} ${JSON.stringify(p)} ${ent} ${momento} ${s}`).toBe(true);
            }
    }
  }, 120000);
});

describe('avisos de la sesión (X17–X20)', () => {
  const avisos = (e: Record<string, number>, momento: Momento) => {
    const r = sesion(e, momento);
    return { sesion: avisoSesionNoIndicada(m.avisos!, e, momento, r.valores, r.base, reposoSinEntrenamiento(m, e, momento, 'estable'))?.motivo, presion: !!avisoPresionNoSube(m.avisos!, e, momento, r.valores, r.base) };
  };

  it('aviso 1 (X17): el tope, no el perfil. En los casos 5, 6 y 9 («húmedos y fríos» en reposo) no sale', () => {
    for (const id of [4, 5, 6, 8, 9, 12, 15]) expect(avisos({ ...casoDe(id).causas, sesionAerobica: 0.5 }, 'durante').sesion, `caso ${id}`).toBeUndefined();
    for (const id of [3, 11]) expect(avisos({ ...casoDe(id).causas, sesionAerobica: 0.5 }, 'durante').sesion, `caso ${id}`).toBe('tope');
    expect(avisos({ ...casoDe(3).causas, sesionAerobica: 0.5 }, 'despues').sesion).toBe('tope');
  });

  it('aviso 1 con la rueda de entrenamiento: en el caso 3 sale; en el 4, no', () => {
    const e = { ...casoDe(3).causas, entrenoAerobico: 1 };
    expect(avisoSesionNoIndicada(m.avisos!, e, 'antes', simular(m, e, 'estable').valores)?.motivo).toBe('entrenamiento');
    const e4 = { ...casoDe(4).causas, entrenoAerobico: 1 };
    expect(avisoSesionNoIndicada(m.avisos!, e4, 'antes', simular(m, e4, 'estable').valores)).toBeUndefined();
  });

  it('aviso 1 con la rueda de entrenamiento (L5): el tope se mira sin el entrenamiento; en el caso 11 sale con la rueda en 0,5 y en 1', () => {
    for (const ent of [0.5, 1]) {
      const e = { ...casoDe(11).causas, entrenoAerobico: ent };
      // Sin mirar al paciente sin entrenar, el sodio baja del tope y el aviso se apagaría (lo que corrige L5).
      expect(Math.abs(simular(m, e, 'estable').valores.sodio), `sodio con el entrenamiento en ${ent}`).toBeLessThan(m.avisos!.fueraDeRango.umbralNodo?.sodio ?? m.avisos!.fueraDeRango.umbral);
      expect(avisoSesionNoIndicada(m.avisos!, e, 'antes', simular(m, e, 'estable').valores, undefined, reposoSinEntrenamiento(m, e, 'antes', 'estable'))?.motivo, `entrenamiento ${ent}`).toBe('entrenamiento');
      expect(avisos({ ...e, sesionAerobica: 0.5 }, 'durante').sesion, `entrenamiento ${ent} con la sesión`).toBe('tope');
    }
    // En el caso 4 (sin tope) sigue sin salir.
    const e4 = { ...casoDe(4).causas, entrenoAerobico: 1 };
    expect(avisoSesionNoIndicada(m.avisos!, e4, 'antes', simular(m, e4, 'estable').valores, undefined, reposoSinEntrenamiento(m, e4, 'antes', 'estable'))).toBeUndefined();
    expect(avisos({ ...e4, sesionAerobica: 0.5 }, 'durante').sesion).toBeUndefined();
  }, 30000);

  it('aviso 1 con la estenosis aórtica (X18): desde 0,5 con congestión en reposo; no con la estenosis leve', () => {
    expect(avisos({ estenosisAortica: 1, sesionAerobica: 0.5 }, 'durante').sesion).toBe('estenosis');
    expect(avisos({ estenosisAortica: 0.3, sesionAerobica: 0.5 }, 'durante').sesion).toBeUndefined();
    expect(avisoSesionNoIndicada(m.avisos!, { estenosisAortica: 1 }, 'antes', simular(m, { estenosisAortica: 1 }, 'estable').valores)).toBeUndefined();
  });

  describe('aviso 2 en matriz (X19): no salta en ningún paciente estable', () => {
    const estables: [string, Record<string, number>][] = [['sano', {}], ...[4, 6, 7, 8, 15].map((id) => [`caso ${id}`, casoDe(id).causas] as [string, Record<string, number>])];
    for (const [nombre, causas] of estables)
      it(nombre, () => {
        for (const ent of [0, 1])
          for (const bb of [0, 1])
            for (const s of [0.35, 0.5, 0.65, 1])
              expect(avisos({ ...causas, entrenoAerobico: ent, betabloqueante: bb, sesionAerobica: s }, 'durante').presion, `entreno ${ent}, betabloqueante ${bb}, sesión ${s}`).toBe(false);
      });
  });

  it('aviso 2: salta en el caso 3 sin entrenar con la sesión en 0,35, 0,5 y 0,65', () => {
    for (const s of [0.35, 0.5, 0.65]) expect(avisos({ ...casoDe(3).causas, sesionAerobica: s }, 'durante').presion, `sesión ${s}`).toBe(true);
  });

  it('aviso 2: no con una sesión suave (por debajo de «moderada») ni al terminar', () => {
    expect(avisos({ ...casoDe(3).causas, sesionAerobica: 0.2 }, 'durante').presion).toBe(false);
    expect(avisos({ ...casoDe(3).causas, sesionAerobica: 0.5 }, 'despues').presion).toBe(false);
  });
});
