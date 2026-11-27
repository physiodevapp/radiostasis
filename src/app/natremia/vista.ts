import { flecha } from '../../motor/motor';
import type { Modelo } from '../../motor/tipos';
import { h, s } from '../dom';
import { MOVIL } from '../hoja';
import type { VistaCentral } from '../vista-central';
import { ALTO, ANCHO, azar, calcularDibujo, CEREBRO, conductoSudor, NIVEL_NORMAL, neutralizarBebida, POROS_SUDOR, rejilla, SUDOR_SIN_FLECHA, rotulosBebida, valorBebida, type ConfigBebida } from './calculo';

/**
 * Vista de la natremia (fase N5, diseño de la N4: docs/natremia/vista-n4.md y
 * docs/natremia/prototipo/NatremiaVista.dc.html). A la izquierda, el agua del
 * cuerpo en tres depósitos: dentro de las células, intersticio y plasma (los dos
 * últimos, el volumen extracelular). A la derecha, una célula del cerebro
 * (astrocito) dentro del cráneo, que se hincha o se encoge y se adapta con los
 * osmolitos. Entra agua por la bebida y sale por la orina y las pérdidas
 * digestivas.
 *
 * Las animaciones son de CSS: el botón de pausa las detiene y con
 * `prefers-reduced-motion` no se mueven (src/app/estilos.css, «Vista de la natremia»).
 */

const r1 = (n: number) => Math.round(n * 10) / 10;
const circulos = (puntos: [number, number][], r: number) =>
  puntos.map(([x, y]) => `M${r1(x - r)} ${r1(y)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`).join('');
const hexagono = (x: number, y: number, r: number) => {
  let d = '';
  for (let k = 0; k < 6; k++) {
    const a = (Math.PI / 3) * k + Math.PI / 6;
    d += `${k ? 'L' : 'M'}${r1(x + r * Math.cos(a))} ${r1(y + r * Math.sin(a))}`;
  }
  return `${d}Z`;
};
const rombo = (x: number, y: number, r: number) => `M${r1(x)} ${r1(y - r)}l${r} ${r} ${-r} ${r} ${-r} ${-r}z`;
const GOTA = (x: number, y: number) => `M${x} ${y}q-4 6-4 9a4 4 0 0 0 8 0q0-3-4-9z`;
const CHEVRON = 'M-4 -6L3 0L-4 6';
/** Gota con su sodio (N7c): la del sudor y la de las pérdidas digestivas, centrada en (0, 0). */
const GOTA_SODIO = 'M0 -5q-5 7-5 11a5 5 0 0 0 10 0q0-4-5-11z';
/** Puntos de sodio de una gota: uno en el sudor (poco sodio), cuatro en las pérdidas digestivas (agua con su sodio). */
const SODIO_SUDOR: [number, number][] = [[0, 6.5]];
const SODIO_PERDIDAS: [number, number][] = [[-2.2, 4.4], [2.2, 4.4], [-2.2, 8.4], [2.2, 8.4]];
const texto = (x: number, y: number, t: string, clase: string, ancla: 'start' | 'middle' | 'end' = 'start') =>
  s('text', { x, y, class: clase, 'text-anchor': ancla }, t);

/** Huecos fijos de los osmolitos en la célula: [fracción del radio, ángulo]. */
const HUECOS: [number, number][] = [
  ...Array.from({ length: 5 }, (_, i): [number, number] => [0.5, i * 72 + 20]),
  ...Array.from({ length: 7 }, (_, i): [number, number] => [0.78, i * 51.4 + 45]),
  ...Array.from({ length: 12 }, (_, i): [number, number] => [0.64, i * 30 + 5]),
];

export interface OpcionesVistaNatremia {
  modelo: Modelo;
  bebida: ConfigBebida;
  /** «Cómo leerla» y nota bajo el dibujo (textos del tema). */
  comoLeer: string;
  nota: { titular: string; texto: string };
  /** «Cómo leerla» en otro sitio (la hoja del móvil): si devuelve true, no se despliega aquí. */
  alLeer?: () => boolean;
}

export function crearVistaNatremia(op: OpcionesVistaNatremia): VistaCentral {
  const { cx, cy } = CEREBRO;
  // --- Elementos que cambian ---
  const liquidoC = s('rect', { x: 23, width: 224, rx: 11, class: 'nv-liquido-celula' });
  const solutosC = s('path', { class: 'nv-solutos' });
  const liquidoI = s('rect', { x: 265, width: 114, rx: 3, class: 'nv-liquido-intersticio' });
  const ondas = s('g', { class: 'nv-edema' },
    ...[16, 38, 60, 82].map((y) => s('path', { d: `M268 ${y}q7-5 14 0t14 0t14 0t14 0t14 0t14 0t14 0t14 0` })),
  );
  const sodioI = s('path', { class: 'nv-sodio' });
  const liquidoP = s('rect', { x: 397, width: 90, rx: 10, class: 'nv-liquido-plasma' });
  const sodioP = s('path', { class: 'nv-sodio' });
  const glucosa = s('path', { class: 'nv-glucosa' });
  const chipEdema = s('g', { class: 'nv-chip-edema' },
    s('rect', { x: 292, y: 50, width: 60, height: 18, rx: 9, class: 'nv-chip-fondo' }),
    texto(322, 63, 'edema', 'nv-chip-texto', 'middle'),
  );
  const chevron = (clase: string, retraso = 0) => s('path', { d: CHEVRON, class: clase, style: `animation-delay: -${retraso}s` });
  const giroCelula = [120, 165, 210].map((y, i) => s('g', { transform: `translate(256 ${y})` }, chevron('nv-anim nv-desliza', i * 0.5)));
  const aguaCelula = s('g', { class: 'nv-flechas' }, ...giroCelula);
  const fuga = s('g', { class: 'nv-flechas nv-fuga' },
    s('g', { transform: 'translate(388 200) rotate(180)' }, chevron('nv-anim nv-desliza')),
    s('g', { transform: 'translate(388 232) rotate(180)' }, chevron('nv-anim nv-desliza', 0.8)),
  );
  // Rótulos con flecha (subir y bajar nunca solo por color).
  const fIC = s('tspan', { class: 'nv-mono' });
  const fInt = s('tspan', { class: 'nv-mono' });
  const fVce = s('tspan', { class: 'nv-mono' });
  const fVec = s('tspan', { class: 'nv-mono' });
  const sedTexto = texto(424, 50, '', 'nv-texto nv-texto-tenue nv-mono', 'end');
  // N7c: «Bebida» del escritorio con la flecha de lo que se bebe, como en el móvil (sin flecha si no hay agua: lo dice «sin agua»).
  const fBebida = s('tspan', { class: 'nv-mono' });
  const diuresisTexto = texto(498, 308, '', 'nv-texto nv-texto-tenue nv-mono nv-once');
  // Móvil: «Orina ↓↓» sobre la escala, en letra grande.
  const orinaMovil = texto(498, 314, '', 'nv-texto nv-mov nv-mono', 'start');
  // Móvil: «Bebida» con la flecha de lo que se bebe (o «sin agua») y, debajo, la sed, a la izquierda del grifo.
  const bebidaMovil = texto(424, 32, '', 'nv-texto nv-mov nv-mono', 'end');
  const sedMovil = texto(424, 54, '', 'nv-texto nv-texto-tenue nv-mov nv-sed-movil nv-mono', 'end');
  // Móvil: nombre de cada depósito y su flecha (subir y bajar nunca solo por color).
  const aMovil = (x: number, nombre: string) => {
    const flechaTxt = s('tspan', { x, dy: 24, class: 'nv-mono nv-flecha-movil' });
    return { nodo: s('text', { x, y: 275, 'text-anchor': 'middle', class: 'nv-texto nv-mov nv-nombre-movil' }, nombre, flechaTxt), flechaTxt };
  };
  const rC = aMovil(135, 'Células');
  const rI = aMovil(322, 'Intersticio');
  const rP = aMovil(442, 'Plasma');
  const estadoCerebroMovil = texto(cx, 302, '', 'nv-texto nv-mov', 'middle');
  const textoAdaptacionMovil = texto(715, 335, '', 'nv-texto nv-mov nv-adapt-movil', 'middle');
  const chipAdaptacionMovil = s('rect', { x: 640, y: 317, width: 150, height: 26, rx: 13, class: 'nv-chip-adaptacion nv-mov' });
  const gotasBebida = s('g', { class: 'nv-bebida' }, ...[0, 1, 2].map(() => s('path', { d: GOTA(442, 40), class: 'nv-anim nv-caer' })));
  const sinAgua = s('g', { class: 'nv-sin-agua' },
    s('path', { d: 'M442 40v24', class: 'nv-sin-agua-linea' }),
    texto(462, 34, 'sin agua', 'nv-texto nv-fuerte nv-esc'),
  );
  const perdidas = s('g', { class: 'nv-perdidas' },
    s('g', { class: 'nv-perdidas-flujo' },
      s('path', { d: 'M272 250v50', class: 'nv-tubo-borde' }),
      s('path', { d: 'M272 250v50', class: 'nv-tubo' }),
      // N7c: gotas con su sodio (cuatro puntos), frente al sudor (uno).
      ...[0, 1].map(() => s('g', { transform: 'translate(272 307)' }, s('g', { class: 'nv-anim nv-caer nv-gota-perdidas' },
        s('path', { d: GOTA_SODIO, class: 'nv-gota-perdidas-forma' }),
        ...SODIO_PERDIDAS.map(([x, y]) => s('circle', { cx: x, cy: y, r: 1.2, class: 'nv-gota-sodio-perdidas' })),
      ))),
    ),
    texto(282, 342, 'pérdidas digestivas: agua y sodio', 'nv-texto nv-pequeno nv-esc'),
    texto(286, 330, 'pérdidas digestivas', 'nv-texto nv-mov nv-perdidas-movil', 'start'),
  );
  // N7c: sudor (vista-n7.md). Sale de la pared del plasma (el extracelular), sube por un conducto y atraviesa la piel.
  const conductoBorde = s('path', { class: 'nv-sudor-tubo-borde' });
  const conductoLuz = s('path', { class: 'nv-sudor-tubo' });
  const gotasSudor = POROS_SUDOR.flatMap((y) => [0, 1].map(() =>
    s('g', { transform: `translate(571 ${y + 1})` }, s('g', { class: 'nv-anim nv-caer' },
      s('path', { d: GOTA_SODIO, class: 'nv-gota-sudor' }),
      ...SODIO_SUDOR.map(([x, yy]) => s('circle', { cx: x, cy: yy, r: 1.5, class: 'nv-gota-sodio-sudor' })),
    ))));
  const fSudor = s('tspan', { class: 'nv-mono' });
  const sudorMovil = texto(494, 46, '', 'nv-texto nv-mov nv-mono');
  const sudor = s('g', { class: 'nv-sudor' },
    s('rect', { x: 550, y: 96, width: 8, height: 90, rx: 2, class: 'nv-piel' }),
    conductoBorde,
    conductoLuz,
    ...gotasSudor,
    s('text', { x: 496, y: 60, class: 'nv-texto nv-esc' }, 'Sudor ', fSudor),
    texto(496, 74, 'lleva poco sodio', 'nv-texto nv-texto-tenue nv-once nv-esc'),
    texto(554, 91, 'piel', 'nv-texto nv-texto-tenue nv-diminuto nv-esc', 'middle'),
    sudorMovil,
    texto(494, 70, 'con poco sodio', 'nv-texto nv-texto-tenue nv-mov nv-sed-movil'),
  );
  const gotasOrina = [0, 1].map(() => s('path', { d: GOTA(528, 262), class: 'nv-anim nv-caer nv-gota-orina' }));
  const agujaOrina = s('rect', { y: 323, width: 2.5, height: 16, class: 'nv-ventana-aguja' });
  const sodioCerebro = s('path', { class: 'nv-sodio nv-sodio-cerebro' });
  const brazosFondo = s('path', { class: 'nv-brazo-borde' });
  const brazos = s('path', { class: 'nv-brazo' });
  const celula = s('circle', { cx, cy, class: 'nv-astrocito' });
  const nucleo = s('ellipse', { cx, cy, class: 'nv-nucleo' });
  const osmDentro = s('path', { class: 'nv-osmolito' });
  const osmFuera = s('path', { class: 'nv-osmolito-fuera nv-esc' });
  const osmFueraMovil = s('path', { class: 'nv-osmolito-fuera nv-osmolito-fuera-movil nv-mov' });
  // Móvil: «soltados» en letra grande, abajo a la izquierda del cráneo, y los rombos en dos filas a su derecha (sin tocar la célula ni el borde).
  const grupoFuera = s('g', {}, osmFuera, texto(766, 222, 'soltados', 'nv-texto nv-texto-tenue nv-pequeno nv-esc nv-soltados-esc', 'middle'),
    osmFueraMovil, texto(598, 270, 'soltados', 'nv-texto nv-texto-tenue nv-mov nv-soltados-movil'));
  const flechasCerebro = [0, 1, 2, 3].map((i) => s('g', {}, chevron('nv-anim nv-desliza', i * 0.4)));
  const aguaCerebro = s('g', { class: 'nv-flechas' }, ...flechasCerebro);
  const estadoCerebro = texto(cx, 304, '', 'nv-texto', 'middle');
  const chipAdaptacion = s('rect', { x: 596, y: 314, width: 188, height: 22, rx: 11, class: 'nv-chip-adaptacion' });
  const textoAdaptacion = texto(cx, 329, '', 'nv-texto nv-pequeno', 'middle');
  const grupoAdaptacion = s('g', { class: 'nv-esc' }, chipAdaptacion, textoAdaptacion);
  const grupoAdaptacionMovil = s('g', { class: 'nv-mov' }, chipAdaptacionMovil, textoAdaptacionMovil);

  const svg = s(
    'svg',
    { viewBox: `0 0 ${ANCHO} ${ALTO}`, role: 'img', class: 'vista-natremia-svg' },
    s('rect', { width: ANCHO, height: ALTO, class: 'nv-fondo' }),
    s('g', { class: 'nv-rotulos' },
      texto(20, 26, 'AGUA DEL CUERPO', 'nv-texto nv-titulo'),
      texto(cx, 26, 'CÉLULA DEL CEREBRO', 'nv-texto nv-titulo', 'middle'),
      s('text', { x: 424, y: 34, class: 'nv-texto', 'text-anchor': 'end' }, 'Bebida', fBebida),
      sedTexto,
    ),
    s('path', { d: 'M430 22h24v8h-8v6h-8v-6h-8z', class: 'nv-grifo' }),
    gotasBebida,
    sinAgua,
    // Célula (dentro de las células del cuerpo).
    s('rect', { x: 20, y: 70, width: 230, height: 180, rx: 14, class: 'nv-deposito nv-deposito-celula' }),
    liquidoC,
    s('rect', { x: 25, y: 75, width: 220, height: 170, rx: 10, class: 'nv-membrana' }),
    solutosC,
    // Intersticio.
    s('rect', { x: 262, y: 70, width: 120, height: 180, rx: 6, class: 'nv-deposito' }),
    liquidoI,
    ondas,
    sodioI,
    // Plasma (vaso).
    s('rect', { x: 394, y: 70, width: 96, height: 180, rx: 14, class: 'nv-deposito nv-vaso' }),
    liquidoP,
    s('rect', { x: 398.5, y: 72.5, width: 87, height: 175, rx: 12, class: 'nv-endotelio' }),
    sodioP,
    glucosa,
    // Lo normal.
    s('g', { class: 'nv-normal' },
      s('line', { x1: 22, y1: NIVEL_NORMAL, x2: 248, y2: NIVEL_NORMAL }),
      s('line', { x1: 264, y1: NIVEL_NORMAL, x2: 380, y2: NIVEL_NORMAL }),
      s('line', { x1: 396, y1: NIVEL_NORMAL, x2: 488, y2: NIVEL_NORMAL }),
    ),
    chipEdema,
    aguaCelula,
    fuga,
    s('g', { class: 'nv-rotulos' },
      s('text', { x: 135, y: 270, 'text-anchor': 'middle', class: 'nv-texto' }, 'Dentro de las células ', fIC),
      s('text', { x: 322, y: 270, 'text-anchor': 'middle', class: 'nv-texto' }, 'Intersticio ', fInt),
      texto(442, 270, 'Plasma', 'nv-texto', 'middle'),
      s('text', { x: 442, y: 285, 'text-anchor': 'middle', class: 'nv-texto nv-texto-tenue nv-pequeno' }, 'circulante ', fVce),
      s('path', { d: 'M264 293v6h224v-6', class: 'nv-llave' }),
      s('text', { x: 376, y: 315, 'text-anchor': 'middle', class: 'nv-texto nv-texto-tenue nv-pequeno' }, 'volumen extracelular ', fVec),
    ),
    perdidas,
    // Riñón y orina.
    s('path', { d: 'M490 226C505 226 510 232 516 238', class: 'nv-ureter' }),
    s('path', { d: 'M516 238c0-8 10-10 14-6c2 2 2 5 6 5c6 0 8 6 6 11c-2 6-10 8-16 6c-6-2-10-8-10-16z', class: 'nv-rinon' }),
    s('g', { class: 'nv-orina' }, ...gotasOrina),
    s('g', { class: 'nv-rotulos' },
      texto(546, 268, 'Orina', 'nv-texto'),
      diuresisTexto,
      texto(498, 356, 'diluida', 'nv-texto nv-texto-tenue nv-diminuto'),
      texto(594, 356, 'concentrada', 'nv-texto nv-texto-tenue nv-diminuto', 'end'),
    ),
    s('g', { class: 'nv-escala-orina' },
      s('rect', { x: 498, y: 322, width: 96, height: 18, rx: 4, class: 'nv-ventana-marco' }),
      s('rect', { x: 500, y: 324, width: 92, height: 14, rx: 3, class: 'nv-ventana-fondo' }),
      s('g', { class: 'nv-ventana-marcas' }, ...[502, 524, 546, 568, 590].map((x) => s('line', { x1: x, y1: 325, x2: x, y2: x === 546 ? 331 : 329 }))),
      agujaOrina,
    ),
    s('g', { class: 'nv-mov-grupo' }, orinaMovil, bebidaMovil, sedMovil, rC.nodo, rI.nodo, rP.nodo, estadoCerebroMovil),
    sudor,
    // Cerebro.
    s('path', { d: 'M585 150A108 108 0 0 1 795 150L795 284L585 284Z', class: 'nv-craneo-fondo' }),
    sodioCerebro,
    s('path', { d: 'M585 150A108 108 0 0 1 795 150', class: 'nv-craneo' }),
    s('g', { class: 'nv-rotulos' }, texto(cx, 58, 'cráneo', 'nv-texto nv-texto-tenue nv-pequeno', 'middle')),
    brazosFondo,
    brazos,
    celula,
    nucleo,
    osmDentro,
    s('circle', { cx, cy, r: CEREBRO.r, class: 'nv-normal-circulo' }),
    grupoFuera,
    aguaCerebro,
    s('g', { class: 'nv-rotulos' }, estadoCerebro),
    grupoAdaptacion,
    grupoAdaptacionMovil,
    // Leyenda.
    s('g', { class: 'nv-rotulos nv-leyenda' },
      s('circle', { cx: 24, cy: 364, r: 3, class: 'nv-sodio' }), texto(32, 368, 'sodio', 'nv-texto nv-texto-tenue nv-pequeno'),
      s('path', { d: 'M80 359.5l3.9 2.25v4.5L80 368.5l-3.9-2.25v-4.5z', class: 'nv-glucosa' }), texto(90, 368, 'glucosa', 'nv-texto nv-texto-tenue nv-pequeno'),
      s('path', { d: 'M150 360l4 4-4 4-4-4z', class: 'nv-osmolito' }), texto(160, 368, 'osmolitos', 'nv-texto nv-texto-tenue nv-pequeno'),
      s('circle', { cx: 226, cy: 364, r: 2.4, class: 'nv-solutos' }), texto(234, 368, 'solutos de la célula', 'nv-texto nv-texto-tenue nv-pequeno'),
      s('line', { x1: 352, y1: 364, x2: 378, y2: 364, class: 'nv-normal-linea' }), texto(384, 368, 'nivel o tamaño normal', 'nv-texto nv-texto-tenue nv-pequeno'),
    ),
  );

  // Móvil: el dibujo se recorta a lo que tiene (sin la banda de rótulos y leyenda
  // del escritorio) para que llene el recuadro; los botones van en su propia fila,
  // encima del dibujo y sin taparlo (estilos.css, «Natremia en el móvil»).
  const ajustarCaja = () => {
    if (MOVIL.matches) {
      svg.setAttribute('viewBox', '14 14 782 340');
    } else svg.setAttribute('viewBox', `0 0 ${ANCHO} ${ALTO}`);
    raizMovil();
  };
  const raizMovil = () => raiz.classList.toggle('nv-movil', MOVIL.matches);

  // --- Botones: «Cómo leerla» y pausa ---
  const reducir = window.matchMedia('(prefers-reduced-motion: reduce)');
  let pausado = reducir.matches;
  const iconoPausa = s('path', { d: 'M4 2.5v9M10 2.5v9', class: 'icono-trazo', 'stroke-width': 2.2, 'stroke-linecap': 'round' });
  const iconoPlay = s('path', { d: 'M4 2.5v9l7-4.5z', class: 'icono-relleno' });
  const textoPausa = h('span', { class: 'texto-boton' });
  const botonPausa = h(
    'button',
    { type: 'button', class: 'boton boton-pausa' },
    s('svg', { width: 14, height: 14, viewBox: '0 0 14 14', 'aria-hidden': 'true' }, iconoPausa, iconoPlay),
    textoPausa,
  );
  const textoLeer = h(
    'p',
    { id: 'como-leer-vista', class: 'tenue pequeno', hidden: true },
    op.comoLeer,
  );
  const botonLeer = h(
    'button',
    { type: 'button', class: 'boton boton-leer', 'aria-expanded': 'false', 'aria-controls': 'como-leer-vista' },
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
  // Fase N6c: aviso de corrección rápida, justo bajo el dibujo y alineado con la célula del cerebro
  // (antes de la lista «Cómo leerla», que la página añade al final del cuerpo).
  const ranuraAviso = h('div', { class: 'nv-ranura-aviso', role: 'status', 'aria-live': 'polite' });
  const cuerpo = h('div', { class: 'vasos-cuerpo' }, h('figure', { class: 'figura-natremia' }, svg), ranuraAviso);
  const notaVasos = h(
    'p',
    { class: 'nota-vasos' },
    h('strong', {}, `${op.nota.titular} `),
    op.nota.texto,
  );
  const raiz = h(
    'div',
    { class: 'tarjeta vasos vista-natremia' },
    h('div', { class: 'tarjeta-cabecera' }, h('h2', { id: 't-vasos' }, 'Agua y sodio'), h('div', { class: 'botones-vasos' }, botonLeer, botonPausa)),
    textoLeer,
    cuerpo,
    notaVasos,
  );

  function aplicarPausa() {
    raiz.classList.toggle('pausada', pausado);
    textoPausa.textContent = pausado ? 'Reanudar' : 'Pausar';
    botonPausa.setAttribute('aria-label', pausado ? 'Reanudar la animación del agua' : 'Pausar la animación del agua');
    iconoPausa.style.display = pausado ? 'none' : '';
    iconoPlay.style.display = pausado ? '' : 'none';
  }
  botonPausa.addEventListener('click', () => {
    pausado = !pausado;
    aplicarPausa();
  });
  reducir.addEventListener('change', () => {
    pausado = reducir.matches;
    aplicarPausa();
  });
  aplicarPausa();
  ajustarCaja();
  MOVIL.addEventListener('change', ajustarCaja);
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(() => ajustarCaja()).observe(svg);

  const ver = (el: Element, si: boolean) => el.setAttribute('display', si ? 'inline' : 'none');
  /** Duración y retraso (negativo: desfasadas) de unas gotas. */
  const ritmo = (gotas: Element[], periodo: number) =>
    gotas.forEach((g, i) => g.setAttribute('style', `animation-duration: ${periodo}s; animation-delay: -${r1((periodo * i) / gotas.length)}s`));

  let ultimaBebida: { valor: number; texto?: string; retoOculta?: boolean } | undefined;
  let ultimoSudor: { valor: number; oculta?: boolean } | undefined;
  const vista: VistaCentral = {
    raiz,
    cuerpo,
    botonLeer,
    textoLeer,
    notaVasos,
    nombre: 'Agua y sodio',
    tituloLectura: 'Cómo leer la vista',
    etiquetaLista: 'Qué muestra la vista',
    resumen: '',
    valorLista: (de) => (de === 'bebida' ? ultimaBebida : de === 'sudor' ? ultimoSudor : undefined),
    ponerAviso(aviso) {
      ranuraAviso.replaceChildren(...(aviso ? [aviso] : []));
      raiz.classList.toggle('con-aviso', !!aviso);
    },
    poner(valores, ctx) {
      const calculado = calcularDibujo(op.modelo, op.bebida, valores, ctx.entradas, ctx.escala);
      // Y18 (revisión de la N8c): con la bebida oculta del reto, el grifo no da la respuesta.
      const oculta = !!ctx.bebidaOculta;
      const d = oculta ? neutralizarBebida(calculado) : calculado;
      // Depósitos.
      liquidoC.setAttribute('y', String(d.lvC));
      liquidoC.setAttribute('height', String(r1(247 - d.lvC)));
      liquidoI.setAttribute('y', String(d.lvI));
      liquidoI.setAttribute('height', String(r1(247 - d.lvI)));
      liquidoP.setAttribute('y', String(d.lvP));
      liquidoP.setAttribute('height', String(r1(247 - d.lvP)));
      ver(ondas, d.edema > 0.05);
      ondas.setAttribute('opacity', String(r1(d.edema)));
      ondas.setAttribute('transform', `translate(0 ${d.lvI})`);
      ver(chipEdema, d.rotuloEdema); // sin rótulo con un suero puesto (Q5, ver SUEROS en calculo.ts)
      ver(fuga, d.edema > 0.05);
      // Partículas: el sodio por densidad; los 40 solutos de la célula, fijos.
      sodioI.setAttribute('d', circulos(rejilla(265, d.lvI + 3, 114, 244 - d.lvI, d.paso, 1), 2.6));
      sodioP.setAttribute('d', circulos(rejilla(397, d.lvP + 3, 90, 244 - d.lvP, d.paso, 2), 2.6));
      solutosC.setAttribute('d', circulos(rejilla(23, d.lvC + 3, 224, 244 - d.lvC, Math.sqrt((224 * (247 - d.lvC)) / 40), 3), 2.1));
      let hex = '';
      for (let i = 0; i < d.glucosa; i++) {
        const enPlasma = i % 3 === 2;
        const arriba = enPlasma ? d.lvP : d.lvI;
        hex += hexagono(enPlasma ? 402 + azar(i, 11) * 80 : 270 + azar(i, 11) * 104, arriba + 8 + azar(i, 13) * Math.max(0, 236 - arriba), 4.5);
      }
      glucosa.setAttribute('d', hex);
      // Agua entre la célula y el extracelular.
      ver(aguaCelula, d.aguaCelula !== 0);
      aguaCelula.classList.toggle('quieto', d.aguaCelulaQuieta);
      [120, 165, 210].forEach((y, i) => giroCelula[i].setAttribute('transform', `translate(256 ${y}) rotate(${d.aguaCelula > 0 ? 0 : 180})`));
      // Bebida, orina y pérdidas.
      ver(gotasBebida, !d.sinAgua);
      ver(sinAgua, d.sinAgua);
      ritmo([...gotasBebida.children], d.periodoBebida);
      ritmo(gotasOrina, d.periodoOrina);
      for (const g of gotasOrina) g.setAttribute('fill', d.colorOrina);
      agujaOrina.setAttribute('x', String(r1(500 + d.concentracion * 88)));
      ver(perdidas, d.perdidas);
      ritmo([...perdidas.querySelectorAll('.nv-gota-perdidas')], d.periodoPerdidas);
      // Sudor: poros activos, conducto hasta el más alto y dos gotas por poro (la segunda, con medio periodo de retraso; 0,37 s más por poro).
      ver(sudor, d.sudor);
      conductoBorde.setAttribute('d', conductoSudor(d.porosSudor));
      conductoLuz.setAttribute('d', conductoSudor(d.porosSudor));
      gotasSudor.forEach((g, i) => {
        const poro = Math.floor(i / 2);
        ver(g, poro < d.porosSudor);
        g.firstElementChild!.setAttribute('style', `animation-duration: ${d.periodoSudor}s; animation-delay: -${r1(((i % 2) * d.periodoSudor) / 2 + poro * 0.37)}s`);
      });
      fSudor.textContent = d.valorSudor < SUDOR_SIN_FLECHA ? '' : flecha(d.valorSudor);
      sudorMovil.textContent = d.valorSudor < SUDOR_SIN_FLECHA ? 'Sudor' : `Sudor ${flecha(d.valorSudor)}`;
      ultimoSudor = d.sudor ? { valor: d.valorSudor } : { valor: 0, oculta: true };
      // Célula del cerebro.
      const largo = d.brazo;
      const trazo = [-158, -112, -62, -20, 28, 152]
        .map((a) => {
          const t = (a * Math.PI) / 180;
          return `M${cx} ${cy}L${r1(cx + largo * Math.cos(t))} ${r1(cy + largo * Math.sin(t))}`;
        })
        .join('');
      brazosFondo.setAttribute('d', trazo);
      brazos.setAttribute('d', trazo);
      celula.setAttribute('r', String(d.radio));
      nucleo.setAttribute('rx', String(r1(d.radio * 0.3)));
      nucleo.setAttribute('ry', String(r1(d.radio * 0.22)));
      sodioCerebro.setAttribute(
        'd',
        circulos(rejilla(590, 72, 200, 212, d.paso, 4).filter(([x, y]) => Math.hypot(x - cx, y - 176) < 104 && Math.hypot(x - cx, y - cy) > d.radio + 7 && y < 282), 2.4),
      );
      osmDentro.setAttribute('d', HUECOS.slice(0, d.osmolitosDentro).map(([f, a]) => {
        const t = (a * Math.PI) / 180;
        return rombo(cx + f * d.radio * Math.cos(t), cy + f * d.radio * Math.sin(t), 4);
      }).join(''));
      osmFuera.setAttribute('d', Array.from({ length: d.osmolitosFuera }, (_, i) => rombo(748 + (i % 4) * 12, 236 + Math.floor(i / 4) * 13, 4)).join(''));
      osmFueraMovil.setAttribute('d', Array.from({ length: d.osmolitosFuera }, (_, i) => rombo(716 + (i % 6) * 13, 257 + Math.floor(i / 6) * 14, 5)).join(''));
      ver(grupoFuera, d.osmolitosFuera > 0);
      ver(aguaCerebro, d.aguaCerebro !== 0);
      [-90, -10, 80, 170].forEach((a, i) => {
        const t = (a * Math.PI) / 180;
        const dist = d.radio + 12;
        flechasCerebro[i].setAttribute('transform', `translate(${r1(cx + dist * Math.cos(t))} ${r1(cy + dist * Math.sin(t))}) rotate(${d.aguaCerebro > 0 ? a + 180 : a})`);
      });
      estadoCerebro.textContent = `${d.estadoCerebro} ${flecha(valores.volCerebro ?? 0)}`;
      estadoCerebroMovil.textContent = estadoCerebro.textContent;
      ver(grupoAdaptacion, d.adaptacion !== '');
      textoAdaptacion.textContent = d.adaptacion;
      ver(grupoAdaptacionMovil, d.adaptacion !== '');
      textoAdaptacionMovil.textContent = d.adaptacion.startsWith('adaptada') ? 'adaptada' : d.adaptacion;
      chipAdaptacionMovil.classList.toggle('adaptada', d.adaptacion.startsWith('adaptada'));
      chipAdaptacion.classList.toggle('adaptada', d.adaptacion.startsWith('adaptada'));
      // Rótulos.
      rC.flechaTxt.textContent = flecha(d.vIC);
      rI.flechaTxt.textContent = flecha(d.vInt);
      rP.flechaTxt.textContent = flecha(valores.vce ?? 0);
      fIC.textContent = flecha(d.vIC);
      fInt.textContent = flecha(d.vInt);
      fVce.textContent = flecha(valores.vce ?? 0);
      fVec.textContent = flecha(valores.vec ?? 0);
      sedTexto.textContent = `sed ${flecha(valores.sed ?? 0)}`;
      const rb = rotulosBebida(d.ingesta, d.sinAgua, valores.sed ?? 0);
      fBebida.textContent = oculta ? ' ?' : d.sinAgua ? '' : ` ${flecha(valorBebida(d.ingesta))}`;
      fBebida.classList.toggle('nv-reto-oculta', oculta);
      ultimaBebida = oculta ? { valor: 0, texto: '?', retoOculta: true } : d.sinAgua ? { valor: -1, texto: 'sin agua' } : { valor: valorBebida(d.ingesta) };
      if (oculta) bebidaMovil.replaceChildren('Bebida ', s('tspan', { class: 'nv-reto-oculta' }, '?'));
      else bebidaMovil.textContent = rb.bebida;
      sedMovil.textContent = rb.sed;
      orinaMovil.textContent = `Orina ${flecha(valores.diuresis ?? 0)}`;
      diuresisTexto.textContent = `diuresis ${flecha(valores.diuresis ?? 0)}`;
      svg.setAttribute('aria-label', d.descripcion);
      vista.resumen = `Na ${flecha(valores.natremia ?? 0)} · extracelular ${flecha(valores.vec ?? 0)} · cerebro ${flecha(valores.volCerebro ?? 0)}`;
    },
  };
  return vista;
}
