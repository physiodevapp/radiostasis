/**
 * Perfil hemodinámico (C41 y C42 de docs/insuficiencia-cardiaca/revision-ic1-fable.md):
 * el indicador principal del tema, como función pura de dos valores del modelo.
 * Húmedo si la presión de llenado está en «↑» o más (≥ 0,15); frío si el gasto
 * cardíaco está en «↓» o menos (≤ −0,15). Los cuatro perfiles son los de Nohria
 * y Stevenson (PMID 12767667). Es de interfaz: no toca el motor. En la clínica
 * el perfil se estima con la exploración, no con un catéter.
 */
export type Perfil = 'seco-caliente' | 'humedo-caliente' | 'humedo-frio' | 'seco-frio';

/** Corte de «húmedo» (presión de llenado) y de «frío» (gasto cardíaco): el de la flecha «↑» o «↓». */
export const CORTE_PERFIL = 0.15;

export const NOMBRE_PERFIL: Record<Perfil, string> = {
  'seco-caliente': 'Seco y caliente',
  'humedo-caliente': 'Húmedo y caliente',
  'humedo-frio': 'Húmedo y frío',
  'seco-frio': 'Seco y frío',
};

export interface PuntoPerfil {
  /** Congestión: la presión de llenado izquierda (eje horizontal del plano). */
  congestion: number;
  /** Perfusión: el gasto cardíaco (eje vertical del plano). */
  perfusion: number;
  humedo: boolean;
  frio: boolean;
  perfil: Perfil;
}

/** Punto del plano congestión × perfusión y su cuadrante. */
export function perfilHemodinamico(valores: Readonly<Record<string, number>>): PuntoPerfil {
  const humedo = valores.presionLlenado >= CORTE_PERFIL;
  const frio = valores.gc <= -CORTE_PERFIL;
  const perfil: Perfil = `${humedo ? 'humedo' : 'seco'}-${frio ? 'frio' : 'caliente'}`;
  return { congestion: valores.presionLlenado, perfusion: valores.gc, humedo, frio, perfil };
}

/**
 * Franja de «límite» del plano (IC4, decisión 3 y duda 4 de
 * docs/insuficiencia-cardiaca/vista-ic4.md): a menos de 0,03 de un corte, la
 * etiqueta añade «cerca de…». Recoge justo los casos dudosos: el 8 (gasto −0,12),
 * el 15 (presión de llenado 0,12) y la sal muy baja (gasto −0,17).
 */
export const LIMITE_PERFIL = 0.03;

/** «cerca de frío», «cerca de húmedo»…: lo que añade la etiqueta del cuadrante en la franja de límite (vacío fuera de ella). */
export function cercaDelLimite(p: PuntoPerfil, limite = LIMITE_PERFIL): string {
  const partes: string[] = [];
  if (Math.abs(p.congestion - CORTE_PERFIL) < limite) partes.push(p.humedo ? 'cerca de seco' : 'cerca de húmedo');
  if (Math.abs(p.perfusion + CORTE_PERFIL) < limite) partes.push(p.frio ? 'cerca de caliente' : 'cerca de frío');
  return partes.join(' y ');
}
