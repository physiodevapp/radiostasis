import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { BIOKINEMA, basesCelulares, leerMensajeVisor, migradas, urlProceso, urlVisor } from '../src/app/biokinema';
import { animaciones } from '../src/app/animaciones';

describe('animaciones migradas a biokinema', () => {
  it('cada una apunta a un proceso y a un paso válidos', () => {
    for (const [id, m] of Object.entries(migradas)) {
      expect(m.proceso, id).toMatch(/^[a-z0-9-]+$/);
      expect(Number.isInteger(m.paso) && m.paso >= 1, id).toBe(true);
      expect(m.resumen.length, id).toBeGreaterThan(40);
    }
  });

  it('las direcciones siguen el contrato del visor (docs/visor.md de biokinema)', () => {
    const adh = migradas.adh;
    expect(urlVisor(adh)).toBe(`${BIOKINEMA}?visor&tema=oscuro#adh-acuaporina-2/1`);
    expect(urlProceso(adh)).toBe(`${BIOKINEMA}#adh-acuaporina-2/1`);
    expect(new URL(BIOKINEMA).protocol).toBe('https:');
  });

  it('las bases celulares enlazan una animación propia con un proceso de biokinema', () => {
    for (const [id, b] of Object.entries(basesCelulares)) {
      expect(animaciones[id], id).toBeDefined();
      expect(b.proceso, id).toMatch(/^[a-z0-9-]+$/);
      expect(Number.isInteger(b.paso) && b.paso >= 1, id).toBe(true);
    }
    expect(urlProceso(basesCelulares.frankStarling)).toBe(`${BIOKINEMA}#contraccion-sarcomero/6`);
  });

  it('lee la altura y el paso del visor, y descarta lo demás', () => {
    const p = 'adh-acuaporina-2';
    expect(leerMensajeVisor({ tipo: 'biokinema:altura', altura: 1219.2 }, p)).toEqual({ altura: 1220 });
    expect(leerMensajeVisor({ tipo: 'biokinema:paso', proceso: p, paso: 3, pasos: 5 }, p)).toEqual({ paso: 3 });
    for (const d of [
      null,
      'texto',
      {},
      { tipo: 'otro', altura: 10 },
      { tipo: 'biokinema:altura', altura: 0 },
      { tipo: 'biokinema:altura', altura: Infinity },
      { tipo: 'biokinema:altura', altura: '900' },
      { tipo: 'biokinema:paso', proceso: 'otro-proceso', paso: 3 },
      { tipo: 'biokinema:paso', proceso: p, paso: 0 },
      { tipo: 'biokinema:paso', proceso: p, paso: 1.5 },
    ]) {
      expect(leerMensajeVisor(d, p), JSON.stringify(d)).toBeNull();
    }
  });

  it('el aviso de fallo y el marco se esconden de verdad con hidden', () => {
    // Estas clases fijan `display`, que anula el atributo hidden si no hay regla propia.
    const css = readFileSync('src/app/estilos.css', 'utf8');
    for (const clase of ['ficha-aviso', 'ficha-visor-hueco', 'ficha-visor-carga']) {
      expect(css, clase).toMatch(new RegExp(`\\.${clase}\\[hidden\\][^{}]*\\{\\s*display: none;`));
    }
  });
});
