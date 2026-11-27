import { describe, expect, it } from 'vitest';
import { interaccionesActivas, notasActivas } from '../src/motor/avisos';
import { flecha, simular } from '../src/motor/motor';
import type { Escala, Partida } from '../src/motor/tipos';
import { natremia as modelo } from '../src/temas/natremia';

// Fase N8: notas entre causas e interacciones de los tratamientos de la natremia
// (propuesta-n8.md, 3.2 y 3.3; revisión de Fable, T13–T21).
const reglas = modelo.avisos!;
const notas = (e: Record<string, number>, escala?: Escala) => notasActivas(e, reglas, {}, escala).map((n) => n.id);
const inter = (e: Record<string, number>, escala?: Escala) => interaccionesActivas(e, reglas, 'antes', reglas.interacciones, {}, escala).map((n) => n.id);
const v = (e: Record<string, number>, escala: Escala = 'estable', partida?: Partida) => simular(modelo, e, escala, { partida });

describe('notas de interacción de la natremia (fase N8)', () => {
  it('son nueve (la 10, edad y calor, fuera: T16), con texto breve y frases de PubMed', () => {
    expect(reglas.notas).toHaveLength(9);
    expect(reglas.notas!.map((n) => n.id)).not.toContain('edad-calor');
    for (const n of reglas.notas!) {
      expect(n.nivel).toBe('nota');
      expect(n.texto.length, n.id).toBeLessThanOrEqual(260);
      expect(n.frases?.length, n.id).toBeGreaterThan(0);
    }
  });

  const parejas: [string, Record<string, number>][] = [
    ['polidipsia-solutos', { polidipsia: 0.6, dietaSolutos: 1 }],
    ['edad-polidipsia', { edad: 1, polidipsia: 1 }],
    ['edad-agua', { edad: 0.8, accesoAgua: -0.3 }],
    ['diabetes-insipida-agua', { adhAutonoma: -1, accesoAgua: -0.5 }],
    ['diabetes-insipida-agua', { diNefrogenica: 1, accesoAgua: -0.5 }],
    ['perdidas-agua', { perdidasDigestivas: 1, accesoAgua: -0.5 }],
    ['hiperglucemia-agua', { hiperglucemia: 0.7, accesoAgua: -0.5 }],
    ['siadh-sal-baja', { adhAutonoma: 1, sal: -1 }],
    ['siadh-sal-alta', { adhAutonoma: 1, sal: 1 }],
    ['siadh-solutos', { adhAutonoma: 1, dietaSolutos: 1 }],
  ];

  it('cada nota salta con su pareja y no con una sola causa', () => {
    for (const [id, e] of parejas) {
      expect(notas(e), id).toContain(id);
      for (const k of Object.keys(e)) expect(notas({ [k]: e[k] }), `${id} solo con ${k}`).not.toContain(id);
    }
    expect(notas({})).toEqual([]);
  });

  it('el extremo de la rueda cuenta', () => {
    expect(notas({ adhAutonoma: 1, accesoAgua: -0.5 })).not.toContain('diabetes-insipida-agua');
    expect(notas({ adhAutonoma: -1, sal: -1 })).not.toContain('siadh-sal-baja');
    expect(notas({ adhAutonoma: 1, sal: 1 })).not.toContain('siadh-sal-baja');
    expect(notas({ adhAutonoma: 1, sal: -1 })).not.toContain('siadh-sal-alta');
    expect(notas({ adhAutonoma: -1, dietaSolutos: 1 })).not.toContain('siadh-solutos');
    expect(notas({ polidipsia: 0.1, dietaSolutos: 1 })).toEqual([]);
  });

  // Lo que cada nota dice del modelo (valores de la tabla 3.2): si una recalibración lo cambia, hay que reescribir la nota.
  describe('el modelo muestra lo que cuentan las notas', () => {
    it('1 · pocos solutos y mucha bebida: «↓↓», cada una sola casi no baja', () => {
      expect(v({ polidipsia: 0.6, dietaSolutos: 1 }).valores.natremia).toBeLessThan(-0.5);
      expect(v({ polidipsia: 0.6 }).valores.natremia).toBeGreaterThan(-0.15);
      expect(Math.abs(v({ dietaSolutos: 1 }).valores.natremia)).toBeLessThan(0.15);
    });
    it('2 · la edad baja más la natremia con la polidipsia', () => {
      expect(v({ edad: 1, polidipsia: 1 }).valores.natremia).toBeLessThan(v({ polidipsia: 1 }).valores.natremia - 0.1);
    });
    it('3 · con la edad la misma falta de agua sube más la natremia (la sed no baja: la nota lo dice)', () => {
      const con = v({ edad: 0.8, accesoAgua: -0.3 }).valores;
      const sin = v({ accesoAgua: -0.3 }).valores;
      expect(flecha(con.natremia)).toBe('↑↑');
      expect(con.natremia).toBeGreaterThan(sin.natremia + 0.3);
      expect(con.sed).toBeGreaterThan(sin.sed);
    });
    it('4 · sin agua, la diabetes insípida sube deprisa la natremia («Días»), central y nefrogénica', () => {
      for (const di of [{ adhAutonoma: -1 }, { diNefrogenica: 1 }] as Record<string, number>[]) {
        const r = v({ ...di, accesoAgua: -0.5 }, 'dias').valores;
        expect(r.natremia).toBeGreaterThan(0.5);
        expect(r.natremia).toBeGreaterThan(Math.max(v(di, 'dias').valores.natremia, v({ accesoAgua: -0.5 }, 'dias').valores.natremia) + 0.2);
        expect(r.volCerebro).toBeLessThan(-0.5);
      }
    });
    it('5 · sin agua, las pérdidas digestivas suben la natremia («Días»)', () => {
      expect(v({ perdidasDigestivas: 1 }, 'dias').valores.natremia).toBeLessThan(0);
      expect(v({ perdidasDigestivas: 1, accesoAgua: -0.5 }, 'dias').valores.natremia).toBeGreaterThan(0.15);
    });
    it('6 · sin agua, la hiperglucemia pasa de natremia baja a alta y dispara la osmolaridad («Días»)', () => {
      const sola = v({ hiperglucemia: 0.7 }, 'dias').valores;
      const r = v({ hiperglucemia: 0.7, accesoAgua: -0.5 }, 'dias').valores;
      expect(sola.natremia).toBeLessThan(-0.15);
      expect(r.natremia).toBeGreaterThan(0.15);
      expect(r.osmP).toBeGreaterThan(0.5);
    });
    it('7 · poca sal baja más la natremia del SIADH y quita el sodio urinario alto', () => {
      const siadh = v({ adhAutonoma: 1 }).valores;
      const r = v({ adhAutonoma: 1, sal: -1 }).valores;
      expect(r.natremia).toBeLessThan(siadh.natremia - 0.1);
      expect(flecha(siadh.sodioU)).toBe('↑');
      expect(r.sodioU).toBeLessThan(-0.15);
      expect(r.sodio).toBeLessThan(siadh.sodio - 0.1);
    });
    it('8 · la sal sube la natremia del SIADH', () => {
      expect(v({ adhAutonoma: 1, sal: 1 }).valores.natremia).toBeGreaterThan(v({ adhAutonoma: 1 }).valores.natremia + 0.15);
    });
    it('9 · límite: con el SIADH la dieta pobre en solutos no cambia la natremia (la nota lo dice)', () => {
      expect(Math.abs(v({ adhAutonoma: 1, dietaSolutos: 1 }).valores.natremia - v({ adhAutonoma: 1 }).valores.natremia)).toBeLessThan(0.02);
    });
    it('las parejas en su escala no llegan al tope de escala de la natremia', () => {
      for (const [id, e] of parejas) {
        const escala: Escala = ['diabetes-insipida-agua', 'perdidas-agua', 'hiperglucemia-agua'].includes(id) ? 'dias' : 'estable';
        expect(Math.abs(v(e, escala).valores.natremia), id).toBeLessThan(0.95);
      }
    });
  });
});

describe('interacciones de los tratamientos de la natremia (fase N8)', () => {
  it('son cinco, con frases de PubMed; la de la desmopresina, contraindicada', () => {
    expect(reglas.interacciones!.map((i) => i.id)).toEqual(['tiazida-polidipsia', 'tiazida-edad', 'tiazida-insuficiencia-cardiaca', 'desmopresina-polidipsia', 'salino-siadh']);
    for (const i of reglas.interacciones!) expect(i.frases?.length, i.id).toBeGreaterThan(0);
    expect(reglas.interacciones!.find((i) => i.id === 'desmopresina-polidipsia')!.nivel).toBe('contraindicado');
  });

  it('saltan con su pareja, no con el tratamiento solo; la I1 no salta con la dieta (T17); la I5 solo en «Horas»', () => {
    expect(inter({ tiazida: 1, polidipsia: 0.5 })).toContain('tiazida-polidipsia');
    expect(inter({ tiazida: 1, dietaSolutos: 1 })).toEqual([]);
    expect(inter({ tiazida: 1, edad: 1 })).toContain('tiazida-edad');
    expect(inter({ tiazida: 1, icCirrosis: 1 })).toContain('tiazida-insuficiencia-cardiaca');
    expect(inter({ desmopresina: 1, polidipsia: 1 })).toContain('desmopresina-polidipsia');
    expect(inter({ salinoIsotonico: 1, adhAutonoma: 1 }, 'horas')).toContain('salino-siadh');
    expect(inter({ salinoIsotonico: 1, adhAutonoma: 1 }, 'estable')).not.toContain('salino-siadh');
    expect(inter({ salinoIsotonico: 1, adhAutonoma: -1 }, 'horas')).not.toContain('salino-siadh');
    for (const t of ['tiazida', 'desmopresina', 'salinoIsotonico']) expect(inter({ [t]: 1 }, 'horas'), t).toEqual([]);
  });

  describe('el modelo muestra lo que cuentan', () => {
    it('I1 · tiazida y polidipsia: la natremia baja más que con cada una', () => {
      const r = v({ tiazida: 1, polidipsia: 0.5 }).valores.natremia;
      expect(r).toBeLessThan(Math.min(v({ tiazida: 1 }).valores.natremia, v({ polidipsia: 0.5 }).valores.natremia) - 0.15);
    });
    it('I2 · tiazida en la persona mayor: apenas baja más (la nota lo dice)', () => {
      const d = v({ tiazida: 1, edad: 1 }).valores.natremia - v({ tiazida: 1 }).valores.natremia;
      expect(d).toBeLessThanOrEqual(0);
      expect(d).toBeGreaterThan(-0.1);
    });
    it('I3 · insuficiencia cardíaca («Días»): la tiazida apenas la baja; el asa la mejora (la nota lo dice)', () => {
      const ic = v({ icCirrosis: 1 }, 'dias').valores.natremia;
      expect(Math.abs(v({ icCirrosis: 1, tiazida: 1 }, 'dias').valores.natremia - ic)).toBeLessThan(0.06);
      expect(v({ icCirrosis: 1, diureticoAsa: 1 }, 'dias').valores.natremia).toBeGreaterThan(ic + 0.15);
    });
    it('I4 · desmopresina con polidipsia («Días»): intoxicación por agua', () => {
      const r = v({ desmopresina: 1, polidipsia: 1 }, 'dias').valores;
      expect(r.natremia).toBeLessThan(-0.5);
      expect(r.volCerebro).toBeGreaterThan(0.5);
      expect(r.natremia).toBeLessThan(v({ polidipsia: 1 }, 'dias').valores.natremia - 0.2);
    });
    it('I5 · suero fisiológico en el SIADH («Horas», crónica): no mejora la natremia', () => {
      const r = v({ salinoIsotonico: 1, adhAutonoma: 1 }, 'horas', 'cronica');
      expect(r.valores.natremia).toBeLessThan(r.base!.natremia + 0.03);
    });
  });
});
