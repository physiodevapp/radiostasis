import type { Relacion } from './tipos';

/**
 * Ajustes de intensidad de la calibración de un tema (fase N2: por tema). Cada
 * ajuste dice qué cambia respecto a la intensidad de partida (la de la
 * biblioteca común) y por qué. La hipertensión tiene los suyos en
 * src/temas/hipertension/calibracion.ts.
 */
export interface Ajuste {
  n: number;
  /** Fase IC6b: `maximo`, la fracción bloqueada con la dosis plena de un bloqueo. */
  campo: 'intensidad' | 'intensidadNegativa' | 'maximo';
  antes: number | undefined;
  despues: number;
  motivo: string;
}

/** Aplica los ajustes de un tema a sus relaciones (copias; las demás, tal cual). */
export function aplicarAjustes(base: Relacion[], lista: readonly Ajuste[]): Relacion[] {
  return base.map((r) => {
    const propios = lista.filter((a) => a.n === r.n);
    if (propios.length === 0) return r;
    // Fase N3: también el peso de una relación que modula (factor 1 ± intensidad × origen).
    if (r.tipo === 'modula') {
      if (propios.some((a) => a.campo !== 'intensidad')) throw new Error(`La relación ${r.n} solo tiene intensidad`);
      return { ...r, intensidad: propios[propios.length - 1].despues };
    }
    // Fase IC6b: la fracción de un bloqueo.
    if (r.tipo === 'bloquea') {
      if (propios.some((a) => a.campo !== 'maximo')) throw new Error(`La relación ${r.n} solo tiene máximo`);
      return { ...r, maximo: propios[propios.length - 1].despues };
    }
    if (r.tipo !== 'suma') throw new Error(`La relación ${r.n} no tiene intensidad`);
    if (propios.some((a) => a.campo === 'maximo')) throw new Error(`La relación ${r.n} no es un bloqueo`);
    const copia = { ...r };
    for (const a of propios) copia[a.campo as 'intensidad' | 'intensidadNegativa'] = a.despues;
    return copia;
  });
}
