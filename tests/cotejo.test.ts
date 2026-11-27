import { describe, expect, it } from 'vitest';
import { cuerpoPmc, esta, normalizarFrase, normalizarXml } from '../scripts/cotejo';

// Revisión de la N8 (apartado 5.1 de docs/natremia/revision-n8-fable.md): los dos
// fallos de normalización de scripts/cotejar.ts y la cita de la relación 79.
describe('normalización del cotejo con PubMed', () => {
  it('la frase conserva lo que va entre «<» y «>» (en el XML vienen como entidades)', () => {
    const xml = '<AbstractText>We studied exercise-associated hyponatremia (EAH) (Na<sup>+</sup> &lt;135 mmol·L<sup>-1</sup>) and hypernatremia (Na<sup>+</sup> &gt;145 mmol·L<sup>-1</sup>) in runners.</AbstractText>';
    const frase = 'exercise-associated hyponatremia (EAH) (Na+ <135 mmol·L-1) and hypernatremia (Na+ >145 mmol·L-1)';
    expect(normalizarFrase(frase)).toContain('<135 mmol·L-1) and hypernatremia (Na+ >145');
    expect(esta(frase, normalizarXml(xml))).toBe(true);
  });

  it('las frases de los valores con «<» y «>» se encuentran', () => {
    const casos: [string, string][] = [
      ['low plasma osmolality (&lt;275 mosmol/kg) and inappropriate urine concentration (urine osmolality &gt;100 mosmol/kg) are of pathognomic value', 'low plasma osmolality (<275 mosmol/kg) and inappropriate urine concentration (urine osmolality >100 mosmol/kg) are of pathognomic value'],
      ['are defined as hypokalemia (&lt; 3,5 mmol/l) or hyperkalemia (&gt; 5,0 mmol/l).', 'are defined as hypokalemia (< 3,5 mmol/l) or hyperkalemia (> 5,0 mmol/l).'],
      ['Hyponatremia (&lt;135 mmol/L) was reported in 409 (32%) and hypernatremia (&gt;145 mmol/L) in 220 patients (17%).', 'Hyponatremia (<135 mmol/L) was reported in 409 (32%) and hypernatremia (>145 mmol/L) in 220 patients (17%).'],
    ];
    for (const [xml, frase] of casos) expect(esta(frase, normalizarXml(`<AbstractText>${xml}</AbstractText>`)), frase).toBe(true);
  });

  it('descodifica las entidades antes de normalizar los guiones', () => {
    const xml = '<AbstractText>categorized as normal (135&#x2013;145 mmol/L), mild hyponatremia (130&#x2013;134 mmol/L)</AbstractText>';
    expect(esta('categorized as normal (135–145 mmol/L), mild hyponatremia (130–134 mmol/L)', normalizarXml(xml))).toBe(true);
    expect(esta('categorized as normal (135-145 mmol/L)', normalizarXml(xml))).toBe(true);
  });

  it('no descodifica dos veces (&amp;lt; es «&lt;», no «<»)', () => {
    expect(normalizarXml('a &amp;lt; b')).toBe('a &lt; b');
  });

  it('quita las llamadas a la bibliografía del texto completo (relación 79, PMID 39229379)', () => {
    const xml = '<p>could induce vasodilatation and reduced cardiac inotropy, and consequently hypotension (<xref rid="B12" ref-type="bibr">12</xref>). Norepinephrine exerts</p>';
    const frase = 'could induce vasodilatation and reduced cardiac inotropy, and consequently hypotension.';
    expect(esta(frase, normalizarXml(xml))).toBe(true);
    expect(normalizarXml('effects [<xref ref-type="bibr" rid="B3">3</xref>, <xref ref-type="bibr" rid="B4">4</xref>].')).toBe('effects.');
    expect(normalizarXml('effects<sup><xref ref-type="bibr" rid="B3">3</xref></sup>.')).toBe('effects.');
  });

  it('una frase que no está sigue sin encontrarse', () => {
    expect(esta('hypotension and shock.', normalizarXml('<p>hypotension (<xref ref-type="bibr" rid="B1">1</xref>).</p>'))).toBe(false);
    expect(esta('(Na+ <135', normalizarXml('<AbstractText>(Na+ 135</AbstractText>'))).toBe(false);
  });

  it('el cuerpo del texto completo se lee también con atributos en <body> (X27 de la revisión de la IC7)', () => {
    expect(cuerpoPmc('<article><front>x</front><body id="s1"><p>Texto</p></body></article>')).toBe('<p>Texto</p>');
    expect(cuerpoPmc('<article><body><p>Otro</p></body></article>')).toBe('<p>Otro</p>');
    expect(cuerpoPmc('<article><bodytext>no</bodytext></article>')).toBeUndefined();
  });
});
