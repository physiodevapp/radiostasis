/**
 * Enlaces internos de las fichas y de «Qué mirar» del tema de natremia (fase
 * N5): palabras completas o frases concretas que abren la ficha de cada nodo.
 * Se buscan de la más larga a la más corta. Quedan fuera términos demasiado
 * genéricos: «agua», «sodio» o «volumen» a secas.
 */
export const terminos: Record<string, string[]> = {
  // Causas
  accesoAgua: ['acceso al agua', 'falta de agua', 'deshidratación'],
  polidipsia: ['polidipsia primaria', 'polidipsia'],
  sal: ['ingesta de sal', 'dieta alta en sal', 'dieta baja en sal'],
  adhAutonoma: ['SIADH', 'diabetes insípida central'],
  diNefrogenica: ['diabetes insípida nefrogénica'],
  perdidasDigestivas: ['pérdidas digestivas', 'vómitos o diarrea', 'vómitos', 'diarrea'],
  icCirrosis: ['insuficiencia cardíaca', 'cirrosis'],
  suprarrenal: ['insuficiencia suprarrenal', 'enfermedad de Addison'],
  hiperglucemia: ['hiperglucemia', 'glucosa alta', 'diabetes descompensada'],
  edad: ['persona mayor'],
  dietaSolutos: ['dieta pobre en solutos', 'pocos solutos'],
  // Mecanismos
  osmP: ['osmolaridad plasmática efectiva', 'osmolaridad plasmática', 'osmolaridad del plasma', 'tonicidad', 'osmolaridad'],
  adh: ['hormona antidiurética', 'vasopresina', 'ADH'],
  sed: ['sed'],
  reabAgua: ['reabsorción de agua', 'acuaporinas'],
  diuresis: ['diuresis'],
  vce: ['volumen circulante efectivo', 'volumen circulante'],
  renina: ['sistema renina-angiotensina-aldosterona', 'renina'],
  angII: ['angiotensina II'],
  aldo: ['aldosterona'],
  mineralo: ['receptor de la aldosterona', 'actividad mineralocorticoide'],
  simpatico: ['simpático'],
  perfRenal: ['perfusión renal'],
  tfg: ['filtración glomerular', 'TFG'],
  reabNa: ['reabsorción de sodio'],
  osmolitos: ['osmolitos'],
  // Salidas
  agua: ['agua corporal total', 'agua del cuerpo', 'agua corporal'],
  sodio: ['sodio corporal', 'sodio del cuerpo'],
  vec: ['volumen extracelular', 'extracelular'],
  natremia: ['natremia', 'hiponatremia', 'hipernatremia'],
  volCerebro: ['células del cerebro', 'célula del cerebro'],
  // Analítica
  osmU: ['osmolaridad urinaria', 'concentración de la orina'],
  sodioU: ['sodio urinario', 'sodio en la orina'],
  potasio: ['potasio'],
  creatinina: ['creatinina'],
};
