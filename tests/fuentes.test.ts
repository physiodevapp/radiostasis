import { describe, expect, it } from 'vitest';
import { hipertension as modelo } from '../src/temas/hipertension';
import { articulos, frases, frasesDeCasosYAvisos, frasesDeRetos, fuentesDeTextos } from '../src/fisiologia/bibliografia';
import { relaciones } from '../src/temas/hipertension/relaciones';
import { biblioteca } from '../src/fisiologia';
import { todosLosModelos } from '../src/temas/en-construccion';
import { temas } from '../src/temas/registro';

// 19 nov 2026: solo PubMed. Cada relación del tema cita artículos con su cita
// en la bibliografía (docs/fuentes.md); ya no hay relaciones «Fisiología».
describe('fuentes de las relaciones', () => {
  it('cada relación del modelo v2.1 cita al menos un PMID y dice «PubMed»', () => {
    for (const r of relaciones) {
      expect(r.pmid?.length ?? 0, `relación ${r.n}`).toBeGreaterThan(0);
      expect(r.fuente, `relación ${r.n}`).toBe('PubMed');
    }
  });

  it('todas las relaciones del tema (fármacos, ejercicio y revisiones incluidos) citan al menos un PMID', () => {
    for (const r of modelo.relaciones) {
      expect(r.pmid?.length ?? 0, `relación ${r.n}`).toBeGreaterThan(0);
      expect(r.fuente, `relación ${r.n}`).toBe('PubMed');
    }
  });

  it('cada PMID del tema tiene su cita, y no hay citas sin usar en ningún tema (fase N3: la bibliografía es común; desde la N5, también las fuentes de los textos)', () => {
    const usados = new Set(modelo.relaciones.flatMap((r) => r.pmid ?? []));
    for (const p of usados) expect(articulos, `PMID ${p}`).toHaveProperty(p);
    const enAlgunTema = new Set([
      ...todosLosModelos.flatMap((t) => t.modelo.relaciones.flatMap((r) => r.pmid ?? [])),
      ...fuentesDeTextos.map((f) => f.pmid),
      // Fase N6: las frases de los casos y del aviso de corrección rápida.
      ...todosLosModelos.flatMap((t) => frasesDeCasosYAvisos(t.modelo).map((x) => x.f.pmid)),
      // Fase N8: las frases de los valores orientativos.
      ...temas.flatMap((t) => (t.valores.fuentes ?? []).map((f) => f.pmid)),
      // Fase IC8d: las frases de los retos.
      ...temas.flatMap((t) => frasesDeRetos(t.retos).map((x) => x.f.pmid)),
    ]);
    for (const p of Object.keys(articulos)) expect(enAlgunTema, `PMID ${p} sin usar`).toContain(p);
  });

  it('cada relación tiene su frase, de un artículo de la bibliografía citado por ella', () => {
    for (const r of modelo.relaciones) expect(frases[r.n]?.length ?? 0, `relación ${r.n}`).toBeGreaterThan(0);
    for (const [n, lista] of Object.entries(frases)) {
      const r = biblioteca.relaciones.find((x) => x.n === Number(n));
      for (const f of lista) {
        expect(r?.pmid, `relación ${n}`).toContain(f.pmid);
        expect(articulos, `PMID ${f.pmid}`).toHaveProperty(f.pmid);
      }
    }
  });

  it('fase N8: las frases de los valores orientativos citan artículos de la bibliografía', () => {
    for (const t of temas) for (const f of t.valores.fuentes ?? []) expect(articulos, `${t.id}: ${f.para}`).toHaveProperty(f.pmid);
  });

  it('fase IC8d: las frases de los retos citan artículos de la bibliografía', () => {
    for (const t of temas) for (const { donde, f } of frasesDeRetos(t.retos)) expect(articulos, `${t.id}: ${donde}`).toHaveProperty(f.pmid);
  });

  it('los PMID son números', () => {
    for (const r of modelo.relaciones) for (const p of r.pmid ?? []) expect(p, `relación ${r.n}`).toMatch(/^\d{5,9}$/);
  });
});

// Revisión de Fable de la N5, decisión P2 (25 nov 2026): los artículos que
// respaldan textos de las fichas, no relaciones, van en `fuentesDeTextos`.
describe('fuentes de los textos de las fichas', () => {
  it('cada una tiene su cita, su frase y lo que respalda', () => {
    for (const f of fuentesDeTextos) {
      expect(articulos, `PMID ${f.pmid}`).toHaveProperty(f.pmid);
      expect(f.pmid).toMatch(/^\d{5,9}$/);
      expect(f.frase.length, f.pmid).toBeGreaterThan(20);
      expect(f.afirmacion, f.pmid).toBeTruthy();
      expect(f.fichas.length, f.pmid).toBeGreaterThan(0);
    }
  });

  it('las fichas que nombran existen en un tema del registro', () => {
    for (const f of fuentesDeTextos)
      for (const donde of f.fichas) {
        const [idTema, nodo] = donde.split(':');
        const tema = temas.find((t) => t.id === idTema);
        expect(tema, `${f.pmid} · ${donde}`).toBeDefined();
        // Revisión de la IC5 (P1): también la ficha del indicador principal, que no es un nodo.
        if (tema!.vista.textos.fichaIndicador?.id === nodo) continue;
        expect(tema!.fichas, `${f.pmid} · ${donde}`).toHaveProperty(nodo);
      }
  });

  it('no se repite la misma frase del mismo artículo', () => {
    const claves = fuentesDeTextos.map((f) => `${f.pmid} ${f.frase}`);
    expect(new Set(claves).size).toBe(claves.length);
  });
});
