import { h, idUnico, s } from '../dom';
import { MOVIL } from '../hoja';
import type { VistaCentral } from '../vista-central';
import {
  ALVEOLOS, ARTERIA, cajaRotulo, calcularDibujo, caminoVelo, caminoVena, centroSistole, CREDITO, CREDITO_MOVIL, DISPOSICION, EDEMA_FOVEA, EDEMA_VISIBLE, f1,
  fasesLatido, FONDO, LEYENDA_MOVIL, ORIGEN_CONTRACCION, R_ALVEOLO, rotulosVista, tiraRitmo, transformVentriculo, VI,
  type DibujoCorazon, type Disposicion, type Fotograma,
} from './calculo';

/**
 * Vista «corazón» de la insuficiencia cardíaca, sobre el fondo anatómico
 * (rediseño gráfico, docs/rediseno/vista-rediseno.md; antes, la IC5 con el
 * diseño de la IC4). El fondo (`public/fondos/corazon.webp`, de Z-Anatomy) va
 * como `<image>` dentro del SVG y enseña lo que no cambia: las cuatro cámaras
 * en corte, la aorta, las cavas y los pulmones; el ventrículo izquierdo, la
 * aurícula izquierda y la válvula aórtica van «fantasma» en el fondo y los
 * dibuja la capa SVG, que enseña lo que cambia (tamaño, vaciado, pared,
 * aurícula, chorro, alvéolos, yugular, arterias, tobillo y ritmo). Ningún
 * contorno del render se calca en el código.
 *
 * El latido es de Web Animations y no espera al motor: el botón de pausa lo
 * para y con `prefers-reduced-motion` no arranca. Tiene fases (`fasesLatido`):
 * la aurícula se contrae antes que el ventrículo; en la sístole la base baja
 * hacia la punta, la pared engrosa y gira un poco, los velos aórticos se abren
 * y una onda recorre la aorta ascendente y el cayado (su largo es el gasto).
 * La aurícula es una cámara (pared y cavidad) apoyada en el anillo mitral, que sigue
 * al anillo en el latido; la mitral tiene dos valvas que se abren hacia el ventrículo
 * en el llenado (rama `corazon-camaras`). Los indicadores de alrededor (alvéolos,
 * yugular, arteria, tobillo y ritmo) son símbolos con el mismo sombreado y trazo.
 * La pared, la cavidad y la aurícula llevan degradados para que tengan volumen
 * y casen con el fondo sepia; sin filtros, para no cargar el móvil. Sin animación se leen los dos
 * contornos de la cavidad, la tira de ritmo, el contorno dentado de la
 * aurícula y todos los rótulos. El dibujo es el mismo en Retro y en Clásico.
 * Móvil y escritorio comparten el fondo y las coordenadas del corazón; la
 * circulación cambia de sitio (`DISPOSICION`). En el móvil no hay segunda franja
 * ni venas.
 */

const C = {
  pagina: '#1C1916', borde: '#D9A08F', texto: '#EDE6D6', texto2: '#CFC6B6', acento: '#F2B544', corte: '#A8664F', corteClaro: '#C98C80',
  cavidad: '#2E1716', sangre: '#5A1A1C', agua: '#5B7D96', aguaSup: '#B9D3E0', valva: '#E8DCC4', ritmo: '#9FD3A8', edema: '#8FA9BD',
};

export interface OpcionesVistaCorazon {
  comoLeer: string;
  nota: { titular: string; texto: string };
  alLeer?: () => boolean;
}

export function crearVistaCorazon(op: OpcionesVistaCorazon): VistaCentral {
  const id = idUnico('cz');
  const url = (n: string) => `url(#${id}-${n})`;
  // La raíz aórtica se funde con la aorta del fondo: sus rellenos llevan un degradado por su eje, de opaco a
  // transparente en la entrada de la aorta (sin máscara: con el latido animado, Chrome la descoloca).
  const fundido = (nombre: string, color: string) => s('linearGradient', { id: `${id}-${nombre}`, gradientUnits: 'userSpaceOnUse' },
    s('stop', { offset: 0, 'stop-color': color }), s('stop', { offset: 1, 'stop-color': color, 'stop-opacity': 0 }));
  const raizFin = [fundido('raizBorde', C.borde), fundido('raizPared', '#A85C46'), fundido('raizLuz', C.cavidad)];
  // La vena de la pierna se funde igual con la cava inferior del fondo.
  const venaFin = [fundido('venaBorde', '#9C8A9A'), fundido('venaPared', '#4E3F4E'), fundido('venaLuz', '#7E6A86'), fundido('venaBrillo', '#BBA3CB')];
  const defs = s('defs', {},
    ...raizFin,
    ...venaFin,
    // Volumen sin filtros: la luz llega de arriba a la izquierda (en el eje del ventrículo, hacia la base) y el borde se oscurece.
    s('radialGradient', { id: `${id}-pared`, cx: 0.44, cy: 0.3, r: 0.8, fx: 0.4, fy: 0.16 },
      s('stop', { offset: 0, 'stop-color': '#E3A089' }), s('stop', { offset: 0.45, 'stop-color': '#B86A52' }),
      s('stop', { offset: 0.8, 'stop-color': '#8A4436' }), s('stop', { offset: 1, 'stop-color': '#5E2A22' })),
    s('radialGradient', { id: `${id}-cavidad`, cx: 0.5, cy: 0.42, r: 0.62 },
      s('stop', { offset: 0, 'stop-color': '#4E2321' }), s('stop', { offset: 0.7, 'stop-color': C.cavidad }), s('stop', { offset: 1, 'stop-color': '#160A0A' })),
    s('radialGradient', { id: `${id}-auNormal`, cx: 0.42, cy: 0.38, r: 0.7 },
      s('stop', { offset: 0, 'stop-color': '#6E3431' }), s('stop', { offset: 1, 'stop-color': '#3A1A1B' })),
    s('radialGradient', { id: `${id}-auTensa`, cx: 0.42, cy: 0.38, r: 0.7 },
      s('stop', { offset: 0, 'stop-color': '#9E3E37' }), s('stop', { offset: 1, 'stop-color': '#5A1C1E' })),
    // Indicadores de alrededor (rama corazon-camaras): el mismo sombreado suave, sin realismo.
    s('radialGradient', { id: `${id}-alveolo`, cx: 0.4, cy: 0.34, r: 0.7 },
      s('stop', { offset: 0, 'stop-color': '#5A3A36' }), s('stop', { offset: 1, 'stop-color': '#241A19' })),
    s('linearGradient', { id: `${id}-agua`, x1: 0, y1: 0, x2: 0, y2: 1 },
      s('stop', { offset: 0, 'stop-color': '#6E93AB' }), s('stop', { offset: 1, 'stop-color': '#3F5C72' })),
    s('linearGradient', { id: `${id}-tubo` },
      s('stop', { offset: 0, 'stop-color': '#1A1416' }), s('stop', { offset: 0.45, 'stop-color': '#3A2D33' }), s('stop', { offset: 1, 'stop-color': '#1A1416' })),
    s('linearGradient', { id: `${id}-yugular` },
      s('stop', { offset: 0, 'stop-color': '#7E6690' }), s('stop', { offset: 0.4, 'stop-color': '#BBA3CB' }), s('stop', { offset: 1, 'stop-color': '#76608A' })),
    s('radialGradient', { id: `${id}-luz`, cx: 0.42, cy: 0.38, r: 0.66 },
      s('stop', { offset: 0, 'stop-color': '#7A2A2A' }), s('stop', { offset: 1, 'stop-color': '#3E1213' })),
    s('linearGradient', { id: `${id}-pierna`, x1: 0, y1: 0, x2: 1, y2: 0 },
      s('stop', { offset: 0, 'stop-color': '#2E241F' }), s('stop', { offset: 0.35, 'stop-color': '#54433A' }), s('stop', { offset: 1, 'stop-color': '#2A211C' })),
    s('linearGradient', { id: `${id}-pantalla`, x1: 0, y1: 0, x2: 0, y2: 1 },
      s('stop', { offset: 0, 'stop-color': '#1E1B18' }), s('stop', { offset: 1, 'stop-color': '#100E0C' })),
    s('linearGradient', { id: `${id}-orillaI` },
      s('stop', { offset: 0, 'stop-color': C.pagina }), s('stop', { offset: 1, 'stop-color': C.pagina, 'stop-opacity': 0 })),
    s('linearGradient', { id: `${id}-orillaD`, x1: 1, x2: 0 },
      s('stop', { offset: 0, 'stop-color': C.pagina }), s('stop', { offset: 1, 'stop-color': C.pagina, 'stop-opacity': 0 })),
  );

  // --- Fondo: la imagen, un oscurecido del 18 % y, en el escritorio, orillas que la funden con la página ---
  const fondo = s('g', {},
    s('rect', { x: -400, y: 0, width: FONDO.w + 800, height: FONDO.h, fill: C.pagina }),
    s('image', { href: FONDO.href, x: 0, y: 0, width: FONDO.w, height: FONDO.h, preserveAspectRatio: 'none' }),
    s('rect', { x: 0, y: 0, width: FONDO.w, height: FONDO.h, fill: C.pagina, opacity: 0.18 }),
  );
  const orillas = s('g', {},
    s('rect', { x: 0, y: 0, width: 70, height: FONDO.h, fill: url('orillaI') }),
    s('rect', { x: FONDO.w - 70, y: 0, width: 70, height: FONDO.h, fill: url('orillaD') }),
  );

  // --- Pulmones: alvéolos que se mojan desde el corte del perfil (los dos racimos, sobre los pulmones del fondo) ---
  const alveolos = DISPOSICION.movil.pulmones.flatMap((p, ip) =>
    ALVEOLOS.map(([dx, dy], i) => {
      const x = p.cx + dx;
      const y = p.cy + dy;
      const recorteId = `${id}-al${ip}-${i}`;
      const nivel = s('rect', { 'clip-path': `url(#${recorteId})`, x: x - R_ALVEOLO, width: 2 * R_ALVEOLO, fill: url('agua') });
      const superficie = s('line', { 'clip-path': `url(#${recorteId})`, x1: x - R_ALVEOLO, x2: x + R_ALVEOLO, stroke: C.aguaSup, 'stroke-width': 2 });
      const g = s('g', {},
        s('clipPath', { id: recorteId }, s('circle', { cx: x, cy: y, r: R_ALVEOLO - 0.8 })),
        s('circle', { cx: x, cy: y, r: R_ALVEOLO, fill: url('alveolo'), opacity: 0.92 }),
        nivel,
        superficie,
        s('circle', { cx: x, cy: y, r: R_ALVEOLO, fill: 'none', stroke: C.borde, 'stroke-width': 1.6, opacity: 0.9 }),
        // Brillo de arriba a la izquierda, como la pared del ventrículo.
        s('path', { d: `M${f1(x - 0.65 * R_ALVEOLO)} ${f1(y - 0.24 * R_ALVEOLO)}A${f1(0.7 * R_ALVEOLO)} ${f1(0.7 * R_ALVEOLO)} 0 0 1 ${f1(x - 0.18 * R_ALVEOLO)} ${f1(y - 0.7 * R_ALVEOLO)}`, fill: 'none', stroke: '#F0C2B2', 'stroke-width': 1.4, 'stroke-linecap': 'round', opacity: 0.35 }),
      );
      return { g, nivel, superficie, y };
    }),
  );

  // --- Aurícula izquierda: una cámara con su pared y su cavidad, apoyada en el anillo mitral ---
  // Sigue al anillo en el latido (`fasesLatido`): el grupo de fuera la lleva al origen de la contracción (O),
  // el del medio se anima con `cz-local` (giro y escalas en coordenadas del fondo) y el de dentro tiembla con la fibrilación.
  const contornoA = s('path', { fill: url('pared'), 'stroke-linejoin': 'round', 'vector-effect': 'non-scaling-stroke' });
  const interiorA = s('path', { 'stroke-linejoin': 'round' });
  const auricula = s('g', { class: 'cz-latido' }, contornoA, interiorA);
  // La punteada de lo normal va en el mismo grupo animado: una aurícula normal coincide con ella en todo el latido (A4 de la revisión de los textos).
  const normalA = s('path', { fill: 'none', stroke: C.texto, 'stroke-width': 1.6, 'stroke-dasharray': '3 6', opacity: 0.55 });
  const auriculaDeshacer = s('g', {}, auricula, normalA);
  const auriculaLatido = s('g', { class: 'cz-local' }, auriculaDeshacer);
  const auriculaO = s('g', {}, auriculaLatido);

  // --- Ventrículo izquierdo: crece hacia la punta desde la base (que no se mueve) ---
  const paredElipse = s('ellipse', { fill: url('pared'), stroke: '#D9A08F', 'stroke-width': 1.4 });
  const fibrosis = s('path', { fill: 'none', stroke: C.valva, 'stroke-width': 2.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  // La boca de la mitral abre la pared (del color de la cavidad), entre la aurícula y el ventrículo.
  const boca = s('path', { fill: url('cavidad') });
  const bocaAortica = s('path', { fill: url('cavidad') });
  const pared = s('g', { class: 'cz-latido' }, paredElipse, fibrosis, boca, bocaAortica);
  const cavidadRelleno = s('ellipse', { fill: url('cavidad') });
  const cavidad = s('g', { class: 'cz-latido' }, cavidadRelleno);
  const vaciado = s('ellipse', { fill: 'none', stroke: C.acento, 'stroke-width': 3, 'stroke-dasharray': '8 6' });
  const lleno = s('ellipse', { fill: 'none', stroke: C.texto, 'stroke-width': 2.4 });
  const normal = s('ellipse', { rx: VI.rx, ry: VI.ry, fill: 'none', stroke: C.texto, 'stroke-width': 1.6, 'stroke-dasharray': '3 7', opacity: 0.6 });
  const ventriculo = s('g', {}, pared, cavidad, vaciado, lleno, normal);

  // --- Mitral, válvula aórtica y onda del gasto ---
  // Mitral: dos valvas que giran sobre su bisagra (el anillo), dentro de un grupo que se mueve como la pared.
  const valvas = [0, 1].map(() => {
    const hoja = s('path', { fill: C.valva, stroke: '#9C7F6A', 'stroke-width': 1, 'stroke-linejoin': 'round' });
    const giro = s('g', { class: 'cz-local' }, hoja);
    const bisagra = s('g', {}, giro);
    const nudo = s('circle', { r: 4.2, fill: '#CDB79C', stroke: '#9C7F6A', 'stroke-width': 1 });
    return { hoja, giro, bisagra, nudo };
  });
  const mitralDeshacer = s('g', {}, ...valvas.map((v) => v.bisagra), ...valvas.map((v) => v.nudo));
  const mitralLatido = s('g', { class: 'cz-local' }, mitralDeshacer);
  const mitralOrigen = s('g', {}, mitralLatido);
  const mitral = s('g', {}, mitralOrigen);
  // Válvula aórtica (rama corazon-conexiones): en la base, vecina de la mitral, en el mismo marco que se mueve como la pared.
  // Cada velo gira sobre su bisagra (la esquina de abajo de su caja): abierto en reposo, cerrado en diástole al latir.
  const veloI = s('path', { fill: 'none', stroke: C.valva, 'stroke-linecap': 'round', class: 'cz-velo', style: 'transform-origin: 0% 100%' });
  const veloD = s('path', { fill: 'none', stroke: C.valva, 'stroke-linecap': 'round', class: 'cz-velo', style: 'transform-origin: 100% 100%' });
  const grupoVelos = s('g', {}, veloI, veloD);
  const aorticaDeshacer = s('g', {}, grupoVelos);
  const aorticaLatido = s('g', { class: 'cz-local' }, aorticaDeshacer);
  const aorticaOrigen = s('g', {}, aorticaLatido);
  const aortica = s('g', {}, aorticaOrigen);
  // Raíz aórtica: un tramo corto de vaso de la válvula a la aorta ascendente del fondo; sigue a la válvula en el latido.
  // Va detrás del ventrículo: sale de la boca de la válvula en la pared.
  const raizBorde = s('path', { fill: url('raizBorde'), opacity: 0.9 });
  const raizPared = s('path', { fill: url('raizPared') });
  const raizLuz = s('path', { fill: url('raizLuz') });
  const raizAorta = s('g', { class: 'cz-local' }, raizBorde, raizPared, raizLuz);
  // La onda: un trazo de largo = gasto que sale de la válvula y recorre la raíz, la aorta ascendente y el cayado en cada sístole.
  // En pausa (o sin animaciones) se queda junto a la válvula y se lee igual: su largo es el gasto.
  // Tres trazos con el mismo desplazamiento (lo hereda del grupo): cola tenue, cuerpo y cabeza brillante.
  const ondaHalo = s('path', { fill: 'none', stroke: C.acento, 'stroke-linecap': 'round', opacity: 0.28 });
  const ondaCuerpo = s('path', { fill: 'none', stroke: C.acento, 'stroke-linecap': 'round', opacity: 0.7 });
  const ondaCabeza = s('path', { fill: 'none', stroke: '#FFE2A6', 'stroke-linecap': 'round' });
  const ondaIntensidad = s('g', {}, ondaHalo, ondaCuerpo, ondaCabeza);
  const onda = s('g', { class: 'cz-onda' }, ondaIntensidad);

  // --- Circulación: yugular, arterias, venas (solo escritorio), tobillo y ritmo ---
  const yugularTubo = s('rect', { fill: url('tubo'), stroke: '#9C8A9A', 'stroke-width': 1.6, rx: 6 });
  // B3: el relleno, más claro que en la IC5 para que se lea sobre el fondo oscuro en el móvil.
  const yugularColumna = s('rect', { fill: url('yugular'), rx: 3 });
  const yugularNormal = s('line', { stroke: C.texto, 'stroke-width': 2, 'stroke-dasharray': '4 4', opacity: 0.9 });
  const arteriaNormal = s('circle', { fill: 'none', stroke: C.texto, 'stroke-width': 1.4, 'stroke-dasharray': '3 6', opacity: 0.5 });
  // R3: la pared del corte es fija; la presión arterial, un halo ámbar por fuera.
  const arteriaHalo = s('circle', { fill: 'none', stroke: C.acento, opacity: 0.7 });
  // La pared, rellena con el degradado de la del ventrículo y su mismo borde; la luz, con el de la cavidad.
  const arteriaPared = s('circle', { fill: url('pared'), stroke: C.borde, 'stroke-width': 1.4 });
  const arteriaLuz = s('circle', { fill: url('luz') });
  // La vena: sale de dentro de la pierna (que va encima) y entra de lado en la cava del fondo, fundiéndose con ella.
  // Borde, pared, luz (su calibre es la venoconstricción) y un brillo, como la yugular.
  const venaBorde = s('path', { fill: 'none', stroke: url('venaBorde'), 'stroke-linecap': 'butt' });
  const venaPared = s('path', { fill: 'none', stroke: url('venaPared'), 'stroke-linecap': 'butt' });
  const venaLuz = s('path', { fill: 'none', stroke: url('venaLuz'), 'stroke-linecap': 'butt' });
  const venaBrillo = s('path', { fill: 'none', stroke: url('venaBrillo'), 'stroke-width': 1.6, 'stroke-linecap': 'butt', opacity: 0.5 });
  const venas = s('g', {}, venaBorde, venaPared, venaLuz, venaBrillo);
  const pierna = s('path', { fill: url('pierna'), stroke: '#B9A48E', 'stroke-width': 1.6, 'stroke-linejoin': 'round' });
  const ondas = s('path', { fill: 'none', stroke: C.edema, 'stroke-width': 2.2, 'stroke-linecap': 'round' });
  const fovea = s('ellipse', { rx: 5, ry: 7, fill: C.pagina, stroke: C.edema, 'stroke-width': 1.4 });
  const ritmoCaja = s('rect', { fill: url('pantalla'), stroke: '#4A4038', 'stroke-width': 1.6, rx: 6 });
  const ritmoTira = s('path', { fill: 'none', stroke: C.ritmo, 'stroke-width': 2.4, 'stroke-linejoin': 'round' });
  const rotulos = s('g', { class: 'cz-rotulos' });

  const svg = s('svg', { viewBox: DISPOSICION.movil.viewBox, role: 'img', class: 'vista-corazon-svg' },
    defs,
    fondo,
    orillas,
    ...alveolos.map((a) => a.g),
    auriculaO,
    raizAorta,
    ventriculo,
    mitral,
    onda,
    aortica,
    yugularTubo,
    yugularColumna,
    yugularNormal,
    arteriaNormal,
    arteriaHalo,
    arteriaPared,
    arteriaLuz,
    venas,
    pierna,
    ondas,
    fovea,
    ritmoCaja,
    ritmoTira,
    rotulos,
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
  // Crédito del fondo (CC BY-SA): fuera del SVG, para que crezca con la letra del navegador.
  // R16: el crédito dice que la licencia es del fondo; en el móvil, la forma corta.
  const credito = h('figcaption', { class: 'cz-credito' }, h('a', { href: FONDO.licencia, target: '_blank', rel: 'noopener' },
    h('span', { class: 'cz-credito-largo' }, CREDITO), h('span', { class: 'cz-credito-corto' }, CREDITO_MOVIL)));
  // R15: leyenda corta bajo el dibujo, solo en el móvil (en el escritorio, «Cómo leerla» está a mano).
  const leyenda = h('p', { class: 'cz-leyenda' }, LEYENDA_MOVIL);
  const cuerpo = h('div', { class: 'vasos-cuerpo' }, h('figure', { class: 'figura-corazon' }, svg, leyenda, credito), ranuraAviso);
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
  let ocultas = false;
  // Cada tramo entre dos fotogramas con su curva (la del conjunto, lineal: el ciclo tiene seis latidos).
  const animar = (el: Element, fotogramas: Fotograma[], duracion: number, curva = 'ease-in-out') => {
    if (fotogramas.length < 2 || typeof (el as Element & { animate?: unknown }).animate !== 'function') return;
    const k = fotogramas.map((x) => ({ easing: curva, ...x }));
    animaciones.push(el.animate(k as Keyframe[], { duration: duracion, iterations: Infinity, easing: 'linear' }));
  };
  const espejo = (l: Fotograma[]) => l.map((x) => ({ ...x, transform: x.transform?.replace(/rotate\((-?)/, (_m, signo: string) => `rotate(${signo ? '' : '-'}`) }));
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
    animar(mitralLatido, f.pared, f.duracion);
    animar(auriculaLatido, f.auricula, f.duracion);
    valvas.forEach((v, i) => animar(v.giro, f.valvas[i], f.duracion));
    animar(aorticaLatido, f.pared, f.duracion);
    animar(raizAorta, f.raiz, f.duracion);
    animar(veloI, f.velo, f.duracion);
    animar(veloD, espejo(f.velo), f.duracion);
    animar(onda, f.onda, f.duracion, 'cubic-bezier(0.3, 0.5, 0.5, 1)');
    if (ultimo.conFA && typeof auricula.animate === 'function')
      // Temblor: un par de píxeles, rápido y lineal.
      animaciones.push(auricula.animate([
        { transform: 'translate(0, 0)' }, { transform: 'translate(1.2px, -1px)' }, { transform: 'translate(-1px, 1.2px)' },
        { transform: 'translate(1px, 1px)' }, { transform: 'translate(0, 0)' },
      ], { duration: 170, iterations: Infinity, easing: 'linear' }));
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

  const ver = (el: Element, si: boolean) => el.setAttribute('display', si ? 'inline' : 'none');
  const poner = (el: Element, atributos: Record<string, string | number>) => {
    for (const [k, valor] of Object.entries(atributos)) el.setAttribute(k, String(valor));
  };

  /** Lo que depende de la disposición: viewBox, orillas, circulación y rótulos. */
  function pintarDisposicion() {
    const dis: Disposicion = MOVIL.matches ? 'movil' : 'escritorio';
    const D = DISPOSICION[dis];
    svg.setAttribute('viewBox', D.viewBox);
    raiz.classList.toggle('cz-movil', dis === 'movil');
    ver(orillas, dis === 'escritorio');
    const d = ultimo;
    if (!d) return;
    // Yugular: columna que sube desde la cava superior del fondo; la raya, lo normal.
    const yg = D.yugular;
    poner(yugularTubo, { x: yg.x, y: yg.y, width: yg.w, height: yg.h });
    poner(yugularColumna, { x: yg.x + 3, y: f1(yg.y + yg.h - d.yugular), width: yg.w - 6, height: d.yugular });
    poner(yugularNormal, { x1: yg.x - 8, x2: yg.x + yg.w + 8, y1: f1(yg.y + yg.h * 0.63), y2: f1(yg.y + yg.h * 0.63) });
    // Arterias: corte de una arteria (luz = resistencia; halo ámbar = presión arterial, R3).
    const ar = D.arterias;
    poner(arteriaNormal, { cx: ar.cx, cy: ar.cy, r: ARTERIA.luz + ARTERIA.pared });
    poner(arteriaPared, { cx: ar.cx, cy: ar.cy, r: f1(d.calibreArt + ARTERIA.pared) });
    ver(arteriaHalo, d.haloPresion > 0.5);
    poner(arteriaHalo, { cx: ar.cx, cy: ar.cy, r: f1(d.calibreArt + ARTERIA.pared + d.haloPresion / 2), 'stroke-width': Math.max(0.5, d.haloPresion) });
    poner(arteriaLuz, { cx: ar.cx, cy: ar.cy, r: d.calibreArt });
    // Venas (solo escritorio): el calibre, la venoconstricción del simpático.
    ver(venas, !!D.vena);
    if (D.vena) {
      const v = caminoVena(D.tobillo);
      poner(venaBorde, { d: v.d, 'stroke-width': f1(d.luzVena + 9) });
      poner(venaPared, { d: v.d, 'stroke-width': f1(d.luzVena + 6) });
      poner(venaLuz, { d: v.d, 'stroke-width': d.luzVena });
      venaBrillo.setAttribute('d', v.d);
      const [a, b] = v.fundido;
      for (const gr of venaFin) poner(gr, { x1: a.x, y1: a.y, x2: b.x, y2: b.y });
    }
    // Tobillo: se ensancha con el edema; ondas y fóvea.
    const { x: X, y: Y } = D.tobillo;
    const e = f1(14 * d.edema);
    pierna.setAttribute('d',
      `M${X + 30} ${Y}C${f1(X + 28 - e)} ${Y + 50} ${f1(X + 24 - e)} ${Y + 84} ${f1(X + 26 - e)} ${Y + 104}` +
      `C${f1(X + 22 - e)} ${Y + 120} ${X + 10} ${Y + 128} ${X + 14} ${Y + 140}H${X + 108}` +
      `C${X + 108} ${Y + 126} ${X + 84} ${Y + 124} ${f1(X + 70 + e)} ${Y + 112}` +
      `C${f1(X + 66 + e)} ${Y + 92} ${f1(X + 64 + e)} ${Y + 60} ${X + 66} ${Y}`);
    ver(ondas, d.edema > EDEMA_VISIBLE);
    ondas.setAttribute('d', [0, 1, 2].map((w) => `M${f1(X + 30 - e)} ${Y + 86 + w * 9}q8 -5 16 0t16 0t16 0`).join(''));
    ondas.setAttribute('opacity', String(f1(0.4 + 0.6 * d.edema)));
    ver(fovea, d.edema > EDEMA_FOVEA);
    poner(fovea, { cx: X + 48, cy: Y + 116 });
    // Ritmo: tira estática (se lee en pausa).
    const ri = D.ritmo;
    poner(ritmoCaja, { x: ri.x, y: ri.y, width: ri.w, height: ri.h });
    ritmoTira.setAttribute('d', tiraRitmo(d, ri.x + 8, f1(ri.y + ri.h * 0.66), ri.w - 16, 1.5));
    // Rótulos: nombre y flecha, y el estado; placa del color de la página.
    rotulos.replaceChildren(...rotulosVista(d, dis, ocultas).flatMap((r) => {
      const c = cajaRotulo(r);
      return [
        s('rect', { x: c.x, y: c.y, width: c.w, height: c.h, rx: c.rx, fill: C.pagina, opacity: 0.72 }),
        s('text', { x: r.x, y: r.y, 'font-size': r.tam, 'text-anchor': r.ancla, class: `cz-rotulo cz-${r.tono}`, 'data-rotulo': r.id }, r.texto),
      ];
    }));
  }
  MOVIL.addEventListener('change', pintarDisposicion);
  pintarDisposicion();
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
      // Y1 de la IC8c: en un reto sin corregir, ni «fibrila» ni «válvula estrecha» (la forma no cambia).
      ocultas = !!ctx.causasOcultas;
      const d = calcularDibujo(valores, ctx.entradas, ctx.escala, ocultas);
      ultimo = d;
      // Pulmones.
      for (const a of alveolos) {
        const alto = f1(2 * R_ALVEOLO * d.liquido);
        const arriba = f1(a.y + R_ALVEOLO - alto);
        ver(a.nivel, alto > 0);
        ver(a.superficie, alto > 0 && d.liquido < 0.98);
        poner(a.nivel, { y: arriba, height: alto });
        poner(a.superficie, { y1: arriba, y2: arriba });
      }
      // Aurícula.
      const cam = d.camaras;
      contornoA.setAttribute('d', d.contornoA);
      poner(contornoA, { stroke: d.tensa ? C.acento : C.corteClaro, 'stroke-width': d.bordeA });
      poner(interiorA, { d: d.interiorA, fill: url(d.tensa ? 'auTensa' : 'auNormal') });
      normalA.setAttribute('d', d.normalA);
      auriculaO.setAttribute('transform', `translate(${cam.O.x} ${cam.O.y})`);
      auriculaDeshacer.setAttribute('transform', `translate(${-cam.O.x} ${-cam.O.y})`);
      // Ventrículo.
      ventriculo.setAttribute('transform', transformVentriculo(d.centro));
      poner(paredElipse, { rx: f1(d.rx + d.g), ry: f1(d.ry + d.g) });
      fibrosis.setAttribute('d', d.fibrosis || 'M0 0');
      boca.setAttribute('d', cam.boca);
      for (const el of [cavidadRelleno, lleno]) poner(el, { rx: d.rx, ry: d.ry });
      // Hasta dónde se vacía: la cavidad en sístole, contraída hacia la punta (la base baja).
      poner(vaciado, { rx: f1(d.rx * d.sSist), ry: f1(d.ry * d.sSist), cy: centroSistole(d) });
      // R1: lo normal, concéntrico con la cavidad.
      normal.setAttribute('cy', '0');
      // La cavidad y la pared se contraen sobre el mismo punto del eje (ORIGEN_CONTRACCION · ry hacia la punta).
      const origen = ORIGEN_CONTRACCION * d.ry;
      cavidad.style.transformOrigin = `50% ${f1(((origen + d.ry) / (2 * d.ry)) * 100)}%`;
      pared.style.transformOrigin = `50% ${f1(((origen + d.ry + d.g) / (2 * (d.ry + d.g))) * 100)}%`;
      // Mitral: en el marco del ventrículo, movida como la pared (origen de la contracción) y cada valva sobre su bisagra.
      mitral.setAttribute('transform', transformVentriculo(d.centro));
      mitralOrigen.setAttribute('transform', `translate(0 ${cam.origenLocal})`);
      mitralDeshacer.setAttribute('transform', `translate(0 ${-cam.origenLocal})`);
      cam.valvas.forEach((vv, i) => {
        valvas[i].bisagra.setAttribute('transform', `translate(${vv.bisagra.x} ${vv.bisagra.y})`);
        poner(valvas[i].hoja, { d: vv.d, transform: `rotate(${vv.angulo})` });
        poner(valvas[i].nudo, { cx: vv.bisagra.x, cy: vv.bisagra.y });
      });
      // Válvula aórtica (rueda de estenosis), en la base: las puntas de los velos abiertos dejan entre sí la apertura.
      const ao = cam.aortica;
      aortica.setAttribute('transform', transformVentriculo(d.centro));
      aorticaOrigen.setAttribute('transform', `translate(0 ${cam.origenLocal})`);
      aorticaDeshacer.setAttribute('transform', `translate(0 ${-cam.origenLocal})`);
      grupoVelos.setAttribute('transform', `translate(${ao.centro.x} ${ao.centro.y}) rotate(${ao.giro})`);
      for (const v of [veloI, veloD]) v.setAttribute('stroke-width', String(d.grosorVelos));
      veloI.setAttribute('d', caminoVelo(d.apertura, d.grosorVelos, -1));
      veloD.setAttribute('d', caminoVelo(d.apertura, d.grosorVelos, 1));
      raizBorde.setAttribute('d', d.aorta.raiz.borde);
      raizPared.setAttribute('d', d.aorta.raiz.pared);
      raizLuz.setAttribute('d', d.aorta.raiz.luz);
      bocaAortica.setAttribute('d', ao.boca);
      const [f0, f9] = d.aorta.fundido;
      for (const gr of raizFin) poner(gr, { x1: f0.x, y1: f0.y, x2: f9.x, y2: f9.y });
      // Onda del gasto: largo = gasto; ancho = lo que abre la válvula; quieta, con la cola en la válvula.
      const L = d.chorro;
      const hueco = d.aorta.largo + L + 40;
      for (const el of [ondaHalo, ondaCuerpo, ondaCabeza]) el.setAttribute('d', d.aorta.camino);
      onda.setAttribute('stroke-dashoffset', String(f1(-d.aorta.previo - d.anchoOnda / 2)));
      poner(ondaHalo, { 'stroke-dasharray': `${L} ${hueco}`, 'stroke-width': f1(d.anchoOnda + 12) });
      poner(ondaCuerpo, { 'stroke-dasharray': `0 ${f1(0.3 * L)} ${f1(0.7 * L)} ${hueco}`, 'stroke-width': d.anchoOnda });
      poner(ondaCabeza, { 'stroke-dasharray': `0 ${f1(0.72 * L)} ${f1(0.28 * L)} ${hueco}`, 'stroke-width': f1(Math.max(3, 0.55 * d.anchoOnda)) });
      ondaIntensidad.setAttribute('opacity', String(d.intensidadOnda));
      pintarDisposicion();
      svg.setAttribute('aria-label', d.descripcion);
      vista.resumen = `ventrículo ${d.f.precarga} · llenado ${d.f.pll} · gasto ${d.f.gc}`;
      // El latido solo se rehace si cambia su forma (nunca espera al motor).
      const clave = `${d.T}|${d.sSist}|${d.sPared}|${d.conFA}|${d.chorro}|${d.cierreVelos}|${d.ry}|${d.rx}|${d.g}|${d.rA}|${d.aorta.largo}`;
      if (clave !== claveLatido) {
        claveLatido = clave;
        arrancar();
      }
    },
  };
  return vista;
}
