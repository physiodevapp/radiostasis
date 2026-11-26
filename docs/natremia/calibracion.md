# Calibración del tema de natremia (fases N3, N6 y N7)

23 nov 2026 · modelo v0.2 de `docs/natremia/propuesta-modelo.md` como datos (`src/temas/natremia/`) · 14 casos como tests (`tests/natremia.test.ts`) · revisado por Fable 5.2 (`docs/natremia/revision-n3-fable.md`) · **24 nov 2026: aplicadas las decisiones D1–D8 y D10–D13 de Edu** (ver «Decisiones de la revisión aplicadas»). **24 nov 2026: recalibración D9** (y con ella la D14), ver «Recalibración D9». **24 nov 2026: revisión de Fable de la D9 aplicada (E1–E13)**, ver su sección. **25 nov 2026: fase N6b** (tratamientos y escala «Horas»), ver su sección. **25 nov 2026: revisión de «Horas» aplicada (H6–H8, N6c)**, ver su sección. **26 nov 2026: fase N7b** (ejercicio), ver la primera sección. **26 nov 2026: revisión de Fable de la N7b aplicada (K1–K11, opciones principales; N7b')**, ver la primera sección.

## Fase N7b': revisión de la calibración del ejercicio aplicada (26 nov 2026)

`docs/natremia/revision-n7b-fable.md`. Se aplican las opciones **principales** de K1–K11, aprobadas por Edu el 26 nov 2026 (también K6); ninguna cambia una intensidad. No se aplica ninguna alternativa [MODELO].

- **Sin cambios de valor:** las instantáneas de la hipertensión y de la natremia (casos 1–36) pasan sin regenerar. Los valores de los casos 37–48 son los de la tabla de la N7b; solo cambian tres celdas y un nombre.
- **K1:** la 259 se queda en 2, como supuesto validado por Edu, con K2 y K8.
- **K2:** el caso 39 se llama «Control: el mismo hábito de bebida, un día sin prueba». No es «la misma bebida»: con la prueba, el mismo hábito suma más agua porque dura horas (259; el caso 38 bebe unas 2,2 veces el agua del 39). **Límite del modelo:** en reposo aguanta la rueda a tope, no el agua total de una maratón bebiendo de más (con esa agua, en reposo, natremia −0,19 «↓»). En la interfaz no se ve: la rueda en reposo solo llega a 0,48. Lo dicen su «Qué mirar» y la ficha de la bebida (N7c).
- **K3:** la rueda E7 se llama «Bebida el día de la prueba»: «nada» es todo el día, como dice S3 y como hace el lado negativo de la 251.
- **K4:** se aprueban los ajustes de la 254, la 253 y la 251. Los dos ajustes finos de la 251 compran menos que el efecto del paso de integración (abajo): no cuentan como margen.
- **K5:** renina del caso 40, celda «↑ o ↑↑» (valor +0,484).
- **K6 [MODELO], validado por Edu el 26 nov 2026:** **el umbral 0,3 de la 258 se queda como está.** Fable lo trató como decisión de modelo porque no era una de las S1–S24; Edu aprobó K1–K11 con la opción principal. Con él, la maratón en fresco no mueve la creatinina (caso 37: 0,000; celda «= o ↑»): la filtración baja (−0,27) y se queda a 0,03 del umbral de la relación 45. Sube con calor (40: +0,32; 41: +0,24) y con la ultra en fresco según la sed (+0,25 «↑»; sin la 258, 0,00). Test nuevo en `tests/natremia-ejercicio.test.ts`. Tensión conocida: la frase de 28363731 («82% of runners developed an increase in creatinine level») es de maratón. La ficha lo dice (N7c).
- **K7:** la ADH del caso 38 (−0,07 «=») es correcta: «ni alta ni frenada: tendría que estar frenada». Las fichas no citan su signo ni el de la diuresis; la ADH alta se enseña con la ultra (caso 47, +0,51 «↑↑»).
- **K8:** cuatro tests nuevos: el caso 38 sin la 257 por encima de −0,12 (−0,09); la 257 aporta al menos 0,10 de natremia al caso 38 (0,16); la ultra en fresco mueve la creatinina y sin la 258 no (K6); con medio paso, ninguna celda comprobada de los casos 37–48 cambia de flecha (K9).
- **K9:** el test del paso (`tests/natremia.test.ts`) vuelve a 0,1 en «Horas», con una excepción por nombre: el caso 44 (ADH, reabsorción de agua, diuresis y osmolaridad urinaria, hasta 0,15; con medio paso se mueven 0,135, 0,146, 0,116 y 0,120).
- **K10:** célula del caso 41, celda «= o ↓», como su natremia («= o ↑»). La diferencia entre el joven y el mayor la vigila la comparación 42 > 41 + 0,03.
- **K11:** el calor no depende de la prueba: la 254 suma el sudor del calor sea cual sea la prueba (no multiplica el de la 253). Por eso, con calor y según la sed, la prueba corta sube la natremia más que la maratón (rueda en 0,3: +0,23; en 0,6, caso 41: +0,13): la ADH del esfuerzo, que ahorra agua, solo aparece pasado el umbral de la 257. Sin beber, en fresco, pasa algo parecido (0,3: +0,22; 0,45: +0,18; 0,6: +0,19; ultra: +0,32). Se deja así y lo dicen la ficha del calor y su límite (N7c). La alternativa (que el calor multiplique el sudor de la prueba) queda para la N8 si Edu la quiere: cambia los casos 40–42 y pide recalibrar.

### Dependencia del paso de integración en «Horas» (límite conocido)

«Horas» son 40 pasos. Con pasos más pequeños los valores se mueven siempre en el mismo sentido y se estabilizan (revisión de Fable, apartado 5):

| Celda | Paso actual | ÷ 2 | ÷ 4 | ÷ 16 |
| --- | --- | --- | --- | --- |
| Caso 38, natremia | −0,253 | −0,229 | −0,218 | −0,211 «↓» |
| Caso 38, agua | +0,181 | +0,160 | +0,149 | +0,143 «=» |
| Caso 38 sin la 257, natremia | −0,094 | −0,079 | −0,073 | −0,069 «=» |
| Caso 39, célula | +0,126 | +0,108 | +0,102 | +0,097 «=» |
| Caso 41, célula | −0,134 | −0,121 | −0,116 | −0,112 «=» |
| Caso 41, sed | +0,540 | +0,501 | +0,484 | +0,471 «↑» |
| Caso 42, natremia | +0,181 | +0,167 | +0,161 | +0,157 «↑» |
| Caso 44, natremia | −0,243 | −0,206 | −0,191 | −0,183 «↓» |
| Caso 46, agua | −0,184 | −0,166 | −0,157 | −0,150 (frontera) |
| Caso 47, natremia | −0,326 | −0,326 | −0,324 | −0,322 «↓» |

Las lecciones principales aguantan (natremia del 38 «↓», las dos llaves, el control y la ultra). Tres celdas dependen del paso: el agua del 38 y del 46 (las dos que justificaron la 259 en 2) y la sed del 41 (celda «↑↑»); la natremia del 42 queda a 0,007 de «=». La interfaz usa siempre el mismo paso, así que quien usa el simulador ve siempre los mismos valores: el riesgo es para quien cambie el paso del tema más adelante (`parametros.paso`), que tendrá que recalibrar estas celdas. Ya pasaba en la N6 y no es un defecto nuevo; se vigila con el test de medio paso de K8 y K9. La alternativa (calibrar pidiendo que las celdas aguanten con un cuarto de paso) empujaría la 259 por encima de 2 y no se aplica.

## Fase N7b: ejercicio (26 nov 2026)

`docs/natremia/propuesta-n7.md` (borrador) con la revisión de Fable 5.2 (`docs/natremia/revision-n7-fable.md`). Edu aprobó el 26 nov 2026 las decisiones S1–S24 con la opción principal; donde la revisión corrige el borrador, manda la revisión. Sin interfaz ni fichas (N7c).

### Resultado

- **Tests:** 446 en verde (`npm test`), con dos archivos nuevos: `tests/natremia-ejercicio.test.ts` (45: datos, motor, invariancia, las dos llaves, comparaciones y aviso) y `tests/instantanea-natremia.test.ts`. Los casos 37–48 son 12 expectativas y 57 celdas, todas en verde; cinco con margen por debajo de 0,03 (abajo).
- **Casos 1–36, idénticos en valor:** `tests/instantaneas/natremia.json` se guardó con el código de la N6, antes de tocar nada (`npm run instantanea -- natremia`), con cada caso en sus expectativas y en las cuatro escalas (las «Horas» con las dos partidas): 230 simulaciones. Diferencia máxima 0 (el test exige 1e-12), mismas iteraciones y los nodos nuevos en 0. Además, el test de invariancia (S20): con las ruedas de ejercicio a 0, los casos 1–36 dan exactamente lo mismo con y sin las relaciones 251–260.
- **Hipertensión idéntica:** la instantánea pasa sin regenerar. No tiene «Horas» ni importa nada de `ejercicio-agua.ts`.
- **Cotejo:** `NODE_USE_ENV_PROXY=1 npm run cotejar -- natremia`: **232 de 232 frases** literales en PubMed (133 artículos). 19 artículos nuevos en la bibliografía común (los 9 de S13 y los 10 del borrador que no estaban), con la cita de PubMed (E-utilities); 31608304 y 28332116 se cotejan en el texto completo de PubMed Central.
- **Celdas pendientes:** ninguna.

### Motor

- **«Horas» pone encima también el ejercicio** (S4): `encimaDeHoras(modelo)` = tratamientos y nodos `ejercicio`. La partida no los lleva: es la persona en su estado habitual. Con ruedas de ejercicio, «Horas» es el día de la prueba (S3).
- **Las ruedas de ejercicio solo actúan en «Horas»** en un tema con «Horas»: en las demás escalas el motor las quita (test). Las sumas 251, 253–258 llevan además `tiempo` y `hasta` en «horas», como los sueros. La hipertensión no tiene «Horas»: su ejercicio (fase 5) no cambia.
- **`soloNegativo` en `modula`** (S5): factor máx(0, 1 ± k × mín(0, origen)). Solo lo usa la 252. `factorModula` lo aplica también en el cálculo de la bebida de la vista.
- **Aviso de hiponatremia del ejercicio** (S15–S17, `avisoHiponatremiaEjercicio`, datos en `avisos.hiponatremiaEjercicio`): un nivel; en «Horas», con la prueba por encima de 0, la natremia final «↓» o menos y la de partida «=». Texto del apartado 4 de la revisión (se repasa en la N7c).
- **Interfaz hasta la N7c:** el registro usa `natremiaInterfaz`, el modelo sin el ejercicio, el sudor, las relaciones 251–260, los casos 37–48 ni su aviso.

### Datos

- `src/fisiologia/ejercicio-agua.ts`: E6 «Prueba de resistencia» (0–1), E7 «Bebida el día de la prueba» (−1 a 1; 0 = según la sed; «durante la prueba» hasta K3), E8 «Calor» (0–1) y el mecanismo «Sudor» (M16). Los niveles de las ruedas son provisionales (N7c).
- **Relaciones 251–260** con las correcciones de la revisión: 251 también por debajo de 0 (S6); 252 `modula` la 13 solo por debajo de 0 (S5); 253 y 254 con la frase directa de 28332116 (S12); **256 = 255 × 1,21 × 0,27** (S10, un test lo ata); 257 con umbral 0,3 (S7); 258 para la analítica (S8) con el mismo umbral que la 257 (apartado 2.3: el flujo renal no baja hasta esfuerzos altos, PMID 29525855; está en la biblioteca, no como ajuste; **umbral validado por Edu el 26 nov 2026, K6**); **259 supuesto validado por Edu** (S9, lo dice su explicación y un test); 260 `modula` la 251 (−, 1) (S11).
- **Casos 37–48** en `src/temas/natremia/casos-ejercicio.ts`, con las celdas del apartado 5 (S18, S19, S22). 46, 47 y 48 son los casos nuevos B, C y D (S20); los 46 y 47 del borrador quedan fuera (S21). Frases de los casos en `Caso.fuentes`.

### Ajustes (relación, antes, después, motivo)

Búsqueda por coordenadas solo sobre las intensidades de 251–259 (252 y 260 fijas en 1, como dice la revisión), con margen 0,03 en los dos bordes de cada celda y en las comparaciones, y una penalización pequeña por alejarse del valor de partida. La 255 (y con ella la 256) y la 257 se quedan en su valor de partida. Ninguna relación fuera de 251–260 cambia.

| # | Relación | Antes | Después | Motivo |
| --- | --- | --- | --- | --- |
| 259 | Prueba modula la 251 (+) | 1 | 2 | S9: la duración tiene que alargar lo bebido de más. Con 1, el caso 38 no gana agua «↑» (+0,14) y la maratón sin beber (caso 46) apenas pierde agua (−0,13). Con 2, +0,18 y −0,18, y el 38 sin la 257 sigue «=» (−0,09) |
| 254 | Calor → Sudor (+) | 0,80 | 0,57 | Con 0,8 el calor sin beber (caso 40) vacía demasiado: agua −0,55 «↓↓» y renina +0,57 «↑↑» (la tabla pide «↓» y «↑»). Con 0,57, −0,47 y +0,48; natremia +0,43 «↑» |
| 253 | Prueba → Sudor (+) | 0,40 | 0,35 | Cuánto se suda en una maratón en fresco (riesgo 7 de la revisión): con 0,4 el agua del caso 38 queda en +0,17 y la natremia con restricción (caso 48) en +0,12. Con 0,35, +0,18 y +0,11 |
| 251 | Bebida → Agua corporal (+) | 0,50 | 0,48 | Ajuste fino del control (caso 39): célula +0,131 → +0,126 |
| 251 | Bebida → Agua corporal, por debajo de 0 | 0,50 | 0,47 | Ajuste fino de «nada» (S6): agua y renina del caso 40 a 0,01 y 0,02 de «↓↓» y «↑↑» → −0,47 y +0,48 |

Con las intensidades de partida (y el umbral de la 258) fallaban 3 celdas: agua del 38 (+0,13 «=»), agua y renina del 40 (−0,51 «↓↓», +0,55 «↑↑») y célula del 41 (−0,19 «↓»); y quedaban sin margen la célula del 39 (+0,13), el agua del 46 (−0,16) y la natremia del 48 (+0,12). Las dos llaves daban −0,04.

### Valores de los casos 37–48

Todos en «Horas» con partida crónica (valores del modelo, −1 a +1).

| Caso | Celdas |
| --- | --- |
| 37. Maratón en fresco según la sed | natremia −0,06 = · agua +0,02 = · célula +0,09 = · ADH +0,43 ↑ · diuresis −0,56 ↓↓ · creatinina +0,00 = |
| 38. Maratón en fresco bebiendo de más | natremia −0,25 ↓ · agua +0,18 ↑ · célula +0,36 ↑ · ADH −0,07 = · diuresis +0,07 = · osm. urinaria −0,08 = · aviso |
| 39. Control: el mismo hábito de bebida, un día sin prueba | natremia −0,08 = · agua +0,07 = · célula +0,13 = · ADH −0,22 ↓ · diuresis +0,24 ↑ · osm. urinaria −0,25 ↓ |
| 40. Calor sin beber | natremia +0,43 ↑ · agua −0,47 ↓ · célula −0,38 ↓ · sodio −0,12 = · vol. extracelular −0,35 ↓ · vol. circulante −0,26 ↓ · ADH +0,82 ↑↑ · sed +0,92 ↑↑ · diuresis −0,77 ↓↓ · osm. urinaria +0,61 ↑↑ · creatinina +0,32 ↑ · renina +0,48 ↑ (celda «↑ o ↑↑», K5) |
| 41. Calor según la sed | natremia +0,13 = · agua −0,21 ↓ · célula −0,13 = (celda «= o ↓», K10) · sed +0,54 ↑↑ · sodio −0,12 = · creatinina +0,24 ↑ |
| 42. Mayor en calor según la sed | natremia +0,18 ↑ · agua −0,25 ↓ · célula −0,18 ↓ |
| 43. Control: prueba corta | natremia +0,04 = · agua −0,05 = · célula −0,04 = · ADH +0,04 = · diuresis −0,08 = |
| 44. Con salino 0,9 % | natremia −0,24 ↓ · agua +0,64 ↑↑ · célula +0,34 ↑ · vol. extracelular +0,73 ↑↑ · sodio urinario +0,70 ↑↑ · aviso |
| 45. Con hipertónico a dosis baja | natremia −0,12 = · agua +0,27 ↑ · célula +0,17 ↑ · sin aviso de corrección rápida |
| 46. Maratón en fresco sin beber (B) | agua −0,18 ↓ · natremia +0,19 ↑ · sed +0,61 ↑↑ |
| 47. Ultra en fresco bebiendo de más (C) | natremia −0,33 ↓ · aviso |
| 48. Con restricción hídrica (D) | natremia +0,11 = · sin aviso |

**Comparaciones** (tests): diuresis 38 < 39 (+0,07 frente a +0,24) y orina 38 > 39 (−0,08 frente a −0,25); ADH 38 > 39; 41 < 40 en natremia; **42 − 41 = +0,05** (pedido: 0,03); 44 − 38 = +0,01 (el salino 0,9 % no corrige; pedido: menos de 0,05); 45 y 48 más altos que el 38; ultra (47) −0,33, por debajo de la maratón (−0,25); nada, según la sed y de más ordenan el agua y la natremia (46, 37, 38). **Dos llaves:** el 37 deja natremia y célula en «=»; el 38 sin la 257, natremia −0,09 «=».

**Celdas con margen por debajo de 0,03:** renina del 40 (+0,48, a 0,016 de «↑↑»), célula del 41 (−0,13, a 0,016 de «↓»), célula del 39 (+0,13, a 0,024), agua del 40 (−0,47, a 0,027) y célula del 42 (−0,18, a 0,030). La célula del 41 tira contra la natremia del 42: la célula sigue a la natremia y el mayor solo sube 0,05 más que el joven (233), así que no caben a la vez la natremia del 42 «↑» con margen y la célula del 41 «=» con margen.

**El caso 38 ya no es el estrecho** que temía la revisión: natremia −0,25 (a 0,10 de «=»), agua +0,18 (a 0,03 de «=»).

### Para Edu y para Fable

- **ADH del caso 38: −0,07 «=».** La celda es «= o ↑» (S19). Sale «inadecuadamente normal»: con la osmolaridad baja, en reposo (caso 39) está −0,22 «↓». La diuresis del 38 sale +0,07 «=» (en el 39, +0,24 «↑»).
- **Creatinina del caso 37: +0,00.** Con el umbral de la 258 (2.3), una maratón en fresco no llega a bajar la filtración lo bastante para mover la creatinina; con calor sí (40: +0,32; 41: +0,24). La celda es «= o ↑» (S22).
- **259 en 2:** con la prueba de maratón (0,6), lo bebido de más se multiplica por 2,2; en la ultra, por 3. Es el supuesto de S9; sin él la ultra bajaría menos que la maratón.
- **Medio paso de integración:** en «Horas», el caso 44 mueve la ADH y la reabsorción de agua hasta 0,15 con medio paso (sin cambiar la flecha de sus celdas). ~~El test del paso admite ahora 0,15 en «Horas»~~: desde K9, 0,1 con la excepción del caso 44 por nombre (abajo).
- Fable pidió ver la tabla de la calibración (casos 38 y 39 y las dos llaves) en una sesión corta.

## Revisión de «Horas» aplicada: H6–H8 (N6c, 25 nov 2026)

`docs/natremia/revision-horas-fable.md`. Edu aprobó el 25 nov 2026 H1–H12 con la opción principal. Aquí, los tres cambios del modelo (H6–H8); H9–H11 son de la interfaz y de las fichas (N6c).

### Resultado

- **Los 14 casos sin tratamiento, idénticos:** diferencia máxima 0 en «minutos», «días» y estado estable (ninguno de los tres cambios actúa sin tratamientos).
- **Casos 15–36 en verde** sin tocar ninguna otra intensidad: la «recalibración de los casos 29, 30 y 35» que pedía H7 no ha necesitado ajustes, solo comprobarlos (tabla de abajo). Una celda cambia, la que pedía H8: orina del caso 27 en estado estable, de «= o ↓» a «=».
- **Hipertensión idéntica:** la 246, la 248 y la 250 son de la biblioteca de tratamientos (`src/fisiologia/tratamientos.ts`), que la hipertensión no importa; la instantánea pasa sin regenerar.
- **Tests nuevos:** la 250 vale lo mismo que el máximo de la 242 (H6); el asa no empeora la polidipsia ni el SIADH (H7); con polidipsia, la tiazida deja la orina menos diluida, no más (H8).

### Ajustes (relación, antes, después, motivo)

| # | Relación | Antes | Después | Motivo |
| --- | --- | --- | --- | --- |
| 250 | Vaptán modula la 244 (−) | 0,80 | 0,60 | H6: mismo receptor V2 que la ADH, mismo bloqueo que la 242 (máximo 0,6). El receptor es uno: (ADH + desmopresina) × 0,4. Test que las ata. Persona sana con vaptán y desmopresina: natremia +0,13 → +0,07 «=» (vaptán solo +0,19; desmopresina sola −0,26) |
| 248 | Diurético de asa → Reabsorción de agua (−) | 0,30 | 0,60 | H7: con 0,3 el asa empeoraba la polidipsia (caso 35: −0,20 «↓») y el SIADH (−0,68 frente a −0,58), al revés de sus fuentes (PMID 40328519, 23905047). Con 0,6, neutra en los dos (−0,13 «=» y −0,57). Más de 0,6 no cabe por el caso 30 |
| 246 | Tiazida modula la 232 (−) | relaciones [232] | [232, 18] | H8 (no es una intensidad: cambia la lista de la 246 en la biblioteca). La tiazida bloquea el segmento que diluye: también la osmolaridad urinaria responde menos a la falta de ADH. Caso 28: orina −0,58 «↓↓» → −0,32 «↓» (polidipsia 0,5 sola: −0,36); ninguna natremia se mueve |

### Lo que cambia en los casos

| Caso | Valor | Antes | Después |
| --- | --- | --- | --- |
| 27. Tiazida en el mayor (estable) | Osmolaridad urinaria | −0,18 ↓ | −0,09 = (celda: «=», H8) |
| 28. Tiazida con polidipsia 0,5 (estable) | Osmolaridad urinaria | −0,58 ↓↓ | −0,32 ↓ (no es celda) |
| 29. Diurético de asa (estable) | Natremia · orina | −0,02 = · −0,20 ↓ | +0,05 = · −0,34 ↓ (vol. extracelular −0,33, potasio −0,23, renina 0,41: sin cambio) |
| 30. IC o cirrosis con asa (horas, aguda) | Natremia | −0,25 ↓ | −0,18 ↓ (margen 0,03) |
| 35. Asa con polidipsia 0,5 (estable) | Natremia | −0,20 ↓ | −0,13 = (celda «= o ↓») |

Otros valores: SIADH con asa, natremia −0,68 → −0,57 (sin asa −0,58); polidipsia a tope con asa, −0,52 → −0,49 (sin asa −0,29: queda el límite que señalaba H7, por el sodio que pierde); SIADH con tiazida, orina +0,25 → +0,13 (efecto pequeño y no real que avisaba H8); diabetes insípida central con vaptán y desmopresina, natremia +0,26 → +0,21.

## Fase N6b: tratamientos y escala «Horas» (25 nov 2026)

`docs/natremia/propuesta-n6.md` (borrador) con la revisión de Fable 5.2 (`docs/natremia/revision-n6-fable.md`). Edu aprobó el 25 nov 2026 las 20 recomendaciones (R1–R20) con la opción principal; donde la revisión corrige el borrador, manda la revisión. Sin interfaz todavía (N6c).

### Resultado

- **Tests:** 375 en verde (`npm test`), con `tests/natremia-tratamientos.test.ts` nuevo. Los casos 15–36 son 25 expectativas y 81 celdas, todas con margen de 0,03 o más. Los 14 casos sin tratamiento dan **exactamente** lo mismo que antes (diferencia 0, un test lo vigila): ningún ajuste de la N6 toca una relación que actúe sin tratamientos.
- **Hipertensión idéntica:** la instantánea pasa sin regenerar. La hipertensión no tiene `horizonteHoras`, no ofrece «Horas» y no importa ninguna relación nueva; la 84 cambia solo en la natremia.
- **Cotejo:** `NODE_USE_ENV_PROXY=1 npm run cotejar -- natremia`: **160 de 160 frases** literales en PubMed (108 artículos). 27 artículos nuevos en la bibliografía común, con su cita tomada de PubMed (E-utilities).
- **Celdas que no cupieron:** ninguna. Ninguna queda como `pendiente`.

### Motor

- **Escala «Horas»** (`'horas'` en `Escala`, entre «minutos» y «días»). Solo la tiene un tema con `parametros.horizonteHoras`: la natremia (0,2, R4: «Horas» = las primeras 24 horas). `simular(modelo, causas, 'horas', { partida })`, con el patrón de la sesión de ejercicio:
  1. **Partida:** las causas sin tratamientos (nodos `farmaco`) en «Días» (partida **aguda**, R1) o en estado estable (partida **crónica**, por defecto). Queda en `Resultado.base`.
  2. **Encima, los tratamientos:** desde la partida se integran los acumuladores (agua y sodio) durante `horizonteHoras` y después se relaja el resto.
  3. **Lo lento** (R2): las relaciones de estado estable (66, 75, 228, 229) actúan con el valor de partida de su origen en la crónica (modo `congelada` de la sesión) y siguen apagadas en la aguda.
- **Partida aguda** (R3): «Días» no es un equilibrio, así que sin tratamiento la enfermedad sigue avanzando (SIADH agudo: natremia de −0,46 en «Días» a −0,59 tras las horas; célula de 0,57 a 0,65). Un tratamiento en la aguda se compara con «las mismas horas sin tratar» (tests de los casos 18 y 30). En la crónica, sin tratamiento, «Horas» = estado estable (diferencia < 1e-4, test).
- **Sueros solo en «Horas»** (R5), sin tocar la hipertensión: sus relaciones (237–240) llevan `tiempo: 'horas'` y `hasta: 'horas'`. `relacionActiva` las enciende solo en «Horas»: en «minutos» empiezan más tarde y en «días» y estado estable ya han terminado. En «Horas» las demás relaciones actúan como en «Días». Las tres escalas de siempre conservan su orden relativo y ninguna relación de la hipertensión dice «horas», así que nada cambia para ella. Un suero mantenido en estado estable no hace nada (test); la interfaz desactivará sus ruedas fuera de «Horas» (N6c).
- **Aviso de corrección rápida** (R12–R14, `avisoCorreccionRapida` en `src/motor/avisos.ts`, datos en `avisos.correccionRapida` del tema): en «Horas» con partida crónica, si la célula del cerebro sale «↓» o «↓↓». Nivel según la natremia de partida: **riesgo** si era «↓↓», **precaución** si era «↓»; sin aviso si era normal o alta (la hipernatremia corregida deprisa no avisa, R14). Texto con «unos 10 mmol/L en las primeras 24 horas» y PMID 35852524 (R13); los textos los revisará Fable con las fichas (N6c).
- **Interfaz hasta la N6c:** el registro usa `natremiaInterfaz`, el mismo modelo sin tratamientos, sin «Horas», sin aviso y sin los casos 15–36 (da exactamente lo mismo, test). Los tests y los scripts (`calibrar`, `fuentes`, `cotejar`) usan el modelo completo (`modelosAmpliados` en `src/temas/en-construccion.ts`).

### Datos

- **8 tratamientos** (`tipo: 'farmaco'`, 0–1): seis nuevos en la biblioteca común (`src/fisiologia/tratamientos.ts`: suero salino 0,9 %, salino hipertónico 3 %, restricción hídrica, vaptán, desmopresina, urea oral; T1–T6) y la tiazida y el asa de la fase 4 (82–85).
- **Relaciones 237–250** según la revisión: 237 = 238 / 1,21 (R7); sueros solo en «Horas» (R5); 241 bloquea la 13 y la 201 (0,6); 242 bloquea la 11 hasta 0,6 (R10); **243 fuera** (la sed del vaptán sale sola: caso 33, «↑↑»; caso 22 en estado estable, «↑»); 244 = intensidad de la 11, con un test que las ata (R9); 245; 246 modula la 232 (−, 0,5); **247 fuera** (R11: la tiazida sola sale «=» y el caso 27 cabe sin ella); 248 como suma asa → reabsorción de agua (−, 0,3) (R8); 249 y 250 como «modula» (R6). La 240 sale de la 239 con la misma cuenta que la 237 (ver la tabla).
- **Casos 15–36** en `src/temas/natremia/casos-tratamiento.ts`, con las celdas de la revisión (R16–R19): el 19, el 31 y el 32 solo en «Horas»; el 26 en «Días»; el 30 en «Horas» con partida aguda y comparación numérica; casos nuevos 34–36. Las comparaciones (16 frente a 18, 19 frente a 20, 20 frente a 21, 22 frente a 23, 25 igual que el 3, 28 frente a 35, 30 frente a las mismas horas sin asa…) están en `tests/natremia-tratamientos.test.ts`. Cada expectativa de «Horas» dice su partida y, si toca, el aviso que tiene que salir (los casos 20 y 22 no lo exigen, R17).
- **Fuentes de los casos y del aviso:** `Caso.fuentes` y `correccionRapida.fuentes` (frases que respaldan un resultado, no una relación). Se cotejan con las demás y salen en `docs/natremia/fuentes.md`.

### Ajustes (relación, antes, después, motivo)

«Antes» es la intensidad de partida: la del borrador con las correcciones de la revisión. Están en `src/temas/natremia/calibracion.ts`.

| # | Relación | Antes | Después | Motivo |
| --- | --- | --- | --- | --- |
| 238 | Salino 0,9 % → Sodio corporal (+) | 0,60 | 3 | Un suero actúa en horas y una enfermedad tarda días: las intensidades con nombre no sirven (revisión, 1.4). Con 3: vómitos con salino, volumen circulante de −0,51 a −0,02, ADH «↓↓», diuresis «↑↑», natremia de −0,46 a −0,36 (caso 20); SIADH, la natremia no mejora (−0,58 → −0,59) y el sodio urinario sube «↑↑» (caso 19); persona sana, volumen extracelular «↑↑» con la natremia en 0,00 (caso 31). Con 4 o más, el agua del caso 19 se acerca al tope |
| 237 | Salino 0,9 % → Agua corporal (+) | 0,50 | 2,48 | Siempre la 238 / 1,21 (R7, la 208 del tema), con un test |
| 239 | Salino hipertónico → Sodio corporal (+) | 1 | 4,4 | Dosis plena en el SIADH crónico: natremia −0,58 → −0,08 y célula −0,42 (aviso «riesgo», caso 16); dosis 0,3: −0,45 y +0,06 (sin aviso, caso 17). La revisión proponía 4; con 4 la natremia del caso 18 queda en −0,150 (frontera de «=») y su osmolaridad en −0,16: dos flechas distintas sin glucosa (regla D9). Con 4,4, −0,10 y −0,11 |
| 240 | Salino hipertónico → Agua corporal (+) | 0,25 | 1,09 | Siempre la 239 × 154/513 / 1,21, con un test. **Distinto de la revisión**, que proponía la 239 × 0,3 sin dividir por 1,21 (1,2 con la 239 en 4): así el hipertónico guarda con el salino 0,9 % la misma proporción que en la realidad. Las flechas de los casos 16–18, 32 y 36 son las mismas con una cuenta y con la otra |
| 244 | Desmopresina → Reabsorción de agua (+) | 1 | 1,26 | R9: la intensidad de la 11. Diabetes insípida central con desmopresina exactamente normal (caso 24) |
| 245 | Urea → Diuresis (+) | 0,60 | 0,65 | Diuresis del SIADH con urea en «Horas» «↑» con margen (0,22; con 0,6, 0,17). Algo por encima del intervalo de la revisión (0,3–0,6). La urea sigue subiendo la natremia menos que el vaptán en «Horas» (−0,42 frente a −0,33) |
| 84 | Diurético de asa → Reabsorción de Na (−) | 0,80 | 0,70 | Solo en la natremia. Con 0,8 la renina del caso 29 quedaba en 0,49, a 0,01 de «↑↑». Con 0,7: renina 0,41, volumen extracelular −0,33, potasio −0,23. La revisión pedía no pasar de 1 |

Sin ajuste (con la intensidad de la revisión): 241 (0,6), 242 (0,6), 246 (0,5), 248 (0,3; 0,6 desde H7), 249 (1), 250 (0,8; 0,6 desde H6), 82, 83 y 85 (las de la fase 4). Parámetro nuevo: `horizonteHoras` = 0,2 (R4), sin cambiar.

### Valores de los casos 15–36

Partida = natremia sin tratamiento (crónica: estado estable; aguda: «Días»).

| Caso | Escala | Partida | Natremia | Célula del cerebro | Otros | Aviso |
| --- | --- | --- | --- | --- | --- | --- |
| 15. SIADH con restricción hídrica | Estable | — | −0,38 ↓ | 0,12 = | Diuresis −0,64; orina 0,50 | — |
| 16. SIADH crónico, hipertónico 1 | Horas | −0,58 | −0,08 = | −0,42 ↓ | Osmolitos −0,57 (congelados) | Riesgo |
| 17. SIADH crónico, hipertónico 0,3 | Horas | −0,58 | −0,45 ↓ | 0,06 = | — | No |
| 18. SIADH agudo, hipertónico 1 | Horas (aguda) | −0,46 | −0,10 = | 0,14 = (sin tratar, 0,65) | Osmolitos 0 | No |
| 19. SIADH con salino 0,9 % | Horas | −0,58 | −0,59 ↓↓ | 0,20 ↑ | Sodio urinario 0,87; orina 0,30 | No |
| 20. Vómitos con salino 0,9 % | Horas | −0,46 | −0,36 ↓ | 0,03 = | Vol. circulante −0,02; ADH −0,63; diuresis 0,53; orina −0,54 | No |
| 21. Vómitos con salino y desmopresina | Horas | −0,46 | −0,53 ↓↓ | 0,23 | Diuresis −0,26 (caso 20: 0,53) | No |
| 22. SIADH con vaptán | Horas / estable | −0,58 | −0,33 ↓ / 0,08 = | −0,09 = | Estable: sed 0,25; diuresis 0,22; orina −0,22 | No |
| 23. SIADH con urea | Horas / estable | −0,58 | −0,42 ↓ / −0,28 ↓ | 0,02 = | Diuresis 0,22 en horas, −0,22 en estable | No |
| 24. DI central con desmopresina | Estable | — | 0,00 | 0,00 | Todo 0; ADH −1 | — |
| 25. DI nefrogénica con desmopresina | Estable | — | 0,30 ↑ | 0,06 = | Igual que el caso 3; diuresis 0,64 | — |
| 26. Polidipsia con desmopresina | Días | — | −0,68 ↓↓ | 0,70 ↑↑ | Diuresis −0,06 y orina 0,06 (inadecuadamente normales) | — |
| 27. Tiazida en el mayor | Estable / días | — | −0,12 = | 0,03 = | Sodio urinario −0,11 (días 0,19); orina −0,18; vol. extracelular −0,23; potasio −0,34 | — |
| 28. Tiazida con polidipsia 0,5 | Estable | — | −0,33 ↓ | 0,09 = | Polidipsia 0,5 sola: −0,09; diuresis 0,30 | — |
| 29. Diurético de asa | Estable | — | −0,02 = | 0,00 = | Vol. extracelular −0,33; potasio −0,23; orina −0,20; renina 0,41 | — |
| 30. IC o cirrosis con asa | Horas (aguda) | −0,27 | −0,25 ↓ | — | Vol. extracelular 0,51 (sin asa, 0,59) | No |
| 31. Salino 0,9 % solo | Horas | 0 | 0,00 = | — | Vol. extracelular 0,71; sodio urinario 0,80 | No |
| 32. Hipertónico solo | Horas | 0 | 0,39 ↑ | −0,36 ↓ | Sed 0,74; ADH 0,34 | No |
| 33. Vaptán solo | Estable | — | 0,19 ↑ | 0,04 = | Sed 0,55; diuresis 0,48 | — |
| 34. Desmopresina sola | Estable | — | −0,26 ↓ | — | ADH −0,58; sed −0,24 | — |
| 35. Asa con polidipsia 0,5 | Estable | — | −0,20 ↓ | — | Tiazida con la misma polidipsia: −0,33 | — |
| 36. Polidipsia crónica, hipertónico 0,5 | Horas | −0,29 | −0,02 = | −0,30 ↓ | — | Precaución |

Otros valores que salen solos: restricción hídrica en el SIADH en «Horas», natremia −0,58 → −0,50 (lenta, como en la clínica); persona sana con restricción, natremia 0,21 y sed 0,59; vaptán con desmopresina en estado estable, natremia 0,13 (vaptán solo 0,19; desmopresina sola −0,26).

### Para Edu y para Fable

- **Volver a Fable 5.2** (lo pide la revisión): en una sesión corta, la calibración de «Horas» (horizonte 0,2; sueros 238 = 3, 239 = 4,4) y, con las fichas de la N6c, los textos del aviso.
- **Preguntas para Edu:**
  1. **La 240 por la cuenta del modelo** (la 239 × 154/513 / 1,21 = 1,09) y no la de la revisión (la 239 × 0,3 = 1,32 con la 239 en 4,4). Las flechas son las mismas; es una cuestión de coherencia con la 237.
  2. **La 239 en 4,4** y no en 4, para que la natremia y la osmolaridad del caso 18 tengan la misma flecha.
  3. **La 245 en 0,65**, algo por encima del intervalo de la revisión (0,3–0,6), para dar margen a la diuresis del caso 23 en «Horas».
  4. **La 250 en 0,8 con la 242 en 0,6:** con el vaptán y la desmopresina a dosis plena la natremia sale 0,13 (vaptán solo, 0,19). No es «igual que el vaptán solo», como decía la revisión con la 242 en 0,8; queda más cerca del vaptán que de la desmopresina (test). ¿Se deja o se iguala la 250 a la 242?
  5. **El caso 22 en «Horas» no da aviso** (célula −0,09): la revisión no lo exigía (R17). Solo el caso 16 da «riesgo» y el 36 «precaución».
  6. **Artículos del borrador que no entran** en la bibliografía porque no respaldan ningún dato del modelo (un test exige que cada artículo se use): 24569125 (la cifra de la guía no está en su resumen; la da 35852524), 11723783 y 17395650 (la urea protege el cerebro: solo en «Límites conocidos»), 39845881 (la 249 usa las frases de la revisión, F4), 34718110 (sin frase) y 12861122 y 41589540 (alternativas de F1). Si alguno debe salir en una ficha, entrará en la N6c como fuente de un texto.

## Revisión de Fable de la D9, aplicada (24 nov 2026)

`docs/natremia/revision-d9-fable.md`. Edu aprobó las 13 decisiones (E1–E13) con la recomendación de Fable.

- **E1–E7:** se aceptan la 9 en 3, la 235 en 2,35, la 64 por encima de 0 en 0,44, la 210 en 1,12, el umbral −0,2 de la 77 (solo en la natremia), la 31 en 0,07 y el horizonte de «días» en 0,45. Todos tienen una ventana: moverlos hacia cualquiera de los dos lados rompe alguna celda.
- **E8–E11, cambios pequeños para dar margen:**

| Qué | Antes | Después | Motivo |
| --- | --- | --- | --- |
| Caso 6, volumen circulante efectivo (tabla) | ↓↓ | ↓ o ↓↓ | La lección (falta de volumen que libera la ADH) la da el volumen extracelular, que tiene margen. El valor (−0,51) estaba en la frontera |
| Caso 9, ADH (tabla) | ↑ | ↑ o ↑↑ | En la diabetes descompensada la ADH está «markedly elevated» (PMID 108167). Libera a la osmolaridad, que estaba en 0,506 |
| 203 hiperglucemia → diuresis | 2,41 | 2,48 | Margen para la osmolaridad «↑↑» del caso 9 (0,54) |
| 45 TFG → creatinina | 1,22 | 1,1 | El control de la sal baja (caso 13) queda en «=» con margen; la falta de agua en días sigue dando «↑» con margen |
| Caso 10 en días, sodio urinario (tabla) | = o ↑ | ↓ o = | En días el riñón ya retiene sodio (renina, aldosterona y creatinina «↑»), como en el caso 11 en días |

- **Resultado:** 269 de 269 comprobaciones. Solo queda una celda sin margen de 0,03: la osmolaridad urinaria del caso 12 (−0,142, «= o ↑»). Es de estructura (E12): se deja y se anota en «Límites conocidos» de la propuesta.
- **E13:** el escalón del mando de pérdidas digestivas se acepta. Es la saturación del riñón: cuando ya no puede retener más sodio, cada pérdida de más se nota entera. En flechas no se ve como un salto. Irá una frase en la nota o en la ficha del caso 6 (N5).
- **Para la N4:** en el control de la sal baja (caso 13) la TFG sale «↓» (−0,40) con muy poca falta de volumen; cuando la vista enseñe los mecanismos, conviene mirarlo.
- **Para las fichas (N5):** no escribir que la sed responde antes o más que la ADH (en personas sanas suben a la vez, PMID 3791867), ni que la angiotensina II da sed (da poca en humanos, PMID 2485268). La sed del caso 7 es por falta de volumen circulante.

## Recalibración D9 (24 nov 2026)

Edu aprobó el 24 nov 2026 todas las decisiones de la revisión de Fable 5.2. Esta es la D9: una recalibración con condiciones, después de aplicar D1–D8 y D10–D13. Resultado: **269 de 269 comprobaciones, sin ninguna celda pendiente.** La hipertensión no cambia (la instantánea pasa sin regenerar) y `npm run cotejar -- natremia` encuentra las 100 frases.

### Las cuatro celdas pendientes

| Caso | Escala | Valor | Tabla | Antes | Ahora |
| --- | --- | --- | --- | --- | --- |
| 6. Vómitos o diarrea | estable | Volumen circulante efectivo | ↓↓ | ↓ (−0,496) | ↓↓ (−0,507) |
| 6. Vómitos o diarrea | estable | Aldosterona | ↑↑ | ↑ (0,488) | ↑↑ (0,56) |
| 7. Insuficiencia cardíaca o cirrosis | estable | Sed | ↑ | = (0,08) | ↑ (0,20) |
| 10. Falta de agua | días | Sodio urinario | = o ↑ | ↓ (−0,153) | = (−0,146) |

La sed del caso 7 sale «↑», así que la tabla se queda en «↑» (no hace falta pasarla a «= o ↑», D8).

### Las condiciones de la D9

| Condición | Cómo queda |
| --- | --- |
| La 15 vuelve a 1 | Hecho: se quita el ajuste. Fija en la búsqueda |
| La 216 no pasa de 1 | 1 (antes 1,06) |
| La 64 por encima de 0 no pasa de 1 | 0,44 (antes 1,75). Ahora la falta de volumen da más sed (0,77) que la que quita el exceso (0,44), como en la fisiología |
| D14: la sed del caso 12, «da sed, se bebe» | Sale «↑» (0,19) con diuresis 0,16: la nota no cambia. Test nuevo: «la sal da sed» |
| Natremia y osmolaridad con la misma flecha sin glucosa | La 210 baja de 1,65 a 1,12 y su ganancia pasa a la 8 (0,65 → 0,94), la 235 (1,6 → 2,35), la 9 (1,75 → 3 por encima de 0; 0,7 → 0,86 por debajo) y la 227 (ver abajo). Test nuevo: todos los casos sin hiperglucemia, en las tres escalas y con sus ajustes («sin agua», «con edad 0»). Antes fallaban el caso 1 en días, el 6 y el 11 con edad 0 |
| Margen de 0,03 en las celdas de una sola flecha | Lo cumplen todas menos tres (abajo). Antes eran 16 |
| Horizonte de «días» 0,45 | Adoptado: con 0,45 la búsqueda da menos celdas sin margen que con 0,4 y la 67 y la 203 ya no llegan al máximo |
| La 227 por encima de 0 | De 0,7 a 0,91. Por debajo, de 1,5 a 2,05. Respecto a la natremia (multiplicando por la 210), la asimetría es casi la de antes: 1,0 por encima y 2,3 por debajo (antes 1,2 y 2,5). Más cerca de 1 / 1,3 no salen las células «↑↑» de la hiponatremia recién instaurada (casos 1 y 5 en días) |
| La 31 | Se queda casi anulada (0,1 → 0,07). Con un mínimo de 0,15 la búsqueda empeora el resto, sobre todo la dieta baja en sal (caso 13). La sed del caso 7 sale por el volumen (64 por debajo de 0, 0,77) y porque la osmolaridad ya no baja tanto (210) |
| Umbral y peso de la 77 | Umbral de −0,4 a −0,2, el mismo que la 63 (el simpático no responde después que la ADH). Peso de 3 (máximo de la búsqueda) a 1,32, y la 23 de 2 a 1,65 |
| D6 libres (235, 236 y 63) | 235: 1,6 → 2,35 (por la 210) · 236: vuelve a 1,1 · 63 por debajo de 0: 1,7 → 1,58 |

### Celdas sin margen de 0,03

| Caso | Escala | Valor | Tabla | Modelo | Por qué |
| --- | --- | --- | --- | --- | --- |
| 6. Vómitos o diarrea | estable | Volumen circulante efectivo | ↓↓ | −0,507 | Va atado a la natremia del mismo caso («↓», −0,46): perder más sodio baja más el volumen y también la natremia. Con la 202 y la 206 en 0,65 el volumen gana margen, pero la natremia pasa a «↓↓» |
| 9. Hiperglucemia | estable | Osmolaridad | ↑↑ | 0,506 | La sed la regula: subir la 211 la deja igual y baja el agua perdida a «=» (con 1,0 el agua sale −0,146) |
| 13. Control: dieta baja en sal | estable | Creatinina | = | 0,124 | A 0,026: la creatinina tiene que subir «↑» en los vómitos y en la falta de agua en días con la misma 45 |

Dos celdas de varias flechas quedan además a menos de 0,03 del borde de su intervalo: el sodio urinario del caso 10 en días (−0,146, «= o ↑») y la osmolaridad urinaria del caso 12 (−0,142, «= o ↑»). Las dos cumplen la tabla, pero un cambio pequeño las puede romper.

### Balance de agua, antes de buscar

Se razonó antes de buscar, para no hacerlo a ciegas (apartado 1.1 de la revisión, «se orina lo que se bebe»):

- **Sed del caso 7.** El agua corporal del caso 7 está en el tope (descompensado), así que el acumulador no está en equilibrio: la sed no tiene que igualar la diuresis y puede subir. Faltaba que la sed por volumen (64 por debajo de 0) ganara a la osmolaridad baja; con la 210 más baja, la osmolaridad del caso 7 pasa de −0,38 a −0,23 y basta con subir algo la 64 por debajo de 0.
- **Sed del caso 12.** En estado estable la sed iguala la diuresis (13 frente a 19). La sal sube la osmolaridad, que sube la sed y también la ADH, que retiene agua. Para que la sed salga «↑» el agua tiene que subir hasta que el escape (75) suba la diuresis al nivel de la sed. Con la 64 por encima de 0 en 1,75 el volumen alto anulaba la sed; con 0,44 el cruce queda en sed 0,19 y diuresis 0,16.
- **Volumen y aldosterona del caso 6.** Con la suprarrenal en sus pesos de partida (D7) el riñón retiene más sodio y el volumen vuelve hacia 0. Van atados a la natremia del mismo caso: más pérdida de sodio baja el volumen, pero también la natremia, que tiene que quedarse en «↓». No hay un peso que lo decida solo: comprobado después, con la 28 en 0,88 (la de antes) la natremia del caso 6 pasa a «↓↓».
- **Sodio urinario del caso 10 en días.** Es la 225 (reabsorción de sodio, lo baja) contra la 230 (reabsorción de agua, lo sube). Comprobado después: lo deciden la 225 (0,9 → 0,86), la 230 (0,55 → 0,57) y la 214 (0,83 → 0,77); con cualquiera de las tres en su valor de antes vuelve a «↓».

### Cómo se hizo

`npm run calibrar -- natremia --metodo es --modula --desde-calibrado --natremia-osm --max-iteraciones 80000`, con `--congeladas` para la 202 y la 206 (convención isotónica), la 15 en 1 y la suprarrenal en sus pesos de partida (222, 223, 34 y 36), `--maximos` (216 y 64 por encima de 0 en 1; 210 en 1,12; 233 en 0,4 y 234 en 0,45), `--minimos` (210 en 1; 233 y 234 en 0,3), `--objetivos 12:estable:sed=↑` (D14) y un margen de 0,045. El punto de partida repartía la ganancia de la 210 (1,05) entre la 8, la 235, la 9, la 227 y la 228. Cuatro búsquedas en paralelo (horizonte 0,4 o 0,45 × umbral de la 77 −0,4 o −0,2), 3000 evaluaciones cada una; la mejor, horizonte 0,45 y umbral −0,2, se afinó con margen 0,065. Después se redondeó a dos decimales y se devolvió a su valor anterior cada peso que no hacía falta mover (cambio de 0,08 o menos que no empeoraba ningún fallo ni ningún margen).

El calibrador tiene opciones nuevas para esto: `--maximos`, `--umbrales 77=-0.2`, `--horizonte`, `--objetivos` (flechas que se buscan en lugar de las de la tabla), `--natremia-osm` (cada diferencia de flecha entre natremia y osmolaridad sin glucosa cuenta como fallo, también en «días») y el aviso de las celdas sin margen. Con varias flechas contiguas («= o ↑») el margen solo se pide en los bordes de fuera.

**Lo que hay que saber:** cambian 56 pesos, casi todos poco. La búsqueda mueve a la vez todo lo que está en el mismo bucle, y lo que de verdad cambia de sentido está en la tabla de condiciones de arriba. Con medio paso de integración, «días» cambia como mucho 0,06 (renina del caso 11). El escalón del final del mando de pérdidas digestivas sigue: de 0,9 a 1, la natremia pasa de −0,19 a −0,46 y el simpático de 0,20 a 0,38 (antes, de 0,09 a 0,45).

### Lo que cambia (relación, antes, después, motivo)

«Antes» es el valor tras las decisiones D1–D8 (commit c673bc5); «después», el de esta recalibración. Las relaciones con asterisco vienen de la hipertensión con otro origen o destino.

| # | Relación | Peso | Antes | Después | Motivo |
| --- | --- | --- | --- | --- | --- |
| 8 | Osmolaridad plasmática efectiva (tonicidad) → ADH (vasopresina) (+) | por encima de 0 | 0,65 | 0,94 | Osmolaridad alta → ADH: «↑» en la diabetes insípida nefrogénica con osmolaridad «= o ↑» (caso 3) y «↑↑» en la falta de agua (caso 10). Sube de 0,65 a 0,94 en la D9 porque la 210 baja: sin ella, la ADH respondía menos que la sed |
| 9 | Osmolaridad plasmática efectiva (tonicidad) → Sed (+) | por encima de 0 | 1,75 | 3 | La sed sube «↑↑» en la diabetes insípida con la osmolaridad solo «= o ↑» (casos 2 y 3). Sube de 1,75 a 3 en la D9 porque la 210 baja; es una ganancia de bucle (D10), no una magnitud |
| 9 | Osmolaridad plasmática efectiva (tonicidad) → Sed (+) | por debajo de 0 | 0,7 | 0,86 | La sed baja menos de lo que sube (tiene suelo): en el SIADH y en la dieta pobre en solutos la osmolaridad baja «↓↓» y la sed solo «↓» (casos 1 y 5) |
| 11 | ADH (vasopresina) → Reabsorción de agua (+) | única | 1,5 | 1,26 | La ADH tiene que poder concentrar mucho la orina: diuresis «↓↓» en la falta de agua (casos 10 y 11), y la orina más diluida posible sin ADH (casos 2 y 4) |
| 13 | Sed → Agua corporal total (+) | única | 1,5 | 1,31 | Balance de agua: lo que se bebe iguala lo que se orina. En un acumulador el peso solo cuenta frente a los demás (D10): la 13 frente a la 19 (1,51) decide cuánta sed hace falta para igualar la orina abundante de la diabetes insípida sin que suba la natremia (casos 2 y 3). Recalibración D9: con la 15 en 1 y la 210 en 1,12, 1,31 |
| 15 | Acceso al agua ⊗ 13 | única | 0,74 | 1 (partida; se quita el ajuste) | Condición de la D9: con 1, «acceso nulo» no deja beber nada (con 0,74 se bebía una cuarta parte de la sed). Era la única relación heredada sin asterisco que cambiaba de peso |
| 16 | Reabsorción de agua → Diuresis (−) | por encima de 0 | 1,27 | 1,25 | Diuresis «↓↓» en la falta de agua en estado estable (casos 10 y 11) |
| 18 | Reabsorción de agua → Osmolaridad urinaria (+) | única | 0,9 | 0,92 | Osmolaridad urinaria «↑↑» en la falta de agua (caso 10) y solo «↑» en el mayor, que concentra peor (caso 11) |
| 21 | Perfusión renal → Renina (−) | única | 0,33 | 0,21 | Con la perfusión renal muy sensible (76), la renina subía «↑↑» en la falta de agua en días (caso 10, renina «↑») |
| 22 | Tasa de filtración glomerular (TFG) → Renina (−) | única | 0,12 | 0,09 | Ídem con la filtración: la renina dependía de más de la TFG |
| 23 | Actividad simpática → Renina (+) | única | 2 | 1,65 | El simpático solo se activa con una pérdida de volumen apreciable (77) y entonces sube mucho la renina: renina y aldosterona «↑↑» en los vómitos (caso 6). Con la 77 recalibrada (D9) basta 1,65 |
| 26 | Renina → Angiotensina II (+) | única | 0,98 | 1 | Vuelve a su valor de partida (1): en la recalibración D9 ya no hace falta |
| 28 | Angiotensina II → Aldosterona (+) | por encima de 0 | 0,88 | 1 | Vuelve a su valor de partida (1): en la recalibración D9 ya no hace falta |
| 28 | Angiotensina II → Aldosterona (+) | por debajo de 0 | 1,14 | 1,41 | Aldosterona «↓» con la sal (caso 12), con margen |
| 29 | Angiotensina II → Reabsorción tubular de Na (+) | única | 0,58 | 0,49 | Ajuste fino de la reabsorción de sodio por la angiotensina II |
| 30 | Angiotensina II → ADH (vasopresina) (+) | única | 0,05 | 0,08 | La angiotensina II apenas cuenta en la ADH: si no, la hiperglucemia y la falta de agua en «días» subían la ADH de más |
| 31 | Angiotensina II → Sed (+) | única | 0,1 | 0,07 | Angiotensina II → sed casi anulada: con la angiotensina alta la sed subía de más en la dieta baja en sal (caso 13). Revisada en la D9: la búsqueda no la sube (con un mínimo de 0,15 empeora el resto) y la sed del caso 7 sale «↑» por el volumen (64) y por la osmolaridad, que ya no baja tanto (210) |
| 37 | Actividad mineralocorticoide → Potasio plasmático (−) | única | 0,73 | 0,6 | Vuelve a su valor de partida (0,6): en la recalibración D9 ya no hace falta |
| 42 | Tasa de filtración glomerular (TFG) → Diuresis (+) | única | 0,14 | 0,05 | Con la filtración baja la orina bajaba tanto que retenía agua y daba hiponatremia en la dieta baja en sal (caso 13) |
| 43 | Reabsorción tubular de Na → Diuresis (−) | única | 0,11 | 0,05 | Ídem con la reabsorción de sodio: el agua que sigue al sodio retenido bajaba la natremia del caso 13 |
| 45 | Tasa de filtración glomerular (TFG) → Creatinina plasmática (−) | única | 1,4 | 1,22 | La creatinina sube «↑» en cuanto la filtración pasa el umbral (casos 6 y 10) |
| 63 | Volumen circulante efectivo → ADH (vasopresina) (−) | por debajo de 0 | 1,7 | 1,58 | Pasado el umbral (−0,2), la pérdida de volumen libera la ADH aunque la osmolaridad sea baja: ADH «↑» en los vómitos, la insuficiencia cardíaca y la suprarrenal (casos 6, 7 y 8). Con la 236, que quita el freno osmótico, basta 1,58 (antes 2,89 y, tras la D6, 1,7) |
| 64 | Volumen circulante efectivo → Sed (−) | por encima de 0 | 1,75 | 0,44 | Con mucho volumen circulante la sed se frena, pero poco. Recalibración D9: la 64 por encima de 0 no pasa de 1 (antes 1,75, al revés de la fisiología); con 0,44 la sal da sed «↑» (caso 12: «da sed, se bebe», D14) |
| 64 | Volumen circulante efectivo → Sed (−) | por debajo de 0 | 0,62 | 0,77 | Con poco volumen circulante hay sed: «↑» en la insuficiencia cardíaca (caso 7) sin que la dieta baja en sal pase de «=» (caso 13). Ahora la falta de volumen da más sed (0,77) que el exceso la frena (0,44) |
| 66 | Tasa de filtración glomerular (TFG) → Potasio plasmático (−) | única | 0,6 | 0,69 | Ajuste fino de la recalibración D9 (la filtración baja sube el potasio y este, la aldosterona): con 0,6 el sodio urinario del caso 7 se queda sin margen («↓↓», a menos de 0,03 de la frontera) |
| 67 | Acceso al agua → Agua corporal total (+) | única | 3 | 2,68 | La falta de agua tiene que vaciar el agua corporal en «días» (casos 10 y 11, agua «↓↓») antes de que el riñón recupere el sodio. Con el horizonte de «días» en 0,45 (D9) ya no hace falta llegar al máximo de la búsqueda (3) |
| 69 | Volumen circulante efectivo → Renina (−) | única | 0,8 | 0,82 | El volumen circulante es el principal regulador de la renina (PMID 23096366): renina «↑» en la dieta baja en sal (caso 13) |
| 74 | Angiotensina II → Tasa de filtración glomerular (TFG) (+) | única | 0,25 | 0,12 | Ajuste fino: la angiotensina II sostiene poco la filtración, que tiene que caer en la falta de volumen (creatinina «↑», casos 6 y 10) |
| 75 | Agua corporal total → Reabsorción de agua (−) | única | 3 | 2,25 | Escape fuerte en el SIADH: la orina vuelve a «= o ↓» y el agua retenida queda en «↑», no «↑↑» (caso 1). Ganancia de un bucle (D10); con la D9 basta 2,25 y ya no está en el máximo de la búsqueda (3) |
| 76 | Volumen circulante efectivo → Perfusión renal (+) | por debajo de 0 | 2 | 1,97 | Con poco volumen circulante baja la filtración: creatinina «↑» en los vómitos y en la falta de agua en días (casos 6 y 10) |
| 77 | Volumen circulante efectivo → Actividad simpática (−) | por debajo de 0 | 3 | 1,32 | Activación simpática con poco volumen circulante (casos 6 y 8). Recalibración D9: umbral de −0,4 a −0,2, el mismo que la ADH no osmótica (63), porque el simpático no responde después que la ADH; con ese umbral basta 1,32 (antes 3, en el máximo de la búsqueda) |
| 121 | Edad ⊗ 67 | única | 1 | 1,26 | Con la edad, la misma falta de agua deshidrata bastante más: la natremia del caso 11 es «↑↑» y con la edad en 0 solo «↑». Sube de 1 a 1,26 en la recalibración D9: con la 15 en 1 la falta de acceso ya no deja beber, y la creatinina del caso 11 en días tiene que subir «↑» con margen |
| 201 | Polidipsia primaria → Agua corporal total (+) | única | 1,4 | 1,3 | La polidipsia tiene que dar diuresis «↑↑» (caso 4) y, con la dieta pobre en solutos, natremia «↓↓» (caso 5) |
| 203 | Hiperglucemia → Diuresis (+) | única | 3 | 2,41 | Diuresis osmótica de la hiperglucemia: la orina tiene que poder más que la sed para que se pierda agua (caso 9, agua «↓»; PMID 108167, «overwhelming solute diuresis»). Con la 210 en 1,12 (D9) basta 2,41: ya no está en el máximo de la búsqueda (3) |
| 204 | Ingesta de sal → Sodio corporal (+) | única | 0,37 | 0,35 | La sal tiene que mover el sodio menos de lo que lo hacen las pérdidas digestivas (204/205 ≈ 0,53, 206/205 ≈ 0,86): dieta baja en sal con natremia «=» (caso 13) y vómitos con volumen «↓↓» (caso 6) |
| 208 | Agua corporal total → Natremia (−) | única | 1,25 | 1,21 | Ajuste fino: si sobran agua y sodio (caso 7) la natremia baja |
| 210 | Natremia → Osmolaridad plasmática efectiva (tonicidad) (+) | única | 1,65 | 1,12 | Recalibración D9: sin glucosa, la natremia y la osmolaridad tienen que dar la misma flecha (un test lo vigila). Con 1,65 la osmolaridad amplificaba la natremia («sodio algo bajo, osmolaridad muy baja»). Entre 1,01 y 1,10 las dos fronteras casi coinciden; 1,12 es el máximo que se dejó a la búsqueda. La ganancia que se quita pasa a la 8, la 235, la 9 y la 227 |
| 211 | Hiperglucemia → Osmolaridad plasmática efectiva (tonicidad) (+) | única | 1,5 | 0,88 | Osmolaridad «↑↑» en la hiperglucemia con natremia «= o ↓» (caso 9). Baja con la 210 (D9): la sed, ahora más sensible (9), ya sube con menos osmolaridad |
| 212 | Sodio corporal → Volumen extracelular (+) | única | 1,2 | 1,17 | El sodio pesa más que el agua en el volumen extracelular: en la falta de agua en estado estable el sodio que recupera el riñón queda en «= o ↑» (casos 10 y 11) |
| 213 | Agua corporal total → Volumen extracelular (+) | única | 0,5 | 0,48 | Ajuste fino: el volumen extracelular baja en la falta de agua en «días» (casos 10 y 11) |
| 214 | Volumen extracelular → Volumen circulante efectivo (+) | única | 0,83 | 0,77 | Volumen circulante efectivo «↑» con la sal (caso 12) y «↓↓» en los vómitos (caso 6, que la D7 dejó a una centésima y la D9 resuelve) |
| 216 | Insuficiencia cardíaca o cirrosis ⊗ 214 y 75 | única | 1,06 | 1 | El escape (75) y la 214 fallan del todo en la insuficiencia cardíaca y la cirrosis (PMID 2193561, «impairing normal escape»): con −0,7 la orina no bajaba (caso 7). Recalibración D9: en 1, el bloqueo es total con el mando al máximo; por encima de 1 no tiene sentido |
| 217 | Pérdidas digestivas → ADH (vasopresina) (+) | única | 0,12 | 0,15 | Ajuste fino de la ADH por las náuseas (caso 6, ADH «↑» con margen) |
| 224 | Volumen circulante efectivo → Reabsorción tubular de Na (−) | única | 0,87 | 0,86 | Natriuresis por volumen: sodio urinario «↑↑» con la sal (caso 12) y escape del sodio en el SIADH |
| 225 | Reabsorción tubular de Na → Sodio urinario (−) | por encima de 0 | 0,9 | 0,86 | Sodio urinario «↓» en la dieta baja en sal (caso 13) y «↓↓» en los vómitos y la insuficiencia cardíaca (casos 6 y 7) |
| 225 | Reabsorción tubular de Na → Sodio urinario (−) | por debajo de 0 | 1,19 | 1,47 | Sodio urinario «↑↑» con la sal (caso 12): sube más deprisa al excretar sodio que baja al retenerlo (una concentración tiene suelo en 0) |
| 226 | Pérdidas digestivas → Potasio plasmático (−) | única | 0,26 | 0,3 | Vuelve a su valor de partida (0,3): en la recalibración D9 ya no hace falta |
| 227 | Osmolaridad plasmática efectiva (tonicidad) → Volumen de las células del cerebro (−) | por encima de 0 | 0,7 | 0,91 | Las células del cerebro se encogen «↓↓» en la falta de agua en días (caso 10). Recalibración D9: de 0,7 a 0,91, más cerca de 1; con la 210 más baja la misma natremia mueve las células casi igual que antes |
| 227 | Osmolaridad plasmática efectiva (tonicidad) → Volumen de las células del cerebro (−) | por debajo de 0 | 1,5 | 1,35 | Al hincharse cambian algo más que al encogerse: hasta 1,5 veces, como una célula ideal. Revisión del cerebro (B2, 25 nov 2026): estuvo en 2,05 desde la D9, que daba «↑↑» con la natremia solo «↓» en días (casos 4, 5, 7 y 8); el SIADH sigue «↑↑» en días |
| 228 | Osmolaridad plasmática efectiva (tonicidad) → Osmolitos cerebrales (+) | única | 1,3 | 1,14 | Los osmolitos devuelven el volumen de las células a «=» en la hiponatremia crónica (caso 4) |
| 229 | Osmolitos cerebrales → Volumen de las células del cerebro (+) | por encima de 0 | 0,85 | 1 | Vuelve a su valor de partida (1): en la recalibración D9 ya no hace falta |
| 229 | Osmolitos cerebrales → Volumen de las células del cerebro (+) | por debajo de 0 | 1 | 1 | Revisión del cerebro (B3, 25 nov 2026): vuelve a su valor de partida; estuvo en 1,62 desde la D9 para compensar la 227 en 2,05. Sin ajuste |
| 230 | Reabsorción de agua → Sodio urinario (+) | única | 0,55 | 0,57 | Sodio urinario «↓» y no «↓↓» en la diabetes insípida (caso 2), y «↑» en el SIADH (caso 1) |
| 231 | Hiperglucemia → Reabsorción tubular de Na (−) | única | 0,51 | 0,58 | Ajuste fino de la pérdida de sodio por la diuresis osmótica (caso 9) |
| 232 | Reabsorción de agua → Diuresis (−) | por debajo de 0 | 0,82 | 0,9 | Orina máxima sin ADH: la sed la iguala en la diabetes insípida sin que la natremia suba de «= o ↑» (casos 2 y 3) |
| 235 | Osmolaridad plasmática efectiva (tonicidad) → ADH (vasopresina) (+) | por debajo de 0 | 1,6 | 2,35 | Con la osmolaridad baja la ADH se suprime del todo: ADH «↓↓» y orina diluida en la polidipsia y la dieta pobre en solutos (casos 4 y 5). Es el peso que tenía la 8 por debajo de 0 antes de partirla (D6); sube de 1,6 a 2,35 en la D9 porque la 210 baja |

## Decisiones de la revisión aplicadas (24 nov 2026)

Edu aprobó todas las decisiones de la revisión con la recomendación de Fable. Con ellas, el modelo acierta **265 de 265** comprobaciones que no están pendientes, y quedan **4 celdas pendientes** (de 269), todas para la recalibración D9. Antes eran 22.

| # | Qué se ha hecho |
| --- | --- |
| D1 | Tabla: caso 1 en días, diuresis «↓ o ↓↓» · caso 5, diuresis «= o ↑» y sodio urinario «↓ o ↓↓» · caso 6, osmolaridad «↓ o ↓↓» · caso 6 sin agua, natremia y osmolaridad «↑ o ↑↑» · caso 9 en minutos y caso 11 en días, células del cerebro «↓ o ↓↓» · caso 11 en días, sodio urinario «↓ o =» |
| D2 | Tabla del caso 13: ADH y osmolaridad urinaria «= o ↓», sodio urinario «↓ o ↓↓» |
| D3 | Tabla del caso 8: osmolaridad urinaria y sodio urinario «= o ↑», sed «↓ o =». Nota «inadecuadamente normal» en los casos 6 y 8 |
| D4 | Relación nueva **233, edad ⊗ 9** (modula, −, 0,35; PMID 1858944). Sed del caso 11 «↑ o ↑↑» (sale ↑↑ 0,78; la recomendación de Fable era no forzar «↑»). Test nuevo: sin agua, el mayor tiene menos sed que el joven con la misma osmolaridad (días y estable). La 121 baja de 1,14 a 1 |
| D5 | Relación nueva **234, hiperglucemia → sodio urinario** (−, 0,35, umbral 0,25, días; PMID 38610721), **como supuesto validado por Edu**. El sodio urinario del caso 9 sale «=» (0,07) |
| D6 | Sin tocar el motor: la 8 se importa con `intensidadNegativa: 0`; relaciones nuevas **235** (osmolaridad → ADH, solo por debajo de 0; se lleva el 1,6 que tenía la 8 por debajo de 0) y **236** (volumen circulante efectivo ⊗ 235, modula, +; PMID 4750450, «a lower threshold»). ADH del caso 6 «↑» (0,18) y del caso 13 «=» (−0,14) |
| D7 | La suprarrenal vuelve a sus pesos de partida: se quitan los ajustes de la 222, 223, 34 y 36. Tabla del caso 8: natremia, osmolaridad, sodio corporal y volumen extracelular «↓ o ↓↓». La renina del caso 8 sale «↑↑» (0,56) y la natremia «↓↓» (−0,58) |
| D8 | Sed del caso 6 «= o ↑». La sed del caso 7 («↑») sigue pendiente para D9 |
| D10 | Nota sobre los pesos de los acumuladores (en «Cambios de parámetros y de estructura») |
| D11 | Corregida la frase del paso; test nuevo que compara «días» con medio paso (tolerancia 0,1; la diferencia máxima es 0,08, renina del caso 6) y el estado estable (1e-4) |
| D12 | «Se orina lo que se bebe» e «inadecuadamente normal», en la propuesta junto a la regla del estado estable. En las fichas, en la N5 |
| D13 | Quitado «y sal» de la explicación de la dieta pobre en solutos |
| D14 | Para la recalibración (la 64 de D9) |

### Ajustes nuevos o cambiados

Búsqueda corta (unas 40 combinaciones) desde los valores del prototipo de la revisión; no es una calibración.

| Relación | Antes | Después | Motivo |
| --- | --- | --- | --- |
| 121 (edad ⊗ 67) | 1,14 | 1 | Entra la 233, que ya frena la sed del mayor. Por debajo de 1 la creatinina del caso 11 en días deja de subir (0,13 con 0,9) |
| 8 (osmolaridad → ADH), por debajo de 0 | 1,6 | 0 (se importa así) | Se parte en la 8 y la 235 (D6) |
| 235 (osmolaridad → ADH, frenar), por debajo de 0 | — (nueva, 1) | 1,6 | El peso que tenía la 8 por debajo de 0: ADH «↓↓» en los casos 4 y 5 |
| 236 (volumen circulante efectivo ⊗ 235) | — (nueva, 1) | 1,1 | El prototipo daba 1,27; con 1,27 la natremia del caso 6 sale «↓↓» (−0,50). Con 1,1 queda en «↓» |
| 63 (volumen circulante efectivo → ADH), por debajo de 0 | 2,89 | 1,7 | Con la 236 basta menos. El prototipo daba 1,5; con la 236 en 1,1 hace falta 1,7 para que la ADH del caso 7 no se quede en «=» (0,12) |
| 218 (insuficiencia suprarrenal → ADH) | 0,83 | 0,6 (partida, se quita el ajuste) | Con la 236 y la suprarrenal en sus pesos de partida, con 0,83 el agua del caso 8 sube a «↑» (0,20); con 0,6 queda en «=» (0,11) y la ADH sigue en «↑» |
| 222, 223, 34, 36 | 0,81; 0,61; 0,84; 0,9 | 1 (partida, se quitan los ajustes) | D7 |
| 233 (edad ⊗ 9) | — | 0,35 (nueva) | D4: en el centro del intervalo de Fable (0,3–0,4). El mayor con diabetes insípida y agua libre queda en natremia 0,39, sin tope |
| 234 (hiperglucemia → sodio urinario) | — | 0,35 (nueva) | D5: dentro del intervalo de Fable (0,3–0,45) |

### Celdas que quedaban pendientes (resueltas en la recalibración D9)

| Caso | Escala | Valor | Tabla | Modelo | Motivo |
| --- | --- | --- | --- | --- | --- |
| 6. Vómitos o diarrea | estable | Volumen circulante efectivo | ↓↓ | ↓ (−0,496) | La 34 y la 36 vuelven a 1 (D7): el riñón retiene algo más de sodio. A una centésima |
| 6. Vómitos o diarrea | estable | Aldosterona | ↑↑ | ↑ (0,488) | Ídem |
| 7. Insuficiencia cardíaca o cirrosis | estable | Sed | ↑ | = (0,08) | Ya pendiente: objetivo «↑»; si no sale, «= o ↑» (D8) |
| 10. Falta de agua | días | Sodio urinario | = o ↑ | ↓ (−0,153) | La 34 y la 36 en 1 y la 63 en 1,7. A tres milésimas |

Ningún retoque pequeño (23, 214, 225, 218, 236 y 63) las arregla sin romper otras.

### Qué debía mirar la recalibración D9 (hecho, ver arriba)

- Las 4 celdas de arriba, y las condiciones de D9: la 15 vuelve a 1 · la 216 no pasa de 1 · la 64 por encima de 0 no pasa de 1 (y D14: la sed del caso 12, «da sed, se bebe») · natremia y osmolaridad con la misma flecha cuando no hay glucosa (la 210) · margen de 0,03 en las fronteras · probar el horizonte 0,45 · la 227 por encima de 0, la 31, y el umbral y el peso de la 77.
- Los valores de la D6 (236 en 1,1, 63 en 1,7, 235 en 1,6) salen de una búsqueda corta: conviene dejarlos libres.
- Margen escaso tras estos cambios: ADH del caso 7 (con la 63 en 1,5 baja a 0,12), natremia del caso 6 (−0,50 con la 236 en 1,27) y la creatinina del caso 11 en días (con la 121 por debajo de 1).
- La sed del caso 11 sale «↑↑» (0,78 en estable, 0,82 en días). Fable recomendaba no buscar «↑» a toda costa: con un peso de la 233 de 0,7–0,8, el mayor con diabetes insípida se deshidrata hasta el tope.

> Las tablas que siguen son las de la calibración del 23 nov 2026. La de ajustes está al día (`src/temas/natremia/calibracion.ts` manda); la de celdas pendientes y la propuesta son históricas: las resolvieron las decisiones de arriba.

## Resumen de la calibración del 23 nov 2026

Con las intensidades de partida de la propuesta, el modelo acertaba **175 de las 247** comprobaciones que no están pendientes. Tras la calibración acierta **247 de 247**. Otras **22 celdas** (de 269) quedan **pendientes de decisión de Edu**: 12 contradicen a otras celdas de la tabla (se explica abajo, caso por caso), 4 chocan con un límite del motor (la ADH suma el estímulo osmótico y el de volumen) y 6 no las he conseguido sin romper otras, aunque no está demostrado que sean imposibles.

**Lo que más importa para revisar:**

- **Ninguna relación cambia de signo** y no había relaciones nuevas (el 24 nov entran las 233–236, ver arriba). Los cambios son de intensidad (67 ajustes), más un umbral en la 63 (con su fuente), un paso de integración más fino y un horizonte de «días» más corto.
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
| Paso de los acumuladores (`parametros.paso`) | 0,02 (el de la hipertensión) | 0,005 | El bucle del agua (natremia → osmolaridad → sed y ADH → agua) tiene mucha ganancia. Con el paso de la hipertensión los nodos rápidos van por detrás de los acumuladores y los casos 6, 8, 12 y 13 oscilaban sin llegar al estado estable. Con 0,005 convergen todos. En estado estable el resultado no depende del paso (con 0,0025 la diferencia es menor de 1e-6); en «días» sí algo, porque el número de pasos es horizonte / paso y los nodos rápidos se relajan una vez por paso: con 0,0025 cambia hasta 0,08 (un test lo vigila, D11). |
| Horizonte de «días» (`parametros.horizonteDias`) | 1 | 0,45 (0,4 hasta la recalibración D9) | Regla del estado estable: en «días» la falta de agua (casos 10 y 11) tiene que haber vaciado el agua sin que el riñón haya recuperado todavía el sodio (sodio «=», volumen extracelular y circulante «↓»). Con 1, el sodio ya había subido. |
| Umbral de la 63\* (volumen circulante efectivo → ADH) | sin umbral | −0,2 | La ADH no osmótica no es significativa hasta perder un 8 % del volumen (PMID 4750450, ya citado en la relación y en la propuesta). Sin umbral, la pequeña bajada de volumen de la dieta baja en sal liberaba ADH y daba hiponatremia (caso 13). |
| La 216 (insuficiencia cardíaca o cirrosis ⊗ 214 y 75) | −0,7 | −1 (en la tabla de ajustes; −1,06 hasta la D9, que la limita a 1) | El escape (75) tiene que fallar del todo en la insuficiencia cardíaca y la cirrosis (frase de PMID 2193561, «impairing normal escape»): con −0,7 el agua retenida seguía bajando la reabsorción de agua y la orina no bajaba (caso 7). |
| Pesos de las relaciones que modulan | no se podían calibrar | se pueden ajustar con `aplicarAjustes` y `npm run calibrar -- natremia --modula` | La 221 (solutos), la 216 y la 121 deciden casos enteros. `src/motor/ajustes.ts` acepta ahora la intensidad de una relación `modula` (un bloqueo sigue sin poder ajustarse). |
| Umbral de la 77\* (volumen circulante efectivo → simpático) | −0,4 (biblioteca) | −0,2 (24 nov 2026, D9) | El mismo que la ADH no osmótica (63): el simpático no responde a la falta de volumen después que la ADH (revisión de Fable, apartado 4.1). Con −0,4 la 77 necesitaba el máximo de la búsqueda (3) y daba un escalón al final del mando de pérdidas digestivas; con −0,2 basta 1,32. La biblioteca no cambia (la hipertensión sigue con −0,4) |
| Convención isotónica | 202 = 206 | 202 = 206 (fijadas juntas en la calibración) | Se mantiene: perder un líquido igual al plasma no cambia la natremia. |
| La 8 partida en la 8 y la 235 (24 nov 2026, D6) | 8 en los dos sentidos | 8 solo por encima de 0; 235 por debajo, modulada por la 236 | La falta de volumen baja el umbral osmótico de la ADH (PMID 4750450). Se expresa con datos, como la 16 y la 232, sin cambiar el motor. |

**El peso de un acumulador solo cuenta comparado con los demás** (D10). Un acumulador (agua y sodio corporal) se detiene cuando sus entradas y sus salidas se igualan. Si se multiplican todas por lo mismo, el estado estable no cambia. Por eso, en las relaciones que entran en el agua o en el sodio (13, 19, 67, 201, 202, 204, 205, 206), el número solo significa algo comparado con los demás del mismo acumulador y con el horizonte de «días». Un 3 no quiere decir «tres veces más fuerte que en la realidad». Los pesos que llegaron al máximo de la búsqueda (67, 203 y 75 en 3; 77 por debajo de 0 en 3; 23 en 2) se aceptan así: son ganancias de un bucle, no magnitudes fisiológicas.

## Ajustes de intensidad

Las 218, 222, 223, 34 y 36 vuelven a su valor de partida (24 nov 2026, D7 y búsqueda corta), y la 15, 26, 28, 37, 226 y 229 en la recalibración D9: ya no tienen ajuste. La tabla está al día tras la D9. Valor de partida: el de la propuesta v0.2 (en la biblioteca común o en los `cambios` del tema). Las relaciones con asterisco (\*) vienen de la hipertensión con otro origen o destino.

| # | Relación | Peso | Antes | Después | Motivo |
| --- | --- | --- | --- | --- | --- |
| 13\* | Sed → Agua corporal total (+) | única | 1 | 1,31 | Balance de agua: lo que se bebe iguala lo que se orina. En un acumulador el peso solo cuenta frente a los demás (D10): la 13 frente a la 19 (1,51) decide cuánta sed hace falta para igualar la orina abundante de la diabetes insípida sin que suba la natremia (casos 2 y 3). Recalibración D9: con la 15 en 1 y la 210 en 1,12, 1,31 |
| 67\* | Acceso al agua → Agua corporal total (+) | única | 1 | 2,68 | La falta de agua tiene que vaciar el agua corporal en «días» (casos 10 y 11, agua «↓↓») antes de que el riñón recupere el sodio. Con el horizonte de «días» en 0,45 (D9) ya no hace falta llegar al máximo de la búsqueda (3) |
| 121\* | Edad ⊗ 67 | única | 0,5 | 1,26 | Con la edad, la misma falta de agua deshidrata bastante más: la natremia del caso 11 es «↑↑» y con la edad en 0 solo «↑». Sube de 1 a 1,26 en la recalibración D9: con la 15 en 1 la falta de acceso ya no deja beber, y la creatinina del caso 11 en días tiene que subir «↑» con margen |
| 201 | Polidipsia primaria → Agua corporal total (+) | única | 0,6 | 1,3 | La polidipsia tiene que dar diuresis «↑↑» (caso 4) y, con la dieta pobre en solutos, natremia «↓↓» (caso 5) |
| 19\* | Diuresis → Agua corporal total (−) | única | 1 | 1,51 | Balance de agua: con 13 y 19 iguales, lo que se bebe iguala lo que se orina; más fuerte para que la sed compense la orina abundante de la diabetes insípida sin que suba la natremia (casos 2 y 3) |
| 203 | Hiperglucemia → Diuresis (+) | única | 0,6 | 2,41 | Diuresis osmótica de la hiperglucemia: la orina tiene que poder más que la sed para que se pierda agua (caso 9, agua «↓»; PMID 108167, «overwhelming solute diuresis»). Con la 210 en 1,12 (D9) basta 2,41: ya no está en el máximo de la búsqueda (3) |
| 204 | Ingesta de sal → Sodio corporal (+) | única | 0,6 | 0,35 | La sal tiene que mover el sodio menos de lo que lo hacen las pérdidas digestivas (204/205 ≈ 0,53, 206/205 ≈ 0,86): dieta baja en sal con natremia «=» (caso 13) y vómitos con volumen «↓↓» (caso 6) |
| 205 | Reabsorción tubular de Na → Sodio corporal (+) | única | 1 | 0,7 | Velocidad con que el riñón recupera el sodio: lo bastante lenta para que en «días» la falta de agua no haya subido todavía el sodio (casos 10 y 11, sodio «=»), y lo bastante rápida para compensar las pérdidas digestivas (caso 6) |
| 208 | Agua corporal total → Natremia (−) | única | 1,2 | 1,21 | Ajuste fino: si sobran agua y sodio (caso 7) la natremia baja |
| 209 | Hiperglucemia → Natremia (−) | única | 0,45 | 0,43 | Ajuste fino de la dilución por la glucosa (caso 9 en minutos, natremia «↓») |
| 210 | Natremia → Osmolaridad plasmática efectiva (tonicidad) (+) | única | 1 | 1,12 | Recalibración D9: sin glucosa, la natremia y la osmolaridad tienen que dar la misma flecha (un test lo vigila). Con 1,65 la osmolaridad amplificaba la natremia («sodio algo bajo, osmolaridad muy baja»). Entre 1,01 y 1,10 las dos fronteras casi coinciden; 1,12 es el máximo que se dejó a la búsqueda. La ganancia que se quita pasa a la 8, la 235, la 9 y la 227 |
| 211 | Hiperglucemia → Osmolaridad plasmática efectiva (tonicidad) (+) | única | 1 | 0,88 | Osmolaridad «↑↑» en la hiperglucemia con natremia «= o ↓» (caso 9). Baja con la 210 (D9): la sed, ahora más sensible (9), ya sube con menos osmolaridad |
| 212 | Sodio corporal → Volumen extracelular (+) | única | 1 | 1,17 | El sodio pesa más que el agua en el volumen extracelular: en la falta de agua en estado estable el sodio que recupera el riñón queda en «= o ↑» (casos 10 y 11) |
| 213 | Agua corporal total → Volumen extracelular (+) | única | 0,45 | 0,48 | Ajuste fino: el volumen extracelular baja en la falta de agua en «días» (casos 10 y 11) |
| 214 | Volumen extracelular → Volumen circulante efectivo (+) | única | 1 | 0,77 | Volumen circulante efectivo «↑» con la sal (caso 12) y «↓↓» en los vómitos (caso 6, que la D7 dejó a una centésima y la D9 resuelve) |
| 215 | Insuficiencia cardíaca o cirrosis → Volumen circulante efectivo (−) | única | 1 | 0,5 | Con el escape bloqueado del todo (216), las arterias quedaban demasiado vacías en la insuficiencia cardíaca: volumen circulante efectivo «↓» y no «↓↓» (caso 7) |
| 216 | Insuficiencia cardíaca o cirrosis ⊗ 214 y 75 | única | 0,7 | 1 | El escape (75) y la 214 fallan del todo en la insuficiencia cardíaca y la cirrosis (PMID 2193561, «impairing normal escape»): con −0,7 la orina no bajaba (caso 7). Recalibración D9: en 1, el bloqueo es total con el mando al máximo; por encima de 1 no tiene sentido |
| 8 | Osmolaridad plasmática efectiva (tonicidad) → ADH (vasopresina) (+) | por encima de 0 | 1 | 0,94 | Osmolaridad alta → ADH: «↑» en la diabetes insípida nefrogénica con osmolaridad «= o ↑» (caso 3) y «↑↑» en la falta de agua (caso 10). Sube de 0,65 a 0,94 en la D9 porque la 210 baja: sin ella, la ADH respondía menos que la sed |
| 235 | Osmolaridad plasmática efectiva (tonicidad) → ADH (vasopresina) (+) | por debajo de 0 | 1 | 2,35 | Con la osmolaridad baja la ADH se suprime del todo: ADH «↓↓» y orina diluida en la polidipsia y la dieta pobre en solutos (casos 4 y 5). Es el peso que tenía la 8 por debajo de 0 antes de partirla (D6); sube de 1,6 a 2,35 en la D9 porque la 210 baja |
| 236 | Volumen circulante efectivo ⊗ 235 | única | 1 | 1,1 | Con poco volumen circulante la osmolaridad baja frena menos la ADH, que sube «↑» en los vómitos (caso 6) sin tocar la dieta baja en sal (caso 13). Se dejó libre en la D9 y vuelve a 1,1 |
| 9 | Osmolaridad plasmática efectiva (tonicidad) → Sed (+) | por encima de 0 | 1 | 3 | La sed sube «↑↑» en la diabetes insípida con la osmolaridad solo «= o ↑» (casos 2 y 3). Sube de 1,75 a 3 en la D9 porque la 210 baja; es una ganancia de bucle (D10), no una magnitud |
| 9 | Osmolaridad plasmática efectiva (tonicidad) → Sed (+) | por debajo de 0 | 1 (la misma) | 0,86 | La sed baja menos de lo que sube (tiene suelo): en el SIADH y en la dieta pobre en solutos la osmolaridad baja «↓↓» y la sed solo «↓» (casos 1 y 5) |
| 63\* | Volumen circulante efectivo → ADH (vasopresina) (−) | por debajo de 0 | 1 | 1,58 | Pasado el umbral (−0,2), la pérdida de volumen libera la ADH aunque la osmolaridad sea baja: ADH «↑» en los vómitos, la insuficiencia cardíaca y la suprarrenal (casos 6, 7 y 8). Con la 236, que quita el freno osmótico, basta 1,58 (antes 2,89 y, tras la D6, 1,7) |
| 64\* | Volumen circulante efectivo → Sed (−) | por encima de 0 | 0,6 | 0,44 | Con mucho volumen circulante la sed se frena, pero poco. Recalibración D9: la 64 por encima de 0 no pasa de 1 (antes 1,75, al revés de la fisiología); con 0,44 la sal da sed «↑» (caso 12: «da sed, se bebe», D14) |
| 64\* | Volumen circulante efectivo → Sed (−) | por debajo de 0 | 0,6 (la misma) | 0,77 | Con poco volumen circulante hay sed: «↑» en la insuficiencia cardíaca (caso 7) sin que la dieta baja en sal pase de «=» (caso 13). Ahora la falta de volumen da más sed (0,77) que el exceso la frena (0,44) |
| 30 | Angiotensina II → ADH (vasopresina) (+) | única | 0,3 | 0,08 | La angiotensina II apenas cuenta en la ADH: si no, la hiperglucemia y la falta de agua en «días» subían la ADH de más |
| 31 | Angiotensina II → Sed (+) | única | 0,3 | 0,07 | Angiotensina II → sed casi anulada: con la angiotensina alta la sed subía de más en la dieta baja en sal (caso 13). Revisada en la D9: la búsqueda no la sube (con un mínimo de 0,15 empeora el resto) y la sed del caso 7 sale «↑» por el volumen (64) y por la osmolaridad, que ya no baja tanto (210) |
| 217 | Pérdidas digestivas → ADH (vasopresina) (+) | única | 0,3 | 0,15 | Ajuste fino de la ADH por las náuseas (caso 6, ADH «↑» con margen) |
| 11 | ADH (vasopresina) → Reabsorción de agua (+) | única | 1 | 1,26 | La ADH tiene que poder concentrar mucho la orina: diuresis «↓↓» en la falta de agua (casos 10 y 11), y la orina más diluida posible sin ADH (casos 2 y 4) |
| 75\* | Agua corporal total → Reabsorción de agua (−) | única | 0,6 | 2,25 | Escape fuerte en el SIADH: la orina vuelve a «= o ↓» y el agua retenida queda en «↑», no «↑↑» (caso 1). Ganancia de un bucle (D10); con la D9 basta 2,25 y ya no está en el máximo de la búsqueda (3) |
| 16 | Reabsorción de agua → Diuresis (−) | por encima de 0 | 1 | 1,25 | Diuresis «↓↓» en la falta de agua en estado estable (casos 10 y 11) |
| 232 | Reabsorción de agua → Diuresis (−) | por debajo de 0 | 1 | 0,9 | Orina máxima sin ADH: la sed la iguala en la diabetes insípida sin que la natremia suba de «= o ↑» (casos 2 y 3) |
| 18 | Reabsorción de agua → Osmolaridad urinaria (+) | única | 1 | 0,92 | Osmolaridad urinaria «↑↑» en la falta de agua (caso 10) y solo «↑» en el mayor, que concentra peor (caso 11) |
| 221 | Dieta pobre en solutos ⊗ 232 | única | 0,6 | 0,86 | Sin solutos el riñón no puede diluir: natremia «↓↓» en el caso 5 con la misma bebida que apenas la baja en el 4 |
| 21 | Perfusión renal → Renina (−) | única | 1 | 0,21 | Con la perfusión renal muy sensible (76), la renina subía «↑↑» en la falta de agua en días (caso 10, renina «↑») |
| 22 | Tasa de filtración glomerular (TFG) → Renina (−) | única | 0,6 | 0,09 | Ídem con la filtración: la renina dependía de más de la TFG |
| 69\* | Volumen circulante efectivo → Renina (−) | única | 0,6 | 0,82 | El volumen circulante es el principal regulador de la renina (PMID 23096366): renina «↑» en la dieta baja en sal (caso 13) |
| 23 | Actividad simpática → Renina (+) | única | 1 | 1,65 | El simpático solo se activa con una pérdida de volumen apreciable (77) y entonces sube mucho la renina: renina y aldosterona «↑↑» en los vómitos (caso 6). Con la 77 recalibrada (D9) basta 1,65 |
| 77\* | Volumen circulante efectivo → Actividad simpática (−) | por debajo de 0 | 0,6 | 1,32 | Activación simpática con poco volumen circulante (casos 6 y 8). Recalibración D9: umbral de −0,4 a −0,2, el mismo que la ADH no osmótica (63), porque el simpático no responde después que la ADH; con ese umbral basta 1,32 (antes 3, en el máximo de la búsqueda) |
| 28 | Angiotensina II → Aldosterona (+) | por debajo de 0 | 0,6 | 1,41 | Aldosterona «↓» con la sal (caso 12), con margen |
| 73 | Potasio plasmático → Aldosterona (+) | única | 0,6 | 0,31 | El potasio apenas mueve la aldosterona: si no, el potasio bajo de los vómitos frenaba la aldosterona (caso 6, «↑↑») |
| 74 | Angiotensina II → Tasa de filtración glomerular (TFG) (+) | única | 0,3 | 0,12 | Ajuste fino: la angiotensina II sostiene poco la filtración, que tiene que caer en la falta de volumen (creatinina «↑», casos 6 y 10) |
| 29 | Angiotensina II → Reabsorción tubular de Na (+) | única | 0,6 | 0,49 | Ajuste fino de la reabsorción de sodio por la angiotensina II |
| 224 | Volumen circulante efectivo → Reabsorción tubular de Na (−) | única | 0,6 | 0,86 | Natriuresis por volumen: sodio urinario «↑↑» con la sal (caso 12) y escape del sodio en el SIADH |
| 231 | Hiperglucemia → Reabsorción tubular de Na (−) | única | 0,6 | 0,58 | Ajuste fino de la pérdida de sodio por la diuresis osmótica (caso 9) |
| 76\* | Volumen circulante efectivo → Perfusión renal (+) | por debajo de 0 | 0,6 | 1,97 | Con poco volumen circulante baja la filtración: creatinina «↑» en los vómitos y en la falta de agua en días (casos 6 y 10) |
| 40 | Perfusión renal → Tasa de filtración glomerular (TFG) (+) | única | 1 | 1,26 | Ídem: la filtración sigue a la perfusión renal |
| 42 | Tasa de filtración glomerular (TFG) → Diuresis (+) | única | 0,6 | 0,05 | Con la filtración baja la orina bajaba tanto que retenía agua y daba hiponatremia en la dieta baja en sal (caso 13) |
| 43 | Reabsorción tubular de Na → Diuresis (−) | única | 0,6 | 0,05 | Ídem con la reabsorción de sodio: el agua que sigue al sodio retenido bajaba la natremia del caso 13 |
| 45 | Tasa de filtración glomerular (TFG) → Creatinina plasmática (−) | única | 1 | 1,22 | La creatinina sube «↑» en cuanto la filtración pasa el umbral (casos 6 y 10) |
| 66 | Tasa de filtración glomerular (TFG) → Potasio plasmático (−) | única | 0,6 | 0,69 | Ajuste fino de la recalibración D9 (la filtración baja sube el potasio y este, la aldosterona): con 0,6 el sodio urinario del caso 7 se queda sin margen («↓↓», a menos de 0,03 de la frontera) |
| 225 | Reabsorción tubular de Na → Sodio urinario (−) | por encima de 0 | 1 | 0,86 | Sodio urinario «↓» en la dieta baja en sal (caso 13) y «↓↓» en los vómitos y la insuficiencia cardíaca (casos 6 y 7) |
| 225 | Reabsorción tubular de Na → Sodio urinario (−) | por debajo de 0 | 1 (la misma) | 1,47 | Sodio urinario «↑↑» con la sal (caso 12): sube más deprisa al excretar sodio que baja al retenerlo (una concentración tiene suelo en 0) |
| 230 | Reabsorción de agua → Sodio urinario (+) | única | 0,6 | 0,57 | Sodio urinario «↓» y no «↓↓» en la diabetes insípida (caso 2), y «↑» en el SIADH (caso 1) |
| 227 | Osmolaridad plasmática efectiva (tonicidad) → Volumen de las células del cerebro (−) | por encima de 0 | 1 | 0,91 | Las células del cerebro se encogen «↓↓» en la falta de agua en días (caso 10). Recalibración D9: de 0,7 a 0,91, más cerca de 1; con la 210 más baja la misma natremia mueve las células casi igual que antes |
| 227 | Osmolaridad plasmática efectiva (tonicidad) → Volumen de las células del cerebro (−) | por debajo de 0 | 1 (la misma) | 2,05 | Se hinchan «↑↑» en la hiponatremia recién instaurada (casos 1 y 5 en días). Sube de 1,5 a 2,05 porque la 210 baja: respecto a la natremia, la asimetría es casi la de antes (2,3 frente a 1,0 por encima de 0; antes 2,5 frente a 1,2) |
| 228 | Osmolaridad plasmática efectiva (tonicidad) → Osmolitos cerebrales (+) | única | 1 | 1,14 | Los osmolitos devuelven el volumen de las células a «=» en la hiponatremia crónica (caso 4) |
| 229 | Osmolitos cerebrales → Volumen de las células del cerebro (+) | por debajo de 0 | 1 (la misma) | 1,62 | Al perder osmolitos en la hiponatremia crónica, las células vuelven a su volumen (casos 1, 4 y 5); con la 227 por debajo de 0 en 2,05 hace falta más |

## Celdas pendientes de decisión de Edu (23 nov 2026; resueltas el 24 nov, salvo las 4 de arriba)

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

## Revisión del cerebro en «días» (25 nov 2026)

`docs/natremia/revision-cerebro-fable.md`, B1–B7 aprobadas por Edu (B6 retirada en la revisión de la N6). La 227 por debajo de 0 pasa de 2,05 a 1,35 y la 229 por debajo de 0 vuelve a 1. Volumen de las células del cerebro en días: caso 1, 0,751 → 0,566 («↑↑»); caso 4, 0,587 → 0,416; caso 5, 0,574 → 0,406; caso 7, 0,537 → 0,376; caso 8, 0,520 → 0,363 (todos «↑»). En estado estable: caso 6, 0,168 → 0,144 («= o ↑», la celda más justa). Cambia la celda del caso 5 en días («↑↑» → «↑») y hay tres expectativas nuevas (casos 4, 7 y 8 en días, «↑»). Ningún otro nodo cambia: el volumen de estas células no tiene salidas. Hipertensión idéntica.
