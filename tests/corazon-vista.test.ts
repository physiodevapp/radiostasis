import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync, statSync } from 'node:fs';
import {
  agruparEstela, APERTURA, ARTERIA, cajaRotulo, calcularDibujo, centroSistole, CREDITO, CREDITO_MOVIL, DISPOSICION, EDEMA_VISIBLE, FASES, fasesLatido, FONDO,
  giroCierre, LARGO_AORTA, leerPerfil, leyendaPerfil, PIERNA, rotulosVista, tiraRitmo, VI, type Caja, type Disposicion, type Fotograma,
} from '../src/app/corazon/calculo';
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
    for (const c of m.casos) expect(dibujo(c.id).apertura < APERTURA, `caso ${c.id}`).toBe(c.id === 7 || c.id === 55);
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
      for (const l of [f.cavidad, f.pared, f.velo, f.onda, f.auricula, ...f.valvas].filter((x) => x.length)) {
        expect(l[0].offset).toBe(0);
        expect(l[l.length - 1].offset).toBe(1);
        for (let i = 1; i < l.length; i++) expect(l[i].offset).toBeGreaterThanOrEqual(l[i - 1].offset);
      }
      expect(f.duracion).toBeGreaterThan(0);
    }
    // Con fibrilación la aurícula no se contrae (tiembla).
    // Con fibrilación la aurícula sigue al anillo, pero no se contrae.
    expect(fasesLatido(dibujo(8)).auricula.every((x) => !x.transform!.includes(`scale(${FASES.contraccionAuricula})`))).toBe(true);
  });

  it('lector de pantalla: lo que se ve, con su flecha', () => {
    // R20: «izquierdo», con las cuatro cámaras del fondo a la vista.
    expect(dibujo(3).descripcion).toMatch(/Ventrículo izquierdo grande .*con fibrosis.*pulmón con líquido.*edemas/);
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

describe('rediseño: el fondo anatómico y la disposición sin segunda franja', () => {
  const dentro = (c: Caja, vb: Caja, que: string) => {
    expect(c.x, que).toBeGreaterThanOrEqual(vb.x);
    expect(c.y, que).toBeGreaterThanOrEqual(vb.y);
    expect(c.x + c.w, que).toBeLessThanOrEqual(vb.x + vb.w);
    expect(c.y + c.h, que).toBeLessThanOrEqual(vb.y + vb.h);
  };
  const pisa = (a: Caja, b: Caja) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
  /** Las piezas de la circulación de una disposición, como cajas (el tobillo con el edema a tope). */
  const piezas = (dis: Disposicion): [string, Caja][] => {
    const D = DISPOSICION[dis];
    const r = ARTERIA.luz + ARTERIA.pared + 9;
    return [
      ['yugular', D.yugular],
      ['arteria', { x: D.arterias.cx - r, y: D.arterias.cy - r, w: 2 * r, h: 2 * r }],
      ['tobillo', { x: D.tobillo.x - 14, y: D.tobillo.y, w: PIERNA.w + 28, h: PIERNA.h }],
      ['ritmo', D.ritmo],
    ];
  };
  // Todos los casos y, además, lo que da los rótulos más largos (fibrilación, estenosis, todo al máximo y al mínimo).
  const extremos = [1, -1].map((x) => Object.fromEntries(m.nodos.map((n) => [n.id, x])));
  const dibujos = [
    ...m.casos.map((c) => dibujo(c.id)),
    ...extremos.map((e) => calcularDibujo(e, { estenosisAortica: 1, fibrilacionAuricular: 1 }, 'estable')),
    calcularDibujo(extremos[0], {}, 'estable'),
    normal,
  ];

  it('el fondo: ruta relativa, servido por Vite con su licencia al lado, por debajo de 150 kB', () => {
    expect(FONDO.href).not.toMatch(/^\//);
    const ruta = `public/${FONDO.href}`;
    expect(existsSync(ruta)).toBe(true);
    expect(statSync(ruta).size).toBeLessThan(150_000);
    expect(readFileSync(`public/${FONDO.licencia}`, 'utf8')).toMatch(/CC BY-SA 4\.0[\s\S]*Z-Anatomy[\s\S]*BodyParts3D/);
    // El service worker lo guarda para usarlo sin conexión.
    expect(readFileSync('vite.config.ts', 'utf8')).toContain(`'${FONDO.href}'`);
  });

  it('un solo fondo: los dos viewBox caben en la altura del fondo y el del móvil, también en su ancho', () => {
    for (const dis of ['movil', 'escritorio'] as const) {
      const vb = DISPOSICION[dis].caja;
      expect(DISPOSICION[dis].viewBox).toBe(`${vb.x} ${vb.y} ${vb.w} ${vb.h}`);
      expect(vb.y).toBeGreaterThanOrEqual(0);
      expect(vb.y + vb.h).toBeLessThanOrEqual(FONDO.h);
    }
    dentro(DISPOSICION.movil.caja, { x: 0, y: 0, w: FONDO.w, h: FONDO.h }, 'móvil');
  });

  it('la base del ventrículo y las válvulas no se mueven: el ventrículo crece hacia la punta', () => {
    for (const d of dibujos) {
      expect(d.valvula).toEqual(dibujos[0].valvula);
      expect(d.mitral).toEqual(VI.base);
    }
    expect(dibujo(3).centro).toBeGreaterThan(normal.centro);
    expect(dibujo(5).centro).toBeGreaterThan(dibujo(1).centro - 100);
  });

  it('sin venas en el móvil (decisión de Edu); en el escritorio, sí', () => {
    expect(DISPOSICION.movil.vena).toBe('');
    expect(DISPOSICION.escritorio.vena).not.toBe('');
  });

  for (const dis of ['movil', 'escritorio'] as const) {
    it(`${dis}: las piezas de la circulación caben en el viewBox y no se pisan`, () => {
      const p = piezas(dis);
      for (const [que, c] of p) dentro(c, DISPOSICION[dis].caja, que);
      for (let i = 0; i < p.length; i++) for (let j = i + 1; j < p.length; j++) expect(pisa(p[i][1], p[j][1]), `${p[i][0]} y ${p[j][0]}`).toBe(false);
    });

    it(`${dis}: los rótulos caben, no se pisan entre sí ni con las piezas de la circulación, y se leen`, () => {
      const vb = DISPOSICION[dis].caja;
      const minimo = dis === 'movil' ? 22 : 20; // unos 12 px en un móvil de 412 y 9 en el escritorio a 1366 (dibujo de 600 px)
      for (const d of dibujos) {
        for (const ocultas of [false, true]) {
          const rs = rotulosVista(d, dis, ocultas);
          const cajas = rs.map(cajaRotulo);
          rs.forEach((r, i) => {
            dentro(cajas[i], vb, r.id);
            expect(r.tam, r.id).toBeGreaterThanOrEqual(minimo);
          });
          // Las dos líneas de un mismo rótulo («Yugular ↑» y «presión venosa») van juntas: sus placas se tocan.
          const mismo = (a: string, b: string) => a.replace(/2$/, '') === b.replace(/2$/, '');
          for (let i = 0; i < rs.length; i++) for (let j = i + 1; j < rs.length; j++) if (!mismo(rs[i].id, rs[j].id)) expect(pisa(cajas[i], cajas[j]), `${rs[i].id} y ${rs[j].id}`).toBe(false);
          for (const [i, r] of rs.entries()) for (const [que, c] of piezas(dis)) expect(pisa(cajas[i], c), `${r.id} y ${que}`).toBe(false);
        }
      }
    });
  }

  it('el móvil enseña lo mismo que el escritorio (los mismos rótulos)', () => {
    // Salvo la válvula: en el escritorio lleva siempre su nombre (R4); en el móvil, solo estrecha.
    const ids = (dis: Disposicion) => rotulosVista(dibujo(9), dis).map((r) => r.id).filter((x) => x !== 'valvula');
    expect(ids('movil')).toEqual(ids('escritorio'));
    expect(rotulosVista(dibujo(7), 'movil').map((r) => r.id)).toEqual(rotulosVista(dibujo(7), 'escritorio').map((r) => r.id));
  });

  it('Y1: en un reto sin corregir los rótulos no nombran la causa; fuera del reto, sí', () => {
    const textos = (id: number, ocultas: boolean) => rotulosVista(dibujo(id), 'movil', ocultas).map((r) => r.texto).join(' · ');
    expect(textos(9, true)).not.toMatch(/fibril/);
    expect(textos(9, true)).toMatch(/no se contrae/);
    expect(textos(7, true)).not.toMatch(/estrech/);
    expect(textos(9, false)).toMatch(/fibrila/);
    expect(textos(7, false)).toMatch(/válvula estrecha/);
  });

  it('el pulmón y los tobillos dicen «=» si no se dibuja líquido ni edema', () => {
    const r = Object.fromEntries(rotulosVista(dibujo(13), 'movil').map((x) => [x.id, x.texto]));
    expect(r.pulmon).toBe('Pulmón =');
    expect(r.pulmon2).toBe('seco');
    expect(dibujo(13).edema > EDEMA_VISIBLE ? r.tobillos : 'Tobillos =').toBe(r.tobillos);
  });

  it('la tira de ritmo agrandada sobre el fondo no se sale de su caja', () => {
    for (const id of [1, 8, 9]) {
      const ri = DISPOSICION.movil.ritmo;
      const xs = [...tiraRitmo(dibujo(id), ri.x + 8, ri.y + 32, ri.w - 16, 1.5).matchAll(/[MLQ]\s*(-?[\d.]+)/g)].map((x) => Number(x[1]));
      expect(Math.max(...xs)).toBeLessThanOrEqual(ri.x + ri.w);
    }
  });
});

describe('revisión del rediseño (R1–R22 y B1–B3 de docs/rediseno/revision-rotulos-fable.md)', () => {
  const texto = (d: ReturnType<typeof dibujo>, dis: Disposicion = 'movil', ocultas = false) =>
    Object.fromEntries(rotulosVista(d, dis, ocultas).map((x) => [x.id, x.texto]));
  const extremo = calcularDibujo(Object.fromEntries(m.nodos.map((n) => [n.id, 1])), { estenosisAortica: 1, fibrilacionAuricular: 1 }, 'estable');

  it('R1: «hasta dónde se vacía» queda dentro de la cavidad llena (la base baja hacia la punta)', () => {
    for (const id of [1, 3, 5, 9]) {
      const d = dibujo(id);
      const c = centroSistole(d);
      expect(c, `caso ${id}`).toBeGreaterThanOrEqual(0);
      expect(c + d.ry * d.sSist, `caso ${id}: la punta`).toBeLessThanOrEqual(d.ry);
    }
  });

  it('R3: la pared del corte es fija; la presión es un halo, solo si sube', () => {
    expect(dibujo(5).haloPresion).toBeGreaterThan(0);
    expect(normal.haloPresion).toBe(0);
    expect(vista.propiedades.some((p) => p.nodo === 'pam' && /Halo/.test(p.propiedad))).toBe(true);
  });

  it('R4: en el escritorio la válvula lleva siempre su nombre; en el móvil, solo estrecha y fuera del reto', () => {
    expect(texto(dibujo(1), 'escritorio').valvula).toBe('válvula aórtica');
    expect(texto(dibujo(7), 'escritorio').valvula).toBe('válvula aórtica estrecha');
    expect(texto(dibujo(7), 'escritorio', true).valvula).toBe('válvula aórtica');
    expect(texto(dibujo(1)).valvula).toBeUndefined();
    expect(texto(dibujo(7)).valvula).toBe('válvula estrecha');
  });

  it('R6 y R7: «se vacía», con «pared gruesa» y «fibrosis» en ese orden', () => {
    expect(texto(dibujo(3)).ventriculo2).toMatch(/^se vacía \S+ · fibrosis$/);
    expect(texto(dibujo(5)).ventriculo2).toMatch(/^se vacía \S+ · pared gruesa$/);
    expect(texto(extremo).ventriculo2).toBe('se vacía ↑↑ · pared gruesa · fibrosis');
  });

  it('R8: «el chorro» en el móvil; «lo que sale por la válvula» en el escritorio', () => {
    expect(texto(dibujo(3)).gasto2).toBe('el chorro');
    expect(texto(dibujo(3), 'escritorio').gasto2).toBe('lo que sale por la válvula');
  });

  it('R9: «estrechas» o «anchas» delante de la presión, con la flecha de la resistencia', () => {
    expect(texto(dibujo(5)).arterias2).toMatch(/^estrechas · presión /);
    expect(texto(normal).arterias2).toBe('presión =');
    const anchas = calcularDibujo({ rvp: -0.6 }, {}, 'estable');
    expect(texto(anchas).arterias2).toBe('anchas · presión =');
  });

  it('R12: tres estados de los tobillos, como el dibujo (el 13 «algo hinchados»; el 3 y el 11, «edemas»)', () => {
    expect(texto(dibujo(13)).tobillos2).toBe('algo hinchados');
    for (const id of [3, 11]) expect(texto(dibujo(id)).tobillos2).toBe('edemas');
    expect(texto(dibujo(1)).tobillos2).toBe('sin edemas');
  });

  it('R16: el crédito dice que la licencia es del fondo, con su versión', () => {
    expect(CREDITO).toBe('Fondo anatómico: Z-Anatomy, a partir de BodyParts3D · CC BY-SA 4.0');
    expect(CREDITO_MOVIL).toBe('Fondo: Z-Anatomy · CC BY-SA 4.0');
  });

  it('B1: el test de rótulos ve los textos más largos de la revisión', () => {
    const todos = new Set<string>();
    for (const c of m.casos) for (const ocultas of [false, true]) for (const r of rotulosVista(dibujo(c.id), 'movil', ocultas)) todos.add(r.texto);
    for (const r of rotulosVista(extremo, 'movil')) todos.add(r.texto);
    for (const t of ['se vacía ↑↑ · pared gruesa · fibrosis', 'estrechas · presión ↑↑', 'Ritmo ↑↑ · irregular', 'algo hinchados', 'no se contrae', 'válvula estrecha'])
      expect(todos.has(t), t).toBe(true);
  });
});

describe('latido con fases (rediseño, 4 dic 2026)', () => {
  const valorEn = (l: Fotograma[], t: number, campo: 'transform' | 'opacity' | 'strokeDashoffset') => {
    let v = l[0][campo];
    for (const x of l) if (x.offset <= t) v = x[campo];
    return v;
  };
  const escalaEn = (l: Fotograma[], t: number) => Number(/scale\(([\d.]+)\)/.exec(String(valorEn(l, t, 'transform')))![1]);

  it('la aurícula se contrae antes que el ventrículo, y la cavidad llega a «hasta dónde se vacía» en la sístole', () => {
    const d = dibujo(1);
    const f = fasesLatido(d);
    const total = 6;
    // La contracción de la aurícula, al final del intervalo; la sístole, al principio del siguiente.
    const tAuricula = f.auricula.find((x) => x.transform!.includes(`scale(${FASES.contraccionAuricula})`))!.offset;
    expect(tAuricula).toBeCloseTo((1 - 0.04) / total, 2);
    expect(escalaEn(f.cavidad, (FASES.eyeccion + 0.01) / total)).toBe(d.sSist);
    expect(escalaEn(f.cavidad, (1 - 0.001) / total)).toBeGreaterThan(escalaEn(f.cavidad, (FASES.llenadoRapido + 0.01) / total));
  });

  it('la pared engrosa en la sístole: encoge menos que la cavidad y gira', () => {
    const f = fasesLatido(dibujo(3));
    expect(f.pared.some((x) => /rotate\(-3\.5deg\)/.test(x.transform!))).toBe(true);
    expect(dibujo(3).sPared).toBeGreaterThan(dibujo(3).sSist);
  });

  it('los velos se abren en la eyección y se cierran en la diástole; con estenosis, giran menos', () => {
    const d = dibujo(1);
    const f = fasesLatido(d);
    expect(valorEn(f.velo, 0.2 / 6, 'transform')).toBe('rotate(0deg)');
    expect(valorEn(f.velo, 0.8 / 6, 'transform')).toBe(`rotate(${d.cierreVelos}deg)`);
    expect(d.cierreVelos).toBeGreaterThan(0);
    expect(dibujo(7).cierreVelos).toBeLessThan(d.cierreVelos);
    expect(giroCierre(APERTURA, 8)).toBeGreaterThan(giroCierre(APERTURA * 0.25, 16));
  });

  it('la onda recorre la aorta en cada sístole y su largo es el gasto', () => {
    const f = fasesLatido(dibujo(1));
    expect(f.onda.filter((x) => x.opacity === 1)).toHaveLength(6);
    expect(f.onda.some((x) => x.strokeDashoffset === `${-LARGO_AORTA}px`)).toBe(true);
    expect(LARGO_AORTA).toBeGreaterThan(200);
    expect(dibujo(1).chorro).toBeLessThan(normal.chorro);
    expect(dibujo(13).chorro).toBeGreaterThan(normal.chorro);
    expect(dibujo(7).anchoOnda).toBeLessThan(normal.anchoOnda);
  });

  it('la mitral se abre en el llenado y se cierra en la sístole, en fase con la aórtica', () => {
    for (const id of [1, 3, 5, 8]) {
      const d = dibujo(id);
      const f = fasesLatido(d);
      const total = d.RR.reduce((a, b) => a + b, 0);
      const s0 = Math.min(d.RR[0], 1);
      const en = (x: number) => (x * s0) / total;
      d.camaras.valvas.forEach((v, i) => {
        const l = f.valvas[i];
        expect(Math.abs(v.abrir), `${id}: la valva ${i} gira`).toBeGreaterThan(20);
        // Cerrada en la contracción isovolumétrica y en la eyección, cuando la aórtica está abierta.
        expect(valorEn(l, en(FASES.isovolumetrica / 2), 'transform')).toBe('rotate(0deg)');
        expect(valorEn(l, en((FASES.isovolumetrica + FASES.eyeccion) / 2), 'transform')).toBe('rotate(0deg)');
        expect(valorEn(f.velo, en((FASES.isovolumetrica + FASES.eyeccion) / 2), 'transform')).toBe('rotate(0deg)');
        // Abierta del todo en el llenado rápido, con la aórtica cerrada.
        expect(valorEn(l, en(FASES.relajacion + FASES.abreMitral + 0.01), 'transform')).toBe(`rotate(${v.abrir}deg)`);
        expect(valorEn(f.velo, en(FASES.relajacion + FASES.abreMitral + 0.01), 'transform')).toBe(`rotate(${d.cierreVelos}deg)`);
      });
      // Las dos valvas se abren hacia lados opuestos.
      expect(Math.sign(d.camaras.valvas[0].abrir)).not.toBe(Math.sign(d.camaras.valvas[1].abrir));
    }
  });

  it('la aurícula es una cámara apoyada en el anillo mitral y lo sigue en el latido', () => {
    for (const id of [1, 3, 5, 9, 13]) {
      const d = dibujo(id);
      const c = d.camaras;
      // El techo, el anillo y el origen de la contracción, en la misma recta: el anillo queda donde lo deja la pared.
      const f = fasesLatido(d);
      for (const [i, x] of f.pared.entries()) {
        const k = Number(/scale\(([\d.]+)\)/.exec(x.transform!)![1]);
        const kA = Number(/scale\(([\d.]+)\)/.exec(f.auricula[i].transform!)![1]);
        expect(kA, `${id}`).toBeCloseTo(1 + (c.m * (1 - k)) / c.h, 2);
        expect(f.auricula[i].offset).toBe(x.offset);
      }
      expect(d.contornoA).not.toMatch(/NaN/);
      expect(d.interiorA).not.toMatch(/NaN/);
      // Más grande con más presión de llenado (rA), como el círculo de la IC5.
    }
    expect(dibujo(5).camaras.h).toBeGreaterThan(normal.camaras.h);
  });

  it('con fibrilación: sin contracción de la aurícula, intervalos irregulares y llenado sin ella', () => {
    const f = fasesLatido(dibujo(8));
    expect(f.auricula.some((x) => x.transform!.includes(`scale(${FASES.contraccionAuricula})`))).toBe(false);
    const sistoles = f.onda.filter((x) => x.opacity === 1).map((x) => x.offset);
    const intervalos = sistoles.slice(1).map((x, i) => x - sistoles[i]);
    expect(Math.max(...intervalos) - Math.min(...intervalos)).toBeGreaterThan(0.05);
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
