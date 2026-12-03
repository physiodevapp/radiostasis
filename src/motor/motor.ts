import type {
  Escala,
  Estado,
  Flecha,
  Modelo,
  Momento,
  Nodo,
  ParametrosMotor,
  Partida,
  Relacion,
  RelacionBloquea,
  RelacionModula,
  RelacionSuma,
  Variantes,
} from './tipos';

// Fase N6: «horas» entre «minutos» y «días». Las tres de siempre conservan su orden relativo.
const ORDEN_ESCALA: Record<Escala, number> = { minutos: 0, horas: 1, dias: 2, estable: 3 };

/** Umbrales de las flechas (modelo v2.1). */
export const UMBRAL_IGUAL = 0.15;
export const UMBRAL_DOBLE = 0.5;

export function flecha(v: number): Flecha {
  const a = Math.abs(v);
  if (a < UMBRAL_IGUAL) return '=';
  if (a < UMBRAL_DOBLE) return v > 0 ? '↑' : '↓';
  return v > 0 ? '↑↑' : '↓↓';
}

/**
 * ¿Actúa la relación en esta escala de tiempo? Fase N6: «horas» es un tramo de
 * «días» puesto sobre una partida, así que en «horas» actúan las de minutos y
 * días y, además, las propias de «horas» (los sueros, con `tiempo` y `hasta` en
 * «horas»: solo actúan ahí). Las de estado estable no actúan: en la partida
 * crónica se congelan aparte (ver `compilar`).
 */
export function relacionActiva(r: Relacion, escala: Escala): boolean {
  if (r.tipo !== 'suma') return true;
  const e = escala === 'horas' && r.tiempo !== 'horas' ? ORDEN_ESCALA.dias : ORDEN_ESCALA[escala];
  if (ORDEN_ESCALA[r.tiempo] > e) return false;
  if (r.hasta && e > ORDEN_ESCALA[r.hasta]) return false;
  return true;
}

/**
 * Origen tal como lo ve una relación bloqueada `b` (0–1) por un fármaco.
 * `basal`: si el origen tiene tono normal (mecanismos) se corta también ese
 * tono, (1 + x)(1 − b) − 1; si es una causa, solo la desviación, x (1 − b).
 */
export function origenBloqueado(x: number, b: number, basal: boolean): number {
  if (b <= 0) return x;
  return basal ? (1 + x) * (1 - b) - 1 : x * (1 - b);
}

/** Entrada efectiva de una relación de suma a partir del valor del origen. */
export function entradaEfectiva(r: RelacionSuma, x: number): number {
  let u = x;
  if (r.umbral !== undefined) {
    if (r.umbral < 0) u = x < r.umbral ? x - r.umbral : 0;
    else u = x > r.umbral ? x - r.umbral : 0;
  }
  if (u === 0) return 0;
  const peso = u < 0 && r.intensidadNegativa !== undefined ? r.intensidadNegativa : r.intensidad;
  return (r.signo === '+' ? 1 : -1) * peso * u;
}

/** Variante elegida de un nodo: la de `variantes` si existe; si no, la primera. */
export function varianteDe(modelo: Modelo, nodo: string, variantes: Variantes = {}): string | undefined {
  const lista = modelo.nodos.find((n) => n.id === nodo)?.variantes;
  if (!lista?.length) return undefined;
  const v = variantes[nodo];
  return lista.some((x) => x.id === v) ? v : lista[0].id;
}

/**
 * Fase 7: el modelo con las variantes elegidas. Quita las relaciones que no
 * actúan en esa variante y pone el peso propio de las que lo cambian. Las
 * relaciones que quedan ya no llevan `variante`, así que aplicarla dos veces da
 * lo mismo. La vista (fichas, aportes) usa este modelo para enseñar las
 * relaciones que actúan de verdad.
 */
export function aplicarVariantes(modelo: Modelo, variantes: Variantes = {}): Modelo {
  if (!modelo.relaciones.some((r) => r.variante)) return modelo;
  const relaciones: Relacion[] = [];
  for (const r of modelo.relaciones) {
    if (!r.variante) {
      relaciones.push(r);
      continue;
    }
    const v = varianteDe(modelo, r.variante.nodo, variantes);
    if (v === undefined) throw new Error(`Relación ${r.n}: el nodo «${r.variante.nodo}» no tiene variantes`);
    if (r.variante.solo && !r.variante.solo.includes(v)) continue;
    const { variante, ...resto } = r;
    const peso = variante.intensidad?.[v];
    if (peso !== undefined) {
      if (resto.tipo !== 'suma') throw new Error(`Relación ${r.n}: solo una relación de suma cambia de peso`);
      relaciones.push({ ...resto, intensidad: peso });
    } else relaciones.push(resto as Relacion);
  }
  return { ...modelo, relaciones };
}

const clamp = (v: number, [min, max]: [number, number]) => Math.min(max, Math.max(min, v));

export interface Resultado {
  valores: Estado;
  iteraciones: number;
  convergido: boolean;
  /**
   * Fase 5, solo con una sesión de ejercicio («durante» o «despues»): el mismo
   * paciente en reposo, en estado estable («antes»), del que parte la sesión.
   * Fase N6, en «horas»: la partida (las causas sin tratamientos, en «días» o
   * en estado estable).
   */
  base?: Estado;
  /**
   * Fase G7c (X2 de docs/glucemia/revision-g7-fable.md): solo en la sesión de un
   * tema con `sesion.encima`. El paciente justo antes de empezar: el reposo con
   * lo de encima (la comida, el bolo, los hidratos) y sin ejercicio. Es lo que
   * enseña «Antes» con algo encima (X3) y la referencia de «frente a lo mismo
   * sin la sesión» (X4). Sin nada encima, el reposo (`base`).
   */
  sinSesion?: Estado;
}

export interface OpcionesSimulacion {
  /** Sustituye parámetros del motor (para pruebas y calibración). */
  parametros?: Partial<ParametrosMotor>;
  /**
   * Fase 5: momento de una sesión de ejercicio. Con «durante» o «despues» la
   * escala no cuenta: se calcula el estado estable del paciente sin la sesión y,
   * encima, la respuesta de minutos (ver `simular`).
   */
  momento?: Momento;
  /** Fase 7: variantes de las causas (las que faltan, la primera). */
  variantes?: Variantes;
  /** Fase N6, solo en «horas»: partida aguda («días») o crónica (estado estable). Por defecto, crónica. */
  partida?: Partida;
}

/** Ids de los nodos de la sesión: origen de alguna relación con `momento`. */
export function nodosSesion(modelo: Modelo): Set<string> {
  return new Set(modelo.relaciones.filter((r) => r.momento).map((r) => r.origen));
}

/**
 * Cómo actúa una relación de suma sobre la sesión de ejercicio:
 * - `normal`: con el valor actual de su origen (relaciones de minutos);
 * - `congelada`: con el valor de reposo de su origen (relaciones de días o de
 *   estado estable: no les da tiempo a cambiar en una sesión);
 * - `desviacion`: sobre el cambio respecto al reposo (relaciones que se
 *   reajustan, como el barorreflejo: en la hipertensión mantenida su punto de
 *   ajuste es la presión del paciente, no la normal).
 */
type ModoSesion = 'normal' | 'congelada' | 'desviacion';

/** Estructura precompilada de un modelo para una escala: evita recalcular en cada iteración. */
interface Compilado {
  nodos: Nodo[];
  entradas: Map<string, RelacionSuma[]>;
  fijas: Map<string, string[]>;
  /** Factor de modulación por número de relación: id del nodo que la modula. */
  moduladores: Map<number, Modulador[]>;
  /** Bloqueos por número de relación: fármaco y fracción con la dosis plena. */
  bloqueos: Map<number, Bloqueo[]>;
  /** Relaciones cuyo origen tiene tono normal (no es una causa). */
  basal: Set<number>;
  /** Solo en una sesión de ejercicio: cómo actúa cada relación (las que faltan, `normal`). */
  modo: Map<number, ModoSesion>;
  /**
   * Fase IC6b (J2): en «horas», una relación congelada ve su origen con las
   * dosis de la partida (`base`), no con las de hoy: un bloqueo sobre lo que es
   * lento tampoco cambia en horas. En la sesión de ejercicio, no (la
   * hipertensión tiene allí bloqueos sobre relaciones lentas).
   */
  dosisDePartida: boolean;
}

/** Un `modula` compilado: origen, peso con signo y si solo actúa por debajo de 0 (fase N7). */
interface Modulador {
  origen: string;
  k: number;
  soloNegativo?: boolean;
}

/**
 * Factor por el que un `modula` multiplica las relaciones que modula:
 * máx(0, 1 + k × origen), con k = ± intensidad. Fase N7 (S5): con
 * `soloNegativo`, el origen solo cuenta por debajo de 0.
 */
export function factorModula(r: RelacionModula, origen: number): number {
  const k = (r.signo === '-' ? -1 : 1) * (r.intensidad ?? 1);
  return Math.max(0, 1 + k * (r.soloNegativo ? Math.min(0, origen) : origen));
}

interface Bloqueo {
  farmaco: string;
  maximo: number;
  soloExceso?: boolean;
}

/** Fracción bloqueada de la relación `n` con las dosis de `x` (0 si ninguna). */
function fraccionBloqueada(lista: Bloqueo[] | undefined, x: Estado, soloExceso = false): number {
  if (!lista) return 0;
  let b = 0;
  for (const { farmaco, maximo, soloExceso: s } of lista) if (!!s === soloExceso) b += Math.max(0, x[farmaco] ?? 0) * maximo;
  return Math.min(1, b);
}

/** Origen visto por la relación `n` con sus bloqueos: primero los normales y después los de «solo exceso». */
function origenVisto(lista: Bloqueo[] | undefined, origen: number, dosis: Estado, basal: boolean): number {
  const v = origenBloqueado(origen, fraccionBloqueada(lista, dosis), basal);
  const e = fraccionBloqueada(lista, dosis, true);
  return v > 0 && e > 0 ? v * (1 - e) : v;
}

function compilar(modeloTema: Modelo, escala: Escala, momento: Momento = 'antes', partida?: Partida): Compilado {
  // Sin variantes elegidas, las de siempre (las relaciones con `variante` nunca entran sin resolver).
  const modelo = aplicarVariantes(modeloTema);
  const sesion = momento !== 'antes';
  // M1 (X2.1): en la sesión no actúan las de «minutos» que salen de lo que va encima.
  const encima = new Set(sesion ? modelo.sesion?.encima ?? [] : []);
  const modo = new Map<number, ModoSesion>();
  const ids = new Set(modelo.nodos.map((n) => n.id));
  const entradas = new Map<string, RelacionSuma[]>();
  const fijas = new Map<string, string[]>();
  const moduladores = new Map<number, Modulador[]>();
  const bloqueos = new Map<number, Bloqueo[]>();
  const tipoDe = new Map(modelo.nodos.map((n) => [n.id, n.tipo]));
  const basal = new Set<number>();
  const numeros = new Set(modelo.relaciones.map((r) => r.n));
  for (const r of modelo.relaciones) {
    if (!ids.has(r.origen)) throw new Error(`Relación ${r.n}: origen desconocido «${r.origen}»`);
    if (r.tipo !== 'modula' && !ids.has(r.destino))
      throw new Error(`Relación ${r.n}: destino desconocido «${r.destino}»`);
    // Las relaciones de un momento de la sesión solo actúan en ese momento.
    if (r.momento && r.momento !== momento) continue;
    if (r.tipo === 'suma' && r.hasta === 'minutos' && encima.has(r.origen)) continue;
    if (r.tipo === 'bloquea') {
      if (!bloqueoEnEscala(r, escala, momento)) continue;
      for (const n of r.relaciones) {
        if (!numeros.has(n)) throw new Error(`Relación ${r.n}: bloquea la ${n}, que no existe`);
        bloqueos.set(n, [...(bloqueos.get(n) ?? []), { farmaco: r.origen, maximo: r.maximo, soloExceso: r.soloExceso }]);
      }
      continue;
    }
    if (r.tipo === 'suma' && tipoDe.get(r.origen) !== 'causa') basal.add(r.n);
    if (escala === 'horas' && r.tipo === 'suma' && r.tiempo === 'estable') {
      // Fase N6 (R2): en horas no cambian (osmolitos, escape de la ADH…). En la
      // partida crónica actúan con el valor de partida de su origen; en la
      // aguda, que sale de «días», siguen apagadas.
      if (partida !== 'cronica') continue;
      modo.set(r.n, 'congelada');
    } else if (sesion) {
      // En la sesión actúan todas, pero las lentas con el valor de reposo.
      if (r.tipo === 'suma') {
        if (r.hasta) modo.set(r.n, 'desviacion');
        else if (!r.momento && ORDEN_ESCALA[r.tiempo] > ORDEN_ESCALA.minutos) modo.set(r.n, 'congelada');
      }
    } else if (!relacionActiva(r, escala)) continue;
    if (r.tipo === 'suma') {
      const lista = entradas.get(r.destino) ?? [];
      lista.push(r);
      entradas.set(r.destino, lista);
    } else if (r.tipo === 'fija') {
      fijas.set(r.destino, [...(fijas.get(r.destino) ?? []), r.origen]);
    } else {
      const k = (r.signo === '-' ? -1 : 1) * (r.intensidad ?? 1);
      const m: Modulador = { origen: r.origen, k, ...(r.soloNegativo ? { soloNegativo: true } : {}) };
      for (const n of r.relaciones) moduladores.set(n, [...(moduladores.get(n) ?? []), m]);
    }
  }
  return { nodos: modelo.nodos, entradas, fijas, moduladores, bloqueos, basal, modo, dosisDePartida: escala === 'horas' && !sesion };
}

/**
 * Fase IC6b (J9): ¿actúa el bloqueo en esta escala? Sin `desde`, siempre. Con
 * `desde`, desde esa escala («horas» cuenta como «días») y siempre en la sesión
 * de ejercicio, que parte del estado estable.
 */
export function bloqueoEnEscala(r: RelacionBloquea, escala: Escala, momento: Momento = 'antes'): boolean {
  if (!r.desde || momento !== 'antes') return true;
  return ORDEN_ESCALA[r.desde] <= ORDEN_ESCALA[escala === 'horas' ? 'dias' : escala];
}

/** Fase IC6b (J2): ¿está congelada la relación en «horas»? (las de estado estable). */
export const congeladaEnHoras = (r: Relacion): boolean => r.tipo === 'suma' && r.tiempo === 'estable';

/**
 * Relaja los nodos rápidos e integra los acumuladores desde el estado `x` (lo
 * cambia). Con `pasos`, los acumuladores se integran solo ese número de pasos
 * y después se congelan mientras el resto se relaja («días», «horas»); sin él,
 * se itera hasta que todo deja de cambiar. `base`: el estado de partida, para
 * las relaciones congeladas (sesión de ejercicio, «horas»).
 */
function integrar(c: Compilado, x: Estado, p: ParametrosMotor, pasos?: number, base?: Estado): { iteraciones: number; convergido: boolean } {
  const rapidos = c.nodos.filter((n) => n.calculo === 'suma');
  const acumuladores = c.nodos.filter((n) => n.calculo === 'acumulador');
  const derivados = c.nodos.filter((n) => n.calculo === 'derivado');

  const estaFijado = (id: string) => (c.fijas.get(id) ?? []).some((o) => Math.abs(x[o]) > 1e-9);

  const aplicarDerivadosYFijas = () => {
    for (const n of derivados) {
      let v = 0;
      for (const [id, w] of Object.entries(n.formula ?? {})) v += w * x[id];
      x[n.id] = clamp(v, n.rango);
    }
    for (const [destino, origenes] of c.fijas) {
      for (const o of origenes) if (Math.abs(x[o]) > 1e-9) x[destino] = x[o];
    }
  };

  /** Una iteración de los nodos rápidos; devuelve el mayor cambio. */
  const pasoRapido = (): number => {
    const objetivo: Estado = {};
    const libres = rapidos.filter((n) => !estaFijado(n.id));
    for (const n of libres) objetivo[n.id] = clamp(Math.tanh(sumaEntradas(c, n.id, x, base)), n.rango);
    let maxCambio = 0;
    for (const n of libres) {
      const nuevo = x[n.id] + p.amortiguacion * (objetivo[n.id] - x[n.id]);
      maxCambio = Math.max(maxCambio, Math.abs(nuevo - x[n.id]));
      x[n.id] = nuevo;
    }
    const antes = derivados.map((n) => x[n.id]);
    aplicarDerivadosYFijas();
    derivados.forEach((n, i) => (maxCambio = Math.max(maxCambio, Math.abs(x[n.id] - antes[i]))));
    return maxCambio;
  };

  /** Una iteración de los acumuladores; devuelve el mayor flujo neto. */
  const pasoAcumuladores = (): number => {
    let maxFlujo = 0;
    for (const n of acumuladores) {
      const neto = sumaEntradas(c, n.id, x, base);
      const nuevo = clamp(x[n.id] + p.paso * neto, n.rango);
      // Un acumulador saturado contra su límite cuenta como detenido.
      maxFlujo = Math.max(maxFlujo, Math.abs(nuevo - x[n.id]) / p.paso);
      x[n.id] = nuevo;
    }
    return maxFlujo;
  };

  aplicarDerivadosYFijas();
  let it = 0;
  let convergido = false;

  // Las fijas se aplican antes de la primera iteración: el resto parte de ellas.
  while (it < p.maxIteraciones) {
    it++;
    const cambio = pasoRapido();
    if (pasos !== undefined && it > pasos) {
      // Fin del horizonte: se congelan los acumuladores y se relaja el resto.
      if (cambio < p.tolerancia) {
        convergido = true;
        break;
      }
      continue;
    }
    const flujo = pasoAcumuladores();
    if (pasos === undefined && cambio < p.tolerancia && flujo < p.tolerancia) {
      convergido = true;
      break;
    }
  }
  return { iteraciones: it, convergido };
}

/** `base`: el reposo del que parte una sesión de ejercicio (solo en la sesión). */
function sumaEntradas(c: Compilado, id: string, x: Estado, base?: Estado): number {
  let s = 0;
  for (const r of c.entradas.get(id) ?? []) {
    const lista = c.bloqueos.get(r.n);
    const basal = c.basal.has(r.n);
    const modo = base ? c.modo.get(r.n) ?? 'normal' : 'normal';
    const origen = modo === 'congelada' ? base![r.origen] : x[r.origen];
    // J2: en «horas», lo congelado con las dosis de la partida.
    const dosis = modo === 'congelada' && c.dosisDePartida ? base! : x;
    let e = entradaEfectiva(r, origenVisto(lista, origen, dosis, basal));
    if (modo === 'desviacion') e -= entradaEfectiva(r, origenVisto(lista, base![r.origen], x, basal));
    for (const m of c.moduladores.get(r.n) ?? []) e *= Math.max(0, 1 + m.k * (m.soloNegativo ? Math.min(0, x[m.origen]) : x[m.origen]));
    s += e;
  }
  return s;
}

/**
 * Simula el modelo con unas causas y una escala de tiempo.
 *
 * Los nodos rápidos (`suma`) se relajan con amortiguación hacia tanh(Σ entradas).
 * Los acumuladores integran sus entradas con un paso mucho menor, de modo que los
 * nodos rápidos están casi en equilibrio en cada instante. En «estado estable» se
 * itera hasta que todo deja de cambiar; en «días» se integra un horizonte finito
 * (la fase de retención todavía no ha terminado); en «minutos» los acumuladores no
 * tienen entradas activas y se quedan en 0. En «horas» (fase N6), un horizonte
 * corto de tratamiento sobre una partida (ver `simularHoras`).
 */
export function simular(
  modeloTema: Modelo,
  causas: Record<string, number>,
  escala: Escala,
  opciones: OpcionesSimulacion = {},
): Resultado {
  const modelo = aplicarVariantes(modeloTema, opciones.variantes);
  const momento = opciones.momento ?? 'antes';
  if (momento !== 'antes') return simularSesion(modelo, causas, momento, opciones);
  if (escala === 'horas') return simularHoras(modelo, causas, opciones);
  // Fase N7 (S4): en un tema con «horas», las ruedas de ejercicio «solo en horas» solo actúan ahí (IC7b, D1).
  if (tieneHoras(modelo)) causas = sinEjercicio(modelo, causas);
  const p = { ...modelo.parametros, ...opciones.parametros };
  const c = compilar(modelo, escala);
  const x = estadoInicial(c, causas);
  const pasos = escala === 'dias' ? Math.round(p.horizonteDias / p.paso) : undefined;
  const { iteraciones, convergido } = integrar(c, x, p, pasos);
  return { valores: { ...x }, iteraciones, convergido };
}

/** Todo en 0 salvo las entradas (causas, dosis), con su rango. Comprueba que existen. */
function estadoInicial(c: Compilado, entradas: Record<string, number>, desde?: Estado): Estado {
  const x: Estado = {};
  for (const n of c.nodos) {
    x[n.id] = n.calculo === 'entrada' ? clamp(entradas[n.id] ?? 0, n.rango) : desde?.[n.id] ?? 0;
  }
  for (const id of Object.keys(entradas)) {
    if (!(id in x)) throw new Error(`Causa desconocida «${id}»`);
  }
  return x;
}

/** Ids de los tratamientos (nodos `farmaco`). */
export const tratamientos = (modelo: Modelo): Set<string> => new Set(modelo.nodos.filter((n) => n.tipo === 'farmaco').map((n) => n.id));

/** Ids de los nodos de ejercicio. */
export const ejercicios = (modelo: Modelo): Set<string> => new Set(modelo.nodos.filter((n) => n.tipo === 'ejercicio').map((n) => n.id));

/**
 * Fase IC7b (D1 de docs/insuficiencia-cardiaca/propuesta-ic7.md, X2): ruedas de
 * ejercicio que solo actúan en «horas». Sale del dato, como los sueros: una
 * rueda lo es si tiene alguna relación de suma y todas llevan `hasta: 'horas'`
 * (los `modula` y los `bloquea` no cuentan). Las tres de la natremia lo cumplen
 * (la prueba, la bebida y el calor); la sesión y el entrenamiento de la fase 5,
 * no: actúan como en la hipertensión.
 */
export function ejerciciosSoloEnHoras(modelo: Modelo): Set<string> {
  return soloEnHoras(modelo, ejercicios(modelo));
}

/**
 * Fase G6c (J1 de docs/glucemia/revision-g6-fable.md): tratamientos que solo
 * actúan en «horas», con la misma regla que `ejerciciosSoloEnHoras` (alguna
 * relación de suma y todas con `hasta: 'horas'`; los `modula` y los `bloquea`
 * no cuentan): los sueros de la natremia, el asa y la nitroglicerina
 * intravenosas de la insuficiencia cardíaca y, en la glucemia, la insulina
 * rápida, el glucagón de rescate y la glucosa oral e intravenosa.
 */
export function tratamientosSoloEnHoras(modelo: Modelo): Set<string> {
  return soloEnHoras(modelo, tratamientos(modelo));
}

/** Los de `ids` con alguna relación de suma y todas con `hasta: 'horas'`. */
function soloEnHoras(modelo: Modelo, ids: Set<string>): Set<string> {
  const sumas = new Map<string, RelacionSuma[]>();
  for (const r of modelo.relaciones) if (r.tipo === 'suma' && ids.has(r.origen)) sumas.set(r.origen, [...(sumas.get(r.origen) ?? []), r]);
  return new Set([...ids].filter((id) => {
    const l = sumas.get(id);
    return !!l?.length && l.every((r) => r.hasta === 'horas');
  }));
}

/**
 * Lo que «horas» pone encima de la partida (fase N6; fase N7, S4): los
 * tratamientos y, en un tema con «horas», el ejercicio que solo actúa ahí (la
 * prueba, la bebida durante la prueba y el calor; IC7b, D1: no la sesión ni el
 * entrenamiento, que van en la partida). Fase IC6b (J3): y los desencadenantes
 * del tema (`Modelo.horas.desencadenantes`). La partida no los lleva.
 *
 * Fase G6c (J1 de docs/glucemia/revision-g6-fable.md): con
 * `horas.tratamientosEnPartida` (opcional, solo la glucemia), de los
 * tratamientos solo van encima los «solo en horas» (`tratamientosSoloEnHoras`);
 * los demás (la insulina basal y los fármacos de cada día) van en la partida:
 * el paciente ya los tomaba.
 */
export const encimaDeHoras = (modelo: Modelo): Set<string> =>
  new Set([
    ...(modelo.horas?.tratamientosEnPartida ? tratamientosSoloEnHoras(modelo) : tratamientos(modelo)),
    ...ejerciciosSoloEnHoras(modelo),
    ...(modelo.horas?.desencadenantes ?? []),
  ]);

/** Fase IC6b (J3): causas del tema que en «horas» se ponen encima de la partida (la fibrilación que empieza). */
export const desencadenantes = (modelo: Modelo): Set<string> => new Set(modelo.horas?.desencadenantes ?? []);

/** Las entradas sin las ruedas de ejercicio que solo actúan en «horas» (fase N7, S4; IC7b, D1). */
function sinEjercicio(modelo: Modelo, entradas: Record<string, number>): Record<string, number> {
  const e = ejerciciosSoloEnHoras(modelo);
  return e.size ? Object.fromEntries(Object.entries(entradas).filter(([id]) => !e.has(id))) : entradas;
}

/** ¿Ofrece el tema la escala «horas»? (fase N6: solo con `horizonteHoras`). */
export const tieneHoras = (modelo: Modelo): boolean => modelo.parametros.horizonteHoras !== undefined;

/**
 * Escala «horas» (fase N6, docs/natremia/revision-n6-fable.md, R1–R4). Las
 * primeras horas de un tratamiento puesto sobre un paciente que ya tiene su
 * trastorno, con el patrón de la sesión de ejercicio:
 *
 * 1. Partida: las causas sin tratamientos ni ejercicio (`encimaDeHoras`; en un
 *    tema con `horas.tratamientosEnPartida`, la glucemia, con los tratamientos
 *    de base, J1 de la G6), en
 *    «días» (aguda: menos de 48 h, la célula del cerebro sin adaptar) o en
 *    estado estable (crónica: adaptada).
 * 2. Encima, los tratamientos y el ejercicio (fase N7: con ruedas de ejercicio,
 *    «horas» es el día de la prueba, S3): desde la partida se integran los acumuladores
 *    (agua y sodio) durante `horizonteHoras` y después se relaja el resto.
 * 3. Lo lento no cambia en horas: las relaciones de estado estable (66, 75,
 *    228, 229) actúan con el valor de partida de su origen en la crónica y
 *    siguen apagadas en la aguda.
 *
 * Sin tratamientos, la partida crónica no cambia (está en equilibrio); la aguda
 * sigue avanzando (R3): un tratamiento en la aguda se compara con «las mismas
 * horas sin tratar», no con la partida. `base` es la partida.
 */
function simularHoras(modelo: Modelo, entradas: Record<string, number>, opciones: OpcionesSimulacion): Resultado {
  const p = { ...modelo.parametros, ...opciones.parametros };
  if (p.horizonteHoras === undefined) throw new Error(`El tema «${modelo.id}» no tiene la escala «horas»`);
  const partida = opciones.partida ?? 'cronica';
  const t = encimaDeHoras(modelo);
  const causas = Object.fromEntries(Object.entries(entradas).filter(([id]) => !t.has(id)));
  const base = simular(modelo, causas, partida === 'aguda' ? 'dias' : 'estable', { parametros: opciones.parametros }).valores;
  const c = compilar(modelo, 'horas', 'antes', partida);
  const x = estadoInicial(c, entradas, base);
  const { iteraciones, convergido } = integrar(c, x, p, Math.round(p.horizonteHoras / p.paso), base);
  return { valores: { ...x }, iteraciones, convergido, base };
}

/**
 * Sesión de ejercicio (fase 5). Una sesión dura minutos, pero el paciente que
 * la hace ya tiene su hipertensión establecida. Se calcula primero el estado
 * estable del paciente sin la sesión (causas, fármacos y entrenamiento) y,
 * encima, la respuesta de la sesión: actúan las relaciones de minutos y las del
 * momento elegido; las lentas se quedan con el valor de reposo de su origen, los
 * acumuladores (volemia) no cambian y las que se reajustan (barorreflejo)
 * actúan sobre el cambio respecto al reposo.
 */
function simularSesion(
  modelo: Modelo,
  entradas: Record<string, number>,
  momento: Exclude<Momento, 'antes'>,
  opciones: OpcionesSimulacion,
): Resultado {
  const p = { ...modelo.parametros, ...opciones.parametros };
  const sesion = nodosSesion(modelo);
  // M1 (fase G7c): el reposo tampoco lleva lo que la sesión pone encima.
  const encima = new Set(modelo.sesion?.encima ?? []);
  const reposo = Object.fromEntries(Object.entries(entradas).filter(([id]) => !sesion.has(id) && !encima.has(id)));
  const base = simular(modelo, reposo, 'estable', { parametros: opciones.parametros }).valores;
  const c = compilar(modelo, 'estable', momento);
  const r = relajarSesion(c, base, entradas, p);
  if (!modelo.sesion?.encima) return { ...r, base };
  // X2.2: «sin la sesión», el reposo con lo de encima y sin ejercicio (sin nada encima, el reposo).
  const conEncima = [...encima].some((id) => (entradas[id] ?? 0) !== 0);
  const sinSesion = conEncima
    ? relajarSesion(c, base, Object.fromEntries(Object.entries(entradas).filter(([id]) => !sesion.has(id))), p).valores
    : { ...base };
  return { ...r, base, sinSesion };
}

/** La respuesta de la sesión desde el reposo `base`, con las entradas dadas (las que faltan, a 0). */
function relajarSesion(c: Compilado, base: Estado, entradas: Record<string, number>, p: ParametrosMotor): Omit<Resultado, 'base'> {
  const x: Estado = { ...base };
  for (const n of c.nodos) if (n.calculo === 'entrada') x[n.id] = clamp(entradas[n.id] ?? 0, n.rango);

  const rapidos = c.nodos.filter((n) => n.calculo === 'suma');
  const derivados = c.nodos.filter((n) => n.calculo === 'derivado');
  const estaFijado = (id: string) => (c.fijas.get(id) ?? []).some((o) => Math.abs(x[o]) > 1e-9);
  let it = 0;
  let convergido = false;
  while (it < p.maxIteraciones) {
    it++;
    const objetivo: Estado = {};
    const libres = rapidos.filter((n) => !estaFijado(n.id));
    for (const n of libres) objetivo[n.id] = clamp(Math.tanh(sumaEntradas(c, n.id, x, base)), n.rango);
    let maxCambio = 0;
    for (const n of libres) {
      const nuevo = x[n.id] + p.amortiguacion * (objetivo[n.id] - x[n.id]);
      maxCambio = Math.max(maxCambio, Math.abs(nuevo - x[n.id]));
      x[n.id] = nuevo;
    }
    for (const n of derivados) {
      let v = 0;
      for (const [id, w] of Object.entries(n.formula ?? {})) v += w * x[id];
      const nuevo = clamp(v, n.rango);
      maxCambio = Math.max(maxCambio, Math.abs(nuevo - x[n.id]));
      x[n.id] = nuevo;
    }
    if (maxCambio < p.tolerancia) {
      convergido = true;
      break;
    }
  }
  return { valores: { ...x }, iteraciones: it, convergido };
}

/**
 * Fracción bloqueada de cada relación con unas dosis (para la ficha y la vista):
 * número de relación → fracción y fármacos que la bloquean. Con `escala`
 * (fase IC6b), como el motor: sin los bloqueos con `desde` que no actúan en
 * ella (J9) y, en «horas», sin las relaciones congeladas, que ven las dosis de
 * la partida (J2).
 */
export function bloqueosActivos(modelo: Modelo, valores: Estado, momento: Momento = 'antes', escala?: Escala): Map<number, { fraccion: number; farmacos: string[] }> {
  const m = new Map<number, { fraccion: number; farmacos: string[] }>();
  // J2: en «horas», lo congelado se ve con las dosis de la partida (sin tratamientos): no está bloqueado.
  const congeladas = escala === 'horas' && momento === 'antes'
    ? new Set(modelo.relaciones.filter(congeladaEnHoras).map((r) => r.n)) : new Set<number>();
  for (const r of modelo.relaciones) {
    if (r.tipo !== 'bloquea' || (valores[r.origen] ?? 0) <= 0) continue;
    if (r.momento && r.momento !== momento) continue;
    // J9: un bloqueo con `desde` no actúa antes de esa escala.
    if (escala && !bloqueoEnEscala(r, escala, momento)) continue;
    for (const n of r.relaciones) {
      if (congeladas.has(n)) continue;
      const a = m.get(n) ?? { fraccion: 0, farmacos: [] };
      a.fraccion = Math.min(1, a.fraccion + (valores[r.origen] ?? 0) * r.maximo);
      a.farmacos.push(r.origen);
      m.set(n, a);
    }
  }
  return m;
}

/**
 * Aporte de una relación de suma a su destino con unos valores, teniendo en
 * cuenta los bloqueos (sin moduladores). Para la ficha. Con `escala` (fase
 * IC6b), como el motor: los bloqueos con `desde` (J9) y, en «horas», lo
 * congelado con el origen y las dosis de la partida (`base`, J2).
 */
export function aporteRelacion(modelo: Modelo, r: RelacionSuma, valores: Estado, momento: Momento = 'antes', base?: Estado, escala?: Escala): number {
  const lista: Bloqueo[] = [];
  for (const b of modelo.relaciones)
    if (b.tipo === 'bloquea' && b.relaciones.includes(r.n) && (!b.momento || b.momento === momento) && (!escala || bloqueoEnEscala(b, escala, momento)))
      lista.push({ farmaco: b.origen, maximo: b.maximo, soloExceso: b.soloExceso });
  const basal = modelo.nodos.find((n) => n.id === r.origen)?.tipo !== 'causa';
  // J2: en «horas», una relación congelada, con el origen y las dosis de la partida.
  if (escala === 'horas' && momento === 'antes' && base && congeladaEnHoras(r))
    return entradaEfectiva(r, origenVisto(lista, base[r.origen] ?? 0, base, basal));
  // En la sesión, como en `simularSesion`: las lentas con el origen de reposo y
  // las que se reajustan, sobre el cambio respecto al reposo.
  const sesion = momento !== 'antes' && base;
  // M1 (fase G7c): en la sesión, la copia de «Minutos» de lo que va encima no actúa.
  if (sesion && r.hasta === 'minutos' && modelo.sesion?.encima?.includes(r.origen)) return 0;
  const lenta = sesion && !r.hasta && !r.momento && ORDEN_ESCALA[r.tiempo] > ORDEN_ESCALA.minutos;
  const x = lenta ? base[r.origen] ?? 0 : valores[r.origen] ?? 0;
  const e = entradaEfectiva(r, origenVisto(lista, x, valores, basal));
  return sesion && r.hasta ? e - entradaEfectiva(r, origenVisto(lista, base[r.origen] ?? 0, valores, basal)) : e;
}

/** Flechas de un estado para los nodos indicados. */
export function flechas(valores: Estado, ids: string[]): Record<string, Flecha> {
  return Object.fromEntries(ids.map((id) => [id, flecha(valores[id])]));
}
