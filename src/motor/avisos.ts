import { flecha, simular, type OpcionesSimulacion } from './motor';
import type { AvisoCetonas, AvisosTema, Caso, CorreccionRapida, Escala, Estado, Frecuencia, Hipoglucemia, HiponatremiaEjercicio, MotivoNoEmpezar, Interaccion, Modelo, Momento, MotivoSesionNoIndicada, Nodo, Partida, PotasioAlto, PresionNoSube, Variantes } from './tipos';

/** Frecuencia de una causa con la rueda en `valor` (según el extremo, si difiere). */
export function frecuenciaDe(nodo: Nodo, valor: number): Frecuencia | undefined {
  if (nodo.frecuenciaExtremos && valor !== 0) return nodo.frecuenciaExtremos[valor < 0 ? 0 : 1];
  return nodo.frecuencia;
}

export interface CausaNoComun {
  id: string;
  frecuencia: Exclude<Frecuencia, 'comun'>;
}

/** Causas activas que no son comunes, en el orden del modelo. */
export function causasNoComunes(modelo: Modelo, causas: Estado, reglas: AvisosTema): CausaNoComun[] {
  return modelo.nodos
    .filter((n) => n.tipo === 'causa' && Math.abs(causas[n.id] ?? 0) >= reglas.causaActiva)
    .map((n) => ({ id: n.id, frecuencia: frecuenciaDe(n, causas[n.id]) }))
    .filter((c): c is CausaNoComun => !!c.frecuencia && c.frecuencia !== 'comun');
}

/**
 * «Combinación hipotética»: dos o más causas raras activas, o tres o más no
 * comunes. Devuelve las causas implicadas, o una lista vacía si no salta.
 */
export function combinacionHipotetica(modelo: Modelo, causas: Estado, reglas: AvisosTema): CausaNoComun[] {
  const lista = causasNoComunes(modelo, causas, reglas);
  const raras = lista.filter((c) => c.frecuencia === 'rara').length;
  const salta = raras >= reglas.hipotetica.minRaras || lista.length >= reglas.hipotetica.minNoComunes;
  return salta ? lista : [];
}

/** Umbral del tope de un nodo vigilado (fase N2: puede ser propio del nodo). */
export const umbralTope = (reglas: AvisosTema, id: string): number => reglas.fueraDeRango.umbralNodo?.[id] ?? reglas.fueraDeRango.umbral;

/** Nodos vigilados que llegan al tope del modelo, sin mirar el caso. */
export function enTope(valores: Estado, reglas: AvisosTema): string[] {
  // Pequeño margen por el redondeo: 0,9499… cuenta como 0,95.
  return reglas.fueraDeRango.nodos.filter((id) => Math.abs(valores[id] ?? 0) >= umbralTope(reglas, id) - 1e-9);
}

/**
 * Nodos vigilados que llegan al tope del modelo («fuera de rango»). Fase N2
 * (M7): si el tema declara los topes por caso (`fueraDeRango.casos:
 * 'declarados'`) y hay un caso abierto, solo los que ese caso acepta como parte
 * de la lección (`Caso.topes`). Sin caso, o en un tema con topes libres (la
 * hipertensión), todos.
 */
export function fueraDeRango(valores: Estado, reglas: AvisosTema, caso?: Caso): string[] {
  const lista = enTope(valores, reglas);
  if (!caso || reglas.fueraDeRango.casos !== 'declarados') return lista;
  return lista.filter((id) => caso.topes?.[id] !== undefined);
}

/**
 * Interacciones que saltan con estas entradas (causas, dosis y ejercicio), en el
 * orden del tema. Las que tienen `momentos` solo saltan en esos momentos de la sesión,
 * y las que tienen `escalas`, en esas escalas.
 */
export function interaccionesActivas(entradas: Estado, reglas: AvisosTema, momento: Momento = 'antes', lista: Interaccion[] = reglas.interacciones ?? [], variantes: Variantes = {}, escala?: Escala): Interaccion[] {
  return lista.filter((i) => {
    // Fase N8: con «escalas», solo en esas escalas (sin escala, no se filtra).
    if (i.escalas && escala && !i.escalas.includes(escala)) return false;
    // Fase 7: con «variantes», solo salta con esas variantes de la causa (sin elegir, la de siempre).
    if (i.variantes && !Object.entries(i.variantes).every(([id, vs]) => vs.includes(variantes[id] ?? reglas.variantesPorDefecto?.[id] ?? ''))) return false;
    // Con «signo», el mando tiene que estar girado hacia ese extremo.
    const activa = (id: string) => {
      const v = entradas[id] ?? 0;
      return Math.abs(v) >= reglas.causaActiva && (!i.signo?.[id] || Math.sign(v) === i.signo[id]);
    };
    return cumple(i, activa, momento);
  });
}

/** Notas de interacción entre causas activas (fase 6), con las mismas reglas que las interacciones. */
export function notasActivas(entradas: Estado, reglas: AvisosTema, variantes: Variantes = {}, escala?: Escala): Interaccion[] {
  return interaccionesActivas(entradas, reglas, 'antes', reglas.notas ?? [], variantes, escala);
}

function cumple(i: Interaccion, activa: (id: string) => boolean, momento: Momento): boolean {
  return (!i.momentos || i.momentos.includes(momento))
    && i.todas.every(activa) && (!i.alguna || i.alguna.some(activa)) && (!i.requiere || i.requiere.some(activa))
    && !(i.ninguna ?? []).some(activa);
}

/**
 * Fase N6 (R12–R14): aviso de corrección rápida de una hiponatremia crónica.
 * Solo en «horas» con partida crónica: si la célula del cerebro, adaptada
 * (sin osmolitos), se encoge por debajo de su tamaño, con el nivel que toca a
 * la natremia de partida (`base`). Sin aviso si la natremia de partida no era
 * baja (la hipernatremia corregida deprisa no avisa, R14). Revisión de la N8
 * (U3): un nivel con `subidaMinima` exige además esa subida de la natremia.
 */
export function avisoCorreccionRapida(
  reglas: AvisosTema,
  valores: Estado,
  base: Estado | undefined,
  escala: Escala,
  partida: Partida = 'cronica',
): CorreccionRapida['niveles'][number] | undefined {
  const a = reglas.correccionRapida;
  if (!a || escala !== 'horas' || partida !== 'cronica' || !base) return undefined;
  if (!['↓', '↓↓'].includes(flecha(valores[a.celula] ?? 0))) return undefined;
  const inicial = flecha(base[a.natremia] ?? 0);
  const subida = (valores[a.natremia] ?? 0) - (base[a.natremia] ?? 0);
  return a.niveles.find((n) => n.natremiaPartida.includes(inicial) && (n.subidaMinima === undefined || subida >= n.subidaMinima - 1e-9));
}

/**
 * Fase N7 (S15–S17): aviso de hiponatremia del ejercicio, de un nivel. Solo en
 * «horas», con la prueba por encima de 0 (`entradas`), la natremia final en
 * «↓» o menos y la natremia de partida (`base`) en «=». Con una partida ya
 * baja (un SIADH que hace una prueba), no sale: el aviso es el de la N6.
 * Revisión de la N7c (D3): con `bebida`, exige además la bebida de la prueba
 * por encima de 0 (más que según la sed).
 */
export function avisoHiponatremiaEjercicio(
  reglas: AvisosTema,
  entradas: Estado,
  valores: Estado,
  base: Estado | undefined,
  escala: Escala,
): HiponatremiaEjercicio | undefined {
  const a = reglas.hiponatremiaEjercicio;
  if (!a || escala !== 'horas' || !base || (entradas[a.prueba] ?? 0) <= 0) return undefined;
  if (a.bebida && (entradas[a.bebida] ?? 0) <= 0) return undefined;
  if (!['↓', '↓↓'].includes(flecha(valores[a.natremia] ?? 0))) return undefined;
  return flecha(base[a.natremia] ?? 0) === '=' ? a : undefined;
}

/**
 * Fase IC6b (J8): aviso de potasio alto. Sale con el potasio desde el umbral del
 * tema (la flecha «↑↑») y el fármaco que lo retiene desde su dosis mínima, en
 * cualquier escala.
 */
export function avisoPotasioAlto(reglas: AvisosTema, entradas: Estado, valores: Estado): PotasioAlto | undefined {
  const a = reglas.potasioAlto;
  if (!a || (entradas[a.farmaco] ?? 0) < a.dosisMinima - 1e-9) return undefined;
  return (valores[a.potasio] ?? 0) >= a.umbral - 1e-9 ? a : undefined;
}

/**
 * Fase IC7b (X17, X18): aviso de sesión no indicada. `valores` y `base` son los
 * del resultado: con la sesión, el reposo es `base`; sin ella, los propios
 * valores. Devuelve el motivo (el tope, con la sesión, antes que la estenosis;
 * sin sesión, el entrenamiento) o nada.
 *
 * IC7d (L5 de docs/insuficiencia-cardiaca/revision-ic7b-fable.md): el tope se
 * mira en el paciente sin el entrenamiento, como llega antes del programa. Con
 * la rueda de entrenamiento por encima de 0, `sinEntrenamiento` da ese reposo
 * (una simulación más; ver `reposoSinEntrenamiento`). Sin él, el reposo del
 * resultado. La estenosis mira el reposo del resultado, como antes.
 */
export function avisoSesionNoIndicada(
  reglas: AvisosTema,
  entradas: Estado,
  momento: Momento,
  valores: Estado,
  base?: Estado,
  sinEntrenamiento?: () => Estado,
): { motivo: MotivoSesionNoIndicada; titulo: string; texto: string } | undefined {
  const a = reglas.sesionNoIndicada;
  if (!a) return undefined;
  const conSesion = momento !== 'antes' && (entradas[a.sesion] ?? 0) > 0;
  const reposo = conSesion && base ? base : valores;
  const reposoTope = (entradas[a.entrenamiento] ?? 0) > 0 && sinEntrenamiento ? sinEntrenamiento() : reposo;
  const tope = a.nodosTope.some((id) => Math.abs(reposoTope[id] ?? 0) >= umbralTope(reglas, id) - 1e-9);
  const con = (motivo: MotivoSesionNoIndicada) => ({ motivo, ...a.textos[motivo] });
  if (conSesion && tope) return con('tope');
  if (conSesion && (entradas[a.estenosis.causa] ?? 0) >= a.estenosis.minimo - 1e-9 && (reposo[a.estenosis.presionLlenado] ?? 0) >= a.estenosis.umbral - 1e-9)
    return con('estenosis');
  if ((entradas[a.entrenamiento] ?? 0) > 0 && tope) return con('entrenamiento');
  return undefined;
}

/**
 * IC7d (L5): el reposo del paciente con la rueda de entrenamiento en 0, para
 * `avisoSesionNoIndicada`. Perezoso: solo simula si el aviso lo pide. Con la
 * sesión, el reposo es el estado estable; sin ella, la escala dada.
 */
export function reposoSinEntrenamiento(
  modelo: Modelo,
  entradas: Estado,
  momento: Momento,
  escala: Escala,
  opciones: Omit<OpcionesSimulacion, 'momento'> = {},
): () => Estado {
  return () => {
    const a = modelo.avisos?.sesionNoIndicada;
    const sin = a ? { ...entradas, [a.entrenamiento]: 0 } : entradas;
    return momento !== 'antes' ? simular(modelo, sin, 'estable', { variantes: opciones.variantes }).valores : simular(modelo, sin, escala, opciones).valores;
  };
}

/**
 * Fase IC7b (X19): aviso «la presión no sube con el esfuerzo». Solo «durante»,
 * con la sesión desde su mínimo, la sistólica que sube menos de lo dicho desde el
 * reposo (`base`) y el gasto por debajo de «↑».
 */
export function avisoPresionNoSube(reglas: AvisosTema, entradas: Estado, momento: Momento, valores: Estado, base?: Estado): PresionNoSube | undefined {
  const a = reglas.presionNoSube;
  if (!a || momento !== 'durante' || !base || (entradas[a.sesion] ?? 0) < a.sesionMinima - 1e-9) return undefined;
  if ((valores[a.pas] ?? 0) - (base[a.pas] ?? 0) >= a.subidaMaxima) return undefined;
  return (valores[a.gc] ?? 0) < a.gastoMaximo ? a : undefined;
}

/**
 * Fase G6c (J15 de docs/glucemia/revision-g6-fable.md): aviso de hipoglucemia,
 * en dos grados («Hipoglucemia» e «Hipoglucemia importante», nunca «grave»: la
 * grave es la que necesita ayuda de otra persona). Sale en cualquier escala con
 * la glucemia desde el umbral de un nivel y un fármaco que la da (la insulina o
 * la sulfonilurea) desde su dosis mínima.
 */
export function avisoHipoglucemia(reglas: AvisosTema, entradas: Estado, valores: Estado, momento: Momento = 'antes'): Hipoglucemia['niveles'][number] | undefined {
  const a = reglas.hipoglucemia;
  if (!a || !a.farmacos.some((id) => (entradas[id] ?? 0) >= a.dosisMinima - 1e-9)) return undefined;
  const g = valores[a.glucemia] ?? 0;
  const n = a.niveles.find((x) => g <= x.umbral + 1e-9);
  // Fase G7c (X15): con «Durante» o «Al terminar», el texto de la sala.
  return n && momento !== 'antes' && a.sesion ? { ...n, ...a.sesion[n.nivel] } : n;
}

/** Fase G7c: con la sesión, ¿algún fármaco que da hipoglucemia? */
const conFarmacoHipo = (a: NonNullable<AvisosTema['sesionGlucemia']>, entradas: Estado) => a.farmacos.some((id) => (entradas[id] ?? 0) >= a.dosisMinima - 1e-9);

/**
 * Fase G7c (X12, X13 de docs/glucemia/revision-g7-fable.md): «no empezar la
 * sesión». `antes`: el paciente justo antes de empezar (el «sin la sesión» del
 * resultado, X3; sin nada encima, el reposo); `reposo`: el reposo (`base`), del
 * que salen las cetonas (en la sesión no se mueven, C42). Ver `SesionGlucemia`.
 */
export function avisoNoEmpezar(
  reglas: AvisosTema,
  entradas: Estado,
  antes: Estado,
  reposo: Estado = antes,
): { motivo: MotivoNoEmpezar; titulo: string; texto: string } | undefined {
  const a = reglas.sesionGlucemia;
  if (!a || (entradas[a.sesion] ?? 0) <= 0) return undefined;
  const con = (motivo: MotivoNoEmpezar) => ({ motivo, ...a.textos[motivo] });
  const g = antes[a.glucemia] ?? 0;
  if (g <= a.glucosaMuyBaja + 1e-9) return con('glucosaMuyBaja');
  if (g <= a.glucosaBaja + 1e-9) return con('glucosaBaja');
  const diabetes = a.diabetes.causas.some((id) => (entradas[id] ?? 0) >= a.diabetes.minimo - 1e-9)
    || a.diabetes.tratamientos.some((id) => (entradas[id] ?? 0) > 0);
  if (!diabetes || (reposo[a.cetonas] ?? 0) < a.cetosis - 1e-9) return undefined;
  // Con cetoacidosis en reposo ya sale el aviso de cetonas («no es momento de ejercicio»).
  if (reglas.cetonas?.leer(reposo).cetoacidosis) return undefined;
  return con(g >= a.hiperglucemia - 1e-9 ? 'cetonasGlucosaAlta' : 'cetonas');
}

/**
 * Fase G7e (K7 de docs/glucemia/revision-g7b-fable.md): las notas de la sesión
 * no salen con un aviso de «no empezar» (cualquier motivo) ni con cetoacidosis
 * en reposo: dirían a la vez «hidratos antes» y «no empezar».
 */
const notasCalladas = (reglas: AvisosTema, entradas: Estado, antes: Estado, reposo: Estado) =>
  !!avisoNoEmpezar(reglas, entradas, antes, reposo) || !!reglas.cetonas?.leer(reposo).cetoacidosis;

/**
 * Fase G7c (X14): nota «empieza por debajo de lo recomendado», en «Antes» y
 * «Durante». G7e (K8): dos tramos, la tipo 1 (déficit desde
 * `precaucion.deficit.minimo`) y los demás, cada uno con su umbral y su texto.
 */
export function notaPrecaucionSesion(reglas: AvisosTema, entradas: Estado, momento: Momento, antes: Estado, reposo: Estado = antes): { titulo: string; texto: string } | undefined {
  const a = reglas.sesionGlucemia;
  if (!a || momento === 'despues' || (entradas[a.sesion] ?? 0) < a.sesionMinima - 1e-9 || !conFarmacoHipo(a, entradas)) return undefined;
  if (notasCalladas(reglas, entradas, antes, reposo)) return undefined;
  const p = a.precaucion;
  const tramo = (entradas[p.deficit.causa] ?? 0) >= p.deficit.minimo - 1e-9 ? p.tipo1 : p.otros;
  const g = antes[a.glucemia] ?? 0;
  return g > a.glucosaBaja + 1e-9 && g < tramo.hasta - 1e-9 ? { titulo: tramo.titulo, texto: tramo.texto } : undefined;
}

/** Fase G7c (X16): nota de la hipoglucemia tardía, «Al terminar». G7e (K7): no con «no empezar» ni con cetoacidosis en reposo. */
export function notaTardiaSesion(reglas: AvisosTema, entradas: Estado, momento: Momento, antes: Estado = {}, reposo: Estado = antes): { titulo: string; texto: string } | undefined {
  const a = reglas.sesionGlucemia;
  if (!a || momento !== 'despues' || (entradas[a.sesion] ?? 0) < a.sesionMinima - 1e-9 || !conFarmacoHipo(a, entradas)) return undefined;
  if (notasCalladas(reglas, entradas, antes, reposo)) return undefined;
  return a.tardia;
}

/**
 * Fase G6c (J16): avisos de cetonas. La cetoacidosis (o la euglucémica, en su
 * lugar) sale sola, en cualquier escala; la cetosis con iSGLT2, sin
 * cetoacidosis y con el iSGLT2 desde su dosis mínima. La condición es la del
 * indicador del tema (`leer`): el mapa y el aviso no pueden separarse.
 */
export function avisoCetonas(reglas: AvisosTema, entradas: Estado, valores: Estado): { tipo: AvisoCetonas; titulo: string; texto: string } | undefined {
  const a = reglas.cetonas;
  if (!a) return undefined;
  const l = a.leer(valores);
  const con = (tipo: AvisoCetonas) => ({ tipo, ...a.textos[tipo] });
  if (l.cetoacidosis) return con(l.euglucemica ? 'euglucemica' : 'cetoacidosis');
  if (l.cetosis && (entradas[a.isglt2] ?? 0) >= a.dosisMinima - 1e-9) return con('cetosis-isglt2');
  return undefined;
}
