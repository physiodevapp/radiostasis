/*
 * Prototipo de la vista «corazón» y del perfil hemodinámico (fase IC4, diseño).
 * Es referencia visual, no código de la app: la IC5 lo porta a src/app/corazon/
 * (calculo.ts sin DOM y vista.ts). Las fórmulas son las de la tabla de
 * docs/insuficiencia-cardiaca/vista-ic4.md; si cambian aquí, cambian allí.
 *
 * Valores del modelo de −1 a +1 (0 = normal); rigidez y remodelado de 0 a 1.
 * viewBox de la vista: 800 × 380. viewBox del perfil: 320 × 250.
 */
(function () {
  'use strict';
  const cl = (x, a = -1, b = 1) => (Number.isFinite(x) ? Math.max(a, Math.min(b, x)) : 0);
  const f1 = (n) => Math.round(n * 10) / 10;
  const flecha = (v) => (v >= 0.5 ? '↑↑' : v >= 0.15 ? '↑' : v <= -0.5 ? '↓↓' : v <= -0.15 ? '↓' : '=');
  const mezcla = (a, b, t) => {
    const h = (c, i) => parseInt(c.slice(1 + 2 * i, 3 + 2 * i), 16);
    return '#' + [0, 1, 2].map((i) => Math.round(h(a, i) + (h(b, i) - h(a, i)) * cl(t, 0, 1)).toString(16).padStart(2, '0')).join('');
  };

  // ---------- Constantes de la vista (viewBox 800 × 380) ----------
  const VI = { cx: 298, cy: 258, rx: 34, ry: 56, giro: 24 };    // cavidad normal en diástole; la punta abajo a la izquierda
  const AI = { cx: 236, cy: 104, r: 30 };                       // aurícula izquierda
  const PULMON = { x: 22, y: 34, w: 156, h: 172 };
  const ALVEOLOS = [];
  for (let f = 0; f < 3; f++) for (let c = 0; c < 3; c++) ALVEOLOS.push([52 + c * 44 + (f % 2) * 8, 76 + f * 44]);
  const TOBILLO = { x: 690, y: 300 };
  const ORDEN_FIBROSIS = [0, 7, 3, 10, 5, 12, 1, 8, 4, 11, 6, 13, 2, 9];

  /** De los valores del modelo a las propiedades del dibujo (lo que será calculo.ts). */
  function calcular(s, escala) {
    const v = (id) => cl(s[id] ?? 0);
    const precarga = v('precarga'), fevi = v('fevi'), rig = cl(s.rigidezVentricular ?? 0, 0, 1), rem = cl(s.remodelado ?? 0, 0, 1);
    const pll = v('presionLlenado'), gc = v('gc'), fc = v('fc'), rvp = v('rvp'), pam = v('pam');
    const pv = v('presionVenosa'), vec = v('vec'), simp = v('simpatico');
    const est = cl(s.estenosisAortica ?? 0, 0, 1), fa = cl(s.fibrilacionAuricular ?? 0, 0, 1);

    // Ventrículo: tamaño (precarga) y vaciado (FEVI)
    const k = 1 + 0.35 * precarga;
    const rx = f1(VI.rx * k), ry = f1(VI.ry * k);
    const feDibujo = cl(0.6 * (1 + 0.8 * fevi), 0.1, 0.75);      // fracción del área que se vacía
    const sSist = Math.sqrt(1 - feDibujo);                         // escala lineal de la cavidad en sístole
    const grosor = Math.max(0, rig - 0.3 * rem);                   // regla 3
    const g = f1(Math.max(7, 12 * (1 + 1.2 * grosor - 0.25 * rem)));
    // La pared conserva su área: en sístole engrosa
    const W = (rx + g) * (ry + g) - rx * ry;
    const sPared = Math.sqrt((rx * ry * sSist * sSist + W) / ((rx + g) * (ry + g)));
    // Base del ventrículo: la válvula aórtica (derecha) y la mitral (izquierda) siguen al tamaño
    const base = (lado) => {
      const xl = lado * 0.4 * (rx + g), yl = -0.917 * (ry + g), t = (VI.giro * Math.PI) / 180;
      return { x: f1(VI.cx + xl * Math.cos(t) - yl * Math.sin(t)), y: f1(VI.cy + xl * Math.sin(t) + yl * Math.cos(t)) };
    };
    const valvula = base(1), mitral = base(-1);
    const nFibrosis = Math.round(14 * rem);
    let fibrosis = '';
    for (let i = 0; i < nFibrosis; i++) {
      const a = (ORDEN_FIBROSIS[i] * 360) / 14 * Math.PI / 180;
      const x = (rx + g / 2) * Math.cos(a), y = (ry + g / 2) * Math.sin(a);
      const nx = Math.cos(a), ny = Math.sin(a), tx = -ny, ty = nx, l = Math.min(4, g / 2 - 1);
      fibrosis += `M${f1(x - nx * l - tx * 2)} ${f1(y - ny * l - ty * 2)}L${f1(x + tx * 2)} ${f1(y + ty * 2)}L${f1(x + nx * l - tx * 2)} ${f1(y + ny * l - ty * 2)}`;
    }

    // Aurícula y pulmón: la presión de llenado
    const tensa = pll >= 0.15;
    const rA = f1(AI.r * (1 + 0.3 * pll));
    const bordeA = f1(2 + 4 * Math.max(0, pll));
    const conFA = fa >= 0.15;
    const ampFA = 1.2 + 1.8 * fa;
    let contornoA = '';
    const nOnda = 28;
    for (let i = 0; i <= nOnda * 2; i++) {
      const a = (i / (nOnda * 2)) * 2 * Math.PI;
      const rr = rA + (conFA ? (i % 2 ? ampFA : -ampFA) * (0.6 + 0.4 * Math.sin(i * 2.3)) : 0);
      contornoA += `${i ? 'L' : 'M'}${f1(AI.cx + rr * Math.cos(a))} ${f1(AI.cy + rr * Math.sin(a))}`;
    }
    contornoA += 'Z';
    const liquido = cl((pll - 0.15) / 0.75, 0, 1);

    // Válvula, chorro y arterias
    const apertura = f1(22 * (1 - 0.75 * est));
    const chorro = f1(70 * (1 + 0.7 * gc));
    const calibreArt = f1(14 * (1 - 0.4 * rvp));
    const paredAorta = f1(2.5 + 3 * Math.max(0, pam));

    // Venas y tobillos
    const luzVena = f1(12 * (1 - 0.35 * cl(simp, 0, 1)));
    const yugular = f1(cl(34 * (1 + 1.5 * pv), 6, 92));
    const edema = cl((vec - 0.15) / 0.8, 0, 1);

    // Ritmo: periodo del latido y, con fibrilación, intervalos irregulares
    const T = f1(0.92 / (1 + 0.6 * fc) * 100) / 100;
    const RR = conFA ? [0.7, 1.3, 0.85, 1.15, 0.6, 1.4] : [1, 1, 1, 1, 1, 1];

    const perfil = perfilDe(pll, gc);
    return {
      escala, rx, ry, g, valvula, mitral, sSist: f1(sSist * 100) / 100, sPared: f1(sPared * 100) / 100, feDibujo, fibrosis, nFibrosis,
      rA, bordeA, tensa, conFA, contornoA, liquido, apertura, chorro, calibreArt, paredAorta,
      luzVena, yugular, edema, T, RR, perfil,
      f: {
        precarga: flecha(precarga), fevi: flecha(fevi), pll: flecha(pll), gc: flecha(gc), fc: flecha(fc), rvp: flecha(rvp), pam: flecha(pam),
        pv: flecha(pv), vec: flecha(vec),
      },
      aria: `Ventrículo ${precarga >= 0.15 ? 'grande' : precarga <= -0.15 ? 'pequeño' : 'de tamaño normal'} (precarga ${flecha(precarga)}), se vacía ${fevi <= -0.15 ? 'poco' : 'bien'} (FEVI ${flecha(fevi)})` +
        `${grosor >= 0.15 ? ', pared gruesa' : ''}${rem >= 0.15 ? ', con fibrosis' : ''}. Aurícula ${tensa ? 'tensa' : 'normal'}${conFA ? ' y fibrilando' : ''}; pulmón ${liquido > 0 ? 'con líquido' : 'seco'} (presión de llenado ${flecha(pll)}). ` +
        `Gasto ${flecha(gc)}, arterias ${rvp >= 0.15 ? 'estrechas' : rvp <= -0.15 ? 'anchas' : 'normales'}, presión arterial ${flecha(pam)}. Presión venosa ${flecha(pv)}${edema > 0.05 ? ', edemas' : ''}. Ritmo ${conFA ? 'rápido e irregular' : 'regular'}.`,
    };
  }

  // ---------- Perfil hemodinámico ----------
  const CORTE = 0.15, LIMITE = 0.03;
  const NOMBRE = { 'seco-caliente': 'Seco y caliente', 'humedo-caliente': 'Húmedo y caliente', 'humedo-frio': 'Húmedo y frío', 'seco-frio': 'Seco y frío' };
  function perfilDe(pll, gc) {
    const humedo = pll >= CORTE, frio = gc <= -CORTE;
    const id = `${humedo ? 'humedo' : 'seco'}-${frio ? 'frio' : 'caliente'}`;
    const cercaX = Math.abs(pll - CORTE) < LIMITE, cercaY = Math.abs(gc + CORTE) < LIMITE;
    let cerca = '';
    if (cercaX) cerca = humedo ? 'cerca de seco' : 'cerca de húmedo';
    if (cercaY) cerca = (cerca ? cerca + ' y ' : '') + (frio ? 'cerca de caliente' : 'cerca de frío');
    return { id, nombre: NOMBRE[id], cerca, humedo, frio };
  }
  // Ejes: congestión de −0,4 a 1 (x 44 → 304); perfusión de −0,8 a 0,4 (y 224 → 20)
  const PX = (c) => f1(44 + ((cl(c, -0.4, 1) + 0.4) / 1.4) * 260);
  const PY = (p) => f1(224 - ((cl(p, -0.8, 0.4) + 0.8) / 1.2) * 204);

  /**
   * SVG del plano. puntos: [{c, p, etiqueta, actual, estela:[{c,p,letra}]}].
   * op: {movil, clasico, etiquetasCuadrante}
   */
  function svgPerfil(puntos, op = {}) {
    const movil = !!op.movil;
    const fs = movil ? 17 : 12;
    const x0 = PX(-0.4), x1 = PX(1), y0 = PY(-0.8), y1 = PY(0.4), xc = PX(CORTE), yc = PY(-CORTE);
    const lim = (v) => PX(v);
    const tinte = { sc: '#2A2620', hc: '#2E2A22', hf: '#30262A', sf: '#262A30' };
    let o = `<svg viewBox="0 0 320 ${movil ? 236 : 262}" role="img" aria-label="${op.aria || 'Perfil hemodinámico'}" style="width:100%;height:auto;display:block">`;
    o += `<rect x="${x0}" y="${y1}" width="${xc - x0}" height="${yc - y1}" fill="${tinte.sc}"/>`;
    o += `<rect x="${xc}" y="${y1}" width="${x1 - xc}" height="${yc - y1}" fill="${tinte.hc}"/>`;
    o += `<rect x="${xc}" y="${yc}" width="${x1 - xc}" height="${y0 - yc}" fill="${tinte.hf}"/>`;
    o += `<rect x="${x0}" y="${yc}" width="${xc - x0}" height="${y0 - yc}" fill="${tinte.sf}"/>`;
    // franjas de límite (rayadas)
    o += `<rect x="${lim(CORTE - LIMITE)}" y="${y1}" width="${f1(lim(CORTE + LIMITE) - lim(CORTE - LIMITE))}" height="${y0 - y1}" fill="url(#rayas)"/>`;
    o += `<rect x="${x0}" y="${PY(-CORTE + LIMITE)}" width="${x1 - x0}" height="${f1(PY(-CORTE - LIMITE) - PY(-CORTE + LIMITE))}" fill="url(#rayas)"/>`;
    // bandas de la flecha en el eje de congestión: «=», «↑», «↑↑»
    if (!movil) {
      [[0.5, '#3A342E']].forEach(([c]) => { o += `<line x1="${PX(c)}" y1="${y1}" x2="${PX(c)}" y2="${y0}" stroke="#4A423A" stroke-width="1" stroke-dasharray="2 4"/>`; });
    }
    o += `<line x1="${xc}" y1="${y1}" x2="${xc}" y2="${y0}" stroke="#A89F91" stroke-width="${movil ? 3 : 1.5}"/>`;
    o += `<line x1="${x0}" y1="${yc}" x2="${x1}" y2="${yc}" stroke="#A89F91" stroke-width="${movil ? 3 : 1.5}"/>`;
    o += `<rect x="${x0}" y="${y1}" width="${x1 - x0}" height="${y0 - y1}" fill="none" stroke="#4A423A" stroke-width="1.2"/>`;
    // origen: lo normal
    o += `<g stroke="#EDE6D6" stroke-width="1.4" opacity="0.8"><line x1="${PX(0) - 5}" y1="${PY(0)}" x2="${PX(0) + 5}" y2="${PY(0)}"/><line x1="${PX(0)}" y1="${PY(0) - 5}" x2="${PX(0)}" y2="${PY(0) + 5}"/></g>`;
    if (!movil)  o += `<text x="${PX(0) - 7}" y="${PY(0) + 14}" text-anchor="end" fill="#A89F91" font-size="10" font-family="IBM Plex Sans Condensed, sans-serif">normal</text>`;
    // ejes
    const ff = 'font-family="IBM Plex Mono, monospace"';
    const ft = 'font-family="IBM Plex Sans Condensed, sans-serif"';
    if (!movil) {
      [['=', (PX(-0.4) + xc) / 2], ['↑', (xc + PX(0.5)) / 2], ['↑↑', (PX(0.5) + x1) / 2]].forEach(([t, x]) => { o += `<text x="${f1(x)}" y="${y0 + 14}" text-anchor="middle" fill="#CFC6B6" font-size="12" ${ff}>${t}</text>`; });
      [['=', (yc + y1) / 2], ['↓', (yc + PY(-0.5)) / 2], ['↓↓', (PY(-0.5) + y0) / 2]].forEach(([t, y]) => { o += `<text x="${x0 - 8}" y="${f1(y + 4)}" text-anchor="end" fill="#CFC6B6" font-size="12" ${ff}>${t}</text>`; });
      o += `<line x1="${x0 - 4}" y1="${PY(-0.5)}" x2="${x0}" y2="${PY(-0.5)}" stroke="#4A423A"/>`;
      o += `<text x="${x1}" y="${y0 + 30}" text-anchor="end" fill="#EDE6D6" font-size="12" ${ft}>Congestión (presión de llenado) →</text>`;
      o += `<text transform="translate(14 ${y1}) rotate(-90)" text-anchor="end" fill="#EDE6D6" font-size="12" ${ft}>Perfusión (gasto) →</text>`;
    }
    if (op.etiquetasCuadrante !== false && !movil) {
      const q = [['SECO · CALIENTE', x0 + 6, y1 + 15, 'start'], ['HÚMEDO · CALIENTE', x1 - 6, y1 + 15, 'end'], ['HÚMEDO · FRÍO', x1 - 6, y0 - 7, 'end'], ['SECO · FRÍO', x0 + 6, y0 - 7, 'start']];
      q.forEach(([t, x, y, a]) => { o += `<text x="${x}" y="${y}" text-anchor="${a}" fill="#A89F91" font-size="${movil ? 13 : 10}" font-weight="600" letter-spacing="1" ${ft}>${movil ? t.replace(' · ', '·') : t}</text>`; });
    }
    // puntos
    puntos.forEach((p) => {
      if (p.estela && p.estela.length > 1) {
        const d = p.estela.map((e, i) => `${i ? 'L' : 'M'}${PX(e.c)} ${PY(e.p)}`).join('');
        o += `<path d="${d}" fill="none" stroke="#F2B544" stroke-width="1.6" stroke-dasharray="4 3" opacity="0.8" marker-end="url(#punta)"/>`;
        p.estela.slice(0, -1).forEach((e) => {
          o += `<circle cx="${PX(e.c)}" cy="${PY(e.p)}" r="${movil ? 6 : 5}" fill="#1C1916" stroke="#F2B544" stroke-width="1.6"/>`;
          o += `<text x="${PX(e.c)}" y="${PY(e.p) + (movil ? 4.5 : 3.5)}" text-anchor="middle" fill="#F2B544" font-size="${movil ? 9 : 7}" font-weight="600" ${ft}>${e.letra}</text>`;
        });
      }
      const cx = PX(p.c), cy = PY(p.p);
      const tope = p.c > 1 || p.c < -0.4 || p.p < -0.8 || p.p > 0.4;
      if (p.actual) {
        o += `<circle cx="${cx}" cy="${cy}" r="${movil ? 15 : 8}" fill="#F2B544" stroke="#1C1916" stroke-width="${movil ? 4 : 2.5}"/>`;
        if (p.letra) o += `<text x="${cx}" y="${cy + 3.5}" text-anchor="middle" fill="#1C1916" font-size="${movil ? 11 : 9}" font-weight="600" ${ft}>${p.letra}</text>`;
      } else {
        o += `<circle cx="${cx}" cy="${cy}" r="9" fill="#26221E" stroke="#CFC6B6" stroke-width="1.4"/>`;
        o += `<text x="${cx}" y="${cy + 3.6}" text-anchor="middle" fill="#EDE6D6" font-size="10" ${ff}>${p.etiqueta ?? ''}</text>`;
      }
      if (tope) o += `<path d="M${cx + 9} ${cy - 5}l5 5l-5 5" fill="none" stroke="#F2B544" stroke-width="1.6"/>`;
    });
    o += `<defs><pattern id="rayas" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="none"/><line x1="0" y1="0" x2="0" y2="6" stroke="#CFC6B6" stroke-width="1.2" opacity="0.35"/></pattern>`;
    o += `<marker id="punta" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="#F2B544"/></marker></defs>`;
    return o + '</svg>';
  }

  // ---------- SVG de la vista ----------
  let uid = 0;
  /**
   * op: {movil, clasico, pausa, rotulos (true por defecto)}
   * Devuelve {svg, css}: el css lleva los keyframes propios de este estado (latido irregular).
   */
  function svgVista(s, escala, op = {}) {
    const d = calcular(s, escala);
    const id = 'c' + uid++;
    const movil = !!op.movil;
    const juego = op.pausa ? 'paused' : 'running';
    const ft = 'font-family="IBM Plex Sans Condensed, sans-serif"';
    const fm = 'font-family="IBM Plex Mono, monospace"';
    const fsR = movil ? 20 : 13, fsS = movil ? 17 : 11;
    const tenue = '#A89F91';
    const ciclo = f1(d.T * 6 * 100) / 100;

    // Keyframes del latido: seis latidos por ciclo, cada uno con su intervalo (iguales sin fibrilación)
    const tot = d.RR.reduce((a, b) => a + b, 0);
    let ac = 0;
    let kV = '', kP = '', kJ = '', kA = '';
    const pct = (x) => f1((x / tot) * 1000) / 10;
    d.RR.forEach((rr) => {
      const t0 = ac, dur = Math.min(rr, 1) * 0.55;          // sístole + relajación ocupan una parte fija del latido
      kV += `${pct(t0)}%{transform:scale(1)}${pct(t0 + dur * 0.45)}%{transform:scale(${d.sSist})}${pct(t0 + dur)}%{transform:scale(1)}`;
      kP += `${pct(t0)}%{transform:scale(1)}${pct(t0 + dur * 0.45)}%{transform:scale(${d.sPared})}${pct(t0 + dur)}%{transform:scale(1)}`;
      kJ += `${pct(t0)}%{opacity:0;transform:scaleX(0.2)}${pct(t0 + dur * 0.3)}%{opacity:1;transform:scaleX(1)}${pct(t0 + dur * 0.6)}%{opacity:0;transform:scaleX(1)}`;
      ac += rr;
      // contracción auricular justo antes del latido siguiente (sin fibrilación)
      const tA = ac - 0.16;
      kA += `${pct(tA - 0.1)}%{transform:scale(1)}${pct(tA)}%{transform:scale(0.88)}${pct(ac)}%{transform:scale(1)}`;
    });
    const css = `@keyframes ${id}v{${kV}100%{transform:scale(1)}}@keyframes ${id}p{${kP}100%{transform:scale(1)}}` +
      `@keyframes ${id}j{0%{opacity:0}${kJ}100%{opacity:0}}@keyframes ${id}a{0%{transform:scale(1)}${kA}}` +
      `@keyframes ${id}t{0%{transform:translate(0,0)}25%{transform:translate(0.6px,-0.5px)}50%{transform:translate(-0.5px,0.6px)}75%{transform:translate(0.5px,0.5px)}100%{transform:translate(0,0)}}` +
      `.${id} .lat{transform-box:fill-box;transform-origin:center;animation-iteration-count:infinite;animation-timing-function:ease-in-out;animation-duration:${ciclo}s;animation-play-state:${juego}}` +
      `.${id} .vc{animation-name:${id}v}.${id} .vp{animation-name:${id}p}.${id} .vj{animation-name:${id}j;transform-origin:left center}` +
      `.${id} .va{animation-name:${id}a}.${id} .vt{animation:${id}t 0.17s linear infinite;animation-play-state:${juego}}` +
      `@media (prefers-reduced-motion: reduce){.${id} .lat,.${id} .vt{animation:none}}`;

    const r = [];
    const vb = movil ? '8 20 452 352' : '0 0 800 380';
    r.push(`<svg class="${id}" viewBox="${vb}" role="img" aria-label="${d.aria}" style="width:100%;height:auto;display:block;border-radius:10px">`);
    r.push(`<rect x="0" y="0" width="800" height="380" fill="#211A17"/>`);

    // --- Circuito venoso (abajo) y corazón derecho resumido ---
    if (!movil) {
      r.push(`<path d="M${TOBILLO.x - 30} 352H96V286" fill="none" stroke="#3E4C5C" stroke-width="${d.luzVena + 6}" stroke-linejoin="round"/>`);
      r.push(`<path d="M${TOBILLO.x - 30} 352H96V286" fill="none" stroke="#24323D" stroke-width="${d.luzVena}" stroke-linejoin="round"/>`);
    }
    if (!movil) {
    // corazón derecho (sin detalle) y arteria pulmonar hacia el pulmón
    r.push(`<rect x="70" y="236" width="54" height="50" rx="14" fill="#2E2420" stroke="#5A4A40" stroke-width="1.5"/>`);
    r.push(`<path d="M97 236V206" stroke="#5A4A40" stroke-width="10"/>`);
    // yugular: columna que se llena con la presión venosa
    r.push(`<rect x="30" y="${286 - 92}" width="16" height="92" rx="6" fill="#1A1613" stroke="#5A6B7C" stroke-width="1.4"/>`);
    r.push(`<rect x="32" y="${f1(286 - d.yugular)}" width="12" height="${d.yugular}" rx="4" fill="#3E4C5C"/>`);
    r.push(`<line x1="26" y1="${286 - 34}" x2="50" y2="${286 - 34}" stroke="#EDE6D6" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.8"/>`);
    r.push(`<path d="M46 270H70" stroke="#3E4C5C" stroke-width="6"/>`);

    }
    // --- Pulmón ---
    r.push(`<path d="M${PULMON.x + 20} ${PULMON.y + 8}C${PULMON.x + 70} ${PULMON.y - 6} ${PULMON.x + 140} ${PULMON.y + 6} ${PULMON.x + 150} ${PULMON.y + 60}C${PULMON.x + 160} ${PULMON.y + 120} ${PULMON.x + 150} ${PULMON.y + 168} ${PULMON.x + 96} ${PULMON.y + 172}H${PULMON.x + 30}C${PULMON.x - 4} ${PULMON.y + 168} ${PULMON.x - 6} ${PULMON.y + 90} ${PULMON.x + 4} ${PULMON.y + 48}C${PULMON.x + 8} ${PULMON.y + 24} ${PULMON.x + 12} ${PULMON.y + 12} ${PULMON.x + 20} ${PULMON.y + 8}Z" fill="#2A1F1E" stroke="#B98A80" stroke-width="1.5"/>`);
    ALVEOLOS.forEach(([x, y], i) => {
      const rr = 15, h = f1(2 * rr * d.liquido);
      r.push(`<clipPath id="${id}al${i}"><circle cx="${x}" cy="${y}" r="${rr - 1}"/></clipPath>`);
      r.push(`<circle cx="${x}" cy="${y}" r="${rr}" fill="#3A2A28" stroke="#C99A90" stroke-width="1.2"/>`);
      if (h > 0) r.push(`<rect clip-path="url(#${id}al${i})" x="${x - rr}" y="${f1(y + rr - h)}" width="${2 * rr}" height="${h}" fill="#5B7D96"/><line clip-path="url(#${id}al${i})" x1="${x - rr}" y1="${f1(y + rr - h)}" x2="${x + rr}" y2="${f1(y + rr - h)}" stroke="#B9D3E0" stroke-width="1.2"/>`);
    });
    // vena pulmonar hacia la aurícula
    r.push(`<path d="M${PULMON.x + 150} 104H${AI.cx - d.rA + 2}" stroke="#7A4A44" stroke-width="10"/>`);

    // mitral: de la aurícula a la base del ventrículo (se dibuja debajo de los dos)
    r.push(`<path d="M${AI.cx} ${AI.cy}L${d.mitral.x} ${d.mitral.y}" stroke="#7A2A2A" stroke-width="18" stroke-linecap="round"/>`);
    // aorta: sale de la válvula, en la base del ventrículo (debajo del ventrículo)
    const vx = d.valvula.x, vy = d.valvula.y;
    const aorta = `M${vx} ${vy + 6}C${vx + 14} ${vy - 70} ${vx + 40} 64 ${vx + 112} 64H600`;
    r.push(`<path d="${aorta}" fill="none" stroke="#C98C80" stroke-width="${f1(24 + 2 * d.paredAorta)}"/>`);
    r.push(`<path d="${aorta}" fill="none" stroke="#5A1A1C" stroke-width="22"/>`);
    // --- Aurícula izquierda ---
    r.push(`<g class="${d.conFA ? 'vt' : 'lat va'}">`);
    r.push(`<path d="${d.contornoA}" fill="${d.tensa ? '#7A2A2A' : '#5E2526'}" stroke="${d.tensa ? '#F2B544' : '#C98C80'}" stroke-width="${d.bordeA}" stroke-linejoin="round"/>`);
    r.push(`</g>`);
    r.push(`<circle cx="${AI.cx}" cy="${AI.cy}" r="${AI.r}" fill="none" stroke="#EDE6D6" stroke-width="1.2" stroke-dasharray="5 4" opacity="0.7"/>`);
    // mitral

    // --- Ventrículo izquierdo (girado) ---
    r.push(`<g transform="translate(${VI.cx} ${VI.cy}) rotate(${VI.giro})">`);
    r.push(`<g class="lat vp"><ellipse rx="${f1(d.rx + d.g)}" ry="${f1(d.ry + d.g)}" fill="#8E3A34" stroke="#C98C80" stroke-width="1.5"/>`);
    if (d.fibrosis) r.push(`<path d="${d.fibrosis}" fill="none" stroke="#E8DCC4" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`);
    r.push(`</g>`);
    r.push(`<g class="lat vc"><ellipse rx="${d.rx}" ry="${d.ry}" fill="#3A1214"/></g>`);
    // banda de lo que expulsa (estático): entre la cavidad llena y la vacía
    r.push(`<ellipse rx="${f1(d.rx * d.sSist)}" ry="${f1(d.ry * d.sSist)}" fill="none" stroke="#F2B544" stroke-width="1.6" stroke-dasharray="4 3"/>`);
    r.push(`<ellipse rx="${d.rx}" ry="${d.ry}" fill="none" stroke="#EDE6D6" stroke-width="1.4"/>`);
    // tamaño normal (referencia)
    r.push(`<ellipse rx="${VI.rx}" ry="${VI.ry}" fill="none" stroke="#EDE6D6" stroke-width="1" stroke-dasharray="2 4" opacity="0.6"/>`);
    r.push(`</g>`);

    // --- Válvula aórtica, chorro y aorta ---
    // velos: la apertura sigue a la estenosis
    const ab = d.apertura / 2;
    r.push(`<g transform="translate(${vx} ${vy}) rotate(${VI.giro - 10})"><path d="M-13 2L${-ab} -8M13 2L${ab} -8" stroke="#EDE6D6" stroke-width="3.4" stroke-linecap="round"/></g>`);
    // chorro: largo con el gasto, ancho con la apertura; late
    r.push(`<g transform="translate(${vx} ${vy - 8}) rotate(${VI.giro - 100})"><g class="lat vj"><path d="M0 ${-ab * 0.8}L${d.chorro} -2V2L0 ${ab * 0.8}Z" fill="#F2B544" opacity="0.9"/></g></g>`);
    // arterias: el calibre sigue a la resistencia
    if (!movil) {
            r.push(`<path d="M600 64C640 64 650 60 690 60M600 64C640 64 650 110 690 110" fill="none" stroke="#C98C80" stroke-width="${f1(d.calibreArt + 4)}"/>`);
      r.push(`<path d="M600 64C640 64 650 60 690 60M600 64C640 64 650 110 690 110" fill="none" stroke="#5A1A1C" stroke-width="${d.calibreArt}"/>`);
      r.push(`<line x1="616" y1="${f1(64 - 7 * 1.0)}" x2="616" y2="${f1(64 + 7)}" stroke="#EDE6D6" stroke-width="1" stroke-dasharray="2 2" opacity="0.6"/>`);
      // tejidos (capilares) y bajada venosa hacia la pierna
      r.push(`<rect x="690" y="44" width="76" height="84" rx="10" fill="#2A1F1E" stroke="#5A4A40" stroke-width="1.4"/>`);
      r.push(`<path d="M700 60q8 -8 16 0t16 0t16 0t10 0M700 86q8 -8 16 0t16 0t16 0t10 0M700 112q8 -8 16 0t16 0t16 0t10 0" fill="none" stroke="#8E5A50" stroke-width="2"/>`);
      r.push(`<path d="M728 128V200" stroke="#3E4C5C" stroke-width="${d.luzVena + 6}"/><path d="M728 128V200" stroke="#24323D" stroke-width="${d.luzVena}"/>`);
      // pierna y tobillo: edema con el volumen extracelular
      const e = d.edema, b = f1(12 * e);
      r.push(`<path d="M708 196H748V292C748 ${300 + b} ${756 + b} ${312} ${760 + b} 326C${764 + b} 340 754 350 720 350H${688 - b}C${674 - b} 350 ${672 - b} 336 ${690 - b * 0.6} 326C${704 - b} 316 ${706 - b} ${302 + b} 708 292Z" fill="#4A3A30" stroke="#C9A27A" stroke-width="1.4"/>`);
      if (e > 0.05) {
        r.push(`<g opacity="${f1(0.4 + 0.6 * e)}" stroke="#8FA9BD" stroke-width="1.4" fill="none"><path d="M${700 - b * 0.5} 322q6-4 12 0t12 0t12 0t12 0"/><path d="M${700 - b * 0.5} 336q6-4 12 0t12 0t12 0t12 0"/></g>`);
        if (e > 0.3) r.push(`<ellipse cx="${f1(752 + b)}" cy="326" rx="3.5" ry="5" fill="#2E241E" stroke="#C9A27A" stroke-width="1"/>`);
      }
      // tira del ritmo (estática): regular con onda P; con fibrilación, sin P, línea temblorosa e intervalos desiguales
      r.push(`<rect x="432" y="296" width="220" height="40" rx="6" fill="#1A1613" stroke="#3A342E"/>`);
      r.push(`<path d="${tira(d, 438, 322, 208)}" fill="none" stroke="#9FD3A8" stroke-width="1.5" stroke-linejoin="round"/>`);
    }

    // --- Rótulos ---
    const t = (x, y, txt, op2 = {}) => r.push(`<text x="${x}" y="${y}" ${op2.anchor ? `text-anchor="${op2.anchor}"` : ''} fill="${op2.color || '#EDE6D6'}" font-size="${op2.size || fsR}" ${op2.peso ? `font-weight="${op2.peso}"` : ''} ${ft}>${txt}</text>`);
    const tm = (txt) => `<tspan ${fm}>${txt}</tspan>`;
    if (!movil) {
      t(26, 24, `Pulmón ${tm(d.liquido > 0 ? d.f.pll : '=')}`);
      t(PULMON.x + 78, 222, d.liquido > 0 ? 'líquido en los alvéolos' : 'seco', { anchor: 'middle', color: tenue, size: fsS });
      t(AI.cx + 46, 40, `Aurícula ${tm(d.f.pll)}`, { anchor: 'middle' });
      t(AI.cx + 46, 54, d.conFA ? 'fibrila: no se contrae' : d.tensa ? 'tensa' : 'presión normal', { anchor: 'middle', color: tenue, size: fsS });
      t(176, 372, `Ventrículo · tamaño ${tm(d.f.precarga)} · vaciado ${tm(d.f.fevi)}`, { color: '#EDE6D6' });
      t(d.valvula.x + 20, d.valvula.y + 18, 'válvula aórtica', { color: tenue, size: fsS });
      t(454, 30, `Gasto ${tm(d.f.gc)}`);
      t(454, 44, 'lo que sale por la válvula', { color: tenue, size: fsS });
      t(596, 140, `Arterias ${tm(d.f.rvp)}`);
      t(596, 154, `presión ${tm(d.f.pam)}`, { color: tenue, size: fsS });
      t(728, 32, 'tejidos', { anchor: 'middle', color: tenue, size: fsS });
      t(20, 312, `Venas ${tm(d.f.pv)}`);
      t(20, 326, 'yugular', { color: tenue, size: fsS });
      t(718, 372, `Tobillos ${tm(d.edema > 0.05 ? d.f.vec : '=')}`, { anchor: 'middle' });
      t(436, 290, `Ritmo ${tm(d.f.fc)}${d.conFA ? ' · irregular' : ''}`, { size: 12 });
      t(98, 262, 'corazón', { anchor: 'middle', color: tenue, size: 10 });
      t(98, 274, 'derecho', { anchor: 'middle', color: tenue, size: 10 });
    } else {
      t(18, 44, `Pulmón ${tm(d.liquido > 0 ? d.f.pll : '=')}`, { size: fsR });
      t(AI.cx + 40, 46, `Aurícula ${tm(d.f.pll)}`, { size: fsR });
      t(AI.cx + 40, 68, d.conFA ? 'fibrila' : d.tensa ? 'tensa' : 'normal', { color: tenue, size: fsS });
      t(150, 362, `Ventrículo ${tm(d.f.precarga)} · vacía ${tm(d.f.fevi)}`, { size: fsR });
      if (d.edema > 0.05) {
        r.push(`<rect x="356" y="300" width="92" height="30" rx="15" fill="#3A342E"/>`);
        t(402, 321, `edemas ${tm(d.f.vec)}`, { anchor: 'middle', size: 16 });
      }
    }
    r.push('</svg>');
    return { svg: r.join(''), css, d };
  }

  /** Tira de ritmo estática: ventanas de 3 s. */
  function tira(d, x0, y0, ancho) {
    const seg = 3, px = ancho / seg;
    let x = x0, tiempo = 0, i = 0, o = `M${x0} ${y0}`;
    const fa = d.conFA;
    while (tiempo < seg - 0.05) {
      const rr = d.T * d.RR[i % 6];
      const xs = x0 + tiempo * px;
      // línea de base hasta el complejo
      const xq = xs + rr * px * 0.45;
      if (fa) {
        for (let xx = xs + 3; xx < xq - 2; xx += 4) o += `L${f1(xx)} ${f1(y0 + (((xx / 4) | 0) % 2 ? -1.6 : 1.4))}`;
      } else {
        const xp = xq - rr * px * 0.18;
        o += `L${f1(xp - 4)} ${y0}Q${f1(xp)} ${y0 - 5} ${f1(xp + 4)} ${y0}`;
      }
      o += `L${f1(xq - 2)} ${y0}L${f1(xq)} ${y0 + 3}L${f1(xq + 2.5)} ${y0 - 18}L${f1(xq + 5)} ${y0 + 6}L${f1(xq + 7)} ${y0}`;
      o += `Q${f1(xq + 14)} ${y0 - 5} ${f1(xq + 21)} ${y0}`;
      tiempo += rr; i++;
      x = xs;
    }
    return o + `L${x0 + ancho} ${y0}`;
  }

  window.Corazon = { calcular, svgVista, svgPerfil, perfilDe, flecha, cl, f1, mezcla, PX, PY };
})();
