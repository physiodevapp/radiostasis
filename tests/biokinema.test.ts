import { describe, expect, it } from 'vitest';
import { BIOKINEMA, basesCelulares, migradas, urlProceso, urlVisor } from '../src/app/biokinema';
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
});
