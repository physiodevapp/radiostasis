import { h, idUnico, s } from '../dom';
import { MOVIL } from '../hoja';
import type { VistaCentral } from '../vista-central';
import {
  AI, ALTO, ALVEOLOS, ANCHO, calcularDibujo, CAJA_MOVIL, FRANJA_MOVIL, ROTULOS_FRANJA, EDEMA_FOVEA, EDEMA_VISIBLE, f1, fasesLatido, PULMON, R_ALVEOLO, RUEDA_ACTIVA, tiraRitmo, TOBILLO, VI,
  VIEWBOX_MOVIL, type DibujoCorazon, type Fotograma,
} from './calculo';

/**
 * Vista «corazón» de la insuficiencia cardíaca (fase IC5, diseño de la IC4:
 * docs/insuficiencia-cardiaca/vista-ic4.md y prototipo/CorazonVista.html). El
 * ventrículo izquierdo en corte con tres contornos (lleno, hasta dónde se
 * vacía y lo normal), la aurícula y el pulmón (la presión de llenado), la
 * válvula aórtica con su chorro, la aorta y las arterias; en escritorio,
 * además, los tejidos, las venas, la yugular, los tobillos y la tira de ritmo.
 *
 * El latido es de Web Animations y no espera al motor: el botón de pausa lo
 * para y con `prefers-reduced-motion` no arranca. Sin animación se leen los dos
 * contornos de la cavidad, la tira de ritmo, el contorno dentado de la
 * aurícula y todos los rótulos. El dibujo es el mismo en Retro y en Clásico.
 */

const CREMA = '#EDE6D6';
const AMBAR = '#F2B544';
const PARED = '#8E3A34';
const BORDE = '#C98C80';
const LUZ = '#5A1A1C';

const texto = (x: number, y: number, clase: string, ancla: 'start' | 'middle' | 'end' = 'start', ...hijos: (Node | string)[]) =>
  s('text', { x, y, class: `cz-texto ${clase}`, 'text-anchor': ancla }, ...hijos);
const mono = () => s('tspan', { class: 'cz-mono' });

export interface OpcionesVistaCorazon {
  comoLeer: string;
  nota: { titular: string; texto: string };
  alLeer?: () => boolean;
}

export function crearVistaCorazon(op: OpcionesVistaCorazon): VistaCentral {
  const id = idUnico('cz');
  // --- Circuito venoso, corazón derecho y yugular (solo escritorio) ---
  const VENA = `M${TOBILLO.x - 30} 352H96V286`;
  const venaBorde = s('path', { d: VENA, fill: 'none', stroke: '#3E4C5C', 'stroke-linejoin': 'round' });
  const venaLuz = s('path', { d: VENA, fill: 'none', stroke: '#24323D', 'stroke-linejoin': 'round' });
  const bajadaBorde = s('path', { d: 'M728 128V200', stroke: '#3E4C5C' });
  const bajadaLuz = s('path', { d: 'M728 128V200', stroke: '#24323D' });
  const yugular = s('rect', { x: 32, width: 12, rx: 4, fill: '#3E4C5C' });
  // --- Pulmón ---
  const P = PULMON;
  const alveolos = ALVEOLOS.map(([x, y], i) => {
    const recorteId = `${id}-al${i}`;
    const nivel = s('rect', { 'clip-path': `url(#${recorteId})`, x: x - R_ALVEOLO, width: 2 * R_ALVEOLO, fill: '#5B7D96' });
    const superficie = s('line', { 'clip-path': `url(#${recorteId})`, x1: x - R_ALVEOLO, x2: x + R_ALVEOLO, stroke: '#B9D3E0', 'stroke-width': 1.2 });
    const g = s('g', {},
      s('clipPath', { id: recorteId }, s('circle', { cx: x, cy: y, r: R_ALVEOLO - 1 })),
      s('circle', { cx: x, cy: y, r: R_ALVEOLO, fill: '#3A2A28', stroke: '#C99A90', 'stroke-width': 1.2 }),
      nivel,
      superficie,
    );
    return { g, nivel, superficie, y };
  });
  const venaPulmonar = s('path', { stroke: '#7A4A44', 'stroke-width': 10 });
  const mitral = s('path', { stroke: '#7A2A2A', 'stroke-width': 18, 'stroke-linecap': 'round' });
  const aortaPared = s('path', { fill: 'none', stroke: BORDE });
  const aortaLuz = s('path', { fill: 'none', stroke: LUZ, 'stroke-width': 22 });
  // --- Aurícula ---
  const contornoA = s('path', { 'stroke-linejoin': 'round', class: 'cz-latido' });
  const auricula = s('g', { class: 'cz-latido' }, contornoA);
  // --- Ventrículo ---
  const paredElipse = s('ellipse', { fill: PARED, stroke: BORDE, 'stroke-width': 1.5 });
  const fibrosis = s('path', { fill: 'none', stroke: '#E8DCC4', 'stroke-width': 1.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  const pared = s('g', { class: 'cz-latido' }, paredElipse, fibrosis);
  const cavidadRelleno = s('ellipse', { fill: '#3A1214' });
  const cavidad = s('g', { class: 'cz-latido' }, cavidadRelleno);
  const vaciado = s('ellipse', { fill: 'none', stroke: AMBAR, 'stroke-width': 1.6, 'stroke-dasharray': '4 3' });
  const lleno = s('ellipse', { fill: 'none', stroke: CREMA, 'stroke-width': 1.4 });
  const ventriculo = s('g', { transform: `translate(${VI.cx} ${VI.cy}) rotate(${VI.giro})` },
    pared,
    cavidad,
    vaciado,
    lleno,
    s('ellipse', { rx: VI.rx, ry: VI.ry, fill: 'none', stroke: CREMA, 'stroke-width': 1, 'stroke-dasharray': '2 4', opacity: 0.6 }),
  );
  // --- Válvula y chorro ---
  const velos = s('path', { stroke: CREMA, 'stroke-width': 3.4, 'stroke-linecap': 'round' });
  const grupoVelos = s('g', {}, velos);
  const chorroForma = s('path', { fill: AMBAR, opacity: 0.9 });
  const chorro = s('g', { class: 'cz-latido cz-chorro' }, chorroForma);
  const grupoChorro = s('g', {}, chorro);
  // --- Arterias, tejidos y pierna (solo escritorio) ---
  const ARTERIAS = 'M600 64C640 64 650 60 690 60M600 64C640 64 650 110 690 110';
  const arteriaPared = s('path', { d: ARTERIAS, fill: 'none', stroke: BORDE });
  const arteriaLuz = s('path', { d: ARTERIAS, fill: 'none', stroke: LUZ });
  const piernaId = `${id}-pierna`;
  const pierna = s('path', { id: piernaId, fill: '#4A3A30', stroke: '#C9A27A', 'stroke-width': 1.4 });
  const ondasId = `${id}-ondas`;
  const ondas = s('g', { id: ondasId, stroke: '#8FA9BD', 'stroke-width': 1.4, fill: 'none' }, s('path', {}), s('path', {}));
  const foveaId = `${id}-fovea`;
  const fovea = s('ellipse', { id: foveaId, cy: 326, rx: 3.5, ry: 5, fill: '#2E241E', stroke: '#C9A27A', 'stroke-width': 1 });
  const tira = s('path', { fill: 'none', stroke: '#9FD3A8', 'stroke-width': 1.5, 'stroke-linejoin': 'round' });

  // --- Rótulos (subir y bajar nunca solo por color: siempre con su flecha) ---
  const fPulmon = mono();
  const estadoPulmon = texto(P.x + 78, 222, 'cz-tenue cz-pequeno', 'middle');
  const fAuricula = mono();
  const estadoAuricula = texto(AI.cx + 46, 54, 'cz-tenue cz-pequeno', 'middle');
  const fTamano = mono();
  const fVaciado = mono();
  const rotuloValvula = texto(0, 0, 'cz-tenue cz-pequeno', 'start', 'válvula aórtica');
  const fGasto = mono();
  const fArterias = mono();
  const fPresion = mono();
  const fVenas = mono();
  const fTobillos = mono();
  const fRitmo = mono();
  const irregular = s('tspan', {});
  const rotulosEsc = s('g', { class: 'cz-esc' },
    texto(26, 24, '', 'start', 'Pulmón ', fPulmon),
    estadoPulmon,
    texto(AI.cx + 46, 40, '', 'middle', 'Aurícula ', fAuricula),
    estadoAuricula,
    texto(176, 372, '', 'start', 'Ventrículo · tamaño ', fTamano, ' · vaciado ', fVaciado),
    rotuloValvula,
    texto(454, 30, '', 'start', 'Gasto ', fGasto),
    texto(454, 44, 'cz-tenue cz-pequeno', 'start', 'lo que sale por la válvula'),
    texto(596, 140, '', 'start', 'Arterias ', fArterias),
    texto(596, 154, 'cz-tenue cz-pequeno', 'start', 'presión ', fPresion),
    texto(728, 32, 'cz-tenue cz-pequeno', 'middle', 'tejidos'),
    texto(20, 312, '', 'start', 'Venas ', fVenas),
    texto(20, 326, 'cz-tenue cz-pequeno', 'start', 'yugular'),
    texto(718, 372, '', 'middle', 'Tobillos ', fTobillos),
    texto(436, 290, 'cz-doce', 'start', 'Ritmo ', fRitmo, irregular),
    texto(98, 262, 'cz-tenue cz-diminuto', 'middle', 'corazón'),
    texto(98, 274, 'cz-tenue cz-diminuto', 'middle', 'derecho'),
  );
  // --- Segunda franja del móvil (IC9): la circulación, debajo del recorte de arriba ---
  const F = FRANJA_MOVIL;
  const movAortaPared = s('path', { d: F.aorta, fill: 'none', stroke: BORDE, 'stroke-linejoin': 'round' });
  const movAortaLuz = s('path', { d: F.aorta, fill: 'none', stroke: LUZ, 'stroke-width': 22, 'stroke-linejoin': 'round' });
  const movAorta = [s('g', { class: 'cz-movil-solo' }, movAortaPared), s('g', { class: 'cz-movil-solo' }, movAortaLuz)];
  const movArteriaPared = s('path', { d: F.arterias, fill: 'none', stroke: BORDE });
  const movArteriaLuz = s('path', { d: F.arterias, fill: 'none', stroke: LUZ });
  const movVenaBorde = s('path', { d: `${F.bajada}M${F.vena.slice(1)}`, fill: 'none', stroke: '#3E4C5C', 'stroke-linejoin': 'round' });
  const movVenaLuz = s('path', { d: `${F.bajada}M${F.vena.slice(1)}`, fill: 'none', stroke: '#24323D', 'stroke-linejoin': 'round' });
  const movYugular = s('rect', { x: F.yugular.x + 2, width: F.yugular.w - 4, rx: 4, fill: '#3E4C5C' });
  const movTira = s('path', { fill: 'none', stroke: '#9FD3A8', 'stroke-width': 1.5, 'stroke-linejoin': 'round' });
  const fGastoM = mono();
  const fArteriasM = mono();
  const fPresionM = mono();
  const fRitmoM = mono();
  const irregularM = s('tspan', {});
  const fVenasM = mono();
  const fTobillosM = mono();
  const R = Object.fromEntries(ROTULOS_FRANJA.map((r) => [r.id, r]));
  const rotuloM = (id: string, clase: string, ...hijos: (Node | string)[]) =>
    s('text', { x: R[id].x, y: R[id].y, class: `cz-texto ${clase}`, 'text-anchor': R[id].ancla, style: `font-size: ${R[id].tam}px` }, ...hijos);
  const enPierna = `translate(${F.pierna.dx} ${F.pierna.dy})`;
  const { tejidos: TJ, derecho: CD, yugular: YG, tira: TR } = F;
  const franjaMovil = s('g', { class: 'cz-movil-solo' },
    // El fondo de la franja (el del escritorio acaba en ALTO).
    s('rect', { x: CAJA_MOVIL.x, y: ALTO - 1, width: CAJA_MOVIL.w, height: CAJA_MOVIL.y + CAJA_MOVIL.h - ALTO + 1, fill: '#211A17' }),
    movVenaBorde,
    movVenaLuz,
    movArteriaPared,
    movArteriaLuz,
    s('rect', { x: TJ.x, y: TJ.y, width: TJ.w, height: TJ.h, rx: 10, fill: '#2A1F1E', stroke: '#5A4A40', 'stroke-width': 1.4 }),
    s('path', { d: `M${TJ.x + 10} ${TJ.y + 20}q8 -8 16 0t16 0t16 0t16 0M${TJ.x + 10} ${TJ.y + 44}q8 -8 16 0t16 0t16 0t16 0`, fill: 'none', stroke: '#8E5A50', 'stroke-width': 2 }),
    s('use', { href: `#${piernaId}`, transform: enPierna }),
    s('use', { href: `#${ondasId}`, transform: enPierna }),
    s('use', { href: `#${foveaId}`, transform: enPierna }),
    s('rect', { x: CD.x, y: CD.y, width: CD.w, height: CD.h, rx: 14, fill: '#2E2420', stroke: '#5A4A40', 'stroke-width': 1.5 }),
    s('path', { d: `M${CD.x + CD.w} ${YG.y + YG.h - 18}H${YG.x}`, stroke: '#3E4C5C', 'stroke-width': 6 }),
    s('rect', { x: YG.x, y: YG.y, width: YG.w, height: YG.h, rx: 6, fill: '#1A1613', stroke: '#5A6B7C', 'stroke-width': 1.4 }),
    movYugular,
    s('line', { x1: YG.x - 4, y1: YG.y + YG.h - 34, x2: YG.x + YG.w + 4, y2: YG.y + YG.h - 34, stroke: CREMA, 'stroke-width': 1.2, 'stroke-dasharray': '3 3', opacity: 0.8 }),
    s('rect', { x: TR.x, y: TR.y, width: TR.w, height: TR.h, rx: 6, fill: '#1A1613', stroke: '#3A342E' }),
    movTira,
    rotuloM('gasto', 'cz-mov', 'Gasto ', fGastoM),
    rotuloM('gastoSub', 'cz-tenue', 'lo que sale por la válvula'),
    rotuloM('arterias', 'cz-mov', 'Arterias ', fArteriasM),
    rotuloM('presion', 'cz-tenue', 'presión ', fPresionM),
    rotuloM('tejidos', 'cz-tenue', 'tejidos'),
    rotuloM('ritmo', '', 'Ritmo ', fRitmoM, irregularM),
    rotuloM('venas', 'cz-mov', 'Venas ', fVenasM),
    rotuloM('yugular', 'cz-tenue', 'yugular'),
    rotuloM('derecho1', 'cz-tenue', 'corazón'),
    rotuloM('derecho2', 'cz-tenue', 'derecho'),
    rotuloM('tobillos', 'cz-mov', 'Tobillos ', fTobillosM),
  );
  const fPulmonM = mono();
  const fAuriculaM = mono();
  const estadoAuriculaM = texto(AI.cx + 40, 68, 'cz-mov cz-tenue cz-mov-chico');
  const fTamanoM = mono();
  const fVaciadoM = mono();
  const rotulosMov = s('g', { class: 'cz-movil-solo' },
    texto(18, 44, 'cz-mov', 'start', 'Pulmón ', fPulmonM),
    texto(AI.cx + 40, 46, 'cz-mov', 'start', 'Aurícula ', fAuriculaM),
    estadoAuriculaM,
    texto(150, 362, 'cz-mov', 'start', 'Ventrículo ', fTamanoM, ' · vacía ', fVaciadoM),
  );

  const soloEscritorio = s('g', { class: 'cz-esc' },
    venaBorde,
    venaLuz,
    s('rect', { x: 70, y: 236, width: 54, height: 50, rx: 14, fill: '#2E2420', stroke: '#5A4A40', 'stroke-width': 1.5 }),
    s('path', { d: 'M97 236V206', stroke: '#5A4A40', 'stroke-width': 10 }),
    s('rect', { x: 30, y: 194, width: 16, height: 92, rx: 6, fill: '#1A1613', stroke: '#5A6B7C', 'stroke-width': 1.4 }),
    yugular,
    s('line', { x1: 26, y1: 252, x2: 50, y2: 252, stroke: CREMA, 'stroke-width': 1.2, 'stroke-dasharray': '3 3', opacity: 0.8 }),
    s('path', { d: 'M46 270H70', stroke: '#3E4C5C', 'stroke-width': 6 }),
  );
  const soloEscritorio2 = s('g', { class: 'cz-esc' },
    arteriaPared,
    arteriaLuz,
    s('line', { x1: 616, y1: 57, x2: 616, y2: 71, stroke: CREMA, 'stroke-width': 1, 'stroke-dasharray': '2 2', opacity: 0.6 }),
    s('rect', { x: 690, y: 44, width: 76, height: 84, rx: 10, fill: '#2A1F1E', stroke: '#5A4A40', 'stroke-width': 1.4 }),
    s('path', { d: 'M700 60q8 -8 16 0t16 0t16 0t10 0M700 86q8 -8 16 0t16 0t16 0t10 0M700 112q8 -8 16 0t16 0t16 0t10 0', fill: 'none', stroke: '#8E5A50', 'stroke-width': 2 }),
    bajadaBorde,
    bajadaLuz,
    pierna,
    ondas,
    fovea,
    s('rect', { x: 432, y: 296, width: 220, height: 40, rx: 6, fill: '#1A1613', stroke: '#3A342E' }),
    tira,
  );

  const svg = s('svg', { viewBox: `0 0 ${ANCHO} ${ALTO}`, role: 'img', class: 'vista-corazon-svg' },
    s('rect', { width: ANCHO, height: ALTO, fill: '#211A17' }),
    soloEscritorio,
    s('path', {
      d: `M${P.x + 20} ${P.y + 8}C${P.x + 70} ${P.y - 6} ${P.x + 140} ${P.y + 6} ${P.x + 150} ${P.y + 60}C${P.x + 160} ${P.y + 120} ${P.x + 150} ${P.y + 168} ${P.x + 96} ${P.y + 172}H${P.x + 30}C${P.x - 4} ${P.y + 168} ${P.x - 6} ${P.y + 90} ${P.x + 4} ${P.y + 48}C${P.x + 8} ${P.y + 24} ${P.x + 12} ${P.y + 12} ${P.x + 20} ${P.y + 8}Z`,
      fill: '#2A1F1E', stroke: '#B98A80', 'stroke-width': 1.5,
    }),
    ...alveolos.map((a) => a.g),
    venaPulmonar,
    mitral,
    movAorta[0],
    aortaPared,
    movAorta[1],
    aortaLuz,
    auricula,
    s('circle', { cx: AI.cx, cy: AI.cy, r: AI.r, fill: 'none', stroke: CREMA, 'stroke-width': 1.2, 'stroke-dasharray': '5 4', opacity: 0.7 }),
    ventriculo,
    grupoVelos,
    grupoChorro,
    soloEscritorio2,
    rotulosEsc,
    rotulosMov,
    franjaMovil,
  );

  // --- Botones: «Cómo leerla» y pausa (como en la natremia) ---
  const reducir = window.matchMedia('(prefers-reduced-motion: reduce)');
  let pausado = reducir.matches;
  const iconoPausa = s('path', { d: 'M4 2.5v9M10 2.5v9', class: 'icono-trazo', 'stroke-width': 2.2, 'stroke-linecap': 'round' });
  const iconoPlay = s('path', { d: 'M4 2.5v9l7-4.5z', class: 'icono-relleno' });
  const textoPausa = h('span', { class: 'texto-boton' });
  const botonPausa = h('button', { type: 'button', class: 'boton boton-pausa' },
    s('svg', { width: 14, height: 14, viewBox: '0 0 14 14', 'aria-hidden': 'true' }, iconoPausa, iconoPlay),
    textoPausa,
  );
  const textoLeer = h('p', { id: 'como-leer-vista', class: 'tenue pequeno', hidden: true }, op.comoLeer);
  const botonLeer = h('button', { type: 'button', class: 'boton boton-leer', 'aria-expanded': 'false', 'aria-controls': 'como-leer-vista' },
    s('svg', { width: 16, height: 16, viewBox: '0 0 16 16', 'aria-hidden': 'true', class: 'icono-movil' },
      s('circle', { cx: 8, cy: 8, r: 6.5, class: 'icono-trazo', fill: 'none', 'stroke-width': 1.4 }),
      s('path', { d: 'M8 7v4.2', class: 'icono-trazo', 'stroke-width': 1.6, 'stroke-linecap': 'round' }),
      s('circle', { cx: 8, cy: 4.8, r: 0.95, class: 'icono-relleno' }),
    ),
    h('span', { class: 'texto-boton' }, 'Cómo leerla'),
  );
  botonLeer.addEventListener('click', () => {
    if (op.alLeer?.()) return;
    const abrir = textoLeer.hidden;
    textoLeer.hidden = !abrir;
    botonLeer.setAttribute('aria-expanded', String(abrir));
  });
  // Fase IC6c: ranura del aviso junto al dibujo (el de potasio alto), como la de la célula del cerebro en la natremia.
  const ranuraAviso = h('div', { class: 'nv-ranura-aviso', role: 'status', 'aria-live': 'polite' });
  const cuerpo = h('div', { class: 'vasos-cuerpo' }, h('figure', { class: 'figura-corazon' }, svg), ranuraAviso);
  const notaVasos = h('p', { class: 'nota-vasos' }, h('strong', {}, `${op.nota.titular} `), op.nota.texto);
  const raiz = h('div', { class: 'tarjeta vasos vista-corazon' },
    h('div', { class: 'tarjeta-cabecera' }, h('h2', { id: 't-vasos' }, 'Corazón'), h('div', { class: 'botones-vasos' }, botonLeer, botonPausa)),
    textoLeer,
    cuerpo,
    notaVasos,
  );

  // --- Latido (Web Animations) ---
  let animaciones: Animation[] = [];
  let claveLatido = '';
  let ultimo: DibujoCorazon | undefined;
  const animar = (el: Element, fotogramas: Fotograma[], duracion: number) => {
    if (fotogramas.length < 2 || typeof (el as Element & { animate?: unknown }).animate !== 'function') return;
    animaciones.push(el.animate(fotogramas as Keyframe[], { duration: duracion, iterations: Infinity, easing: 'ease-in-out' }));
  };
  function parar() {
    for (const a of animaciones) a.cancel();
    animaciones = [];
  }
  function arrancar() {
    parar();
    if (pausado || !ultimo) return;
    const f = fasesLatido(ultimo);
    animar(cavidad, f.cavidad, f.duracion);
    animar(pared, f.pared, f.duracion);
    animar(chorro, f.chorro, f.duracion);
    if (ultimo.conFA && typeof auricula.animate === 'function') {
      // Temblor: menos de 1 px, rápido y lineal.
      animaciones.push(auricula.animate([
        { transform: 'translate(0, 0)' }, { transform: 'translate(0.6px, -0.5px)' }, { transform: 'translate(-0.5px, 0.6px)' },
        { transform: 'translate(0.5px, 0.5px)' }, { transform: 'translate(0, 0)' },
      ], { duration: 170, iterations: Infinity, easing: 'linear' }));
    } else animar(auricula, f.auricula, f.duracion);
  }
  function aplicarPausa() {
    raiz.classList.toggle('pausada', pausado);
    textoPausa.textContent = pausado ? 'Reanudar' : 'Pausar';
    botonPausa.setAttribute('aria-label', pausado ? 'Reanudar el latido' : 'Pausar el latido');
    iconoPausa.style.display = pausado ? 'none' : '';
    iconoPlay.style.display = pausado ? '' : 'none';
    arrancar();
  }
  botonPausa.addEventListener('click', () => {
    pausado = !pausado;
    aplicarPausa();
  });
  reducir.addEventListener('change', () => {
    pausado = reducir.matches;
    aplicarPausa();
  });

  // Móvil: arriba, el recorte de la decisión 5; debajo, la franja de la circulación (IC9).
  const ver = (el: Element, si: boolean) => el.setAttribute('display', si ? 'inline' : 'none');
  const ajustarCaja = () => {
    const movil = MOVIL.matches;
    svg.setAttribute('viewBox', movil ? VIEWBOX_MOVIL : `0 0 ${ANCHO} ${ALTO}`);
    raiz.classList.toggle('cz-movil', movil);
    for (const g of [soloEscritorio, soloEscritorio2, rotulosEsc]) ver(g, !movil);
    for (const g of [rotulosMov, franjaMovil, ...movAorta]) ver(g, movil);
  };
  ajustarCaja();
  MOVIL.addEventListener('change', ajustarCaja);
  aplicarPausa();

  const vista: VistaCentral = {
    raiz,
    cuerpo,
    botonLeer,
    textoLeer,
    notaVasos,
    nombre: 'Corazón',
    tituloLectura: 'Cómo leer la vista',
    etiquetaLista: 'Qué muestra la vista',
    resumen: '',
    ponerAviso(aviso) {
      ranuraAviso.replaceChildren(...(aviso ? [aviso] : []));
      raiz.classList.toggle('con-aviso', !!aviso);
    },
    poner(valores, ctx) {
      const d = calcularDibujo(valores, ctx.entradas, ctx.escala, !!ctx.causasOcultas);
      ultimo = d;
      // Venas, yugular y tobillos.
      for (const [el, w] of [[venaBorde, d.luzVena + 6], [venaLuz, d.luzVena], [bajadaBorde, d.luzVena + 6], [bajadaLuz, d.luzVena], [movVenaBorde, d.luzVena + 6], [movVenaLuz, d.luzVena]] as const) el.setAttribute('stroke-width', String(w));
      yugular.setAttribute('y', String(f1(286 - d.yugular)));
      yugular.setAttribute('height', String(d.yugular));
      movYugular.setAttribute('y', String(f1(YG.y + YG.h - d.yugular)));
      movYugular.setAttribute('height', String(d.yugular));
      // Pulmón.
      for (const a of alveolos) {
        const alto = f1(2 * R_ALVEOLO * d.liquido);
        const arriba = f1(a.y + R_ALVEOLO - alto);
        ver(a.nivel, alto > 0);
        ver(a.superficie, alto > 0);
        a.nivel.setAttribute('y', String(arriba));
        a.nivel.setAttribute('height', String(alto));
        a.superficie.setAttribute('y1', String(arriba));
        a.superficie.setAttribute('y2', String(arriba));
      }
      venaPulmonar.setAttribute('d', `M${P.x + 150} 104H${f1(AI.cx - d.rA + 2)}`);
      mitral.setAttribute('d', `M${AI.cx} ${AI.cy}L${d.mitral.x} ${d.mitral.y}`);
      const { x: vx, y: vy } = d.valvula;
      const aorta = `M${vx} ${vy + 6}C${vx + 14} ${vy - 70} ${vx + 40} 64 ${vx + 112} 64H600`;
      aortaPared.setAttribute('d', aorta);
      aortaPared.setAttribute('stroke-width', String(f1(24 + 2 * d.paredAorta)));
      aortaLuz.setAttribute('d', aorta);
      movAortaPared.setAttribute('stroke-width', String(f1(24 + 2 * d.paredAorta)));
      // Aurícula.
      contornoA.setAttribute('d', d.contornoA);
      contornoA.setAttribute('fill', d.tensa ? '#7A2A2A' : '#5E2526');
      contornoA.setAttribute('stroke', d.tensa ? AMBAR : BORDE);
      contornoA.setAttribute('stroke-width', String(d.bordeA));
      // Ventrículo.
      paredElipse.setAttribute('rx', String(f1(d.rx + d.g)));
      paredElipse.setAttribute('ry', String(f1(d.ry + d.g)));
      fibrosis.setAttribute('d', d.fibrosis);
      for (const el of [cavidadRelleno, lleno]) {
        el.setAttribute('rx', String(d.rx));
        el.setAttribute('ry', String(d.ry));
      }
      vaciado.setAttribute('rx', String(f1(d.rx * d.sSist)));
      vaciado.setAttribute('ry', String(f1(d.ry * d.sSist)));
      // Válvula y chorro.
      const ab = d.apertura / 2;
      grupoVelos.setAttribute('transform', `translate(${vx} ${vy}) rotate(${VI.giro - 10})`);
      velos.setAttribute('d', `M-13 2L${-ab} -8M13 2L${ab} -8`);
      grupoChorro.setAttribute('transform', `translate(${vx} ${f1(vy - 8)}) rotate(${VI.giro - 100})`);
      chorroForma.setAttribute('d', `M0 ${f1(-ab * 0.8)}L${d.chorro} -2V2L0 ${f1(ab * 0.8)}Z`);
      // Arterias y pierna.
      arteriaPared.setAttribute('stroke-width', String(f1(d.calibreArt + 4)));
      arteriaLuz.setAttribute('stroke-width', String(d.calibreArt));
      movArteriaPared.setAttribute('stroke-width', String(f1(d.calibreArt + 4)));
      movArteriaLuz.setAttribute('stroke-width', String(d.calibreArt));
      const b = f1(12 * d.edema);
      pierna.setAttribute('d', `M708 196H748V292C748 ${300 + b} ${756 + b} 312 ${760 + b} 326C${764 + b} 340 754 350 720 350H${688 - b}C${674 - b} 350 ${672 - b} 336 ${f1(690 - b * 0.6)} 326C${704 - b} 316 ${706 - b} ${302 + b} 708 292Z`);
      ver(ondas, d.edema > EDEMA_VISIBLE);
      ondas.setAttribute('opacity', String(f1(0.4 + 0.6 * d.edema)));
      const xo = f1(700 - b * 0.5);
      (ondas.children[0] as SVGPathElement).setAttribute('d', `M${xo} 322q6-4 12 0t12 0t12 0t12 0`);
      (ondas.children[1] as SVGPathElement).setAttribute('d', `M${xo} 336q6-4 12 0t12 0t12 0t12 0`);
      ver(fovea, d.edema > EDEMA_FOVEA);
      fovea.setAttribute('cx', String(f1(752 + b)));
      tira.setAttribute('d', tiraRitmo(d, 438, 322, 208));
      movTira.setAttribute('d', tiraRitmo(d, TR.x + 5, TR.y + 28, TR.w - 10));
      // Rótulos.
      const pulmon = d.liquido > 0 ? d.f.pll : '=';
      fPulmon.textContent = pulmon;
      fPulmonM.textContent = pulmon;
      estadoPulmon.textContent = d.liquido > 0 ? 'líquido en los alvéolos' : 'seco';
      fAuricula.textContent = d.f.pll;
      fAuriculaM.textContent = d.f.pll;
      // Y1 de la IC8c: en un reto sin corregir, sin «fibrila» (la aurícula dentada y la tira irregular se quedan).
      const oculta = !!ctx.causasOcultas;
      estadoAuricula.textContent = d.conFA ? (oculta ? 'no se contrae' : 'fibrila: no se contrae') : d.tensa ? 'tensa' : 'presión normal';
      estadoAuriculaM.textContent = d.conFA ? (oculta ? 'no se contrae' : 'fibrila') : d.tensa ? 'tensa' : 'normal';
      fTamano.textContent = d.f.precarga;
      fVaciado.textContent = d.f.fevi;
      fTamanoM.textContent = d.f.precarga;
      fVaciadoM.textContent = d.f.fevi;
      rotuloValvula.setAttribute('x', String(f1(vx + 20)));
      rotuloValvula.setAttribute('y', String(f1(vy + 18)));
      // Y1 de la IC8c: sin «estrecha» en un reto sin corregir (la válvula se sigue dibujando estrecha).
      rotuloValvula.textContent = (ctx.entradas.estenosisAortica ?? 0) >= RUEDA_ACTIVA && !oculta ? 'válvula aórtica estrecha' : 'válvula aórtica';
      fGasto.textContent = d.f.gc;
      fArterias.textContent = d.f.rvp;
      fPresion.textContent = d.f.pam;
      fVenas.textContent = d.f.pv;
      fTobillos.textContent = d.edema > EDEMA_VISIBLE ? d.f.vec : '=';
      fRitmo.textContent = d.f.fc;
      irregular.textContent = d.conFA ? ' · irregular' : '';
      fGastoM.textContent = d.f.gc;
      fArteriasM.textContent = d.f.rvp;
      fPresionM.textContent = d.f.pam;
      fVenasM.textContent = d.f.pv;
      fTobillosM.textContent = fTobillos.textContent;
      fRitmoM.textContent = d.f.fc;
      irregularM.textContent = irregular.textContent;
      ajustarCaja();
      svg.setAttribute('aria-label', d.descripcion);
      vista.resumen = `ventrículo ${d.f.precarga} · llenado ${d.f.pll} · gasto ${d.f.gc}`;
      // El latido solo se rehace si cambia su forma (nunca espera al motor).
      const clave = `${d.T}|${d.sSist}|${d.sPared}|${d.conFA}`;
      if (clave !== claveLatido) {
        claveLatido = clave;
        arrancar();
      }
    },
  };
  return vista;
}
