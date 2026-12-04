import { describe, expect, it } from 'vitest';
import {
  avisoCetonas, avisoHipoglucemia, avisoNoEmpezar, combinacionHipotetica, enTope, interaccionesActivas, notaPrecaucionSesion, notaTardiaSesion,
} from '../src/motor/avisos';
import { flecha, simular } from '../src/motor/motor';
import { causasDeReto, corregirReto, entradasDelReto } from '../src/motor/reto';
import type { Estado, Reto } from '../src/motor/tipos';
import { glucemia as modelo } from '../src/temas/glucemia';
import { mapaGlucosaCetonas, nombreMapa } from '../src/temas/glucemia/mapa';
import { retos } from '../src/temas/glucemia/retos';
import { temaGlucemia as tema } from '../src/temas/glucemia/tema';

/**
 * Fase G8b: modo reto de la glucemia (propuesta-g8.md, apartado 2; revisión de
 * Fable 5.2, T1–T15). Las claves se calculan como al abrir el reto: su escala,
 * su momento y su partida (la del tema por defecto, la crónica). En «Antes» con
 * algo encima de la sesión, el paciente justo antes de empezar (`sinSesion`,
 * como `antesConEncima` de main.ts).
 */
const reglas = modelo.avisos!;
const PARTIDA = tema.vista.textos.horas?.porDefecto ?? 'cronica';
const encima = new Set(modelo.sesion?.encima ?? []);
const tipo = (id: string) => modelo.nodos.find((n) => n.id === id)?.tipo;
const reto = (id: number) => retos.find((r) => r.id === id)!;
/** Margen mínimo de J20: 0,015 en las claves; 0,03 en lo que decide un aviso. */
const MARGEN = 0.015;
const margen = (x: number) => Math.min(...[0.15, 0.5].map((u) => Math.abs(Math.abs(x) - u)));

function situacion(entradas: Estado, escala: Reto['escala'] = 'estable', momento: Reto['momento'] = 'antes', partida = PARTIDA) {
  const r = simular(modelo, entradas, escala!, { momento, ...(escala === 'horas' ? { partida } : {}) });
  const sesion = (entradas.sesionAerobica ?? 0) > 0;
  const d = sesion ? simular(modelo, entradas, 'estable', { momento: 'durante' }) : undefined;
  const conEncima = sesion && Object.keys(entradas).some((k) => encima.has(k) && entradas[k] !== 0);
  const valores = momento === 'antes' && escala === 'estable' && conEncima ? d!.sinSesion ?? d!.base ?? d!.valores : r.valores;
  const antes = d ? d.sinSesion ?? d.base ?? d.valores : valores;
  const reposo = d ? d.base ?? d.valores : valores;
  return { valores, base: r.base, antes, reposo, sesion };
}
const deReto = (r: Reto) => {
  const e = entradasDelReto(r, PARTIDA);
  const entradas = { ...e.causas, ...e.farmacos, ...e.ejercicio };
  return { e, entradas, ...situacion(entradas, e.escala, e.momento, e.partida) };
};
const avisosDe = (r: Reto) => {
  const { e, entradas, valores, antes, reposo, sesion } = deReto(r);
  return {
    hipo: avisoHipoglucemia(reglas, entradas, valores, e.momento)?.nivel,
    cetonas: avisoCetonas(reglas, entradas, valores)?.tipo,
    noEmpezar: sesion ? avisoNoEmpezar(reglas, entradas, antes, reposo)?.motivo : undefined,
    precaucion: sesion && !!notaPrecaucionSesion(reglas, entradas, e.momento, antes, reposo),
    tardia: sesion && !!notaTardiaSesion(reglas, entradas, e.momento, antes, reposo),
  };
};

describe('retos de la glucemia (G8b)', () => {
  it('trece retos (T4), con su nivel; la respuesta, de una a tres causas', () => {
    expect(tema.retos).toBe(retos);
    expect(retos.map((r) => r.id)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]);
    expect(retos.map((r) => r.nivel)).toEqual(['una', 'una', 'una', 'una', 'una', 'dos', 'dos', 'farmaco', 'farmaco', 'farmaco', 'ejercicio', 'ejercicio', 'ejercicio']);
    for (const r of retos) {
      const respuesta = causasDeReto(r);
      if (r.nivel === 'una') expect(respuesta.length, `reto ${r.id}`).toBe(1);
      if (r.nivel === 'dos') expect(respuesta.length, `reto ${r.id}`).toBeGreaterThanOrEqual(2);
      expect(respuesta.length, `reto ${r.id}`).toBeLessThanOrEqual(3);
      for (const id of Object.keys(r.causas)) expect(tipo(id), `reto ${r.id}: ${id}`).toBe('causa');
      for (const id of Object.keys(r.farmacos ?? {})) expect(tipo(id), `reto ${r.id}: ${id}`).toBe('farmaco');
      for (const id of Object.keys(r.ejercicio ?? {})) expect(tipo(id), `reto ${r.id}: ${id}`).toBe('ejercicio');
      expect(!!r.ejercicio, `reto ${r.id}`).toBe(r.nivel === 'ejercicio');
      expect(r.ocultas, `reto ${r.id}`).toBeUndefined();
      // En «Horas», el reto declara su partida.
      expect(!!r.partida, `reto ${r.id}`).toBe(r.escala === 'horas');
      expect(r.pistas.length, `reto ${r.id}`).toBe(2);
      expect(r.delata.length, `reto ${r.id}`).toBeGreaterThanOrEqual(3);
      expect(Object.keys(r.claves).length, `reto ${r.id}`).toBe(4);
    }
  });

  it('escalas, partidas y momentos: el 5 en «Minutos»; 1, 3, 7 y 8 en «Días»; el 9 (crónica) y el 10 (aguda) en «Horas»; 11 «Antes», 12 «Durante», 13 «Al terminar»', () => {
    expect(retos.filter((r) => r.escala).map((r) => [r.id, r.escala, r.partida ?? ''])).toEqual([
      [1, 'dias', ''], [3, 'dias', ''], [5, 'minutos', ''], [7, 'dias', ''], [8, 'dias', ''], [9, 'horas', 'cronica'], [10, 'horas', 'aguda'],
    ]);
    expect(retos.filter((r) => r.momento).map((r) => [r.id, r.momento])).toEqual([[12, 'durante'], [13, 'despues']]);
    expect(entradasDelReto(reto(11), PARTIDA).momento).toBe('antes');
  });

  it('las pestañas: «Tratamientos» si y solo si toma algo; «Ejercicio» si y solo si hace la sesión', () => {
    for (const r of retos) {
      expect(r.enunciado.includes('«Tratamientos»'), `reto ${r.id}`).toBe(!!r.farmacos);
      expect(r.enunciado.includes('«Ejercicio»'), `reto ${r.id}`).toBe(!!r.ejercicio);
    }
  });

  it('T2: el tipo de diabetes dicho va en la solución (tipo 1: déficit; tipo 2: resistencia y déficit); Y1: la regla sale solo en esos retos, con el texto de su tipo', () => {
    for (const r of retos) {
      const respuesta = causasDeReto(r);
      if (/tipo 1/.test(r.enunciado)) expect(respuesta, `reto ${r.id}`).toContain('deficitInsulina');
      if (/tipo 2/.test(r.enunciado)) expect(respuesta, `reto ${r.id}`).toEqual(expect.arrayContaining(['resistenciaInsulina', 'deficitInsulina']));
    }
    expect(retos.filter((r) => /tipo [12]/.test(r.enunciado)).map((r) => r.id)).toEqual([7, 8, 11, 12]);
    const regla = tema.vista.textos.reglaReto!;
    expect(retos.filter((r) => regla(r.enunciado)).map((r) => r.id)).toEqual([7, 8, 11, 12]);
    for (const id of [7, 8, 12]) expect(regla(reto(id).enunciado), `reto ${id}`).toBe('El enunciado dice «diabetes tipo 2»: marca también sus dos causas, resistencia a la insulina y déficit de insulina.');
    expect(regla(reto(11).enunciado)).toBe('El enunciado dice «diabetes tipo 1»: marca también su causa, déficit de insulina.');
    // Los nombres de las causas, como en las placas de «Respuesta».
    const nombre = (id: string) => modelo.nodos.find((n) => n.id === id)!.nombre.toLowerCase().replace(/ \(.*\)$/, '');
    for (const id of ['resistenciaInsulina', 'deficitInsulina']) expect(regla(reto(8).enunciado)).toContain(nombre(id));
  });

  it('Y4: las pistas de los retos con corticoides o estrés nombran el medidor «cortisol», no la actividad glucocorticoide', () => {
    for (const id of [4, 5, 7, 11]) expect(reto(id).pistas.join(' '), `reto ${id}`).toMatch(/la adrenalina y el cortisol/);
    for (const r of retos) for (const p of r.pistas) expect(p, `reto ${r.id}`).not.toMatch(/actividad glucocorticoide/);
  });

  it('la comida dicha va en la solución (el 13); la que falta no (el 9: marcarla da «A medias», P4)', () => {
    expect(causasDeReto(reto(13))).toContain('comida');
    expect(corregirReto(['deficitInsulina', 'comida'], reto(9))).toEqual({ resultado: 'parcial', aciertos: ['deficitInsulina'], sobran: ['comida'], faltan: [] });
    expect(corregirReto(['resistenciaInsulina'], reto(6))).toEqual({ resultado: 'parcial', aciertos: ['resistenciaInsulina'], sobran: [], faltan: ['deficitInsulina'] });
  });

  it('«Lo que lo delataba» no cita números de caso ni valores del modelo', () => {
    for (const r of retos) for (const d of [...r.delata, ...r.pistas]) {
      expect(d, `reto ${r.id}`).not.toMatch(/caso \d/);
      expect(d, `reto ${r.id}`).not.toMatch(/[−-]?\d,\d\d/);
    }
  });

  it('T5: «muy» solo con flecha doble en la clave que nombra; con corticoides, «actividad glucocorticoide», no «cortisol muy alto»', () => {
    const NOMBRE: Record<string, string> = {
      glucosa: 'glucemia', cetonas: 'cetonas', bicarbonato: 'bicarbonato', insulina: 'insulina', 'péptido C': 'peptidoC',
      'actividad glucocorticoide': 'glucocorticoide', adrenalina: 'simpatico', glucógeno: 'glucogeno', creatinina: 'creatinina',
    };
    for (const r of retos) {
      const { valores, base } = deReto(r);
      for (const d of r.delata) {
        // «Al llegar»: la partida de «Horas».
        const estado = /^Al llegar/.test(d) ? base! : valores;
        for (const [nombre, id] of Object.entries(NOMBRE)) {
          // «sin la glucosa muy alta» niega: no cuenta.
          const muy = new RegExp(`(?<!sin la )${nombre} (?:es |está |sale )?muy (alt|baj)`, 'i').test(d);
          if (muy) expect(flecha(estado[id]), `reto ${r.id}: «${nombre} muy…»`).toMatch(/↑↑|↓↓/);
        }
      }
      if ((r.causas.corticoides ?? 0) > 0) for (const d of r.delata) expect(d, `reto ${r.id}`).not.toMatch(/[Cc]ortisol muy alto/);
    }
  });

  it('T5: los datos que no salen del modelo ni de las fichas llevan su frase (`fuentes`)', () => {
    expect(Object.fromEntries(retos.filter((r) => r.fuentes).map((r) => [r.id, r.fuentes!.map((f) => f.pmid)]))).toEqual({
      4: ['41621661'], 5: ['19465235', '40252625'], 8: ['33244632', '42352947'], 9: ['12766131', '22699295', '23992543', '23992543', '23992543', '23992543'], 10: ['21255074', '2509198', '33706189'], 12: ['25722307'], 13: ['31161377'],
    });
  });

  it('ninguno es una combinación hipotética', () => {
    for (const r of retos) expect(combinacionHipotetica(modelo, r.causas, reglas), `reto ${r.id}`).toEqual([]);
  });

  it('las claves se ven en el modelo como se abre el reto, con margen; ningún valor vigilado en el tope (tampoco en la partida, el reposo ni el «antes»)', () => {
    for (const r of retos) {
      const { valores, base, antes, reposo } = deReto(r);
      expect(enTope(valores, reglas), `reto ${r.id}`).toEqual([]);
      if (base) expect(enTope(base, reglas), `reto ${r.id} (partida o reposo)`).toEqual([]);
      expect(enTope(antes, reglas), `reto ${r.id} (antes)`).toEqual([]);
      expect(enTope(reposo, reglas), `reto ${r.id} (reposo)`).toEqual([]);
      for (const [id, esperada] of Object.entries(r.claves)) {
        expect(flecha(valores[id]), `reto ${r.id}: ${id} = ${valores[id].toFixed(3)}`).toBe(esperada);
        expect(margen(valores[id]), `reto ${r.id}: margen de ${id}`).toBeGreaterThanOrEqual(MARGEN);
      }
    }
  });

  it('el mapa de cada reto (tabla 2.2 de la propuesta)', () => {
    const MAPA: Record<number, string> = {
      1: 'Cetoacidosis', 2: 'Hiperglucemia sin cetosis', 3: 'Cetosis con glucosa normal', 4: 'Hiperglucemia sin cetosis', 5: 'Hiperglucemia sin cetosis',
      6: 'Hiperglucemia sin cetosis', 7: 'Hiperglucemia sin cetosis', 8: 'Cetoacidosis con la glucosa poco alta', 9: 'Hipoglucemia',
      10: 'Glucosa normal, sin cetosis', 11: 'Hiperglucemia con cetosis', 12: 'Hipoglucemia', 13: 'Hipoglucemia',
    };
    for (const r of retos) {
      const v = deReto(r).valores;
      expect(nombreMapa(mapaGlucosaCetonas({ glucemia: v.glucemia, cetonas: v.cetonas, bicarbonato: v.bicarbonato })), `reto ${r.id}`).toBe(MAPA[r.id]);
    }
  });

  it('avisos: cetoacidosis en el 1, la euglucémica en el 8, hipoglucemia importante en el 9, «no empezar» solo en el 11, hipoglucemia en la sesión en el 12 y el 13, precaución en el 12 y la tardía en el 13', () => {
    const esperado: Record<number, Partial<ReturnType<typeof avisosDe>>> = {
      1: { cetonas: 'cetoacidosis' }, 8: { cetonas: 'euglucemica' }, 9: { hipo: 'importante' },
      11: { noEmpezar: 'cetonasGlucosaAlta' }, 12: { hipo: 'hipoglucemia', precaucion: true }, 13: { hipo: 'hipoglucemia', tardia: true },
    };
    for (const r of retos) {
      const a = avisosDe(r);
      const e = esperado[r.id] ?? {};
      expect(a.hipo, `reto ${r.id}: hipoglucemia`).toBe(e.hipo);
      expect(a.cetonas, `reto ${r.id}: cetonas`).toBe(e.cetonas);
      expect(a.noEmpezar, `reto ${r.id}: no empezar`).toBe(e.noEmpezar);
      expect(!!a.precaucion, `reto ${r.id}: precaución`).toBe(!!e.precaucion);
      expect(!!a.tardia, `reto ${r.id}: tardía`).toBe(!!e.tardia);
    }
  });

  it('interacciones al corregir: la I6 en el 8 (iSGLT2 sin comer) y la I2 en el 12 (sulfonilurea y riñón); ninguna más', () => {
    for (const r of retos) {
      const { e, entradas } = deReto(r);
      const ids = interaccionesActivas(entradas, reglas, e.momento, reglas.interacciones, {}, e.escala).map((i) => i.id);
      expect(ids, `reto ${r.id}`).toEqual(r.id === 8 ? ['isglt2-ayuno'] : r.id === 12 ? ['sulfonilurea-rinon'] : []);
    }
  });

  describe('lo que cuentan los retos (T15)', () => {
    it('2 frente a 6 (T7): péptido C «↑» frente a «=»; la HbA1c del 2 por debajo de 0,30 (sin diabetes) y la del 6 por encima', () => {
      const dos = deReto(reto(2)).valores, seis = deReto(reto(6)).valores;
      expect(flecha(dos.peptidoC)).toBe('↑');
      expect(flecha(seis.peptidoC)).toBe('=');
      expect(dos.hba1c).toBeLessThan(0.3 - MARGEN);
      expect(seis.hba1c).toBeGreaterThan(0.3 + MARGEN);
    });
    it('3 frente a 1: cetonas con el bicarbonato normal frente a bajo', () => {
      expect(flecha(deReto(reto(3)).valores.bicarbonato)).toBe('=');
      expect(flecha(deReto(reto(1)).valores.bicarbonato)).toBe('↓↓');
    });
    it('4 frente a 7: los corticoides solos suben la glucosa «↑»; con la tipo 2, «↑↑»', () => {
      expect(flecha(deReto(reto(4)).valores.glucemia)).toBe('↑');
      expect(flecha(deReto(reto(7)).valores.glucemia)).toBe('↑↑');
    });
    it('8 (T9): sin el iSGLT2 y sin el ayuno no es cetoacidosis; el bicarbonato llega a −0,3 (≈ 18 mEq/L); el péptido C, «↓↓»', () => {
      const ocho = deReto(reto(8)).valores;
      expect(ocho.bicarbonato).toBeLessThanOrEqual(-0.3 + 1e-9);
      expect(ocho.bicarbonato).toBeGreaterThan(-0.33);
      expect(flecha(ocho.peptidoC)).toBe('↓↓');
      for (const quitar of ['isglt2', 'ayuno']) {
        const e = { ...deReto(reto(8)).entradas, [quitar]: 0 };
        const v = simular(modelo, e, 'dias').valores;
        expect(mapaGlucosaCetonas({ glucemia: v.glucemia, cetonas: v.cetonas, bicarbonato: v.bicarbonato }).cetoacidosis, `sin ${quitar}`).toBe(false);
      }
    });
    it('9 (T10): con la comida entera no es hipoglucemia; el glucagón queda en «=» y en el sano con la misma rápida sube', () => {
      const { entradas, valores } = deReto(reto(9));
      expect(flecha(valores.glucagon)).toBe('=');
      const conComida = simular(modelo, { ...entradas, comida: 1 }, 'horas', { partida: 'cronica' }).valores;
      expect(conComida.glucemia).toBeGreaterThan(-0.15 + 0.03);
      const sano = simular(modelo, { insulinaRapida: reto(9).farmacos!.insulinaRapida }, 'horas', { partida: 'cronica' }).valores;
      expect(flecha(sano.glucagon)).toBe('↑');
      // La adrenalina que sube (el texto), con margen.
      expect(valores.simpatico).toBeGreaterThan(0.15 + 0.03);
    });
    it('10 (T11 e Y10): bajan las cetonas y la glucosa desde la partida, y el potasio baja al menos 0,3 (el texto dice «baja», no «está bajo»)', () => {
      const { valores, base, entradas } = deReto(reto(10));
      expect(flecha(base!.cetonas)).toBe('↑↑');
      expect(flecha(base!.glucemia)).toBe('↑↑');
      // «Bicarbonato muy bajo» al llegar (Y10).
      expect(flecha(base!.bicarbonato)).toBe('↓↓');
      expect(flecha(base!.potasio)).toBe('↑');
      expect(base!.potasio - valores.potasio).toBeGreaterThanOrEqual(0.3);
      // Y10: la pista manda a «Días», donde las mismas ruedas dan el paciente al llegar.
      const dias = simular(modelo, entradas, 'dias').valores;
      expect(flecha(dias.cetonas)).toBe('↑↑');
      expect(flecha(dias.glucemia)).toBe('↑↑');
      expect(flecha(dias.bicarbonato)).toBe('↓↓');
    });
    it('6 (Y6): sin sed, sin más orina y sin glucosa en la orina (el enunciado ya no los cuenta)', () => {
      const v = deReto(reto(6)).valores;
      for (const id of ['sed', 'diuresis', 'glucosuria']) expect(flecha(v[id]), id).toBe('=');
    });
    it('8 (Y8): sin el iSGLT2 la glucosa sale al menos 0,1 más alta y sin cetoacidosis', () => {
      const { entradas, valores } = deReto(reto(8));
      const sin = simular(modelo, { ...entradas, isglt2: 0 }, 'dias').valores;
      expect(sin.glucemia - valores.glucemia).toBeGreaterThanOrEqual(0.1);
      expect(mapaGlucosaCetonas({ glucemia: sin.glucemia, cetonas: sin.cetonas, bicarbonato: sin.bicarbonato }).cetoacidosis).toBe(false);
    });
    it('12 (Y12): la HbA1c de reposo sale «=»', () => {
      expect(flecha(deReto(reto(12)).reposo.hba1c)).toBe('=');
    });
    it('11: «Durante» la glucosa no baja (sube) y el aviso sigue; sin la infección no hay aviso', () => {
      const e = deReto(reto(11)).entradas;
      const antes = deReto(reto(11)).valores.glucemia;
      expect(simular(modelo, e, 'estable', { momento: 'durante' }).valores.glucemia).toBeGreaterThanOrEqual(antes);
      const sin = situacion({ ...e, estresAgudo: 0 }, 'estable', 'antes');
      expect(avisoNoEmpezar(reglas, { ...e, estresAgudo: 0 }, sin.antes, sin.reposo)).toBeUndefined();
    });
    it('11 (T12): la HbA1c sale alta en estado estable (el límite que dice el texto); sin la infección, normal', () => {
      const e = deReto(reto(11)).entradas;
      expect(flecha(deReto(reto(11)).reposo.hba1c)).toBe('↑');
      expect(flecha(simular(modelo, { ...e, estresAgudo: 0 }, 'estable').valores.hba1c)).toBe('=');
    });
    it('12: sin el riñón no hay hipoglucemia «Durante»', () => {
      const e = { ...deReto(reto(12)).entradas, caidaFiltracion: 0 };
      expect(simular(modelo, e, 'estable', { momento: 'durante' }).valores.glucemia).toBeGreaterThan(-0.15 + 0.03);
    });
    it('13 (T14): con la mitad del bolo, al terminar, no hay hipoglucemia; «Antes» lejos de «no empezar»', () => {
      const e = deReto(reto(13)).entradas;
      const mitad = { ...e, insulinaRapida: e.insulinaRapida / 2 };
      expect(simular(modelo, mitad, 'estable', { momento: 'despues' }).valores.glucemia).toBeGreaterThan(-0.15 + 0.03);
      const antes = situacion(e, 'estable', 'antes').valores.glucemia;
      expect(antes).toBeGreaterThan(-0.15 + 0.03);
      expect(antes).toBeLessThan(0);
      // Y13: en «Antes», por debajo de lo recomendado para empezar, con la nota de precaución.
      const s = situacion(e, 'estable', 'antes');
      expect(s.antes.glucemia).toBeLessThan(0.15);
      expect(notaPrecaucionSesion(reglas, e, 'antes', s.antes, s.reposo)).toBeTruthy();
    });
    it('los retos 9 y 13 ya no comparten las cuatro claves (T4)', () => {
      expect(reto(9).claves).not.toEqual(reto(13).claves);
    });
  });
});
