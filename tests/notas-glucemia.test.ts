import { describe, expect, it } from 'vitest';
import { interaccionesActivas, notasActivas } from '../src/motor/avisos';
import { flecha, simular } from '../src/motor/motor';
import type { Escala, Estado } from '../src/motor/tipos';
import { glucemia as modelo } from '../src/temas/glucemia';
import { casosTratamiento } from '../src/temas/glucemia/casos-tratamiento';
import { mapaGlucosaCetonas } from '../src/temas/glucemia/mapa';

/**
 * Fase G8b: notas entre causas e interacciones de los tratamientos de la
 * glucemia (propuesta-g8.md, 3.2 y 3.3; revisión de Fable 5.2, T16–T27). Los
 * valores son los de las tablas 3.2 y 3.3 del borrador, comprobados en la revisión.
 */
const reglas = modelo.avisos!;
const ESCALAS: Escala[] = ['minutos', 'dias', 'estable', 'horas'];
const notas = (e: Estado, escala?: Escala) => notasActivas(e, reglas, {}, escala).map((n) => n.id);
const inter = (e: Estado, escala?: Escala) => interaccionesActivas(e, reglas, 'antes', reglas.interacciones, {}, escala).map((n) => n.id);
const v = (e: Estado, escala: Escala = 'estable') => simular(modelo, e, escala, escala === 'horas' ? { partida: 'cronica' } : {}).valores;
const T2 = { resistenciaInsulina: 1, deficitInsulina: 0.3 };
const T2_LEVE = { resistenciaInsulina: 0.6, deficitInsulina: 0.3 };

describe('notas de interacción de la glucemia (G8b)', () => {
  it('cinco notas (T19) y siete interacciones (T27), con texto breve y frases de PubMed', () => {
    expect(reglas.notas!.map((n) => n.id)).toEqual(['dos-defectos', 'estres-deficit', 'ayuno-deficit', 'corticoides-diabetes', 'rinon-peptido']);
    expect(reglas.interacciones!.map((n) => n.id)).toEqual([
      'sulfonilurea-insulina', 'sulfonilurea-rinon', 'metformina-rinon', 'glp1-hipoglucemiantes', 'glucagon-ayuno', 'isglt2-ayuno', 'metformina-estres',
    ]);
    for (const n of [...reglas.notas!, ...reglas.interacciones!]) {
      expect(n.texto.length, n.id).toBeLessThanOrEqual(260);
      expect(n.frases?.length, n.id).toBeGreaterThan(0);
    }
    for (const n of reglas.notas!) expect(n.nivel).toBe('nota');
    // T22 (P8): la metformina con el riñón, precaución; todas las interacciones lo son.
    for (const n of reglas.interacciones!) expect(n.nivel, n.id).toBe('precaucion');
  });

  // Pareja y escala donde actúan las dos ruedas.
  const parejas: [string, Estado, Escala][] = [
    ['dos-defectos', { resistenciaInsulina: 1, deficitInsulina: 0.5 }, 'estable'],
    ['estres-deficit', { estresAgudo: 1, deficitInsulina: 0.5 }, 'dias'],
    ['ayuno-deficit', { ayuno: 1, deficitInsulina: 0.5 }, 'dias'],
    ['corticoides-diabetes', { corticoides: 1, resistenciaInsulina: 1 }, 'estable'],
    ['rinon-peptido', { caidaFiltracion: 1, resistenciaInsulina: 1 }, 'estable'],
  ];

  it('cada nota salta con su pareja y no con una sola causa', () => {
    for (const [id, e, escala] of parejas) {
      expect(notas(e, escala), id).toContain(id);
      for (const k of Object.keys(e)) expect(notas({ [k]: e[k] }, escala), `${id} solo con ${k}`).not.toContain(id);
    }
    expect(notas({})).toEqual([]);
  });

  it('T16: cada nota calla en la escala donde una de sus ruedas no actúa', () => {
    const donde: Record<string, Escala[]> = {
      'dos-defectos': ESCALAS,
      'estres-deficit': ['dias', 'estable', 'horas'],
      'ayuno-deficit': ['dias', 'estable', 'horas'],
      'corticoides-diabetes': ['dias', 'estable', 'horas'],
      'rinon-peptido': ['estable', 'horas'],
    };
    for (const [id, e] of parejas) for (const escala of ESCALAS) expect(notas(e, escala).includes(id), `${id} en ${escala}`).toBe(donde[id].includes(escala));
  });

  it('T16: donde callan, el modelo no enseña lo que cuentan', () => {
    // El estrés agudo en «Minutos»: sin una sola cetona.
    expect(v({ estresAgudo: 1, deficitInsulina: 0.5 }, 'minutos').cetonas).toBeLessThan(0.01);
    // Los corticoides en «Minutos»: el nodo en 0.
    expect(Math.abs(v({ corticoides: 1 }, 'minutos').glucocorticoide)).toBeLessThan(0.01);
    // El riñón en «Días»: la creatinina y el péptido C como sin él.
    expect(Math.abs(v({ caidaFiltracion: 1 }, 'dias').creatinina)).toBeLessThan(0.01);
    expect(v({ caidaFiltracion: 1, resistenciaInsulina: 1 }, 'dias').peptidoC).toBeCloseTo(v({ resistenciaInsulina: 1 }, 'dias').peptidoC, 6);
  });

  describe('el modelo sigue mostrando lo que cuentan (tabla 3.2)', () => {
    it('1: con los dos defectos la glucosa sube más que con cada uno', () => {
      const j = v({ resistenciaInsulina: 1, deficitInsulina: 0.5 }).glucemia;
      expect(j).toBeGreaterThan(v({ deficitInsulina: 0.5 }).glucemia + 0.1);
      expect(j).toBeGreaterThan(v({ resistenciaInsulina: 1 }).glucemia + 0.1);
    });
    it('2: el estrés con poca insulina hace la cetoacidosis que ninguno da solo («Días»)', () => {
      const j = v({ estresAgudo: 1, deficitInsulina: 0.5 }, 'dias');
      expect(mapaGlucosaCetonas({ glucemia: j.glucemia, cetonas: j.cetonas, bicarbonato: j.bicarbonato }).cetoacidosis).toBe(true);
      expect(v({ estresAgudo: 1 }, 'dias').cetonas).toBeLessThan(0.15);
      expect(v({ deficitInsulina: 0.5 }, 'dias').cetonas).toBeLessThan(0.15);
    });
    it('3: sin comer y con poca insulina, cetoacidosis con la glucosa menos alta que con el déficit solo', () => {
      const j = v({ ayuno: 1, deficitInsulina: 0.5 }, 'dias');
      expect(mapaGlucosaCetonas({ glucemia: j.glucemia, cetonas: j.cetonas, bicarbonato: j.bicarbonato }).cetoacidosis).toBe(true);
      expect(j.glucemia).toBeLessThan(v({ deficitInsulina: 0.5 }, 'dias').glucemia);
      expect(j.cetonas).toBeGreaterThan(v({ ayuno: 1 }, 'dias').cetonas + 0.1);
    });
    it('4: los corticoides sobre la resistencia o el déficit suben la glucosa mucho más', () => {
      const solo = v({ corticoides: 1 }).glucemia;
      expect(v({ corticoides: 1, resistenciaInsulina: 1 }).glucemia).toBeGreaterThan(solo + 0.25);
      expect(v({ corticoides: 1, deficitInsulina: 0.5 }).glucemia).toBeGreaterThan(solo + 0.25);
    });
    it('5: con el riñón el péptido C sale más alto sin que el páncreas fabrique más', () => {
      const con = v({ caidaFiltracion: 1, resistenciaInsulina: 1 }), sin = v({ resistenciaInsulina: 1 });
      expect(con.peptidoC).toBeGreaterThan(sin.peptidoC + 0.15);
      expect(con.secrecionInsulina).toBeLessThanOrEqual(sin.secrecionInsulina + 0.02);
    });
  });
});

describe('interacciones de los tratamientos de la glucemia (G8b)', () => {
  it('cada una salta con su pareja y no con un solo elemento', () => {
    const parejas: [string, Estado, Escala][] = [
      ['sulfonilurea-insulina', { sulfonilurea: 1, insulinaBasal: 0.4 }, 'estable'],
      ['sulfonilurea-rinon', { sulfonilurea: 1, caidaFiltracion: 1 }, 'estable'],
      ['metformina-rinon', { metformina: 1, caidaFiltracion: 1 }, 'estable'],
      ['glp1-hipoglucemiantes', { glp1: 1, sulfonilurea: 1 }, 'estable'],
      ['glucagon-ayuno', { glucagonRescate: 1, ayuno: 1 }, 'horas'],
      ['isglt2-ayuno', { isglt2: 1, ayuno: 0.6 }, 'dias'],
      ['metformina-estres', { metformina: 1, estresAgudo: 1 }, 'horas'],
    ];
    for (const [id, e, escala] of parejas) {
      expect(inter(e, escala), id).toContain(id);
      for (const k of Object.keys(e)) expect(inter({ [k]: e[k] }, escala), `${id} solo con ${k}`).not.toContain(id);
    }
  });

  it('T16: las escalas (el glucagón, solo en «Horas»; el riñón, en estado estable y «Horas»; el ayuno, no en «Minutos»)', () => {
    const en = (id: string, e: Estado) => ESCALAS.filter((s) => inter(e, s).includes(id));
    expect(en('glucagon-ayuno', { glucagonRescate: 1, ayuno: 1 })).toEqual(['horas']);
    expect(en('sulfonilurea-rinon', { sulfonilurea: 1, caidaFiltracion: 1 })).toEqual(['estable', 'horas']);
    expect(en('metformina-rinon', { metformina: 1, caidaFiltracion: 1 })).toEqual(['estable', 'horas']);
    expect(en('isglt2-ayuno', { isglt2: 1, ayuno: 1 })).toEqual(['dias', 'estable', 'horas']);
    expect(en('sulfonilurea-insulina', { sulfonilurea: 1, insulinaBasal: 0.4 })).toEqual(ESCALAS);
  });

  describe('el modelo sigue mostrando lo que cuentan (tabla 3.3)', () => {
    it('I1 (T20): en la tipo 2 leve, las dos juntas bajan la glucosa al menos 0,1 más que cada una (sin fijar el aviso)', () => {
      const juntas = v({ ...T2_LEVE, sulfonilurea: 1, insulinaBasal: 0.4 }).glucemia;
      expect(juntas).toBeLessThan(v({ ...T2_LEVE, sulfonilurea: 1 }).glucemia - 0.1);
      expect(juntas).toBeLessThan(v({ ...T2_LEVE, insulinaBasal: 0.4 }).glucemia - 0.1);
    });
    it('I2: con el riñón, la sulfonilurea baja más la glucosa y sube el péptido C', () => {
      const sin = v({ ...T2_LEVE, sulfonilurea: 1 }), con = v({ ...T2_LEVE, sulfonilurea: 1, caidaFiltracion: 1 });
      expect(con.glucemia).toBeLessThan(sin.glucemia - 0.1);
      expect(con.peptidoC).toBeGreaterThan(sin.peptidoC + 0.2);
    });
    it('I3: la metformina con el riñón sube el lactato a «↑» (sin él, «=»)', () => {
      expect(flecha(v({ ...T2, metformina: 1 }).lactato)).toBe('=');
      expect(flecha(v({ ...T2, metformina: 1, caidaFiltracion: 1 }).lactato)).toBe('↑');
    });
    it('I4: el GLP-1 baja más la glucosa con la sulfonilurea o la basal, sin llegar a la hipoglucemia', () => {
      for (const otro of [{ sulfonilurea: 1 }, { insulinaBasal: 0.4 }] as Estado[]) {
        const sin = v({ ...T2, ...otro }).glucemia, con = v({ ...T2, ...otro, glp1: 1 }).glucemia;
        expect(con).toBeLessThan(sin - 0.05);
        expect(con).toBeGreaterThan(-0.15);
      }
    });
    it('I5 (T24): en el caso 23 (depósito vacío) el glucagón no cambia la glucosa; en el 22a sí', () => {
      const c22 = casosTratamiento.find((c) => c.id === 22)!, c23 = casosTratamiento.find((c) => c.id === 23)!;
      const g = (c: typeof c22, glucagon: number) => v({ ...c.causas, ...c.farmacos, glucagonRescate: glucagon }, 'horas').glucemia;
      expect(Math.abs(g(c23, 1) - g(c23, 0))).toBeLessThan(0.03);
      expect(g(c22, 1)).toBeGreaterThan(g(c22, 0) + 0.15);
    });
    it('I6: sin comer, el iSGLT2 sube las cetonas y baja la glucosa («Días»)', () => {
      const sin = v({ ...T2, ayuno: 0.6 }, 'dias'), con = v({ ...T2, ayuno: 0.6, isglt2: 1 }, 'dias');
      expect(con.cetonas).toBeGreaterThan(sin.cetonas + 0.1);
      expect(con.glucemia).toBeLessThan(sin.glucemia - 0.1);
    });
    it('I7 (T26): con un estrés agudo, la metformina sube algo más el lactato («Horas»)', () => {
      const sin = v({ ...T2, estresAgudo: 1 }, 'horas'), con = v({ ...T2, estresAgudo: 1, metformina: 1 }, 'horas');
      expect(con.lactato).toBeGreaterThan(sin.lactato + 0.05);
    });
  });
});
