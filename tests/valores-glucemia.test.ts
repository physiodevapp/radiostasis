import { describe, expect, it } from 'vitest';
import { articulos } from '../src/fisiologia/bibliografia';
import { flecha, simular } from '../src/motor/motor';
import { cifraDe, comoFrase, textoSegunda, traducir, traducirConPartida } from '../src/motor/valores';
import { glucemia as modelo, panelAnalitica } from '../src/temas/glucemia';
import { mapaGlucosaCetonas } from '../src/temas/glucemia/mapa';
import { temaGlucemia as tema } from '../src/temas/glucemia/tema';
import { fuentesValores, notaValores, valoresOrientativos as V } from '../src/temas/glucemia/valores';
import { valoresOrientativos as deLaNatremia } from '../src/temas/natremia/valores';

/**
 * Fase G8b: valores orientativos de la glucemia (valores-orientativos.md, con
 * U1–U15 de docs/glucemia/revision-g8-fable.md). Los cortes de U14 y la tabla
 * caso a caso: una muestra de filas y lo que tiene que cumplir toda la tabla.
 */
const tope = modelo.avisos!.fueraDeRango.umbral;
const cifra = (id: string, v: number) => cifraDe(v, V[id]);
const texto = (id: string, v: number) => traducir(v, V[id], tope).texto;

describe('valores orientativos de la glucemia (G8b)', () => {
  it('los once valores del panel, en el tema, con la nota y sus fuentes', () => {
    expect(Object.keys(V).sort()).toEqual([...panelAnalitica].sort());
    expect(tema.valores.orientativos).toBe(V);
    expect(tema.valores.nota).toBe(notaValores);
    expect(tema.valores.fuentes).toBe(fuentesValores);
    for (const f of fuentesValores) expect(articulos, f.para).toHaveProperty(f.pmid);
    // U6: la frase de sepsis del borrador sale.
    expect(fuentesValores.map((f) => f.pmid)).not.toContain('23649098');
  });

  it('los puntos van en orden y las anclas salen de ellos', () => {
    for (const [id, d] of Object.entries(V)) {
      if (!d.puntos) continue;
      for (let i = 1; i < d.puntos.length; i++) {
        expect(d.puntos[i][0], id).toBeGreaterThan(d.puntos[i - 1][0]);
        expect(d.puntos[i][1], id).toBeGreaterThanOrEqual(d.puntos[i - 1][1]);
      }
      [-1, -0.5, 0, 0.5, 1].forEach((x, i) => expect(d.anclas[i], `${id} en ${x}`).toBeCloseTo(cifraDe(x, d), 9));
    }
  });

  it('U14: los cortes de la glucemia (C15, S4, S-b y S-g)', () => {
    expect(cifra('glucemia', 0)).toBe(90);
    expect(cifra('glucemia', 0.06)).toBeCloseTo(100, 9);
    expect(cifra('glucemia', 0.15)).toBeCloseTo(126, 9);
    expect(cifra('glucemia', 0.3)).toBeCloseTo(140, 9);
    expect(cifra('glucemia', 0.4)).toBeCloseTo(180, 9);
    expect(cifra('glucemia', 0.5)).toBeCloseTo(250, 9);
    expect(cifra('glucemia', -0.15)).toBeCloseTo(70, 9);
    expect(cifra('glucemia', -0.3)).toBeCloseTo(54, 9);
    // Los avisos y las notas usan esos cortes: −0,15 (hipoglucemia), −0,3 (importante) y +0,06 (precaución, S-g).
    const nivel = modelo.avisos!.hipoglucemia!.niveles;
    expect(nivel.map((n) => n.umbral)).toEqual([-0.3, -0.15]);
  });

  it('U3: la HbA1c es la glucosa media de los mismos puntos (ADAG) por encima de lo normal, 5,3 % en 0 y recortada en 15 %', () => {
    for (const x of [0.15, 0.3, 0.4, 0.5]) expect(cifra('hba1c', x)).toBeCloseTo((cifra('glucemia', x) + 46.7) / 28.7, 1);
    expect(cifra('hba1c', 0)).toBe(5.3);
    expect(cifra('hba1c', 0.3)).toBe(6.5);
    expect(texto('hba1c', 1)).toBe('≥ 15,0 %');
  });

  it('U4: los cortes de las cetonas (0,12 ↔ 0,6, 0,15 ↔ 1,5 y 0,35 ↔ 3,0) y lo normal, 0,1', () => {
    expect(cifra('cetonas', 0)).toBeCloseTo(0.1, 9);
    expect(cifra('cetonas', 0.12)).toBeCloseTo(0.6, 9);
    expect(cifra('cetonas', 0.15)).toBeCloseTo(1.5, 9);
    expect(cifra('cetonas', 0.35)).toBeCloseTo(3.0, 9);
    // El umbral de cetoacidosis del mapa es el de la 442 (0,35): 3,0 mmol/L.
    expect(cifra('cetonas', 0.35)).toBeCloseTo(3.0, 9);
  });

  it('U5, U7: bicarbonato −0,3 ↔ 18; péptido C −0,5 ↔ 0,2 y 0 ↔ 0,6 (logarítmico)', () => {
    expect(cifra('bicarbonato', -0.3)).toBe(18);
    expect(cifra('bicarbonato', -0.15)).toBe(21);
    expect(cifra('bicarbonato', 0)).toBe(24);
    expect(cifra('peptidoC', -0.5)).toBeCloseTo(0.2, 9);
    expect(cifra('peptidoC', 0)).toBeCloseTo(0.6, 9);
    expect(cifra('peptidoC', -0.25)).toBeCloseTo(Math.sqrt(0.2 * 0.6), 9);
  });

  it('U6 y U8: el lactato 0,15 ↔ 2,0; la glucosuria en bandas de la tira, sin cifra', () => {
    expect(cifra('lactato', 0.15)).toBeCloseTo(2.0, 9);
    expect(texto('glucosuria', 0)).toBe('negativa');
    expect(texto('glucosuria', 0.38)).toBe('positiva');
    expect(texto('glucosuria', 0.6)).toBe('muy positiva');
    expect(V.glucosuria.aclaracion).toMatch(/iSGLT2.*muy positiva/);
  });

  it('U10: potasio, creatinina, natremia y diuresis como en los otros temas', () => {
    for (const id of ['potasio', 'creatinina', 'natremia', 'diuresis']) expect(V[id].anclas, id).toEqual(deLaNatremia[id].anclas);
    expect(V.diuresis).toBe(deLaNatremia.diuresis);
  });

  it('U11: la segunda unidad (mmol/L, mmol/mol y ng/mL)', () => {
    expect(textoSegunda(140, V.glucemia)).toBe('7,8 mmol/L');
    expect(textoSegunda(90, V.glucemia)).toBe('5,0 mmol/L');
    expect(textoSegunda(6.5, V.hba1c)).toBe('48 mmol/mol');
    expect(textoSegunda(0.6, V.peptidoC)).toBe('1,8 ng/mL');
    expect(V.cetonas.segunda).toBeUndefined();
  });

  it('U12: en «Horas», partida → final en la glucemia, las cetonas, el bicarbonato y el potasio; la HbA1c solo en estado estable', () => {
    for (const id of ['glucemia', 'cetonas', 'bicarbonato', 'potasio']) expect(V[id].conPartida, id).toBe(true);
    expect(traducirConPartida(-0.563, 0.056, V.glucemia, tope).texto).toBe('≈ 100 → ≈ 40 mg/dL');
    expect(tema.vista.analiticaSoloEstable?.nodos).toEqual(['hba1c']);
  });

  it('U15 y U2: la nota fija dice que la glucemia de estado estable es la habitual y la de las otras escalas, la del momento', () => {
    expect(notaValores).toContain('no para decidir sobre un paciente');
    // Z2 de la G8c: «Días» va con el momento.
    expect(notaValores).toContain('En estado estable, la glucemia es la habitual del paciente; en las demás escalas y en la sesión, la de ese momento.');
    // U2: en estado estable no se cita «126 en ayunas» como corte; la diabetes, con la HbA1c.
    expect(V.glucemia.aclaracion).toMatch(/HbA1c de 6,5 %, el corte de la diabetes/);
    expect(V.glucemia.aclaracion).not.toMatch(/126/);
  });

  it('Z1 y D1 de la G8c: dos aclaraciones de la glucemia, la de estado estable y la del momento, sin paréntesis ni la intolerancia', () => {
    expect(V.glucemia.aclaracion).toBe('La glucosa habitual del paciente, la que resume la HbA1c. En el sano, unos 90–100 de media. Una media de unos 140 corresponde a una HbA1c de 6,5 %, el corte de la diabetes.');
    expect(V.glucemia.aclaracionMomento).toBe('La glucosa de ese momento. En el sano va de 70 a 130 a lo largo del día. En ayunas, diabetes desde 126; dos horas tras una sobrecarga de glucosa, desde 200. Hipoglucemia por debajo de 70; importante por debajo de 54. Tras una comida el simulador exagera el pico.');
    for (const t of [V.glucemia.aclaracion!, V.glucemia.aclaracionMomento!]) expect(t).not.toMatch(/[()]/);
    expect(V.glucemia.aclaracionMomento).not.toMatch(/HbA1c|199/);
    // Solo la glucemia tiene una segunda aclaración.
    expect(Object.entries(V).filter(([, d]) => d.aclaracionMomento).map(([id]) => id)).toEqual(['glucemia']);
    expect(comoFrase('depende del laboratorio')).toBe('Depende del laboratorio.');
    expect(comoFrase(V.glucemia.aclaracion)).toBe(V.glucemia.aclaracion);
    expect(comoFrase('la deja en «positiva»')).toBe('La deja en «positiva».');
    expect(comoFrase(undefined)).toBeUndefined();
    expect(comoFrase(V.cetonas.aclaracion)).toMatch(/^β-hidroxibutirato en sangre\..*cetoacidosis\.$/);
  });

  it('Z3, Z4 y Z5 de la G8c: péptido C para quien ya tiene diabetes, la tira «positiva» desde unos 250 y cuándo dice el mapa «cetoacidosis»', () => {
    expect(V.peptidoC.aclaracion).toContain('Sirve para clasificar a quien ya tiene diabetes');
    expect(V.peptidoC.aclaracion).toContain('Sin diabetes, 0,6 es lo normal');
    expect(fuentesValores.some((f) => f.pmid === '23413806')).toBe(true);
    expect(fuentesValores.some((f) => f.pmid === '33651569')).toBe(false);
    expect(V.glucosuria.aclaracion).toContain('el simulador no la marca «positiva» hasta unos 250');
    expect(V.bicarbonato.aclaracion).toContain('con las cetonas desde 3,0 mmol/L y el bicarbonato ya en «↓» (unos 21 mEq/L)');
  });
});

describe('la tabla caso a caso (U14)', () => {
  const filas = modelo.casos.flatMap((c) => c.esperado.map((e, i) => {
    const r = simular(modelo, { ...c.causas, ...c.farmacos, ...c.ejercicio, ...e.ajustes }, e.escala, { partida: e.partida, variantes: c.variantes, momento: e.momento });
    return { fila: `${c.id}${c.esperado.length > 1 ? 'abcdefghij'[i] : ''}`, e, v: r.valores, base: r.base };
  }));

  it('son 98 filas', () => expect(filas).toHaveLength(98));

  it('una muestra de filas, cifra a cifra', () => {
    const fila = (f: string) => filas.find((x) => x.fila === f)!;
    const T: [string, string, string][] = [
      ['1b', 'glucemia', '≈ 90 mg/dL'], ['1b', 'hba1c', '≈ 5,3 %'], ['1b', 'peptidoC', '≈ 0,60 nmol/L'], ['1b', 'cetonas', '≈ 0,1 mmol/L'],
      ['4b', 'glucemia', '≈ 320 mg/dL'], ['4b', 'cetonas', '≈ 6,3 mmol/L'], ['4b', 'bicarbonato', '≈ 12 mEq/L'], ['4b', 'hba1c', '≈ 11,1 %'], ['4b', 'peptidoC', '≈ 0,03 nmol/L'],
      ['6', 'glucemia', '≈ 140 mg/dL'], ['6', 'hba1c', '≈ 6,4 %'], ['6', 'peptidoC', '≈ 0,98 nmol/L'],
      ['7', 'glucemia', '≈ 160 mg/dL'], ['7', 'hba1c', '≈ 7,1 %'], ['7', 'peptidoC', '≈ 0,73 nmol/L'],
      ['16', 'glucemia', '≈ 100 mg/dL'], ['16', 'cetonas', '≈ 0,3 mmol/L'],
      ['19', 'glucemia', '≈ 40 mg/dL'], ['3b', 'cetonas', '≈ 2,2 mmol/L'], ['3b', 'bicarbonato', '≈ 24 mEq/L'],
      ['37a', 'glucemia', '≈ 170 mg/dL'], ['37a', 'cetonas', '≈ 5,7 mmol/L'], ['37a', 'bicarbonato', '≈ 14 mEq/L'],
      ['40', 'cetonas', '≈ 0,4 mmol/L'], ['40', 'lactato', '≈ 1,7 mmol/L'], ['14', 'creatinina', '≈ 1,4 mg/dL'], ['4b', 'potasio', '≈ 4,9 mmol/L'], ['4b', 'natremia', '≈ 138 mmol/L'],
      ['31', 'peptidoC', '≈ 2,02 nmol/L'], ['52a', 'cetonas', '≈ 2,6 mmol/L'],
    ];
    for (const [f, id, t] of T) expect(texto(id, fila(f).v[id]), `${f} · ${id}`).toBe(t);
  });

  it('ninguna cetoacidosis del mapa pasa de 18 mEq/L de bicarbonato', () => {
    for (const { fila, v } of filas) {
      if (mapaGlucosaCetonas({ glucemia: v.glucemia, cetonas: v.cetonas, bicarbonato: v.bicarbonato }).cetoacidosis) {
        expect(Math.round(cifra('bicarbonato', v.bicarbonato)), fila).toBeLessThanOrEqual(18);
      }
    }
  });

  it('U4: las cetonas en «=» de los casos son una cifra normal (< 0,6 mmol/L)', () => {
    for (const { fila, v } of filas) if (flecha(v.cetonas) === '=') expect(cifra('cetonas', v.cetonas), fila).toBeLessThan(0.6);
  });

  it('U1: la hipoglucemia de los avisos por debajo de 70 mg/dL, y la importante por debajo de 54', () => {
    for (const { fila, v } of filas) {
      if (v.glucemia <= -0.3) expect(cifra('glucemia', v.glucemia), fila).toBeLessThanOrEqual(54);
      else if (v.glucemia <= -0.15) expect(cifra('glucemia', v.glucemia), fila).toBeLessThanOrEqual(70);
    }
  });
});
