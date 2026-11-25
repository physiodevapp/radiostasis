import { AGUA_HIPERTONICO, PESO_AGUA_NATREMIA } from '../../fisiologia/tratamientos';
import type { Ajuste } from '../../motor/ajustes';

/**
 * Calibración del tema de natremia (fase N3). Cada ajuste cambia una intensidad
 * de partida (la de la propuesta v0.2, en la biblioteca común o en los cambios
 * del tema) para que pasen los 14 casos, con su motivo. Edu los revisa en la
 * tabla de docs/natremia/calibracion.md. Se buscaron con `npm run calibrar --
 * natremia` (estrategia evolutiva) después de razonar a mano el balance de agua;
 * «en el límite de la búsqueda» quiere decir que el peso llegó al máximo que
 * prueba el calibrador (3).
 *
 * 24 nov 2026, recalibración D9 (docs/natremia/revision-n3-fable.md, apartado 5):
 * la 15 vuelve a 1, la 216 y la 64 por encima de 0 no pasan de 1, natremia y
 * osmolaridad con la misma flecha (210 en 1,12), margen de 0,03 en las celdas de
 * una sola flecha, horizonte de «días» 0,45 y umbral de la 77 en −0,2.
 */
export const ajustes: Ajuste[] = [
  { n: 13, campo: 'intensidad', antes: 1, despues: 1.31, motivo: 'Balance de agua: lo que se bebe iguala lo que se orina. En un acumulador el peso solo cuenta frente a los demás (D10): la 13 frente a la 19 (1,51) decide cuánta sed hace falta para igualar la orina abundante de la diabetes insípida sin que suba la natremia (casos 2 y 3). Recalibración D9: con la 15 en 1 y la 210 en 1,12, 1,31' },
  { n: 67, campo: 'intensidad', antes: 1, despues: 2.68, motivo: 'La falta de agua tiene que vaciar el agua corporal en «días» (casos 10 y 11, agua «↓↓») antes de que el riñón recupere el sodio. Con el horizonte de «días» en 0,45 (D9) ya no hace falta llegar al máximo de la búsqueda (3)' },
  { n: 121, campo: 'intensidad', antes: 0.5, despues: 1.26, motivo: 'Con la edad, la misma falta de agua deshidrata bastante más: la natremia del caso 11 es «↑↑» y con la edad en 0 solo «↑». Sube de 1 a 1,26 en la recalibración D9: con la 15 en 1 la falta de acceso ya no deja beber, y la creatinina del caso 11 en días tiene que subir «↑» con margen' },
  { n: 201, campo: 'intensidad', antes: 0.6, despues: 1.3, motivo: 'La polidipsia tiene que dar diuresis «↑↑» (caso 4) y, con la dieta pobre en solutos, natremia «↓↓» (caso 5)' },
  { n: 19, campo: 'intensidad', antes: 1, despues: 1.51, motivo: 'Balance de agua: con 13 y 19 iguales, lo que se bebe iguala lo que se orina; más fuerte para que la sed compense la orina abundante de la diabetes insípida sin que suba la natremia (casos 2 y 3)' },
  { n: 203, campo: 'intensidad', antes: 0.6, despues: 2.48, motivo: 'Diuresis osmótica de la hiperglucemia: la orina tiene que poder más que la sed para que se pierda agua (caso 9, agua «↓»; PMID 108167, «overwhelming solute diuresis»). Con la 210 en 1,12 (D9) bastaba 2,41; 2,48 da margen a la osmolaridad «↑↑» del caso 9 (E9 de la revisión de la D9)' },
  { n: 204, campo: 'intensidad', antes: 0.6, despues: 0.35, motivo: 'La sal tiene que mover el sodio menos de lo que lo hacen las pérdidas digestivas (204/205 ≈ 0,53, 206/205 ≈ 0,86): dieta baja en sal con natremia «=» (caso 13) y vómitos con volumen «↓↓» (caso 6)' },
  { n: 205, campo: 'intensidad', antes: 1, despues: 0.7, motivo: 'Velocidad con que el riñón recupera el sodio: lo bastante lenta para que en «días» la falta de agua no haya subido todavía el sodio (casos 10 y 11, sodio «=»), y lo bastante rápida para compensar las pérdidas digestivas (caso 6)' },
  { n: 208, campo: 'intensidad', antes: 1.2, despues: 1.21, motivo: 'Ajuste fino: si sobran agua y sodio (caso 7) la natremia baja' },
  { n: 209, campo: 'intensidad', antes: 0.45, despues: 0.43, motivo: 'Ajuste fino de la dilución por la glucosa (caso 9 en minutos, natremia «↓»)' },
  { n: 210, campo: 'intensidad', antes: 1, despues: 1.12, motivo: 'Recalibración D9: sin glucosa, la natremia y la osmolaridad tienen que dar la misma flecha (un test lo vigila). Con 1,65 la osmolaridad amplificaba la natremia («sodio algo bajo, osmolaridad muy baja»). Entre 1,01 y 1,10 las dos fronteras casi coinciden; 1,12 es el máximo que se dejó a la búsqueda. La ganancia que se quita pasa a la 8, la 235, la 9 y la 227' },
  { n: 211, campo: 'intensidad', antes: 1, despues: 0.88, motivo: 'Osmolaridad «↑↑» en la hiperglucemia con natremia «= o ↓» (caso 9). Baja con la 210 (D9): la sed, ahora más sensible (9), ya sube con menos osmolaridad' },
  { n: 212, campo: 'intensidad', antes: 1, despues: 1.17, motivo: 'El sodio pesa más que el agua en el volumen extracelular: en la falta de agua en estado estable el sodio que recupera el riñón queda en «= o ↑» (casos 10 y 11)' },
  { n: 213, campo: 'intensidad', antes: 0.45, despues: 0.48, motivo: 'Ajuste fino: el volumen extracelular baja en la falta de agua en «días» (casos 10 y 11)' },
  { n: 214, campo: 'intensidad', antes: 1, despues: 0.77, motivo: 'Volumen circulante efectivo «↑» con la sal (caso 12) y «↓↓» en los vómitos (caso 6, que la D7 dejó a una centésima y la D9 resuelve)' },
  { n: 215, campo: 'intensidad', antes: 1, despues: 0.5, motivo: 'Con el escape bloqueado del todo (216), las arterias quedaban demasiado vacías en la insuficiencia cardíaca: volumen circulante efectivo «↓» y no «↓↓» (caso 7)' },
  { n: 216, campo: 'intensidad', antes: 0.7, despues: 1, motivo: 'El escape (75) y la 214 fallan del todo en la insuficiencia cardíaca y la cirrosis (PMID 2193561, «impairing normal escape»): con −0,7 la orina no bajaba (caso 7). Recalibración D9: en 1, el bloqueo es total con el mando al máximo; por encima de 1 no tiene sentido' },
  { n: 8, campo: 'intensidad', antes: 1, despues: 0.94, motivo: 'Osmolaridad alta → ADH: «↑» en la diabetes insípida nefrogénica con osmolaridad «= o ↑» (caso 3) y «↑↑» en la falta de agua (caso 10). Sube de 0,65 a 0,94 en la D9 porque la 210 baja: sin ella, la ADH respondía menos que la sed' },
  { n: 235, campo: 'intensidadNegativa', antes: 1, despues: 2.35, motivo: 'Con la osmolaridad baja la ADH se suprime del todo: ADH «↓↓» y orina diluida en la polidipsia y la dieta pobre en solutos (casos 4 y 5). Es el peso que tenía la 8 por debajo de 0 antes de partirla (D6); sube de 1,6 a 2,35 en la D9 porque la 210 baja' },
  { n: 236, campo: 'intensidad', antes: 1, despues: 1.1, motivo: 'Con poco volumen circulante la osmolaridad baja frena menos la ADH, que sube «↑» en los vómitos (caso 6) sin tocar la dieta baja en sal (caso 13). Se dejó libre en la D9 y vuelve a 1,1' },
  { n: 9, campo: 'intensidad', antes: 1, despues: 3, motivo: 'La sed sube «↑↑» en la diabetes insípida con la osmolaridad solo «= o ↑» (casos 2 y 3). Sube de 1,75 a 3 en la D9 porque la 210 baja; es una ganancia de bucle (D10), no una magnitud' },
  { n: 9, campo: 'intensidadNegativa', antes: undefined, despues: 0.86, motivo: 'La sed baja menos de lo que sube (tiene suelo): en el SIADH y en la dieta pobre en solutos la osmolaridad baja «↓↓» y la sed solo «↓» (casos 1 y 5)' },
  { n: 63, campo: 'intensidadNegativa', antes: 1, despues: 1.58, motivo: 'Pasado el umbral (−0,2), la pérdida de volumen libera la ADH aunque la osmolaridad sea baja: ADH «↑» en los vómitos, la insuficiencia cardíaca y la suprarrenal (casos 6, 7 y 8). Con la 236, que quita el freno osmótico, basta 1,58 (antes 2,89 y, tras la D6, 1,7)' },
  { n: 64, campo: 'intensidad', antes: 0.6, despues: 0.44, motivo: 'Con mucho volumen circulante la sed se frena, pero poco. Recalibración D9: la 64 por encima de 0 no pasa de 1 (antes 1,75, al revés de la fisiología); con 0,44 la sal da sed «↑» (caso 12: «da sed, se bebe», D14)' },
  { n: 64, campo: 'intensidadNegativa', antes: undefined, despues: 0.77, motivo: 'Con poco volumen circulante hay sed: «↑» en la insuficiencia cardíaca (caso 7) sin que la dieta baja en sal pase de «=» (caso 13). Ahora la falta de volumen da más sed (0,77) que el exceso la frena (0,44)' },
  { n: 30, campo: 'intensidad', antes: 0.3, despues: 0.08, motivo: 'La angiotensina II apenas cuenta en la ADH: si no, la hiperglucemia y la falta de agua en «días» subían la ADH de más' },
  { n: 31, campo: 'intensidad', antes: 0.3, despues: 0.07, motivo: 'Angiotensina II → sed casi anulada: con la angiotensina alta la sed subía de más en la dieta baja en sal (caso 13). Revisada en la D9: la búsqueda no la sube (con un mínimo de 0,15 empeora el resto) y la sed del caso 7 sale «↑» por el volumen (64) y por la osmolaridad, que ya no baja tanto (210)' },
  { n: 217, campo: 'intensidad', antes: 0.3, despues: 0.15, motivo: 'Ajuste fino de la ADH por las náuseas (caso 6, ADH «↑» con margen)' },
  { n: 11, campo: 'intensidad', antes: 1, despues: 1.26, motivo: 'La ADH tiene que poder concentrar mucho la orina: diuresis «↓↓» en la falta de agua (casos 10 y 11), y la orina más diluida posible sin ADH (casos 2 y 4)' },
  { n: 75, campo: 'intensidad', antes: 0.6, despues: 2.25, motivo: 'Escape fuerte en el SIADH: la orina vuelve a «= o ↓» y el agua retenida queda en «↑», no «↑↑» (caso 1). Ganancia de un bucle (D10); con la D9 basta 2,25 y ya no está en el máximo de la búsqueda (3)' },
  { n: 16, campo: 'intensidad', antes: 1, despues: 1.25, motivo: 'Diuresis «↓↓» en la falta de agua en estado estable (casos 10 y 11)' },
  { n: 232, campo: 'intensidadNegativa', antes: 1, despues: 0.9, motivo: 'Orina máxima sin ADH: la sed la iguala en la diabetes insípida sin que la natremia suba de «= o ↑» (casos 2 y 3)' },
  { n: 18, campo: 'intensidad', antes: 1, despues: 0.92, motivo: 'Osmolaridad urinaria «↑↑» en la falta de agua (caso 10) y solo «↑» en el mayor, que concentra peor (caso 11)' },
  { n: 221, campo: 'intensidad', antes: 0.6, despues: 0.86, motivo: 'Sin solutos el riñón no puede diluir: natremia «↓↓» en el caso 5 con la misma bebida que apenas la baja en el 4' },
  { n: 21, campo: 'intensidad', antes: 1, despues: 0.21, motivo: 'Con la perfusión renal muy sensible (76), la renina subía «↑↑» en la falta de agua en días (caso 10, renina «↑»)' },
  { n: 22, campo: 'intensidad', antes: 0.6, despues: 0.09, motivo: 'Ídem con la filtración: la renina dependía de más de la TFG' },
  { n: 69, campo: 'intensidad', antes: 0.6, despues: 0.82, motivo: 'El volumen circulante es el principal regulador de la renina (PMID 23096366): renina «↑» en la dieta baja en sal (caso 13)' },
  { n: 23, campo: 'intensidad', antes: 1, despues: 1.65, motivo: 'El simpático solo se activa con una pérdida de volumen apreciable (77) y entonces sube mucho la renina: renina y aldosterona «↑↑» en los vómitos (caso 6). Con la 77 recalibrada (D9) basta 1,65' },
  { n: 77, campo: 'intensidadNegativa', antes: 0.6, despues: 1.32, motivo: 'Activación simpática con poco volumen circulante (casos 6 y 8). Recalibración D9: umbral de −0,4 a −0,2, el mismo que la ADH no osmótica (63), porque el simpático no responde después que la ADH; con ese umbral basta 1,32 (antes 3, en el máximo de la búsqueda)' },
  { n: 28, campo: 'intensidadNegativa', antes: 0.6, despues: 1.41, motivo: 'Aldosterona «↓» con la sal (caso 12), con margen' },
  { n: 73, campo: 'intensidad', antes: 0.6, despues: 0.31, motivo: 'El potasio apenas mueve la aldosterona: si no, el potasio bajo de los vómitos frenaba la aldosterona (caso 6, «↑↑»)' },
  { n: 74, campo: 'intensidad', antes: 0.3, despues: 0.12, motivo: 'Ajuste fino: la angiotensina II sostiene poco la filtración, que tiene que caer en la falta de volumen (creatinina «↑», casos 6 y 10)' },
  { n: 29, campo: 'intensidad', antes: 0.6, despues: 0.49, motivo: 'Ajuste fino de la reabsorción de sodio por la angiotensina II' },
  { n: 224, campo: 'intensidad', antes: 0.6, despues: 0.86, motivo: 'Natriuresis por volumen: sodio urinario «↑↑» con la sal (caso 12) y escape del sodio en el SIADH' },
  { n: 231, campo: 'intensidad', antes: 0.6, despues: 0.58, motivo: 'Ajuste fino de la pérdida de sodio por la diuresis osmótica (caso 9)' },
  { n: 76, campo: 'intensidadNegativa', antes: 0.6, despues: 1.97, motivo: 'Con poco volumen circulante baja la filtración: creatinina «↑» en los vómitos y en la falta de agua en días (casos 6 y 10)' },
  { n: 40, campo: 'intensidad', antes: 1, despues: 1.26, motivo: 'Ídem: la filtración sigue a la perfusión renal' },
  { n: 42, campo: 'intensidad', antes: 0.6, despues: 0.05, motivo: 'Con la filtración baja la orina bajaba tanto que retenía agua y daba hiponatremia en la dieta baja en sal (caso 13)' },
  { n: 43, campo: 'intensidad', antes: 0.6, despues: 0.05, motivo: 'Ídem con la reabsorción de sodio: el agua que sigue al sodio retenido bajaba la natremia del caso 13' },
  { n: 45, campo: 'intensidad', antes: 1, despues: 1.1, motivo: 'La creatinina sube «↑» en cuanto la filtración pasa el umbral (casos 6 y 10). En 1,1 y no 1,22 para que el control de la sal baja (caso 13) quede en «=» con margen (E10 de la revisión de la D9)' },
  { n: 66, campo: 'intensidad', antes: 0.6, despues: 0.69, motivo: 'Ajuste fino de la recalibración D9 (la filtración baja sube el potasio y este, la aldosterona): con 0,6 el sodio urinario del caso 7 se queda sin margen («↓↓», a menos de 0,03 de la frontera)' },
  { n: 225, campo: 'intensidad', antes: 1, despues: 0.86, motivo: 'Sodio urinario «↓» en la dieta baja en sal (caso 13) y «↓↓» en los vómitos y la insuficiencia cardíaca (casos 6 y 7)' },
  { n: 225, campo: 'intensidadNegativa', antes: undefined, despues: 1.47, motivo: 'Sodio urinario «↑↑» con la sal (caso 12): sube más deprisa al excretar sodio que baja al retenerlo (una concentración tiene suelo en 0)' },
  { n: 230, campo: 'intensidad', antes: 0.6, despues: 0.57, motivo: 'Sodio urinario «↓» y no «↓↓» en la diabetes insípida (caso 2), y «↑» en el SIADH (caso 1)' },
  { n: 227, campo: 'intensidad', antes: 1, despues: 0.91, motivo: 'Las células del cerebro se encogen «↓↓» en la falta de agua en días (caso 10). Recalibración D9: de 0,7 a 0,91, más cerca de 1; con la 210 más baja la misma natremia mueve las células casi igual que antes' },
  { n: 227, campo: 'intensidadNegativa', antes: undefined, despues: 1.35, motivo: 'Al hincharse, las células cambian algo más que al encogerse: hasta 1,5 veces, como una célula ideal (1,35 frente a 0,91). Revisión del cerebro (B2, 25 nov 2026): antes 2,05, que daba «↑↑» con la natremia solo «↓» (casos 4, 5, 7 y 8 en días); el SIADH sigue «↑↑» en días' },
  { n: 228, campo: 'intensidad', antes: 1, despues: 1.14, motivo: 'Los osmolitos devuelven el volumen de las células a «=» en la hiponatremia crónica (caso 4)' },

  // Fase N6b (25 nov 2026): tratamientos, con el horizonte de «horas» en 0,2
  // (R4). Los sueros se calibran para ese horizonte: la dosis plena es la que
  // sobrecorrige; la dosis baja, la que corrige bien (apartado 1.4 de la revisión).
  { n: 238, campo: 'intensidad', antes: 0.6, despues: 3, motivo: 'Salino 0,9 % en «horas» (R5): un suero actúa en horas y una enfermedad tarda días, así que sus flujos no son comparables con las intensidades con nombre. Con 3, en los vómitos llena el volumen circulante (−0,51 → −0,02), apaga la ADH (↓↓) y sale orina diluida (diuresis ↑↑, caso 20); en el SIADH no mejora la natremia y el sodio sale por la orina (caso 19); en la persona sana sube el volumen extracelular «↑↑» sin tocar la natremia (caso 31). Con 4 o más, el agua del caso 19 llega al tope' },
  { n: 237, campo: 'intensidad', antes: 0.6 / PESO_AGUA_NATREMIA, despues: 3 / PESO_AGUA_NATREMIA, motivo: 'Siempre la 238 dividida por 1,21 (R7, la 208 de la natremia): un suero igual al plasma no cambia la natremia de la persona sana (caso 31, un test lo vigila)' },
  { n: 239, campo: 'intensidad', antes: 1, despues: 4.4, motivo: 'Salino hipertónico en «horas»: a dosis plena sobrecorrige el SIADH crónico (natremia −0,58 → −0,08, célula del cerebro −0,42: aviso, caso 16) y a dosis 0,3 corrige sin encoger la célula (−0,45 y +0,06, caso 17). La revisión proponía 4 (apartado 1.4); con 4 la natremia del caso 18 (aguda) queda en −0,150, en la frontera de «=», y su osmolaridad (−0,16) al otro lado: dos flechas distintas sin glucosa (regla de la D9). Con 4,4, −0,10 y −0,11, las dos «=»' },
  { n: 240, campo: 'intensidad', antes: AGUA_HIPERTONICO / PESO_AGUA_NATREMIA, despues: (4.4 * AGUA_HIPERTONICO) / PESO_AGUA_NATREMIA, motivo: 'Siempre la 239 × 154/513 / 1,21 (1,09): con cada sodio entra menos de un tercio del agua del salino 0,9 %, con la misma cuenta que la 237. La revisión proponía la 239 × 0,3, sin dividir por 1,21 (1,2 con la 239 en 4); las flechas de los casos 16–18, 32 y 36 son las mismas con una cuenta y con la otra' },
  { n: 244, campo: 'intensidad', antes: 1, despues: 1.26, motivo: 'R9: la misma intensidad que la 11 (1,26), con un test que las ata: «dosis plena = sustitución completa». La diabetes insípida central con desmopresina queda exactamente normal (caso 24)' },
  { n: 245, campo: 'intensidad', antes: 0.6, despues: 0.65, motivo: 'Urea en el SIADH: diuresis «↑» en «horas» con margen (0,22; con 0,6 quedaba en 0,17, a 0,02 de la frontera) y natremia «↓» en estado estable (caso 23). Sigue subiendo la natremia menos que el vaptán en «horas» (−0,42 frente a −0,33)' },
  { n: 84, campo: 'intensidad', antes: 0.8, despues: 0.7, motivo: 'Solo en la natremia (la hipertensión conserva su 0,8): con 0,8 la renina del diurético de asa quedaba en 0,49, a 0,01 de «↑↑» (caso 29). Con 0,7, renina 0,41, volumen extracelular −0,33 y potasio −0,23. La revisión pedía no pasar de 1 (con 1,6 el sodio llega al tope)' },
];
