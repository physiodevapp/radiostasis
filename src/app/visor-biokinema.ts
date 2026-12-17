import { h } from './dom';
import { BIOKINEMA, migradas, urlProceso, urlVisor } from './biokinema';

/**
 * Bloque de la ficha con el visor de biokinema (iframe). Ajusta su altura con
 * los mensajes del visor y, si no hay conexión o no responde, enseña el resumen
 * y el enlace para abrirlo después.
 */
export function crearVisor(id: string): { raiz: HTMLElement; detener(): void } | null {
  const m = migradas[id];
  if (!m) return null;
  const origen = new URL(BIOKINEMA).origin;

  const marco = h('iframe', {
    src: urlVisor(m),
    title: `${m.titulo}: animación de biokinema`,
    loading: 'lazy',
    class: 'ficha-visor-marco',
    height: '640',
  }) as HTMLIFrameElement;
  const sinRed = h('p', { class: 'ficha-aviso pequeno', hidden: true }, 'Sin conexión: la animación se carga desde biokinema cuando vuelvas a tener red.');
  const enlace = h('a', { href: urlProceso(m), target: '_blank', rel: 'noopener' }, 'Abrir el proceso completo en biokinema ↗');

  let respondio = false;
  const alMensaje = (e: MessageEvent) => {
    if (e.origin !== origen || e.source !== marco.contentWindow) return;
    const d = e.data as { tipo?: string; altura?: number };
    if (d?.tipo === 'biokinema:altura' && typeof d.altura === 'number' && d.altura > 0) {
      respondio = true;
      marco.height = String(Math.ceil(d.altura));
      marco.hidden = false;
      sinRed.hidden = true;
    }
  };
  window.addEventListener('message', alMensaje);
  const caer = () => {
    if (respondio) return;
    marco.hidden = true;
    sinRed.hidden = false;
  };
  if (!navigator.onLine) caer();
  const espera = window.setTimeout(caer, 12000);

  const raiz = h(
    'section',
    { class: 'ficha-animacion ficha-visor', 'data-ia-apartado': `Animación «${m.titulo}»` },
    h('div', { class: 'ficha-animacion-cabecera' }, h('h3', {}, m.titulo)),
    marco,
    h('p', { class: 'ficha-visor-resumen' }, m.resumen),
    sinRed,
    h('p', { class: 'ficha-aviso pequeno' }, 'Animación de biokinema, con sus fuentes. ', enlace),
  );
  return {
    raiz,
    detener() {
      window.removeEventListener('message', alMensaje);
      window.clearTimeout(espera);
    },
  };
}
