/**
 * Normalización del cotejo de frases con PubMed (scripts/cotejar.ts), aparte
 * para poder probarla sin red (tests/cotejo.test.ts).
 *
 * Revisión de la N8 (apartado 5.1 de docs/natremia/revision-n8-fable.md): el XML
 * y la frase se normalizan por separado. Antes se usaba la misma función para
 * los dos, y eso daba dos falsos «no se encuentra»: borraba de la frase lo que
 * iba entre «<» y «>» («(Na+ <135 mmol·L-1) and hypernatremia (Na+ >145»), y
 * normalizaba los guiones antes de descodificar las entidades («&#x2013;» quedaba
 * en «–» en el texto y en «-» en la frase).
 */

/** Comillas, guiones y espacios: lo único que se cambia en una frase. */
export const normalizarFrase = (t: string): string =>
  t
    .replace(/[“”«»]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/[‐‑‒–—−]/g, '-')
    .replace(/\s+/g, ' ')
    .trim();

/**
 * Texto de un XML de PubMed o de PubMed Central: quita las llamadas a la
 * bibliografía («(<xref ref-type="bibr">12</xref>)»: no son parte de la frase),
 * quita las etiquetas, descodifica las entidades y después normaliza como la frase.
 */
export const normalizarXml = (t: string): string =>
  normalizarFrase(
    t
      .replace(/\s*[([]\s*(?:<xref\b[^>]*ref-type="bibr"[^>]*>[^<]*<\/xref>[\s,;–-]*)+[)\]]/g, '')
      .replace(/<sup>\s*(?:<xref\b[^>]*ref-type="bibr"[^>]*>[^<]*<\/xref>[\s,;–-]*)+<\/sup>/g, '')
      .replace(/<\/?(?:sup|sub|i|b|em|strong|italic|bold)(?:\s[^>]*)?>/g, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&#x([0-9a-f]+);/gi, (_, h: string) => String.fromCodePoint(parseInt(h, 16)))
      .replace(/&#(\d+);/g, (_, d: string) => String.fromCodePoint(Number(d)))
      .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'")
      .replace(/&amp;/g, '&'),
  );

/**
 * ¿Está la frase en el texto (ya normalizado con `normalizarXml`)? Los trozos
 * separados por «[…]» o «…» tienen que estar en orden. Las cargas de los iones
 * se copian a veces entre corchetes («K[+]») por los superíndices del texto
 * completo: valen también sin ellos.
 */
export function esta(frase: string, texto: string): boolean {
  return estaLiteral(frase, texto) || estaLiteral(frase.replace(/\[(\d?[+-])\]/g, '$1'), texto);
}

function estaLiteral(frase: string, texto: string): boolean {
  let desde = 0;
  for (const trozo of normalizarFrase(frase).split(/\s*(?:\[(?:…|\.\.\.)\]|…)\s*/).filter(Boolean)) {
    const i = texto.indexOf(trozo, desde);
    if (i < 0) return false;
    desde = i + trozo.length;
  }
  return true;
}

/**
 * Cuerpo del artículo en el XML de PubMed Central. Revisión de la IC7 (X27): la
 * etiqueta puede llevar atributos (35775383 trae `<body id="…">`); antes se
 * buscaba `<body>` y ese texto completo no se leía.
 */
export const cuerpoPmc = (xml: string): string | undefined => /<body\b[^>]*>([\s\S]*)<\/body>/.exec(xml)?.[1];
