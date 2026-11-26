/**
 * Coteja las frases de un tema con PubMed (npm run cotejar -- [tema]).
 *
 * Para cada relación del tema toma su frase (la común, o la del tema si tiene
 * asterisco), y también las frases de las fuentes de los textos de sus fichas
 * (`fuentesDeTextos`), y comprueba que está literalmente en el resumen del artículo
 * (E-utilities de NCBI, efetch) o, si el artículo se leyó entero, en su texto
 * completo de PubMed Central. «[…]» o «…» separan trozos: cada trozo tiene que
 * estar, en orden. Se normalizan los espacios, las comillas y los guiones; las
 * mayúsculas cuentan.
 *
 * Necesita red. Node no usa el proxy por defecto: en el entorno en la nube de
 * Claude Code se lanza con NODE_USE_ENV_PROXY=1. NCBI admite 3 peticiones por
 * segundo sin clave: el script espera entre una y otra.
 */
import { articulos, frases as frasesComunes, frasesDeCasosYAvisos, fuentesDeTextos } from '../src/fisiologia/bibliografia';
import type { Frase } from '../src/motor/tipos';
import { modeloDelScript } from './temas';

const { tema } = modeloDelScript();
const m = tema.modelo;
const EUTILS = 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi';
const espera = (ms: number) => new Promise((r) => setTimeout(r, ms));

const normalizar = (t: string) =>
  t
    .replace(/<\/?(?:sup|sub|i|b|em|strong|italic|bold)(?:\s[^>]*)?>/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[“”«»]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/[‐‑‒–—−]/g, '-')
    .replace(/&#x([0-9a-f]+);/gi, (_, h: string) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d: string) => String.fromCodePoint(Number(d)))
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();

async function traer(url: string): Promise<string> {
  for (let intento = 0; intento < 4; intento++) {
    const r = await fetch(url);
    if (r.ok) return r.text();
    await espera(1500 * (intento + 1));
  }
  throw new Error(`No se pudo leer ${url}`);
}

/** Resúmenes de PubMed (texto de los AbstractText), por lotes. */
async function resumenes(pmids: string[]): Promise<Map<string, string>> {
  const res = new Map<string, string>();
  for (let i = 0; i < pmids.length; i += 50) {
    const lote = pmids.slice(i, i + 50);
    const xml = await traer(`${EUTILS}?db=pubmed&retmode=xml&id=${lote.join(',')}`);
    for (const art of xml.split('<PubmedArticle>').slice(1)) {
      const pmid = /<PMID[^>]*>(\d+)<\/PMID>/.exec(art)?.[1];
      if (!pmid) continue;
      const partes = [...art.matchAll(/<AbstractText[^>]*>([\s\S]*?)<\/AbstractText>/g)].map((x) => x[1]);
      res.set(pmid, normalizar(partes.join(' ')));
    }
    await espera(400);
  }
  return res;
}

/** Texto completo de PubMed Central, si el editor deja descargarlo. */
async function textoCompleto(pmid: string): Promise<string | undefined> {
  const enlace = await traer(`https://eutils.ncbi.nlm.nih.gov/entrez/eutils/elink.fcgi?dbfrom=pubmed&db=pmc&id=${pmid}&linkname=pubmed_pmc`);
  await espera(400);
  const pmc = /<LinkSetDb>[\s\S]*?<Id>(\d+)<\/Id>/.exec(enlace)?.[1];
  if (!pmc) return undefined;
  const xml = await traer(`${EUTILS}?db=pmc&retmode=xml&id=${pmc}`);
  await espera(400);
  const cuerpo = /<body>([\s\S]*)<\/body>/.exec(xml)?.[1];
  return cuerpo ? normalizar(cuerpo) : undefined;
}

/**
 * ¿Está la frase en el texto? Los trozos separados por «[…]» o «…» tienen que
 * estar en orden. Las cargas de los iones se copian a veces entre corchetes
 * («K[+]») por los superíndices del texto completo: valen también sin ellos.
 */
function esta(frase: string, texto: string): boolean {
  return estaLiteral(frase, texto) || estaLiteral(frase.replace(/\[(\d?[+-])\]/g, '$1'), texto);
}

function estaLiteral(frase: string, texto: string): boolean {
  let desde = 0;
  for (const trozo of normalizar(frase).split(/\s*(?:\[(?:…|\.\.\.)\]|…)\s*/).filter(Boolean)) {
    const i = texto.indexOf(trozo, desde);
    if (i < 0) return false;
    desde = i + trozo.length;
  }
  return true;
}

const lista: { etiqueta: string; f: Frase }[] = [];
for (const r of m.relaciones) {
  const propias = r.reasignada ? m.frases?.[r.n] : frasesComunes[r.n];
  for (const f of propias ?? []) lista.push({ etiqueta: `${r.n}${r.reasignada ? '*' : ''}`, f });
}
for (const f of fuentesDeTextos) {
  const fichas = f.fichas.filter((d) => d.startsWith(`${tema.id}:`)).map((d) => d.split(':')[1]);
  if (fichas.length) lista.push({ etiqueta: `ficha ${fichas.join(', ')}`, f });
}
// Fase N6: las frases de los casos y del aviso de corrección rápida.
for (const { donde, f } of frasesDeCasosYAvisos(m)) lista.push({ etiqueta: donde, f });
const pmids = [...new Set(lista.map((x) => x.f.pmid))];
const abs = await resumenes(pmids);
const completos = new Map<string, string | undefined>();
for (const p of pmids) if (articulos[p]?.comprobado === 'texto completo') completos.set(p, await textoCompleto(p));

let fallos = 0;
for (const { etiqueta, f } of lista) {
  const enResumen = esta(f.frase, abs.get(f.pmid) ?? '');
  const enCompleto = !enResumen && esta(f.frase, completos.get(f.pmid) ?? '');
  if (!enResumen && !enCompleto) {
    fallos++;
    console.log(`✗ ${etiqueta} PMID ${f.pmid}: no se encuentra «${f.frase.slice(0, 90)}…»`);
  }
}
console.log(`${tema.id}: ${lista.length - fallos} de ${lista.length} frases encontradas literalmente en PubMed (${pmids.length} artículos).`);
if (fallos) process.exit(1);
