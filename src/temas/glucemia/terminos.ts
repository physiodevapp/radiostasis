/**
 * Enlaces internos de las fichas y de «Qué mirar» del tema de glucemia (fase
 * G5): palabras completas o frases concretas que abren la ficha de cada nodo.
 * Se buscan de la más larga a la más corta. Quedan fuera términos demasiado
 * genéricos: «glucosa» o «insulina» a secas en frases que hablan de otra cosa
 * («insulina» sí: es el nodo de la insulina en la sangre).
 */
export const terminos: Record<string, string[]> = {
  // Causas
  deficitInsulina: ['déficit de insulina', 'células β', 'célula β'],
  resistenciaInsulina: ['resistencia a la insulina', 'resistencia'],
  comida: ['comida rica en hidratos'],
  ayuno: ['ayuno'],
  estresAgudo: ['estrés agudo', 'infección'],
  corticoides: ['corticoides', 'diabetes esteroidea'],
  caidaFiltracion: ['enfermedad renal', 'riñón enfermo'],
  // Mecanismos
  secrecionInsulina: ['secreción de insulina'],
  insulina: ['insulina'],
  glucagon: ['glucagón'],
  simpatico: ['adrenalina'],
  glucocorticoide: ['cortisol'],
  glucogeno: ['glucógeno'],
  glucogenolisis: ['glucogenólisis'],
  gluconeogenesis: ['gluconeogénesis'],
  phg: ['producción hepática'],
  captacionMuscular: ['captación muscular', 'GLUT4'],
  lipolisis: ['lipólisis', 'ácidos grasos'],
  cetogenesis: ['cetogénesis'],
  tfg: ['filtración', 'TFG'],
  diuresis: ['diuresis osmótica', 'poliuria', 'diuresis'],
  osmP: ['osmolaridad'],
  sed: ['sed', 'polidipsia'],
  // Salidas
  glucemia: ['glucemia'],
  cetonas: ['cuerpos cetónicos', 'cetonas', 'cetosis', 'cetoacidosis'],
  lactato: ['lactato'],
  glucosuria: ['glucosa en la orina', 'glucosuria'],
  // Analítica
  hba1c: ['HbA1c'],
  peptidoC: ['péptido C'],
  bicarbonato: ['bicarbonato'],
  potasio: ['potasio'],
  natremia: ['natremia'],
  creatinina: ['creatinina'],
};
