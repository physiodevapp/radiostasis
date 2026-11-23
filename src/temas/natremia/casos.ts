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

/**
 * Caso 11: la tabla pide sed «↑» (menos que en el 10) con osmolaridad «↑↑». En el
 * modelo la edad no toca la sed: solo la bebida (121) y la concentración de la
 * orina (220). Con la osmolaridad alta la sed sale «↑↑», y la misma intensidad
 * de la 9 tiene que dar sed «↑↑» con osmolaridad «= o ↑» en la diabetes
 * insípida (caso 2). Hace falta una relación nueva (edad ⊗ 9): decisión de Edu.
 */
/**
 * Caso 1 en días: la tabla pide diuresis «↓», y el caso 10 en estado estable
 * «↓↓». En días el SIADH tiene la ADH al máximo y todavía no hay escape (la 75
 * es de estado estable), así que su reabsorción de agua es mayor que en la falta
 * de agua, y su orina tiene que bajar al menos lo mismo. Las dos flechas no
 * caben con ninguna intensidad: decisión de Edu (propuesta: «↓ o ↓↓» en días).
 */
const DIURESIS_SIADH = 'Con la ADH al máximo y sin escape, la orina baja al menos como en la falta de agua (caso 10, ↓↓); propuesta: «↓ o ↓↓»';

/**
 * Caso 5: la tabla pide sodio urinario «↓↓», y en la diabetes insípida central
 * (caso 2) «↓». En el modelo, sin flujo de sodio, el sodio urinario solo baja
 * por la orina diluida (230), y la orina más diluida posible es la del caso 2
 * (sin ADH). Para que el 5 baje más, la dieta pobre en solutos tendría que
 * bajar también el sodio que entra (la parte de T16 que no se aplicó por falta
 * de frase en PubMed): decisión de Edu (o aceptar «↓ o ↓↓»).
 */
const SODIO_U_SOLUTOS = 'Sin flujo de sodio, el sodio urinario solo baja por la orina diluida, y la más diluida es la del caso 2 (↓); haría falta que la dieta pobre en solutos bajara la sal';

/**
 * Caso 9: la tabla pide sodio urinario «=». En el modelo, sin flujo de sodio en
 * estado estable, el sodio urinario sigue a la reabsorción de agua (230), que
 * sube con la ADH «↑». Con la misma 230, el caso 5 pide «↓↓» y el 10, ADH «↑↑»
 * con una osmolaridad parecida a la del 9: no cabe con ninguna intensidad. La
 * orina abundante de la diuresis osmótica diluye el sodio, pero el modelo no lo
 * ve: haría falta una relación hiperglucemia → sodio urinario (−), o aceptar «= o ↑».
 */
const SODIO_U_GLUCOSA = 'El sodio urinario sigue a la ADH «↑»; la dilución por la diuresis osmótica no está en el modelo (haría falta glucosa → sodio urinario, −)';

/**
 * Caso 9: la tabla pide ADH «↑», y el caso 10 «↑↑». La ADH del 9 suma el
 * estímulo osmótico (osmolaridad «↑↑», como en el 10) y el de volumen (volumen
 * circulante efectivo «↓»), mientras que en el 10 en estado estable el volumen
 * ya se ha corregido. Con la misma 8 y la misma 63 la ADH del 9 no puede quedar
 * por debajo de la del 10: decisión de Edu (propuesta: «↑ o ↑↑»).
 */
const ADH_GLUCOSA = 'Suma el estímulo osmótico (como el caso 10, ↑↑) y el de volumen; no puede quedar por debajo del 10. Propuesta: «↑ o ↑↑»';

/**
 * Caso 6 sin agua (días): la tabla pide natremia y osmolaridad «↑», y la falta
 * de agua sola (caso 10 en días) «↑↑». Por la convención isotónica, lo que se
 * pierde por el tubo digestivo no cambia la natremia, y en días el sodio apenas
 * se ha movido: sin agua, el 6 sube como el 10. La lección (hiponatremia si se
 * bebe, hipernatremia si no) se cumple; decisión de Edu: aceptar «↑ o ↑↑».
 */
const VOMITOS_SIN_AGUA = 'Por la convención isotónica la pérdida no cambia la natremia: sin agua sube como en el caso 10 (↑↑). Propuesta: «↑ o ↑↑»';

/**
 * Caso 6: la tabla pide sed «↑» con diuresis «↓». En estado estable lo que se
 * bebe (sed) iguala lo que se orina más lo que se pierde (202), y por la
 * convención isotónica la 202 vale lo mismo que la 206, que no puede superar lo
 * que el riñón recupera de sodio (205). Con la ADH «↑» la orina baja, y la sed
 * queda en «=» o ligeramente por debajo. Decisión de Edu: aceptar «= o ↑», o
 * que las pérdidas digestivas lleven más agua que sodio (romper la convención
 * isotónica para la diarrea, que lleva 40–60 mmol/L: PMID 2701836).
 */
const SED_VOMITOS = 'La sed iguala la orina más las pérdidas (convención isotónica, limitada por la 205); con ADH ↑ y orina ↓ queda en «=». Propuesta: «= o ↑»';

const SED_MAYOR = 'La edad no frena la sed en el modelo (solo la bebida, 121); haría falta una relación edad ⊗ 9 (PMID 6472364)';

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
      { escala: 'dias', valores: { volCerebro: '↑↑', diuresis: '↓' }, pendientes: { diuresis: DIURESIS_SIADH } },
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
      { ...estable(fila(['↑', ['=', '↓'], '=', '=', '↓↓', '↓↓', ['=', '↑']], ['↓↓', '↓', '=', '=', '↓↓', '↓↓', '↑', '=', '='])), pendientes: { sodioU: SODIO_U_SOLUTOS } },
      { escala: 'dias', valores: { volCerebro: '↑↑' } },
    ],
    nota: 'El riñón no elimina agua pura: cada litro de orina necesita un mínimo de solutos. Quien come muy poco excreta pocos solutos al día y, aunque su orina sea lo más diluida posible, solo puede eliminar unos pocos litros. Si bebe más que eso, el agua se queda.',
  },
  {
    id: 6, nombre: 'Vómitos o diarrea', causas: { perdidasDigestivas: 1 },
    esperado: [
      { ...estable(fila([['=', '↓'], ['↓', '↓↓'], '↓↓', '↓↓', '↓', '↓', ['=', '↑']], ['↑', '↑', '↑↑', '↑↑', '↑', '↓↓', '↓', '↓', '↑'])), pendientes: { sed: SED_VOMITOS } },
      { escala: 'dias', ajustes: SIN_AGUA, condicion: 'sin agua', valores: { natremia: '↑', osmP: '↑' }, pendientes: { natremia: VOMITOS_SIN_AGUA, osmP: VOMITOS_SIN_AGUA } },
    ],
    nota: 'El líquido que se pierde lleva menos sodio que el plasma: por sí sola, la pérdida no baja la natremia. Baja porque, con poco volumen, la ADH se libera aunque la natremia sea baja y el agua que se bebe se queda. Con vómitos, el sodio urinario puede salir alto.',
  },
  {
    id: 7, nombre: 'Insuficiencia cardíaca o cirrosis', causas: { icCirrosis: 1 },
    esperado: [
      estable(fila(['↑↑', '↑↑', '↑↑', '↓', '↓', '↓', '='], ['↑', '↑', '↑↑', '↑↑', '↑', '↓↓', '↓', ['=', '↓'], ['=', '↑']])),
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
      estable(fila([['=', '↓'], '↓', '↓', '↓', '↓', '↓', ['=', '↑']], ['↑', ['=', '↑'], '↑↑', '↓↓', '↑', '↑', ['=', '↓'], '↑', ['=', '↑']])),
    ],
    nota: 'Sin aldosterona el riñón pierde sodio aunque falte volumen: sodio urinario alto y potasio alto. Sin cortisol, además, la ADH sube. Más que sed, lo típico es el apetito por la sal.',
  },
  {
    id: 9, nombre: 'Hiperglucemia', causas: { hiperglucemia: 1 },
    esperado: [
      { ...estable(fila(['↓', ['=', '↓'], '↓', '↓', ['=', '↓'], '↑↑', ['=', '↓']], ['↑', '↑↑', '↑', '↑', ['=', '↑'], '=', '↑↑', '=', ['=', '↑']])), pendientes: { sodioU: SODIO_U_GLUCOSA, adh: ADH_GLUCOSA } },
      { escala: 'minutos', valores: { natremia: '↓', volCerebro: '↓↓' } },
    ],
    nota: 'La glucosa saca agua de las células y diluye el sodio: sodio bajo con osmolaridad alta. Si la hiperglucemia se mantiene, la orina arrastra más agua que sodio y la natremia vuelve a subir: puede acabar normal o alta con mucha agua perdida. Si la osmolaridad fuera normal, el sodio bajo sería un artefacto del laboratorio (pseudohiponatremia). Sin insulina, el potasio sale de las células: en sangre puede estar normal o alto aunque falte en el cuerpo.',
  },
  {
    id: 10, nombre: 'Falta de agua', causas: { accesoAgua: -1 },
    esperado: [
      estable(fila(['↓↓', ['=', '↑'], ['=', '↓'], ['=', '↓'], '↑↑', '↑↑', ['=', '↓']], ['↑↑', '↑↑', ['=', '↑'], ['=', '↑'], '↑↑', ['=', '↑'], '↓↓', '=', ['=', '↑']])),
      { escala: 'dias', valores: fila(['↓↓', '=', '↓', '↓', '↑↑', '↑↑', '↓↓'], ['↑↑', '↑↑', '↑', '↑', '↑↑', ['=', '↑'], '↓↓', '=', '↑']) },
    ],
    nota: 'Falta agua, no sodio: la natremia sube y el agua sale de las células. El volumen extracelular baja poco, porque solo un tercio del agua perdida era suya.',
  },
  {
    id: 11, nombre: 'Falta de agua en el mayor', causas: { accesoAgua: -0.5, edad: 1 },
    esperado: [
      {
        ...estable(fila(['↓↓', ['=', '↑'], ['=', '↓'], ['=', '↓'], '↑↑', '↑↑', ['=', '↓']], ['↑↑', '↑', ['=', '↑'], ['=', '↑'], '↑', ['=', '↑'], '↓↓', '=', ['=', '↑']])),
        pendientes: { sed: SED_MAYOR },
      },
      { escala: 'dias', valores: fila(['↓↓', '=', '↓', '↓', '↑↑', '↑↑', '↓'], ['↑↑', '↑', '↑', '↑', '↑', ['=', '↑'], '↓↓', '=', '↑']), pendientes: { sed: SED_MAYOR } },
      { escala: 'estable', ajustes: { edad: 0 }, condicion: 'con edad 0', valores: { natremia: '↑' } },
    ],
    nota: 'La persona mayor nota menos la sed y concentra peor la orina: con la misma falta de agua, la natremia sube más.',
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
      estable(fila([['=', '↓'], '↓', ['=', '↓'], ['=', '↓'], '=', '=', '='], ['=', '=', '↑', '↑', '=', '↓', '=', '=', '='])),
    ],
  },
  {
    id: 14, nombre: 'Control: edad sola', causas: { edad: 1 },
    esperado: [
      estable(fila(['=', '=', '=', '=', '=', '=', '='], ['=', '=', '=', '=', '=', '=', '=', '=', '='])),
    ],
  },
];
