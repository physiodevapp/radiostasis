import { frases } from '../../fisiologia/bibliografia';
import type { Frase } from '../../motor/tipos';

/**
 * Frases propias del tema para las relaciones con asterisco (M1): la 203*, la
 * 209* y la 211* salen en la natremia de la rueda «Hiperglucemia» y aquí de
 * la glucosuria y de la glucemia, nodos calculados. La frase tiene que ser de
 * un PMID de la relación de la biblioteca (que el tema no puede cambiar): por
 * eso la 203* no cita a Spira 1997 (9398128) ni a Israel 1989 (2509198), que
 * la propuesta v0.2 ponía en su fila; esas frases van en el caso 4. Literales,
 * cotejadas con `npm run cotejar -- glucemia`.
 */
export const frasesGlucemia: Record<number, Frase[]> = {
  // Glucosuria → Diuresis (diuresis osmótica)
  203: [{ pmid: '32984372', frase: 'In hyperglycemia, hypertonicity results from solute (glucose) gain and loss of water in excess of sodium plus potassium through osmotic diuresis.' }],
  // Glucemia → Natremia (dilución)
  209: frases[209],
  // Glucemia → Osmolaridad plasmática
  211: [{ pmid: '32984372', frase: 'In hyperglycemia, hypertonicity results from solute (glucose) gain and loss of water in excess of sodium plus potassium through osmotic diuresis.' }],
};
