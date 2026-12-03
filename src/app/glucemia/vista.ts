import type { Escala, Momento } from '../../motor/tipos';
import type { FormaLeyenda } from '../../temas/tema';
import { h, idUnico, s } from '../dom';
import { MOVIL } from '../hoja';
import type { VistaCentral } from '../vista-central';
import {
  cajaInyeccion, calcularDibujo, COL, DISPOSICION, f1, HEMATIES, PIEZA, PIEZAS, PUERTO, ranurasTronco, repartoTronco, SITIO,
  type DibujoGlucemia, type Disposicion, type IdPieza,
} from './calculo';
import { aLoLargo, cruz, hex, tri, piezaGrasa, piezaHigado, piezaIntestino, piezaMusculo, piezaPancreas, piezaRinon, reloj, rombo, type Flujo, type Ids, type Pieza } from './piezas';

/**
 * Vista «el combustible» de la glucemia (fase G5, diseño de la G4:
 * docs/glucemia/vista-g4.md y prototipo/Glucemia.html). La sangre baja por un
 * tronco en el centro y seis piezas se enchufan a ella: hígado, grasa y músculo
 * a la izquierda; páncreas, intestino y riñón con la suprarrenal a la derecha.
 *
 * El SVG se crea una vez: `poner` solo cambia atributos. El móvil (≤ 720 px)
 * cambia el viewBox (400 × 562 frente a 800 × 424), la posición de las piezas
 * y de los rótulos (encima de cada pieza, más grandes) y enseña el dibujo
 * entero. Los caudales y el engranaje se mueven con Web Animations: la pausa
 * los cancela y con `prefers-reduced-motion` no arrancan. Sin animación se lee
 * todo (grosores, recuentos, rayados, relojes y rótulos).
 */

export interface OpcionesVistaGlucemia {
  comoLeer: string;
  nota: { titular: string; texto: string };
  notasEscala: Partial<Record<Escala, string>>;
  /** Fase G7c: nota bajo el dibujo en la sesión («Antes» con algo encima, «Durante», «Al terminar»). */
  notasSesion?: Partial<Record<Momento, string>>;
  leyenda: { forma: FormaLeyenda; texto: string }[];
  /** Fase G8b (T1): línea de la leyenda en un reto sin corregir («el dibujo no enseña las causas»). */
  leyendaReto?: string;
  alLeer?: () => boolean;
}

const ver = (el: Element, si: boolean) => el.setAttribute('display', si ? 'inline' : 'none');

/** Pone un rótulo con sus flechas en la letra monoespaciada. */
function ponerTexto(el: SVGTextElement, texto: string) {
  el.replaceChildren(...texto.split(/(↑↑|↓↓|↑|↓|=)/).filter(Boolean).map((t) => (/^(↑↑|↓↓|↑|↓|=)$/.test(t) ? s('tspan', { class: 'gl-fl' }, t) : t)));
}

/** Muestra de la leyenda: la forma de cada cosa que circula (en HTML, junto al texto). */
function muestra(forma: FormaLeyenda): SVGSVGElement {
  const formas: Record<FormaLeyenda, () => SVGElement> = {
    glucosa: () => s('circle', { cx: 8, cy: 8, r: 4.5, fill: COL.glucosa }),
    cetonas: () => s('path', { d: rombo(8, 8, 6), fill: COL.cetona }),
    insulina: () => s('path', { d: 'M13 8L10.5 12.3L5.5 12.3L3 8L5.5 3.7L10.5 3.7Z', fill: COL.insulina }),
    glucagon: () => s('path', { d: 'M8 2.5L13.5 12.5L2.5 12.5Z', fill: COL.glucagon }),
    acidos: () => s('ellipse', { cx: 8, cy: 8, rx: 2.6, ry: 5, fill: COL.grasa }),
    incretinas: () => s('path', { d: cruz(8, 8, 5), stroke: COL.incretina, 'stroke-width': 2.2 }),
    resiste: () => s('g', {},
      s('rect', { x: 1.5, y: 3, width: 13, height: 10, rx: 2, fill: 'none', stroke: COL.texto2, 'stroke-dasharray': '3 2' }),
      s('path', { d: 'M3 12L8 4M7 13L13 4', stroke: COL.texto2, 'stroke-width': 1.6 })),
    reloj: () => reloj(8, 8, 6),
    // Fase G6c: la jeringa de lo que se inyecta.
    inyeccion: () => s('g', {},
      s('path', { d: 'M1 8H5', stroke: COL.texto2, 'stroke-width': 1.2 }),
      s('rect', { x: 5, y: 5, width: 7, height: 6, rx: 1, fill: 'none', stroke: COL.texto2, 'stroke-width': 1.2 }),
      s('path', { d: 'M12 8H15M15 5.5V10.5', stroke: COL.texto2, 'stroke-width': 1.3 })),
  };
  return s('svg', { width: 16, height: 16, viewBox: '0 0 16 16', 'aria-hidden': 'true', class: 'gl-muestra' }, formas[forma]());
}

export function crearVistaGlucemia(op: OpcionesVistaGlucemia): VistaCentral {
  const id = idUnico('gl');
  const ids: Ids = { rayasResiste: `${id}-resiste`, punta: `${id}-punta`, puntaIncretina: `${id}-punta-incretina` };
  const puntaGrasa = `${id}-punta-grasa`;
  const defs = s('defs', {},
    s('pattern', { id: ids.rayasResiste, width: 6, height: 6, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' },
      s('rect', { width: 6, height: 6, fill: COL.fondo, opacity: 0.55 }),
      s('path', { d: 'M0 0V6', stroke: COL.texto2, 'stroke-width': 2 })),
    s('marker', { id: ids.punta, viewBox: '0 0 6 6', refX: 3, refY: 3, markerWidth: 3, markerHeight: 3, orient: 'auto' }, s('path', { d: 'M0 0L6 3L0 6Z', fill: COL.glucosa })),
    s('marker', { id: puntaGrasa, viewBox: '0 0 6 6', refX: 3, refY: 3, markerWidth: 5, markerHeight: 5, orient: 'auto' }, s('path', { d: 'M0 0L6 3L0 6Z', fill: COL.grasa })),
    s('marker', { id: ids.puntaIncretina, viewBox: '0 0 6 6', refX: 3, refY: 3, markerWidth: 5, markerHeight: 5, orient: 'auto' }, s('path', { d: 'M0 0L6 3L0 6Z', fill: COL.incretina })),
  );

  // --- Tronco (la sangre): uno por disposición, creado una vez ---
  const crearTronco = (D: Disposicion) => {
    const y0 = D.piezaY(0), y1 = D.piezaY(2) + PIEZA.h, x = D.tronco.x;
    const pared = s('rect', { x, y: y0 - 6, width: D.tronco.w, height: y1 - y0 + 12, rx: 12, stroke: COL.pared, 'stroke-width': 2, class: 'gl-tronco' });
    const hematies = HEMATIES.map((f) => {
      const y = f1(y0 + f * (y1 - y0));
      const centro = s('ellipse', { cx: x + 14, cy: y, rx: 3.5, ry: 2.8, fill: '#7A2422' });
      const relojH = reloj(x + 14, y, 4.6);
      const glucados = ([[-7, -3], [7, -3], [-6, 5], [6, 5]] as const).map(([dx, dy]) => s('circle', { cx: x + 14 + dx, cy: y + dy, r: 2.2, fill: COL.glucosa, stroke: COL.fondo, 'stroke-width': 0.6 }));
      return { g: s('g', {}, s('ellipse', { cx: x + 14, cy: y, rx: 8, ry: 7, fill: COL.hematie, stroke: COL.hematieBorde, 'stroke-width': 1.2 }), centro, relojH, ...glucados), centro, relojH, glucados };
    });
    const ranuras = ranurasTronco(D).map((r) => ({
      glucosa: s('circle', { cx: r.x, cy: r.y, r: 3, fill: COL.glucosa }),
      cetona: s('path', { d: rombo(r.x, r.y, 3.8), fill: COL.cetona }),
    }));
    const yAGa = D.piezaY(1) + PUERTO.grasaAG, yAGb = D.piezaY(0) + PUERTO.higadoAG;
    const acidos = aLoLargo(6, x + 4, yAGa - 6, x + 4, yAGb + 14).map(([px, py]) => s('ellipse', { cx: px, cy: py, rx: 2, ry: 3.6, fill: COL.grasa }));
    const yIa = D.piezaY(1) + PUERTO.intestinoIncretinas, yIb = D.piezaY(0) + PUERTO.pancreasIncretinas;
    const carrilIncretinas = s('path', { d: `M${x + 24} ${yIa}V${yIb + 6}`, stroke: COL.incretina, 'stroke-width': 1, 'stroke-dasharray': '2 3', 'marker-end': `url(#${ids.puntaIncretina})` });
    // Cada número de cruces tiene su reparto a lo largo del carril; se crean las cinco posibles de cada uno.
    const cruces = [1, 2, 3, 4, 5].map((n) => s('g', {}, ...aLoLargo(n, x + 24, yIa - 4, x + 24, yIb + 14).map(([px, py]) => s('path', { d: cruz(px, py, 2.8), stroke: COL.incretina, 'stroke-width': 1.6 }))));
    const acidosN = [0, 1, 2, 3, 4, 5, 6].map((n) => aLoLargo(n, x + 4, yAGa - 6, x + 4, yAGb + 14));
    // Fase G6c (duda 1 de vista-g4.md): la jeringa de lo que se inyecta, por el carril derecho, bajo el páncreas.
    // Lo inyectado entra sin pasar por el islote: hexágonos (insulina), triángulos (glucagón) o círculos (glucosa).
    // D1 de la revisión de la G6d: mayor (`k`: 1,5 en el móvil y 2 en el escritorio) y con el cuerpo relleno del color de
    // lo que se inyecta (el primero: insulina, glucagón o glucosa).
    const { punta: { x: xp, y: yp }, k } = cajaInyeccion(D);
    const cuerpo = s('rect', { x: xp + 10 * k, y: yp - 3.5 * k, width: 16 * k, height: 7 * k, rx: 1.5 * k, fill: COL.fondo, stroke: COL.texto2, 'stroke-width': 1.6 });
    const jeringa = s('g', { class: 'gl-inyeccion' },
      s('path', { d: `M${xp} ${yp}H${xp + 10 * k}`, stroke: COL.texto2, 'stroke-width': 1.6 }),
      cuerpo,
      s('path', { d: `M${xp + 26 * k} ${yp}H${xp + 32 * k}M${xp + 32 * k} ${yp - 3 * k}V${yp + 3 * k}`, stroke: COL.texto2, 'stroke-width': 1.6 }),
    );
    const huecos = [0, 1, 2].map((i) => {
      const cx = xp - 5 - 7 * i;
      return {
        insulina: s('path', { d: hex(cx, yp, 3.2), fill: COL.insulina, stroke: COL.fondo, 'stroke-width': 0.8 }),
        glucagon: s('path', { d: tri(cx, yp, 3.4), fill: COL.glucagon, stroke: COL.fondo, 'stroke-width': 0.8 }),
        glucosa: s('circle', { cx, cy: yp, r: 2.8, fill: COL.glucosa, stroke: COL.fondo, 'stroke-width': 0.8 }),
      };
    });
    const g = s('g', {},
      pared,
      ...hematies.map((x) => x.g),
      ...ranuras.flatMap((r) => [r.glucosa, r.cetona]),
      s('path', { d: `M${x + 4} ${yAGa}V${yAGb + 6}`, stroke: COL.grasa, 'stroke-width': 1, 'stroke-dasharray': '2 3', opacity: 0.8, 'marker-end': `url(#${puntaGrasa})` }),
      ...acidos,
      carrilIncretinas,
      ...cruces,
      jeringa,
      ...huecos.flatMap((h) => [h.insulina, h.glucagon, h.glucosa]),
    );
    return {
      g,
      poner(d: DibujoGlucemia) {
        const sg = d.sangre;
        pared.setAttribute('fill', sg.relleno);
        for (const hm of hematies) {
          ver(hm.relojH, sg.relojHematies);
          ver(hm.centro, !sg.relojHematies);
          hm.glucados.forEach((c, i) => ver(c, i < sg.glucados));
        }
        const reparto = repartoTronco(ranuras.length, sg.fracGlucosa, sg.fracCetonas);
        ranuras.forEach((r, i) => { ver(r.glucosa, reparto[i] === 'glucosa'); ver(r.cetona, reparto[i] === 'cetona'); });
        // Los ácidos grasos, repartidos entre el puerto de la grasa y el del hígado.
        const pos = acidosN[d.carriles.acidos];
        acidos.forEach((a, i) => {
          ver(a, i < pos.length);
          if (i < pos.length) { a.setAttribute('cx', String(pos[i][0])); a.setAttribute('cy', String(pos[i][1])); }
        });
        ver(carrilIncretinas, d.carriles.incretinas > 0);
        cruces.forEach((c, i) => ver(c, i + 1 === d.carriles.incretinas));
        ver(jeringa, d.inyeccion.visible);
        const primero = d.inyeccion.contenido[0];
        cuerpo.setAttribute('fill', primero ? COL[primero] : COL.fondo);
        huecos.forEach((h, i) => (['insulina', 'glucagon', 'glucosa'] as const).forEach((k) => ver(h[k], d.inyeccion.contenido[i] === k)));
      },
    };
  };
  const troncos = { movil: crearTronco(DISPOSICION.movil), escritorio: crearTronco(DISPOSICION.escritorio) };

  // --- Piezas y rótulos ---
  const piezas: Record<IdPieza, Pieza> = {
    higado: piezaHigado(ids), pancreas: piezaPancreas(ids), grasa: piezaGrasa(ids),
    intestino: piezaIntestino(), musculo: piezaMusculo(ids), rinon: piezaRinon(),
  };
  const envoltorios = Object.fromEntries(PIEZAS.map((p) => [p, s('g', { class: 'gl-pieza', 'data-pieza': p }, piezas[p].g)])) as Record<IdPieza, SVGGElement>;
  const cabecera = s('text', { class: 'gl-r1', 'text-anchor': 'middle', 'data-rotulo': 'cabecera' });
  const rotulos = Object.fromEntries(PIEZAS.map((p) => [p, [0, 1, 2].map((i) => s('text', { class: i ? 'gl-r2' : 'gl-r1', 'data-rotulo': `${p}-${i}` }))])) as Record<IdPieza, SVGTextElement[]>;

  const svg = s('svg', { role: 'img', class: 'gl-vista-svg' },
    defs,
    s('rect', { class: 'gl-fondo', fill: '#211A17' }),
    troncos.movil.g,
    troncos.escritorio.g,
    ...PIEZAS.map((p) => envoltorios[p]),
    cabecera,
    ...PIEZAS.flatMap((p) => rotulos[p]),
  );
  const fondo = svg.querySelector('.gl-fondo') as SVGRectElement;

  const colocar = () => {
    const movil = MOVIL.matches;
    const D = movil ? DISPOSICION.movil : DISPOSICION.escritorio;
    svg.setAttribute('viewBox', `0 0 ${D.ancho} ${D.alto}`);
    fondo.setAttribute('width', String(D.ancho));
    fondo.setAttribute('height', String(D.alto));
    ver(troncos.movil.g, movil);
    ver(troncos.escritorio.g, !movil);
    raiz.classList.toggle('gl-movil', movil);
    cabecera.setAttribute('x', String(D.cabecera.x));
    cabecera.setAttribute('y', String(D.cabecera.y));
    cabecera.style.fontSize = `${D.cabecera.tam}px`;
    for (const p of PIEZAS) {
      const { col, fila } = SITIO[p];
      const x0 = D.col[col], y0 = D.piezaY(fila);
      // En la columna derecha la pieza va en espejo: el puerto queda hacia el tronco.
      envoltorios[p].setAttribute('transform', col === 'izq' ? `translate(${x0} ${y0})` : `translate(${x0 + PIEZA.w} ${y0}) scale(-1 1)`);
      envoltorios[p].dataset.caja = `${x0} ${y0} ${PIEZA.w} ${PIEZA.h}`;
      const R = D.rotulo(col, fila);
      rotulos[p].forEach((t, i) => {
        t.setAttribute('x', String(R.x));
        t.setAttribute('y', String(R.y + R.lineas[i]));
        t.setAttribute('text-anchor', R.ancla);
        t.style.fontSize = `${R.tam[i]}px`;
      });
    }
  };

  // --- Botones: «Cómo leerla» y pausa (como en la vista «corazón») ---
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
  const ranuraAviso = h('div', { class: 'nv-ranura-aviso', role: 'status', 'aria-live': 'polite' });
  // Bajo el dibujo, en HTML (crece con la letra): la nota de la escala y la leyenda de formas.
  const notaEscala = h('p', { class: 'gl-nota-escala' });
  const leyenda = h('ul', { class: 'gl-leyenda', 'aria-label': 'Formas del dibujo' },
    ...op.leyenda.map((l) => h('li', {}, muestra(l.forma), ` ${l.texto}`)));
  const lineaReto = h('li', { class: 'gl-leyenda-reto' }, op.leyendaReto ?? '');
  lineaReto.hidden = true;
  if (op.leyendaReto) leyenda.append(lineaReto);
  const cuerpo = h('div', { class: 'vasos-cuerpo' }, h('figure', { class: 'figura-glucemia' }, svg), notaEscala, leyenda, ranuraAviso);
  const notaVasos = h('p', { class: 'nota-vasos' }, h('strong', {}, `${op.nota.titular} `), op.nota.texto);
  const raiz = h('div', { class: 'tarjeta vasos vista-glucemia' },
    h('div', { class: 'tarjeta-cabecera' }, h('h2', { id: 't-vasos' }, 'El combustible'), h('div', { class: 'botones-vasos' }, botonLeer, botonPausa)),
    textoLeer,
    cuerpo,
    notaVasos,
  );

  // --- Animación (Web Animations): los caudales avanzan y el engranaje gira ---
  let animaciones: Animation[] = [];
  let claveAnimacion = '';
  const flujos = (): Flujo[] => PIEZAS.flatMap((p) => [...piezas[p].flujos(), ...(piezas[p].giro?.() ? [piezas[p].giro!()!] : [])]);
  function parar() {
    for (const a of animaciones) a.cancel();
    animaciones = [];
  }
  function arrancar() {
    parar();
    if (pausado) return;
    for (const f of flujos()) {
      if (!f.periodo || typeof (f.el as Element & { animate?: unknown }).animate !== 'function') continue;
      const gira = f.el.classList.contains('gl-engranaje');
      animaciones.push(f.el.animate(
        gira ? [{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }] : [{ strokeDashoffset: 0 }, { strokeDashoffset: -18 }],
        { duration: f.periodo, iterations: Infinity, easing: 'linear' },
      ));
    }
  }
  function aplicarPausa() {
    raiz.classList.toggle('pausada', pausado);
    textoPausa.textContent = pausado ? 'Reanudar' : 'Pausar';
    botonPausa.setAttribute('aria-label', pausado ? 'Reanudar el movimiento' : 'Pausar el movimiento');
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

  colocar();
  MOVIL.addEventListener('change', colocar);
  aplicarPausa();

  const vista: VistaCentral = {
    raiz,
    cuerpo,
    botonLeer,
    textoLeer,
    notaVasos,
    nombre: 'El combustible',
    tituloLectura: 'Cómo leer la vista',
    etiquetaLista: 'Qué muestra la vista',
    resumen: '',
    ponerAviso(aviso) {
      ranuraAviso.replaceChildren(...(aviso ? [aviso] : []));
      raiz.classList.toggle('con-aviso', !!aviso);
    },
    poner(valores, ctx) {
      // G8b (T1): en un reto sin corregir, el dibujo no enseña el déficit, la resistencia ni el ayuno.
      const d = calcularDibujo(valores, ctx.entradas, ctx.escala, ctx.momento ? { momento: ctx.momento, encima: !!ctx.encimaSesion, captacionAntes: ctx.captacionAntes } : undefined, !!ctx.causasOcultas);
      lineaReto.hidden = !ctx.causasOcultas;
      troncos.movil.poner(d);
      troncos.escritorio.poner(d);
      for (const p of PIEZAS) {
        piezas[p].poner(d);
        d.rotulos[p].forEach((t, i) => {
          ponerTexto(rotulos[p][i], t);
          ver(rotulos[p][i], !!t);
        });
      }
      ponerTexto(cabecera, d.rotulos.cabecera);
      svg.setAttribute('aria-label', d.aria);
      // Fase G7c: en la sesión, la nota del momento.
      const notaSesion = ctx.momento && ctx.momento !== 'antes' ? op.notasSesion?.[ctx.momento] : ctx.encimaSesion ? op.notasSesion?.antes : undefined;
      notaEscala.textContent = notaSesion ?? op.notasEscala[ctx.escala] ?? '';
      notaEscala.hidden = !notaEscala.textContent;
      vista.resumen = d.resumen;
      // La animación solo se rehace si cambia algún periodo (nunca espera al motor).
      const clave = flujos().map((f) => f.periodo).join('|');
      if (clave !== claveAnimacion) {
        claveAnimacion = clave;
        arrancar();
      }
    },
  };
  return vista;
}
