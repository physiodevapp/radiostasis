# Calibración del tema de insuficiencia cardíaca (fases IC2 e IC3)

27 nov 2026 · modelo v0.2 de `docs/insuficiencia-cardiaca/propuesta-modelo.md` (con las decisiones C1–C44 de `docs/insuficiencia-cardiaca/revision-ic1-fable.md`) como datos en `src/temas/insuficiencia-cardiaca/` · 15 casos como tests (`tests/insuficiencia-cardiaca.test.ts`) · ajustes en `src/temas/insuficiencia-cardiaca/calibracion.ts` · **pendiente de la revisión de Fable 5.2** (sesión aparte).

## Resumen

- **292 de 292 celdas comprobadas** pasan; **4 celdas quedan pendientes** de decisión de Edu (no caben con ninguna intensidad, ver abajo). Sin calibrar (la v0.2 con el riñón de la natremia) pasaban 259 de 292 y tres casos no convergían.
- **Perfil hemodinámico** de los casos 1, 3, 4, 11, 13 y 14: los seis como en la tabla (C41).
- **Topes:** los declarados se alcanzan (caso 3: sodio y agua en 1,00; caso 11: sodio en 0,957) y ningún caso llega a un tope que no declare (`topesNoDeclarados`, en `tests/temas.test.ts`). Los casos 7, 9 y 12 equilibran: no declaran tope (P11).
- **Convergencia:** los 15 casos convergen en las tres escalas (test). El estado estable no cambia con medio paso (menos de 0,001) y «días» cambia menos de 0,1 (test).
- **49 ajustes de intensidad** (tabla) y **dos cambios que no son intensidades**: la 319 con umbral 0,15 y la amortiguación del motor en 0,15 (abajo).
- **La hipertensión y la natremia no cambian:** las dos instantáneas pasan sin regenerar; `npm run fuentes` y `npm run fuentes -- natremia` no cambian sus documentos; no se tocó ninguna relación de la biblioteca (lo propio del tema va en `cambios` y en los ajustes).
- **Cotejo:** `npm run cotejar -- insuficiencia-cardiaca`: 164 de 164 frases literales en PubMed (115 artículos). Hipertensión: 156 de 156. Natremia: 313 de 313.

## Cómo se calibró

1. **Partida (C12):** la bomba y los vasos con las intensidades de la biblioteca (55 fuerte, C2); el riñón, el agua y el sodio con las ya calibradas de la natremia, copiadas como `cambios` en `index.ts` (la 236, que es un `modula`, solo puede cambiar de peso con un ajuste: su 1,1 de la natremia es el primer ajuste y luego pasa a 2,75).
2. **A mano, la estructura:** se buscó por qué fallaban el simpático, la presión arterial, la congestión del caso 4 y la convergencia (abajo).
3. **Búsqueda:** un calibrador propio (estrategia evolutiva 1+1 en escala logarítmica, tres semillas) con las celdas de la tabla (margen 0,04), el perfil, los topes declarados y no declarados, el salto de la C9, la regla C5 y una penalización por alejarse de la partida (más fuerte en las relaciones de la natremia). Pesos entre ×¼ y ×4 de la partida en las relaciones nuevas y del simpático, y entre ×0,4 y ×2,5 en las demás; la 342 hasta 0,45 y la 77 por debajo de 0 hasta 2,2.
4. **Poda:** redondeo a centésimas y se revierte todo ajuste cuya ausencia no añade fallos ni quita margen (salieron 23).

## Cambios que no son intensidades

| Qué | Antes (v0.2) | Ahora | Motivo |
| --- | --- | --- | --- |
| Umbral de la 319 (Precarga → Presión de llenado) | sin umbral | 0,15 | La curva presión-volumen del ventrículo es exponencial: con poco volumen de más la presión apenas sube; desde ahí, mucho (en el corazón que falla, «steeper», PMID 16624328, ya en la 319). Sin umbral no cabían a la vez el caso 13 (sal en un corazón sano: precarga «↑» y perfil «seco», presión de llenado por debajo de 0,15) y el caso 2 (días: precarga y presión de llenado «↑↑»): con un solo peso, la presión de llenado sigue a la precarga casi uno a uno. Además, con el umbral la precarga baja (fibrilación, taquicardia, ventrículo rígido) ya no resta presión de llenado: la regla del obstáculo al llenado (C3) se cumple por construcción y la 339 y la 341 pueden ser débiles. **Es un cambio de modelo: para la revisión de Fable y la validación de Edu** |
| Amortiguación del motor | 0,3 (la de la natremia) | 0,15 | Con la 77\* en minutos, el simpático, la renina, la perfusión renal y el volumen circulante efectivo forman un bucle rápido cuyo modo propio está casi sin amortiguar (autovalor de la jacobiana 0,98 ± 0,93i en el caso 6): con 0,3 oscila sin converger (casos 4, 7 y 12 de partida). El paso de los acumuladores no cambia nada (probado 0,005, 0,0025 y 0,001). Con 0,15 y la 342 en 0,45 convergen todos (máximo 25 939 iteraciones, caso 11). El paso se queda en 0,005 y el horizonte de «días» en 0,45 |

## Lo que la revisión dejó sin cerrar

| Qué | Partida | Ahora | Cómo |
| --- | --- | --- | --- |
| Caso 10 con la 333 (C5: los péptidos no pueden vaciar el sodio) | Volumen extracelular −0,58 «↓↓», sodio −0,37 | +0,11 «=» | **Sin la alternativa** de la C5: la 333 sigue de suma, más débil (0,24), y el freno de la renina (334) más fuerte (0,47). Además, con el umbral de la 319, la fibrilación ya no sube tanto la presión de llenado (+0,37), y los péptidos tampoco. Test: ninguna causa sin sal baja deja el volumen extracelular «↓» (seis combinaciones y los 15 casos, en días y en estado estable) |
| Simpático de los casos 1 y 3 (la 77\* se quedaba corta) | +0,19 y +0,21 | +0,49 «↑» y +0,56 «↑↑» | La 77\* por debajo de 0 de 0,6 a 1,44. Solo cabe con los efectos del simpático sobre el gasto más débiles (51, 52 y 54): si no, el simpático corrige el gasto, el volumen circulante efectivo sube y el simpático se frena a sí mismo. Y con la vasoconstricción más débil (27 y 53), para que la PAM se quede en «= o ↓» (C30): +0,08 y +0,09. El desajuste de poscarga (343 en 2,4) es lo que deja el gasto en «↓↓» (−0,52 y −0,62) |
| Caso 4 demasiado congestivo (volumen extracelular +0,73 en el prototipo de Fable) | +0,69, presión de llenado +0,61 «↑↑» | +0,22, +0,47 «↑» | Frank-Starling más empinada en el corazón sano (56\* en 1,6) y más plana en el que falla (321 en 1,2): con poco daño se compensa con poca precarga (+0,48) y con mucho no se compensa. El remodelado resta menos contractilidad (326 en 0,3): «↓», no «↓↓». Quedan márgenes estrechos (abajo) |
| Salto entre compensada y descompensada (C9: equilibrar hasta 0,6 y tope desde 0,7–0,8) | Tope ya en 0,4 | Equilibra hasta 0,5 (sodio +0,40); tope desde 0,55 | **Objetivo alcanzado solo en parte:** el caso 4 (0,4) equilibra con holgura, pero el salto está en 0,52–0,55, no en 0,6–0,7. Para llevarlo a 0,6 los péptidos tendrían que dejar equilibrar con menos llenado arterial, y eso vacía el sodio en la fibrilación (C5). El test vigila «hasta 0,5» y «desde 0,6» |

## Celdas pendientes (decide Edu)

| Caso | Celda | Tabla | Modelo | Por qué no cabe | Opciones |
| --- | --- | --- | --- | --- | --- |
| 2 · Compensación (días) | Presión venosa | ↑↑ | +0,38 «↑» | La presión venosa solo sale de la presión de llenado (323) y del volumen extracelular (324). El caso 12 (cardiorrenal) llega a la misma presión de llenado (0,54 frente a 0,55) con algo más de volumen (0,32 frente a 0,31) y la tabla le pide «↑»; el 9 tiene más presión de llenado (0,74) y también pide «↑». Con las mismas entradas el modelo no puede dar «↑↑» en uno y «↑» en el otro | «↑» en el caso 2 (recomendada: en días la congestión sistémica aún se está formando), o «↑↑» en el 12 |
| 5 · Hipertensión | Presión de llenado | ↑ | +0,57 «↑↑» | En la FE conservada la presión de llenado y el NT-proBNP solo salen de la rigidez (318 y 332), que suman la hipertensión (304) y la edad (307). Para que el caso 6 (hipertensión 0,6 y edad) quede «↑↑» y el 5 (hipertensión 1) solo «↑», la edad tiene que pesar más de 0,4 veces la hipertensión, y entonces la edad sola (caso 15) sube la presión venosa por encima de «=». Con una rejilla de 304, 307, 318 y 323, el mejor punto deja las cinco celdas en la frontera, sin margen | «↑ o ↑↑» en el caso 5 (recomendada), o «↑ o ↑↑» en el 6 |
| 5 · Hipertensión | NT-proBNP | ↑ | +0,54 «↑↑» | El mismo motivo: sigue a la presión de llenado (332 y 336) | Las mismas |
| 7 · Estenosis aórtica | Remodelado | ↑ | +0,08 «=» | La estenosis no tiene vía propia al remodelado (la 306 va a la rigidez): solo lo mueven el daño (302) y las neurohormonas (329–331). El caso 7 equilibra y, por la regla del estado estable (C9), la angiotensina II, la actividad mineralocorticoide y el simpático quedan casi en reposo: el remodelado se queda en «=». Es la consecuencia (b) de la C9 | «= o ↑» (recomendada: la sobrecarga de presión se ve como rigidez, «↑↑»), o una relación nueva Estenosis aórtica → Remodelado (necesita fuente y validación) |

## Márgenes estrechos (menos de 0,03 de la frontera)

| Celda | Valor | Esperado | Margen |
| --- | --- | --- | --- |
| Caso 1, gasto | −0,519 | ↓↓ | 0,019 |
| Caso 2, gasto | −0,492 | ↓ | 0,008 |
| Caso 2, ADH | +0,172 | ↑ | 0,022 |
| Caso 4, precarga | +0,485 | ↑ | 0,015 |
| Caso 4, presión de llenado | +0,471 | ↑ | 0,029 |
| Caso 4, NT-proBNP | +0,474 | ↑ | 0,026 |
| Caso 5, PAM | +0,525 | ↑↑ | 0,025 |
| Caso 6, presión de llenado | +0,524 | ↑↑ | 0,024 |
| Caso 6, NT-proBNP | +0,507 | ↑↑ | 0,007 |
| Caso 9, presión venosa | +0,478 | ↑ | 0,022 |
| Caso 11, gasto | +0,123 | = o ↓ | 0,027 |

Y el tope del sodio del caso 11, en 0,957 (el aviso sale desde 0,95). Las del caso 6 dependen de las celdas pendientes del caso 5: si Edu elige «↑ o ↑↑» en el 6, ganan margen.

## Ajustes de intensidad

| # | Relación | Peso | Antes | Después | Motivo |
| --- | --- | --- | --- | --- | --- |
| 21 | Perfusión renal → Renina (−) | única | 0,21 | 0,19 | Ajuste fino de márgenes: sin él no falla ninguna celda, pero varias se acercan a su frontera |
| 22 | Tasa de filtración glomerular → Renina (−) | única | 0,09 | 0,08 | Ajuste fino de márgenes, como la 21 (sin él no falla ninguna celda): la renina depende algo menos de la filtración, que en este tema baja también por la congestión venosa (325) |
| 23 | Actividad simpática → Renina (+) | única | 1,65 | 1,06 | El simpático está activo desde los minutos (77\* sin umbral, C23) y con 1,65 (la de la natremia, donde solo actúa pasada una pérdida apreciable) la renina subía «↑↑» en el caso 1 (minutos, se espera «↑»). Con 1,06 la renina sube «↑» en minutos y «↑↑» en días (caso 2). Baja también la ganancia del bucle simpático–renina, que oscilaba |
| 27 | Angiotensina II → Resistencia vascular periférica (+) | por encima de 0 | 1 | 0,25 | La vasoconstricción de la angiotensina II sostiene la presión, no la sube: con 1 la PAM salía «↑» en los casos 1–3 (se espera «= o ↓», C30, IC-E14). Con la renina «↑↑» de la insuficiencia, 0,25 basta para que la resistencia suba y la PAM se quede en «=». Es el ajuste más grande del tema: Fable puede revisar si la vasoconstricción tiene que pesar más en otra vía (la 53) |
| 28 | Angiotensina II → Aldosterona (+) | por encima de 0 | 1 | 1,27 | Aldosterona «↑↑» en días (caso 2) con la angiotensina II «↑↑» |
| 28 | Angiotensina II → Aldosterona (+) | por debajo de 0 | 1,41 | 1,11 | Con la sal alta y la angiotensina II frenada, la aldosterona baja menos que en la natremia: si no, la sal no llega al tope en el corazón enfermo (caso 11, tope declarado) y su presión venosa no llega a «↑↑» |
| 34 | Aldosterona → Actividad mineralocorticoide (+) | única | 1 | 0,66 | La actividad mineralocorticoide sigue algo menos a la aldosterona: potasio «=» en días (caso 2, con la aldosterona «↑↑») y la sal a tope en el caso 11 |
| 36 | Actividad mineralocorticoide → Reabsorción tubular de Na (+) | única | 1 | 0,86 | Ajuste de la reabsorción de sodio por la actividad mineralocorticoide: sin él el caso 11 no llega al tope del sodio que declara (descompensación por sal) |
| 41 | Enfermedad renal → Tasa de filtración glomerular (−) | única | 1 | 2,12 | La «Enfermedad renal» de este tema es crónica: con la rueda en 0,6 la filtración tiene que bajar «↓↓» y la creatinina subir «↑↑» (caso 14), y sumarse en el cardiorrenal (caso 12, creatinina «↑↑»). Con 1, creatinina +0,26 «↑». |
| 51 | Actividad simpática → Frecuencia cardíaca (+) | única | 1 | 0,64 | Simpático → frecuencia: con 1 la frecuencia compensaba tanto el gasto que el simpático no podía llegar a «↑↑» en el caso 3 sin que la frecuencia pasara a «↑↑» (se espera «↑»). Con 0,64, frecuencia «↑» y simpático «↑↑» |
| 52 | Actividad simpática → Contractilidad (+) | única | 1 | 0,28 | Simpático → contractilidad: en el corazón que falla la respuesta inotrópica es pequeña (PMID 11527117, de la 52: receptores β1 desensibilizados). Con 1 el simpático devolvía la contractilidad y el gasto del caso 1 no bajaba de «↓» (se espera «↓↓»); además cerraba un bucle rápido que oscilaba |
| 53 | Actividad simpática → Resistencia vascular periférica (+) | única | 1 | 0,69 | Como la 27: la vasoconstricción simpática sostiene la presión sin subirla (PAM «= o ↓» en los casos 1–3, C30). Con 1, PAM +0,16 y +0,17 |
| 54 | Frecuencia cardíaca → Gasto cardíaco (+) | única | 1 | 0,61 | Frecuencia → gasto: con 1 la taquicardia devolvía casi todo el gasto en minutos (caso 1, «↓↓»). En el corazón que falla subir la frecuencia aporta poco gasto. Sin él, además, el caso 7 no converge |
| 55 | Contractilidad → Gasto cardíaco (+) | única | 1 | 1,2 | Contractilidad → gasto, fuerte de partida (C2) y algo más: con 1 el gasto del caso 3 no llega a «↓↓» y la renina y la aldosterona del caso 2 se quedan a las puertas de «↑↑» |
| 56\* | Precarga → Gasto cardíaco (+) | única | 1 | 1,6 | Frank-Starling (56*): con la 321 en 1,2 la curva se aplana mucho con la contractilidad baja; para que la FE reducida leve se compense con poca congestión (caso 4: precarga, presión de llenado y volumen extracelular «↑», no «↑↑», «compensada, no curada») la curva sana tiene que ser más empinada. Sin él, el caso 4 vuelve a quedar demasiado congestivo (lo que la revisión dejó sin cerrar) |
| 63\* | Volumen circulante efectivo → ADH (−) | por debajo de 0 | 1,58 | 1,02 | ADH no osmótica: con la 236 en 2,75 basta 1,02 (la natremia usa 1,58). Con 1,58 la ADH de los casos 1 y 2 pasaba de «↑» |
| 76\* | Volumen circulante efectivo → Perfusión renal (+) | por debajo de 0 | 1,97 | 1,59 | Perfusión renal con el gasto bajo, algo menos sensible que en la natremia (1,97), donde la calibraron los vómitos: aquí el volumen circulante efectivo se mueve en minutos con el gasto. Ajuste de márgenes: sin él no falla ninguna celda |
| 77\* | Volumen circulante efectivo → Actividad simpática (−) | por encima de 0 | 0,3 | 0,5 | Por encima de 0 (C23, «débil»): con 0,3 el corazón sano no frena bastante el simpático cuando la sal llena las arterias, y el caso 11 no llega al tope del sodio que declara. 0,5 sigue por debajo del lado negativo (1,44) |
| 77\* | Volumen circulante efectivo → Actividad simpática (−) | por debajo de 0 | 0,6 | 1,44 | Lo que la revisión dejó sin cerrar: simpático «↑↑» en el caso 3 (y «↑ o ↑↑» en el 1). Con 0,6 se quedaba en +0,21. Con 1,44, +0,56 en el caso 3, +0,49 en el 1 y +0,46 en el 2 (días, «↑»). Solo cabe con la 51, la 52 y la 54 más débiles: si no, el simpático corrige el gasto y se frena a sí mismo |
| 212 | Sodio corporal → Volumen extracelular (+) | única | 1,17 | 0,93 | El sodio pesa algo menos en el volumen extracelular que en la natremia: si no, en el caso 3 el volumen extracelular llega a tope (0,94), y no se declara (solo el agua y el sodio) |
| 213 | Agua corporal total → Volumen extracelular (+) | única | 0,48 | 0,57 | El agua pesa algo más en el volumen extracelular (con la 212 más baja): presión de llenado «↑↑» en días (caso 2) con margen |
| 224 | Volumen circulante efectivo → Reabsorción tubular de Na (−) | única | 0,86 | 1,23 | Natriuresis por volumen: en este tema el volumen circulante efectivo sale del gasto y de la resistencia, y se mueve menos que en la natremia. Con 1,23 el corazón sano excreta la sal con menos sodio retenido (caso 13 «seco»: presión de llenado por debajo de 0,15) y el cardiorrenal llega a «↑↑» con margen (sin él no falla ninguna celda) |
| 236 | Volumen circulante efectivo ⊗ 235 | única | 1 | 2,75 | Con el gasto bajo la ADH se libera aunque la natremia sea baja (PMID 17346825, «predominance of nonosmotic AVP secretion»): la osmolaridad baja apenas la frena. Con 1,1 (natremia) la ADH del caso 3 salía «=» con la natremia «↓» y la diuresis del caso 2 no bajaba. Es una ganancia de bucle, no una magnitud (como la 9 de la natremia) |
| 301 | Daño del miocardio → Contractilidad (−) | única | 1 | 0,97 | Ajuste fino: contractilidad «↓» y no «↓↓» en la FE reducida leve (casos 4, 11 y 12) sin perder el «↓↓» del caso 1 |
| 303 | Hipertensión mantenida → Resistencia vascular periférica (+) | única | 1 | 1,86 | La hipertensión mantenida a tope tiene que dar PAM «↑↑» (caso 5): con 1, +0,44. La 303 lleva sola la resistencia, frenada por los péptidos (335) y por el sensor del volumen circulante efectivo (340) |
| 304 | Hipertensión mantenida → Rigidez del ventrículo (+) | única | 0,6 | 1,22 | Hipertensión → rigidez: rigidez «↑↑» en los casos 5 y 6 (con la hipertensión en 0,6 en el 6). Ver las celdas pendientes de los casos 5 y 6 |
| 305 | Estenosis aórtica → Poscarga (+) | única | 1 | 2,28 | La estenosis a tope tiene que subir la presión de llenado y el NT-proBNP «↑↑» (caso 7) a través de la poscarga y la rigidez |
| 307 | Edad → Rigidez del ventrículo (+) | única | 0,3 | 0,23 | Edad → rigidez, algo más débil: margen para que la edad sola (caso 15) deje la presión venosa en «=» (sin él no falla ninguna celda). Ver las celdas pendientes de los casos 5 y 6 |
| 309 | Fibrilación auricular rápida → Precarga (−) | única | 0,6 | 0,22 | Pérdida de la contracción auricular: con 0,6 la precarga del corazón sano caía tanto en minutos (caso 8) que el gasto, el simpático, la renina y la ADH se salían de «=». Con 0,22 la precarga sigue «↓» (la taquicardia, 320, hace el resto) |
| 311 | Presión arterial media → Poscarga (+) | única | 1 | 0,38 | PAM → poscarga: con la vasoconstricción sosteniendo la presión, la poscarga no puede seguir del todo a la PAM o el desajuste (343) se come el gasto. Sin él la FA en el ventrículo rígido (caso 9) retiene de más (volumen extracelular «↑↑») y la sal no llega al tope del caso 11 |
| 312 | Poscarga → Gasto cardíaco (−) | única | 0,6 | 0,67 | Ajuste fino de la poscarga sobre el gasto (con la 343): presión de llenado y NT-proBNP «↑↑» en la estenosis (caso 7) con margen |
| 317 | Rigidez del ventrículo → Precarga (−) | única | 0,6 | 0,47 | Ajuste fino de márgenes: el ventrículo rígido se llena algo menos (precarga «= o ↓» en los casos 5 y 6) |
| 318 | Rigidez del ventrículo → Presión de llenado izquierda (+) | única | 1 | 0,77 | Rigidez → presión de llenado: con 1 la hipertensión sola (caso 5) subía la presión de llenado de más. Ver las celdas pendientes de los casos 5 y 6 |
| 319 | Precarga → Presión de llenado izquierda (+) | única | 1 | 1,32 | Con el umbral de 0,15 (curva presión-volumen exponencial), la precarga alta tiene que dar presión de llenado «↑↑» en días (caso 2), en la estenosis (7) y en el cardiorrenal (12) |
| 321 | Contractilidad ⊗ 56 | única | 0,9 | 1,2 | La reserva de precarga se agota más deprisa con la contractilidad baja (C15): con 0,9 el gasto del caso 3 no llegaba a «↓↓» (−0,40) y el corazón muy dañado aún compensaba. Con 1,2, el daño equilibra hasta 0,5 y llega al tope desde 0,55 (el salto de la C9) |
| 322 | Gasto cardíaco → Volumen circulante efectivo (+) | única | 1 | 0,99 | Ajuste fino: el caso 11 llega al tope del sodio que declara con margen |
| 324 | Volumen extracelular → Presión venosa (+) | única | 0,6 | 0,23 | Volumen extracelular → presión venosa: con 0,6 la presión venosa salía «↑↑» en la estenosis (caso 7) y en el cardiorrenal (caso 12), donde se espera «↑». La presión venosa sale sobre todo de la presión de llenado (323) |
| 326 | Remodelado del ventrículo → Contractilidad (−) | única | 0,6 | 0,3 | Remodelado → contractilidad: con 0,6 la contractilidad pasaba a «↓↓» en la FE reducida leve (casos 4, 11 y 12, se espera «↓»). El efecto neto del remodelado sobre el gasto sigue siendo negativo (C11; un test lo vigila) |
| 329 | Angiotensina II → Remodelado del ventrículo (+) | única | 0,6 | 0,25 | Angiotensina II → remodelado: ajuste de márgenes. Con la renina «↑↑» de la descompensada el remodelado ya llega a «↑↑» (caso 3) con 0,25 |
| 332 | Presión de llenado izquierda → Péptidos natriuréticos (+) | única | 1 | 0,92 | Ajuste de los péptidos: la sal llega al tope del caso 11 y la presión de llenado del cardiorrenal se queda en «↑↑» |
| 333 | Péptidos natriuréticos → Reabsorción tubular de Na (−) | única | 0,3 | 0,24 | Natriuresis de los péptidos, aún más débil que en la v0.2 (C5): la sal tiene que llegar al tope en el corazón enfermo (caso 11) y ninguna causa sin sal baja deja el volumen extracelular «↓» (caso 10 y C5, con test). No hizo falta la alternativa de la C5 (la 333 como `modula`) |
| 334 | Péptidos natriuréticos → Renina (−) | única | 0,15 | 0,47 | Los péptidos frenan la renina (el contrapeso de la retención, PMID 29344085): con 0,15 la FA en un corazón sano subía la renina (caso 8, «=»), el daño 0,5 no equilibraba y la presión venosa de los casos 7 y 12 pasaba de «↑». Con 0,47 el contrapeso deja equilibrar al corazón dañado hasta 0,5 |
| 335 | Péptidos natriuréticos → Resistencia vascular periférica (−) | única | 0,3 | 0,13 | Vasodilatación de los péptidos, más débil: con 0,3 la PAM bajaba «↓» con la sal en el corazón enfermo (caso 11, se espera «=») y la sal no llegaba al tope |
| 337 | Tasa de filtración glomerular → NT-proBNP (−) | única | 0,6 | 0,34 | Filtración → NT-proBNP: con 0,6 la enfermedad renal sola subía el NT-proBNP «↑↑» (caso 14, se espera «↑») al bajar más la filtración (41) |
| 338 | Fibrilación auricular rápida → Péptidos natriuréticos (+) | única | 0,3 | 0,18 | FA → péptidos: NT-proBNP «↑» y no «↑↑» en la FA del corazón sano (caso 8) |
| 339 | Fibrilación auricular rápida → Presión de llenado izquierda (+) | única | 1 | 0,25 | FA → presión de llenado: con la 319 con umbral, la precarga baja de la FA ya no resta presión de llenado, y la regla del obstáculo al llenado (C3) se cumple con 0,25. Con 1 la presión de llenado de la FA salía «↑↑» en los casos 8 y 10 (se espera «↑») y llegaba al tope en el 9 |
| 341 | Frecuencia cardíaca → Presión de llenado izquierda (+) | única | 0,6 | 0,25 | Frecuencia → presión de llenado: como la 339, con 0,6 la FA del corazón sano (casos 8 y 10) daba presión de llenado y NT-proBNP «↑↑» |
| 342 | Actividad simpática → Precarga (+) | única | 0,3 | 0,45 | Venoconstricción algo más fuerte que la de partida: presión de llenado «↑↑» en días (caso 2) y el caso 11 sin tope en la presión de llenado. No más de 0,45: con 0,6 o más el bucle simpático → precarga → gasto → volumen circulante efectivo → simpático oscila |
| 343 | Contractilidad ⊗ 312 | única | 0,6 | 2,4 | Desajuste de poscarga (C7): con la contractilidad baja, la vasoconstricción que sostiene la presión le cuesta gasto al ventrículo que falla. Es lo que deja el gasto del caso 1 en «↓↓» con el simpático «↑ o ↑↑». En el límite de la búsqueda (×4) |

## Lo que vigilan los tests

`tests/insuficiencia-cardiaca.test.ts`: recuentos (7 causas, 21 mecanismos, 10 salidas, 6 de analítica; 99 relaciones, 56 reutilizadas, 8 con asterisco, 43 nuevas), sin la 214, la 215, la 216, la 75 ni el barorreflejo (65, 39, 70), remodelado y rigidez de 0 a 1 y solo por encima de 0, escalas de la 77\*, la 303 y la 305, ajustes que parten de la partida, convergencia, medio paso, todo en 0 sin causas, los 15 casos, el perfil (función y casos; ninguno «seco y frío»), y las reglas de la v0.2: «compensa y después daña» (1, 2 y 3), el salto, la sal en el corazón sano y en el enfermo (13 y 11), C5, C11 (el efecto neto del remodelado sobre el gasto es negativo), FE reducida frente a conservada (3 frente a 5 y 6), hipertensión frente a estenosis (5 y 7), la fibrilación en un ventrículo rígido (8 y 9), el NT-proBNP del riñón (14 y 12) y la congestión sin ganar líquido (caso 1). `tests/temas.test.ts` vigila el tema como a los otros dos (nodos y relaciones de la biblioteca, frases, topes declarados).

## Para la revisión de Fable 5.2

- El **umbral de la 319** y la **amortiguación** (arriba).
- Los ajustes grandes: la **27** (Angiotensina II → RVP, 1 → 0,25), la **52** (Simpático → contractilidad, 1 → 0,28), la **343** (desajuste de poscarga, 0,6 → 2,4, en el límite de la búsqueda), la **236** (1,1 → 2,75), la **41** (1 → 2,12), la **305** (1 → 2,28) y la **339** (1 → 0,25).
- Las **4 celdas pendientes** y el **salto** en 0,55 en lugar de 0,6–0,7.
