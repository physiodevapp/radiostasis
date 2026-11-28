import { flecha } from '../../motor/motor';
import type { Escala, Estado } from '../../motor/tipos';
import { h, idUnico, s } from '../dom';
import { enPalabras } from '../formato';
import { MOVIL } from '../hoja';
import type { IndicadorPrincipal } from '../vista-central';
import { agruparEstela, CORTE_PERFIL, f1, LETRA_ESCALA, LIMITE_PERFIL, leerPerfil, leyendaPerfil, PLANO, px, py } from './calculo';

/**
 * Indicador principal de la insuficiencia cardíaca (fase IC5, decisión 3 de
 * docs/insuficiencia-cardiaca/vista-ic4.md): el perfil hemodinámico como un
 * plano de cuatro cuadrantes, congestión (presión de llenado) → y perfusión
 * (gasto) ↑, con los cortes de `perfil.ts`, la franja de «límite» rayada, la
 * cruz de lo normal y la estela de las escalas anteriores. La etiqueta del
 * cuadrante va fuera del dibujo, en HTML: crece con la letra del navegador.
 *
 * Revisión de la IC5 (docs/insuficiencia-cardiaca/revision-ic5-fable.md, P1–P3):
 * el plano abre la ficha propia del perfil (`perfil`); la etiqueta del
 * cuadrante sale también en la cabecera de «Corazón» (`etiquetaCabecera`),
 * como botón que baja hasta el plano, y los puntos de la estela a menos de un
 * radio se funden en uno («M·D»; «M·D·E» si coinciden con el punto actual).
 */

/** Id de la ficha del perfil (`vista.textos.fichaIndicador` del tema). */
const FICHA_PERFIL = 'perfil';

const FONDOS = { 'seco-caliente': '#2A2620', 'humedo-caliente': '#2E2A22', 'humedo-frio': '#30262A', 'seco-frio': '#262A30' } as const;
const TEXTO = 'cz-perfil-texto';

export interface PuntoEstela {
  escala: Escala;
  valores: Estado;
}

export function crearIndicadorPerfil(alAbrir?: (id: string) => void): IndicadorPrincipal & { ponerEstela(puntos: PuntoEstela[], escala: Escala): void; etiquetaCabecera: HTMLElement } {
  const { x0, x1, y0, y1 } = PLANO;
  const xc = px(CORTE_PERFIL);
  const yc = py(-CORTE_PERFIL);
  const rayas = idUnico('rayas');
  const punta = idUnico('punta');
  const t = (x: number, y: number, txt: string, clase: string, ancla: 'start' | 'middle' | 'end' = 'start') =>
    s('text', { x, y, class: `${TEXTO} ${clase}`, 'text-anchor': ancla }, txt);

  const estela = s('path', { fill: 'none', stroke: '#F2B544', 'stroke-width': 1.6, 'stroke-dasharray': '4 3', opacity: 0.8, 'marker-end': `url(#${punta})` });
  const huecos = s('g', {});
  const punto = s('g', { class: 'cz-perfil-punto' },
    s('circle', { r: 8, class: 'cz-perfil-bola' }),
  );
  const muesca = s('path', { d: 'M9 -5l5 5l-5 5', fill: 'none', stroke: '#F2B544', 'stroke-width': 1.6 });
  punto.append(muesca);

  const dibujo = s('svg', { viewBox: '0 0 320 262', class: 'cz-perfil-svg', 'aria-hidden': 'true' },
    s('defs', {},
      s('pattern', { id: rayas, width: 6, height: 6, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' },
        s('line', { x1: 0, y1: 0, x2: 0, y2: 6, stroke: '#CFC6B6', 'stroke-width': 1.2, opacity: 0.35 })),
      s('marker', { id: punta, viewBox: '0 0 8 8', refX: 7, refY: 4, markerWidth: 7, markerHeight: 7, orient: 'auto' },
        s('path', { d: 'M0 0L8 4L0 8z', fill: '#F2B544' })),
    ),
    s('rect', { x: 0, y: 0, width: 320, height: 262, rx: 10, fill: '#1C1916' }),
    s('rect', { x: x0, y: y1, width: f1(xc - x0), height: f1(yc - y1), fill: FONDOS['seco-caliente'] }),
    s('rect', { x: xc, y: y1, width: f1(x1 - xc), height: f1(yc - y1), fill: FONDOS['humedo-caliente'] }),
    s('rect', { x: xc, y: yc, width: f1(x1 - xc), height: f1(y0 - yc), fill: FONDOS['humedo-frio'] }),
    s('rect', { x: x0, y: yc, width: f1(xc - x0), height: f1(y0 - yc), fill: FONDOS['seco-frio'] }),
    // Franjas de límite (rayadas).
    s('rect', { x: px(CORTE_PERFIL - LIMITE_PERFIL), y: y1, width: f1(px(CORTE_PERFIL + LIMITE_PERFIL) - px(CORTE_PERFIL - LIMITE_PERFIL)), height: y0 - y1, fill: `url(#${rayas})` }),
    s('rect', { x: x0, y: py(-CORTE_PERFIL + LIMITE_PERFIL), width: x1 - x0, height: f1(py(-CORTE_PERFIL - LIMITE_PERFIL) - py(-CORTE_PERFIL + LIMITE_PERFIL)), fill: `url(#${rayas})` }),
    s('line', { x1: px(0.5), y1: y1, x2: px(0.5), y2: y0, stroke: '#4A423A', 'stroke-width': 1, 'stroke-dasharray': '2 4', class: 'cz-esc' }),
    s('line', { x1: xc, y1: y1, x2: xc, y2: y0, stroke: '#A89F91', class: 'cz-perfil-corte' }),
    s('line', { x1: x0, y1: yc, x2: x1, y2: yc, stroke: '#A89F91', class: 'cz-perfil-corte' }),
    s('rect', { x: x0, y: y1, width: x1 - x0, height: y0 - y1, fill: 'none', stroke: '#4A423A', 'stroke-width': 1.2 }),
    // Lo normal.
    s('g', { stroke: '#EDE6D6', 'stroke-width': 1.4, opacity: 0.8 },
      s('line', { x1: px(0) - 5, y1: py(0), x2: px(0) + 5, y2: py(0) }),
      s('line', { x1: px(0), y1: py(0) - 5, x2: px(0), y2: py(0) + 5 }),
    ),
    t(px(0) - 7, py(0) + 14, 'normal', 'cz-tenue cz-diez cz-esc', 'end'),
    // Bandas de la flecha en los ejes.
    s('g', { class: 'cz-esc' },
      ...([['=', (px(-0.4) + xc) / 2], ['↑', (xc + px(0.5)) / 2], ['↑↑', (px(0.5) + x1) / 2]] as const).map(([f, x]) => t(f1(x), y0 + 14, f, 'cz-mono', 'middle')),
      ...([['=', (yc + y1) / 2], ['↓', (yc + py(-0.5)) / 2], ['↓↓', (py(-0.5) + y0) / 2]] as const).map(([f, y]) => t(x0 - 8, f1(y + 4), f, 'cz-mono', 'end')),
      s('line', { x1: x0 - 4, y1: py(-0.5), x2: x0, y2: py(-0.5), stroke: '#4A423A' }),
      t(x1, y0 + 30, 'Congestión (presión de llenado) →', '', 'end'),
      s('text', { transform: `translate(14 ${y1}) rotate(-90)`, 'text-anchor': 'end', class: TEXTO }, 'Perfusión (gasto) →'),
      t(x0 + 6, y1 + 15, 'SECO · CALIENTE', 'cz-cuadrante'),
      t(x1 - 6, y1 + 15, 'HÚMEDO · CALIENTE', 'cz-cuadrante', 'end'),
      t(x1 - 6, y0 - 7, 'HÚMEDO · FRÍO', 'cz-cuadrante', 'end'),
      t(x0 + 6, y0 - 7, 'SECO · FRÍO', 'cz-cuadrante'),
    ),
    estela,
    huecos,
    punto,
  );

  const nombre = h('span', { class: 'cz-perfil-nombre' });
  const cerca = h('span', { class: 'cz-perfil-cerca' });
  const botonPlano = h('button', { type: 'button', class: 'dial-boton cz-perfil-boton', 'data-ficha': FICHA_PERFIL }, dibujo);
  const fCong = h('span');
  const fPerf = h('span');
  const botonCong = h('button', { type: 'button', class: 'leyenda', 'data-ficha': 'presionLlenado' }, h('span', { class: 'muestra cz-muestra-cong' }), 'Congestión ', fCong);
  const botonPerf = h('button', { type: 'button', class: 'leyenda', 'data-ficha': 'gc' }, h('span', { class: 'muestra cz-muestra-perf' }), 'Perfusión ', fPerf);
  botonPlano.addEventListener('click', () => alAbrir?.(FICHA_PERFIL));
  botonCong.addEventListener('click', () => alAbrir?.('presionLlenado'));
  botonPerf.addEventListener('click', () => alAbrir?.('gc'));
  const etiqueta = h('p', { class: 'cz-perfil-etiqueta', 'aria-live': 'off' }, nombre, cerca);
  // P2 de la IC5: la etiqueta del cuadrante en la cabecera de «Corazón»; baja hasta el plano (en el móvil no sale: el plano va justo debajo).
  const nombreCabecera = h('span', { class: 'cz-cabecera-nombre' });
  const cercaCabecera = h('span', { class: 'cz-cabecera-cerca' });
  const etiquetaCabecera = h('button', { type: 'button', class: 'cz-cabecera-perfil' }, nombreCabecera, cercaCabecera);
  // IC9: leyenda corta bajo el plano (la cruz, las letras de la estela y el punto lleno), en HTML: crece con la letra.
  const leyenda = h('p', { class: 'cz-perfil-leyenda' });
  const ponerLeyenda = (grupos: { letras: string[]; actual: boolean }[], escala: Escala) =>
    leyenda.replaceChildren(...leyendaPerfil(grupos, escala).map((i) =>
      h('span', { class: 'cz-leyenda-item' }, h('span', { class: `cz-leyenda-marca${i.marca === '+' ? ' cz-leyenda-cruz' : i.marca === '●' ? ' cz-leyenda-punto' : ''}`, 'aria-hidden': 'true' }, i.marca === '●' ? '' : i.marca), ` ${i.texto}`)));
  const raiz = h('div', { class: 'dial dial-perfil' },
    h('p', { class: 'cz-perfil-titulo' }, 'Perfil hemodinámico'),
    etiqueta,
    botonPlano,
    leyenda,
    h('div', { class: 'dial-leyenda' }, botonCong, botonPerf),
  );

  const ajustar = () => {
    const movil = MOVIL.matches;
    raiz.classList.toggle('cz-movil', movil);
    dibujo.setAttribute('viewBox', movil ? '0 0 320 236' : '0 0 320 262');
    const bola = punto.firstElementChild as SVGCircleElement;
    bola.setAttribute('r', movil ? '15' : '8');
    bola.setAttribute('stroke-width', movil ? '4' : '2.5');
    muesca.setAttribute('transform', movil ? 'translate(7 0)' : '');
  };
  ajustar();
  MOVIL.addEventListener('change', ajustar);
  etiquetaCabecera.addEventListener('click', () => {
    const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    raiz.scrollIntoView({ block: 'center', behavior: reducir ? 'auto' : 'smooth' });
    botonPlano.focus({ preventScroll: true });
  });

  const pastillaNombre = h('span', { class: 'pastilla-flecha' });
  let actual = leerPerfil({});
  return {
    raiz,
    etiquetaCabecera,
    poner(v) {
      const l = leerPerfil(v);
      actual = l;
      punto.style.transform = `translate(${l.x}px, ${l.y}px)`;
      muesca.setAttribute('display', l.fuera ? 'inline' : 'none');
      nombre.textContent = l.nombre;
      cerca.textContent = l.cerca;
      cerca.hidden = !l.cerca;
      nombreCabecera.textContent = l.nombre;
      cercaCabecera.textContent = l.cerca ? ` · ${l.cerca}` : '';
      etiquetaCabecera.setAttribute('aria-label', `Perfil hemodinámico: ${l.nombre.toLowerCase()}${l.cerca ? `, ${l.cerca}` : ''}. Bajar hasta el plano del perfil`);
      fCong.textContent = flecha(l.congestion);
      fPerf.textContent = flecha(l.perfusion);
      const texto = `Perfil hemodinámico: ${l.nombre.toLowerCase()}${l.cerca ? `, ${l.cerca}` : ''}. Congestión (presión de llenado): ${enPalabras(l.congestion)}. Perfusión (gasto cardíaco): ${enPalabras(l.perfusion)}. Abrir la ficha del perfil hemodinámico`;
      botonPlano.setAttribute('aria-label', texto);
      botonCong.setAttribute('aria-label', `Congestión, presión de llenado: ${enPalabras(l.congestion)}. Abrir su ficha`);
      botonPerf.setAttribute('aria-label', `Perfusión, gasto cardíaco: ${enPalabras(l.perfusion)}. Abrir su ficha`);
      raiz.dataset.perfil = l.perfil;
    },
    ponerEstela(puntos, escala) {
      // Solo las escalas anteriores a la elegida, en orden, y la elegida al final (punto lleno).
      const lista = [...puntos.map((p) => ({ letra: LETRA_ESCALA[p.escala], ...leerPerfil(p.valores) })), { letra: LETRA_ESCALA[escala], ...actual }];
      if (lista.length < 2) {
        estela.setAttribute('d', '');
        huecos.replaceChildren();
        ponerLeyenda([], escala);
        return;
      }
      estela.setAttribute('d', lista.map((e, i) => `${i ? 'L' : 'M'}${e.x} ${e.y}`).join(''));
      const movil = MOVIL.matches;
      const radio = movil ? 7 : 5.5;
      const grupos = agruparEstela(lista, radio, movil ? 15 : 8);
      ponerLeyenda(grupos, escala);
      huecos.replaceChildren(...grupos.filter((g) => !g.actual || g.letras.length > 1).map((g) => {
        const texto = g.letras.join('·');
        if (g.actual) {
          // Coinciden con el punto actual: las letras van encima de la bola.
          return s('text', { x: g.x, y: f1(g.y - (movil ? 19 : 11)), 'text-anchor': 'middle', class: `${TEXTO} cz-estela-letra cz-estela-sobre` }, texto);
        }
        const ancho = g.letras.length > 1 ? f1(radio * 2 + (texto.length - 1) * (movil ? 5.2 : 4)) : radio * 2;
        return s('g', { transform: `translate(${g.x} ${g.y})` },
          g.letras.length > 1
            ? s('rect', { x: f1(-ancho / 2), y: -radio, width: ancho, height: radio * 2, rx: radio, fill: '#1C1916', stroke: '#F2B544', 'stroke-width': 1.6 })
            : s('circle', { r: radio, fill: '#1C1916', stroke: '#F2B544', 'stroke-width': 1.6 }),
          s('text', { y: movil ? 4 : 3, 'text-anchor': 'middle', class: `${TEXTO} cz-estela-letra` }, texto),
        );
      }));
    },
    marcarFuera(saturado, marcar) {
      marcar(botonCong, saturado('presionLlenado'));
      marcar(botonPerf, saturado('gc'));
    },
    anuncio: (v) => {
      const l = leerPerfil(v);
      return `Perfil ${l.nombre.toLowerCase()}${l.cerca ? `, ${l.cerca}` : ''}.`;
    },
    pastilla: {
      nodos: [h('span', { class: 'muestra cz-muestra-cong' }), document.createTextNode('Perfil '), pastillaNombre],
      poner(v) {
        const l = leerPerfil(v);
        pastillaNombre.textContent = l.nombre.toLowerCase();
        return `Perfil hemodinámico: ${l.nombre.toLowerCase()}${l.cerca ? `, ${l.cerca}` : ''}. Volver al perfil`;
      },
    },
  };
}
