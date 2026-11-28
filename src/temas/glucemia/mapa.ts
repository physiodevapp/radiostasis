/**
 * Mapa glucosa–cetonas (P5 y C33 de docs/glucemia/revision-g1-fable.md): el
 * indicador principal del tema, como función pura de tres valores del modelo,
 * igual que el perfil hemodinámico de la insuficiencia cardíaca. No toca el
 * motor. Cortes: hiperglucemia con la glucemia ≥ 0,15; hipoglucemia ≤ −0,15
 * (el mismo umbral que la 414); cetosis con las cetonas ≥ 0,15. Desde la G3c
 * (G23 y G24 de docs/glucemia/revision-g3-fable.md): los nombres de las zonas
 * dicen siempre la glucosa y las cetonas (`nombreMapa`), y la «cetoacidosis»
 * pide las cetonas por encima del umbral de la 442 (`CETONAS_ACIDOSIS`) y el
 * bicarbonato ≤ −0,15. La vista (G5) dejará sitio a un segundo grado de
 * hipoglucemia (G6 y G8).
 */
export type Zona = 'normal' | 'hiperglucemia' | 'cetosis' | 'hiperglucemia-cetosis' | 'hipoglucemia' | 'hipoglucemia-cetosis';

/** Corte de las zonas: el de la flecha «↑» o «↓». */
export const CORTE_MAPA = 0.15;

/** Franja de «cerca del límite» (C33): a menos de 0,03 de un corte, la etiqueta lo dice. */
export const LIMITE_MAPA = 0.03;

/**
 * Cetonas a partir de las que el bicarbonato empieza a bajar: el umbral de la
 * 442 (G24; ≈ 3 mmol/L de β-hidroxibutirato, 18184896). Un test lo ata al umbral
 * de la relación: si cambia uno, cambia el otro. El aviso de cetoacidosis de la
 * fase G6 usa esta misma constante.
 */
export const CETONAS_ACIDOSIS = 0.35;

/**
 * Fase G6c (J16 de docs/glucemia/revision-g6-fable.md): glucemia desde la que la
 * cetoacidosis es la clásica (≈ 250 mg/dL, 15887449; el ancla en 0,5 es un
 * supuesto hasta la fase G8, S4). Por debajo, «euglucémica»: un solo corte para
 * el mapa y el aviso, que llama a `mapaGlucosaCetonas`.
 */
export const GLUCEMIA_CETOACIDOSIS_CLASICA = 0.5;

/** Nombre de cada zona (G23): la glucosa delante cuando es lo urgente. */
export const NOMBRE_ZONA: Record<Zona, string> = {
  normal: 'Glucosa normal, sin cetosis',
  hiperglucemia: 'Hiperglucemia sin cetosis',
  cetosis: 'Cetosis con glucosa normal',
  'hiperglucemia-cetosis': 'Hiperglucemia con cetosis',
  hipoglucemia: 'Hipoglucemia',
  'hipoglucemia-cetosis': 'Hipoglucemia con cetosis',
};

/** Rótulos de las esquinas del plano (solo en el escritorio), como en el prototipo de la G4. */
export const ESQUINAS_MAPA: Record<'hipoglucemia' | 'normal' | 'hiperglucemia' | 'cetosis' | 'hiperglucemia-cetosis', string> = {
  hipoglucemia: 'HIPOGLUCEMIA',
  normal: 'NORMAL',
  hiperglucemia: 'HIPERGLUCEMIA',
  cetosis: 'CETOSIS',
  'hiperglucemia-cetosis': 'HIPERGLUCEMIA Y CETOSIS',
};

export interface PuntoMapa {
  glucemia: number;
  cetonas: number;
  bicarbonato: number;
  hiperglucemia: boolean;
  hipoglucemia: boolean;
  cetosis: boolean;
  /** Cetonas por encima del umbral de la 442 y el bicarbonato en «↓» o menos (G24). */
  cetoacidosis: boolean;
  /** Fase G6c (J16): cetoacidosis con la glucemia por debajo de la clásica (0,5). */
  euglucemica: boolean;
  zona: Zona;
}

export function mapaGlucosaCetonas(v: Readonly<Record<string, number>>): PuntoMapa {
  const bicarbonato = v.bicarbonato ?? 0;
  const hiperglucemia = v.glucemia >= CORTE_MAPA;
  const hipoglucemia = v.glucemia <= -CORTE_MAPA;
  const cetosis = v.cetonas >= CORTE_MAPA;
  const cetoacidosis = v.cetonas >= CETONAS_ACIDOSIS && bicarbonato <= -CORTE_MAPA;
  const glucosa = hiperglucemia ? 'hiperglucemia' : hipoglucemia ? 'hipoglucemia' : 'normal';
  const zona: Zona = cetosis ? (glucosa === 'normal' ? 'cetosis' : `${glucosa}-cetosis`) : glucosa;
  const euglucemica = cetoacidosis && v.glucemia < GLUCEMIA_CETOACIDOSIS_CLASICA;
  return { glucemia: v.glucemia, cetonas: v.cetonas, bicarbonato, hiperglucemia, hipoglucemia, cetosis, cetoacidosis, euglucemica, zona };
}

/**
 * Nombre que enseña el mapa (G23): con cetoacidosis, «Cetoacidosis» (la
 * clásica); desde la G6c (J16), por debajo de `GLUCEMIA_CETOACIDOSIS_CLASICA`,
 * «Cetoacidosis con la glucosa poco alta» (con hiperglucemia), «Cetoacidosis
 * con glucosa normal» o «Cetoacidosis con glucosa baja»: las euglucémicas, las
 * mismas que el aviso. Si no, el nombre de la zona.
 */
export function nombreMapa(p: PuntoMapa): string {
  if (p.cetoacidosis) {
    if (!p.euglucemica) return 'Cetoacidosis';
    return p.hiperglucemia ? 'Cetoacidosis con la glucosa poco alta' : p.hipoglucemia ? 'Cetoacidosis con glucosa baja' : 'Cetoacidosis con glucosa normal';
  }
  return NOMBRE_ZONA[p.zona];
}

/** Subtítulo del nombre (G23): toda cetosis dice si hay acidosis o no (también el caso 10). */
export function subtituloMapa(p: PuntoMapa): string {
  if (p.cetoacidosis) return 'cetonas altas y bicarbonato bajo: la sangre se acidifica';
  if (p.cetosis) return 'sin acidosis: el bicarbonato no baja';
  return '';
}

/**
 * «cerca de la cetosis», «cerca de la hiperglucemia»…: vacío fuera de la franja.
 * Con las cetonas por encima del umbral de la 442, también el bicarbonato (G24):
 * «cerca de la acidosis» (entre −0,12 y −0,15) y «acidosis en el límite» (entre
 * −0,15 y −0,18).
 */
export function cercaDelLimite(p: PuntoMapa, limite = LIMITE_MAPA): string {
  const partes: string[] = [];
  if (Math.abs(p.glucemia - CORTE_MAPA) < limite) partes.push(p.hiperglucemia ? 'cerca de la glucosa normal' : 'cerca de la hiperglucemia');
  if (Math.abs(p.glucemia + CORTE_MAPA) < limite) partes.push(p.hipoglucemia ? 'cerca de la glucosa normal' : 'cerca de la hipoglucemia');
  if (Math.abs(p.cetonas - CORTE_MAPA) < limite) partes.push(p.cetosis ? 'cetosis en el límite' : 'cerca de la cetosis');
  if (p.cetonas >= CETONAS_ACIDOSIS && Math.abs(p.bicarbonato + CORTE_MAPA) < limite) partes.push(p.cetoacidosis ? 'acidosis en el límite' : 'cerca de la acidosis');
  return partes.join(' y ');
}
