import type { Frase } from '../../motor/tipos';

/**
 * Frases propias del tema para las relaciones con asterisco (M1): la frase de
 * la biblioteca respaldaba la relación de la hipertensión (con la volemia) y no
 * vale sin revisarla para la copia. Se ha revisado cada una para el nodo nuevo
 * (agua corporal o volumen circulante efectivo); casi todas sirven tal cual,
 * porque hablaban del agua del cuerpo o del volumen que notan los receptores.
 * Literales, cotejadas con `npm run cotejar -- natremia` (E-utilities de NCBI)
 * el 23 nov 2026.
 */
export const frasesNatremia: Record<number, Frase[]> = {
  // Sed → Agua corporal
  13: [{ pmid: '18843231', frase: 'If plain water is used to replenish body water, plasma volume is preferentially restored over the interstitial and intracellular fluid space, suppressing plasma sodium concentration and removing the dipsogenic drive long before total body fluid has been restored.' }],
  // Acceso al agua → Agua corporal
  67: [
    { pmid: '20646222', frase: 'Water represents a critical nutrient, the absence of which will be lethal within days.' },
    { pmid: '4750450', frase: 'Fluid restriction, which increased osmolality and decreased volume, resulted in a progressive rise in plasma AVP to about 10 times basal levels after 96 h.' },
  ],
  // Edad ⊗ 67 (agua corporal)
  121: [{ pmid: '6472364', frase: 'However, their urinary osmolality was lower and they were less thirsty and drank less after water deprivation, so that their plasma and urine were not diluted to predeprivation levels.' }],
  // Diuresis → Agua corporal
  19: [{ pmid: '2063193', frase: 'Within hours or days, a kidney pressure control system is induced that increases body fluid volume when the pressure falls (or decreases the volume when the pressure rises).' }],
  // Volumen circulante efectivo → ADH
  63: [{ pmid: '4750450', frase: 'Intraperitoneal injection of polyethylene glycol, which decreased blood volume without altering osmolality, also increased plasma AVP but this response followed an exponential pattern and did not become significant until volume had decreased by 8% or more.' }],
  // Volumen circulante efectivo → Sed
  64: [{ pmid: '14739394', frase: 'Thirst is important for maintaining body fluid homeostasis and may arise from deficits in either intracellular or extracellular fluid volume.' }],
  // Agua corporal → Reabsorción de agua (escape)
  75: [
    { pmid: '9109429', frase: 'The results suggest that escape from vasopressin-induced antidiuresis is attributable, at least in part, to a vasopressin-independent decrease in aquaporin-2 water channel expression in the renal collecting duct.' },
    { pmid: '10026831', frase: 'Similar mechanisms likely contribute to the phenomenon of escape from antidiuresis seen clinically in patients with SIADH as well.' },
  ],
  // Volumen circulante efectivo → Renina
  69: [{ pmid: '20360309', frase: 'Reductions in extracellular fluid volume through four major mechanisms: […] reductions in macula densa salt transport; […] ultimately increase circulating and interstitial renin levels' }],
  // Volumen circulante efectivo → Simpático
  77: [{ pmid: '22557974', frase: 'During even mild LBNP, both arterial and cardiopulmonary baroreceptors are unloaded, resulting in activation of the sympathetic nervous system to increase HR and vasomotor tone.' }],
  // Volumen circulante efectivo → Perfusión renal
  76: [
    { pmid: '2221095', frase: 'higher levels of LBNP caused renal vasoconstriction probably mediated in part by increased renal sympathetic nerve activity and in part by ANG II.' },
    { pmid: '2750938', frase: 'renal vasoconstriction occurs with additional unloading of arterial baroreceptors.' },
  ],
};
