/**
 * Mapa glucosa–cetonas (P5 y C33 de docs/glucemia/revision-g1-fable.md): el
 * indicador principal del tema, como función pura de tres valores del modelo,
 * igual que el perfil hemodinámico de la insuficiencia cardíaca. No toca el
 * motor. Cortes de partida: hiperglucemia con la glucemia ≥ 0,15; hipoglucemia
 * ≤ −0,15 (el mismo umbral que la 414); cetosis con las cetonas ≥ 0,15;
 * «cetoacidosis» con cetosis y bicarbonato ≤ −0,15. La vista (G4–G5) dejará
 * sitio a un segundo grado de hipoglucemia (G6 y G8).
 */
export type Zona = 'normal' | 'hiperglucemia' | 'cetosis' | 'hiperglucemia-cetosis' | 'hipoglucemia' | 'hipoglucemia-cetosis';

/** Corte de las zonas: el de la flecha «↑» o «↓». */
export const CORTE_MAPA = 0.15;

/** Franja de «cerca del límite» (C33): a menos de 0,03 de un corte, la etiqueta lo dice. */
export const LIMITE_MAPA = 0.03;

export const NOMBRE_ZONA: Record<Zona, string> = {
  normal: 'Normal',
  hiperglucemia: 'Hiperglucemia sin cetosis',
  cetosis: 'Cetosis con glucosa normal',
  'hiperglucemia-cetosis': 'Hiperglucemia con cetosis',
  hipoglucemia: 'Hipoglucemia',
  'hipoglucemia-cetosis': 'Cetosis con hipoglucemia',
};

export interface PuntoMapa {
  glucemia: number;
  cetonas: number;
  hiperglucemia: boolean;
  hipoglucemia: boolean;
  cetosis: boolean;
  /** Cetosis con el bicarbonato en «↓» o menos. */
  cetoacidosis: boolean;
  zona: Zona;
}

export function mapaGlucosaCetonas(v: Readonly<Record<string, number>>): PuntoMapa {
  const hiperglucemia = v.glucemia >= CORTE_MAPA;
  const hipoglucemia = v.glucemia <= -CORTE_MAPA;
  const cetosis = v.cetonas >= CORTE_MAPA;
  const cetoacidosis = cetosis && v.bicarbonato <= -CORTE_MAPA;
  const glucosa = hiperglucemia ? 'hiperglucemia' : hipoglucemia ? 'hipoglucemia' : 'normal';
  const zona: Zona = cetosis ? (glucosa === 'normal' ? 'cetosis' : `${glucosa}-cetosis`) : glucosa;
  return { glucemia: v.glucemia, cetonas: v.cetonas, hiperglucemia, hipoglucemia, cetosis, cetoacidosis, zona };
}

/** «cerca de la cetosis», «cerca de la hiperglucemia»…: vacío fuera de la franja. */
export function cercaDelLimite(p: PuntoMapa, limite = LIMITE_MAPA): string {
  const partes: string[] = [];
  if (Math.abs(p.glucemia - CORTE_MAPA) < limite) partes.push(p.hiperglucemia ? 'cerca de la glucosa normal' : 'cerca de la hiperglucemia');
  if (Math.abs(p.glucemia + CORTE_MAPA) < limite) partes.push(p.hipoglucemia ? 'cerca de la glucosa normal' : 'cerca de la hipoglucemia');
  if (Math.abs(p.cetonas - CORTE_MAPA) < limite) partes.push(p.cetosis ? 'cerca de sin cetosis' : 'cerca de la cetosis');
  return partes.join(' y ');
}
