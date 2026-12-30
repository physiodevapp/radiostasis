import { h } from './dom';
import { BIOKINEMA, leerMensajeVisor, migradas, urlProceso, urlVisor } from './biokinema';

/** Tiempo que se espera al visor antes de darlo por caído. */
const ESPERA_MS = 12000;

/**
 * Bloque de la ficha con el visor de biokinema (iframe). Ajusta su altura con
 * los mensajes del visor. Si no hay conexión o no responde, esconde el marco y
 * enseña el resumen, un aviso con «Reintentar» y el enlace; al volver la red,
 * lo intenta otra vez solo.
 */
export function crearVisor(id: string): { raiz: HTMLElement; detener(): void } | null {
  const m = migradas[id];
  if (!m) return null;
  const origen = new URL(BIOKINEMA).origin;

  let estado: 'cargando' | 'listo' | 'fallo' = 'cargando';
  let paso = m.paso;
  let espera = 0;
  let marco: HTMLIFrameElement | null = null;

  // Tapa el marco mientras carga: sin ella se vería la página de error del navegador.
  const carga = h('p', { class: 'ficha-visor-carga', role: 'status' }, 'Cargando la animación…');
  const hueco = h('div', { class: 'ficha-visor-hueco' }, carga);
  const textoFallo = h('span');
  const reintentar = h('button', { type: 'button', class: 'boton' }, 'Reintentar');
  const fallo = h('div', { class: 'ficha-aviso pequeno ficha-visor-fallo', role: 'status', hidden: true }, textoFallo, reintentar);
  const enlace = h('a', { href: urlProceso(m), target: '_blank', rel: 'noopener' }, 'Abrir el proceso completo en biokinema ↗');

  function poner(nuevo: typeof estado) {
    estado = nuevo;
    if (nuevo !== 'cargando') window.clearTimeout(espera);
    carga.hidden = nuevo !== 'cargando';
    hueco.hidden = nuevo === 'fallo';
    fallo.hidden = nuevo !== 'fallo';
    if (nuevo === 'fallo') {
      textoFallo.textContent = navigator.onLine
        ? 'No se ha podido cargar la animación.'
        : 'Sin conexión: la animación se cargará cuando vuelva la red.';
    }
  }

  function cargar() {
    window.clearTimeout(espera);
    // Un marco nuevo en cada intento: cambiar el `src` del que ya está añadiría
    // una entrada al historial y el «atrás» no cerraría la ficha.
    marco?.remove();
    // Sin `loading: lazy`: el plazo de espera cuenta desde ahora, se vea o no el marco.
    marco = h('iframe', {
      src: urlVisor({ ...m, paso }),
      title: `${m.titulo}: animación de biokinema`,
      class: 'ficha-visor-marco',
      height: '640',
    });
    hueco.prepend(marco);
    poner('cargando');
    espera = window.setTimeout(() => poner('fallo'), ESPERA_MS);
    if (!navigator.onLine) poner('fallo');
  }

  const alMensaje = (e: MessageEvent) => {
    if (!marco || e.origin !== origen || e.source !== marco.contentWindow) return;
    const d = leerMensajeVisor(e.data, m.proceso);
    if (!d) return;
    // El paso también vale como respuesta: con el marco fuera de la pantalla (o
    // escondido tras un fallo) el navegador no deja que el visor mida su altura.
    if (estado !== 'listo') poner('listo');
    if (d.altura) marco.height = String(d.altura);
    if (d.paso) {
      paso = d.paso;
      enlace.href = urlProceso({ proceso: m.proceso, paso });
    }
  };
  const alVolverLaRed = () => {
    if (estado !== 'listo') cargar();
  };
  window.addEventListener('message', alMensaje);
  window.addEventListener('online', alVolverLaRed);
  reintentar.addEventListener('click', cargar);

  const raiz = h(
    'section',
    { class: 'ficha-animacion ficha-visor', 'data-ia-apartado': `Animación «${m.titulo}»` },
    h('div', { class: 'ficha-animacion-cabecera' }, h('h3', {}, m.titulo)),
    hueco,
    h('p', { class: 'ficha-visor-resumen' }, m.resumen),
    fallo,
    h('p', { class: 'ficha-aviso pequeno' }, h('span', {}, 'Animación de biokinema, con sus fuentes. ', enlace, '. Se abre en otra pestaña: tu caso sigue en esta.')),
  );
  cargar();
  return {
    raiz,
    detener() {
      window.removeEventListener('message', alMensaje);
      window.removeEventListener('online', alVolverLaRed);
      window.clearTimeout(espera);
    },
  };
}
