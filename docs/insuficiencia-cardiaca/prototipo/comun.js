/* Componentes ya existentes, solo para colocarlos en el prototipo (no se rediseñan). */
(function () {
  'use strict';
  const C = window.Corazon;
  const f1 = C.f1;
  const color = (v) => (v >= 0.15 ? '#F2B544' : v <= -0.15 ? '#6FA8DC' : '#A89F91');

  /** Mando de causa (latón en Retro, baquelita en Clásico). min −1 o 0. */
  function mando(nombre, valor, extremos, op = {}) {
    const t = op.tam || 84, min = extremos[2] ?? 0;
    const frac = (valor - min) / (1 - min);
    const ang = -135 + 270 * frac;
    const rad = (a) => ((a - 90) * Math.PI) / 180;
    const arco = (a0, a1, r) => `M${f1(50 + r * Math.cos(rad(a0)))} ${f1(50 + r * Math.sin(rad(a0)))}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${f1(50 + r * Math.cos(rad(a1)))} ${f1(50 + r * Math.sin(rad(a1)))}`;
    const a0 = min < 0 ? 0 : -135;
    let marcas = '';
    for (let i = 0; i <= 10; i++) { const a = rad(-135 + 27 * i); marcas += `M${f1(50 + 44 * Math.cos(a))} ${f1(50 + 44 * Math.sin(a))}L${f1(50 + 48 * Math.cos(a))} ${f1(50 + 48 * Math.sin(a))}`; }
    const val = Math.abs(ang - a0) > 1 ? `<path d="${arco(Math.min(a0, ang), Math.max(a0, ang), 40)}" stroke="${valor < 0 ? '#6FA8DC' : '#F2B544'}" stroke-width="4" fill="none"/>` : '';
    const cuerpo = op.clasico ? 'url(#baquelita)' : 'url(#laton)';
    const txt = min < 0 ? (valor > 0 ? '+' : '') + valor.toFixed(1).replace('.', ',') : valor.toFixed(1).replace('.', ',');
    return `<div class="mando" style="width:${t + 40}px"><svg viewBox="0 0 100 100" width="${t}" height="${t}" aria-hidden="true">
      <path d="${marcas}" stroke="#A89F91" stroke-width="1.5"/>${val}
      <circle cx="50" cy="50" r="33" fill="${cuerpo}" stroke="#3A2114" stroke-width="1.5"/>
      <line x1="50" y1="50" x2="${f1(50 + 28 * Math.cos(rad(ang)))}" y2="${f1(50 + 28 * Math.sin(rad(ang)))}" stroke="#2B1E0A" stroke-width="3.5" stroke-linecap="round"/>
      <text x="14" y="98" font-size="9" fill="#CFC6B6" font-family="IBM Plex Sans Condensed">${extremos[0]}</text><text x="86" y="98" text-anchor="end" font-size="9" fill="#CFC6B6" font-family="IBM Plex Sans Condensed">${extremos[1]}</text></svg>
      <div class="placa${op.clasico ? ' cl' : ''}"><span>${nombre}</span><b>${txt}</b></div></div>`;
  }

  /** Ventana de sintonía (cristal ámbar en Retro; vúmetro oscuro en Clásico). */
  function ventana(nombre, v, op = {}) {
    const x = f1(50 + 46 * C.cl(v));
    const cls = op.clasico ? 'vent cl' : 'vent';
    return `<button class="${cls}${op.peque ? ' peque' : ''}" type="button"><span class="vn">${nombre}</span>
      <svg viewBox="0 0 100 16" preserveAspectRatio="none" aria-hidden="true"><path d="M4 12H96${[...Array(11)].map((_, i) => `M${4 + 9.2 * i} ${i % 5 ? 10 : 7}V12`).join('')}" stroke="currentColor" stroke-width="0.8" fill="none" opacity="0.6"/>
      <line x1="${x}" y1="1" x2="${x}" y2="15" stroke="${op.clasico ? '#EDE6D6' : '#1C1916'}" stroke-width="2"/></svg>
      <span class="vf" style="color:${op.clasico ? color(v) : 'inherit'}">${C.flecha(v)}</span></button>`;
  }

  /** Panel de analítica: papel crema. */
  function analitica(items) {
    return `<div class="analitica">${items.map(([n, v]) => `<div><span>${n}</span><b>${C.flecha(v)}</b></div>`).join('')}</div>`;
  }

  const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
    <radialGradient id="laton" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#F6E3A6"/><stop offset="0.55" stop-color="#C9A24A"/><stop offset="1" stop-color="#7E5E22"/></radialGradient>
    <radialGradient id="baquelita" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#F7F1E3"/><stop offset="0.6" stop-color="#D9CFBB"/><stop offset="1" stop-color="#A99D85"/></radialGradient></defs></svg>`;

  const CSS = `
  .mando{display:flex;flex-direction:column;align-items:center;gap:4px}
  .placa{min-width:100%;box-sizing:border-box;padding:4px 8px;background:linear-gradient(#F3E7C6,#DCC99A);border:1px solid #A88A48;border-radius:6px;color:#2B1E0A;display:flex;justify-content:space-between;gap:6px;font-size:13px;line-height:1.2}
  .placa b{font-family:'IBM Plex Mono',monospace;font-weight:500}
  .placa.cl{background:#EDE6D6;border-color:#A99D85}
  .vent{min-height:44px;width:100%;display:grid;grid-template-columns:1fr 34px;grid-template-rows:auto 14px;align-items:center;column-gap:6px;padding:4px 10px;border:3px solid #2B211B;border-radius:8px;background:radial-gradient(#FFE7B0,#E0A63E);color:#3A2410;font:inherit;text-align:left;cursor:pointer}
  .vent .vn{font-size:14px;font-weight:500;grid-column:1}.vent svg{grid-column:1;grid-row:2;width:100%;height:14px}
  .vent .vf{grid-column:2;grid-row:1/3;font-family:'IBM Plex Mono',monospace;font-size:16px;text-align:right}
  .vent.cl{background:#1C1916;border-color:#3A342E;color:#EDE6D6}
  .vent.peque .vn{font-size:13px}
  .analitica{display:grid;grid-template-columns:repeat(4,1fr);gap:6px 14px;padding:12px 16px;background:#F3EAD2;color:#2B1E0A;border-radius:6px;box-shadow:inset 0 0 0 1px #CBB98E}
  .analitica div{display:flex;justify-content:space-between;gap:8px;font-size:14px;border-bottom:1px dotted #A88A48;padding-bottom:3px}
  .analitica b{font-family:'IBM Plex Mono',monospace;font-weight:500}
  .madera{background:repeating-linear-gradient(92deg,#5A3420 0,#6B3F26 7px,#4E2C1A 13px,#633923 21px);border:3px solid #3A2114;border-radius:14px}
  .grupo{display:flex;flex-direction:column;gap:6px}.grupo h3{margin:6px 0 2px;font-size:13px;font-weight:600;text-transform:uppercase;letter-spacing:.08em;color:#CFC6B6}
  .seg{display:inline-flex;border:1px solid #4A423A;border-radius:10px;overflow:hidden}.seg span{min-height:40px;display:flex;align-items:center;padding:0 14px;font-size:15px;color:#CFC6B6}.seg span.on{background:#F2B544;color:#1C1916;font-weight:600}
  .sel{min-height:40px;display:flex;align-items:center;gap:8px;padding:0 14px;border:1px solid #4A423A;border-radius:10px;font-size:15px}
  .boton{min-height:44px;display:inline-flex;align-items:center;gap:6px;padding:0 14px;border:1px solid #4A423A;border-radius:10px;font-size:15px;background:transparent;color:#EDE6D6;font-family:inherit}
  `;

  const CAUSAS = [
    ['danoMiocardio', 'Daño del miocardio', ['0', '1']],
    ['hipertensionCronica', 'Hipertensión mantenida', ['0', '1']],
    ['estenosisAortica', 'Estenosis aórtica', ['0', '1']],
    ['fibrilacionAuricular', 'Fibrilación auricular rápida', ['0', '1']],
    ['sal', 'Ingesta de sal', ['baja', 'alta', -1]],
    ['edad', 'Edad', ['joven', 'mayor']],
    ['caidaFiltracion', 'Enfermedad renal', ['0', '1']],
  ];
  const GRUPOS = [
    ['La bomba', [['contractilidad', 'Contractilidad'], ['fc', 'Frecuencia cardíaca'], ['precarga', 'Precarga'], ['poscarga', 'Poscarga'], ['rigidezVentricular', 'Rigidez del ventrículo'], ['remodelado', 'Remodelado']]],
    ['Neurohormonas', [['simpatico', 'Actividad simpática'], ['renina', 'Renina'], ['angII', 'Angiotensina II'], ['aldo', 'Aldosterona'], ['mineralo', 'Actividad mineralocorticoide'], ['adh', 'ADH'], ['peptidos', 'Péptidos natriuréticos']]],
    ['Riñón y agua', [['vce', 'Volumen circulante efectivo'], ['perfRenal', 'Perfusión renal'], ['tfg', 'Filtración (TFG)'], ['reabNa', 'Reabsorción de sodio'], ['reabAgua', 'Reabsorción de agua'], ['diuresis', 'Diuresis'], ['sed', 'Sed'], ['osmP', 'Osmolaridad plasmática']]],
  ];
  const SALIDAS = [['gc', 'Gasto cardíaco'], ['presionLlenado', 'Presión de llenado izquierda'], ['presionVenosa', 'Presión venosa'], ['vec', 'Volumen extracelular'], ['pam', 'Presión arterial media'], ['rvp', 'Resistencia vascular periférica']];
  const ANALITICA = [['NT-proBNP', 'ntprobnp'], ['FEVI', 'fevi'], ['Natremia', 'natremia'], ['Creatinina', 'creatinina'], ['Potasio', 'potasio'], ['Sodio urinario', 'sodioU'], ['Diuresis', 'diuresis']];

  window.Comun = { mando, ventana, analitica, DEFS, CSS, CAUSAS, GRUPOS, SALIDAS, ANALITICA, color };
})();
