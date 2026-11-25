import { flecha } from '../motor/motor';
import { h, s } from './dom';
import { enPalabras, tono } from './formato';
import type { IndicadorPrincipal } from './vista-central';

export interface Indicador {
  raiz: HTMLElement | SVGElement;
  poner(v: number): void;
}

/**
 * Ventana de sintonía: escala de −1 a +1 con marca central más larga, nombre
 * dentro, flecha a la derecha y aguja vertical. Es un botón (abre la ficha).
 * `ancho` 160 para los mecanismos y 300 para las salidas.
 */
export function crearVentana(nombre: string, ancho: number, alPulsar: () => void): Indicador {
  const margen = 12;
  const util = ancho - 2 * margen;
  const marcas = ancho > 200 ? 11 : 9;
  const lineas = Array.from({ length: marcas }, (_, i) => {
    const x = margen + (i * util) / (marcas - 1);
    const central = i === (marcas - 1) / 2;
    return s('line', { x1: x, y1: 6, x2: x, y2: central ? 14 : 11, class: 'ventana-marca', 'stroke-width': central ? 2 : 1.2 });
  });
  const textoFlecha = s('text', { x: ancho - 10, y: 35, 'text-anchor': 'end', class: 'ventana-flecha' });
  // La aguja solo recorre la franja de la escala (arriba) y acaba en punta, para no
  // tapar el nombre ni la flecha, que van en la franja de abajo.
  const aguja = s('path', { d: 'M0 4h2.5v13l-1.25 3l-1.25-3z', class: 'ventana-aguja' });
  // Tema Clásico: vúmetro semicircular a la izquierda (medio anillo azul y ámbar,
  // aguja girada valor × 80°). En Retro está oculto.
  const VU = { cx: 22, cy: 37, r: 15 };
  const puntoVu = (grados: number) => {
    const a = (grados * Math.PI) / 180;
    return `${(VU.cx + VU.r * Math.sin(a)).toFixed(2)} ${(VU.cy - VU.r * Math.cos(a)).toFixed(2)}`;
  };
  const agujaVu = s('line', { x1: VU.cx, y1: VU.cy, x2: VU.cx, y2: VU.cy - VU.r - 1, class: 'vu-aguja', 'stroke-width': 1.8, 'stroke-linecap': 'round' });
  const vu = s(
    'g',
    { class: 'vu' },
    s('path', { d: `M${puntoVu(-90)} A${VU.r} ${VU.r} 0 0 1 ${puntoVu(0)}`, class: 'vu-baja', fill: 'none', 'stroke-width': 5 }),
    s('path', { d: `M${puntoVu(0)} A${VU.r} ${VU.r} 0 0 1 ${puntoVu(90)}`, class: 'vu-sube', fill: 'none', 'stroke-width': 5 }),
    agujaVu,
    s('circle', { cx: VU.cx, cy: VU.cy, r: 2.2, class: 'vu-eje' }),
  );
  const dibujo = s(
    'svg',
    { viewBox: `0 0 ${ancho} 44`, 'aria-hidden': 'true', class: 'ventana-svg' },
    s('rect', { width: ancho, height: 44, rx: 6, class: 'ventana-marco' }),
    s('rect', { x: 3, y: 3, width: ancho - 6, height: 38, rx: 4, class: 'ventana-cristal' }),
    ...lineas,
    s('text', { x: 10, y: 35, class: ancho > 200 ? 'ventana-nombre ancha' : 'ventana-nombre' }, nombre),
    textoFlecha,
    aguja,
    vu,
  );
  const boton = h('button', { type: 'button', class: ancho > 200 ? 'ventana ancha' : 'ventana' }, dibujo);
  boton.addEventListener('click', alPulsar);
  return {
    raiz: boton,
    poner(v) {
      const x = margen + ((Math.max(-1, Math.min(1, v)) + 1) / 2) * util - 1.25;
      aguja.style.transform = `translateX(${x.toFixed(1)}px)`;
      agujaVu.style.transform = `rotate(${(Math.max(-1, Math.min(1, v)) * 80).toFixed(1)}deg)`;
      textoFlecha.textContent = flecha(v);
      boton.dataset.tono = tono(v);
      boton.setAttribute('aria-label', `${nombre}: ${enPalabras(v)}. Abrir ficha`);
    },
  };
}

/** Dial de presión: esfera de 270°, zonas Baja · Normal · Alta, agujas PAS y PAD, PAM en el centro. */
/** `alAbrir` abre la ficha de la presión: el dial, la media; la leyenda, la sistólica o la diastólica. */
export function crearDial(alAbrir?: (id: 'pas' | 'pad' | 'pam') => void): {
  raiz: HTMLElement;
  /** `antes`: en una sesión de ejercicio, la presión de antes (agujas tenues). */
  poner(pas: number, pad: number, pam: number, antes?: { pas: number; pad: number }): void;
  /** Avisos «fuera de rango»: la leyenda de la sistólica o la diastólica, y el dial para la media. */
  marcarFuera(saturado: (id: string) => boolean, marcar: (el: Element, si: boolean) => void): void;
} {
  const C = 130;
  const marcas = Array.from({ length: 13 }, (_, i) =>
    s('line', {
      x1: C, y1: 22, x2: C, y2: i % 3 === 0 ? 36 : 30, class: 'dial-marca',
      'stroke-width': i % 3 === 0 ? 2.5 : 1.5, transform: `rotate(${-135 + i * 22.5} ${C} ${C})`,
    }),
  );
  const agujaPad = s('line', { x1: C, y1: C, x2: C, y2: 52, class: 'dial-aguja-pad', 'stroke-width': 5, 'stroke-linecap': 'round' });
  const agujaPas = s('line', { x1: C, y1: C, x2: C, y2: 40, class: 'dial-aguja-pas', 'stroke-width': 5, 'stroke-linecap': 'round' });
  // Fase 5: la presión de antes de la sesión, en trazo tenue.
  const antesPad = s('line', { x1: C, y1: C, x2: C, y2: 52, class: 'dial-aguja-antes dial-aguja-antes-pad', 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-dasharray': '6 5' });
  const antesPas = s('line', { x1: C, y1: C, x2: C, y2: 40, class: 'dial-aguja-antes dial-aguja-antes-pas', 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-dasharray': '6 5' });
  const agujasAntes = s('g', { class: 'dial-antes', visibility: 'hidden' }, antesPad, antesPas);
  const pamTexto = s('text', { x: C, y: 166, 'text-anchor': 'middle', class: 'dial-pam' });
  const dibujo = s(
    'svg',
    { viewBox: '0 0 260 260', 'aria-hidden': 'true', class: 'dial-svg' },
    s('circle', { cx: C, cy: C, r: 126, class: 'dial-aro' }),
    s('circle', { cx: C, cy: C, r: 116, class: 'dial-esfera' }),
    // Tema Clásico: tres zonas de color (baja, normal, alta). En Retro, ocultas.
    ...([['baja', -135, -45], ['normal', -45, 45], ['alta', 45, 135]] as const).map(([zona, a0, a1]) => {
      const R = 104;
      const p = (g: number) => `${(C + R * Math.sin((g * Math.PI) / 180)).toFixed(2)} ${(C - R * Math.cos((g * Math.PI) / 180)).toFixed(2)}`;
      return s('path', { d: `M${p(a0)} A${R} ${R} 0 0 1 ${p(a1)}`, class: `dial-franja dial-franja-${zona}`, fill: 'none', 'stroke-width': 10 });
    }),
    ...marcas,
    s('text', { x: 76, y: 190, class: 'dial-zona' }, 'BAJA'),
    s('text', { x: C, y: 62, 'text-anchor': 'middle', class: 'dial-zona' }, 'NORMAL'),
    s('text', { x: 184, y: 190, 'text-anchor': 'end', class: 'dial-zona' }, 'ALTA'),
    agujasAntes,
    agujaPad,
    agujaPas,
    s('circle', { cx: C, cy: C, r: 12, class: 'dial-eje' }),
    pamTexto,
  );
  const leyendaPas = h('span');
  const leyendaPad = h('span');
  const botonDial = h('button', { type: 'button', class: 'dial-boton', 'data-ficha': 'pam' }, dibujo);
  const botonPas = h('button', { type: 'button', class: 'leyenda', 'data-ficha': 'pas' }, h('span', { class: 'muestra pas' }), 'Sistólica ', leyendaPas);
  const botonPad = h('button', { type: 'button', class: 'leyenda', 'data-ficha': 'pad' }, h('span', { class: 'muestra pad' }), 'Diastólica ', leyendaPad);
  botonDial.addEventListener('click', () => alAbrir?.('pam'));
  botonPas.addEventListener('click', () => alAbrir?.('pas'));
  botonPad.addEventListener('click', () => alAbrir?.('pad'));
  const leyendaAntes = h('span', { class: 'leyenda-antes', hidden: true }, h('span', { class: 'muestra antes' }), 'Antes de la sesión');
  const raiz = h('div', { class: 'dial' }, botonDial, h('div', { class: 'dial-leyenda' }, botonPas, botonPad, leyendaAntes));
  const giro = (v: number) => `rotate(${(Math.max(-1, Math.min(1, v)) * 135).toFixed(1)}deg)`;
  return {
    raiz,
    poner(pas, pad, pam, antes) {
      agujaPas.style.transform = giro(pas);
      agujaPad.style.transform = giro(pad);
      agujasAntes.setAttribute('visibility', antes ? 'visible' : 'hidden');
      leyendaAntes.hidden = !antes;
      if (antes) {
        antesPas.style.transform = giro(antes.pas);
        antesPad.style.transform = giro(antes.pad);
      }
      pamTexto.textContent = `PAM ${flecha(pam)}`;
      leyendaPas.textContent = flecha(pas);
      leyendaPad.textContent = flecha(pad);
      botonDial.setAttribute(
        'aria-label',
        `Presión arterial. Sistólica: ${enPalabras(pas)}. Diastólica: ${enPalabras(pad)}. Media: ${enPalabras(pam)}.${antes ? ` Antes de la sesión: sistólica ${enPalabras(antes.pas)}, diastólica ${enPalabras(antes.pad)}.` : ''} Abrir la ficha de la presión media`,
      );
      botonPas.setAttribute('aria-label', `Sistólica: ${enPalabras(pas)}. Abrir su ficha`);
      botonPad.setAttribute('aria-label', `Diastólica: ${enPalabras(pad)}. Abrir su ficha`);
    },
    marcarFuera(saturado, marcar) {
      marcar(botonPas, saturado('pas'));
      marcar(botonPad, saturado('pad'));
      marcar(botonDial, saturado('pam'));
    },
  };
}

/** Tema de hipertensión: el dial de presión como indicador principal (fase N5). */
export function crearIndicadorPresion(alAbrir?: (id: string) => void): IndicadorPrincipal {
  const dial = crearDial(alAbrir);
  const pastillaPas = h('span', { class: 'pastilla-flecha' });
  const pastillaPad = h('span', { class: 'pastilla-flecha' });
  return {
    raiz: dial.raiz,
    poner: (v, base) => dial.poner(v.pas, v.pad, v.pam, base && { pas: base.pas, pad: base.pad }),
    marcarFuera: dial.marcarFuera,
    anuncio: (v) => `Sistólica ${enPalabras(v.pas)}, diastólica ${enPalabras(v.pad)}.`,
    pastilla: {
      nodos: [h('span', { class: 'muestra pas' }), 'PAS ', pastillaPas, h('span', { class: 'muestra pad' }), 'PAD ', pastillaPad].map((x) => (typeof x === 'string' ? document.createTextNode(x) : x)),
      poner(v) {
        pastillaPas.textContent = flecha(v.pas);
        pastillaPad.textContent = flecha(v.pad);
        return `Presión: sistólica ${enPalabras(v.pas)}, diastólica ${enPalabras(v.pad)}. Volver al dial`;
      },
    },
  };
}

/**
 * Tema de natremia (fase N5, diseño de la N4): dial de 270° con zonas
 * «Hipo · Normal · Hiper» (la normal, de −20° a +20°: |v| < 0,15), aguja gruesa
 * de la natremia y aguja fina con bola de la osmolaridad efectiva (giro = valor
 * × 135°). En el centro, el agua y el sodio corporal: la natremia sale de los dos.
 */
export function crearDialNatremia(alAbrir?: (id: string) => void): IndicadorPrincipal {
  const C = 130;
  const LIM = 20;
  const angulos = [-135, -108, -81, -54, -LIM, 0, LIM, 54, 81, 108, 135];
  const marcas = angulos.map((a) => {
    const larga = a === -135 || a === 135 || Math.abs(a) === LIM;
    return s('line', { x1: C, y1: 22, x2: C, y2: larga ? 36 : 30, class: 'dial-marca', 'stroke-width': larga ? 2.5 : 1.5, transform: `rotate(${a} ${C} ${C})` });
  });
  const R = 104;
  const p = (g: number) => `${(C + R * Math.sin((g * Math.PI) / 180)).toFixed(2)} ${(C - R * Math.cos((g * Math.PI) / 180)).toFixed(2)}`;
  const franjas = ([['baja', -135, -LIM], ['normal', -LIM, LIM], ['alta', LIM, 135]] as const).map(([zona, a0, a1]) =>
    s('path', { d: `M${p(a0)} A${R} ${R} 0 0 1 ${p(a1)}`, class: `dial-franja dial-franja-${zona}`, fill: 'none', 'stroke-width': 10 }),
  );
  // Zona normal también en Retro: un arco tenue (el diseño la marca así).
  const RN = 84;
  const pn = (g: number) => `${(C + RN * Math.sin((g * Math.PI) / 180)).toFixed(2)} ${(C - RN * Math.cos((g * Math.PI) / 180)).toFixed(2)}`;
  const zonaNormal = s('path', { d: `M${pn(-LIM)} A${RN} ${RN} 0 0 1 ${pn(LIM)}`, class: 'dial-zona-normal', fill: 'none', 'stroke-width': 14 });
  const agujaOsm = s('g', { class: 'dial-aguja-osm' },
    s('line', { x1: C, y1: C, x2: C, y2: 30, 'stroke-width': 3, 'stroke-linecap': 'round' }),
    s('circle', { cx: C, cy: 34, r: 5 }),
  );
  const agujaNa = s('line', { x1: C, y1: C, x2: C, y2: 44, class: 'dial-aguja-na', 'stroke-width': 6, 'stroke-linecap': 'round' });
  const textoAgua = s('text', { x: C, y: 168, 'text-anchor': 'middle', class: 'dial-pam' });
  const textoSodio = s('text', { x: C, y: 192, 'text-anchor': 'middle', class: 'dial-pam' });
  const dibujo = s(
    'svg',
    { viewBox: '0 0 260 260', 'aria-hidden': 'true', class: 'dial-svg' },
    s('circle', { cx: C, cy: C, r: 126, class: 'dial-aro' }),
    s('circle', { cx: C, cy: C, r: 116, class: 'dial-esfera' }),
    zonaNormal,
    ...franjas,
    ...marcas,
    agujaOsm,
    agujaNa,
    s('circle', { cx: C, cy: C, r: 12, class: 'dial-eje' }),
    // Los rótulos de zona y del centro van después de las agujas, con un halo del color de la esfera (N5d): la aguja pasa por debajo y el texto se lee siempre.
    s('text', { x: 68, y: 226, class: 'dial-zona' }, 'HIPO'),
    s('text', { x: C, y: 82, 'text-anchor': 'middle', class: 'dial-zona' }, 'NORMAL'),
    s('text', { x: 192, y: 226, 'text-anchor': 'end', class: 'dial-zona' }, 'HIPER'),
    textoAgua,
    textoSodio,
  );
  const leyendaNa = h('span');
  const leyendaOsm = h('span');
  const botonDial = h('button', { type: 'button', class: 'dial-boton', 'data-ficha': 'natremia' }, dibujo);
  const botonNa = h('button', { type: 'button', class: 'leyenda', 'data-ficha': 'natremia' }, h('span', { class: 'muestra na' }), 'Natremia ', leyendaNa);
  const botonOsm = h('button', { type: 'button', class: 'leyenda', 'data-ficha': 'osmP' }, h('span', { class: 'muestra osm' }), 'Osmolaridad efectiva ', leyendaOsm);
  botonDial.addEventListener('click', () => alAbrir?.('natremia'));
  botonNa.addEventListener('click', () => alAbrir?.('natremia'));
  botonOsm.addEventListener('click', () => alAbrir?.('osmP'));
  const raiz = h('div', { class: 'dial dial-natremia' }, botonDial, h('div', { class: 'dial-leyenda' }, botonNa, botonOsm));
  const giro = (v: number) => `rotate(${(Math.max(-1, Math.min(1, v)) * 135).toFixed(1)}deg)`;
  const pastillaNa = h('span', { class: 'pastilla-flecha' });
  const pastillaOsm = h('span', { class: 'pastilla-flecha' });
  return {
    raiz,
    poner(v) {
      const na = v.natremia ?? 0;
      const osm = v.osmP ?? 0;
      agujaNa.style.transform = giro(na);
      agujaOsm.style.transform = giro(osm);
      textoAgua.textContent = `Agua ${flecha(v.agua ?? 0)}`;
      textoSodio.textContent = `Na ${flecha(v.sodio ?? 0)}`;
      leyendaNa.textContent = flecha(na);
      leyendaOsm.textContent = flecha(osm);
      botonDial.setAttribute(
        'aria-label',
        `Natremia: ${enPalabras(na)}. Osmolaridad efectiva: ${enPalabras(osm)}. Agua corporal: ${enPalabras(v.agua ?? 0)}. Sodio corporal: ${enPalabras(v.sodio ?? 0)}. Abrir la ficha de la natremia`,
      );
      botonNa.setAttribute('aria-label', `Natremia: ${enPalabras(na)}. Abrir su ficha`);
      botonOsm.setAttribute('aria-label', `Osmolaridad efectiva: ${enPalabras(osm)}. Abrir su ficha`);
    },
    marcarFuera(saturado, marcar) {
      marcar(botonNa, saturado('natremia'));
      marcar(botonOsm, saturado('osmP'));
    },
    anuncio: (v) => `Natremia ${enPalabras(v.natremia ?? 0)}, osmolaridad ${enPalabras(v.osmP ?? 0)}.`,
    pastilla: {
      nodos: [h('span', { class: 'muestra na' }), document.createTextNode('Na '), pastillaNa, h('span', { class: 'muestra osm' }), document.createTextNode('Osm '), pastillaOsm],
      poner(v) {
        pastillaNa.textContent = flecha(v.natremia ?? 0);
        pastillaOsm.textContent = flecha(v.osmP ?? 0);
        return `Natremia ${enPalabras(v.natremia ?? 0)}, osmolaridad ${enPalabras(v.osmP ?? 0)}. Volver al dial`;
      },
    },
  };
}
