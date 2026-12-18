import { h, s } from './dom';
import { basesCelulares, migradas, urlProceso } from './biokinema';
import { crearVisor } from './visor-biokinema';

/**
 * Animaciones del mecanismo celular de las fichas (hito 3d; antes «fuera de
 * la v1», punto 1 de docs/plan.md). Cada una es un SVG de 400 × 240 animado con
 * la Web Animations API: todas las pistas comparten duración, así la pausa y
 * los pasos resaltados van sincronizados.
 *
 * El detalle celular sale de la fisiología estándar y está pendiente de
 * revisión (se avisa debajo de cada animación).
 */

type Punto = [t: number, x: number, y: number, opacidad?: number];

interface Paso {
  texto: string;
  desde: number;
  hasta: number;
}

interface Definicion {
  titulo: string;
  descripcion: string;
  duracion: number;
  pasos: Paso[];
  nota: string;
  dibujar(svg: SVGSVGElement, pista: Pista): void;
}

interface Pista {
  /** Mueve un elemento dibujado en el origen por los puntos dados (posición absoluta). */
  ruta(el: SVGElement, puntos: Punto[], duracion?: number): void;
  /** Opacidad en el tiempo: pares [t, opacidad]. */
  opacidad(el: Element, puntos: [number, number][]): void;
  /** Cualquier propiedad animable (p. ej. fill). */
  propiedad(el: Element, frames: Keyframe[], duracion?: number): void;
}


/** Completa los extremos 0 y 1 repitiendo el primer y el último punto. */
function extremos<T extends { offset: number }>(frames: T[]): T[] {
  const r = [...frames].sort((a, b) => a.offset - b.offset);
  if (r[0].offset > 0) r.unshift({ ...r[0], offset: 0 });
  if (r[r.length - 1].offset < 1) r.push({ ...r[r.length - 1], offset: 1 });
  return r;
}

function trasladar(puntos: Punto[]): Keyframe[] {
  let ultima = 1;
  return extremos(
    puntos.map(([t, x, y, o]) => {
      if (o !== undefined) ultima = o;
      return { offset: t, transform: `translate(${x}px, ${y}px)`, opacity: ultima };
    }),
  );
}

const texto = (x: number, y: number, t: string, clase = 'an-texto', ancla: 'start' | 'middle' | 'end' = 'start') =>
  s('text', { x, y, class: clase, 'text-anchor': ancla }, t);

// ─────────────── Osmolitos cerebrales (natremia, fase N5) ───────────────

const frankStarling: Definicion = {
  titulo: 'La curva de Frank-Starling',
  descripcion:
    'Animación en tres pasos: a la izquierda, el ventrículo se llena más; a la derecha, dos curvas de lo que sale por latido según el llenado. En la sana, llenarse más da mucho más; en la del corazón dañado, más baja y plana, da poco y se queda en congestión.',
  duracion: 10000,
  pasos: [
    { texto: 'Poco llenado: los dos ventrículos sacan algo.', desde: 0, hasta: 0.25 },
    { texto: 'Se llena más (precarga ↑): el sano saca mucho más en cada latido.', desde: 0.25, hasta: 0.62 },
    { texto: 'El dañado, en su curva plana, saca poco: lo que no sale sube la presión de llenado.', desde: 0.62, hasta: 1 },
  ],
  nota: 'Esquema simplificado: las curvas son cualitativas, sin unidades.',
  dibujar(svg, p) {
    svg.append(s('rect', { x: 0, y: 0, width: 400, height: 240, class: 'an-fondo' }));
    // Ventrículo que se llena (izquierda).
    svg.append(s('ellipse', { cx: 80, cy: 118, rx: 34, ry: 54, fill: 'none', class: 'an-guia', 'stroke-dasharray': '2 4' }));
    const cavidad = s('g', { style: 'transform-box: fill-box; transform-origin: center' },
      s('ellipse', { cx: 80, cy: 118, rx: 34, ry: 54, class: 'an-cavidad' }),
    );
    svg.append(cavidad);
    p.propiedad(cavidad, [
      { offset: 0, transform: 'scale(0.82)' }, { offset: 0.25, transform: 'scale(0.82)' }, { offset: 0.5, transform: 'scale(1.2)' },
      { offset: 0.95, transform: 'scale(1.2)' }, { offset: 1, transform: 'scale(0.82)' },
    ]);
    svg.append(texto(80, 198, 'se llena más', 'an-texto', 'middle'));
    // Ejes y curvas (derecha): x 170–380, y 200–30.
    svg.append(s('path', { d: 'M170 30V200H385', class: 'an-eje' }));
    svg.append(s('path', { d: 'M172 190C230 120 270 60 380 44', class: 'an-curva-sana' }));
    svg.append(s('path', { d: 'M172 196C240 170 300 160 380 156', class: 'an-curva-danada' }));
    svg.append(
      texto(330, 38, 'sano', 'an-texto', 'middle'),
      texto(330, 148, 'dañado (plana)', 'an-texto', 'middle'),
      texto(385, 218, 'llenado (precarga) →', 'an-texto-tenue', 'end'),
      s('text', { transform: 'translate(160 30) rotate(-90)', 'text-anchor': 'end', class: 'an-texto-tenue' }, 'sale por latido →'),
    );
    // Puntos que suben por cada curva a la vez que se llena el ventrículo.
    const sano = s('circle', { r: 6, class: 'an-punto' });
    const danado = s('circle', { r: 6, class: 'an-punto' });
    svg.append(sano, danado);
    p.ruta(sano, [[0, 205, 150], [0.25, 205, 150], [0.5, 320, 58], [0.95, 320, 58], [1, 205, 150]]);
    p.ruta(danado, [[0, 205, 184], [0.25, 205, 184], [0.5, 320, 162], [0.95, 320, 162], [1, 205, 184]]);
    const congestion = texto(250, 186, 'lo que no sale: congestión', 'an-texto-acento', 'start');
    svg.append(congestion);
    p.opacidad(congestion, [[0, 0], [0.62, 0], [0.68, 1], [0.95, 1], [1, 0]]);
  },
};

export const animaciones: Record<string, Definicion> = { frankStarling };

/** Bloque de la ficha: título, botón de pausa, dibujo, pasos que se resaltan y aviso. */
export function crearAnimacion(id: string): { raiz: HTMLElement; detener(): void } | null {
  // Las que ya están en biokinema se enseñan con su visor (src/app/biokinema.ts).
  if (migradas[id]) return crearVisor(id);
  const def = animaciones[id];
  if (!def) return null;
  const lista: Animation[] = [];
  const pista: Pista = {
    ruta(el, puntos, duracion = def.duracion) {
      lista.push(el.animate(trasladar(puntos), { duration: duracion, iterations: Infinity }));
    },
    opacidad(el, puntos) {
      lista.push(el.animate(extremos(puntos.map(([offset, opacity]) => ({ offset, opacity }))), { duration: def.duracion, iterations: Infinity }));
    },
    propiedad(el, frames, duracion = def.duracion) {
      lista.push(el.animate(frames, { duration: duracion, iterations: Infinity }));
    },
  };
  const svg = s('svg', { viewBox: '0 0 400 240', role: 'img', 'aria-label': def.descripcion, class: 'animacion-svg' });
  def.dibujar(svg, pista);

  const pasos = def.pasos.map((paso) => {
    const li = h('li', {}, paso.texto);
    const apagado = 0.5;
    const frames: [number, number][] =
      paso.desde === 0
        ? [[0, 1], [paso.hasta - 0.01, 1], [paso.hasta, apagado], [1, apagado]]
        : [[0, apagado], [paso.desde - 0.01, apagado], [paso.desde, 1], [Math.min(1, paso.hasta) - 0.001, 1], [Math.min(1, paso.hasta), paso.hasta >= 1 ? 1 : apagado]];
    pista.opacidad(li, frames);
    return li;
  });

  const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let pausado = false;
  const iconoPausa = s('path', { d: 'M4 2.5v9M10 2.5v9', class: 'icono-trazo', 'stroke-width': 2.2, 'stroke-linecap': 'round' });
  const iconoPlay = s('path', { d: 'M4 2.5v9l7-4.5z', class: 'icono-relleno' });
  const boton = h(
    'button',
    { type: 'button', class: 'boton boton-icono' },
    s('svg', { width: 14, height: 14, viewBox: '0 0 14 14', 'aria-hidden': 'true' }, iconoPausa, iconoPlay),
  );
  function poner(p: boolean) {
    pausado = p;
    for (const a of lista) {
      if (p) a.pause();
      else a.play();
    }
    boton.setAttribute('aria-label', p ? 'Reanudar la animación' : 'Pausar la animación');
    boton.setAttribute('aria-pressed', String(p));
    iconoPausa.style.display = p ? 'none' : '';
    iconoPlay.style.display = p ? '' : 'none';
  }
  boton.addEventListener('click', () => poner(!pausado));
  if (reducir) {
    // Sin movimiento: se queda quieta en el último paso.
    for (const a of lista) a.currentTime = def.duracion * 0.9;
    poner(true);
  } else poner(false);

  const raiz = h(
    'section',
    { class: 'ficha-animacion', 'data-ia-apartado': `Animación «${def.titulo}»` },
    h('div', { class: 'ficha-animacion-cabecera' }, h('h3', {}, def.titulo), boton),
    svg,
    h('ol', { class: 'ficha-animacion-pasos' }, ...pasos),
    h('p', { class: 'ficha-aviso pequeno' }, def.nota),
  );
  // Base celular en biokinema (p. ej. el sarcómero bajo la curva de Frank-Starling).
  const base = basesCelulares[id];
  if (base) raiz.append(h('p', { class: 'ficha-aviso pequeno' }, h('a', { href: urlProceso(base), target: '_blank', rel: 'noopener' }, base.texto)));
  return {
    raiz,
    detener() {
      for (const a of lista) a.cancel();
    },
  };
}
