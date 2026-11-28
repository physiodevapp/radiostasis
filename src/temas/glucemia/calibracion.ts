import type { Ajuste } from '../../motor/ajustes';

/**
 * Calibración del tema de glucemia (fase G3). Cada ajuste cambia una
 * intensidad de partida (la de la propuesta v0.2, en la biblioteca común o en
 * los cambios del tema) para que pasen los casos y las reglas R1–R15, con su
 * motivo. Edu los revisa en la tabla de docs/glucemia/calibracion.md.
 */
export const ajustes: Ajuste[] = [];
