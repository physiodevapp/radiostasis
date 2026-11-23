import type { Ajuste } from '../../motor/ajustes';

/**
 * Calibración del tema de natremia (fase N3). Cada ajuste cambia una intensidad
 * de partida (la de la propuesta v0.2, en la biblioteca común o en los cambios
 * del tema) para que pasen los 14 casos, con su motivo. Edu los revisa en la
 * tabla de docs/natremia/calibracion.md.
 */
export const ajustes: Ajuste[] = [];
