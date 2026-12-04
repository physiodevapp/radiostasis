import { h, idUnico, s } from '../dom';
import { MOVIL } from '../hoja';
import type { VistaCentral } from '../vista-central';
import {
  AI, ALVEOLOS, ARTERIA, cajaRotulo, calcularDibujo, CENTRO_VI, CREDITO, DISPOSICION, EDEMA_FOVEA, EDEMA_VISIBLE, f1, fasesLatido, FONDO, R_ALVEOLO,
  rotulosVista, tiraRitmo, transformVentriculo, VALVULA, VI, type DibujoCorazon, type Disposicion, type Fotograma,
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
 * para y con `prefers-reduced-motion` no arranca. Sin animación se leen los dos
 * contornos de la cavidad, la tira de ritmo, el contorno dentado de la
 * aurícula y todos los rótulos. El dibujo es el mismo en Retro y en Clásico.
 * Móvil y escritorio comparten el fondo y las coordenadas del corazón; la
 * circulación cambia de sitio (`DISPOSICION`). En el móvil no hay segunda franja
 * ni venas.
 */

const C = {
  pagina: '#1C1916', texto: '#EDE6D6', texto2: '#CFC6B6', acento: '#F2B544', corte: '#A8664F', corteClaro: '#C98C80',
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
  const defs = s('defs', {},
    s('radialGradient', { id: `${id}-pared`, cx: 0.4, cy: 0.35, r: 0.75 },
      s('stop', { offset: 0, 'stop-color': '#C47A62' }), s('stop', { offset: 1, 'stop-color': '#8E4A3C' })),
    s('linearGradient', { id: `${id}-chorro` },
      s('stop', { offset: 0, 'stop-color': C.acento, 'stop-opacity': 0.95 }), s('stop', { offset: 1, 'stop-color': C.acento, 'stop-opacity': 0.1 })),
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
      const nivel = s('rect', { 'clip-path': `url(#${recorteId})`, x: x - R_ALVEOLO, width: 2 * R_ALVEOLO, fill: C.agua });
      const superficie = s('line', { 'clip-path': `url(#${recorteId})`, x1: x - R_ALVEOLO, x2: x + R_ALVEOLO, stroke: C.aguaSup, 'stroke-width': 2 });
      const g = s('g', {},
        s('clipPath', { id: recorteId }, s('circle', { cx: x, cy: y, r: R_ALVEOLO - 0.8 })),
        s('circle', { cx: x, cy: y, r: R_ALVEOLO, fill: '#2A1F1E', opacity: 0.85 }),
        nivel,
        superficie,
        s('circle', { cx: x, cy: y, r: R_ALVEOLO, fill: 'none', stroke: '#B98A80', 'stroke-width': 1.6, opacity: 0.9 }),
      );
      return { g, nivel, superficie, y };
    }),
  );

  // --- Aurícula izquierda ---
  const contornoA = s('path', { 'stroke-linejoin': 'round' });
  const auricula = s('g', { class: 'cz-latido' }, contornoA);

  // --- Ventrículo izquierdo: crece hacia la punta desde la base (que no se mueve) ---
  const paredElipse = s('ellipse', { fill: url('pared'), stroke: '#D9A08F', 'stroke-width': 1.4 });
  const fibrosis = s('path', { fill: 'none', stroke: C.valva, 'stroke-width': 2.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  const pared = s('g', { class: 'cz-latido' }, paredElipse, fibrosis);
  const cavidadRelleno = s('ellipse', { fill: C.cavidad });
  const cavidad = s('g', { class: 'cz-latido' }, cavidadRelleno);
  const vaciado = s('ellipse', { fill: 'none', stroke: C.acento, 'stroke-width': 3, 'stroke-dasharray': '8 6' });
  const lleno = s('ellipse', { fill: 'none', stroke: C.texto, 'stroke-width': 2.4 });
  const normal = s('ellipse', { rx: VI.rx, ry: VI.ry, fill: 'none', stroke: C.texto, 'stroke-width': 1.6, 'stroke-dasharray': '3 7', opacity: 0.6 });
  const ventriculo = s('g', {}, pared, cavidad, vaciado, lleno, normal);

  // --- Mitral, válvula aórtica y chorro ---
  const mitral = s('path', { fill: 'none', stroke: C.valva, 'stroke-width': 3, 'stroke-linecap': 'round', opacity: 0.8 });
  const velos = s('path', { fill: 'none', stroke: C.valva, 'stroke-width': 8, 'stroke-linecap': 'round' });
  const grupoVelos = s('g', { transform: `rotate(${VALVULA.giro} ${VALVULA.cx} ${VALVULA.cy})` }, velos);
  const chorroForma = s('path', { fill: url('chorro') });
  const chorro = s('g', { class: 'cz-latido cz-chorro' }, chorroForma);
  // El chorro se dibuja a lo largo de +x y el grupo lo gira hacia arriba, por la aorta ascendente del fondo.
  const grupoChorro = s('g', { transform: `translate(${VALVULA.cx} ${VALVULA.cy}) rotate(${VALVULA.giro - 90}) translate(24 0)` }, chorro);

  // --- Circulación: yugular, arterias, venas (solo escritorio), tobillo y ritmo ---
  const yugularTubo = s('rect', { fill: '#231A1C', stroke: '#9C8A9A', 'stroke-width': 2 });
  const yugularColumna = s('rect', { fill: '#7E6A86' });
  const yugularNormal = s('line', { stroke: C.texto, 'stroke-width': 1.6, 'stroke-dasharray': '4 4', opacity: 0.7 });
  const arteriaNormal = s('circle', { fill: 'none', stroke: C.texto, 'stroke-width': 1.4, 'stroke-dasharray': '3 6', opacity: 0.5 });
  const arteriaPared = s('circle', { fill: 'none', stroke: C.corte });
  const arteriaLuz = s('circle', { fill: C.sangre });
  const venaPared = s('path', { fill: 'none', stroke: '#5A4A5A', 'stroke-linecap': 'round' });
  const venaLuz = s('path', { fill: 'none', stroke: '#7E6A86', 'stroke-linecap': 'round' });
  const venas = s('g', {}, venaPared, venaLuz);
  const pierna = s('path', { fill: '#3A2E28', stroke: '#B9A48E', 'stroke-width': 2.2, 'stroke-linejoin': 'round' });
  const ondas = s('path', { fill: 'none', stroke: C.edema, 'stroke-width': 2.2, 'stroke-linecap': 'round' });
  const fovea = s('ellipse', { rx: 5, ry: 7, fill: C.pagina, stroke: C.edema, 'stroke-width': 1.4 });
  const ritmoCaja = s('rect', { fill: '#141210', stroke: '#3A342E', 'stroke-width': 2, rx: 4 });
  const ritmoTira = s('path', { fill: 'none', stroke: C.ritmo, 'stroke-width': 2.4, 'stroke-linejoin': 'round' });
  const rotulos = s('g', { class: 'cz-rotulos' });

  const svg = s('svg', { viewBox: DISPOSICION.movil.viewBox, role: 'img', class: 'vista-corazon-svg' },
    defs,
    fondo,
    orillas,
    ...alveolos.map((a) => a.g),
    auricula,
    s('circle', { cx: AI.cx, cy: AI.cy, r: AI.r, fill: 'none', stroke: C.texto, 'stroke-width': 1.6, 'stroke-dasharray': '3 6', opacity: 0.55 }),
    ventriculo,
    mitral,
    grupoVelos,
    grupoChorro,
    yugularTubo,
    yugularColumna,
    yugularNormal,
    arteriaNormal,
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
  const credito = h('figcaption', { class: 'cz-credito' }, h('a', { href: FONDO.licencia, target: '_blank', rel: 'noopener' }, CREDITO));
  const cuerpo = h('div', { class: 'vasos-cuerpo' }, h('figure', { class: 'figura-corazon' }, svg, credito), ranuraAviso);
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
      // Temblor: un par de píxeles, rápido y lineal.
      animaciones.push(auricula.animate([
        { transform: 'translate(0, 0)' }, { transform: 'translate(1.2px, -1px)' }, { transform: 'translate(-1px, 1.2px)' },
        { transform: 'translate(1px, 1px)' }, { transform: 'translate(0, 0)' },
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
    // Arterias: corte de una arteria (luz = resistencia; pared = presión arterial).
    const ar = D.arterias;
    poner(arteriaNormal, { cx: ar.cx, cy: ar.cy, r: ARTERIA.luz + ARTERIA.pared });
    poner(arteriaPared, { cx: ar.cx, cy: ar.cy, r: f1(d.calibreArt + d.paredArteria / 2), 'stroke-width': d.paredArteria });
    poner(arteriaLuz, { cx: ar.cx, cy: ar.cy, r: d.calibreArt });
    // Venas (solo escritorio): el calibre, la venoconstricción del simpático.
    ver(venas, !!D.vena);
    poner(venaPared, { d: D.vena || 'M0 0', 'stroke-width': f1(d.luzVena + 6) });
    poner(venaLuz, { d: D.vena || 'M0 0', 'stroke-width': d.luzVena });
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
      contornoA.setAttribute('d', d.contornoA);
      poner(contornoA, { fill: d.tensa ? '#7A2A2A' : '#4E2324', stroke: d.tensa ? C.acento : C.corteClaro, 'stroke-width': d.bordeA });
      // Ventrículo.
      ventriculo.setAttribute('transform', transformVentriculo(d.centro));
      poner(paredElipse, { rx: f1(d.rx + d.g), ry: f1(d.ry + d.g) });
      fibrosis.setAttribute('d', d.fibrosis || 'M0 0');
      for (const el of [cavidadRelleno, lleno]) poner(el, { rx: d.rx, ry: d.ry });
      poner(vaciado, { rx: f1(d.rx * d.sSist), ry: f1(d.ry * d.sSist) });
      // Lo normal: el mismo eje, con su centro donde lo tendría el ventrículo normal.
      normal.setAttribute('cy', String(f1(CENTRO_VI * (VI.ry + VI.g) - d.centro)));
      // Mitral: de la aurícula a la base del ventrículo.
      mitral.setAttribute('d', `M${AI.cx - 14} ${f1(AI.cy + d.rA - 4)}Q${VI.base.x + 6} ${VI.base.y - 6} ${VI.base.x + 10} ${VI.base.y + 24}`);
      // Válvula aórtica (rueda de estenosis) y chorro (gasto).
      const { cx: vx, cy: vy } = VALVULA;
      // Las puntas de los velos dejan entre sí la apertura (el borde redondeado no la tapa).
      const ab = f1(d.apertura / 2 + d.grosorVelos / 2);
      velos.setAttribute('stroke-width', String(d.grosorVelos));
      velos.setAttribute('d',
        `M${vx - 50} ${vy + 12}Q${f1(vx - ab - 8)} ${vy + 6} ${f1(vx - ab)} ${vy - 26}` +
        `M${vx + 50} ${vy + 12}Q${f1(vx + ab + 8)} ${vy + 6} ${f1(vx + ab)} ${vy - 26}`);
      const ancho = f1(0.8 * d.apertura);
      chorroForma.setAttribute('d', `M0 ${f1(-ancho / 2)}L${d.chorro} -4V4L0 ${f1(ancho / 2)}Z`);
      pintarDisposicion();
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
