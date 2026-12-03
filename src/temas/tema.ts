import type { Escala, Frase, Modelo, Momento, Partida, Reto } from '../motor/tipos';
import type { ValorOrientativo } from '../motor/valores';
import type { Fichas } from './fichas';

/**
 * Registro de temas en la interfaz (fase N2, punto 8 de «Qué necesita el motor»
 * en docs/natremia/propuesta-modelo.md). Un tema reúne todo lo que la interfaz
 * necesita de él: el modelo (datos del motor), las fichas, la vista, el panel de
 * analítica, los valores orientativos, los retos, los términos enlazados y el
 * orden de los mandos. Son datos: la interfaz no conoce ningún tema por su nombre.
 */
export interface Tema {
  /** Id del tema; va en la dirección (`#tema=…`) salvo en el tema por defecto. */
  id: string;
  /** Nombre corto del tema («Tensión arterial»). */
  nombre: string;
  modelo: Modelo;
  fichas: Fichas;
  vista: VistaTema;
  /** Valores del panel de analítica, en el orden de la interfaz. */
  panelAnalitica: string[];
  /** Valores orientativos (fase 6, punto 5) y su nota; fase N8: con las frases que los respaldan (se cotejan). */
  valores: { orientativos: Record<string, ValorOrientativo>; nota: string; fuentes?: (Frase & { para: string })[] };
  retos: Reto[];
  /** Enlaces internos de las fichas: nodo → palabras que lo enlazan. */
  terminos: Record<string, string[]>;
  /** Orden de los mandos en sus rejillas. */
  mandos: {
    causas: string[];
    farmacos: string[];
    /** Mandos de la sesión de ejercicio (minutos). */
    sesion: string[];
    /** Mandos del entrenamiento (meses). */
    entrenamiento: string[];
    /**
     * Fase N7c: ruedas del día de la prueba (la natremia): ejercicio que solo
     * actúa en «Horas», encima de la partida, como los sueros. Sin selector de
     * momento: «Horas» con ellas es el día de la prueba (S3).
     */
    prueba?: string[];
  };
}

/**
 * Vista del tema: textos y agrupaciones que pinta la interfaz. La de la
 * hipertensión dibuja vasos (arteria grande y arteriola) y un dial de presión;
 * la de la natremia, compartimentos de agua y una célula del cerebro, con un
 * dial de natremia (fase N5). El dibujo lo programa la interfaz
 * (src/app/vistas.ts); el tema dice cuál usa y con qué datos.
 */
export interface VistaTema {
  /** Línea de fuentes del pie. */
  fuentes: string;
  /** Nombre corto de los nodos para las placas (con guiones blandos). */
  nombreCorto: Record<string, string>;
  /** Pastilla e insignia de cada fármaco. */
  farmacosVista: Record<string, { pastilla: string; insignia: string }>;
  /** Nombre de algunos valores en el panel de analítica. */
  nombreAnalitica: Record<string, string>;
  /** Grupos del panel de mecanismos. */
  gruposMecanismos: { nombre: string; nodos: string[] }[];
  /** Salidas en ventanas anchas junto al indicador principal (determinantes de la presión; balances y volúmenes). */
  determinantes: string[];
  /** Valores que la pista automática de un reto no nombra (se llaman como una causa). */
  evitaEnPista: string[];
  /** Grupos de las claves automáticas de un reto del profesor. */
  gruposClavesReto: string[][];
  /** «Cómo leerla»: lo que muestra el dibujo central y el nodo que lo mueve. */
  /**
   * `deVista`: la flecha no sale del nodo sino de un valor que calcula el dibujo
   * (N7c: «Gotas de la bebida» sigue a lo que se bebe, no a la sed; ver `VistaCentral.valorLista`).
   */
  propiedadesVaso: { propiedad: string; nodo: string; texto: string; deVista?: 'bebida' | 'sudor' }[];
  /** «Qué mirar» de cada caso (por número de caso). */
  queMirar: Record<number, string>;
  /** Nota de los casos con fase de retención, y cuáles son. */
  notaRetencion: string;
  casosConRetencion: number[];
  /** Capas de la pared de los vasos (solo la vista de vasos). */
  capasVaso: { id: string; vaso: 'arteria' | 'arteriola'; nombre: string; texto: string }[];
  /** Dibujo central del tema. */
  central: VistaCentralTema;
  /**
   * Indicador principal (bajo el dibujo central). Fase IC5: `perfil`, el perfil
   * hemodinámico (congestión × perfusión). Fase G5: `mapa`, el mapa glucosa–cetonas.
   */
  indicador: 'presion' | 'natremia' | 'perfil' | 'mapa';
  /**
   * Fase G5 (G-E6 de la glucemia): valores de la analítica que solo se mueven en
   * estado estable (la HbA1c). En otra escala, la celda dice «—» y `texto`.
   */
  analiticaSoloEstable?: { nodos: string[]; texto: string };
  /** Textos de la interfaz que dependen del tema. */
  textos: TextosTema;
}

/**
 * Dibujo central. `vasos`: arteria grande y arteriola. `corazon` (insuficiencia
 * cardíaca): el ventrículo en corte, la aurícula, el pulmón y la circulación. `agua-sodio` (natremia):
 * tres depósitos de agua y una célula del cerebro; la bebida sale de los aportes
 * del modelo al agua corporal por las relaciones `bebida`, normalizados con la
 * intensidad de `referenciaBebida` (la ingesta basal que se pierde sin agua).
 */
export type VistaCentralTema =
  | { tipo: 'vasos' }
  | { tipo: 'agua-sodio'; bebida: number[]; referenciaBebida: number }
  /** Fase IC5 (insuficiencia cardíaca): el ventrículo, la aurícula, el pulmón y la circulación (docs/insuficiencia-cardiaca/vista-ic4.md). */
  | { tipo: 'corazon' }
  /**
   * Fase G5 (glucemia): «el combustible», seis piezas (hígado, páncreas, grasa,
   * intestino, músculo, riñón y suprarrenal) enchufadas a la sangre
   * (docs/glucemia/vista-g4.md). `notasEscala`: nota bajo el dibujo en cada
   * escala; `leyenda`: lo que es cada forma.
   */
  | {
      tipo: 'glucemia'; notasEscala: Partial<Record<Escala, string>>; notasSesion?: Partial<Record<Momento, string>>; leyenda: { forma: FormaLeyenda; texto: string }[];
      /** Fase G8b (T1): línea fija de la leyenda mientras un reto está sin corregir. */
      leyendaReto?: string;
    };

/** Formas de la leyenda de la vista de la glucemia. */
export type FormaLeyenda = 'glucosa' | 'cetonas' | 'insulina' | 'glucagon' | 'acidos' | 'incretinas' | 'resiste' | 'reloj' | 'inyeccion';

/** Ficha de interfaz del indicador principal (revisión de la IC5, P1). */
export interface FichaIndicador {
  /** Id de la ficha: no es un nodo del modelo (`perfil`). */
  id: string;
  /** Línea sobre el título («Indicador principal · …»). */
  tipo: string;
  titulo: string;
  /** Términos que la abren desde otros textos («perfil hemodinámico»). */
  terminos: string[];
  /** Apartados en orden («Qué es», «Cómo se lee aquí», «En la clínica»). */
  apartados: { titulo: string; texto: string }[];
  /** Rótulo de los enlaces y los nodos que lo forman, con lo que leen en él. */
  tituloEnlaces: string;
  enlaces: { id: string; explicacion: string }[];
  aviso?: string;
}

export interface TextosTema {
  /** Línea bajo el título de la cabecera. */
  subtitulo: string;
  /** Qué es el simulador, para las preguntas de «Ampliar con IA» («un simulador docente… de…»). */
  simuladorIA: string;
  /** Lo que se mira para resolver un reto («la presión, los mecanismos y la analítica»). */
  dondeMirar: string;
  /**
   * Fase G8b (T2 de docs/glucemia/revision-g8-fable.md): regla de la respuesta
   * que sale en el panel de un reto sin corregir (el tipo de diabetes dicho en
   * el enunciado va en la solución). Desde la G8d (Y1 de
   * docs/glucemia/revision-g8c-fable.md), una función del enunciado: sin texto
   * (`undefined`), la regla no sale. Sin ella, nada.
   */
  reglaReto?: (enunciado: string) => string | undefined;
  /** Título (oculto) de la tarjeta del indicador principal. */
  tituloIndicador: string;
  /** Rótulo de las salidas junto al indicador. */
  tituloSalidas: string;
  /** Las salidas en minúscula, para la ayuda del reto por enlace. */
  salidasEnFrase: string;
  /** Título del botón de sonido. */
  sonido: string;
  /** «Cómo empezar» sin caso ni causas. */
  comoEmpezar: string;
  /** «Cómo leerla» y nota bajo el dibujo central, si el dibujo los toma del tema (natremia). */
  comoLeer?: string;
  notaVista?: { titular: string; texto: string };
  /** Ficha de estudio exportable: indicador principal y preguntas de la hoja de trabajo (sin ellos, los de la hipertensión). */
  fichaEstudio?: { titulo: string; valores: [nombre: string, id: string][]; salidas: string; preguntas: string[] };
  /**
   * Revisión de la IC5 (P1, docs/insuficiencia-cardiaca/revision-ic5-fable.md, apartado 5):
   * ficha propia del indicador principal, que no es un nodo (el perfil
   * hemodinámico). La abren el indicador y sus `terminos`. Sin «La mueven» ni
   * «Mueve a»: en su lugar, `enlaces` a las fichas de los nodos que lo forman.
   */
  fichaIndicador?: FichaIndicador;
  /**
   * Fase N6c: cómo llama el tema a sus fármacos (la natremia, «Tratamientos»):
   * pestaña, grupo de casos, rótulo de la nota del caso y tipo en la ficha. Sin
   * ellos, los de la hipertensión («Fármacos», «Con fármacos», «El fármaco.»).
   */
  farmacos?: { pestana: string; grupoCasos: string; rotuloNota: string; tipo: string; quitar: string };
  /**
   * Fase N6c: escala «Horas» (solo los temas con `parametros.horizonteHoras`):
   * nota bajo el selector de escala, según la partida, y rótulos del
   * interruptor de la partida.
   */
  horas?: {
    nota: { cronica: string; aguda: string };
    partida: { titulo: string; aguda: string; cronica: string; ayuda: string };
    /** Pastilla de los tratamientos que solo actúan en «Horas» (los sueros). */
    soloHoras: string;
    /** Nota del panel de tratamientos si hay uno de ellos puesto fuera de «Horas». */
    soloHorasFuera: string;
    /** Fase IC6c (J1): partida con la que se abre «Horas» (sin ella, la crónica). */
    porDefecto?: Partida;
    /**
     * Fase IC6c (J1): nota si la partida tiene alguno de `nodos` en el tope y hay
     * girado un tratamiento que solo actúa en «Horas» (desde el tope no se ve).
     */
    notaTope?: { titulo: string; texto: string; nodos: string[] };
    /**
     * Fase G6c (J1 y J29 de docs/glucemia/revision-g6-fable.md): en «Horas», la
     * pastilla de los tratamientos que van en la partida (con
     * `horas.tratamientosEnPartida` del modelo) y la de las causas que se ponen
     * encima (`horas.desencadenantes`). Sin ellas, nada.
     */
    enPartida?: string;
    empiezaAhora?: string;
  };
  /**
   * Fase N7c: textos de las ruedas del día de la prueba (`mandos.prueba`), solo
   * en los temas que las tienen.
   */
  prueba?: {
    /** Rótulo de la rejilla y su detalle. */
    rotulo: string;
    detalle: string;
    /** Nota bajo la escala en «Horas» con una rueda de la prueba girada (S3). */
    notaHoras: string;
    /** Nombre del tiempo en «Horas» con la prueba («Horas · el día de la prueba»). */
    tiempo: string;
    /** Nota del panel si hay una rueda de la prueba girada fuera de «Horas». */
    fuera: string;
  };
  /**
   * Fase N8: modo reto. `respuestas`: nombre de cada extremo de una rueda oculta
   * que es parte de la respuesta (la bebida: «No bebió», «Bebió de más»);
   * `ocultas`: cómo se elige, en la pregunta del reto (Y17 de la N8c: también
   * qué hacer con las causas); `respuesta`: ayuda de la pestaña «Respuesta» y
   * `ayudaOcultas`, de la pestaña donde está la rueda oculta (Y16, Y17).
   */
  reto?: { respuestas: Record<string, [string, string]>; ocultas: string; respuesta: string; ayudaOcultas: string };
}
