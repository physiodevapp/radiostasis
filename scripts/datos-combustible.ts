// Casos del prototipo del rediseño de «el combustible» (docs/rediseno/vista-combustible.md). Uso:
//   npx tsx scripts/datos-combustible.ts
// Simula cada caso con el motor y le pasa calcularDibujo (src/app/glucemia/calculo.ts): el prototipo
// solo coloca el resultado sobre el fondo. Reescribe el bloque de casos de
// docs/rediseno/prototipo-combustible/combustible-rediseno.js (entre /*CASOS*/ y /*FIN*/).
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { simular } from '../src/motor/motor';
import type { Escala } from '../src/motor/tipos';
import { glucemia } from '../src/temas/glucemia/index';
import { calcularDibujo, leerMapa } from '../src/app/glucemia/calculo';

const CASOS: [string, string, Record<string, number>, Escala, boolean?][] = [
  ['c1', 'Caso 1 · Control: sano', {}, 'estable'],
  ['c3', 'Caso 3 · Ayuno (cetosis fisiológica) · Días', { ayuno: 1 }, 'dias'],
  ['c4', 'Caso 4 · Tipo 1 sin insulina · Días', { deficitInsulina: 1 }, 'dias'],
  ['c9', 'Caso 9 · Estrés agudo en una persona sana · Minutos', { estresAgudo: 1 }, 'minutos'],
  ['c13', 'Caso 13 · Diabetes esteroidea', { corticoides: 1, resistenciaInsulina: 1 }, 'estable'],
  ['cad', 'Tipo 1 con cetoacidosis · estado estable', { deficitInsulina: 1 }, 'estable'],
  ['c11', 'Caso 11 · Tipo 1 con una infección · Días', { deficitInsulina: 0.8, estresAgudo: 1 }, 'dias'],
  ['c2', 'Caso 2 · Tras una comida · Minutos', { comida: 1 }, 'minutos'],
  ['basal', 'Tipo 1 con insulina basal', { deficitInsulina: 1, insulinaBasal: 0.7 }, 'estable'],
  ['reto', 'Reto sin corregir (caso 7)', { resistenciaInsulina: 1, deficitInsulina: 0.3 }, 'estable', true],
];

const salida: Record<string, unknown> = {};
for (const [id, nombre, causas, escala, oculto] of CASOS) {
  const r = simular(glucemia, causas, escala);
  const { aria: _aria, ...dibujo } = calcularDibujo(r.valores, causas, escala, undefined, !!oculto);
  const m = leerMapa(r.valores);
  salida[id] = { nombre, causas, escala, reto: !!oculto, dibujo, mapa: { nombre: m.nombre, zona: m.zona, cetoacidosis: m.cetoacidosis } };
}
const ruta = join(import.meta.dirname, '../docs/rediseno/prototipo-combustible/combustible-rediseno.js');
const js = readFileSync(ruta, 'utf8');
writeFileSync(ruta, js.replace(/\/\*CASOS\*\/[\s\S]*?\/\*FIN\*\//, `/*CASOS*/${JSON.stringify(salida)}/*FIN*/`));
console.log(`${Object.keys(salida).length} casos en ${ruta}`);
