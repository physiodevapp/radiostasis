/**
 * Tipos del motor genérico. Un tema (hipertensión, natremia…) es un objeto
 * `Modelo` con nodos, relaciones y casos: datos puros, sin lógica de interfaz.
 */

/**
 * Escala de tiempo del interruptor de tres posiciones (decisión O6). Fase N6:
 * «horas», solo en los temas con `parametros.horizonteHoras` (la natremia): las
 * primeras horas de un tratamiento puesto sobre un paciente que ya tiene su
 * trastorno (ver `simular`). La hipertensión no la ofrece ni pasa por ella.
 */
export type Escala = 'minutos' | 'horas' | 'dias' | 'estable';

/**
 * Fase N6: de dónde parte la escala «horas». «aguda»: las causas en «días»
 * (hiponatremia de menos de 48 h, célula sin adaptar); «cronica»: en estado
 * estable (célula adaptada).
 */
export type Partida = 'aguda' | 'cronica';

/**
 * Momento de una sesión de ejercicio (fase 5). «antes» es el paciente en reposo
 * (la simulación de siempre); «durante» y «al terminar» se calculan sobre su
 * estado estable (ver `simular`).
 */
export type Momento = 'antes' | 'durante' | 'despues';

/**
 * `farmaco`: modificador (fase 4); como las causas, lo fija el usuario con su rueda de dosis.
 * `ejercicio`: modificador (fase 5), con su rueda de intensidad (sesión) o de entrenamiento.
 */
export type TipoNodo = 'causa' | 'farmaco' | 'ejercicio' | 'mecanismo' | 'salida' | 'analitica';

/**
 * - `suma`: tanh de la suma ponderada de las entradas (lo normal).
 * - `acumulador`: integra entradas menos salidas en el tiempo (volemia).
 * - `derivado`: fórmula de otros nodos (PAM).
 * - `entrada`: lo fija el usuario (las causas y la dosis de los fármacos).
 */
export type Calculo = 'suma' | 'acumulador' | 'derivado' | 'entrada';

export type Frecuencia = 'comun' | 'poco_frecuente' | 'rara';

export interface Nodo {
  id: string;
  /** Código del documento del modelo (C1, M4, S6, A1…). */
  codigo: string;
  nombre: string;
  tipo: TipoNodo;
  calculo: Calculo;
  /** Rango del valor; 0 = normal. */
  rango: [number, number];
  /** Texto de los extremos de la rueda (mínimo, máximo). */
  etiquetas?: [string, string];
  frecuencia?: Frecuencia;
  /**
   * Solo causas bipolares cuyo extremo cambia la frecuencia: [lado mínimo, lado
   * máximo]. Con la rueda en 0 vale `frecuencia`. (ADH autónoma: diabetes
   * insípida rara, SIADH poco frecuente.)
   */
  frecuenciaExtremos?: [Frecuencia, Frecuencia];
  /**
   * Texto del valor de la rueda por tramos: [desde, texto], de menor a mayor
   * (fase 5: «reposo», «suave», «moderada», «vigorosa»).
   */
  niveles?: [number, string][];
  /**
   * Fase 7: variantes discretas de una causa (estenosis bilateral, unilateral o
   * de riñón único). La primera es la de siempre: la que vale si no se elige otra.
   */
  variantes?: Variante[];
  /** Solo `derivado`: pesos de la combinación lineal de otros nodos. */
  formula?: Record<string, number>;
  explicacion?: string;
}

/** Variante de una causa (fase 7). */
export interface Variante {
  id: string;
  /** Nombre del botón («Unilateral»). */
  nombre: string;
  /** Texto corto para la placa y los chips («unilateral»). */
  corto: string;
}

/** Variante elegida de cada causa que las tiene (las que faltan, la primera). */
export type Variantes = Record<string, string>;

/** Intensidades con nombre del documento del modelo. */
export const INTENSIDAD = { debil: 0.3, moderada: 0.6, fuerte: 1.0 } as const;

export type Signo = '+' | '-';

interface RelacionBase {
  /** Número de la relación en el documento del modelo. */
  n: number;
  origen: string;
  destino: string;
  explicacion: string;
  /** «PubMed»: la respaldan los artículos de `pmid` (ver docs/fuentes.md). Un test exige PMID en todas las relaciones del tema. */
  fuente: string;
  /**
   * Fármacos que la cortan (nombres, como documentación). Un test comprueba que
   * coinciden con las relaciones `bloquea` del tema.
   */
  bloqueable?: string[];
  /**
   * Fase 5: la relación solo actúa en ese momento de una sesión de ejercicio
   * («durante» o «despues»). Sin momento, actúa siempre.
   */
  momento?: Exclude<Momento, 'antes'>;
  /** Fuentes bibliográficas (PMID), si las hay. */
  pmid?: string[];
  /**
   * Fase 7: la relación depende de la variante de una causa. Con `solo`, solo
   * actúa en esas variantes; con `intensidad`, cambia su peso en esas variantes.
   */
  variante?: { nodo: string; solo?: string[]; intensidad?: Record<string, number> };
  /**
   * Fase N2: relación «con asterisco». El tema la importó de la biblioteca común
   * con otro origen o destino (`importar.ts`): aquí van los nodos de la
   * biblioteca que se cambiaron. Conserva número, signo y PMID; su explicación y
   * su frase (en `Modelo.frases`) son las del tema.
   */
  reasignada?: { origen?: string; destino?: string };
}

/** Frase literal (en inglés) de un artículo de PubMed que respalda una relación. */
export interface Frase {
  pmid: string;
  frase: string;
}

export interface RelacionSuma extends RelacionBase {
  tipo: 'suma';
  signo: Signo;
  /** Peso cuando el origen está por encima de 0 (o siempre, si no hay `intensidadNegativa`). */
  intensidad: number;
  /** Peso cuando el origen está por debajo de 0, si difiere. */
  intensidadNegativa?: number;
  /**
   * El efecto empieza cuando el origen pasa de este valor. Con umbral negativo
   * actúa por debajo (TFG < −0,3); la entrada efectiva es (origen − umbral).
   */
  umbral?: number;
  /**
   * Escala más corta en la que ya actúa. Fase N6: con `tiempo` y `hasta` en
   * «horas», la relación solo actúa en «horas» (los sueros, R5).
   */
  tiempo: Escala;
  /** Última escala en la que actúa (65: el barorreflejo no actúa en estado estable). */
  hasta?: Escala;
}

/** El origen multiplica el efecto de otras relaciones por (1 + origen). */
export interface RelacionModula extends RelacionBase {
  tipo: 'modula';
  /** Números de las relaciones moduladas. */
  relaciones: number[];
  /**
   * Revisión del modelo (17 nov 2026): con signo «-», el origen atenúa las
   * relaciones moduladas en lugar de reforzarlas. Factor = máx(0, 1 ± intensidad × origen).
   * Sin signo ni intensidad, «+» y 1, como antes.
   */
  signo?: Signo;
  intensidad?: number;
  /**
   * Fase N7 (S5 de docs/natremia/revision-n7-fable.md): solo actúa con el origen
   * por debajo de 0. Factor = máx(0, 1 ± intensidad × mín(0, origen)): con el
   * origen por encima de 0 no cambia nada (la bebida «nada» corta la sed; «de
   * más» no la toca, relación 252).
   */
  soloNegativo?: boolean;
}

/** Fuera de 0, el origen anula el valor del destino y lo sustituye. */
export interface RelacionFija extends RelacionBase {
  tipo: 'fija';
}

/**
 * Modificador (fase 4): el origen es un fármaco con dosis de 0 a 1 que bloquea
 * otras relaciones. Con bloqueo b = dosis × `maximo` (varios fármacos sobre la
 * misma relación se suman, hasta 1), la relación bloqueada ve su origen como
 * (1 + x)(1 − b) − 1: se corta también el tono normal de la vía, no solo la
 * desviación. Si el origen bloqueado es una causa (sin tono normal), solo se
 * recorta la desviación: x (1 − b).
 * `destino` es el nodo donde se nota el bloqueo (para la vista y la ficha).
 */
export interface RelacionBloquea extends RelacionBase {
  tipo: 'bloquea';
  /** Números de las relaciones bloqueadas. */
  relaciones: number[];
  /** Fracción bloqueada con la dosis plena (0–1). */
  maximo: number;
  /**
   * Fase 5: solo recorta la desviación del origen por encima de lo normal,
   * x (1 − b) si x > 0, sin cortar el tono normal (el entrenamiento atenúa el
   * exceso de una vía, no la vía).
   */
  soloExceso?: boolean;
  /**
   * Fase IC6b (J9 de docs/insuficiencia-cardiaca/revision-ic6-fable.md): escala
   * mínima en la que actúa el bloqueo. Con `desde: 'estable'`, solo en estado
   * estable y en la sesión de ejercicio (el paciente lleva meses con el
   * fármaco); no en «minutos», «horas» ni «días» (la 359: el betabloqueante
   * devuelve parte de la contractilidad perdida solo mantenido). Sin `desde`,
   * en todas.
   */
  desde?: Escala;
}

export type Relacion = RelacionSuma | RelacionModula | RelacionFija | RelacionBloquea;

export type Flecha = '↓↓' | '↓' | '=' | '↑' | '↑↑';

/** Resultado esperado: una flecha o varias aceptables («= o ↑ leve»). */
export type Esperado = Flecha | Flecha[];

export interface Expectativa {
  escala: Escala;
  /** Fase 5: momento de la sesión de ejercicio (sin él, «antes»: la simulación de siempre). */
  momento?: Momento;
  /** Fase N6, solo en «horas»: partida aguda o crónica (por defecto, crónica). */
  partida?: Partida;
  /**
   * Fase N6, solo en «horas»: nivel del aviso de corrección rápida que tiene
   * que salir («no»: ninguno). Sin él, no se comprueba (R17).
   */
  aviso?: NivelCorreccion | 'no';
  /**
   * Fase N7, solo en «horas»: ¿tiene que salir el aviso de hiponatremia del
   * ejercicio (S15–S16)? Sin él, no se comprueba.
   */
  avisoEjercicio?: boolean;
  /**
   * Fase IC7b (X17, X18): qué aviso de «sesión no indicada» tiene que salir
   * («no»: ninguno). Sin él, no se comprueba.
   */
  avisoSesion?: MotivoSesionNoIndicada | 'no';
  /** Fase IC7b (X19): ¿tiene que salir el aviso «la presión no sube con el esfuerzo»? Sin él, no se comprueba. */
  avisoPresion?: boolean;
  /**
   * Fase G6c (J15 de docs/glucemia/revision-g6-fable.md): qué grado del aviso de
   * hipoglucemia tiene que salir («no»: ninguno). Con una lista, cualquiera de
   * ellos (el grado no se fija: el valor está en el borde). Sin él, no se comprueba.
   */
  avisoHipoglucemia?: NivelHipoglucemia | 'no' | NivelHipoglucemia[];
  /** Fase G6c (J16): qué aviso de cetonas tiene que salir («no»: ninguno). Sin él, no se comprueba. */
  avisoCetonas?: AvisoCetonas | 'no';
  /**
   * Fase G7c (X12, X13 de docs/glucemia/revision-g7-fable.md): qué aviso de «no
   * empezar la sesión» tiene que salir («no»: ninguno). Sin él, no se comprueba.
   */
  avisoNoEmpezar?: MotivoNoEmpezar | 'no';
  /** Fase G7c (X14): ¿tiene que salir la nota «empieza por debajo de lo recomendado»? Sin él, no se comprueba. */
  notaPrecaucion?: boolean;
  /** Fase G7c (X16): ¿tiene que salir la nota de la hipoglucemia tardía? Sin él, no se comprueba. */
  notaTardia?: boolean;
  /** Causas que cambian respecto al caso base («sin acceso al agua»). */
  ajustes?: Record<string, number>;
  /** Texto de la condición, tal como aparece en la tabla. */
  condicion?: string;
  valores: Record<string, Esperado>;
  /**
   * Resultados de la tabla que el modelo no puede cumplir sin una decisión de
   * Edu (no basta con las intensidades): nodo → motivo. Sus tests quedan
   * omitidos y se listan como pendientes.
   */
  pendientes?: Record<string, string>;
}

export interface Caso {
  id: number;
  nombre: string;
  causas: Record<string, number>;
  /** Dosis de los fármacos (fase 4); los que faltan, a 0. */
  farmacos?: Record<string, number>;
  /** Ejercicio (fase 5): intensidad de la sesión y entrenamiento; los que faltan, a 0. */
  ejercicio?: Record<string, number>;
  /** Momento de la sesión con que se abre el caso (por defecto, «antes»). */
  momento?: Momento;
  /** Fase 7: variantes de las causas (las que faltan, la primera). */
  variantes?: Variantes;
  /** Resultados esperados: el primero es el de estado estable de la tabla. */
  esperado: Expectativa[];
  nota?: string;
  /**
   * Fase N2 (M7): nodos vigilados que pueden llegar al tope del modelo en este
   * caso porque es parte de la lección (nodo → por qué). Con
   * `fueraDeRango.casos: 'declarados'`, un tope que no esté aquí es un defecto de
   * calibración (lo vigila un test) y el aviso solo sale en los declarados.
   */
  topes?: Record<string, string>;
  /**
   * Fase N6: frases de PubMed que respaldan el resultado del caso (no una
   * relación). Se cotejan con `npm run cotejar` y salen en el documento de fuentes.
   */
  fuentes?: Frase[];
}

export interface Modelo {
  id: string;
  nombre: string;
  nodos: Nodo[];
  relaciones: Relacion[];
  casos: Caso[];
  /** Parámetros numéricos del motor para este tema. */
  parametros: ParametrosMotor;
  /** Avisos de realismo (docs/modelo-v2.1.md): textos y reglas del tema. */
  avisos?: AvisosTema;
  /**
   * Fase N2 (M1): frases propias del tema para las relaciones que importó con
   * otro origen o destino (`reasignada`): la de la biblioteca respaldaba la
   * relación original y no vale para la copia. Las demás usan la frase común.
   */
  frases?: Record<number, Frase[]>;
  /**
   * Fase IC6b (J3 de docs/insuficiencia-cardiaca/revision-ic6-fable.md): la
   * escala «horas» del tema. `desencadenantes`: causas que en «horas» no lleva
   * la partida y se ponen encima, como un tratamiento (la fibrilación que
   * empieza); en las otras escalas actúan como siempre.
   */
  horas?: {
    desencadenantes?: string[];
    /**
     * Fase G6c (J1 de docs/glucemia/revision-g6-fable.md): en «horas», los
     * tratamientos que no son «solo en horas» van en la partida (el paciente ya
     * los tomaba: la insulina basal y los fármacos de cada día); encima, solo
     * los «solo en horas» (`tratamientosSoloEnHoras`). Sin ella, todos encima,
     * como en la natremia y la insuficiencia cardíaca.
     */
    tratamientosEnPartida?: boolean;
  };
  /**
   * Fase G7c (M1 de docs/glucemia/propuesta-g7.md, con X2 de
   * docs/glucemia/revision-g7-fable.md): lo que la sesión de ejercicio pone
   * encima del reposo. `encima`: entradas que el reposo de la sesión no lleva
   * (la comida, la insulina rápida y la glucosa oral); en la sesión, sus
   * relaciones con `hasta` actúan enteras (desviación desde 0) y no actúan las
   * de `hasta: 'minutos'` que salen de ellas (la copia de «Minutos» de la
   * comida contaría dos veces). Sin declararla, la sesión es la de siempre.
   */
  sesion?: { encima?: string[] };
}

/**
 * Avisos de realismo: las ruedas se giran por separado y permiten pacientes que
 * no existen. El simulador no lo prohíbe, pero lo avisa. Todo son datos del tema.
 */
export interface AvisosTema {
  /** Qué mide la frecuencia (título de la pastilla y nota de la ficha). */
  queMideFrecuencia: string;
  /** Textos de la frecuencia (las causas comunes no llevan). */
  frecuencia: Record<Exclude<Frecuencia, 'comun'>, {
    /** Pastilla del mando («causa rara», «poco frecuente»). */
    pastilla: string;
    /** Chip de la banda («Regaliz · causa poco frecuente»). */
    chip: string;
    /** Varias causas con la misma frecuencia («causas raras»). */
    plural: string;
  }>;
  /** Una causa cuenta como activa desde este valor absoluto. */
  causaActiva: number;
  hipotetica: {
    titulo: string;
    texto: string;
    /** Salta con este número de causas raras activas… */
    minRaras: number;
    /** …o con este número de causas no comunes (raras o poco frecuentes). */
    minNoComunes: number;
  };
  /** Fase 7: variante de siempre de cada causa que las tiene (la primera de su nodo; un test lo vigila). */
  variantesPorDefecto?: Variantes;
  /** Interacciones de fármacos con causas o entre sí (fase 4). */
  interacciones?: Interaccion[];
  /** Notas de interacción entre causas activas (fase 6): cuentan cómo se combinan, no avisan de un riesgo. */
  notas?: Interaccion[];
  /** Fase N6: aviso de corrección rápida de una hiponatremia crónica (solo en «horas»). */
  correccionRapida?: CorreccionRapida;
  /** Fase N7: aviso de hiponatremia del ejercicio (solo en «horas», con la prueba encima). */
  hiponatremiaEjercicio?: HiponatremiaEjercicio;
  /** Fase IC6b: aviso de potasio alto con el antagonista de mineralocorticoides (J8). */
  potasioAlto?: PotasioAlto;
  /** Fase IC7b: aviso de sesión no indicada (descompensado o estenosis aórtica grave con congestión; X17, X18). */
  sesionNoIndicada?: SesionNoIndicada;
  /** Fase IC7b: aviso de presión que no sube con el esfuerzo (X19). */
  presionNoSube?: PresionNoSube;
  /** Fase G6c: aviso de hipoglucemia con un fármaco que la da, en dos grados (J15). */
  hipoglucemia?: Hipoglucemia;
  /** Fase G6c: avisos de cetonas: cetosis con iSGLT2, cetoacidosis y cetoacidosis euglucémica (J16). */
  cetonas?: AvisosCetonas;
  /** Fase G7c: la sesión de ejercicio de la glucemia: «no empezar» y las dos notas (X12–X16). */
  sesionGlucemia?: SesionGlucemia;
  fueraDeRango: {
    /** Texto del chip. */
    etiqueta: string;
    /** Explicación completa (título del chip y lector de pantalla). */
    texto: string;
    /** Valor absoluto desde el que se considera saturado. */
    umbral: number;
    /** Nodos vigilados: salidas y valores de analítica. */
    nodos: string[];
    /** Fase N2: umbral propio de algunos nodos vigilados (los demás, `umbral`). */
    umbralNodo?: Record<string, number>;
    /**
     * Fase G5 (G3 de docs/glucemia/revision-g3-fable.md): texto propio del aviso
     * de tope de algunos nodos, en lugar del genérico, solo con el tope de ese
     * signo (el glucógeno en −1 es un depósito vacío, no un valor sin medida).
     * La interfaz marca también su medidor de mecanismo.
     */
    textoNodo?: Record<string, { signo: 1 | -1; etiqueta: string; texto: string }>;
    /**
     * Fase N2 (M7): qué hacer con los topes en los casos del tema.
     * - «libres» (por defecto): el aviso sale siempre que un nodo vigilado llega al tope.
     * - «declarados»: en un caso, el tope solo es aceptable si el caso lo declara en
     *   `Caso.topes` (parte de la lección); si no, es un defecto de calibración y
     *   un test lo detecta. Con el caso abierto, el aviso solo sale en los declarados.
     */
    casos?: 'libres' | 'declarados';
  };
}

export type NivelCorreccion = 'riesgo' | 'precaucion';

/**
 * Fase N6 (R12–R14 de docs/natremia/revision-n6-fable.md): en «horas» con
 * partida crónica, si la célula del cerebro, adaptada, se encoge por debajo de
 * su tamaño (flecha «↓» o «↓↓»), sale el aviso. Su nivel depende de la
 * natremia de partida (el riesgo real es mayor cuanto más baja estaba). Con la
 * natremia de partida normal o alta no sale (sin aviso en la hipernatremia).
 */
export interface CorreccionRapida {
  /** Nodo de la célula del cerebro. */
  celula: string;
  /** Nodo de la natremia (su valor en la partida decide el nivel). */
  natremia: string;
  /** Niveles, por la flecha de la natremia de partida. */
  /**
   * Niveles, por la flecha de la natremia de partida; vale el primero que cumple.
   * Revisión de la N8 (U3): con `subidaMinima`, el nivel exige además que la
   * natremia haya subido al menos eso (en unidades del modelo) desde la partida.
   */
  niveles: { nivel: NivelCorreccion; natremiaPartida: Flecha[]; subidaMinima?: number; titulo: string; texto: string }[];
  /** Frases que respaldan el aviso (se cotejan como las de las relaciones). */
  fuentes: Frase[];
}

/**
 * Fase N7 (S15–S17 de docs/natremia/revision-n7-fable.md): un solo nivel. Sale
 * en «horas» con la prueba por encima de 0, si la natremia final es «↓» o
 * menos y la de partida era «=». Con una partida ya baja, el aviso es el que
 * toque de la N6.
 */
export interface HiponatremiaEjercicio {
  /** Nodo de la prueba de resistencia. */
  prueba: string;
  /**
   * Revisión de la N7c (D3): nodo de la bebida de la prueba. Con él, el aviso
   * exige además beber por encima de «según la sed» (0): sin beber de más, la
   * prueba sola nunca da «↓», y una hiponatremia que no es del ejercicio (una
   * desmopresina, por ejemplo) no debe dar este aviso.
   */
  bebida?: string;
  /** Nodo de la natremia. */
  natremia: string;
  titulo: string;
  texto: string;
  /** Frases que respaldan el aviso (se cotejan como las de las relaciones). */
  fuentes: Frase[];
}

/**
 * Fase IC6b (J8 de docs/insuficiencia-cardiaca/revision-ic6-fable.md): sale
 * con el potasio en «↑↑» (desde `umbral`) y el fármaco que lo retiene girado
 * (desde `dosisMinima`). Mira el potasio y el fármaco, no la combinación: en el
 * modelo el IECA no suma al potasio, y el texto cuenta la combinación como
 * hecho clínico.
 */
export interface PotasioAlto {
  /** Nodo del potasio. */
  potasio: string;
  /** Fármaco que retiene potasio (el antagonista de mineralocorticoides). */
  farmaco: string;
  umbral: number;
  dosisMinima: number;
  titulo: string;
  texto: string;
  /** Frases que respaldan el aviso (se cotejan como las de las relaciones). */
  fuentes: Frase[];
}

/** Fase IC7b: por qué no está indicada la sesión (o el programa de entrenamiento). */
export type MotivoSesionNoIndicada = 'tope' | 'entrenamiento' | 'estenosis';

/**
 * Fase IC7b (X17 y X18 de docs/insuficiencia-cardiaca/revision-ic7-fable.md):
 * la sesión no está indicada. Mira el paciente en reposo (con la sesión, el
 * `base` del resultado):
 * - `tope`: con la sesión («durante» o «al terminar»), si en reposo algún nodo
 *   de `nodosTope` (el sodio o el agua) está en el tope del tema, lo declare el
 *   caso o no. Es el paciente descompensado: no llega a un equilibrio.
 * - `entrenamiento`: con la rueda de entrenamiento por encima de 0 y el mismo tope.
 * - `estenosis`: con la sesión, la estenosis aórtica desde `estenosis.minimo` y
 *   la presión de llenado de reposo desde `estenosis.umbral` («↑» o más).
 */
export interface SesionNoIndicada {
  sesion: string;
  entrenamiento: string;
  nodosTope: string[];
  estenosis: { causa: string; minimo: number; presionLlenado: string; umbral: number };
  textos: Record<MotivoSesionNoIndicada, { titulo: string; texto: string }>;
  /** Frases que respaldan el aviso (se cotejan como las de las relaciones). */
  fuentes: Frase[];
}

/**
 * Fase IC7b (X19): la presión no sube con el esfuerzo. Solo «durante», con
 * tres condiciones: la sesión desde `sesionMinima` («moderada»); la sistólica
 * sube menos de `subidaMaxima` desde el reposo, o baja; y el gasto de la sesión
 * no llega a `gastoMaximo` («↑»).
 */
export interface PresionNoSube {
  sesion: string;
  pas: string;
  gc: string;
  sesionMinima: number;
  subidaMaxima: number;
  gastoMaximo: number;
  titulo: string;
  texto: string;
  fuentes: Frase[];
}

/** Fase G6c (J15): grados del aviso de hipoglucemia. El segundo no se llama «grave»: grave es la que necesita ayuda de otra persona. */
export type NivelHipoglucemia = 'hipoglucemia' | 'importante';

/**
 * Fase G6c (J15 de docs/glucemia/revision-g6-fable.md): aviso de hipoglucemia
 * con un fármaco que la da. Sale con la glucemia desde el umbral de un nivel
 * (el más bajo que se cumpla) y alguno de `farmacos` desde `dosisMinima`, en
 * cualquier escala.
 */
export interface Hipoglucemia {
  glucemia: string;
  farmacos: string[];
  dosisMinima: number;
  /** De más grave a menos: vale el primero cuyo umbral alcanza la glucemia. */
  niveles: { nivel: NivelHipoglucemia; umbral: number; titulo: string; texto: string }[];
  /**
   * Fase G7c (X15 de docs/glucemia/revision-g7-fable.md): título y texto de cada
   * grado con «Durante» o «Al terminar» (qué hacer en la sala). Sin él, los de siempre.
   */
  sesion?: Record<NivelHipoglucemia, { titulo: string; texto: string }>;
  fuentes: Frase[];
}

/** Fase G7c (X12, X13): por qué no se empieza la sesión. */
export type MotivoNoEmpezar = 'glucosaMuyBaja' | 'glucosaBaja' | 'cetonasGlucosaAlta' | 'cetonas';

/**
 * Fase G7c (X12–X16 de docs/glucemia/revision-g7-fable.md): la sesión de
 * ejercicio en la glucemia. Con la sesión girada (`sesion` > 0):
 * - «No empezar» (`avisoNoEmpezar`), en cualquier momento: la glucosa de justo
 *   antes de empezar (el estado «sin la sesión», X3) desde `glucosaBaja`, en dos
 *   grados (X12, sin condición de fármaco); o las cetonas de reposo desde
 *   `cetosis` en una persona con diabetes, con cualquier glucemia (X13): la
 *   glucemia, desde `hiperglucemia`, solo elige el texto. Con cetoacidosis en
 *   reposo no sale: ya está el aviso de cetonas.
 * - Nota de precaución (X14), en «Antes» y «Durante»: con la sesión desde
 *   `sesionMinima`, un fármaco que da hipoglucemia y la glucemia de antes de
 *   empezar por debajo del `hasta` de su tramo (y por encima de `glucosaBaja`).
 *   Dos tramos (K8 de docs/glucemia/revision-g7b-fable.md): con el déficit de
 *   insulina desde `precaucion.deficit.minimo` (la tipo 1), `tipo1`; los demás
 *   (la tipo 2 con insulina o sulfonilurea), `otros`.
 * - Nota de la hipoglucemia tardía (X16), «Al terminar»: la sesión desde
 *   `sesionMinima` y un fármaco que da hipoglucemia.
 * - Ninguna de las dos notas sale con un aviso de «no empezar» ni con
 *   cetoacidosis en reposo (K7).
 */
export interface SesionGlucemia {
  sesion: string;
  glucemia: string;
  cetonas: string;
  glucosaBaja: number;
  glucosaMuyBaja: number;
  cetosis: number;
  hiperglucemia: number;
  /** Persona con diabetes: alguna de estas causas desde `minimo`, o alguno de estos tratamientos girado. */
  diabetes: { causas: string[]; minimo: number; tratamientos: string[] };
  /** Fármacos que dan hipoglucemia (insulina y sulfonilurea), desde `dosisMinima`. */
  farmacos: string[];
  dosisMinima: number;
  sesionMinima: number;
  textos: Record<MotivoNoEmpezar, { titulo: string; texto: string }>;
  precaucion: {
    deficit: { causa: string; minimo: number };
    tipo1: { hasta: number; titulo: string; texto: string };
    otros: { hasta: number; titulo: string; texto: string };
  };
  tardia: { titulo: string; texto: string };
  /** Frases que respaldan los avisos y las notas (se cotejan como las de las relaciones). */
  fuentes: Frase[];
}

/** Fase G6c (J16): los avisos de cetonas. */
export type AvisoCetonas = 'cetosis-isglt2' | 'cetoacidosis' | 'euglucemica';

/**
 * Fase G6c (J16 de docs/glucemia/revision-g6-fable.md): avisos de cetonas. No
 * repiten la condición: `leer` es la lectura del indicador del tema (en la
 * glucemia, `mapaGlucosaCetonas`), con un solo corte de «euglucémica» para el
 * mapa y el aviso. La cetoacidosis sale sola; la euglucémica, en su lugar; la
 * cetosis con iSGLT2 (precaución), sin cetoacidosis, con el iSGLT2 desde
 * `dosisMinima`.
 */
export interface AvisosCetonas {
  leer: (valores: Readonly<Record<string, number>>) => { cetosis: boolean; cetoacidosis: boolean; euglucemica: boolean };
  isglt2: string;
  dosisMinima: number;
  textos: Record<AvisoCetonas, { titulo: string; texto: string }>;
  fuentes: Frase[];
}

/**
 * Aviso de interacción (fase 4): salta cuando están activas todas las entradas
 * de `todas`, al menos una de `alguna` (si la hay) y ninguna de `ninguna`.
 * Una entrada (causa o fármaco) cuenta como activa desde `causaActiva`.
 */
export interface Interaccion {
  id: string;
  /** Gravedad: «contraindicado» o «precaución»; «nota» en las notas entre causas (fase 6). */
  nivel: 'contraindicado' | 'precaucion' | 'nota';
  titulo: string;
  texto: string;
  todas: string[];
  alguna?: string[];
  ninguna?: string[];
  /** Además, al menos una de estas (fase 5: un fármaco y una sesión de ejercicio). */
  requiere?: string[];
  /** Fase 5: solo salta en estos momentos de la sesión de ejercicio. */
  momentos?: Momento[];
  /** Fase 6: extremo de la rueda que cuenta (1, el positivo; -1, el negativo), p. ej. sal alta o baja. */
  signo?: Record<string, 1 | -1>;
  /** Fase 6: fuentes de la nota (PMID y DOI), para la documentación y la revisión. */
  fuentes?: string[];
  /** Fase N8: fuentes con su frase literal (se cotejan como las de las relaciones). */
  frases?: Frase[];
  /** Fase N8: solo salta en estas escalas (el suero fisiológico, en «horas»). */
  escalas?: Escala[];
  /** Fase 7: solo salta con estas variantes de la causa (nodo → variantes). */
  variantes?: Record<string, string[]>;
}

export interface ParametrosMotor {
  /** Amortiguación de los nodos rápidos en cada iteración (0–1). */
  amortiguacion: number;
  /** Paso de integración de los acumuladores por iteración. */
  paso: number;
  /** Tiempo integrado en la escala «días» (en unidades del paso). */
  horizonteDias: number;
  /**
   * Fase N6: tiempo integrado en la escala «horas», desde la partida. Solo los
   * temas que lo tienen ofrecen la escala (R4: «horas» = las primeras 24 horas).
   */
  horizonteHoras?: number;
  /** Tolerancia de convergencia. */
  tolerancia: number;
  /** Iteraciones máximas. */
  maxIteraciones: number;
}

export type Estado = Record<string, number>;

/**
 * Reto (fase 6, modo reto): un paciente con las causas ocultas. El estudiante
 * deduce cuáles son a partir de la presión, los mecanismos y la analítica.
 */
export interface Reto {
  id: number;
  /**
   * Una causa, dos causas (en la IC8, «más de una»), una causa con un fármaco ya
   * puesto, el día de la prueba (fase N8) o una sesión o un entrenamiento
   * (fase IC8, P5 de docs/insuficiencia-cardiaca/propuesta-ic8.md).
   */
  nivel: 'una' | 'dos' | 'farmaco' | 'prueba' | 'ejercicio';
  causas: Record<string, number>;
  /** Fármacos que ya toma el paciente (se ven en su pestaña). */
  farmacos?: Record<string, number>;
  /** Fase 7: variantes de las causas (las que faltan, la primera). */
  variantes?: Variantes;
  enunciado: string;
  /** Pistas que se destapan una a una. */
  pistas: string[];
  /** «Lo que lo delataba», al corregir. */
  delata: string[];
  /** Flechas que delatan la causa, en la escala del reto: se marcan al corregir y los tests las vigilan. */
  claves: Record<string, Flecha>;
  /** Fase N8: escala en la que se abre el reto y se calculan sus claves (sin ella, estado estable). */
  escala?: Escala;
  /** Fase N8: partida de «horas» (sin ella, la del tema: `entradasDelReto`). */
  partida?: Partida;
  /**
   * Fase IC8 (P1 y T1 de docs/insuficiencia-cardiaca/revision-ic8-fable.md):
   * momento de la sesión en el que se abre el reto y se calculan sus claves
   * (sin él, «antes»: el reposo).
   */
  momento?: Momento;
  /** Fase N8: ruedas de ejercicio del paciente (el día de la prueba, en «horas»). */
  ejercicio?: Record<string, number>;
  /**
   * Fase IC8d (apartado 5 de docs/insuficiencia-cardiaca/revision-ic8c-fable.md):
   * frases de PubMed que respaldan un dato del enunciado o de la solución que no
   * está en las fichas. Se cotejan como `Caso.fuentes` y salen en el documento de fuentes.
   */
  fuentes?: Frase[];
  /**
   * Fase N8 (T2 de la revisión): ruedas de ejercicio que no se ven durante el
   * reto y son parte de la respuesta, como una causa más (la bebida de la prueba).
   */
  ocultas?: string[];
  /**
   * Retos por enlace: el reto lo ha hecho un profesor con «Compartir». Lleva su
   * explicación al corregir y puede llevar ejercicio, momento y escala; las
   * claves y la pista salen del modelo al abrirlo.
   */
  profesor?: {
    explicacion: string;
    ejercicio: Record<string, number>;
    momento: Momento;
    escala: Escala;
    /** Revisión de la N8 (5.2): partida de «Horas» con la que se calcularon las claves. */
    partida?: Partida;
  };
}

export interface CorreccionReto {
  resultado: 'acierto' | 'parcial' | 'fallo';
  aciertos: string[];
  /** Elegidas que no son causas del reto. */
  sobran: string[];
  /** Causas del reto que no se eligieron. */
  faltan: string[];
}
