import { describe, expect, it } from 'vitest';
import { avisoCorreccionRapida, avisoHiponatremiaEjercicio, combinacionHipotetica, enTope } from '../src/motor/avisos';
import { flecha, simular } from '../src/motor/motor';
import { causasDeReto, corregirReto, entradasDelReto } from '../src/motor/reto';
import type { Reto } from '../src/motor/tipos';
import { natremia as modelo } from '../src/temas/natremia';
import { retos } from '../src/temas/natremia/retos';

// Fase N8: modo reto de la natremia (propuesta-n8.md, apartado 2; revisión de Fable, T1–T12).
const reglas = modelo.avisos!;
const tipo = (id: string) => modelo.nodos.find((n) => n.id === id)?.tipo;
const deReto = (r: Reto) => {
  const e = entradasDelReto(r);
  const entradas = { ...e.causas, ...e.farmacos, ...e.ejercicio };
  return { e, entradas, ...simular(modelo, entradas, e.escala, e.escala === 'horas' ? { partida: e.partida } : {}) };
};
const reto = (id: number) => retos.find((r) => r.id === id)!;

describe('retos de la natremia (fase N8)', () => {
  it('trece retos (T2: con la reserva R3), con números seguidos y su nivel', () => {
    expect(retos.map((r) => r.id)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]);
    expect(retos.map((r) => r.nivel)).toEqual(['una', 'una', 'una', 'una', 'una', 'una', 'dos', 'dos', 'farmaco', 'farmaco', 'farmaco', 'prueba', 'prueba']);
    for (const r of retos) {
      const respuesta = causasDeReto(r);
      expect(respuesta.length, `reto ${r.id}`).toBe(r.nivel === 'dos' ? 2 : 1);
      for (const id of Object.keys(r.causas)) expect(tipo(id), `reto ${r.id}: ${id}`).toBe('causa');
      for (const id of Object.keys(r.farmacos ?? {})) expect(tipo(id), `reto ${r.id}: ${id}`).toBe('farmaco');
      for (const id of Object.keys(r.ejercicio ?? {})) expect(tipo(id), `reto ${r.id}: ${id}`).toBe('ejercicio');
      expect(!!r.farmacos, `reto ${r.id}`).toBe(r.nivel === 'farmaco');
      // El día de la prueba: sin causas; lo oculto es la bebida.
      expect(!!r.ejercicio, `reto ${r.id}`).toBe(r.nivel === 'prueba');
      if (r.nivel === 'prueba') expect(r.ocultas).toEqual(['bebidaPrueba']);
      // Con tratamiento o ejercicio en «Horas», la partida es la de la interfaz (crónica en el día de la prueba).
      if (r.partida) expect(r.escala).toBe('horas');
      expect(r.pistas.length, `reto ${r.id}`).toBe(2);
      expect(r.delata.length, `reto ${r.id}`).toBeGreaterThanOrEqual(3);
      expect(Object.keys(r.claves).length, `reto ${r.id}`).toBe(4);
    }
  });

  it('escalas: el 6 en «Días»; el 10 y el 11 en «Horas» con partida crónica; el 12 y el 13, el día de la prueba', () => {
    expect(retos.filter((r) => r.escala).map((r) => [r.id, r.escala, r.partida ?? ''])).toEqual([
      [6, 'dias', ''], [10, 'horas', 'cronica'], [11, 'horas', 'cronica'], [12, 'horas', ''], [13, 'horas', ''],
    ]);
  });

  it('ninguno es una combinación hipotética', () => {
    for (const r of retos) expect(combinacionHipotetica(modelo, r.causas, reglas), `reto ${r.id}`).toEqual([]);
  });

  it('las claves se ven en el modelo, en la escala del reto, y ningún valor vigilado está en el tope', () => {
    for (const r of retos) {
      const { valores } = deReto(r);
      expect(enTope(valores, reglas), `reto ${r.id}`).toEqual([]);
      for (const [id, esperada] of Object.entries(r.claves)) expect(flecha(valores[id]), `reto ${r.id}: ${id} = ${valores[id].toFixed(2)}`).toBe(esperada);
    }
  });

  it('avisos: corrección rápida «riesgo» solo en el 11; hiponatremia del ejercicio solo en el 12', () => {
    for (const r of retos) {
      const { e, entradas, valores, base } = deReto(r);
      const rapida = avisoCorreccionRapida(reglas, valores, base, e.escala, e.partida)?.nivel;
      const ejercicio = !!avisoHiponatremiaEjercicio(reglas, entradas, valores, base, e.escala);
      expect(rapida, `reto ${r.id}`).toBe(r.id === 11 ? 'riesgo' : undefined);
      expect(ejercicio, `reto ${r.id}`).toBe(r.id === 12);
    }
  });

  it('regla de la edad: si el enunciado da 65 años o más, la edad va en la solución', () => {
    for (const r of retos) {
      const edad = Number(/(\d+) años/.exec(r.enunciado)?.[1] ?? 0);
      expect((r.causas.edad ?? 0) > 0, `reto ${r.id} (${edad} años)`).toBe(edad >= 65);
    }
  });

  describe('lo que cuentan los retos', () => {
    it('5 y 9: las mismas claves salvo la ADH (central frente a nefrogénica)', () => {
      const cinco = deReto(reto(5)).valores;
      const nueve = deReto(reto(9)).valores;
      for (const id of ['natremia', 'osmU', 'diuresis']) expect(flecha(cinco[id]), id).toBe(flecha(nueve[id]));
      expect(flecha(cinco.adh)).toBe('↓↓');
      expect(flecha(nueve.adh)).toBe('↑');
    });
    it('7: sin la dieta pobre en solutos la natremia deja de ser «↓↓» (son las dos causas juntas)', () => {
      expect(flecha(simular(modelo, { polidipsia: 0.6 }, 'estable').valores.natremia)).toBe('=');
    });
    it('8: sin la edad, la misma falta de agua da «↑» y no «↑↑»', () => {
      expect(flecha(simular(modelo, { accesoAgua: -0.3 }, 'estable').valores.natremia)).toBe('↑');
    });
    it('10: el suero no mejora la natremia; 11: el hipertónico sí, y la ADH sigue muy alta', () => {
      const diez = deReto(reto(10));
      expect(diez.valores.natremia).toBeLessThan(diez.base!.natremia + 0.03);
      const once = deReto(reto(11));
      expect(once.valores.natremia).toBeGreaterThan(once.base!.natremia + 0.4);
      expect(flecha(once.base!.natremia)).toBe('↓↓');
    });
    it('12 y 13: el mismo corredor confuso con problemas contrarios', () => {
      expect(flecha(deReto(reto(12)).valores.volCerebro)).toBe('↑');
      expect(flecha(deReto(reto(13)).valores.volCerebro)).toBe('↓');
      // T2: la polidipsia (la respuesta más tentadora del 12) no da la célula hinchada.
      const tentadora = simular(modelo, { polidipsia: 1, pruebaResistencia: 0.6 }, 'horas', { partida: 'cronica' }).valores;
      expect(flecha(tentadora.volCerebro)).not.toBe('↑');
    });
  });

  describe('corrección con los extremos de la rueda (T1) y la bebida oculta (T2)', () => {
    it('SIADH y diabetes insípida central son la misma rueda, pero no la misma respuesta', () => {
      expect(causasDeReto(reto(1))).toEqual(['adhAutonoma']);
      expect(causasDeReto(reto(5))).toEqual(['adhAutonoma:-']);
      expect(corregirReto(['adhAutonoma'], reto(5)).resultado).toBe('fallo');
      expect(corregirReto(['adhAutonoma:-'], reto(5)).resultado).toBe('acierto');
      expect(corregirReto(['adhAutonoma:-'], reto(1)).resultado).toBe('fallo');
    });
    it('acceso al agua (un solo extremo, el negativo) y la edad', () => {
      expect(causasDeReto(reto(8))).toEqual(['edad', 'accesoAgua:-']);
      expect(corregirReto(['accesoAgua:-'], reto(8))).toEqual({ resultado: 'parcial', aciertos: ['accesoAgua:-'], sobran: [], faltan: ['edad'] });
    });
    it('el día de la prueba la bebida cuenta como una causa más', () => {
      expect(causasDeReto(reto(12))).toEqual(['bebidaPrueba']);
      expect(causasDeReto(reto(13))).toEqual(['bebidaPrueba:-']);
      expect(corregirReto(['bebidaPrueba'], reto(12)).resultado).toBe('acierto');
      expect(corregirReto(['bebidaPrueba:-'], reto(12)).resultado).toBe('fallo');
      expect(corregirReto(['polidipsia'], reto(12))).toEqual({ resultado: 'fallo', aciertos: [], sobran: ['polidipsia'], faltan: ['bebidaPrueba'] });
      expect(corregirReto(['bebidaPrueba:-', 'accesoAgua:-'], reto(13)).resultado).toBe('parcial');
    });
  });
});
