import type { Escala, Estado, Momento } from '../motor/tipos';

/**
 * Dibujo central de un tema (fase N5): los vasos de la hipertensión o los
 * compartimentos de agua de la natremia. La página y la distribución de móvil
 * solo conocen esta interfaz.
 */
export interface VistaCentral {
  raiz: HTMLElement;
  /** Contenedor de los dibujos: la página añade aquí la lista de propiedades («Cómo leerla»). */
  cuerpo: HTMLElement;
  /** «Cómo leerlos»: botón, explicación plegable y nota final (en el móvil van a una hoja). */
  botonLeer: HTMLButtonElement;
  textoLeer: HTMLElement;
  notaVasos: HTMLElement;
  /** «Rotular capas» (solo los vasos). */
  botonCapas?: HTMLButtonElement;
  ponerCapas?(activo: boolean): void;
  /** Nombre del dibujo en la barra plegada del móvil («Vasos»). */
  nombre: string;
  /** Título de la hoja «Cómo leer…» del móvil. */
  tituloLectura: string;
  /** Nombre accesible de la lista de propiedades. */
  etiquetaLista: string;
  /** Resumen corto para la barra del dibujo plegado en el móvil. */
  resumen: string;
  poner(valores: Estado, ctx: ContextoVista): void;
  /**
   * Fase N7c: valor que el dibujo calcula para una fila de «Cómo leerla» con
   * `deVista` (la bebida: lo que se bebe, de −1 a +1), tras el último `poner`.
   * `texto` sustituye a la flecha («sin agua», o «?» con la bebida oculta del
   * reto, Y18 de la N8c). Con `oculta`, la fila no se enseña (el sudor, cuando
   * no se dibuja).
   */
  valorLista?(de: 'bebida' | 'sudor'): { valor: number; texto?: string; oculta?: boolean; retoOculta?: boolean } | undefined;
  /** Fase N6c: aviso junto al dibujo (corrección rápida, junto a la célula del cerebro); null lo quita. */
  ponerAviso?(aviso: HTMLElement | null): void;
}

/** Lo que el dibujo necesita además de los valores: la escala y las causas (la glucosa, las pérdidas). */
export interface ContextoVista {
  escala: Escala;
  entradas: Record<string, number>;
  /**
   * Y18 de la revisión de la N8c: en un reto sin corregir con una rueda oculta
   * (la bebida del día de la prueba), el dibujo no enseña lo que se bebe:
   * «Bebida ?», gotas al ritmo normal y «?» en su fila. La sed se queda.
   */
  bebidaOculta?: boolean;
  /**
   * Y1 de la revisión de la IC8c: en un reto sin corregir, los rótulos del dibujo
   * no nombran la causa («estrecha» en la válvula aórtica, «fibrila» en la
   * aurícula). La forma del dibujo no cambia: leerla es el reto.
   */
  causasOcultas?: boolean;
  /** Fase G7c: momento de la sesión de ejercicio (sin él, «antes»). */
  momento?: Momento;
  /** Fase G7c (M1): lo que la sesión pone encima del reposo actúa (la sesión, o «Antes» con algo encima). */
  encimaSesion?: boolean;
  /** G7e (D1 de docs/glucemia/revision-g7b-fable.md): «Al terminar», la captación del músculo justo antes de empezar. */
  captacionAntes?: number;
}

/**
 * Indicador principal bajo el dibujo central: el dial de presión o el de
 * natremia. La leyenda lleva botones `.leyenda[data-ficha]` (claves del reto).
 */
export interface IndicadorPrincipal {
  raiz: HTMLElement;
  /** `base`: en una sesión de ejercicio, el paciente en reposo. */
  poner(v: Estado, base?: Estado): void;
  marcarFuera(saturado: (id: string) => boolean, marcar: (el: Element, si: boolean) => void): void;
  /** Lo que se anuncia al lector de pantalla tras un cambio (sin la escala). */
  anuncio(v: Estado): string;
  /**
   * Fase IC5 (el perfil hemodinámico): estela de las escalas anteriores a la
   * elegida, con las mismas causas. La página la calcula después de pintar.
   */
  ponerEstela?(puntos: { escala: Escala; valores: Estado }[], escala: Escala, actual?: string): void;
  /**
   * Revisión de la IC5 (P2): lo que el indicador pone en la cabecera del dibujo
   * central (la etiqueta del cuadrante del perfil, que baja hasta el plano).
   */
  etiquetaCabecera?: HTMLElement;
  /** Pastilla del móvil cuando el dial sale de la vista: su contenido y cómo se actualiza. */
  pastilla: { nodos: Node[]; poner(v: Estado): string };
}
