import type { Escala } from '../motor/tipos';

/**
 * Estela de las escalas anteriores en un plano de dos ejes (fase IC5, el perfil
 * hemodinámico; desde la G5, también el mapa glucosa–cetonas de la glucemia):
 * con las mismas causas, dónde estaba el punto en las escalas anteriores a la
 * elegida. Sin DOM: lo usan los indicadores (src/app/corazon/perfil.ts y
 * src/app/glucemia/mapa.ts) y los tests.
 */

/** Letra de cada escala en la estela. */
export const LETRA_ESCALA: Record<Escala, string> = { minutos: 'M', horas: 'H', dias: 'D', estable: 'E' };

/** Grupos de puntos consecutivos de la estela a menos de un radio (P3 de la IC5). El último grupo lleva el punto actual. */
export function agruparEstela<T extends { x: number; y: number; letra: string }>(lista: T[], radioHueco: number, radioActual: number): { x: number; y: number; letras: string[]; actual: boolean }[] {
  const grupos: { x: number; y: number; letras: string[]; actual: boolean }[] = [];
  lista.forEach((e, i) => {
    const actual = i === lista.length - 1;
    const g = grupos[grupos.length - 1];
    const radio = actual ? radioActual : radioHueco;
    if (g && Math.hypot(e.x - g.x, e.y - g.y) < radio) {
      g.letras.push(e.letra);
      // El punto actual manda: el grupo se dibuja donde está él.
      if (actual) Object.assign(g, { x: e.x, y: e.y, actual: true });
    } else grupos.push({ x: e.x, y: e.y, letras: [e.letra], actual });
  });
  return grupos;
}

/** Nombre de cada escala en la leyenda del plano (IC9). */
export const NOMBRE_ESCALA: Record<Escala, string> = { minutos: 'Minutos', horas: 'Horas', dias: 'Días', estable: 'Estado estable' };

/**
 * Leyenda corta bajo el plano (IC9; textos revisados por Fable 5.2 en la IC9b,
 * docs/insuficiencia-cardiaca/revision-ic9-fable.md, L1–L4): la cruz de lo normal, las marcas
 * de la estela tal como salen en el plano y en su orden (una letra suelta, o las letras
 * fundidas, «M·D», con las escalas que coinciden) y el punto lleno (la escala elegida).
 * Una letra fundida no sale además suelta: la leyenda solo enseña marcas que están en el plano.
 */
export function leyendaEstela(grupos: { letras: string[]; actual: boolean }[], escala: Escala, actual?: string): { marca: string; texto: string }[] {
  const porLetra = Object.fromEntries(Object.entries(LETRA_ESCALA).map(([e, l]) => [l, e as Escala]));
  const fundidas = (letras: string[]) => {
    const nombres = letras.map((l) => NOMBRE_ESCALA[porLetra[l]]);
    return { marca: letras.join('·'), texto: `${nombres.slice(0, -1).join(', ')} y ${nombres[nombres.length - 1]} coinciden` };
  };
  const items: { marca: string; texto: string }[] = [{ marca: '+', texto: 'normal' }];
  for (const g of grupos) {
    if (g.actual) continue;
    items.push(g.letras.length > 1 ? fundidas(g.letras) : { marca: g.letras[0], texto: NOMBRE_ESCALA[porLetra[g.letras[0]]] });
  }
  // G7e (D3 de docs/glucemia/revision-g7b-fable.md): en la sesión de la glucemia, el momento («Durante la sesión»…).
  items.push({ marca: '●', texto: actual ?? `${NOMBRE_ESCALA[escala]} (la escala elegida)` });
  // Las letras que coinciden con el punto lleno van escritas encima de él: después de su entrada.
  for (const g of grupos) if (g.actual && g.letras.length > 1) items.push(fundidas(g.letras));
  return items;
}
