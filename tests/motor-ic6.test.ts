import { describe, expect, it } from 'vitest';
import { aporteRelacion, bloqueoEnEscala, bloqueosActivos, encimaDeHoras, simular, tratamientosSoloEnHoras } from '../src/motor/motor';
import type { Modelo, Nodo, Relacion, RelacionBloquea, RelacionSuma } from '../src/motor/tipos';
import { hipertension } from '../src/temas/hipertension';
import { natremia } from '../src/temas/natremia';
import { insuficienciaCardiaca } from '../src/temas/insuficiencia-cardiaca';

/**
 * Fase IC6b: los tres cambios de motor de la revisión de la IC6
 * (docs/insuficiencia-cardiaca/revision-ic6-fable.md): J2 (en «horas», lo
 * congelado con las dosis de la partida), J3 (desencadenantes del tema encima
 * de la partida) y J9 (bloqueos con escala mínima, `desde`). Con un modelo de
 * juguete: c → m (minutos), m → lento (estado estable), f bloquea la de estado
 * estable y, desde el estado estable, la de minutos.
 */
const nodo = (id: string, tipo: Nodo['tipo'], calculo: Nodo['calculo']): Nodo => ({ id, codigo: id, nombre: id, tipo, calculo, rango: [-1, 1] });
const suma = (n: number, origen: string, destino: string, tiempo: RelacionSuma['tiempo']): RelacionSuma =>
  ({ n, tipo: 'suma', origen, destino, signo: '+', intensidad: 1, tiempo, fuente: 'PubMed', explicacion: '' });
const bloqueo = (n: number, relaciones: number[], extra: Partial<RelacionBloquea> = {}): RelacionBloquea =>
  ({ n, tipo: 'bloquea', origen: 'f', destino: 'm', relaciones, maximo: 0.5, fuente: 'PubMed', explicacion: '', ...extra });

const juguete = (relaciones: Relacion[], horas?: Modelo['horas']): Modelo => ({
  id: 'juguete', nombre: 'juguete',
  nodos: [nodo('c', 'causa', 'entrada'), { ...nodo('f', 'farmaco', 'entrada'), rango: [0, 1] }, nodo('m', 'mecanismo', 'suma'), nodo('lento', 'mecanismo', 'suma'), nodo('v', 'salida', 'acumulador')],
  relaciones: [...relaciones, suma(9, 'm', 'v', 'dias')],
  casos: [],
  parametros: { amortiguacion: 0.3, paso: 0.01, horizonteDias: 0.3, horizonteHoras: 0.1, tolerancia: 1e-9, maxIteraciones: 100000 },
  ...(horas ? { horas } : {}),
});

describe('J9: bloqueos con escala mínima (`desde`)', () => {
  const m = juguete([suma(1, 'c', 'm', 'minutos'), suma(2, 'm', 'lento', 'estable'), bloqueo(4, [1], { desde: 'estable' })]);
  const r4 = m.relaciones.find((r) => r.n === 4) as RelacionBloquea;

  it('solo actúa desde su escala; «horas» cuenta como «días»; en la sesión, siempre', () => {
    expect(['minutos', 'horas', 'dias', 'estable'].map((e) => bloqueoEnEscala(r4, e as never))).toEqual([false, false, false, true]);
    expect(bloqueoEnEscala(r4, 'minutos', 'durante')).toBe(true);
    expect(bloqueoEnEscala({ ...r4, desde: undefined }, 'minutos')).toBe(true);
  });

  it('en «minutos» y «días» no bloquea; en estado estable, sí', () => {
    const e = { c: 1, f: 1 };
    expect(simular(m, e, 'minutos').valores.m).toBeCloseTo(Math.tanh(1), 6);
    expect(simular(m, e, 'dias').valores.m).toBeCloseTo(Math.tanh(1), 6);
    expect(simular(m, e, 'estable').valores.m).toBeCloseTo(Math.tanh(0.5), 6);
    expect(simular(m, e, 'horas').valores.m).toBeCloseTo(Math.tanh(1), 6);
  });

  it('la ficha dice lo mismo que el motor', () => {
    const v = { c: 1, f: 1, m: 0, lento: 0, v: 0 };
    expect(bloqueosActivos(m, v, 'antes', 'minutos').has(1)).toBe(false);
    expect(bloqueosActivos(m, v, 'antes', 'estable').get(1)?.fraccion).toBe(0.5);
    const r1 = m.relaciones.find((r) => r.n === 1) as RelacionSuma;
    expect(aporteRelacion(m, r1, v, 'antes', undefined, 'minutos')).toBeCloseTo(1, 12);
    expect(aporteRelacion(m, r1, v, 'antes', undefined, 'estable')).toBeCloseTo(0.5, 12);
  });
});

describe('J2: en «horas», lo congelado con las dosis de la partida', () => {
  const m = juguete([suma(1, 'c', 'm', 'minutos'), suma(2, 'm', 'lento', 'estable'), bloqueo(3, [2])]);

  it('un bloqueo sobre una relación de estado estable no cambia en horas (partida crónica)', () => {
    const partida = simular(m, { c: 1 }, 'estable').valores;
    const horas = simular(m, { c: 1, f: 1 }, 'horas', { partida: 'cronica' });
    expect(horas.base!.lento).toBeCloseTo(partida.lento, 9);
    expect(horas.valores.lento).toBeCloseTo(partida.lento, 9);
    // En estado estable, el bloqueo sí actúa.
    expect(simular(m, { c: 1, f: 1 }, 'estable').valores.lento).toBeLessThan(partida.lento - 0.1);
  });

  it('la ficha no la da por bloqueada en «horas» y su aporte es el de la partida', () => {
    const r = simular(m, { c: 1, f: 1 }, 'horas', { partida: 'cronica' });
    expect(bloqueosActivos(m, r.valores, 'antes', 'horas').has(2)).toBe(false);
    expect(bloqueosActivos(m, r.valores, 'antes', 'estable').has(2)).toBe(true);
    const r2 = m.relaciones.find((x) => x.n === 2) as RelacionSuma;
    expect(aporteRelacion(m, r2, r.valores, 'antes', r.base, 'horas')).toBeCloseTo(r.base!.m, 12);
  });
});

describe('J3: desencadenantes del tema, encima de la partida en «horas»', () => {
  const relaciones = [suma(1, 'c', 'm', 'minutos'), suma(2, 'm', 'lento', 'estable')];
  const con = juguete(relaciones, { desencadenantes: ['c'] });
  const sin = juguete(relaciones);

  it('`encimaDeHoras` los añade a los tratamientos', () => {
    expect([...encimaDeHoras(con)].sort()).toEqual(['c', 'f']);
    expect([...encimaDeHoras(sin)]).toEqual(['f']);
  });

  it('la partida no lo lleva y lo lento se queda en la partida; en las otras escalas, como siempre', () => {
    const h = simular(con, { c: 1 }, 'horas', { partida: 'cronica' });
    expect(h.base!.m).toBe(0);
    expect(h.valores.m).toBeCloseTo(Math.tanh(1), 6);
    expect(h.valores.lento).toBeCloseTo(0, 9);
    expect(simular(sin, { c: 1 }, 'horas', { partida: 'cronica' }).valores.lento).toBeGreaterThan(0.5);
    for (const e of ['minutos', 'dias', 'estable'] as const)
      expect(simular(con, { c: 1 }, e).valores, e).toEqual(simular(sin, { c: 1 }, e).valores);
  });
});

describe('los otros temas no usan nada de esto', () => {
  it('ningún bloqueo de la hipertensión ni de la natremia lleva `desde`, y ninguno tiene desencadenantes', () => {
    for (const m of [hipertension, natremia]) {
      expect(m.relaciones.some((r) => r.tipo === 'bloquea' && r.desde), m.id).toBe(false);
      expect(m.horas, m.id).toBeUndefined();
    }
  });

  it('en la natremia ningún bloqueo apunta a una relación de estado estable (J2 no le cambia nada)', () => {
    const estables = new Set(natremia.relaciones.filter((r) => r.tipo === 'suma' && r.tiempo === 'estable').map((r) => r.n));
    for (const r of natremia.relaciones) if (r.tipo === 'bloquea') for (const n of r.relaciones) expect(estables.has(n), `${r.n} → ${n}`).toBe(false);
  });
});

/**
 * Fase G6c (J1 de docs/glucemia/revision-g6-fable.md): con
 * `horas.tratamientosEnPartida`, los tratamientos que no son «solo en horas» van
 * en la partida; encima, solo los «solo en horas». En el juguete: f (de base,
 * c → m) y r (solo en «horas», con `hasta: 'horas'`).
 */
describe('J1 de la glucemia: tratamientos de base en la partida de «horas»', () => {
  const nodos = (m: Modelo): Modelo => ({ ...m, nodos: [...m.nodos, { ...nodo('r', 'farmaco', 'entrada'), rango: [0, 1] }] });
  const relaciones: Relacion[] = [
    suma(1, 'c', 'm', 'minutos'), suma(2, 'm', 'lento', 'estable'), suma(3, 'f', 'm', 'minutos'),
    { ...suma(5, 'r', 'm', 'horas'), hasta: 'horas' },
    { n: 6, tipo: 'modula', origen: 'r', destino: 'r', relaciones: [1], fuente: 'PubMed', explicacion: '' },
  ];
  const con = nodos(juguete(relaciones, { tratamientosEnPartida: true }));
  const sin = nodos(juguete(relaciones));

  it('`tratamientosSoloEnHoras` sale del dato (un `modula` no cuenta) y `encimaDeHoras` solo los lleva a ellos', () => {
    expect([...tratamientosSoloEnHoras(con)]).toEqual(['r']);
    expect([...encimaDeHoras(con)]).toEqual(['r']);
    expect([...encimaDeHoras(sin)].sort()).toEqual(['f', 'r']);
  });

  it('con la opción, «horas» crónica sin nada encima es el estado estable con el tratamiento de base', () => {
    const h = simular(con, { c: 0.5, f: 1 }, 'horas', { partida: 'cronica' });
    const e = simular(con, { c: 0.5, f: 1 }, 'estable').valores;
    for (const id of ['m', 'lento', 'v']) {
      expect(Math.abs(h.base![id] - e[id]), id).toBeLessThan(1e-9);
      expect(Math.abs(h.valores[id] - e[id]), id).toBeLessThan(1e-6);
    }
    // Sin la opción, el tratamiento de base va encima y la partida no lo lleva.
    expect(simular(sin, { c: 0.5, f: 1 }, 'horas', { partida: 'cronica' }).base!.lento).toBeCloseTo(simular(sin, { c: 0.5 }, 'estable').valores.lento, 9);
  });

  it('en las otras escalas no cambia nada', () => {
    for (const e of ['minutos', 'dias', 'estable'] as const)
      expect(simular(con, { c: 1, f: 1, r: 1 }, e).valores, e).toEqual(simular(sin, { c: 1, f: 1, r: 1 }, e).valores);
  });

  it('la natremia y la insuficiencia cardíaca no la declaran', () => {
    expect(natremia.horas?.tratamientosEnPartida).toBeUndefined();
    expect(insuficienciaCardiaca.horas?.tratamientosEnPartida).toBeUndefined();
  });
});
