# Notas de interacción y avisos de los tratamientos de la natremia (fase N8)

27 nov 2026 · rama `n8-uso-docente`. Datos en `src/temas/natremia/notas.ts`; borrador en `docs/natremia/propuesta-n8.md` (apartados 3.2 y 3.3) y revisión de Fable 5.2 en `docs/natremia/revision-n8-fable.md` (T13–T21), aprobada por Edu el 27 nov 2026 con las opciones principales. Los textos son provisionales hasta la N8c. Los textos completos están en `docs/natremia/revision-fichas.md` y las frases literales, cotejadas, en `docs/natremia/fuentes.md` («Fuentes de los casos y de los avisos»).

Como en la hipertensión (`docs/notas-interaccion.md`), las notas informan («i» en «Qué mirar») y saltan cuando las dos causas están activas (desde 0,15, con el extremo que se indica). A diferencia de la hipertensión, cada nota y cada interacción lleva sus fuentes con la frase literal (`frases`), y `npm run cotejar -- natremia` las coteja. `tests/notas-natremia.test.ts` comprueba que cada una salta con su pareja y no con una causa sola ni con el extremo contrario, y que el modelo sigue mostrando lo que cuentan (los valores de abajo).

## Notas entre causas (9)

Valor de la natremia en el modelo; entre paréntesis, sin la segunda causa.

| # | Nota | Salta con | Qué muestra el modelo | PMID |
| --- | --- | --- | --- | --- |
| 1 | Pocos solutos, poca orina | Polidipsia + dieta pobre en solutos | Polidipsia 0,6 y dieta 1: −0,58 (polidipsia sola −0,12) | 9631849, 18337482 |
| 2 | La persona mayor diluye peor | Edad + polidipsia | −0,42 (polidipsia sola −0,29) | 3885698, 9050029 |
| 3 | Menos sed con la edad | Edad + acceso al agua bajo | Edad 0,8 y acceso −0,3: +0,68 (sin edad +0,16). La sed no baja: la nota lo dice | 12152926 |
| 4 | La sed compensa la diabetes insípida | Diabetes insípida central (ADH autónoma, extremo negativo) o nefrogénica + acceso al agua bajo | «Días», acceso −0,5: +0,78 en las dos | 12152926, 35771962 |
| 5 | Sin agua, la diarrea sube el sodio | Pérdidas digestivas + acceso al agua bajo | «Días», acceso −0,5: +0,31 (pérdidas solas, por debajo de 0) | 2701836, 30203382 |
| 6 | Hiperglucemia sin beber | Hiperglucemia + acceso al agua bajo | «Días», hiperglucemia 0,7 y acceso −0,5: +0,42, osmolaridad por encima de 0,5 | 32984372, 28372715 |
| 7 | Poca sal empeora el SIADH (texto de la T14) | SIADH + sal baja | −0,74 (SIADH solo −0,58); el sodio urinario pasa de «↑» a «↓» | 39009016 |
| 8 | La sal ayuda en el SIADH | SIADH + sal alta | −0,37 (SIADH solo −0,58) | 30454744, 39009016 |
| 9 | Pocos solutos también cuentan en el SIADH | SIADH + dieta pobre en solutos | −0,58, igual que el SIADH solo: **límite del modelo, la nota lo dice** | 18337482, 39009016 |

Las notas 4, 5 y 6 se leen en «Días»: en estado estable, sin agua, el agua llega al tope (T13). La nota 10 del borrador (edad y calor) se queda fuera (T16): el modelo sube la natremia 0,02 con la edad y no se vería. Los cambios del modelo que sugieren las notas 9 y 10 quedan anotados para una fase aparte (T15).

## Interacciones de los tratamientos (5)

| # | Aviso | Nivel | Salta con | Qué muestra el modelo | PMID |
| --- | --- | --- | --- | --- | --- |
| I1 | Tiazida y mucha bebida | precaución | Tiazida + polidipsia (no con la dieta pobre en solutos, T17) | Polidipsia 0,5 con tiazida: −0,33 (tiazida sola −0,08) | 22099512 |
| I2 | Tiazida en la persona mayor | precaución | Tiazida + edad | −0,12 (tiazida sola −0,08): apenas baja más; el aviso lo dice | 31606239, 21468197 |
| I3 | Tiazida con el sodio bajo en la insuficiencia cardíaca | precaución | Tiazida + insuficiencia cardíaca o cirrosis | «Días»: −0,30 con tiazida (−0,27 sin ella); con el asa, −0,07. El aviso dice que el simulador apenas lo muestra (T18) | 25660927, 29897275 |
| I4 | Desmopresina con mucha bebida | contraindicado | Desmopresina + polidipsia | «Días»: −0,68, célula del cerebro por encima de 0,5. Frases nuevas que dicen «contraindicado» (T19) | 16544179, 2273207 |
| I5 | Suero fisiológico en el SIADH | precaución | Salino 0,9 % + SIADH, solo en «Horas» (`escalas`) | «Horas», crónica: −0,59 (partida −0,58) | 23229664 |

En el modo reto, las notas y las interacciones no salen hasta corregir (T4): la I5 resolvería el reto 10.
