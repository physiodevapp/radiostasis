/*
 * Prototipo de la vista «glucemia» y del mapa glucosa–cetonas (fase G4, diseño).
 *
 * Es referencia visual, no código de la app: la G5 lo porta a src/app/glucemia/
 * (calculo.ts sin DOM, vista.ts y mapa.ts). Las fórmulas son las de la tabla
 * «valor del modelo → propiedad visual» de docs/glucemia/vista-g4.md; si cambian
 * aquí, cambian allí.
 *
 * Idea: seis PIEZAS (hígado, páncreas, grasa, intestino, músculo y riñón con la
 * suprarrenal), cada una dibujada en su propia caja de 176 × 120 con la salida a
 * la sangre a la derecha (el «puerto»), y un TRONCO (la sangre) que las une. Las
 * piezas no llevan texto dentro: los rótulos van fuera, y la disposición
 * (móvil o escritorio) solo cambia dónde se colocan las piezas y los rótulos.
 * En la columna derecha la pieza se dibuja en espejo (el puerto queda a la
 * izquierda, hacia el tronco). Son las piezas que el rediseño común (punto 9 del
 * plan) puede poner encima de un fondo anatómico.
 *
 * Valores del modelo de −1 a +1 (0 = normal); las ruedas de causa, de 0 a 1.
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

  // ---------- Colores (iguales en Retro y en Clásico: el dibujo es fisiología) ----------
  const COL = {
    fondo: '#1C1916', texto: '#EDE6D6', texto2: '#CFC6B6', tenue: '#A89F91', acento: '#F2B544', baja: '#6FA8DC',
    glucosa: '#F3E7C6',      // círculos
    cetona: '#B58BD9',       // rombos
    insulina: '#7FC8A9',     // hexágonos (la «llave»)
    glucagon: '#E38A6B',     // triángulos
    grasa: '#E3C26A',        // gotas alargadas (ácidos grasos) y gotas de los adipocitos
    incretina: '#9FC9E0',    // cruces «+»
    glucogeno: '#E3B95C',    // gránulos (rosetas)
    higado: '#6B2B27', higadoBorde: '#B0645A',
    pancreas: '#B98A5E', pancreasBorde: '#D9B48A', islote: '#2E2320',
    intestino: '#9C5A4C', luz: '#5E2A24', estomago: '#B8705E', estomagoBorde: '#D99A88',
    musculo: '#8E3A34', estria: '#A8574D', membrana: '#E8DCC4',
    adiposo: '#3A2E22', adipocito: '#D9CBB0',
    rinon: '#7A3A36', rinonBorde: '#C98C80', corteza: '#D9B45A', medula: '#8E443C', orina: '#D9C76A',
    sangre: '#4A1416', sangreAcida: '#3B2152', pared: '#C98C80', hematie: '#B3362F', hematieBorde: '#D04A42',
    vacio: '#6E5A4E',
  };

  // ---------- Geometría ----------
  /** Caja de cada pieza (coordenadas locales); el puerto (salida a la sangre) en (176, 60). */
  const PIEZA = { w: 176, h: 120, puerto: 60, sobra: 4 };
  /** Dónde va cada pieza: columna izquierda (puerto a la derecha) o derecha (en espejo) y fila. */
  const SITIO = {
    higado: { col: 'izq', fila: 0 }, pancreas: { col: 'der', fila: 0 },
    grasa: { col: 'izq', fila: 1 }, intestino: { col: 'der', fila: 1 },
    musculo: { col: 'izq', fila: 2 }, rinon: { col: 'der', fila: 2 },
  };
  /** Puertos secundarios (coordenada y local) que unen las piezas por los carriles del tronco. */
  const PUERTO = { higadoAG: 80, grasaAG: 64, intestinoIncretinas: 40, pancreasIncretinas: 100 };

  /**
   * Disposiciones. Móvil (412 × 915 → el SVG a todo el ancho, unos 380 px):
   * viewBox 400 × 562, dos columnas de piezas a los lados del tronco y los
   * rótulos encima de cada pieza (banda de 50: 17 px y dos líneas de 13,5 px).
   * Escritorio: viewBox 800 × 424, las mismas columnas en el centro y los
   * rótulos fuera, a los lados (15 px y 13 px).
   */
  const DISPOSICION = {
    movil: {
      ancho: 400, alto: 562, cabecera: { x: 200, y: 22, tam: 16 },
      col: { izq: 6, der: 218 }, tronco: { x: 186, w: 28 },
      piezaY: (fila) => 34 + fila * 176 + 50,
      rotulo: (col, fila) => ({ x: col === 'izq' ? 8 : 220, y: 34 + fila * 176, ancla: 'start', lineas: [16, 32, 46.5], tam: [17, 13.5, 13.5] }),
    },
    escritorio: {
      ancho: 800, alto: 424, cabecera: { x: 400, y: 21, tam: 15 },
      col: { izq: 206, der: 418 }, tronco: { x: 386, w: 28 },
      piezaY: (fila) => 32 + fila * 132,
      rotulo: (col, fila) => ({ x: col === 'izq' ? 196 : 604, y: 32 + fila * 132, ancla: col === 'izq' ? 'end' : 'start', lineas: [42, 61, 79], tam: [15, 13, 13] }),
    },
  };

  // ---------- Cortes ----------
  const CORTE = { hiper: 0.15, hipo: -0.15, cetosis: 0.15, cetonasAcidosis: 0.35, acido: -0.15, umbralRinon: 0.4, limite: 0.03, activa: 0.15 };
  /** Qué no se mueve en cada escala (el icono del reloj). */
  const QUIETO = {
    minutos: { glucogeno: true, cortisol: true, cetonas: true, hba1c: true },
    dias: { hba1c: true },
    estable: {},
  };

  // ---------- Formas pequeñas ----------
  const hex = (x, y, r) => { let d = ''; for (let i = 0; i < 6; i++) { const a = (Math.PI / 3) * i; d += `${i ? 'L' : 'M'}${f1(x + r * Math.cos(a))} ${f1(y + r * Math.sin(a))}`; } return d + 'Z'; };
  const tri = (x, y, r) => `M${f1(x)} ${f1(y - r)}L${f1(x + r * 0.95)} ${f1(y + r * 0.7)}L${f1(x - r * 0.95)} ${f1(y + r * 0.7)}Z`;
  const rombo = (x, y, r) => `M${f1(x)} ${f1(y - r)}L${f1(x + r * 0.8)} ${f1(y)}L${f1(x)} ${f1(y + r)}L${f1(x - r * 0.8)} ${f1(y)}Z`;
  const cruz = (x, y, r) => `M${f1(x - r)} ${f1(y)}H${f1(x + r)}M${f1(x)} ${f1(y - r)}V${f1(y + r)}`;
  const reloj = (x, y, r = 6) => `<g class="gl-reloj" aria-hidden="true"><circle cx="${x}" cy="${y}" r="${r}" fill="${COL.fondo}" stroke="${COL.tenue}" stroke-width="1.4"/><path d="M${x} ${y}V${f1(y - r * 0.65)}M${x} ${y}H${f1(x + r * 0.5)}" stroke="${COL.tenue}" stroke-width="1.4" stroke-linecap="round"/></g>`;
  /** Ancho de un caudal: de 0,8 (cerrado) a 5,8 (al máximo); 3,3 lo normal. */
  const ancho = (v) => f1(0.8 + 5 * cl((1 + v) / 2, 0, 1));
  /** Periodo de la animación de un caudal (más caudal, más rápido). */
  const periodo = (v) => f1(2.4 / (0.3 + cl((1 + v) / 2, 0, 1) * 1.4)) + 's';
  /** Recuento en ranuras de 0 a 4 (2 lo normal): «=» 2, «↑↑» 3, +1 → 4, −0,5 → 1, −1 → 0. */
  const ranuras4 = (v) => Math.round(cl(2 + 2 * v, 0, 4));
  /** Puntos repartidos a lo largo de una recta. */
  const aLoLargo = (n, x0, y0, x1, y1) => Array.from({ length: n }, (_, i) => [f1(x0 + ((i + 0.5) / n) * (x1 - x0)), f1(y0 + ((i + 0.5) / n) * (y1 - y0))]);

  // =====================================================================
  // calcular: de los valores del modelo a las propiedades del dibujo
  // (lo que será src/app/glucemia/calculo.ts, sin DOM)
  // =====================================================================
  function calcular(s, escala, causas = {}) {
    const v = (id) => cl(s[id] ?? 0);
    const c = (id) => cl(causas[id] ?? s[id] ?? 0, 0, 1);
    const quieto = QUIETO[escala] || {};
    const g = v('glucemia'), k = v('cetonas'), bic = v('bicarbonato');
    const ins = v('insulina'), secr = v('secrecionInsulina'), glucag = v('glucagon');
    const glucogeno = v('glucogeno'), ggl = v('glucogenolisis'), gng = v('gluconeogenesis'), phg = v('phg');
    const capt = v('captacionMuscular'), lip = v('lipolisis'), cetog = v('cetogenesis');
    const tfg = v('tfg'), diur = v('diuresis'), gu = cl(s.glucosuria ?? 0, 0, 1);
    const adr = v('simpatico'), cort = v('glucocorticoide'), lact = v('lactato'), hba1c = v('hba1c');
    const deficit = c('deficitInsulina'), resist = c('resistenciaInsulina');
    const comida = c('comida'), ayuno = c('ayuno'), renal = c('caidaFiltracion');

    const d = { escala, valores: s };

    // Sangre (tronco)
    const acida = bic <= CORTE.acido;
    d.sangre = {
      g, k, bic, acida,
      relleno: mezcla(COL.sangre, COL.sangreAcida, (-bic - 0.1) / 0.6),
      fracGlucosa: cl(0.16 * (1 + 1.1 * g), 0.03, 0.4),   // fracción de las ranuras con glucosa
      fracCetonas: cl(0.3 * Math.max(0, k), 0, 0.3),      // con cetonas por debajo de 0, ninguna
      hba1c, glucados: escala === 'estable' ? Math.round(cl(4 * Math.max(0, hba1c), 0, 4)) : 0,
      relojHematies: !!quieto.hba1c,
    };

    // Hígado
    // G25 (b): dos tramos; el depósito vacío (−1) es 0 gránulos y lo normal, 11.
    const llenado = glucogeno < 0 ? cl(0.55 * (1 + glucogeno), 0, 1) : cl(0.55 + 0.45 * glucogeno, 0, 1);
    d.higado = {
      llenado, granulos: Math.round(20 * llenado),
      wGlucogenolisis: ancho(ggl), tGlucogenolisis: periodo(ggl),
      wGluconeogenesis: ancho(gng), tGluconeogenesis: periodo(gng),
      giro: f1(6 / (0.3 + cl((1 + gng) / 2, 0, 1) * 1.4)) + 's',
      wCetonas: ancho(cetog), tCetonas: periodo(cetog), rombos: Math.round(cl(4 * cetog, 0, 4)),
      wAG: ancho(lip), tAG: periodo(lip),
      insulina: ranuras4(ins), glucagon: ranuras4(glucag), resistencia: f1(0.85 * resist),
      reloj: !!quieto.glucogeno,
    };

    // Páncreas (islote)
    d.pancreas = {
      betaVivas: Math.round(8 * (1 - deficit)), insulina: ranuras4(secr), glucagon: ranuras4(glucag),
      incretinas: escala === 'minutos' ? comida : 0,
    };

    // Intestino: la comida solo actúa en «Minutos»; el ayuno, desde «Días»
    const comidaActiva = escala === 'minutos' ? comida : 0;
    d.intestino = {
      comidaActiva, comidaFantasma: comida >= CORTE.activa && escala !== 'minutos',
      ayunoActivo: ayuno >= CORTE.activa && escala !== 'minutos', ayunoFantasma: ayuno >= CORTE.activa && escala === 'minutos',
      bocados: Math.round(10 * comida),
      wSalida: comidaActiva > 0.02 ? f1(0.8 + 5 * comidaActiva) : 0, tSalida: periodo(comidaActiva * 2 - 1),
      wIncretinas: comidaActiva > 0.02 ? f1(1 + 2.5 * comidaActiva) : 0,
    };

    // Grasa
    const fa = cl((1 + lip) / 2, 0, 1);
    d.grasa = {
      rGota: f1(15 * (1 - 0.3 * Math.max(0, lip))), acidos: Math.round(6 * fa), wAG: ancho(lip), tAG: periodo(lip),
      insulina: ranuras4(ins), resistencia: f1(0.85 * resist),
    };

    // Músculo
    d.musculo = {
      abiertas: Math.round(cl(3 + 3 * capt, 0, 6)), wEntrada: ancho(capt), tEntrada: periodo(capt),
      insulina: ranuras4(ins), resistencia: f1(0.85 * resist),
    };

    // Riñón y suprarrenal
    d.rinon = {
      nivel: cl((g + 1) / 2, 0, 1), rebosa: gu > 0.02, wRebose: f1(0.8 + 4 * gu), tRebose: periodo(gu * 2 - 1),
      // G25 (a) de la revisión de la calibración: la poliuria del debut (+0,3) tiene que dar más gotas que lo normal.
      gotas: Math.round(cl(2 + 4 * diur, 0, 4)), glucosaEnOrina: gu > 0.05,
      apagados: Math.round(cl(4 * Math.max(0, -tfg) * 1.15, 0, 4)),
      rayos: Math.round(cl(4 * Math.max(0, adr), 0, 4)), cortisol: Math.round(cl(6 * Math.max(0, cort), 0, 6)),
      relojCortisol: !!quieto.cortisol,
    };

    // Carriles del tronco
    d.carriles = { acidos: Math.round(6 * fa), incretinas: Math.round(5 * d.pancreas.incretinas) };

    // Rótulos (fuera de las piezas) y texto para el lector de pantalla
    const F = flecha;
    const r = {};
    r.cabecera = `Sangre · glucosa ${F(g)} · cetonas ${F(k)}${acida ? ' · ácida' : ''}`;
    r.higado = ['Hígado', `sale glucosa ${F(phg)}`, `glucógeno ${F(glucogeno)} · cetonas ${F(cetog)}`];
    r.pancreas = ['Páncreas (islote)', `insulina ${F(secr)} · glucagón ${F(glucag)}`, deficit >= CORTE.activa ? (deficit >= 0.75 ? 'sin células β' : 'faltan células β') : ''];
    let int2, int3 = '';
    if (comidaActiva >= CORTE.activa) { int2 = `entra glucosa ${F(comidaActiva)}`; int3 = 'incretinas al páncreas'; }
    else if (d.intestino.comidaFantasma) int2 = 'comida: solo en Minutos';
    else if (d.intestino.ayunoActivo) int2 = 'en ayuno: no entra nada';
    else if (d.intestino.ayunoFantasma) int2 = 'ayuno: desde Días';
    else int2 = 'entre comidas';
    r.intestino = ['Intestino', int2, int3];
    r.grasa = ['Grasa', `ácidos grasos ${F(lip)}`, resist >= CORTE.activa ? 'resiste a la insulina' : ''];
    const mus3 = [resist >= CORTE.activa ? (lact >= CORTE.activa ? 'resiste' : 'resiste a la insulina') : '', lact >= CORTE.activa ? `lactato ${F(lact)}` : ''].filter(Boolean).join(' · ');
    r.musculo = ['Músculo', `capta glucosa ${F(capt)}`, mus3];
    const filtraMal = tfg <= -CORTE.activa || renal >= CORTE.activa && escala === 'estable' && tfg < 0;
    r.rinon = ['Riñón y suprarrenal', filtraMal ? `filtra ${F(tfg)} · glucosa en orina ${F(gu)}` : `glucosa en orina ${F(gu)}`,
      adr >= CORTE.activa || cort >= CORTE.activa ? `adrenalina ${F(adr)} · cortisol ${F(cort)}` : ''];
    d.rotulos = r;
    d.aria = [r.cabecera, ...['higado', 'pancreas', 'intestino', 'grasa', 'musculo', 'rinon'].map((p) => r[p].filter(Boolean).join(', '))].join('. ') + '.';
    return d;
  }

  // =====================================================================
  // Piezas (coordenadas locales 176 × 120, puerto a la derecha)
  // =====================================================================
  function dock(n, xs, y, forma, color, r) {
    return xs.map((x, i) => i < n
      ? `<path d="${forma(x, y, r)}" fill="${color}" stroke="${COL.fondo}" stroke-width="1"/>`
      : `<path d="${forma(x, y, r)}" fill="none" stroke="${COL.vacio}" stroke-width="1" stroke-dasharray="2 2"/>`).join('');
  }
  const rayado = (x, y, w, h, op) => (op > 0.02 ? `<rect class="gl-resiste" x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="url(#gl-rayas-resiste)" stroke="${COL.texto2}" stroke-width="1" stroke-dasharray="3 2" opacity="${op}"/>` : '');
  const caudal = (dd, w, t, color, op = {}) => (w > 0
    ? `<path d="${dd}" stroke="${color}" stroke-width="${w}" fill="none" stroke-linecap="round" opacity="0.45"/><path class="gl-flujo" style="--t:${t}" d="${dd}" stroke="${color}" stroke-width="${w}" fill="none"${op.punta ? ' marker-end="url(#gl-punta)"' : ''}/>`
    : '');

  function piezaHigado(d) {
    const h = d.higado;
    let s = `<path d="M8 54C6 26 46 16 98 16C140 16 170 24 170 42C170 60 150 76 118 92C88 107 58 116 36 112C16 108 9 86 8 54Z" fill="${COL.higado}" stroke="${COL.higadoBorde}" stroke-width="2"/>`;
    // Depósito de glucógeno: 20 gránulos que se llenan desde abajo
    s += `<rect x="22" y="30" width="52" height="72" rx="8" fill="#3A1715" stroke="${COL.glucogeno}" stroke-width="1.2" opacity="0.95"/>`;
    for (let i = 0; i < 20; i++) {
      const fila = Math.floor(i / 4), col = i % 4, x = 31 + col * 11.3, y = 93 - fila * 14;
      s += i < h.granulos
        ? `<circle cx="${f1(x)}" cy="${y}" r="4.3" fill="${COL.glucogeno}"/><circle cx="${f1(x)}" cy="${y}" r="1.4" fill="#7A5420"/>`
        : `<circle cx="${f1(x)}" cy="${y}" r="4.3" fill="none" stroke="${COL.vacio}" stroke-width="1" stroke-dasharray="2 2"/>`;
    }
    s += `<path d="M24 ${f1(102 - 72 * 0.55)}H72" stroke="${COL.texto}" stroke-width="1" stroke-dasharray="1.5 2.5" opacity="0.8"/>`;
    if (h.reloj) s += reloj(80, 32);
    // Grifo 1 (glucogenólisis) y grifo 2 (gluconeogénesis, la «fábrica»), que se juntan en el puerto
    s += caudal('M74 46C118 46 150 46 180 57', h.wGlucogenolisis, h.tGlucogenolisis, COL.glucosa);
    s += caudal('M124 74C150 74 162 66 180 62', h.wGluconeogenesis, h.tGluconeogenesis, COL.glucosa);
    let dientes = '';
    for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4; dientes += `M${f1(112 + 10 * Math.cos(a))} ${f1(74 + 10 * Math.sin(a))}L${f1(112 + 15 * Math.cos(a))} ${f1(74 + 15 * Math.sin(a))}`; }
    s += `<g class="gl-engranaje" style="--t:${h.giro}"><circle cx="112" cy="74" r="11" fill="#4A1E1C" stroke="${COL.membrana}" stroke-width="1.6"/><path d="${dientes}" stroke="${COL.membrana}" stroke-width="4" stroke-linecap="round"/><circle cx="112" cy="74" r="3.5" fill="${COL.membrana}"/></g>`;
    // Ácidos grasos que llegan de la grasa (por la sangre) a la fábrica y a la cetogénesis
    s += caudal('M180 80C156 80 140 86 122 90', h.wAG, h.tAG, COL.grasa);
    // Cetogénesis: matraz y salida de cetonas
    s += `<path d="M84 92h8v4l6 10h-20l6-10z" fill="#3A2240" stroke="${COL.cetona}" stroke-width="1.4"/>`;
    s += caudal('M98 102C130 102 156 100 180 94', h.wCetonas, h.tCetonas, COL.cetona);
    aLoLargo(h.rombos, 112, 102, 172, 96).forEach(([x, y]) => { s += `<path d="${rombo(x, y, 4)}" fill="${COL.cetona}" stroke="${COL.fondo}" stroke-width="0.8"/>`; });
    // Receptores: insulina (hexágonos) y glucagón (triángulos)
    s += rayado(84, 0, 46, 14, h.resistencia);
    s += dock(h.insulina, [90, 101, 112, 123], 7, hex, COL.insulina, 4.6);
    s += dock(h.glucagon, [139, 150, 161, 172], 7.5, tri, COL.glucagon, 5);
    return s;
  }

  function piezaPancreas(d) {
    const p = d.pancreas;
    const cx = 86, cy = 58, R = 44;
    let s = `<path d="M2 100C8 88 24 88 36 94C48 100 50 112 40 116C24 120 4 114 2 100Z" fill="${COL.pancreas}" stroke="${COL.pancreasBorde}" stroke-width="1.5"/>`;
    s += `<circle cx="30" cy="100" r="4" fill="none" stroke="${COL.texto}" stroke-width="1.2"/><path d="M33 97L${cx - 30} ${cy + 32}M27 97L${cx - 41} ${cy + 15}" stroke="${COL.texto}" stroke-width="1" stroke-dasharray="2 2" opacity="0.7"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${COL.islote}" stroke="${COL.texto}" stroke-width="2"/>`;
    // Células α en la periferia (7) y β en el centro (8)
    for (let i = 0; i < 7; i++) {
      const a = (i * 2 * Math.PI) / 7 - Math.PI / 2, x = f1(cx + 33 * Math.cos(a)), y = f1(cy + 33 * Math.sin(a));
      s += `<circle cx="${x}" cy="${y}" r="7" fill="${COL.glucagon}" opacity="0.85"/><circle cx="${x}" cy="${y}" r="2" fill="#5A2A1C"/>`;
    }
    const betas = [[cx, cy]];
    for (let i = 0; i < 7; i++) { const a = (i * 2 * Math.PI) / 7; betas.push([f1(cx + 16 * Math.cos(a)), f1(cy + 16 * Math.sin(a))]); }
    // Las que se pierden primero, repartidas (no todas de un lado)
    const orden = [0, 4, 1, 6, 3, 7, 2, 5];
    const vivas = new Set(orden.slice(0, p.betaVivas));
    betas.forEach(([x, y], i) => {
      s += vivas.has(i)
        ? `<circle cx="${x}" cy="${y}" r="7" fill="${COL.insulina}"/><circle cx="${x}" cy="${y}" r="2" fill="#1F4A3A"/>`
        : `<circle cx="${x}" cy="${y}" r="6.5" fill="none" stroke="${COL.vacio}" stroke-width="1.2" stroke-dasharray="2 2"/><path d="M${x - 3} ${y - 3}l6 6m0-6l-6 6" stroke="${COL.vacio}" stroke-width="1.2"/>`;
    });
    // Lo que sale a la sangre: insulina arriba, glucagón abajo
    s += dock(p.insulina, [140, 151, 162, 173], 44, hex, COL.insulina, 4.6);
    s += dock(p.glucagon, [140, 151, 162, 173], 74, tri, COL.glucagon, 5);
    // Incretinas que llegan del intestino (solo con la comida, en «Minutos»)
    if (p.incretinas > 0.02) {
      s += `<path class="gl-flujo" style="--t:1.2s" d="M180 100C156 104 132 104 118 94" stroke="${COL.incretina}" stroke-width="${f1(1 + 2.5 * p.incretinas)}" fill="none" marker-end="url(#gl-punta-incretina)"/>`;
      aLoLargo(Math.max(1, Math.round(3 * p.incretinas)), 170, 101, 136, 102).forEach(([x, y]) => { s += `<path d="${cruz(x, y - 6, 3.2)}" stroke="${COL.incretina}" stroke-width="1.8"/>`; });
    }
    return s;
  }

  function piezaIntestino(d) {
    const t = d.intestino;
    const vacio = t.ayunoActivo;
    let s = `<path d="M14 16C40 4 72 10 74 30C76 50 56 58 42 54C28 50 16 40 14 16Z" fill="${vacio ? '#3A2420' : COL.estomago}" stroke="${COL.estomagoBorde}" stroke-width="1.6"${vacio ? ' stroke-dasharray="4 3"' : ''}/>`;
    const tubo = 'M44 56C44 70 20 70 20 84C20 98 60 98 60 84C60 72 96 72 96 86C96 100 130 100 130 86C130 74 112 68 122 60';
    s += `<path d="${tubo}" stroke="${COL.intestino}" stroke-width="14" fill="none" stroke-linecap="round"/><path d="${tubo}" stroke="${vacio ? '#2A1A18' : COL.luz}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    // Bocados de la comida (glucosa): llenos en «Minutos»; en otra escala, solo el contorno
    const sitios = [[30, 22], [44, 18], [58, 22], [36, 34], [52, 32], [64, 38], [20, 84], [40, 94], [78, 74], [112, 98]];
    for (let i = 0; i < t.bocados; i++) {
      const [x, y] = sitios[i];
      s += t.comidaActiva > 0.02 ? `<circle cx="${x}" cy="${y}" r="3.6" fill="${COL.glucosa}"/>` : `<circle cx="${x}" cy="${y}" r="3.6" fill="none" stroke="${COL.texto2}" stroke-width="1" stroke-dasharray="2 2"/>`;
    }
    // Salida de glucosa a la sangre y de incretinas al páncreas
    s += caudal('M124 60C146 60 162 60 180 60', t.wSalida, t.tSalida, COL.glucosa);
    if (t.wIncretinas > 0) {
      s += `<path class="gl-flujo" style="--t:1.2s" d="M80 40C120 40 150 40 180 40" stroke="${COL.incretina}" stroke-width="${t.wIncretinas}" fill="none"/>`;
      aLoLargo(3, 96, 40, 172, 40).forEach(([x, y]) => { s += `<path d="${cruz(x, y - 7, 3.2)}" stroke="${COL.incretina}" stroke-width="1.8"/>`; });
    }
    return s;
  }

  function piezaGrasa(d) {
    const a = d.grasa;
    const celulas = [[26, 38], [64, 28], [102, 38], [38, 82], [78, 80], [116, 82]];
    let s = `<path d="M6 20C30 4 120 4 140 16C150 40 150 96 136 108C110 118 30 118 10 106C2 80 2 40 6 20Z" fill="${COL.adiposo}" stroke="#6B5A44" stroke-width="1.2"/>`;
    for (const [x, y] of celulas) {
      s += `<circle cx="${x}" cy="${y}" r="19" fill="#2A221A" stroke="${COL.adipocito}" stroke-width="1.4"/><circle cx="${x}" cy="${y}" r="${a.rGota}" fill="${COL.grasa}" opacity="0.9"/><ellipse cx="${x + 13}" cy="${y + 11}" rx="3" ry="2" fill="#6B5A44"/>`;
    }
    // Ácidos grasos que salen a la sangre (y suben al hígado por el carril de la izquierda del tronco)
    s += caudal('M132 60C150 60 164 62 180 64', a.wAG, a.tAG, COL.grasa);
    aLoLargo(Math.min(3, a.acidos), 138, 60, 174, 63).forEach(([x, y]) => { s += `<ellipse cx="${x}" cy="${y - 7}" rx="3.6" ry="2" fill="${COL.grasa}"/>`; });
    s += rayado(132, 0, 46, 15, a.resistencia);
    s += dock(a.insulina, [138, 149, 160, 171], 7.5, hex, COL.insulina, 4.6);
    return s;
  }

  function piezaMusculo(d) {
    const m = d.musculo;
    let s = '';
    for (const y of [20, 50, 80]) {
      s += `<rect x="6" y="${y}" width="134" height="27" rx="13" fill="${COL.musculo}" stroke="${COL.estria}" stroke-width="1"/>`;
      let estrias = '';
      for (let x = 18; x < 132; x += 7) estrias += `M${x} ${y + 4}V${y + 23}`;
      s += `<path d="${estrias}" stroke="${COL.estria}" stroke-width="1.2"/>`;
    }
    // Membrana con 6 puertas GLUT4: abiertas = 3 + 3 · captación
    s += `<path d="M147 14V112" stroke="${COL.membrana}" stroke-width="2.2"/>`;
    for (let i = 0; i < 6; i++) {
      const y = 20 + 15 * i;
      if (i < m.abiertas) s += `<rect x="144" y="${y}" width="6" height="11" fill="${COL.fondo}"/><path d="M142 ${y}H152M142 ${y + 11}H152" stroke="${COL.membrana}" stroke-width="2"/><circle cx="139" cy="${y + 5.5}" r="3" fill="${COL.glucosa}"/>`;
      else s += `<rect x="143.5" y="${y}" width="7" height="11" rx="1.5" fill="${COL.membrana}"/>`;
    }
    // Glucosa que entra desde la sangre
    s += caudal('M180 60H154', m.wEntrada, m.tEntrada, COL.glucosa);
    s += rayado(154, 18, 24, 86, m.resistencia);
    // Llaves de insulina junto a las puertas (en columna)
    [28, 44, 76, 92].forEach((y, i) => {
      s += i < m.insulina
        ? `<path d="${hex(163, y, 4.6)}" fill="${COL.insulina}" stroke="${COL.fondo}" stroke-width="1"/>`
        : `<path d="${hex(163, y, 4.6)}" fill="none" stroke="${COL.vacio}" stroke-width="1" stroke-dasharray="2 2"/>`;
    });
    return s;
  }

  function piezaRinon(d) {
    const r = d.rinon;
    let s = '';
    // Suprarrenal: corteza (cortisol) y médula (adrenalina)
    s += `<path d="M28 34C30 18 46 10 60 14C72 18 76 28 72 36Z" fill="${COL.corteza}" stroke="#A88A48" stroke-width="1.2"/><ellipse cx="51" cy="26" rx="9" ry="4.5" fill="${COL.medula}"/>`;
    [40, 47, 54, 61].slice(0, r.rayos).forEach((x) => { s += `<path d="M${x} 12l-3 -4l4 -2l-3 -5" stroke="${COL.acento}" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; });
    [[22, 26], [16, 16], [24, 7], [80, 26], [86, 16], [78, 7]].slice(0, r.cortisol).forEach(([x, y]) => { s += `<circle cx="${x}" cy="${y}" r="3" fill="${COL.corteza}" stroke="${COL.fondo}" stroke-width="0.8"/>`; });
    if (r.relojCortisol) s += reloj(92, 30);
    // Riñón con cuatro glomérulos (apagados con la filtración baja)
    s += `<path d="M48 38C72 36 88 52 86 66C84 70 76 70 74 74C72 79 82 82 84 88C82 100 68 106 48 104C24 102 12 88 14 72C16 52 26 40 48 38Z" fill="${COL.rinon}" stroke="${COL.rinonBorde}" stroke-width="1.8"/>`;
    [[32, 58], [26, 78], [38, 94], [52, 50]].forEach(([x, y], i) => {
      s += i < 4 - r.apagados
        ? `<circle cx="${x}" cy="${y}" r="5" fill="${COL.rinonBorde}" stroke="${COL.texto}" stroke-width="1"/>`
        : `<circle cx="${x}" cy="${y}" r="5" fill="none" stroke="${COL.vacio}" stroke-width="1.2" stroke-dasharray="2 2"/><path d="M${x - 3} ${y - 3}l6 6m0-6l-6 6" stroke="${COL.vacio}" stroke-width="1.1"/>`;
    });
    // Rebosadero: el nivel es la glucemia; por encima del umbral (0,4), rebosa a la orina
    const y0 = 22, alto = 88, yN = f1(y0 + alto * (1 - r.nivel)), yU = f1(y0 + alto * (1 - (CORTE.umbralRinon + 1) / 2)), y00 = f1(y0 + alto / 2);
    s += `<rect x="104" y="${y0}" width="30" height="${alto}" rx="4" fill="#211A17" stroke="${COL.texto2}" stroke-width="1.4"/>`;
    s += `<rect x="105.5" y="${yN}" width="27" height="${f1(y0 + alto - yN - 1.5)}" rx="2" fill="${COL.glucosa}" opacity="0.85"/>`;
    s += `<path d="M104 ${y00}H134" stroke="${COL.fondo}" stroke-width="1.2" stroke-dasharray="1.5 2.5"/><path d="M104 ${y00}H134" stroke="${COL.texto}" stroke-width="0.8" stroke-dasharray="1.5 2.5" transform="translate(0 -1.2)" opacity="0.7"/>`;
    s += `<path d="M98 ${yU}H138" stroke="${COL.acento}" stroke-width="1.6" stroke-dasharray="5 3"/><path d="M104 ${yU - 4}L98 ${yU}L104 ${yU + 4}" fill="${COL.acento}"/>`;
    s += `<path d="M180 64H134" stroke="#7A2A2A" stroke-width="6"/>`;
    if (r.rebosa) s += caudal(`M100 ${yU}C94 ${yU} 94 ${yU + 20} 94 112`, r.wRebose, r.tRebose, COL.glucosa);
    // Orina: gotas (diuresis), con glucosa dentro si la hay
    [20, 36, 52, 68].slice(0, r.gotas).forEach((x) => {
      s += `<path d="M${x} 106c-4 6-5 8-5 10a5 5 0 0 0 10 0c0-2-1-4-5-10z" fill="${COL.orina}" stroke="${COL.fondo}" stroke-width="0.8"/>`;
      if (r.glucosaEnOrina) s += `<circle cx="${x}" cy="116" r="2.2" fill="${COL.glucosa}" stroke="#7A6A20" stroke-width="0.6"/>`;
    });
    return s;
  }

  const PIEZAS = { higado: piezaHigado, pancreas: piezaPancreas, intestino: piezaIntestino, grasa: piezaGrasa, musculo: piezaMusculo, rinon: piezaRinon };

  // =====================================================================
  // Tronco (la sangre)
  // =====================================================================
  function tronco(d, D) {
    const t = D.tronco, y0 = D.piezaY(0), y1 = D.piezaY(2) + PIEZA.h, x = t.x, sg = d.sangre;
    let s = `<rect x="${x}" y="${y0 - 6}" width="${t.w}" height="${y1 - y0 + 12}" rx="12" fill="${sg.relleno}" stroke="${COL.pared}" stroke-width="2"/>`;
    // Hematíes (la HbA1c: gránulos pegados, solo en estado estable)
    const yh = [0.17, 0.5, 0.83].map((f) => f1(y0 + f * (y1 - y0)));
    yh.forEach((y) => {
      s += `<ellipse cx="${x + 14}" cy="${y}" rx="8" ry="7" fill="${COL.hematie}" stroke="${COL.hematieBorde}" stroke-width="1.2"/>`;
      if (sg.relojHematies) s += reloj(x + 14, y, 4.6);
      else s += `<ellipse cx="${x + 14}" cy="${y}" rx="3.5" ry="2.8" fill="#7A2422"/>`;
      [[-7, -3], [7, -3], [-6, 5], [6, 5]].slice(0, sg.glucados).forEach(([dx, dy]) => { s += `<circle cx="${x + 14 + dx}" cy="${y + dy}" r="2.2" fill="${COL.glucosa}" stroke="${COL.fondo}" stroke-width="0.6"/>`; });
    });
    // Ranuras para la glucosa y las cetonas (dos columnas al tresbolillo, sin pisar los hematíes)
    const ranuras = [];
    for (let y = y0 + 2; y <= y1 - 2; y += 8) for (const [dx, dy] of [[10, 0], [18, 4]]) {
      const yy = y + dy;
      if (yy <= y1 - 2 && yh.every((h) => Math.abs(h - yy) > 11)) ranuras.push([x + dx, yy]);
    }
    // Reparto parejo a lo largo del tronco: la glucosa en las ranuras donde ⌊(i + 1) · f⌋ cambia;
    // las cetonas, igual pero desplazadas media ranura y sin pisar la glucosa.
    const fG = sg.fracGlucosa, fK = sg.fracCetonas, usadas = new Set();
    ranuras.forEach(([px, py], i) => {
      if (Math.floor((i + 1) * fG) > Math.floor(i * fG)) { usadas.add(i); s += `<circle cx="${px}" cy="${py}" r="3" fill="${COL.glucosa}"/>`; }
    });
    ranuras.forEach(([px, py], i) => {
      if (usadas.has(i)) return;
      if (Math.floor((i + 1.5) * fK) > Math.floor((i + 0.5) * fK)) s += `<path d="${rombo(px, py, 3.8)}" fill="${COL.cetona}"/>`;
    });
    // Carril izquierdo: ácidos grasos de la grasa al hígado (suben)
    const yAGa = D.piezaY(1) + PUERTO.grasaAG, yAGb = D.piezaY(0) + PUERTO.higadoAG;
    s += `<path d="M${x + 4} ${yAGa}V${yAGb + 6}" stroke="${COL.grasa}" stroke-width="1" stroke-dasharray="2 3" opacity="0.8" marker-end="url(#gl-punta-grasa)"/>`;
    aLoLargo(d.carriles.acidos, x + 4, yAGa - 6, x + 4, yAGb + 14).forEach(([px, py]) => { s += `<ellipse cx="${px}" cy="${py}" rx="2" ry="3.6" fill="${COL.grasa}"/>`; });
    // Carril derecho: incretinas del intestino al páncreas (suben; solo con la comida)
    if (d.carriles.incretinas > 0) {
      const yIa = D.piezaY(1) + PUERTO.intestinoIncretinas, yIb = D.piezaY(0) + PUERTO.pancreasIncretinas;
      s += `<path d="M${x + 24} ${yIa}V${yIb + 6}" stroke="${COL.incretina}" stroke-width="1" stroke-dasharray="2 3" marker-end="url(#gl-punta-incretina)"/>`;
      aLoLargo(d.carriles.incretinas, x + 24, yIa - 4, x + 24, yIb + 14).forEach(([px, py]) => { s += `<path d="${cruz(px, py, 2.8)}" stroke="${COL.incretina}" stroke-width="1.6"/>`; });
    }
    return s;
  }

  // =====================================================================
  // La vista entera
  // =====================================================================
  const conFlechas = (t) => t.replace(/(↑↑|↓↓|↑|↓|=)/g, '<tspan class="gl-fl">$1</tspan>');
  let contador = 0;

  const DEFS = `<defs>
    <pattern id="gl-rayas-resiste" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#1C1916" opacity="0.55"/><path d="M0 0V6" stroke="#CFC6B6" stroke-width="2"/></pattern>
    <pattern id="gl-rayas-limite" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V5" stroke="#A89F91" stroke-width="1.4" opacity="0.6"/></pattern>
    <marker id="gl-punta" viewBox="0 0 6 6" refX="3" refY="3" markerWidth="3" markerHeight="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#F3E7C6"/></marker>
    <marker id="gl-punta-grasa" viewBox="0 0 6 6" refX="3" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#E3C26A"/></marker>
    <marker id="gl-punta-incretina" viewBox="0 0 6 6" refX="3" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#9FC9E0"/></marker>
  </defs>`;

  const CSS = `
  .gl-vista text{font-family:'IBM Plex Sans Condensed','Arial Narrow','Liberation Sans Narrow',sans-serif}
  .gl-vista .gl-fl{font-family:'IBM Plex Mono',ui-monospace,monospace;font-weight:500}
  .gl-vista .gl-r1{fill:#EDE6D6;font-weight:600}.gl-vista .gl-r2{fill:#CFC6B6}
  .gl-flujo{stroke-dasharray:5 4;animation:gl-fluye var(--t,1.4s) linear infinite}
  @keyframes gl-fluye{to{stroke-dashoffset:-18}}
  .gl-engranaje{transform-box:fill-box;transform-origin:center;animation:gl-gira var(--t,4s) linear infinite}
  @keyframes gl-gira{to{transform:rotate(360deg)}}
  .gl-pausa .gl-flujo,.gl-pausa .gl-engranaje{animation-play-state:paused}
  @media (prefers-reduced-motion:reduce){.gl-flujo,.gl-engranaje{animation:none}}`;

  /** SVG de la vista. op.movil: disposición del móvil. */
  function svgVista(v, escala, causas, op = {}) {
    const D = op.movil ? DISPOSICION.movil : DISPOSICION.escritorio;
    const d = calcular(v, escala, causas);
    let s = '';
    s += `<text class="gl-r1" x="${D.cabecera.x}" y="${D.cabecera.y}" font-size="${D.cabecera.tam}" text-anchor="middle" data-rotulo="cabecera">${conFlechas(d.rotulos.cabecera)}</text>`;
    s += tronco(d, D);
    for (const [id, sitio] of Object.entries(SITIO)) {
      const x0 = D.col[sitio.col], y0 = D.piezaY(sitio.fila);
      const tr = sitio.col === 'izq' ? `translate(${x0} ${y0})` : `translate(${x0 + PIEZA.w} ${y0}) scale(-1 1)`;
      s += `<g class="gl-pieza" data-pieza="${id}" data-caja="${sitio.col === 'izq' ? x0 : x0} ${y0} ${PIEZA.w} ${PIEZA.h}" transform="${tr}">${PIEZAS[id](d)}</g>`;
      const R = D.rotulo(sitio.col, sitio.fila);
      d.rotulos[id].forEach((t, i) => {
        if (!t) return;
        s += `<text class="${i ? 'gl-r2' : 'gl-r1'}" x="${R.x}" y="${R.y + R.lineas[i]}" font-size="${R.tam[i]}" text-anchor="${R.ancla}" data-rotulo="${id}-${i}">${conFlechas(t)}</text>`;
      });
    }
    const n = ++contador;
    return { d, svg: `<svg class="gl-vista" viewBox="0 0 ${D.ancho} ${D.alto}" role="img" aria-labelledby="gl-aria-${n}" style="width:100%;height:auto;display:block"><title id="gl-aria-${n}">${d.aria}</title>${DEFS}${s}</svg>` };
  }

  // =====================================================================
  // Mapa glucosa–cetonas (indicador principal)
  // =====================================================================
  // G25 (c): las cetonas van de 0 a 1 (G8) y los casos llegan a +0,65: el plano, de −0,05 a 0,8.
  const PLANO = { x0: 44, x1: 304, y0: 212, y1: 18, gMin: -0.6, gMax: 1, kMin: -0.05, kMax: 0.8 };
  const gx = (g) => f1(PLANO.x0 + ((cl(g, PLANO.gMin, PLANO.gMax) - PLANO.gMin) / (PLANO.gMax - PLANO.gMin)) * (PLANO.x1 - PLANO.x0));
  const ky = (k) => f1(PLANO.y0 - ((cl(k, PLANO.kMin, PLANO.kMax) - PLANO.kMin) / (PLANO.kMax - PLANO.kMin)) * (PLANO.y0 - PLANO.y1));

  /** Lectura del mapa (lo que será una función pura del tema, como perfil.ts de la IC). */
  function leerMapa(v) {
    const g = v.glucemia ?? 0, k = v.cetonas ?? 0, b = v.bicarbonato ?? 0;
    const glu = g >= CORTE.hiper ? 'hiper' : g <= CORTE.hipo ? 'hipo' : 'normal';
    // Como mapa.ts (G23 y G24 de la revisión de la calibración): la cetoacidosis pide las cetonas por encima
    // del umbral de la 442 (CORTE.cetonasAcidosis, 0,35) y el bicarbonato ≤ −0,15.
    const cetosis = k >= CORTE.cetosis, acidosis = k >= CORTE.cetonasAcidosis && b <= CORTE.acido;
    let nombre;
    if (acidosis) nombre = glu === 'hiper' ? 'Cetoacidosis' : glu === 'hipo' ? 'Cetoacidosis con glucosa baja' : 'Cetoacidosis con glucosa normal';
    else if (cetosis) nombre = glu === 'hiper' ? 'Hiperglucemia con cetosis' : glu === 'hipo' ? 'Hipoglucemia con cetosis' : 'Cetosis con glucosa normal';
    else nombre = glu === 'hiper' ? 'Hiperglucemia sin cetosis' : glu === 'hipo' ? 'Hipoglucemia' : 'Glucosa normal, sin cetosis';
    const sub = acidosis ? 'cetonas altas y bicarbonato bajo: la sangre se acidifica' : cetosis ? 'sin acidosis: el bicarbonato no baja' : '';
    const L = CORTE.limite, cerca = [];
    if (Math.abs(g - CORTE.hiper) < L) cerca.push(glu === 'hiper' ? 'cerca de la glucosa normal' : 'cerca de la hiperglucemia');
    if (Math.abs(g - CORTE.hipo) < L) cerca.push(glu === 'hipo' ? 'cerca de la glucosa normal' : 'cerca de la hipoglucemia');
    if (Math.abs(k - CORTE.cetosis) < L) cerca.push(cetosis ? 'cetosis en el límite' : 'cerca de la cetosis');
    if (k >= CORTE.cetonasAcidosis && Math.abs(b - CORTE.acido) < L) cerca.push(acidosis ? 'acidosis en el límite' : 'cerca de la acidosis');
    return { g, k, b, glu, cetosis, acidosis, nombre, sub, cerca: cerca.join(' y ') };
  }

  /**
   * puntos: [{ g, k, acidosis, actual, letra, etiqueta }]; op.movil: punto y trazos mayores;
   * op.escala: en «minutos», el eje de las cetonas dice que están quietas.
   */
  function svgMapa(puntos, op = {}) {
    const m = op.movil, n = ++contador;
    const X = (v) => gx(v), Y = (v) => ky(v);
    let s = '';
    // Zonas (fondos casi iguales; el nombre no depende solo del color: va en las esquinas y en la etiqueta)
    const zona = (g0, g1, k0, k1, color) => `<rect x="${X(g0)}" y="${Y(k1)}" width="${f1(X(g1) - X(g0))}" height="${f1(Y(k0) - Y(k1))}" fill="${color}"/>`;
    const k0 = PLANO.kMin, k1 = PLANO.kMax;
    s += zona(-0.6, -0.15, k0, k1, '#262A30');
    s += zona(-0.15, 0.15, k0, 0.15, '#2A2620');
    s += zona(0.15, 1, k0, 0.15, '#30262A');
    s += zona(-0.15, 0.15, 0.15, k1, '#2E2A22');
    s += zona(0.15, 1, 0.15, k1, '#342430');
    // Franja de límite (± 0,03) en los tres cortes
    const L = CORTE.limite;
    s += `<g fill="url(#gl-rayas-limite)"><rect x="${X(-0.15 - L)}" y="${PLANO.y1}" width="${f1(X(-0.15 + L) - X(-0.15 - L))}" height="${PLANO.y0 - PLANO.y1}"/><rect x="${X(0.15 - L)}" y="${PLANO.y1}" width="${f1(X(0.15 + L) - X(0.15 - L))}" height="${PLANO.y0 - PLANO.y1}"/><rect x="${X(-0.15)}" y="${Y(0.15 + L)}" width="${f1(X(1) - X(-0.15))}" height="${f1(Y(0.15 - L) - Y(0.15 + L))}"/></g>`;
    // Cortes
    const lw = m ? 2.5 : 1.5;
    s += `<path d="M${X(-0.15)} ${PLANO.y1}V${PLANO.y0}M${X(0.15)} ${PLANO.y1}V${PLANO.y0}M${X(-0.15)} ${Y(0.15)}H${PLANO.x1}" stroke="#A89F91" stroke-width="${lw}"/>`;
    s += `<rect x="${PLANO.x0}" y="${PLANO.y1}" width="${PLANO.x1 - PLANO.x0}" height="${PLANO.y0 - PLANO.y1}" fill="none" stroke="#4A423A" stroke-width="1.2"/>`;
    // Umbral del riñón en el eje de la glucemia
    s += `<path d="M${X(0.4)} ${PLANO.y0 - 6}V${PLANO.y0 + 4}" stroke="#F2B544" stroke-width="${m ? 2.5 : 1.6}"/>`;
    // Nombres de las zonas (solo en el escritorio)
    if (!m) {
      const t = (x, y, txt, ancla = 'start') => `<text x="${x}" y="${y}" font-size="9.5" fill="#A89F91" letter-spacing="0.6" text-anchor="${ancla}">${txt}</text>`;
      s += t(X(-0.6) + 4, PLANO.y1 + 12, 'HIPO-') + t(X(-0.6) + 4, PLANO.y1 + 23, 'GLUCEMIA');
      // G25 (c): con las cetonas desde −0,05, los casos sin cetosis caen junto al borde de abajo; los nombres de
      // abajo van bajo la raya de la cetosis para no pisarlos.
      const yAbajo = f1(Y(0.15) + 20);
      s += t(X(-0.15) + 4, yAbajo, 'NORMAL');
      s += t(PLANO.x1 - 4, yAbajo, 'HIPERGLUCEMIA', 'end');
      s += t(X(-0.15) + 4, PLANO.y1 + 12, 'CETOSIS');
      s += t(PLANO.x1 - 4, PLANO.y1 + 12, 'HIPERGLUCEMIA', 'end') + t(PLANO.x1 - 4, PLANO.y1 + 23, 'Y CETOSIS', 'end');
    }
    // Bandas de la flecha y títulos de los ejes
    const tb = m ? 13 : 11;
    const bandaX = [[-0.375, '↓'], [0, '='], [0.275, '↑'], [0.75, '↑↑']];
    const bandaY = [[0.05, '='], [0.325, '↑'], [0.65, '↑↑']];   // las cetonas no bajan de lo normal (G8)
    bandaX.forEach(([v, a]) => { s += `<text x="${X(v)}" y="${PLANO.y0 + (m ? 17 : 14)}" font-size="${tb}" fill="#CFC6B6" text-anchor="middle" class="gl-fl">${a}</text>`; });
    bandaY.forEach(([v, a]) => { s += `<text x="${PLANO.x0 - 6}" y="${Y(v) + 4}" font-size="${tb}" fill="#CFC6B6" text-anchor="end" class="gl-fl">${a}</text>`; });
    s += `<text x="${X(0.4)}" y="${PLANO.y0 + (m ? 32 : 27)}" font-size="${m ? 12 : 10}" fill="#F2B544" text-anchor="middle">riñón</text>`;
    s += `<text x="${PLANO.x1}" y="${PLANO.y0 + (m ? 32 : 27)}" font-size="${m ? 13 : 11}" fill="#CFC6B6" text-anchor="end">Glucemia →</text>`;
    s += `<text transform="translate(${m ? 14 : 13} ${PLANO.y0}) rotate(-90)" font-size="${m ? 13 : 11}" fill="#CFC6B6">${op.escala === 'minutos' ? 'Cetonas → (quietas en Minutos)' : 'Cetonas →'}</text>`;
    // Lo normal
    s += `<path d="M${X(0) - 5} ${Y(0)}H${X(0) + 5}M${X(0)} ${Y(0) - 5}V${Y(0) + 5}" stroke="#EDE6D6" stroke-width="1.5"/>`;
    // Estela y puntos
    const r = m ? 12 : 8, rh = m ? 9 : 6.5;
    const estela = puntos.filter((p) => p.letra);
    if (estela.length > 1) s += `<path d="${estela.map((p, i) => `${i ? 'L' : 'M'}${X(p.g)} ${Y(p.k)}`).join('')}" stroke="#F2B544" stroke-width="${m ? 2 : 1.4}" stroke-dasharray="4 3" fill="none"/>`;
    // Marcas de la estela que caen bajo el punto lleno: se funden (como agruparEstela de la IC) y su letra sale al lado
    const act = puntos.find((p) => p.actual);
    const fundidas = act ? puntos.filter((p) => p.letra && Math.hypot(X(p.g) - X(act.g), Y(p.k) - Y(act.k)) < r + rh) : [];
    if (act && fundidas.length) s += `<text x="${f1(X(act.g) - r - 4)}" y="${f1(Y(act.k) - r + 2)}" font-size="${m ? 13 : 10}" fill="#F2B544" text-anchor="end">${fundidas.map((p) => p.letra).join('·')}·</text>`;
    for (const p of puntos) {
      if (fundidas.includes(p)) continue;
      const x = X(p.g), y = Y(p.k);
      if (p.actual) {
        if (p.acidosis) s += `<circle cx="${x}" cy="${y}" r="${r + (m ? 7 : 5)}" fill="none" stroke="#F2B544" stroke-width="${m ? 2.4 : 1.6}" stroke-dasharray="3 2.5"/>`;
        s += `<circle class="gl-punto" cx="${x}" cy="${y}" r="${r}" fill="#F2B544" stroke="#1C1916" stroke-width="${m ? 4 : 2.5}"/>`;
      } else {
        s += `<circle cx="${x}" cy="${y}" r="${p.letra ? rh : 4}" fill="#1C1916" stroke="${p.letra ? '#F2B544' : '#CFC6B6'}" stroke-width="1.4"/>`;
        if (p.letra) s += `<text x="${x}" y="${y + 3.5}" font-size="${m ? 11 : 9}" fill="#F2B544" text-anchor="middle">${p.letra}</text>`;
      }
      if (p.etiqueta) s += `<text x="${x + (p.dx ?? 7)}" y="${y + (p.dy ?? -6)}" text-anchor="${(p.dx ?? 7) < 0 ? 'end' : 'start'}" font-size="10" fill="#EDE6D6">${p.etiqueta}</text>`;
      // Muesca de tope si se sale del plano
      if (p.g > PLANO.gMax || p.k > PLANO.kMax || p.g < PLANO.gMin || p.k < PLANO.kMin) s += `<text x="${x + r + 2}" y="${y + 4}" font-size="12" fill="#F2B544">›</text>`;
    }
    const alto = m ? 252 : 246;
    return `<svg class="gl-mapa" viewBox="0 0 320 ${alto}" role="img" aria-labelledby="gl-mapa-${n}" style="width:100%;height:auto;display:block"><title id="gl-mapa-${n}">${op.aria || 'Mapa glucosa–cetonas'}</title>${DEFS}<g font-family="'IBM Plex Sans Condensed','Arial Narrow',sans-serif">${s}</g></svg>`;
  }

  // =====================================================================
  // Comprobación de rótulos (para el script de capturas): que quepan y no se pisen
  // =====================================================================
  function comprobar(svg) {
    const vb = svg.viewBox.baseVal, fallos = [];
    // La caja de un texto lleva el interlineado: se mira solo la parte con tinta (76 % central).
    const tinta = (b) => ({ x: b.x, y: b.y + 0.12 * b.height, width: b.width, height: 0.76 * b.height });
    const cajas = [...svg.querySelectorAll('text[data-rotulo]')].map((t) => ({ id: t.dataset.rotulo, b: tinta(t.getBBox()) }));
    const piezas = [...svg.querySelectorAll('[data-caja]')].map((g) => { const [x, y, w, h] = g.dataset.caja.split(' ').map(Number); return { id: g.dataset.pieza, b: { x, y, width: w, height: h } }; });
    const tr = svg.querySelector('rect');
    const solapa = (a, b) => a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
    for (const c of cajas) {
      if (c.b.x < vb.x || c.b.y < vb.y || c.b.x + c.b.width > vb.x + vb.width || c.b.y + c.b.height > vb.y + vb.height) fallos.push(`${c.id} se sale del viewBox`);
      for (const p of piezas) if (solapa(c.b, p.b)) fallos.push(`${c.id} pisa la pieza ${p.id}`);
      if (c.id !== 'cabecera' && tr && solapa(c.b, tr.getBBox())) fallos.push(`${c.id} pisa el tronco`);
    }
    for (let i = 0; i < cajas.length; i++) for (let j = i + 1; j < cajas.length; j++) if (solapa(cajas[i].b, cajas[j].b)) fallos.push(`${cajas[i].id} pisa ${cajas[j].id}`);
    return fallos;
  }

  /** Notas de la escala (HTML, debajo de la vista). */
  const NOTA_ESCALA = {
    minutos: 'Minutos: la primera hora. Se mueven las hormonas y la glucosa; el glucógeno, el cortisol, las cetonas y la HbA1c todavía no (reloj).',
    dias: 'Días: de uno a tres días. El glucógeno se vacía o se llena y las cetonas se instauran; la HbA1c todavía no se mueve (reloj).',
    estable: 'Estado estable: semanas o meses. Solo aquí se mueven la HbA1c (gránulos en los hematíes) y la enfermedad renal.',
  };

  window.Glucemia = { calcular, svgVista, svgMapa, leerMapa, comprobar, flecha, cl, f1, CSS, COL, CORTE, DISPOSICION, PIEZA, SITIO, PIEZAS, PLANO, gx, ky, NOTA_ESCALA, DEFS };
})();
