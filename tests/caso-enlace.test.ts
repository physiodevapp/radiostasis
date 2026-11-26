import { describe, expect, it } from 'vitest';
import { casoDelEnlace } from '../src/app/caso-enlace';
import { codificar, decodificar, type EstadoCompartido, type MandosEnlace } from '../src/app/enlace-caso';
import { tieneHoras } from '../src/motor/motor';
import type { Escala } from '../src/motor/tipos';
import { temaPorId } from '../src/temas/registro';

/**
 * Fase N6d: un enlace que reproduce exactamente un caso, sin pregunta del
 * profesor, enseña el «Qué mirar» de ese caso (como si se eligiera en el selector).
 */
function preparar(id: string) {
  const tema = temaPorId(id);
  const { modelo } = tema;
  const nodo = (x: string) => modelo.nodos.find((n) => n.id === x)!;
  const conHoras = tieneHoras(modelo) && !!tema.vista.textos.horas;
  const mandos: MandosEnlace = {
    causas: tema.mandos.causas,
    farmacos: tema.mandos.farmacos,
    ejercicio: [...tema.mandos.sesion, ...tema.mandos.entrenamiento, ...(tema.mandos.prueba ?? [])],
    sesion: tema.mandos.sesion,
    rango: (x) => nodo(x).rango,
    variantes: Object.fromEntries(modelo.nodos.filter((n) => n.variantes).map((n) => [n.id, n.variantes!.map((v) => v.id)])),
    escalas: (conHoras ? ['minutos', 'horas', 'dias', 'estable'] : ['minutos', 'dias', 'estable']) as Escala[],
  };
  const abrir = (hash: string) => {
    const e = decodificar(hash, mandos);
    if (!e) throw new Error(`enlace no válido: ${hash}`);
    return casoDelEnlace(modelo, e, conHoras)?.id;
  };
  return { modelo, mandos, conHoras, abrir };
}

describe('natremia', () => {
  const { abrir } = preparar('natremia');

  it('el ejemplo de Edu: hipertónico a 0,3 en «Horas» es el caso 17', () => {
    expect(abrir('#tema=natremia&c=adhAutonoma:1&f=salinoHipertonico:0.3&t=horas')).toBe(17);
  });

  it('la partida distingue el 16 (crónica) del 18 (aguda)', () => {
    expect(abrir('#c=adhAutonoma:1&f=salinoHipertonico:1&t=horas')).toBe(16);
    expect(abrir('#c=adhAutonoma:1&f=salinoHipertonico:1&t=horas&pa=aguda')).toBe(18);
  });

  it('un caso de tratamiento en otra escala que la suya no es exacto', () => {
    expect(abrir('#c=adhAutonoma:1&f=salinoHipertonico:0.3&t=dias')).toBeUndefined();
    expect(abrir('#c=adhAutonoma:1&f=restriccionHidrica:1&t=horas')).toBeUndefined(); // el 15 es de estado estable
    expect(abrir('#c=adhAutonoma:1&f=restriccionHidrica:1')).toBe(15);
  });

  it('N7c: los casos de ejercicio 37–48, en «Horas», se reconocen por su enlace; en otra escala, no', () => {
    const { modelo: m, mandos: md } = preparar('natremia');
    for (const c of m.casos.filter((x) => x.ejercicio)) {
      const e: EstadoCompartido = { causas: c.causas, farmacos: c.farmacos ?? {}, ejercicio: c.ejercicio!, momento: 'antes', escala: 'horas', variantes: {}, pregunta: '' };
      expect(abrir(`#tema=natremia&${codificar(e, md)}`), `caso ${c.id}`).toBe(c.id);
      expect(abrir(`#tema=natremia&${codificar({ ...e, escala: 'estable' }, md)}`), `caso ${c.id} en estado estable`).toBeUndefined();
    }
    expect(abrir('#tema=natremia&e=pruebaResistencia:0.6,bebidaPrueba:1&t=horas')).toBe(38);
  });

  it('con pregunta del profesor, o sin caso que coincida, sigue como enlace', () => {
    expect(abrir('#c=adhAutonoma:1&f=salinoHipertonico:0.3&t=horas&p=%C2%BFPor%20qu%C3%A9%3F')).toBeUndefined();
    expect(abrir('#c=adhAutonoma:1&f=salinoHipertonico:0.4&t=horas')).toBeUndefined();
  });
});

describe('hipertensión: solo cambian los enlaces que son exactamente un caso', () => {
  const { modelo, mandos, abrir } = preparar('hipertension');

  it('cada caso, en cualquier escala, se reconoce (el selector conserva la escala)', () => {
    for (const c of modelo.casos) {
      for (const escala of ['minutos', 'dias', 'estable'] as const) {
        const e: EstadoCompartido = { causas: c.causas, farmacos: c.farmacos ?? {}, ejercicio: c.ejercicio ?? {}, momento: c.momento ?? 'antes', escala, variantes: c.variantes ?? {}, pregunta: '' };
        expect(abrir(`#${codificar(e, mandos)}`), `caso ${c.id} en ${escala}`).toBe(c.id);
      }
    }
  });

  it('con pregunta, con otra dosis, otra variante u otro momento, no', () => {
    expect(abrir('#c=hiperaldo:1&p=Mira%20el%20potasio')).toBeUndefined();
    expect(abrir('#c=hiperaldo:0.9')).toBeUndefined();
    const unilateral = modelo.casos.find((c) => c.variantes?.estenosis === 'unilateral' && !c.farmacos)!;
    expect(abrir('#c=estenosis:1&v=estenosis:unilateral')).toBe(unilateral.id);
    expect(abrir('#c=estenosis:1')).not.toBe(unilateral.id);
    const sesion = modelo.casos.find((c) => c.momento === 'durante')!;
    const e: EstadoCompartido = { causas: sesion.causas, farmacos: sesion.farmacos ?? {}, ejercicio: sesion.ejercicio ?? {}, momento: 'despues', escala: 'estable', variantes: {}, pregunta: '' };
    expect(casoDelEnlace(modelo, e, false)?.id).not.toBe(sesion.id);
  });
});
