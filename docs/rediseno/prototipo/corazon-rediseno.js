/*
 * Rediseño gráfico, prueba de concepto: la vista «corazón» sobre el fondo de Z-Anatomy.
 * Es la tabla «valor del modelo → propiedad visual» de docs/rediseno/vista-rediseno.md hecha
 * código, sin DOM. Las fórmulas son las de src/app/corazon/calculo.ts (vista-ic4.md); solo
 * cambian la forma y la colocación.
 *
 * Coordenadas: las del fondo del móvil, corazon-movil.webp (viewBox 0 0 824 1188). Decisión
 * del rediseño: el escritorio usa el mismo fondo, con márgenes a
 * los lados (viewBox más ancho que la imagen), y las capas del corazón no cambian de sitio.
 * Las piezas periféricas (yugular, arterias, tobillo, ritmo, pulmón) tienen su sitio en cada
 * disposición (DISPOSICION).
 *
 * Devuelve listas planas: `capas` (trazados con su estilo) y `rotulos` (texto con placa), para
 * pintarlas igual en el lienzo de diseño (<sc-for>) y en las páginas de prueba (cadena SVG).
 */
var RSC = (function () {
  var C = {
    fondo: '#1C1916', superficie: '#26221E', linea: '#3A342E', texto: '#EDE6D6', texto2: '#CFC6B6', tenue: '#A89F91',
    acento: '#F2B544', baja: '#6FA8DC', corte: '#A8664F', corteClaro: '#C98C80', cavidad: '#2E1716', sangre: '#5A1A1C',
    agua: '#5B7D96', aguaSup: '#B9D3E0', valva: '#E8DCC4', ritmo: '#9FD3A8', edema: '#8FA9BD',
  };
  var recorte = function (x, a, b) { a = a == null ? -1 : a; b = b == null ? 1 : b; x = Number.isFinite(x) ? x : 0; return Math.max(a, Math.min(b, x)); };
  var r1 = function (n) { return Math.round(n * 10) / 10; };
  var flecha = function (v) { var a = Math.abs(v); return a < 0.15 ? '=' : v > 0 ? (a >= 0.5 ? '↑↑' : '↑') : (a >= 0.5 ? '↓↓' : '↓'); };

  /* Ventrículo izquierdo del render (móvil): base en el plano de las válvulas y eje hacia la punta,
     abajo a la derecha de la imagen (el lado izquierdo del cuerpo). */
  var VI = { base: { x: 446, y: 604 }, giro: 37, rx: 70, ry: 115, g: 25 };
  var EJE = { x: Math.sin(VI.giro * Math.PI / 180), y: Math.cos(VI.giro * Math.PI / 180) };
  var AI = { cx: 476, cy: 537, r: 34 };
  var VALVULA = { cx: 398, cy: 571, giro: -8 };
  var AORTA_EJE = { x: 388, y0: 556, y1: 400 };


  /* Dónde van las piezas que no son del corazón, en coordenadas del viewBox de cada disposición. */
  var DISPOSICION = {
    movil: {
      viewBox: '40 236 744 760', fondo: { w: 824, h: 1188 }, letra: 1,
      pulmones: [{ cx: 150, cy: 690 }, { cx: 702, cy: 604 }],
      yugular: { x: 266, y: 272, w: 24, h: 152 },
      arterias: { cx: 712, cy: 298, ancla: 'end', rx: 776 },
      tobillo: { x: 70, y: 846 },
      ritmo: { x: 482, y: 942, w: 290, h: 48 },
      ventriculo: { x: 470, y: 872 },
      gasto: { x: 474, y: 336, ancla: 'start' },
      auricula: { x: 582, y: 470 },
      vena: '',
    },
    escritorio: {
      viewBox: '-290 236 1404 760', fondo: { w: 824, h: 1188 }, letra: 0.72,
      pulmones: [{ cx: 150, cy: 690 }, { cx: 702, cy: 604 }],
      yugular: { x: 266, y: 272, w: 24, h: 152 },
      arterias: { cx: 930, cy: 330 },
      tobillo: { x: -230, y: 824 },
      ritmo: { x: 820, y: 914, w: 270, h: 56 },
      ventriculo: { x: 560, y: 880 },
      gasto: { x: 474, y: 336, ancla: 'start' },
      auricula: { x: 582, y: 470 },
      vena: 'M-150 846C-150 780 60 790 300 870',
    },
  };

  function elipse(cx, cy, rx, ry) {
    return 'M' + r1(cx - rx) + ' ' + r1(cy) + 'a' + r1(rx) + ' ' + r1(ry) + ' 0 1 0 ' + r1(2 * rx) + ' 0a' + r1(rx) + ' ' + r1(ry) + ' 0 1 0 ' + r1(-2 * rx) + ' 0Z';
  }
  function circulo(cx, cy, r) { return elipse(cx, cy, r, r); }

  function tira(T, RR, conFA, x0, y0, ancho) {
    var seg = 3, px = ancho / seg, t = 0, i = 0, o = 'M' + x0 + ' ' + y0;
    while (t < seg - 0.05) {
      var rr = T * RR[i % 6], xs = x0 + t * px, xq = xs + rr * px * 0.45;
      if (xq + 30 > x0 + ancho) break;
      if (conFA) { for (var xx = xs + 4; xx < xq - 3; xx += 5) o += 'L' + r1(xx) + ' ' + r1(y0 + ((Math.floor(xx / 5) % 2) ? -2.4 : 2.1)); }
      else { var xp = xq - rr * px * 0.18; o += 'L' + r1(xp - 6) + ' ' + y0 + 'Q' + r1(xp) + ' ' + (y0 - 8) + ' ' + r1(xp + 6) + ' ' + y0; }
      o += 'L' + r1(xq - 3) + ' ' + y0 + 'L' + r1(xq) + ' ' + (y0 + 5) + 'L' + r1(xq + 4) + ' ' + (y0 - 28) + 'L' + r1(xq + 8) + ' ' + (y0 + 9) + 'L' + r1(xq + 11) + ' ' + y0;
      o += 'Q' + r1(xq + 21) + ' ' + (y0 - 8) + ' ' + r1(xq + 31) + ' ' + y0;
      t += rr; i++;
    }
    return o + 'L' + (x0 + ancho) + ' ' + y0;
  }

  /**
   * v: valores del modelo (precarga, fevi, rigidezVentricular, remodelado, presionLlenado, gc, fc,
   * rvp, pam, presionVenosa, vec, simpatico) y las ruedas estenosisAortica y fibrilacionAuricular.
   * op: { disposicion: 'movil' | 'escritorio', ocultas: bool (reto sin corregir), fondo: url }.
   */
  function calcular(v, op) {
    op = op || {};
    var dis = DISPOSICION[op.disposicion || 'movil'];
    var esc = op.disposicion === 'escritorio';
    var L = dis.letra;
    var x = function (k) { return recorte(v[k]); };
    var precarga = x('precarga'), fevi = x('fevi'), pll = x('presionLlenado'), gc = x('gc'), fc = x('fc');
    var rvp = x('rvp'), pam = x('pam'), pv = x('presionVenosa'), vec = x('vec'), simp = x('simpatico');
    var rig = recorte(v.rigidezVentricular, 0, 1), rem = recorte(v.remodelado, 0, 1);
    var est = recorte(v.estenosisAortica, 0, 1), fa = recorte(v.fibrilacionAuricular, 0, 1);

    var corazon = []; // capas en coordenadas del fondo del móvil (el escritorio las transforma)
    var fuera = []; // capas periféricas, ya en coordenadas de la disposición
    var rotulos = [];
    var capa = function (lista, d, o) { o = o || {}; lista.push({ d: d, fill: o.fill || 'none', stroke: o.stroke || 'none', sw: o.sw || 0, dash: o.dash || '', op: o.op == null ? 1 : o.op, tr: o.tr || '', cap: o.cap || 'round', filtro: o.filtro || '' }); };

    /* 1. Velos sobre el fondo: oscurecen lo que el SVG vuelve a dibujar (ventrículo, aurícula,
          válvula), para que no haya dos ventrículos de distinto tamaño. */
    var trVI = 'rotate(' + (-VI.giro) + ' ' + VI.base.x + ' ' + VI.base.y + ')';
    capa(corazon, elipse(VI.base.x, VI.base.y + 150, 118, 182), { fill: 'url(#velo)', tr: trVI });
    capa(corazon, circulo(AI.cx, AI.cy, 58), { fill: 'url(#velo)' });
    capa(corazon, elipse(VALVULA.cx, VALVULA.cy, 54, 36), { fill: 'url(#velo)' });

    /* 2. Pulmones: alvéolos que se mojan desde 0,15 (el corte del perfil). */
    var liquido = recorte((pll - 0.15) / 0.75, 0, 1);
    var RA = 17;
    dis.pulmones.forEach(function (p) {
      var pos = [[-36, -30], [0, -34], [36, -30], [-54, 4], [-18, 2], [18, 2], [54, 4], [-36, 36], [0, 38], [36, 36]];
      pos.forEach(function (q) {
        var cx = p.cx + q[0], cy = p.cy + q[1];
        capa(fuera, circulo(cx, cy, RA), { fill: '#2A1F1E', op: 0.85 });
        if (liquido > 0.98) capa(fuera, circulo(cx, cy, RA), { fill: C.agua });
        else if (liquido > 0.01) {
          var h = 2 * RA * liquido, top = cy + RA - h;
          // el nivel: el círculo cortado por una horizontal
          var dy = top - cy, dx = Math.sqrt(Math.max(0, RA * RA - dy * dy));
          var arco = h > RA ? 1 : 0;
          capa(fuera, 'M' + r1(cx - dx) + ' ' + r1(top) + 'A' + RA + ' ' + RA + ' 0 ' + arco + ' 0 ' + r1(cx + dx) + ' ' + r1(top) + 'Z', { fill: C.agua });
          capa(fuera, 'M' + r1(cx - dx) + ' ' + r1(top) + 'H' + r1(cx + dx), { stroke: C.aguaSup, sw: 2 });
        }
        capa(fuera, circulo(cx, cy, RA), { stroke: '#B98A80', sw: 1.6, op: 0.9 });
      });
    });
    var pulmon = dis.pulmones[esc ? 0 : 0];
    rotulos.push({ x: pulmon.cx, y: pulmon.cy - 66, t: 'Pulmón ' + flecha(pll), tam: 30 * L, ancla: 'middle', color: C.texto });
    rotulos.push({ x: pulmon.cx, y: pulmon.cy + 86, t: liquido > 0 ? 'líquido' : 'seco', tam: 24 * L, ancla: 'middle', color: C.texto2 });

    /* 3. Aurícula izquierda: la presión de llenado (tamaño, tensión y color del borde). */
    var tensa = pll >= 0.15;
    var rA = r1(AI.r * (1 + 0.3 * pll));
    var conFA = fa >= 0.15;
    var amp = 2 + 3 * fa, contorno = '';
    for (var i = 0; i <= 60; i++) {
      var a = (i / 60) * 2 * Math.PI;
      var rr = rA + (conFA ? (i % 2 ? amp : -amp) * (0.6 + 0.4 * Math.sin(i * 2.3)) : 0);
      contorno += (i ? 'L' : 'M') + r1(AI.cx + rr * Math.cos(a)) + ' ' + r1(AI.cy + rr * Math.sin(a));
    }
    contorno += 'Z';
    capa(corazon, circulo(AI.cx, AI.cy, AI.r), { stroke: C.texto, sw: 1.6, dash: '3 6', op: 0.55 });
    capa(corazon, contorno, { fill: tensa ? '#7A2A2A' : '#4E2324', stroke: tensa ? C.acento : C.corteClaro, sw: r1(3 + 7 * Math.max(0, pll)) });

    /* 4. Ventrículo izquierdo: tamaño (precarga), vaciado (FEVI), pared y fibrosis. Crece hacia la punta
          desde la base, que se queda en su sitio (las válvulas del fondo no se mueven). */
    var k = 1 + 0.35 * precarga;
    var rx = r1(VI.rx * k), ry = r1(VI.ry * k);
    var grosor = Math.max(0, rig - 0.3 * rem);
    var g = r1(Math.max(14, VI.g * (1 + 1.2 * grosor - 0.25 * rem)));
    var fe = recorte(0.6 * (1 + 0.8 * fevi), 0.1, 0.75);
    var sSist = Math.sqrt(1 - fe);
    var cy = VI.base.y + 0.86 * (ry + g); // en el sistema girado: centro sobre el eje
    var cx = VI.base.x;
    var cyN = VI.base.y + 0.86 * (VI.ry + VI.g);
    // pared
    capa(corazon, elipse(cx, cy, rx + g, ry + g), { fill: 'url(#pared)', stroke: '#D9A08F', sw: 1.4, tr: trVI });
    // fibrosis: trama crema en la pared
    var n = Math.round(14 * rem), orden = [0, 7, 3, 10, 5, 12, 1, 8, 4, 11, 6, 13, 2, 9], fib = '';
    for (var j = 0; j < n; j++) {
      var an = (orden[j] * 360 / 14) * Math.PI / 180, nx = Math.cos(an), ny = Math.sin(an);
      var px = cx + (rx + g / 2) * nx, py = cy + (ry + g / 2) * ny, l = Math.min(7, g / 2 - 2);
      fib += 'M' + r1(px - nx * l + ny * 3) + ' ' + r1(py - ny * l - nx * 3) + 'L' + r1(px - ny * 3) + ' ' + r1(py + nx * 3) + 'L' + r1(px + nx * l + ny * 3) + ' ' + r1(py + ny * l - nx * 3);
    }
    if (fib) capa(corazon, fib, { stroke: C.valva, sw: 2.6, tr: trVI });
    // cavidad llena, hasta dónde se vacía y tamaño normal
    capa(corazon, elipse(cx, cy, rx, ry), { fill: C.cavidad, stroke: C.texto, sw: 2.4, tr: trVI });
    capa(corazon, elipse(cx, cy, rx * sSist, ry * sSist), { fill: 'url(#latido)', stroke: C.acento, sw: 3, dash: '8 6', tr: trVI });
    capa(corazon, elipse(cx, cyN, VI.rx, VI.ry), { stroke: C.texto, sw: 1.6, dash: '3 7', op: 0.6, tr: trVI });

    /* 5. Mitral y válvula aórtica (rueda de estenosis), chorro (gasto). */
    capa(corazon, 'M' + (AI.cx - 14) + ' ' + (AI.cy + rA - 4) + 'Q' + (VI.base.x + 6) + ' ' + (VI.base.y - 6) + ' ' + (VI.base.x + 10) + ' ' + (VI.base.y + 24), { stroke: C.valva, sw: 3, op: 0.8 });
    var apertura = r1(34 * (1 - 0.75 * est));
    var trV = 'rotate(' + VALVULA.giro + ' ' + VALVULA.cx + ' ' + VALVULA.cy + ')';
    var vx = VALVULA.cx, vy = VALVULA.cy;
    capa(corazon, 'M' + (vx - 50) + ' ' + (vy + 12) + 'Q' + (vx - apertura / 2 - 8) + ' ' + (vy + 6) + ' ' + r1(vx - apertura / 2) + ' ' + (vy - 26), { stroke: C.valva, sw: 8, tr: trV });
    capa(corazon, 'M' + (vx + 50) + ' ' + (vy + 12) + 'Q' + (vx + apertura / 2 + 8) + ' ' + (vy + 6) + ' ' + r1(vx + apertura / 2) + ' ' + (vy - 26), { stroke: C.valva, sw: 8, tr: trV });
    var largo = r1(130 * (1 + 0.7 * gc)), ancho = r1(0.8 * apertura);
    capa(corazon, 'M' + r1(vx - ancho / 2) + ' ' + (vy - 24) + 'L' + r1(vx - 4) + ' ' + r1(vy - 24 - largo) + 'L' + r1(vx + 4) + ' ' + r1(vy - 24 - largo) + 'L' + r1(vx + ancho / 2) + ' ' + (vy - 24) + 'Z', { fill: 'url(#chorro)', tr: trV });

    /* 6. Yugular: columna que sube desde la cava superior del fondo (presión venosa). */
    var yg = dis.yugular;
    var alto = r1(recorte(yg.h * 0.37 * (1 + 1.5 * pv), 8, yg.h));
    capa(fuera, 'M' + yg.x + ' ' + yg.y + 'h' + yg.w + 'v' + yg.h + 'h' + (-yg.w) + 'Z', { fill: '#231A1C', stroke: '#9C8A9A', sw: 2 });
    capa(fuera, 'M' + (yg.x + 3) + ' ' + r1(yg.y + yg.h - alto) + 'h' + (yg.w - 6) + 'V' + (yg.y + yg.h) + 'h' + (-(yg.w - 6)) + 'Z', { fill: '#7E6A86' });
    capa(fuera, 'M' + (yg.x - 8) + ' ' + r1(yg.y + yg.h * 0.63) + 'h' + (yg.w + 16), { stroke: C.texto, sw: 1.6, dash: '4 4', op: 0.7 });
    rotulos.push({ x: yg.x - 14, y: yg.y + 30, t: 'Yugular ' + flecha(pv), tam: 30 * L, ancla: 'end', color: C.texto });
    rotulos.push({ x: yg.x - 14, y: yg.y + 58, t: 'presión venosa', tam: 22 * L, ancla: 'end', color: C.texto2 });

    /* 7. Arterias: corte de una arteria (luz = resistencia; pared = PAM). */
    var ar = dis.arterias;
    var luz = r1(24 * (1 - 0.4 * rvp)), pared = r1(7 + 9 * Math.max(0, pam));
    capa(fuera, circulo(ar.cx, ar.cy, 24 + 7), { stroke: C.texto, sw: 1.4, dash: '3 6', op: 0.5 });
    capa(fuera, circulo(ar.cx, ar.cy, luz + pared / 2), { stroke: C.corte, sw: pared });
    capa(fuera, circulo(ar.cx, ar.cy, luz), { fill: C.sangre });
    var axr = ar.ancla === 'end' ? ar.rx : ar.cx;
    rotulos.push({ x: axr, y: ar.cy + 74, t: 'Arterias ' + flecha(rvp), tam: 30 * L, ancla: ar.ancla || 'middle', color: C.texto });
    rotulos.push({ x: axr, y: ar.cy + 100, t: 'presión ' + flecha(pam), tam: 22 * L, ancla: ar.ancla || 'middle', color: C.texto2 });

    /* 8. Tobillo: edema desde el volumen extracelular; vena (calibre = simpático) hacia la cava inferior. */
    var tb = dis.tobillo;
    var edema = recorte((vec - 0.15) / 0.8, 0, 1), e = r1(14 * edema);
    var luzVena = r1(14 * (1 - 0.35 * recorte(simp, 0, 1)));
    if (dis.vena) {
      capa(fuera, dis.vena, { stroke: '#5A4A5A', sw: luzVena + 6 });
      capa(fuera, dis.vena, { stroke: '#7E6A86', sw: luzVena });
    }
    var X = tb.x, Y = tb.y;
    var pierna = 'M' + (X + 30) + ' ' + Y + 'C' + (X + 28 - e) + ' ' + (Y + 50) + ' ' + (X + 24 - e) + ' ' + (Y + 84) + ' ' + (X + 26 - e) + ' ' + (Y + 104) +
      'C' + (X + 22 - e) + ' ' + (Y + 120) + ' ' + (X + 10) + ' ' + (Y + 128) + ' ' + (X + 14) + ' ' + (Y + 140) + 'H' + (X + 108) +
      'C' + (X + 108) + ' ' + (Y + 126) + ' ' + (X + 84) + ' ' + (Y + 124) + ' ' + (X + 70 + e) + ' ' + (Y + 112) +
      'C' + (X + 66 + e) + ' ' + (Y + 92) + ' ' + (X + 64 + e) + ' ' + (Y + 60) + ' ' + (X + 66) + ' ' + Y;
    capa(fuera, pierna, { fill: '#3A2E28', stroke: '#B9A48E', sw: 2.2 });
    if (edema > 0.05) {
      for (var w = 0; w < 3; w++) {
        var yy = Y + 86 + w * 9;
        capa(fuera, 'M' + r1(X + 30 - e) + ' ' + yy + 'q8 -5 16 0t16 0t16 0', { stroke: C.edema, sw: 2.2, op: r1(0.4 + 0.6 * edema) });
      }
      if (edema > 0.3) capa(fuera, elipse(X + 48, Y + 116, 5, 7), { fill: '#1C1916', stroke: C.edema, sw: 1.4 });
    }
    rotulos.push({ x: X + 130, y: Y + 104, t: 'Tobillos ' + flecha(vec), tam: 30 * L, ancla: 'start', color: C.texto });
    rotulos.push({ x: X + 130, y: Y + 130, t: edema > 0.05 ? 'edemas' : 'sin edemas', tam: 22 * L, ancla: 'start', color: C.texto2 });

    /* 9. Ritmo: tira estática (se lee en pausa). */
    var T = 0.92 / (1 + 0.6 * fc), RR = conFA ? [0.7, 1.3, 0.85, 1.15, 0.6, 1.4] : [1, 1, 1, 1, 1, 1];
    var ri = dis.ritmo;
    capa(fuera, 'M' + ri.x + ' ' + ri.y + 'h' + ri.w + 'v' + ri.h + 'h' + (-ri.w) + 'Z', { fill: '#141210', stroke: C.linea, sw: 2 });
    capa(fuera, tira(T, RR, conFA, ri.x + 8, ri.y + ri.h * 0.66, ri.w - 16), { stroke: C.ritmo, sw: 2.4 });
    rotulos.push({ x: ri.x, y: ri.y - 12, t: 'Ritmo ' + flecha(fc) + (conFA ? ' · irregular' : ''), tam: 28 * L, ancla: 'start', color: C.texto });

    /* 10. Rótulos del corazón (en coordenadas del fondo del móvil). */
    var rc = [];
    var pv_ = dis.ventriculo, pg = dis.gasto, pa = dis.auricula;
    rc.push({ x: pv_.x, y: pv_.y, t: 'Ventrículo ' + flecha(precarga), tam: 30, ancla: 'middle', color: C.texto });
    rc.push({ x: pv_.x, y: pv_.y + 28, t: 'vacía ' + flecha(fevi) + (rem >= 0.15 ? ' · fibrosis' : grosor >= 0.15 ? ' · pared gruesa' : ''), tam: 24, ancla: 'middle', color: C.texto2 });
    rc.push({ x: pa.x, y: pa.y, t: 'Aurícula ' + flecha(pll), tam: 30, ancla: 'start', color: C.texto });
    rc.push({ x: pa.x, y: pa.y + 28, t: conFA ? (op.ocultas ? 'no se contrae' : 'fibrila') : tensa ? 'tensa' : 'normal', tam: 24, ancla: 'start', color: tensa || conFA ? C.acento : C.texto2 });
    rc.push({ x: pg.x, y: pg.y, t: 'Gasto ' + flecha(gc), tam: 30, ancla: pg.ancla, color: C.texto });
    rc.push({ x: pg.x, y: pg.y + 26, t: 'el chorro', tam: 22, ancla: pg.ancla, color: C.texto2 });

    var trEsc = '';
    rc.forEach(function (r) { r.tam = r1(r.tam * L); });
    rotulos = rotulos.concat(rc).map(function (r) {
      var w = r.t.length * r.tam * 0.53;
      var x0 = r.ancla === 'start' ? r.x : r.ancla === 'end' ? r.x - w : r.x - w / 2;
      r.placa = { x: r1(x0 - r.tam * 0.25), y: r1(r.y - r.tam * 0.92), w: r1(w + r.tam * 0.5), h: r1(r.tam * 1.24), rx: r1(r.tam * 0.2) };
      return r;
    });

    var aria = 'Ventrículo ' + (precarga >= 0.15 ? 'grande' : precarga <= -0.15 ? 'pequeño' : 'de tamaño normal') + ' (precarga ' + flecha(precarga) + '), se vacía ' + (fevi <= -0.15 ? 'poco' : 'bien') + ' (FEVI ' + flecha(fevi) + ')' +
      (grosor >= 0.15 ? ', pared gruesa' : '') + (rem >= 0.15 ? ', con fibrosis' : '') + '. Aurícula ' + (tensa ? 'tensa' : 'normal') + (conFA ? (op.ocultas ? ', no se contrae' : ' y fibrilando') : '') +
      '; pulmón ' + (liquido > 0 ? 'con líquido' : 'seco') + ' (presión de llenado ' + flecha(pll) + '). Gasto ' + flecha(gc) + ', arterias ' + (rvp >= 0.15 ? 'estrechas' : rvp <= -0.15 ? 'anchas' : 'normales') + ', presión arterial ' + flecha(pam) +
      '. Presión venosa ' + flecha(pv) + (edema > 0.05 ? ', edemas' : '') + '. Ritmo ' + (conFA ? 'rápido e irregular' : fc >= 0.15 ? 'rápido y regular' : 'regular') + '.';

    return {
      viewBox: dis.viewBox, fondo: { href: op.fondo || '', w: dis.fondo.w, h: dis.fondo.h }, trCorazon: trEsc,
      corazon: corazon, fuera: fuera, rotulos: rotulos, aria: aria,
      medidas: { k: r1(k * 100) / 100, rx: rx, ry: ry, g: g, sSist: Math.round(sSist * 100) / 100, rA: rA, liquido: Math.round(liquido * 100) / 100, apertura: apertura, chorro: largo, luz: luz, pared: pared, alto: alto, edema: Math.round(edema * 100) / 100, T: Math.round(T * 100) / 100 },
    };
  }

  /* Valores del motor (IC3c), los de encargo-ic4-diseno.md, en la escala de cada caso. */
  var CASOS = {
    normal: { titulo: 'Normal', escala: 'Estado estable', v: {} },
    2: { titulo: 'Caso 2 · La compensación', escala: 'Días', v: { precarga: 0.66, fevi: -0.61, rigidezVentricular: 0, remodelado: 0, presionLlenado: 0.61, gc: -0.5, fc: 0.23, rvp: 0.45, pam: 0.12, presionVenosa: 0.38, vec: 0.38, simpatico: 0.46 } },
    3: { titulo: 'Caso 3 · El remodelado', escala: 'Estado estable', v: { precarga: 0.94, fevi: -0.66, rigidezVentricular: 0.23, remodelado: 0.78, presionLlenado: 0.9, gc: -0.61, fc: 0.27, rvp: 0.5, pam: 0.1, presionVenosa: 0.58, vec: 0.94, simpatico: 0.53 } },
    5: { titulo: 'Caso 5 · Hipertensión: FE conservada', escala: 'Estado estable', v: { precarga: -0.15, fevi: -0.01, rigidezVentricular: 0.8, remodelado: 0, presionLlenado: 0.63, gc: -0.23, fc: 0.06, rvp: 0.85, pam: 0.53, presionVenosa: 0.36, vec: 0.21, simpatico: 0.12 } },
    7: { titulo: 'Caso 7 · Estenosis aórtica', escala: 'Estado estable', v: { precarga: 0.2, fevi: -0.23, rigidezVentricular: 0.54, remodelado: 0, presionLlenado: 0.6, gc: -0.1, fc: 0.06, rvp: 0.02, pam: -0.04, presionVenosa: 0.38, vec: 0.43, simpatico: 0.12, estenosisAortica: 1 } },
    9: { titulo: 'Caso 9 · Fibrilación en un ventrículo rígido', escala: 'Estado estable', v: { precarga: 0.03, fevi: -0.28, rigidezVentricular: 0.68, remodelado: 0, presionLlenado: 0.8, gc: -0.24, fc: 0.8, rvp: 0.65, pam: 0.4, presionVenosa: 0.47, vec: 0.45, simpatico: 0.17, fibrilacionAuricular: 1 } },
    11: { titulo: 'Caso 11 · Descompensación por sal', escala: 'Estado estable', v: { precarga: 0.82, fevi: -0.4, rigidezVentricular: 0.07, remodelado: 0.24, presionLlenado: 0.78, gc: 0.09, fc: -0.02, rvp: -0.19, pam: -0.12, presionVenosa: 0.53, vec: 0.92, simpatico: -0.03 } },
    13: { titulo: 'Caso 13 · Sal alta en un corazón sano', escala: 'Estado estable', v: { precarga: 0.22, fevi: -0.03, rigidezVentricular: 0, remodelado: 0, presionLlenado: 0.1, gc: 0.25, fc: -0.06, rvp: -0.18, pam: -0.02, presionVenosa: 0.1, vec: 0.26, simpatico: -0.11 } },
  };

  /* Pinta el resultado como cadena SVG (páginas de prueba). */
  function svg(r, extra) {
    extra = extra || {};
    var p = function (c) { return '<path d="' + c.d + '" fill="' + c.fill + '" stroke="' + c.stroke + '" stroke-width="' + c.sw + '"' + (c.dash ? ' stroke-dasharray="' + c.dash + '"' : '') + ' opacity="' + c.op + '" stroke-linecap="round" stroke-linejoin="round"' + (c.tr ? ' transform="' + c.tr + '"' : '') + '/>'; };
    var defs = '<defs>' +
      '<radialGradient id="velo"><stop offset="0" stop-color="#1C1916" stop-opacity="0.92"/><stop offset="0.72" stop-color="#1C1916" stop-opacity="0.85"/><stop offset="1" stop-color="#1C1916" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="pared" cx="0.4" cy="0.35" r="0.75"><stop offset="0" stop-color="#C47A62"/><stop offset="1" stop-color="#8E4A3C"/></radialGradient>' +
      '<radialGradient id="latido"><stop offset="0" stop-color="#3A1C1A"/><stop offset="1" stop-color="#4A2220"/></radialGradient>' +
      '<linearGradient id="chorro" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#F2B544" stop-opacity="0.95"/><stop offset="1" stop-color="#F2B544" stop-opacity="0.1"/></linearGradient>' +
      '</defs>';
    var oscurecer = extra.oscurecer == null ? 0.18 : extra.oscurecer;
    var o = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + r.viewBox + '" role="img" aria-label="' + r.aria + '" style="display:block;width:100%;height:auto;background:#1C1916">' + defs;
    o += '<image href="' + r.fondo.href + '" x="0" y="0" width="' + r.fondo.w + '" height="' + r.fondo.h + '"/>';
    o += '<rect x="0" y="0" width="' + r.fondo.w + '" height="' + r.fondo.h + '" fill="#1C1916" opacity="' + oscurecer + '"/>';
    o += '<linearGradient id="orillaI"><stop offset="0" stop-color="#1C1916"/><stop offset="1" stop-color="#1C1916" stop-opacity="0"/></linearGradient><linearGradient id="orillaD" x1="1" x2="0"><stop offset="0" stop-color="#1C1916"/><stop offset="1" stop-color="#1C1916" stop-opacity="0"/></linearGradient>';
    o += '<rect x="0" y="0" width="70" height="' + r.fondo.h + '" fill="url(#orillaI)"/><rect x="' + (r.fondo.w - 70) + '" y="0" width="70" height="' + r.fondo.h + '" fill="url(#orillaD)"/>';
    o += '<g' + (r.trCorazon ? ' transform="' + r.trCorazon + '"' : '') + '>' + r.corazon.map(p).join('') + '</g>';
    o += r.fuera.map(p).join('');
    o += r.rotulos.map(function (t) {
      return '<rect x="' + t.placa.x + '" y="' + t.placa.y + '" width="' + t.placa.w + '" height="' + t.placa.h + '" rx="' + t.placa.rx + '" fill="#1C1916" opacity="0.72"/>' +
        '<text x="' + t.x + '" y="' + t.y + '" font-size="' + t.tam + '" text-anchor="' + t.ancla + '" fill="' + t.color + '" font-family="IBM Plex Sans Condensed, Arial Narrow, sans-serif" font-weight="500">' + t.t + '</text>';
    }).join('');
    return o + '</svg>';
  }

  return { calcular: calcular, svg: svg, CASOS: CASOS, VI: VI, AI: AI, VALVULA: VALVULA, DISPOSICION: DISPOSICION, C: C, flecha: flecha };
})();
if (typeof module !== "undefined" && module.exports) module.exports = RSC;
if (typeof window !== "undefined") window.RSC = RSC;
