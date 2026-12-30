/**
 * Animaciones que ya viven en biokinema (physiodevapp/biokinema): la ficha las
 * enseña con su modo visor en lugar del SVG propio de `animaciones.ts`.
 * Sin DOM, para poder probarlo en los tests.
 *
 * Contrato del visor: docs/visor.md de biokinema. Lo molecular se explica allí
 * (con sus fuentes) y aquí solo se incrusta; no se duplica.
 */

export const BIOKINEMA = 'https://biokinema.edu-gamboa-rodriguez.workers.dev/';

export interface Migrada {
  /** Id del proceso en biokinema. */
  proceso: string;
  /** Paso con el que se abre (desde 1). */
  paso: number;
  titulo: string;
  /** Texto que se lee sin conexión y que recibe la IA si se pregunta por la ficha. */
  resumen: string;
}

export const migradas: Record<string, Migrada> = {
  adh: {
    proceso: 'adh-acuaporina-2',
    paso: 1,
    titulo: 'En la célula del túbulo colector',
    resumen:
      'La ADH llega por la sangre y se une a su receptor V2. Dentro de la célula se forma AMPc, que activa la PKA; las vesículas con acuaporina 2 se funden con la membrana del lado de la orina y el agua pasa de la orina a la sangre: la orina se concentra.',
  },
  aldosterona: {
    proceso: 'aldosterona-enac',
    paso: 1,
    titulo: 'En la célula principal del túbulo colector',
    resumen:
      'La aldosterona entra en la célula y se une a su receptor; juntos van al núcleo. La célula fabrica más canales de sodio (ENaC) y más bombas de sodio y potasio. El sodio entra desde la orina y la bomba lo saca a la sangre; el potasio que mete la bomba sale a la orina.',
  },
  renina: {
    proceso: 'renina-yuxtaglomerular',
    paso: 1,
    titulo: 'En el aparato yuxtaglomerular',
    resumen:
      'Las células granulares de la arteriola aferente guardan renina en gránulos. La sueltan a la sangre cuando baja la presión en la aferente, cuando llega poco NaCl a la mácula densa y cuando el simpático estimula sus receptores β1. En la sangre, la renina corta el angiotensinógeno en angiotensina I, que la ECA convierte en angiotensina II.',
  },
  regaliz: {
    proceso: 'regaliz-11bhsd2',
    paso: 1,
    titulo: 'En la célula principal del túbulo colector',
    resumen:
      'El cortisol y la aldosterona se unen igual de bien al receptor mineralocorticoide. En el riñón, la enzima 11β-HSD2 convierte el cortisol en cortisona, que no lo activa. El ácido glicirrícico del regaliz bloquea la enzima: el cortisol ocupa el receptor y actúa como la aldosterona, con más sodio retenido y más potasio perdido.',
  },
  placa: {
    proceso: 'placa-ateroma',
    paso: 1,
    titulo: 'En la pared de la arteria grande',
    resumen:
      'El tabaco, la hipertensión, la diabetes y el LDL alto dañan el endotelio. El LDL entra en la íntima y se oxida; los monocitos se pegan, entran y se hacen macrófagos, que captan el LDL oxidado y se convierten en células espumosas. El músculo liso de la media sube y forma con colágeno una capa fibrosa sobre la placa.',
  },
  osmolitos: {
    proceso: 'osmolitos-cerebro',
    paso: 2,
    titulo: 'En una célula del cerebro',
    resumen:
      'Si baja el sodio de la sangre, entra agua en las células del cerebro por la acuaporina 4 y se hinchan dentro del cráneo. En horas sueltan potasio y cloruro, y en unos dos días osmolitos como la taurina y el mioinositol: sale agua y recuperan casi su tamaño. Recuperar los osmolitos tarda días, por eso corregir deprisa las encoge.',
  },
};

/**
 * Animaciones que se quedan aquí (no son celulares) pero tienen su base celular
 * en un proceso de biokinema: la ficha añade un enlace a él debajo de la animación.
 */
export interface BaseCelular {
  /** Id del proceso en biokinema. */
  proceso: string;
  /** Paso con el que se abre (desde 1). */
  paso: number;
  /** Texto del enlace. */
  texto: string;
}

export const basesCelulares: Record<string, BaseCelular> = {
  frankStarling: {
    proceso: 'contraccion-sarcomero',
    paso: 6,
    texto: 'La base celular: el sarcómero estirado aprovecha mejor el mismo calcio. Verlo en biokinema ↗',
  },
};

/** Dirección del visor (Radiostasis tiene siempre el tema oscuro). */
export function urlVisor(m: Migrada): string {
  return `${BIOKINEMA}?visor&tema=oscuro#${m.proceso}/${m.paso}`;
}

/** Dirección del proceso completo, con su clínica, su test y sus fuentes. */
export function urlProceso(m: { proceso: string; paso: number }): string {
  return `${BIOKINEMA}#${m.proceso}/${m.paso}`;
}

/** Lo que interesa de un mensaje del visor: su altura (px) o el paso en el que está (desde 1). */
export interface MensajeVisor {
  altura?: number;
  paso?: number;
}

/**
 * Lee un mensaje `biokinema:altura` o `biokinema:paso` (docs/visor.md de biokinema).
 * Devuelve null si no es ninguno de los dos o no trae datos válidos. El origen
 * lo comprueba quien lo recibe.
 */
export function leerMensajeVisor(datos: unknown, proceso: string): MensajeVisor | null {
  if (typeof datos !== 'object' || datos === null) return null;
  const d = datos as Record<string, unknown>;
  if (d.tipo === 'biokinema:altura') {
    return typeof d.altura === 'number' && Number.isFinite(d.altura) && d.altura > 0 ? { altura: Math.ceil(d.altura) } : null;
  }
  if (d.tipo === 'biokinema:paso') {
    return d.proceso === proceso && Number.isInteger(d.paso) && (d.paso as number) >= 1 ? { paso: d.paso as number } : null;
  }
  return null;
}
