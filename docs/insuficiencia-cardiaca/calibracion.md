# Calibración del tema de insuficiencia cardíaca (fases IC2, IC3, IC3c, IC6b, IC6d, IC7b e IC7d)

27 nov 2026 · modelo v0.2 de `docs/insuficiencia-cardiaca/propuesta-modelo.md` (con las decisiones C1–C44 de `docs/insuficiencia-cardiaca/revision-ic1-fable.md`) como datos en `src/temas/insuficiencia-cardiaca/` · 15 casos como tests (`tests/insuficiencia-cardiaca.test.ts`) · ajustes en `src/temas/insuficiencia-cardiaca/calibracion.ts` · revisada por Fable 5.2 (`docs/insuficiencia-cardiaca/revision-ic3-fable.md`, G1–G24) y **recalibrada en la IC3c** con sus opciones principales.

## Resumen (IC3c)

- **Todas las celdas pasan, sin celdas pendientes.** Las cuatro pendientes de la IC3 se resuelven con la tabla (G14–G16) y se cambian cuatro flechas más (G17–G20) y la rigidez del caso 15 (alternativa de la G19, abajo).
- **Estructura nueva (G2, G4, G6):** modulador **344** (en el ventrículo rígido el volumen se convierte en presión), relación **345** (la fibrilación resta gasto sin pasar por el volumen) y umbral **0,25** en las 329–331. Las tres van en `src/fisiologia/corazon.ts`, que solo usa este tema, con sus fuentes nuevas en la bibliografía común (PMID 23172838, 9316536 y 20234356).
- **Pesos fijados por la revisión:** 340 en 0,15 (G5), 343 en 1,2 (G7), 305 en 1,5 (G12), 41 en 1,27 con los casos 12 y 14 con la rueda en 1 (G11). La 204 pasa a 0,38 en el tema (G22; la revisión proponía 0,37) y la 309 y la 320 bajan a 0,12 y 0,22 (G4).
- **Perfil hemodinámico** de los casos 1, 3, 4, 8, 11, 13, 14 y 15, como en la tabla (G18 y G19 añaden el 8, «húmedo y caliente», y el 15, «seco y caliente»).
- **Los cuatro fallos de estructura de la revisión, corregidos y con test:** la sal congestiona el ventrículo rígido (caso 6 con la sal en −1, 0 y +1: presión de llenado 0,42 · 0,54 · 0,65); la fibrilación rápida no mejora a ningún corazón dañado (casos 1, 2, 3, 4 y 11); la hipertensión sola no deja «frío» (rueda en 0,4: gasto −0,13; a tope, −0,23); la sal baja no remodela un corazón sano (0,04).
- **Margen del gasto del caso 1:** −0,53 (0,031 del corte; en la IC3, 0,019, y en el prototipo de Fable, en el corte).
- **Convergencia:** los 15 casos convergen en las tres escalas con amortiguación 0,1, 0,15, 0,2 y 0,3 (test de banda con 0,1 y 0,2, G3). Máximo 8 015 iteraciones (caso 11; antes 25 939).
- **55 ajustes de intensidad** (tabla), recalculados desde la partida de la v0.2.
- **La hipertensión y la natremia no cambian:** las dos instantáneas pasan sin regenerar; `npm run fuentes` y `npm run fuentes -- natremia` no cambian sus documentos; no se tocó ninguna relación de la biblioteca que usen los otros temas (lo propio del tema va en `cambios`, en los ajustes y en `corazon.ts`).
- **Cotejo:** `npm run cotejar -- insuficiencia-cardiaca`: 168 de 168 frases literales en PubMed (118 artículos). Hipertensión: 156 de 156. Natremia: 313 de 313.

## Cómo se recalibró (IC3c)

1. **Tabla de casos** (G11, G14–G20), en el orden del apartado 9 de la revisión.
2. **Estructura** (G2, G4, G6): 344, 345 y el umbral 0,25.
3. **Pesos de partida:** los del prototipo de Fable (apartado 9 de la revisión), con los que ya pasaban todas las celdas.
4. **Búsqueda:** estrategia evolutiva 1+1 en escala logarítmica (cinco semillas en dos rondas y una tercera con la 340, la 343 y la 305 fijas en el valor de la revisión), con margen objetivo 0,03 (G21) en las celdas, el perfil, los topes declarados y no declarados, el salto, la C5, los objetivos de la G5 (caso 5, gasto ≥ −0,27; hipertensión 0,4, gasto por encima de −0,15), los de la G22 (a, b, d) y la G17. Pesos entre ×0,4 y ×2,5 del prototipo; la 342 hasta 0,45.
5. **Poda:** redondeo a centésimas y se revierte a la partida todo ajuste cuya ausencia no baja ningún margen de 0,03 (salieron la 306 y la 329; la 305 también saldría, pero se deja en 1,5 como dice la G12: con 1 tampoco falla nada).

## Decisiones de la tabla (G11, G14–G20)

| Caso | Celda | Antes | Ahora | Modelo |
| --- | --- | --- | --- | --- |
| 2 · días | Presión venosa | ↑↑ (pendiente) | ↑ (G14) | +0,38 |
| 2 · días | Gasto | ↓ | ↓ o ↓↓ (G17) | −0,50 |
| 5 | Presión de llenado | ↑ (pendiente) | ↑ o ↑↑ (G15) | +0,63 |
| 5 | NT-proBNP | ↑ (pendiente) | ↑ o ↑↑ (G15) | +0,58 |
| 7 | Remodelado | ↑ (pendiente) | = o ↑ (G16) | +0,00 |
| 8 · minutos | Gasto | = o ↓ | = (G18); perfil «húmedo y caliente» | −0,12 |
| 9 | Precarga | ↓ o ↓↓ | = o ↓ (G20) | +0,03 |
| 12 y 14 | Rueda de enfermedad renal | 0,6 | 1 (G11) | creatinina +0,59 y +0,55 |
| 15 | Presión de llenado | = o ↑ | = (G19); perfil «seco y caliente» | +0,12 |
| 15 | Rigidez | ↑ | **= o ↑** (alternativa de la G19) | +0,16 |

**Rigidez del caso 15.** La G19 pedía 0,02 de margen en la rigidez (≥ 0,15) y en la presión de llenado (< 0,15) a la vez, y si no, la rigidez en «= o ↑». Con la 318 en 0,72 y la 344, la rigidez de la edad sola no pasa de 0,159 sin que la presión de llenado se acerque a 0,15 (en las tres semillas de la primera ronda, margen 0,001–0,009). Se aplica la alternativa: la rigidez sigue subiendo (0,16), y la presión de llenado se queda en «=» con 0,03 de margen.

## Márgenes estrechos (menos de 0,03 de la frontera)

| Celda | Valor | Esperado | Margen |
| --- | --- | --- | --- |
| Caso 6, NT-proBNP | +0,521 | ↑↑ | 0,021 |
| Hipertensión 0,4, gasto (G5) | −0,128 | por encima de −0,15 | 0,022 |
| Caso 8, precarga | −0,175 | ↓ o ↓↓ | 0,025 |
| Caso 1, presión venosa | +0,177 | ↑ | 0,027 |
| Caso 5, simpático | +0,123 | = | 0,027 |
| Caso 8, gasto (y perfil «caliente») | −0,123 | = | 0,027 |
| Caso 4, NT-proBNP | +0,472 | ↑ | 0,028 |
| Caso 9, presión venosa | +0,472 | ↑ | 0,028 |
| Caso 11, presión venosa | +0,529 | ↑↑ | 0,029 |
| Caso 2, fibrilación encima: el gasto no sube (G22b) | — | — | 0,029 |
| Caso 5, PAM | +0,529 | ↑↑ | 0,029 |
| Caso 3, simpático | +0,529 | ↑↑ | 0,029 |

Ya no están en la lista el gasto del caso 1 (0,031), el gasto del caso 2 (G17) ni la presión de llenado del caso 6 (0,039). **El tope del sodio del caso 11** se alcanza de verdad (1,00, G22) y su volumen extracelular queda en 0,92, a 0,03 del aviso (no declarado).

## Lo que queda para otras fases

- **IC6 (G8):** al calibrar el IECA y el ARNI, repartir de nuevo la 27 (0,25) y la 53 (0,75) con la PAM de los casos 1–3 en «= o ↓» como límite.
- **IC6 (G3):** comprobar si «Horas» necesita un paso menor con la amortiguación 0,15.
- **IC7 (G9):** el ejercicio en un corazón sano necesita más respuesta inotrópica y cronotrópica (la 52 y la 51 son débiles en todo el tema): que llegue por las relaciones de la sesión.
- **Límite (G5):** el caso 6 no queda «caliente» a la vez que el caso 1 conserva el gasto «↓↓» (caso 6: −0,19). No se comprueba su perfil; la ficha del caso 6 (IC5) dirá que el gasto en reposo baja poco.
- **La 343 y los vasodilatadores (G7):** la candidata 99030 (Mason 1978) entra en la bibliografía en la IC6, con la relación que la use.

## Cómo se calibró (IC3)

1. **Partida (C12):** la bomba y los vasos con las intensidades de la biblioteca (55 fuerte, C2); el riñón, el agua y el sodio con las ya calibradas de la natremia, copiadas como `cambios` en `index.ts` (la 236, que es un `modula`, solo puede cambiar de peso con un ajuste: su 1,1 de la natremia es el primer ajuste y luego pasa a 2,75).
2. **A mano, la estructura:** se buscó por qué fallaban el simpático, la presión arterial, la congestión del caso 4 y la convergencia (abajo).
3. **Búsqueda:** un calibrador propio (estrategia evolutiva 1+1 en escala logarítmica, tres semillas) con las celdas de la tabla (margen 0,04), el perfil, los topes declarados y no declarados, el salto de la C9, la regla C5 y una penalización por alejarse de la partida (más fuerte en las relaciones de la natremia). Pesos entre ×¼ y ×4 de la partida en las relaciones nuevas y del simpático, y entre ×0,4 y ×2,5 en las demás; la 342 hasta 0,45 y la 77 por debajo de 0 hasta 2,2.
4. **Poda:** redondeo a centésimas y se revierte todo ajuste cuya ausencia no añade fallos ni quita margen (salieron 23).

## Cambios que no son intensidades (IC3 e IC3c)

| Qué | Antes (v0.2) | Ahora | Motivo |
| --- | --- | --- | --- |
| Umbral de la 319 (Precarga → Presión de llenado) | sin umbral | 0,15 | La curva presión-volumen del ventrículo es exponencial: con poco volumen de más la presión apenas sube; desde ahí, mucho (en el corazón que falla, «steeper», PMID 16624328, ya en la 319). Sin umbral no cabían a la vez el caso 13 (sal en un corazón sano: precarga «↑» y perfil «seco», presión de llenado por debajo de 0,15) y el caso 2 (días: precarga y presión de llenado «↑↑»): con un solo peso, la presión de llenado sigue a la precarga casi uno a uno. Además, con el umbral la precarga baja (fibrilación, taquicardia, ventrículo rígido) ya no resta presión de llenado: la regla del obstáculo al llenado (C3) se cumple mientras la precarga no pase de 0,15; en el ventrículo dilatado la vigila el test de G4 (la fibrilación encima de los casos 1, 2, 3, 4 y 11), y la 339 y la 341 pueden ser débiles. Revisado por Fable 5.2 (G1): se mantiene. Matiz para la ficha: una carga rápida de suero sí sube la presión de llenado en sanos (PMID 23172838); el umbral describe la sal de la dieta, no una infusión |
| Amortiguación del motor | 0,3 (la de la natremia) | 0,15 | Con la 77\* en minutos, el simpático, la renina, la perfusión renal y el volumen circulante efectivo forman un bucle rápido cuyo modo propio está casi sin amortiguar (autovalor de la jacobiana 0,98 ± 0,93i en el caso 6): con 0,3 oscila sin converger (casos 4, 7 y 12 de partida). Es numérica: el estado estable es el mismo punto fijo con 0,1 y con 0,15. **«Días» sí depende algo de ella** (G3): son 90 pasos con una sola relajación de los nodos rápidos por paso (caso 2, volumen extracelular: 0,31 con 0,15 y paso 0,005; 0,36 con 0,3; 0,38 con 0,15 y paso 0,001). Desde la IC3c (343 en 1,2) convergen los 15 casos con 0,1, 0,2 y 0,3 (test de banda con 0,1 y 0,2). El paso se queda en 0,005 y el horizonte de «días» en 0,45. Para la IC6: «Horas» tendrá pocos pasos; comprobar entonces si hace falta un paso menor |
| Umbral de las 329, 330 y 331 (neurohormonas → remodelado) | 0 (C4) | 0,25 (IC3c, G6) | Con 0 la sal baja remodelaba un corazón sano (0,35 con la rueda en −1): la dieta sin sal activa la renina y la aldosterona y el modelo lo convertía en remodelado. El daño de la aldosterona necesita un exceso inapropiado y sal alta (PMID 20234356, en la 329 y la 330). Ahora: sal −1 en sano, remodelado 0,04; caso 3, 0,78 («↑↑»). La 331 sigue el mismo criterio por coherencia, sin frase propia para su umbral |
| Modulador 344 (Volumen extracelular ⊗ 318) | — | nuevo, 1,38 (IC3c, G2) | En el ventrículo rígido el volumen se convierte en presión (PMID 23172838 y 2007704). Antes, con la sal en −1, 0 y +1 sobre el caso 6 la presión de llenado era 0,55 · 0,52 · 0,52; ahora **0,42 · 0,54 · 0,65** |
| Relación 345 (Fibrilación auricular rápida → Gasto cardíaco, −) | — | nueva, 0,42 (IC3c, G4) | La fibrilación resta gasto sin pasar por la precarga (PMID 9316536, 36069129 y 29627355), y la 321 no la aplana. Antes, la fibrilación a tope encima del caso 1 subía el gasto (−0,52 → −0,37); ahora lo baja (−0,53 → −0,57), y la presión de llenado sube (0,34 → 0,38) |

## Lo que la revisión de la IC1 dejó sin cerrar (IC3)

| Qué | Partida | Ahora | Cómo |
| --- | --- | --- | --- |
| Caso 10 con la 333 (C5: los péptidos no pueden vaciar el sodio) | Volumen extracelular −0,58 «↓↓», sodio −0,37 | +0,11 «=» | **Sin la alternativa** de la C5: la 333 sigue de suma, más débil (0,24), y el freno de la renina (334) más fuerte (0,47). Además, con el umbral de la 319, la fibrilación ya no sube tanto la presión de llenado (+0,37), y los péptidos tampoco. Test: ninguna causa sin sal baja deja el volumen extracelular «↓» (seis combinaciones y los 15 casos, en días y en estado estable) |
| Simpático de los casos 1 y 3 (la 77\* se quedaba corta) | +0,19 y +0,21 | +0,49 «↑» y +0,56 «↑↑» | La 77\* por debajo de 0 de 0,6 a 1,44. Solo cabe con los efectos del simpático sobre el gasto más débiles (51, 52 y 54): si no, el simpático corrige el gasto, el volumen circulante efectivo sube y el simpático se frena a sí mismo. Y con la vasoconstricción más débil (27 y 53), para que la PAM se quede en «= o ↓» (C30): +0,08 y +0,09. El gasto queda en «↓↓» (−0,53 y −0,61). En la IC3 se atribuyó al desajuste de poscarga (343 en 2,4); Fable comprobó que no es así (G7: con la PAM sostenida, la poscarga vale ≈ 0,03) y la IC3c la baja a 1,2 |
| Caso 4 demasiado congestivo (volumen extracelular +0,73 en el prototipo de Fable) | +0,69, presión de llenado +0,61 «↑↑» | +0,22, +0,47 «↑» | Frank-Starling más empinada en el corazón sano (56\* en 1,6) y más plana en el que falla (321 en 1,2): con poco daño se compensa con poca precarga (+0,48) y con mucho no se compensa. El remodelado resta menos contractilidad (326 en 0,3): «↓», no «↓↓». Quedan márgenes estrechos (abajo) |
| Salto entre compensada y descompensada (C9: equilibrar hasta 0,6 y tope desde 0,7–0,8) | Tope ya en 0,4 | Equilibra hasta 0,5 (sodio +0,40); tope desde 0,55 | Aceptado en la IC3c (G23): equilibra con holgura hasta 0,5 y llega al tope desde 0,6; el salto está donde la precarga satura. Para llevarlo a 0,6–0,7 los péptidos tendrían que dejar equilibrar con menos llenado arterial, y eso vacía el sodio en la fibrilación (C5). El test vigila «hasta 0,5» y «desde 0,6» |

## Ajustes de intensidad (IC3c)

| # | Relación | Peso | Antes | Después | Motivo |
| --- | --- | --- | --- | --- | --- |
| 21 | Perfusión renal → Renina (−) | única | 0,21 | 0,19 | Ajuste fino de márgenes: sin él no falla ninguna celda, pero varias se acercan a su frontera |
| 22 | Tasa de filtración glomerular (TFG) → Renina (−) | única | 0,09 | 0,08 | Ajuste fino de márgenes, como la 21 (sin él no falla ninguna celda): la renina depende algo menos de la filtración, que en este tema baja también por la congestión venosa (325) |
| 23 | Actividad simpática → Renina (+) | única | 1,65 | 1,02 | El simpático está activo desde los minutos (77\* sin umbral, C23) y con 1,65 (la de la natremia, donde solo actúa pasada una pérdida apreciable) la renina subía «↑↑» en el caso 1 (minutos, se espera «↑»). Con 1,02 la renina sube «↑» en minutos y «↑↑» en días (caso 2). Baja también la ganancia del bucle simpático–renina, que oscilaba |
| 27 | Angiotensina II → Resistencia vascular periférica (RVP) (+) | por encima de 0 | 1 | 0,25 | La vasoconstricción de la angiotensina II sostiene la presión, no la sube: con 1 la PAM salía «↑» en los casos 1–3 (se espera «= o ↓», C30, IC-E14). Con la renina «↑↑» de la insuficiencia, 0,25 basta para que la resistencia suba y la PAM se quede en «=». Es el ajuste más grande del tema: Fable puede revisar si la vasoconstricción tiene que pesar más en otra vía (la 53) |
| 28 | Angiotensina II → Aldosterona (+) | por encima de 0 | 1 | 1,2 | Aldosterona «↑↑» en días (caso 2) con la angiotensina II «↑↑» |
| 28 | Angiotensina II → Aldosterona (+) | por debajo de 0 | 1,41 | 0,66 | Con la sal alta y la angiotensina II frenada, la aldosterona baja bastante menos que en la natremia: con 1,41 la sal no llega al tope en el corazón enfermo (caso 11, tope declarado), su presión venosa no llega a «↑↑» y la sal apenas sube la presión de llenado del ventrículo rígido (G2) |
| 34 | Aldosterona → Actividad mineralocorticoide (+) | única | 1 | 0,64 | La actividad mineralocorticoide sigue algo menos a la aldosterona: potasio «=» en días (caso 2, con la aldosterona «↑↑») |
| 36 | Actividad mineralocorticoide → Reabsorción tubular de Na (+) | única | 1 | 1,21 | IC3c: con la 34 algo más baja, la actividad mineralocorticoide pesa algo más en la reabsorción de sodio. Ajuste de márgenes: sin él no falla ninguna celda, pero la precarga del cardiorrenal (caso 12) queda a 0,02 de su corte |
| 41 | Enfermedad renal → Tasa de filtración glomerular (TFG) (−) | única | 1 | 1,27 | G11: la «Enfermedad renal» de este tema es crónica. Con 2,12 la rueda saturaba (0,3 ya daba TFG −0,57); con 1,27 y los casos 12 y 14 con la rueda en 1 (antes 0,6) los valores de los dos casos no cambian (2,12 × 0,6 ≈ 1,27 × 1): filtración «↓↓» y creatinina «↑↑» con la rueda a tope, y la rueda ya no satura (0,5: TFG −0,56) |
| 51 | Actividad simpática → Frecuencia cardíaca (+) | única | 1 | 0,52 | Simpático → frecuencia: con 1 la frecuencia compensaba tanto el gasto que el simpático no podía llegar a «↑↑» en el caso 3 sin que la frecuencia pasara a «↑↑» (se espera «↑»). Con 0,52, frecuencia «↑» y simpático «↑↑». Anotar para la IC7 (G9): el ejercicio en un corazón sano necesita más respuesta, que tiene que llegar por las relaciones de la sesión |
| 52 | Actividad simpática → Contractilidad (+) | única | 1 | 0,28 | Simpático → contractilidad: en el corazón que falla la respuesta inotrópica es pequeña (PMID 11527117, de la 52: receptores β1 desensibilizados). Con 1 el simpático devolvía la contractilidad y el gasto del caso 1 no bajaba de «↓» (se espera «↓↓»); además cerraba un bucle rápido que oscilaba. G9: el peso es del tema, también en el corazón sano; anotado para la IC7 |
| 53 | Actividad simpática → Resistencia vascular periférica (RVP) (+) | única | 1 | 0,75 | Como la 27: la vasoconstricción simpática sostiene la presión sin subirla (PAM «= o ↓» en los casos 1–3, C30). G8: anotar para la IC6 repartir de nuevo la 27 y la 53 al calibrar el IECA y el ARNI |
| 54 | Frecuencia cardíaca → Gasto cardíaco (GC) (+) | única | 1 | 0,66 | Frecuencia → gasto: con 1 la taquicardia devolvía casi todo el gasto en minutos (caso 1, «↓↓»). En el corazón que falla subir la frecuencia aporta poco gasto |
| 55 | Contractilidad → Gasto cardíaco (GC) (+) | única | 1 | 1,19 | Contractilidad → gasto, fuerte de partida (C2) y algo más: con 1 el gasto del caso 3 no llega a «↓↓» y la renina y la aldosterona del caso 2 se quedan a las puertas de «↑↑» |
| 56\* | Precarga (volumen al final de la diástole) → Gasto cardíaco (GC) (+) | única | 1 | 1,52 | Frank-Starling (56\*): con la 321 en 1,2 la curva se aplana mucho con la contractilidad baja; para que la FE reducida leve se compense con poca congestión (caso 4: precarga, presión de llenado y volumen extracelular «↑», no «↑↑», «compensada, no curada») la curva sana tiene que ser más empinada |
| 63\* | Volumen circulante efectivo → ADH (vasopresina) (−) | por debajo de 0 | 1,58 | 0,84 | ADH no osmótica: con la 236 en 2,87 basta 0,84 (la natremia usa 1,58). Con 1,58 la ADH de los casos 1 y 2 pasaba de «↑». G7 proponía 1,10 al bajar la 343; con la recalibración de la IC3c (la del prototipo de Fable, 0,82) la ADH del caso 2 queda «↑» con margen |
| 76\* | Volumen circulante efectivo → Perfusión renal (+) | por debajo de 0 | 1,97 | 1,59 | Perfusión renal con el gasto bajo, algo menos sensible que en la natremia (1,97), donde la calibraron los vómitos: aquí el volumen circulante efectivo se mueve en minutos con el gasto. Ajuste de márgenes: sin él no falla ninguna celda |
| 77\* | Volumen circulante efectivo → Actividad simpática (−) | por encima de 0 | 0,3 | 0,48 | Por encima de 0 (C23, «débil»): con 0,3 el corazón sano no frena bastante el simpático cuando la sal llena las arterias, y el caso 11 no llega al tope del sodio que declara. 0,48 sigue por debajo del lado negativo (1,2) |
| 77\* | Volumen circulante efectivo → Actividad simpática (−) | por debajo de 0 | 0,6 | 1,2 | Simpático «↑↑» en el caso 3 y «↑ o ↑↑» en el 1 (con 0,6 se quedaba en +0,21). Solo cabe con la 51, la 52 y la 54 más débiles: si no, el simpático corrige el gasto y se frena a sí mismo |
| 204 | Ingesta de sal → Sodio corporal (+) | única | 0,35 | 0,38 | G22: con 0,35 el caso 11 equilibraba en 0,957, a 0,007 del aviso de tope (tras 25 939 iteraciones). Con 0,38 llega al tope de verdad (sodio 1,00) en pocas iteraciones y el corazón sano sigue excretando la sal (caso 13 «seco»). Es del tema: la natremia y la biblioteca no cambian |
| 212 | Sodio corporal → Volumen extracelular (+) | única | 1,17 | 1,1 | El sodio pesa algo menos en el volumen extracelular que en la natremia: si no, en el caso 3 el volumen extracelular llega a tope y no se declara (solo el agua y el sodio) |
| 213 | Agua corporal total → Volumen extracelular (+) | única | 0,48 | 0,6 | El agua pesa algo más en el volumen extracelular (con la 212 más baja): presión de llenado «↑↑» en días (caso 2) con margen |
| 224 | Volumen circulante efectivo → Reabsorción tubular de Na (−) | única | 0,86 | 1,24 | Natriuresis por volumen: en este tema el volumen circulante efectivo sale del gasto y de la resistencia, y se mueve menos que en la natremia. Con 1,23 el corazón sano excreta la sal con menos sodio retenido (caso 13 «seco»: presión de llenado por debajo de 0,15) y el cardiorrenal llega a «↑↑» con margen (sin él no falla ninguna celda) |
| 236 | Volumen circulante efectivo ⊗ 235 | única | 1 | 2,87 | Con el gasto bajo la ADH se libera aunque la natremia sea baja (PMID 17346825, «predominance of nonosmotic AVP secretion»): la osmolaridad baja apenas la frena. Con 1,1 (natremia) la ADH del caso 3 salía «=» con la natremia «↓» y la diuresis del caso 2 no bajaba. Es una ganancia de bucle, no una magnitud (como la 9 de la natremia; G10) |
| 301 | Daño del miocardio → Contractilidad (−) | única | 1 | 0,99 | Ajuste fino: contractilidad «↓» y no «↓↓» en la FE reducida leve (casos 4, 11 y 12) sin perder el «↓↓» del caso 1 |
| 303 | Hipertensión mantenida → Resistencia vascular periférica (RVP) (+) | única | 1 | 1,25 | G5: con la 340 en 0,15 la hipertensión ya no deja «frío» y basta 1,25 (antes 1,86) para la PAM «↑↑» del caso 5. Con 1, PAM +0,44 |
| 304 | Hipertensión mantenida → Rigidez del ventrículo (función diastólica) (+) | única | 0,6 | 1,1 | Hipertensión → rigidez: rigidez «↑↑» en los casos 5 y 6 (con la hipertensión en 0,6 en el 6) |
| 305 | Estenosis aórtica → Poscarga (+) | única | 1 | 1,5 | G12: con 2,28 la estenosis saturaba la poscarga (0,72 con la rueda en 0,4). Con 1,5 (la opción de la revisión; con 1 tampoco falla nada) la poscarga va de 0,54 con 0,4 a 0,91 a tope, y la presión de llenado y el NT-proBNP siguen «↑↑» (caso 7) |
| 307 | Edad → Rigidez del ventrículo (función diastólica) (+) | única | 0,3 | 0,16 | G19: la edad sola (caso 15) deja la presión de llenado en «=» (perfil «seco y caliente») y la presión venosa en «=»; con más peso cruza 0,15. La rigidez del caso 15 queda en 0,16: «= o ↑» (alternativa de la G19) |
| 309 | Fibrilación auricular rápida → Precarga (volumen al final de la diástole) (−) | única | 0,6 | 0,12 | G4: la fibrilación resta gasto sobre todo por la 345 (sin pasar por el volumen del ventrículo) y la pérdida de llenado pesa menos: la precarga del corazón sano sigue «↓» (caso 8) y en el ventrículo dilatado la 319 pierde menos de lo que suman la 339 y la 341 |
| 311 | Presión arterial media (PAM) → Poscarga (+) | única | 1 | 0,3 | PAM → poscarga: con la vasoconstricción sosteniendo la presión, la poscarga no puede seguir del todo a la PAM o el desajuste (343) se come el gasto. Sin él la FA en el ventrículo rígido (caso 9) retiene de más y la sal no llega al tope del caso 11 |
| 312 | Poscarga → Gasto cardíaco (GC) (−) | única | 0,6 | 0,57 | Ajuste fino de la poscarga sobre el gasto (con la 343): presión de llenado y NT-proBNP «↑↑» en la estenosis (caso 7) con margen |
| 317 | Rigidez del ventrículo (función diastólica) → Precarga (volumen al final de la diástole) (−) | única | 0,6 | 0,5 | Ajuste fino de márgenes: el ventrículo rígido se llena algo menos (precarga «= o ↓» en los casos 5 y 6) |
| 318 | Rigidez del ventrículo (función diastólica) → Presión de llenado izquierda (congestión pulmonar) (+) | única | 1 | 0,72 | Rigidez → presión de llenado: con 1 la hipertensión sola (caso 5) y la edad sola (caso 15) subían la presión de llenado de más. Con la 344 el volumen extracelular la refuerza en el ventrículo rígido |
| 319 | Precarga (volumen al final de la diástole) → Presión de llenado izquierda (congestión pulmonar) (+) | única | 1 | 1,4 | Con el umbral de 0,15 (curva presión-volumen exponencial), la precarga alta tiene que dar presión de llenado «↑↑» en días (caso 2), en la estenosis (7) y en el cardiorrenal (12) |
| 320 | Frecuencia cardíaca → Precarga (volumen al final de la diástole) (−) | única | 0,6 | 0,22 | G4: como la 309, la taquicardia resta menos llenado; la fibrilación resta gasto por la 345. Con 0,6 la fibrilación encima de un corazón dilatado vaciaba la precarga y bajaba su presión de llenado (la regla del obstáculo al llenado, incumplida) |
| 321 | Contractilidad ⊗ 56 | única | 0,9 | 1,2 | La reserva de precarga se agota más deprisa con la contractilidad baja (C15): con 0,9 el gasto del caso 3 no llegaba a «↓↓» y el corazón muy dañado aún compensaba. Con 1,2, el daño equilibra hasta 0,5 y llega al tope desde 0,6 (el salto de la C9, G23) |
| 322 | Gasto cardíaco (GC) → Volumen circulante efectivo (+) | única | 1 | 1,01 | Ajuste fino: el caso 11 llega al tope del sodio que declara con margen |
| 323 | Presión de llenado izquierda (congestión pulmonar) → Presión venosa (congestión sistémica) (+) | única | 0,6 | 0,53 | IC3c: la presión venosa sigue algo menos a la presión de llenado: con 0,6 la FA en el ventrículo rígido (caso 9) la subía a «↑↑» (se espera «↑»), con la 344 subiendo la presión de llenado de la FE conservada |
| 324 | Volumen extracelular → Presión venosa (congestión sistémica) (+) | única | 0,6 | 0,19 | Volumen extracelular → presión venosa: con 0,6 la presión venosa salía «↑↑» en la estenosis (caso 7) y en el cardiorrenal (caso 12), donde se espera «↑». La presión venosa sale sobre todo de la presión de llenado (323). Correcta (G13): los edemas se leen en el volumen extracelular |
| 325 | Presión venosa (congestión sistémica) → Tasa de filtración glomerular (TFG) (−) | única | 0,6 | 0,51 | Ajuste fino de la congestión venosa sobre la filtración (IC3c): sin él no falla ninguna celda, pero el potasio del caso 9 y el NT-proBNP del caso 4 quedan a menos de 0,03 de su corte |
| 326 | Remodelado del ventrículo (dilatación y fibrosis) → Contractilidad (−) | única | 0,6 | 0,27 | Remodelado → contractilidad: con 0,6 la contractilidad pasaba a «↓↓» en la FE reducida leve (casos 4, 11 y 12, se espera «↓»). El efecto neto del remodelado sobre el gasto sigue siendo negativo (C11; un test lo vigila) |
| 332 | Presión de llenado izquierda (congestión pulmonar) → Péptidos natriuréticos (BNP y ANP) (+) | única | 1 | 0,94 | Ajuste de los péptidos: la sal llega al tope del caso 11 y la presión de llenado del cardiorrenal se queda en «↑↑» |
| 333 | Péptidos natriuréticos (BNP y ANP) → Reabsorción tubular de Na (−) | única | 0,3 | 0,34 | Natriuresis de los péptidos, débil (C5): la sal tiene que llegar al tope en el corazón enfermo (caso 11) y ninguna causa sin sal baja deja el volumen extracelular «↓» (caso 10 y C5, con test). No hizo falta la alternativa de la C5 (la 333 como `modula`) |
| 334 | Péptidos natriuréticos (BNP y ANP) → Renina (−) | única | 0,15 | 0,45 | Los péptidos frenan la renina (el contrapeso de la retención, PMID 29344085): con 0,15 la FA en un corazón sano subía la renina (caso 8, «=»), el daño 0,5 no equilibraba y la presión venosa de los casos 7 y 12 pasaba de «↑». Con 0,45 el contrapeso deja equilibrar al corazón dañado hasta 0,5 |
| 335 | Péptidos natriuréticos (BNP y ANP) → Resistencia vascular periférica (RVP) (−) | única | 0,3 | 0,12 | Vasodilatación de los péptidos, más débil: con 0,3 la PAM bajaba «↓» con la sal en el corazón enfermo (caso 11, se espera «=») y la sal no llegaba al tope |
| 337 | Tasa de filtración glomerular (TFG) → NT-proBNP (−) | única | 0,6 | 0,34 | Filtración → NT-proBNP: con 0,6 la enfermedad renal sola subía el NT-proBNP «↑↑» (caso 14, se espera «↑») al bajar más la filtración (41) |
| 338 | Fibrilación auricular rápida → Péptidos natriuréticos (BNP y ANP) (+) | única | 0,3 | 0,19 | FA → péptidos: NT-proBNP «↑» y no «↑↑» en la FA del corazón sano (caso 8) |
| 339 | Fibrilación auricular rápida → Presión de llenado izquierda (congestión pulmonar) (+) | única | 1 | 0,21 | FA → presión de llenado: con la 319 con umbral, la precarga baja de la FA ya no resta presión de llenado en un corazón sano, y la regla del obstáculo al llenado (C3) se cumple con 0,21. Con 1 la presión de llenado de la FA salía «↑↑» en los casos 8 y 10 (se espera «↑») y llegaba al tope en el 9 |
| 340 | Resistencia vascular periférica (RVP) → Volumen circulante efectivo (+) | única | 0,3 | 0,15 | G5: con 0,3 (C1) la hipertensión sola quedaba «fría» (gasto −0,37 con la rueda a tope y −0,24 con 0,4): en equilibrio el volumen circulante efectivo vuelve cerca de 0 y, con la resistencia alta, eso exige gasto bajo. Con 0,15 la hipertensión 0,4 queda «caliente» y la de la rueda a tope baja poco el gasto. Hace falta, pero pesa menos |
| 341 | Frecuencia cardíaca → Presión de llenado izquierda (congestión pulmonar) (+) | única | 0,6 | 0,23 | Frecuencia → presión de llenado: como la 339, con 0,6 la FA del corazón sano (casos 8 y 10) daba presión de llenado y NT-proBNP «↑↑» |
| 342 | Actividad simpática → Precarga (volumen al final de la diástole) (+) | única | 0,3 | 0,45 | Venoconstricción algo más fuerte que la de partida: presión de llenado «↑↑» en días (caso 2). No más de 0,45: con 0,6 o más el bucle simpático → precarga → gasto → volumen circulante efectivo → simpático oscila |
| 343 | Contractilidad ⊗ 312 | única | 0,6 | 1,2 | G7: desajuste de poscarga (C7). En el corazón que falla, bajar la presión (vasodilatadores) devuelve gasto; con la presión sostenida, apenas resta (en los casos 1–3 la poscarga sigue a la PAM y vale ≈ 0,03). Con 2,4 el bucle rápido de la estenosis rozaba la oscilación y el factor se anulaba con la contractilidad en +0,42 (inotrópicos y ejercicio, IC6 e IC7). Con 1,2 los casos convergen con amortiguación 0,1 y 0,2 |
| 344 | Volumen extracelular ⊗ 318 | única | 1,2 | 1,38 | G2 (modulador nuevo): en el ventrículo rígido el volumen se convierte en presión. Con la sal en −1, 0 y +1 sobre el caso 6 la presión de llenado va de menos a más (la sal congestiona y la dieta sin sal alivia). Con la rigidez en 0 no hace nada: el corazón sano y el caso 13 no cambian |
| 345 | Fibrilación auricular rápida → Gasto cardíaco (GC) (−) | única | 0,4 | 0,42 | G4 (relación nueva): la fibrilación resta gasto sin pasar por la precarga, y la 321 no la aplana. Con ella, la fibrilación rápida encima de un corazón dañado (casos 1, 2, 3, 4 y 11) no sube el gasto ni baja la presión de llenado (test), y en el corazón sano el gasto sigue «=» (caso 8) |

## Observaciones de la revisión de la IC5 (para la IC6/IC7)

Observaciones del modelo de la revisión de Fable 5.2 de los textos (`revision-ic5-fable.md`, apartado 1.2). Aprobada por Edu el 27 nov 2026 con las opciones principales: **no cambian nada ahora**; los textos las cuentan como límites del simulador. Se retoman al calibrar los tratamientos (IC6) y el ejercicio (IC7), o si Edu pide las alternativas [MODELO] de P5 y P6 (sesión aparte y revisión de Fable 5.2, como la IC3c).

| # | Observación | Qué hace el modelo | Qué se ha hecho en los textos |
| --- | --- | --- | --- |
| O1 | Casos 5 y 6 «húmedos y fríos» | Sale de la 56\* (precarga −0,22) y de la poscarga: gasto −0,23 en el 5 y −0,19 en el 6. En la clínica, en reposo, la FE conservada suele ser «húmeda y caliente». Alternativa P5: recalibrar para dejar el gasto en «=» y añadirlos a `perfilesEsperados` | Límite del simulador en las fichas del gasto (casos 5 y 6), de la hipertensión (caso 5), en «Qué mirar» 5 y 6 y en la ficha del perfil (T5, T31, T41, T42) |
| O2 | La fibrilación suma, no multiplica | La 339 pesa lo mismo en el ventrículo sano y en el rígido (0,21 + 0,11). La lección «el ventrículo rígido depende más de la aurícula» pediría que pesara más con la rigidez alta (un `modula` de la rigidez sobre la 339) | Los textos dicen «se suma» (T7, T8, T21, T33, T43, T46) |
| O3 | La congestión venosa pesa poco en la filtración | 325 (0,51) frente a 40 (1,26): en el caso 3 la filtración baja por la perfusión (−0,82) más que por la presión venosa (−0,29). Alternativa P6: subir la 325 frente a la 40 | Frase clínica más el límite en la ficha de la creatinina; en el caso 12, «sobre todo por el riñón» (T38, T39, T45, T46) |
| O4 | Sodio urinario «↑» en «Minutos» | Casos 1 (0,30) y 8 (0,22): los péptidos actúan y la aldosterona aún no | Ningún texto lo promete; «Qué mirar» 1 no manda ahí. Vigilar con los diuréticos (IC6) |
| O5 | Daño leve (0,4) en «Minutos»: «seco y frío, cerca de caliente» | Gasto −0,18, presión de llenado 0,04 | La ficha de la sal sigue diciendo que «seco y frío» no tiene caso propio: es verdad (no es un caso de la tabla) |

## Lo que vigilan los tests

`tests/insuficiencia-cardiaca.test.ts`: recuentos (7 causas, 21 mecanismos, 10 salidas, 6 de analítica; 101 relaciones, 56 reutilizadas, 8 con asterisco, 45 nuevas con los moduladores 321, 343 y 344), sin la 214, la 215, la 216, la 75 ni el barorreflejo (65, 39, 70), remodelado y rigidez de 0 a 1 y las neurohormonas solo por encima de 0,25, escalas de la 77\*, la 303 y la 305, ajustes que parten de la partida, convergencia, **banda de amortiguación (0,1 y 0,2, G3)**, medio paso, todo en 0 sin causas, los 15 casos, el perfil (función y casos; ningún caso de la tabla da «seco y frío»), y las reglas de la v0.2: «compensa y después daña» (1, 2 y 3), el salto, la sal en el corazón sano y en el enfermo (13 y 11), C5, C11 (el efecto neto del remodelado sobre el gasto es negativo), FE reducida frente a conservada (3 frente a 5 y 6), hipertensión frente a estenosis (5 y 7), la fibrilación en un ventrículo rígido (8 y 9), el NT-proBNP del riñón (14 y 12), la congestión sin ganar líquido (caso 1) y, desde la IC3c, **el volumen devuelve gasto** (días frente a minutos, G17), **la sal en el ventrículo rígido** (G2), **la fibrilación sobre un corazón dañado** (G4), **la hipertensión 0,4 «caliente»** (G5) y **la sal baja sin remodelado** (G6). `tests/temas.test.ts` vigila el tema como a los otros dos (nodos y relaciones de la biblioteca, frases, topes declarados).

## Historia: la IC3 y su revisión

- La IC3 dejó 4 celdas pendientes (casos 2, 5 y 7), once márgenes por debajo de 0,03 y el tope del sodio del caso 11 en 0,957. Fable 5.2 la revisó (G1–G24) y encontró cuatro fallos de estructura fuera de la tabla (G2, G4, G5, G6); la IC3c aplica sus opciones principales.
- La 343 llegó a 2,4 en la IC3 con un motivo que no era cierto (G7); la 41 (2,12) y la 305 (2,28) saturaban su rueda (G11, G12).

## IC6b: tratamientos (27 nov 2026)

Propuesta v0.2 (`docs/insuficiencia-cardiaca/propuesta-ic6.md`) con las decisiones J1–J24 de `docs/insuficiencia-cardiaca/revision-ic6-fable.md`. Casos 16–40 como tests (`tests/insuficiencia-cardiaca-tratamientos.test.ts`), con sus comparaciones («frente a» otro caso, la partida o las mismas horas sin tratar) como datos en `src/temas/insuficiencia-cardiaca/casos-tratamiento.ts`.

### Resumen

- **Todas las celdas y comparaciones pasan salvo una pendiente: J13** (caso 32, el iSGLT2 en la FE conservada). Abajo, el motivo. **IC6d:** se cierra como límite conocido (K5), con un test de límite.
- **J14 cabe sin tocar la 27 ni la 53 (G8).** Con la fracción del eje en 0,1 y el antagonista en 0,1, los pilares ya no secan de más: caso 16, natremia −0,06 (38: −0,06) y gasto −0,20 (38: −0,16); caso 18, natremia −0,14 (3: −0,21); caso 30, gasto −0,33 (6: −0,19, margen 0,002) y natremia −0,11 (6: −0,03). Se probó repartir la 27 y la 53 (0,5 y 0,75; 0,75 y 0,75; 1 y 0,5): J14 apenas mejora (0,01 como mucho) y la PAM de los casos 1–3 pasa a «↑». **La 27 y la 53 no cambian**, y así los casos 1–15 quedan idénticos (requisito duro de la IC6, `tests/instantanea-insuficiencia-cardiaca.test.ts`).
- **Restricciones de J24**, con test: 87 = 88 = 350 = 352 (0,1); 354 = 353 × 336; los bloqueos de la 302 que van juntos suman 0,60 (0,18 + 0,20 + 0,11 + 0,11), con 364 ≥ 362 ≥ 360 = 361 > 363 y 357; suelo de 0,1 en la acción principal de cada pilar (la fracción del eje y el antagonista quedan en el suelo); el sano con cada pilar, volumen extracelular «=».
- **«Horas»** (G3, J11): horizonte 0,2, paso 0,005 y amortiguación 0,15. Las flechas de los casos en «Horas» no cambian con la amortiguación 0,1 ni 0,2 (test).
- **Cambios de motor** (J2, J3, J9), con tests en `tests/motor-ic6.test.ts`. Además, los ajustes de calibración admiten la fracción de un bloqueo (`campo: 'maximo'`).
- **La hipertensión, la natremia y los casos 1–15 no cambian**: las tres instantáneas pasan sin regenerar; `npm run fuentes` y `npm run fuentes -- natremia` no cambian sus documentos.
- **Cotejo:** `npm run cotejar -- insuficiencia-cardiaca`: 283 de 283 frases literales (173 artículos).

### Cómo se calibró

1. Prototipo con el modelo real y los tipos reales (la fibrilación, causa); los pesos de partida de la v0.2 reproducen la columna «Prueba» de la propuesta.
2. Búsqueda: estrategia evolutiva 1+1 en escala logarítmica, tres semillas y una segunda ronda desde las mejores con la fracción del eje en su suelo (0,1). Objetivo: margen 0,03 en las celdas, las comparaciones, los topes (declarados, no declarados, `sinTope` y `conTope`), los perfiles (27, 29 y 35), el sano con cada pilar y las restricciones de J5 como penalización. Solo relaciones cuyo origen es un tratamiento.
3. Poda: redondeo a centésimas y se devuelve a la partida todo ajuste cuya ausencia no baja ningún margen de 0,03 (salieron la 351, la 366, la 368 y la 369).

### Límites conocidos (en la IC6b, «Pendiente»; cerrado en la IC6d, K5)

| Caso | Qué | Motivo |
| --- | --- | --- |
| 32 | Presión de llenado al menos 0,03 más baja que en el 6 (J13) | Con la natriuresis del iSGLT2 (355) en 0,06 baja 0,01. Para bajar 0,03 hace falta la 355 en 0,15 o más, y entonces los pilares secan de más la FE conservada (caso 30: gasto −0,37 y natremia −0,16, fuera de J14); desde 0,3 la congestión de los casos 18 y 19 cae por debajo de lo esperado. La ficha del iSGLT2 lo dice como límite |

### Márgenes estrechos (menos de 0,03)

| Qué | Valor | Margen |
| --- | --- | --- |
| Caso 23: gasto al menos 0,1 más bajo que en el caso 1 (la revisión pedía 0,03) | −0,63 frente a −0,53 | 0,002 |
| Caso 30: gasto no más bajo que en el 6 en más de 0,15 (J14) | −0,33 frente a −0,19 | 0,002 |
| Caso 21: el antagonista y el iSGLT2 solos, remodelado 0,03 menor que en el 38 | 0,31 frente a 0,35 | 0,005 |
| Caso 35: contractilidad como la partida (±0,05) | 0,07 frente a 0,03 | 0,016 |
| Caso 22: péptidos 0,08 más altos con el ARNI | 0,34 frente a 0,25 | 0,017 |
| Caso 26: contractilidad como la partida (±0,05) | −0,82 frente a −0,78 | 0,018 |
| Caso 24: remodelado 0,05 menor que en el 38 | 0,28 frente a 0,35 | 0,015 |
| Caso 30: natremia (J14) | −0,11 frente a −0,03 | 0,019 |
| Caso 16: potasio «↑» (no «↑↑») | 0,48 | 0,020 |
| Caso 30: rigidez igual que en el caso 6 | 0,675 frente a 0,675 | 0,020 |

**Aviso de potasio** (≥ 0,5 con el antagonista ≥ 0,15): en la IC6b salía en los casos 18 (0,57), 19 (0,51), 21 con el antagonista solo (0,53), 26 (0,64, en «Horas») y 30 (0,54), además del 33 (0,70). No en el 16 (0,48). **IC6d (K3, K4):** solo sale en el caso 33; no en el 16, 18, 19, 21, 26 ni 30 (ver la sección IC6d).

### Ajustes de la IC6b

| # | Relación | Peso | Antes | Después | Motivo |
| --- | --- | --- | --- | --- | --- |
| 87 | IECA ⊘ 26 (renina → angiotensina II) | fracción | 0,2 | 0,1 | J6: una fracción para el eje renina-angiotensina (la 87, la 88, la 350 y la parte AT1 de la 352, atadas). Con 0,2 los pilares bajaban de más la natremia y el gasto de la FE conservada (caso 30, J14) y el IECA solo no dejaba margen; la búsqueda la llevaba al suelo de J24 (0,1), y ahí se queda. Con 0,1 cada pilar del eje sigue sacando del tope al caso 38 y el IECA y el ARA-II dan lo mismo |
| 88 | ARA-II ⊘ 27, 28, 29, 30, 31, 74 | fracción | 0,2 | 0,1 | J6: la misma fracción que la 87 (ver la 87) |
| 350 | ARA-II ⊘ 329 | fracción | 0,2 | 0,1 | J6: la misma fracción que la 87 (ver la 87) |
| 352 | ARNI ⊘ 27, 28, 29, 30, 31, 74, 329 | fracción | 0,2 | 0,1 | J6: la misma fracción que la 87 (ver la 87); el ARNI es un ARA-II con algo más (353 y 362) |
| 84 | Diurético de asa → Reabsorción de Na (−) | única | 0,69 | 0,79 | El asa necesita algo más de fuerza para que el caso 29 dé «seco y frío» (G24) con margen y para que el caso 19 baje la presión de llenado 0,15 frente al 18. Sigue por debajo de 0,8 (F6) |
| 85 | Diurético de asa → Potasio (−) | única | 0,07 | 0,17 | Con 0,07 el sano con asa no perdía potasio (caso 37, «↓»: −0,10). Con 0,17, −0,18 |
| 89 | Betabloqueante ⊘ 23, 51, 52 | fracción | 0,26 | 0,24 | Ajuste fino: el betabloqueante en minutos resta gasto al corazón dañado (caso 23) sin subir el potasio del caso 16 por encima de «↑» |
| 91 | Antagonista de mineralocorticoides ⊘ 34 | fracción | 0,25 | 0,1 | El antagonista con 0,25 secaba de más con los otros pilares (natremia y gasto del caso 30, J14). Queda en el suelo de J24 (0,1): su acción principal en el modelo es el potasio (356) y el freno del remodelado (363) |
| 353 | ARNI → Péptidos natriuréticos (+) | única | 0,15 | 0,17 | J7: péptidos al menos 0,08 más altos con el ARNI que con el IECA (caso 22). Con 0,15 faltaba 0,01 |
| 354 | ARNI → NT-proBNP (−) | única | 0,15 | 0,17 | J7: 354 = 353 × 336 (la 336 vale 1), atadas con un test |
| 356 | Antagonista → Potasio (+) | única | 0,25 | 0,45 (IC6d: **0,3**) | Con el antagonista a 0,1 (la 91) el potasio de la vía de la aldosterona no se mueve (F4): la 356 sube para que el caso 33 dé potasio «↑↑» con margen (y sin el antagonista, «↑») |
| 357 | iSGLT2 ⊘ 302 | fracción | 0,1 | 0,11 | J5: freno del remodelado del iSGLT2; con 0,1 su remodelado del caso 21 quedaba en el límite (0,03 menos que sin él). Por debajo de la 360 y dentro de la suma de 0,6 |
| 358 | Betabloqueante ⊘ 308, 310 | fracción | 0,6 | 0,68 | Caso 34: la contractilidad con el betabloqueante, al menos 0,1 mejor que sin él (con 0,6 el margen era 0,01) |
| 359 | Betabloqueante ⊘ 301 (desde el estado estable) | fracción | 0,3 | 0,47 | J9: con el betabloqueante en estado estable la contractilidad del caso 24 tiene que mejorar 0,1 frente al 38 (con 0,3 le faltaba 0,02). Además saca del tope al caso 18 con los pilares y baja la presión de llenado del 19. Solo actúa donde hay daño y en estado estable |
| 360 | IECA ⊘ 302 | fracción | 0,15 | 0,18 | J5: el IECA, el ARA-II (361) y el ARNI (362) frenan lo mismo; con el antagonista y el iSGLT2 algo más altos, todos por encima de ellos. Suma de los que van juntos: 0,6 |
| 361 | ARA-II ⊘ 302 | fracción | 0,15 | 0,18 | J5: igual que la 360 (test) |
| 362 | ARNI ⊘ 302 | fracción | 0,2 | 0,18 | J5: el ARNI ≥ el IECA y el ARA-II; con la suma de 0,6 baja a 0,18 para dejar sitio al antagonista y al iSGLT2 |
| 363 | Antagonista ⊘ 302 | fracción | 0,1 | 0,11 | J5: freno del remodelado del antagonista; con 0,1 su remodelado del caso 21 quedaba en el límite. Por debajo de la 360 |
| 365 | Asa intravenosa → Reabsorción de Na (−) | única | 2,5 | 4,3 | Caso 27: el asa intravenosa baja la presión de llenado al menos 0,1 frente a las mismas horas sin tratar (con 2,5 el margen era 0,01). En «Horas» hay pocos pasos: hace falta una dosis de ataque fuerte |
| 367 | Asa intravenosa → Reabsorción de agua (−) | única | 0,6 | 0,87 | Caso 27: lo mismo que la 365, por el agua (sin el gradiente de la médula sale mucha orina poco concentrada) y sin bajar la natremia |

## IC6d: revisión de la calibración de los tratamientos (27 nov 2026)

Aplicación de `docs/insuficiencia-cardiaca/revision-ic6b-fable.md` (K1–K11 y W1–W48), aprobada por Edu el 27 nov 2026 con las opciones principales. Dos cambios de modelo (K3 y K4, el potasio del antagonista) y uno de caso (K8, la dosis del caso 31); el resto son guardas, tests y textos.

### Ajustes

| # | Qué | Antes | Después | Motivo |
| --- | --- | --- | --- | --- |
| 356 | Antagonista → Potasio (+), intensidad (K3) | 0,45 | 0,3 | Con 0,45 el potasio llegaba a «↑↑», con aviso, en los casos 18, 19, 21 (antagonista solo), 26 y 30, y a 0,42 en el sano con el antagonista: un aviso que sale en casi todos los casos con pilares deja de avisar. Con 0,3 el antagonista sube el potasio a «↑» y solo llega a «↑↑» con el riñón enfermo (caso 33), que es su lección. En la tabla de ajustes: 0,25 → 0,3 |
| 356 | Antagonista → Potasio (+), escala (K4) | `dias` | `estable` (en los `cambios` del tema) | El potasio del antagonista tarda días o semanas: en «Horas» queda congelado con las dosis de la partida, como el remodelado (J2). Caso 26: potasio 0,64 → 0,32, sin aviso. Coste: en «Días» el antagonista tampoco sube el potasio; lo dice la ficha (W14) |
| Caso 31 | Dosis del asa en la FE conservada (K8, `DOSIS_ASA_FE_CONSERVADA`) | 1 | 0,8 | A dosis plena la angiotensina II pasa el umbral de la 329 y el ventrículo de FE conservada se remodela (0,17, «↑») y queda seco (volumen −0,21): dos lecciones en un caso que quiere una. Con 0,8: presión de llenado 0,41 (6: 0,54), gasto −0,34, precarga −0,28, remodelado 0,08 y volumen −0,09. La expectativa añade remodelado «=» y volumen «=» |
| Caso 23 | Comparación del gasto frente al caso 1 (K6) | al menos 0,1 más bajo | al menos 0,07 más bajo | Margen de 0,002 con 0,1; con 0,07, 0,032 (−0,633 frente a −0,531). La 89 no se toca: la usa la IC7 |
| Caso 30 | Guardas de J14 (K7) | gasto 0,15; natremia 0,1 | gasto 0,19; natremia 0,13 | Con K3 el gasto cruzaba la guarda por 0,007. Gasto −0,343 frente a −0,187 (margen 0,034); natremia −0,120 frente a −0,027 (margen 0,037), que sigue en «=». La caída del gasto es del betabloqueante y del ARNI en un ventrículo que depende de la frecuencia |
| Caso 32 | J13 (K5) | comparación pendiente | test de límite | «Caso 32: la presión de llenado no es más alta que en el 6 y cambia menos de 0,03» (0,530 frente a 0,539). Sin `pendiente` en `comparaciones` |

No cambian la 89, la 359 ni ninguna relación de los casos 1–15. K1 (suelo del eje en 0,1), K2 (suelo del antagonista en 0,1) y K9 (casos 29, 34 y 36 y los márgenes cortos atados) se quedan como estaban y se dicen en los textos.

### Qué cambia en los casos 16–40

Instantánea de los casos 16–40 (`tests/instantaneas/insuficiencia-cardiaca-tratamientos.json`) **regenerada solo por estos cambios** (K3, K4 y K8). Todas las celdas y comparaciones pasan. Flechas que cambian en nodos sin celda en la tabla:

| Caso | Nodo | Antes | Después |
| --- | --- | --- | --- |
| 17 | Sodio | = (−0,145) | ↓ (−0,161) |
| 18 | Natremia | = (−0,142) | ↓ (−0,154; la guarda frente al caso 3 se cumple) |
| 18 | Potasio | ↑↑ (0,574) | ↑ (0,465) |
| 19 | Osmolaridad plasmática | = (−0,149) | ↓ (−0,164) |
| 19 | Presión venosa | ↑ (0,161) | = (0,148) |
| 19 | Potasio | ↑↑ (0,512) | ↑ (0,392) |
| 21 (antagonista) | Potasio | ↑↑ (0,531) | ↑ (0,415) |
| 21 (antagonista) | Sodio urinario | ↓ (−0,157) | = (−0,137) |
| 22 (con el IECA) | Presión venosa | ↑ (0,155) | = (0,144) |
| 26 | Aldosterona | ↑↑ (0,514) | ↑ (0,437) |
| 26 | Potasio | ↑↑ (0,644) | ↑ (0,320) |
| 30 | Potasio | ↑↑ (0,540) | ↑ (0,429) |
| 31 | Frecuencia | ↑ (0,161) | = (0,138) |
| 31 | Remodelado | ↑ (0,172) | = (0,076) |
| 31 | Volumen extracelular | ↓ (−0,206) | = (−0,088) |
| 31 | Presión venosa | = (0,144) | ↑ (0,197) |

Potasio con el antagonista: caso 16, 0,36; 17, 0,32; 18, 0,47; 19, 0,39; 21, 0,42; 26, 0,32; 30, 0,43; 33, 0,62 (sin el antagonista, 0,40); sano con los pilares (36), 0,29. **El aviso de potasio sale solo en el caso 33**, también con media dosis del antagonista. Lo vigilan tests nuevos, con el de la angiotensina II del caso 21 (con el IECA, al menos 0,08 más baja que con el ARA-II; K1).

### La IC7 no cambia

Los casos 41–55 (el ejercicio) dan **los mismos valores** que antes de la IC6d (diferencia máxima 0, todos los nodos de todas sus expectativas): ninguno lleva el antagonista ni el asa del caso 31. No ha hecho falta tocar las 370–388.

### Lo demás

- La hipertensión, la natremia y los casos 1–15 de la insuficiencia cardíaca, idénticos: sus instantáneas pasan sin regenerar.
- Test estricto de «En este caso» (K10): en un caso de tratamiento, cada tratamiento de `farmacos` tiene su texto. Test de `consulta`: cada tratamiento tiene «En la consulta de fisioterapia» (W39–W48).
- Cotejo: hipertensión 156 de 156, natremia 313 de 313 e insuficiencia cardíaca 381 de 381 frases literales. Fuente nueva: 17846286 (Chaudhry 2007); frases nuevas de 34449189 y 10471456; la de 24778550 (W42) es la de la sesión de ejercicio, ahora también en la ficha del betabloqueante.

## IC7b: ejercicio y rehabilitación cardíaca (27 nov 2026)

Propuesta `propuesta-ic7.md` v0.2 con las opciones principales de la revisión de Fable 5.2 (X1–X28). Pesos de partida de la v0.2 («Pesos de partida»), ajustados a mano con un informe de márgenes de los casos 41–55; ajustes en `src/temas/insuficiencia-cardiaca/calibracion.ts`.

### Resumen

- **Motor (D1, X2):** `ejerciciosSoloEnHoras` (alguna relación de suma y todas con `hasta: 'horas'`) en `sinEjercicio` y en `encimaDeHoras`. La natremia no cambia (su instantánea pasa sin regenerar); en este tema el entrenamiento actúa en estado estable, la partida de «Horas» lo lleva y la sesión en «Horas» no hace nada (tests).
- **Casos 1–40 sin cambiar de valor:** la instantánea de los casos 1–15 sin regenerar y una nueva de los casos 16–40 (`tests/instantaneas/insuficiencia-cardiaca-tratamientos.json`), guardada antes de tocar nada. Coinciden también las iteraciones. El músculo y la capacidad son nodos nuevos que no valen 0 en esos casos (salen del simpático, la edad, la contractilidad y la rigidez en estado estable), pero no vuelven al resto del modelo fuera de la sesión: las instantáneas los exceptúan (`NODOS_SIN_VUELTA`) y un test vigila que solo salgan de ellos la 378 (que modula la 94, solo «durante»), la 382 y la 387.
- **Los 15 casos (41–55) y sus 29 comparaciones pasan**, con los avisos de cada caso. Sin celdas pendientes.
- **Aviso 2 en matriz (X19): cabe con las tres condiciones y el umbral de 0,35.** No salta en ningún paciente estable (sano y casos 4, 6, 7, 8 y 15 × sedentario y entrenado × sin y con betabloqueante a dosis plena × sesión 0,35, 0,5, 0,65 y 1) y salta en el caso 3 sin entrenar con 0,35, 0,5 y 0,65. No hizo falta ninguna de las reglas 2 y 3.
- **Restricción de la 388 (caso 52):** con la 388 en la mitad del 89 (0,12), el caso 4 con betabloqueante y sesión moderada tiene el gasto en «↑↑» (0,51) y la sistólica sube 0,29.
- **La 109 neutra (X11):** 0,2 en el tema; el sano entrenado deja el sodio en −0,003 (caso 51).
- **La frase de 26001845 (X12)** va en el caso 51 (`Caso.fuentes`) y no en la 108 y la 109: sus PMID son de la biblioteca y los usa la hipertensión (su instantánea compara también el modelo como datos).
- **Bucle del músculo:** 382 × 387 = 0,3 (≤ 0,4); las sesiones y los entrenamientos convergen con la amortiguación 0,1, 0,15 y 0,3 (test).
- **D4:** al terminar con los cuatro pilares la sistólica no pasa a «↓↓» (test). **D5:** el gasto del sano a tope, 0,945.

### Decisión de calibración: el remodelado del caso 48 y X16

La celda del caso 48 («remodelado al menos 0,05 menor que en el 4») y X16 («con el daño a tope, los cuatro pilares y el entrenamiento, el remodelado no baja más de 0,1») no caben juntas. El bloqueo de la 302 es lineal: lo que baja el caso 4 (daño 0,4) es 0,4 veces lo que baja el daño a tope con los pilares. Con la 386 en 0,2 bajaban 0,046 y 0,116; con 0,16, 0,037 y 0,092. Se cumple X16 (la guarda frente a los pilares) y la celda del caso 48 pasa a 0,03: el corazón cambia poco con el entrenamiento (la FEVI sube unos 2,6 puntos, PMID 17572248). **Para la revisión de Fable (IC7b').**

### Márgenes estrechos (menos de 0,03)

| Caso | Qué | Valor | Margen |
| --- | --- | --- | --- |
| 44 | La presión de llenado sube más que en el 41 (0,1) | +0,111 frente a 0 | 0,011 (cuelga de la 375 sobre una rigidez de 0,16, riesgo 3) |
| 48 | NT-proBNP al menos 0,03 más bajo que en el 4 | 0,437 frente a 0,472 | 0,005 |
| 48 | Remodelado al menos 0,03 menor que en el 4 | 0,199 frente a 0,235 | 0,007 |
| 51 | Sodio como en el sano (±0,01) | −0,003 | 0,007 |
| 42 | La contractilidad sube 0,1 menos que en el 41 | +0,151 frente a +0,268 | 0,017 |
| 52 | Frecuencia al menos 0,1 más baja que en el 42 | 0,441 frente a 0,562 | 0,021 |
| 50 | Presión de llenado al menos 0,05 más baja que en el 42 | 0,528 frente a 0,601 | 0,023 |
| 53 | Presión de llenado del sano a tope «=» | 0,130 | 0,020 |
| 45 | La sistólica sube menos de 0,1 | +0,075 | 0,025 |
| Aviso 2 | Caso 9 entrenado sin betabloqueante, sesión 0,35 (fuera de la matriz) | sistólica +0,11, gasto 0,02 | 0,01: no salta por poco |

**Topes con la sesión:** el caso 45 (el 3 con la sesión moderada) lleva la presión de llenado a 0,95 y lo declara. Con la sesión vigorosa, la presión de llenado llega al tope en la fibrilación sobre el ventrículo rígido (caso 9: 0,99) y casi en el caso 6 (0,94): no son casos de la tabla.

### Ajustes de la IC7b

| Relación | Campo | Antes | Después | Motivo |
| --- | --- | --- | --- | --- |
| 371 (daño ⊗ 370) | intensidad | 0,8 | 1 | La contractilidad del caso 42 subía solo 0,006 menos de lo pedido frente al sano; con 1, 0,017. Respaldo débil (X7) |
| 373 (sesión → precarga) | intensidad | 0,25 | 0,23 | Caso 53: la presión de llenado del sano a tope bajaba de 0,16 («↑», húmedo) a 0,13 («=») |
| 375 (sesión ⊗ 318) | intensidad | 1 | 1,9 | Caso 44: la edad sola subía 0,06 con la sesión; con 1,9, 0,11, sin que el caso 6 llegue al tope con la sesión vigorosa (0,94) |
| 383 (contractilidad → capacidad) | intensidad | 0,4 | 0,2 | X14: en el caso 4 el músculo aporta a la capacidad al menos tanto como la contractilidad (−0,09 frente a −0,08) |
| 386 (entrenamiento ⊘ 302) | máximo | 0,2 | 0,16 | X16 frente a la celda del caso 48 (arriba) |
| 387 (capacidad → músculo) | intensidad | 0,4 | 0,5 | X14, con la 383; bucle 382 × 387 = 0,3 |

Sin ajustar (pesos de partida de la v0.2): 370 (0,4), 372 (0,8), 374 (1), 376 (máx. 1), 377 (máx. 0,4), 378 (1), 379 (0,5), 380 (0,2), 381 (0,6), 382 (0,6), 384 (0,6), 385 (máx. 0,4), 388 (máx. 0,12, la mitad del 89) y la 109 del tema (0,2). Las reutilizadas de la fase 5, con su peso de la biblioteca.

### Lo que queda para la revisión (IC7b')

El remodelado del caso 48 (arriba); el caso 44 con margen 0,011; la 371 en 1 con respaldo débil; las tres cosas que la revisión pidió que Edu mirase (la 387, el aviso con la estenosis y la 109 neutra). Cotejo el 27 nov 2026: 354 de 354 (insuficiencia cardíaca, con las dos frases del texto completo de 35775383), 313 de 313 (natremia) y 156 de 156 (hipertensión).

Cerrado en la IC7d (abajo).

## IC7d: revisión de la calibración del ejercicio (27 nov 2026)

Aplicación de `docs/insuficiencia-cardiaca/revision-ic7b-fable.md` (L1–L11 y Z1–Z30), aprobada por Edu el 27 nov 2026 con las opciones principales. Un cambio de modelo (L2, la 378), uno de aviso (L5) y una comparación nueva (L8); el resto son celdas, tests, textos y documentación. L1, L3, L4, L6, L7 y L9 se quedan como estaban.

### Ajustes

| # | Qué | Antes | Después | Motivo |
| --- | --- | --- | --- | --- |
| 378 | Músculo ⊗ 94 (−), forma (L2) | el músculo cuenta en los dos sentidos | `soloNegativo: true` (peso 1, sin cambiar) | Con el músculo entrenado (0,58–0,66) la 378 dejaba la orden simpática de la sesión en el 34–42 %: el simpático del sano entrenado no subía con la sesión moderada (0,00 → 0,05) y la presión media del caso 50 bajaba («↓», −0,22). La fuente (31365304) dice que el entrenamiento baja el simpático del esfuerzo suave «but not moderate» y desensibiliza el reflejo exagerado; ninguna lo lleva por debajo de lo normal. Ahora solo el músculo por debajo de lo normal exagera la orden; el entrenado, como el sano. Sano entrenado: simpático 0,00 → 0,27 (sano: 0,27); caso 50: 0,10 → 0,31, presión media −0,10 |
| Caso 50 | Simpático frente al 42 (L2) | al menos 0,05 más bajo | al menos 0,03 más bajo | 0,305 frente a 0,356: margen 0,021 |
| Caso 50 | Presión de llenado frente al 42 (L2) | al menos 0,05 más baja | al menos 0,03 más baja | 0,554 frente a 0,601: margen 0,017 |
| Caso 42 | Músculo frente al sano (L8) | sin comparación | al menos 0,1 más bajo | El músculo del caso 4 es «↓» por 0,004 (−0,154) y ningún test lo vigilaba; los textos ya no nombran la flecha («por debajo de lo normal»). Margen 0,054 |
| Aviso 1 | `avisoSesionNoIndicada` (L5) | el tope, en el reposo del resultado | el tope, en el reposo con la rueda de entrenamiento en 0 (`reposoSinEntrenamiento`, una simulación más solo con la rueda por encima de 0) | En el caso 11 el sodio bajaba del tope al girar el entrenamiento (1,00 → 0,94 con media rueda; 0,83 con la rueda entera) y el aviso se apagaba con la misma rueda que lo provoca. «Descompensado» es cómo llega el paciente, antes del programa (X17, precisado). La estenosis mira el reposo del resultado, como antes |
| Caso 54 | `avisoSesion` (L5) | sin declarar | `'entrenamiento'` | Con L5, el aviso sale; la ficha y «Qué mirar» lo dicen (Z11, Z29) |

**Tests nuevos:** el sano entrenado tiene en la sesión moderada el simpático del sano (±0,02; L2); caso 11 con el entrenamiento en 0,5 y en 1 → «entrenamiento», con una sesión además → «tope», y el caso 4 entrenado sin aviso (L5); el músculo del caso 42 (L8, en `comparacionesEjercicio`).

**Lo que no cambia:** los casos 41–49 y 51–55 dan los mismos números (en ellos el músculo no está por encima de 0, o no hay sesión). Las cuatro instantáneas (hipertensión, natremia 1–36, insuficiencia cardíaca 1–15 y 16–40) pasan sin regenerar: la 378 solo modula la 94, que solo actúa «durante». Los números de las tablas de L2 salen como en la revisión (diferencias por debajo de 0,01).

### Márgenes estrechos (menos de 0,03), regenerados tras L2, L5 y L8 (L10)

| Caso | Qué | Valor | Margen |
| --- | --- | --- | --- |
| 48 | NT-proBNP al menos 0,03 más bajo que en el 4 | 0,437 frente a 0,472 | 0,005 |
| 48 | Remodelado al menos 0,03 menor que en el 4 | 0,199 frente a 0,235 | 0,007 |
| 51 | Sodio como en el sano (±0,01) | −0,003 | 0,007 |
| 44 | La presión de llenado sube más que en el 41 (0,1) | +0,111 frente a 0 | 0,011 |
| 42 | La contractilidad sube 0,1 menos que en el 41 | +0,151 frente a +0,268 | 0,017 |
| 50 | Presión de llenado al menos 0,03 más baja que en el 42 | 0,554 frente a 0,601 | 0,017 |
| 53 | Presión de llenado del sano a tope «=» | 0,130 | 0,020 |
| 52 | Frecuencia al menos 0,1 más baja que en el 42 | 0,441 frente a 0,562 | 0,021 |
| 50 | Simpático al menos 0,03 más bajo que en el 42 | 0,305 frente a 0,356 | 0,021 |
| 45 | La sistólica sube menos de 0,1 | +0,075 | 0,025 |
| 42 | Gasto al menos 0,1 más bajo que en el 41 | 0,569 frente a 0,699 | 0,030 |
| Aviso 2 | Caso 9 entrenado sin betabloqueante, sesión 0,35 (fuera de la matriz) | sistólica +0,12, gasto 0,03 | 0,02: no salta por poco (L6: si saltara, no sería un falso aviso grave) |

Sale de la tabla la presión de llenado del caso 50 a 0,05. **Matriz del aviso 2:** margen mínimo 0,065 (antes 0,042), en el caso 6 entrenado con betabloqueante y sesión 0,35 (sistólica +0,165, gasto 0,10).

### Límites que se documentan (L2, L3, L7 y L11)

- **La presión media del caso 50 baja algo en la sesión** (−0,05 en reposo → −0,10, sin cambiar de flecha), aun con L2. Sale de la 385, que recorta el 40 % de la vasoconstricción simpática también durante el esfuerzo. Es el mismo comportamiento que la 107 en la hipertensión; se deja.
- **La presión media en la sesión del descompensado baja** (caso 45: 0,10 → −0,09; a tope, −0,39) mientras la sistólica sube +0,07. «La sistólica no llega a bajar» es exacto; la media sí baja.
- **La capacidad del caso 3 entrenado llega a «=»** (−0,09): lo cubre el aviso «Programa no indicado».
- **La capacidad de la fibrilación rápida sola (caso 8) sale «=»** (−0,12): la capacidad no ve la frecuencia. Lo dice la ficha de la capacidad (Z18).
- **Con los cuatro pilares el músculo del caso 4 baja un poco** (−0,15 → −0,18): el betabloqueante sube el nodo del simpático (barorreflejo) y la 379 lo lee. Artefacto de 0,03; no se corrige.
- **Topes con la sesión vigorosa (L3):** además del caso 9 (0,99) y casi el 6 (0,94), llegan al tope de la presión de llenado los casos 5 (0,97) y 7 (0,97). No son casos de la tabla. La 375 se queda en 1,9.
- **La 109 en 0,2 es neutra en el sano (L7)** (sodio −0,003, gasto y presión de llenado 0,000), no del todo en los enfermos: en el caso 4 la presión de llenado baja 0,05 (0,47 → 0,41, misma flecha) y en el caso 11 baja el sodio (por eso L5).

### Cotejo

27 nov 2026, tras la IC7d: 383 de 383 (insuficiencia cardíaca, 216 artículos, con las dos frases nuevas de «En la consulta» del entrenamiento: 19351941, las 36 sesiones de HF-ACTION, y 27748473, los 174 pacientes entrenados), 313 de 313 (natremia) y 156 de 156 (hipertensión).
