import { describe, expect, it } from 'vitest';
import { simular } from '../src/motor/motor';
import { interpolar, traducir, traducirConPartida } from '../src/motor/valores';
import { natremia as modelo, panelAnalitica } from '../src/temas/natremia';
import { valoresOrientativos as H } from '../src/temas/hipertension/valores';
import { temaNatremia } from '../src/temas/natremia/tema';
import { notaValores, valoresOrientativos as V } from '../src/temas/natremia/valores';

// Fase N8: valores orientativos de la natremia (valores-orientativos.md; revisión de Fable, U1–U12).
const v = (e: Record<string, number>, escala: 'estable' | 'dias' | 'horas' = 'estable') => simular(modelo, e, escala, { partida: 'cronica' });
const na = (x: number) => traducir(x, V.natremia).texto;

describe('valores orientativos de la natremia (fase N8)', () => {
  it('los ocho analitos del panel; ADH y aldosterona sin traducir (U8)', () => {
    expect(Object.keys(V).sort()).toEqual([...panelAnalitica].sort());
    expect(V.adh).toBeUndefined();
    expect(V.aldo).toBeUndefined();
    expect(temaNatremia.valores.orientativos).toBe(V);
    for (const [id, d] of Object.entries(V)) for (let i = 0; i < 4; i++) expect(d.anclas[i], id).toBeLessThan(d.anclas[i + 1]);
  });

  it('U1: las mismas anclas que la hipertensión en lo que comparten', () => {
    for (const id of ['natremia', 'osmP', 'potasio', 'creatinina', 'diuresis', 'renina']) expect(V[id].anclas, id).toEqual(H[id].anclas);
    expect(V.natremia.anclas).toEqual([120, 130, 140, 146, 160]);
  });

  it('U3: 0,4 de subida por debajo de 0 son 8 mmol/L (la regla del aviso de corrección rápida)', () => {
    expect(interpolar(0, V.natremia.anclas) - interpolar(-0.4, V.natremia.anclas)).toBeCloseTo(8, 9);
    expect(interpolar(-0.1, V.natremia.anclas) - interpolar(-0.5, V.natremia.anclas)).toBeCloseTo(8, 9);
    expect(modelo.avisos!.correccionRapida!.niveles[0].subidaMinima).toBe(0.4);
  });

  it('U2 y U11: «↓» empieza en ≈ 137 y la nota lo dice', () => {
    expect(na(-0.15)).toBe('≈ 137 mmol/L');
    expect(notaValores).toContain('≈ 137 mmol/L');
    expect(notaValores).toContain('no siempre es una hiponatremia (< 135)');
  });

  it('las cifras de las lecciones caen cerca de lo publicado', () => {
    expect(na(v({ adhAutonoma: 1 }).valores.natremia)).toBe('≈ 128 mmol/L');
    expect(na(v({ adhAutonoma: -1 }).valores.natremia)).toBe('≈ 144 mmol/L');
    const maraton = v({ pruebaResistencia: 0.6, bebidaPrueba: 1 }, 'horas').valores.natremia;
    expect(interpolar(maraton, V.natremia.anclas)).toBeLessThanOrEqual(135.5);
    // Hiperglucemia: natremia ≈ 135 con la osmolaridad ≈ 300 (U12).
    const hg = v({ hiperglucemia: 1 }).valores;
    expect(na(hg.natremia)).toBe('≈ 135 mmol/L');
    expect(traducir(hg.osmP, V.osmP).texto).toBe('≈ 300 mOsm/kg');
    expect(V.osmP.aclaracion).toContain('la diuresis que provoca se lleva agua y lo vuelve a subir');
  });

  it('U9: en «Horas», la partida, el final y la diferencia', () => {
    const r = v({ adhAutonoma: 1, salinoHipertonico: 1 }, 'horas');
    expect(traducirConPartida(r.valores.natremia, r.base!.natremia, V.natremia)).toEqual({ texto: '≈ 128 → ≈ 138 mmol/L', diferencia: 'sube ≈ 10' });
    expect(traducirConPartida(0, 0, V.natremia).diferencia).toBe('sin cambios');
    expect(V.natremia.conPartida).toBe(true);
  });

  it('U5: osmolaridad urinaria con banda; intervalo solo en «muy diluida»', () => {
    expect(traducir(-0.7, V.osmU).texto).toBe('muy diluida (≈ < 100 mOsm/kg)');
    expect(traducir(-0.3, V.osmU).texto).toBe('diluida');
    expect(traducir(v({ adhAutonoma: 1 }).valores.osmU, V.osmU).texto).toBe('concentrada');
  });

  it('U6 y Z5 (N8c): sodio urinario con el corte de 30 en «muy bajo» y en la banda normal (reto 3), no en las altas', () => {
    expect(traducir(-0.6, V.sodioU).texto).toBe('muy bajo (< 30 mmol/L)');
    expect(traducir(-0.3, V.sodioU).texto).toBe('bajo');
    expect(traducir(v({ suprarrenal: 1 }).valores.sodioU, V.sodioU).texto).toBe('normal (> 30 mmol/L)');
    expect(traducir(0.3, V.sodioU).texto).toBe('alto');
    expect(traducir(0.8, V.sodioU).texto).toBe('muy alto');
    // La banda normal es el «normal» de la celda.
    expect(V.sodioU.bandas!.find((b) => b.texto === 'normal')!.intervalo).toBe(V.sodioU.normal);
  });

  it('U7: en «Horas» la diuresis solo con palabras neutras (sin «oliguria» ni mL/día)', () => {
    const maraton = v({ pruebaResistencia: 0.6, bebidaPrueba: 0 }, 'horas').valores.diuresis;
    expect(traducir(maraton, V.diuresis, 0.95, 'horas').texto).toBe('muy escasa');
    expect(traducir(maraton, V.diuresis).texto).toBe('oliguria (< 500 mL/día)');
    expect(traducir(0.7, V.diuresis, 0.95, 'horas').texto).toBe('muy abundante');
    // La hipertensión no tiene bandas de «Horas»: no cambia.
    expect(H.diuresis.bandasHoras).toBeUndefined();
  });

  it('cada frase de los valores tiene su para qué', () => {
    expect(temaNatremia.valores.fuentes!.length).toBeGreaterThanOrEqual(40);
    for (const f of temaNatremia.valores.fuentes!) expect(f.para.length).toBeGreaterThan(0);
    // U10: sin la [25] (150 en la prueba del hipertónico) ni la [38] (golpe de calor).
    expect(temaNatremia.valores.fuentes!.map((f) => f.pmid)).not.toContain('30067922');
    expect(temaNatremia.valores.fuentes!.map((f) => f.pmid)).not.toContain('22169586');
  });
});
