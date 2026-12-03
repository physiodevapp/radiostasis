import { describe, expect, it } from 'vitest';
import {
  cajasPiezas, cajasRotulos, calcularDibujo, DISPOSICION, gx, ky, leerMapa, PLANO, ranurasTronco, repartoTronco, type DibujoGlucemia,
} from '../src/app/glucemia/calculo';
import { agruparEstela, LETRA_ESCALA, leyendaEstela } from '../src/app/estela';
import { simular } from '../src/motor/motor';
import type { Escala } from '../src/motor/tipos';
import { glucemia as m } from '../src/temas/glucemia';
import { fichas } from '../src/temas/glucemia/fichas';
import { temaGlucemia as tema } from '../src/temas/glucemia/tema';
import { terminos } from '../src/temas/glucemia/terminos';
import * as vista from '../src/temas/glucemia/vista';
import { temaPorId } from '../src/temas/registro';
import { fueraDeRango } from '../src/motor/avisos';

/**
 * Fase G5: la vista «el combustible» y el mapa glucosa–cetonas
 * (docs/glucemia/vista-g4.md, «Tests que conviene añadir», con las
 * correcciones de la G3b: G25 de docs/glucemia/revision-g3-fable.md).
 */
const casoDe = (id: number) => m.casos.find((c) => c.id === id)!;
const valores = (id: number, escala: Escala = casoDe(id).esperado[0].escala) => simular(m, casoDe(id).causas, escala).valores;
const dibujo = (id: number, escala: Escala = casoDe(id).esperado[0].escala) => calcularDibujo(valores(id, escala), casoDe(id).causas, escala);
const normal = calcularDibujo(simular(m, {}, 'estable').valores, {}, 'estable');

describe('lo que el dibujo tiene que distinguir', () => {
  it('lo normal: 11 gránulos, 3 puertas, 2 llaves, 2 triángulos, 8 células β, 2 gotas y nada que rebose', () => {
    expect(normal.higado.granulos).toBe(11);
    expect(normal.musculo.abiertas).toBe(3);
    expect(normal.higado.insulina).toBe(2);
    expect(normal.pancreas.glucagon).toBe(2);
    expect(normal.pancreas.betaVivas).toBe(8);
    expect(normal.rinon.gotas).toBe(2);
    expect(normal.rinon.rebosa).toBe(false);
  });

  it('caso 2: más puertas abiertas y más llaves que el 1; la salida del intestino solo en «Minutos»', () => {
    const d = dibujo(2);
    expect(d.musculo.abiertas).toBeGreaterThan(normal.musculo.abiertas);
    expect(d.musculo.insulina).toBeGreaterThan(normal.musculo.insulina);
    expect(d.intestino.wSalida).toBeGreaterThan(0);
    for (const e of ['dias', 'estable'] as const) {
      const fuera = dibujo(2, e);
      expect(fuera.intestino.wSalida, e).toBe(0);
      expect(fuera.intestino.comidaFantasma, e).toBe(true);
      expect(fuera.rotulos.intestino[1], e).toBe('comida: en Minutos y Horas');
    }
  });

  it('caso 3 en estado estable: 2 gránulos o menos y el grifo del glucógeno más fino que el de la fábrica', () => {
    const d = dibujo(3, 'estable');
    expect(d.higado.granulos).toBeLessThanOrEqual(2);
    expect(d.higado.wGlucogenolisis).toBeLessThan(d.higado.wGluconeogenesis);
  });

  it('G25 (d): la flecha «↓» de la insulina en el rótulo del caso 3 en estado estable (las llaves siguen en 2)', () => {
    const d = dibujo(3, 'estable');
    expect(d.grasa.insulina).toBe(2);
    expect(d.rotulos.grasa[2]).toMatch(/^insulina ↓(?!↓)/);
  });

  it('G25 (e): 3 triángulos de glucagón en el caso 4', () => {
    expect(dibujo(4).pancreas.glucagon).toBe(3);
    expect(dibujo(4).higado.glucagon).toBe(3);
    expect(dibujo(4, 'estable').pancreas.glucagon).toBe(3);
  });

  it('caso 4: sin hexágonos en el islote, todas las β perdidas, el tronco «ácida» y rombos en la sangre', () => {
    const d = dibujo(4);
    expect(d.pancreas.insulina).toBe(0);
    expect(d.pancreas.betaVivas).toBe(0);
    expect(d.sangre.acida).toBe(true);
    expect(d.rotulos.cabecera).toMatch(/ácida$/);
    expect(d.sangre.fracCetonas).toBeGreaterThan(0.1);
    expect(d.rotulos.pancreas[2]).toBe('sin células β');
  });

  it('caso 4 en «Minutos»: rombos en el matraz pero ninguno en la sangre, y el depósito con reloj', () => {
    const d = dibujo(4, 'minutos');
    expect(d.higado.rombos).toBeGreaterThan(0);
    expect(d.sangre.fracCetonas).toBe(0);
    expect(d.higado.reloj).toBe(true);
  });

  it('G25 (a): la poliuria del caso 4 da más gotas que lo normal, con glucosa dentro', () => {
    expect(dibujo(4).rinon.gotas).toBeGreaterThan(normal.rinon.gotas);
    expect(dibujo(4).rinon.glucosaEnOrina).toBe(true);
  });

  it('caso 5: células β a medias y sin rombos en la sangre', () => {
    const d = dibujo(5);
    expect(d.pancreas.betaVivas).toBe(4);
    expect(d.sangre.fracCetonas).toBeLessThan(0.03);
    expect(d.rotulos.pancreas[2]).toBe('faltan células β');
  });

  it('V1 (revisión de la G5): «sin células β» solo con ninguna dibujada; el caso 11 (2 vivas), «faltan células β»', () => {
    expect(dibujo(11).pancreas.betaVivas).toBe(2);
    expect(dibujo(11).rotulos.pancreas[2]).toBe('faltan células β');
    for (const deficit of [0.15, 0.5, 0.75, 0.8, 0.9, 0.93, 0.95, 1]) {
      const d = calcularDibujo(simular(m, { deficitInsulina: deficit }, 'dias').valores, { deficitInsulina: deficit }, 'dias');
      expect(d.rotulos.pancreas[2], `déficit ${deficit}`).toBe(d.pancreas.betaVivas === 0 ? 'sin células β' : 'faltan células β');
    }
  });

  it('V2 (revisión de la G5): el rótulo del hígado nunca dice «cetonas ↓»; por debajo de «↑», solo el glucógeno', () => {
    for (const c of m.casos) for (const e of ['minutos', 'dias', 'estable'] as const) {
      const linea = dibujo(c.id, e).rotulos.higado[2];
      expect(linea, `caso ${c.id} ${e}`).not.toMatch(/cetonas [=↓]/);
    }
    expect(dibujo(2).rotulos.higado[2]).toBe('glucógeno =');
    expect(dibujo(4, 'minutos').rotulos.higado[2]).toMatch(/· cetonas ↑↑$/);
  });

  it('D1 (revisión de la G5): en la grasa, «resiste» delante de la insulina', () => {
    expect(dibujo(7).rotulos.grasa[2]).toMatch(/^resiste · insulina [=↑↓]/);
    expect(dibujo(6).rotulos.grasa[2]).toMatch(/^resiste · insulina ↑/);
    expect(dibujo(1, 'estable').rotulos.grasa[2]).toMatch(/^insulina /);
  });

  it('casos 6 y 7: rayado, llaves ≥ 2 y puertas ≤ 3', () => {
    for (const id of [6, 7]) {
      const d = dibujo(id);
      expect(d.musculo.resistencia, `caso ${id}`).toBeGreaterThan(0.5);
      expect(d.musculo.insulina, `caso ${id}`).toBeGreaterThanOrEqual(2);
      expect(d.musculo.abiertas, `caso ${id}`).toBeLessThanOrEqual(3);
    }
  });

  it('caso 9: rayos de adrenalina; puntos de cortisol en «Días» y reloj en «Minutos»', () => {
    const min = dibujo(9, 'minutos');
    const dias = dibujo(9, 'dias');
    expect(min.rinon.rayos).toBeGreaterThan(0);
    expect(min.rinon.relojCortisol).toBe(true);
    expect(dias.rinon.cortisol).toBeGreaterThan(0);
    expect(dias.rinon.relojCortisol).toBe(false);
  });

  it('caso 15: glomérulos apagados; el 14 con más insulina en la sangre que el 7 sin más hexágonos en el islote', () => {
    expect(dibujo(15).rinon.apagados).toBeGreaterThan(0);
    expect(dibujo(15).rotulos.rinon[1]).toMatch(/^filtra ↓↓/);
    expect(valores(14).insulina).toBeGreaterThan(valores(7).insulina);
    expect(dibujo(14).pancreas.insulina).toBeLessThanOrEqual(dibujo(7).pancreas.insulina);
  });

  it('hematíes con gránulos solo en estado estable', () => {
    for (const c of m.casos) {
      for (const e of ['minutos', 'dias'] as const) expect(dibujo(c.id, e).sangre.glucados, `caso ${c.id} ${e}`).toBe(0);
    }
    expect(dibujo(4, 'estable').sangre.glucados).toBe(2);
    expect(dibujo(7).sangre.glucados).toBe(1);
  });

  it('rebose solo con la glucemia por encima del umbral del riñón (0,4) y nunca en el caso 2 (regla 7)', () => {
    for (const c of m.casos) for (const e of ['minutos', 'dias', 'estable'] as const) {
      const v = valores(c.id, e);
      const d = dibujo(c.id, e);
      if (d.rinon.rebosa) expect(v.glucemia, `caso ${c.id} ${e}`).toBeGreaterThan(0.4);
    }
    expect(dibujo(2).rinon.rebosa).toBe(false);
  });

  it('lector de pantalla: las flechas en palabras, sin flechas', () => {
    const d = dibujo(4);
    expect(d.aria).toMatch(/glucosa sube mucho/);
    expect(d.aria).not.toMatch(/[↑↓]/);
  });
});

describe('rótulos: caben en su banda y no se pisan (como la IC9)', () => {
  /** Lo más largo que puede decir cada rótulo: todos los casos en las tres escalas y algunos extremos. */
  const dibujos: DibujoGlucemia[] = [
    ...m.casos.flatMap((c) => (['minutos', 'dias', 'estable'] as const).map((e) => dibujo(c.id, e))),
    calcularDibujo(simular(m, { deficitInsulina: 1, estresAgudo: 1, caidaFiltracion: 1, resistenciaInsulina: 1 }, 'estable').valores, { deficitInsulina: 1, estresAgudo: 1, caidaFiltracion: 1, resistenciaInsulina: 1 }, 'estable'),
    calcularDibujo(simular(m, { ayuno: 1 }, 'minutos').valores, { ayuno: 1 }, 'minutos'),
    // Fase G6c: los casos en «Horas» y la jeringa con lo más largo del páncreas.
    ...m.casos.filter((c) => c.esperado.some((e) => e.escala === 'horas')).map((c) => {
      const e = { ...c.causas, ...c.farmacos };
      return calcularDibujo(simular(m, e, 'horas').valores, e, 'horas');
    }),
    calcularDibujo(simular(m, { deficitInsulina: 0.6, insulinaBasal: 0.5, insulinaRapida: 1, glucagonRescate: 1, glucosaIV: 1, glucosaOral: 1 }, 'horas').valores, { deficitInsulina: 0.6, insulinaBasal: 0.5, insulinaRapida: 1, glucagonRescate: 1, glucosaIV: 1, glucosaOral: 1 }, 'horas'),
    calcularDibujo(simular(m, { comida: 0.5, estresAgudo: 1, resistenciaInsulina: 1 }, 'minutos').valores, { comida: 0.5, estresAgudo: 1, resistenciaInsulina: 1 }, 'minutos'),
    // Fase G7c: los casos de ejercicio «durante» y «al terminar», y lo más largo del músculo (resiste, se contrae y lactato).
    ...m.casos.filter((c) => c.ejercicio?.sesionAerobica).flatMap((c) => (['durante', 'despues'] as const).map((mo) => {
      const e = { ...c.causas, ...c.farmacos, ...c.ejercicio };
      const r = simular(m, e, 'estable', { momento: mo });
      return calcularDibujo(r.valores, e, 'estable', { momento: mo, encima: true, captacionAntes: (r.sinSesion ?? r.base)!.captacionMuscular });
    })),
    ...(['durante', 'despues'] as const).map((mo) => {
      const e = { resistenciaInsulina: 1, deficitInsulina: 0.3, metformina: 1, caidaFiltracion: 1, comida: 1, sesionAerobica: 1 };
      return calcularDibujo(simular(m, e, 'estable', { momento: mo }).valores, e, 'estable', { momento: mo, encima: true });
    }),
  ];
  const pisa = (a: { x: number; y: number; w: number; h: number }, b: typeof a) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

  for (const [nombre, D] of Object.entries(DISPOSICION)) {
    it(`${nombre}: dentro del viewBox, sin pisar las piezas, el tronco ni otro rótulo, y desde 13 px`, () => {
      const piezas = cajasPiezas(D);
      for (const d of dibujos) {
        const cajas = cajasRotulos(D, d.rotulos);
        for (const c of cajas) {
          expect(c.x, c.id).toBeGreaterThanOrEqual(0);
          expect(c.y, c.id).toBeGreaterThanOrEqual(0);
          expect(c.x + c.w, `${c.id}: «${c.id === 'cabecera' ? d.rotulos.cabecera : ''}»`).toBeLessThanOrEqual(D.ancho);
          expect(c.y + c.h, c.id).toBeLessThanOrEqual(D.alto);
          if (c.id !== 'cabecera') for (const p of piezas) expect(pisa(c, p), `${c.id} y ${p.id}`).toBe(false);
        }
        for (let i = 0; i < cajas.length; i++) for (let j = i + 1; j < cajas.length; j++) expect(pisa(cajas[i], cajas[j]), `${cajas[i].id} y ${cajas[j].id}`).toBe(false);
      }
      for (const p of ['higado', 'pancreas'] as const) for (const t of D.rotulo('izq', 0).tam) expect(t, p).toBeGreaterThanOrEqual(13);
    });
  }

  it('el móvil enseña el dibujo entero: un viewBox de 400 × 562, a todo el ancho de 412 px cabe en una pantalla de 915', () => {
    const D = DISPOSICION.movil;
    expect([D.ancho, D.alto]).toEqual([400, 562]);
    expect((380 / D.ancho) * D.alto).toBeLessThan(915 - 200);
    for (const p of cajasPiezas(D)) {
      expect(p.x + p.w, p.id).toBeLessThanOrEqual(D.ancho);
      expect(p.y + p.h, p.id).toBeLessThanOrEqual(D.alto);
    }
  });

  it('el tronco: ranuras fijas y un reparto que crece con la glucemia', () => {
    const n = ranurasTronco(DISPOSICION.escritorio).length;
    expect(n).toBeGreaterThan(40);
    const cuenta = (f: number) => repartoTronco(n, f, 0).filter((x) => x === 'glucosa').length;
    expect(cuenta(dibujo(4).sangre.fracGlucosa)).toBeGreaterThan(cuenta(normal.sangre.fracGlucosa));
    const r = repartoTronco(n, 0.2, 0.3);
    expect(r.filter((x) => x === 'cetona').length).toBeGreaterThan(0);
  });
});

// G7e (D1 de docs/glucemia/revision-g7b-fable.md): «repone glucógeno» solo si al terminar el músculo capta al menos
// 0,15 más que antes de empezar; con cetonas (52, 52b, 56, 59) o en ayunas (60) no capta más y el rótulo no sale.
describe('D1 · el rótulo «repone glucógeno» del músculo, al terminar', () => {
  const repone = (e: Record<string, number>) => {
    const r = simular(m, e, 'estable', { momento: 'despues' });
    const d = calcularDibujo(r.valores, e, 'estable', { momento: 'despues', encima: true, captacionAntes: (r.sinSesion ?? r.base)!.captacionMuscular });
    return d.rotulos.musculo[2] === 'repone glucógeno';
  };
  const entradasDe = (id: number, ajustes: Record<string, number> = {}) => ({ ...casoDe(id).causas, ...casoDe(id).farmacos, ...casoDe(id).ejercicio, ...ajustes });
  it('sí en los casos 45, 46, 47, 48, 49, 50, 51, 53, 54, 55 y 58', () => {
    for (const id of [45, 46, 47, 48, 49, 50, 51, 53, 54, 55, 58]) expect(repone(entradasDe(id)), `caso ${id}`).toBe(true);
  });
  it('no en los casos 52, 52b, 56, 59 y 60, ni en la sesión suave del sano', () => {
    for (const id of [52, 56, 59, 60]) expect(repone(entradasDe(id)), `caso ${id}`).toBe(false);
    expect(repone(entradasDe(52, { insulinaBasal: 0.3 })), '52b').toBe(false);
    expect(repone({ sesionAerobica: 0.2 }), 'sano, suave').toBe(false);
  });
  it('«durante» nunca, y sin la captación de antes tampoco', () => {
    const e = entradasDe(45);
    const r = simular(m, e, 'estable', { momento: 'despues' });
    expect(calcularDibujo(r.valores, e, 'estable', { momento: 'despues', encima: true }).rotulos.musculo[2]).not.toBe('repone glucógeno');
    const d = simular(m, e, 'estable', { momento: 'durante' });
    expect(calcularDibujo(d.valores, e, 'estable', { momento: 'durante', encima: true, captacionAntes: d.base!.captacionMuscular }).rotulos.musculo[2]).toContain('se contrae');
  });
});

describe('el mapa glucosa–cetonas', () => {
  it('nombres de G23 en los casos de la tabla', () => {
    expect(leerMapa(valores(1)).nombre).toBe('Glucosa normal, sin cetosis');
    expect(leerMapa(valores(3)).nombre).toBe('Cetosis con glucosa normal');
    expect(leerMapa(valores(4)).nombre).toBe('Cetoacidosis');
    expect(leerMapa(valores(7)).nombre).toBe('Hiperglucemia sin cetosis');
    expect(leerMapa(valores(10)).nombre).toBe('Hiperglucemia con cetosis');
    expect(leerMapa(valores(10)).subtitulo).toBe('sin acidosis: el bicarbonato no baja');
    expect(leerMapa(valores(11)).cetoacidosis).toBe(true);
  });

  it('el punto: lo normal en la cruz, dentro del plano y la muesca si se sale', () => {
    const l = leerMapa({});
    expect([l.x, l.y]).toEqual([gx(0), ky(0)]);
    for (const c of m.casos) {
      const p = leerMapa(valores(c.id));
      expect(p.x).toBeGreaterThanOrEqual(PLANO.x0);
      expect(p.x).toBeLessThanOrEqual(PLANO.x1);
      expect(p.fuera, `caso ${c.id}`).toBe(false);
    }
    expect(leerMapa({ glucemia: 1.2, cetonas: 0 }).fuera).toBe(true);
    expect(leerMapa({ glucemia: -0.9 }).x).toBe(PLANO.x0);
  });

  it('la estela del caso 4: «Días» y estado estable se funden («D·E» con el punto actual); «Minutos» va aparte', () => {
    const lista = (['minutos', 'dias', 'estable'] as const).map((e) => ({ letra: LETRA_ESCALA[e], ...leerMapa(valores(4, e)) }));
    const g = agruparEstela(lista, 6, 12);
    expect(g.map((x) => x.letras.join('·'))).toEqual(['M', 'D·E']);
    expect(leyendaEstela(g, 'estable').map((i) => i.marca)).toEqual(['+', 'M', '●', 'D·E']);
  });

  it('D3 (G7e): en la sesión, el punto lleno dice el momento, no «Estado estable (la escala elegida)»', () => {
    expect(leyendaEstela([], 'estable').at(-1)!.texto).toBe('Estado estable (la escala elegida)');
    expect(leyendaEstela([], 'estable', 'Durante la sesión').at(-1)).toEqual({ marca: '●', texto: 'Durante la sesión' });
  });
});

describe('datos de vista y textos del tema de glucemia', () => {
  const ids = new Set(m.nodos.map((n) => n.id));
  it('está en el registro: la dirección lo abre, con «el combustible» y el mapa; desde la G6c, con tratamientos y «Horas»; desde la G7c, con la sesión y el entrenamiento; desde la G8b, con retos y valores', () => {
    expect(temaPorId('glucemia').id).toBe('glucemia');
    expect(tema.vista.central.tipo).toBe('glucemia');
    expect(tema.vista.indicador).toBe('mapa');
    expect([...tema.mandos.farmacos].sort()).toEqual(m.nodos.filter((n) => n.tipo === 'farmaco').map((n) => n.id).sort());
    for (const id of tema.mandos.farmacos) expect(vista.farmacosVista[id], id).toBeDefined();
    expect([...tema.mandos.sesion, ...tema.mandos.entrenamiento, ...(tema.mandos.prueba ?? [])]).toEqual(['sesionAerobica', 'entrenoAerobico']);
    // Fase G8b: los 13 retos y los valores orientativos (tests de retos-glucemia y valores-glucemia).
    expect(tema.retos).toHaveLength(13);
    expect(Object.keys(tema.valores.orientativos)).toHaveLength(11);
    // Fase G6c: «Horas», con la partida por defecto crónica (J2) y las pastillas de J1 y J29.
    expect(m.parametros.horizonteHoras).toBe(0.2);
    expect(tema.vista.textos.horas?.porDefecto).toBe('cronica');
    expect(tema.vista.textos.horas?.partida.cronica).toBe('Su día a día (estado estable)');
    expect(tema.vista.textos.horas?.partida.aguda).toBe('Desde hace unos días (debut o descompensación)');
    expect([tema.vista.textos.horas?.enPartida, tema.vista.textos.horas?.empiezaAhora]).toEqual(['en la partida', 'empieza ahora']);
  });

  it('los 7 mandos son las causas y los grupos contienen los 16 mecanismos una vez', () => {
    expect([...vista.ordenCausas].sort()).toEqual(m.nodos.filter((n) => n.tipo === 'causa').map((n) => n.id).sort());
    const enGrupos = vista.gruposMecanismos.flatMap((g) => g.nodos);
    expect(enGrupos.length).toBe(16);
    expect([...enGrupos].sort()).toEqual(m.nodos.filter((n) => n.tipo === 'mecanismo').map((n) => n.id).sort());
  });

  it('una ficha por nodo, ninguna de más, y nombre corto de todos', () => {
    expect(Object.keys(fichas).sort()).toEqual([...ids].sort());
    for (const id of ids) expect(vista.nombreCorto[id], id).toBeTruthy();
  });

  it('todos los ids de la vista y de los términos existen', () => {
    for (const id of [...vista.determinantes, ...vista.propiedades.map((p) => p.nodo), ...Object.keys(terminos), ...tema.panelAnalitica, ...vista.analiticaSoloEstable!.nodos])
      expect(ids.has(id), id).toBe(true);
  });

  it('cada caso tiene su «Qué mirar» y no sobra ninguno', () => {
    expect(Object.keys(vista.queMirar).map(Number).sort((a, b) => a - b)).toEqual(m.casos.map((c) => c.id).sort((a, b) => a - b));
  });

  it('cada causa tiene texto para sus casos y los «En este caso» son de casos que existen', () => {
    const casos = new Set(m.casos.map((c) => c.id));
    for (const c of m.casos) for (const id of Object.keys(c.causas)) expect(fichas[id].enCaso?.[c.id], `${id} · caso ${c.id}`).toBeTruthy();
    for (const [id, f] of Object.entries(fichas)) for (const c of Object.keys(f.enCaso ?? {})) expect(casos, `${id} · caso ${c}`).toContain(Number(c));
  });

  it('los errores frecuentes G-E salen en las fichas («Un error frecuente»)', () => {
    const avisos = Object.values(fichas).map((f) => f.aviso ?? '').filter((a) => /error frecuente/.test(a));
    expect(avisos.length).toBeGreaterThanOrEqual(12);
  });

  it('textos de la revisión de la calibración: G1 (déficit), G4 (la 203*, caso 4), G9 (escalas) y G3 (glucógeno vacío)', () => {
    expect(fichas.deficitInsulina.aviso).toMatch(/Por debajo de 0,2 solo se nota después de comer: gira también la comida/);
    expect(fichas.diuresis.aviso).toMatch(/caso 4/);
    expect(fichas.glucogenolisis.queHace).toMatch(/en «Minutos», sin insulina, el hígado vacía el glucógeno de golpe; en días ese grifo se agota y sigue la gluconeogénesis/i);
    expect(m.avisos!.fueraDeRango.textoNodo!.glucogeno.texto).toBe('Glucógeno vacío: el hígado ya no tiene reserva; la glucosa sale de la gluconeogénesis.');
  });

  it('el aviso del glucógeno vacío sale en el caso 3 en estado estable (tope declarado) y no por arriba', () => {
    expect(fueraDeRango(valores(3, 'estable'), m.avisos!, casoDe(3))).toContain('glucogeno');
    expect(m.avisos!.fueraDeRango.textoNodo!.glucogeno.signo).toBe(-1);
  });

  // Fase G7c (X24 de docs/glucemia/revision-g7-fable.md): las cifras de «cuándo no empezar» van en «En la consulta» de la
  // sesión y del entrenamiento, con su fuente (las anclas de la escala del modelo siguen siendo de la G8).
  it('sin cifras de laboratorio (mg/dL, mmol/L) en las fichas, «Qué mirar» ni los textos de la vista (salvo el límite de la ficha del mapa y «En la consulta» del ejercicio)', () => {
    const { fichaIndicador, ...resto } = vista.textos;
    const sinConsultaEjercicio = Object.fromEntries(Object.entries(fichas).map(([id, f]) => [id, ['sesionAerobica', 'entrenoAerobico'].includes(id) ? { ...f, consulta: '' } : f]));
    const textos = JSON.stringify([sinConsultaEjercicio, vista.queMirar, resto, fichaIndicador!.apartados]);
    expect(textos).not.toMatch(/mg\/dL|mmol\/L/);
  });

  it('la ficha del mapa no es un nodo, enlaza nodos del tema, explica la cruz y «M·D», y la abre «mapa glucosa–cetonas»', () => {
    const fi = vista.textos.fichaIndicador!;
    expect(fi.id).toBe('mapa');
    expect(ids.has(fi.id)).toBe(false);
    for (const e of fi.enlaces) expect(ids.has(e.id), e.id).toBe(true);
    expect(fi.apartados.map((a) => a.titulo)).toEqual(['Qué es', 'Cómo se lee aquí', 'En la clínica']);
    expect(fi.terminos).toContain('mapa glucosa–cetonas');
    const texto = fi.apartados.map((a) => a.texto).join(' ');
    expect(texto).toMatch(/cruz «\+» es lo normal/);
    expect(texto).toMatch(/«M·D»/);
    expect(texto).toMatch(/bicarbonato/);
  });

  it('notas de las tres escalas y la leyenda de formas', () => {
    const c = tema.vista.central;
    if (c.tipo !== 'glucemia') throw new Error('vista');
    expect(Object.keys(c.notasEscala).sort()).toEqual(['dias', 'estable', 'horas', 'minutos']);
    expect(c.leyenda.map((l) => l.forma)).toContain('reloj');
  });

  it('los textos no nombran las fases de la obra', () => {
    const textos = [
      ...Object.values(fichas).flatMap((f) => [f.queEs, f.queHace, f.aviso ?? '', ...Object.values(f.enCaso ?? {})]),
      ...Object.values(vista.queMirar),
    ];
    for (const t of textos) expect(t).not.toMatch(/\bfase G\d|\bG\d\b/);
  });
});

describe('el plano del mapa deja sitio a la G6', () => {
  it('la hipoglucemia de los tratamientos (−0,62, caso 23 de la propuesta de la G6) cabe dentro del plano, sin muesca', () => {
    const l = leerMapa({ glucemia: -0.62, cetonas: 0 });
    expect(l.fuera).toBe(false);
    expect(l.x).toBeGreaterThan(PLANO.x0);
  });
});

/**
 * Fase G8b (T1 de docs/glucemia/revision-g8-fable.md): en un reto sin corregir
 * (`causasOcultas`) el dibujo no enseña el déficit, la resistencia ni el ayuno;
 * la comida se ve. Lo que sale de los valores del modelo no cambia.
 */
describe('el dibujo de un reto sin corregir (T1)', () => {
  const textoDe = (d: DibujoGlucemia) => [d.aria, ...Object.values(d.rotulos).flat()].join(' | ');
  const oculto = (e: Record<string, number>, escala: Escala, sesion?: Parameters<typeof calcularDibujo>[3]) =>
    calcularDibujo(simular(m, e, escala).valores, e, escala, sesion, true);
  const visto = (e: Record<string, number>, escala: Escala) => calcularDibujo(simular(m, e, escala).valores, e, escala);

  it('sin «células β», «resiste» ni «ayuno» en los rótulos ni en el aria; las células β, neutras', () => {
    const entradas: [Record<string, number>, Escala][] = [
      [{ deficitInsulina: 1 }, 'dias'],
      [{ resistenciaInsulina: 1, deficitInsulina: 0.3 }, 'estable'],
      [{ ayuno: 1 }, 'dias'],
      [{ ayuno: 1 }, 'minutos'],
      [{ resistenciaInsulina: 1, deficitInsulina: 0.55, ayuno: 0.5, isglt2: 1 }, 'dias'],
      [{ deficitInsulina: 1, insulinaBasal: 0.7, insulinaRapida: 0.5 }, 'horas'],
    ];
    for (const [e, escala] of entradas) {
      const d = oculto(e, escala);
      const t = textoDe(d);
      expect(t, JSON.stringify(e)).not.toMatch(/células β|resiste|ayuno|no entra nada/);
      expect(d.pancreas.betaNeutras).toBe(true);
      expect(d.grasa.resistencia).toBe(0);
      expect(d.musculo.resistencia).toBe(0);
      expect(d.higado.resistencia).toBe(0);
      expect(d.intestino.ayunoActivo).toBe(false);
    }
  });

  it('lo que sale de los valores se queda: llaves, caudales, glucógeno, riñón y suprarrenal', () => {
    const e = { deficitInsulina: 1, estresAgudo: 0.7, caidaFiltracion: 1 };
    const d = oculto(e, 'estable');
    const v = visto(e, 'estable');
    expect(d.higado.insulina).toBe(v.higado.insulina);
    expect(d.higado.granulos).toBe(v.higado.granulos);
    expect(d.musculo.abiertas).toBe(v.musculo.abiertas);
    expect(d.rinon).toEqual(v.rinon);
    expect(d.rotulos.rinon).toEqual(v.rotulos.rinon);
    expect(d.rotulos.cabecera).toBe(v.rotulos.cabecera);
  });

  it('la comida se ve (reto 13): «entra glucosa» en el intestino, también en la sesión', () => {
    const e = { deficitInsulina: 1, comida: 0.6, insulinaBasal: 0.7, insulinaRapida: 0.4 };
    expect(oculto(e, 'minutos').rotulos.intestino[1]).toMatch(/entra glucosa/);
    expect(oculto(e, 'horas').rotulos.intestino[1]).toMatch(/entra glucosa/);
    expect(oculto(e, 'horas').intestino.bocados).toBeGreaterThan(0);
  });

  it('con insulina inyectada, «insulina: se inyecta» (no dice cuántas células β quedan)', () => {
    const d = oculto({ deficitInsulina: 1, insulinaBasal: 0.7 }, 'estable');
    expect(d.rotulos.pancreas[2]).toBe('insulina: se inyecta');
  });

  it('fuera del reto el dibujo es el de siempre', () => {
    for (const e of [{ deficitInsulina: 1 }, { resistenciaInsulina: 1 }, { ayuno: 1 }, { deficitInsulina: 1, comida: 0.5 }] as Record<string, number>[]) {
      for (const escala of ['minutos', 'dias', 'estable'] as Escala[]) {
        const r = simular(m, e, escala).valores;
        expect(calcularDibujo(r, e, escala, undefined, false)).toEqual(calcularDibujo(r, e, escala));
        expect(calcularDibujo(r, e, escala).pancreas.betaNeutras).toBe(false);
      }
    }
  });

  it('la leyenda tiene la línea del reto', () => {
    const c = tema.vista.central;
    if (c.tipo !== 'glucemia') throw new Error('vista');
    expect(c.leyendaReto).toBe('Reto sin corregir: el dibujo no enseña el déficit de insulina, la resistencia ni el ayuno.');
  });
});
