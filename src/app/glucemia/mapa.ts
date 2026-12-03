import { flecha } from '../../motor/motor';
import type { Escala, Estado } from '../../motor/tipos';
import { ESQUINAS_MAPA } from '../../temas/glucemia/mapa';
import { h, idUnico, s } from '../dom';
import { agruparEstela, LETRA_ESCALA, leyendaEstela } from '../estela';
import { enPalabras } from '../formato';
import { MOVIL } from '../hoja';
import type { IndicadorPrincipal } from '../vista-central';
import { CORTE, CORTE_MAPA, f1, gx, ky, leerMapa, LIMITE_MAPA, PLANO, type LecturaMapa } from './calculo';

/**
 * Indicador principal de la glucemia (fase G5; docs/glucemia/vista-g4.md,
 * «Indicador principal: mapa glucosa–cetonas»): la glucemia → y las cetonas ↑,
 * con los cortes de `src/temas/glucemia/mapa.ts` (0,15), la franja de «límite»
 * rayada, la cruz de lo normal, la muesca del umbral del riñón, el anillo de la
 * cetoacidosis y la estela de las escalas anteriores (como el perfil de la IC,
 * con `agruparEstela`). El nombre de la zona (G23) va fuera del dibujo, en HTML,
 * y también en la cabecera de «El combustible» (pantalla ancha). Tocar el plano
 * abre la ficha del mapa (`vista.textos.fichaIndicador`).
 */

/** Id de la ficha del mapa (`vista.textos.fichaIndicador` del tema). */
const FICHA_MAPA = 'mapa';
const TEXTO = 'gl-mapa-texto';
const ver = (el: Element, si: boolean) => el.setAttribute('display', si ? 'inline' : 'none');

export function crearIndicadorMapa(alAbrir?: (id: string) => void): IndicadorPrincipal & { etiquetaCabecera: HTMLElement } {
  const { x0, x1, y0, y1, kMax, kMin } = PLANO;
  const rayas = idUnico('gl-rayas-limite');
  const t = (x: number, y: number, txt: string, clase: string, ancla: 'start' | 'middle' | 'end' = 'start') =>
    s('text', { x, y, class: `${TEXTO} ${clase}`, 'text-anchor': ancla }, txt);
  const zona = (g0: number, g1: number, k0: number, k1: number, color: string) =>
    s('rect', { x: gx(g0), y: ky(k1), width: f1(gx(g1) - gx(g0)), height: f1(ky(k0) - ky(k1)), fill: color });
  const L = LIMITE_MAPA, C = CORTE_MAPA;

  const estela = s('path', { fill: 'none', stroke: '#F2B544', 'stroke-width': 1.6, 'stroke-dasharray': '4 3', opacity: 0.8 });
  const huecos = s('g', {});
  const anillo = s('circle', { r: 13, fill: 'none', stroke: '#F2B544', 'stroke-width': 1.6, 'stroke-dasharray': '3 2.5' });
  const bola = s('circle', { r: 8, class: 'gl-mapa-bola' });
  const muesca = s('path', { d: 'M11 -5l5 5l-5 5', fill: 'none', stroke: '#F2B544', 'stroke-width': 1.6 });
  const punto = s('g', { class: 'gl-mapa-punto' }, anillo, bola, muesca);
  const ejeCetonas = s('text', { transform: `translate(14 ${y0}) rotate(-90)`, class: TEXTO });

  const dibujo = s('svg', { viewBox: '0 0 320 246', class: 'gl-mapa-svg', 'aria-hidden': 'true' },
    s('defs', {},
      s('pattern', { id: rayas, width: 5, height: 5, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' },
        s('path', { d: 'M0 0V5', stroke: '#A89F91', 'stroke-width': 1.4, opacity: 0.6 }))),
    s('rect', { x: 0, y: 0, width: 320, height: 252, rx: 10, fill: '#1C1916' }),
    zona(PLANO.gMin, -C, kMin, kMax, '#262A30'),
    zona(-C, C, kMin, C, '#2A2620'),
    zona(C, 1, kMin, C, '#30262A'),
    zona(-C, C, C, kMax, '#2E2A22'),
    zona(C, 1, C, kMax, '#342430'),
    // Franja de límite (± 0,03) en los tres cortes.
    s('g', { fill: `url(#${rayas})` },
      s('rect', { x: gx(-C - L), y: y1, width: f1(gx(-C + L) - gx(-C - L)), height: y0 - y1 }),
      s('rect', { x: gx(C - L), y: y1, width: f1(gx(C + L) - gx(C - L)), height: y0 - y1 }),
      s('rect', { x: gx(-C), y: ky(C + L), width: f1(gx(1) - gx(-C)), height: f1(ky(C - L) - ky(C + L)) })),
    s('path', { d: `M${gx(-C)} ${y1}V${y0}M${gx(C)} ${y1}V${y0}M${gx(-C)} ${ky(C)}H${x1}`, stroke: '#A89F91', class: 'gl-mapa-corte' }),
    s('rect', { x: x0, y: y1, width: x1 - x0, height: y0 - y1, fill: 'none', stroke: '#4A423A', 'stroke-width': 1.2 }),
    // Umbral del riñón en el eje de la glucemia: une el mapa con el rebosadero.
    s('path', { d: `M${gx(CORTE.umbralRinon)} ${y0 - 6}V${y0 + 4}`, stroke: '#F2B544', class: 'gl-mapa-rinon' }),
    // Nombres de las zonas (solo en el escritorio).
    s('g', { class: 'gl-esc' },
      t(gx(PLANO.gMin) + 4, y1 + 12, 'HIPO-', 'gl-esquina'),
      t(gx(PLANO.gMin) + 4, y1 + 23, ESQUINAS_MAPA.hipoglucemia.replace('HIPO', ''), 'gl-esquina'),
      t(gx(-C) + 4, f1(ky(C) + 20), ESQUINAS_MAPA.normal, 'gl-esquina'),
      t(x1 - 4, f1(ky(C) + 20), ESQUINAS_MAPA.hiperglucemia, 'gl-esquina', 'end'),
      t(gx(-C) + 4, y1 + 12, ESQUINAS_MAPA.cetosis, 'gl-esquina'),
      t(x1 - 4, y1 + 12, 'HIPERGLUCEMIA', 'gl-esquina', 'end'),
      t(x1 - 4, y1 + 23, ESQUINAS_MAPA['hiperglucemia-cetosis'].replace('HIPERGLUCEMIA ', ''), 'gl-esquina', 'end')),
    // Bandas de la flecha: las cetonas no bajan de lo normal.
    ...([[-0.375, '↓'], [0, '='], [0.275, '↑'], [0.75, '↑↑']] as const).map(([v, a]) => t(gx(v), y0 + 15, a, 'gl-mono gl-banda', 'middle')),
    ...([[0.05, '='], [0.325, '↑'], [0.65, '↑↑']] as const).map(([v, a]) => t(x0 - 6, ky(v) + 4, a, 'gl-mono gl-banda', 'end')),
    t(gx(CORTE.umbralRinon), y0 + 30, 'riñón', 'gl-rinon-texto', 'middle'),
    t(x1, y0 + 30, 'Glucemia →', 'gl-eje', 'end'),
    ejeCetonas,
    // Lo normal.
    s('path', { d: `M${gx(0) - 5} ${ky(0)}H${gx(0) + 5}M${gx(0)} ${ky(0) - 5}V${ky(0) + 5}`, stroke: '#EDE6D6', 'stroke-width': 1.5 }),
    estela,
    huecos,
    punto,
  );

  const nombre = h('span', { class: 'gl-mapa-nombre' });
  const subtitulo = h('span', { class: 'gl-mapa-sub' });
  const cerca = h('span', { class: 'gl-mapa-cerca' });
  const notaMinutos = h('span', { class: 'gl-mapa-minutos', hidden: true }, 'En «Minutos» las cetonas aún no suben: tardan horas.');
  const etiqueta = h('p', { class: 'gl-mapa-etiqueta', 'aria-live': 'off' }, nombre, subtitulo, cerca, notaMinutos);
  const botonPlano = h('button', { type: 'button', class: 'dial-boton gl-mapa-boton', 'data-ficha': FICHA_MAPA }, dibujo);
  const fGlu = h('span');
  const fCet = h('span');
  const botonGlu = h('button', { type: 'button', class: 'leyenda', 'data-ficha': 'glucemia' }, h('span', { class: 'muestra gl-muestra-glu' }), 'Glucemia ', fGlu);
  const botonCet = h('button', { type: 'button', class: 'leyenda', 'data-ficha': 'cetonas' }, h('span', { class: 'muestra gl-muestra-cet' }), 'Cetonas ', fCet);
  botonPlano.addEventListener('click', () => alAbrir?.(FICHA_MAPA));
  botonGlu.addEventListener('click', () => alAbrir?.('glucemia'));
  botonCet.addEventListener('click', () => alAbrir?.('cetonas'));
  // Como la etiqueta del perfil (P2 de la IC5): la zona también junto al título del dibujo; baja hasta el mapa.
  const nombreCabecera = h('span', { class: 'cz-cabecera-nombre' });
  const cercaCabecera = h('span', { class: 'cz-cabecera-cerca' });
  const etiquetaCabecera = h('button', { type: 'button', class: 'cz-cabecera-perfil' }, nombreCabecera, cercaCabecera);
  const leyenda = h('p', { class: 'cz-perfil-leyenda' });
  const ponerLeyenda = (grupos: { letras: string[]; actual: boolean }[], escala: Escala, actualTexto?: string) =>
    leyenda.replaceChildren(...leyendaEstela(grupos, escala, actualTexto).map((i) =>
      h('span', { class: 'cz-leyenda-item' }, h('span', { class: `cz-leyenda-marca${i.marca === '+' ? ' cz-leyenda-cruz' : i.marca === '●' ? ' cz-leyenda-punto' : ''}`, 'aria-hidden': 'true' }, i.marca === '●' ? '' : i.marca), ` ${i.texto}`)));
  const raiz = h('div', { class: 'dial dial-mapa' },
    h('p', { class: 'cz-perfil-titulo' }, 'Mapa glucosa–cetonas'),
    etiqueta,
    botonPlano,
    leyenda,
    h('div', { class: 'dial-leyenda' }, botonGlu, botonCet),
  );

  const ajustar = () => {
    const movil = MOVIL.matches;
    raiz.classList.toggle('gl-movil', movil);
    dibujo.setAttribute('viewBox', movil ? '0 0 320 252' : '0 0 320 246');
    bola.setAttribute('r', movil ? '12' : '8');
    bola.setAttribute('stroke-width', movil ? '4' : '2.5');
    anillo.setAttribute('r', movil ? '19' : '13');
    anillo.setAttribute('stroke-width', movil ? '2.4' : '1.6');
    muesca.setAttribute('transform', movil ? 'translate(4 0)' : '');
  };
  ajustar();
  MOVIL.addEventListener('change', ajustar);
  etiquetaCabecera.addEventListener('click', () => {
    const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    raiz.scrollIntoView({ block: 'center', behavior: reducir ? 'auto' : 'smooth' });
    botonPlano.focus({ preventScroll: true });
  });

  const texto = (l: LecturaMapa) => `${l.nombre}${l.cerca ? `, ${l.cerca}` : ''}`;
  const pastillaNombre = h('span', { class: 'pastilla-flecha' });
  let actual = leerMapa({});
  return {
    raiz,
    etiquetaCabecera,
    poner(v) {
      const l = leerMapa(v);
      actual = l;
      punto.style.transform = `translate(${l.x}px, ${l.y}px)`;
      ver(muesca, l.fuera);
      ver(anillo, l.cetoacidosis);
      nombre.textContent = l.nombre;
      subtitulo.textContent = l.subtitulo;
      subtitulo.hidden = !l.subtitulo;
      cerca.textContent = l.cerca;
      cerca.hidden = !l.cerca;
      nombreCabecera.textContent = l.nombre;
      cercaCabecera.textContent = l.cerca ? ` · ${l.cerca}` : '';
      etiquetaCabecera.setAttribute('aria-label', `Mapa glucosa–cetonas: ${texto(l).toLowerCase()}. Bajar hasta el mapa`);
      fGlu.textContent = flecha(l.glucemia);
      fCet.textContent = flecha(l.cetonas);
      botonPlano.setAttribute('aria-label', `Mapa glucosa–cetonas: ${texto(l).toLowerCase()}. Glucemia: ${enPalabras(l.glucemia)}. Cetonas: ${enPalabras(l.cetonas)}. Bicarbonato: ${enPalabras(l.bicarbonato)}. Abrir la ficha del mapa`);
      botonGlu.setAttribute('aria-label', `Glucemia: ${enPalabras(l.glucemia)}. Abrir su ficha`);
      botonCet.setAttribute('aria-label', `Cetonas: ${enPalabras(l.cetonas)}. Abrir su ficha`);
      raiz.dataset.zona = l.zona;
    },
    ponerEstela(puntos: { escala: Escala; valores: Estado }[], escala: Escala, actualTexto?: string) {
      // En «Minutos» las cetonas no se mueven: el eje y la nota lo dicen.
      ejeCetonas.textContent = escala === 'minutos' ? 'Cetonas → (quietas en Minutos)' : 'Cetonas →';
      notaMinutos.hidden = escala !== 'minutos';
      const lista = [...puntos.map((p) => ({ letra: LETRA_ESCALA[p.escala], ...leerMapa(p.valores) })), { letra: LETRA_ESCALA[escala], ...actual }];
      if (lista.length < 2) {
        estela.setAttribute('d', '');
        huecos.replaceChildren();
        ponerLeyenda([], escala, actualTexto);
        return;
      }
      estela.setAttribute('d', lista.map((e, i) => `${i ? 'L' : 'M'}${e.x} ${e.y}`).join(''));
      const movil = MOVIL.matches;
      const radio = movil ? 8 : 6;
      const grupos = agruparEstela(lista, radio, movil ? 18 : 12);
      ponerLeyenda(grupos, escala, actualTexto);
      huecos.replaceChildren(...grupos.filter((g) => !g.actual || g.letras.length > 1).map((g) => {
        const letras = g.letras.join('·');
        if (g.actual) {
          // Coinciden con el punto actual: las letras van encima de la bola (y del anillo).
          return s('text', { x: g.x, y: f1(g.y - (movil ? 24 : 17)), 'text-anchor': 'middle', class: `${TEXTO} gl-estela-letra gl-estela-sobre` }, letras);
        }
        const ancho = g.letras.length > 1 ? f1(radio * 2 + (letras.length - 1) * (movil ? 5.6 : 4.4)) : radio * 2;
        return s('g', { transform: `translate(${g.x} ${g.y})` },
          g.letras.length > 1
            ? s('rect', { x: f1(-ancho / 2), y: -radio, width: ancho, height: radio * 2, rx: radio, fill: '#1C1916', stroke: '#F2B544', 'stroke-width': 1.6 })
            : s('circle', { r: radio, fill: '#1C1916', stroke: '#F2B544', 'stroke-width': 1.6 }),
          s('text', { y: movil ? 4 : 3.2, 'text-anchor': 'middle', class: `${TEXTO} gl-estela-letra` }, letras),
        );
      }));
    },
    marcarFuera(saturado, marcar) {
      marcar(botonGlu, saturado('glucemia'));
      marcar(botonCet, saturado('cetonas'));
    },
    anuncio: (v) => `Mapa glucosa–cetonas: ${texto(leerMapa(v)).toLowerCase()}.`,
    pastilla: {
      nodos: [h('span', { class: 'muestra gl-muestra-glu' }), document.createTextNode('Mapa '), pastillaNombre],
      poner(v) {
        const l = leerMapa(v);
        pastillaNombre.textContent = l.nombre.toLowerCase();
        return `Mapa glucosa–cetonas: ${texto(l).toLowerCase()}. Volver al mapa`;
      },
    },
  };
}

