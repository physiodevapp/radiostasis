# Calibración del tema de glucemia (fases G2 y G3)

28 nov 2026 · modelo v0.2 de `docs/glucemia/propuesta-modelo.md` (con las decisiones C1–C48 de `docs/glucemia/revision-g1-fable.md`) como datos en `src/fisiologia/glucosa.ts` y `src/temas/glucemia/` · 15 casos (19 filas), reglas R1–R15 y comparaciones como tests (`tests/glucemia.test.ts`) · ajustes en `src/temas/glucemia/calibracion.ts` · tema en construcción (`src/temas/en-construccion.ts`), sin vista ni fichas. **Pendiente de revisar con Fable 5.2 en una sesión aparte**, como la calibración de la IC.

## Resumen

- **Pasan todas las celdas menos una** (glucogenólisis del caso 13, que queda como `pendiente` con su motivo: no cabe con ninguna intensidad sin romper la R4) y **todas las reglas R1–R14 y las comparaciones** de C32, en el orden de C48. La R15 (la 436 y la 494 sobre el mismo par) tiene sus tests.
- **El paso de «minutos» a «días» de la tipo 1 queda resuelto** (C5): con el déficit en 0,8, 0,9 y 1 la glucemia y la producción hepática no bajan más de 0,1 de «minutos» a «días» ni más de 0,05 de «días» a estado estable. Margen muy estrecho en la producción hepática (0,003 con el déficit en 1): ver «Preguntas para Fable».
- **El tope del glucógeno del caso 4 ya no hace falta** sin C13: el glucógeno de la tipo 1 sin insulina en estado estable queda en −0,54 («↓↓», lejos del tope). Se quita su declaración; el del ayuno (caso 3) se mantiene: llega a −1,00 en estado estable y se queda en −0,90 en «días» (casi vacío, sin tope).
- **31 ajustes de intensidad** (tabla) y **dos cambios que no son intensidades**: la 401 con umbral 0,2 y la producción hepática con 0,3 de glucogenólisis y 0,7 de gluconeogénesis (el extremo que permite C5).
- **Convergencia:** los 15 casos convergen en las tres escalas con la amortiguación del tema (0,15) y en la banda de 0,1 y 0,2 (test, C17). Con 0,3 no converge la enfermedad renal sola en estado estable: no se usa. Máximo 914 iteraciones (caso 12).
- **Los otros tres temas no cambian:** sus cinco instantáneas pasan sin regenerar, `npm run fuentes` de los tres no cambia sus documentos y no se tocó ninguna relación que usen (lo de la glucemia va en `glucosa.ts`, en los `cambios` del tema y en sus ajustes). Ningún cambio de motor.
- **Cotejo:** `npm run cotejar -- glucemia`: 153 de 153 frases literales en PubMed (82 artículos).

## Cómo se calibró

1. **Datos (G2)** tal cual la v0.2: 54 relaciones nuevas en `src/fisiologia/glucosa.ts` y 6 reutilizadas (9, 41, 45 y las 203\*, 209\* y 211\* con asterisco). Partida: 21 celdas y comparaciones fuera, además de la monotonía (la insulina del caso 4 en −0,64, el ayuno con la glucosa en +0,09, la lipólisis y el bicarbonato de la tipo 1 pegados al ayuno, la poliuria del debut que no se veía, y la producción hepática de la tipo 1 que caía 0,39 de «minutos» a «días»).
2. **Reglas en el orden de C48**, como objetivos con margen de una búsqueda: estrategia evolutiva 1+1 en escala logarítmica con las celdas, las comparaciones, la monotonía (R4), la convergencia, los topes no declarados y el glucógeno del ayuno en «días» por encima de −0,93, con margen objetivo 0,03. Límites: relaciones nuevas entre ×0,25 y ×4 de la partida; la 403, la 426 y la 429 hasta 1,2 (C17); la 442 hasta 6; la 402 entre 0,9 y 1 (C6); la 496 entre 0,3 y 0,5 (C12); la producción hepática entre 0,4/0,6 y 0,3/0,7 (C5).
3. **Poda:** redondeo a centésimas y se revierte a la partida todo ajuste cuya ausencia no añade fallos ni quita margen apreciable (salieron la 403, la 404, la 406 por encima de 0, la 438, la 445 y la 449, entre otras).

Lo que decidió cada paso, por orden:

| Regla (C48) | Qué hizo falta |
| --- | --- |
| (1) R1: insulina del caso 4 ≤ −0,85 sin hundir el caso 5 | Con la 406 en 1 la insulina no puede bajar de −0,76 (tanh 1), haga lo que haga la célula β: hace falta la `intensidadNegativa` de C14 en la 406 y la 408. Pero con una recta (la 401 sin umbral) la tipo 1 por debajo de −0,85 y la insulina residual por encima de −0,45 no caben a la vez (la residual quedaba en −0,62): **umbral 0,2 en la 401**. Y con la 406 a 1,76 por debajo de 0 el lazo glucosa–insulina oscilaba (ayuno, estrés, enfermedad renal): **la 429 y la 427 bajan** (C17) |
| (2) R2: tipo 1 separada del ayuno | 439 (glucagón → cetogénesis) arriba, 440 (insulina → cetogénesis) abajo, 442 a 6 y 425 abajo: lipólisis +0,62 frente a +0,19, cetonas +0,60 frente a +0,19, bicarbonato −0,53 frente a 0 |
| (3) R3: tipo 1 por encima de la tipo 2, con poliuria | 433 arriba y 435 abajo; producción hepática 0,3/0,7; la 426 a 1,2 |
| (4) R4: monotonía | 415 y 416 abajo (el pico de glucogenólisis de «minutos», como decía C5), 418 y 420 abajo, 421 arriba |
| (5) R5: glucemia del ayuno ≤ 0 con la insulina «↓» | 495 y 492 abajo (las dos que proponía C7), 432 arriba |
| (6) R6: el sano por debajo del umbral | 431 a 1,1 y 405 abajo |
| (7) R7: cetonas del sano con estrés < las del ayuno | 411 arriba (la glucosa alta frena el glucagón del estrés) |
| (8) R8: convergencia y banda | Ver (1): la 429 y la 427 |

## Cambios que no son intensidades

| Qué | Antes | Ahora | Dónde | Motivo |
| --- | --- | --- | --- | --- |
| Umbral de la 401 (déficit → secreción) | — | 0,2 | `cambios` del tema (`src/temas/glucemia/index.ts`) | R1. Con una recta, la tipo 1 «sin insulina» de verdad (≤ −0,85) y la insulina residual (≥ −0,45 con la mitad de la célula β) no caben a la vez: o se hunde el caso 5 o no llega el 4. Con el umbral, la rueda quita la secreción basal pasado un quinto de la célula β; por debajo, el déficit quita solo la respuesta a la glucosa y a las incretinas (402). Consecuencia: en la tipo 2 (déficit 0,3) la secreción basal casi no baja (0,1 de rueda útil) y el defecto es sobre todo de respuesta, que es lo que dice 33398164 («a loss of the normal insulin secretion response to glucose»). **Para Fable** |
| Pesos de la producción hepática | 0,4 · glucogenólisis + 0,6 · gluconeogénesis | **0,3 y 0,7** | nodo `phg` de `src/fisiologia/glucosa.ts` (solo lo usa este tema) | C5 permite llegar a 0,3/0,7. Con 0,4/0,6 la poliuria del caso 4 en estado estable no se ve (diuresis +0,13), la glucemia del caso 13 queda en el borde de «↑↑» y la producción hepática de la tipo 1 baja 0,13 de «minutos» a «días» |
| Tope del glucógeno del caso 4 (estado estable) | Declarado | **Quitado** | `src/temas/glucemia/casos.ts` | El glucógeno queda en −0,54: no llega al tope sin C13. Si un cambio posterior lo lleva al tope, `topesNoDeclarados` lo detecta |
| 203\*: frase y PMID | La propuesta ponía 9398128 y 2509198 | Frase de 32984372, uno de los PMID de la 203 de la biblioteca | `src/temas/glucemia/frases.ts` | Una relación con asterisco conserva sus PMID (el tema no puede cambiarlos) y su frase tiene que ser de uno de ellos. Las frases de Spira 1997 y de Israel 1989 (cotejadas) van al caso 4, donde respaldan la poliuria del debut |
| 203\*: umbral y escala | 0,25 y «días» (en la natremia) | Sin umbral y en «minutos» | `cambios` del tema | Como dice la propuesta: la glucosuria ya lleva el umbral del riñón |

## Celdas que no caben (`pendientes`)

| Caso | Celda | Esperado | Modelo | Por qué no cabe |
| --- | --- | --- | --- | --- |
| 13 · estable | Glucogenólisis | ↑ | +0,05 | En estado estable lo que sale del glucógeno es lo que entra: la glucogenólisis queda en (420 / 421) × insulina, sea cual sea el glucagón o el cortisol. Con la insulina del caso (+0,44), «↑» pide una razón de 0,3 o más (hoy 0,12; de partida, 0,6). Con esa razón, la tipo 1 sin insulina pierde glucogenólisis de «días» a estado estable y la producción hepática baja más de 0,05 (R4). Es el mismo argumento de estructura de C5. Opciones para Fable: dejar la celda en «= o ↑», o un supuesto que haga que el cortisol empuje la glucogenólisis |

## Márgenes estrechos (menos de 0,03 de la frontera)

| Regla o celda | Valor | Esperado | Margen |
| --- | --- | --- | --- |
| R4: producción hepática de la tipo 1 (déficit 1), de «minutos» a «días» | 0,613 → 0,516 | no baja más de 0,1 | 0,003 |
| R13: glucemia del caso 14 frente a la del 7 | 0,349 / 0,354 | ≤ | 0,006 |
| R5: glucemia del ayuno en «días» | −0,012 | ≤ 0 | 0,012 |
| R4: producción hepática de la tipo 1, de «días» a estado estable | 0,516 → 0,479 | no baja más de 0,05 | 0,013 |
| Caso 13, glucemia | +0,513 | ↑↑ | 0,013 |
| R9: cetonas del caso 5 fuera de la franja | +0,106 | < 0,12 | 0,014 |
| R10: HbA1c del caso 6 frente a la del 7 | 0,275 / 0,340 | < − 0,05 | 0,015 |
| R5: glucemia del ayuno en estado estable | −0,018 | ≤ 0 | 0,018 |
| Caso 13, potasio | −0,131 | = | 0,019 |
| Caso 3 · estable, insulina | −0,170 | ↓ | 0,020 |
| R4: producción hepática (déficit 0,8), de «días» a estado estable | 0,427 → 0,399 | no baja más de 0,05 | 0,021 |
| Caso 14, glucógeno | −0,174 | ↓ | 0,024 |
| Caso 4 · estable, diuresis | +0,176 | ↑ | 0,026 |
| Caso 5, potasio | +0,124 | = | 0,026 |
| R4: glucemia de la tipo 1, de «días» a estado estable | 0,641 → 0,618 | no baja más de 0,05 | 0,027 |
| R2: bicarbonato del caso 4 en «días» | −0,527 | ≤ −0,5 | 0,027 |
| Caso 3 · días, gluconeogénesis | +0,178 | ↑ | 0,028 |
| Caso 3 · estable, péptido C | −0,179 | ↓ | 0,029 |
| R6: glucemia del caso 2 | +0,270 | ≤ +0,3 | 0,030 |

**Mapa glucosa–cetonas:** el caso 9 en «días» tiene las cetonas en +0,13, dentro de la franja («cerca de la cetosis»), aunque fuera de la zona; la tabla no pide más (R7). El caso 5 queda fuera de la franja (+0,11, R9).

## Valores de los casos que más enseñan

| Caso | Glucemia | Insulina | Péptido C | Glucagón | Glucógeno | Lipólisis | Cetonas | Bicarbonato | HbA1c | Diuresis |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2. Comida · minutos | +0,27 | +0,53 | +0,53 | −0,45 | 0 | −0,31 | 0 | 0 | 0 | 0 |
| 3. Ayuno · días | −0,01 | −0,16 | −0,17 | +0,05 | −0,90 | +0,19 | +0,19 | 0 | 0 | 0 |
| 3. Ayuno · estable | −0,02 | −0,17 | −0,18 | +0,05 | −1,00 | +0,19 | +0,20 | 0 | −0,02 | 0 |
| 4. Tipo 1 · días | +0,64 | −0,88 | −0,90 | +0,26 | −0,40 | +0,62 | +0,60 | −0,53 | 0 | +0,19 |
| 4. Tipo 1 · estable | +0,62 | −0,88 | −0,90 | +0,26 | −0,54 | +0,62 | +0,60 | −0,53 | +0,55 | +0,18 |
| 5. Insulina residual | +0,29 | −0,42 | −0,44 | −0,05 | −0,23 | +0,14 | +0,11 | 0 | +0,28 | 0 |
| 6. Resistencia | +0,28 | +0,27 | +0,27 | −0,14 | −0,12 | 0 | −0,21 | 0 | +0,28 | 0 |
| 7. Tipo 2 | +0,35 | +0,12 | +0,12 | −0,08 | −0,18 | 0 | −0,11 | 0 | +0,34 | 0 |
| 8. Tipo 2 tras comer | +0,75 | +0,54 | +0,54 | −0,42 | 0 | 0 | 0 | 0 | 0 | +0,27 |
| 9. Estrés · minutos | +0,25 | −0,14 | −0,15 | +0,01 | 0 | +0,43 | 0 | 0 | 0 | 0 |
| 9. Estrés · días | +0,34 | +0,01 | +0,01 | −0,11 | −0,16 | +0,42 | +0,13 | 0 | 0 | 0 |
| 10. Estrés en la tipo 2 · días | +0,63 | +0,07 | +0,07 | −0,03 | −0,32 | +0,43 | +0,20 | 0 | 0 | +0,18 |
| 11. Tipo 1 con infección · días | +0,73 | −0,80 | −0,82 | +0,28 | −0,50 | +0,79 | +0,63 | −0,66 | 0 | +0,25 |
| 12. Corticoides | +0,20 | +0,20 | +0,20 | −0,26 | +0,20 | −0,12 | −0,38 | 0 | +0,20 | 0 |
| 13. Corticoides con resistencia | +0,51 | +0,44 | +0,44 | −0,38 | +0,02 | 0 | −0,45 | 0 | +0,47 | +0,09 |
| 14. Tipo 2 con enfermedad renal | +0,35 | +0,15 | +0,37 | −0,07 | −0,17 | 0 | −0,12 | 0 | +0,34 | 0 |
| 15. Enfermedad renal sola | −0,01 | +0,02 | +0,25 | +0,01 | +0,01 | −0,01 | 0 | 0 | −0,01 | 0 |

Monotonía de la tipo 1 (glucemia · producción hepática, minutos → días → estable): déficit 1, +0,70 → +0,64 → +0,62 · +0,61 → +0,52 → +0,48; déficit 0,8, +0,62 → +0,57 → +0,55 · +0,50 → +0,43 → +0,40.

## Lo que queda para la G6 y la G7

- **La 406 con `intensidadNegativa` 1,76 y la 429 en 0,45.** La insulina inyectada de la G6 entra en el nodo «Insulina»: con la 429 floja, la hipoglucemia por insulina saldrá más suave de lo esperable por la captación; habrá que mirar la glucemia de la tipo 1 tratada con la ganancia del lazo (C17) antes de subirla.
- **El umbral 0,2 de la 401:** la sulfonilurea (G6) empuja la secreción aunque la glucosa baje; con el umbral, la tipo 2 conserva casi toda la secreción basal, que es sobre lo que actúa.
- **La 416 en 0,25:** el glucagón de rescate de la G6 saca glucosa del glucógeno por la 416 (y la 419 lo frena con el depósito vacío). Con 0,25 su efecto en «Horas» será pequeño: la G6 necesitará su propia relación o subir la 416 con los tests de monotonía delante.
- **La 435 en 0,15:** la válvula del riñón pesa poco; el iSGLT2 de la G6 actúa sobre la glucosuria (433) y su efecto sobre la glucemia pasará por esta relación.
- **La 440 en 0,2 y la 439 en 1,17:** la cetoacidosis euglucémica del iSGLT2 (G6) sale por el glucagón que sube; el modelo ya la favorece.
- **El lactato** no llega al umbral de la 443 en ningún caso (R14, máximo +0,22): la metformina (G6) y el esfuerzo (G7) serán los primeros en usarla.
- **La sesión de ejercicio (G7):** la 427 en 0,64 y la 429 en 0,45 son el camino de la captación por contracción; la relación nueva de la contracción tendrá que pesar contando con eso.

## Preguntas para Fable 5.2 (revisión de la calibración)

1. **El umbral 0,2 de la 401.** ¿Vale como lectura fisiológica (por debajo de un quinto de la célula β perdida, solo se pierde la respuesta) o se prefiere otra salida para R1, por ejemplo aceptar la insulina del caso 4 en −0,81?
2. **La glucogenólisis del caso 13** (pendiente): ¿«= o ↑» o un supuesto nuevo?
3. **El paso de «minutos» a «días» de la tipo 1** se resuelve, pero con 0,003 de margen en la producción hepática y a costa de la 415 en 0,34, la 416 en 0,25 y la 420 en 0,45. ¿Se acepta, o se prefiere aceptar el límite (C5) y devolver esas relaciones hacia la partida?
4. **Los pesos del lazo glucosa–insulina** (427 en 0,64, 429 en 0,45; la 406 en 1,76 por debajo de 0): ¿hay que bajar la amortiguación del tema en vez de la 429?
5. **La 442 en 6:** el bicarbonato de la cetoacidosis cae casi como un interruptor en cuanto las cetonas pasan de 0,5.

## Tabla de ajustes

`antes` es la intensidad de partida de la v0.2 (en la biblioteca común o en los `cambios` del tema); con «—» en `intensidadNegativa`, la relación usaba su intensidad única. El motivo completo está en `src/temas/glucemia/calibracion.ts`.

| Relación | Campo | Antes | Después | Motivo |
| --- | --- | --- | --- | --- |
| 401 · Déficit → Secreción de insulina | intensidad | 1 | 1,37 | R1: con el umbral 0,2, la tipo 1 sin insulina deja la secreción en −0,78 y la insulina y el péptido C por debajo de −0,85; la residual, en −0,42 |
| 406 · Secreción → Insulina | por debajo de 0 | — (1) | 1,76 | R1 (C14): con 1 la insulina no baja de −0,76. Por encima de 0, sin cambios |
| 408 · Secreción → Péptido C | por debajo de 0 | — (1) | 1,86 | R1: péptido C de la tipo 1 ≤ −0,85 y el del ayuno en «↓» |
| 436 · Insulina → Lipólisis (tramo de abajo) | intensidad | 1,5 | 1,25 | R2 y R9: con la insulina de la tipo 1 más baja, basta para la lipólisis «↑↑» y deja al caso 5 fuera de la franja |
| 439 · Glucagón → Cetogénesis | intensidad | 0,6 | 1,17 | R2: el glucagón abre la cetogénesis; cetonas de la tipo 1 +0,60 y bicarbonato −0,53 |
| 440 · Insulina → Cetogénesis | intensidad | 0,6 | 0,2 | R9: la insulina residual hacía cetosis por la vía directa; el freno es sobre todo la lipólisis (matiz de 8896990) |
| 442 · Cetonas → Bicarbonato | intensidad | 3 | 6 | R2: bicarbonato de la tipo 1 ≤ −0,5 con el umbral 0,5. Tope de búsqueda |
| 425 · Ayuno → Lipólisis | intensidad | 0,4 | 0,19 | R2: con 0,4 la lipólisis del ayuno quedaba a 0,24 de la de la tipo 1 |
| 433 · Glucemia → Glucosuria | intensidad | 1 | 1,4 | R3: la poliuria del debut se ve (glucosuria y diuresis «↑») |
| 435 · Glucosuria → Glucemia | intensidad | 0,6 | 0,15 | R3: con 0,6 la orina devolvía la glucemia hacia el umbral y se llevaba la poliuria |
| 415 · Insulina → Glucogenólisis | intensidad | 1 | 0,34 | R4 (C5): el pico de glucogenólisis de «minutos» sin insulina; el glucógeno de la resistencia y la tipo 2 no se vacía |
| 416 · Glucagón → Glucogenólisis | intensidad | 1 | 0,25 | R4, como la 415. Tope de búsqueda |
| 418 · Glucógeno → Glucogenólisis | intensidad | 1,2 | 0,8 | R4 y glucógeno de los casos 4, 7 y 14 |
| 420 · Insulina → Glucógeno | intensidad | 1,8 | 0,45 | R4: en estado estable la glucogenólisis es (420/421) × insulina. Tope de búsqueda |
| 421 · Glucogenólisis → Glucógeno | intensidad | 3 | 3,74 | C8 y R4: el ayuno vacía el depósito en «días» (−0,90) sin tope |
| 432 · Ayuno → Glucógeno | intensidad | 1,8 | 3,14 | C8 y R5: el depósito del ayuno se vacía y la gluconeogénesis toma el relevo |
| 495 · Ayuno → Secreción de insulina | intensidad | 0,25 | 0,08 | R5: con 0,25 la glucosa del ayuno subía (+0,07); ahora −0,01 con la insulina «↓» (−0,17) |
| 492 · Lipólisis → Gluconeogénesis | intensidad | 0,4 | 0,14 | R5 (C7) |
| 431 · Comida → Glucemia | intensidad | 1,6 | 1,1 | R6: glucemia del sano tras comer +0,27 (con 1,6, +0,53) |
| 405 · Adrenalina → Secreción de insulina | intensidad | 0,6 | 0,44 | R6: glucemia del caso 9 en «días» +0,34 (con 0,6, +0,40) |
| 426 · Producción hepática → Glucemia | intensidad | 1 | 1,2 | Glucosa en ayunas por el hígado (casos 7 y 13) y poliuria del caso 4. Máximo de C17 |
| 410 · Resistencia ⊘ 415, 422, 427 | máximo | 0,5 | 0,57 | Diabetes esteroidea «↑↑» (caso 13) sin descompensar la resistencia sola |
| 427 · Insulina → Captación muscular | intensidad | 1 | 0,64 | Captación de la tipo 1 «↓» y ganancia del lazo (C17) |
| 429 · Captación muscular → Glucemia | intensidad | 1 | 0,45 | Lazo glucosa–insulina (C17): con la 406 a 1,76 oscilaba. Converge en la banda |
| 428 · Glucemia → Captación muscular | intensidad | 0,3 | 0,18 | Ajuste de márgenes (casos 13 y 5) |
| 422 · Insulina → Gluconeogénesis | intensidad | 0,6 | 0,71 | Casos 5 (R9) y 13 |
| 423 · Glucagón → Gluconeogénesis | intensidad | 1 | 0,84 | Ajuste de márgenes (caso 13 y ayuno) |
| 402 · Déficit ⊗ 403, 404, 405, 411 | intensidad | 1 | 0,94 | C6 y R9: queda un 6 % de respuesta. Ajuste de márgenes |
| 411 · Glucemia → Glucagón | intensidad | 0,6 | 0,97 | R7 y R9: la glucosa alta frena el glucagón del estrés y de la insulina residual |
| 412 · Secreción → Glucagón | intensidad | 0,6 | 0,38 | R9 y R4 |
| 407 · TFG → Insulina | intensidad | 0,3 | 0,08 | Caso 14 (glucógeno «↓») y R13 |
