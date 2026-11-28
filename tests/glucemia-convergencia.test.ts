import { describe, expect, it } from 'vitest';
import { simular } from '../src/motor/motor';
import type { Escala, Partida } from '../src/motor/tipos';
import { glucemia as m } from '../src/temas/glucemia';

/**
 * Fase G6c (J21 de docs/glucemia/revision-g6-fable.md): la rejilla de
 * convergencia de la revisión. 8 pacientes (sano, tipo 2, tipo 1, resistencia
 * 0,5, déficit 0,5, enfermedad renal, ayuno y estrés) × las 31 combinaciones de
 * los cinco tratamientos de base × dos dosis (la insulina basal, 0,6 y 0,3) ×
 * amortiguación 0,1, 0,15 y 0,2, en estado estable, «Días» y «Horas» con las dos
 * partidas, y en «Horas» con un bolo de insulina rápida y con la comida y el
 * glucagón de rescate encima. Cero fallos en la banda (con la 414 en 0,55).
 */
const BASE = ['insulinaBasal', 'metformina', 'isglt2', 'glp1', 'sulfonilurea'];
const PACIENTES: Record<string, Record<string, number>> = {
  sano: {}, tipo2: { resistenciaInsulina: 1, deficitInsulina: 0.3 }, tipo1: { deficitInsulina: 1 }, resistencia: { resistenciaInsulina: 0.5 },
  deficit: { deficitInsulina: 0.5 }, renal: { caidaFiltracion: 1 }, ayuno: { ayuno: 1 }, estres: { estresAgudo: 1 },
};

function rejilla(escala: Escala, partida?: Partida, encima: Record<string, number> = {}): string[] {
  const fallos: string[] = [];
  for (const [nombre, p] of Object.entries(PACIENTES))
    for (let mascara = 1; mascara < 32; mascara++)
      for (const d of [1, 0.5]) {
        const e: Record<string, number> = { ...p, ...encima };
        BASE.forEach((id, i) => { if (mascara & (1 << i)) e[id] = id === 'insulinaBasal' ? 0.6 * d : d; });
        for (const amortiguacion of [0.1, 0.15, 0.2])
          if (!simular(m, e, escala, { partida, parametros: { amortiguacion } }).convergido)
            fallos.push(`${nombre} ${JSON.stringify(e)} amortiguación ${amortiguacion}`);
      }
  return fallos;
}

describe('convergencia: la rejilla de la revisión (J21)', () => {
  it('estado estable (744 combinaciones × 3 amortiguaciones)', () => expect(rejilla('estable')).toEqual([]), 120000);
  it('«Días»', () => expect(rejilla('dias')).toEqual([]), 120000);
  it('«Horas», partida crónica', () => expect(rejilla('horas', 'cronica')).toEqual([]), 120000);
  it('«Horas», partida aguda', () => expect(rejilla('horas', 'aguda')).toEqual([]), 120000);
  it('«Horas» con un bolo de insulina rápida (0,4) encima', () => expect(rejilla('horas', 'cronica', { insulinaRapida: 0.4 })).toEqual([]), 120000);
  it('«Horas» con la comida y el glucagón de rescate encima', () => expect(rejilla('horas', 'cronica', { comida: 1, glucagonRescate: 1 })).toEqual([]), 120000);
});
