import type { Modelo } from '../motor/tipos';
import type { TextosTema, VistaCentralTema, VistaTema } from '../temas/tema';
import { crearIndicadorPerfil } from './corazon/perfil';
import { crearVistaCorazon } from './corazon/vista';
import { crearIndicadorMapa } from './glucemia/mapa';
import { crearVistaGlucemia } from './glucemia/vista';
import { crearDialNatremia, crearIndicadorPresion } from './indicadores';
import { crearVistaNatremia } from './natremia/vista';
import { crearVasos, type Capa } from './vasos';
import type { IndicadorPrincipal, VistaCentral } from './vista-central';

/**
 * Dibujos centrales e indicadores principales (fase N5). El tema dice cuál usa
 * (`vista.central` y `vista.indicador`); la página no conoce ningún tema.
 */
export interface OpcionesVista {
  modelo: Modelo;
  /** Cada latido de los vasos (sonido del pulso). */
  alLatir?: () => void;
  /** «Cómo leerla» en la hoja del móvil. */
  alLeer?: () => boolean;
  capas?: Capa[];
  alCapas?: () => void;
  textos: TextosTema;
}

export function crearVistaCentral(central: VistaCentralTema, op: OpcionesVista): VistaCentral {
  switch (central.tipo) {
    case 'vasos':
      return crearVasos(op.alLatir, op.alLeer, op.capas, op.alCapas);
    case 'agua-sodio':
      return crearVistaNatremia({
        modelo: op.modelo,
        bebida: central,
        alLeer: op.alLeer,
        comoLeer: op.textos.comoLeer ?? '',
        nota: op.textos.notaVista ?? { titular: '', texto: '' },
      });
    case 'corazon':
      return crearVistaCorazon({
        alLeer: op.alLeer,
        comoLeer: op.textos.comoLeer ?? '',
        nota: op.textos.notaVista ?? { titular: '', texto: '' },
      });
    case 'glucemia':
      return crearVistaGlucemia({
        alLeer: op.alLeer,
        comoLeer: op.textos.comoLeer ?? '',
        nota: op.textos.notaVista ?? { titular: '', texto: '' },
        notasEscala: central.notasEscala,
        notasSesion: central.notasSesion,
        leyenda: central.leyenda,
        leyendaReto: central.leyendaReto,
      });
  }
}

export function crearIndicador(tipo: VistaTema['indicador'], alAbrir: (id: string) => void): IndicadorPrincipal {
  if (tipo === 'mapa') return crearIndicadorMapa(alAbrir);
  return tipo === 'natremia' ? crearDialNatremia(alAbrir) : tipo === 'perfil' ? crearIndicadorPerfil(alAbrir) : crearIndicadorPresion(alAbrir);
}
