// Diagnóstico temporal de la calibración de la natremia (no se versiona).
import { readFileSync } from 'node:fs';
import { comprobarExpectativa } from '../src/motor/evaluar';
import { simular } from '../src/motor/motor';
import type { Modelo, Relacion } from '../src/motor/tipos';
import { natremia, natremiaSinCalibrar } from '../src/temas/natremia';
const arg = (k: string) => { const i = process.argv.indexOf(k); return i >= 0 ? process.argv[i + 1] : undefined; };
let m: Modelo = process.argv.includes('--sin') ? natremiaSinCalibrar : natremia;
const f = arg('--pesos');
if (f) {
  const p = new Map<string, number>(JSON.parse(readFileSync(f, 'utf8')));
  const extra = (arg('--set') ?? '').split(',').filter(Boolean);
  for (const x of extra) { const [k, v] = x.split('='); p.set(k, Number(v)); }
  m = { ...natremiaSinCalibrar, relaciones: natremiaSinCalibrar.relaciones.map((r): Relacion => {
    const i = p.get(`${r.n}:intensidad`); const n = p.get(`${r.n}:intensidadNegativa`);
    if (r.tipo === 'modula') return i !== undefined ? { ...r, intensidad: i } : r;
    if (r.tipo !== 'suma') return r;
    return { ...r, ...(i !== undefined ? { intensidad: i } : {}), ...(n !== undefined ? { intensidadNegativa: n } : {}) };
  }) };
}
const ver = (arg('--ver') ?? '').split(',').filter(Boolean);
let fallos = 0, total = 0;
for (const c of m.casos) for (const e of c.esperado) {
  const r = comprobarExpectativa(m, c, e).filter((x) => !x.pendiente);
  const { convergido, valores } = simular(m, { ...c.causas, ...e.ajustes }, e.escala);
  const malos = r.filter((x) => !x.ok);
  total += r.length; fallos += malos.length;
  const extra = ver.length ? ' [' + ver.map((v) => `${v} ${valores[v].toFixed(2)}`).join(' ') + ']' : '';
  console.log(`caso ${c.id} ${e.escala}${e.condicion ? ' ' + e.condicion : ''}${convergido ? '' : ' NO CONVERGE'}` + (malos.length ? ': ' + malos.map((x) => `${x.nodo} ${x.valor.toFixed(2)} (${x.esperado.join('/')})`).join(' · ') : ' ok') + extra);
}
console.log(`fallos ${fallos}/${total}`);
