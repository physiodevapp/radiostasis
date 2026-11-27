import { flecha, UMBRAL_IGUAL } from './motor';
import type { CorreccionReto, Escala, Flecha, Momento, Partida, Reto } from './tipos';

/**
 * Clave de una respuesta: el id de la rueda, con «:-» si es su extremo negativo
 * (fase N8, T1 de la revisión: SIADH y diabetes insípida central son la misma
 * rueda; la sal, alta o baja). El extremo positivo es el id solo, como siempre.
 */
export const claveRespuesta = (id: string, valor: number): string => (valor < 0 ? `${id}:-` : id);
/** Id de la rueda y extremo (1 o −1) de una clave de respuesta. */
export const ruedaDeRespuesta = (clave: string): { id: string; signo: 1 | -1 } =>
  clave.endsWith(':-') ? { id: clave.slice(0, -2), signo: -1 } : { id: clave, signo: 1 };
/** Respuestas posibles de una rueda con este rango: un extremo o los dos. */
export const respuestasDeRueda = (id: string, rango: readonly [number, number]): string[] =>
  [...(rango[1] > 0 ? [id] : []), ...(rango[0] < 0 ? [`${id}:-`] : [])];

/**
 * Respuesta del reto: sus causas (las que se apartan de lo normal) y las ruedas
 * de ejercicio ocultas, cada una con su extremo (`claveRespuesta`).
 */
export const causasDeReto = (r: Reto): string[] => [
  ...Object.keys(r.causas).filter((id) => r.causas[id] !== 0).map((id) => claveRespuesta(id, r.causas[id])),
  ...(r.ocultas ?? []).filter((id) => (r.ejercicio?.[id] ?? 0) !== 0).map((id) => claveRespuesta(id, r.ejercicio![id])),
];

/**
 * Ruedas ocultas mientras el reto está sin corregir (la bebida del día de la
 * prueba); corregido, o fuera del modo reto, ninguna. Con alguna, el dibujo
 * neutraliza la bebida (Y18 de la revisión de la N8c).
 */
export const ocultasSinCorregir = (r: Reto | undefined, sinCorregir: boolean): string[] => (r && sinCorregir ? r.ocultas ?? [] : []);

/**
 * Lo que se pone en el simulador al abrir un reto: sus entradas, el momento, la
 * escala y la partida (en el de un profesor, las suyas; sin ellas, estado
 * estable, «antes» y la partida por defecto del tema). Revisión de la N8 (5.2):
 * la partida también, para que la pantalla muestre lo mismo con lo que se
 * calcularon las claves. Fase IC8 (P1, P2): el momento del reto (`Reto.momento`)
 * y, sin partida, la del tema (en la insuficiencia cardíaca, la aguda).
 */
export function entradasDelReto(r: Reto, partidaPorDefecto: Partida = 'cronica'): {
  causas: Record<string, number>;
  farmacos: Record<string, number>;
  ejercicio: Record<string, number>;
  momento: Momento;
  escala: Escala;
  partida: Partida;
} {
  return {
    causas: { ...r.causas },
    farmacos: { ...(r.farmacos ?? {}) },
    ejercicio: { ...(r.ejercicio ?? r.profesor?.ejercicio ?? {}) },
    momento: r.momento ?? r.profesor?.momento ?? 'antes',
    escala: r.escala ?? r.profesor?.escala ?? 'estable',
    partida: r.partida ?? r.profesor?.partida ?? partidaPorDefecto,
  };
}

/**
 * Corrige la respuesta de un reto: acierto si coincide exactamente, parcial si
 * acierta alguna causa (aunque sobre o falte otra), fallo si no acierta ninguna.
 * Las claves llevan el extremo (`claveRespuesta`): el extremo contrario no acierta.
 */
export function corregirReto(elegidas: readonly string[], reto: Reto): CorreccionReto {
  const reales = causasDeReto(reto);
  const aciertos = elegidas.filter((id) => reales.includes(id));
  const sobran = elegidas.filter((id) => !reales.includes(id));
  const faltan = reales.filter((id) => !elegidas.includes(id));
  const resultado = !sobran.length && !faltan.length ? 'acierto' : aciertos.length ? 'parcial' : 'fallo';
  return { resultado, aciertos, sobran, faltan };
}

/**
 * Claves de un reto del profesor (retos por enlace): las flechas que más se
 * mueven, sin las que quedan en «=». De cada grupo (p. ej. la analítica, y los
 * mecanismos con los determinantes de la presión) se toman las `porGrupo` mayores;
 * si no se llega a `total`, se completa con las mayores del resto. A igual
 * valor, manda el orden de la lista. Van ordenadas por grupo.
 */
export function clavesAutomaticas(
  valores: Readonly<Record<string, number>>,
  grupos: readonly (readonly string[])[],
  porGrupo = 2,
  total = 4,
): Record<string, Flecha> {
  const ordenar = (ids: readonly string[]) =>
    ids
      .map((id, i) => ({ id, i, v: valores[id] ?? 0 }))
      .filter((x) => Math.abs(x.v) >= UMBRAL_IGUAL)
      .sort((a, b) => Math.abs(b.v) - Math.abs(a.v) || a.i - b.i)
      .map((x) => x.id);
  const elegidas: string[] = [];
  for (const g of grupos) elegidas.push(...ordenar(g).filter((id) => !elegidas.includes(id)).slice(0, porGrupo));
  const resto = ordenar(grupos.flat()).filter((id) => !elegidas.includes(id));
  elegidas.push(...resto.slice(0, Math.max(0, total - elegidas.length)));
  return Object.fromEntries(elegidas.slice(0, total).map((id) => [id, flecha(valores[id])]));
}

/**
 * Valores que nombra la pista automática del reto de un profesor: el mayor de
 * cada grupo (o los dos mayores, si solo hay de uno), sin los que se llaman como
 * una causa (`evita`), que casi darían la respuesta: se pasa al siguiente.
 */
export function valoresPista(
  valores: Readonly<Record<string, number>>,
  grupos: readonly (readonly string[])[],
  evita: readonly string[],
): string[] {
  const sinEvitar = grupos.map((g) => g.filter((id) => !evita.includes(id)));
  const ids = Object.keys(clavesAutomaticas(valores, sinEvitar));
  const primeras = sinEvitar.map((g) => ids.find((id) => g.includes(id))).filter((id): id is string => !!id);
  return primeras.length > 1 ? primeras : ids.slice(0, 2);
}
