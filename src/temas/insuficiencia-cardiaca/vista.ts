/**
 * Datos de presentación del tema de insuficiencia cardíaca (fase IC5): textos
 * de la interfaz, nombres cortos, grupos de mecanismos, salidas, lo que muestra
 * la vista y «Qué mirar en este caso». Sin lógica ni DOM. El dibujo lo programa
 * src/app/corazon/ con la tabla de docs/insuficiencia-cardiaca/vista-ic4.md.
 *
 * TEXTOS PROVISIONALES (Opus 5.5, 27 nov 2026), redactados a partir de lo que
 * muestra el modelo calibrado (IC3c), de las notas de los casos y de los
 * errores frecuentes IC-E1–E14 de la propuesta, con las reglas de redacción de
 * la natremia (docs/natremia/revision-d9-fable.md): frases cortas, sin cifras
 * que el modelo no da y sin atribuir al modelo lo que no hace. Para revisarlos
 * con Fable 5.2 (docs/insuficiencia-cardiaca/revision-fichas.md).
 */
import type { TextosTema, VistaCentralTema } from '../tema';
import { panelAnalitica } from './index';

export const fuentes = 'Basado en artículos científicos indexados en PubMed.';

export const textos: TextosTema = {
  subtitulo: 'Simulador de la insuficiencia cardíaca: la bomba, la congestión y el riñón · modelo cualitativo',
  simuladorIA: 'un simulador docente y cualitativo de la insuficiencia cardíaca: la bomba, la congestión, el riñón y las neurohormonas',
  dondeMirar: 'el perfil hemodinámico, los mecanismos y la analítica',
  tituloIndicador: 'Perfil hemodinámico',
  tituloSalidas: 'Bomba y congestión',
  salidasEnFrase: 'bomba y congestión',
  sonido: 'Sonido: sintonía al girar los mandos',
  comoEmpezar:
    'Elige un caso en la cabecera o gira un mando de causa. Después cambia la escala de tiempo. «Minutos» enseña la primera respuesta: el simpático sostiene la presión. «Días», lo que retiene el riñón. «Estado estable», el remodelado del ventrículo. Mira dónde cae el punto en el perfil hemodinámico: húmedo o seco, caliente o frío.',
  comoLeer:
    'El ventrículo izquierdo, en corte. Línea continua: lo lleno que está al empezar el latido (precarga). Línea ámbar discontinua: hasta dónde se vacía (FEVI); la banda entre las dos es lo que sale en cada latido. Punteada: el tamaño normal. La pared se engrosa con la rigidez, y la trama clara es la fibrosis del remodelado. ' +
    'La presión de llenado se ve en la aurícula, que se tensa (borde ámbar), y en el pulmón, cuyos alvéolos se llenan de líquido; no en el tamaño del ventrículo. El chorro de la válvula aórtica es el gasto. ' +
    'En la pantalla ancha se ven además las arterias (su calibre es la resistencia), la columna de la yugular (la presión venosa), los tobillos (los edemas) y la tira de ritmo. Con fibrilación auricular la aurícula tiene el borde dentado, no se contrae y el ritmo es irregular, sin onda P. Con la pausa, o con la animación reducida del sistema, todo esto se lee igual sin el latido.',
  notaVista: {
    titular: 'Grande no es lo mismo que congestionado.',
    texto: 'El tamaño del ventrículo es su volumen; la congestión es su presión. Un ventrículo rígido puede tener la presión alta sin ser grande (casos 5 y 6). Las flechas son cualitativas: no son cifras de la ecografía ni de un catéter.',
  },
  fichaEstudio: {
    titulo: 'Perfil hemodinámico',
    valores: [['Presión de llenado', 'presionLlenado'], ['Gasto cardíaco', 'gc']],
    salidas: 'Bomba y congestión',
    preguntas: [
      '¿El problema es que el ventrículo no se vacía, que no se llena o los dos? ¿Qué lo delata en la FEVI y en el tamaño del ventrículo?',
      '¿En qué cuadrante del perfil está el paciente? ¿Qué signos de congestión y de bajo gasto buscarías en la exploración?',
      '¿Qué vigilarías en la consulta de fisioterapia (disnea, edemas, peso, tolerancia al esfuerzo) y cuándo avisarías al médico?',
    ],
  },
};

/** Dibujo central: el corazón (vista-ic4.md). */
export const central: VistaCentralTema = { tipo: 'corazon' };

/** Nombre corto en la placa del mando o dentro de la ventana. */
export const nombreCorto: Record<string, string> = {
  danoMiocardio: 'Daño del mio­cardio',
  hipertensionCronica: 'Hiper­tensión mantenida',
  estenosisAortica: 'Estenosis aórtica',
  fibrilacionAuricular: 'Fibri­lación auricular',
  sal: 'Ingesta de sal',
  edad: 'Edad',
  caidaFiltracion: 'Enfer­medad renal',

  contractilidad: 'Contrac­tilidad',
  fc: 'Frecuencia cardíaca',
  precarga: 'Precarga',
  poscarga: 'Poscarga',
  rigidezVentricular: 'Rigidez del ventrículo',
  remodelado: 'Remo­delado',
  peptidos: 'Péptidos natriuréticos',
  simpatico: 'Simpático',
  renina: 'Renina',
  angII: 'Angiotensina II',
  aldo: 'Aldosterona',
  mineralo: 'Act. mineralocort.',
  adh: 'ADH',
  sed: 'Sed',
  osmP: 'Osm. efectiva',
  vce: 'Vol. circulante ef.',
  perfRenal: 'Perfusión renal',
  tfg: 'TFG',
  reabNa: 'Reabs. Na',
  reabAgua: 'Reabs. agua',
  diuresis: 'Diuresis',

  agua: 'Agua corporal total',
  sodio: 'Sodio corporal',
  vec: 'Volumen extracelular',
  gc: 'Gasto cardíaco',
  presionLlenado: 'Presión de llenado',
  presionVenosa: 'Presión venosa',
  rvp: 'Resistencia periférica',
  pas: 'Sistólica',
  pad: 'Diastólica',
  pam: 'Presión arterial media',

  ntprobnp: 'NT-proBNP',
  fevi: 'FEVI',
  natremia: 'Natremia',
  creatinina: 'Creatinina',
  potasio: 'Potasio',
  sodioU: 'Sodio urinario',
};

/** Nombre en el panel de analítica, si difiere del corto. */
export const nombreAnalitica: Record<string, string> = {};

/** Sin tratamientos todavía (IC6). */
export const farmacosVista: Record<string, { pastilla: string; insignia: string }> = {};
export const ordenFarmacos: string[] = [];

/** Orden de las 7 causas en la rejilla de 3: el corazón, la válvula y el ritmo; después, lo que lo agrava. */
export const ordenCausas = [
  'danoMiocardio', 'hipertensionCronica', 'estenosisAortica',
  'fibrilacionAuricular', 'sal', 'edad',
  'caidaFiltracion',
];

/** Los 21 mecanismos en tres grupos (diseño de la IC4). */
export const gruposMecanismos: { nombre: string; nodos: string[] }[] = [
  { nombre: 'La bomba', nodos: ['contractilidad', 'fc', 'precarga', 'poscarga', 'rigidezVentricular', 'remodelado'] },
  { nombre: 'Neurohormonas', nodos: ['simpatico', 'renina', 'angII', 'aldo', 'mineralo', 'adh', 'peptidos'] },
  { nombre: 'Riñón y agua', nodos: ['vce', 'perfRenal', 'tfg', 'reabNa', 'reabAgua', 'diuresis', 'sed', 'osmP'] },
];

/**
 * Salidas en ventanas anchas junto al perfil: la bomba, la congestión y los
 * volúmenes (el agua y el sodio, para ver el tope de los casos 3 y 11).
 */
export const determinantes = ['gc', 'presionLlenado', 'presionVenosa', 'pam', 'rvp', 'vec', 'agua', 'sodio'];

/** Sin retos todavía (IC8). */
export const evitaEnPista: string[] = [];
export const gruposClavesReto: string[][] = [
  panelAnalitica,
  [...determinantes, ...gruposMecanismos.flatMap((g) => g.nodos).filter((id) => !panelAnalitica.includes(id))],
];

/** «Qué muestra la vista»: lo que muestra el dibujo y el nodo que lo mueve. */
export const propiedades: { propiedad: string; nodo: string; texto: string }[] = [
  { propiedad: 'Tamaño del ventrículo', nodo: 'precarga', texto: 'precarga' },
  { propiedad: 'Cuánto se vacía (banda ámbar)', nodo: 'fevi', texto: 'FEVI' },
  { propiedad: 'Grosor de la pared', nodo: 'rigidezVentricular', texto: 'rigidez' },
  { propiedad: 'Trama de la pared', nodo: 'remodelado', texto: 'remodelado' },
  { propiedad: 'Aurícula y líquido en el pulmón', nodo: 'presionLlenado', texto: 'presión de llenado' },
  { propiedad: 'Chorro de la válvula', nodo: 'gc', texto: 'gasto cardíaco' },
  { propiedad: 'Calibre de las arterias', nodo: 'rvp', texto: 'resistencia' },
  { propiedad: 'Columna de la yugular', nodo: 'presionVenosa', texto: 'presión venosa' },
  { propiedad: 'Edema de los tobillos', nodo: 'vec', texto: 'vol. extracelular' },
  { propiedad: 'Ritmo', nodo: 'fc', texto: 'frecuencia cardíaca' },
];

/** «Qué mirar en este caso», por id de caso (provisionales, ver arriba). */
export const queMirar: Record<number, string> = {
  1: 'Mira el ventrículo: la banda ámbar es estrecha, se vacía poco (FEVI ↓↓) y cae el gasto. Lo que no sale se queda dentro: la aurícula se tensa y el pulmón empieza a mojarse. El perfil sale húmedo y frío. La presión arterial no baja: las arterias se cierran (resistencia ↑). Todavía no ha cambiado el volumen extracelular: la congestión llega sin ganar líquido. Cambia a «Días».',
  2: 'Las mismas causas que el caso 1, días después. El riñón recibe menos sangre y retiene: renina y aldosterona ↑↑, sodio urinario ↓, diuresis ↓. El volumen extracelular sube y el ventrículo se llena más (precarga ↑↑), pero se vacía igual de poco: el gasto apenas se recupera. Lo retenido se queda en la aurícula y el pulmón, y la natremia empieza a bajar. Mira la estela del perfil: de minutos a días el punto se va a la derecha, no hacia arriba.',
  3: 'El estado estable del mismo daño. Las hormonas, mantenidas, remodelan el ventrículo: la trama de fibrosis llena la pared, se dilata aún más y se contrae peor. El agua y el sodio llegan al tope del simulador: no equilibra, es la insuficiencia descompensada. Edemas a tope, yugular alta, natremia baja por dilución y creatinina alta. Compara con el caso 4.',
  4: 'Con menos daño, algo más de volumen basta: el gasto vuelve casi a lo normal y las neurohormonas quedan casi en reposo. El perfil sale húmedo y caliente: la presión de llenado y el NT-proBNP siguen algo altos. Compensada no es curada.',
  5: 'La pared es gruesa y el ventrículo no es mayor de lo normal: se vacía bien (FEVI =), pero para llenarse necesita más presión. La aurícula está tensa y el pulmón, mojado. NT-proBNP ↑↑ con la FEVI normal: es la insuficiencia con FE conservada. La presión arterial está alta y las arterias, estrechas. Compara con el caso 3: congestión parecida, ventrículo muy distinto.',
  6: 'La edad añade rigidez a la de la hipertensión. Como en el caso 5: pared gruesa, ventrículo de tamaño normal, FEVI normal y la presión de llenado alta. El gasto baja poco: el perfil sale frío por poco. Es la forma más frecuente en mayores.',
  7: 'La válvula aórtica está estrecha y el chorro es fino. La pared se engrosa como en la hipertensión, pero las arterias tienen calibre normal y la presión arterial no sube: el obstáculo está antes de ellas. Compara con el caso 5. La presión de llenado y el NT-proBNP están muy altos.',
  8: 'En minutos, un corazón sano con fibrilación. La aurícula tiene el borde dentado y no se contrae; la tira de ritmo es irregular y sin onda P. El ventrículo se llena algo menos, la presión de llenado sube y el gasto apenas baja: el perfil sale húmedo y caliente, cerca de frío. Compara con el caso 9.',
  9: 'La misma fibrilación en un ventrículo rígido (edad e hipertensión). Ese ventrículo necesita la contracción de la aurícula y una diástole larga para llenarse. Sin ellas, la presión de llenado se dispara (↑↑), el pulmón se moja mucho más que en el caso 8 y el gasto cae. Una fibrilación puede descompensar a quien estaba estable.',
  10: 'La fibrilación mantenida, en estado estable: la frecuencia alta durante semanas baja la contractilidad y la FEVI (taquimiocardiopatía). La presión de llenado sube y el NT-proBNP también. El modelo no ve la dilatación de esta miocardiopatía: el tamaño del ventrículo casi no cambia.',
  11: 'La insuficiencia compensada del caso 4 con la sal alta. El corazón no la excreta: se queda como volumen, el ventrículo se llena mucho y suben la presión de llenado y la venosa. Edemas a tope y sodio en el tope del simulador. El gasto se mantiene: el perfil sale húmedo y caliente. Es una causa frecuente de ingreso. Compara con el caso 13.',
  12: 'El riñón enfermo se suma al daño del corazón: retiene más sodio y agua, y la congestión de las venas lo empeora. La creatinina sube mucho, también el potasio. El NT-proBNP sube por el corazón y por el riñón. Compara con el caso 14.',
  13: 'Control: la sal alta en un corazón sano. Sube algo el volumen, el ventrículo se llena un poco más y el gasto sube: las arterias se llenan y el riñón excreta la sal (sodio urinario ↑↑). La renina y la aldosterona bajan. La presión de llenado casi no cambia: el perfil sale seco y caliente.',
  14: 'Control: la enfermedad renal sola. La TFG baja mucho y la creatinina y el potasio suben. El NT-proBNP sube aunque el corazón esté bien: se elimina por el riñón. Antes de leerlo, mira la creatinina.',
  15: 'Control: la edad sola. El ventrículo es algo más rígido, pero la presión de llenado se queda en «=», cerca de húmedo. La edad sola no da insuficiencia cardíaca.',
};

export const notaRetencion = '';
export const casosConRetencion: number[] = [];
