// Comprueba que cada línea no vacía del CLAUDE.md original (origin/main, o el
// commit que se pase como primer argumento) aparece en alguno de los archivos
// nuevos (los CLAUDE.md de zona, los README.md de docs/ y el CLAUDE.md raíz).
import { execSync } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';

const origen = process.argv[2] ?? 'origin/main';
const original = execSync(`git show ${origen}:CLAUDE.md`, { encoding: 'utf8', maxBuffer: 1 << 26 });
const archivos = [
  'CLAUDE.md',
  'src/temas/hipertension/CLAUDE.md',
  'src/temas/natremia/CLAUDE.md',
  'src/temas/insuficiencia-cardiaca/CLAUDE.md',
  'src/temas/glucemia/CLAUDE.md',
  'src/app/corazon/CLAUDE.md',
  'src/app/glucemia/CLAUDE.md',
  'src/app/natremia/CLAUDE.md',
  'docs/README.md',
  'docs/natremia/README.md',
  'docs/insuficiencia-cardiaca/README.md',
  'docs/glucemia/README.md',
  'docs/rediseno/README.md',
];
const lineas = new Set();
for (const a of archivos) {
  if (!existsSync(a)) { console.error(`Falta ${a}`); process.exit(1); }
  for (const l of readFileSync(a, 'utf8').split('\n')) lineas.add(l);
}
const faltan = original.split('\n').filter((l) => l.trim() && !lineas.has(l));
const total = original.split('\n').filter((l) => l.trim()).length;
if (faltan.length) {
  console.error(`Faltan ${faltan.length} de ${total} líneas:`);
  for (const l of faltan) console.error('  ' + l.slice(0, 120));
  process.exit(1);
}
console.log(`Correcto: las ${total} líneas no vacías de ${origen}:CLAUDE.md están en los ${archivos.length} archivos nuevos.`);
