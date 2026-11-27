import { describe, expect, it } from 'vitest';
import { interaccionesActivas, notasActivas } from '../src/motor/avisos';
import { flecha, simular } from '../src/motor/motor';
import type { Escala, Partida } from '../src/motor/tipos';
import { insuficienciaCardiaca as modelo } from '../src/temas/insuficiencia-cardiaca';

/**
 * Fase IC8b: notas entre causas e interacciones de los tratamientos de la
 * insuficiencia cardíaca (propuesta-ic8.md, 3.2 y 3.3; revisión de Fable,
 * T14–T27). Los valores son los de la tabla 3.2 del borrador y de T19–T23.
 */
const reglas = modelo.avisos!;
const notas = (e: Record<string, number>, escala?: Escala) => notasActivas(e, reglas, {}, escala).map((n) => n.id);
const inter = (e: Record<string, number>, escala?: Escala) => interaccionesActivas(e, reglas, 'antes', reglas.interacciones, {}, escala).map((n) => n.id);
const v = (e: Record<string, number>, escala: Escala = 'estable', partida?: Partida) => simular(modelo, e, escala, { partida }).valores;
const PILARES = { arni: 1, betabloqueante: 1, espironolactona: 1, isglt2: 1 };

describe('notas de interacción de la insuficiencia cardíaca (IC8b)', () => {
  it('son nueve (T18), con texto breve y frases de PubMed', () => {
    expect(reglas.notas).toHaveLength(9);
    for (const n of [...reglas.notas!, ...reglas.interacciones!]) {
      expect(n.texto.length, n.id).toBeLessThanOrEqual(260);
      expect(n.frases?.length, n.id).toBeGreaterThan(0);
    }
    for (const n of reglas.notas!) expect(n.nivel).toBe('nota');
  });

  const parejas: [string, Record<string, number>][] = [
    ['dano-sal', { danoMiocardio: 0.4, sal: 1 }],
    ['dano-sal-baja', { danoMiocardio: 0.4, sal: -1 }],
    ['dano-rinon', { danoMiocardio: 0.4, caidaFiltracion: 1 }],
    ['edad-hipertension', { edad: 1, hipertensionCronica: 0.6 }],
    ['fibrilacion-hipertension', { fibrilacionAuricular: 1, hipertensionCronica: 0.6 }],
    ['fibrilacion-dano', { fibrilacionAuricular: 1, danoMiocardio: 0.4 }],
    ['estenosis-hipertension', { estenosisAortica: 1, hipertensionCronica: 0.6 }],
    ['estenosis-fibrilacion', { estenosisAortica: 1, fibrilacionAuricular: 1 }],
    ['edad-rinon', { edad: 1, caidaFiltracion: 1 }],
  ];

  it('cada nota salta con su pareja y no con una sola causa', () => {
    for (const [id, e] of parejas) {
      expect(notas(e), id).toContain(id);
      for (const k of Object.keys(e)) expect(notas({ [k]: e[k] }), `${id} solo con ${k}`).not.toContain(id);
    }
    expect(notas({})).toEqual([]);
  });

  it('la sal cuenta por su extremo', () => {
    expect(notas({ danoMiocardio: 0.4, sal: 1 })).not.toContain('dano-sal-baja');
    expect(notas({ danoMiocardio: 0.4, sal: -1 })).not.toContain('dano-sal');
  });

  describe('el modelo sigue mostrando lo que cuentan (tabla 3.2)', () => {
    it('1: con la sal, más congestión que con el daño solo («Días»)', () => {
      expect(v({ danoMiocardio: 0.4, sal: 1 }, 'dias').presionLlenado).toBeGreaterThan(v({ danoMiocardio: 0.4 }, 'dias').presionLlenado + 0.1);
    });
    it('2 (T14): la sal muy baja quita congestión, baja el gasto y sube la renina, también sin el daño', () => {
      const con = v({ danoMiocardio: 0.4, sal: -1 });
      const dano = v({ danoMiocardio: 0.4 });
      const sola = v({ sal: -1 });
      expect(con.presionLlenado).toBeLessThan(dano.presionLlenado - 0.15);
      expect(con.gc).toBeLessThan(dano.gc - 0.05);
      expect(flecha(con.renina)).toBe('↑');
      expect(flecha(sola.renina)).toBe('↑');
      expect(sola.gc).toBeLessThan(-0.1);
    });
    it('3: corazón y riñón, el NT-proBNP más alto que con cada uno', () => {
      const j = v({ danoMiocardio: 0.4, caidaFiltracion: 1 });
      expect(j.ntprobnp).toBeGreaterThan(v({ danoMiocardio: 0.4 }).ntprobnp);
      expect(j.ntprobnp).toBeGreaterThan(v({ caidaFiltracion: 1 }).ntprobnp);
      expect(flecha(j.ntprobnp)).toBe('↑↑');
    });
    it('4: edad e hipertensión, congestión con la FEVI normal; la edad sola no', () => {
      const j = v({ edad: 1, hipertensionCronica: 0.6 });
      expect(flecha(j.presionLlenado)).toBe('↑↑');
      expect(flecha(j.fevi)).toBe('=');
      expect(flecha(v({ edad: 1 }).presionLlenado)).toBe('=');
    });
    it('5: la fibrilación en el ventrículo rígido sube mucho la presión de llenado', () => {
      const j = v({ fibrilacionAuricular: 1, hipertensionCronica: 0.6 });
      expect(j.presionLlenado).toBeGreaterThan(v({ hipertensionCronica: 0.6 }).presionLlenado + 0.2);
      expect(j.gc).toBeLessThan(v({ hipertensionCronica: 0.6 }).gc);
    });
    it('6 (T16): cada una sola se equilibra; juntas, en el tope del sodio', () => {
      expect(Math.abs(v({ fibrilacionAuricular: 1 }).sodio)).toBeLessThan(0.5);
      expect(Math.abs(v({ danoMiocardio: 0.4 }).sodio)).toBeLessThan(0.5);
      expect(v({ fibrilacionAuricular: 1, danoMiocardio: 0.4 }).sodio).toBeGreaterThan(0.95);
    });
    it('7: dos cargas, más congestión y la tensión alta', () => {
      const j = v({ estenosisAortica: 1, hipertensionCronica: 0.6 });
      expect(j.presionLlenado).toBeGreaterThan(v({ estenosisAortica: 1 }).presionLlenado);
      expect(flecha(j.pam)).toBe('↑');
    });
    it('8: la fibrilación en la estenosis («Horas», crónica) sube la presión de llenado y baja el gasto', () => {
      const r = simular(modelo, { estenosisAortica: 1, fibrilacionAuricular: 1 }, 'horas', { partida: 'cronica' });
      expect(r.valores.presionLlenado).toBeGreaterThan(r.base!.presionLlenado + 0.1);
      expect(r.valores.gc).toBeLessThan(r.base!.gc - 0.05);
    });
    it('9 (T17): edad y riñón, NT-proBNP «↑» sin congestión', () => {
      const j = v({ edad: 1, caidaFiltracion: 1 });
      expect(flecha(j.ntprobnp)).toBe('↑');
      expect(flecha(j.presionLlenado)).toBe('=');
    });
  });
});

describe('interacciones de los tratamientos de la insuficiencia cardíaca (IC8b)', () => {
  it('las dos de la IC6b y las cinco nuevas (la I4 en dos entradas)', () => {
    expect(reglas.interacciones!.map((i) => i.id)).toEqual([
      'ieca-arni', 'ara2-arni', 'ieca-ara2', 'asa-tiazida', 'asa-iv-tiazida', 'nitroglicerina-estenosis', 'betabloqueante-descompensacion', 'nitroglicerina-fe-conservada',
    ]);
    expect(reglas.interacciones!.find((i) => i.id === 'ieca-ara2')!.nivel).toBe('precaucion');
    expect(reglas.interacciones!.find((i) => i.id === 'nitroglicerina-fe-conservada')!.nivel).toBe('nota');
  });

  it('I3 (T19): salta con los dos; el simulador baja algo más la congestión y no sube el potasio', () => {
    expect(inter({ ieca: 1, ara2: 1 })).toContain('ieca-ara2');
    expect(inter({ ieca: 1 })).not.toContain('ieca-ara2');
    const solo = v({ danoMiocardio: 0.6, ieca: 1 });
    const dos = v({ danoMiocardio: 0.6, ieca: 1, ara2: 1 });
    expect(dos.presionLlenado).toBeLessThan(solo.presionLlenado - 0.05);
    expect(Math.abs(dos.potasio - solo.potasio)).toBeLessThan(0.02);
  });

  it('I4 (T20): con el asa oral siempre; con la intravenosa, solo en «Horas»; nunca dos veces', () => {
    for (const e of ['estable', 'dias', 'minutos', 'horas'] as Escala[]) expect(inter({ tiazida: 1, diureticoAsa: 1 }, e), e).toEqual(['asa-tiazida']);
    for (const e of ['estable', 'dias', 'minutos'] as Escala[]) expect(inter({ tiazida: 1, asaIntravenosa: 1 }, e), e).toEqual([]);
    expect(inter({ tiazida: 1, asaIntravenosa: 1 }, 'horas')).toEqual(['asa-iv-tiazida']);
    expect(inter({ tiazida: 1, asaIntravenosa: 1, diureticoAsa: 1 }, 'horas')).toEqual(['asa-tiazida']);
    // En estado estable el modelo enseña las dos cosas; en «Horas», solo el potasio.
    const sin = v({ danoMiocardio: 1, diureticoAsa: 1 });
    const con = v({ danoMiocardio: 1, diureticoAsa: 1, tiazida: 1 });
    expect(con.presionLlenado).toBeLessThan(sin.presionLlenado - 0.2);
    expect(con.potasio).toBeLessThan(sin.potasio - 0.2);
    const hSin = v({ danoMiocardio: 1, asaIntravenosa: 1 }, 'horas', 'aguda');
    const hCon = v({ danoMiocardio: 1, asaIntravenosa: 1, tiazida: 1 }, 'horas', 'aguda');
    expect(Math.abs(hCon.presionLlenado - hSin.presionLlenado)).toBeLessThan(0.03);
    expect(hCon.potasio).toBeLessThan(hSin.potasio - 0.15);
  });

  it('I5 e I6 (T21): solo en «Horas»', () => {
    expect(inter({ nitroglicerina: 1, estenosisAortica: 1 }, 'horas')).toContain('nitroglicerina-estenosis');
    expect(inter({ nitroglicerina: 1, estenosisAortica: 1 }, 'estable')).not.toContain('nitroglicerina-estenosis');
    expect(inter({ betabloqueante: 1, danoMiocardio: 1 }, 'horas')).toContain('betabloqueante-descompensacion');
    expect(inter({ betabloqueante: 1, danoMiocardio: 1 }, 'estable')).not.toContain('betabloqueante-descompensacion');
    // I5: la nitroglicerina baja el gasto y la sistólica de la estenosis.
    const sin = v({ estenosisAortica: 1 }, 'horas', 'cronica');
    const con = v({ estenosisAortica: 1, nitroglicerina: 1 }, 'horas', 'cronica');
    expect(con.gc).toBeLessThan(sin.gc - 0.1);
    expect(con.pas).toBeLessThan(sin.pas - 0.1);
    // I6: el betabloqueante recién puesto baja el gasto en horas (caso 25).
    expect(v({ danoMiocardio: 1, betabloqueante: 1 }, 'horas', 'aguda').gc).toBeLessThan(v({ danoMiocardio: 1 }, 'horas', 'aguda').gc - 0.05);
  });

  it('I7 (T23): nitroglicerina en la FE conservada, solo en «Horas» y sin el daño; baja más el gasto que la sistólica sube', () => {
    expect(inter({ nitroglicerina: 1, hipertensionCronica: 0.6, edad: 1 }, 'horas')).toContain('nitroglicerina-fe-conservada');
    expect(inter({ nitroglicerina: 1, hipertensionCronica: 0.6, danoMiocardio: 0.6 }, 'horas')).not.toContain('nitroglicerina-fe-conservada');
    expect(inter({ nitroglicerina: 1, hipertensionCronica: 0.6 }, 'estable')).not.toContain('nitroglicerina-fe-conservada');
    const sin = v({ edad: 1, hipertensionCronica: 0.6 }, 'horas', 'cronica');
    const con = v({ edad: 1, hipertensionCronica: 0.6, nitroglicerina: 1 }, 'horas', 'cronica');
    expect(con.gc).toBeLessThan(sin.gc - 0.1);
    expect(con.pas).toBeLessThan(sin.pas - 0.1);
  });

  it('T25: el potasio con los tres que lo retienen no lleva interacción (lo dice el aviso de potasio alto)', () => {
    expect(inter({ ...PILARES, ieca: 0, caidaFiltracion: 1 })).toEqual([]);
  });
});
