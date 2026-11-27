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
 * que el modelo no da y sin atribuir al modelo lo que no hace. Revisados por
 * Fable 5.2 (docs/insuficiencia-cardiaca/revision-ic5-fable.md), aprobada por
 * Edu el 27 nov 2026 con las opciones principales.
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
    'La presión de llenado se ve en la aurícula, que se tensa (borde ámbar), y en el pulmón, cuyos alvéolos se llenan de líquido; no en el tamaño del ventrículo. El chorro de la válvula aórtica: su largo es el gasto; su ancho, lo que abre la válvula. ' +
    'En la pantalla ancha se ven además las arterias (su calibre es la resistencia), la columna de la yugular (la presión venosa), los tobillos (los edemas) y la tira de ritmo. Con fibrilación auricular la aurícula tiene el borde dentado, no se contrae y el ritmo es irregular, sin onda P. Con la pausa, o si el dispositivo tiene las animaciones reducidas, todo se lee igual sin el latido.',
  notaVista: {
    titular: 'Grande no es lo mismo que congestionado.',
    texto: 'El tamaño del ventrículo es su volumen; la congestión es su presión. Un ventrículo rígido puede tener la presión alta sin ser grande (casos 5 y 6). Las flechas son cualitativas: no son cifras de la ecografía ni de un catéter.',
  },
  // P1 de la revisión de la IC5 (apartado 5): la ficha propia del perfil. La abren el plano y «perfil hemodinámico».
  fichaIndicador: {
    id: 'perfil',
    tipo: 'Indicador principal · se lee solo',
    titulo: 'Perfil hemodinámico',
    terminos: ['perfil hemodinámico'],
    apartados: [
      { titulo: 'Qué es', texto: 'Una forma de ordenar la insuficiencia cardíaca con dos preguntas. ¿Hay congestión? Húmedo o seco. ¿Llega bastante sangre a los tejidos? Caliente o frío. Salen cuatro perfiles.' },
      { titulo: 'Cómo se lee aquí', texto: 'El punto va a la derecha cuando sube la presión de llenado y hacia abajo cuando cae el gasto. «Húmedo» empieza donde la presión de llenado pasa a «↑»; «frío», donde el gasto pasa a «↓». En la franja rayada el punto está junto a un corte y la etiqueta añade «cerca de…». Las letras M y D marcan dónde estaba el punto, con las mismas causas, en minutos y en días.' },
      { titulo: 'En la clínica', texto: 'No se mide con un catéter: se estima explorando al paciente, buscando signos de congestión y de poca perfusión.' },
    ],
    tituloEnlaces: 'Se lee con',
    enlaces: [
      { id: 'presionLlenado', explicacion: 'Congestión: el eje horizontal (húmedo o seco)' },
      { id: 'gc', explicacion: 'Perfusión: el eje vertical (caliente o frío)' },
    ],
    aviso: 'Límite del simulador: el corte de «frío» es la flecha «↓» del gasto. En la FE conservada (casos 5 y 6) el gasto baja poco y el punto cae en «frío» por poco; en la clínica, en reposo, suele ser «húmedo y caliente». Un perfil «caliente» tampoco es un corazón sano: mira el caso 4.',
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
  { propiedad: 'Largo del chorro', nodo: 'gc', texto: 'gasto cardíaco' },
  { propiedad: 'Calibre de las arterias', nodo: 'rvp', texto: 'resistencia' },
  { propiedad: 'Columna de la yugular', nodo: 'presionVenosa', texto: 'presión venosa' },
  { propiedad: 'Edema de los tobillos', nodo: 'vec', texto: 'vol. extracelular' },
  { propiedad: 'Ritmo', nodo: 'fc', texto: 'frecuencia cardíaca' },
];

/** «Qué mirar en este caso», por id de caso (provisionales, ver arriba). */
export const queMirar: Record<number, string> = {
  1: 'Mira el ventrículo: la banda ámbar es estrecha (FEVI ↓↓) y cae el gasto. Lo que no sale se queda dentro: la aurícula se tensa y el pulmón empieza a mojarse. El perfil sale húmedo y frío. La presión arterial media no baja: las arterias se cierran (resistencia ↑). El volumen extracelular aún no ha cambiado: la congestión llega sin ganar líquido. Cambia a «Días».',
  2: 'Las mismas causas que el caso 1, días después. El riñón recibe menos sangre y retiene: renina y aldosterona ↑↑, sodio urinario ↓, diuresis ↓. El volumen extracelular sube y el ventrículo se llena más (precarga ↑↑), pero se vacía igual de poco: el gasto apenas se recupera. Lo retenido se queda en la aurícula y el pulmón, y la natremia empieza a bajar. Mira la estela del perfil: de minutos (M) a días el punto se va a la derecha, no hacia arriba.',
  3: 'El estado estable del mismo daño. Las hormonas, mantenidas, remodelan el ventrículo: la trama de fibrosis llena la pared, se dilata aún más y se contrae peor. No equilibra: el agua y el sodio llegan al tope del simulador y la diuresis sigue baja. Es la insuficiencia descompensada: edemas marcados, yugular alta, natremia baja por dilución y creatinina alta. Compara con el caso 4.',
  4: 'Con menos daño, algo más de volumen basta: el gasto vuelve casi a lo normal y las neurohormonas quedan casi en reposo. El perfil sale húmedo y caliente: la presión de llenado y el NT-proBNP siguen altos (↑). Compensada no es curada.',
  5: 'La pared es gruesa y el ventrículo no es mayor de lo normal: se vacía bien (FEVI =), pero para llenarse necesita más presión. La aurícula está tensa y el pulmón, mojado. NT-proBNP ↑↑ con la FEVI normal: es la insuficiencia con FE conservada. El gasto baja poco, pero el perfil sale frío: en la clínica suele ser «húmedo y caliente». Cambia a «Días»: la presión arterial ya está alta y aún no hay rigidez ni congestión; tarda años. Compara con el caso 3: congestión parecida, ventrículo muy distinto.',
  6: 'La edad añade rigidez a la de la hipertensión: con menos hipertensión que en el caso 5, casi la misma congestión (presión de llenado ↑↑). Pared gruesa, ventrículo de tamaño normal y FEVI normal. El perfil sale frío por poco, como en el caso 5.',
  7: 'La válvula aórtica está estrecha: el chorro es estrecho, pero casi igual de largo (gasto =). La pared se engrosa como en la hipertensión, pero las arterias tienen calibre normal y la presión arterial no sube: el obstáculo está antes de ellas. La presión de llenado y el NT-proBNP están muy altos y la FEVI baja algo. Compara con el caso 5.',
  8: 'En minutos, un corazón sano con fibrilación. La aurícula tiene el borde dentado y no se contrae; la tira de ritmo es irregular y sin onda P. El ventrículo se llena algo menos, la presión de llenado sube y el gasto apenas baja: el perfil sale húmedo y caliente, cerca de frío. Compara con el caso 9.',
  9: 'La misma fibrilación del caso 8 en un ventrículo rígido (edad e hipertensión). Ese ventrículo ya necesita mucha presión para llenarse (es el caso 6) y depende más de la aurícula. La fibrilación se suma: la presión de llenado pasa de «↑» en el caso 8 a «↑↑» aquí, el pulmón se moja mucho más y el gasto baja. Mantenida, además, baja algo la FEVI, como en el caso 10. Solo en «Estado estable»: la rigidez tarda años y en «Minutos» y «Días» este caso es igual que el 8.',
  10: 'La fibrilación mantenida, en estado estable: la frecuencia alta durante semanas baja la contractilidad y la FEVI (taquimiocardiopatía). La presión de llenado sube y el NT-proBNP también. El modelo no ve la dilatación de esta miocardiopatía: el tamaño del ventrículo casi no cambia. El gasto se queda en «=»: húmedo y caliente.',
  11: 'La insuficiencia compensada del caso 4 con la sal alta. Mira el sodio urinario: ↑↑, como en el control (caso 13). La sal acaba saliendo, pero solo cuando el cuerpo ha acumulado mucho sodio: llega al tope del simulador. Ese volumen llena mucho el ventrículo y sube la presión de llenado y la venosa: edemas marcados. El gasto se mantiene: húmedo y caliente. Compara con el caso 13.',
  12: 'El riñón enfermo se suma al daño del corazón: la presión de llenado pasa de «↑» (caso 4) a «↑↑». La creatinina y el potasio suben, sobre todo por el riñón: son casi los del caso 14. El NT-proBNP sube por el corazón y por el riñón. Compara con los casos 4 y 14.',
  13: 'Control: la sal alta en un corazón sano. Sube algo el volumen, el ventrículo se llena un poco más y el gasto sube: las arterias se llenan y el riñón excreta la sal (sodio urinario ↑↑). La renina y la aldosterona bajan. El sodio del cuerpo sube poco y la presión de llenado casi no cambia: seco y caliente.',
  14: 'Control: la enfermedad renal sola. La TFG baja mucho y la creatinina y el potasio suben. El NT-proBNP sube aunque el corazón esté bien: se elimina por el riñón. Antes de leerlo, mira la creatinina.',
  15: 'Control: la edad sola. El ventrículo es algo más rígido, pero la presión de llenado se queda en «=», cerca de húmedo. La edad sola no da insuficiencia cardíaca.',
};

export const notaRetencion = '';
export const casosConRetencion: number[] = [];
