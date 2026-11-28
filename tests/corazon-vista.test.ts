import { describe, expect, it } from 'vitest';
import { agruparEstela, CAJA_MOVIL, cajaRotulo, calcularDibujo, FRANJA_MOVIL, fasesLatido, leerPerfil, leyendaPerfil, ROTULOS_FRANJA, tiraRitmo, VI, VIEWBOX_MOVIL } from '../src/app/corazon/calculo';
import { simular } from '../src/motor/motor';
import type { Escala } from '../src/motor/tipos';
import { insuficienciaCardiaca as m } from '../src/temas/insuficiencia-cardiaca';
import { cercaDelLimite, perfilHemodinamico } from '../src/temas/insuficiencia-cardiaca/perfil';
import { fichas } from '../src/temas/insuficiencia-cardiaca/fichas';
import { temaInsuficienciaCardiaca as tema } from '../src/temas/insuficiencia-cardiaca/tema';
import { terminos } from '../src/temas/insuficiencia-cardiaca/terminos';
import * as vista from '../src/temas/insuficiencia-cardiaca/vista';
import { temaPorId } from '../src/temas/registro';

/**
 * Fase IC5: la vista «corazón» y el perfil hemodinámico
 * (docs/insuficiencia-cardiaca/vista-ic4.md, «Tests que conviene añadir»).
 */
const casoDe = (id: number) => m.casos.find((c) => c.id === id)!;
const escalaDe = (id: number): Escala => casoDe(id).esperado[0].escala;
const valores = (id: number) => simular(m, casoDe(id).causas, escalaDe(id)).valores;
const dibujo = (id: number) => calcularDibujo(valores(id), casoDe(id).causas, escalaDe(id));
const normal = calcularDibujo(simular(m, {}, 'estable').valores, {}, 'estable');
const salMuyBaja = simular(m, { sal: -1 }, 'estable').valores;

describe('lo que el dibujo tiene que distinguir', () => {
  it('la cavidad: el caso 3 mayor que el 2, y el 2 que el 1', () => {
    expect(dibujo(3).rx).toBeGreaterThan(dibujo(2).rx);
    expect(dibujo(2).rx).toBeGreaterThan(dibujo(1).rx);
  });

  it('el 5: cavidad menor que la normal y pared más gruesa que la del 3', () => {
    expect(dibujo(5).rx).toBeLessThan(normal.rx);
    expect(dibujo(5).g).toBeGreaterThan(dibujo(3).g);
  });

  it('el 5 se vacía más que el 3 (sSist menor)', () => expect(dibujo(5).sSist).toBeLessThan(dibujo(3).sSist));

  it('pulmón seco en el 13 y el 15; con líquido en el 1', () => {
    expect(dibujo(13).liquido).toBe(0);
    expect(dibujo(15).liquido).toBe(0);
    expect(dibujo(1).liquido).toBeGreaterThan(0);
  });

  it('aurícula tensa en el 5 y normal en el 13', () => {
    expect(dibujo(5).tensa).toBe(true);
    expect(dibujo(13).tensa).toBe(false);
  });

  it('sin edemas en el 1; a tope (con fóvea) en el 3 y el 11', () => {
    expect(dibujo(1).edema).toBe(0);
    expect(dibujo(3).edema).toBeGreaterThan(0.9);
    expect(dibujo(11).edema).toBeGreaterThan(0.9);
  });

  it('la válvula estrecha solo en el 7 (y en el 55, que es el 7 con la sesión)', () => {
    for (const c of m.casos) expect(dibujo(c.id).apertura < 22, `caso ${c.id}`).toBe(c.id === 7 || c.id === 55);
  });

  it('las arterias más estrechas en el 5 que en el 7', () => expect(dibujo(5).calibreArt).toBeLessThan(dibujo(7).calibreArt));

  it('ritmo irregular en el 8, el 9 y el 10 (llevan la fibrilación); regular en el 1 y el 5', () => {
    for (const id of [8, 9, 10]) expect(dibujo(id).conFA, `caso ${id}`).toBe(true);
    for (const id of [1, 5]) expect(dibujo(id).conFA, `caso ${id}`).toBe(false);
    expect(new Set(dibujo(8).RR).size).toBeGreaterThan(1);
    expect(new Set(dibujo(1).RR).size).toBe(1);
  });

  it('fibrosis solo con remodelado (el 3); el 1 sin trama', () => {
    expect(dibujo(3).nFibrosis).toBeGreaterThan(5);
    expect(dibujo(1).nFibrosis).toBe(0);
  });

  it('lo normal: el tamaño de referencia y nada alterado', () => {
    expect(normal.rx).toBe(VI.rx);
    expect(normal.liquido).toBe(0);
    expect(normal.edema).toBe(0);
    expect(normal.tensa).toBe(false);
  });
});

describe('el perfil hemodinámico', () => {
  it('«cerca de…» en el 8, el 15 y la sal muy baja; fuera de la franja en el 6', () => {
    expect(leerPerfil(valores(8)).cerca).toBe('cerca de frío');
    expect(leerPerfil(valores(15)).cerca).toBe('cerca de húmedo');
    expect(leerPerfil(salMuyBaja).cerca).toBe('cerca de caliente');
    expect(leerPerfil(salMuyBaja).perfil).toBe('seco-frio');
    expect(leerPerfil(valores(6)).cerca).toBe('');
  });

  it('cercaDelLimite: los dos cortes a la vez', () => {
    const p = perfilHemodinamico({ presionLlenado: 0.16, gc: -0.16 });
    expect(cercaDelLimite(p)).toBe('cerca de seco y cerca de caliente');
  });

  it('el punto se queda en el plano y marca la muesca si se sale', () => {
    const l = leerPerfil({ presionLlenado: 3, gc: -3 });
    expect(l.fuera).toBe(true);
    expect(l.x).toBeLessThanOrEqual(304);
    expect(l.y).toBeLessThanOrEqual(224);
    expect(leerPerfil(valores(3)).fuera).toBe(false);
  });
});

describe('la vista no se rompe', () => {
  it('con valores extremos o sin números', () => {
    for (const x of [-5, -1, 0, 1, 5, NaN]) {
      const s = Object.fromEntries(m.nodos.map((n) => [n.id, x]));
      const d = calcularDibujo(s, { estenosisAortica: x, fibrilacionAuricular: x }, 'estable');
      for (const k of ['rx', 'ry', 'g', 'sSist', 'sPared', 'rA', 'apertura', 'chorro', 'calibreArt', 'luzVena', 'yugular', 'T'] as const)
        expect(Number.isFinite(d[k]) && d[k] > 0, `${k} con ${x}`).toBe(true);
      expect(d.contornoA).not.toMatch(/NaN/);
      expect(tiraRitmo(d, 438, 322, 208)).not.toMatch(/NaN/);
    }
  });

  it('el latido: fotogramas ordenados de 0 a 1 y un ciclo de seis latidos', () => {
    for (const id of [1, 8]) {
      const f = fasesLatido(dibujo(id));
      for (const l of [f.cavidad, f.pared, f.chorro, f.auricula].filter((x) => x.length)) {
        expect(l[0].offset).toBe(0);
        expect(l[l.length - 1].offset).toBe(1);
        for (let i = 1; i < l.length; i++) expect(l[i].offset).toBeGreaterThanOrEqual(l[i - 1].offset);
      }
      expect(f.duracion).toBeGreaterThan(0);
    }
    // Con fibrilación la aurícula no se contrae (tiembla).
    expect(fasesLatido(dibujo(8)).auricula).toEqual([]);
  });

  it('lector de pantalla: lo que se ve, con su flecha', () => {
    expect(dibujo(3).descripcion).toMatch(/Ventrículo grande .*con fibrosis.*pulmón con líquido.*edemas/);
    expect(dibujo(8).descripcion).toMatch(/fibrilando.*irregular/);
    expect(dibujo(7).descripcion).toMatch(/Válvula aórtica estrecha/);
  });

  it('Y1 de la IC8c: en un reto sin corregir la descripción no nombra la causa, y la forma del dibujo no cambia', () => {
    const oculto = (id: number) => calcularDibujo(valores(id), casoDe(id).causas, escalaDe(id), true);
    expect(oculto(8).descripcion).not.toMatch(/fibril/);
    expect(oculto(8).descripcion).toMatch(/no se contrae.*irregular/);
    expect(oculto(7).descripcion).not.toMatch(/estrecha/);
    for (const id of [7, 8]) {
      const { descripcion: _a, ...forma } = oculto(id);
      const { descripcion: _b, ...igual } = dibujo(id);
      expect(forma, `caso ${id}`).toEqual(igual);
    }
  });
});

describe('datos de vista y textos del tema de insuficiencia cardíaca', () => {
  const ids = new Set(m.nodos.map((n) => n.id));
  it('está en el registro: la dirección lo abre, con el corazón y el perfil', () => {
    expect(temaPorId('insuficiencia-cardiaca').id).toBe('insuficiencia-cardiaca');
    expect(tema.vista.central.tipo).toBe('corazon');
    expect(tema.vista.indicador).toBe('perfil');
  });

  it('IC6c: los 10 tratamientos en la pestaña «Tratamientos», con «Horas» (partida por defecto, la descompensación reciente); IC7c: la sesión y el entrenamiento aeróbicos; IC8b: los 13 retos y los valores orientativos', () => {
    expect([...tema.mandos.farmacos].sort()).toEqual(m.nodos.filter((n) => n.tipo === 'farmaco').map((n) => n.id).sort());
    for (const id of tema.mandos.farmacos) expect(vista.farmacosVista[id], id).toBeTruthy();
    expect(vista.textos.farmacos?.pestana).toBe('Tratamientos');
    expect(vista.textos.horas?.porDefecto).toBe('aguda');
    expect(vista.textos.horas?.notaTope?.nodos).toEqual(['sodio', 'vec']);
    expect([...tema.mandos.sesion, ...tema.mandos.entrenamiento, ...(tema.mandos.prueba ?? [])]).toEqual(['sesionAerobica', 'entrenoAerobico']);
    expect(tema.retos.length).toBe(13);
    expect(Object.keys(tema.valores.orientativos).length).toBe(10);
  });

  it('los 7 mandos son las causas y los grupos contienen los 22 mecanismos una vez (el músculo desde la IC7c)', () => {
    expect([...vista.ordenCausas].sort()).toEqual(m.nodos.filter((n) => n.tipo === 'causa').map((n) => n.id).sort());
    const enGrupos = vista.gruposMecanismos.flatMap((g) => g.nodos);
    expect(enGrupos.sort()).toEqual(m.nodos.filter((n) => n.tipo === 'mecanismo').map((n) => n.id).sort());
  });

  it('una ficha por nodo, ninguna de más, y nombre corto de todos', () => {
    expect(Object.keys(fichas).sort()).toEqual([...ids].sort());
    for (const id of ids) expect(vista.nombreCorto[id], id).toBeTruthy();
  });

  it('todos los ids de la vista y de los términos existen', () => {
    for (const id of [...vista.determinantes, ...vista.propiedades.map((p) => p.nodo), ...Object.keys(terminos), ...tema.panelAnalitica])
      expect(ids.has(id), id).toBe(true);
  });

  it('cada caso tiene su «Qué mirar» y no sobra ninguno', () => {
    expect(Object.keys(vista.queMirar).map(Number).sort((a, b) => a - b)).toEqual(m.casos.map((c) => c.id).sort((a, b) => a - b));
  });

  it('cada causa tiene texto para sus casos (en los de tratamiento, cada uno de sus tratamientos; K10 de la IC6d) y los «En este caso» son de casos que existen', () => {
    const casos = new Set(m.casos.map((c) => c.id));
    for (const c of m.casos) {
      // K10: como en la hipertensión, cada tratamiento del caso (los de `farmacos`; los de `ajustes`, no) tiene su «En este caso».
      // IC7c: en los de ejercicio, alguna de sus ruedas de ejercicio.
      if (c.ejercicio) expect(Object.keys(c.ejercicio).some((id) => fichas[id].enCaso?.[c.id]), `caso ${c.id}`).toBe(true);
      else if (c.farmacos) for (const id of Object.keys(c.farmacos)) expect(fichas[id].enCaso?.[c.id], `${id} · caso ${c.id}`).toBeTruthy();
      else for (const id of Object.keys(c.causas)) expect(fichas[id].enCaso?.[c.id], `${id} · caso ${c.id}`).toBeTruthy();
    }
    for (const [id, f] of Object.entries(fichas)) for (const c of Object.keys(f.enCaso ?? {})) expect(casos, `${id} · caso ${c}`).toContain(Number(c));
  });

  it('cada tratamiento tiene su «En la consulta de fisioterapia» (K10, W39–W48)', () => {
    for (const n of m.nodos.filter((x) => x.tipo === 'farmaco')) expect(fichas[n.id].consulta, n.id).toBeTruthy();
  });

  it('las animaciones existen', () => {
    for (const [id, f] of Object.entries(fichas)) if (f.animacion) expect(['adh', 'aldosterona', 'renina', 'frankStarling'], id).toContain(f.animacion);
  });

  it('los errores frecuentes IC-E1–E9, E13 y E14 salen en las fichas («Un error frecuente»)', () => {
    const avisos = Object.values(fichas).map((f) => f.aviso ?? '').filter((a) => /error frecuente/.test(a));
    expect(avisos.length).toBeGreaterThanOrEqual(10);
  });

  it('sin cifras de laboratorio ni de catéter (mmHg, pg/mL, mmol/L)', () => {
    const textos = JSON.stringify([fichas, vista.queMirar, vista.textos]);
    expect(textos).not.toMatch(/mmHg|pg\/mL|mmol\/L/);
  });
});

describe('revisión de Fable 5.2 de los textos de la IC5 (P1–P3, P7 y P8)', () => {
  const fi = vista.textos.fichaIndicador!;
  const ids = new Set(m.nodos.map((n) => n.id));

  it('P1: la ficha del perfil no es un nodo, enlaza nodos del tema y la abre «perfil hemodinámico»', () => {
    expect(fi.id).toBe('perfil');
    expect(ids.has(fi.id)).toBe(false);
    expect(fichas).not.toHaveProperty(fi.id);
    for (const e of fi.enlaces) expect(ids.has(e.id), e.id).toBe(true);
    expect(fi.apartados.map((a) => a.titulo)).toEqual(['Qué es', 'Cómo se lee aquí', 'En la clínica']);
    expect(fi.terminos).toContain('perfil hemodinámico');
    // Ningún nodo se queda con sus términos.
    const deNodos = Object.values(terminos).flat().map((t) => t.toLocaleLowerCase('es'));
    for (const t of fi.terminos) expect(deNodos, t).not.toContain(t.toLocaleLowerCase('es'));
  });

  it('P3: en el caso 9 los puntos de minutos y de días se funden («M·D»); el estado estable va aparte', () => {
    const c = casoDe(9).causas;
    const lista = (['minutos', 'dias', 'estable'] as const).map((e) => ({ letra: e === 'minutos' ? 'M' : e === 'dias' ? 'D' : 'E', ...leerPerfil(simular(m, c, e).valores) }));
    expect(agruparEstela(lista, 5.5, 8).map((g) => g.letras.join('·'))).toEqual(['M·D', 'E']);
    expect(agruparEstela(lista, 7, 15).map((g) => g.letras.join('·'))).toEqual(['M·D', 'E']);
  });

  it('P3: en el caso 2 los puntos de minutos y de días van separados', () => {
    const c = casoDe(2).causas;
    const lista = (['minutos', 'dias'] as const).map((e) => ({ letra: e === 'minutos' ? 'M' : 'D', ...leerPerfil(simular(m, c, e).valores) }));
    expect(agruparEstela(lista, 5.5, 8).map((g) => g.letras)).toEqual([['M'], ['D']]);
  });

  it('P3: si coinciden con el punto actual, el grupo es el del punto actual («M·D·E»)', () => {
    const g = agruparEstela([{ x: 10, y: 10, letra: 'M' }, { x: 12, y: 11, letra: 'D' }, { x: 13, y: 12, letra: 'E' }], 5.5, 8);
    expect(g).toEqual([{ x: 13, y: 12, letras: ['M', 'D', 'E'], actual: true }]);
  });

  it('P7: la enfermedad renal no es «poco frecuente» en este tema (sí en la hipertensión)', () => {
    expect(m.nodos.find((n) => n.id === 'caidaFiltracion')!.frecuencia).toBe('comun');
    expect(temaPorId('hipertension').modelo.nodos.find((n) => n.id === 'caidaFiltracion')!.frecuencia).toBe('poco_frecuente');
  });

  it('P8: los textos no nombran las fases de la obra', () => {
    const textos = [
      ...Object.values(fichas).flatMap((f) => [f.queEs, f.queHace, f.aviso ?? '', ...Object.values(f.enCaso ?? {})]),
      ...Object.values(vista.queMirar),
      ...fi.apartados.map((a) => a.texto), fi.aviso ?? '',
    ];
    for (const t of textos) expect(t).not.toMatch(/\bfase IC\d/);
  });
});

describe('IC9: el móvil enseña toda la vista', () => {
  const dentro = (c: { x: number; y: number; w: number; h: number }) => {
    expect(c.x).toBeGreaterThanOrEqual(CAJA_MOVIL.x);
    expect(c.y).toBeGreaterThanOrEqual(CAJA_MOVIL.y);
    expect(c.x + c.w).toBeLessThanOrEqual(CAJA_MOVIL.x + CAJA_MOVIL.w);
    expect(c.y + c.h).toBeLessThanOrEqual(CAJA_MOVIL.y + CAJA_MOVIL.h);
  };
  const pisa = (a: { x: number; y: number; w: number; h: number }, b: typeof a) =>
    a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

  it('el viewBox del móvil conserva el recorte de arriba y añade la franja debajo', () => {
    expect(VIEWBOX_MOVIL).toBe(`${CAJA_MOVIL.x} ${CAJA_MOVIL.y} ${CAJA_MOVIL.w} ${CAJA_MOVIL.h}`);
    expect([CAJA_MOVIL.x, CAJA_MOVIL.y, CAJA_MOVIL.w]).toEqual([8, 20, 452]);
    expect(CAJA_MOVIL.y + CAJA_MOVIL.h).toBeGreaterThan(372 + 250);
  });

  it('los elementos de la franja caben en el viewBox y no suben al recorte de arriba (y < 384)', () => {
    const { tejidos, derecho, yugular, tira, pierna } = FRANJA_MOVIL;
    for (const c of [tejidos, derecho, yugular, tira]) {
      dentro(c);
      expect(c.y).toBeGreaterThanOrEqual(384);
    }
    // La pierna del escritorio (x 662–772 con el edema a tope, y 196–350), desplazada.
    dentro({ x: 662 + pierna.dx, y: 196 + pierna.dy, w: 110, h: 154 });
  });

  it('los rótulos de la franja son grandes (desde 13 px), caben y no se pisan entre sí ni con las cajas', () => {
    const cajas = ROTULOS_FRANJA.map(cajaRotulo);
    cajas.forEach(dentro);
    for (const r of ROTULOS_FRANJA) expect(r.tam).toBeGreaterThanOrEqual(r.id.startsWith('derecho') ? 13 : 15);
    for (let i = 0; i < cajas.length; i++) for (let j = i + 1; j < cajas.length; j++) expect(pisa(cajas[i], cajas[j]), `${ROTULOS_FRANJA[i].id} y ${ROTULOS_FRANJA[j].id}`).toBe(false);
    const { tira, yugular, tejidos } = FRANJA_MOVIL;
    for (const [i, r] of ROTULOS_FRANJA.entries()) {
      if (r.id.startsWith('derecho')) continue;
      for (const c of [tira, yugular, tejidos]) expect(pisa(cajas[i], c), `${r.id}`).toBe(false);
    }
  });

  it('Y1: los rótulos de la franja no nombran ninguna causa', () => {
    for (const r of ROTULOS_FRANJA) expect(r.largo).not.toMatch(/fibril|estrech|estenosis|sal\b|infarto/i);
  });
});

describe('IC9: leyenda del plano del perfil', () => {
  const textos = (l: { marca: string; texto: string }[]) => l.map((i) => `${i.marca} ${i.texto}`);

  it('sin estela: la cruz y el punto lleno', () => {
    expect(textos(leyendaPerfil([], 'minutos'))).toEqual(['+ normal', '● Minutos (la escala elegida)']);
  });

  it('solo las letras que salen, en su orden', () => {
    const g = [{ letras: ['M'], actual: false }, { letras: ['D'], actual: false }, { letras: ['E'], actual: true }];
    expect(textos(leyendaPerfil(g, 'estable'))).toEqual(['+ normal', 'M Minutos', 'D Días', '● Estado estable (la escala elegida)']);
  });

  it('«M·D»: explica que coinciden, y las letras fundidas no salen además sueltas', () => {
    const g = [{ letras: ['M', 'D'], actual: false }, { letras: ['E'], actual: true }];
    expect(textos(leyendaPerfil(g, 'estable'))).toEqual(['+ normal', 'M·D Minutos y Días coinciden', '● Estado estable (la escala elegida)']);
  });

  it('«D·E» sobre el punto actual: va después del punto lleno', () => {
    const g = [{ letras: ['M'], actual: false }, { letras: ['D', 'E'], actual: true }];
    expect(textos(leyendaPerfil(g, 'estable'))).toEqual(['+ normal', 'M Minutos', '● Estado estable (la escala elegida)', 'D·E Días y Estado estable coinciden']);
  });

  it('«M·D·E» con el punto actual: solo marcas que están en el plano', () => {
    const g = [{ letras: ['M', 'D', 'E'], actual: true }];
    expect(textos(leyendaPerfil(g, 'estable'))).toEqual(['+ normal', '● Estado estable (la escala elegida)', 'M·D·E Minutos, Días y Estado estable coinciden']);
  });

  it('la ficha del perfil explica la cruz y «M·D»', () => {
    const texto = vista.textos.fichaIndicador!.apartados.map((a) => a.texto).join(' ');
    expect(texto).toMatch(/cruz «\+» es lo normal/);
    expect(texto).toMatch(/«M·D»/);
  });
});
