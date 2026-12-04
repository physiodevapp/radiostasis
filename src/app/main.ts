import { casoDelEnlace } from './caso-enlace';
import { avisoCetonas, avisoCorreccionRapida, avisoHiponatremiaEjercicio, avisoHipoglucemia, avisoNoEmpezar, notaPrecaucionSesion, notaTardiaSesion, avisoPotasioAlto, avisoPresionNoSube, avisoSesionNoIndicada, combinacionHipotetica, reposoSinEntrenamiento, enTope, frecuenciaDe, fueraDeRango, interaccionesActivas, notasActivas, type CausaNoComun } from '../motor/avisos';
import { aplicarVariantes, flecha, simular, tieneHoras, tratamientosSoloEnHoras, varianteDe, type Resultado } from '../motor/motor';
import { causasDeReto, clavesAutomaticas, corregirReto, entradasDelReto, ocultasSinCorregir, respuestasDeRueda, ruedaDeRespuesta } from '../motor/reto';
import { retoDelProfesor } from './reto-profesor';
import type { Caso, CorreccionReto, Escala, Estado, Interaccion, Momento, Partida, Reto } from '../motor/tipos';
import { comoFrase, textoSegunda, textoSinCifra, traducir, traducirConPartida, type Traduccion, type ValorOrientativo } from '../motor/valores';
import { ATRIBUCION as ATRIBUCION_FONDO, CORTE_PERFIL, FONDO as FONDO_CORAZON } from './corazon/calculo';
import { temaPorId, TEMA_POR_DEFECTO } from '../temas/registro';
import { h, s } from './dom';
import { iniciarAmpliarIA } from './ampliar-ia';
import { crearCompartir, ICONO_ENLACE, type ChipEnlace } from './compartir';
import { causasActivas, codificar, codificarReto, conTema, decodificar, decodificarReto, leerTema, MAX_CAUSAS_RETO, type EstadoCompartido, type MandosEnlace } from './enlace-caso';
import { imprimirFicha, type DatosFicha } from './exportar';
import { crearEnlazador } from './enlaces';
import { direccionEnlace, escucharHub, type AvisoHub } from './hub';
import { crearFicha } from './ficha';
import { enPalabras, NOMBRE_ESCALA, textoDosis, textoMando, tono } from './formato';
import { crearVentana, type Indicador } from './indicadores';
import { crearMando, type Mando } from './mando';
import { crearHoja, MOVIL } from './hoja';
import { vigilarLetra } from './letra';
import { crearMovil, type VistaPanel } from './movil';
import { crearSelectorCaso, type ChipCaso } from './selector-caso';
import { consulta, guardarSonido, guardarValores, ponerTamano, ponerTema, sonidoGuardado, tamanoActual, temaActual, valoresGuardados, zoomPagina, type Tamano, type Tema } from './preferencias';
import { crearSonido } from './sonido';
import { crearIndicador, crearVistaCentral } from './vistas';
import { temas } from '../temas/registro';
import './estilos.css';

// --- Tema del simulador (fase N2) ---
// La dirección elige el tema (#tema=…); sin él, o con uno que no existe, la hipertensión.
// Todo lo del tema sale del registro: la interfaz no conoce ningún tema por su nombre.
const tema = temaPorId(leerTema(location.hash).tema);
const { modelo, fichas, retos, panelAnalitica } = tema;
/** Revisión de la IC5 (P1): la ficha del indicador principal, si el tema la tiene, y sus términos en los enlaces. */
const fichaIndicador = tema.vista.textos.fichaIndicador;
const terminos = fichaIndicador ? { ...tema.terminos, [fichaIndicador.id]: fichaIndicador.terminos } : tema.terminos;
const { orientativos: valoresOrientativos, nota: notaValores } = tema.valores;
const ordenCausas = tema.mandos.causas;
const ordenFarmacos = tema.mandos.farmacos;
const ordenSesion = tema.mandos.sesion;
const ordenEntrenamiento = tema.mandos.entrenamiento;
/** Fase N7c: ruedas del día de la prueba (la natremia): solo actúan en «Horas». */
const ordenPrueba = tema.mandos.prueba ?? [];
const ordenEjercicio = [...ordenSesion, ...ordenEntrenamiento, ...ordenPrueba];
const {
  capasVaso,
  casosConRetencion,
  determinantes,
  farmacosVista,
  fuentes: FUENTES,
  evitaEnPista,
  gruposClavesReto,
  gruposMecanismos,
  nombreAnalitica,
  nombreCorto,
  notaRetencion,
  propiedadesVaso,
  queMirar,
  textos: textosTema,
} = tema.vista;
document.title = `Radiostasis · ${modelo.nombre}`;
/** Fase N6c: cómo llama el tema a sus fármacos (la natremia, «Tratamientos»). */
const textosFarmacos = textosTema.farmacos ?? { pestana: 'Fármacos', grupoCasos: 'Con fármacos', rotuloNota: 'El fármaco.', tipo: 'Fármaco', quitar: 'Quitar tratamiento' };
/** Fase N6c: escala «Horas», solo en los temas que la tienen (la natremia). */
const conHoras = tieneHoras(modelo) && !!textosTema.horas;
/** Fase N7c: textos de las ruedas del día de la prueba (solo con «Horas»). */
const textosPrueba = conHoras && ordenPrueba.length ? textosTema.prueba : undefined;
const ESCALAS_TEMA: Escala[] = conHoras ? ['minutos', 'horas', 'dias', 'estable'] : ['minutos', 'dias', 'estable'];
/** Pestañas de mandos del tema: sin fármacos ni ejercicio (natremia), solo «Causas». */
const VISTAS: VistaPanel[] = (['causas', 'farmacos', 'ejercicio'] as VistaPanel[]).filter(
  (v) => v === 'causas' || (v === 'farmacos' ? ordenFarmacos.length : ordenEjercicio.length) > 0,
);
/** Fragmento de la dirección sin el tema (sin «#»): el caso o el reto compartido. */
const fragmento = () => leerTema(location.hash).resto;
/** Quita el caso o el reto de la dirección; en un tema que no es el de por defecto, deja el tema. */
const quitarFragmento = () => {
  const base = location.href.split('#')[0];
  history.replaceState(history.state, '', tema.id === TEMA_POR_DEFECTO.id ? base : `${base}#${conTema('', tema.id, TEMA_POR_DEFECTO.id)}`);
};
/** Fragmento de un enlace (sin «#») con el tema del simulador. */
const enTema = (f: string) => conTema(f, tema.id, TEMA_POR_DEFECTO.id);

const porId = new Map(modelo.nodos.map((n) => [n.id, n]));
const nodo = (id: string) => {
  const n = porId.get(id);
  if (!n) throw new Error(`Nodo desconocido «${id}»`);
  return n;
};
const corto = (id: string) => nombreCorto[id] ?? nodo(id).nombre;
const reglasAvisos = modelo.avisos!;
/** Nombre corto sin los guiones blandos (que solo sirven para partir en las placas). */
const cortoLimpio = (id: string) => corto(id).replace(/\u00AD/g, '');

// --- Estado ---
const causas: Record<string, number> = Object.fromEntries(ordenCausas.map((id) => [id, 0]));
/** Dosis de los fármacos (fase 4), de 0 a 1. */
const farmacos: Record<string, number> = Object.fromEntries(ordenFarmacos.map((id) => [id, 0]));
/** Ejercicio (fase 5): intensidad de la sesión y entrenamiento, de 0 a 1. */
const ejercicio: Record<string, number> = Object.fromEntries(ordenEjercicio.map((id) => [id, 0]));
/** Momento de la sesión: «antes» es el paciente en reposo, con la escala de tiempo de siempre. */
let momento: Momento = 'antes';
/**
 * Fase 7: variante de las causas que las tienen (estenosis bilateral, unilateral
 * o de riñón único). Siempre con todas: la de siempre es la primera del nodo.
 */
const causasConVariantes = modelo.nodos.filter((n) => n.tipo === 'causa' && n.variantes?.length);
const variantesIniciales = () => Object.fromEntries(causasConVariantes.map((n) => [n.id, n.variantes![0].id]));
const variantes: Record<string, string> = variantesIniciales();
const ponerVariantes = (v: Record<string, string> = {}) => {
  for (const n of causasConVariantes) variantes[n.id] = varianteDe(modelo, n.id, v)!;
};
const variante = (id: string) => nodo(id).variantes?.find((x) => x.id === variantes[id]);
/** El modelo con las variantes elegidas, para las fichas (las relaciones que actúan de verdad). */
const modelosVariante = new Map<string, typeof modelo>();
function modeloActual() {
  const clave = JSON.stringify(variantes);
  let m = modelosVariante.get(clave);
  if (!m) modelosVariante.set(clave, (m = aplicarVariantes(modelo, variantes)));
  return m;
}
/** Causas, dosis y ejercicio juntos: las entradas del motor. */
const entradas = () => ({ ...causas, ...farmacos, ...ejercicio });
const hayFarmacos = () => Object.values(farmacos).some((v) => v !== 0);
const hayEjercicio = () => Object.values(ejercicio).some((v) => v !== 0);
/** Fase N7c: alguna rueda del día de la prueba girada. */
const hayPrueba = () => ordenPrueba.some((id) => ejercicio[id] !== 0);
/** En «Horas» con una rueda de la prueba: el día de la prueba (S3). */
/** Fase N7c: nodos que solo mueven las ruedas de la prueba (todas las relaciones que les llegan salen de ellas). */
const soloDePrueba = (ids: string[]) =>
  ordenPrueba.length > 0 &&
  ids.every((id) => {
    const llegan = modelo.relaciones.filter((r) => r.destino === id);
    return llegan.length > 0 && llegan.every((r) => ordenPrueba.includes(r.origen));
  });
const diaDePrueba = () => !!textosPrueba && escala === 'horas' && !enSesion() && hayPrueba();
const hayEntradas = () => Object.values(causas).some((v) => v !== 0) || hayFarmacos() || hayEjercicio();
/** En la sesión (durante o al terminar) la escala de tiempo no cuenta: se parte del estado estable. */
const enSesion = () => momento !== 'antes';
const NOMBRE_MOMENTO: Record<Momento, string> = { antes: 'Antes', durante: 'Durante', despues: 'Al terminar' };
/** «Durante la sesión», «Al terminar la sesión» o el nombre de la escala. */
const nombreTiempo = () =>
  enSesion() ? `${momento === 'durante' ? 'Durante' : 'Al terminar'} la sesión`
  : diaDePrueba() ? textosPrueba!.tiempo
  : escala === 'horas' ? `${NOMBRE_ESCALA.horas} · partida ${partida === 'aguda' ? 'aguda' : 'crónica'}`
  : NOMBRE_ESCALA[escala];
let escala: Escala = 'estable';
/**
 * Fase N6c: de dónde parte «Horas» (en la natremia, por defecto, la hiponatremia
 * crónica). Fase IC6c (J1): el tema puede abrirla con otra (la insuficiencia
 * cardíaca, con la descompensación reciente).
 */
/** Fase IC8b (P4): cuántas causas se eligen en un reto de la lista (en la insuficiencia cardíaca, el 11 tiene tres). */
const MAX_ELEGIDAS = Math.max(2, ...tema.retos.map((r) => causasDeReto(r).length));
const CUANTAS_CAUSAS = MAX_ELEGIDAS > 2 ? 'una, dos o tres' : 'una o dos';
const PARTIDA_POR_DEFECTO: Partida = textosTema.horas?.porDefecto ?? 'cronica';
let partida: Partida = PARTIDA_POR_DEFECTO;
/**
 * Fase N7c: el día de la prueba la persona parte siempre de su estado habitual
 * (partida crónica, S3 y S4): el interruptor de la partida no se ofrece.
 */
const partidaEfectiva = (): Partida => (diaDePrueba() ? 'cronica' : partida);
let resultado: Resultado = simular(modelo, {}, escala);

const cache = new Map<string, Resultado>();
/**
 * Fase G7c (M1, X3 de docs/glucemia/revision-g7-fable.md): lo que la sesión pone
 * encima del reposo (la comida, la insulina rápida y la glucosa oral). Girarlas
 * con la sesión puesta no saca de la sesión, y «Antes» (en estado estable)
 * enseña al paciente justo antes de empezar, con lo de encima.
 */
const encimaSesion = new Set(modelo.sesion?.encima ?? []);
const haySesion = () => ordenSesion.some((id) => ejercicio[id] > 0);
const conEncima = () => [...encimaSesion].some((id) => (causas[id] ?? farmacos[id] ?? 0) !== 0);
/** «Antes» con algo encima: el estado «sin la sesión» de la sesión. */
const antesConEncima = (e: Escala = escala, mo: Momento = momento) => mo === 'antes' && e === 'estable' && encimaSesion.size > 0 && haySesion() && conEncima();

/** Fase IC5: `e`, otra escala con los mismos mandos (la estela del perfil hemodinámico). Fase G7c: `mo`, otro momento. */
function calcular(e: Escala = escala, mo: Momento = momento): Resultado {
  const activas = Object.fromEntries(Object.entries(entradas()).filter(([, v]) => v !== 0));
  const p = partidaEfectiva();
  const clave = `${e}|${e === 'horas' ? p : ''}|${mo}|${JSON.stringify(activas)}|${JSON.stringify(variantes)}`;
  let r = cache.get(clave);
  if (!r) {
    if (antesConEncima(e, mo)) {
      const d = calcular('estable', 'durante');
      r = { ...d, valores: d.sinSesion ?? d.base ?? d.valores };
    } else r = simular(modelo, activas, e, e === 'horas' ? { momento: mo, variantes, partida: p } : { momento: mo, variantes });
    if (cache.size > 300) cache.clear();
    cache.set(clave, r);
  }
  return r;
}

/** Caso cuyas causas y fármacos coinciden exactamente con los mandos, si lo hay. */
function casoActual(): Caso | undefined {
  const iguales = modelo.casos.filter((c) =>
    ordenCausas.every((id) => Math.abs((c.causas[id] ?? 0) - causas[id]) < 1e-9) &&
    ordenFarmacos.every((id) => Math.abs((c.farmacos?.[id] ?? 0) - farmacos[id]) < 1e-9) &&
    ordenEjercicio.every((id) => Math.abs((c.ejercicio?.[id] ?? 0) - ejercicio[id]) < 1e-9) &&
    // La variante solo cuenta si la causa está girada (con la estenosis a 0 da igual).
    causasConVariantes.every((n) => causas[n.id] === 0 || varianteDe(modelo, n.id, c.variantes) === variantes[n.id]),
  );
  // Fase N6c: dos casos con los mismos mandos se distinguen por la escala y la partida
  // (16 y 18: el mismo SIADH con hipertónico, crónico o agudo). Si ninguno encaja, el primero.
  return iguales.find((c) => c.esperado.some((e) => e.escala === escala && (escala !== 'horas' || (e.partida ?? 'cronica') === partidaEfectiva()))) ?? iguales[0];
}

// --- Cabecera ---
// Selector de casos (fase 5, opción C): lista con buscador y chips de lo que lleva cada caso.
const capital = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
/** Pantalla táctil como puntero principal: los mandos se giran manteniéndolos pulsados. */
const dedo = () => window.matchMedia('(pointer: coarse)').matches;
/** Chip de una causa: el extremo de la rueda si es bipolar («Hipotiroidismo», «SIADH», «Sal alta»). */
function chipCausa(id: string, v: number): ChipCaso {
  const n = nodo(id);
  const [min, max] = n.rango;
  let texto = cortoLimpio(id);
  if (min < 0 && max > 0 && n.etiquetas) texto = id === 'sal' ? `Sal ${n.etiquetas[v < 0 ? 0 : 1]}` : capital(n.etiquetas[v < 0 ? 0 : 1]);
  else if (max <= 0 && n.etiquetas) texto = `${texto} ${n.etiquetas[0]}`;
  return { texto, tipo: frecuenciaDe(n, v) ?? 'comun' };
}
const NOMBRE_MOMENTO_CHIP: Record<Momento, string> = { antes: '', durante: ' · durante', despues: ' · al terminar' };
const selector = crearSelectorCaso({
  casos: modelo.casos,
  grupos: [
    { titulo: 'Casos básicos', incluye: (c) => !c.farmacos && !c.ejercicio && !c.variantes },
    { titulo: textosFarmacos.grupoCasos, incluye: (c) => !!c.farmacos && !c.ejercicio && !c.variantes },
    { titulo: 'Con ejercicio', incluye: (c) => !!c.ejercicio },
    { titulo: 'Estenosis unilateral', incluye: (c) => !!c.variantes },
  ],
  chips: (c) => [
    ...Object.entries(c.causas).map(([id, v]) => {
      const chip = chipCausa(id, v);
      const va = nodo(id).variantes?.find((x) => x.id === c.variantes?.[id]);
      return va ? { ...chip, texto: `${chip.texto} ${va.corto}` } : chip;
    }),
    ...Object.keys(c.farmacos ?? {}).map((id) => ({ texto: cortoLimpio(id), tipo: 'farmaco' })),
    ...Object.keys(c.ejercicio ?? {}).map((id) => ({
      texto: `${ordenSesion.includes(id) ? 'Sesión' : 'Entreno'} ${cortoLimpio(id).toLowerCase()}${ordenSesion.includes(id) ? NOMBRE_MOMENTO_CHIP[c.momento ?? 'antes'] : ''}`,
      tipo: 'ejercicio',
    })),
  ],
  alElegir: (c) => cargarCaso(c ?? undefined),
});
const selectorCaso = selector.boton;
// En el móvil la cabecera no tiene sitio para «Modo reto»: se entra desde la lista de casos (y en la pantalla ancha, también).
const entradaReto = h(
  'button',
  { type: 'button', class: 'selector-reto' },
  h('span', { class: 'selector-reto-titulo' }, 'Modo reto'),
  h('span', { class: 'selector-reto-texto' }, `${retos.length} pacientes con las causas ocultas: dedúcelas con ${textosTema.dondeMirar}`),
);
entradaReto.addEventListener('click', () => {
  selector.dialogo.close();
  entrarReto();
});
// Sin retos (la natremia hasta la N7), sin entrada al modo reto.
if (retos.length) selector.dialogo.querySelector('.selector-resultados')?.before(entradaReto);
const botonesEscala = ESCALAS_TEMA.map((e) => {
  // En el móvil, «Estado estable» se abrevia a «Estable».
  const b = h(
    'button',
    { type: 'button', 'data-escala': e, 'aria-pressed': 'false' },
    e === 'estable' ? h('span', { class: 'escala-larga' }, NOMBRE_ESCALA[e]) : NOMBRE_ESCALA[e],
    e === 'estable' ? h('span', { class: 'escala-corta' }, 'Estable') : null,
  );
  b.addEventListener('click', () => {
    escala = e;
    // Elegir una escala de tiempo vuelve al paciente en reposo.
    momento = 'antes';
    actualizar();
  });
  return b;
});
const interruptorEscala = h('div', { role: 'group', 'aria-label': 'Escala de tiempo', class: 'interruptor interruptor-escala' }, ...botonesEscala);
const notaEscalaSesion = h('span', { class: 'nota-escala-sesion', hidden: true }, 'La sesión parte del estado estable');
// Fase N6c: en «Horas», de dónde parte el paciente (aguda o crónica) y la nota «los tratamientos empiezan ahora».
const idPartida = 'titulo-partida';
const botonesPartida = (['aguda', 'cronica'] as Partida[]).map((p) => {
  const b = h('button', { type: 'button', 'data-partida': p, 'aria-pressed': 'false', title: textosTema.horas?.partida.ayuda ?? '' },
    p === 'aguda' ? textosTema.horas?.partida.aguda ?? '' : textosTema.horas?.partida.cronica ?? '');
  b.addEventListener('click', () => {
    partida = p;
    actualizar();
  });
  return b;
});
const interruptorPartida = h('div', { class: 'grupo-partida', hidden: true },
  h('span', { class: 'rotulo-partida', id: idPartida }, textosTema.horas?.partida.titulo ?? ''),
  h('div', { role: 'group', 'aria-labelledby': idPartida, class: 'interruptor interruptor-partida' }, ...botonesPartida),
);
const notaHoras = h('span', { class: 'nota-escala-sesion nota-horas', hidden: true });
function pintarPartida() {
  const enHoras = conHoras && escala === 'horas' && !enSesion();
  notaHoras.hidden = !enHoras;
  interruptorPartida.hidden = !enHoras || diaDePrueba();
  for (const b of botonesPartida) b.setAttribute('aria-pressed', String(b.dataset.partida === partida));
  if (textosTema.horas) notaHoras.textContent = diaDePrueba() ? textosPrueba!.notaHoras : textosTema.horas.nota[partida];
}
// En el móvil, Sonido y Restablecer van solo con icono (el nombre sigue para el lector de pantalla).
const botonRestablecer = h(
  'button',
  { type: 'button', class: 'boton boton-restablecer', title: 'Restablecer: todas las causas a normal, sin fármacos ni ejercicio y estado estable' },
  s('svg', { width: 16, height: 16, viewBox: '0 0 16 16', 'aria-hidden': 'true', class: 'icono-movil' },
    s('path', { d: 'M13 8.5a5 5 0 1 1-1.6-4.2', class: 'icono-trazo', fill: 'none', 'stroke-width': 1.6, 'stroke-linecap': 'round' }),
    s('path', { d: 'M12 1.5v3.3H8.7', class: 'icono-trazo', fill: 'none', 'stroke-width': 1.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
  ),
  h('span', { class: 'texto-boton' }, 'Restablecer'),
);

// --- Sonido (apagado al cargar) ---
const sonido = crearSonido();
const botonSonido = h(
  'button',
  { type: 'button', class: 'boton boton-sonido', 'aria-pressed': 'false', title: textosTema.sonido },
  s('svg', { width: 16, height: 16, viewBox: '0 0 16 16', 'aria-hidden': 'true' },
    s('path', { d: 'M2 6h3l4-3v10l-4-3H2z', class: 'icono-relleno' }),
    s('path', { d: 'M11 5.5c1.2 1.4 1.2 3.6 0 5M12.8 3.8c2.1 2.4 2.1 6 0 8.4', class: 'icono-trazo icono-ondas', fill: 'none', 'stroke-width': 1.4, 'stroke-linecap': 'round' }),
  ),
  h('span', { class: 'texto-boton' }, 'Sonido'),
);
const TITULO_SONIDO = botonSonido.title;
/** Botón «en espera»: encendido, pero el navegador aún no deja sonar. */
function sonidoEnEspera(si: boolean) {
  botonSonido.toggleAttribute('data-espera', si);
  botonSonido.title = si ? 'Sonido activo: toca la pantalla para que empiece' : TITULO_SONIDO;
  if (si) botonSonido.setAttribute('aria-label', 'Sonido activo: toca la pantalla para que empiece');
  else botonSonido.removeAttribute('aria-label');
}
botonSonido.addEventListener('click', () => {
  const activo = sonido.alternar();
  botonSonido.setAttribute('aria-pressed', String(activo));
  sonidoEnEspera(false);
  guardarSonido(activo);
});
// Si se dejó encendido en la visita anterior, el botón aparece encendido pero
// «en espera»: el navegador solo deja sonar tras la primera pulsación en la página.
if (sonidoGuardado()) {
  botonSonido.setAttribute('aria-pressed', 'true');
  sonidoEnEspera(true);
  sonido.restaurar(() => sonidoEnEspera(false));
}

// --- Chip «Tratamiento» (fase 4): fármacos activos; abre la pestaña Fármacos ---
const ICONO_PASTILLA = () =>
  s('svg', { width: 16, height: 16, viewBox: '0 0 16 16', 'aria-hidden': 'true', class: 'icono-pastilla' },
    s('rect', { x: 1.5, y: 5, width: 13, height: 6, rx: 3, transform: 'rotate(-35 8 8)', fill: 'none', class: 'icono-trazo', 'stroke-width': 1.4 }),
    s('path', { d: 'M5.8 4.9l4.4 6.2', class: 'icono-trazo', 'stroke-width': 1.4 }),
  );
const textoChip = h('span', { class: 'chip-tratamiento-texto' });
const chipTratamiento = h('button', { type: 'button', class: 'chip-tratamiento', hidden: true }, ICONO_PASTILLA(), textoChip);
chipTratamiento.addEventListener('click', () => ponerVistaPanel('farmacos', true));

// --- Chip «Ejercicio» (fase 5): sesión y entrenamiento; abre la pestaña Ejercicio ---
const ICONO_EJERCICIO = () =>
  s('svg', { width: 16, height: 16, viewBox: '0 0 16 16', 'aria-hidden': 'true', class: 'icono-pastilla' },
    s('circle', { cx: 10, cy: 2.6, r: 1.6, class: 'icono-relleno' }),
    s('path', { d: 'M4 7.2l2.6-2 3 .6 1.6 2.4 2 .6M6.6 5.2 5.4 9.6l3 1.6-.8 3.6M5.4 9.6 3 13.4', fill: 'none', class: 'icono-trazo', 'stroke-width': 1.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
  );
const textoChipEjercicio = h('span', { class: 'chip-tratamiento-texto' });
const chipEjercicio = h('button', { type: 'button', class: 'chip-tratamiento chip-ejercicio', hidden: true }, ICONO_EJERCICIO(), textoChipEjercicio);
chipEjercicio.addEventListener('click', () => ponerVistaPanel('ejercicio', true));

// --- Ajustes: tema y tamaño (se recuerdan en este dispositivo) ---
/** Fase 6, punto 5: mostrar cifras orientativas junto a las flechas. */
let verValores = valoresGuardados(tema.id);
const ICONO_AJUSTES = () =>
  s('svg', { width: 18, height: 18, viewBox: '0 0 24 24', 'aria-hidden': 'true' },
    s('circle', { cx: 12, cy: 12, r: 3.2, class: 'icono-trazo', fill: 'none', 'stroke-width': 1.7 }),
    s('path', {
      d: 'M19.4 13.5a7.6 7.6 0 0 0 0-3l2-1.6-2-3.4-2.4.9a7.5 7.5 0 0 0-2.6-1.5L14 2.4h-4l-.4 2.5A7.5 7.5 0 0 0 7 6.4l-2.4-.9-2 3.4 2 1.6a7.6 7.6 0 0 0 0 3l-2 1.6 2 3.4 2.4-.9a7.5 7.5 0 0 0 2.6 1.5l.4 2.5h4l.4-2.5a7.5 7.5 0 0 0 2.6-1.5l2.4.9 2-3.4Z',
      class: 'icono-trazo', fill: 'none', 'stroke-width': 1.7, 'stroke-linejoin': 'round',
    }),
  );
function grupoAjuste<T extends string>(titulo: string, opciones: [T, string][], actual: () => T, poner: (v: T) => void) {
  const idTitulo = `ajuste-${titulo.toLowerCase()}`;
  const botones = opciones.map(([valor, texto]) => {
    const b = h('button', { type: 'button', 'data-valor': valor, 'aria-pressed': 'false' }, texto);
    b.addEventListener('click', () => {
      poner(valor);
      pintar();
    });
    return b;
  });
  const pintar = () => botones.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.valor === actual())));
  pintar();
  return h('div', { class: 'grupo-ajuste' }, h('span', { id: idTitulo }, titulo), h('div', { class: 'interruptor', role: 'group', 'aria-labelledby': idTitulo }, ...botones));
}
const botonAjustes = h(
  'button',
  { type: 'button', class: 'boton boton-ajustes', 'aria-expanded': 'false', 'aria-controls': 'panel-ajustes', title: 'Ajustes: tema y tamaño' },
  ICONO_AJUSTES(),
  h('span', { class: 'texto-boton' }, 'Ajustes'),
);
const cerrarAjustes = h('button', { type: 'button', class: 'boton cerrar-ajustes' }, 'Cerrar');
const panelAjustes = h(
  'div',
  { id: 'panel-ajustes', class: 'panel-ajustes', role: 'dialog', 'aria-labelledby': 't-ajustes', hidden: true },
  h('div', { class: 'cabecera-ajustes' }, h('h2', { id: 't-ajustes' }, 'Ajustes'), cerrarAjustes),
);
/**
 * Fase N5: tema de estudio (hipertensión, natremia…). Cambiarlo abre la página
 * de nuevo con ese tema en la dirección (#tema=…; sin él, el tema por defecto).
 */
function irATema(id: string) {
  if (id === tema.id) return;
  const base = location.href.split('#')[0];
  history.replaceState(null, '', id === TEMA_POR_DEFECTO.id ? base : `${base}#${conTema('', id, TEMA_POR_DEFECTO.id)}`);
  location.reload();
}
const contenidoAjustes = [
  grupoAjuste<string>('Simulador', temas.map((t) => [t.id, t.nombre] as [string, string]), () => tema.id, irATema),
  grupoAjuste<Tema>('Tema', [['retro', 'Retro'], ['clasico', 'Clásico']], temaActual, ponerTema),
  grupoAjuste<Tamano>('Tamaño', [['normal', 'Normal'], ['grande', 'Grande']], tamanoActual, ponerTamano),
  // Fase 6, punto 5: cifras orientativas, desactivadas por defecto.
  grupoAjuste<'no' | 'si'>('Valores orientativos', [['no', 'No'], ['si', 'Sí']], () => (verValores ? 'si' : 'no'), (x) => {
    verValores = x === 'si';
    guardarValores(tema.id, verValores);
    actualizar();
  }),
  h('p', { class: 'nota-ajustes nota-valores' }, notaValores),
  h('p', { class: 'nota-ajustes' }, 'Estos ajustes y el del sonido se guardan en este dispositivo.'),
  // Rediseño gráfico: «Acerca de», con la atribución completa del fondo anatómico (CC BY-SA) en los temas que lo usan.
  ...(tema.vista.central.tipo === 'corazon'
    ? [h('div', { class: 'acerca-de' },
      h('h3', {}, 'Acerca de'),
      h('p', { class: 'nota-ajustes' }, ATRIBUCION_FONDO, ' ', h('a', { href: FONDO_CORAZON.licencia, target: '_blank', rel: 'noopener' }, 'Licencia y atribución'), '.'))]
    : []),
].filter((_, i) => Object.keys(valoresOrientativos).length > 0 || (i !== 3 && i !== 4));
panelAjustes.append(...contenidoAjustes);
// En el móvil, Ajustes es una hoja como las demás: asa, deslizar hacia abajo
// para cerrar y «atrás» del sistema. El contenido se mueve a la hoja y vuelve
// al panel al cerrarla.
const hojaAjustes = crearHoja();
hojaAjustes.raiz.addEventListener('close', () => {
  panelAjustes.append(...contenidoAjustes);
  botonAjustes.setAttribute('aria-expanded', 'false');
});
const veloAjustes = h('div', { class: 'velo-ajustes', hidden: true });
function abrirAjustes(si: boolean) {
  if (si && MOVIL.matches) {
    botonAjustes.setAttribute('aria-expanded', 'true');
    hojaAjustes.abrir('Ajustes', ...contenidoAjustes);
    (hojaAjustes.raiz.querySelector('[aria-pressed="true"]') as HTMLElement | null)?.focus();
    return;
  }
  panelAjustes.hidden = !si;
  veloAjustes.hidden = !si;
  botonAjustes.setAttribute('aria-expanded', String(si));
  if (si) (panelAjustes.querySelector('[aria-pressed="true"]') as HTMLElement | null)?.focus();
}
botonAjustes.addEventListener('click', () => abrirAjustes(panelAjustes.hidden));
cerrarAjustes.addEventListener('click', () => {
  abrirAjustes(false);
  botonAjustes.focus();
});
veloAjustes.addEventListener('click', () => abrirAjustes(false));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !panelAjustes.hidden) {
    abrirAjustes(false);
    botonAjustes.focus();
  }
});
document.addEventListener('pointerdown', (e) => {
  const t = e.target as Node;
  if (!panelAjustes.hidden && !panelAjustes.contains(t) && !botonAjustes.contains(t)) abrirAjustes(false);
});
const ajustes = h('div', { class: 'ajustes' }, botonAjustes, panelAjustes, veloAjustes, hojaAjustes.raiz);

// --- Modo reto (fase 6; opción A de la maqueta) ---
// El panel de causas pasa a ser «Tu respuesta»: los mandos se ocultan y las
// placas se eligen (una o dos). Al comprobar, los mandos vuelven a la vista con
// el paciente real y «Qué mirar» cuenta lo que lo delataba.
interface EstadoReto {
  indice: number;
  elegidas: string[];
  pistas: number;
  correccion: CorreccionReto | null;
  resultados: (CorreccionReto['resultado'] | null)[];
  fin: boolean;
  /** Retos por enlace: el reto que ha hecho un profesor (sin él, el de la lista). */
  profesor?: Reto;
}
let reto: EstadoReto | null = null;
const retoActual = () => (reto ? reto.profesor ?? retos[reto.indice] : undefined);
/** Con las causas ocultas: el reto está planteado y sin corregir. */
const enReto = () => !!reto && !reto.correccion && !reto.fin;
const ICONO_RETO = () =>
  s('svg', { width: 18, height: 18, viewBox: '0 0 24 24', 'aria-hidden': 'true' },
    s('circle', { cx: 12, cy: 12, r: 9, class: 'icono-trazo', fill: 'none', 'stroke-width': 1.7 }),
    s('circle', { cx: 12, cy: 12, r: 5, class: 'icono-trazo', fill: 'none', 'stroke-width': 1.7 }),
    s('circle', { cx: 12, cy: 12, r: 1.6, class: 'icono-relleno' }),
  );
const ICONO_SALIR = () =>
  s('svg', { width: 18, height: 18, viewBox: '0 0 24 24', 'aria-hidden': 'true' },
    s('path', { d: 'M6 6l12 12M18 6 6 18', class: 'icono-trazo', fill: 'none', 'stroke-width': 1.8, 'stroke-linecap': 'round' }),
  );
const textoBotonReto = h('span', { class: 'texto-boton' }, 'Modo reto');
const iconoBotonReto = h('span', { class: 'icono-reto' }, ICONO_RETO());
const botonReto = h('button', { type: 'button', class: 'boton boton-reto', 'aria-pressed': 'false', title: 'Modo reto: deduce las causas de un paciente' }, iconoBotonReto, textoBotonReto);
botonReto.addEventListener('click', () => (reto ? salirReto() : entrarReto()));
// Sin retos (la natremia hasta la N7), sin botón de modo reto.
botonReto.hidden = retos.length === 0;
/** «Reto 3 de 10» con un punto por reto (verde acierto, ámbar a medias, naranja fallo). */
const chipReto = h('div', { class: 'chip-reto', role: 'status', hidden: true });


const mandosEnlace: MandosEnlace = {
  causas: ordenCausas,
  farmacos: ordenFarmacos,
  ejercicio: ordenEjercicio,
  sesion: ordenSesion,
  rango: (id) => nodo(id).rango,
  variantes: Object.fromEntries(causasConVariantes.map((n) => [n.id, n.variantes!.map((v) => v.id)])),
  escalas: ESCALAS_TEMA,
  partidaPorDefecto: PARTIDA_POR_DEFECTO,
};
const estadoActual = (pregunta = ''): EstadoCompartido => ({ causas: { ...causas }, farmacos: { ...farmacos }, ejercicio: { ...ejercicio }, momento, escala, variantes: { ...variantes }, pregunta, ...(escala === 'horas' ? { partida: partidaEfectiva() } : {}) });
/** «Aeróbica intensa», «Entreno isométrico regular»: lo que dice el chip del ejercicio. */
const textosEjercicio = () => [
  ...ordenSesion.filter((id) => ejercicio[id] !== 0).map((id) => `${cortoLimpio(id)} ${textoMando(nodo(id), ejercicio[id])}`),
  ...ordenEntrenamiento.filter((id) => ejercicio[id] !== 0).map((id) => `Entreno ${cortoLimpio(id).toLowerCase()} ${textoMando(nodo(id), ejercicio[id])}`),
  // Fase N7c: «Prueba: maratón», «Bebida: de más», «Calor: calor húmedo».
  ...ordenPrueba.filter((id) => ejercicio[id] !== 0 && !ocultasReto().includes(id)).map((id) => `${cortoLimpio(id).replace(/ el día de la prueba| de resistencia/, '')}: ${textoMando(nodo(id), ejercicio[id])}`),
];
/** Fase 7: el chip de una causa con variantes la nombra («Estenosis renal unilateral»). */
function conVariante<T extends { texto: string }>(id: string, chip: T): T {
  const va = variante(id);
  return va ? { ...chip, texto: `${chip.texto} ${va.corto}` } : chip;
}
function chipsEnlace(): ChipEnlace[] {
  const lista: ChipEnlace[] = [
    ...ordenCausas.filter((id) => causas[id] !== 0).map((id) => ({ ...conVariante(id, chipCausa(id, causas[id])), causa: true })),
    ...ordenFarmacos.filter((id) => farmacos[id] !== 0).map((id) => ({ texto: `${cortoLimpio(id)} · ${textoDosis(farmacos[id]).replace('dosis plena', 'plena')}`, tipo: 'farmaco' })),
    ...textosEjercicio().map((texto) => ({ texto, tipo: 'ejercicio' })),
  ];
  if (!lista.length) lista.push({ texto: 'Sin causas (todo normal)', tipo: 'tiempo' });
  lista.push({ texto: nombreTiempo(), tipo: 'tiempo' });
  return lista;
}
// Enlace desde el hub PhysiQ: si el hub se anuncia, el enlace abre el hub con Radiostasis dentro.
let avisoHub: AvisoHub | null = null;
escucharHub((aviso) => {
  avisoHub = aviso;
  compartir.refrescar();
});
const sinFragmento = () => location.href.split('#')[0];
const enlaceCaso = (pregunta: string) => direccionEnlace(enTema(codificar(estadoActual(pregunta), mandosEnlace)), avisoHub, sinFragmento());
// Retos por enlace: las claves salen del modelo (gruposClavesReto, en la vista del tema).
const gruposClaves = gruposClavesReto;
const nombreClave = (id: string) => nombreAnalitica[id] ?? cortoLimpio(id);
const compartir = crearCompartir({
  enlace: enlaceCaso,
  // El reto también abre el hub si se ha anunciado.
  enlaceReto: (enunciado, explicacion) => direccionEnlace(enTema(codificarReto(estadoActual(enunciado), explicacion, mandosEnlace)), avisoHub, sinFragmento()),
  clavesReto: () => Object.entries(clavesAutomaticas(resultado.valores, gruposClaves)).map(([id, f]) => `${nombreClave(id)} ${f}`),
  causasReto: () => causasActivas({ causas }).length,
  enHub: () => !!avisoHub,
  chips: chipsEnlace,
  salidas: textosTema.salidasEnFrase,
  alExportar: (tipo, conFichas, pregunta) => void imprimirFicha(datosFicha(pregunta || compartido?.pregunta || ''), tipo, conFichas),
});
/** Lo que lleva la ficha de estudio: lo mismo que se ve en pantalla (punto 4). */
function datosFicha(pregunta: string): DatosFicha {
  const caso = casoActual();
  const v = resultado.valores;
  const hipotetica = combinacionHipotetica(modelo, causas, reglasAvisos);
  const avisos = [
    ...(hipotetica.length ? [{ titulo: reglasAvisos.hipotetica.titulo, texto: reglasAvisos.hipotetica.texto, nivel: 'hipotetica' }] : []),
    ...interaccionesActivas(entradas(), reglasAvisos, momento, reglasAvisos.interacciones, variantes, escala),
    ...notasActivas(causas, reglasAvisos, variantes, escala),
  ].map((a) => ({ titulo: a.titulo, texto: a.texto, nivel: a.nivel }));
  // Fase N6c: el aviso de corrección rápida, también en la ficha de estudio.
  const correccion = enSesion() ? undefined : avisoCorreccionRapida(reglasAvisos, v, resultado.base, escala, partidaEfectiva());
  if (correccion) avisos.unshift({ titulo: correccion.titulo, texto: correccion.texto, nivel: correccion.nivel === 'riesgo' ? 'contraindicado' : 'precaucion' });
  // Fase IC6c: el aviso de potasio alto y la nota de tope de «Horas», también en la ficha de estudio.
  const potasio = avisoPotasioAlto(reglasAvisos, entradas(), v);
  if (potasio) avisos.unshift({ titulo: potasio.titulo, texto: potasio.texto, nivel: 'precaucion' });
  // Fase G6c: la hipoglucemia y las cetonas, también en la ficha de estudio.
  avisos.unshift(...avisosCombustible(v).map((a) => ({ titulo: a.titulo, texto: a.texto, nivel: a.nivel })));
  // Fase IC7c: los avisos de la sesión de ejercicio, también en la ficha de estudio.
  avisos.unshift(...avisosSesion().map((a) => ({ titulo: a.titulo, texto: a.texto, nivel: a.nivel })));
  avisos.push(...notasSesion().map((a) => ({ titulo: a.titulo, texto: a.texto, nivel: a.nivel })));
  const tope = notaTopeHoras();
  if (tope) avisos.push({ titulo: tope.titulo, texto: tope.texto, nivel: 'nota' });
  const queMirarFicha: DatosFicha['queMirar'] = caso
    ? [
        ...(queMirar[caso.id] ? [{ texto: queMirar[caso.id] }] : []),
        ...(casosConRetencion.includes(caso.id) && escala === 'estable' && !enSesion() ? [{ texto: notaRetencion }] : []),
        ...(caso.nota ? [{ rotulo: caso.ejercicio ? 'El ejercicio.' : caso.farmacos ? textosFarmacos.rotuloNota : 'La fisiología.', texto: caso.nota }] : []),
      ]
    : [{ texto: hayEntradas() ? 'Esta combinación no es uno de los casos del simulador. Mira qué mecanismos se mueven y compara las escalas de tiempo.' : 'Sin causas: todo está en su valor normal.' }];
  const activos = [...ordenCausas, ...ordenFarmacos, ...ordenEjercicio].filter((id) => (entradas()[id] ?? 0) !== 0);
  return {
    titulo: caso ? `${caso.id} · ${caso.nombre}` : hayEntradas() ? 'Combinación libre' : 'Sin causas (todo normal)',
    chips: chipsEnlace(),
    valores: v,
    nombre: (id) => nombreAnalitica[id] ?? cortoLimpio(id),
    determinantes,
    principal: textosTema.fichaEstudio,
    preguntas: textosTema.fichaEstudio?.preguntas,
    analitica: panelAnalitica,
    grupos: gruposMecanismos.map((g) => ({ nombre: g.nombre, nodos: g.nodos })),
    queMirar: queMirarFicha,
    avisos,
    fichas: activos.map((id) => {
      const f = fichas[id];
      const n = nodo(id);
      return {
        nombre: `${n.nombre} · ${textoMando(n, entradas()[id])}${n.tipo === 'causa' && variante(id) ? ` · ${variante(id)!.corto}` : ''}`,
        apartados: [
          f?.queEs ? { titulo: 'Qué es', texto: f.queEs } : null,
          f?.queHace ? { titulo: 'Qué hace', texto: f.queHace } : null,
          caso && f?.enCaso?.[caso.id] ? { titulo: 'En este caso', texto: f.enCaso[caso.id] } : null,
          f?.consulta ? { titulo: 'En la consulta de fisioterapia', texto: f.consulta } : null,
        ].filter((x): x is { titulo: string; texto: string } => x !== null),
      };
    }),
    pregunta: pregunta.trim() || undefined,
    enlace: enlaceCaso(pregunta),
    fuente: FUENTES,
  };
}
const cabecera = h(
  'header',
  { class: 'cabecera' },
  h(
    'div',
    { class: 'titulo' },
    h('h1', {}, modelo.nombre),
    h('p', { class: 'tenue' }, textosTema.subtitulo),
  ),
  h(
    'div',
    { class: 'controles' },
    h('label', { class: 'campo-caso' }, h('span', { class: 'tenue' }, 'Caso'), selectorCaso),
    chipReto,
    chipTratamiento,
    chipEjercicio,
    h('div', { class: 'grupo-escala' }, interruptorEscala, notaEscalaSesion, interruptorPartida, notaHoras),
    botonReto,
    compartir.raiz,
    ajustes,
    botonSonido,
    botonRestablecer,
  ),
);

// --- Ficha ---
// «Ampliar con IA»: barra al seleccionar texto y pie de cada ficha.
const ia = iniciarAmpliarIA();
const ficha = crearFicha(modeloActual, {
  fichas,
  simuladorIA: textosTema.simuladorIA,
  nombreCorto,
  terminos,
  pieIA: (contexto, texto) => ia.pie(contexto, texto),
  valorOrientativo: (id, ctx) => (verValores ? textoOrientativo(id, ctx.valores) : null),
  ...(textosTema.farmacos ? { farmacos: { tipo: textosTema.farmacos.tipo, pestana: textosTema.farmacos.pestana } } : {}),
  ...(fichaIndicador ? { indicador: { ...fichaIndicador, valor: (ctx: { valores: Estado }) => dial.anuncio(ctx.valores).replace(/\.$/, ''), orientativo: (ctx: { valores: Estado }) => (verValores ? orientativoPerfil(ctx.valores) : null) } } : {}),
  alVerCapas: () => {
    vasos.ponerCapas?.(true);
    vasos.raiz.scrollIntoView({ block: 'nearest' });
  },
});
const abrirFicha = (id: string) =>
  ficha.abrir(id, {
    valores: resultado.valores,
    escala,
    momento,
    base: resultado.base,
    // En el reto, ni el caso (sus textos nombran la causa) ni el valor de las causas.
    caso: enReto() ? undefined : casoActual(),
    hayCausas: hayEntradas(),
    ocultarCausas: enReto(),
  });

/**
 * Fase N6c: tratamientos que solo actúan en «Horas» (los sueros: todas sus
 * relaciones acaban ahí). Fase G6c (J1): la regla del motor,
 * `tratamientosSoloEnHoras` (los `modula` no cuentan), la misma que decide qué va
 * encima de la partida.
 */
const soloHorasModelo = tratamientosSoloEnHoras(modelo);
const soloHoras = new Set(ordenFarmacos.filter((id) => conHoras && soloHorasModelo.has(id)));
/**
 * Fase G6c (J1 y J29 de docs/glucemia/revision-g6-fable.md): en «Horas», los
 * tratamientos de base van en la partida (con `horas.tratamientosEnPartida`) y
 * los desencadenantes (la comida y el estrés) empiezan ahora: su pastilla lo dice.
 */
const enPartidaHoras = new Set(conHoras && modelo.horas?.tratamientosEnPartida && textosTema.horas?.enPartida ? ordenFarmacos.filter((id) => !soloHoras.has(id)) : []);
const empiezanAhora = new Set(conHoras && textosTema.horas?.empiezaAhora ? modelo.horas?.desencadenantes ?? [] : []);
const enHorasAhora = () => escala === 'horas' && !enSesion();

// --- Causas ---
const mandos = new Map<string, Mando>();
for (const id of ordenCausas) {
  mandos.set(
    id,
    crearMando(
      nodo(id),
      corto(id),
      (v) => {
        sonido.sintonia(Math.abs(v - causas[id]) * 6);
        causas[id] = v;
        programar();
      },
      () => (enReto() ? alternarRespuesta(id) : abrirFicha(id)),
      {
        de: (v) => {
          // Fase G6c (J29): en «Horas», la comida y el estrés empiezan ahora (encima de la partida).
          if (empiezanAhora.has(id) && enHorasAhora() && v !== 0) return { texto: textosTema.horas!.empiezaAhora!, tipo: 'farmaco' };
          const f = frecuenciaDe(nodo(id), v);
          return f && f !== 'comun' ? { texto: reglasAvisos.frecuencia[f].pastilla, tipo: f } : undefined;
        },
        titulo: reglasAvisos.queMideFrecuencia,
      },
    ),
  );
}
// --- Fármacos (fase 4): mandos de acero con su rueda de dosis ---
const mandosFarmaco = new Map<string, Mando>();
for (const id of ordenFarmacos) {
  const m = crearMando(
    nodo(id),
    corto(id),
    (v) => {
      sonido.sintonia(Math.abs(v - farmacos[id]) * 6);
      farmacos[id] = v;
      // Fase N6c: un suero solo actúa en «Horas». Girarlo en otra escala pasa a «Horas»
      // (como girar una sesión pasa a «Durante»): si no, la rueda no haría nada a la vista.
      // Fase G7c (M1): con la sesión puesta, la rápida y la glucosa oral van encima del reposo: no se sale de la sesión.
      if (soloHoras.has(id) && v > 0 && escala !== 'horas' && !(encimaSesion.has(id) && haySesion())) {
        escala = 'horas';
        momento = 'antes';
      }
      programar();
    },
    () => abrirFicha(id),
    soloHoras.has(id)
      ? { de: () => ({ texto: textosTema.horas!.soloHoras, tipo: 'farmaco' }), titulo: textosTema.horas!.soloHorasFuera }
      : enPartidaHoras.has(id)
        ? { de: () => ({ texto: enHorasAhora() ? textosTema.horas!.enPartida! : farmacosVista[id].pastilla, tipo: 'farmaco' }), titulo: 'Dónde actúa; en «Horas», va en la partida: el paciente ya lo tomaba' }
        : { de: () => ({ texto: farmacosVista[id].pastilla, tipo: 'farmaco' }), titulo: 'Dónde actúa' },
  );
  m.raiz.classList.add('farmaco');
  mandosFarmaco.set(id, m);
}
const quitarTratamiento = h('button', { type: 'button', class: 'boton quitar-tratamiento' }, textosFarmacos.quitar);
/** Fase N6c: nota del panel de tratamientos si hay un suero puesto fuera de «Horas». */
const notaSoloHoras = h('p', { class: 'nota-solo-horas', hidden: true }, textosTema.horas?.soloHorasFuera ?? '');
/**
 * Fase IC6c (J1): en «Horas», si la partida tiene alguno de los nodos del tema en
 * el tope y hay girado un tratamiento que solo actúa en «Horas», la nota de tope
 * (desde el tope el simulador no distingue cuánto líquido sobra).
 */
function notaTopeHoras(): Interaccion | undefined {
  const n = textosTema.horas?.notaTope;
  if (!n || escala !== 'horas' || enSesion() || !resultado.base) return undefined;
  if (![...soloHoras].some((id) => farmacos[id] > 0)) return undefined;
  const base = resultado.base;
  const enElTope = enTope(base, reglasAvisos).filter((id) => n.nodos.includes(id));
  return enElTope.length ? { id: 'notaTopeHoras', todas: [], titulo: n.titulo, texto: n.texto, nivel: 'nota' } : undefined;
}
function pintarSoloHoras() {
  const fuera = escala !== 'horas' || enSesion();
  // Fase G7c (M1): con la sesión, lo de encima actúa.
  const actuaEnSesion = (id: string) => encimaSesion.has(id) && haySesion() && escala === 'estable';
  // Fase G6c (J1, J29): «en la partida» y «empieza ahora», solo en «Horas».
  for (const id of enPartidaHoras) mandosFarmaco.get(id)?.repintarPastilla();
  for (const id of empiezanAhora) mandos.get(id)?.repintarPastilla();
  let alguno = false;
  for (const id of soloHoras) {
    const inactivo = fuera && farmacos[id] !== 0 && !actuaEnSesion(id);
    alguno ||= inactivo;
    mandosFarmaco.get(id)!.raiz.toggleAttribute('data-inactivo', inactivo);
  }
  notaSoloHoras.hidden = !alguno;
  // Fase N7c: lo mismo con las ruedas del día de la prueba.
  let algunaPrueba = false;
  for (const id of ordenPrueba) {
    const inactivo = fuera && ejercicio[id] !== 0;
    algunaPrueba ||= inactivo;
    mandosEjercicio.get(id)?.raiz.toggleAttribute('data-inactivo', inactivo);
  }
  notaPruebaFuera.hidden = !algunaPrueba;
}
quitarTratamiento.addEventListener('click', () => {
  for (const id of ordenFarmacos) farmacos[id] = 0;
  for (const m of mandosFarmaco.values()) m.poner(0);
  actualizar();
});

/**
 * Fase G6c (J15 y J16 de docs/glucemia/revision-g6-fable.md): los avisos del
 * combustible. La hipoglucemia con un fármaco que la da (dos grados; el segundo,
 * «importante», no «grave») y, después, las cetonas (la cetosis con un iSGLT2,
 * de precaución; la cetoacidosis y la euglucémica, que leen el mapa).
 */
function avisosCombustible(v: Record<string, number>): Interaccion[] {
  const lista: Interaccion[] = [];
  // Fase G7c (X12): antes de la sesión, la glucosa baja la dice el aviso de «no empezar».
  const noEmpezar = avisoNoEmpezarSesion();
  const tapada = momento === 'antes' && (noEmpezar?.motivo === 'glucosaBaja' || noEmpezar?.motivo === 'glucosaMuyBaja');
  const hipo = tapada ? undefined : avisoHipoglucemia(reglasAvisos, entradas(), v, momento);
  if (hipo) lista.push({ id: 'hipoglucemia', todas: [], titulo: hipo.titulo, texto: hipo.texto, nivel: hipo.nivel === 'importante' ? 'contraindicado' : 'precaucion' });
  const cet = avisoCetonas(reglasAvisos, entradas(), v);
  if (cet) lista.push({ id: `cetonas-${cet.tipo}`, todas: [], titulo: cet.titulo, texto: cet.texto, nivel: cet.tipo === 'cetosis-isglt2' ? 'precaucion' : 'contraindicado' });
  return lista;
}

/**
 * Fase IC7c: avisos de la sesión de ejercicio (X17–X20): la sesión (o el
 * programa) no indicada y la presión que no sube con el esfuerzo. Miran el
 * reposo del paciente (`resultado.base` en la sesión).
 */
/**
 * Fase G7c (X12, X13): el aviso de «no empezar» de la glucemia. Mira al paciente
 * justo antes de empezar (el «sin la sesión», X3) y las cetonas de reposo.
 */
function avisoNoEmpezarSesion() {
  if (!reglasAvisos.sesionGlucemia || !haySesion() || escala !== 'estable') return undefined;
  const d = calcular('estable', 'durante');
  return avisoNoEmpezar(reglasAvisos, entradas(), d.sinSesion ?? d.base ?? d.valores, d.base ?? d.valores);
}

/** Fase G7c (X14, X16): las notas de la sesión de la glucemia (empezar por debajo de lo recomendado; la hipoglucemia tardía). */
function notasSesion(): Interaccion[] {
  if (!reglasAvisos.sesionGlucemia || !haySesion() || escala !== 'estable') return [];
  const d = calcular('estable', 'durante');
  const lista: Interaccion[] = [];
  const antes = d.sinSesion ?? d.base ?? d.valores, reposo = d.base ?? d.valores;
  const precaucion = notaPrecaucionSesion(reglasAvisos, entradas(), momento, antes, reposo);
  if (precaucion) lista.push({ id: 'precaucionSesion', todas: [], titulo: precaucion.titulo, texto: precaucion.texto, nivel: 'precaucion' });
  const tardia = notaTardiaSesion(reglasAvisos, entradas(), momento, antes, reposo);
  if (tardia) lista.push({ id: 'hipoglucemiaTardia', todas: [], titulo: tardia.titulo, texto: tardia.texto, nivel: 'nota' });
  return lista;
}

function avisosSesion(): Interaccion[] {
  const v = resultado.valores;
  const lista: Interaccion[] = [];
  const noEmpezar = avisoNoEmpezarSesion();
  if (noEmpezar) lista.push({ id: `noEmpezar-${noEmpezar.motivo}`, todas: [], titulo: noEmpezar.titulo, texto: noEmpezar.texto, nivel: 'contraindicado' });
  // IC7d (L5): el tope, en el paciente sin el entrenamiento (como llega antes del programa).
  const p = partidaEfectiva();
  const sinEntrenamiento = reposoSinEntrenamiento(modelo, entradas(), momento, escala, escala === 'horas' ? { variantes, partida: p } : { variantes });
  const noIndicada = avisoSesionNoIndicada(reglasAvisos, entradas(), momento, v, resultado.base, sinEntrenamiento);
  if (noIndicada) lista.push({ id: `sesionNoIndicada-${noIndicada.motivo}`, todas: [], titulo: noIndicada.titulo, texto: noIndicada.texto, nivel: 'contraindicado' });
  const presion = avisoPresionNoSube(reglasAvisos, entradas(), momento, v, resultado.base);
  if (presion) lista.push({ id: 'presionNoSube', todas: [], titulo: presion.titulo, texto: presion.texto, nivel: 'contraindicado' });
  return lista;
}

// --- Ejercicio (fase 5): mandos de cobre de la sesión y del entrenamiento ---
const mandosEjercicio = new Map<string, Mando>();
for (const id of ordenEjercicio) {
  const sesion = ordenSesion.includes(id);
  const prueba = ordenPrueba.includes(id);
  const m = crearMando(
    nodo(id),
    corto(id),
    (v) => {
      sonido.sintonia(Math.abs(v - ejercicio[id]) * 6);
      ejercicio[id] = v;
      // Girar una rueda de la sesión con el momento en «Antes» pasa a «Durante»:
      // si no, la rueda no haría nada a la vista.
      if (sesion && v > 0 && momento === 'antes') momento = 'durante';
      // Fase IC7c (X3): la sesión no tiene escala; girarla saca de «Horas» (la sesión parte del estado estable).
      if (sesion && v > 0 && escala === 'horas') escala = 'estable';
      // Fase N7c: las ruedas de la prueba solo actúan en «Horas» (como los sueros):
      // girarlas en otra escala pasa a «Horas», con la persona en su estado habitual.
      if (prueba && v !== 0 && escala !== 'horas') {
        escala = 'horas';
        partida = 'cronica';
        momento = 'antes';
      }
      programar();
    },
    // Fase N8 (T2): en el reto del día de la prueba, la placa de la bebida es una respuesta.
    () => (ocultasReto().includes(id) ? alternarRespuesta(id) : abrirFicha(id)),
    prueba
      ? { de: () => ({ texto: textosTema.horas!.soloHoras, tipo: 'ejercicio' }), titulo: textosPrueba?.fuera ?? '' }
      : { de: () => ({ texto: sesion ? 'minutos' : 'meses', tipo: 'ejercicio' }), titulo: sesion ? 'Una sesión: dura minutos' : 'Entrenamiento: meses' },
  );
  m.raiz.classList.add('ejercicio');
  mandosEjercicio.set(id, m);
}
const botonesMomento = (['antes', 'durante', 'despues'] as Momento[]).map((mo) => {
  const b = h('button', { type: 'button', 'data-momento': mo, 'aria-pressed': 'false' }, NOMBRE_MOMENTO[mo]);
  b.addEventListener('click', () => {
    momento = mo;
    // Fase IC7c (X3): con «Durante» o «Al terminar», fuera de «Horas».
    if (mo !== 'antes' && escala === 'horas') escala = 'estable';
    // Sin ninguna sesión puesta, «Durante» y «Al terminar» empiezan con una sesión aeróbica moderada.
    if (mo !== 'antes' && ordenSesion.every((id) => ejercicio[id] === 0)) {
      ejercicio.sesionAerobica = 0.5;
      mandosEjercicio.get('sesionAerobica')!.poner(0.5);
    }
    actualizar();
  });
  return b;
});
const idMomento = 'titulo-momento';
const selectorMomento = h('div', { class: 'interruptor selector-momento', role: 'group', 'aria-labelledby': idMomento }, ...botonesMomento);
const sinEjercicio = h('button', { type: 'button', class: 'boton quitar-tratamiento quitar-ejercicio' }, 'Sin ejercicio');
sinEjercicio.addEventListener('click', () => {
  for (const id of ordenEjercicio) ejercicio[id] = 0;
  for (const m of mandosEjercicio.values()) m.poner(0);
  momento = 'antes';
  actualizar();
});
const rotulo = (titulo: string, detalle: string, id?: string) =>
  h('p', { class: 'rotulo-ejercicio', id }, h('span', {}, titulo), h('span', { class: 'rotulo-detalle' }, detalle));
/** Fase N7c: nota de la pestaña «Ejercicio» si hay una rueda de la prueba girada fuera de «Horas». */
const notaPruebaFuera = h('p', { class: 'nota-solo-horas', hidden: true }, textosPrueba?.fuera ?? '');
const rejillaEjercicio = h(
  'div',
  { class: 'rejilla-mandos rejilla-ejercicio', id: 'rejilla-ejercicio', role: 'tabpanel', 'aria-labelledby': 'pestana-panel-ejercicio' },
  ...(ordenSesion.length
    ? [
        rotulo('Sesión', 'minutos · momento', idMomento),
        selectorMomento,
        ...ordenSesion.map((id) => mandosEjercicio.get(id)!.raiz),
        h('div', { class: 'celda-quitar' }, sinEjercicio),
      ]
    : []),
  ...(ordenEntrenamiento.length ? [rotulo('Entrenamiento', 'meses · en reposo'), ...ordenEntrenamiento.map((id) => mandosEjercicio.get(id)!.raiz)] : []),
  // Fase N7c: el día de la prueba (la natremia), sin selector de momento.
  ...(ordenPrueba.length
    ? [
        rotulo(textosPrueba?.rotulo ?? 'Prueba', textosPrueba?.detalle ?? ''),
        ...ordenPrueba.map((id) => mandosEjercicio.get(id)!.raiz),
        h('div', { class: 'celda-quitar' }, sinEjercicio),
        notaPruebaFuera,
      ]
    : []),
);
rejillaEjercicio.classList.toggle('rejilla-prueba', ordenPrueba.length > 0);

// Pestañas «Causas | Fármacos | Ejercicio» dentro del panel de madera. En el
// móvil son pestañas de la barra (src/app/movil.ts) y estas no se ven.
const NOMBRE_VISTA: Record<VistaPanel, string> = { causas: 'Causas', farmacos: textosFarmacos.pestana, ejercicio: 'Ejercicio' };
let vistaPanel: VistaPanel = 'causas';
const cuentaFarmacos = h('span', { class: 'cuenta-farmacos', hidden: true });
const cuentaEjercicio = h('span', { class: 'cuenta-farmacos cuenta-ejercicio', hidden: true });
const pestanasPanel = VISTAS.map((v) => {
  const b = h(
    'button',
    { type: 'button', role: 'tab', id: `pestana-panel-${v}`, 'aria-controls': `rejilla-${v}`, 'data-vista': v },
    NOMBRE_VISTA[v],
    v === 'farmacos' ? cuentaFarmacos : v === 'ejercicio' ? cuentaEjercicio : null,
  );
  b.addEventListener('click', () => ponerVistaPanel(v));
  return b;
});
const listaPanel = h('div', { role: 'tablist', 'aria-label': VISTAS.map((v) => NOMBRE_VISTA[v]).join(', '), class: 'pestanas-panel' }, ...pestanasPanel);
// Con solo «Causas» (natremia), sin pestañas.
listaPanel.hidden = VISTAS.length === 1;
listaPanel.addEventListener('keydown', (e) => {
  const i = VISTAS.indexOf(vistaPanel);
  const n = VISTAS.length;
  const destino = e.key === 'ArrowRight' ? (i + 1) % n : e.key === 'ArrowLeft' ? (i + n - 1) % n : e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : -1;
  if (destino < 0) return;
  e.preventDefault();
  ponerVistaPanel(VISTAS[destino], true);
});
const ayudaPanel = h('p', { class: 'ayuda-panel' });
/**
 * Fase 7 (opción A de la maqueta): franja con la variante de la causa
 * («Bilateral · Unilateral · Riñón único»). Ocupa el sitio de la ayuda mientras
 * la causa está activa, en la vista de causas y fuera del reto sin corregir.
 */
const franjasVariante = causasConVariantes.map((n) => {
  const etiqueta = h('span', { class: 'franja-variante-etiqueta', id: `variante-${n.id}` }, cortoLimpio(n.id));
  const botones = n.variantes!.map((va) => {
    const b = h('button', { type: 'button', class: 'franja-variante-boton', 'aria-pressed': 'false', 'data-variante': va.id }, va.nombre);
    b.addEventListener('click', () => {
      if (variantes[n.id] === va.id) return;
      variantes[n.id] = va.id;
      programar();
    });
    return b;
  });
  const raiz = h(
    'div',
    { class: 'franja-variante', hidden: true },
    etiqueta,
    h('div', { class: 'franja-variante-grupo', role: 'group', 'aria-labelledby': `variante-${n.id}` }, ...botones),
  );
  return { id: n.id, raiz, botones };
});
function pintarVariantes() {
  const oculta = enReto();
  let alguna = false;
  for (const f of franjasVariante) {
    const activa = Math.abs(causas[f.id]) >= reglasAvisos.causaActiva && !oculta;
    const visible: boolean = activa && !alguna && vistaPanel === 'causas';
    alguna ||= visible;
    f.raiz.hidden = !visible;
    for (const b of f.botones) b.setAttribute('aria-pressed', String(b.dataset.variante === variantes[f.id]));
    // El mismo umbral que la franja: sin franja para cambiarla, la placa no la nombra.
    mandos.get(f.id)?.ponerVariante(Math.abs(causas[f.id]) >= reglasAvisos.causaActiva && !oculta ? variante(f.id)?.corto ?? null : null);
  }
  ayudaPanel.hidden = alguna;
}
const rejillaCausas = h('div', { class: 'rejilla-mandos', id: 'rejilla-causas', role: 'tabpanel', 'aria-labelledby': 'pestana-panel-causas' }, ...[...mandos.values()].map((m) => m.raiz));
const rejillaFarmacos = h(
  'div',
  { class: 'rejilla-mandos rejilla-farmacos', id: 'rejilla-farmacos', role: 'tabpanel', 'aria-labelledby': 'pestana-panel-farmacos' },
  ...[...mandosFarmaco.values()].map((m) => m.raiz),
  h('div', { class: 'celda-quitar' }, quitarTratamiento),
  notaSoloHoras,
);
const panelCausas = h(
  'section',
  { class: 'panel-causas', 'aria-labelledby': 't-causas', 'data-vista': 'causas' },
  h(
    'div',
    { class: 'panel-causas-cabecera' },
    h('h2', { id: 't-causas', class: 'oculto' }, 'Causas, fármacos y ejercicio'),
    listaPanel,
    ayudaPanel,
    ...franjasVariante.map((f) => f.raiz),
  ),
  h('div', { class: 'pila-rejillas' }, rejillaCausas, rejillaFarmacos, rejillaEjercicio),
  h('p', { class: 'ayuda-mandos' }, 'Arrastra en círculo, usa la rueda del ratón o las flechas del teclado.'),
);
/** Muestra los mandos de causas, fármacos o ejercicio (en el móvil, la pestaña correspondiente). */
function ponerVistaPanel(v: VistaPanel, foco = false) {
  vistaPanel = v;
  panelCausas.dataset.vista = v;
  for (const b of pestanasPanel) {
    const sel = b.dataset.vista === v;
    b.setAttribute('aria-selected', String(sel));
    b.tabIndex = sel ? 0 : -1;
  }
  rejillaCausas.toggleAttribute('inert', v !== 'causas');
  rejillaFarmacos.toggleAttribute('inert', v !== 'farmacos');
  rejillaEjercicio.toggleAttribute('inert', v !== 'ejercicio');
  ayudaPanel.textContent =
    v === 'causas' && enReto() && ocultasReto().length && textosTema.reto ? textosTema.reto.respuesta
    : v === 'causas' && enReto() ? `Toca las causas que creas que explican el caso (${retoActual()?.profesor ? 'hasta tres' : CUANTAS_CAUSAS})`
    : v === 'causas' && reto ? 'Solución: los mandos muestran el paciente · toca una placa para ver su ficha'
    // Con el dedo, los mandos se giran manteniéndolos pulsados (mando.ts).
    : v === 'causas' ? (dedo() ? 'Mantén pulsado un mando y gíralo · toca su placa para ver la ficha' : 'Gira un mando · toca su placa para ver la ficha')
    : v === 'farmacos' ? `${dedo() ? 'Mantén pulsada la dosis y gírala' : 'Gira la dosis'} · toca la placa para ver la ficha del ${textosFarmacos.tipo.toLowerCase()}`
    // V22 (revisión de la N7c): sin «actúan en Horas», que ya dicen el rótulo y la pastilla de cada rueda.
    // Y16 (revisión de la N8c): durante el reto las ruedas no se giran y la placa oculta es la respuesta.
    : v === 'ejercicio' && ocultasReto().length && textosTema.reto ? textosTema.reto.ayudaOcultas
    : textosPrueba ? `${dedo() ? 'Mantén pulsada una rueda y gírala' : 'Gira una rueda'} · toca la placa para ver la ficha`
    : 'Elige el momento y la intensidad · toca la placa para ver la ficha';
  pintarVariantes();
  movil?.elegirVista(v);
  if (foco) (MOVIL.matches ? null : pestanasPanel.find((b) => b.dataset.vista === v))?.focus();
}

// --- Centro: dibujo del tema (vasos), indicador principal (dial) y salidas ---
const vasos = crearVistaCentral(tema.vista.central, {
  modelo,
  alLatir: () => sonido.latido(),
  alLeer: () => movil.abrirLectura(),
  capas: capasVaso,
  alCapas: () => movil.cerrarHoja(),
  textos: textosTema,
});
const listaVaso = propiedadesVaso.map((p) => {
  const flechaVaso = h('span', { class: 'flecha' });
  const li = h('li', {}, h('span', {}, h('span', {}, p.propiedad), h('span', { class: 'tenue' }, ` · ${p.texto}`)), flechaVaso);
  return { ...p, li, flechaVaso };
});
const listaVasoUl = h('ul', { class: 'lista-vaso', 'aria-label': vasos.etiquetaLista }, ...listaVaso.map((p) => p.li));
vasos.cuerpo.append(listaVasoUl);

const dial = crearIndicador(tema.vista.indicador, (id) => abrirFicha(id));
// P2 de la revisión de la IC5: la etiqueta del perfil junto al título del dibujo central.
if (dial.etiquetaCabecera) vasos.raiz.querySelector('.tarjeta-cabecera h2')?.after(dial.etiquetaCabecera);
const ventanasSalida = new Map<string, Indicador>(
  determinantes.map((id) => [id, crearVentana(corto(id), 300, () => abrirFicha(id))]),
);
for (const [id, v] of ventanasSalida) v.raiz.setAttribute('data-ficha', id);
/** Fase 6, punto 5: presión orientativa bajo el dial (solo con el dial de presión). */
const presionOrientativa = h('p', { class: 'presion-orientativa', hidden: true });
const conPresion = tema.vista.indicador === 'presion';
if (conPresion) dial.raiz.append(presionOrientativa);
const tarjetaPresion = h(
  'div',
  { class: 'tarjeta presion' },
  h('h2', { class: 'oculto' }, textosTema.tituloIndicador),
  dial.raiz,
  h(
    'div',
    { class: 'determinantes' },
    h('h3', {}, textosTema.tituloSalidas),
    ...[...ventanasSalida.values()].map((v) => v.raiz),
  ),
);
const centro = h('section', { class: 'columna-centro', 'aria-labelledby': 't-vasos' }, vasos.raiz, tarjetaPresion);
// La analítica se añade al centro más abajo, cuando está creada.

// --- Mecanismos ---
const ventanasMecanismo = new Map<string, Indicador>();
const panelMecanismos = h(
  'section',
  { class: 'tarjeta panel-mecanismos', 'aria-labelledby': 't-mec' },
  h('div', {}, h('h2', { id: 't-mec' }, 'Mecanismos'), h('p', { class: 'tenue pequeno' }, 'Se mueven solos · toca uno para ver por qué')),
  ...gruposMecanismos.map((g) => {
    const idGrupo = `g-${g.nodos[0]}`;
    return h(
      'div',
      { class: 'grupo', role: 'group', 'aria-labelledby': idGrupo, 'data-solo-prueba': soloDePrueba(g.nodos) ? '' : undefined },
      h('h3', { id: idGrupo }, g.nombre),
      h(
        'div',
        { class: 'rejilla-ventanas' },
        ...g.nodos.map((id) => {
          const v = crearVentana(corto(id), 160, () => abrirFicha(id));
          v.raiz.setAttribute('data-ficha', id);
          ventanasMecanismo.set(id, v);
          return v.raiz;
        }),
      ),
    );
  }),
);

/** Fase N7c: grupos de mecanismos que solo mueve la prueba (el sudor): solo se ven el día de la prueba. */
const gruposSoloPrueba = [...panelMecanismos.querySelectorAll<HTMLElement>('[data-solo-prueba]')];
function pintarGruposPrueba() {
  const ver = diaDePrueba();
  let cambia = false;
  for (const g of gruposSoloPrueba) {
    cambia ||= g.hidden === ver;
    g.hidden = !ver;
  }
  if (cambia) requestAnimationFrame(() => ajustarTablero());
}

// --- Analítica ---
/** Fase G5: el valor solo se mueve en estado estable (la HbA1c de la glucemia). */
const soloEnEstable = (id: string) => !!tema.vista.analiticaSoloEstable?.nodos.includes(id);
const celdasAnalitica = panelAnalitica.map((id) => {
  const valor = h('span', { class: 'analito-flecha' });
  // Cada valor abre su ficha (los cuatro que son mecanismos, la del mecanismo).
  // Fase 6, punto 5: cifra orientativa y rango normal, solo si están activados.
  const cifra = h('span', { class: 'analito-cifra', hidden: true });
  const rango = h('span', { class: 'analito-rango', hidden: true });
  // Fase G5 (G-E6): «solo en estable» bajo los valores que solo se mueven en estado estable (la HbA1c).
  const soloEstable = soloEnEstable(id) ? h('span', { class: 'analito-solo-estable', hidden: true }, tema.vista.analiticaSoloEstable!.texto) : null;
  const boton = h('button', { type: 'button', class: 'analito', 'data-ficha': id }, h('span', {}, nombreAnalitica[id] ?? corto(id)), valor, cifra, rango, soloEstable);
  boton.addEventListener('click', () => abrirFicha(id));
  const celda = h('div', { class: 'analito-celda', role: 'listitem' }, boton);
  return { id, celda, boton, valor, cifra, rango, soloEstable };
});
const subtituloAnalitica = h('span', { class: 'analitica-escala' });
const panelAnalitica_ = h(
  'section',
  { class: 'panel-analitica', 'aria-labelledby': 't-lab' },
  h('div', { class: 'analitica-cabecera' }, h('h2', { id: 't-lab' }, 'Analítica'), subtituloAnalitica),
  h('div', { class: 'rejilla-analitica', role: 'list' }, ...celdasAnalitica.map((c) => c.celda)),
);

// --- Qué mirar ---
const notaTitulo = h('h2', { id: 't-nota' });
const notaCuerpo = h('div', { class: 'nota-cuerpo' });
centro.append(panelAnalitica_);
const tarjetaNota = h('aside', { class: 'tarjeta nota', 'aria-labelledby': 't-nota' }, notaTitulo, notaCuerpo);

// --- Avisos de realismo (docs/diseno.md) ---
// «Combinación hipotética»: en la pantalla ancha, tira bajo la cabecera; en el
// móvil, la barra «Qué mirar» la anuncia y la hoja muestra la banda.
const ICONO_AVISO = () =>
  s('svg', { width: 20, height: 20, viewBox: '0 0 22 22', 'aria-hidden': 'true', class: 'icono-aviso' },
    s('circle', { cx: 11, cy: 11, r: 9.5, fill: 'none', 'stroke-width': 1.6 }),
    s('path', { d: 'M11 6.5v6', 'stroke-width': 1.8, 'stroke-linecap': 'round' }),
    s('circle', { cx: 11, cy: 15.6, r: 1.1, class: 'icono-aviso-punto' }),
  );
/** Icono «i» de las notas de interacción entre causas (fase 6): informan, no avisan. */
const ICONO_NOTA = () =>
  s('svg', { width: 20, height: 20, viewBox: '0 0 22 22', 'aria-hidden': 'true', class: 'icono-aviso icono-nota' },
    s('circle', { cx: 11, cy: 11, r: 9.5, fill: 'none', 'stroke-width': 1.6 }),
    s('circle', { cx: 11, cy: 6.6, r: 1.1, class: 'icono-aviso-punto' }),
    s('path', { d: 'M11 9.6v6', 'stroke-width': 1.8, 'stroke-linecap': 'round' }),
  );
/**
 * Nombre de una causa en los avisos. Si la frecuencia depende del extremo (ADH
 * autónoma), el del extremo: «Diabetes insípida central», «SIADH».
 */
function nombreAviso(id: string): string {
  const n = nodo(id);
  if (n.frecuenciaExtremos && n.etiquetas && causas[id] !== 0) {
    const t = n.etiquetas[causas[id] < 0 ? 0 : 1];
    return t.charAt(0).toUpperCase() + t.slice(1);
  }
  return cortoLimpio(id);
}
const chipsCausas = (lista: CausaNoComun[]) =>
  h('div', { class: 'chips-aviso' }, ...lista.map((c) => h('span', { class: 'chip-aviso' }, `${nombreAviso(c.id)} · ${reglasAvisos.frecuencia[c.frecuencia].chip}`)));
// Caso abierto desde un enlace: tira bajo la cabecera (pantalla ancha) o banda
// en «Qué mirar» y barra del pie (móvil), con la pregunta del profesor.
let compartido: { pregunta: string } | null = null;
const textoCompartido = h('p', { class: 'pregunta-compartida' });
const ocultarCompartido = h('button', { type: 'button', class: 'boton boton-ocultar' }, 'Quitar');
const tiraCompartido = h('section', { class: 'tira-compartido', role: 'status', 'aria-label': 'Caso compartido', hidden: true },
  h('h2', {}, ICONO_ENLACE(), 'Caso compartido'), textoCompartido, ocultarCompartido);
const parrafoPregunta = (pregunta: string) => h('p', { class: 'pregunta-compartida' }, h('strong', {}, 'Pregunta: '), pregunta);
function pintarCompartido() {
  tiraCompartido.hidden = !compartido;
  if (compartido?.pregunta) textoCompartido.replaceChildren(h('strong', {}, 'Pregunta: '), compartido.pregunta);
  else textoCompartido.replaceChildren('Abierto desde un enlace');
  textoCompartido.classList.toggle('sin-pregunta', !compartido?.pregunta);
}
function bandaCompartido() {
  const ocultar = h('button', { type: 'button', class: 'boton boton-ocultar' }, 'Quitar');
  ocultar.addEventListener('click', quitarCompartido);
  return h('section', { class: 'tira-compartido banda-compartido banda-nota', role: 'note' },
    h('h3', {}, ICONO_ENLACE(), 'Caso compartido'),
    compartido?.pregunta ? parrafoPregunta(compartido.pregunta) : h('p', { class: 'pregunta-compartida sin-pregunta' }, 'Abierto desde un enlace'),
    ocultar,
  );
}
function quitarCompartido() {
  compartido = null;
  actualizar();
}
ocultarCompartido.addEventListener('click', quitarCompartido);
const tiraHipotetica = h('section', { class: 'banda-hipotetica tira-hipotetica', role: 'status', 'aria-label': reglasAvisos.hipotetica.titulo, hidden: true });
let claveHipotetica = '';
function pintarHipotetica(lista: CausaNoComun[]) {
  const clave = lista.map((c) => `${c.id}:${c.frecuencia}:${nombreAviso(c.id)}`).join(',');
  if (clave === claveHipotetica) return;
  claveHipotetica = clave;
  tiraHipotetica.hidden = lista.length === 0;
  tiraHipotetica.replaceChildren(
    ...(lista.length
      ? [ICONO_AVISO(), h('h2', {}, reglasAvisos.hipotetica.titulo), chipsCausas(lista), h('p', {}, reglasAvisos.hipotetica.texto)]
      : []),
  );
  // Cambia el alto disponible del tablero.
  requestAnimationFrame(() => ajustarTablero());
}
/** Lista en español: «a, b y c». */
const enumerar = (x: string[]) => (x.length < 2 ? x.join('') : `${x.slice(0, -1).join(', ')} y ${x[x.length - 1]}`);
/** «Tumor de renina» → «tumor de renina»; las siglas («ADH autónoma») se quedan. */
const enMinuscula = (t: string) => (/^\p{Lu}\p{Ll}/u.test(t) ? t.charAt(0).toLowerCase() + t.slice(1) : t);
/** Barra del móvil: «tumor de renina y feocromocitoma (causas raras)». */
function textoBarraHipotetica(lista: CausaNoComun[]): string {
  const nombres = lista.map((c) => enMinuscula(nombreAviso(c.id)));
  if (lista.every((c) => c.frecuencia === lista[0].frecuencia)) {
    return `${enumerar(nombres)} (${reglasAvisos.frecuencia[lista[0].frecuencia].plural})`;
  }
  return lista.map((c, i) => `${nombres[i]} (${reglasAvisos.frecuencia[c.frecuencia].pastilla})`).join(', ');
}
/** Banda completa (hoja del móvil). */
const bandaHipotetica = (lista: CausaNoComun[]) =>
  h('section', { class: 'banda-hipotetica banda-nota' },
    ICONO_AVISO(),
    h('div', { class: 'banda-cuerpo' }, h('h3', {}, reglasAvisos.hipotetica.titulo), h('p', {}, reglasAvisos.hipotetica.texto), chipsCausas(lista)),
  );

/**
 * Chip «fuera de rango» junto a un indicador saturado. Fase G5 (G3 de la
 * revisión de la calibración de la glucemia): con `propio`, el texto propio del
 * nodo («Glucógeno vacío») en vez del genérico.
 */
function marcarFuera(el: Element, si: boolean, propio?: { etiqueta: string; texto: string }) {
  const { etiqueta: rotulo, texto } = propio ?? reglasAvisos.fueraDeRango;
  el.classList.toggle('fuera-de-rango', si);
  let chip = el.querySelector(':scope > .chip-fuera');
  if (si && !chip) {
    chip = h('span', { class: 'chip-fuera', title: texto, 'aria-hidden': 'true' }, rotulo);
    el.append(chip);
  } else if (!si) chip?.remove();
  else if (propio && chip && chip.textContent !== rotulo) {
    chip.textContent = rotulo;
    chip.setAttribute('title', texto);
  }
  if (si) {
    const etiqueta = el.getAttribute('aria-label');
    if (etiqueta && !etiqueta.includes(texto)) {
      el.setAttribute('aria-label', etiqueta.replace(/\. Abrir/, `. ${texto} Abrir`));
    }
  }
}
/** Fase G5: texto propio del tope de un nodo, si el valor está en el tope de ese signo. */
const topePropio = (id: string, v: number) => {
  const t = reglasAvisos.fueraDeRango.textoNodo?.[id];
  return t && Math.sign(v) === t.signo ? t : undefined;
};

// --- Región viva: resume la presión tras cada cambio (con retardo) ---
const anuncio = h('p', { class: 'oculto', 'aria-live': 'polite' });
let temporizadorAnuncio = 0;
let ultimoAnuncio = '';
function anunciar() {
  clearTimeout(temporizadorAnuncio);
  temporizadorAnuncio = window.setTimeout(() => {
    const v = resultado.valores;
    const texto = `${nombreTiempo()}. ${dial.anuncio(v)}`;
    if (texto !== ultimoAnuncio) anuncio.textContent = ultimoAnuncio = texto;
  }, 900);
}

// --- Página ---
const app = document.getElementById('app')!;
const columnaIzquierda = h('div', { class: 'columna-izquierda' }, panelCausas, tarjetaNota);
const columnaDerecha = h('div', { class: 'columna-derecha' }, panelMecanismos);
const columnas = h('div', { class: 'columnas' }, columnaIzquierda, centro, columnaDerecha);
app.replaceChildren(
  // Degradados compartidos por todos los SVG.
  s(
    'svg',
    { width: 0, height: 0, 'aria-hidden': 'true', class: 'defs-globales' },
    s(
      'defs',
      {},
      s(
        'radialGradient',
        { id: 'laton', cx: '40%', cy: '35%', r: '70%' },
        s('stop', { offset: 0, 'stop-color': '#F6E3A6' }),
        s('stop', { offset: 0.55, 'stop-color': '#C9A24A' }),
        s('stop', { offset: 1, 'stop-color': '#7E5E22' }),
      ),
      s(
        'radialGradient',
        { id: 'cristal', cx: '50%', cy: '50%', r: '65%' },
        s('stop', { offset: 0, 'stop-color': '#FFE7B0' }),
        s('stop', { offset: 1, 'stop-color': '#E0A63E' }),
      ),
      // Fase 5: mando de cobre del ejercicio.
      s(
        'radialGradient',
        { id: 'cobre', cx: '40%', cy: '35%', r: '70%' },
        s('stop', { offset: 0, 'stop-color': '#FBD9BC' }),
        s('stop', { offset: 0.55, 'stop-color': '#C27445' }),
        s('stop', { offset: 1, 'stop-color': '#6B3518' }),
      ),
      // Fase 4: mando de acero de los fármacos.
      s(
        'radialGradient',
        { id: 'acero', cx: '40%', cy: '35%', r: '70%' },
        s('stop', { offset: 0, 'stop-color': '#FFFFFF' }),
        s('stop', { offset: 0.45, 'stop-color': '#B9C3CA' }),
        s('stop', { offset: 1, 'stop-color': '#5E6870' }),
      ),
      // Tema Clásico: mando de baquelita.
      s(
        'radialGradient',
        { id: 'baquelita', cx: '40%', cy: '35%', r: '70%' },
        s('stop', { offset: 0, 'stop-color': '#F7F1E3' }),
        s('stop', { offset: 0.6, 'stop-color': '#D9CFBB' }),
        s('stop', { offset: 1, 'stop-color': '#A99D85' }),
      ),
    ),
  ),
  cabecera,
  tiraCompartido,
  tiraHipotetica,
  // Tablero: causas y «Qué mirar» | vasos, presión y analítica | mecanismos.
  columnas,
  h(
    'footer',
    { class: 'pie-pagina tenue' },
    h('p', {}, `Modelo cualitativo con fines docentes. ${FUENTES} No es un simulador clínico.`),
    h('p', { class: 'version' }, `v${__VERSION__} · ${__RAMA__} · ${__COMMIT__}`),
  ),
  anuncio,
  ficha.raiz,
  selector.dialogo,
);

// --- Móvil: vasos y presión arriba, pestañas y «Qué mirar» al pie ---
const movil = crearMovil(
  {
    app, columnas, columnaIzquierda, centro, columnaDerecha,
    panelCausas, panelMecanismos, panelAnalitica: panelAnalitica_, tarjetaPresion,
    tarjetaNota, notaTitulo, notaCuerpo, vasos, listaVaso: listaVasoUl, dial: dial.raiz,
    indicador: dial, vistas: VISTAS, nombreFarmacos: textosFarmacos.pestana,
  },
  () => ajustarTablero(),
  (v) => ponerVistaPanel(v),
);
ponerVistaPanel(vistaPanel);

// --- Eventos de cabecera ---
// Sin reborde de foco al usar el selector con ratón o dedo; con teclado, sí.
selectorCaso.addEventListener('pointerdown', () => (selectorCaso.dataset.puntero = '1'));
selectorCaso.addEventListener('keydown', () => delete selectorCaso.dataset.puntero);
selectorCaso.addEventListener('blur', () => delete selectorCaso.dataset.puntero);
function cargarCaso(caso: Caso | undefined) {
  for (const id of ordenCausas) causas[id] = caso?.causas[id] ?? 0;
  for (const id of ordenFarmacos) farmacos[id] = caso?.farmacos?.[id] ?? 0;
  for (const id of ordenEjercicio) ejercicio[id] = caso?.ejercicio?.[id] ?? 0;
  momento = caso?.momento ?? 'antes';
  // Fase N6c: un caso de tratamiento de un tema con «Horas» se abre en su escala y su partida
  // (la primera expectativa: los sueros, en «Horas»). En la hipertensión, la escala no cambia.
  const primera = caso?.esperado[0];
  // Fase N7c: lo mismo con un caso de ejercicio (el día de la prueba, en «Horas»).
  if (conHoras && (caso?.farmacos || caso?.ejercicio) && primera) {
    escala = primera.escala;
    partida = primera.partida ?? 'cronica';
  }
  ponerVariantes(caso?.variantes);
  for (const [id, m] of mandos) m.poner(causas[id]);
  for (const [id, m] of mandosFarmaco) m.poner(farmacos[id]);
  for (const [id, m] of mandosEjercicio) m.poner(ejercicio[id]);
  actualizar();
}
botonRestablecer.addEventListener('click', () => {
  // En el reto, vuelve al paciente como empezó (sin tocar la respuesta).
  if (reto) {
    cargarReto();
    return;
  }
  for (const id of ordenCausas) causas[id] = 0;
  for (const id of ordenFarmacos) farmacos[id] = 0;
  ponerVariantes();
  for (const m of mandos.values()) m.poner(0);
  for (const m of mandosFarmaco.values()) m.poner(0);
  for (const id of ordenEjercicio) ejercicio[id] = 0;
  for (const m of mandosEjercicio.values()) m.poner(0);
  momento = 'antes';
  escala = 'estable';
  partida = PARTIDA_POR_DEFECTO;
  // Restablecer también quita el caso compartido y su enlace.
  compartido = null;
  if (fragmento()) quitarFragmento();
  actualizar();
});
/** Abre el estado de un enlace compartido (al cargar o al pegar otro enlace en la misma pestaña). */
function leerEnlace(): boolean {
  const e = decodificar(fragmento(), mandosEnlace);
  if (!e) return false;
  for (const id of ordenCausas) causas[id] = e.causas[id] ?? 0;
  for (const id of ordenFarmacos) farmacos[id] = e.farmacos[id] ?? 0;
  for (const id of ordenEjercicio) ejercicio[id] = e.ejercicio[id] ?? 0;
  momento = e.momento;
  escala = e.escala;
  partida = e.partida ?? PARTIDA_POR_DEFECTO;
  ponerVariantes(e.variantes);
  for (const [id, m] of mandos) m.poner(causas[id]);
  for (const [id, m] of mandosFarmaco) m.poner(farmacos[id]);
  for (const [id, m] of mandosEjercicio) m.poner(ejercicio[id]);
  // Fase N6d: si el enlace reproduce exactamente un caso y no trae pregunta, se ve como
  // si se hubiera elegido en el selector: su «Qué mirar», sin la banda del enlace.
  compartido = casoDelEnlace(modelo, e, conHoras, PARTIDA_POR_DEFECTO) ? null : { pregunta: e.pregunta };
  return true;
}
/** Abre el reto de un enlace (#reto=3 o el reto de un profesor), si lo es. */
function leerEnlaceReto(): boolean {
  const r = decodificarReto(fragmento(), mandosEnlace, retos.length);
  if (!r) return false;
  if (reto) terminarReto();
  if (r.tipo === 'lista') entrarReto(r.numero - 1, undefined, true);
  else entrarReto(0, retoDelProfesor(modelo, r.estado, r.explicacion, { grupos: gruposClaves, evita: evitaEnPista, nombre: (id) => nodo(id).nombre }), true);
  return true;
}
window.addEventListener('hashchange', () => {
  // Un enlace de otro tema (pegado en la misma pestaña): se abre de nuevo con ese tema.
  if (temaPorId(leerTema(location.hash).tema).id !== tema.id) {
    location.reload();
    return;
  }
  if (leerEnlaceReto()) return;
  if (!decodificar(fragmento(), mandosEnlace)) return;
  if (reto) terminarReto();
  if (leerEnlace()) actualizar();
});

// --- Modo reto: estado ---
/**
 * Entra en el modo reto, en el reto dado de la lista o en el de un profesor.
 * Desde un enlace, la dirección se conserva (al recargar sigue el reto) hasta salir.
 */
function entrarReto(indice = 0, profesor?: Reto, desdeEnlace = false) {
  compartido = null;
  if (fragmento() && !desdeEnlace) quitarFragmento();
  reto = { indice, elegidas: [], pistas: 0, correccion: null, resultados: retos.map(() => null), fin: false, profesor };
  ponerVistaPanel('causas');
  cargarReto();
}
/** Pone los mandos como el paciente del reto: sus causas y fármacos, en su escala y su partida. */
function cargarReto() {
  const r = retoActual();
  if (!r) return;
  const e = entradasDelReto(r, PARTIDA_POR_DEFECTO);
  for (const id of ordenCausas) causas[id] = e.causas[id] ?? 0;
  for (const id of ordenFarmacos) farmacos[id] = e.farmacos[id] ?? 0;
  for (const id of ordenEjercicio) ejercicio[id] = e.ejercicio[id] ?? 0;
  ponerVariantes(r.variantes);
  momento = e.momento;
  escala = e.escala;
  partida = e.partida;
  for (const [id, m] of mandos) m.poner(causas[id]);
  for (const [id, m] of mandosFarmaco) m.poner(farmacos[id]);
  for (const [id, m] of mandosEjercicio) m.poner(ejercicio[id]);
  actualizar();
}
/** Deja el reto sin repintar: la persona sana. */
function terminarReto() {
  reto = null;
  for (const id of ordenCausas) causas[id] = 0;
  for (const id of ordenFarmacos) farmacos[id] = 0;
  for (const id of ordenEjercicio) ejercicio[id] = 0;
  ponerVariantes();
  for (const m of [...mandos.values(), ...mandosFarmaco.values(), ...mandosEjercicio.values()]) m.poner(0);
  for (const m of mandos.values()) {
    const placa = m.raiz.querySelector('.placa')!;
    placa.removeAttribute('aria-label');
    placa.removeAttribute('aria-pressed');
  }
  momento = 'antes';
  escala = 'estable';
  partida = PARTIDA_POR_DEFECTO;
}
function salirReto() {
  terminarReto();
  // El enlace del reto deja de valer al salir: al recargar no vuelve a empezar.
  if (fragmento()) quitarFragmento();
  ponerVistaPanel(vistaPanel);
  actualizar();
  botonReto.focus();
}
/**
 * Elige o quita una rueda en la respuesta. Fase N8 (T1): en una rueda de dos
 * extremos cada toque pasa al siguiente (positivo, negativo, ninguno), porque
 * SIADH y diabetes insípida central son la misma rueda.
 */
function alternarRespuesta(id: string) {
  if (!reto) return;
  const e = reto.elegidas;
  const opciones = respuestasDeRueda(id, nodo(id).rango);
  const i = e.findIndex((c) => ruedaDeRespuesta(c).id === id);
  const siguiente = opciones[(i >= 0 ? opciones.indexOf(e[i]) : -1) + 1];
  if (i >= 0) {
    if (siguiente) e[i] = siguiente;
    else e.splice(i, 1);
  } else if (siguiente) {
    e.push(siguiente);
    // Como mucho dos (tres en el reto de un profesor): la siguiente sustituye a la primera.
    if (e.length > (reto.profesor ? MAX_CAUSAS_RETO : MAX_ELEGIDAS)) e.shift();
  }
  actualizar();
}
function comprobarReto() {
  const r = retoActual();
  if (!reto || !r || !reto.elegidas.length) return;
  reto.correccion = corregirReto(reto.elegidas, r);
  reto.resultados[reto.indice] = reto.correccion.resultado;
  ponerVistaPanel(vistaPanel);
  actualizar();
  enfocarAccion(reto.profesor ? 'salir' : 'siguiente');
}
/** Salta a un reto cualquiera (puntos del chip). Se conservan los resultados de los demás. */
function irAReto(i: number) {
  if (!reto || i < 0 || i >= retos.length || (i === reto.indice && !reto.fin)) return;
  reto = { ...reto, indice: i, elegidas: [], pistas: 0, correccion: null, fin: false };
  ponerVistaPanel(vistaPanel);
  cargarReto();
}
const NOMBRE_RESULTADO: Record<string, string> = { acierto: 'acertado', parcial: 'a medias', fallo: 'fallado' };
/**
 * Puntos del chip del reto: se pulsan para saltar a un reto. En pantalla táctil
 * se arrastra el dedo por encima: el punto de debajo se agranda con su número
 * y al levantar el dedo se salta a él. Con teclado, las flechas.
 */
function puntosReto(): HTMLElement {
  const st = reto!;
  const actual = st.fin ? -1 : st.indice;
  const puntos = retos.map((_, i) => h('i', { 'data-resultado': st.resultados[i] ?? (i === actual ? 'actual' : '') }));
  // El globo va fuera del chip (que en el móvil recorta lo que sobresale), fijo sobre el punto.
  document.querySelector('.chip-reto-globo')?.remove();
  const globo = h('span', { class: 'chip-reto-globo', hidden: true, 'aria-hidden': 'true' });
  document.body.append(globo);
  const tira = h('span', {
    class: 'chip-reto-puntos', role: 'slider', tabindex: 0,
    'aria-label': 'Ir a otro reto', 'aria-valuemin': 1, 'aria-valuemax': retos.length, 'aria-valuenow': st.indice + 1,
    'aria-valuetext': `Reto ${retos[st.indice].id}${st.resultados[st.indice] ? `, ${NOMBRE_RESULTADO[st.resultados[st.indice]!]}` : ''}`,
  }, ...puntos);
  let sobre = -1;
  const indiceEn = (x: number) => {
    let mejor = 0;
    let dist = Infinity;
    puntos.forEach((p, i) => {
      const r = p.getBoundingClientRect();
      const d = Math.abs(r.left + r.width / 2 - x);
      if (d < dist) [mejor, dist] = [i, d];
    });
    return mejor;
  };
  const marcar = (i: number) => {
    sobre = i;
    puntos.forEach((p, j) => p.classList.toggle('sobre', j === i));
    globo.hidden = i < 0;
    if (i < 0) return;
    globo.textContent = `Reto ${retos[i].id}`;
    const r = puntos[i].getBoundingClientRect();
    const t = tira.getBoundingClientRect();
    const z = zoomPagina();
    globo.style.left = `${(r.left + r.width / 2) / z}px`;
    // Encima del punto: debajo lo taparía el dedo. Si el chip está pegado al borde de arriba, debajo.
    const arriba = t.top > 40;
    globo.classList.toggle('debajo', !arriba);
    globo.style.top = `${(arriba ? t.top - 6 : t.bottom + 6) / z}px`;
  };
  tira.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    tira.setPointerCapture(e.pointerId);
    marcar(indiceEn(e.clientX));
  });
  tira.addEventListener('pointermove', (e) => {
    if (sobre >= 0) marcar(indiceEn(e.clientX));
  });
  tira.addEventListener('pointerup', () => {
    const i = sobre;
    marcar(-1);
    if (i >= 0) irAReto(i);
  });
  tira.addEventListener('pointercancel', () => marcar(-1));
  tira.addEventListener('keydown', (e) => {
    const d = e.key === 'ArrowRight' || e.key === 'ArrowUp' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    irAReto(st.indice + d);
    requestAnimationFrame(() => document.querySelector<HTMLElement>('.chip-reto-puntos')?.focus());
  });
  return tira;
}
function siguienteReto() {
  if (!reto) return;
  if (reto.indice >= retos.length - 1) {
    reto.fin = true;
    actualizar();
    enfocarAccion('de-nuevo');
    return;
  }
  reto = { ...reto, indice: reto.indice + 1, elegidas: [], pistas: 0, correccion: null };
  ponerVistaPanel(vistaPanel);
  cargarReto();
  enfocarAccion('comprobar');
}
/** Tras repintar «Qué mirar», el foco vuelve al botón equivalente. */
function enfocarAccion(accion: string) {
  requestAnimationFrame(() => document.querySelector<HTMLButtonElement>(`[data-accion="${accion}"]:not([disabled])`)?.focus({ preventScroll: true }));
}

// --- Pintado ---
let pendiente = 0;
function programar() {
  if (pendiente) return;
  pendiente = requestAnimationFrame(() => {
    pendiente = 0;
    actualizar();
  });
}

function pintarNota(caso: Caso | undefined, hipotetica: CausaNoComun[], interacciones: Interaccion[]) {
  reducirNota();
  if (reto) {
    pintarNotaReto(interacciones);
    tituloHojaNota();
    return;
  }
  pintarNotaTexto(caso);
  for (const i of [...interacciones].reverse()) notaCuerpo.prepend(bandaInteraccion(i));
  if (hipotetica.length) notaCuerpo.prepend(bandaHipotetica(hipotetica));
  if (compartido) notaCuerpo.prepend(bandaCompartido());
  tituloHojaNota();
}
/** En el móvil, si «Qué mirar» está abierta en su hoja, su título sigue al de la nota (p. ej. al corregir un reto). */
function tituloHojaNota() {
  const titulo = notaCuerpo.closest('dialog')?.querySelector('.ficha-cabecera h2');
  if (titulo) titulo.textContent = notaTitulo.textContent;
}
/** Aviso de interacción de fármacos (fase 4), en la nota y en la hoja del móvil. */
const bandaInteraccion = (i: Interaccion) =>
  h('section', { class: 'banda-interaccion', 'data-nivel': i.nivel, role: 'note' },
    i.nivel === 'nota' ? ICONO_NOTA() : ICONO_AVISO(),
    h('div', { class: 'banda-cuerpo' }, h('h3', {}, i.titulo), h('p', {}, ...enlazarNota(i.texto, undefined, new Set()))),
  );
/** Nombre de una causa del reto: el extremo si es bipolar («Hipertiroidismo»). */
/** Fase N8: ruedas de ejercicio ocultas del reto sin corregir (la bebida del día de la prueba). */
function ocultasReto(): string[] {
  return ocultasSinCorregir(retoActual(), enReto());
}
/**
 * Nombre de una respuesta del reto, con su extremo (fase N8, T1): «SIADH» o
 * «Diabetes insípida central», «Sal baja»; la bebida, «Bebió de más» o «No bebió».
 */
function nombreRespuesta(clave: string): string {
  const { id, signo } = ruedaDeRespuesta(clave);
  const propio = textosTema.reto?.respuestas[id];
  return propio ? propio[signo < 0 ? 0 : 1] : chipCausa(id, signo).texto;
}
const botonAccion = (accion: string, texto: string, alPulsar: () => void, primario = false, deshabilitado = false) => {
  const b = h('button', { type: 'button', class: `boton boton-accion-reto${primario ? ' primario' : ''}`, 'data-accion': accion, disabled: deshabilitado }, texto);
  b.addEventListener('click', alPulsar);
  return b;
};
function pintarNotaReto(interacciones: Interaccion[]) {
  const r = retoActual()!;
  const st = reto!;
  delete notaCuerpo.dataset.iaCtx;
  if (st.fin) {
    const aciertos = st.resultados.filter((x) => x === 'acierto').length;
    const medias = st.resultados.filter((x) => x === 'parcial').length;
    notaTitulo.textContent = 'Modo reto · resultado';
    notaCuerpo.replaceChildren(
      h('p', { class: 'reto-resultado' }, `Has acertado ${aciertos} de ${retos.length}${medias ? `; ${medias} más, a medias` : ''}.`),
      h('ol', { class: 'reto-resumen' }, ...retos.map((x, i) => h('li', { 'data-resultado': st.resultados[i] ?? '' }, `${causasDeReto(x).map((clave) => {
        const { id } = ruedaDeRespuesta(clave);
        return nombreRespuesta(clave) + (x.variantes?.[id] ? ` ${nodo(id).variantes?.find((va) => va.id === x.variantes![id])?.corto ?? ''}` : '');
      }).join(' y ')}`))),
      h('div', { class: 'reto-acciones' },
        botonAccion('de-nuevo', 'Empezar de nuevo', () => entrarReto(), true),
        botonAccion('salir', 'Salir del reto', salirReto),
      ),
    );
    return;
  }
  const n = r.profesor ? 'Reto del profesor' : `Reto ${r.id}`;
  if (st.correccion) {
    const c = st.correccion;
    const lista = (ids: string[]) => enumerar(ids.map(nombreRespuesta));
    const titular =
      c.resultado === 'acierto' ? `Correcto: ${lista(c.aciertos)}`
      : c.resultado === 'parcial' ? `A medias: aciertas ${lista(c.aciertos)}`
      // Y14 (revisión de la N8c): con una rueda oculta, «la respuesta era «…»».
      : r.ocultas?.length ? `No: la respuesta era ${enumerar(causasDeReto(r).map((x) => `«${nombreRespuesta(x)}»`))}`
      : `No: ${causasDeReto(r).length > 1 ? 'eran' : 'era'} ${lista(causasDeReto(r))}`;
    // Y14: el extremo equivocado de una rueda oculta no «sobra» (solo hay dos opciones); una causa de más, sí.
    const sobran = c.sobran.filter((x) => !r.ocultas?.includes(ruedaDeRespuesta(x).id));
    const detalle = [
      c.resultado !== 'fallo' && c.faltan.length ? `Te falta ${lista(c.faltan)}.` : '',
      sobran.length ? `${sobran.length === 1 ? 'Sobra' : 'Sobran'} ${enumerar(sobran.map(nombreRespuesta))}.` : '',
    ].filter(Boolean).join(' ');
    notaTitulo.textContent = `${n} · solución`;
    notaCuerpo.replaceChildren(
      ...[
        h('p', { class: 'reto-titular', 'data-resultado': c.resultado }, h('span', { 'aria-hidden': 'true' }, c.resultado === 'acierto' ? '✓ ' : c.resultado === 'parcial' ? '◐ ' : '✗ '), titular),
        detalle ? h('p', { class: 'reto-detalle' }, detalle) : null,
        notaOtraEscalaReto(r),
        h('div', { class: 'reto-acciones' },
          r.profesor
            ? botonAccion('salir', 'Salir del reto', salirReto, true)
            : botonAccion('siguiente', st.indice >= retos.length - 1 ? 'Ver el resultado' : 'Siguiente reto', siguienteReto, true),
        ),
        ...(r.profesor ? notaSolucionProfesor(r) : [
          h('p', { class: 'reto-subtitulo' }, 'Lo que lo delataba'),
          h('ul', { class: 'reto-delata' }, ...r.delata.map((d) => h('li', {}, ...enlazarNota(d, undefined, new Set())))),
        ]),
        ...interacciones.map(bandaInteraccion),
        h('p', { class: 'reto-pie tenue' }, r.profesor && !Object.keys(r.claves).length
          ? 'Los mandos muestran ya las causas del paciente: puedes girarlos y comparar.'
          : `Los valores marcados en violeta ${r.profesor ? 'son los que más se mueven' : `en ${textosTema.dondeMirar} son las claves`}. Los mandos muestran ya las causas del paciente: puedes girarlos y comparar.`),
      ].filter((x) => x !== null),
    );
    return;
  }
  notaTitulo.textContent = `${n} · el paciente`;
  const quedan = r.pistas.length - st.pistas;
  notaCuerpo.replaceChildren(
    ...[
      h('p', { class: 'reto-enunciado' }, r.enunciado || SIN_ENUNCIADO),
      h('p', { class: 'reto-pregunta' }, r.ocultas?.length && textosTema.reto
        ? `¿Qué explica lo que ves? Mira ${textosTema.dondeMirar}. ${textosTema.reto.ocultas}`
        : `¿Qué causa o causas explican lo que ves? Mira ${textosTema.dondeMirar}, y elige ${r.profesor ? 'hasta tres' : CUANTAS_CAUSAS} en «Respuesta».`),
      // Fase G8b (T2): la regla del tema para la respuesta (la glucemia: el tipo de diabetes dicho en el enunciado);
      // desde la G8d (Y1), solo en los retos cuyo enunciado la pide.
      reglaDelReto(r) ? h('p', { class: 'reto-regla nota-secundaria' }, reglaDelReto(r)!) : null,
      notaOtraEscalaReto(r),
      st.pistas ? h('ol', { class: 'reto-pistas', 'aria-label': 'Pistas' }, ...r.pistas.slice(0, st.pistas).map((p) => h('li', {}, ...enlazarNota(p, undefined, new Set())))) : null,
      h('p', { class: 'reto-eleccion' }, st.elegidas.length ? `Tu respuesta: ${enumerar(st.elegidas.map(nombreRespuesta))}.` : `Todavía no has elegido ${r.ocultas?.length ? 'nada' : 'ninguna causa'}.`),
      h('div', { class: 'reto-acciones' },
        botonAccion('pista', !r.pistas.length ? 'No hay pistas' : !quedan ? 'Sin más pistas' : r.pistas.length > 1 ? `Pista ${st.pistas + 1} de ${r.pistas.length}` : 'Pista', () => {
          st.pistas = Math.min(r.pistas.length, st.pistas + 1);
          actualizar();
          enfocarAccion('pista');
        }, false, quedan === 0),
        botonAccion('comprobar', 'Comprobar', comprobarReto, true, st.elegidas.length === 0),
      ),
    ].filter((x) => x !== null),
  );
}
/**
 * Fase N8 (T3): se puede cambiar la escala y la partida durante el reto; si no
 * son las del reto, una línea lo dice y un botón vuelve a ellas.
 */
/** Fase G8d (Y1): la regla del tema para la respuesta de este reto, si la hay (no en el del profesor). */
function reglaDelReto(r: Reto): string | undefined {
  return r.profesor ? undefined : textosTema.reglaReto?.(r.enunciado);
}

function notaOtraEscalaReto(r: Reto): HTMLElement | null {
  const e = entradasDelReto(r, PARTIDA_POR_DEFECTO);
  // Fase IC8b (hallazgo 2 de la revisión de la IC8): un reto «Durante» la sesión; en la sesión la escala no cuenta.
  const misma = momento === e.momento && (e.momento !== 'antes' || (escala === e.escala && (e.escala !== 'horas' || partidaEfectiva() === e.partida)));
  if (misma) return null;
  const partidaTexto = e.escala === 'horas' && !diaDePruebaDe(r) ? `, partida ${e.partida === 'aguda' ? 'aguda' : 'crónica'}` : '';
  const delMomento = e.momento !== 'antes';
  return h('div', { class: 'reto-otra-escala' },
    h('p', { class: 'nota-secundaria' }, delMomento
      ? `Estás mirando otro momento de la sesión: las claves son las de «${NOMBRE_MOMENTO[e.momento]}».`
      : `Estás mirando otra escala: las claves son las de «${NOMBRE_ESCALA[e.escala]}»${partidaTexto}.`),
    botonAccion('volver-escala', delMomento ? 'Volver al momento del reto' : 'Volver a la escala del reto', () => {
      escala = e.escala;
      partida = e.partida;
      momento = e.momento;
      actualizar();
      enfocarAccion(reto?.correccion ? 'siguiente' : 'comprobar');
    }),
  );
}
const diaDePruebaDe = (r: Reto) => Object.keys(r.ejercicio ?? {}).some((id) => ordenPrueba.includes(id));
/** Sin enunciado del profesor, el alumno solo sabe lo que muestra el simulador. */
const SIN_ENUNCIADO = 'Este reto no tiene enunciado: todo lo que sabes del paciente está en el simulador.';
/** Solución del reto de un profesor: su explicación y los valores que más se mueven. */
function notaSolucionProfesor(r: Reto): HTMLElement[] {
  const claves = Object.entries(r.claves);
  return [
    ...(r.profesor?.explicacion ? [h('p', { class: 'reto-subtitulo' }, 'Explicación del profesor'), h('p', { class: 'reto-explicacion' }, r.profesor.explicacion)] : []),
    ...(claves.length ? [
      h('p', { class: 'reto-subtitulo' }, 'Lo que más se mueve'),
      h('ul', { class: 'reto-claves' }, ...claves.map(([id, f]) => h('li', {}, `${nombreClave(id)} ${f}`))),
    ] : []),
  ];
}
/** Cabecera, placas y claves del reto. */
function pintarReto() {
  app.classList.toggle('en-reto', !!reto);
  app.classList.toggle('reto-oculto', enReto());
  botonReto.setAttribute('aria-pressed', String(!!reto));
  textoBotonReto.textContent = reto ? 'Salir del reto' : 'Modo reto';
  iconoBotonReto.replaceChildren(reto ? ICONO_SALIR() : ICONO_RETO());
  botonReto.title = reto ? 'Salir del modo reto' : 'Modo reto: deduce las causas de un paciente';
  chipReto.hidden = !reto;
  // Pestaña del panel de causas: «Tu respuesta» en el reto.
  const etiqueta = reto ? 'Respuesta' : 'Causas';
  pestanasPanel[0].firstChild!.textContent = etiqueta;
  const pestanaMovil = document.getElementById('pestana-causas');
  if (pestanaMovil?.firstChild) pestanaMovil.firstChild.textContent = reto ? 'Respuesta' : 'Causas';
  const r = retoActual();
  const c = reto?.correccion;
  // Fase N8: las respuestas llevan el extremo (T1); la bebida oculta del día de la prueba también es una (T2).
  const respuestas = r?.ocultas?.length ? [...mandos, ...[...mandosEjercicio].filter(([id]) => r.ocultas!.includes(id))] : [...mandos];
  const ocultas = ocultasReto();
  for (const [id, m] of mandosEjercicio) m.raiz.toggleAttribute('data-oculta-reto', ocultas.includes(id));
  for (const [id, m] of respuestas) {
    const de = (lista: readonly string[]) => lista.find((x) => ruedaDeRespuesta(x).id === id);
    const elegida = reto ? de(reto.elegidas) : undefined;
    const marca = !reto || reto.fin ? '' : c ? (de(c.aciertos) ? 'acierto' : de(c.sobran) ? 'sobra' : de(c.faltan) ? 'falta' : '') : elegida ? 'elegida' : '';
    if (marca) m.raiz.dataset.reto = marca;
    else delete m.raiz.dataset.reto;
    // El extremo elegido, en las ruedas de dos extremos y en las ocultas («Diabetes insípida central», «Bebió de más»).
    const conExtremo = respuestasDeRueda(id, nodo(id).rango).length > 1 || !!r?.ocultas?.includes(id);
    const mostrar = !reto || reto.fin ? undefined : c ? de(c.aciertos) ?? de(c.sobran) ?? de(c.faltan) : elegida;
    m.ponerRespuesta(conExtremo && mostrar ? nombreRespuesta(mostrar) : null);
    const placa = m.raiz.querySelector('.placa')!;
    if (enReto() && (mandos.has(id) || ocultas.includes(id))) {
      placa.setAttribute('aria-pressed', String(!!elegida));
      placa.setAttribute('aria-label', `${cortoLimpio(id)}: ${elegida ? `en tu respuesta${conExtremo ? ` (${nombreRespuesta(elegida)})` : ''}` : 'sin elegir'}`);
    } else {
      placa.removeAttribute('aria-pressed');
      placa.removeAttribute('aria-label');
    }
  }
  // Claves marcadas al corregir.
  const claves = reto && c && r ? Object.keys(r.claves) : [];
  for (const cel of celdasAnalitica) cel.boton.classList.toggle('clave-reto', claves.includes(cel.id));
  for (const [id, v] of [...ventanasMecanismo, ...ventanasSalida]) v.raiz.classList.toggle('clave-reto', claves.includes(id));
  // Revisión de Fable 5.2: también la sistólica y la diastólica, en la leyenda del dial.
  for (const l of dial.raiz.querySelectorAll<HTMLElement>('.leyenda[data-ficha]')) l.classList.toggle('clave-reto', claves.includes(l.dataset.ficha!));
  if (!reto || !r) {
    chipReto.replaceChildren();
    document.querySelector('.chip-reto-globo')?.remove();
    return;
  }
  if (r.profesor) {
    // Reto de un profesor: sin puntos ni «Siguiente» (es uno solo).
    document.querySelector('.chip-reto-globo')?.remove();
    chipReto.replaceChildren(h('span', { class: 'chip-reto-texto chip-reto-profesor' }, ICONO_ENLACE(), h('strong', {}, 'Reto del profesor')));
    chipReto.setAttribute('aria-label', 'Reto del profesor');
    return;
  }
  chipReto.replaceChildren(
    h('span', { class: 'chip-reto-texto' }, h('strong', {}, `Reto ${r.id}`), h('span', { class: 'chip-reto-total' }, ` de ${retos.length}`)),
    puntosReto(),
    // Corregido: «Siguiente» también en la cabecera, siempre a la vista (al volver los
    // mandos, «Qué mirar» se queda baja en la pantalla ancha).
  );
  if (c && !reto.fin) chipReto.append(botonAccion('siguiente', reto.indice >= retos.length - 1 ? 'Resultado' : 'Siguiente', siguienteReto, true));
  const hechos = reto.resultados.filter((x) => x === 'acierto').length;
  chipReto.setAttribute('aria-label', `Reto ${r.id} de ${retos.length}. Aciertos: ${hechos}`);
}
function pintarNotaTexto(caso: Caso | undefined) {
  if (!caso) {
    const algunaActiva = hayEntradas();
    notaTitulo.textContent = algunaActiva ? 'Combinación libre' : 'Cómo empezar';
    delete notaCuerpo.dataset.iaCtx;
    notaCuerpo.replaceChildren(
      h(
        'p',
        {},
        algunaActiva
          ? 'Esta combinación no es uno de los casos del simulador. Mira qué mecanismos se mueven y compara las escalas de tiempo.'
          : textosTema.comoEmpezar,
      ),
    );
    return;
  }
  notaTitulo.textContent = 'Qué mirar en este caso';
  // Enlaces internos: cada nodo una vez en toda la nota.
  const usados = new Set<string>();
  // Fase N6c: un caso de tratamiento se mira en su escala (y su partida); si se está en otra, se dice.
  // Fase N7c: lo mismo con un caso de ejercicio (el día de la prueba, en «Horas»).
  const primera = caso.esperado[0];
  const enOtraEscala = conHoras && !!(caso.farmacos || caso.ejercicio) && !!primera && !enSesion() &&
    !caso.esperado.some((e) => e.escala === escala && (escala !== 'horas' || (e.partida ?? 'cronica') === partidaEfectiva()));
  notaCuerpo.replaceChildren(
    ...[
    enOtraEscala
      ? h('p', { class: 'nota-secundaria nota-otra-escala' }, `Este caso está pensado para «${NOMBRE_ESCALA[primera.escala]}»${primera.escala === 'horas' ? (caso.ejercicio ? ', el día de la prueba' : ` con partida ${primera.partida === 'aguda' ? 'aguda' : 'crónica'}`) : ''}: cámbialo arriba.`)
      : null,
    queMirar[caso.id] ? h('p', { class: 'nota-principal' }, ...enlazarNota(queMirar[caso.id], undefined, usados)) : null,
    casosConRetencion.includes(caso.id) && escala === 'estable' && !enSesion() ? h('p', { class: 'nota-secundaria' }, ...enlazarNota(notaRetencion, undefined, usados)) : null,
    caso.nota
      ? h('p', { class: 'nota-caso' }, h('strong', {}, caso.ejercicio ? 'El ejercicio. ' : caso.farmacos ? `${textosFarmacos.rotuloNota} ` : 'La fisiología. '), ...enlazarNota(caso.nota, undefined, usados))
      : null,
    ].filter((x) => x !== null),
  );
  notaCuerpo.dataset.iaCtx = `las claves del caso «${caso.nombre}» en ${textosTema.simuladorIA}`;
  notaCuerpo.dataset.iaApartado = 'Qué mirar en este caso';
}
// Fuera de la ficha, los enlaces de «Qué mirar» abren la ficha desde cero.
const enlazarNota = crearEnlazador(terminos, (id) => abrirFicha(id));


// --- Tratamiento: chip, cuenta de la pestaña e insignias en las ventanas ---
/** Ventanas (mecanismos y salidas) por id, para las insignias de los fármacos. */
const ventanasPorId = () => new Map([...ventanasMecanismo, ...ventanasSalida]);
/** Nodo → fármacos que actúan sobre él (destino de sus relaciones), con «⊘» si bloquean. */
// Fase N6c: «↑» si el fármaco suma (los sueros), «↓» si resta o frena, «⊘» si bloquea
// (en la hipertensión todos restan o bloquean). Un fármaco una vez por nodo; manda el bloqueo.
const dianas = new Map<string, { farmaco: string; simbolo: string }[]>();
for (const r of modelo.relaciones) {
  if (!ordenFarmacos.includes(r.origen)) continue;
  const simbolo = r.tipo === 'bloquea' ? '⊘' : r.tipo === 'suma' && r.signo === '+' ? '↑' : '↓';
  const lista = dianas.get(r.destino) ?? [];
  const ya = lista.find((d) => d.farmaco === r.origen);
  if (ya) {
    if (simbolo === '⊘') ya.simbolo = '⊘';
  } else lista.push({ farmaco: r.origen, simbolo });
  dianas.set(r.destino, lista);
}
let claveTratamiento: string | null = null;
function pintarTratamiento() {
  const activos = ordenFarmacos.filter((id) => farmacos[id] !== 0);
  // Fase N6c: un suero fuera de «Horas» no actúa: sin insignias en las ventanas.
  const actuan = (id: string) => farmacos[id] !== 0 && (!soloHoras.has(id) || (escala === 'horas' && !enSesion()) || (encimaSesion.has(id) && haySesion() && escala === 'estable'));
  const clave = `${activos.map((id) => `${id}:${farmacos[id]}`).join(',')}|${ordenFarmacos.filter(actuan).join(',')}`;
  if (clave === claveTratamiento) return;
  claveTratamiento = clave;
  const nombres = activos.map((id) => `${cortoLimpio(id)} · ${textoDosis(farmacos[id]).replace('dosis plena', 'plena')}`);
  chipTratamiento.hidden = activos.length === 0;
  // «Quitar tratamiento» siempre en su sitio (la rejilla no se mueve), pero
  // apagado si no hay nada que quitar y destacado si hay fármacos.
  quitarTratamiento.disabled = activos.length === 0;
  textoChip.textContent = nombres.join(' + ');
  chipTratamiento.setAttribute('aria-label', `Tratamiento: ${nombres.join(', ')}. Ver ${textosFarmacos.pestana.toLowerCase()}`);
  chipTratamiento.title = `Tratamiento activo: ver ${textosFarmacos.pestana.toLowerCase()}`;
  cuentaFarmacos.hidden = activos.length === 0;
  cuentaFarmacos.textContent = String(activos.length);
  cuentaFarmacos.setAttribute('aria-label', `${activos.length} activo${activos.length === 1 ? '' : 's'}`);
  movil?.contarFarmacos(activos.length);
  for (const [id, v] of ventanasPorId()) {
    v.raiz.querySelector(':scope > .insignia-farmaco')?.remove();
    const lista = (dianas.get(id) ?? []).filter((d) => actuan(d.farmaco));
    if (!lista.length) {
      v.raiz.removeAttribute('aria-description');
      continue;
    }
    const texto = lista.map((d) => `${d.simbolo} ${farmacosVista[d.farmaco].insignia}`).join(' · ');
    v.raiz.append(h('span', { class: 'insignia-farmaco', 'aria-hidden': 'true' }, texto));
    v.raiz.setAttribute('aria-description', `Actúa: ${lista.map((d) => cortoLimpio(d.farmaco)).join(', ')}`);
  }
}

// --- Ejercicio: chip, cuenta de la pestaña, momento y escala de tiempo ---
function pintarEjercicio() {
  const sesion = ordenSesion.filter((id) => ejercicio[id] !== 0);
  const entreno = [...ordenEntrenamiento, ...ordenPrueba].filter((id) => ejercicio[id] !== 0 && !ocultasReto().includes(id));
  // «Aeróbica intensa · al terminar», «Entreno isométrico regular».
  const partes = textosEjercicio();
  if (sesion.length) partes[sesion.length - 1] += ` · ${NOMBRE_MOMENTO[momento].toLowerCase()}`;
  chipEjercicio.hidden = partes.length === 0;
  textoChipEjercicio.textContent = partes.join(' + ');
  chipEjercicio.setAttribute('aria-label', `Ejercicio: ${partes.join(', ')}. Ver el ejercicio`);
  chipEjercicio.title = ordenPrueba.length ? 'Ejercicio: ver el día de la prueba' : 'Ejercicio: ver la sesión y el entrenamiento';
  const n = sesion.length + entreno.length;
  cuentaEjercicio.hidden = n === 0;
  cuentaEjercicio.textContent = String(n);
  cuentaEjercicio.setAttribute('aria-label', `${n} activo${n === 1 ? '' : 's'}`);
  movil?.contarEjercicio(n);
  sinEjercicio.disabled = n === 0 && momento === 'antes';
  for (const b of botonesMomento) b.setAttribute('aria-pressed', String(b.dataset.momento === momento));
  // En la sesión la escala de tiempo no cuenta: el interruptor se apaga (sigue
  // siendo pulsable: elegir una escala vuelve al reposo).
  const sesionActiva = enSesion();
  interruptorEscala.toggleAttribute('data-sesion', sesionActiva);
  notaEscalaSesion.hidden = !sesionActiva;
  for (const b of botonesEscala) {
    b.setAttribute('aria-pressed', String(!sesionActiva && b.dataset.escala === escala));
    b.title = sesionActiva ? 'La sesión parte del estado estable. Elige una escala para volver al reposo' : '';
  }
}

// --- Valores orientativos (fase 6, punto 5) ---
/** En una sesión de fuerza la presión real se sale de la escala del simulador: no se da cifra. */
const enFuerza = () => momento === 'durante' && (ejercicio.sesionFuerza ?? 0) > 0;
/**
 * «≈ 145 mmol/L · normal 135–145» para la ficha. Fase G8d (D1 y Z1 de
 * docs/glucemia/revision-g8c-fable.md): la aclaración aparte (un párrafo propio),
 * la de la escala en la que se está.
 */
function textoOrientativo(id: string, valores: Record<string, number>): { texto: string; aclaracion?: string } | null {
  const d = valoresOrientativos[id];
  if (!d || quietoFueraDeEstable(id)) return null;
  const t = orientativo(id, valores);
  // Fase N8 (U7): en «Horas», la diuresis solo con la palabra (sin el rango en mL/día).
  if (enHorasSinCifra(d)) return { texto: t!.texto };
  const seg = segundaUnidad(id, d, t!);
  const texto = d.enSesionFuerza && enFuerza() ? d.enSesionFuerza : t!.diferencia ? `${t!.texto}${seg}, ${t!.diferencia}` : `${t!.texto}${seg}`;
  const a = aclaracionAhora(d);
  return { texto: `${texto} · normal ${d.normal} ${d.unidad}`, ...(a ? { aclaracion: a } : {}) };
}
/** Fase G8d (Z1 y D1): la aclaración de la escala en la que se está, como frase (mayúscula inicial y punto final). */
function aclaracionAhora(d: ValorOrientativo): string | undefined {
  return comoFrase((escala !== 'estable' || enSesion()) && d.aclaracionMomento ? d.aclaracionMomento : d.aclaracion);
}
const enHorasSinCifra = (d: ValorOrientativo) => !!d.bandasHoras && escala === 'horas' && !enSesion();
/** Fase G8b (U12): la HbA1c fuera del estado estable o en la sesión no lleva cifra («—» en la celda). */
const quietoFueraDeEstable = (id: string) => soloEnEstable(id) && (escala !== 'estable' || enSesion());
/**
 * Fase G8b (U11): la segunda unidad entre paréntesis, solo en la ficha
 * («≈ 140 mg/dL (7,8 mmol/L)»); en «Horas» con `conPartida`, la partida y el final.
 */
function segundaUnidad(id: string, d: ValorOrientativo, t: Traduccion & { diferencia?: string }): string {
  const final = textoSegunda(t.valor, d);
  if (!final) return '';
  if (t.diferencia && resultado.base) {
    const de = textoSegunda(traducir(resultado.base[id] ?? 0, d, reglasAvisos.fueraDeRango.umbral).valor, d);
    return de ? ` (${de.replace(` ${d.segunda!.unidad}`, '')} → ${final})` : ` (${final})`;
  }
  return ` (${final})`;
}
/** Fase IC8b (U7): el valor no lleva cifra en esta escala o en la sesión (el NT-proBNP); se dice con palabras. */
const ahoraSinCifra = (d: ValorOrientativo) => !!textoSinCifra(d, enSesion() ? undefined : escala, momento);
/**
 * Traducción de un valor a la escala actual. Fase N8: en «Horas», las bandas
 * propias (U7) y, con `conPartida`, la partida y el final con la diferencia (U9).
 */
function orientativo(id: string, valores: Record<string, number>): (Traduccion & { diferencia?: string }) | null {
  const d = valoresOrientativos[id];
  if (!d) return null;
  const tope = reglasAvisos.fueraDeRango.umbral;
  const horas = escala === 'horas' && !enSesion();
  if (horas && d.conPartida && resultado.base) {
    const p = traducirConPartida(valores[id] ?? 0, resultado.base[id] ?? 0, d, tope);
    return { ...traducir(valores[id] ?? 0, d, tope), texto: p.texto, diferencia: p.diferencia };
  }
  return traducir(valores[id] ?? 0, d, tope, enSesion() ? undefined : escala, momento);
}
/**
 * Fase IC8b (U4 de la revisión de la IC8): en la ficha del perfil, las cifras de
 * los dos ejes (presión capilar e índice cardíaco), si el tema las traduce, y
 * que «frío» no es el 2,2 del catéter. Z17 de la IC8c: los dos cortes del
 * simulador (las cifras de la flecha «↑» y «↓», de las anclas: ≈ 15 mmHg y
 * ≈ 2,8 L/min/m²) y los dos del catéter.
 */
function orientativoPerfil(valores: Record<string, number>): string | null {
  const ejes: [string, string][] = [['presionLlenado', 'presión capilar'], ['gc', 'índice cardíaco']];
  if (!ejes.every(([id]) => valoresOrientativos[id])) return null;
  const partes = ejes.map(([id, nombre]) => `${nombre} ${orientativo(id, valores)!.texto}`);
  const corte = (id: string, v: number) => traducir(v, valoresOrientativos[id], reglasAvisos.fueraDeRango.umbral).texto;
  return `${partes.join(' · ')}. En el simulador, «húmedo» empieza en ${corte('presionLlenado', CORTE_PERFIL)} y «frío», por debajo de ${corte('gc', -CORTE_PERFIL)}. Los cortes clásicos del catéter son más exigentes: 18 mmHg y 2,2 L/min/m².`;
}
function pintarValores(v: Record<string, number>) {
  app.classList.toggle('con-valores', verValores);
  for (const c of celdasAnalitica) {
    const d = valoresOrientativos[c.id];
    // Fase G8b (U12): la HbA1c fuera del estado estable, sin cifra (la celda ya dice «—»).
    const sinValor = !verValores || !d || quietoFueraDeEstable(c.id);
    c.cifra.hidden = c.rango.hidden = sinValor;
    if (sinValor) {
      c.boton.removeAttribute('aria-description');
      c.boton.removeAttribute('title');
      continue;
    }
    const t = orientativo(c.id, v)!;
    c.cifra.textContent = t.texto;
    const sinCifra = enHorasSinCifra(d) || ahoraSinCifra(d);
    // Si la banda ya es la normal, la línea gris repetiría lo mismo. Fase N8: en «Horas», la diferencia (U9) o nada (U7).
    c.rango.textContent = sinCifra ? '' : t.diferencia ? `${t.diferencia} · normal ${d.normal}` : t.banda === 'normal' || t.texto === 'normal' ? '' : `normal ${d.normal}`;
    c.boton.setAttribute('aria-description', `Orientativo: ${t.texto}${t.diferencia ? `, ${t.diferencia}` : ''}.${sinCifra ? '' : ` Normal: ${d.normal} ${d.unidad}`}`);
    // Fase G8d (D1): la aclaración tras un punto, sin paréntesis.
    c.boton.title = sinCifra ? 'Orientativo' : `Orientativo. Normal: ${d.normal} ${d.unidad}.${((a) => (a ? ` ${a}` : ''))(aclaracionAhora(d))}`;
  }
  presionOrientativa.hidden = !verValores || !conPresion;
  if (verValores && conPresion) {
    const pas = valoresOrientativos.pas;
    const cifra = (id: 'pas' | 'pad') => traducir(v[id] ?? 0, valoresOrientativos[id], reglasAvisos.fueraDeRango.umbral).texto.replace(' mmHg', '');
    // Un solo «≈» si las dos lo llevan; si una está en el tope, cada una con su signo.
    const pasT = cifra('pas');
    const padT = cifra('pad');
    const presion = pasT.startsWith('≈') && padT.startsWith('≈') ? `${pasT}/${padT.replace(/^≈ /, '')}` : `${pasT} / ${padT}`;
    presionOrientativa.replaceChildren(
      h('span', { class: 'etiqueta-orientativo' }, 'orientativo'),
      ' ',
      // La cifra no se parte («≈ 140/90 mmHg» con espacios que no se cortan).
      enFuerza() ? h('strong', {}, pas.enSesionFuerza ?? '') : h('strong', {}, `${presion} mmHg`.replace(/ /g, '\u00a0')),
      h('span', { class: 'presion-normal' }, ' · normal en reposo < 130/85'),
    );
  }
}

/**
 * Fase IC5 (regla 11 de docs/insuficiencia-cardiaca/vista-ic4.md): la estela
 * del perfil hemodinámico, con las mismas causas en las escalas anteriores a
 * la elegida (en «Días», «Minutos»; en «Estado estable», «Minutos» y «Días»).
 * Cuesta hasta dos simulaciones más: se calculan después de pintar el
 * resultado principal. Solo con un indicador que la tenga.
 */
let temporizadorEstela = 0;
const TEXTO_MOMENTO: Record<Momento, string> = { antes: 'Antes de empezar', durante: 'Durante la sesión', despues: 'Al terminar' };
function pintarEstela() {
  const poner = dial.ponerEstela?.bind(dial);
  if (!poner) return;
  window.clearTimeout(temporizadorEstela);
  const orden = ESCALAS_TEMA.filter((e) => e !== 'horas');
  const anteriores = enSesion() || escala === 'horas' || !hayEntradas() ? [] : orden.slice(0, Math.max(0, orden.indexOf(escala)));
  // G7e (D3 de docs/glucemia/revision-g7b-fable.md): en la sesión de la glucemia, la leyenda del punto dice el momento.
  const actual = encimaSesion.size > 0 && haySesion() && escala === 'estable' ? TEXTO_MOMENTO[momento] : undefined;
  if (!anteriores.length) {
    poner([], escala, actual);
    return;
  }
  temporizadorEstela = window.setTimeout(() => poner(anteriores.map((e) => ({ escala: e, valores: calcular(e).valores })), escala, actual), 60);
}

function actualizar() {
  resultado = calcular();
  const v = resultado.valores;

  pintarEjercicio();
  pintarGruposPrueba();
  pintarPartida();
  pintarSoloHoras();
  pintarVariantes();

  const caso = casoActual();
  const algunaActiva = hayEntradas();
  selector.poner(caso, algunaActiva);
  pintarTratamiento();

  for (const [id, ind] of ventanasMecanismo) ind.poner(v[id]);
  for (const [id, ind] of ventanasSalida) ind.poner(v[id]);
  dial.poner(v, resultado.base);
  pintarEstela();
  // Y18 (revisión de la N8c): con la bebida oculta del reto sin corregir, el dibujo no la enseña.
  // Y1 (revisión de la IC8c): en un reto sin corregir, los rótulos del dibujo no nombran la causa.
  vasos.poner(v, {
    escala: enSesion() ? 'estable' : escala, entradas: entradas(), bebidaOculta: ocultasReto().length > 0, causasOcultas: enReto(),
    // Fase G7c (M1): en la sesión, o en «Antes» con algo encima, la comida, el bolo y los hidratos actúan en el dibujo.
    momento, encimaSesion: encimaSesion.size > 0 && haySesion() && (enSesion() || antesConEncima()),
    // G7e (D1): «Al terminar», la captación de justo antes de empezar («repone glucógeno» solo si capta más).
    ...(momento === 'despues' && enSesion() ? { captacionAntes: calcular('estable', 'antes').valores.captacionMuscular ?? 0 } : {}),
  });
  for (const p of listaVaso) {
    // N7c: «Gotas de la bebida» sigue a lo que se bebe (lo calcula el dibujo), no a la sed.
    const deVista = p.deVista ? vasos.valorLista?.(p.deVista) : undefined;
    const x = deVista?.valor ?? v[p.nodo];
    // D3 (revisión de la G5): la HbA1c fuera del estado estable, «—», como en la analítica.
    const quietoLista = !deVista && soloEnEstable(p.nodo) && (escala !== 'estable' || enSesion());
    p.li.hidden = !!deVista?.oculta;
    p.flechaVaso.textContent = quietoLista ? '—' : deVista?.texto ?? flecha(x);
    p.flechaVaso.dataset.tono = quietoLista ? 'neutro' : tono(x);
    p.flechaVaso.setAttribute('aria-label', quietoLista ? `no se mueve en esta escala (${tema.vista.analiticaSoloEstable!.texto})` : deVista?.retoOculta ? 'oculta en el reto' : deVista?.texto ?? enPalabras(x));
    p.flechaVaso.toggleAttribute('data-reto-oculta', !!deVista?.retoOculta);
  }
  for (const c of celdasAnalitica) {
    // Fase G5 (G-E6): fuera del estado estable, «—» y «solo en estable».
    const quieto = !!c.soloEstable && (escala !== 'estable' || enSesion());
    if (c.soloEstable) c.soloEstable.hidden = !quieto;
    c.valor.textContent = quieto ? '—' : flecha(v[c.id]);
    c.valor.dataset.tono = quieto ? 'neutro' : tono(v[c.id]);
    c.boton.setAttribute('aria-label', `${nodo(c.id).nombre}: ${quieto ? `no se mueve en esta escala (${tema.vista.analiticaSoloEstable!.texto})` : enPalabras(v[c.id])}. Abrir su ficha`);
  }
  subtituloAnalitica.textContent = `${nombreTiempo()} · respecto a lo normal${verValores ? ' · valores orientativos' : ''}`;
  pintarValores(v);
  // Avisos de realismo.
  // En el reto (sin corregir) no hay avisos: nombrarían la causa.
  const hipotetica = enReto() ? [] : combinacionHipotetica(modelo, causas, reglasAvisos);
  // Primero los avisos de fármacos y ejercicio; después, las notas entre causas (fase 6).
  const interacciones = enReto() ? [] : [...interaccionesActivas(entradas(), reglasAvisos, momento, reglasAvisos.interacciones, variantes, escala), ...notasActivas(causas, reglasAvisos, variantes, escala)];
  // Fase N6c: aviso de corrección rápida (solo en «Horas» con partida crónica), junto a la célula del cerebro y en «Qué mirar».
  const correccion = enReto() || enSesion() ? undefined : avisoCorreccionRapida(reglasAvisos, v, resultado.base, escala, partidaEfectiva());
  const avisoRapido: Interaccion | undefined = correccion && {
    id: 'correccionRapida', todas: [], titulo: correccion.titulo, texto: correccion.texto, nivel: correccion.nivel === 'riesgo' ? 'contraindicado' : 'precaucion',
  };
  // Fase N7c: aviso de hiponatremia del ejercicio (S15–S17), en el mismo sitio. Los dos no coinciden:
  // este exige la natremia de partida «=» y el de corrección rápida, «↓» o «↓↓».
  const ejercicioHipo = enReto() || enSesion() || avisoRapido ? undefined : avisoHiponatremiaEjercicio(reglasAvisos, entradas(), v, resultado.base, escala);
  // Fase IC6c (J8): aviso de potasio alto, junto al dibujo del corazón.
  // Fase IC7c: los avisos de la sesión de ejercicio; el primero, junto al dibujo, y los demás en «Qué mirar».
  const sesionAvisos = enReto() || avisoRapido || ejercicioHipo ? [] : avisosSesion();
  const potasio = enReto() || avisoRapido || ejercicioHipo ? undefined : avisoPotasioAlto(reglasAvisos, entradas(), v);
  const potasioAviso: Interaccion | undefined = potasio && { id: 'potasioAlto', todas: [], titulo: potasio.titulo, texto: potasio.texto, nivel: 'precaucion' };
  // Fase G6c (J15, J16): hipoglucemia y cetonas de la glucemia; primero la hipoglucemia (es lo que se trata en el momento).
  const avisosGlucemia = enReto() || avisoRapido || ejercicioHipo ? [] : avisosCombustible(v);
  // Fase G7c: las notas de la sesión de la glucemia, después de los avisos.
  const extras = [...sesionAvisos, ...(potasioAviso ? [potasioAviso] : []), ...avisosGlucemia, ...(enReto() || avisoRapido || ejercicioHipo ? [] : notasSesion())];
  const avisoCelula: Interaccion | undefined = avisoRapido ?? (ejercicioHipo && {
    id: 'hiponatremiaEjercicio', todas: [], titulo: ejercicioHipo.titulo, texto: ejercicioHipo.texto, nivel: 'contraindicado',
  }) ?? extras[0];
  for (const a of extras.slice(1).reverse()) interacciones.unshift(a);
  // Fase IC6c (J1): en «Horas», desde el tope el tratamiento intravenoso no se ve; la nota lo dice.
  const tope = enReto() ? undefined : notaTopeHoras();
  if (tope) interacciones.unshift(tope);
  vasos.ponerAviso?.(avisoCelula ? bandaInteraccion(avisoCelula) : null);
  pintarReto();
  pintarHipotetica(hipotetica);
  // En la pantalla ancha el aviso ya se ve junto a la célula; en el móvil, también en «Qué mirar» (barra y hoja),
  // porque en la cabeza fija solo cabe su título.
  pintarNota(caso, hipotetica, avisoCelula && MOVIL.matches ? [avisoCelula, ...interacciones] : interacciones);
  if (avisoCelula) interacciones.unshift(avisoCelula);
  // Fase N2: con topes declarados por caso, el aviso depende del caso abierto (en la hipertensión, no).
  const fuera = new Set(fueraDeRango(v, reglasAvisos, caso));
  for (const c of celdasAnalitica) marcarFuera(c.boton, fuera.has(c.id), topePropio(c.id, v[c.id]));
  for (const [id, ind] of ventanasSalida) marcarFuera(ind.raiz, fuera.has(id), topePropio(id, v[id]));
  // Fase G5: los mecanismos con texto propio de tope (el glucógeno vacío) también se marcan en su medidor.
  for (const id of Object.keys(reglasAvisos.fueraDeRango.textoNodo ?? {})) {
    const ind = ventanasMecanismo.get(id);
    if (ind) marcarFuera(ind.raiz, fuera.has(id), topePropio(id, v[id]));
  }
  dial.marcarFuera((id) => fuera.has(id), marcarFuera);
  pintarCompartido();
  compartir.refrescar();
  compactarCabecera();
  const rv = retoActual();
  movil.pintar(
    v,
    reto && rv
      ? reto.fin
        ? { titulo: 'Modo reto', texto: `${reto.resultados.filter((x) => x === 'acierto').length} de ${retos.length} aciertos. Toca para ver el resultado`, nivel: 'reto' }
        : reto.correccion
          ? { titulo: reto.correccion.resultado === 'acierto' ? '✓ Correcto' : reto.correccion.resultado === 'parcial' ? '◐ A medias' : '✗ No', texto: rv.profesor ? 'Toca para ver la solución' : 'Toca para ver lo que lo delataba', nivel: 'reto' }
          : { titulo: rv.profesor ? 'Reto del profesor' : `Reto ${rv.id}`, texto: rv.enunciado || SIN_ENUNCIADO, nivel: 'reto' }
      : compartido?.pregunta
      ? { titulo: 'Pregunta', texto: compartido.pregunta, nivel: 'enlace' }
      : hipotetica.length
      ? { titulo: reglasAvisos.hipotetica.titulo, texto: textoBarraHipotetica(hipotetica) }
      : interacciones.length
        ? { titulo: interacciones[0].titulo, texto: interacciones[0].texto, nivel: interacciones[0].nivel }
        : compartido
          ? { titulo: 'Caso compartido', texto: 'Abierto desde un enlace', nivel: 'enlace' }
          : undefined,
  );
  anunciar();
}

// --- Cabecera de la pantalla ancha en una fila (fase 6) ---
// Con «Compartir», los chips de tratamiento y ejercicio o «Grande», los
// controles pueden no caber junto al título. Se compactan por pasos hasta que
// caben: 1, «Modo reto» solo con icono; 2, también Compartir, Ajustes y Sonido.
// Si ni así caben, se quedan como estaban (en dos filas).
const controlesCabecera = cabecera.querySelector<HTMLElement>('.controles')!;
const tituloCabecera = cabecera.querySelector<HTMLElement>('.titulo')!;
function cabeceraEnUnaFila(): boolean {
  const piezas = [...controlesCabecera.children].filter((e) => (e as HTMLElement).offsetParent).map((e) => e.getBoundingClientRect());
  if (!piezas.length) return true;
  const finPrimera = Math.min(...piezas.map((r) => r.bottom));
  return piezas.every((r) => r.top < finPrimera) && controlesCabecera.getBoundingClientRect().top < tituloCabecera.getBoundingClientRect().bottom;
}
function compactarCabecera() {
  delete cabecera.dataset.apretada;
  if (MOVIL.matches || cabeceraEnUnaFila()) return;
  for (const nivel of ['1', '2']) {
    cabecera.dataset.apretada = nivel;
    if (cabeceraEnUnaFila()) return;
  }
  delete cabecera.dataset.apretada;
}

// --- «Qué mirar» en el tablero: al posar el cursor crece hacia arriba ---
// Solo si el texto no cabe. Se superpone a las últimas ruedas (no empuja nada)
// y espera un poco para no abrirse al pasar el ratón camino de una rueda.
let temporizadorNota = 0;
function ampliarNota() {
  if (!modoTablero.matches || tarjetaNota.classList.contains('ampliada')) return;
  if (tarjetaNota.scrollHeight <= tarjetaNota.clientHeight + 1) return;
  tarjetaNota.style.minHeight = `${tarjetaNota.offsetHeight}px`;
  tarjetaNota.classList.add('ampliada');
}
function reducirNota() {
  clearTimeout(temporizadorNota);
  tarjetaNota.classList.remove('ampliada');
  tarjetaNota.style.minHeight = '';
  tarjetaNota.scrollTop = 0;
}
tarjetaNota.addEventListener('pointerenter', (e) => {
  if (e.pointerType !== 'mouse') return;
  clearTimeout(temporizadorNota);
  temporizadorNota = window.setTimeout(ampliarNota, 200);
});
tarjetaNota.addEventListener('pointerleave', reducirNota);
// Solo con el foco del teclado: si el foco llega por programa (p. ej. a «Siguiente reto»), no tapa los mandos.
tarjetaNota.addEventListener('focusin', (e) => {
  if ((e.target as Element).matches(':focus-visible')) ampliarNota();
});
tarjetaNota.addEventListener('focusout', (e) => {
  if (!tarjetaNota.contains(e.relatedTarget as Node)) reducirNota();
});
// La nota necesita poder recibir el foco con el teclado.
tarjetaNota.tabIndex = 0;

// --- Tablero de escritorio: ajuste al alto de la ventana ---
// Si con el diseño compacto algo no cabe, el tablero se reduce un poco (zoom
// hasta el 80 %) para entrar entero; por debajo de eso, scroll en la columna.
const modoTablero = consulta('(min-width: 1200px) and (min-height: 700px)');
function ajustarTablero() {
  columnas.style.zoom = '';
  tarjetaPresion.classList.remove('crece');
  tarjetaPresion.style.removeProperty('--dial');
  panelCausas.classList.remove('compacto');
  if (!modoTablero.matches) return;
  const calcularFactor = () => {
    let f = 1;
    for (const col of columnas.children as HTMLCollectionOf<HTMLElement>) {
      // En la columna izquierda la nota puede encogerse hasta su mínimo: cuenta solo el panel de causas y ese mínimo.
      const necesario = col.classList.contains('columna-izquierda')
        ? panelCausas.offsetHeight + 12 + 100
        : col.scrollHeight;
      if (necesario > col.clientHeight) f = Math.min(f, col.clientHeight / necesario);
    }
    return f;
  };
  let factor = calcularFactor();
  // Pantallas muy bajas: ni al 80 % caben las causas y «Qué mirar». El panel de
  // causas se compacta (sin la línea de ayuda, mandos algo menores).
  const izquierda = columnaIzquierda.clientHeight / (panelCausas.offsetHeight + 12 + 100);
  if (izquierda < 0.8) {
    panelCausas.classList.add('compacto');
    factor = calcularFactor();
  }
  const zoom = factor < 1 ? Math.max(0.8, Math.floor(factor * 100) / 100) : 1;
  if (zoom < 1) columnas.style.zoom = String(zoom);
  // Si en la columna central sobra alto (también cuando otra columna ha obligado
  // a reducir el tablero), la tarjeta de presión lo ocupa y el dial crece hasta
  // 240 px. Las medidas en pantalla van escaladas por el zoom; el ancho del dial, no.
  // Con «Grande», las medidas en pantalla llevan además el zoom de la página.
  const escalaPantalla = zoomPagina();
  const sobra = (centro.getBoundingClientRect().bottom - panelAnalitica_.getBoundingClientRect().bottom) / escalaPantalla;
  if (sobra > 16) {
    const actual = dial.raiz.querySelector('svg')!.getBoundingClientRect().width / escalaPantalla;
    tarjetaPresion.style.setProperty('--dial', `${Math.round(Math.min(240, (actual + sobra - 8) / zoom))}px`);
    tarjetaPresion.classList.add('crece');
  }
}
// Si cambia el alto de los vasos («Cómo leerlos», «Rotular capas»), se recalcula.
let ajustePendiente = 0;
new ResizeObserver(() => {
  cancelAnimationFrame(ajustePendiente);
  ajustePendiente = requestAnimationFrame(ajustarTablero);
}).observe(vasos.raiz);
window.addEventListener('resize', () => {
  reducirNota();
  compactarCabecera();
  ajustarTablero();
});
modoTablero.addEventListener('change', ajustarTablero);
// Fase N7c: letra grande del navegador (escalado de texto): las columnas laterales crecen con ella.
vigilarLetra(() => {
  compactarCabecera();
  ajustarTablero();
});
document.fonts?.ready.then(() => {
  compactarCabecera();
  ajustarTablero();
});

// Modo diagnóstico de las ruedas (?depurar): los eventos del dedo, en pantalla.
if (new URLSearchParams(location.search).has('depurar')) {
  const registro = h('pre', { class: 'registro-depurar', 'aria-hidden': 'true' });
  const lineas: string[] = [];
  const anotar = (t: string) => {
    lineas.unshift(`${(performance.now() / 1000).toFixed(2)} ${t}`);
    lineas.length = Math.min(lineas.length, 14);
    registro.textContent = `${navigator.userAgent.match(/Chrome\/[\d.]+/)?.[0] ?? ''} · coarse ${window.matchMedia('(pointer: coarse)').matches}\n${lineas.join('\n')}`;
  };
  document.addEventListener('mando-depurar', (e) => anotar((e as CustomEvent<string>).detail));
  for (const tipo of ['touchstart', 'touchend', 'touchcancel', 'contextmenu']) {
    document.addEventListener(tipo, (e) => {
      if ((e.target as Element)?.closest?.('.mando-control')) anotar(`${tipo}${'cancelable' in e ? (e.cancelable ? '' : ' (no cancelable)') : ''}`);
    }, { passive: true, capture: true });
  }
  document.body.append(registro);
}
movil.aplicar();
if (!leerEnlaceReto()) leerEnlace();
actualizar();
ajustarTablero();
ultimoAnuncio = anuncio.textContent = '';
clearTimeout(temporizadorAnuncio);

// --- PWA: instalable y sin conexión (hito 3e) ---
// Dentro del hub PhysiQ (iframe) no se registra: el hub tiene su propia PWA.
// Solo en la build publicada (en desarrollo, el service worker estorbaría).
const enHub = window.self !== window.top;
document.documentElement.classList.toggle('en-hub', enHub);
if (import.meta.env.PROD && !enHub && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js', { scope: './' }).catch((e) => console.warn('Radiostasis · sin service worker:', e));
  });
}

// Para las pruebas automáticas y la consola.
Object.assign(window, { radiostasis: { modelo, causas, farmacos, ejercicio, get momento() { return momento; }, get escala() { return escala; }, get resultado() { return resultado; } } });
