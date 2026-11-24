import type { Caso, Esperado, Expectativa } from '../../motor/tipos';

/**
 * Los 14 casos de docs/natremia/propuesta-modelo.md (v0.2, «Casos y resultados
 * esperados»): 12 de enseñanza y 2 de control. La primera expectativa de cada
 * caso es la de la tabla (estado estable); las siguientes son los paréntesis
 * («↑↑ en días», «sin agua»…). Es la batería de tests del tema.
 *
 * «Sin agua» se comprueba en «días», por la regla del estado estable: nadie
 * vive en estado estable sin agua. Por lo mismo, los casos 10 y 11 tienen dos
 * filas, su estado estable y sus días, que son los que enseñan.
 */

/** Columnas de las dos tablas, en orden. */
const VOLUMEN = ['agua', 'sodio', 'vec', 'vce', 'natremia', 'osmP', 'volCerebro'] as const;
const HORMONAS = ['adh', 'sed', 'renina', 'aldo', 'osmU', 'sodioU', 'diuresis', 'potasio', 'creatinina'] as const;

const SIN_AGUA = { accesoAgua: -1 };
const TOPE_SIN_AGUA = { agua: 'Sin agua (o con muy poca) el agua corporal sigue bajando: el tope es parte de la lección' };

/**
 * Celdas que quedan para la recalibración D9 (docs/natremia/revision-n3-fable.md,
 * apartado 5). Las demás pendientes de la N3 se resolvieron el 24 nov 2026 con
 * las decisiones D1–D8 de Edu: cambios de la tabla y las relaciones 233–236.
 */
const RECALIBRACION_SED_IC = 'Para la recalibración D9: la sed por volumen se anula con la osmolaridad baja y la 31 quedó en 0,1. Objetivo «↑»; si no sale, «= o ↑» (D8)';
const RECALIBRACION_SUPRARRENAL = 'Para la recalibración D9: la 34 y la 36 vuelven a 1 (D7) y el riñón retiene algo más de sodio; se queda a una centésima de la frontera';
const RECALIBRACION_SODIO_U = 'Para la recalibración D9: la 34 y la 36 vuelven a 1 (D7) y la 63 baja a 1,7 (D6); el sodio urinario se queda a una centésima de «=»';

function fila(volumen: Esperado[], hormonas: Esperado[]): Record<string, Esperado> {
  const v: Record<string, Esperado> = {};
  VOLUMEN.forEach((id, i) => (v[id] = volumen[i]));
  HORMONAS.forEach((id, i) => (v[id] = hormonas[i]));
  return v;
}

const estable = (valores: Record<string, Esperado>): Expectativa => ({ escala: 'estable', valores });

export const casos: Caso[] = [
  {
    id: 1, nombre: 'SIADH', causas: { adhAutonoma: 1 },
    esperado: [
      estable(fila(['↑', ['=', '↓'], ['=', '↑'], ['=', '↑'], '↓↓', '↓↓', ['=', '↑']], ['↑↑', '↓', ['=', '↓'], ['=', '↓'], ['↑', '↑↑'], '↑', ['=', '↓'], '=', '='])),
      { escala: 'dias', valores: { volCerebro: '↑↑', diuresis: ['↓', '↓↓'] } },
    ],
    nota: 'En el SIADH el riñón retiene agua, no sodio. Dos tercios de esa agua entran en las células y, además, el riñón «escapa»: elimina algo de sodio y responde menos a la ADH. Por eso la natremia baja mucho y no hay edemas.',
  },
  {
    id: 2, nombre: 'Diabetes insípida central', causas: { adhAutonoma: -1 },
    esperado: [
      estable(fila([['=', '↓'], '=', ['=', '↓'], ['=', '↓'], ['=', '↑'], ['=', '↑'], '='], ['↓↓', '↑↑', ['=', '↑'], ['=', '↑'], '↓↓', '↓', '↑↑', '=', '='])),
      { escala: 'dias', ajustes: SIN_AGUA, condicion: 'sin agua', valores: { agua: '↓↓', vec: '↓', natremia: '↑↑', volCerebro: '↓↓', creatinina: '↑' } },
    ],
    nota: 'Sin ADH se orina mucho, pero la sed lo compensa: mientras haya agua, la natremia apenas sube. El problema empieza cuando no se puede beber.',
    topes: TOPE_SIN_AGUA,
  },
  {
    id: 3, nombre: 'Diabetes insípida nefrogénica', causas: { diNefrogenica: 1 },
    esperado: [
      estable(fila([['=', '↓'], '=', ['=', '↓'], ['=', '↓'], ['=', '↑'], ['=', '↑'], '='], ['↑', '↑↑', ['=', '↑'], ['=', '↑'], '↓↓', '↓', '↑↑', '=', '='])),
    ],
    nota: 'La diabetes insípida nefrogénica se parece a la central en todo menos en la ADH, que está alta: el riñón no responde a ella. Con agua a su alcance, la sed compensa.',
  },
  {
    id: 4, nombre: 'Polidipsia primaria', causas: { polidipsia: 1 },
    esperado: [
      estable(fila([['=', '↑'], '=', '=', '=', ['=', '↓'], ['=', '↓'], '='], [['↓', '↓↓'], '↓', ['=', '↓'], ['=', '↓'], '↓↓', '↓', '↑↑', '=', '='])),
    ],
    nota: 'Se bebe sin sed. El riñón sano elimina el exceso con una orina muy diluida y la natremia apenas baja; por eso la sed y la ADH están frenadas.',
  },
  {
    id: 5, nombre: 'Dieta pobre en solutos con mucha bebida', causas: { polidipsia: 0.6, dietaSolutos: 1 },
    esperado: [
      estable(fila(['↑', ['=', '↓'], '=', '=', '↓↓', '↓↓', ['=', '↑']], ['↓↓', '↓', '=', '=', '↓↓', ['↓', '↓↓'], ['=', '↑'], '=', '='])),
      { escala: 'dias', valores: { volCerebro: '↑↑' } },
    ],
    nota: 'El riñón no elimina agua pura: cada litro de orina necesita un mínimo de solutos. Quien come muy poco excreta pocos solutos al día y, aunque su orina sea lo más diluida posible, solo puede eliminar unos pocos litros. Si bebe más que eso, el agua se queda.',
  },
  {
    id: 6, nombre: 'Vómitos o diarrea', causas: { perdidasDigestivas: 1 },
    esperado: [
      {
        ...estable(fila([['=', '↓'], ['↓', '↓↓'], '↓↓', '↓↓', '↓', ['↓', '↓↓'], ['=', '↑']], ['↑', ['=', '↑'], '↑↑', '↑↑', '↑', '↓↓', '↓', '↓', '↑'])),
        pendientes: { vce: RECALIBRACION_SUPRARRENAL, aldo: RECALIBRACION_SUPRARRENAL },
      },
      { escala: 'dias', ajustes: SIN_AGUA, condicion: 'sin agua', valores: { natremia: ['↑', '↑↑'], osmP: ['↑', '↑↑'] } },
    ],
    nota: 'El líquido que se pierde lleva menos sodio que el plasma: por sí sola, la pérdida no baja la natremia. Baja porque, con poco volumen, la ADH se libera aunque la natremia sea baja y el agua que se bebe se queda. Con vómitos, el sodio urinario puede salir alto. Con la osmolaridad baja, la ADH debería estar frenada y la orina muy diluida. No lo están: una ADH «normal» aquí es inadecuadamente normal. Las flechas comparan con una persona sana, no con lo que tocaría.',
    topes: TOPE_SIN_AGUA,
  },
  {
    id: 7, nombre: 'Insuficiencia cardíaca o cirrosis', causas: { icCirrosis: 1 },
    esperado: [
      { ...estable(fila(['↑↑', '↑↑', '↑↑', '↓', '↓', '↓', '='], ['↑', '↑', '↑↑', '↑↑', '↑', '↓↓', '↓', ['=', '↓'], ['=', '↑']])), pendientes: { sed: RECALIBRACION_SED_IC } },
    ],
    nota: 'Hay sodio y agua de sobra, pero no llenan las arterias: el riñón «cree» que falta volumen y retiene más agua que sodio. Por eso hay edemas y, a la vez, sodio bajo.',
    topes: {
      agua: 'Retención mantenida (paciente descompensado): el agua sigue subiendo hasta el tope',
      sodio: 'Retención mantenida (paciente descompensado): el sodio sigue subiendo hasta el tope',
    },
  },
  {
    id: 8, nombre: 'Insuficiencia suprarrenal primaria', causas: { suprarrenal: 1 },
    esperado: [
      {
        ...estable(fila([['=', '↓'], ['↓', '↓↓'], ['↓', '↓↓'], '↓', ['↓', '↓↓'], ['↓', '↓↓'], ['=', '↑']], ['↑', ['↓', '='], '↑↑', '↓↓', ['=', '↑'], ['=', '↑'], ['=', '↓'], '↑', ['=', '↑']])),
      },
    ],
    nota: 'Sin aldosterona el riñón pierde sodio aunque falte volumen: el sodio urinario no baja y el potasio sube. Sin cortisol, además, la ADH sube. Más que sed, lo típico es el apetito por la sal. El sodio y la osmolaridad de la orina pueden salir normales. Con poco volumen y la osmolaridad baja deberían estar bajos: son inadecuadamente normales. Las flechas comparan con una persona sana, no con lo que tocaría.',
  },
  {
    id: 9, nombre: 'Hiperglucemia', causas: { hiperglucemia: 1 },
    esperado: [
      estable(fila(['↓', ['=', '↓'], '↓', '↓', ['=', '↓'], '↑↑', ['=', '↓']], ['↑', '↑↑', '↑', '↑', ['=', '↑'], '=', '↑↑', '=', ['=', '↑']])),
      { escala: 'minutos', valores: { natremia: '↓', volCerebro: ['↓', '↓↓'] } },
    ],
    nota: 'La glucosa saca agua de las células y diluye el sodio: sodio bajo con osmolaridad alta. Si la hiperglucemia se mantiene, la orina arrastra más agua que sodio y la natremia vuelve a subir: puede acabar normal o alta con mucha agua perdida. Si la osmolaridad fuera normal, el sodio bajo sería un artefacto del laboratorio (pseudohiponatremia). Sin insulina, el potasio sale de las células: en sangre puede estar normal o alto aunque falte en el cuerpo.',
  },
  {
    id: 10, nombre: 'Falta de agua', causas: { accesoAgua: -1 },
    esperado: [
      estable(fila(['↓↓', ['=', '↑'], ['=', '↓'], ['=', '↓'], '↑↑', '↑↑', ['=', '↓']], ['↑↑', '↑↑', ['=', '↑'], ['=', '↑'], '↑↑', ['=', '↑'], '↓↓', '=', ['=', '↑']])),
      { escala: 'dias', valores: fila(['↓↓', '=', '↓', '↓', '↑↑', '↑↑', '↓↓'], ['↑↑', '↑↑', '↑', '↑', '↑↑', ['=', '↑'], '↓↓', '=', '↑']), pendientes: { sodioU: RECALIBRACION_SODIO_U } },
    ],
    nota: 'Falta agua, no sodio: la natremia sube y el agua sale de las células. El volumen extracelular baja poco, porque solo un tercio del agua perdida era suya.',
    topes: TOPE_SIN_AGUA,
  },
  {
    id: 11, nombre: 'Falta de agua en el mayor', causas: { accesoAgua: -0.5, edad: 1 },
    esperado: [
      {
        ...estable(fila(['↓↓', ['=', '↑'], ['=', '↓'], ['=', '↓'], '↑↑', '↑↑', ['=', '↓']], ['↑↑', ['↑', '↑↑'], ['=', '↑'], ['=', '↑'], '↑', ['=', '↑'], '↓↓', '=', ['=', '↑']])),
      },
      { escala: 'dias', valores: fila(['↓↓', '=', '↓', '↓', '↑↑', '↑↑', ['↓', '↓↓']], ['↑↑', ['↑', '↑↑'], '↑', '↑', '↑', ['↓', '='], '↓↓', '=', '↑']) },
      { escala: 'estable', ajustes: { edad: 0 }, condicion: 'con edad 0', valores: { natremia: '↑' } },
    ],
    nota: 'La persona mayor nota menos la sed y concentra peor la orina: con la misma falta de agua, la natremia sube más.',
    topes: TOPE_SIN_AGUA,
  },
  {
    id: 12, nombre: 'Dieta alta en sal', causas: { sal: 1 },
    esperado: [
      estable(fila([['=', '↑'], '↑', '↑', '↑', ['=', '↑'], ['=', '↑'], '='], [['=', '↑'], ['=', '↑'], '↓', '↓', ['=', '↑'], '↑↑', ['=', '↑'], '=', '='])),
    ],
    nota: 'La sal cambia el volumen, no la natremia: da sed, se bebe, y el sodio queda casi igual en más líquido.',
  },
  {
    id: 13, nombre: 'Control: dieta baja en sal', causas: { sal: -1 },
    esperado: [
      {
        ...estable(fila([['=', '↓'], '↓', ['=', '↓'], ['=', '↓'], '=', '=', '='], [['=', '↓'], '=', '↑', '↑', ['=', '↓'], ['↓', '↓↓'], '=', '=', '='])),
      },
    ],
  },
  {
    id: 14, nombre: 'Control: edad sola', causas: { edad: 1 },
    esperado: [
      estable(fila(['=', '=', '=', '=', '=', '=', '='], ['=', '=', '=', '=', '=', '=', '=', '=', '='])),
    ],
  },
];
