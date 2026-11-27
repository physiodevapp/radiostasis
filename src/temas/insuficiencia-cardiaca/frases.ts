import type { Frase } from '../../motor/tipos';
import { frasesNatremia } from '../natremia/frases';

/**
 * Frases propias del tema para las relaciones con asterisco (M1). Siete se
 * reasignan igual que en la natremia (de la volemia al agua corporal o al
 * volumen circulante efectivo) y conservan la frase que ya se revisó para ella:
 * hablan del agua del cuerpo o del volumen que notan los receptores, y valen
 * igual aquí. La 56* es nueva: de la volemia a la precarga (Frank-Starling).
 * Las frases tienen que ser de un PMID de la relación de la biblioteca (que el
 * tema no puede cambiar); las fuentes propias de la insuficiencia cardíaca para
 * esas vías (Schrier 2001, Hartupee 2017…) respaldan la 340 y los casos.
 * Literales, cotejadas con `npm run cotejar -- insuficiencia-cardiaca`.
 */
export const frasesInsuficienciaCardiaca: Record<number, Frase[]> = {
  // Sed → Agua corporal; Diuresis → Agua corporal
  13: frasesNatremia[13],
  19: frasesNatremia[19],
  // Precarga → Gasto cardíaco (Frank-Starling). Texto completo (PMC2575587).
  56: [{ pmid: '18771592', frase: 'Fluid administration takes advantage of the Frank–Starling relationship to increase stroke volume and cardiac output.' }],
  // Volumen circulante efectivo → ADH, sed, renina, simpático y perfusión renal
  63: frasesNatremia[63],
  64: frasesNatremia[64],
  69: frasesNatremia[69],
  77: frasesNatremia[77],
  76: frasesNatremia[76],
};
