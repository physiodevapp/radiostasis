/* Componentes que ya existen en la app, solo para colocarlos en el prototipo (no se rediseñan). */
(function () {
  'use strict';
  const G = window.Glucemia;
  const { f1, cl, flecha } = G;

  /** Las 7 ruedas de causa (propuesta v0.2): id, nombre de la placa, extremos, desde qué escala actúan. */
  const CAUSAS = [
    ['deficitInsulina', 'Déficit de insulina', ['0', '1'], ''],
    ['resistenciaInsulina', 'Resistencia a la insulina', ['0', '1'], ''],
    ['comida', 'Comida rica en hidratos', ['0', '1'], 'solo en Minutos'],
    ['ayuno', 'Ayuno', ['0', '1'], 'desde Días'],
    ['estresAgudo', 'Estrés agudo', ['0', '1'], ''],
    ['corticoides', 'Corticoides', ['0', '1'], 'desde Días'],
    ['caidaFiltracion', 'Enfermedad renal', ['0', '1'], 'solo en estable'],
  ];
  /** Mecanismos agrupados por pieza (las ventanas de sintonía de la app). */
  const MECANISMOS = [
    ['Páncreas', [['secrecionInsulina', 'Secreción de insulina'], ['insulina', 'Insulina'], ['glucagon', 'Glucagón']]],
    ['Hormonas de estrés', [['simpatico', 'Adrenalina'], ['glucocorticoide', 'Cortisol']]],
    ['Hígado', [['glucogeno', 'Glucógeno'], ['glucogenolisis', 'Glucogenólisis'], ['gluconeogenesis', 'Gluconeogénesis'], ['phg', 'Producción hepática']]],
    ['Músculo y grasa', [['captacionMuscular', 'Captación (GLUT4)'], ['lipolisis', 'Lipólisis'], ['cetogenesis', 'Cetogénesis']]],
    ['Riñón', [['tfg', 'TFG'], ['diuresis', 'Diuresis']]],
  ];
  const SALIDAS = [['glucemia', 'Glucemia'], ['cetonas', 'Cetonas'], ['bicarbonato', 'Bicarbonato'], ['glucosuria', 'Glucosuria'], ['lactato', 'Lactato'], ['hba1c', 'HbA1c']];
  const ANALITICA = [['glucemia', 'Glucemia'], ['hba1c', 'HbA1c'], ['peptidoC', 'Péptido C'], ['cetonas', 'Cetonas'], ['bicarbonato', 'Bicarbonato'], ['potasio', 'Potasio'], ['natremia', 'Natremia'], ['creatinina', 'Creatinina']];

  const color = (v) => (v >= 0.15 ? '#F2B544' : v <= -0.15 ? '#6FA8DC' : '#A89F91');
  const coma = (n) => n.toFixed(1).replace('.', ',');

  /** Mando de causa (latón en Retro, baquelita en Clásico), de 0 a 1. */
  function mando(nombre, valor, extremos, op = {}) {
    const t = op.tam || 64;
    const ang = -135 + 270 * cl(valor, 0, 1);
    const rad = (a) => ((a - 90) * Math.PI) / 180;
    const arco = (a0, a1, r) => `M${f1(50 + r * Math.cos(rad(a0)))} ${f1(50 + r * Math.sin(rad(a0)))}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${f1(50 + r * Math.cos(rad(a1)))} ${f1(50 + r * Math.sin(rad(a1)))}`;
    let marcas = '';
    for (let i = 0; i <= 10; i++) { const a = rad(-135 + 27 * i); marcas += `M${f1(50 + 44 * Math.cos(a))} ${f1(50 + 44 * Math.sin(a))}L${f1(50 + 48 * Math.cos(a))} ${f1(50 + 48 * Math.sin(a))}`; }
    const val = valor > 0.01 ? `<path d="${arco(-135, ang, 40)}" stroke="#F2B544" stroke-width="4" fill="none"/>` : '';
    const cuerpo = op.clasico ? 'url(#gl-baquelita)' : 'url(#gl-laton)';
    return `<div class="mando${op.apagado ? ' apagado' : ''}"><svg viewBox="0 0 100 100" width="${t}" height="${t}" aria-hidden="true">
      <path d="${marcas}" stroke="#A89F91" stroke-width="1.5"/>${val}
      <circle cx="50" cy="50" r="33" fill="${cuerpo}" stroke="#3A2114" stroke-width="1.5"/>
      <line x1="50" y1="50" x2="${f1(50 + 28 * Math.cos(rad(ang)))}" y2="${f1(50 + 28 * Math.sin(rad(ang)))}" stroke="#2B1E0A" stroke-width="3.5" stroke-linecap="round"/></svg>
      <div class="placa${op.clasico ? ' cl' : ''}"><span>${nombre}</span><b>${coma(valor)}</b>${op.marca ? `<i>${op.marca}</i>` : ''}</div></div>`;
  }

  /** Ventana de sintonía (cristal ámbar en Retro; vúmetro oscuro en Clásico). */
  function ventana(nombre, v, op = {}) {
    const x = f1(50 + 46 * cl(v));
    return `<button class="vent${op.clasico ? ' cl' : ''}" type="button"><span class="vn">${nombre}</span>
      <svg viewBox="0 0 100 16" preserveAspectRatio="none" aria-hidden="true"><path d="M4 12H96${[...Array(11)].map((_, i) => `M${f1(4 + 9.2 * i)} ${i % 5 ? 10 : 7}V12`).join('')}" stroke="currentColor" stroke-width="0.8" fill="none" opacity="0.6"/>
      <line x1="${x}" y1="1" x2="${x}" y2="15" stroke="${op.clasico ? '#EDE6D6' : '#1C1916'}" stroke-width="2"/></svg>
      <span class="vf" style="color:${op.clasico ? color(v) : 'inherit'}">${flecha(v)}</span></button>`;
  }

  /** Panel de analítica: papel crema. La HbA1c, solo en estado estable. */
  function analitica(v, escala) {
    return `<div class="anal">${ANALITICA.map(([id, n]) => {
      const sin = id === 'hba1c' && escala !== 'estable';
      const x = v[id] ?? 0;
      return `<div class="celda ${sin ? 'neutra' : x >= 0.15 ? 'sube' : x <= -0.15 ? 'baja' : 'neutra'}"><span>${n}</span><b>${sin ? '—' : flecha(x)}</b>${sin ? '<i>solo en estable</i>' : ''}</div>`;
    }).join('')}</div>`;
  }

  /** Lista de salidas junto al mapa. */
  function salidas(v, escala) {
    return `<div class="sal">${SALIDAS.map(([id, n]) => {
      if (id === 'hba1c' && escala !== 'estable') return `<span class="apag">${n} <b>—</b> <i>solo en estable</i></span>`;
      if (id === 'cetonas' && escala === 'minutos') return `<span>${n} <b>${flecha(v[id] ?? 0)}</b> <i>tardan horas</i></span>`;
      return `<span>${n} <b>${flecha(v[id] ?? 0)}</b></span>`;
    }).join('')}</div>`;
  }

  const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
    <radialGradient id="gl-laton" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="#F6E3A6"/><stop offset="0.55" stop-color="#C9A24A"/><stop offset="1" stop-color="#7E5E22"/></radialGradient>
    <radialGradient id="gl-baquelita" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="#F7F1E3"/><stop offset="0.6" stop-color="#D9CFBB"/><stop offset="1" stop-color="#A99D85"/></radialGradient></defs></svg>`;

  const CSS = `
  .mando{display:flex;flex-direction:column;align-items:center;gap:2px;width:100%}
  .mando.apagado svg{opacity:.5}
  .placa{background:linear-gradient(180deg,#F3E7C6,#DCC99A);border:1px solid #A88A48;color:#2B1E0A;border-radius:6px;padding:3px 6px;font-size:calc(12px*var(--k));display:flex;flex-direction:column;align-items:center;text-align:center;line-height:1.15;width:100%;box-sizing:border-box}
  .placa.cl{background:#26221E;border-color:#4A423A;color:#EDE6D6}
  .placa b{font-family:'IBM Plex Mono',ui-monospace,monospace;font-weight:500}
  .placa i{font-style:normal;font-size:calc(11px*var(--k));color:#6B4A1A}.placa.cl i{color:#F2B544}
  .vent{display:grid;grid-template-columns:1fr 64px 28px;align-items:center;gap:6px;width:100%;min-height:44px;padding:4px 10px;border-radius:8px;border:2px solid #2B211B;background:radial-gradient(circle at 30% 30%,#FFE7B0,#E0A63E);color:#3A2410;font:inherit;font-size:calc(14px*var(--k));text-align:left}
  .vent.cl{background:#26221E;border-color:#4A423A;color:#EDE6D6}
  .vent svg{width:64px;height:16px}.vent .vf{font-family:'IBM Plex Mono',ui-monospace,monospace;text-align:right}
  .anal{display:grid;grid-template-columns:repeat(2,1fr);gap:4px;background:#EDE6D6;border-radius:8px;padding:6px}
  .celda{background:#F7F1E3;border:1px solid #D9CFBB;border-radius:4px;padding:4px 6px;color:#1C1916;font-size:calc(13px*var(--k));display:flex;flex-wrap:wrap;justify-content:space-between;gap:0 6px}
  .celda b{font-family:'IBM Plex Mono',ui-monospace,monospace;font-weight:500}.celda i{flex-basis:100%;font-style:normal;color:#5C5348;font-size:calc(11px*var(--k))}
  .celda.sube{background:#F2D79A}.celda.baja{background:#C9DDF0}
  .sal{display:grid;grid-template-columns:1fr;gap:3px;font-size:calc(14px*var(--k));color:#CFC6B6}
  .sal b{font-family:'IBM Plex Mono',ui-monospace,monospace;font-weight:500;color:#EDE6D6}.sal i{font-style:normal;color:#A89F91;font-size:calc(12px*var(--k))}
  .sal .apag{color:#A89F91}`;

  window.Comun = { CAUSAS, MECANISMOS, SALIDAS, ANALITICA, mando, ventana, analitica, salidas, DEFS, CSS };
})();
