import { simular, type Resultado } from '../../motor/motor';
import type { Modelo } from '../../motor/tipos';
import type { Comparacion, Situacion } from './casos-tratamiento';

/**
 * Fase IC6b: las comparaciones de la tabla de tratamientos (`comparaciones`)
 * con el motor (desde la IC7b, también las de la sesión de ejercicio, con su
 * momento). Las usan los tests y la calibración. `margen`: cuánto le sobra
 * (positivo) o le falta (negativo) para cumplirse.
 */
export function simularSituacion(m: Modelo, s: Situacion): Resultado {
  if ('entradas' in s) return simular(m, s.entradas, s.escala, { partida: s.partida });
  const c = m.casos.find((x) => x.id === s.caso);
  if (!c) throw new Error(`No hay caso ${s.caso}`);
  const e = c.esperado[s.expectativa ?? 0];
  const r = simular(m, { ...c.causas, ...c.farmacos, ...c.ejercicio, ...e.ajustes }, e.escala, { partida: e.partida, variantes: c.variantes, momento: e.momento });
  if ('sinSesionDe' in s) {
    if (!r.sinSesion) throw new Error(`El caso ${s.caso} no está en la sesión de un tema con lo de encima`);
    return { ...r, valores: r.sinSesion };
  }
  if (!s.partidaDe) return r;
  if (!r.base) throw new Error(`El caso ${s.caso} no está en «horas» ni en la sesión: no tiene partida`);
  return { ...r, valores: r.base };
}

export function compararSituaciones(m: Modelo, comp: Comparacion): { a: number; b: number; ok: boolean; margen: number } {
  // Fase IC7b: con `subida`, lo que sube cada situación desde su reposo (la sesión, desde el paciente antes de moverse).
  const valor = (s: Situacion) => {
    const r = simularSituacion(m, s);
    if (!comp.subida) return r.valores[comp.nodo];
    if (!r.base) throw new Error(`${comp.texto}: la situación no tiene reposo`);
    return r.valores[comp.nodo] - r.base[comp.nodo];
  };
  const a = valor(comp.a);
  const b = valor(comp.b);
  const margen = {
    menor: b - comp.dif - a,
    mayor: a - b - comp.dif,
    noMenor: a - (b - comp.dif),
    noMayor: b + comp.dif - a,
    igual: comp.dif - Math.abs(a - b),
  }[comp.tipo];
  // «menor» y «mayor» con dif 0 piden una diferencia de verdad; los demás aceptan el borde.
  const ok = comp.tipo === 'menor' || comp.tipo === 'mayor' ? margen > 0 : margen >= -1e-12;
  return { a, b, ok, margen };
}
