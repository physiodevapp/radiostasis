import { describe, expect, it } from 'vitest';
import { avisoPotasioAlto, avisoPresionNoSube, avisoSesionNoIndicada, combinacionHipotetica, enTope, interaccionesActivas } from '../src/motor/avisos';
import { flecha, simular } from '../src/motor/motor';
import { causasDeReto, corregirReto, entradasDelReto } from '../src/motor/reto';
import type { Reto } from '../src/motor/tipos';
import { insuficienciaCardiaca as modelo } from '../src/temas/insuficiencia-cardiaca';
import { perfilHemodinamico } from '../src/temas/insuficiencia-cardiaca/perfil';
import { retos } from '../src/temas/insuficiencia-cardiaca/retos';
import { temaInsuficienciaCardiaca as tema } from '../src/temas/insuficiencia-cardiaca/tema';

/**
 * Fase IC8b: modo reto de la insuficiencia cardíaca (propuesta-ic8.md,
 * apartado 2; revisión de Fable 5.2, T1–T13). Las claves se calculan como al
 * abrir el reto: su escala, su momento y su partida, con la del tema por
 * defecto (la aguda).
 */
const reglas = modelo.avisos!;
const PARTIDA = tema.vista.textos.horas!.porDefecto!;
const PILARES = { arni: 1, betabloqueante: 1, espironolactona: 1, isglt2: 1 };
const tipo = (id: string) => modelo.nodos.find((n) => n.id === id)?.tipo;
const deReto = (r: Reto) => {
  const e = entradasDelReto(r, PARTIDA);
  const entradas = { ...e.causas, ...e.farmacos, ...e.ejercicio };
  return { e, entradas, ...simular(modelo, entradas, e.escala, { momento: e.momento, ...(e.escala === 'horas' ? { partida: e.partida } : {}) }) };
};
const reto = (id: number) => retos.find((r) => r.id === id)!;

describe('retos de la insuficiencia cardíaca (IC8b)', () => {
  it('trece retos (T2: la estenosis aórtica en el sitio del 5), con su nivel', () => {
    expect(tema.retos).toBe(retos);
    expect(retos.map((r) => r.id)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]);
    expect(retos.map((r) => r.nivel)).toEqual(['una', 'una', 'una', 'dos', 'una', 'dos', 'farmaco', 'farmaco', 'farmaco', 'farmaco', 'dos', 'ejercicio', 'ejercicio']);
    expect(reto(5).causas).toEqual({ estenosisAortica: 1 });
    for (const r of retos) {
      const respuesta = causasDeReto(r);
      // P4 A: el nivel «dos» es «más de una» (el 11 tiene tres).
      if (r.nivel === 'una' || r.nivel === 'ejercicio') expect(respuesta.length, `reto ${r.id}`).toBe(1);
      if (r.nivel === 'dos') expect(respuesta.length, `reto ${r.id}`).toBeGreaterThanOrEqual(2);
      for (const id of Object.keys(r.causas)) expect(tipo(id), `reto ${r.id}: ${id}`).toBe('causa');
      for (const id of Object.keys(r.farmacos ?? {})) expect(tipo(id), `reto ${r.id}: ${id}`).toBe('farmaco');
      for (const id of Object.keys(r.ejercicio ?? {})) expect(tipo(id), `reto ${r.id}: ${id}`).toBe('ejercicio');
      expect(!!r.ejercicio, `reto ${r.id}`).toBe(r.nivel === 'ejercicio');
      expect(r.ocultas, `reto ${r.id}`).toBeUndefined();
      // P2: en «Horas», el reto declara su partida.
      expect(!!r.partida, `reto ${r.id}`).toBe(r.escala === 'horas');
      expect(r.pistas.length, `reto ${r.id}`).toBe(2);
      expect(r.delata.length, `reto ${r.id}`).toBeGreaterThanOrEqual(3);
      expect(Object.keys(r.claves).length, `reto ${r.id}`).toBe(4);
    }
  });

  it('escalas, partidas y momentos: el 1 en «Minutos», el 7 en «Días», el 10 (aguda) y el 11 (crónica) en «Horas», el 12 «Durante»', () => {
    expect(retos.filter((r) => r.escala).map((r) => [r.id, r.escala, r.partida ?? ''])).toEqual([
      [1, 'minutos', ''], [7, 'dias', ''], [10, 'horas', 'aguda'], [11, 'horas', 'cronica'],
    ]);
    expect(retos.filter((r) => r.momento).map((r) => [r.id, r.momento])).toEqual([[12, 'durante']]);
    expect(entradasDelReto(reto(12), PARTIDA).momento).toBe('durante');
  });

  it('T13: hay tratamientos si y solo si el enunciado los nombra (la pestaña); el 7 la nombra vacía', () => {
    for (const r of retos) {
      const nombra = r.enunciado.includes('«Tratamientos»');
      expect(nombra, `reto ${r.id}`).toBe(!!r.farmacos || r.id === 7);
    }
    expect(reto(7).farmacos).toBeUndefined();
  });

  it('T3 (Y11 de la IC8c: también el 9): el tipo de insuficiencia no se nombra en los retos 6, 7, 8, 9, 11, 12 y 13', () => {
    for (const id of [6, 7, 8, 9, 11, 12, 13]) expect(reto(id).enunciado, `reto ${id}`).not.toMatch(/FE (reducida|conservada|muy reducida)/);
  });

  it('Y2 de la IC8c: el enunciado del reto 5 no nombra la válvula; sus datos sin ficha llevan frase (`fuentes`)', () => {
    expect(reto(5).enunciado).not.toMatch(/válvula/i);
    expect(reto(5).fuentes?.map((f) => f.pmid)).toEqual(['24104373', '15710758', '40002354', '24524744']);
    for (const r of retos) if (r.id !== 5) expect(r.fuentes, `reto ${r.id}`).toBeUndefined();
  });

  it('T4: «Lo que lo delataba» no cita números de caso ni valores del modelo', () => {
    for (const r of retos) for (const d of [...r.delata, ...r.pistas]) {
      expect(d, `reto ${r.id}`).not.toMatch(/caso \d/);
      expect(d, `reto ${r.id}`).not.toMatch(/[−-]?\d,\d\d/);
    }
  });

  it('regla de la edad: si el enunciado da 65 años o más, la edad va en la solución', () => {
    for (const r of retos) {
      const edad = Number(/(\d+) años/.exec(r.enunciado)?.[1] ?? 0);
      expect((r.causas.edad ?? 0) > 0, `reto ${r.id} (${edad} años)`).toBe(edad >= 65);
    }
  });

  it('ninguno es una combinación hipotética', () => {
    for (const r of retos) expect(combinacionHipotetica(modelo, r.causas, reglas), `reto ${r.id}`).toEqual([]);
  });

  it('las claves se ven en el modelo como se abre el reto, y ningún valor vigilado está en el tope (tampoco en la partida ni en el reposo)', () => {
    for (const r of retos) {
      const { valores, base } = deReto(r);
      expect(enTope(valores, reglas), `reto ${r.id}`).toEqual([]);
      if (base) expect(enTope(base, reglas), `reto ${r.id} (partida o reposo)`).toEqual([]);
      for (const [id, esperada] of Object.entries(r.claves)) expect(flecha(valores[id]), `reto ${r.id}: ${id} = ${valores[id].toFixed(2)}`).toBe(esperada);
    }
  });

  it('T13: el perfil de cada reto (el del 4 no se fija: el gasto está a 0,04 del corte)', () => {
    const PERFIL: Record<number, string> = {
      1: 'humedo-frio', 2: 'humedo-caliente', 3: 'seco-caliente', 5: 'humedo-caliente', 6: 'humedo-caliente', 7: 'humedo-frio',
      8: 'seco-frio', 9: 'humedo-caliente', 10: 'humedo-frio', 11: 'humedo-frio', 12: 'humedo-frio', 13: 'humedo-caliente',
    };
    for (const r of retos) if (PERFIL[r.id]) expect(perfilHemodinamico(deReto(r).valores).perfil, `reto ${r.id}`).toBe(PERFIL[r.id]);
  });

  it('avisos: potasio alto solo en el 9; «la presión no sube» solo en el 12; «sesión no indicada» en ninguno; ninguna interacción', () => {
    for (const r of retos) {
      const { e, entradas, valores, base } = deReto(r);
      expect(!!avisoPotasioAlto(reglas, entradas, valores), `reto ${r.id}`).toBe(r.id === 9);
      expect(!!avisoPresionNoSube(reglas, entradas, e.momento, valores, base), `reto ${r.id}`).toBe(r.id === 12);
      expect(avisoSesionNoIndicada(reglas, entradas, e.momento, valores, base), `reto ${r.id}`).toBeUndefined();
      expect(interaccionesActivas(entradas, reglas, e.momento, reglas.interacciones, {}, e.escala).map((i) => i.id), `reto ${r.id}`).toEqual(r.id === 12 ? ['asa-tiazida'] : []);
    }
  });

  describe('lo que cuentan los retos', () => {
    it('6 y 7: el sodio urinario y la renina, de signo contrario', () => {
      const seis = deReto(reto(6)).valores;
      const siete = deReto(reto(7)).valores;
      expect(Math.sign(seis.sodioU)).toBe(-Math.sign(siete.sodioU));
      expect(Math.sign(seis.renina)).toBe(-Math.sign(siete.renina));
      // T5: el margen del sodio urinario del 6 (0,06) lo vigila este test.
      expect(seis.sodioU).toBeGreaterThan(0.5);
    });
    it('7 (T7): con la sal baja añadida, las mismas flechas (por eso el enunciado no habla de sal); marcar «sal alta» da «A medias»', () => {
      const conSalBaja = simular(modelo, { danoMiocardio: 0.6, sal: -0.5 }, 'dias').valores;
      const siete = deReto(reto(7)).valores;
      for (const id of ['sodioU', 'renina']) expect(flecha(conSalBaja[id]), id).toBe(flecha(siete[id]));
      expect(corregirReto(['danoMiocardio', 'sal'], reto(7))).toEqual({ resultado: 'parcial', aciertos: ['danoMiocardio'], sobran: ['sal'], faltan: [] });
    });
    it('3 frente a 9: NT-proBNP «↑» con el riñón solo y «↑↑» con el corazón', () => {
      expect(flecha(deReto(reto(3)).valores.ntprobnp)).toBe('↑');
      expect(flecha(deReto(reto(9)).valores.ntprobnp)).toBe('↑↑');
    });
    it('4 y 5: poscarga alta con la tensión alta frente a poscarga muy alta con la tensión normal', () => {
      const cuatro = deReto(reto(4)).valores;
      const cinco = deReto(reto(5)).valores;
      expect(flecha(cuatro.pam)).toBe('↑');
      expect(flecha(cinco.pam)).toBe('=');
      expect(cinco.poscarga).toBeGreaterThan(cuatro.poscarga);
    });
    it('8 (T8): sin el asa, el gasto mejora y no falta volumen', () => {
      const sin = simular(modelo, { danoMiocardio: 0.6, ...PILARES }, 'estable').valores;
      const ocho = deReto(reto(8)).valores;
      expect(sin.gc).toBeGreaterThan(ocho.gc);
      expect(flecha(sin.vec)).toBe('=');
    });
    it('9: con el riñón sano, el potasio se queda en «↑»', () => {
      expect(flecha(simular(modelo, { danoMiocardio: 0.4, ieca: 1, espironolactona: 1 }, 'estable').valores.potasio)).toBe('↑');
    });
    it('10 (T9): la presión de llenado baja desde la partida y sigue en «↑», con margen', () => {
      const { valores, base } = deReto(reto(10));
      expect(flecha(base!.presionLlenado)).toBe('↑↑');
      expect(valores.presionLlenado).toBeLessThan(base!.presionLlenado - 0.2);
      expect(valores.presionLlenado).toBeGreaterThan(0.25);
    });
    it('11: la fibrilación que empieza sube la presión de llenado desde la partida', () => {
      const { valores, base } = deReto(reto(11));
      expect(valores.presionLlenado).toBeGreaterThan(base!.presionLlenado + 0.1);
    });
    it('12 (T13, T11): el aviso sin topes, y con los pilares no sale (es lo que hace único al paciente)', () => {
      const e = { danoMiocardio: 1, diureticoAsa: 1, tiazida: 1, sesionAerobica: 0.5 };
      const r = simular(modelo, e, 'estable', { momento: 'durante' });
      expect(avisoPresionNoSube(reglas, e, 'durante', r.valores, r.base)).toBeTruthy();
      // Con los pilares y el asa (borrador, 2.1): la sistólica sube 0,16 y no hay aviso.
      const con = { danoMiocardio: 1, ...PILARES, diureticoAsa: 1, sesionAerobica: 0.5 };
      const rc = simular(modelo, con, 'estable', { momento: 'durante' });
      expect(avisoPresionNoSube(reglas, con, 'durante', rc.valores, rc.base)).toBeUndefined();
      // En reposo: gasto «↓↓» y sistólica baja (lo dice el punto nuevo de T11).
      expect(flecha(r.base!.gc)).toBe('↓↓');
      expect(r.base!.pas).toBeLessThan(-0.15);
    });
    it('13 (T12): la FEVI como sin entrenar (±0,05), la capacidad sube y la presión de llenado sigue en «↑»', () => {
      const sin = simular(modelo, { danoMiocardio: 0.4 }, 'estable').valores;
      const trece = deReto(reto(13)).valores;
      expect(Math.abs(trece.fevi - sin.fevi)).toBeLessThan(0.05);
      expect(trece.capacidad).toBeGreaterThan(sin.capacidad + 0.3);
      expect(flecha(sin.presionLlenado)).toBe('↑');
    });
  });
});
