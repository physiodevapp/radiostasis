import { describe, expect, it } from 'vitest';
import { AGUA_HIPERTONICO } from '../src/fisiologia/tratamientos';
import { avisoCorreccionRapida } from '../src/motor/avisos';
import { flecha, relacionActiva, simular, tieneHoras, tratamientos } from '../src/motor/motor';
import { filtrarReferencias } from '../src/fisiologia/importar';
import type { Escala, Modelo, Partida, RelacionSuma } from '../src/motor/tipos';
import { hipertension } from '../src/temas/hipertension';
import { natremia, sinEjercicio } from '../src/temas/natremia';
import { temaNatremia } from '../src/temas/natremia/tema';
import { casos } from '../src/temas/natremia/casos';
import { casosTratamiento } from '../src/temas/natremia/casos-tratamiento';

/**
 * Fase N6b: tratamientos de la natremia, escala «horas» y aviso de corrección
 * rápida (docs/natremia/revision-n6-fable.md, R1–R20). Las flechas de los casos
 * 15–36 se comprueban en tests/natremia.test.ts con las de los 14 casos; aquí,
 * los datos, el motor y las comparaciones de la tabla.
 */
const TRATAMIENTOS = ['salinoIsotonico', 'salinoHipertonico', 'restriccionHidrica', 'vaptan', 'desmopresina', 'urea', 'tiazida', 'diureticoAsa'];
const rel = (n: number) => natremia.relaciones.find((r) => r.n === n)!;
const suma = (n: number) => rel(n) as RelacionSuma;
const sim = (e: Record<string, number>, escala: Escala, partida?: Partida) => simular(natremia, e, escala, { partida });
const caso = (id: number) => casosTratamiento.find((c) => c.id === id)!;
/** Valores de un caso de tratamiento en su primera expectativa (o en la escala indicada). */
const deCaso = (id: number, escala?: Escala) => {
  const c = caso(id);
  const e = c.esperado.find((x) => !escala || x.escala === escala)!;
  return sim({ ...c.causas, ...c.farmacos }, e.escala, e.partida);
};

describe('tratamientos: datos (R5–R11)', () => {
  it('8 tratamientos con rueda de 0 a 1: 6 nuevos (T1–T6) y la tiazida y el asa de la fase 4', () => {
    const t = natremia.nodos.filter((n) => n.tipo === 'farmaco');
    expect(t.map((n) => n.id).sort()).toEqual([...TRATAMIENTOS].sort());
    for (const n of t) expect(n.rango, n.id).toEqual([0, 1]);
  });

  it('88 relaciones sin el ejercicio: las 72 de la N3, la 82–85 y 12 nuevas (237–250 sin la 243 ni la 247); con el ejercicio (N7), 98', () => {
    const ns = sinEjercicio(natremia).relaciones.map((r) => r.n);
    expect(ns).toHaveLength(88);
    expect(natremia.relaciones).toHaveLength(98);
    for (const n of [82, 83, 84, 85, 237, 238, 239, 240, 241, 242, 244, 245, 246, 248, 249, 250]) expect(ns, `relación ${n}`).toContain(n);
    for (const n of [243, 247]) expect(ns, `relación ${n}`).not.toContain(n);
  });

  it('los sueros solo actúan en «horas» (R5)', () => {
    for (const n of [237, 238, 239, 240]) {
      for (const e of ['minutos', 'dias', 'estable'] as const) expect(relacionActiva(rel(n), e), `${n} en ${e}`).toBe(false);
      expect(relacionActiva(rel(n), 'horas'), `${n} en horas`).toBe(true);
    }
    // Un suero mantenido en estado estable no hace nada: el SIADH sigue igual.
    const solo = sim({ adhAutonoma: 1 }, 'estable').valores;
    const conSuero = sim({ adhAutonoma: 1, salinoIsotonico: 1, salinoHipertonico: 1 }, 'estable').valores;
    for (const id of Object.keys(solo)) if (!TRATAMIENTOS.includes(id)) expect(conSuero[id], id).toBeCloseTo(solo[id], 12);
  });

  it('en «horas» actúan también las de minutos y días, y no las de estado estable', () => {
    expect(relacionActiva(rel(13), 'horas')).toBe(true); // días
    expect(relacionActiva(rel(207), 'horas')).toBe(true); // minutos
    for (const n of [66, 75, 228, 229]) expect(relacionActiva(rel(n), 'horas'), `relación ${n}`).toBe(false);
  });

  it('237 = 238 / 1,21 (la 208 del tema) y 240 = 239 × 154/513 / 1,21 (R7)', () => {
    const k = suma(208).intensidad;
    expect(suma(237).intensidad).toBeCloseTo(suma(238).intensidad / k, 12);
    expect(suma(240).intensidad).toBeCloseTo((suma(239).intensidad * AGUA_HIPERTONICO) / k, 12);
  });

  it('desmopresina a dosis plena = sustitución completa: la 244 tiene la intensidad de la 11 (R9)', () => {
    expect(suma(244).intensidad).toBe(suma(11).intensidad);
  });

  it('tipos y signos de la revisión: 241 y 242 bloquean, 249 y 250 modulan (R6), 248 suma (−) (R8), 242 hasta 0,6 (R10)', () => {
    const r241 = rel(241);
    expect(r241.tipo === 'bloquea' && r241.relaciones).toEqual([13, 201]);
    const r242 = rel(242);
    expect(r242.tipo === 'bloquea' && [r242.relaciones, r242.maximo]).toEqual([[11], 0.6]);
    for (const n of [249, 250]) {
      const r = rel(n);
      expect(r.tipo === 'modula' && [r.relaciones, r.signo], `relación ${n}`).toEqual([[244], '-']);
    }
    expect([rel(248).tipo, suma(248).signo, rel(248).destino]).toEqual(['suma', '-', 'reabAgua']);
    const r246 = rel(246);
    expect(r246.tipo === 'modula' && [r246.relaciones, r246.signo]).toEqual([[232, 18], '-']);
  });

  it('H6: la 250 vale lo mismo que el máximo de la 242 (un receptor V2, un bloqueo)', () => {
    const r242 = rel(242);
    const r250 = rel(250);
    expect(r242.tipo === 'bloquea' && r250.tipo === 'modula' && r250.intensidad).toBe(r242.tipo === 'bloquea' && r242.maximo);
  });

  it('H7: el asa no empeora la polidipsia ni el SIADH (PMID 40328519 y 23905047)', () => {
    for (const causas of [{ polidipsia: 0.5 }, { adhAutonoma: 1 }] as Record<string, number>[]) {
      const sin = sim(causas, 'estable').valores.natremia;
      const con = sim({ ...causas, diureticoAsa: 1 }, 'estable').valores.natremia;
      expect(con, JSON.stringify(causas)).toBeGreaterThan(sin - 0.05);
    }
  });

  it('H8: con polidipsia, la tiazida deja la orina menos diluida, no más', () => {
    const sin = sim({ polidipsia: 0.5 }, 'estable').valores.osmU;
    expect(deCaso(28).valores.osmU).toBeGreaterThan(sin);
  });
});

/**
 * El modelo sin los tratamientos (nodos `farmaco`, sus relaciones y las que solo
 * modulaban o bloqueaban relaciones de ellos): lo que usaba la interfaz hasta la N6c.
 */
function sinTratamientos(m: Modelo): Modelo {
  const t = tratamientos(m);
  const quitadas = new Set(m.relaciones.filter((r) => t.has(r.origen)).map((r) => r.n));
  const relaciones = m.relaciones.filter(
    (r) => !quitadas.has(r.n) && !((r.tipo === 'modula' || r.tipo === 'bloquea') && r.relaciones.every((n) => quitadas.has(n))),
  );
  return { ...m, nodos: m.nodos.filter((n) => !t.has(n.id)), relaciones: filtrarReferencias(relaciones), casos: m.casos.filter((c) => !c.farmacos) };
}

describe('sin tratamientos nada cambia', () => {
  it('los 14 casos dan exactamente lo mismo con el modelo completo y con el modelo sin tratamientos', () => {
    const sin = sinTratamientos(natremia);
    for (const c of casos)
      for (const e of ['minutos', 'dias', 'estable'] as const) {
        const a = simular(natremia, c.causas, e).valores;
        const b = simular(sin, c.causas, e).valores;
        for (const id of Object.keys(b)) expect(a[id], `caso ${c.id} ${e} ${id}`).toBe(b[id]);
      }
  });

  it('N6c: la interfaz usa el modelo con los tratamientos, «horas», su aviso y los casos 15–36 (N7c: y con el ejercicio)', () => {
    expect(temaNatremia.modelo).toBe(natremia);
    expect(tieneHoras(temaNatremia.modelo)).toBe(true);
    expect(temaNatremia.modelo.avisos?.correccionRapida).toBeDefined();
    expect(temaNatremia.mandos.farmacos.sort()).toEqual([...TRATAMIENTOS].sort());
    expect(temaNatremia.modelo.casos.filter((c) => c.farmacos && !c.ejercicio).map((c) => c.id)).toEqual(casosTratamiento.map((c) => c.id));
  });

  it('la hipertensión no tiene «horas» y no la puede simular', () => {
    expect(tieneHoras(hipertension)).toBe(false);
    expect(() => simular(hipertension, {}, 'horas')).toThrow();
  });
});

describe('escala «horas» (R1–R4)', () => {
  it('partida crónica sin tratamiento: lo mismo que el estado estable', () => {
    for (const c of casos) {
      const h = sim(c.causas, 'horas', 'cronica');
      const e = sim(c.causas, 'estable').valores;
      expect(h.convergido, `caso ${c.id}`).toBe(true);
      for (const id of Object.keys(e)) expect(Math.abs(h.valores[id] - e[id]), `caso ${c.id} ${id}`).toBeLessThan(1e-4);
    }
  });

  it('por defecto la partida es crónica, y la partida queda en `base`', () => {
    const a = sim({ adhAutonoma: 1, vaptan: 1 }, 'horas');
    const b = sim({ adhAutonoma: 1, vaptan: 1 }, 'horas', 'cronica');
    expect(a.valores).toEqual(b.valores);
    expect(a.base!.natremia).toBeCloseTo(sim({ adhAutonoma: 1 }, 'estable').valores.natremia, 9);
    expect(sim({ adhAutonoma: 1 }, 'horas', 'aguda').base!.natremia).toBeCloseTo(sim({ adhAutonoma: 1 }, 'dias').valores.natremia, 9);
  });

  it('partida aguda sin tratamiento: la enfermedad sigue avanzando (R3)', () => {
    const dias = sim({ adhAutonoma: 1 }, 'dias').valores;
    const horas = sim({ adhAutonoma: 1 }, 'horas', 'aguda').valores;
    expect(horas.natremia).toBeLessThan(dias.natremia - 0.05);
    expect(horas.volCerebro).toBeGreaterThan(dias.volCerebro);
    // Sin osmolitos: siguen apagados (R2).
    expect(horas.osmolitos).toBe(0);
  });

  it('en la partida crónica los osmolitos no cambian en horas (R2: 228 y 229 congeladas)', () => {
    const r = deCaso(16);
    expect(r.valores.osmolitos).toBeCloseTo(r.base!.osmolitos, 6);
  });

  it('todos los casos de tratamiento convergen', () => {
    for (const c of casosTratamiento)
      for (const e of c.esperado) expect(sim({ ...c.causas, ...c.farmacos }, e.escala, e.partida).convergido, `caso ${c.id} ${e.escala}`).toBe(true);
  });

  it('sin glucosa, la natremia y la osmolaridad tienen la misma flecha también con tratamientos', () => {
    for (const c of casosTratamiento)
      for (const e of c.esperado) {
        const v = sim({ ...c.causas, ...c.farmacos }, e.escala, e.partida).valores;
        expect(flecha(v.osmP), `caso ${c.id} ${e.escala}: natremia ${v.natremia.toFixed(2)}, osmolaridad ${v.osmP.toFixed(2)}`).toBe(flecha(v.natremia));
      }
  });
});

describe('aviso de corrección rápida (R12–R14)', () => {
  const reglas = natremia.avisos!;
  const aviso = (e: Record<string, number>, escala: Escala, partida?: Partida) => {
    const r = sim(e, escala, partida);
    return avisoCorreccionRapida(reglas, r.valores, r.base, escala, partida)?.nivel ?? 'no';
  };

  for (const c of casosTratamiento)
    for (const e of c.esperado.filter((x) => x.aviso))
      it(`caso ${c.id} (${e.escala}${e.partida ? `, ${e.partida}` : ''}): ${e.aviso}`, () => {
        expect(aviso({ ...c.causas, ...c.farmacos }, e.escala, e.partida)).toBe(e.aviso);
      });

  it('solo en «horas» con partida crónica', () => {
    const e = { adhAutonoma: 1, salinoHipertonico: 1 };
    expect(aviso(e, 'horas', 'cronica')).toBe('riesgo');
    expect(aviso(e, 'horas', 'aguda')).toBe('no');
    expect(aviso({ accesoAgua: -1 }, 'dias')).toBe('no');
  });

  it('U3 (revisión de la N8): «riesgo» exige una subida de 0,4 o más; por debajo, «precaución»', () => {
    // SIADH crónico con hipertónico: a 0,7 la célula ya se encoge, pero la subida no llega a 0,4.
    const a07 = sim({ adhAutonoma: 1, salinoHipertonico: 0.7 }, 'horas', 'cronica');
    expect(a07.valores.natremia - a07.base!.natremia).toBeLessThan(0.4);
    expect(aviso({ adhAutonoma: 1, salinoHipertonico: 0.7 }, 'horas', 'cronica')).toBe('precaucion');
    const a09 = sim({ adhAutonoma: 1, salinoHipertonico: 0.9 }, 'horas', 'cronica');
    expect(a09.valores.natremia - a09.base!.natremia).toBeGreaterThanOrEqual(0.4);
    expect(aviso({ adhAutonoma: 1, salinoHipertonico: 0.9 }, 'horas', 'cronica')).toBe('riesgo');
  });

  it('U3: el caso 16 sigue en «riesgo» con margen y el 36 en «precaución»', () => {
    const r16 = deCaso(16);
    expect(r16.valores.natremia - r16.base!.natremia).toBeGreaterThan(0.45);
    expect(aviso({ adhAutonoma: 1, salinoHipertonico: 1 }, 'horas', 'cronica')).toBe('riesgo');
    const c36 = casosTratamiento.find((c) => c.id === 36)!;
    expect(aviso({ ...c36.causas, ...c36.farmacos }, 'horas', 'cronica')).toBe('precaucion');
  });

  it('U3: los niveles con subida mínima la llevan en unidades del modelo (0,4)', () => {
    const niveles = reglas.correccionRapida!.niveles;
    expect(niveles[0]).toMatchObject({ nivel: 'riesgo', subidaMinima: 0.4 });
    expect(niveles[1].natremiaPartida).toEqual(['↓', '↓↓']);
    expect(niveles[1].titulo).toBe('La célula del cerebro se encoge'); // Z2 de la N8c
  });

  it('el texto cita el límite de las guías (R13) y su fuente', () => {
    for (const n of reglas.correccionRapida!.niveles) expect(n.texto).toContain('unos 10 mmol/L en las primeras 24 horas');
    expect(reglas.correccionRapida!.fuentes.map((f) => f.pmid)).toContain('35852524');
  });
});

describe('comparaciones de la tabla de tratamientos', () => {
  it('16 frente a 18: la misma subida encoge la célula adaptada y no la que no lo está', () => {
    const cronica = deCaso(16).valores;
    const aguda = deCaso(18).valores;
    expect(Math.abs(cronica.natremia - aguda.natremia)).toBeLessThan(0.1);
    expect(cronica.volCerebro).toBeLessThan(-0.15);
    expect(aguda.volCerebro).toBeGreaterThan(0);
  });

  it('16 y 17: el hipertónico sube la natremia desde la partida, más cuanto más dosis', () => {
    const plena = deCaso(16);
    const baja = deCaso(17);
    expect(baja.valores.natremia).toBeGreaterThan(baja.base!.natremia + 0.05);
    expect(plena.valores.natremia).toBeGreaterThan(baja.valores.natremia);
  });

  it('18: la célula se hincha menos que en las mismas horas sin tratar (R3)', () => {
    const sinTratar = sim({ adhAutonoma: 1 }, 'horas', 'aguda').valores;
    expect(deCaso(18).valores.volCerebro).toBeLessThan(sinTratar.volCerebro - 0.15);
  });

  it('19 frente a 20: el mismo suero no mejora el SIADH y sí los vómitos', () => {
    const siadh = deCaso(19);
    const vomitos = deCaso(20);
    expect(siadh.valores.natremia).toBeLessThan(siadh.base!.natremia + 0.03);
    expect(vomitos.valores.natremia).toBeGreaterThan(vomitos.base!.natremia + 0.05);
  });

  it('20 frente a 21: la desmopresina frena la diuresis y la subida de la natremia', () => {
    const sin = deCaso(20).valores;
    const con = deCaso(21).valores;
    expect(con.natremia).toBeLessThan(sin.natremia);
    expect(con.diuresis).toBeLessThan(sin.diuresis);
  });

  it('22 frente a 23: en horas la urea sube la natremia menos que el vaptán (PMID 38652561)', () => {
    expect(deCaso(23, 'horas').valores.natremia).toBeLessThan(deCaso(22, 'horas').valores.natremia);
  });

  it('24: la desmopresina a dosis plena deja la diabetes insípida central exactamente normal', () => {
    const v = deCaso(24).valores;
    for (const id of ['natremia', 'agua', 'sodio', 'diuresis', 'osmU', 'sed', 'volCerebro']) expect(Math.abs(v[id]), id).toBeLessThan(1e-6);
  });

  it('25: en la diabetes insípida nefrogénica la desmopresina no hace nada (igual que el caso 3)', () => {
    const con = deCaso(25).valores;
    const sin = sim({ diNefrogenica: 1 }, 'estable').valores;
    for (const id of Object.keys(sin)) if (!TRATAMIENTOS.includes(id)) expect(con[id], id).toBeCloseTo(sin[id], 9);
  });

  it('27 y 28: la tiazida sola no baja la natremia, pero sí con polidipsia (más que la polidipsia sola)', () => {
    expect(flecha(sim({ tiazida: 1 }, 'estable').valores.natremia)).toBe('=');
    expect(deCaso(28).valores.natremia).toBeLessThan(sim({ polidipsia: 0.5 }, 'estable').valores.natremia - 0.15);
  });

  it('28 frente a 35: con la misma polidipsia, la tiazida baja la natremia más que el asa', () => {
    expect(deCaso(28).valores.natremia).toBeLessThan(deCaso(35).valores.natremia);
  });

  it('30: el asa baja el volumen extracelular respecto a las mismas horas sin asa', () => {
    const sinAsa = sim({ icCirrosis: 1 }, 'horas', 'aguda').valores;
    expect(deCaso(30).valores.vec).toBeLessThan(sinAsa.vec);
  });

  it('31: el salino 0,9 % no cambia la natremia de la persona sana (R7)', () => {
    expect(Math.abs(deCaso(31).valores.natremia)).toBeLessThan(0.02);
  });

  it('vaptán con desmopresina: más cerca del vaptán solo que de la desmopresina sola (250)', () => {
    const ambos = sim({ vaptan: 1, desmopresina: 1 }, 'estable').valores.natremia;
    const vaptan = sim({ vaptan: 1 }, 'estable').valores.natremia;
    const desmo = sim({ desmopresina: 1 }, 'estable').valores.natremia;
    expect(Math.abs(ambos - vaptan)).toBeLessThan(Math.abs(ambos - desmo));
    expect(ambos).toBeGreaterThan(0);
  });
});
