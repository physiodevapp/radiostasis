import { describe, expect, it } from 'vitest';
import { simular } from '../src/motor/motor';
import type { Escala, RelacionSuma } from '../src/motor/tipos';
import { aporteBebida, calcularDibujo, conductoSudor, ingesta, neutralizarBebida, nivel, POROS_SUDOR, rotulosBebida, SUDOR_SIN_FLECHA, valorBebida } from '../src/app/natremia/calculo';
import { entradasDelReto, ocultasSinCorregir } from '../src/motor/reto';
import { retos } from '../src/temas/natremia/retos';
import { flecha } from '../src/motor/motor';
// Fase N7c: la interfaz usa el modelo completo (con tratamientos y ejercicio).
import { natremia } from '../src/temas/natremia';
import { temaNatremia } from '../src/temas/natremia/tema';

/**
 * Vista de la natremia (fase N5): la tabla «valor del modelo → propiedad
 * visual» de docs/natremia/vista-n4.md, con sus dos correcciones.
 */
const vista = temaNatremia.vista;
const central = vista.central;
if (central.tipo !== 'agua-sodio') throw new Error('La natremia usa la vista de agua y sodio');
const caso = (id: number) => natremia.casos.find((c) => c.id === id)!;
const dibujo = (causas: Record<string, number>, escala: Escala) =>
  calcularDibujo(natremia, central, simular(natremia, causas, escala).valores, causas, escala);

describe('bebida (corrección 1): sale de los aportes del modelo al agua corporal', () => {
  it('las relaciones de la bebida son las entradas positivas del agua corporal (13, 201, 67 y la 251 de la prueba), sin los sueros (por vena, N6c)', () => {
    const tratamiento = new Set(natremia.nodos.filter((n) => n.tipo === 'farmaco').map((n) => n.id));
    const entradas = natremia.relaciones.filter((r): r is RelacionSuma => r.tipo === 'suma' && r.destino === 'agua' && r.signo === '+' && !tratamiento.has(r.origen)).map((r) => r.n);
    expect([...central.bebida].sort()).toEqual(entradas.sort());
    expect(central.bebida).toEqual([13, 201, 67, 251]);
  });

  it('el aporte es el que el motor mete en el agua: la sed modulada por el acceso, la polidipsia y la falta de acceso', () => {
    const r = (n: number) => natremia.relaciones.find((x) => x.n === n) as RelacionSuma;
    const v = simular(natremia, { polidipsia: 0.4, accesoAgua: -0.3, edad: 0.5 }, 'estable').valores;
    const mod121 = natremia.relaciones.find((x) => x.n === 121)!;
    const k121 = mod121.tipo === 'modula' ? (mod121.signo === '-' ? -1 : 1) * (mod121.intensidad ?? 1) : 0;
    const esperado =
      r(13).intensidad * v.sed * (1 + v.accesoAgua) + r(201).intensidad * v.polidipsia + r(67).intensidad * v.accesoAgua * (1 + k121 * v.edad);
    expect(aporteBebida(natremia, v, central)).toBeCloseTo(esperado, 12);
  });

  it('normal: ingesta media; sin acceso al agua: «sin agua»; con polidipsia o sed alta: más de lo normal', () => {
    expect(ingesta(natremia, simular(natremia, {}, 'estable').valores, central)).toBeCloseTo(0.5, 9);
    expect(dibujo(caso(10).causas, 'dias').sinAgua).toBe(true);
    expect(dibujo({ adhAutonoma: -1, accesoAgua: -1 }, 'dias').sinAgua).toBe(true);
    expect(dibujo(caso(4).causas, 'estable').ingesta).toBeGreaterThan(0.6);
    expect(dibujo(caso(2).causas, 'estable').ingesta).toBeGreaterThan(0.6);
    // SIADH: la sed está frenada y se bebe menos.
    expect(dibujo(caso(1).causas, 'estable').ingesta).toBeLessThan(0.5);
  });
});

describe('rótulos de la bebida en el móvil (N5d): la flecha de «Bebida» es lo que se bebe; la sed va aparte', () => {
  const rotulos = (id: number, escala: Escala) => {
    const causas = caso(id).causas;
    const valores = simular(natremia, causas, escala).valores;
    const d = calcularDibujo(natremia, central, valores, causas, escala);
    return rotulosBebida(d.ingesta, d.sinAgua, valores.sed);
  };
  it('caso 4 (polidipsia), estable: bebida ↑ y sed ↓', () => {
    expect(rotulos(4, 'estable')).toEqual({ bebida: 'Bebida ↑', sed: 'sed ↓' });
  });
  it('caso 10 (falta de agua), en días: sin agua, sin flecha de bebida, y sed ↑↑', () => {
    expect(rotulos(10, 'dias')).toEqual({ bebida: 'Bebida · sin agua', sed: 'sed ↑↑' });
  });
  it('caso 4 en minutos: bebida ↑', () => {
    expect(rotulos(4, 'minutos').bebida).toBe('Bebida ↑');
  });
});

describe('lo que el dibujo tiene que distinguir (encargo de la N4)', () => {
  it('SIADH frente a insuficiencia cardíaca: edema solo en la insuficiencia, con el plasma bajo su línea', () => {
    const siadh = dibujo(caso(1).causas, 'estable');
    const ic = dibujo(caso(7).causas, 'estable');
    expect(siadh.edema).toBe(0);
    expect(ic.edema).toBeGreaterThan(0.5);
    expect(ic.lvP).toBeGreaterThan(nivel(0)); // y mayor: el líquido queda por debajo
    expect(ic.lvI).toBeLessThan(nivel(0));
  });

  it('sin edema en la sal, los vómitos, el SIADH y la falta de agua', () => {
    for (const [id, escala] of [[12, 'estable'], [6, 'estable'], [1, 'dias'], [10, 'dias']] as const) expect(dibujo(caso(id).causas, escala).edema, `caso ${id}`).toBe(0);
  });

  it('Q5 de la revisión de la N6c: sin rótulo «edema» con un suero puesto en «horas»; con la insuficiencia cardíaca, sí', () => {
    for (const id of [16, 19, 31, 32]) {
      const c = caso(id);
      const entradas = { ...c.causas, ...c.farmacos };
      const d = dibujo(entradas, 'horas');
      expect(d.edema, `caso ${id}`).toBeGreaterThan(0.05); // el intersticio se sigue dibujando lleno
      expect(d.rotuloEdema, `caso ${id}`).toBe(false);
      expect(d.descripcion, `caso ${id}`).not.toContain('edema');
    }
    expect(dibujo(caso(7).causas, 'horas').rotuloEdema).toBe(true);
    expect(dibujo(caso(7).causas, 'estable').rotuloEdema).toBe(true);
  });

  it('SIADH en días: célula del cerebro hinchada y sin adaptar; en estado estable, adaptada y con osmolitos soltados', () => {
    const dias = dibujo(caso(1).causas, 'dias');
    const estable = dibujo(caso(1).causas, 'estable');
    expect(dias.estadoCerebro).toBe('hinchada');
    expect(dias.adaptacion).toBe('aún sin adaptar');
    expect(dias.aguaCerebro).toBe(1);
    expect(estable.adaptacion).toBe('adaptada · ha soltado osmolitos');
    expect(estable.osmolitosFuera).toBeGreaterThan(0);
    expect(estable.radio).toBeLessThan(dias.radio);
    expect(estable.aguaCerebro).toBe(0);
  });

  it('vómitos frente a falta de agua: en uno baja el extracelular; en el otro, sobre todo la célula', () => {
    const vomitos = dibujo(caso(6).causas, 'estable');
    const sinAgua = dibujo(caso(10).causas, 'dias');
    expect(vomitos.lvI).toBeGreaterThan(sinAgua.lvI);
    expect(sinAgua.lvC).toBeGreaterThan(vomitos.lvC);
    expect(vomitos.perdidas).toBe(true);
    expect(sinAgua.perdidas).toBe(false);
    // El sodio se dispersa en los vómitos y se apiña sin agua.
    expect(vomitos.paso).toBeGreaterThan(sinAgua.paso);
  });

  it('hiperglucemia en minutos: glucosa, sodio disperso y el agua sale de la célula', () => {
    const d = dibujo(caso(9).causas, 'minutos');
    expect(d.glucosa).toBe(14);
    expect(d.paso).toBeGreaterThan(14);
    expect(d.aguaCelula).toBe(1);
    expect(d.estadoCerebro).toBe('encogida');
  });
});

describe('la vista no se rompe con valores extremos', () => {
  const ids = natremia.nodos.map((n) => n.id);
  const extremos: Record<string, number>[] = [
    Object.fromEntries(ids.map((id) => [id, 1])),
    Object.fromEntries(ids.map((id) => [id, -1])),
    Object.fromEntries(ids.map((id, i) => [id, i % 2 ? 1 : -1])),
    Object.fromEntries(ids.map((id, i) => [id, i % 2 ? -1 : 1])),
    Object.fromEntries(ids.map((id) => [id, 5])),
    Object.fromEntries(ids.map((id) => [id, Number.NaN])),
    {},
  ];
  it.each(extremos.map((v, i) => [i, v] as const))('combinación %i', (_i, v) => {
    for (const escala of ['minutos', 'dias', 'estable'] as const) {
      const d = calcularDibujo(natremia, central, v, v, escala);
      for (const [k, x] of Object.entries(d)) if (typeof x === 'number') expect(Number.isFinite(x), `${k} = ${x}`).toBe(true);
      for (const y of [d.lvC, d.lvI, d.lvP]) {
        expect(y).toBeGreaterThanOrEqual(70);
        expect(y).toBeLessThanOrEqual(250);
      }
      expect(d.radio).toBeGreaterThan(0);
      expect(d.radio).toBeLessThanOrEqual(56 * 1.3);
      expect(d.osmolitosDentro + d.osmolitosFuera).toBeGreaterThanOrEqual(12);
      expect(d.osmolitosDentro).toBeLessThanOrEqual(24);
      for (const p of [d.periodoBebida, d.periodoOrina, d.periodoPerdidas]) expect(p).toBeGreaterThan(0);
      expect(d.colorOrina).toMatch(/^#[0-9a-f]{6}$/);
      expect(d.ingesta).toBeGreaterThanOrEqual(0);
      expect(d.ingesta).toBeLessThanOrEqual(1);
    }
  });
});

describe('N7c: «Gotas de la bebida» y «Bebida» siguen a lo que se bebe, no a la sed', () => {
  const deCaso = (id: number, escala: Escala) => {
    const c = caso(id);
    const e = { ...c.causas, ...c.farmacos, ...c.ejercicio };
    return calcularDibujo(natremia, central, simular(natremia, e, escala, { partida: 'cronica' }).valores, e, escala);
  };
  const bebida = (id: number, escala: Escala) => {
    const d = deCaso(id, escala);
    return d.sinAgua ? 'sin agua' : flecha(valorBebida(d.ingesta));
  };

  it('la fila de «Cómo leerla» toma su valor del dibujo', () => {
    expect(vista.propiedadesVaso.find((p) => p.propiedad === 'Gotas de la bebida')?.deVista).toBe('bebida');
  });

  it('caso 38 (bebe de más): ↑ aunque la sed baje; casos 40 y 46 (sin beber): ↓', () => {
    expect(bebida(38, 'horas')).toBe('↑');
    expect(flecha(simular(natremia, caso(38).ejercicio!, 'horas').valores.sed)).toBe('↓');
    expect(bebida(40, 'horas')).toBe('↓');
    expect(bebida(46, 'horas')).toBe('↓');
  });

  it('polidipsia (caso 4): ↑ con la sed ↓; sin agua (caso 10 en días): «sin agua»', () => {
    expect(bebida(4, 'estable')).toBe('↑');
    expect(bebida(10, 'dias')).toBe('sin agua');
    // La misma flecha que el rótulo del móvil.
    const d = deCaso(4, 'estable');
    expect(rotulosBebida(d.ingesta, d.sinAgua, 0).bebida).toBe(`Bebida ${bebida(4, 'estable')}`);
  });
});

describe('N7c: la salida «sudor» (docs/natremia/vista-n7.md)', () => {
  const deCaso = (id: number, escala: Escala = 'horas') => {
    const c = caso(id);
    const e = { ...c.causas, ...c.farmacos, ...c.ejercicio };
    return calcularDibujo(natremia, central, simular(natremia, e, escala, { partida: 'cronica' }).valores, e, escala);
  };

  it('solo en «Horas»: sin sudor en «Minutos», «Días» y «Estado estable», ni en el caso 39 (sin prueba ni calor)', () => {
    for (const escala of ['minutos', 'dias', 'estable'] as const) for (const id of [38, 40, 41]) expect(deCaso(id, escala).sudor, `caso ${id} en ${escala}`).toBe(false);
    expect(deCaso(39).sudor).toBe(false);
    expect(deCaso(39).descripcion).not.toMatch(/Sudor/);
    for (const id of [37, 38, 40, 41, 46, 47]) expect(deCaso(id).sudor, `caso ${id}`).toBe(true);
  });

  it('poros con los umbrales de las flechas: 2 en el 38, el 46 y el 47; 3 en el 40 y el 41', () => {
    for (const id of [38, 46, 47]) expect(deCaso(id).porosSudor, `caso ${id}`).toBe(2);
    for (const id of [40, 41]) expect(deCaso(id).porosSudor, `caso ${id}`).toBe(3);
    const d = (sudor: number) => calcularDibujo(natremia, central, { sudor }, {}, 'horas');
    expect([d(0.05).porosSudor, d(0.149).porosSudor, d(0.15).porosSudor, d(0.49).porosSudor, d(0.5).porosSudor]).toEqual([1, 1, 2, 2, 3]);
    expect(d(0.01).sudor).toBe(false);
    expect(d(0.02).sudor).toBe(true);
  });

  it('gotas más rápidas con más sudor: periodo más corto en el 40 que en el 38', () => {
    expect(deCaso(40).periodoSudor).toBeLessThan(deCaso(38).periodoSudor);
  });

  it('el conducto sube hasta el poro más alto, con una rama por poro', () => {
    for (const n of [1, 2, 3] as const) {
      const c = conductoSudor(n);
      expect(c.startsWith('M490 214H522'), 'sale de la pared del plasma').toBe(true);
      expect(c).toContain(`V${POROS_SUDOR[n - 1]}`);
      expect(c.match(/H561/g)?.length).toBe(n);
    }
  });

  it('sin regla nueva para el agua de las células: sale de las células en el 40 y entra en el 38', () => {
    expect(deCaso(40).aguaCelula).toBe(1);
    expect(deCaso(38).aguaCelula).toBe(-1);
  });

  it('lector de pantalla y «Qué muestra la vista»: el sudor con poco sodio, solo cuando se dibuja', () => {
    expect(deCaso(40).descripcion).toContain('Sudor ↑↑, con poco sodio.');
    expect(deCaso(38).descripcion).toContain('Sudor ↑, con poco sodio.');
    expect(vista.propiedadesVaso.find((p) => p.propiedad === 'Poros y gotas del sudor')).toMatchObject({ nodo: 'sudor', deVista: 'sudor' });
    expect(vista.textos.comoLeer).toMatch(/sudor.*fuera de las células.*plasma/);
  });

  it('caso 43 (sudor +0,10): caen gotas pero el rótulo sale sin flecha y el lector dice «Algo de sudor»', () => {
    const d = deCaso(43);
    expect(d.sudor).toBe(true);
    expect(d.valorSudor).toBeLessThan(SUDOR_SIN_FLECHA);
    expect(d.descripcion).toContain('Algo de sudor, con poco sodio.');
    expect(d.descripcion).not.toMatch(/Sudor =/);
    expect(deCaso(40).descripcion).toContain('Sudor ↑↑, con poco sodio.');
  });
});

describe('datos de vista y textos del tema de natremia', () => {
  const nodos = new Map(natremia.nodos.map((n) => [n.id, n]));
  const deTipo = (t: string) => natremia.nodos.filter((n) => n.tipo === t).map((n) => n.id).sort();

  it('los 11 mandos son las causas y los grupos contienen los 16 mecanismos una vez (el sudor, N7c)', () => {
    expect([...temaNatremia.mandos.causas].sort()).toEqual(deTipo('causa'));
    expect(vista.gruposMecanismos.flatMap((g) => g.nodos).sort()).toEqual(deTipo('mecanismo'));
  });

  it('todos los ids de la vista existen y todos los nodos tienen ficha', () => {
    for (const id of [...Object.keys(vista.nombreCorto), ...vista.determinantes, ...vista.propiedadesVaso.map((p) => p.nodo)]) expect(nodos.has(id), id).toBe(true);
    expect(Object.keys(temaNatremia.fichas).sort()).toEqual([...nodos.keys()].sort());
  });

  it('cada caso tiene su «Qué mirar» y no sobra ninguno', () => {
    expect(Object.keys(vista.queMirar).map(Number).sort((a, b) => a - b)).toEqual(natremia.casos.map((c) => c.id).sort((a, b) => a - b));
  });

  it('se dice que solo se modela la adaptación del cerebro (corrección 2; redacción de la revisión de la N5, T25, T35 y T40)', () => {
    expect(vista.queMirar[1]).toMatch(/es un límite del simulador/);
    expect(temaNatremia.fichas.volCerebro.aviso).toMatch(/^Límite del simulador, no una lección.*El simulador solo lo calcula en el cerebro/);
    expect(temaNatremia.vista.textos.notaVista?.texto ?? '').toMatch(/Es un límite del simulador/);
  });

  const textos = [
    ...Object.entries(temaNatremia.fichas).flatMap(([id, f]) => [f.queEs, f.queHace, f.aviso ?? '', ...Object.values(f.enCaso ?? {})].map((t) => [id, t] as const)),
    ...Object.entries(vista.queMirar).map(([id, t]) => [`caso ${id}`, t] as const),
  ];

  it('sin cifras en mmol/L', () => {
    for (const [id, t] of textos) expect(t, id).not.toMatch(/mmol|mOsm/i);
  });

  it('reglas de Fable: ni la sed antes o más que la ADH, ni la angiotensina II da sed', () => {
    for (const [id, t] of textos) {
      for (const frase of t.split(/[.:;]/)) {
        expect(frase, id).not.toMatch(/sed.*(antes|más) que la ADH|ADH.*(después|menos) que la sed/i);
        expect(frase, id).not.toMatch(/angiotensina II.*\bsed\b|\bsed\b.*angiotensina II/i);
      }
    }
  });
});

describe('Y18 (revisión de la N8c): la bebida neutralizada en los retos con la bebida oculta', () => {
  const dibujoReto = (id: number) => {
    const r = retos.find((x) => x.id === id)!;
    const e = entradasDelReto(r);
    const todas = { ...e.causas, ...e.farmacos, ...e.ejercicio };
    return calcularDibujo(natremia, central, simular(natremia, todas, e.escala, { partida: e.partida }).valores, todas, e.escala);
  };
  const normal = dibujo({}, 'horas');

  it('solo los retos 12 y 13 sin corregir ocultan algo; corregidos o en los retos 1–11, nada', () => {
    for (const r of retos) {
      expect(ocultasSinCorregir(r, true)).toEqual(r.id === 12 || r.id === 13 ? ['bebidaPrueba'] : []);
      expect(ocultasSinCorregir(r, false)).toEqual([]);
    }
    expect(ocultasSinCorregir(undefined, true)).toEqual([]);
  });

  it('sin neutralizar, el grifo daba la respuesta (reto 12 «↑», reto 13 «↓»)', () => {
    expect(flecha(valorBebida(dibujoReto(12).ingesta))).toBe('↑');
    expect(flecha(valorBebida(dibujoReto(13).ingesta))).toBe('↓');
  });

  it('neutralizada: la ingesta y el ritmo de las gotas son los de lo normal («=»); lo demás no cambia', () => {
    for (const id of [12, 13]) {
      const d = dibujoReto(id);
      const n = neutralizarBebida(d);
      expect(n.ingesta).toBe(0.5);
      expect(flecha(valorBebida(n.ingesta))).toBe('=');
      expect(n.sinAgua).toBe(false);
      expect(n.periodoBebida).toBe(normal.periodoBebida);
      const { ingesta: _a, periodoBebida: _b, sinAgua: _c, ...resto } = n;
      const { ingesta: _d, periodoBebida: _e, sinAgua: _f, ...restoCalculado } = d;
      expect(resto).toEqual(restoCalculado);
    }
  });

  it('la sed se queda: es la pista (reto 12 «↓», reto 13 «↑↑»)', () => {
    const sed = (id: number) => {
      const r = retos.find((x) => x.id === id)!;
      const e = entradasDelReto(r);
      return flecha(simular(natremia, { ...e.causas, ...e.ejercicio }, e.escala, { partida: e.partida }).valores.sed);
    };
    expect(sed(12)).toBe('↓');
    expect(sed(13)).toBe('↑↑');
  });
});
