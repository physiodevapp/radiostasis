import { describe, expect, it } from 'vitest';
import { simular } from '../src/motor/motor';
import { interpolar, interpolarLog, traducir, traducirConPartida } from '../src/motor/valores';
import { insuficienciaCardiaca as m, panelAnalitica } from '../src/temas/insuficiencia-cardiaca';
import { temaInsuficienciaCardiaca } from '../src/temas/insuficiencia-cardiaca/tema';
import { notaValores, valoresOrientativos as V } from '../src/temas/insuficiencia-cardiaca/valores';
import { valoresOrientativos as N } from '../src/temas/natremia/valores';
import { perfilHemodinamico } from '../src/temas/insuficiencia-cardiaca/perfil';

/**
 * Fase IC8b: valores orientativos de la insuficiencia cardíaca
 * (docs/insuficiencia-cardiaca/valores-orientativos.md, con U1–U14 de
 * revision-ic8-fable.md). La tabla caso a caso es la de U13, con la presión
 * capilar de U3; cada fila usa la primera expectativa del caso (escala,
 * partida y momento), sin el texto «sin cifra» de U7.
 */
const cifra = (id: string, v: number) => traducir(v, { ...V[id], sinCifra: undefined }).texto.replace(/^≈ /, '').split(' ')[0].replace(/^≥$/, '≥35');
const TABLA: [number, string][] = [
  [1, '300 27 19 2,2 140 4,2 0,9'],
  [2, '1900 27 25 2,2 136 4,0 1,4'],
  [3, '3100 25 32 2,1 136 4,8 1,5'],
  [4, '850 37 21 2,9 140 4,2 0,9'],
  [5, '1400 59 25 2,6 139 4,3 1,0'],
  [6, '1100 60 23 2,7 139 4,2 0,9'],
  [7, '1300 46 24 2,8 139 4,3 1,0'],
  [8, '620 61 18 2,8 140 4,2 0,9'],
  [9, '2700 43 30 2,6 139 4,5 1,1'],
  [10, '960 45 18 2,9 139 4,2 0,9'],
  [11, '1700 36 29 3,4 140 4,2 0,9'],
  [12, '2000 37 23 2,9 140 5,2 1,8'],
  [13, '100 58 14 4,0 140 4,2 0,9'],
  [14, '270 59 12 3,3 140 5,2 1,6'],
  [15, '110 60 14 3,0 140 4,2 0,9'],
  [16, '280 40 16 2,7 139 5,1 1,0'],
  [17, '140 40 12 2,5 139 5,0 1,1'],
  [18, '1500 31 25 2,6 137 5,4 1,3'],
  [19, '660 31 18 2,4 137 5,2 1,3'],
  [20, '3100 25 32 2,1 136 4,3 1,5'],
  [21, '2200 30 30 2,8 139 4,6 1,2'],
  [22, '280 40 16 2,7 139 5,1 1,0'],
  [23, '360 26 20 2,0 140 4,2 0,9'],
  [24, '870 38 21 2,7 139 4,4 1,0'],
  [25, '2300 26 27 2,0 134 4,1 1,5'],
  [26, '2600 25 33 1,9 136 5,0 1,6'],
  [27, '1600 27 23 2,2 135 3,3 1,4'],
  [28, '470 27 16 2,2 135 3,3 1,3'],
  [29, '160 37 14 2,6 141 3,8 1,0'],
  [30, '1000 57 21 2,5 138 5,3 1,2'],
  [31, '880 60 20 2,4 140 4,1 1,1'],
  [32, '1100 60 23 2,7 139 4,3 0,9'],
  [33, '1600 38 20 2,9 139 5,7 1,8'],
  [34, '860 53 17 2,7 139 4,3 1,0'],
  [35, '2600 60 28 2,5 139 4,2 1,2'],
  [36, '91 59 12 2,7 139 5,0 0,9'],
  [37, '100 60 12 2,6 141 3,7 0,9'],
  [38, '2300 30 30 2,7 139 4,6 1,2'],
  [39, '98 61 12 2,7 140 4,1 0,9'],
  [40, '3000 25 32 2,1 135 4,0 1,5'],
  [41, '50 64 12 6,2 140 4,2 0,9'],
  [42, '1200 45 25 5,4 140 4,2 0,9'],
  [43, '1900 64 30 5,0 139 4,2 0,9'],
  [44, '210 64 17 6,3 140 4,2 0,9'],
  [45, '3200 26 ≥35 2,6 136 4,8 1,5'],
  [46, '1900 44 31 6,3 140 4,2 0,9'],
  [47, '790 37 21 2,9 140 4,2 0,9'],
  [48, '690 38 20 2,9 140 4,2 0,9'],
  [49, '1100 60 23 2,7 139 4,3 1,0'],
  [50, '1100 45 23 5,5 140 4,2 0,9'],
  [51, '50 60 12 3,0 140 4,2 0,9'],
  [52, '680 49 20 5,1 139 4,2 0,9'],
  [53, '100 68 15 7,7 140 4,2 0,9'],
  [54, '1700 36 29 3,4 140 4,2 0,9'],
  [55, '2100 60 31 6,2 139 4,3 1,0'],
];
const IDS = ['ntprobnp', 'fevi', 'presionLlenado', 'gc', 'natremia', 'potasio', 'creatinina'];

describe('valores orientativos de la insuficiencia cardíaca (IC8b)', () => {
  it('los siete del panel, la presión de llenado, el gasto y la capacidad; sin presiones arteriales (V9)', () => {
    expect(Object.keys(V).sort()).toEqual([...panelAnalitica, 'presionLlenado', 'gc', 'capacidad'].sort());
    for (const id of ['pas', 'pad', 'pam', 'vec', 'musculo']) expect(V[id], id).toBeUndefined();
    expect(temaInsuficienciaCardiaca.valores.orientativos).toBe(V);
    expect(temaInsuficienciaCardiaca.valores.nota).toBe(notaValores);
    for (const [id, d] of Object.entries(V)) for (let i = 0; i < 4; i++) expect(d.anclas[i], id).toBeLessThan(d.anclas[i + 1]);
  });

  it('U1: natremia, potasio, creatinina, sodio urinario y diuresis con las anclas de la natremia', () => {
    for (const id of ['natremia', 'potasio', 'creatinina', 'sodioU', 'diuresis']) expect(V[id].anclas, id).toEqual(N[id].anclas);
  });

  it('los cortes donde dice la revisión (125 ↔ 0,15; 15 mmHg ↔ 0,15; 5,5 ↔ 0,5; 40 % ↔ −0,33)', () => {
    expect(V.ntprobnp.interpolacion).toBe('log');
    expect(interpolarLog(0.15, V.ntprobnp.anclas)).toBeGreaterThan(120);
    expect(interpolarLog(0.15, V.ntprobnp.anclas)).toBeLessThan(126);
    expect(interpolarLog(0.5, V.ntprobnp.anclas)).toBeCloseTo(1000, 6);
    expect(interpolar(0.15, V.presionLlenado.anclas)).toBeCloseTo(15, 9);
    expect(interpolar(0.5, V.potasio.anclas)).toBeCloseTo(5.5, 9);
    expect(interpolar(-1 / 3, V.fevi.anclas)).toBeCloseTo(40, 9);
    expect(interpolar(-0.5, V.gc.anclas)).toBeCloseTo(2.2, 9);
  });

  it('U3: todo perfil «húmedo» tiene 15 mmHg o más y todo «seco», menos', () => {
    for (const c of m.casos) {
      const x = c.esperado[0];
      const v = simular(m, { ...c.causas, ...(c.farmacos ?? {}), ...(c.ejercicio ?? {}) }, x.escala, { momento: x.momento ?? c.momento, partida: x.partida, variantes: c.variantes }).valores;
      const mmHg = interpolar(v.presionLlenado, V.presionLlenado.anclas);
      expect(mmHg >= 15 - 1e-9, `caso ${c.id}`).toBe(perfilHemodinamico(v).humedo);
    }
  });

  it('U13: la tabla caso a caso', () => {
    expect(TABLA.map(([id]) => id)).toEqual(m.casos.map((c) => c.id));
    for (const [id, fila] of TABLA) {
      const c = m.casos.find((x) => x.id === id)!;
      const x = c.esperado[0];
      const v = simular(m, { ...c.causas, ...(c.farmacos ?? {}), ...(c.ejercicio ?? {}) }, x.escala, { momento: x.momento ?? c.momento, partida: x.partida, variantes: c.variantes }).valores;
      expect(IDS.map((n) => cifra(n, v[n])).join(' '), `caso ${id}`).toBe(fila);
    }
  });

  it('U7: el NT-proBNP sin cifra en «Minutos», «Horas» y la sesión; con ella en «Días» y en estado estable', () => {
    const v = simular(m, { danoMiocardio: 1 }, 'dias').valores.ntprobnp;
    expect(traducir(v, V.ntprobnp, 0.95, 'minutos').texto).toBe('tarda horas en subir');
    expect(traducir(v, V.ntprobnp, 0.95, 'horas').texto).toBe('en el paciente cambia más despacio');
    expect(traducir(v, V.ntprobnp, 0.95, 'estable', 'durante').texto).toBe('no se mide durante la sesión');
    expect(traducir(v, V.ntprobnp, 0.95, 'dias').texto).toBe('≈ 1900 pg/mL');
    // Las demás cifras sí se dan en «Minutos».
    expect(traducir(v, V.fevi, 0.95, 'minutos').texto).toMatch(/^≈ \d+ %$/);
  });

  it('U11: en «Horas», partida y final de la presión capilar (reto 10: ≈ 25 → ≈ 16 mmHg)', () => {
    for (const id of ['presionLlenado', 'natremia', 'potasio']) expect(V[id].conPartida, id).toBe(true);
    const r = simular(m, { danoMiocardio: 1, asaIntravenosa: 1, nitroglicerina: 0.7 }, 'horas', { partida: 'aguda' });
    const t = traducirConPartida(r.valores.presionLlenado, r.base!.presionLlenado, V.presionLlenado);
    expect(t.texto).toMatch(/^≈ 2\d → ≈ 1\d mmHg$/);
    expect(t.diferencia).toMatch(/^baja ≈ \d+$/);
  });

  it('U4, U6, U8, U9 y U14: las aclaraciones y la nota fija', () => {
    expect(V.gc.aclaracion).toContain('2,2 L/min/m²');
    expect(V.potasio.aclaracion).toContain('solo un 12 % pasó de 5,5');
    expect(V.capacidad.modo).toBe('banda');
    expect(V.capacidad.aclaracion).toContain('exagera la subida con el entrenamiento');
    expect(V.sodioU.aclaracion).toContain('50–70 mmol/L');
    expect(notaValores).toContain('no para decidir sobre un paciente');
    // IC8d (Z13 y Z16 de la IC8c): el rango normal del índice cardíaco con frase, y la flecha sola en la nota.
    expect(V.gc.normal).toBe('≈ 2,6–4,2');
    expect(temaInsuficienciaCardiaca.valores.fuentes!.some((f) => f.pmid === '33690260')).toBe(true);
    expect(notaValores).toContain('la cifra puede seguir dentro de lo normal');
    // La capacidad: el sano sin entrenar, «normal para la edad»; la FE conservada, «muy baja».
    expect(traducir(0, V.capacidad).banda).toBe('normal para la edad');
    expect(traducir(simular(m, { edad: 1, hipertensionCronica: 0.6 }, 'estable').valores.capacidad, V.capacidad).banda).toBe('muy baja');
  });

  it('las frases de los valores no repiten la 30600580 (U9) y cada una dice para qué', () => {
    const fuentes = temaInsuficienciaCardiaca.valores.fuentes!;
    expect(fuentes.some((f) => f.pmid === '30600580')).toBe(false);
    for (const f of fuentes) expect(f.para.length, f.pmid).toBeGreaterThan(5);
  });
});
