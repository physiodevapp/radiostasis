import { h, s } from './dom';

/**
 * Fase N7c (retoques que pidió Edu el 26 nov 2026): el escalado de texto del
 * navegador (en Chrome para Android, Accesibilidad → Tamaño del texto; Edu ve
 * así el escritorio en su pantalla externa) agranda el texto HTML, también el
 * que va en píxeles, pero no el de los SVG. Los medidores (SVG) se quedaban
 * pequeños junto a un texto grande.
 *
 * Mide el factor comparando el mismo texto en HTML y en un SVG sin viewBox
 * (1 unidad = 1 px): con la letra normal vale 1, y la «Grande» de Ajustes (zoom)
 * agranda los dos por igual. Lo publica en `--escala-letra` y, desde 1,1, marca
 * `data-letra-grande` en <html>: solo entonces cambian los estilos (estilos.css,
 * «Letra grande del navegador»). Sin escalado, nada cambia.
 */
export function vigilarLetra(alCambiar: () => void) {
  const MUESTRA = 'Mecanismos de la natremia';
  const html = h('span', { class: 'sonda-letra', 'aria-hidden': 'true' }, MUESTRA);
  const texto = s('text', { x: 0, y: 20, class: 'sonda-letra-svg' }, MUESTRA);
  const svg = s('svg', { width: 600, height: 30, class: 'sonda-letra', 'aria-hidden': 'true' }, texto);
  document.body.append(html, svg);
  let actual = 1;
  const medir = () => {
    const a = html.getBoundingClientRect().width;
    const b = texto.getComputedTextLength?.() || texto.getBoundingClientRect().width;
    const f = a > 0 && b > 0 ? Math.min(2, Math.max(1, Math.round((a / b) * 20) / 20)) : 1;
    if (f === actual) return;
    actual = f;
    const raiz = document.documentElement;
    raiz.style.setProperty('--escala-letra', String(f));
    raiz.toggleAttribute('data-letra-grande', f >= 1.1);
    alCambiar();
  };
  medir();
  window.addEventListener('resize', medir);
  document.fonts?.ready.then(medir);
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(medir).observe(html);
  return { factor: () => actual };
}
