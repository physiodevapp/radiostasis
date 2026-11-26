import { describe, expect, it } from 'vitest';
import { SODIO_SUDOR } from '../src/fisiologia/ejercicio-agua';
import { relacionDe } from '../src/fisiologia';
import { frases } from '../src/fisiologia/bibliografia';
import { PESO_AGUA_NATREMIA } from '../src/fisiologia/tratamientos';
import { avisoCorreccionRapida, avisoHiponatremiaEjercicio } from '../src/motor/avisos';
import { encimaDeHoras, factorModula, flecha, relacionActiva, simular } from '../src/motor/motor';
import type { Escala, Modelo, Partida, RelacionModula, RelacionSuma } from '../src/motor/tipos';
import { hipertension } from '../src/temas/hipertension';
import { natremia, sinEjercicio } from '../src/temas/natremia';
import { temaNatremia } from '../src/temas/natremia/tema';
import { casosEjercicio } from '../src/temas/natremia/casos-ejercicio';

/**
 * Fase N7b: ejercicio de la natremia (docs/natremia/revision-n7-fable.md,
 * S1–S24, aprobadas por Edu el 26 nov 2026). Las flechas de los casos 37–48 se
 * comprueban en tests/natremia.test.ts con las de los demás casos; aquí, los
 * datos, el motor, la invariancia, las «dos llaves», las comparaciones de la
 * tabla y el aviso de hiponatremia del ejercicio.
 */
const EJERCICIO = ['pruebaResistencia', 'bebidaPrueba', 'calor'];
const NUEVAS = [251, 252, 253, 254, 255, 256, 257, 258, 259, 260];
const rel = (n: number) => natremia.relaciones.find((r) => r.n === n)!;
const suma = (n: number) => rel(n) as RelacionSuma;
const modula = (n: number) => rel(n) as RelacionModula;
const caso = (id: number) => casosEjercicio.find((c) => c.id === id)!;
const entradas = (id: number) => ({ ...caso(id).causas, ...caso(id).farmacos, ...caso(id).ejercicio });
const deCaso = (id: number, m: Modelo = natremia) => simular(m, entradas(id), 'horas', { partida: 'cronica' });
const MARATON_DE_MAS = { pruebaResistencia: 0.6, bebidaPrueba: 1 };

describe('ejercicio: datos (S1, S5–S13)', () => {
  it('3 ruedas de ejercicio nuevas (E6–E8; S1: no reutiliza la sesión aeróbica) y el mecanismo «sudor»', () => {
    const e = natremia.nodos.filter((n) => n.tipo === 'ejercicio');
    expect(e.map((n) => [n.id, n.codigo, n.rango])).toEqual([
      ['pruebaResistencia', 'E6', [0, 1]],
      ['bebidaPrueba', 'E7', [-1, 1]],
      ['calor', 'E8', [0, 1]],
    ]);
    const sudor = natremia.nodos.find((n) => n.id === 'sudor')!;
    expect([sudor.tipo, sudor.calculo, sudor.codigo]).toEqual(['mecanismo', 'suma', 'M16']);
    expect(natremia.nodos.some((n) => n.id === 'sesionAerobica')).toBe(false);
  });

  it('las relaciones 251–260, con PubMed y su frase de un artículo que citan', () => {
    for (const n of NUEVAS) {
      const r = rel(n);
      expect(r.fuente, `relación ${n}`).toBe('PubMed');
      expect(frases[n]?.length ?? 0, `relación ${n}`).toBeGreaterThan(0);
      for (const f of frases[n]) expect(r.pmid, `relación ${n}`).toContain(f.pmid);
    }
  });

  it('tipos, signos y destinos de la revisión', () => {
    const sumas: [number, string, string, '+' | '-'][] = [
      [251, 'bebidaPrueba', 'agua', '+'], [253, 'pruebaResistencia', 'sudor', '+'], [254, 'calor', 'sudor', '+'],
      [255, 'sudor', 'agua', '-'], [256, 'sudor', 'sodio', '-'], [257, 'pruebaResistencia', 'adh', '+'], [258, 'pruebaResistencia', 'perfRenal', '-'],
    ];
    for (const [n, o, d, s] of sumas) expect([rel(n).tipo, rel(n).origen, rel(n).destino, suma(n).signo], `relación ${n}`).toEqual(['suma', o, d, s]);
    const modulas: [number, string, number[], '+' | '-'][] = [[252, 'bebidaPrueba', [13], '+'], [259, 'pruebaResistencia', [251], '+'], [260, 'restriccionHidrica', [251], '-']];
    for (const [n, o, ns, s] of modulas) expect([rel(n).tipo, rel(n).origen, modula(n).relaciones, modula(n).signo], `relación ${n}`).toEqual(['modula', o, ns, s]);
  });

  it('S6: la 251 actúa también por debajo de 0; S5: la 252 solo por debajo de 0', () => {
    expect(suma(251).intensidadNegativa).toBeGreaterThan(0);
    expect(modula(252).soloNegativo).toBe(true);
    for (const n of [259, 260]) expect(modula(n).soloNegativo, `relación ${n}`).toBeUndefined();
  });

  it('S10: 256 = 255 × 1,21 × 0,27 (el sudor lleva el 27 % del sodio de una pérdida igual al plasma)', () => {
    expect(SODIO_SUDOR).toBe(0.27);
    expect(suma(208).intensidad).toBe(PESO_AGUA_NATREMIA);
    expect(suma(256).intensidad).toBeCloseTo(suma(255).intensidad * suma(208).intensidad * SODIO_SUDOR, 12);
  });

  it('S7 y 2.3: la 257 y la 258 empiezan con la misma carga de la prueba (umbral)', () => {
    expect(suma(257).umbral).toBe(0.3);
    expect(suma(258).umbral).toBe(suma(257).umbral);
  });

  it('S9: la 259 es un supuesto validado por Edu, y lo dice', () => {
    expect(relacionDe(259).explicacion).toMatch(/^Supuesto validado por Edu/);
  });

  it('S4: las sumas de ejercicio solo actúan en «horas»', () => {
    for (const n of NUEVAS.filter((x) => rel(x).tipo === 'suma')) {
      for (const e of ['minutos', 'dias', 'estable'] as const) expect(relacionActiva(rel(n), e), `${n} en ${e}`).toBe(false);
      expect(relacionActiva(rel(n), 'horas'), `${n} en horas`).toBe(true);
    }
  });

  it('la hipertensión no importa nada del ejercicio de la natremia', () => {
    for (const n of NUEVAS) expect(hipertension.relaciones.some((r) => r.n === n), `relación ${n}`).toBe(false);
    for (const id of [...EJERCICIO, 'sudor']) expect(hipertension.nodos.some((n) => n.id === id), id).toBe(false);
  });
});

describe('ejercicio: motor (S4 y S5)', () => {
  it('`soloNegativo`: el origen solo cuenta por debajo de 0', () => {
    const r = modula(252);
    expect(factorModula(r, 0.8)).toBe(1);
    expect(factorModula(r, 0)).toBe(1);
    expect(factorModula(r, -0.4)).toBeCloseTo(0.6, 12);
    expect(factorModula(r, -1)).toBe(0);
    // Sin la marca, como siempre: máx(0, 1 ± k × origen).
    expect(factorModula(modula(260), 0.5)).toBeCloseTo(0.5, 12);
    expect(factorModula(modula(259), 0.5)).toBeCloseTo(1 + 0.5 * modula(259).intensidad!, 12);
  });

  it('«Horas» pone encima el ejercicio y los tratamientos; la partida no los lleva', () => {
    expect([...encimaDeHoras(natremia)].filter((id) => EJERCICIO.includes(id)).sort()).toEqual([...EJERCICIO].sort());
    const r = deCaso(38);
    const sana = simular(natremia, {}, 'estable').valores;
    for (const id of Object.keys(sana)) expect(r.base![id], id).toBeCloseTo(sana[id], 12);
    // El mayor que corre parte de su estado habitual, sin la prueba.
    const mayor = deCaso(42);
    const habitual = simular(natremia, { edad: 1 }, 'estable').valores;
    for (const id of Object.keys(habitual)) expect(mayor.base![id], id).toBeCloseTo(habitual[id], 12);
  });

  it('las ruedas de ejercicio solo actúan en «horas»: en las demás escalas no cambian nada', () => {
    const todo = { pruebaResistencia: 1, bebidaPrueba: -1, calor: 1 };
    for (const causas of [{}, { adhAutonoma: 1 }, { accesoAgua: -1 }] as Record<string, number>[])
      for (const e of ['minutos', 'dias', 'estable'] as const) {
        const sin = simular(natremia, causas, e).valores;
        const con = simular(natremia, { ...causas, ...todo }, e).valores;
        for (const id of Object.keys(sin)) if (!EJERCICIO.includes(id)) expect(con[id], `${JSON.stringify(causas)} ${e} ${id}`).toBe(sin[id]);
      }
  });

  it('la bebida de más no toca la sed: la 252 solo corta lo que se bebe por sed con la rueda por debajo de 0', () => {
    const r = deCaso(38).valores;
    // Con la bebida en +1, la sed baja (sobra agua), pero la 13 sigue entera: el factor vale 1.
    expect(factorModula(modula(252), r.bebidaPrueba)).toBe(1);
  });
});

describe('ejercicio: invariancia (S20)', () => {
  it('con las ruedas de ejercicio a 0, los casos 1–36 dan exactamente lo mismo con y sin las relaciones 251–260', () => {
    const sin = sinEjercicio(natremia);
    expect(sin.relaciones.some((r) => NUEVAS.includes(r.n))).toBe(false);
    for (const c of natremia.casos.filter((x) => x.id <= 36)) {
      const e = { ...c.causas, ...c.farmacos };
      const situaciones: [Escala, Partida | undefined][] = [['minutos', undefined], ['dias', undefined], ['estable', undefined], ['horas', 'cronica'], ['horas', 'aguda']];
      for (const [escala, partida] of situaciones) {
        const a = simular(natremia, e, escala, { partida }).valores;
        const b = simular(sin, e, escala, { partida }).valores;
        for (const id of Object.keys(b)) expect(a[id], `caso ${c.id} ${escala} ${partida ?? ''} ${id}`).toBe(b[id]);
      }
    }
  }, 30000);

  it('N7c: la interfaz usa el modelo completo, con las ruedas de la prueba en su pestaña y el sudor entre los mecanismos', () => {
    expect(temaNatremia.modelo).toBe(natremia);
    expect(temaNatremia.mandos.prueba).toEqual(EJERCICIO);
    expect([...temaNatremia.mandos.sesion, ...temaNatremia.mandos.entrenamiento]).toEqual([]);
    expect(temaNatremia.vista.gruposMecanismos.flatMap((g) => g.nodos)).toContain('sudor');
    expect(temaNatremia.vista.textos.prueba).toBeDefined();
    // La bebida del dibujo cuenta también lo que se bebe el día de la prueba (251).
    if (temaNatremia.vista.central.tipo === 'agua-sodio') expect(temaNatremia.vista.central.bebida).toContain(251);
  });

  it('N7c: niveles de las ruedas con nombre; «de más» empieza donde la maratón en fresco da el aviso (K, apartado 4)', () => {
    const niveles = (id: string) => natremia.nodos.find((n) => n.id === id)!.niveles!.map(([, t]) => t);
    expect(niveles('pruebaResistencia')).toEqual(['sin prueba', 'corta', 'media maratón', 'maratón', 'ultra']);
    expect(niveles('bebidaPrueba')).toEqual(['nada', 'poco', 'según la sed', 'algo de más', 'de más']);
    expect(niveles('calor')).toEqual(['fresco', 'templado', 'calor', 'calor húmedo']);
    expect(natremia.nodos.find((n) => n.id === 'bebidaPrueba')!.nombre).toBe('Bebida el día de la prueba');
    const reglas = natremia.avisos!;
    const aviso = (b: number) => {
      const e = { pruebaResistencia: 0.6, bebidaPrueba: b };
      const r = simular(natremia, e, 'horas');
      return !!avisoHiponatremiaEjercicio(reglas, e, r.valores, r.base, 'horas');
    };
    expect([aviso(0.45), aviso(0.5)]).toEqual([false, true]);
  });
});

describe('las dos llaves (S7 y S20, PMID 16344476)', () => {
  it('sin beber de más no hay hiponatremia: la maratón en fresco según la sed (caso 37) deja la natremia y la célula en «=»', () => {
    const v = deCaso(37).valores;
    expect([flecha(v.natremia), flecha(v.volCerebro)]).toEqual(['=', '=']);
  });

  it('sin la ADH del esfuerzo tampoco: el caso 38 sin la relación 257 deja la natremia en «=»', () => {
    const sin257: Modelo = { ...natremia, relaciones: natremia.relaciones.filter((r) => r.n !== 257) };
    expect(flecha(simular(sin257, MARATON_DE_MAS, 'horas').valores.natremia)).toBe('=');
    expect(flecha(deCaso(38).valores.natremia)).toBe('↓');
  });

  // K8 (docs/natremia/revision-n7b-fable.md): margen de la llave y reparto entre las dos.
  const sin257: Modelo = { ...natremia, relaciones: natremia.relaciones.filter((r) => r.n !== 257) };
  const natremia38Sin257 = () => simular(sin257, MARATON_DE_MAS, 'horas').valores.natremia;

  it('K8.1: la llave de la ADH con margen: el caso 38 sin la 257 queda por encima de −0,12', () => {
    expect(natremia38Sin257()).toBeGreaterThan(-0.12);
  });

  it('K8.2: el reparto: la 257 aporta al menos 0,10 de natremia al caso 38 (la 259 no hace sola la hiponatremia)', () => {
    expect(natremia38Sin257() - deCaso(38).valores.natremia).toBeGreaterThanOrEqual(0.1);
  });
});

describe('la 258 se nota (K6 y K8.3)', () => {
  // K6: el umbral 0,3 de la 258, validado por Edu el 26 nov 2026. Con él, la
  // maratón en fresco no mueve la creatinina (caso 37), pero la ultra sí.
  const ULTRA = { pruebaResistencia: 1 };
  it('ultra en fresco según la sed: creatinina «↑»; sin la 258, «=»', () => {
    expect(flecha(simular(natremia, ULTRA, 'horas').valores.creatinina)).toBe('↑');
    const sin258: Modelo = { ...natremia, relaciones: natremia.relaciones.filter((r) => r.n !== 258) };
    expect(flecha(simular(sin258, ULTRA, 'horas').valores.creatinina)).toBe('=');
  });
});

describe('medio paso de integración (K9 y K8.4)', () => {
  it('con medio paso, ninguna celda comprobada de los casos 37–48 cambia de flecha', () => {
    const p = natremia.parametros;
    const medio: Modelo = { ...natremia, parametros: { ...p, paso: p.paso / 2, maxIteraciones: p.maxIteraciones * 2 } };
    for (const c of casosEjercicio)
      for (const e of c.esperado) {
        const a = simular(natremia, entradas(c.id), e.escala, { partida: e.partida }).valores;
        const b = simular(medio, entradas(c.id), e.escala, { partida: e.partida }).valores;
        for (const id of Object.keys(e.valores)) expect(flecha(b[id]), `caso ${c.id} ${id}: ${a[id].toFixed(3)} → ${b[id].toFixed(3)}`).toBe(flecha(a[id]));
      }
  }, 30000);
});

describe('comparaciones de la tabla de ejercicio', () => {
  const v = (id: number) => deCaso(id).valores;

  it('38 frente a 39: el mismo hábito de bebida (K2: con la prueba suma más agua); con la prueba, menos orina y menos diluida', () => {
    expect(v(38).diuresis).toBeLessThan(v(39).diuresis);
    expect(v(38).osmU).toBeGreaterThan(v(39).osmU);
    expect(v(38).natremia).toBeLessThan(v(39).natremia);
    // La ADH no está frenada con la prueba, y sí en reposo (inadecuadamente normal).
    expect(v(38).adh).toBeGreaterThan(v(39).adh);
  });

  it('46, 37 y 38: nada, según la sed y de más ordenan el agua y la natremia', () => {
    expect(v(46).agua).toBeLessThan(v(37).agua);
    expect(v(37).agua).toBeLessThan(v(38).agua);
    expect(v(46).natremia).toBeGreaterThan(v(37).natremia);
    expect(v(37).natremia).toBeGreaterThan(v(38).natremia);
  });

  it('40, 41 y 42: sin beber sube más que bebiendo según la sed, y el mayor nota menos la sed (233)', () => {
    expect(v(41).natremia).toBeLessThan(v(40).natremia);
    expect(v(42).natremia).toBeGreaterThan(v(41).natremia + 0.03);
    expect(v(42).sed).toBeLessThan(v(41).sed);
  });

  it('44: el salino 0,9 % no corrige la hiponatremia del ejercicio (como en el SIADH, caso 19)', () => {
    expect(v(44).natremia).toBeLessThan(v(38).natremia + 0.05);
  });

  it('45 y 48: el hipertónico a dosis baja y la restricción hídrica sí la mejoran', () => {
    expect(v(45).natremia).toBeGreaterThan(v(38).natremia);
    expect(v(48).natremia).toBeGreaterThan(v(38).natremia);
  });

  it('47: la ultra bebiendo de más no baja menos que la maratón (S9)', () => {
    expect(v(47).natremia).toBeLessThanOrEqual(v(38).natremia);
  });
});

describe('ejercicio: casos (S18–S22)', () => {
  it('los casos 37–48, en «horas» con partida crónica, con sus ruedas de ejercicio', () => {
    expect(casosEjercicio.map((c) => c.id)).toEqual([37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48]);
    for (const c of casosEjercicio) {
      expect(Object.keys(c.ejercicio ?? {}).length, `caso ${c.id}`).toBeGreaterThan(0);
      for (const e of c.esperado) expect([e.escala, e.partida], `caso ${c.id}`).toEqual(['horas', 'cronica']);
    }
  });

  it('todos convergen', () => {
    for (const c of casosEjercicio) expect(deCaso(c.id).convergido, `caso ${c.id}`).toBe(true);
  });

  it('sin glucosa, la natremia y la osmolaridad tienen la misma flecha también con ejercicio', () => {
    for (const c of casosEjercicio) {
      const r = deCaso(c.id).valores;
      expect(flecha(r.osmP), `caso ${c.id}: natremia ${r.natremia.toFixed(2)}, osmolaridad ${r.osmP.toFixed(2)}`).toBe(flecha(r.natremia));
    }
  });
});

describe('aviso de hiponatremia del ejercicio (S15–S17)', () => {
  const reglas = natremia.avisos!;
  const aviso = (e: Record<string, number>, escala: Escala = 'horas', partida?: Partida) => {
    const r = simular(natremia, e, escala, { partida });
    return !!avisoHiponatremiaEjercicio(reglas, e, r.valores, r.base, escala);
  };

  for (const c of casosEjercicio)
    for (const e of c.esperado.filter((x) => x.avisoEjercicio !== undefined))
      it(`caso ${c.id}: ${e.avisoEjercicio ? 'sale' : 'no sale'}`, () => {
        expect(aviso(entradas(c.id))).toBe(e.avisoEjercicio);
      });

  for (const c of casosEjercicio)
    for (const e of c.esperado.filter((x) => x.aviso))
      it(`caso ${c.id}: aviso de corrección rápida ${e.aviso}`, () => {
        const r = deCaso(c.id);
        expect(avisoCorreccionRapida(reglas, r.valores, r.base, 'horas', 'cronica')?.nivel ?? 'no').toBe(e.aviso);
      });

  it('solo en «horas» y con la prueba por encima de 0', () => {
    expect(aviso(MARATON_DE_MAS, 'estable')).toBe(false);
    expect(aviso({ bebidaPrueba: 1 })).toBe(false);
  });

  // D3 de la revisión de la N7c (docs/natremia/revision-n7c-fable.md), aprobada por Edu el 26 nov 2026.
  it('D3: exige además beber por encima de «según la sed»: prueba corta y desmopresina plena dan «↓» sin aviso', () => {
    const e = { pruebaResistencia: 0.2, desmopresina: 1 };
    const r = simular(natremia, e, 'horas');
    expect(['↓', '↓↓']).toContain(flecha(r.valores.natremia));
    expect(flecha(r.base!.natremia)).toBe('=');
    expect(aviso(e)).toBe(false);
    // Sin la condición de la bebida, sí saldría (era el fallo).
    const sinBebida = { ...reglas, hiponatremiaEjercicio: { ...reglas.hiponatremiaEjercicio!, bebida: undefined } };
    expect(!!avisoHiponatremiaEjercicio(sinBebida, e, r.valores, r.base, 'horas')).toBe(true);
  });

  it('D3: la condición de la bebida no cambia el aviso de ningún caso de la natremia', () => {
    const sinBebida = { ...reglas, hiponatremiaEjercicio: { ...reglas.hiponatremiaEjercicio!, bebida: undefined } };
    for (const c of natremia.casos)
      for (const partida of ['aguda', 'cronica'] as Partida[]) {
        const e = { ...c.causas, ...c.farmacos, ...c.ejercicio };
        const r = simular(natremia, e, 'horas', { partida });
        expect(!!avisoHiponatremiaEjercicio(reglas, e, r.valores, r.base, 'horas'), `caso ${c.id} (${partida})`)
          .toBe(!!avisoHiponatremiaEjercicio(sinBebida, e, r.valores, r.base, 'horas'));
      }
  }, 30000);

  it('S16: exige la natremia de partida «=» (un SIADH que hace una prueba no lo da: el aviso es el de la N6)', () => {
    const e = { adhAutonoma: 1, pruebaResistencia: 0.3 };
    const r = simular(natremia, e, 'horas');
    expect(flecha(r.valores.natremia)).not.toBe('=');
    expect(flecha(r.base!.natremia)).not.toBe('=');
    expect(aviso(e)).toBe(false);
  });

  it('un nivel (S15), con el texto del apartado 4 y sus fuentes', () => {
    const a = reglas.hiponatremiaEjercicio!;
    expect(a.texto).toContain('solo un análisis la confirma');
    expect(a.texto).toContain('salino al 3 % en bolos');
    expect(a.texto).not.toMatch(/nunca/i);
    expect(a.fuentes.map((f) => f.pmid).sort()).toEqual(['16180947', '16180947', '17465635', '17465635', '29365179', '32097926', '32097926', '32097926', '32097926']);
  });
});
