import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

// Cada documento .md y cada carpeta de capturas de docs/ debe aparecer en algún
// README.md de docs/ o en el CLAUDE.md raíz (con su ruta desde la raíz).
const RAIZ = join(__dirname, '..');

function recorrer(dir: string, salida: { md: string[]; capturas: string[] }) {
  for (const nombre of readdirSync(join(RAIZ, dir))) {
    const ruta = `${dir}/${nombre}`;
    const completa = join(RAIZ, ruta);
    if (statSync(completa).isDirectory()) {
      if (/^capturas/.test(nombre)) {
        salida.capturas.push(ruta);
        continue;
      }
      if (nombre === 'prototipo' || nombre === 'fondos-prueba' || nombre === 'lienzo') continue;
      recorrer(ruta, salida);
    } else if (nombre.endsWith('.md') && nombre !== 'README.md') {
      salida.md.push(ruta);
    }
  }
}

function indices(dir: string, acc: string[]): string[] {
  for (const nombre of readdirSync(join(RAIZ, dir))) {
    const ruta = `${dir}/${nombre}`;
    if (statSync(join(RAIZ, ruta)).isDirectory()) indices(ruta, acc);
    else if (nombre === 'README.md') acc.push(readFileSync(join(RAIZ, ruta), 'utf8'));
  }
  return acc;
}

describe('índices de docs/', () => {
  const hallados = { md: [] as string[], capturas: [] as string[] };
  recorrer('docs', hallados);
  const texto = [readFileSync(join(RAIZ, 'CLAUDE.md'), 'utf8'), ...indices('docs', [])].join('\n');

  it('cada documento .md aparece en algún índice', () => {
    const sin = hallados.md.filter((m) => !texto.includes(m));
    expect(sin).toEqual([]);
  });

  it('cada carpeta de capturas aparece en algún índice', () => {
    const sin = hallados.capturas.filter((c) => !texto.includes(`${c}/`));
    expect(sin).toEqual([]);
  });
});
