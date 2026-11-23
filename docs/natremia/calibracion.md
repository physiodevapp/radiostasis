# Calibración del tema de natremia (fase N3)

23 nov 2026 · modelo v0.2 de `docs/natremia/propuesta-modelo.md` como datos (`src/temas/natremia/`) · 14 casos como tests (`tests/natremia.test.ts`) · **pendiente de revisión por Edu**

## Resumen

Con las intensidades de partida de la propuesta, el modelo acertaba **175 de las 247** comprobaciones que no están pendientes. Tras la calibración acierta **247 de 247**. Otras **22 celdas** (de 269) quedan **pendientes de decisión de Edu**: 12 contradicen a otras celdas de la tabla (se explica abajo, caso por caso), 4 chocan con un límite del motor (la ADH suma el estímulo osmótico y el de volumen) y 6 no las he conseguido sin romper otras, aunque no está demostrado que sean imposibles.

**Lo que más importa para revisar:**

- **Ninguna relación cambia de signo** y no hay relaciones nuevas. Los cambios son de intensidad (67 ajustes), más un umbral en la 63 (con su fuente), un paso de integración más fino y un horizonte de «días» más corto.
- **Cuatro pesos han llegado al máximo que prueba el calibrador (3):** 67 (falta de agua), 203 (diuresis osmótica), 75 (escape) y 77 por debajo de 0 (simpático con poco volumen). La 23 también llegaba, y la he dejado en 2 para que la renina no toque el tope. Son relaciones que la tabla obliga a ser mucho más fuertes que las demás. Conviene revisarlas con Fable 5.2.
- **Varias asimetrías nuevas** (otro peso por debajo de 0, el mismo recurso que ya usaban la 27 y la 28 en la hipertensión): la sed baja menos de lo que sube (9), la ADH se suprime más de lo que sube por la osmolaridad (8), las células del cerebro se hinchan más de lo que se encogen (227) y el sodio urinario sube más al excretar que baja al retener (225).
- **La relación 15 (acceso al agua ⊗ 13), que viene de la hipertensión, se ajusta en la natremia** (de 1 a 0,74). En la hipertensión sigue igual.

Este documento recoge:

1. **Cambios de parámetros y de estructura** que no son intensidades: el paso de integración, el horizonte de «días», un umbral en la 63, el peso de las relaciones que modulan y una asimetría en la 225. Se explican uno a uno.
2. **Ajustes de intensidad**, en `src/temas/natremia/calibracion.ts`, con su valor de partida (el de la propuesta), el nuevo y el motivo. Un test exige que cada ajuste parta del valor de la propuesta.
3. **Celdas de la tabla que no caben con ninguna intensidad** porque contradicen a otras celdas. Quedan como `pendientes` en `src/temas/natremia/casos.ts`: su test se omite con el motivo y se lista aquí, con una propuesta para que Edu decida.

La biblioteca común no cambia para la hipertensión: `tests/instantanea.test.ts` sigue exigiendo sus mismos valores numéricos y pasa.

## Cambios de parámetros y de estructura

| Qué | Antes | Después | Motivo |
| --- | --- | --- | --- |
| Paso de los acumuladores (`parametros.paso`) | 0,02 (el de la hipertensión) | 0,005 | El bucle del agua (natremia → osmolaridad → sed y ADH → agua) tiene mucha ganancia. Con el paso de la hipertensión los nodos rápidos van por detrás de los acumuladores y los casos 6, 8, 12 y 13 oscilaban sin llegar al estado estable. Con 0,005 convergen todos, y el resultado ya no depende del paso. |
| Horizonte de «días» (`parametros.horizonteDias`) | 1 | 0,4 | Regla del estado estable: en «días» la falta de agua (casos 10 y 11) tiene que haber vaciado el agua sin que el riñón haya recuperado todavía el sodio (sodio «=», volumen extracelular y circulante «↓»). Con 1, el sodio ya había subido. |
| Umbral de la 63\* (volumen circulante efectivo → ADH) | sin umbral | −0,2 | La ADH no osmótica no es significativa hasta perder un 8 % del volumen (PMID 4750450, ya citado en la relación y en la propuesta). Sin umbral, la pequeña bajada de volumen de la dieta baja en sal liberaba ADH y daba hiponatremia (caso 13). |
| La 216 (insuficiencia cardíaca o cirrosis ⊗ 214 y 75) | −0,7 | −1,06 (en la tabla de ajustes; desde −1 el bloqueo es total) | El escape (75) tiene que fallar del todo en la insuficiencia cardíaca y la cirrosis (frase de PMID 2193561, «impairing normal escape»): con −0,7 el agua retenida seguía bajando la reabsorción de agua y la orina no bajaba (caso 7). |
| Pesos de las relaciones que modulan | no se podían calibrar | se pueden ajustar con `aplicarAjustes` y `npm run calibrar -- natremia --modula` | La 221 (solutos), la 216 y la 121 deciden casos enteros. `src/motor/ajustes.ts` acepta ahora la intensidad de una relación `modula` (un bloqueo sigue sin poder ajustarse). |
| Convención isotónica | 202 = 206 | 202 = 206 (fijadas juntas en la calibración) | Se mantiene: perder un líquido igual al plasma no cambia la natremia. |

## Ajustes de intensidad

Valor de partida: el de la propuesta v0.2 (en la biblioteca común o en los `cambios` del tema). Las relaciones con asterisco (\*) vienen de la hipertensión con otro origen o destino.

| # | Relación | Peso | Antes | Después | Motivo |
| --- | --- | --- | --- | --- | --- |
| 13\* | Sed → Agua corporal total (+) | única | 1 | 1,5 | Balance de agua: con 13 y 19 iguales, lo que se bebe iguala lo que se orina; más fuerte para que la sed compense la orina abundante de la diabetes insípida sin que suba la natremia (casos 2 y 3) |
| 15 | Acceso al agua ⊗ 13 | única | 1 (sin peso) | 0,74 | Sin acceso pleno al agua la sed se traduce algo menos en bebida: así la falta de agua del mayor (caso 11) sube la natremia más que con la edad en 0 |
| 67\* | Acceso al agua → Agua corporal total (+) | única | 1 | 3 | La falta de agua tiene que vaciar el agua corporal en «días» (casos 10 y 11, agua «↓↓») antes de que el riñón recupere el sodio; en el límite de la búsqueda (3) |
| 121\* | Edad ⊗ 67 | única | 0,5 | 1,14 | Con la edad, la misma falta de agua deshidrata bastante más: la natremia del caso 11 es «↑↑» y con la edad en 0 solo «↑» |
| 201 | Polidipsia primaria → Agua corporal total (+) | única | 0,6 | 1,4 | La polidipsia tiene que dar diuresis «↑↑» (caso 4) y, con la dieta pobre en solutos, natremia «↓↓» (caso 5) |
| 19\* | Diuresis → Agua corporal total (−) | única | 1 | 1,51 | Balance de agua: con 13 y 19 iguales, lo que se bebe iguala lo que se orina; más fuerte para que la sed compense la orina abundante de la diabetes insípida sin que suba la natremia (casos 2 y 3) |
| 203 | Hiperglucemia → Diuresis (+) | única | 0,6 | 3 | Diuresis osmótica de la hiperglucemia: la orina tiene que poder más que la sed para que se pierda agua (caso 9, agua «↓»); en el límite de la búsqueda (3) |
| 204 | Ingesta de sal → Sodio corporal (+) | única | 0,6 | 0,37 | La sal tiene que mover el sodio menos de lo que lo hacen las pérdidas digestivas (204/205 ≈ 0,53, 206/205 ≈ 0,86): dieta baja en sal con natremia «=» (caso 13) y vómitos con volumen «↓↓» (caso 6) |
| 205 | Reabsorción tubular de Na → Sodio corporal (+) | única | 1 | 0,7 | Velocidad con que el riñón recupera el sodio: lo bastante lenta para que en «días» la falta de agua no haya subido todavía el sodio (casos 10 y 11, sodio «=»), y lo bastante rápida para compensar las pérdidas digestivas (caso 6) |
| 208 | Agua corporal total → Natremia (−) | única | 1,2 | 1,25 | Ajuste fino: si sobran agua y sodio (caso 7) la natremia baja |
| 209 | Hiperglucemia → Natremia (−) | única | 0,45 | 0,43 | Ajuste fino de la dilución por la glucosa (caso 9 en minutos, natremia «↓») |
| 210 | Natremia → Osmolaridad plasmática efectiva (tonicidad) (+) | única | 1 | 1,65 | Ganancia de la osmolaridad respecto a la natremia: osmolaridad «↓↓» en el SIADH y en la dieta pobre en solutos, y «= o ↑» en la diabetes insípida |
| 211 | Hiperglucemia → Osmolaridad plasmática efectiva (tonicidad) (+) | única | 1 | 1,5 | Ajuste fino: osmolaridad «↑↑» en la hiperglucemia con natremia «= o ↓» (caso 9) |
| 212 | Sodio corporal → Volumen extracelular (+) | única | 1 | 1,2 | El sodio pesa más que el agua en el volumen extracelular: en la falta de agua en estado estable el sodio que recupera el riñón queda en «= o ↑» (casos 10 y 11) |
| 213 | Agua corporal total → Volumen extracelular (+) | única | 0,45 | 0,5 | Ajuste fino: el volumen extracelular baja en la falta de agua en «días» (casos 10 y 11) |
| 214 | Volumen extracelular → Volumen circulante efectivo (+) | única | 1 | 0,83 | Ajuste fino: volumen circulante efectivo «↑» con la sal (caso 12) y «↓↓» en los vómitos (caso 6) |
| 215 | Insuficiencia cardíaca o cirrosis → Volumen circulante efectivo (−) | única | 1 | 0,5 | Con el escape bloqueado del todo (216), las arterias quedaban demasiado vacías en la insuficiencia cardíaca: volumen circulante efectivo «↓» y no «↓↓» (caso 7) |
| 216 | Insuficiencia cardíaca o cirrosis ⊗ 214 y 75 | única | 0,7 | 1,06 | El escape (75) falla del todo en la insuficiencia cardíaca y la cirrosis (PMID 2193561, «impairing normal escape»): con −0,7 la orina no bajaba (caso 7) |
| 8 | Osmolaridad plasmática efectiva (tonicidad) → ADH (vasopresina) (+) | por encima de 0 | 1 | 0,65 | La ADH sube «↑» en la diabetes insípida nefrogénica con osmolaridad «= o ↑» (caso 3) y «↑↑» en la falta de agua (caso 10) |
| 8 | Osmolaridad plasmática efectiva (tonicidad) → ADH (vasopresina) (+) | por debajo de 0 | 1 (la misma) | 1,6 | Con la osmolaridad baja la ADH se suprime del todo: ADH «↓↓» y orina diluida en la polidipsia y la dieta pobre en solutos (casos 4 y 5) |
| 9 | Osmolaridad plasmática efectiva (tonicidad) → Sed (+) | por encima de 0 | 1 | 1,75 | La sed sube «↑↑» en la diabetes insípida con la osmolaridad solo «= o ↑» (casos 2 y 3) |
| 9 | Osmolaridad plasmática efectiva (tonicidad) → Sed (+) | por debajo de 0 | 1 (la misma) | 0,7 | La sed baja menos de lo que sube: en el SIADH y en la dieta pobre en solutos la osmolaridad baja «↓↓» y la sed solo «↓» (casos 1 y 5) |
| 63\* | Volumen circulante efectivo → ADH (vasopresina) (−) | por debajo de 0 | 1 | 2,89 | Pasado el umbral (−0,2), la pérdida de volumen libera la ADH aunque la osmolaridad sea baja: ADH «↑» en los vómitos, la insuficiencia cardíaca y la suprarrenal (casos 6, 7 y 8) |
| 64\* | Volumen circulante efectivo → Sed (−) | por encima de 0 | 0,6 | 1,75 | Con mucho volumen circulante la sed se frena: sed «= o ↑» con la sal (caso 12) |
| 64\* | Volumen circulante efectivo → Sed (−) | por debajo de 0 | 0,6 (la misma) | 0,62 | Con poco volumen circulante hay sed, pero poca: sed «=» en la dieta baja en sal (caso 13) y «↑» en la insuficiencia cardíaca (caso 7) |
| 30 | Angiotensina II → ADH (vasopresina) (+) | única | 0,3 | 0,05 | La angiotensina II apenas cuenta en la ADH: si no, la hiperglucemia y la falta de agua en «días» subían la ADH de más |
| 31 | Angiotensina II → Sed (+) | única | 0,3 | 0,1 | Ídem en la sed: con la angiotensina alta la sed subía de más en la dieta baja en sal (caso 13) |
| 217 | Pérdidas digestivas → ADH (vasopresina) (+) | única | 0,3 | 0,12 | Ajuste fino de la ADH por las náuseas (caso 6) |
| 218 | Insuficiencia suprarrenal primaria → ADH (vasopresina) (+) | única | 0,6 | 0,83 | Sin cortisol la ADH sube «↑» aunque la osmolaridad sea baja (caso 8) |
| 11 | ADH (vasopresina) → Reabsorción de agua (+) | única | 1 | 1,5 | La ADH tiene que poder concentrar mucho la orina: diuresis «↓↓» en la falta de agua (casos 10 y 11), y la orina más diluida posible sin ADH (casos 2 y 4) |
| 75\* | Agua corporal total → Reabsorción de agua (−) | única | 0,6 | 3 | Escape fuerte en el SIADH: la orina vuelve a «= o ↓» y el agua retenida queda en «↑», no «↑↑» (caso 1); en el límite de la búsqueda (3) |
| 16 | Reabsorción de agua → Diuresis (−) | por encima de 0 | 1 | 1,27 | Diuresis «↓↓» en la falta de agua en estado estable (casos 10 y 11) |
| 232 | Reabsorción de agua → Diuresis (−) | por debajo de 0 | 1 | 0,82 | Orina máxima sin ADH: la sed la iguala en la diabetes insípida sin que la natremia suba de «= o ↑» (casos 2 y 3) |
| 18 | Reabsorción de agua → Osmolaridad urinaria (+) | única | 1 | 0,9 | Osmolaridad urinaria «↑↑» en la falta de agua (caso 10) y solo «↑» en el mayor, que concentra peor (caso 11) |
| 221 | Dieta pobre en solutos ⊗ 232 | única | 0,6 | 0,86 | Sin solutos el riñón no puede diluir: natremia «↓↓» en el caso 5 con la misma bebida que apenas la baja en el 4 |
| 21 | Perfusión renal → Renina (−) | única | 1 | 0,33 | Con la perfusión renal muy sensible (76), la renina subía «↑↑» en la falta de agua en días (caso 10, renina «↑») |
| 22 | Tasa de filtración glomerular (TFG) → Renina (−) | única | 0,6 | 0,12 | Ídem con la filtración: la renina dependía de más de la TFG |
| 69\* | Volumen circulante efectivo → Renina (−) | única | 0,6 | 0,8 | El volumen circulante es el principal regulador de la renina (PMID 23096366): renina «↑» en la dieta baja en sal (caso 13) |
| 23 | Actividad simpática → Renina (+) | única | 1 | 2 | El simpático solo se activa con mucha pérdida de volumen (77, umbral −0,4) y entonces sube mucho la renina: renina y aldosterona «↑↑» en los vómitos (caso 6). Con 3 la renina llegaba al tope |
| 77\* | Volumen circulante efectivo → Actividad simpática (−) | por debajo de 0 | 0,6 | 3 | Ídem: activación simpática fuerte pasada la pérdida moderada de volumen (casos 6 y 8); en el límite de la búsqueda (3) |
| 26 | Renina → Angiotensina II (+) | única | 1 | 0,98 | Ajuste fino de la cascada renina → angiotensina II |
| 28 | Angiotensina II → Aldosterona (+) | por encima de 0 | 1 | 0,88 | Ajuste fino: aldosterona «↑» y no «↑↑» en la hiperglucemia (caso 9) |
| 28 | Angiotensina II → Aldosterona (+) | por debajo de 0 | 0,6 | 1,14 | Aldosterona «↓» con la sal (caso 12) |
| 73 | Potasio plasmático → Aldosterona (+) | única | 0,6 | 0,31 | El potasio apenas mueve la aldosterona: si no, el potasio bajo de los vómitos frenaba la aldosterona (caso 6, «↑↑») |
| 74 | Angiotensina II → Tasa de filtración glomerular (TFG) (+) | única | 0,3 | 0,25 | Ajuste fino: la angiotensina II sostiene poco la filtración, que tiene que caer en la falta de volumen (creatinina «↑», casos 6 y 10) |
| 222 | Insuficiencia suprarrenal primaria → Aldosterona (−) | única | 1 | 0,81 | Ajuste fino de la aldosterona en la insuficiencia suprarrenal (caso 8, «↓↓») |
| 223 | Insuficiencia suprarrenal primaria ⊗ 28 y 73 | única | 1 | 0,61 | Ajuste fino: la angiotensina II todavía estimula algo la corteza que queda |
| 34 | Aldosterona → Actividad mineralocorticoide (+) | única | 1 | 0,84 | Ajuste fino de la actividad mineralocorticoide |
| 29 | Angiotensina II → Reabsorción tubular de Na (+) | única | 0,6 | 0,58 | Ajuste fino de la reabsorción de sodio por la angiotensina II |
| 36 | Actividad mineralocorticoide → Reabsorción tubular de Na (+) | única | 1 | 0,9 | Ajuste fino: sin aldosterona el riñón pierde sodio y el volumen baja «↓» (caso 8) |
| 37 | Actividad mineralocorticoide → Potasio plasmático (−) | única | 0,6 | 0,73 | Potasio «↓» en los vómitos con la aldosterona alta (caso 6) |
| 224 | Volumen circulante efectivo → Reabsorción tubular de Na (−) | única | 0,6 | 0,87 | Natriuresis por volumen: sodio urinario «↑↑» con la sal (caso 12) y escape del sodio en el SIADH |
| 231 | Hiperglucemia → Reabsorción tubular de Na (−) | única | 0,6 | 0,51 | Ajuste fino de la pérdida de sodio por la diuresis osmótica (caso 9) |
| 76\* | Volumen circulante efectivo → Perfusión renal (+) | por debajo de 0 | 0,6 | 2 | Con poco volumen circulante baja la filtración: creatinina «↑» en los vómitos y en la falta de agua en días (casos 6 y 10) |
| 40 | Perfusión renal → Tasa de filtración glomerular (TFG) (+) | única | 1 | 1,26 | Ídem: la filtración sigue a la perfusión renal |
| 42 | Tasa de filtración glomerular (TFG) → Diuresis (+) | única | 0,6 | 0,14 | Con la filtración baja la orina bajaba tanto que retenía agua y daba hiponatremia en la dieta baja en sal (caso 13) |
| 43 | Reabsorción tubular de Na → Diuresis (−) | única | 0,6 | 0,11 | Ídem con la reabsorción de sodio: el agua que sigue al sodio retenido bajaba la natremia del caso 13 |
| 45 | Tasa de filtración glomerular (TFG) → Creatinina plasmática (−) | única | 1 | 1,4 | La creatinina sube «↑» en cuanto la filtración pasa el umbral (casos 6 y 10) |
| 225 | Reabsorción tubular de Na → Sodio urinario (−) | por encima de 0 | 1 | 0,9 | Sodio urinario «↓» en la dieta baja en sal (caso 13) y «↓↓» en los vómitos y la insuficiencia cardíaca (casos 6 y 7) |
| 225 | Reabsorción tubular de Na → Sodio urinario (−) | por debajo de 0 | 1 (la misma) | 1,19 | Sodio urinario «↑↑» con la sal (caso 12): sube más deprisa al excretar sodio que baja al retenerlo |
| 230 | Reabsorción de agua → Sodio urinario (+) | única | 0,6 | 0,55 | Sodio urinario «↓» y no «↓↓» en la diabetes insípida (caso 2), y «↑» en el SIADH (caso 1) |
| 226 | Pérdidas digestivas → Potasio plasmático (−) | única | 0,3 | 0,26 | Ajuste fino del potasio de la diarrea |
| 227 | Osmolaridad plasmática efectiva (tonicidad) → Volumen de las células del cerebro (−) | por encima de 0 | 1 | 0,7 | Las células del cerebro se encogen «↓↓» en la falta de agua en días (caso 10) y solo «↓» en el mayor (caso 11) |
| 227 | Osmolaridad plasmática efectiva (tonicidad) → Volumen de las células del cerebro (−) | por debajo de 0 | 1 (la misma) | 1,5 | Se hinchan «↑↑» en la hiponatremia recién instaurada (casos 1 y 5 en días) |
| 228 | Osmolaridad plasmática efectiva (tonicidad) → Osmolitos cerebrales (+) | única | 1 | 1,3 | Los osmolitos devuelven el volumen de las células a «=» en la hiponatremia crónica (caso 4) |
| 229 | Osmolitos cerebrales → Volumen de las células del cerebro (+) | por encima de 0 | 1 | 0,85 | Ídem al ganar osmolitos en la hiperosmolaridad mantenida (caso 9, «= o ↓») |
| 229 | Osmolitos cerebrales → Volumen de las células del cerebro (+) | por debajo de 0 | 1 (la misma) | 1 | Se queda en 1: al perder osmolitos en la hiponatremia crónica, las células vuelven a su volumen (casos 1, 4 y 5) |

## Celdas pendientes de decisión de Edu

Cada celda tiene su test omitido con el motivo (`npm test` las lista como *skipped*). «Tabla» es lo que pide la propuesta; «Modelo», lo que da el modelo calibrado.

| Caso | Escala | Valor | Tabla | Modelo | Motivo |
| --- | --- | --- | --- | --- | --- |
| 1. SIADH | días | Diuresis | ↓ | ↓↓ (-0,81) | Con la ADH al máximo y sin escape, la orina baja al menos como en la falta de agua (caso 10, ↓↓); propuesta: «↓ o ↓↓» |
| 5. Dieta pobre en solutos con mucha bebida | estable | Sodio urinario | ↓↓ | ↓ (-0,49) | Sin flujo de sodio, el sodio urinario solo baja por la orina diluida, y la más diluida es la del caso 2 (↓); haría falta que la dieta pobre en solutos bajara la sal |
| 5. Dieta pobre en solutos con mucha bebida | estable | Diuresis | ↑ | = (0,11) | Para que la natremia baje «↓↓», la orina queda en «=» (0,11); con el caso 4 las dos flechas no caben con margen. Propuesta: «= o ↑» |
| 6. Vómitos o diarrea | estable | Osmolaridad plasmática efectiva (tonicidad) | ↓ | ↓↓ (-0,66) | La ADH suma osmolaridad y volumen; para que «el volumen mande» con la 63 se rompe la dieta baja en sal (caso 13). Ver docs/natremia/calibracion.md |
| 6. Vómitos o diarrea | estable | ADH (vasopresina) | ↑ | = (0,15) | La ADH suma osmolaridad y volumen; para que «el volumen mande» con la 63 se rompe la dieta baja en sal (caso 13). Ver docs/natremia/calibracion.md |
| 6. Vómitos o diarrea | estable | Sed | ↑ | = (-0,04) | La sed iguala la orina más las pérdidas (convención isotónica, limitada por la 205); con ADH ↑ y orina ↓ queda en «=». Propuesta: «= o ↑» |
| 6. Vómitos o diarrea | días, sin agua | Natremia | ↑ | ↑↑ (0,80) | Por la convención isotónica la pérdida no cambia la natremia: sin agua sube como en el caso 10 (↑↑). Propuesta: «↑ o ↑↑» |
| 6. Vómitos o diarrea | días, sin agua | Osmolaridad plasmática efectiva (tonicidad) | ↑ | ↑↑ (0,86) | Por la convención isotónica la pérdida no cambia la natremia: sin agua sube como en el caso 10 (↑↑). Propuesta: «↑ o ↑↑» |
| 7. Insuficiencia cardíaca o cirrosis | estable | Sed | ↑ | = (0,08) | No conseguido en la calibración de la N3 sin romper otras celdas; no se ha demostrado que sea imposible (ver docs/natremia/calibracion.md) |
| 8. Insuficiencia suprarrenal primaria | estable | Sed | = o ↑ | ↓ (-0,16) | No conseguido en la calibración de la N3 sin romper otras celdas; no se ha demostrado que sea imposible (ver docs/natremia/calibracion.md) |
| 8. Insuficiencia suprarrenal primaria | estable | Renina | ↑↑ | ↑ (0,37) | No conseguido en la calibración de la N3 sin romper otras celdas; no se ha demostrado que sea imposible (ver docs/natremia/calibracion.md) |
| 8. Insuficiencia suprarrenal primaria | estable | Osmolaridad urinaria | ↑ | = (0,07) | La ADH suma osmolaridad y volumen; para que «el volumen mande» con la 63 se rompe la dieta baja en sal (caso 13). Ver docs/natremia/calibracion.md |
| 8. Insuficiencia suprarrenal primaria | estable | Sodio urinario | ↑ | = (0,04) | La ADH suma osmolaridad y volumen; para que «el volumen mande» con la 63 se rompe la dieta baja en sal (caso 13). Ver docs/natremia/calibracion.md |
| 9. Hiperglucemia | estable | Sodio urinario | = | ↑ (0,32) | El sodio urinario sigue a la ADH «↑»; la dilución por la diuresis osmótica no está en el modelo (haría falta glucosa → sodio urinario, −) |
| 9. Hiperglucemia | minutos | Volumen de las células del cerebro | ↓↓ | ↓ (-0,44) | Las células solo siguen a la osmolaridad (227); la del 11 en días (natremia ↑↑) es tan alta como la del 9 en minutos. Propuesta: «↓ o ↓↓» en el 11 |
| 11. Falta de agua en el mayor | estable | Sed | ↑ | ↑↑ (0,92) | La edad no frena la sed en el modelo (solo la bebida, 121); haría falta una relación edad ⊗ 9 (PMID 6472364) |
| 11. Falta de agua en el mayor | días | Volumen de las células del cerebro | ↓ | ↓↓ (-0,54) | Las células solo siguen a la osmolaridad (227); la del 11 en días (natremia ↑↑) es tan alta como la del 9 en minutos. Propuesta: «↓ o ↓↓» en el 11 |
| 11. Falta de agua en el mayor | días | Sed | ↑ | ↑↑ (0,93) | La edad no frena la sed en el modelo (solo la bebida, 121); haría falta una relación edad ⊗ 9 (PMID 6472364) |
| 11. Falta de agua en el mayor | días | Sodio urinario | = o ↑ | ↓ (-0,19) | En días el riñón ya retiene sodio (renina ↑); con la 225 de los casos 6, 7 y 13 sale «↓». Propuesta: «↓ o =» |
| 13. Control: dieta baja en sal | estable | ADH (vasopresina) | = | ↓ (-0,15) | No conseguido en la calibración de la N3 sin romper otras celdas; no se ha demostrado que sea imposible (ver docs/natremia/calibracion.md) |
| 13. Control: dieta baja en sal | estable | Osmolaridad urinaria | = | ↓ (-0,20) | No conseguido en la calibración de la N3 sin romper otras celdas; no se ha demostrado que sea imposible (ver docs/natremia/calibracion.md) |
| 13. Control: dieta baja en sal | estable | Sodio urinario | ↓ | ↓↓ (-0,54) | No conseguido en la calibración de la N3 sin romper otras celdas; no se ha demostrado que sea imposible (ver docs/natremia/calibracion.md) |

**Qué propongo:**

1. **Aceptar la flecha que da el modelo** en las contradicciones con propuesta («↓ o ↓↓», «↑ o ↑↑», «= o ↑»…): casos 1 (días), 5 (diuresis), 6 (sed y sin agua), 9 (sodio urinario, si no se añade la relación), 9 en minutos y 11 en días (cerebro) y 11 en días (sodio urinario).
2. **Dos posibles relaciones nuevas**, que necesitarían tu validación y su frase en PubMed: **edad ⊗ 9** (con los años se nota menos la sed; PMID 6472364 ya lo dice: «they were less thirsty»), que arreglaría la sed del caso 11, e **hiperglucemia → sodio urinario (−)** (la orina abundante de la diuresis osmótica diluye el sodio), que arreglaría el caso 9.
3. **Una regla del motor**, «una pérdida de volumen importante manda sobre la osmolaridad» (N4), en lugar de sumar los dos estímulos de la ADH. Arreglaría la ADH y la orina de los casos 6 y 8. Es un cambio de cálculo, no de datos, así que lo dejo para que lo decidas.
4. **Para las 6 celdas que no he conseguido** (sed del 7; sed y renina del 8; ADH, osmolaridad urinaria y sodio urinario del 13), otra ronda de calibración en una sesión aparte, después de decidir los puntos 1 a 3, porque cambian lo que hay que equilibrar.

## Cómo se ha calibrado

`npm run calibrar -- natremia` parte del modelo sin calibrar (`natremiaSinCalibrar`) y busca intensidades que acerquen cada valor a su flecha. Para la natremia se usó la estrategia evolutiva (`--metodo es`) con `--modula`, `--negativas 8,9,64,227,225` (permite un peso distinto por debajo de 0), `--congeladas 202:intensidad,206:intensidad,205:intensidad,204:intensidad` (la convención isotónica y la velocidad del sodio se fijaron a mano) y `--max-iteraciones 80000`. Antes se razonó a mano el balance de agua, que es lo que decide casi todos los casos en estado estable:

- Sin flujo de sodio mantenido, en estado estable el riñón recupera el sodio hasta que el volumen circulante efectivo vuelve a 0 (regla del estado estable). Entonces el sodio corporal sigue al agua (sodio ≈ −(213/212) × agua) y la natremia se mueve algo más que el agua.
- Lo que se bebe iguala lo que se orina más lo que se pierde. Eso ata la sed a la diuresis: con 13 y 19 iguales, en la diabetes insípida la sed es la diuresis, y en la polidipsia la diuresis es la bebida más la sed.
- La sed baja menos de lo que sube (asimetría de la 9): en el SIADH y en la dieta pobre en solutos la osmolaridad baja mucho y la sed solo «↓», y en la diabetes insípida la sed sube «↑↑» con la osmolaridad «= o ↑».

El script de diagnóstico que se usó no se versiona; `tests/natremia.test.ts` lista cada caso con lo obtenido y lo esperado.
