# Glucemia, diabetes y ejercicio — Revisión de Fable 5.2 de las fases G2 y G3 (modelo como datos y calibración)

**Aprobada por Edu con las opciones principales (28 nov 2026); aplicada en la G3c** (`docs/glucemia/calibracion.md`, sección «G3c»; la instantánea de la glucemia, regenerada una vez). Lo que aquí se llama «fase G3b» es esa aplicación.

28 nov 2026 · revisión fisiológica y docente de `docs/glucemia/calibracion.md` y del modelo calibrado (`src/fisiologia/glucosa.ts` y `src/temas/glucemia/`, commit `35eff08`). Mismo formato que `docs/insuficiencia-cardiaca/revision-ic3-fable.md`. No se ha tocado código, datos ni tests: este documento es lo único que cambia. He leído, sin tocarla, la propuesta de tratamientos que otra sesión escribe a la vez (`docs/glucemia/propuesta-g6.md`, v0.1): sus hallazgos F2, F4, F6, F7 y F9 y sus preguntas P4, P9, P11 y P13 dependen de esta revisión y aquí se contestan.

Las decisiones van numeradas **G1–G26** (ojo: G1–G8 son también las fases del plan; aquí las fases se nombran siempre «fase G6», «fase G7»…). **[MODELO]** marca todo lo que es modelo fisiológico (relación, umbral, peso, flecha esperada, regla de test), se cambie o se mantenga; **[TEXTO]**, redacción, fuentes y vista.

## Resumen

- **La calibración está bien hecha y bien contada.** La he reproducido entera: las mismas celdas, la misma pendiente y los mismos márgenes. Ningún signo cambia. De los 31 ajustes, 24 se quedan como están o con retoques de centésimas y 7 cambian (439, 442, 416, 429, 407, 435 y 425).
- **El umbral 0,2 de la 401 es buena fisiología** (G1), no un apaño: es la reserva de la célula β. En personas, la tolerancia a la glucosa se altera con un 21 % de célula β perdida y la diabetes aparece hacia el 65 % (PMID 22286529); tras quitar medio páncreas, la glucosa en ayunas sigue normal (PMID 2179721). Se mantiene, con esas dos fuentes.
- **La calibración deja ver cuatro fallos de estructura que los 15 casos no ven** (apartado 2). Salen con las curvas de una rueda y con ruedas de ensayo de la fase G6 y la fase G7; la propuesta de la fase G6 ha encontrado por su lado consecuencias de dos de ellos (F2 y F6, del primero; F7, del tercero):
  1. **La tipo 1 bien tratada queda en la zona de cetosis** (G6). Con la glucosa normal (−0,01) y la insulina algo alta (+0,24), cetonas **+0,21**. La causa es la 439 en 1,17: el glucagón, que en la tipo 1 queda sin freno (+0,30), abre él solo la cetogénesis. En personas no es así: el glucagón alto solo sube las cetonas **si falta insulina** (PMID 6134753, 7042239). Es lo que C10 quería evitar en la fase G1.
  2. **El bicarbonato es un interruptor** (G7). Con el déficit en 0,8 (insulina −0,78, cetonas +0,48) el bicarbonato vale **0,00**; con 1, −0,53. Toda la acidosis ocurre en la última quinta parte de la rueda.
  3. **El glucagón casi no saca glucosa del glucógeno** (G9): la 416 quedó en 0,25 y la 423 (gluconeogénesis) en 0,84. En personas es al revés: la subida rápida de la producción hepática con el glucagón es **toda glucogenólisis** y se apaga con el tiempo (PMID 21824265). Con la 416 así se pierde la lección del depósito vacío (419) y el glucagón de rescate.
  4. **Tras comer, el hígado baja la glucosa cuatro veces más que el músculo** (G10): −0,66 frente a −0,17, con la 429 en 0,45. La frase de la propia 429 dice lo contrario. Y con ese peso la sesión de ejercicio de la fase G7 no alcanza la hipoglucemia (−0,10 en el ensayo).
- **Cambios que propongo** (lo que es fisiología nueva, con frase literal cotejada: apartado 7): un modulador nuevo, **499 · Insulina ⊗ 439** (el glucagón solo abre la cetogénesis cuando falta insulina), con la 439 en dos tramos; la **442 con umbral 0,35 y peso 2,5–2,7** (acidosis graduada); **cetonas de 0 a 1** (no bajan de lo normal, como la glucosuria); la **416 a 0,8 o más** y la regla de monotonía de la producción hepática de «minutos» a «días» en 0,2; la **429 a 0,7**; la **407 a su partida (0,3)**; la **203\* a 1 y la 435 a 0,3** (la poliuria se ve y la válvula del riñón vuelve a contar).
- **Las preguntas de `calibracion.md`:** (1) el umbral de la 401, sí; (2) la glucogenólisis del caso 13, «= o ↑» (G17); (3) el margen de 0,003 de R4 no se acepta ni se resuelve bajando más relaciones: **sobraba la mitad de la regla** (G9); (4) la amortiguación no se toca (G5): es numérica en «minutos» y en estado estable, pero **en «días» mueve el glucógeno hasta 0,04**; (5) la 442 en 6 no (G7).
- **El tope del caso 4 se puede quitar** (G3) y con él **se retira el supuesto C13**: ya no hace falta.
- **La desviación de la 203\*** (frase de 32984372; Spira e Israel en el caso 4) es correcta (G4).
- **Lo he comprobado junto.** Con todas las opciones principales en un prototipo y una calibración corta (tres semillas), **pasan todas las celdas, sin pendientes**, todas las reglas R1–R15 y las nuevas (R16–R20), con el margen mínimo en 0,015 (hoy 0,003); converge con amortiguación 0,1, 0,15 y 0,2 en los casos y en 900 simulaciones con ruedas al azar. Los pesos, en el apartado 10.
- **La base deja hacer la fase G6 y la fase G7** (apartado 8), con lo de arriba. Sin ello, la fase G6 tiene que tapar con relaciones propias tres cosas que son de la base (cetonas de la tipo 1 tratada, enfermedad renal e insulina, válvula del riñón). Lo que sigue sin salir solo: la hiperglucemia del ejercicio con poca insulina (C41) y la cetoacidosis euglucémica en la tipo 1.
- **Vista (fase G5):** nombres de las zonas decididos (G23), la cetoacidosis del mapa atada al umbral de la 442 (G24) y seis fórmulas del dibujo que hay que retocar con los valores calibrados (G25).
- **Los otros tres temas no cambian** con nada de lo que se propone (apartado 6). **La instantánea de la glucemia sí** (`tests/instantaneas/glucemia.json`): hay que regenerarla una vez, al acabar la fase G3b.

Tipos: **error** (contradice la fisiología estándar, o el modelo enseña lo contrario de lo que debe), **mejora** (correcto pero impreciso o frágil), **estilo** (redacción).

## Cómo lo he comprobado

Motor real (`src/motor/motor.ts`) y modelo real, importados desde scripts desechables fuera del repositorio (`/tmp/claude-0/g3/`). Cinco tipos de prueba:

1. **Reproducir**: los 15 casos (19 filas), las 37 comparaciones, la monotonía, el mapa y los topes. Coinciden con `calibracion.md`: una celda pendiente y los mismos márgenes (0,003 en R4; 0,006 en R13; 0,012 en R5).
2. **Curvas de una rueda**: cada causa en 0,25, 0,5, 0,75 y 1 en las tres escalas, y el déficit de insulina de 0 a 1 en pasos de 0,05.
3. **Dos ruedas a la vez** (15 parejas que no están en los casos) y **1200 simulaciones con ruedas al azar** para la convergencia (ninguna sin converger con amortiguación 0,1, 0,15 y 0,2).
4. **Alternativas**: cada ajuste discutido, devuelto a su partida o cambiado, con todos los tests encima.
5. **Ruedas de ensayo de la fase G6 y la fase G7**, mías y simples, como en la revisión de la fase G1: insulina inyectada (→ Insulina, +2), sesión (→ Adrenalina, +0,6; → Captación muscular, +1), iSGLT2 (→ Glucosuria, +0,6), sulfonilurea (→ Secreción, +0,6), metformina (→ Gluconeogénesis, −0,5) y glucagón exógeno (→ Glucagón, +1,5). «Tipo 1 tratada» es el déficit en 1 con la dosis de insulina que deja la glucemia más cerca de 0.

«Hoy»: el modelo calibrado. «Prototipo»: el modelo con todas las opciones principales y los pesos del apartado 10.

## 1. Lo que no son intensidades

| # | Tipo | Dónde | Problema y fisiología | Opción principal | Alternativa |
| --- | --- | --- | --- | --- | --- |
| G1 | mejora | **[MODELO]** 401 · umbral 0,2 (déficit → secreción) | **Es correcto y se puede defender con datos.** La célula β tiene reserva: en 82 pacientes operados del páncreas, la secreción de insulina solo bajó en el tercio con menos célula β, la tolerancia a la glucosa se alteró con un 21 % de déficit y la diabetes apareció con un 64 % (22286529); un año después de quitar medio páncreas a donantes sanos, la glucosa en ayunas seguía por debajo de 7,8 mmol/L y la media de 24 horas, normal (2179721). El modelo, con el déficit en 0,5, ya da glucemia +0,29 y HbA1c +0,28: es más severo que eso, no menos. Sin el umbral no cabe R1 (con una recta, la insulina residual queda en −0,49 o −0,63). **No está en el filo por arriba** (0,25 pasa todo; 0,3 falla 4 celdas y R10) **y sí por abajo** (0,15 falla R1 por 0,002). Dos consecuencias que el documento no dice: (a) **de 0 a 0,2 la rueda no mueve nada en ayunas** (todo 0,00 en «días» y en estado estable); solo se nota tras comer (glucemia de la comida +0,27 → +0,29 → +0,31 con el déficit en 0, 0,1 y 0,2), que es justo lo que dice la fuente («Post-challenge glucose excursions are much more closely related to pancreatic beta cell area than to fasting glycaemia»); (b) en el dibujo de la fase G4 las células β vivas son 8 × (1 − déficit): con 0,2 faltan dos y no ha cambiado nada más | **Mantener el umbral 0,2.** Añadir 22286529 y 2179721 a la 401, con sus frases. Explicación de la 401: «La célula β tiene reserva: perder hasta un quinto no baja la insulina en ayunas, solo la respuesta a la comida». Ficha de la rueda (fase G5): «Por debajo de 0,2 solo se nota después de comer: gira también la comida». En `calibracion.md`, cambiar «decisión de calibración» por «reserva de la célula β (22286529)» | Umbral 0,25 con la 401 en 1,46: pasa todo, aleja R1 (insulina del caso 5 en −0,37) y deja R10 en 0,003. O sin umbral, con la 401 en 1: la insulina del caso 5 queda en −0,49 (R1 falla por 0,04), el caso 5 entra en la zona de cetosis y el bicarbonato del caso 4 se queda en −0,49 |
| G2 | mejora | **[MODELO]** Nodo `phg` · 0,3 · glucogenólisis + 0,7 · gluconeogénesis | Es el extremo que permitía C5 y es defendible para «días» y estado estable (64 % de gluconeogénesis en las primeras 22 h de ayuno y 82–96 % después: 1948033). Tiene un coste que aparece en «minutos» y en la fase G6: lo que sale del glucógeno pesa menos de un tercio, así que el glucagón de rescate tiene techo (F7 de `propuesta-g6.md`: sube la glucosa 0,18) y el pico de glucogenólisis de la tipo 1 en «minutos» se ve poco. Con G9 y G12, lo que obligó a ir a 0,3 y 0,7 (la poliuria del caso 4 y la monotonía de la producción hepática) ya no aprieta: he probado 0,4 y 0,6 con el resto de opciones principales y **también pasa todo** (dos semillas, margen mínimo 0,010, con la 426 en 1,0) | **Mantener 0,3 y 0,7** en la fase G3b: es lo calibrado y lo comprobado más a fondo. Corregir los textos que aún dicen 0,4 y 0,6 (`vista-g4.md`, decisión 7; `cambios-contenido.md`, apartado de la fase G1) | **Volver a 0,4 y 0,6** (la partida de C5: 40 % y 60 % tras la noche). Sube el techo del rescate de 0,3 a 0,4. Si la revisión de la fase G6 decide que el rescate tiene que sacar de la hipoglucemia (P8), es por aquí, y antes de regenerar la instantánea |
| G3 | mejora | **[MODELO]** Caso 4 en estado estable · tope declarado del glucógeno, quitado · supuesto C13 | **De acuerdo.** El glucógeno queda en −0,54 (prototipo: −0,57), lejos de 0,95, y un test lo vigila. Es además mejor fisiología que el tope: en la tipo 1 mal controlada el hígado guarda un 30 % de lo normal (11237214), no nada. El supuesto **C13** (la 419 sobre la 415) se propuso solo para quitar este tope: **ya no hace falta y se retira**; Edu no tiene que validarlo. He comprobado lo que C13 quería evitar: con el ayuno encima de la tipo 1, el depósito se vacía (−1,00) y la glucogenólisis sale negativa (−0,46), porque la 418 pesa más que la 415. Queda una cosa para la vista: **fuera de los casos, el glucógeno llega al tope a menudo** (56 de 400 combinaciones al azar en estado estable; la tipo 2 con ayuno, ya en «días») y el aviso dirá «Tope de la escala del simulador: indica un valor muy alterado, pero no cuánto». Para el glucógeno no es verdad: −1 es **vacío**, un suelo físico | Tope quitado, como está. Retirar C13 de «Supuestos pendientes» (propuesta, `cambios-contenido.md` y CLAUDE.md). Texto propio del aviso para el glucógeno (fase G5): **«Glucógeno vacío: el hígado ya no tiene reserva; la glucosa sale de la gluconeogénesis»**, en vez del texto genérico de tope | Mantener C13 como candidata por si la fase G6 vuelve a llevar el caso 4 al tope. No hace falta: el test lo diría |
| G4 | estilo | **[TEXTO]** 203\* · frase de 32984372; Spira 1997 e Israel 1989, en las fuentes del caso 4 | **Correcta.** Una relación con asterisco conserva sus PMID; la frase elegida («loss of water in excess of sodium plus potassium through osmotic diuresis») dice lo que la relación hace. Las dos frases de Spira (la poliuria cede al acercarse la glucosa al umbral) son de clínica y donde mejor están es en el caso 4, que es donde se ve la poliuria. La 211\* usa la misma frase de 32984372: también vale (habla de la hipertonicidad) | Dejarlo así. En la ficha de la 203\* (fase G5), remitir al caso 4 | Añadir 9398128 a la 203 de la biblioteca común: cambiaría `docs/natremia/fuentes.md` sin ganar nada |
| G5 | mejora | **[MODELO]** Amortiguación 0,15 y lazo glucosa–insulina (pregunta 4) | **No hay que bajar la amortiguación.** Tres datos. (a) Es un parámetro numérico solo a medias: entre 0,1 y 0,2 el resultado no cambia en «minutos» ni en estado estable (diferencia máxima 0,00003 en 400 combinaciones), pero **en «días» sí**: el glucógeno cambia hasta 0,04, porque el acumulador se integra mientras el resto se asienta. Bajarla obligaría a recalibrar «días». (b) Con 0,15 el modelo converge en todo lo probado (1200 simulaciones al azar; máximo 1461 iteraciones). Con 0,3 solo falla la enfermedad renal sola; la banda del test (0,1 y 0,2) es la adecuada. (c) El lazo es estrecho porque la fisiología lo es: la glucosa está muy regulada. La 427 y la 429 bajas no eran la única salida: con la 429 en 0,7 también converge (G10) | Amortiguación 0,15 y banda 0,1–0,2, como están. Anotar en `calibracion.md` que «días» depende de la amortiguación (hasta 0,04 en el glucógeno): no se cambia sin recalibrar | Amortiguación 0,1: más iteraciones y «días» distinto, sin beneficio |

## 2. Estructura: lo que los 15 casos no ven

| # | Tipo | Dónde | Problema y fisiología | Opción principal | Alternativa |
| --- | --- | --- | --- | --- | --- |
| G6 | error | **[MODELO]** 439 en 1,17 y 440 en 0,2 · la tipo 1 tratada | **La tipo 1 bien tratada sale en «Cetosis con glucosa normal».** Hoy, con la rueda de ensayo: glucemia −0,01, insulina +0,24, lipólisis −0,14 y **cetonas +0,21**; con algo menos de dosis (glucemia +0,28), +0,33. Viene del glucagón: en la tipo 1 queda en +0,30 haga lo que haga la insulina inyectada (412, C6) y la 439 lo convierte en cetogénesis (+0,35) sin grasa que llegue y con insulina de sobra. Lo mismo, más suave, con cualquier fármaco que baje la glucosa sin subir la insulina (F6 de `propuesta-g6.md`: el sano con metformina, cetonas +0,16). La fisiología, medida en personas con las hormonas fijadas: con la insulina basal mantenida, el glucagón alto **no** sube la producción de cetonas; al quitar la insulina, sí («glucagon can further augment KB production when FFA concentrations are increased but only in the setting of insulin deficiency», 6134753); lo que más manda es la grasa que llega («FFA availability is a major determinant») y la insulina no actúa directamente en el hígado. El otro lado también está medido: sin glucagón, más ácidos grasos no dan más cetonas (7042239): el glucagón bajo sí cierra el hígado. La fase G6 lo resuelve con C40 desde la insulina inyectada (452 y 453), pero eso tapa el síntoma: el fallo es de la base | **Modulador nuevo 499 · Insulina ⊗ 439** (`modula`, signo −, `soloNegativo`, peso de partida 2,3): el glucagón alto solo abre la cetogénesis cuando falta insulina. Factor 1 + 2,3 × (lo que la insulina baja de lo normal). **Y la 439 en dos tramos**: 0,4 por encima de lo normal (`intensidad`) y la de hoy por debajo (`intensidadNegativa`, 1,2–1,5). Con la insulina de la tipo 1 sin tratar (−0,89), 0,4 × 3 = 1,2: el caso 4 no cambia. Prototipo: tipo 1 tratada, **cetonas 0,00**; con 0,2 menos de dosis (glucemia +0,31), +0,19; sano con la metformina de ensayo, +0,12 (hoy +0,22; con el peso de la propuesta de la fase G6, +0,06 frente a +0,14). Fuentes: 6134753 y 7042239 (nuevas). Regla nueva **R16** con test (G26). Texto: «El glucagón abre la cetogénesis solo si falta insulina; si el glucagón baja, el hígado se cierra». La 499 es el último número de la reserva (la 497 y la 498 son de la comida de «Horas», fase G6) | Sin relación nueva: bajar la 439 a 0,5 o menos y subir la 438. No cabe con R7: el sano con estrés (lipólisis +0,42) haría más cetonas que el ayuno. O dejarlo a la fase G6 (C40 desde la insulina inyectada): arregla la tipo 1 tratada y no la metformina ni el iSGLT2 del sano |
| G7 | mejora | **[MODELO]** 442 · umbral 0,5 e intensidad 6 (pregunta 5) | **Es un interruptor.** Bicarbonato en estado estable con el déficit en 0,7 · 0,8 · 0,85 · 0,9 · 1: **0,00 · 0,00 · −0,13 · −0,31 · −0,53**. Una tipo 1 con el 80 % de déficit, la insulina en «↓↓» y las cetonas en +0,48 no tiene acidosis ninguna, y con el 100 %, grave. El umbral se puso en 0,5 cuando el ayuno daba cetonas +0,40 (C14); hoy da +0,19 y sobra sitio. En personas la relación tiene umbral y después es gradual: un bicarbonato de 18 mEq/L corresponde a un β-hidroxibutirato de 3,0 mmol/L en niños y 3,8 en adultos (18184896) | **Umbral 0,35 e intensidad 2,5–2,7.** Prototipo (2,7): **0,00 · −0,15 · −0,38 · −0,51 · −0,59** con el déficit en 0,6 · 0,7 · 0,8 · 0,9 · 1; caso 4, −0,59; caso 11, −0,64; ayuno, 0,00 (cetonas +0,25); ayuno con estrés, 0,00 (+0,35, en el borde); caso 10, 0,00. Regla nueva **R17** (G26). Añadir 18184896 a la 442. Para la fase G8: cetonas 0,35 ≈ 3 mmol/L | Umbral 0,3 e intensidad 2: aún más suave y pasa todo hoy, pero el ayuno con estrés ya baja el bicarbonato (−0,10 con las cetonas del prototipo). O umbral 0,4 e intensidad 3: sin acidosis hasta el déficit en 0,8 |
| G8 | mejora | **[MODELO]** Nodo `cetonas` · rango de −1 a 1 | Las cetonas salen **por debajo de lo normal** en cinco casos: −0,21 (caso 6), −0,11 (7), −0,38 (12), **−0,45** (13) y −0,12 (14). En la analítica eso no existe: lo normal ya es casi cero. En el mapa, el caso 13 cae fuera del plano por abajo, y el caso 7 y el 14 quedan a 0,03–0,04 de «↓» sin que signifique nada. La lección («la insulina alta cierra el hígado») ya la da la cetogénesis, que es mecanismo y sí baja | **Rango de 0 a 1**, como la glucosuria («no baja de lo normal»). No cambia ningún otro valor (las cetonas solo van al bicarbonato, por encima de 0,35). Las cinco celdas pasan a 0,00 y sus flechas («=» o «= o ↓») ya lo aceptan; conviene dejarlas en «=» | Dejar el rango y que la vista recorte en 0. El panel de analítica seguiría diciendo «cetonas ↓» |
| G9 | error | **[MODELO]** 416 en 0,25 (y 415 en 0,34) · regla R4 de «minutos» a «días» (pregunta 3) | **El glucagón casi no abre el grifo del glucógeno.** La 416 (glucagón → glucogenólisis) quedó en 0,25, por debajo de «débil», y la 423 (→ gluconeogénesis) en 0,84. En personas, ante una subida de glucagón la producción hepática sube deprisa y «This increase in HGP is entirely attributable to an enhancement of glycogenolysis, with little to no acute effect on gluconeogenesis»; y ese pico «wanes with time» (21824265). Consecuencias hoy: con glucagón exógeno, la glucosa sube casi lo mismo con el depósito lleno (+0,41) que vacío tras el ayuno (+0,33): **la lección de la 419 se pierde**, y la fase G6 ha tenido que sacar el rescate del nodo «Glucagón». **La causa es mía**: R4 pide que la producción hepática no baje más de 0,1 de «minutos» a «días», y eso solo cabe aplastando el pico de «minutos» (415, 416) con 0,003 de margen. Pero ese pico es real (la misma fuente) y lo que el alumno no debe ver es que **la glucosa** de la tipo 1 mejore sola. Con la 416 en 1, la glucemia baja 0,08 de «minutos» a «días» (cabe) y la producción hepática, 0,14 (no cabe) | **Aflojar la mitad de R4 que sobraba**: de «minutos» a «días», la glucemia no baja más de 0,1 (como hoy) y la **producción hepática, no más de 0,2**; de «días» a estado estable, 0,05 las dos (como hoy). **Y la 416 a 0,8 o más** (regla con test, **R18**). Prototipo (416 en 0,8; 415 en 0,45): tipo 1, glucemia +0,73 → +0,65 → +0,64 y producción hepática +0,64 → +0,48 → +0,46; con glucagón exógeno, la glucogenólisis sube a +0,48 con el depósito lleno y **se queda en −0,74 con el depósito vacío**. Añadir 21824265 a la 416 y a la 419. Texto de «Escalas»: «en Minutos, sin insulina, el hígado vacía el glucógeno de golpe; en días ese grifo se agota y sigue la gluconeogénesis» | Dejar la 416 en 0,25 y que la fase G6 dé al rescate su relación propia (466 y 467), como propone. Vale para el rescate, pero no para el glucagón propio (la defensa del sano contra la hipoglucemia y el ejercicio de la fase G7 seguirían yendo por la gluconeogénesis) y deja R4 en 0,003 |
| G10 | mejora | **[MODELO]** 429 en 0,45 (y 427 en 0,64) | **El músculo pesa poco.** Aportes a la glucemia tras comer (caso 2): comida +1,10, hígado (426) **−0,66**, músculo (429) **−0,17**. La frase de la 429 dice: «The major cellular mechanism that diminishes blood glucose when carbohydrates are ingested is insulin-stimulated glucose transport into skeletal muscle» (17403369). En ayunas el reparto sí es correcto (tipo 2: hígado +0,25, músculo +0,12: la glucosa en ayunas viene del hígado). Segundo coste, para la fase G7: la captación satura en +1 y con 0,45 la sesión de ensayo baja la glucosa de la tipo 1 tratada solo de −0,02 a **−0,10**: la hipoglucemia del ejercicio con insulina, que en la fase G1 «salía sola», ya no llega al corte. Con la 429 en 0,7 no falla ninguna celda ni regla y converge en la banda; con 1, fallan 12 y no converge el caso 15 con 0,2 | **429 a 0,7** (mínimo, con test). Prototipo: tras comer, hígado −0,67 y músculo −0,25; tipo 1 tratada con la sesión de ensayo, +0,05 → **−0,17** (hipoglucemia); sano con la sesión, +0,02; tipo 2 con la sesión, +0,37 → +0,24. Explicación de la 429, mientras el reparto siga así: «El músculo es el mayor destino de la glucosa de una comida» (sin «lo que más baja») | Dejar 0,45 y decir en «Límites» que tras comer el simulador da más peso al freno del hígado; la fase G7 tendría que dar a la contracción un camino propio hasta la glucemia |
| G11 | mejora | **[MODELO]** 407 en 0,08 · caso 14, glucógeno «↓» · R13 | Con 0,08 el riñón enfermo casi no retiene insulina (caso 15: insulina +0,02) y la lección «con la filtración baja hace falta menos insulina» (32455432) no se ve: es el caso 43 de la fase G6 (F9). El motivo del ajuste fue una sola celda: con 0,3, el glucógeno del caso 14 queda en −0,147 y la tabla pide «↓» (−0,15). Pero es justo lo que tiene que pasar: con más insulina, el depósito se vacía algo menos que en el caso 7. De paso, R13 deja de estar en 0,006 | **407 a su partida (0,3): el ajuste se quita.** Caso 14: glucógeno **«= o ↓»**. Prototipo: caso 15, insulina +0,08 y glucemia −0,04; caso 14, glucemia +0,32 frente a +0,35 del caso 7 (R13 con 0,03); tipo 1 tratada con enfermedad renal, glucemia +0,02 → **−0,09** | 407 en 0,15: no toca la tabla (R13 en 0,011), pero la insulina del caso 15 queda en +0,04 y la lección apenas se ve |
| G12 | mejora | **[MODELO]** 203\* en 0,6 · 435 en 0,15 · 433 en 1,4 · caso 13, diuresis «=» | La poliuria del debut «se ve» por 0,03: diuresis del caso 4, +0,19 y +0,18. Para conseguirlo se subió la 433 y se bajó la 435 a 0,15, y con eso **la válvula del riñón casi no cuenta**: la glucosa que se pierde por la orina baja la glucemia de la tipo 1 solo 0,05, la enfermedad renal no la empeora (+0,63 frente a +0,62) y el iSGLT2 de la fase G6 no baja la glucosa por su vía (F4: +0,35 → +0,33). El cuello de botella es otro: la 203\* pasa a la diuresis solo el 60 % de la glucosuria. La orina de la diuresis osmótica sigue a la glucosa que sale; no hay motivo para el 0,6, que es de la natremia (allí la rueda es otra) | **203\* a 1** en los `cambios` del tema (ya cambia su umbral y su escala) **y 435 a 0,3**; la 433 se recalibra (prototipo 1,16). Caso 13: diuresis **«= o ↑»**, como su glucosuria (hoy la tabla pide glucosuria «= o ↑» y diuresis «=», que no pueden ir separadas). Prototipo: diuresis del caso 4, **+0,28 y +0,26**; glucosuria +0,29 y +0,27; el caso 8, +0,33; tipo 2 con el iSGLT2 de ensayo, +0,35 → +0,27. La relación propia del iSGLT2 (458 de la fase G6) puede pesar menos | 203\* a 0,8 sin tocar nada más: diuresis del caso 4 en +0,25 y +0,23, sin cambiar la celda del caso 13; la válvula sigue en 0,15 |

**Lo que he mirado y está bien:** las curvas de una rueda son monótonas en las tres escalas; la resistencia actúa ya en «minutos» (correcto: es una causa crónica); el estrés con ayuno no acidifica; la tipo 1 con una comida llega al tope de la glucemia en «minutos» (+0,96), que es un aviso honrado; los corticoides encima de la tipo 2 suben la glucosa a +0,58 con glucosuria. El glucagón del sano con estrés sale en −0,11 (la tabla acepta «= o ↑»): en el estrés real sube; no lo cambio porque la 411 fuerte es la que mantiene al sano sin cetosis (R7).

## 3. Los 31 ajustes

**Los que pidió revisar el encargo:**

| # | Tipo | Dónde | Problema y fisiología | Opción principal | Alternativa |
| --- | --- | --- | --- | --- | --- |
| G13 | mejora | **[MODELO]** 406 y 408 · `intensidadNegativa` 1,76 y 1,86 | **Defendible: es un asunto de escala, no una hipótesis nueva.** Cada nodo pasa por una tangente hiperbólica: con peso 1, una secreción de −0,78 da insulina −0,65 y nunca menos de −0,76. Para que «sin célula β» sea «sin insulina» (R1) el tramo de abajo tiene que pesar más. Tres efectos que hay que conocer: (a) toda bajada de secreción se amplifica (ayuno: secreción −0,09, insulina −0,16, péptido C −0,17); como el péptido C se amplifica igual, la pareja sigue leyéndose bien; (b) hay un codo en 0, sin consecuencias (las curvas son monótonas y el lazo converge); (c) **la insulina inyectada de la fase G6 tiene que pesar 2 o más**: la tipo 1 parte de −1,37 antes de la tangente (F1 de `propuesta-g6.md`). Con peso 2, la tipo 1 se normaliza con la rueda en 0,8 | **Mantener.** Decirlo en `calibracion.md`: «no es más fisiología; es que la escala satura» | 406 y 408 en un mismo valor (1,8): más simple de contar; la insulina y el péptido C de la tipo 1 quedarían iguales (sin probar) |
| G14 | mejora | **[MODELO]** 421 en 3,74 · 432 en 3,14 · 420 en 0,45 · 418 en 0,8 | **De acuerdo: son ritmos de un depósito, no ganancias.** La 421 y la 432 dicen lo deprisa que se vacía (C8 pedía × 3 o × 4 y casi vacío en «días»: −0,90, sin tope) y su cociente (0,84) fija que el ayuno largo lo vacía del todo (tope declarado, que se queda). La 420 baja dice que, en equilibrio, lo que pasa por el glucógeno depende poco de la insulina (0,12 × insulina): es lo que deja la producción de la tipo 1 estable y deja el glucógeno de la tipo 1 de semanas en algo menos de la mitad de lo normal (30 % en 11237214) | **Mantener**, con el reajuste de centésimas de la fase G3b (prototipo: 3,87 · 3,53 · 0,36 · 1,01) | — |
| G15 | mejora | **[MODELO]** 440 en 0,2 · 438 en 0,6 · 436 en 1,25 · 425 en 0,19 | La **440 en 0,2** tiene mejor respaldo del que se cita: «insulin does not appear to influence ketogenesis rates by a direct hepatic effect» (6134753). La **438** moderada y la **436** están bien. La **425 en 0,19** deja las cetonas del ayuno en +0,19, a 0,04 del corte y a 0,01 de la franja de «cerca del límite»: la cetosis fisiológica, que es media lección del mapa, se dibuja pegada a la raya (G18) | 440, 438 y 436, como están (añadir 6134753 a la 440 como apoyo y a la 438). **425 hacia 0,3** (prototipo 0,32: lipólisis del ayuno +0,31, cetonas +0,24 y +0,25; R2 se mantiene: +0,60 frente a +0,31) | — |

**G16 · mejora · [MODELO] · Los demás ajustes: de acuerdo.** Veredicto de los 31. «Prototipo»: el peso con el que pasa todo junto (apartado 10); donde difiere en centésimas es reajuste, no una recomendación.

| Relación | Hoy | Veredicto | Prototipo |
| --- | --- | --- | --- |
| 401 · Déficit → Secreción (1,37, umbral 0,2) | 1,37 | De acuerdo (G1) | 1,44 |
| 406 · Secreción → Insulina, por debajo de 0 | 1,76 | De acuerdo (G13) | 1,76 |
| 408 · Secreción → Péptido C, por debajo de 0 | 1,86 | De acuerdo (G13) | 1,86 |
| 436 · Insulina → Lipólisis (tramo de abajo) | 1,25 | De acuerdo | 1,17 |
| 439 · Glucagón → Cetogénesis | 1,17 | **Cambia (G6):** dos tramos y modulador 499 | 0,38 arriba · 1,44 abajo · 499 en 2,27 |
| 440 · Insulina → Cetogénesis | 0,2 | De acuerdo (G15) | 0,2 |
| 442 · Cetonas → Bicarbonato | 6 (umbral 0,5) | **Cambia (G7)** | 2,7 (umbral 0,35) |
| 425 · Ayuno → Lipólisis | 0,19 | **Sube (G15, G18)** | 0,32 |
| 433 · Glucemia → Glucosuria | 1,4 | De acuerdo; baja con G12 | 1,16 |
| 435 · Glucosuria → Glucemia | 0,15 | **Sube (G12)** | 0,3 |
| 415 · Insulina → Glucogenólisis | 0,34 | Aceptable (corta el tono con la 410: es lo que mantiene el glucógeno de la resistencia) | 0,45 |
| 416 · Glucagón → Glucogenólisis | 0,25 | **Sube (G9)** | 0,8 |
| 418 · Glucógeno → Glucogenólisis | 0,8 | De acuerdo (G14) | 1,01 |
| 420 · Insulina → Glucógeno | 0,45 | De acuerdo (G14) | 0,36 |
| 421 · Glucogenólisis → Glucógeno | 3,74 | De acuerdo (G14) | 3,87 |
| 432 · Ayuno → Glucógeno | 3,14 | De acuerdo (G14) | 3,53 |
| 495 · Ayuno → Secreción | 0,08 | De acuerdo. Es poco, pero la insulina del ayuno queda «↓» (−0,17) porque la 406 amplifica | 0,07 |
| 492 · Lipólisis → Gluconeogénesis | 0,14 | De acuerdo (C7 lo ofrecía) | 0,12 |
| 431 · Comida → Glucemia | 1,1 | De acuerdo: el sano tras comer, +0,27 (≈ 135 mg/dL) | 1,14 (+0,22) |
| 405 · Adrenalina → Secreción | 0,44 | De acuerdo | 0,39 |
| 426 · Producción hepática → Glucemia | 1,2 | De acuerdo; es el máximo de C17 y no debe pasar de ahí | 1,2 |
| 410 · Resistencia ⊘ 415, 422, 427 | 0,57 | De acuerdo | 0,52 |
| 427 · Insulina → Captación | 0,64 | De acuerdo | 0,64 |
| 429 · Captación → Glucemia | 0,45 | **Sube (G10)** | 0,7 |
| 428 · Glucemia → Captación | 0,18 | De acuerdo (ajuste de márgenes) | 0,21 |
| 422 · Insulina → Gluconeogénesis | 0,71 | De acuerdo | 0,6 |
| 423 · Glucagón → Gluconeogénesis | 0,84 | De acuerdo. Límite: en «minutos» debería contar menos que la 416 (G9) y el nodo `phg` no lo permite | 0,87 |
| 402 · Déficit ⊗ 403, 404, 405, 411 | 0,94 | De acuerdo. Si la fase G3b puede, 1: «sin célula β no queda respuesta» se cuenta mejor que «queda un 6 %» | 0,95 |
| 411 · Glucemia → Glucagón | 0,97 | De acuerdo | 0,85 |
| 412 · Secreción → Glucagón | 0,38 | De acuerdo: el glucagón de la tipo 1 sigue en «↑» (+0,26) | 0,38 |
| 407 · TFG → Insulina | 0,08 | **Vuelve a la partida (G11)** | 0,3 |

## 4. Celdas pendientes y flechas

| # | Tipo | Dónde | Problema y fisiología | Opción principal | Alternativa |
| --- | --- | --- | --- | --- | --- |
| G17 | mejora | **[MODELO]** Caso 13 · glucogenólisis «↑» (pendiente, pregunta 2) | El argumento de la sesión es correcto: en estado estable, lo que sale del depósito es lo que entra, y la glucogenólisis queda en (420 / 421) × insulina. La flecha «↑» no venía de la fisiología sino del prototipo de la v0.2 (0,6 × insulina). Los corticoides suben la glucosa por la gluconeogénesis (424) y por el músculo (430), y además llenan el depósito (el caso 12 ya pide glucógeno «↑ o ↑↑» y glucogenólisis «= o ↑») | **«= o ↑»**, como el caso 12. La celda deja de estar pendiente (+0,05; prototipo +0,04). Ningún supuesto nuevo | Un supuesto «cortisol → glucogenólisis»: sin artículo y en contra de lo que hace el cortisol con el glucógeno |
| G18 | mejora | **[MODELO]** Caso 3 · cetonas +0,19 · caso 9 en «días» · cetonas +0,13 · R7 | (a) **El ayuno queda pegado al corte**: +0,19 con el corte en 0,15 y la franja hasta 0,18. En la v0.2 era +0,40. Dos o tres días de ayuno dan una cetosis clara, no «en el límite». (b) **El sano con estrés queda dentro de la franja** («Hiperglucemia sin cetosis · cerca de la cetosis»). R7 solo pedía «menos que el ayuno»; la frase que faltaba (C16) ya existe: la adrenalina, con la secreción de insulina libre, da «only a transient increase in plasma FFA concentrations and in ketone body production» (7042239) | Reglas nuevas (**R19**): cetonas del caso 3 en «días» **≥ 0,22** y cetonas del caso 9 en «días» **≤ 0,12** (fuera de la franja). Prototipo: +0,24 y +0,25 el ayuno; +0,09 el estrés. Añadir 7042239 al caso 9. En `cambios-contenido.md`, quitar «la frase está por buscar» | Dejar el ayuno en +0,19 y ensanchar el eje de las cetonas del mapa por abajo (G25). No arregla la franja |

Con G11 y G12 cambian además: **caso 14, glucógeno «= o ↓»** y **caso 13, diuresis «= o ↑»**. Con G8, las cetonas de los casos 6, 7, 12, 13 y 14 valen 0,00 («=»).

## 5. Márgenes

| # | Tipo | Dónde | Problema y fisiología | Opción principal | Alternativa |
| --- | --- | --- | --- | --- | --- |
| G19 | mejora | **[MODELO]** Márgenes de menos de 0,03: R4 (0,003), R13 (0,006), R5 (0,012 y 0,018) y otros 15 | Un margen estrecho importa mientras se calibra; **después lo congela la instantánea** (la fase G6 y la fase G7 no pueden mover los casos 1–15). Por eso no pido rehacer la calibración por ellos, pero tres desaparecen solos: **R4**, porque la regla estaba mal puesta (G9: queda en 0,02 para la glucemia y 0,04 para la producción hepática); **R13**, con la 407 en su partida (G11: 0,03); y las cetonas de los casos 7 y 14, con G8. **R5** (glucemia del ayuno ≤ 0) es una regla de signo: −0,01 o −0,02 se leen igual («=») y el margen pequeño no cambia la lección; se queda como está. Dos celdas de potasio se quedan cerca del corte por pedir más de lo que el modelo tiene: el caso 13 (insulina +0,45 → potasio −0,13, «=») y el caso 5 (insulina −0,43 → +0,13, «=») | Objetivo de la fase G3b: **ningún margen por debajo de 0,015** (prototipo: 0,015 el mínimo, en el potasio del caso 13). Potasio del caso 13, **«= o ↓»**; del caso 5, **«= o ↑»** (la insulina alta lo baja y la baja lo sube: 445). R5, sin cambios | Dejar las dos celdas de potasio en «=» y aceptar 0,015 |

## 6. La hipertensión, la natremia y la insuficiencia cardíaca no cambian

- Todo lo que se propone está en `src/fisiologia/glucosa.ts` (que solo usa este tema), en los `cambios` del tema (el peso de la 203\*), en su calibración y en sus casos. La 203 de la biblioteca no se toca.
- Las cinco instantáneas (hipertensión, natremia, las dos de la insuficiencia cardíaca y la glucemia) y `tests/glucemia.test.ts` pasan hoy, sin tocar nada (comprobado; un test omitido, el de la celda pendiente).
- **La instantánea de la glucemia sí cambia** con G6–G12, G15 y G18 (valores de los casos 1–15) y hay que regenerarla (`npm run instantanea -- glucemia`) **una vez, al acabar la fase G3b y con el visto bueno de Edu**. Se guardó al acabar la fase G3 a falta de esta revisión; la fase G6 todavía no ha escrito código encima.
- La propuesta de la fase G6 dice «los casos 1–15 no cambian» respecto a sus tratamientos: sigue siendo cierto. Lo que cambia es la base sobre la que se probó su prototipo: hay que repetirlo después de la fase G3b.

## 7. Fuentes nuevas

Seis artículos que no estaban en la bibliografía, 18 frases literales cotejadas el 28 nov 2026 con E-utilities y la normalización de `scripts/cotejo.ts` (el script de la fase G1, `/tmp/claude-0/g1s/cotejar-g1.mts`): **18 de 18 en el resumen**. Títulos comprobados con `esummary`.

| PMID | Artículo | Frases | Para qué |
| --- | --- | --- | --- |
| 6134753 | Miles JM, Haymond MW, Nissen SL, et al. Effects of free fatty acid availability, glucagon excess, and insulin deficiency on ketone body production in postabsorptive man. J Clin Invest 1983;71:1554-61 | «glucagon can further augment KB production when FFA concentrations are increased but only in the setting of insulin deficiency» · «When basal plasma insulin concentrations were maintained, hyperglucagonemia did not further increase KB production» · «FFA availability is a major determinant of rates of KB production» · «insulin does not appear to influence ketogenesis rates by a direct hepatic effect» | 499 y 439 (G6), 438 y 440 (G15) |
| 7042239 | Miles JM, Haymond MW, Gerich JE. Effects of free fatty acids, insulin, glucagon and adrenaline on ketone body production in humans. Ciba Found Symp 1982;87:192-213 | «glucagon can increase ketone body production during insulin deficiency but not in its absence» · «administration of Intralipid and heparin increased plasma FFA concentrations to approx. 2.2 mM but a further increase in ketone body production did not accompany this increase» · «Glucagon may be important in determining the magnitude of ketone body production for a given degree of FFA availability and insulin deficiency, and may be necessary for attainment of maximal rates of ketogenesis.» · «Infusion of adrenaline (epinephrine) in conditions in which insulin secretion was not inhibited caused only a transient increase in plasma FFA concentrations and in ketone body production.» | 499 y los dos tramos de la 439 (G6); caso 9 y R7 (G18) |
| 22286529 | Meier JJ, Breuer TG, Bonadonna RC, et al. Pancreatic diabetes manifests when beta cell area declines by approximately 65% in humans. Diabetologia 2012;55:1346-54 | «The relative beta cell deficits at the onset of diabetes and impaired glucose tolerance were 64% and 21%, respectively, based on 2 h glucose levels.» · «Insulin secretion was reduced only in patients with the lowest beta cell area» · «Post-challenge glucose excursions are much more closely related to pancreatic beta cell area than to fasting glycaemia» · «In conclusion, pancreatic diabetes probably develops after a reduction in beta cell area of ~65%.» | Umbral de la 401 (G1) |
| 2179721 | Kendall DM, Sutherland DE, Najarian JS, et al. Effects of hemipancreatectomy on insulin secretion and glucose tolerance in healthy humans. N Engl J Med 1990;322:898-903 | «All 28 donors had fasting serum glucose concentrations lower than 7.8 mmol per liter, and their mean 24-hour plasma glucose levels remained within the normal range.» · «We conclude that in healthy donors hemipancreatectomy results in a deterioration of insulin secretion and glucose tolerance, as measured one year later.» | Umbral de la 401 (G1), caso 5 |
| 21824265 | Ramnanan CJ, Edgerton DS, Kraft G, Cherrington AD. Physiologic action of glucagon on liver glucose metabolism. Diabetes Obes Metab 2011;13 Suppl 1:118-25 | «This increase in HGP is entirely attributable to an enhancement of glycogenolysis, with little to no acute effect on gluconeogenesis.» · «This dramatic rise in glycogenolysis in response to hyperglucagonemia wanes with time.» · «The enhancement of glycogenolysis in response to elevated glucagon is critical in the life-preserving counterregulatory response to hypoglycaemia, as well as a key factor in providing adequate circulating glucose for working muscle during exercise.» | 416, 419 y R4 (G9); fase G6 (rescate) y fase G7 |
| 18184896 | Sheikh-Ali M, Karon BS, Basu A, et al. Can serum beta-hydroxybutyrate be used to diagnose diabetic ketoacidosis? Diabetes Care 2008;31:643-7 | «A HCO(3) level of 18 mEq/l corresponded with betaOHB levels of 3.0 and 3.8 mmol/l in children and adults, respectively.» | 442 (G7), corte de cetoacidosis del mapa (G24), fase G8 |

Aviso sobre 21824265: es una revisión con buena parte de los datos en perros; lo dice de la fisiología en general y coincide con la frase de la 416 que ya está (12626323). Vale como apoyo del peso, no como dato cuantitativo en personas.

| # | Tipo | Dónde | Problema | Opción principal | Alternativa |
| --- | --- | --- | --- | --- | --- |
| G20 | mejora | **[TEXTO]** Bibliografía común y `frases` | Faltan los seis artículos y sus frases | Pasarlos a `src/fisiologia/bibliografia.ts` en la fase G3b (cita Vancouver) y repetir `npm run cotejar -- glucemia`. La 499 lleva 6134753 y 7042239; la 401 gana 22286529 y 2179721; la 416 y la 419, 21824265; la 442, 18184896; la 438 y la 440, 6134753; el caso 9, 7042239 | — |

## 8. La base y lo que tiene que dejar hacer la fase G6 y la fase G7

Ensayo con las ruedas del apartado «Cómo lo he comprobado». Hoy → prototipo.

| Situación | Hoy | Prototipo | Lectura |
| --- | --- | --- | --- |
| Tipo 1 tratada (estado estable): glucemia · insulina · glucagón · cetonas | −0,01 · +0,24 · +0,30 · **+0,21** | +0,02 · +0,21 · +0,30 · **0,00** | G6. La glucosa se normaliza con la insulina algo alta (la inyectada no pasa por el hígado) |
| La misma con 0,2 más de dosis | glucemia −0,22 | −0,21 | Hipoglucemia con insulina: sale |
| Sano con insulina inyectada (0,5): glucemia · insulina · péptido C · glucagón | −0,22 · +0,52 · −0,42 · +0,31 | −0,23 · +0,51 · −0,44 · +0,30 | La insulina alta con el péptido C bajo: la pareja de la fase G6 sale |
| Tipo 1 tratada con dos o tres días de ayuno | glucemia −0,14 · cetonas +0,34 | −0,14 · +0,21 | G-E15: quien lleva insulina no tiene la defensa del ayuno. Sale |
| Tipo 1 tratada con enfermedad renal | −0,01 → −0,04 | +0,02 → −0,09 | G11 (caso 43 de la fase G6) |
| Tipo 1 tratada + sesión de ensayo («minutos») | −0,02 → −0,10 | +0,05 → **−0,17** | G10. Hipoglucemia del ejercicio con insulina |
| Sano + sesión | +0,08 | +0,02 | El hígado iguala al músculo: sale |
| Tipo 2 + sesión | +0,38 → +0,32 | +0,37 → +0,24 | La sesión baja la glucosa de la tipo 2 |
| Tipo 1 con poca insulina + sesión | +0,62 → +0,46 | +0,66 → +0,40 | **No sale la hiperglucemia** (C41 sigue en pie) |
| Glucagón exógeno, depósito lleno · vacío (glucemia) | −0,25 → +0,16 · −0,34 → −0,01 | −0,21 → +0,28 · −0,35 → −0,05 | G9. En el prototipo, la glucogenólisis sube a +0,48 con el depósito lleno y se queda en −0,74 vacío |
| Tipo 2 con metformina de ensayo | +0,35 → +0,15, cetonas +0,12 | +0,35 → +0,15, cetonas +0,06 | G6. En el sano: cetonas +0,22 hoy y +0,12 en el prototipo |
| Tipo 2 con iSGLT2 de ensayo | +0,35 → +0,31 | +0,35 → +0,27 | G12 |
| Tipo 1 con poca insulina, sin y con el iSGLT2 de ensayo: glucemia · cetonas · bicarbonato | +0,49 · +0,48 · 0,00 → +0,44 · +0,48 · 0,00 | +0,37 · +0,22 · 0,00 → +0,24 · +0,23 · 0,00 (con algo más de insulina que en la otra columna) | **La cetoacidosis euglucémica no sale sola en la tipo 1**: el iSGLT2 baja la glucosa y no mueve las cetonas |

| # | Tipo | Dónde | Problema y fisiología | Opción principal | Alternativa |
| --- | --- | --- | --- | --- | --- |
| G21 | mejora | **[MODELO]** Fase G6 (tratamientos y avisos) | **La base la deja hacer.** Ocho cosas que conviene saber, con las preguntas de `propuesta-g6.md` que tocan: (a) **peso de la insulina inyectada**, 2 o más (G13; F1). (b) **La hipoglucemia tiene suelo**: con la insulina al máximo (+0,92) la glucemia no baja de **−0,44**, porque el depósito lleno empuja la glucogenólisis (418) y el hígado no baja de −0,2. «↓↓» no se alcanza: el segundo grado del aviso tiene que estar en **−0,3** (≈ 54 mg/dL con las anclas de C15), como propone P18. (c) **C40** (452 y 453) deja de hacer falta para las cetonas de la tipo 1 tratada (G6) y se queda para lo suyo: que la tipo 1 caiga más que el sano con la misma dosis; con frase (20811038) puede entrar. (d) **P11** (cetonas del sano con metformina): se resuelve en la base (G6); la regla «< 0,15» se mantiene como test. (e) **P13 y F9** (insulina y riñón): se resuelve con la 407 en 0,3 (G11). (f) **P4** (iSGLT2): con la 435 en 0,3 su vía física baja la glucosa de la tipo 2 de +0,35 a +0,27; la 458 puede quedarse, más débil. (g) **P9** (cetoacidosis del mapa): sí, atada al umbral de la 442, que pasa a 0,35 (G24); el aviso, igual. (h) **Cetoacidosis euglucémica**: en la tipo 2 sale por el camino que dice la propuesta (la glucosa baja, baja la insulina propia y sube el glucagón; con la 499, además, solo si la insulina queda baja, que es lo que dicen las fuentes). **En la tipo 1 no**: sin célula β, el glucagón no lee la glucosa (402 sobre la 411) y la insulina es la inyectada. Hay que decidir en la fase G6 si el caso se construye bajando la dosis de insulina (lo que pasa en la clínica: se reduce la insulina porque la glucosa «va bien») | Añadir estas ocho notas a la revisión de la fase G6. **Repetir el prototipo de la fase G6 sobre la base de la fase G3b** antes de fijar sus pesos (cambian la 439, la 442, la 416, la 429, la 407 y la 435) | — |
| G22 | mejora | **[MODELO]** Fase G7 (ejercicio) | **La base la deja hacer**, con G10. Sale solo: el sano mantiene la glucosa, la tipo 2 la baja y la tipo 1 con insulina hace hipoglucemia. **Sigue sin salir solo** (C41): con poca insulina la sesión baja la glucosa (+0,66 → +0,40), no la sube; hace falta una relación propia con su fuente. Siguen en pie C42 (las cetonas se congelan en la sesión: el aviso de «no empezar» usa las de reposo, que con G6 ya son fiables en la tipo 1 tratada) y C43 (la comida no cuenta en la sesión). Dato nuevo para el diseño: **lo más que la sesión puede bajar la glucosa es el peso de la 429** (la captación satura en +1), menos lo que suba el hígado; y el glucagón de la tipo 1 sube con la sesión (+0,30 → +0,44, por la adrenalina, 413), que es correcto | Anotarlo en la fila de la fase G7 del plan. Un caso de la fase G7 que vigile desde el principio la hipoglucemia del ejercicio con insulina (glucemia ≤ −0,15) y otro la hiperglucemia con poca insulina | — |

## 9. Qué debe tener en cuenta la fase G5 (vista y mapa)

**Dónde caen los casos en el mapa** (glucemia · cetonas; prototipo, con hoy entre paréntesis si cambia la lectura):

| Caso | Punto | Lectura |
| --- | --- | --- |
| 1 y 15 | 0 · 0 y −0,04 · 0 | Glucosa normal, sin cetosis |
| 2 · tras comer | +0,22 · 0 | Hiperglucemia sin cetosis. En «minutos» el eje de las cetonas no se mueve |
| 3 · ayuno | −0,02 · +0,24 y −0,03 · +0,25 (hoy +0,19 y +0,20) | Cetosis con glucosa normal. Con hoy, a 0,01 de la franja |
| 4 · tipo 1 | +0,65 · +0,60 y +0,64 · +0,60 | Cetoacidosis. «Días» y estado estable se funden en la estela («D·»); «minutos» queda en +0,73 · 0 |
| 5 · insulina residual | +0,32 · +0,06 (hoy +0,29 · +0,11) | Hiperglucemia sin cetosis, fuera de la franja |
| 6, 7 y 14 | +0,27 a +0,35 · 0 | Hiperglucemia sin cetosis |
| 8 · tipo 2 tras comer | +0,71 · 0 | Hiperglucemia sin cetosis, pasado el umbral del riñón |
| 9 · estrés | +0,24 · 0 y +0,35 · +0,09 (hoy +0,13: «cerca de la cetosis») | Hiperglucemia sin cetosis |
| 10 · estrés en la tipo 2 | +0,63 · +0,24 (hoy +0,20) | **Hiperglucemia con cetosis, sin acidosis.** Es la única de los 15 casos en esa zona sin ser cetoacidosis: la etiqueta tiene que distinguirlas (G23) |
| 11 · tipo 1 con infección | +0,76 · +0,63 | Cetoacidosis |
| 12 y 13 · corticoides | +0,23 · 0 y +0,53 · 0 (hoy −0,38 y −0,45) | Hiperglucemia sin cetosis. Hoy, el 13 se sale del plano por abajo (G8) |

| # | Tipo | Dónde | Problema | Opción principal | Alternativa |
| --- | --- | --- | --- | --- | --- |
| G23 | estilo | **[TEXTO]** Nombres de las zonas: `NOMBRE_ZONA` de `src/temas/glucemia/mapa.ts` frente a los del prototipo de la fase G4 | Difieren en tres y el prototipo añade «Cetoacidosis», que `mapa.ts` no nombra (solo la marca). El nombre tiene que vivir en el tema (la vista lo lee) y decir siempre las dos cosas, glucosa y cetonas, con la glucosa delante cuando es lo urgente | **En `mapa.ts`:** `normal` → **«Glucosa normal, sin cetosis»** · `hiperglucemia` → «Hiperglucemia sin cetosis» · `cetosis` → «Cetosis con glucosa normal» · `hiperglucemia-cetosis` → «Hiperglucemia con cetosis» · `hipoglucemia` → «Hipoglucemia» · `hipoglucemia-cetosis` → **«Hipoglucemia con cetosis»**. Función nueva `nombreMapa(p)`: si `p.cetoacidosis`, **«Cetoacidosis»** con hiperglucemia, **«Cetoacidosis con glucosa normal»** sin ella (fase G6) y «Cetoacidosis con glucosa baja» con hipoglucemia; si no, el nombre de la zona. Subtítulos: «sin acidosis: el bicarbonato no baja» (toda cetosis sin acidosis, también el caso 10) y «cetonas altas y bicarbonato bajo: la sangre se acidifica». **Franja:** «cerca de la hiperglucemia», «cerca de la hipoglucemia», «cerca de la glucosa normal», «cerca de la cetosis» y, en vez de «cerca de sin cetosis», **«cetosis en el límite»**. Esquinas del plano, como en el prototipo. Test del nombre en `glucemia.test.ts` | Los del prototipo tal cual («Cetosis con glucosa baja», «Cetoacidosis con glucosa no alta»): el primero esconde que lo urgente es la hipoglucemia y el segundo es difícil de leer |
| G24 | mejora | **[MODELO]** `mapaGlucosaCetonas` · `cetoacidosis` = cetosis (≥ 0,15) y bicarbonato ≤ −0,15 | El bicarbonato también baja por el lactato (443; fase G6 con metformina y fase G7 con el esfuerzo): una acidosis láctica con cetonas en +0,16 se llamaría «Cetoacidosis» (P9 y caso 28 de `propuesta-g6.md`). Y con G7 la acidosis es gradual: habrá estados con el bicarbonato cerca del corte, sin franja que lo diga | `cetoacidosis` = **cetonas ≥ el umbral de la 442** (constante `CETONAS_ACIDOSIS`, 0,35, con un test que la ate al umbral de la relación) **y** bicarbonato ≤ −0,15. El aviso de la fase G6, con la misma constante. `cercaDelLimite` gana el bicarbonato: «cerca de la acidosis» (cetonas ≥ 0,35 y bicarbonato entre −0,12 y −0,15) y «acidosis en el límite» (entre −0,15 y −0,18). Los casos 1–15 no cambian de lectura | Cetonas ≥ 0,5, como propone P9 con el umbral de hoy |
| G25 | mejora | **[TEXTO]** Tabla «valor → propiedad visual» de `vista-g4.md` con los valores calibrados | Seis fórmulas no enseñan lo que el modelo dice: (a) **gotas de orina** = redondeo(2 + 2 · diuresis): la poliuria del caso 4 (+0,19 hoy) da 2 gotas, lo normal. (b) **Depósito de glucógeno**: llenado = 0,55 + 0,45 · glucógeno deja 2 gránulos con el depósito vacío (−1) y el caso 4 en estado estable tiene 6 de 20, no 0 como dice el documento (ya no hay tope). (c) **Plano del mapa**: cetonas de −0,4 a 1, cuando van de 0 a +0,63 (y, con G8, nunca por debajo de 0): la zona que importa (0 a 0,3) ocupa 40 px de 194 y el ayuno de hoy queda a 5 px de la raya, con un punto de 8 px de radio. (d) **Llaves de insulina** = ranuras4: el ayuno (−0,16) sigue con 2 llaves; la bajada solo la dice la flecha del rótulo. (e) **Triángulos de glucagón**: la tipo 1 (+0,27) pasa de 2 a 3 por 0,02 (el corte de redondeo está en +0,25). (f) Textos que dicen «0,4 y 0,6» para los dos grifos | (a) Gotas = redondeo(recorte(2 + 4 · diuresis; 0 a 4)). (b) Llenado = 0,55 · (1 + glucógeno) por debajo de 0 y 0,55 + 0,45 · glucógeno por encima: vacío = 0 gránulos; el caso 4, 5 o 6; el ayuno en «días», 1. (c) Plano con las cetonas de **−0,05 a 0,8** y la glucemia de −0,6 a 1 (la hipoglucemia de la fase G6 llega a −0,45; la tipo 1 con comida, a +0,96): el ayuno del prototipo queda a 20 px de la raya. (d) y (e) Aceptarlo, con un test que fije 3 triángulos en el caso 4 y la flecha «↓» de la insulina en el rótulo del caso 3 en estado estable. (f) «0,3 y 0,7». Además: rebosadero y muesca del riñón en 0,4, sin cambios; hematíes con 2 gránulos en el caso 4 y 1 en el 7 (bien); el tronco «ácida» desde el bicarbonato ≤ −0,15 (con G7 aparece ya con el déficit en 0,7); en «minutos», el caso 4 con el matraz lleno y ningún rombo en la sangre (bien: «tardan horas»); aviso de «glucógeno vacío» (G3) | Mantener las fórmulas y fiarlo a los rótulos |

## 10. Orden de aplicación para la fase G3b y pesos del prototipo

1. **Datos:** modulador 499 y la 439 en dos tramos (G6); umbral de la 442 (G7); rango de las cetonas (G8); la 203\* a 1 en los `cambios` (G12); la 407 sin ajuste (G11); fuentes nuevas (G20).
2. **Flechas:** caso 13, glucogenólisis «= o ↑» (sin pendiente), diuresis «= o ↑» y potasio «= o ↓»; caso 14, glucógeno «= o ↓»; caso 5, potasio «= o ↑»; cetonas de los casos 6, 12 y 13, «=».
3. **Reglas** (G26, abajo) y R4 con la producción hepática en 0,2 de «minutos» a «días».
4. **Calibrar** desde los pesos de abajo, con la poda de siempre, y comprobar la banda (0,1 y 0,2).
5. **`mapa.ts`:** nombres, `nombreMapa`, `CETONAS_ACIDOSIS` y la franja del bicarbonato (G23, G24), con sus tests.
6. **Regenerar** `tests/instantaneas/glucemia.json`, `docs/glucemia/fuentes.md` y `calibracion.md`; `npm run cotejar -- glucemia`; los tests de los otros tres temas, sin tocar.

| # | Tipo | Dónde | Problema | Opción principal | Alternativa |
| --- | --- | --- | --- | --- | --- |
| G26 | mejora | **[MODELO]** Tests nuevos de `tests/glucemia.test.ts` | Los cuatro fallos del apartado 2 no los veía ningún test. Tres piden una rueda que todavía no existe | **R16** · tipo 1 tratada fuera de la cetosis: con una rueda de ensayo creada en el propio test (insulina exógena → Insulina, +2; la fase G6 la sustituye por la 450) y la dosis que deja la glucemia entre −0,05 y +0,05, cetonas ≤ 0,10 y zona «normal». **R17** · acidosis graduada: en estado estable, bicarbonato «=» con el déficit en 0,6 y «↓» o más con 0,8. **R18** · el glucagón abre el grifo del glucógeno: 416 ≥ 0,8 y, con una rueda de ensayo de glucagón, la glucogenólisis sube al menos 0,3 en «minutos» y no sube con el ayuno de «días». **R19** · cetonas del caso 3 en «días» ≥ 0,22 y del caso 9 en «días» ≤ 0,12. **R20** · 429 ≥ 0,7. **R4**, como en G9 | Solo R17, R19 y R20, que no piden rueda de ensayo, y dejar R16 y R18 para la fase G6 |

**Pesos del prototipo** (semilla 1 de tres; las otras dos llegan a lo mismo con diferencias de centésimas). Punto de partida, no resultado final: falta la poda.

| Relación | Hoy | Prototipo | | Relación | Hoy | Prototipo |
| --- | --- | --- | --- | --- | --- | --- |
| 401 | 1,37 | 1,44 | | 427 | 0,64 | 0,64 |
| 402 | 0,94 | 0,95 | | 428 | 0,18 | 0,21 |
| 405 | 0,44 | 0,39 | | 429 | 0,45 | **0,7** |
| 407 | 0,08 | **0,3** | | 431 | 1,1 | 1,14 |
| 410 | 0,57 | 0,52 | | 432 | 3,14 | 3,53 |
| 411 | 0,97 | 0,85 | | 433 | 1,4 | 1,16 |
| 412 | 0,38 | 0,38 | | 435 | 0,15 | **0,3** |
| 415 | 0,34 | 0,45 | | 436 | 1,25 | 1,17 |
| 416 | 0,25 | **0,8** | | 438 | 0,6 | 0,62 |
| 418 | 0,8 | 1,01 | | 439 | 1,17 | **0,38 arriba · 1,44 abajo** |
| 420 | 0,45 | 0,36 | | 440 | 0,2 | 0,2 |
| 421 | 3,74 | 3,87 | | 442 | 6 (umbral 0,5) | **2,7 (umbral 0,35)** |
| 422 | 0,71 | 0,6 | | 492 | 0,14 | 0,12 |
| 423 | 0,84 | 0,87 | | 495 | 0,08 | 0,07 |
| 425 | 0,19 | **0,32** | | 499 (nueva) | — | **2,27** |
| 426 | 1,2 | 1,2 | | 203\* | 0,6 | **1** |

Sin cambios: 406 y 408 por debajo de 0 (1,76 y 1,86), umbral de la 401 (0,2), pesos de `phg` (0,3 y 0,7), amortiguación (0,15). La 413 y la 417 se movieron dos centésimas en la búsqueda: se devuelven a 0,3.

**Valores del prototipo en los casos que más cambian** (hoy → prototipo):

| Caso | Glucemia | Insulina | Glucógeno | Lipólisis | Cetonas | Bicarbonato | Diuresis |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2. Comida | +0,27 → +0,22 | +0,53 → +0,50 | 0 | −0,31 → −0,29 | 0 | 0 | 0 |
| 3. Ayuno · días | −0,01 → −0,02 | −0,16 → −0,16 | −0,90 → −0,91 | +0,19 → +0,31 | +0,19 → +0,24 | 0 | 0 |
| 4. Tipo 1 · días | +0,64 → +0,65 | −0,88 → −0,89 | −0,40 → −0,49 | +0,62 → +0,60 | +0,60 → +0,60 | −0,53 → −0,59 | +0,19 → +0,28 |
| 4. Tipo 1 · estable | +0,62 → +0,64 | −0,88 → −0,89 | −0,54 → −0,57 | +0,62 → +0,60 | +0,60 → +0,60 | −0,53 → −0,59 | +0,18 → +0,26 |
| 5. Insulina residual | +0,29 → +0,32 | −0,42 → −0,43 | −0,23 → −0,20 | +0,14 → +0,15 | +0,11 → +0,06 | 0 | 0 |
| 7. Tipo 2 | +0,35 → +0,35 | +0,12 → +0,10 | −0,18 → −0,17 | 0 | −0,11 → 0 | 0 | 0 |
| 9. Estrés · días | +0,34 → +0,35 | +0,01 → +0,05 | −0,16 → −0,10 | +0,42 → +0,40 | +0,13 → +0,09 | 0 | 0 |
| 10. Estrés en la tipo 2 | +0,63 → +0,63 | +0,07 → +0,09 | −0,32 → −0,32 | +0,43 → +0,43 | +0,20 → +0,24 | 0 | +0,18 → +0,26 |
| 11. Tipo 1 con infección | +0,73 → +0,76 | −0,80 → −0,81 | −0,50 → −0,56 | +0,79 → +0,78 | +0,63 → +0,63 | −0,66 → −0,64 | +0,25 → +0,37 |
| 12. Corticoides | +0,20 → +0,23 | +0,20 → +0,23 | +0,20 → +0,34 | −0,12 → −0,14 | −0,38 → 0 | 0 | 0 |
| 13. Corticoides con resistencia | +0,51 → +0,53 | +0,44 → +0,45 | +0,02 → +0,18 | 0 | −0,45 → 0 | 0 | +0,09 → +0,15 |
| 14. Tipo 2 con enfermedad renal | +0,35 → +0,32 | +0,15 → +0,22 | −0,17 → −0,15 | 0 | −0,12 → 0 | 0 | 0 |
| 15. Enfermedad renal sola | −0,01 → −0,04 | +0,02 → +0,08 | +0,01 → +0,01 | −0,01 → −0,05 | 0 | 0 | 0 |

Avisos del prototipo: la diuresis del caso 13 queda en +0,15 (justo «↑»: por eso la celda «= o ↑») y la glucemia del caso 2 baja a +0,22; la fase G3b puede pedir que se quede en +0,25 o más si quiere el sano tras comer cerca de 130 mg/dL.

## Decisiones

Las que cambian el modelo, por orden de importancia. Recomiendo la opción principal en todas.

| # | Decisión | Qué cambia |
| --- | --- | --- |
| G6 | Modulador nuevo 499 · Insulina ⊗ 439, y la 439 en dos tramos | La tipo 1 bien tratada no sale en cetosis; un fármaco que baja la glucosa no da cetonas en el sano |
| G7 | 442 con umbral 0,35 e intensidad 2,5–2,7 | La acidosis aparece poco a poco desde el déficit en 0,7, no de golpe al final de la rueda |
| G9 | 416 a 0,8 o más; R4 pide 0,2 a la producción hepática de «minutos» a «días» | El glucagón abre el grifo del glucógeno y no puede con el depósito vacío; desaparece el margen de 0,003 |
| G10 | 429 a 0,7 | El músculo cuenta más tras comer; la hipoglucemia del ejercicio con insulina vuelve a salir |
| G12 | 203\* a 1, 435 a 0,3; caso 13, diuresis «= o ↑» | La poliuria se ve con holgura y la válvula del riñón (y el iSGLT2) baja la glucosa |
| G11 | 407 a 0,3; caso 14, glucógeno «= o ↓» | Con el riñón enfermo hace falta menos insulina |
| G8 | Cetonas de 0 a 1 | Las cetonas no salen «bajas» con la insulina alta |
| G15, G18 | 425 hacia 0,3; cetonas del ayuno ≥ 0,22 y del sano con estrés ≤ 0,12 | La cetosis del ayuno se separa de la raya del mapa; el estrés del sano, de la franja |
| G17 | Caso 13: glucogenólisis «= o ↑» | La celda pendiente se cierra sin supuesto |
| G1 | Umbral 0,2 de la 401: se mantiene, con dos fuentes | Reserva de la célula β |
| G3 | Tope del caso 4 quitado; C13 se retira | Un supuesto menos para Edu |
| G2, G5, G13, G14, G16 | Pesos de `phg`, amortiguación, 406 y 408, ritmos del glucógeno y el resto de ajustes: se mantienen | — |
| G19 | Margen mínimo 0,015; potasio de los casos 5 y 13 | Batería de tests |
| G24, G26 | Cetoacidosis del mapa atada al umbral de la 442; reglas R16–R20 | Mapa y tests |
| G21, G22 | Notas para la fase G6 y la fase G7 | Plan |

Solo de texto y vista: G4, G20, G23 y G25.

### Supuestos para Edu (sin artículo propio)

- **Ninguno nuevo.** La 499 y los dos tramos de la 439 llevan frase literal (6134753, 7042239); el umbral de la 401, también (22286529, 2179721); el de la 442, 18184896; el peso de la 416, 21824265.
- **C13 se retira** (G3): ya no hace falta.
- **Dos decisiones de escala sin artículo**, que no son fisiología nueva y Edu debería conocer: que las cetonas no bajen de lo normal (G8) y el tramo de abajo de la 406 y la 408 (G13).

## Qué cambia lo esperable del modelo

Lo que un alumno verá distinto si se aprueban las opciones principales:

- **Tipo 1 con insulina (fase G6):** bien tratada, sale en «Glucosa normal, sin cetosis». Las cetonas vuelven al subir si se queda corta de insulina (+0,19 con la glucosa en +0,31) o si ayuna.
- **Tipo 1 sin insulina:** igual que hoy en glucosa, insulina, cetonas y glucagón. La acidosis es algo más honda (−0,59) y **aparece antes y poco a poco** al girar la rueda del déficit (desde 0,7). La poliuria se ve más (diuresis +0,28). En «minutos», el hígado vacía más glucógeno de golpe (glucogenólisis +0,55 en vez de +0,35) y la glucosa baja algo más hasta «días» (+0,73 → +0,65).
- **Ayuno:** cetosis más clara (+0,24 en vez de +0,19) y lipólisis +0,31; sigue sin acidosis y con la glucosa normal.
- **Estrés en el sano:** menos cetonas (+0,09): fuera de la franja de «cerca de la cetosis».
- **Corticoides, resistencia y tipo 2:** las cetonas salen «=» (0), no «↓». Con corticoides el depósito de glucógeno se llena más (+0,34).
- **Enfermedad renal:** la insulina sube algo sin que el páncreas fabrique más (+0,08) y la glucosa de la tipo 2 queda algo más baja que sin ella (+0,32 frente a +0,35).
- **Comida en el sano:** la glucosa sube algo menos (+0,22) porque el músculo capta más.
- **Glucagón:** abre sobre todo el grifo del glucógeno; con el depósito vacío no puede.
- **Rueda del déficit por debajo de 0,2:** no mueve nada en ayunas (ya es así hoy): solo se nota tras comer. La ficha lo dirá.
- **Mapa:** nombres nuevos de las zonas; «Cetoacidosis» pide cetonas por encima de 0,35 y bicarbonato bajo.
- **Relaciones:** 61 (55 nuevas: 401–449, 492–496 y 499). **Casos:** los mismos 15 (19 filas), con cinco flechas más anchas y ninguna celda pendiente. **Supuestos pendientes:** solo queda C40, que la fase G6 trae ya con frase.

## Límites de esta revisión

- **El prototipo no es la calibración.** Tres semillas de una búsqueda corta (unas 600 evaluaciones cada una) sin poda. Demuestra que todo cabe junto y con margen; los pesos finales son de la fase G3b.
- **Las ruedas de ensayo son mías y simples.** Sirven para ver si la estructura deja pasar las lecciones, no para predecir los valores de la fase G6 y la fase G7. No he probado «Horas» ni la sesión de verdad («Antes · Durante · Al terminar»): la sesión de ensayo es una rueda en «minutos».
- **No he repetido el prototipo de `propuesta-g6.md`** sobre la base nueva; sus cifras (F1–F10) son con la base de hoy.
- **El reparto hígado–músculo tras comer sigue descompensado** (−0,67 frente a −0,25) también con la 429 en 0,7. Igualarlo pide bajar la 426 y la 422 y volver a calibrar la tipo 2: no lo he intentado.
- **En «minutos» la 423 pesa más que la 416 sobre la glucosa** (0,7 × 0,87 frente a 0,3 × 0,8), al revés que en 21824265. El nodo `phg` tiene un solo par de pesos para todas las escalas. G9 arregla el grifo (la glucogenólisis), no el reparto.
- **El glucagón del sano con estrés** sale normal o algo bajo (−0,10); en la clínica sube. La tabla lo acepta y no lo he tocado.
- **El modulador 499 multiplica los dos tramos de la 439**: con poca insulina y el glucagón algo bajo (caso 5: −0,43 y −0,04) también refuerza el freno, y las cetonas del caso 5 bajan de +0,11 a +0,06. Es pequeño y va a favor de R9, pero no es fisiología: si molesta, la 439 se parte en dos relaciones (una por tramo) y la 499 modula solo la de arriba.
- **R18 y R20 se han probado como límites de la búsqueda** (416 ≥ 0,8 y 429 ≥ 0,7) y con las ruedas de ensayo, no como tests escritos.
- **No sé por qué la enfermedad renal sola no converge con amortiguación 0,3.** No afecta: la banda es 0,1–0,2.
- Las frases nuevas son del resumen. 21824265 resume sobre todo trabajo en perros.
- No se ha tocado código, datos, tests, la propuesta ni `propuesta-g6.md`.

## Cambio de sesión

- **Edu decide** sobre la tabla «Decisiones» (sobre todo G6, G7, G9, G10 y G12, que cambian valores de los casos y obligan a regenerar la instantánea de la glucemia).
- **La fase G3b** (aplicar, recalibrar, regenerar la instantánea y los documentos), con Opus 5.5, antes de escribir código de la fase G6.
- **La revisión de `propuesta-g6.md`**, con Fable 5.2, después de la fase G3b o con este documento delante: las notas de G21 son suyas.
- **La fase G5** puede empezar ya con los nombres de G23 y las fórmulas de G25; los valores del dibujo, con la base de la fase G3b.
- **CLAUDE.md, `cambios-contenido.md`, `calibracion.md` y el plan no se han tocado**: los actualiza la coordinadora cuando Edu decida.
