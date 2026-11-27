import type { Ajuste } from '../../motor/ajustes';

/**
 * Calibración del tema de insuficiencia cardíaca (fase IC3). Cada ajuste cambia
 * una intensidad de partida (la de la propuesta v0.2, en la biblioteca común o
 * en los cambios del tema) para que pasen los 15 casos, con su motivo. Edu los
 * revisa en la tabla de docs/insuficiencia-cardiaca/calibracion.md.
 */
export const ajustes: Ajuste[] = [
  { n: 236, campo: 'intensidad', antes: 1, despues: 1.1, motivo: 'La de la natremia calibrada (C12): con poco volumen circulante la osmolaridad baja frena menos la ADH. Va aquí y no en los cambios de partida porque un `modula` solo cambia de peso con un ajuste' },
];
