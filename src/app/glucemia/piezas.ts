import { s } from '../dom';
import { COL, CORTE, f1, type DibujoGlucemia } from './calculo';

/**
 * Las seis piezas de la vista de la glucemia (fase G5; docs/glucemia/vista-g4.md,
 * decisiones 2 y 7–12), en coordenadas locales de su caja de 176 × 120 con el
 * puerto a la sangre a la derecha. **Sin texto dentro** y sin importar nada de
 * la disposición: es la condición para reutilizarlas en el rediseño común
 * (punto 9 del plan). Cada pieza crea sus formas una vez; `poner` solo cambia
 * atributos (lleno, punteado o `display`). Los caudales que se animan se
 * devuelven en `flujos` con su periodo; la vista los anima con Web Animations.
 */

export type Ids = { rayasResiste: string; punta: string; puntaIncretina: string };

export interface Flujo {
  el: SVGElement;
  /** Milisegundos por vuelta del trazo discontinuo; 0, quieto. */
  periodo: number;
}

export interface Pieza {
  g: SVGGElement;
  poner(d: DibujoGlucemia): void;
  /** Caudales y engranajes que se mueven, tras el último `poner`. */
  flujos(): Flujo[];
  /** El engranaje del hígado (gira) y su periodo. */
  giro?(): Flujo | null;
}

const ver = (el: Element, si: boolean) => el.setAttribute('display', si ? 'inline' : 'none');

export const hex = (x: number, y: number, r: number) => {
  let d = '';
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i;
    d += `${i ? 'L' : 'M'}${f1(x + r * Math.cos(a))} ${f1(y + r * Math.sin(a))}`;
  }
  return d + 'Z';
};
export const tri = (x: number, y: number, r: number) => `M${f1(x)} ${f1(y - r)}L${f1(x + r * 0.95)} ${f1(y + r * 0.7)}L${f1(x - r * 0.95)} ${f1(y + r * 0.7)}Z`;
export const rombo = (x: number, y: number, r: number) => `M${f1(x)} ${f1(y - r)}L${f1(x + r * 0.8)} ${f1(y)}L${f1(x)} ${f1(y + r)}L${f1(x - r * 0.8)} ${f1(y)}Z`;
export const cruz = (x: number, y: number, r: number) => `M${f1(x - r)} ${f1(y)}H${f1(x + r)}M${f1(x)} ${f1(y - r)}V${f1(y + r)}`;
/** Puntos repartidos a lo largo de una recta. */
export const aLoLargo = (n: number, x0: number, y0: number, x1: number, y1: number): [number, number][] =>
  Array.from({ length: n }, (_, i) => [f1(x0 + ((i + 0.5) / n) * (x1 - x0)), f1(y0 + ((i + 0.5) / n) * (y1 - y0))]);

/** Reloj: «en esta escala aún no se mueve». */
export function reloj(x: number, y: number, r = 6): SVGGElement {
  return s('g', { class: 'gl-reloj', 'aria-hidden': 'true' },
    s('circle', { cx: x, cy: y, r, fill: COL.fondo, stroke: COL.tenue, 'stroke-width': 1.4 }),
    s('path', { d: `M${x} ${y}V${f1(y - r * 0.65)}M${x} ${y}H${f1(x + r * 0.5)}`, stroke: COL.tenue, 'stroke-width': 1.4, 'stroke-linecap': 'round' }),
  );
}

/** Ranura de un recuento: llena (con su color) o vacía (punteada). */
function ranura(d: string, color: string) {
  const el = s('path', { d });
  return {
    el,
    llena(si: boolean) {
      el.setAttribute('fill', si ? color : 'none');
      el.setAttribute('stroke', si ? COL.fondo : COL.vacio);
      el.setAttribute('stroke-dasharray', si ? 'none' : '2 2');
    },
  };
}

/** Fila de ranuras (llaves, triángulos): las `n` primeras llenas. */
function dock(xs: number[], y: number, forma: (x: number, y: number, r: number) => string, color: string, r: number) {
  const rs = xs.map((x) => ranura(forma(x, y, r), color));
  return { els: rs.map((x) => x.el), poner: (n: number) => rs.forEach((x, i) => x.llena(i < n)) };
}

/** Caudal: la vía (tenue) y el trazo discontinuo que avanza. */
function caudal(d: string, color: string, punta?: string) {
  const base = s('path', { d, stroke: color, fill: 'none', 'stroke-linecap': 'round', opacity: 0.45 });
  const flujo = s('path', { d, stroke: color, fill: 'none', 'stroke-dasharray': '5 4', class: 'gl-flujo', 'marker-end': punta ? `url(#${punta})` : undefined });
  const g = s('g', {}, base, flujo);
  let periodo = 0;
  return {
    g,
    poner(w: number, t: number) {
      ver(g, w > 0);
      base.setAttribute('stroke-width', String(w));
      flujo.setAttribute('stroke-width', String(w));
      periodo = w > 0 ? t : 0;
    },
    flujo: (): Flujo => ({ el: flujo, periodo }),
  };
}

/** Rayado de la resistencia sobre los receptores (opacidad 0,85 · rueda). */
function rayado(x: number, y: number, w: number, h: number, ids: Ids) {
  const el = s('rect', { x, y, width: w, height: h, rx: 3, fill: `url(#${ids.rayasResiste})`, stroke: COL.texto2, 'stroke-width': 1, 'stroke-dasharray': '3 2', class: 'gl-resiste' });
  return { el, poner: (op: number) => { ver(el, op > 0.02); el.setAttribute('opacity', String(op)); } };
}

// ───────────── Hígado: un depósito y dos grifos ─────────────
export function piezaHigado(ids: Ids): Pieza {
  const granulos = Array.from({ length: 20 }, (_, i) => {
    const fila = Math.floor(i / 4), col = i % 4, x = f1(31 + col * 11.3), y = 93 - fila * 14;
    const lleno = s('g', {}, s('circle', { cx: x, cy: y, r: 4.3, fill: COL.glucogeno }), s('circle', { cx: x, cy: y, r: 1.4, fill: '#7A5420' }));
    const vacio = s('circle', { cx: x, cy: y, r: 4.3, fill: 'none', stroke: COL.vacio, 'stroke-width': 1, 'stroke-dasharray': '2 2' });
    return { lleno, vacio };
  });
  const relojG = reloj(80, 32);
  const grifo1 = caudal('M74 46C118 46 150 46 180 57', COL.glucosa);
  const grifo2 = caudal('M124 74C150 74 162 66 180 62', COL.glucosa);
  let dientes = '';
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    dientes += `M${f1(112 + 10 * Math.cos(a))} ${f1(74 + 10 * Math.sin(a))}L${f1(112 + 15 * Math.cos(a))} ${f1(74 + 15 * Math.sin(a))}`;
  }
  const engranaje = s('g', { class: 'gl-engranaje' },
    s('circle', { cx: 112, cy: 74, r: 11, fill: '#4A1E1C', stroke: COL.membrana, 'stroke-width': 1.6 }),
    s('path', { d: dientes, stroke: COL.membrana, 'stroke-width': 4, 'stroke-linecap': 'round' }),
    s('circle', { cx: 112, cy: 74, r: 3.5, fill: COL.membrana }),
  );
  const ag = caudal('M180 80C156 80 140 86 122 90', COL.grasa);
  const cetonas = caudal('M98 102C130 102 156 100 180 94', COL.cetona);
  const rombos = aLoLargo(4, 112, 102, 172, 96).map(([x, y]) => s('path', { d: rombo(x, y, 4), fill: COL.cetona, stroke: COL.fondo, 'stroke-width': 0.8 }));
  const resiste = rayado(84, 0, 46, 14, ids);
  const llaves = dock([90, 101, 112, 123], 7, hex, COL.insulina, 4.6);
  const triangulos = dock([139, 150, 161, 172], 7.5, tri, COL.glucagon, 5);
  let giro = 0;
  const g = s('g', {},
    s('path', { d: 'M8 54C6 26 46 16 98 16C140 16 170 24 170 42C170 60 150 76 118 92C88 107 58 116 36 112C16 108 9 86 8 54Z', fill: COL.higado, stroke: COL.higadoBorde, 'stroke-width': 2 }),
    s('rect', { x: 22, y: 30, width: 52, height: 72, rx: 8, fill: '#3A1715', stroke: COL.glucogeno, 'stroke-width': 1.2, opacity: 0.95 }),
    ...granulos.flatMap((x) => [x.lleno, x.vacio]),
    s('path', { d: `M24 ${f1(102 - 72 * 0.55)}H72`, stroke: COL.texto, 'stroke-width': 1, 'stroke-dasharray': '1.5 2.5', opacity: 0.8 }),
    relojG,
    grifo1.g, grifo2.g, engranaje, ag.g,
    s('path', { d: 'M84 92h8v4l6 10h-20l6-10z', fill: '#3A2240', stroke: COL.cetona, 'stroke-width': 1.4 }),
    cetonas.g, ...rombos,
    resiste.el, ...llaves.els, ...triangulos.els,
  );
  return {
    g,
    poner(d) {
      const h = d.higado;
      granulos.forEach((x, i) => { ver(x.lleno, i < h.granulos); ver(x.vacio, i >= h.granulos); });
      ver(relojG, h.reloj);
      grifo1.poner(h.wGlucogenolisis, h.tGlucogenolisis);
      grifo2.poner(h.wGluconeogenesis, h.tGluconeogenesis);
      ag.poner(h.wAG, h.tAG);
      cetonas.poner(h.wCetonas, h.tCetonas);
      rombos.forEach((r, i) => ver(r, i < h.rombos));
      resiste.poner(h.resistencia);
      llaves.poner(h.insulina);
      triangulos.poner(h.glucagon);
      giro = h.giro;
    },
    flujos: () => [grifo1.flujo(), grifo2.flujo(), ag.flujo(), cetonas.flujo()],
    giro: () => ({ el: engranaje, periodo: giro }),
  };
}

// ───────────── Páncreas: el islote con lupa ─────────────
export function piezaPancreas(ids: Ids): Pieza {
  const cx = 86, cy = 58, R = 44;
  const alfas = Array.from({ length: 7 }, (_, i) => {
    const a = (i * 2 * Math.PI) / 7 - Math.PI / 2, x = f1(cx + 33 * Math.cos(a)), y = f1(cy + 33 * Math.sin(a));
    return s('g', {}, s('circle', { cx: x, cy: y, r: 7, fill: COL.glucagon, opacity: 0.85 }), s('circle', { cx: x, cy: y, r: 2, fill: '#5A2A1C' }));
  });
  const sitios: [number, number][] = [[cx, cy]];
  for (let i = 0; i < 7; i++) {
    const a = (i * 2 * Math.PI) / 7;
    sitios.push([f1(cx + 16 * Math.cos(a)), f1(cy + 16 * Math.sin(a))]);
  }
  const betas = sitios.map(([x, y]) => ({
    viva: s('g', {}, s('circle', { cx: x, cy: y, r: 7, fill: COL.insulina }), s('circle', { cx: x, cy: y, r: 2, fill: '#1F4A3A' })),
    perdida: s('g', {},
      s('circle', { cx: x, cy: y, r: 6.5, fill: 'none', stroke: COL.vacio, 'stroke-width': 1.2, 'stroke-dasharray': '2 2' }),
      s('path', { d: `M${x - 3} ${y - 3}l6 6m0-6l-6 6`, stroke: COL.vacio, 'stroke-width': 1.2 })),
    // G8b (T1): en un reto sin corregir, contorno sin relleno: no dice cuántas quedan.
    neutra: s('circle', { cx: x, cy: y, r: 6.5, fill: 'none', stroke: COL.texto, 'stroke-width': 1.2, opacity: 0.6 }),
  }));
  // Las que se pierden primero, repartidas (no todas de un lado).
  const ORDEN = [0, 4, 1, 6, 3, 7, 2, 5];
  const insulina = dock([140, 151, 162, 173], 44, hex, COL.insulina, 4.6);
  const glucagon = dock([140, 151, 162, 173], 74, tri, COL.glucagon, 5);
  const incretinas = s('path', { d: 'M180 100C156 104 132 104 118 94', stroke: COL.incretina, fill: 'none', 'stroke-dasharray': '5 4', class: 'gl-flujo', 'marker-end': `url(#${ids.puntaIncretina})` });
  const cruces = aLoLargo(3, 170, 101, 136, 102).map(([x, y]) => s('path', { d: cruz(x, y - 6, 3.2), stroke: COL.incretina, 'stroke-width': 1.8 }));
  const grupoIncretinas = s('g', {}, incretinas, ...cruces);
  let conIncretinas = false;
  const g = s('g', {},
    s('path', { d: 'M2 100C8 88 24 88 36 94C48 100 50 112 40 116C24 120 4 114 2 100Z', fill: COL.pancreas, stroke: COL.pancreasBorde, 'stroke-width': 1.5 }),
    s('circle', { cx: 30, cy: 100, r: 4, fill: 'none', stroke: COL.texto, 'stroke-width': 1.2 }),
    s('path', { d: `M33 97L${cx - 30} ${cy + 32}M27 97L${cx - 41} ${cy + 15}`, stroke: COL.texto, 'stroke-width': 1, 'stroke-dasharray': '2 2', opacity: 0.7 }),
    s('circle', { cx, cy, r: R, fill: COL.islote, stroke: COL.texto, 'stroke-width': 2 }),
    ...alfas,
    ...betas.flatMap((b) => [b.viva, b.perdida, b.neutra]),
    ...insulina.els, ...glucagon.els,
    grupoIncretinas,
  );
  return {
    g,
    poner(d) {
      const p = d.pancreas;
      const vivas = new Set(ORDEN.slice(0, p.betaVivas));
      betas.forEach((b, i) => {
        ver(b.viva, !p.betaNeutras && vivas.has(i));
        ver(b.perdida, !p.betaNeutras && !vivas.has(i));
        ver(b.neutra, p.betaNeutras);
      });
      insulina.poner(p.insulina);
      glucagon.poner(p.glucagon);
      conIncretinas = p.incretinas > 0.02;
      ver(grupoIncretinas, conIncretinas);
      incretinas.setAttribute('stroke-width', String(f1(1 + 2.5 * p.incretinas)));
      const n = Math.max(1, Math.round(3 * p.incretinas));
      cruces.forEach((c, i) => ver(c, i < n));
    },
    flujos: () => [{ el: incretinas, periodo: conIncretinas ? 1200 : 0 }],
  };
}

// ───────────── Intestino ─────────────
export function piezaIntestino(): Pieza {
  const estomago = s('path', { d: 'M14 16C40 4 72 10 74 30C76 50 56 58 42 54C28 50 16 40 14 16Z', 'stroke-width': 1.6, stroke: COL.estomagoBorde });
  const TUBO = 'M44 56C44 70 20 70 20 84C20 98 60 98 60 84C60 72 96 72 96 86C96 100 130 100 130 86C130 74 112 68 122 60';
  const luz = s('path', { d: TUBO, 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round' });
  const SITIOS: [number, number][] = [[30, 22], [44, 18], [58, 22], [36, 34], [52, 32], [64, 38], [20, 84], [40, 94], [78, 74], [112, 98]];
  const bocados = SITIOS.map(([x, y]) => s('circle', { cx: x, cy: y, r: 3.6 }));
  const salida = caudal('M124 60C146 60 162 60 180 60', COL.glucosa);
  const incretinas = s('path', { d: 'M80 40C120 40 150 40 180 40', stroke: COL.incretina, fill: 'none', 'stroke-dasharray': '5 4', class: 'gl-flujo' });
  const cruces = aLoLargo(3, 96, 40, 172, 40).map(([x, y]) => s('path', { d: cruz(x, y - 7, 3.2), stroke: COL.incretina, 'stroke-width': 1.8 }));
  const grupoIncretinas = s('g', {}, incretinas, ...cruces);
  let conIncretinas = false;
  const g = s('g', {},
    estomago,
    s('path', { d: TUBO, stroke: COL.intestino, 'stroke-width': 14, fill: 'none', 'stroke-linecap': 'round' }),
    luz,
    ...bocados,
    salida.g,
    grupoIncretinas,
  );
  return {
    g,
    poner(d) {
      const t = d.intestino;
      const vacio = t.ayunoActivo;
      estomago.setAttribute('fill', vacio ? '#3A2420' : COL.estomago);
      estomago.setAttribute('stroke-dasharray', vacio ? '4 3' : 'none');
      luz.setAttribute('stroke', vacio ? '#2A1A18' : COL.luz);
      // Bocados de la comida (glucosa): llenos en «Minutos»; en otra escala, solo el contorno.
      const llenos = t.comidaActiva > 0.02;
      bocados.forEach((b, i) => {
        ver(b, i < t.bocados);
        b.setAttribute('fill', llenos ? COL.glucosa : 'none');
        b.setAttribute('stroke', llenos ? 'none' : COL.texto2);
        b.setAttribute('stroke-width', '1');
        b.setAttribute('stroke-dasharray', llenos ? 'none' : '2 2');
      });
      salida.poner(t.wSalida, t.tSalida);
      conIncretinas = t.wIncretinas > 0;
      ver(grupoIncretinas, conIncretinas);
      incretinas.setAttribute('stroke-width', String(t.wIncretinas));
    },
    flujos: () => [salida.flujo(), { el: incretinas, periodo: conIncretinas ? 1200 : 0 }],
  };
}

// ───────────── Grasa: adipocitos con su gota ─────────────
export function piezaGrasa(ids: Ids): Pieza {
  const CELULAS: [number, number][] = [[26, 38], [64, 28], [102, 38], [38, 82], [78, 80], [116, 82]];
  const gotas = CELULAS.map(([x, y]) => s('circle', { cx: x, cy: y, fill: COL.grasa, opacity: 0.9 }));
  const salida = caudal('M132 60C150 60 164 62 180 64', COL.grasa);
  const acidos = aLoLargo(3, 138, 60, 174, 63).map(([x, y]) => s('ellipse', { cx: x, cy: y - 7, rx: 3.6, ry: 2, fill: COL.grasa }));
  const resiste = rayado(132, 0, 46, 15, ids);
  const llaves = dock([138, 149, 160, 171], 7.5, hex, COL.insulina, 4.6);
  const g = s('g', {},
    s('path', { d: 'M6 20C30 4 120 4 140 16C150 40 150 96 136 108C110 118 30 118 10 106C2 80 2 40 6 20Z', fill: COL.adiposo, stroke: '#6B5A44', 'stroke-width': 1.2 }),
    ...CELULAS.flatMap(([x, y], i) => [
      s('circle', { cx: x, cy: y, r: 19, fill: '#2A221A', stroke: COL.adipocito, 'stroke-width': 1.4 }),
      gotas[i],
      s('ellipse', { cx: x + 13, cy: y + 11, rx: 3, ry: 2, fill: '#6B5A44' }),
    ]),
    salida.g, ...acidos, resiste.el, ...llaves.els,
  );
  return {
    g,
    poner(d) {
      const a = d.grasa;
      for (const x of gotas) x.setAttribute('r', String(a.rGota));
      salida.poner(a.wAG, a.tAG);
      acidos.forEach((x, i) => ver(x, i < Math.min(3, a.acidos)));
      resiste.poner(a.resistencia);
      llaves.poner(a.insulina);
    },
    flujos: () => [salida.flujo()],
  };
}

// ───────────── Músculo: seis puertas GLUT4 ─────────────
export function piezaMusculo(ids: Ids): Pieza {
  const fibras = [20, 50, 80].flatMap((y) => {
    let estrias = '';
    for (let x = 18; x < 132; x += 7) estrias += `M${x} ${y + 4}V${y + 23}`;
    return [
      s('rect', { x: 6, y, width: 134, height: 27, rx: 13, fill: COL.musculo, stroke: COL.estria, 'stroke-width': 1 }),
      s('path', { d: estrias, stroke: COL.estria, 'stroke-width': 1.2 }),
    ];
  });
  const puertas = Array.from({ length: 6 }, (_, i) => {
    const y = 20 + 15 * i;
    return {
      abierta: s('g', {},
        s('rect', { x: 144, y, width: 6, height: 11, fill: COL.fondo }),
        s('path', { d: `M142 ${y}H152M142 ${y + 11}H152`, stroke: COL.membrana, 'stroke-width': 2 }),
        s('circle', { cx: 139, cy: y + 5.5, r: 3, fill: COL.glucosa })),
      cerrada: s('rect', { x: 143.5, y, width: 7, height: 11, rx: 1.5, fill: COL.membrana }),
    };
  });
  const entrada = caudal('M180 60H154', COL.glucosa);
  const resiste = rayado(154, 18, 24, 86, ids);
  const llaves = [28, 44, 76, 92].map((y) => ranura(hex(163, y, 4.6), COL.insulina));
  const g = s('g', {},
    ...fibras,
    s('path', { d: 'M147 14V112', stroke: COL.membrana, 'stroke-width': 2.2 }),
    ...puertas.flatMap((p) => [p.abierta, p.cerrada]),
    entrada.g, resiste.el, ...llaves.map((l) => l.el),
  );
  return {
    g,
    poner(d) {
      const m = d.musculo;
      puertas.forEach((p, i) => { ver(p.abierta, i < m.abiertas); ver(p.cerrada, i >= m.abiertas); });
      entrada.poner(m.wEntrada, m.tEntrada);
      resiste.poner(m.resistencia);
      llaves.forEach((l, i) => l.llena(i < m.insulina));
      for (const l of llaves) l.el.setAttribute('stroke-width', '1');
    },
    flujos: () => [entrada.flujo()],
  };
}

// ───────────── Riñón (rebosadero) y suprarrenal ─────────────
export function piezaRinon(): Pieza {
  const rayos = [40, 47, 54, 61].map((x) => s('path', { d: `M${x} 12l-3 -4l4 -2l-3 -5`, stroke: COL.acento, 'stroke-width': 1.8, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  const cortisol = ([[22, 26], [16, 16], [24, 7], [80, 26], [86, 16], [78, 7]] as const).map(([x, y]) => s('circle', { cx: x, cy: y, r: 3, fill: COL.corteza, stroke: COL.fondo, 'stroke-width': 0.8 }));
  const relojC = reloj(92, 30);
  const glomerulos = ([[32, 58], [26, 78], [38, 94], [52, 50]] as const).map(([x, y]) => ({
    vivo: s('circle', { cx: x, cy: y, r: 5, fill: COL.rinonBorde, stroke: COL.texto, 'stroke-width': 1 }),
    apagado: s('g', {},
      s('circle', { cx: x, cy: y, r: 5, fill: 'none', stroke: COL.vacio, 'stroke-width': 1.2, 'stroke-dasharray': '2 2' }),
      s('path', { d: `M${x - 3} ${y - 3}l6 6m0-6l-6 6`, stroke: COL.vacio, 'stroke-width': 1.1 })),
  }));
  const Y0 = 22, ALTO = 88;
  const yU = f1(Y0 + ALTO * (1 - (CORTE.umbralRinon + 1) / 2));
  const yNormal = f1(Y0 + ALTO / 2);
  const nivel = s('rect', { x: 105.5, width: 27, rx: 2, fill: COL.glucosa, opacity: 0.85 });
  const rebose = caudal(`M100 ${yU}C94 ${yU} 94 ${yU + 20} 94 112`, COL.glucosa);
  const gotas = [20, 36, 52, 68].map((x) => ({
    g: s('g', {},
      s('path', { d: `M${x} 106c-4 6-5 8-5 10a5 5 0 0 0 10 0c0-2-1-4-5-10z`, fill: COL.orina, stroke: COL.fondo, 'stroke-width': 0.8 })),
    glucosa: s('circle', { cx: x, cy: 116, r: 2.2, fill: COL.glucosa, stroke: '#7A6A20', 'stroke-width': 0.6 }),
  }));
  for (const x of gotas) x.g.append(x.glucosa);
  const g = s('g', {},
    s('path', { d: 'M28 34C30 18 46 10 60 14C72 18 76 28 72 36Z', fill: COL.corteza, stroke: '#A88A48', 'stroke-width': 1.2 }),
    s('ellipse', { cx: 51, cy: 26, rx: 9, ry: 4.5, fill: COL.medula }),
    ...rayos, ...cortisol, relojC,
    s('path', { d: 'M48 38C72 36 88 52 86 66C84 70 76 70 74 74C72 79 82 82 84 88C82 100 68 106 48 104C24 102 12 88 14 72C16 52 26 40 48 38Z', fill: COL.rinon, stroke: COL.rinonBorde, 'stroke-width': 1.8 }),
    ...glomerulos.flatMap((x) => [x.vivo, x.apagado]),
    s('rect', { x: 104, y: Y0, width: 30, height: ALTO, rx: 4, fill: '#211A17', stroke: COL.texto2, 'stroke-width': 1.4 }),
    nivel,
    s('path', { d: `M104 ${yNormal}H134`, stroke: COL.fondo, 'stroke-width': 1.2, 'stroke-dasharray': '1.5 2.5' }),
    s('path', { d: `M104 ${yNormal}H134`, stroke: COL.texto, 'stroke-width': 0.8, 'stroke-dasharray': '1.5 2.5', transform: 'translate(0 -1.2)', opacity: 0.7 }),
    s('path', { d: `M98 ${yU}H138`, stroke: COL.acento, 'stroke-width': 1.6, 'stroke-dasharray': '5 3' }),
    s('path', { d: `M104 ${yU - 4}L98 ${yU}L104 ${yU + 4}`, fill: COL.acento }),
    s('path', { d: 'M180 64H134', stroke: '#7A2A2A', 'stroke-width': 6 }),
    rebose.g,
    ...gotas.map((x) => x.g),
  );
  return {
    g,
    poner(d) {
      const r = d.rinon;
      rayos.forEach((x, i) => ver(x, i < r.rayos));
      cortisol.forEach((x, i) => ver(x, i < r.cortisol));
      ver(relojC, r.relojCortisol);
      glomerulos.forEach((x, i) => { const vivo = i < 4 - r.apagados; ver(x.vivo, vivo); ver(x.apagado, !vivo); });
      const yN = f1(Y0 + ALTO * (1 - r.nivel));
      nivel.setAttribute('y', String(yN));
      nivel.setAttribute('height', String(Math.max(0, f1(Y0 + ALTO - yN - 1.5))));
      rebose.poner(r.rebosa ? r.wRebose : 0, r.tRebose);
      gotas.forEach((x, i) => { ver(x.g, i < r.gotas); ver(x.glucosa, r.glucosaEnOrina); });
    },
    flujos: () => [rebose.flujo()],
  };
}
