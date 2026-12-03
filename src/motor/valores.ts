/**
 * Valores orientativos (fase 6, punto 5): traduce la escala del modelo (−1 a 1
 * respecto a lo normal) a una cifra clínica típica, por interpolación lineal
 * entre cinco anclas (v = −1, −0,5, 0, +0,5 y +1). Es una capa de vista, como
 * datos del tema: no cambia el cálculo. Fuentes y criterios en
 * docs/valores-orientativos.md.
 */
export interface ValorOrientativo {
  unidad: string;
  /** Rango normal del adulto, corto, para la celda («135–145»). */
  normal: string;
  /**
   * Aclaración del rango para la ficha («según lo que se beba», «depende del
   * laboratorio»). Desde la G8d (D1 de docs/glucemia/revision-g8c-fable.md), en
   * la ficha va en un párrafo propio, con mayúscula inicial y punto final, y en
   * el `title` de la celda, tras un punto (en los cuatro temas).
   */
  aclaracion?: string;
  /**
   * Fase G8d (Z1 de docs/glucemia/revision-g8c-fable.md): aclaración fuera del
   * estado estable (las demás escalas y la sesión), si es otra. Sin el campo,
   * `aclaracion` en todas.
   */
  aclaracionMomento?: string;
  /** Valores en v = −1, −0,5, 0, +0,5 y +1. */
  anclas: [number, number, number, number, number];
  /**
   * «numero»: cifra interpolada y redondeada. «banda»: categoría con su intervalo
   * fijo (sin cifra interpolada, que podría contradecir la banda).
   */
  modo: 'numero' | 'banda';
  /** Paso de redondeo (5 mmHg, 0,1 mmol/L…). */
  paso: number;
  /** Bandas por v: la primera cuyo `hasta` sea ≥ v. La última, sin `hasta`. */
  bandas?: { hasta?: number; texto: string; intervalo?: string }[];
  /** Por debajo de este v la magnitud no se traduce y se dice «normal» (p. ej. la creatinina baja). */
  minimo?: number;
  /** Texto en lugar de la cifra en una sesión de fuerza (la presión se sale de la escala). */
  enSesionFuerza?: string;
  /**
   * Fase N8 (U7 de la natremia): en «horas», solo el nombre de la banda (de «muy
   * baja» a «muy alta»), sin intervalo: la diuresis de unas horas no se lee en mL/día.
   */
  bandasHoras?: [string, string, string, string, string];
  /** Fase N8 (U9): en «horas», la cifra de la partida, la final y la diferencia («≈ 128 → ≈ 138», «sube ≈ 10»). */
  conPartida?: boolean;
  /**
   * Fase IC8 (U2 de docs/insuficiencia-cardiaca/revision-ic8-fable.md): «log»
   * interpola sobre el logaritmo de las anclas (el NT-proBNP, de decenas a
   * miles de pg/mL). Sin el campo, lineal.
   */
  interpolacion?: 'lineal' | 'log';
  /** Fase IC8 (U2): redondeo a estas cifras significativas en lugar de `paso` (el NT-proBNP, 2). */
  cifras?: number;
  /**
   * Fase IC8 (U7): texto en lugar de la cifra en una escala («minutos»,
   * «horas») o durante la sesión de ejercicio («sesion»: «durante» y «al
   * terminar»). El NT-proBNP del modelo cambia en minutos, en horas y en la
   * sesión, y en la clínica no: la cifra enseñaría algo falso.
   */
  sinCifra?: Partial<Record<'minutos' | 'horas' | 'sesion', string>>;
  /**
   * Fase G8b (U1 y U4 de docs/glucemia/revision-g8-fable.md): puntos `[v, valor]`
   * en cualquier lugar de la escala, ordenados por v. Si está, manda sobre
   * `anclas` (con `interpolacion: 'log'`, sobre el logaritmo). Por debajo del
   * primero y por encima del último, el valor del extremo (las cetonas empiezan
   * en 0). Sin el campo, las cinco anclas de siempre.
   */
  puntos?: readonly (readonly [number, number])[];
  /**
   * Fase G8b (U11): segunda unidad, para la ficha (la celda solo lleva la
   * primera): (valor + `desplazamiento`) × `factor` (mmol/L = mg/dL ÷ 18;
   * mmol/mol = (% − 2,15) × 10,929), redondeada a `paso`.
   */
  segunda?: { unidad: string; factor: number; desplazamiento?: number; paso: number };
}

const XS = [-1, -0.5, 0, 0.5, 1];

/** Interpolación lineal entre anclas; fuera de [−1, 1] se queda en el extremo. */
export function interpolar(v: number, anclas: readonly number[]): number {
  if (v <= -1) return anclas[0];
  if (v >= 1) return anclas[4];
  for (let i = 0; i < 4; i++) {
    if (v <= XS[i + 1]) return anclas[i] + ((anclas[i + 1] - anclas[i]) * (v - XS[i])) / (XS[i + 1] - XS[i]);
  }
  return anclas[4];
}

/** Fase IC8 (U2): interpolación sobre el logaritmo de las anclas (todas mayores que 0). */
export function interpolarLog(v: number, anclas: readonly number[]): number {
  return Math.exp(interpolar(v, anclas.map(Math.log)));
}

/** Fase IC8 (U2): redondeo a `cifras` cifras significativas, con coma decimal española. */
export function formatearCifras(x: number, cifras: number): string {
  if (x === 0) return '0';
  const orden = Math.floor(Math.log10(Math.abs(x)));
  const paso = 10 ** (orden - cifras + 1);
  return formatear(x, paso >= 1 ? paso : Number(paso.toPrecision(1)));
}

/** Fase G8b (U1): interpolación lineal entre puntos `[v, valor]` ordenados; fuera de ellos, el extremo. */
export function interpolarPuntos(v: number, puntos: readonly (readonly [number, number])[]): number {
  if (v <= puntos[0][0]) return puntos[0][1];
  for (let i = 1; i < puntos.length; i++) {
    const [x0, y0] = puntos[i - 1], [x1, y1] = puntos[i];
    if (v <= x1) return y0 + ((y1 - y0) * (v - x0)) / (x1 - x0);
  }
  return puntos[puntos.length - 1][1];
}

/**
 * La cifra de un valor del modelo con su definición: los `puntos` si los tiene
 * (fase G8b) y si no las cinco `anclas`; lineal o sobre el logaritmo.
 */
export function cifraDe(v: number, def: ValorOrientativo): number {
  const log = def.interpolacion === 'log';
  if (def.puntos) {
    const p = log ? def.puntos.map(([x, y]) => [x, Math.log(y)] as const) : def.puntos;
    const y = interpolarPuntos(v, p);
    return log ? Math.exp(y) : y;
  }
  return (log ? interpolarLog : interpolar)(v, def.anclas);
}

/** Fase G8b (U1): las cinco anclas (v = −1, −0,5, 0, +0,5 y +1) que salen de unos puntos. */
export function anclasDePuntos(puntos: readonly (readonly [number, number])[]): [number, number, number, number, number] {
  return XS.map((x) => interpolarPuntos(x, puntos)) as [number, number, number, number, number];
}

/**
 * Fase G8b (U11): la cifra en la segunda unidad («7,8 mmol/L»), sin signo. Sin
 * `segunda`, o sin cifra, `undefined`.
 */
export function textoSegunda(valor: number | undefined, def: ValorOrientativo): string | undefined {
  if (!def.segunda || valor === undefined || def.modo !== 'numero') return undefined;
  const s = def.segunda;
  return `${formatear((valor + (s.desplazamiento ?? 0)) * s.factor, s.paso)} ${s.unidad}`;
}

/** Texto en lugar de la cifra en esta escala o en la sesión (fase IC8, U7); sin él, `undefined`. */
export function textoSinCifra(def: ValorOrientativo, escala?: string, momento?: string): string | undefined {
  if (!def.sinCifra) return undefined;
  if (momento && momento !== 'antes') return def.sinCifra.sesion;
  return escala === 'minutos' || escala === 'horas' ? def.sinCifra[escala] : undefined;
}

/** Redondeo al paso, con coma decimal española. */
export function formatear(x: number, paso: number): string {
  const r = Math.round(x / paso) * paso;
  const decimales = paso >= 1 ? 0 : Math.max(0, Math.ceil(-Math.log10(paso) - 1e-9));
  return r.toLocaleString('es-ES', { minimumFractionDigits: decimales, maximumFractionDigits: decimales, useGrouping: r >= 10000 });
}

export interface Traduccion {
  /** Lo que se muestra: «≈ 145 mmol/L», «suprimida (≈ 0,2–0,5 ng/mL/h)», «muy concentrada», «normal». */
  texto: string;
  /** La cifra, si la hay. */
  valor?: number;
  banda?: string;
}

/**
 * Traduce un valor del modelo. En el tope de escala (|v| ≥ 0,95) la cifra va con
 * «≥» o «≤»: el simulador no distingue más allá.
 */
export function traducir(v: number, def: ValorOrientativo, tope = 0.95, escala?: string, momento?: string): Traduccion {
  if (def.minimo !== undefined && v < def.minimo) return { texto: 'normal' };
  const sinCifra = textoSinCifra(def, escala, momento);
  if (sinCifra) return { texto: sinCifra, banda: sinCifra };
  if (escala === 'horas' && def.bandasHoras) {
    const i = [-0.5, -0.15, 0.15, 0.5].findIndex((hasta) => v <= hasta);
    const texto = def.bandasHoras[i < 0 ? 4 : i];
    return { texto, banda: texto };
  }
  // En el tope de escala, siempre el ancla del extremo: la cifra es única y es la documentada.
  const enTope = Math.abs(v) >= tope - 1e-9;
  const x = cifraDe(enTope ? Math.sign(v) : v, def);
  const signo = enTope ? (v > 0 ? '≥ ' : '≤ ') : '≈ ';
  const cifra = `${signo}${def.cifras ? formatearCifras(x, def.cifras) : formatear(x, def.paso)} ${def.unidad}`;
  if (def.modo === 'banda' && def.bandas?.length) {
    const b = def.bandas.find((x) => x.hasta === undefined || v <= x.hasta) ?? def.bandas[def.bandas.length - 1];
    return { texto: b.intervalo ? `${b.texto} (${b.intervalo} ${def.unidad})` : b.texto, valor: x, banda: b.texto };
  }
  return { texto: cifra, valor: x };
}

/**
 * Fase N8 (U9): en «horas», la partida y el final con la diferencia redondeada
 * al paso: «≈ 128 → ≈ 138 mmol/L» y «sube ≈ 10». Sin cambio, «sin cambios».
 */
export function traducirConPartida(v: number, base: number, def: ValorOrientativo, tope = 0.95): { texto: string; diferencia: string } {
  const de = traducir(base, def, tope);
  const a = traducir(v, def, tope);
  const sinUnidad = (t: string) => t.replace(` ${def.unidad}`, '');
  const d = Math.round(((a.valor ?? 0) - (de.valor ?? 0)) / def.paso) * def.paso;
  const diferencia = d === 0 ? 'sin cambios' : `${d > 0 ? 'sube' : 'baja'} ≈ ${formatear(Math.abs(d), def.paso)}`;
  return { texto: `${sinUnidad(de.texto)} → ${a.texto}`, diferencia };
}

/**
 * Fase G8d (D1 de docs/glucemia/revision-g8c-fable.md): una aclaración como
 * frase suelta, con mayúscula inicial y punto final («depende del laboratorio»
 * → «Depende del laboratorio.»; una letra griega inicial no cambia). Sin texto, nada.
 */
export function comoFrase(t: string | undefined): string | undefined {
  const s = t?.trim();
  if (!s) return undefined;
  // Solo una letra latina pasa a mayúscula: «β-hidroxibutirato» se queda como está.
  const f = /^[a-záéíóúüñ]/.test(s) ? s.charAt(0).toLocaleUpperCase('es') + s.slice(1) : s;
  return /[.!?…]$/.test(f) ? f : `${f}.`;
}
