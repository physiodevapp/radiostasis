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
 *
 * Fase IC6c: los tratamientos (pestaña «Tratamientos»), «Horas» y los «Qué
 * mirar» de los casos 16–40, provisionales (Opus 5.5, 27 nov 2026) para la
 * revisión de Fable 5.2, con las reglas de redacción de J23 («frena el
 * remodelado que sigue al daño», «devuelve parte de la contractilidad
 * perdida»; nunca «bloquea el daño»).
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
    'Elige un caso en la cabecera o gira un mando de causa. Después cambia la escala de tiempo. «Minutos» enseña la primera respuesta: el simpático sostiene la presión. «Días», lo que retiene el riñón. «Estado estable», el remodelado del ventrículo. «Horas», las primeras horas de una descompensación en urgencias, con los tratamientos de la pestaña «Tratamientos». Mira dónde cae el punto en el perfil hemodinámico: húmedo o seco, caliente o frío.',
  comoLeer:
    'El ventrículo y la aurícula izquierdos, dibujados sobre el corte. En el ventrículo, línea continua: lo lleno que está al empezar el latido (precarga). Línea ámbar discontinua: hasta dónde se vacía (FEVI); la banda entre las dos es lo que sale en cada latido. Punteada: el tamaño normal. La pared se engrosa con la rigidez, y la trama clara es la fibrosis del remodelado. ' +
    'La presión de llenado se ve en la aurícula, que crece y se tensa (borde ámbar), y en el pulmón, cuyos alvéolos se llenan de líquido; no en el tamaño del ventrículo. En la aurícula, el tamaño y el grosor del borde dicen lo mismo, la presión: el modelo no mide su tamaño ni su pared. La oleada ámbar que sale por la válvula aórtica y recorre la aorta: su largo es el gasto, lo que sale por minuto y no en un latido; su ancho, lo que abre la válvula. ' +
    // Rediseño gráfico (R15 y R19 de docs/rediseno/revision-rotulos-fable.md): sin segunda franja; el fondo no cambia con el modelo.
    'Alrededor del corazón, cada pieza es una medida: el corte de una arteria (su luz es la resistencia; el halo, la presión), la columna de la yugular (la presión venosa), los tobillos (los edemas) y la tira de ritmo (la frecuencia). En la pantalla ancha, una vena sube de la pierna a la cava inferior. Su calibre es el simpático, que la cierra un poco; no es la sangre que vuelve al corazón ni la presión venosa, que se lee en la yugular. Las líneas punteadas marcan lo normal. El resto del corazón, los pulmones y los grandes vasos son el fondo: no cambian con el modelo. Tampoco es un dato la válvula mitral, entre la aurícula y el ventrículo: se abre cuando el ventrículo se llena y se cierra cuando se vacía, en todos los casos. Con fibrilación auricular la aurícula tiene el borde dentado, tiembla en vez de contraerse y el ritmo es irregular, sin onda P. Con la pausa, o si el dispositivo tiene las animaciones reducidas, el dibujo se queda al empezar a vaciarse (la mitral cerrada, la oleada junto a la válvula aórtica) y todo se lee igual.',
  notaVista: {
    titular: 'Grande no es lo mismo que congestionado.',
    texto: 'El tamaño del ventrículo es su volumen; la congestión es su presión. Un ventrículo rígido puede tener la presión alta sin ser grande (casos 5 y 6). Las flechas son cualitativas: no son cifras de la ecografía ni de un catéter.',
  },
  // P1 de la revisión de la IC5 (apartado 5): la ficha propia del perfil. La abren el plano y «perfil hemodinámico».
  // Fase IC6c: tratamientos y escala «Horas» (J1: la partida por defecto es la descompensación reciente).
  // TEXTOS PROVISIONALES (Opus 5.5, 27 nov 2026), para la revisión de Fable 5.2.
  farmacos: { pestana: 'Tratamientos', grupoCasos: 'Tratamientos', rotuloNota: 'El tratamiento.', tipo: 'Tratamiento', quitar: 'Quitar tratamiento' },
  horas: {
    nota: {
      aguda: 'Las primeras horas en urgencias: los tratamientos empiezan ahora; sin tratamiento, la descompensación sigue su curso. La fibrilación, aquí, es la que empieza',
      cronica: 'Las primeras horas en urgencias: los tratamientos empiezan ahora; sin tratamiento no cambia nada. La fibrilación, aquí, es la que empieza',
    },
    partida: {
      titulo: 'Partida',
      aguda: 'Descompensación reciente (días)',
      cronica: 'Estado estable',
      ayuda: 'De dónde parte el paciente: la descompensación reciente es la de «Días» (el riñón está reteniendo); el estado estable, la del remodelado hecho. Lo lento, el remodelado, no cambia en horas',
    },
    soloHoras: 'solo en Horas',
    soloHorasFuera: 'El asa y la nitroglicerina intravenosas solo actúan en «Horas»: se ponen unas horas en la descompensación. En esta escala no hacen nada.',
    porDefecto: 'aguda',
    notaTope: {
      titulo: 'Desde el tope no se ve',
      texto: 'La partida está en el tope de la escala: el simulador no distingue cuánto líquido sobra, y aquí ni el diurético ni la nitroglicerina se ven. Prueba con la descompensación reciente.',
      nodos: ['sodio', 'vec'],
    },
  },
  fichaIndicador: {
    id: 'perfil',
    tipo: 'Indicador principal · se lee solo',
    titulo: 'Perfil hemodinámico',
    terminos: ['perfil hemodinámico'],
    apartados: [
      { titulo: 'Qué es', texto: 'Una forma de ordenar la insuficiencia cardíaca con dos preguntas. ¿Hay congestión? Húmedo o seco. ¿Llega bastante sangre a los tejidos? Caliente o frío. Salen cuatro perfiles.' },
      { titulo: 'Cómo se lee aquí', texto: 'El punto va a la derecha cuando sube la presión de llenado y hacia abajo cuando cae el gasto. «Húmedo» empieza donde la presión de llenado pasa a «↑»; «frío», donde el gasto pasa a «↓». En la franja rayada el punto está junto a un corte y la etiqueta añade «cerca de…». La cruz «+» es lo normal; el punto lleno, el perfil en la escala elegida. Las letras marcan dónde estaba el punto antes, con las mismas causas: «M» en minutos y «D» en días. Si dos marcas coinciden, se funden en una: «M·D» quiere decir que en minutos y en días el punto estaba en el mismo sitio. La leyenda de debajo del plano nombra las marcas que hay en cada momento.' },
      // IC9: la cruz, el punto lleno, «M·D» y la leyenda (texto revisado por Fable 5.2 en la IC9b, P1–P4).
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

  // Fase IC6c: tratamientos.
  arni: 'ARNI',
  ieca: 'IECA',
  ara2: 'ARA-II',
  betabloqueante: 'Beta\u00ADblo\u00ADqueante',
  espironolactona: 'Antag. mineralo\u00ADcorticoides',
  isglt2: 'iSGLT2',
  diureticoAsa: 'Diurético de asa',
  tiazida: 'Tiazida',
  asaIntravenosa: 'Asa intra\u00ADvenosa',
  nitroglicerina: 'Nitro\u00ADglicerina IV',

  // Fase IC7c: ejercicio.
  sesionAerobica: 'Aeróbica',
  entrenoAerobico: 'Aeróbico',
  musculo: 'Músculo periférico',
  capacidad: 'Capacidad funcional',
};

/** Nombre en el panel de analítica, si difiere del corto. */
export const nombreAnalitica: Record<string, string> = {};

/**
 * Fase IC6c: pastilla («dónde actúa») e insignia de cada tratamiento. Los dos
 * intravenosos, «solo en Horas» (la pone la interfaz: todas sus relaciones
 * acaban en «horas»).
 */
export const farmacosVista: Record<string, { pastilla: string; insignia: string }> = {
  arni: { pastilla: 'AT1 · NEP', insignia: 'ARNI' },
  ieca: { pastilla: 'ECA', insignia: 'IECA' },
  ara2: { pastilla: 'receptor AT1', insignia: 'ARA-II' },
  betabloqueante: { pastilla: 'receptor β', insignia: 'β-bloq.' },
  espironolactona: { pastilla: 'receptor MR', insignia: 'ARM' },
  isglt2: { pastilla: 'túbulo proximal', insignia: 'iSGLT2' },
  diureticoAsa: { pastilla: 'asa de Henle', insignia: 'asa' },
  tiazida: { pastilla: 'túbulo distal', insignia: 'tiazida' },
  asaIntravenosa: { pastilla: 'vena', insignia: 'asa IV' },
  nitroglicerina: { pastilla: 'vena', insignia: 'NTG IV' },
};

/**
 * Fase IC6c: los 10 tratamientos en la rejilla de 3, en el orden de la clínica:
 * los pilares (el ARNI, o el IECA o el ARA-II si no se da; betabloqueante,
 * antagonista e iSGLT2), los diuréticos y los dos intravenosos.
 */
export const ordenFarmacos = [
  'arni', 'ieca', 'ara2',
  'betabloqueante', 'espironolactona', 'isglt2',
  'diureticoAsa', 'tiazida',
  'asaIntravenosa', 'nitroglicerina',
];

/** Orden de las 7 causas en la rejilla de 3: el corazón, la válvula y el ritmo; después, lo que lo agrava. */
export const ordenCausas = [
  'danoMiocardio', 'hipertensionCronica', 'estenosisAortica',
  'fibrilacionAuricular', 'sal', 'edad',
  'caidaFiltracion',
];

/** Los 21 mecanismos en tres grupos (diseño de la IC4); desde la IC7c, el músculo (X23) en «La bomba». */
export const gruposMecanismos: { nombre: string; nodos: string[] }[] = [
  { nombre: 'La bomba', nodos: ['contractilidad', 'fc', 'precarga', 'poscarga', 'rigidezVentricular', 'remodelado', 'musculo'] },
  { nombre: 'Neurohormonas', nodos: ['simpatico', 'renina', 'angII', 'aldo', 'mineralo', 'adh', 'peptidos'] },
  { nombre: 'Riñón y agua', nodos: ['vce', 'perfRenal', 'tfg', 'reabNa', 'reabAgua', 'diuresis', 'sed', 'osmP'] },
];

/**
 * Salidas en ventanas anchas junto al perfil: la bomba, la congestión y los
 * volúmenes (el agua y el sodio, para ver el tope de los casos 3 y 11). Fase
 * IC7c (X23): el medidor de la capacidad funcional.
 */
export const determinantes = ['gc', 'presionLlenado', 'presionVenosa', 'pam', 'rvp', 'vec', 'agua', 'sodio', 'capacidad'];

/** Sin retos todavía (IC8). */
export const evitaEnPista: string[] = [];
export const gruposClavesReto: string[][] = [
  panelAnalitica,
  [...determinantes, ...gruposMecanismos.flatMap((g) => g.nodos).filter((id) => !panelAnalitica.includes(id))],
];

/** «Qué muestra la vista»: lo que muestra el dibujo y el nodo que lo mueve. */
export const propiedades: { propiedad: string; nodo: string; texto: string }[] = [
  { propiedad: 'Tamaño del ventrículo', nodo: 'precarga', texto: 'precarga' },
  { propiedad: 'Cuánto se vacía (entre las dos líneas)', nodo: 'fevi', texto: 'FEVI' },
  { propiedad: 'Grosor de la pared', nodo: 'rigidezVentricular', texto: 'rigidez' },
  { propiedad: 'Trama de la pared', nodo: 'remodelado', texto: 'remodelado' },
  { propiedad: 'Aurícula y líquido en el pulmón', nodo: 'presionLlenado', texto: 'presión de llenado' },
  { propiedad: 'Largo de la oleada', nodo: 'gc', texto: 'gasto cardíaco' },
  { propiedad: 'Calibre de las arterias', nodo: 'rvp', texto: 'resistencia' },
  // R3 de la revisión del rediseño: la presión arterial, como halo ámbar del corte de la arteria.
  { propiedad: 'Halo de la arteria', nodo: 'pam', texto: 'presión arterial media' },
  { propiedad: 'Columna de la yugular', nodo: 'presionVenosa', texto: 'presión venosa' },
  { propiedad: 'Edema de los tobillos', nodo: 'vec', texto: 'vol. extracelular' },
  { propiedad: 'Ritmo', nodo: 'fc', texto: 'frecuencia cardíaca' },
];

/** «Qué mirar en este caso», por id de caso (provisionales, ver arriba). */
export const queMirar: Record<number, string> = {
  1: 'Mira el ventrículo: la banda entre las dos líneas es estrecha (FEVI ↓↓) y cae el gasto. Lo que no sale se queda dentro: la aurícula se tensa y el pulmón empieza a mojarse. El perfil sale húmedo y frío. La presión arterial media no baja: las arterias se cierran (resistencia ↑). El volumen extracelular aún no ha cambiado: la congestión llega sin ganar líquido. Cambia a «Días».',
  2: 'Las mismas causas que el caso 1, días después. El riñón recibe menos sangre y retiene: renina y aldosterona ↑↑, sodio urinario ↓, diuresis ↓. El volumen extracelular sube y el ventrículo se llena más (precarga ↑↑), pero se vacía igual de poco: el gasto apenas se recupera. Lo retenido se queda en la aurícula y el pulmón, y la natremia empieza a bajar. Mira la estela del perfil: de minutos (M) a días el punto se va a la derecha, no hacia arriba.',
  3: 'El estado estable del mismo daño. Las hormonas, mantenidas, remodelan el ventrículo: la trama de fibrosis llena la pared, se dilata aún más y se contrae peor. No equilibra: el agua y el sodio llegan al tope del simulador y la diuresis sigue baja. Es la insuficiencia descompensada: edemas marcados, yugular alta, natremia baja por dilución y creatinina alta. Compara con el caso 4.',
  4: 'Con menos daño, algo más de volumen basta: el gasto vuelve casi a lo normal y las neurohormonas quedan casi en reposo. El perfil sale húmedo y caliente: la presión de llenado y el NT-proBNP siguen altos (↑). Compensada no es curada.',
  5: 'La pared es gruesa y el ventrículo no es mayor de lo normal: se vacía bien (FEVI =), pero para llenarse necesita más presión. La aurícula está tensa y el pulmón, mojado. NT-proBNP ↑↑ con la FEVI normal: es la insuficiencia con FE conservada. El gasto baja poco, pero el perfil sale frío: en la clínica suele ser «húmedo y caliente». Cambia a «Días»: la presión arterial ya está alta y aún no hay rigidez ni congestión; tarda años. Compara con el caso 3: congestión parecida, ventrículo muy distinto.',
  6: 'La edad añade rigidez a la de la hipertensión: con menos hipertensión que en el caso 5, casi la misma congestión (presión de llenado ↑↑). Pared gruesa, ventrículo de tamaño normal y FEVI normal. El perfil sale frío por poco, como en el caso 5.',
  7: 'La válvula aórtica está estrecha: la oleada es estrecha, pero casi igual de larga (gasto =). La pared se engrosa como en la hipertensión, pero las arterias tienen calibre normal y la presión arterial no sube: el obstáculo está antes de ellas. La presión de llenado y el NT-proBNP están muy altos y la FEVI baja algo. Compara con el caso 5.',
  8: 'En minutos, un corazón sano con fibrilación. La aurícula tiene el borde dentado y no se contrae; la tira de ritmo es irregular y sin onda P. El ventrículo se llena algo menos, la presión de llenado sube y el gasto apenas baja: el perfil sale húmedo y caliente, cerca de frío. Compara con el caso 9.',
  9: 'La misma fibrilación del caso 8 en un ventrículo rígido (edad e hipertensión). Ese ventrículo ya necesita mucha presión para llenarse (es el caso 6) y depende más de la aurícula. La fibrilación se suma: la presión de llenado pasa de «↑» en el caso 8 a «↑↑» aquí, el pulmón se moja mucho más y el gasto baja. Mantenida, además, baja algo la FEVI, como en el caso 10. Solo en «Estado estable»: la rigidez tarda años y en «Minutos» y «Días» este caso es igual que el 8.',
  10: 'La fibrilación mantenida, en estado estable: la frecuencia alta durante semanas baja la contractilidad y la FEVI (taquimiocardiopatía). La presión de llenado sube y el NT-proBNP también. El modelo no ve la dilatación de esta miocardiopatía: el tamaño del ventrículo casi no cambia. El gasto se queda en «=»: húmedo y caliente.',
  11: 'La insuficiencia compensada del caso 4 con la sal alta. Mira el sodio urinario: ↑↑, como en el control (caso 13). La sal acaba saliendo, pero solo cuando el cuerpo ha acumulado mucho sodio: llega al tope del simulador. Ese volumen llena mucho el ventrículo y sube la presión de llenado y la venosa: edemas marcados. El gasto se mantiene: húmedo y caliente. Compara con el caso 13.',
  12: 'El riñón enfermo se suma al daño del corazón: la presión de llenado pasa de «↑» (caso 4) a «↑↑». La creatinina y el potasio suben, sobre todo por el riñón: son casi los del caso 14. El NT-proBNP sube por el corazón y por el riñón. Compara con los casos 4 y 14.',
  13: 'Control: la sal alta en un corazón sano. Sube algo el volumen, el ventrículo se llena un poco más y el gasto sube: las arterias se llenan y el riñón excreta la sal (sodio urinario ↑↑). La renina y la aldosterona bajan. El sodio del cuerpo sube poco y la presión de llenado casi no cambia: seco y caliente.',
  14: 'Control: la enfermedad renal sola. La TFG baja mucho y la creatinina y el potasio suben. El NT-proBNP sube aunque el corazón esté bien: se elimina por el riñón. Antes de leerlo, mira la creatinina.',
  15: 'Control: la edad sola. El ventrículo es algo más rígido, pero la presión de llenado se queda en «=», cerca de húmedo. La edad sola no da insuficiencia cardíaca.',
  // Fase IC6c: casos de tratamiento (provisionales, para la revisión de Fable 5.2).
  16: 'El corazón del caso 38 con los cuatro pilares. Mira el sodio: ya no llega al tope, y el volumen extracelular vuelve a «=». La trama de fibrosis es más fina (el remodelado baja a menos de la mitad), la banda entre las dos líneas, algo más ancha (contractilidad de «↓↓» a «↓») y la aurícula se destensa: presión de llenado y NT-proBNP «↑», no «↑↑». No curan el daño: el perfil sigue húmedo y frío, cerca de los cortes. El potasio sube a «↑» con el antagonista. Compara con el caso 38. En «Días» todavía no se ve nada de esto: lo bueno tarda meses.',
  17: 'Los pilares del caso 16 y, encima, el diurético de asa. La presión de llenado baja a «=» y el perfil pasa a seco, pero el gasto cae más y la renina y la angiotensina II vuelven a subir: el riñón defiende un volumen que ya falta. Cuando entran los pilares, la dosis del diurético se baja.',
  18: 'Con el daño a tope, los pilares frenan el remodelado (de «↑↑» a «↑») y el sodio sale del tope, pero la aurícula sigue tensa y el pulmón mojado: presión de llenado y NT-proBNP «↑↑». El gasto mejora mucho frente al caso 3 (el betabloqueante devuelve contractilidad), pero no basta. El potasio sube más que en el caso 16: el riñón filtra peor. Compara con el caso 19.',
  19: 'El caso 18 con el diurético de asa: sale el líquido que sobraba, el volumen extracelular vuelve a «=» y la presión de llenado baja a «↑». El precio es algo de gasto, que baja un poco. La natremia apenas cambia: con los pilares, el diurético no la empeora.',
  20: 'Con el asa sola el corazón descompensado sigue en el tope: el sodio que el asa deja pasar lo recupera el túbulo distal. Con la tiazida (segunda situación) el sodio sale del tope, pero la natremia y el potasio bajan. La presión de llenado baja, pero sigue «↑↑» aunque el volumen ya esté por debajo de lo normal: el ventrículo dilatado es el mismo.',
  21: 'Cada pilar solo, sobre el corazón del caso 38. Ninguno basta: la presión de llenado sigue «↑↑» con todos menos con el betabloqueante, que la deja en «↑». Con el IECA, el ARA-II o el ARNI el sodio sale del tope por poco; con el antagonista o el iSGLT2 solos, no. El IECA y el ARA-II dan lo mismo, y el ARNI algo más: los péptidos que protege eliminan sodio. La angiotensina II queda más baja con el IECA que con el ARA-II. El remodelado baja poco con cada uno: los pilares se suman (caso 16).',
  22: 'La trampa del BNP. Con el ARNI los péptidos (el BNP) están más altos que con el IECA en su lugar (segunda situación): la neprilisina los degradaba. El NT-proBNP, que no es su sustrato, está más bajo: sigue a la congestión, que es menor. En una persona sana con el ARNI (tercera situación) suben los péptidos y el NT-proBNP no se mueve.',
  23: 'El betabloqueante recién empezado, en minutos, sobre el corazón del caso 1: baja la frecuencia y la contractilidad, y el gasto cae más que sin él (compara con el caso 1). Después abre el caso 24: el mismo fármaco, mantenido.',
  24: 'El mismo betabloqueante, mantenido. Frena el remodelado que daba el simpático y devuelve parte de la contractilidad perdida (de «↓↓» a «↓»). El sodio sale del tope y el gasto no empeora. Compara con el caso 38 y con el 23.',
  25: 'En «Horas», desde la descompensación reciente. El betabloqueante empezado aquí resta gasto frente a las mismas horas sin tratar y no tiene tiempo de hacer nada bueno: lo bueno es de meses. Por eso no se empieza en la descompensación.',
  26: 'En «Horas» desde el estado estable del caso 3: los pilares recién puestos no cambian el remodelado, la contractilidad ni la congestión, que siguen como la partida. El betabloqueante resta algo de gasto. Lo que hacen los pilares es de meses.',
  27: 'En «Horas», desde la descompensación reciente. Mira el sodio urinario y la diuresis: «↑↑» y «↑». Baja el volumen extracelular y la presión de llenado frente a las mismas horas sin tratar, y se pierde potasio. El ventrículo es el mismo: el perfil sigue húmedo y frío, menos húmedo. Compara con el caso 40, desde el tope.',
  28: 'La nitroglicerina dilata las venas: el ventrículo se llena menos (precarga de «↑↑» a «↑») y la presión de llenado baja mucho más que solo con el asa (caso 27). La presión arterial se sostiene y el gasto no cambia. Compara con el caso 39: sin congestión, vaciar el ventrículo solo resta gasto.',
  29: 'Un corazón compensado con el diurético de asa de más. La presión de llenado baja a «=» y el gasto cae: seco y frío, el perfil que faltaba. La renina y la angiotensina II suben: el riñón defiende el volumen que se le quita. El remodelado no baja: sube algo, porque la angiotensina II también remodela. El diurético alivia, no protege el ventrículo.',
  30: 'La FE conservada del caso 6 con los cuatro pilares. La pared sigue igual de gruesa (rigidez como en el caso 6) y la aurícula, tensa: sigue húmeda. No hay remodelado que frenar ni contractilidad que devolver. Baja algo la congestión, a costa del gasto: el betabloqueante resta frecuencia a un ventrículo que depende de ella. El potasio sube con el antagonista.',
  31: 'La FE conservada con el diurético de asa: la presión de llenado baja de «↑↑» a «↑», pero el ventrículo rígido se llena menos (precarga «↓») y el gasto baja. Con cuidado: este ventrículo depende de la precarga. Con la dosis plena queda además seco.',
  32: 'La FE conservada con el iSGLT2. En los ensayos reduce los ingresos; en el simulador apenas cambia nada: solo tiene para él una natriuresis pequeña y el freno del remodelado, y aquí no hay remodelado que frenar. Es un límite del simulador, no una lección sobre el fármaco.',
  33: 'Un corazón con daño leve, el riñón enfermo, un IECA y el antagonista. Mira el potasio: «↑↑», y sale el aviso. Quita el antagonista (segunda situación): el potasio baja a «↑». La creatinina «↑↑» es del riñón. Límite del simulador: aquí el potasio lo suben el riñón y el antagonista; en la clínica el IECA también suma.',
  34: 'La fibrilación mantenida (caso 10) con el betabloqueante. Frena la frecuencia del ventrículo (de «↑↑» a «↑») y, con ella, devuelve al ventrículo parte de lo que la taquicardia le había quitado: la contractilidad y la FEVI vuelven a «=», por poco. Límite del simulador: el gasto baja algo (el betabloqueante resta frecuencia) y el punto del perfil cruza a «frío» por muy poco.',
  35: 'En «Horas», el ventrículo rígido del caso 6 y la fibrilación que empieza. La aurícula deja de contraerse y la diástole se acorta: en horas la presión de llenado sube mucho más que la partida y el gasto baja. El remodelado y la contractilidad no cambian: una fibrilación de horas no ha debilitado el ventrículo.',
  36: 'Control: los cuatro pilares en una persona sana. Bajan algo el volumen y el gasto (el perfil cruza a «seco y frío» por muy poco) y sube el potasio. La contractilidad no mejora: no hay nada que devolver.',
  37: 'Control: el diurético de asa en una persona sana. Bajan el volumen extracelular y el potasio, y la renina sube para defender el volumen.',
  38: 'El abandono: el corazón del caso 16 sin los pilares. Vuelve el tope del sodio, el remodelado sube a «↑» y la congestión a «↑↑». Dejar el tratamiento es una causa frecuente de ingreso. Compara con el caso 16.',
  39: 'Control: la nitroglicerina en «Horas» sin congestión. Baja la precarga y, con ella, el gasto; la presión de llenado no tenía de qué bajar. Compara con el caso 28.',
  40: 'El asa intravenosa desde el estado estable del caso 3, en el tope. Sale sodio por la orina (sodio urinario «↑↑»), pero la presión de llenado no se mueve: desde el tope el simulador no distingue cuánto líquido sobra. Por eso «Horas» se abre con la descompensación reciente (caso 27).',
  // Fase IC7c: casos de ejercicio (provisionales, para la revisión de Fable 5.2).
  41: 'Un corazón sano en una sesión moderada. Mira la tira de ritmo y la oleada de la aorta: la frecuencia y el gasto suben mucho («↑↑») y la banda entre las dos líneas del ventrículo se ensancha (contractilidad «↑»). La aurícula no se tensa: la presión de llenado sigue en «=», seco y caliente. Las arterias se abren (resistencia «↓») y la sistólica sube. Es la referencia: compara con los casos 42, 43 y 44.',
  42: 'El corazón compensado del caso 4 en la misma sesión que el 41. La banda entre las dos líneas se ensancha la mitad: al miocardio dañado le queda poca reserva y el gasto sube menos que en el sano. La presión de llenado, ya alta, pasa a «↑↑»: la aurícula se tensa más y el pulmón se moja. Es la disnea de esfuerzo. El simpático queda más alto que en el sano: parte de más arriba y el músculo de este paciente manda señal de más (ergorreflejo).',
  43: 'La FE conservada del caso 6 en la misma sesión. El ventrículo no se agranda (precarga casi igual), pero la presión de llenado sube mucho más que en el sano: el ventrículo rígido se vuelve aún más rígido con el esfuerzo. El gasto sube, y por eso el perfil pasa de «frío» a «caliente»: no es que el ejercicio lo arregle. Las flechas comparan con una persona sana en reposo; lo que hay que mirar es cuánto sube, y sube menos que en el caso 41. No sale ningún aviso: este paciente puede entrenar.',
  44: 'La edad sola. En reposo (primera situación) la presión de llenado está en «=»: nada en la exploración. En la sesión (segunda) pasa a «↑», y en el sano sigue en «=»: es la disnea de esfuerzo «inexplicada» de la FE conservada, la que solo se ve al moverse. En un mayor que se ahoga al caminar con una exploración normal en reposo, no la des por falta de forma: cuéntalo.',
  45: 'El corazón descompensado del caso 3 en la sesión. El gasto sube algo, pero ni con el esfuerzo llega al de una persona sana en reposo («↓»); la sistólica casi no se mueve y el simpático se dispara: salen los dos avisos. Primero, que este paciente no debería entrenar: retiene sodio y agua sin equilibrio. Segundo, que la presión no sube con el esfuerzo: es un signo de alarma. Compara con el caso 42 (cuándo sí) y con el 46.',
  46: 'La descompensación por sal del caso 11 en la sesión. Aquí la presión sí responde y el gasto sube («↑↑»): el aviso de la presión no sale. Pero el sodio sigue en el tope y sale el aviso de sesión no indicada: tampoco se entrena hasta tratar la congestión. Compara con el caso 45.',
  47: 'Al terminar la sesión del caso 42. La sistólica, la media y la resistencia quedan por debajo de las de reposo («↓»): el músculo ejercitado sigue dilatado y el simpático baja. Por eso la vuelta a la calma importa, y más con vasodilatadores. Cambia a «Antes» y a «Durante» para comparar.',
  48: 'El corazón del caso 4 tras meses de rehabilitación. Mira la capacidad: de «↓» a «↑». Sale sobre todo del músculo, que pasa de estar por debajo de lo normal a «↑↑»; la contractilidad casi no cambia. El remodelado y el NT-proBNP bajan muy poco (no cambian de flecha) y la frecuencia de reposo baja («↓»). El corazón cambia poco y la capacidad mucho: no se adivina con la FEVI.',
  49: 'La FE conservada del caso 6, entrenada. La capacidad sube, algo menos que en el caso 48, y sigue en «↓»; sube por el músculo: la pared sigue igual de gruesa (rigidez como en el 6) y la aurícula igual de tensa (presión de llenado igual). El entrenamiento no descongestiona. Compara con el caso 43.',
  50: 'El paciente del caso 48 en la sesión del caso 42. La misma sesión le cuesta menos: la frecuencia es mucho más baja (parte de la bradicardia de reposo) y el simpático y la presión de llenado, algo más bajos. El gasto es el mismo. La sistólica sigue subiendo: el aviso de la presión no sale.',
  51: 'Control: el sano entrenado. Bradicardia de reposo («↓») y más capacidad («↑»); el gasto, la presión de llenado y el sodio no cambian: el corazón entrenado saca más en cada latido (se llena más; el simulador no lo dibuja).',
  52: 'El caso 42 con el betabloqueante. La frecuencia es más baja durante la sesión (sigue «↑»), aunque sube lo mismo desde el reposo; la banda entre las dos líneas se ensancha menos (la contractilidad sube menos). El gasto y la sistólica sí suben: el aviso no sale. Con betabloqueante, la frecuencia no sirve sola para dosificar: frecuencia y Borg juntos.',
  53: 'El sano a tope (sesión vigorosa). El gasto casi al máximo y la frecuencia «↑↑», pero la aurícula no se tensa: la presión de llenado en «=», seco y caliente. El corazón sano se llena deprisa en el esfuerzo sin que suba la presión.',
  54: 'La descompensación por sal del caso 11 con el entrenamiento a tope. La capacidad sube, pero el sodio y la presión de llenado siguen en «↑↑»: el entrenamiento no compensa la sal. Sale el aviso: no se empieza un programa con el paciente descompensado. La congestión se trata con los fármacos y quitando sal.',
  55: 'La estenosis aórtica grave del caso 7 en la sesión. Sale el aviso: con síntomas, el esfuerzo está contraindicado hasta que se trate la válvula. Lo que dibuja el simulador (el gasto y la sistólica suben como en el sano) no es fiable: el modelo no tiene el obstáculo fijo de la válvula.',
};

export const notaRetencion = '';
export const casosConRetencion: number[] = [];
