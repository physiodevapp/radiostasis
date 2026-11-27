/**
 * Enlaces internos de las fichas y de «Qué mirar» del tema de insuficiencia
 * cardíaca (fase IC5): palabras completas o frases concretas que abren la ficha
 * de cada nodo. Se buscan de la más larga a la más corta. Quedan fuera términos
 * demasiado genéricos («volumen», «presión» a secas).
 */
export const terminos: Record<string, string[]> = {
  // Causas
  danoMiocardio: ['daño del miocardio', 'miocardiopatía dilatada', 'infarto'],
  hipertensionCronica: ['hipertensión mantenida', 'hipertensión'],
  estenosisAortica: ['estenosis aórtica', 'válvula estrecha', 'estenosis'],
  fibrilacionAuricular: ['fibrilación auricular', 'fibrilación', 'taquimiocardiopatía'],
  sal: ['ingesta de sal', 'sal alta', 'sal muy baja'],
  edad: ['persona mayor'],
  caidaFiltracion: ['enfermedad renal', 'riñón enfermo', 'síndrome cardiorrenal'],
  // La bomba
  contractilidad: ['contractilidad'],
  fc: ['frecuencia cardíaca', 'frecuencia alta'],
  precarga: ['Frank-Starling', 'precarga'],
  poscarga: ['poscarga'],
  rigidezVentricular: ['ventrículo rígido', 'rigidez del ventrículo', 'función diastólica'],
  remodelado: ['remodelado', 'fibrosis'],
  // Neurohormonas
  peptidos: ['péptidos natriuréticos', 'péptidos'],
  simpatico: ['simpático'],
  renina: ['sistema renina-angiotensina-aldosterona', 'renina'],
  angII: ['angiotensina II'],
  aldo: ['aldosterona'],
  mineralo: ['actividad mineralocorticoide', 'receptor de la aldosterona'],
  adh: ['ADH no osmótica', 'hormona antidiurética', 'vasopresina', 'ADH'],
  sed: ['sed'],
  osmP: ['osmolaridad', 'tonicidad'],
  // Riñón y agua
  vce: ['volumen circulante efectivo', 'arterias poco llenas'],
  perfRenal: ['perfusión renal'],
  tfg: ['filtración glomerular', 'filtración', 'TFG'],
  reabNa: ['reabsorción de sodio'],
  reabAgua: ['reabsorción de agua'],
  diuresis: ['diuresis'],
  // Salidas
  agua: ['agua corporal', 'agua del cuerpo'],
  sodio: ['sodio del cuerpo', 'sodio corporal'],
  vec: ['volumen extracelular', 'edemas', 'edema'],
  gc: ['gasto cardíaco', 'bajo gasto', 'gasto bajo', 'gasto'],
  // T52 de la revisión de la IC5: «perfil hemodinámico» abre la ficha del perfil (`vista.textos.fichaIndicador`).
  presionLlenado: ['presión de llenado', 'congestión'],
  presionVenosa: ['presión venosa', 'congestión de las venas', 'congestión sistémica', 'yugular'],
  rvp: ['resistencia vascular', 'resistencia'],
  pam: ['presión arterial'],
  // Analítica
  ntprobnp: ['NT-proBNP'],
  fevi: ['fracción de eyección', 'FE conservada', 'FE reducida', 'FEVI'],
  natremia: ['natremia', 'hiponatremia'],
  creatinina: ['creatinina'],
  potasio: ['potasio'],
  sodioU: ['sodio urinario', 'sodio en la orina'],
};
