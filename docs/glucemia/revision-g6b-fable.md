# Glucemia, diabetes y ejercicio — Revisión de Fable 5.2 de la G6c: calibración (K1–K13), textos (W1–W40) e interfaz (D1–D7)

28 nov 2026 · fase G6d · revisión de la calibración de los tratamientos (`docs/glucemia/calibracion.md`, sección «G6c»; `docs/glucemia/cambios-contenido.md`, apartado «G6c») y de sus textos tal como quedan en la interfaz (`docs/glucemia/revision-fichas.md`, «Fase G6c (SIN REVISAR)»; `src/temas/glucemia/fichas.ts`, `vista.ts`, `casos-tratamiento.ts` e `index.ts`; capturas de `docs/glucemia/capturas-g6/`). No se ha tocado código, datos ni otros documentos. **Lo marcado [MODELO] cambia contenido docente** (un peso, una dosis de un caso o una celda); **[TEXTO]**, solo redacción. Gravedad: **[ERROR]** (dice algo que no es o que el simulador no hace), **[MEJORA]** y **[ESTILO]**. Cada decisión lleva la opción principal y, si la hay, la alternativa. **Aprobada por Edu el 28 nov 2026 con las opciones principales** y aplicada en la G6e (3 dic 2026; `calibracion.md`, sección «G6e»).

## Resumen

- **La G6c aplicó bien la revisión anterior.** He repasado J1–J29 contra el código: listas de la 402 y la 419, la 460 sobre la 404 y la 498, la 464 nueva, los atados (450 = 451, 452 = 453, 497 = 431, 498 = 404), los avisos que leen el mapa y los márgenes. Todo está como se decidió, con sus tests (180 pasan). **S1 fuera del modelo es correcto** (K7).
- **La calibración se aprueba, con tres retoques pequeños de casos [MODELO]** que quitan tres resultados del filo sin tocar ninguna lección:
  1. **Caso 44b (K6):** con la mitad de la insulina la tipo 1 **ya está en cetoacidosis sin la infección** (cetonas +0,47, bicarbonato −0,32). El caso no enseña «menos insulina + infección». Con la basal al 50 % (en vez del 35 %), la partida es cetosis sin acidosis y la infección la lleva a cetoacidosis.
  2. **Caso 21a (K4):** la glucosa oral (468) de 0,6 a 0,75. Una toma deja la glucemia en −0,26 («Hipoglucemia», con margen) en vez de −0,31, a 0,009 del cambio de grado.
  3. **Caso 42a (K5):** la sulfonilurea al 85 %. Queda en −0,27 en vez de −0,300, que hoy cae en «importante» por 0,0002.
- **La 414 en 0,55 es defendible** (K2) y **«↓ o ↓↓» en los casos 19, 23 y 25b se acepta** (K3): el titular es el aviso, y «Hipoglucemia importante» (≤ −0,3) cae casi siempre dentro de «↓». Arreglarlo con más bolo rompe los casos 21 y 22b.
- **El caso 34 se cierra como límite, sin pendientes** (K7): no hay peso que lo arregle sin S1, y el motivo de fondo es otro: la HbA1c del simulador solo ve la glucosa de ayunas y el agonista de GLP-1 baja sobre todo la de después de comer.
- **Textos: 6 errores (en 9 de las 40 entradas) y 31 mejoras o retoques.** Los errores:
  1. La ficha del agonista de GLP-1 dice que «en ayunas no sube la insulina». Lo que dicen las fuentes es que la potencia **cuando la glucosa está alta**; lo de «solo con la comida» es una simplificación del simulador y hay que decirla como límite (W13, W14).
  2. El caso 25 dice que «la insulina que cierra las cetonas es más de la que la glucosa aguanta sola», y en el simulador el caso 24 las cierra con menos insulina y sin hipoglucemia (W7, W29).
  3. El caso 30 dice «La misma glucosa más baja que con la sulfonilurea» (se lee al revés) y contrapone la insulina, que sube en los dos casos (W3, W31).
  4. El caso 44 dice «con la mitad, cetoacidosis» como si fuera la infección (K6, W37).
  5. La ficha de la insulina basal manda «consultar» a quien ha dejado la insulina y respira deprisa: eso es una urgencia (W5).
  6. Las fichas dan las dosis como «0,7» o «(0,6)» y la rueda las enseña como «70 %» (W1).
- **Lo que más ayuda al alumno y hoy falta (W23):** los casos con «segunda situación» (21, 22, 25, 28, 37, 38, 42 y 44) no dicen qué rueda girar para verla, y la interfaz no tiene selector de filas.
- **«En la consulta de fisioterapia»:** el tono es prudente y sin cifras. Propongo retoques en ocho de los nueve (W5, W8, W9, W11, W16, W17, W18, W22): urgencia donde la hay, qué hacer sin glucómetro, y **cuatro frases del supuesto S5 pasan a tener fuente** (apartado 5).
- **Interfaz:** la jeringa no se reconoce, ni en el móvil ni en el escritorio (D1), el rótulo «sin células β · inyectada» se lee mal (D2) y `revision-fichas.md` está sin regenerar (D3).
- **Fuentes nuevas, cotejadas:** 16 frases de 8 artículos, 16 de 16 en el resumen de PubMed (apartado 5).
- **Instantáneas:** las de los casos 1–15 y las de los otros temas no cambian. La de los casos 16–44 (`glucemia-tratamientos.json`) **hay que regenerarla si se aceptan K4, K5 o K6**, y solo cambian las filas 21a, 21b, 42a y 44b (K13).

## Cómo lo he comprobado

- **Motor real y modelo calibrado de la rama** (`glucemia`, commit `4a0b91f`), con `npx tsx` y scripts desechables fuera del repositorio. He vuelto a sacar los valores de las 42 filas de los casos 16–44 (todos los nodos, avisos y nombre del mapa) y coinciden con la tabla de `calibracion.md`.
- **Variantes** de dosis y de pesos (414, 461, 468) sobre una copia del modelo en memoria, también con la amortiguación en 0,1 y 0,2. Los números entre paréntesis son valores del modelo (−1 a +1).
- **Tests:** `glucemia-tratamientos`, `instantanea-glucemia` e `instantanea-glucemia-tratamientos` pasan (180 tests). No he pasado la rejilla de convergencia entera con las variantes: es tarea de quien aplique K4–K6 (no tocan ninguna relación de un lazo; la 468 es una entrada).
- **Capturas** de `capturas-g6/`: caso 19 (escritorio y móvil), pestaña «Tratamientos» en «Horas» (escritorio y móvil), caso 37 (mapa del móvil) y ficha de la insulina basal (móvil).
- **Fuentes:** `/tmp/claude-0/g1s/cotejar-g1.mts` con E-utilities (`NODE_USE_ENV_PROXY=1`).

## 1. Calibración

### K1. La G6c aplicó la revisión como se decidió: se aprueba

Comprobado en el código y con los tests: J1 (`tratamientosEnPartida`, los cuatro «solo en Horas» por el dato), J3 (comida y estrés, desencadenantes), J4 y J5 (402 = 403, 404, 405, 411, 498, 463; 419 = 416, 417, 466), J6 (460 sobre la 404 y la 498), J7 (464 con `soloNegativo`), J8 (455 en 0,1; 456 en 3; 443 en 2), J9, J12–J16, J18–J21. Lo que la G6c cambió por su cuenta (la 414 a 0,55, la 463 a 0,9, las celdas «o», el caso 44 y S1) va en K2–K8.

- **Principal:** aprobada.

### K2. La 414 (glucemia → adrenalina) en 0,55: se queda

| 414 | Caso 19: glucemia | Caso 19: adrenalina | Caso 20: glucemia | Caso 25b | Caso 23 |
| --- | --- | --- | --- | --- | --- |
| 1 (base) | −0,468 | +0,31 | −0,206 | −0,438 | −0,460 |
| 0,6 (propuesta) | −0,495 | +0,20 | −0,212 | −0,463 | −0,479 |
| **0,55** | −0,499 | +0,19 | −0,212 | −0,466 | −0,481 |

Entre 0,6 y 0,55 no cambia nada que se vea: la adrenalina del caso 19 sigue en «↑» (a 0,04 del corte) y la glucemia se mueve 0,004. El motivo (dos simulaciones de la rejilla sin converger con 0,6) es bueno, y 0 fallos en 8928 simulaciones vale más que 0,015 de adrenalina. El umbral −0,15 de la relación es el de las fuentes (los sistemas de defensa saltan antes que los síntomas, 8447379).

- **Principal:** 0,55.
- **Coste, para saberlo:** en una hipoglucemia de primer grado la adrenalina sale «=» (caso 20: +0,03; caso 21a: +0,09). Ningún texto dice lo contrario.

### K3. Casos 19, 23 y 25b con «↓ o ↓↓»: se acepta

Valores: −0,4988, −0,4811 y −0,4660. En la captura el caso 19 enseña «glucosa ↓» junto a «Hipoglucemia importante». Con la amortiguación en 0,1 sale −0,503 («↓↓»): la flecha del caso 19 está en el filo y cambiará con cualquier retoque.

No es un problema, por dos motivos. El aviso «importante» empieza en −0,3, que está dentro de «↓» (−0,15 a −0,5): «↓» con «importante» es lo normal, y pasa igual en los casos 21a, 23, 25b y 42a. Y ningún texto de estos casos nombra la flecha.

He probado subir el bolo sin comer para dejar el caso 19 en «↓↓» limpio:

| Bolo | Caso 19 | Caso 21b (dos tomas) | Caso 22b |
| --- | --- | --- | --- |
| **40 %** | −0,499 | −0,096 | −0,267 |
| 42 % | −0,514 | −0,117 | −0,282 |
| 45 % | −0,534 | **−0,145** (no sale de la hipoglucemia) | **−0,305** (cambia de grado) |

- **Principal:** se queda «↓ o ↓↓». **Regla de redacción:** ningún texto de los casos 19, 23 y 25 nombra la flecha de la glucosa (hoy se cumple).
- **Alternativa:** bolo al 45 % solo en el caso 19. Los casos 21 y 22b dejarían de ser «la hipoglucemia del caso 19». No lo recomiendo.

### K4. Caso 21a: la 468 (glucosa oral) de 0,6 a 0,75 [MODELO]

Con una toma la glucemia queda en −0,311, a 0,009 del cambio de grado (entre −0,309 y −0,318 según la amortiguación). El margen de 0,03 de J20 para lo que decide un aviso no se cumple, y por eso la G6c dejó el grado sin fijar. Se arregla con un peso que solo usa este caso:

| 468 | 21a (una toma) | 21b (dos tomas) | Sano con dos tomas |
| --- | --- | --- | --- |
| **0,6 (hoy)** | −0,311 («importante» por 0,009) | −0,096 | +0,18 |
| 0,7 | −0,278 (margen 0,022) | −0,012 | +0,22 |
| **0,75** | **−0,261** («Hipoglucemia», margen 0,039; con la amortiguación en 0,1 y 0,2: −0,268 y −0,259) | +0,031 | +0,23 |
| 0,8 | −0,244 | +0,073 | +0,25 |

La lección queda más limpia: **una toma saca del grado importante, pero sigue en hipoglucemia; con dos, sale.** La equivalencia en gramos ya era un supuesto (S3).

- **Principal:** 468 en 0,75; caso 21a con `avisoHipoglucemia: 'hipoglucemia'` fijo; textos W21 y W26.
- **Alternativa:** dejarlo como está, con el grado sin fijar.

### K5. Caso 42a: la sulfonilurea al 85 % [MODELO]

Hoy, −0,3002: «importante» por 0,0002. La otra fila (basal al 40 %) da −0,21. El alumno ve «importante» con la sulfonilurea e «Hipoglucemia» con la insulina y saca una conclusión que el caso no pretende (y que depende del cuarto decimal).

| Sulfonilurea | Glucemia | Péptido C |
| --- | --- | --- |
| 100 % | −0,300 | +0,47 |
| 90 % | −0,277 (margen 0,023) | +0,44 |
| **85 %** | **−0,265** (margen 0,035; igual con la amortiguación en 0,1 y 0,2) | +0,41 («↑») |
| 80 % | −0,253 | +0,39 |

- **Principal:** caso 42a con la sulfonilurea en 0,85 y el grado fijo («Hipoglucemia» en las dos filas). La 463 no se toca (el caso 29 la necesita en 0,9).
- **Alternativa:** dejarlo, con el grado sin fijar.

### K6. Caso 44: el cambio por J1 está bien; la fila 44b no enseña lo que dice [MODELO]

**44c con un suplemento de rápida, de acuerdo.** Con la basal en la partida no se podía subir «encima», y el suplemento de rápida es mejor lección que la que yo propuse (+0,16 de glucemia y +0,09 de cetonas, sin hipoglucemia). **44b con la partida aguda, también de acuerdo** en la forma.

El problema es la dosis de 44b:

| Basal (tipo 1) | Sin infección, unos días | Con la infección (estrés 0,7) |
| --- | --- | --- |
| 35 % (hoy, «la mitad») | glucemia +0,51, cetonas +0,47, bicarbonato **−0,32: ya es cetoacidosis** | +0,68, +0,61, −0,59 |
| 45 % | +0,44, +0,35, 0 (en el filo) | +0,64, +0,54, −0,47 |
| **50 %** | **+0,38, +0,26, 0: cetosis sin acidosis** | **+0,61, +0,49, −0,35: cetoacidosis** |
| 70 % (44a) | +0,06, +0,04, 0 | +0,46, +0,30, 0 |

Con la mitad de la insulina la cetoacidosis sale sola, sin infección: la fila 44b repite el caso 4 con menos déficit. Con el 50 % las tres filas se ordenan: la insulina de siempre aguanta la infección con cetosis; **algo menos de insulina, que sola no acidifica, con la infección sí**; y un suplemento la controla. Los valores no cambian con la amortiguación en 0,1 y 0,2 (tercer decimal). Márgenes: cetonas a 0,14 del umbral de la acidosis, glucemia a 0,11 del corte de la euglucémica y la partida a 0,09 de la acidosis.

- **Principal:** 44b con la basal en 0,5 («lleva unos días poniéndose menos porque no come»); celda bicarbonato «↓» y `avisoCetonas: 'cetoacidosis'`; **comparación nueva:** esa partida sin la infección no tiene cetoacidosis (cetonas < 0,35). Textos en W4 y W37.
- **Alternativa:** dejar el 35 % y decir en el texto que con la mitad hay cetoacidosis también sin infección.
- **Para saberlo (S6):** con el estrés en 1, la fila 44a queda en cetonas 0,351 y bicarbonato −0,002, justo en el umbral. El 0,7 del caso sigue siendo necesario.

### K7. Caso 34 y S1: S1 se queda fuera y el caso se cierra como límite

**S1 fuera del modelo: de acuerdo.** Lo propuse como simplificación a favor del mensaje seguro, pero tiene un artículo en contra (20207828), y la alternativa aplicada conserva el mensaje (la tipo 1 sin insulina con el agonista sigue en cetoacidosis, con test). Además deja ver algo cierto: sobre la tipo 1 tratada el agonista baja algo la glucemia (de +0,06 a −0,11, sin hipoglucemia).

**No hay peso que meta el caso 34 sin S1.** He probado la 461:

| 461 | Caso 34 − caso 7 (glucemia; HbA1c) | Tipo 1 sin insulina con GLP-1 (cetonas; bicarbonato) | Sano con los tres fármacos |
| --- | --- | --- | --- |
| **0,3** | −0,091; −0,083 | +0,49; −0,36 | −0,148 |
| 0,33 | −0,100; −0,091 | +0,42; −0,19 | **−0,151 (entra en la hipoglucemia)** |
| 0,35 | −0,106; −0,097 | +0,36; **−0,02 (deja de ser cetoacidosis)** | −0,154 |

**Y el 0,1 no era el número correcto.** La HbA1c del simulador sale de la glucosa de ayunas en estado estable; las comidas no cuentan. El agonista de GLP-1 baja sobre todo la glucosa de después de comer (caso 33: de +0,70 a +0,47). En los pacientes baja la HbA1c al menos como los demás («a similar, if not superior, effectiveness for HbA1c reduction», 33068776); aquí es el que menos la baja (0,08, frente a 0,11 de la metformina y 0,18 del iSGLT2). Es un límite de estructura, y hay que decirlo.

- **Principal:** las dos comparaciones del caso 34, a 0,07 y sin `pendiente`; test de límite «el agonista de GLP-1 baja la glucemia de ayunas de la tipo 2 menos de 0,1»; el límite, en la ficha (W14) y en el caso (W15, W33). Sin celdas pendientes en el tema.
- **Alternativa:** aceptar S1 (la 461 en 0,5 dentro de la 402). El caso cabe, pero el modelo dice algo que un artículo contradice.

### K8. El sano con los tres fármacos: margen 0,002, anotado

Metformina, iSGLT2 y agonista de GLP-1 a dosis plena en una persona sana: −0,148. El test exige que no baje de −0,15. No es un caso ni un paciente, y está declarado como límite, pero **es lo primero que se romperá** cuando la fase G7 retoque algo.

- **Principal:** se queda. Si se rompe, se ajusta la 464 (su intensidad es el supuesto S2), no las relaciones de los fármacos.

### K9. Las demás celdas «o» y los márgenes: se quedan

- **Caso 24, glucemia «= o ↑»** (+0,163; +0,154 con la amortiguación en 0,1): bien, el texto no nombra la flecha.
- **Caso 28b, lactato «↑ o ↑↑»** (+0,506): bien como celda, pero «Qué mirar» dice «el lactato llega a ↑↑». El texto no puede colgar de 0,006 (W30).
- **Casos 29 (insulina y péptido C +0,52) y 33 (glucagón −0,485):** bien.
- **Caso 27 con 0,09:** de acuerdo; subir la 454 rompe la regla de J7.
- **Casos 18 y 35** (+0,171 y +0,174, a 0,02 de «=»): los textos dicen «sube como en una persona sana» y «baja», que valen a los dos lados.

### K10. La 463 en 0,9, la 443 en 2, la 455 y la 456, la 497: se quedan

Sin cambios. La acidosis láctica del caso 28b sale del lactato (bicarbonato −0,21, y 0 en 28c y 28d), como debe.

### K11. La rueda de la basal al 35 % cambia de nombre entre «Días» y estado estable

La tipo 1 con la basal al 35 % da glucemia +0,497 en estado estable («Cetoacidosis con la glucosa poco alta», aviso euglucémico) y +0,512 en «Días» («Cetoacidosis»). No es un caso si se acepta K6; si no, la partida de 44b está en ese filo.

- **Principal:** nada que cambiar con K6. Sin K6, otro motivo para no usar el 35 %.

### K12. Lo que la G6c dejó como límite: de acuerdo

Las cetonas sin inercia, el techo del glucagón, el depósito que gasta de más, el agonista de GLP-1 con insulina o sulfonilurea (sano con sulfonilurea: de −0,30 a −0,36), la enfermedad renal fuera de «Días» y el sano con iSGLT2 y ayuno (cetonas +0,31 frente a +0,24 sin él). Todos están en las fichas. Se añade el de K7.

### K13. Instantáneas

- **Casos 1–15 (`glucemia.json`) y los otros tres temas: no cambian** con nada de esta revisión (los tratamientos valen 0 y la 468 solo actúa con la glucosa oral).
- **Casos 16–44 (`glucemia-tratamientos.json`): hay que regenerarla si se aceptan K4, K5 o K6**, con el visto bueno de Edu. Solo deben cambiar las filas 21a y 21b (K4), 42a (K5) y 44b (K6). Conviene comprobarlo antes de guardar: el resto, diferencia 0.
- Los textos (W) y la interfaz (D) no tocan ninguna instantánea.

## 2. Textos

Los textos van bien de tono: frases cortas, sin cifras de laboratorio, las reglas de la revisión anterior se cumplen (nunca «grave» para el segundo grado, «gasta parte del depósito», «quizá» con el alcohol, las cetonas que en el paciente tardan más, el iSGLT2 que tapa la glucosa en la tipo 1). Lo que sigue es lo que no cuadra con el simulador, con las fuentes o con la prudencia en una consulta. Todo es [TEXTO] salvo que se diga.

### 2.1 Fichas de los nueve tratamientos

| # | Dónde | Texto actual | Texto propuesto | Motivo |
| --- | --- | --- | --- | --- |
| W1 | **[ERROR]** Todas las fichas y notas: las dosis | «0,7 repone lo que falta», «El bolo (0,6)», «un bolo menor (0,25)», «Más insulina (1)», «Poca (0,2)», «un suplemento de rápida (0,2)» | «el 70 % de la rueda», «El bolo (60 %)», «un bolo menor (25 %)», «Más insulina (100 %)», «Poca (20 %)», «un suplemento de rápida (20 %)» | La rueda y la ficha enseñan la dosis como «70 %» (captura de la ficha de la basal). El alumno no encuentra «0,7» en ningún mando. Las causas se enseñan con el número de la rueda («+1»): esas se quedan |
| W2 | [MEJORA] Insulina basal, «Qué es» | «…La rueda no tiene «dosis plena»: la insulina se ajusta. En este simulador, 0,7 repone lo que falta en la tipo 1.» | «…La rueda no tiene «dosis plena»: la insulina se ajusta a cada persona. En este simulador, el 70 % repone lo que falta en la tipo 1; con más, hipoglucemia.» | Con el 90 % la tipo 1 queda en −0,27, con aviso. Conviene decirlo donde se explica la rueda |
| W3 | **[ERROR]** Insulina basal, «En este caso», caso 30 | «Baja la glucosa como la sulfonilurea del caso 29, pero sube mucho la insulina sin subir el péptido C.» | «Baja la glucosa como la sulfonilurea del caso 29. La insulina sube en los dos; el péptido C, solo con la sulfonilurea: aquí la insulina de más es inyectada.» | El «pero» contrapone la insulina, y sube en los dos (+0,52 en el 29 y +0,67 en el 30). Lo que los separa es el péptido C (+0,52 frente a 0) |
| W4 | [MEJORA] Insulina basal, caso 44 (con K6) | «En 44a y 44c, la de siempre; en 44b, la mitad desde hace unos días: cetoacidosis.» | «En 44a y 44c, la de siempre. En 44b, menos desde hace unos días (50 %): sola da cetosis; con la infección, cetoacidosis.» | K6 |
| W5 | **[ERROR]** Insulina basal, «En la consulta» | «Da menos hipoglucemias que la rápida, pero las da: si la dosis es más de la que hace falta […] Si la ha dejado y tiene náuseas, mucha sed o respira deprisa, no hay sesión: que mida las cetonas y consulte.» | «También da hipoglucemias: si la dosis es más de la que hace falta, si ha comido menos o con el ejercicio, también horas después y por la noche. Pregunta si le han cambiado la dosis hace poco. En la tipo 1 no se deja nunca, tampoco los días que está enfermo o no come: la cetoacidosis de quien ya está diagnosticado suele venir de dejar la insulina o de ponerse poca durante una enfermedad. Si la ha dejado o se ha puesto menos y tiene náuseas, vómitos, mucha sed o respira deprisa, no hay sesión: puede ser una cetoacidosis, que es una urgencia. Que mida las cetonas si puede y vaya a urgencias.» | (1) «Menos que la rápida» es una comparación sin fuente. (2) Náuseas y respiración rápida tras dejar la insulina son una cetoacidosis mientras no se demuestre otra cosa: «consulte» se queda corto, y el aviso del propio simulador dice «es una urgencia». (3) «O se ha puesto menos» es el caso 44b |
| W6 | [MEJORA] Insulina basal, aviso | «…en la tipo 1 la basal no se deja: sin ella, cetosis en horas o días (caso 44).» | «…en la tipo 1 la basal no se deja: sin ella, cetoacidosis en días (caso 4); con menos de la que hace falta y una infección, también (caso 44).» | En el caso 44 la insulina no se deja: se pone la de siempre o menos. El caso de «sin ella» es el 4 |
| W7 | **[ERROR]** Insulina rápida, caso 25 | «Más insulina (1): para las cetonas hace falta más de la que la glucosa aguanta sola.» | «Más insulina (100 %), la que hace falta mientras las cetonas del paciente tardan en bajar: es más de la que la glucosa aguanta sola.» | En el simulador las cetonas ya se normalizan con el 60 % del caso 24, sin hipoglucemia (cetonas +0,11, glucemia +0,16). La frase actual se lee como un hecho del simulador y el alumno ve lo contrario un caso antes. Lo cierto es lo del paciente (21255074) |
| W8 | [MEJORA] Insulina rápida, «En la consulta» | «…La hipoglucemia de quien lleva insulina es más honda y puede avisar menos: la insulina inyectada no baja cuando baja la glucosa y el glucagón no responde.» | «Las horas que siguen al bolo son las de más riesgo, más si ha comido menos de lo previsto o si hace ejercicio con ese bolo todavía actuando: quien entrena después de comer suele tener que bajar el bolo de esa comida, y eso lo pauta su equipo de diabetes. Antes de empezar, tres preguntas: cuándo se puso la última dosis, qué ha comido y cuánto marca ahora. Ten glucosa a mano y que lleve la suya. La hipoglucemia de quien lleva insulina es más honda: la insulina inyectada no baja cuando baja la glucosa y el glucagón no responde. Y puede no avisar: tras hipoglucemias recientes la adrenalina responde menos y faltan el temblor y el sudor. Si en la sesión lo notas torpe, confuso o irritable, para y mide.» | La causa que se da (la insulina no baja, el glucagón no responde) explica «más honda», no «avisa menos»: lo que quita el aviso es la respuesta de adrenalina, que baja tras hipoglucemias recientes (12766131, dos frases nuevas). «Lo pauta su equipo» evita que el fisioterapeuta ajuste el bolo. La última frase es consejo propio (S5) |
| W9 | [MEJORA] Metformina, «En la consulta» | «…Puede dar molestias digestivas, sobre todo al empezar: si llega con ellas, pregúntalo…» | «Sola no da hipoglucemia: no sube la insulina. A dosis normales tampoco sube el lactato. Lo más frecuente son la diarrea y las náuseas; por eso se empieza con poca dosis y se sube despacio. Si llega con ellas, pregúntalo antes de una sesión intensa. La acidosis láctica es rara y pide dos cosas a la vez: riñón enfermo y un segundo golpe, como una infección grave, vómitos o deshidratación. En esos días su médico suele retirarla un tiempo, y no es momento de ejercicio.» | Deja de ser supuesto: 27987248 (dos frases) |
| W10 | [ESTILO] iSGLT2, «Qué es» | «…(dapagliflozina, empagliflozina): aquí, la glucosa que sale por la orina.» | «…(dapagliflozina, empagliflozina). Aquí interesa por la glucosa que saca por la orina.» | La frase no tiene verbo y no se entiende |
| W11 | [MEJORA] iSGLT2, «En la consulta» | «…Lo más frecuente son las infecciones genitales por hongos; las de orina son raras. […] Con náuseas, vómitos o malestar (también dolor de barriga, cansancio que no es el suyo o respiración rápida), sin sesión, y que le midan las cetonas. En esos días suele retirarse un tiempo.» | «Orina glucosa y, con ella, más agua: que beba, y cuidado con el calor y con levantarse deprisa en personas mayores. Lo más frecuente son las infecciones genitales por hongos (picor o escozor se consultan); las de orina son mucho menos frecuentes. Solo no da hipoglucemia; con insulina o sulfonilurea, sí. Lo importante para ti: si está enfermo, vomita, lleva días comiendo muy poco o va a operarse, la glucosa normal no tranquiliza: las cetonas pueden estar altas con la glucosa casi normal. Con náuseas, vómitos, dolor de barriga, cansancio que no es el suyo o respiración rápida, no hay sesión y que le midan las cetonas ese mismo día: puede ser una urgencia. En esos días suele retirarse un tiempo; lo decide su médico.» | (1) Falta el plazo: «que le midan las cetonas» sin «hoy» se queda en un consejo. (2) La ficha del mismo fármaco en la insuficiencia cardíaca dice «son más frecuentes las infecciones genitales y de orina» (34449189) y esta, «las de orina son raras» (26513131): las dos tienen fuente, pero el alumno lee dos cosas. «Mucho menos frecuentes» vale para las dos. (3) «Lo decide su médico»: que no lo retire el paciente por su cuenta |
| W12 | [ESTILO] iSGLT2, aviso | «…(casos 37 y 38). Límites del simulador: cuenta dos veces la glucosa que sale por la orina (declarado); no tiene agua ni volumen…» | «…(casos 37 y 38b). Límites del simulador: no tiene agua ni volumen, así que la deshidratación no se ve; en la tipo 1 el iSGLT2 tapa la glucosa, pero no sube las cetonas (caso 37); y el sano con iSGLT2 y días de ayuno también hace cetonas: pasa en personas sin diabetes, pero no es lo habitual.» | «Cuenta dos veces… (declarado)» es una nota de calibración: el alumno no puede hacer nada con ella (está en `calibracion.md`). El 38a es cetosis, no cetoacidosis |
| W13 | **[ERROR]** Agonista de GLP-1, «Qué hace» | «Potencia la insulina que pide la comida (el efecto incretina), frena el glucagón con la glucosa alta o normal y vacía el estómago más despacio. En ayunas no sube la insulina: solo, no da hipoglucemia. Sin célula β no tiene insulina que potenciar.» | «Potencia la insulina cuando la glucosa está alta (el efecto incretina), frena el glucagón con la glucosa alta o normal y vacía el estómago más despacio. Con la glucosa normal o baja no sube la insulina: solo, no da hipoglucemia. Sin célula β no tiene insulina que potenciar. En el simulador solo potencia la insulina de la comida (mira el aviso).» | Lo que dicen las fuentes es «augmentation of hyperglycemia-induced insulin secretion» (33068776): depende de la glucosa, no de la comida. En la tipo 2 con la glucosa alta en ayunas, el agonista sí sube la insulina de ayunas. «Solo con la comida» es la simplificación de J6 (por la convergencia) y tiene que ir como límite |
| W14 | **[ERROR]** Agonista de GLP-1, aviso | «Un error frecuente: «baja la glucosa porque sube la insulina». Sube la insulina de la comida, no la de ayunas: solo no da hipoglucemia (caso 41). Límites del simulador: no baja el peso ni la resistencia (un tratamiento no mueve una causa); añadido a la insulina o a la sulfonilurea…» | «Un error frecuente: «sube la insulina como una sulfonilurea». La sube solo cuando la glucosa está alta: solo, no da hipoglucemia (caso 41).<br><br>Límites del simulador: solo potencia la insulina de la comida; en los pacientes baja también la glucosa de ayunas, y por eso aquí la glucosa de ayunas y la HbA1c bajan menos de lo que bajan de verdad (caso 34). No baja el peso ni la resistencia. Añadido a la insulina o a la sulfonilurea frena de más el glucagón en la hipoglucemia, que en las personas se conserva. Y en la tipo 1 frena algo el glucagón, pero no quita la cetoacidosis: no sustituye a la insulina.» | W13 y K7. «Un tratamiento no mueve una causa» es jerga del motor. Fuente del límite: «more profound effects on overnight and fasting plasma glucose and HbA1c» (33068776, frase nueva) |
| W15 | [MEJORA] Agonista de GLP-1, caso 34 | «En ayunas frena el glucagón: el hígado suelta menos glucosa.» | «En ayunas, en el simulador, solo frena el glucagón: el hígado suelta algo menos glucosa y la HbA1c baja poco. Su efecto mayor está en la comida (caso 33).» | K7 |
| W16 | [MEJORA] Agonista de GLP-1, «En la consulta» | «Por sí solo no da hipoglucemia; con insulina o sulfonilurea puede haberlas. Al empezar o al subir la dosis puede dar náuseas y quitar el hambre: puede llegar a la sesión habiendo comido muy poco; pregúntalo. Con el peso que se pierde…» | «Por sí solo no da hipoglucemia; con insulina o sulfonilurea puede haberlas, y a veces hay que bajarles la dosis: eso es cosa de su médico. Lo más frecuente son las náuseas, y quita el hambre: puede llegar a la sesión habiendo comido muy poco; pregúntalo. Si lleva días con vómitos o diarrea y apenas bebe, no es día de sesión y que lo consulte: se deshidrata. Con el peso que se pierde se va también músculo, y el entrenamiento de fuerza ayuda a conservarlo: es el momento de pautarlo.» | Tres frases dejan de ser supuesto (26177483). Añade lo que un fisioterapeuta puede encontrarse y debe frenar: el paciente con vómitos de días. «Al empezar o al subir la dosis» no tiene frase: se quita |
| W17 | [MEJORA] Sulfonilurea, «En la consulta» | «…Pueden durar horas y volver después de corregirlas: tras la glucosa, conviene que coma algo y que no se quede solo. Si se repiten…» | «Da hipoglucemias como la insulina, más en personas mayores, si come poco o tiene enfermedad renal. Pueden durar horas y volver después de corregirlas: tras la glucosa, que coma algo y que no se quede solo; si vuelve a bajar o no remonta, a urgencias. Si se repiten, que lo sepa su médico: no todas las sulfonilureas tienen el mismo riesgo.» | Falta qué hacer si vuelve. La fuente ya está en el aviso: en el hospital la glucosa se mantiene «for 1 or more days […] until […] all drug effects have worn off» (2645125) |
| W18 | [MEJORA] Glucagón de rescate, «En la consulta» | «Para quien no puede tragar, está confuso o ha perdido el conocimiento: nada por boca, de lado, glucagón (nasal o inyectado) si lo lleva y sabes usarlo, y 112. […] Cuando despierte, que coma: el efecto se agota.» | «Para quien no puede tragar, está confuso o ha perdido el conocimiento: llama al 112 o que llame alguien, nada por boca, de lado, y glucagón (nasal o inyectado) si lo lleva y sabes usarlo. En la hipoglucemia por insulina funciona. Funciona peor si lleva días comiendo muy pocos hidratos y quizá tras beber alcohol, y se queda corto con mucha insulina actuando. Puede dar náuseas y vómitos: por eso, de lado. Cuando despierte y pueda tragar, que coma: el efecto se agota. Ese día no hay sesión.» | El 112 al final de la lista se lee como lo último que se hace. «Y pueda tragar»: no se da de comer a quien acaba de despertar sin comprobarlo. «Ese día no hay sesión» repite, donde hace falta, lo que dice la ficha de la glucosa oral |
| W19 | [ESTILO] Avisos de las fichas de la basal, la rápida, el iSGLT2, el GLP-1 y el glucagón | Un solo párrafo con «Un error frecuente… Otro… Límites del simulador…» (hasta 90 palabras) | Dos párrafos: los errores frecuentes y, tras una línea en blanco, «Límites del simulador: …» | La ficha ya pinta en dos párrafos un aviso con una línea en blanco (IC5). En el móvil el bloque actual es un muro |
| W20 | [MEJORA] Glucosa oral, «Qué hace» | «Sube la glucosa en minutos. Con una toma de 15 g a veces no basta…» | «Sube la glucosa enseguida. Con una toma de 15 g a veces no basta: se vuelve a medir a los 15 minutos y se repite.» | Dos líneas más arriba dice «Solo actúa en «Horas»»: «en minutos» manda al alumno a la escala «Minutos», donde no hace nada |
| W21 | [MEJORA] Glucosa oral, caso 21 (con K4) | «Una toma (15 g) sube la glucosa, pero con el bolo del caso 19 sigue baja; con dos, sale de la hipoglucemia.» | «Una toma (15 g) saca la glucosa del grado importante, pero con el bolo del caso 19 sigue baja; con dos, sale de la hipoglucemia.» | K4. Sin K4, se queda el texto actual |
| W22 | [MEJORA] Glucosa oral, «En la consulta» | «…Si el glucómetro marca una hipoglucemia, no se empieza ni se sigue la sesión: se trata y se espera. Si ese día ha tenido una hipoglucemia en la que necesitó ayuda de otra persona, lo prudente es no hacer ejercicio.» | «La regla de los 15: 15 g de glucosa (pastillas de glucosa, un vaso de zumo o de refresco con azúcar), medir a los 15 minutos y repetir si sigue baja; después, algo de comer. Si el glucómetro marca una hipoglucemia, no se empieza ni se sigue la sesión: se trata y se espera. Si hay síntomas y no se puede medir, se trata igual. Si ese día ha tenido una hipoglucemia en la que necesitó ayuda de otra persona, lo prudente es no hacer ejercicio.» | Falta el caso más corriente en una consulta: síntomas y ningún glucómetro a mano. Es consejo propio (S5); la fuente más cercana habla del paciente inconsciente (2645125, frase nueva) |

**Glucosa intravenosa:** sin cambios. Está bien dicho que es del hospital y que no es momento de rehabilitación activa.

### 2.2 «Qué mirar» y notas de los casos 16–44

| # | Dónde | Texto actual | Texto propuesto | Motivo |
| --- | --- | --- | --- | --- |
| W23 | [MEJORA] Casos con varias situaciones: 21, 22, 25, 28, 37, 38, 42 y 44 | «(segunda situación)», «(22b)», «(28b)», «(44b, partida aguda)» | Decir qué se gira: 21, «sube la glucosa oral al 100 %»; 22b, «sube la insulina rápida al 40 %»; 25, «quita la glucosa por vena»; 28b, «pasa a «Horas» y sube el estrés agudo a +1» (28c, «quita la metformina»; 28d, «quita la enfermedad renal»); 37, «quita el iSGLT2»; 38b, «sube el déficit de insulina a +0,5»; 42, «quita la sulfonilurea y pon la insulina basal al 40 %»; 44b y 44c, en W37 | La interfaz carga la primera fila del caso y no tiene selector de filas (`src/app/main.ts` no usa `condicion`). «Segunda situación» no dice cómo llegar a ella. He comprobado cada instrucción con el motor |
| W24 | [MEJORA] Caso 16, «Qué mirar» | «…Mira el islote: sigue sin hexágonos y el péptido C en el fondo, pero hay llaves en el hígado, la grasa y el músculo: es la insulina inyectada…» | «La tipo 1 del caso 4 con su insulina basal. Mira el islote: sigue sin hexágonos y el péptido C, en el fondo. La insulina entra por la jeringa, bajo el páncreas, y vuelven las llaves al hígado, la grasa y el músculo. La glucosa, las cetonas y la HbA1c vuelven a lo normal y el punto vuelve a la cruz del mapa. Compara con el caso 4.» | Es el primer caso con la jeringa y no la nombra |
| W25 | [MEJORA] Caso 20, «Qué mirar» | «…Sale el aviso de hipoglucemia, del primer grado.» | «…Sale el aviso «Hipoglucemia», no «Hipoglucemia importante».» | «Primer grado» no aparece en ningún sitio de la interfaz |
| W26 | [MEJORA] Caso 21, «Qué mirar» (con K4 y W23) | «La hipoglucemia del caso 19 con glucosa por boca. Con una toma de 15 g la glucosa sube, pero sigue baja: se vuelve a medir y se repite. Con dos tomas (segunda situación) sale de la hipoglucemia. Después, algo de comer.» | «La hipoglucemia del caso 19 con glucosa por boca. Con una toma de 15 g (media rueda) la glucosa sube y el aviso pasa a «Hipoglucemia»: sigue baja, se vuelve a medir y se repite. Sube la glucosa oral al 100 % (dos tomas): sale de la hipoglucemia. Después, algo de comer.» | K4 y W23. Sin K4, sin la frase del aviso |
| W27 | [MEJORA] Caso 22, «Qué mirar» | «…el grifo del glucógeno se abre del todo y gasta parte del depósito. Con un bolo menor (22a) la glucosa sale de la hipoglucemia. Con el bolo del caso 19 (22b) sube, pero sigue baja…» | «El glucagón de rescate. Mira el hígado: el grifo del glucógeno se abre del todo. Con un bolo menor (22a) la glucosa sale de la hipoglucemia. Sube la insulina rápida al 40 %, el bolo del caso 19 (22b): la glucosa sube, pero sigue baja; con mucha insulina actuando, el glucagón se queda corto. En el simulador una dosis gasta mucho depósito («↓↓»); en la persona, solo una parte. Después, comer.» | El texto dice «gasta parte» y el dibujo enseña el depósito en −0,72 («↓↓»). El límite está en la ficha; aquí tiene que estar donde se ve |
| W28 | [MEJORA] Caso 24, «Qué mirar» | «…Vuelven las llaves, la grasa se cierra…» | «…Vuelven llaves, aunque todavía menos que en el sano, la grasa se cierra…» | La insulina queda en −0,20 («↓»): el dibujo enseña menos llaves que en el sano |
| W29 | **[ERROR]** Caso 25, «Qué mirar» y nota | «La cetoacidosis con más insulina y glucosa por vena. La insulina que cierra las cetonas es más de la que la glucosa aguanta sola: sin la glucosa (segunda situación), hipoglucemia importante. Con ella se sigue con la insulina sin hipoglucemia. El potasio baja.» | **Qué mirar:** «La cetoacidosis con más insulina (100 %) y glucosa por vena. En el paciente las cetonas tardan más que la glucosa: la insulina tiene que seguir cuando la glucosa ya es normal, y esa insulina es más de la que la glucosa aguanta sola. Quita la glucosa por vena: hipoglucemia importante. Con ella se sigue con la insulina sin hipoglucemia. El potasio baja: en el hospital se vigila.» **Nota:** «En el paciente las cetonas tardan más que la glucosa: la insulina tiene que seguir cuando la glucosa ya es normal. Sin glucosa por vena, hipoglucemia; con ella, se sigue con la insulina.» | Como W7: en el simulador el caso 24 cierra las cetonas con menos insulina y sin hipoglucemia. La regla de J22 la escribí yo y se quedó corta: hay que decir que es del paciente. El potasio en −0,16 («↓») merece media frase (21255074, frase nueva: se controlan los electrolitos) |
| W30 | [MEJORA] Caso 28, «Qué mirar» | «…En «Horas», con una infección grave que empieza (28b), el lactato llega a «↑↑» y el bicarbonato baja…» | «…Pasa a «Horas» y sube el estrés agudo a +1, una infección grave que empieza (28b): el lactato sube más y el bicarbonato baja…» | El lactato está en +0,506, a 0,006 de «↑» (K9): el texto no puede nombrar la flecha. Y W23 |
| W31 | **[ERROR]** Caso 30, «Qué mirar» y nota | **Qué mirar:** «…la glucosa baja como con la sulfonilurea, pero sube mucho la insulina y el péptido C no sube («=»)…» **Nota:** «La misma glucosa más baja que con la sulfonilurea, pero la insulina es inyectada: sube mucho la insulina y el péptido C no…» | **Qué mirar:** «La misma diabetes tipo 2 con insulina basal: la glucosa baja como con la sulfonilurea y la insulina sube también, pero el péptido C no sube («=»): la insulina de más es inyectada. El péptido C separa la insulina propia de la inyectada. Compara con el caso 29.» **Nota:** «La glucosa baja como con la sulfonilurea, pero la insulina de más es inyectada: sube la insulina y el péptido C no. Es lo que separa la insulina propia de la inyectada.» | «La misma glucosa más baja que con la sulfonilurea» se lee «más baja que con la sulfonilurea» (es casi igual: +0,20 frente a +0,24). Y lo de W3 |
| W32 | [MEJORA] Caso 31, «Qué mirar» | «…Compara con el caso 20.» | «…Compara con el caso 42: la misma sulfonilurea en una persona sana.» | El caso 20 es un bolo de insulina en el sano (péptido C bajo). La pareja de este caso es el 42a (péptido C alto) |
| W33 | [MEJORA] Caso 34, «Qué mirar» y nota | **Qué mirar:** «…La glucosa baja algo, sin hipoglucemia. Compara con el caso 7.» **Nota:** «En ayunas el agonista de GLP-1 actúa sobre todo frenando el glucagón: el hígado suelta menos glucosa.» | **Qué mirar:** «…La glucosa y la HbA1c bajan algo, sin hipoglucemia. En los pacientes bajan más: el simulador solo cuenta la glucosa de ayunas, y este fármaco actúa sobre todo después de comer. Compara con el caso 7.» **Nota:** «En ayunas, en el simulador, el agonista de GLP-1 solo frena el glucagón: el hígado suelta algo menos glucosa. Su efecto mayor está en la comida (caso 33).» | K7 y W13 |
| W34 | [MEJORA] Caso 37, nota | «…En la tipo 1 se usa con mucha prudencia.» | «…Por este riesgo, en Europa se retiró la indicación de la dapagliflozina en la tipo 1.» | «Con mucha prudencia» sugiere un uso corriente. Fuente nueva: 36262089 |
| W35 | [MEJORA] Caso 38, «Qué mirar» | «…Con menos reserva de célula β (38b), cetoacidosis con la glucosa poco alta. El depósito está vacío (aviso «glucógeno vacío»).» | «…Sube el déficit de insulina a +0,5, menos reserva de célula β (38b): cetoacidosis con la glucosa poco alta. Quita el iSGLT2: con el mismo ayuno hay cetosis, pero la sangre no se acidifica. El depósito está vacío (aviso «glucógeno vacío»).» | Sin el iSGLT2 el 38b queda en cetonas +0,38 y bicarbonato −0,08: es la comparación que enseña que el fármaco es lo que cambia, y hoy no se pide |
| W36 | [MEJORA] Caso 42, «Qué mirar» (con K5 y W23) | «…Con la insulina basal (segunda), las llaves suben sin el islote y el péptido C baja: el páncreas deja de soltar la suya. Es la llave de la hipoglucemia «que no cuadra».» | «Las dos dan una hipoglucemia a una persona sin diabetes. Con la sulfonilurea, el islote suelta insulina y el péptido C sube. Quita la sulfonilurea y pon la insulina basal al 40 %: las llaves suben sin el islote y el péptido C baja; el páncreas deja de soltar la suya. Es la pista de la hipoglucemia «que no cuadra».» | En este dibujo «llave» es la insulina: «la llave de la hipoglucemia» confunde |
| W37 | **[ERROR]** Caso 44, «Qué mirar» y nota (con K6) | **Qué mirar:** «…Con la insulina de siempre (44a), la glucosa y las cetonas suben, sin acidosis todavía: con cetonas altas no se hace ejercicio y hay que medirlas. Con la mitad de la dosis desde hace unos días (44b, partida aguda), cetoacidosis. Con un suplemento de insulina rápida (44c), la glucosa y las cetonas bajan…» **Nota:** «…con la mitad, cetoacidosis…» | **Qué mirar:** «En «Horas», una infección con fiebre que empieza en la tipo 1 tratada. Con la insulina de siempre (44a), la glucosa y las cetonas suben, sin acidosis todavía: hay que medir las cetonas, y con cetonas altas no se hace ejercicio. Añade insulina rápida al 20 %, un suplemento (44c): la glucosa y las cetonas bajan. Ahora quítalo, elige la partida «Desde hace unos días» y baja la basal al 50 % (44b): lleva días poniéndose menos «porque no come», y con la infección hay cetoacidosis. En los días de enfermedad la insulina no se baja ni se deja.» **Nota:** «Una infección en la tipo 1: con la insulina de siempre, la glucosa y las cetonas suben; con un suplemento de insulina rápida, se controla; si llevaba días poniéndose menos, cetoacidosis. En los días de enfermedad la insulina no se baja ni se deja.» | K6. El orden actual («no se hace ejercicio y hay que medirlas») pone el ejercicio delante de medir. «No se baja ni se deja» es lo que enseña el caso. Sin K6: «con la mitad hay cetoacidosis también sin la infección» |

**Sin cambios:** casos 17, 18, 19, 23, 26, 27, 29, 32, 33, 35, 36, 39, 40, 41 y 43. Los he repasado con los valores: lo que dicen es lo que sale (17: +0,71 con glucosuria +0,41; 18: +0,17 frente a +0,24 del sano; 33: +0,47 frente a +0,70 con la insulina en +0,50 y +0,51; 35: el glucagón sube de −0,07 a +0,07 y la producción del hígado de +0,18 a +0,27; 36: +0,23 frente a +0,33 del 14; 43: −0,06 frente a +0,06). Los «En este caso» de las causas, también.

### 2.3 Textos de «Horas» y avisos

| # | Dónde | Texto actual | Texto propuesto | Motivo |
| --- | --- | --- | --- | --- |
| W38 | [MEJORA] «Horas», nota con la partida crónica | «Las horas tras una comida, un bolo o una hipoglucemia. Sus fármacos de cada día ya están en la partida» | «Las horas tras una comida, un bolo o una hipoglucemia. La basal y los fármacos de cada día ya van en la partida» | Casi la misma longitud. Quien lleva insulina no la llama «fármaco de cada día», y la basal es justo la rueda que sorprende al girarla en «Horas» |
| W39 | [MEJORA] «Horas», nota con la partida aguda | «Desde hace unos días: un debut o una descompensación. Sin tratamiento, sigue su curso» | «Desde hace unos días: un debut o una descompensación. La basal y los fármacos de cada día, también desde entonces» | «Sigue su curso» no dice nada que se vea. Lo que hay que saber aquí es lo del caso 44b: la basal que se gira es la de esos días |
| W40 | [MEJORA] Aviso «Cetosis con un iSGLT2» | «Cetonas altas con un iSGLT2. Si además hay náuseas, vómitos, dolor de barriga, cansancio que no es el suyo o respiración rápida, hay que medir las cetonas aunque la glucosa sea normal.» | «Cetonas altas con un iSGLT2 y la glucosa casi normal. En el paciente no se ven: con náuseas, vómitos, dolor de barriga, cansancio que no es el suyo o respiración rápida hay que medirlas aunque la glucosa sea normal. Sin sesión hasta saberlo.» | El aviso dice que las cetonas están altas y después manda medirlas: es circular. Lo que enseña es que el simulador las ve y la consulta no |

**Sin cambios:** los dos avisos de hipoglucemia (bien de orden y de prudencia; «con hipoglucemias repetidas los síntomas pueden faltar» tiene ahora frase, 12766131), «Cetoacidosis», «Cetoacidosis sin la glucosa muy alta», el interruptor de la partida y su ayuda, la nota de los tratamientos fuera de «Horas», la nota bajo el dibujo, «Cómo empezar» y la ficha del mapa.

## 3. Interfaz

| # | Qué | Hoy | Propuesta | Motivo |
| --- | --- | --- | --- | --- |
| D1 | [MEJORA] La jeringa en el móvil | 34 × 8 unidades: unos 35 × 8 px en el móvil (`viewBox` de 400) y unos 25 × 6 px en el escritorio a 1366 (`viewBox` de 800), con trazo de 1,2. En el móvil queda pegada al título «Intestino»; en los dos se lee como una raya | **Principal:** 1,5 veces mayor en el móvil (51 × 12) y el doble en el escritorio (68 × 16), con el cuerpo relleno con el color de lo que se inyecta (insulina, glucagón o glucosa), trazo de 1,6; comprobar con `cajasPiezas` y el test de rótulos que no toca el título del intestino y, si lo toca, subirla 4 unidades hacia el páncreas. **Alternativa:** dejar el tamaño y rellenar solo el cuerpo | Es el único signo de que la insulina no sale del islote, que es la lección del péptido C. Las medidas del escritorio las he estimado sobre la captura: conviene medirlas al aplicarlo |
| D2 | [MEJORA] Rótulo del páncreas con insulina inyectada | «insulina ↓↓ · glucagón =» y debajo «sin células β · inyectada» | «sin células β · se inyecta» y «pocas células β · se inyecta» (26 y 28 caracteres: caben en la banda del móvil); sin déficit, «insulina: se inyecta» | «Insulina ↓↓ … inyectada» se lee como si la inyectada estuviera baja. «Se inyecta» es además el texto de la leyenda («se inyecta (sin pasar por el islote)») |
| D3 | [ERROR] `docs/glucemia/revision-fichas.md` sin regenerar | Trae las notas largas de «Horas» («…desde su día a día. La insulina basal y los fármacos de cada día ya están en la partida; encima, solo lo de estas horas…»); el código y las capturas llevan las cortas | `npm run revision-fichas -- glucemia` al aplicar esta revisión | He revisado las cortas, que son las de la interfaz (W38, W39) |
| D4 | [MEJORA] La nota de «Horas» en el escritorio | En 1366 px la nota queda en una línea bajo el selector y su final («…en la partida») toca el borde de los botones de compartir y ajustes | Comprobarlo en la captura nueva; si sigue, limitar el ancho de la nota al del selector de escala | Se ve en `escritorio-g-c19-bolo-sin-comer-aviso.png` |
| D5 | Pastillas «en la partida», «solo en Horas» y «empieza ahora» | Se leen en el móvil y en el escritorio; «empieza ahora» solo sale con la rueda girada | **Se aprueban.** Sin cambios | Dicen lo justo. «En la partida» depende de que el alumno haya visto el interruptor «Partida», que está encima |
| D6 | [MEJORA] La barra de «Qué mirar» o del aviso en el móvil | En las capturas tapa la primera fila de la leyenda de formas | Comprobar que es de la captura (como B1 de la IC9) y no del móvil real | Si es real, la leyenda pierde «glucosa · cetonas · insulina · glucagón» |
| D7 | [MEJORA] Filas de un caso | No hay forma de cargar la segunda situación | **Principal:** W23 (decir qué girar). **Alternativa, para otra fase:** un selector de situación junto al caso | Con W23 basta y no toca la interfaz |

## 4. Lo que hay que cambiar, en orden

1. **Datos** (`calibracion.ts`, `casos-tratamiento.ts`): la 468 en 0,75 y el caso 21a con el grado fijo (K4); el caso 42a con la sulfonilurea en 0,85 y el grado fijo (K5); el caso 44b con la basal en 0,5, bicarbonato «↓» y su comparación nueva (K6); las dos comparaciones del caso 34 a 0,07 sin `pendiente`, y su test de límite (K7).
2. **Tests:** márgenes de 0,03 en los avisos de 21a y 42a; la partida de 44b sin cetoacidosis; pasar la rejilla de convergencia.
3. **Instantánea** `glucemia-tratamientos.json`: regenerar con el visto bueno de Edu, comprobando antes que solo cambian las filas 21a, 21b, 42a y 44b (K13). Las demás, sin regenerar.
4. **Textos:** W1–W40 en `fichas.ts`, `vista.ts`, `casos-tratamiento.ts` (notas) e `index.ts` (aviso). Las fuentes del apartado 5, a la bibliografía y a `fuentesDeTextos`.
5. **Interfaz:** D1 y D2 (`src/app/glucemia/`), con sus tests de rótulos; D4 y D6, mirar.
6. **Documentos:** `calibracion.md` (468, casos 21, 42 y 44b, el caso 34 de pendiente a límite), `cambios-contenido.md` (S1 cerrado, S5 más corto, límite nuevo de la HbA1c), `revision-fichas.md` y `fuentes.md` regenerados, `npm run cotejar -- glucemia`, capturas de los casos 21, 42 y 44 y de la jeringa, y `CLAUDE.md`.

**Sesión y modelo.** Es una sesión corta de datos, textos y un retoque de dibujo: **Opus 5.5 o Sonnet 5.5**. Conviene aplicarla **antes de calibrar la fase G7**, porque K4 y K6 cambian dos casos que el ejercicio usa de referencia (la hipoglucemia tratada y la cetosis de reposo). No hace falta otra revisión mía de la G6.

## 5. Fuentes nuevas (cotejadas el 28 nov 2026 con `cotejar-g1.mts` y E-utilities: 16 de 16 en el resumen de PubMed)

| PMID | Frase literal | Para |
| --- | --- | --- |
| 27987248 | «GI AEs typically encountered with metformin therapy include diarrhoea, nausea, flatulence, indigestion, vomiting and abdominal discomfort, with diarrhoea and nausea being the most common.» | W9 |
| 27987248 | «starting at a low dose and titrating slowly may help prevent some GI AEs associated with metformin» | W9 |
| 26177483 | «The most common symptoms associated with the use of GLP-1 receptor agonists are gastrointestinal symptoms, mainly nausea.» | W16 |
| 26177483 | «they do not cause hypoglycemia when combined with metformin or thiazolidinediones, but the dose of concomitant sulphonylurea or insulin may have to be decreased to reduce the risk of hypoglycemic episodes» | W16 |
| 26177483 | «acute kidney injury, primarily through hemodynamic derangement due to nausea, vomiting, and diarrhea» | W16 (vómitos de días: se deshidrata) |
| 33068776 | «a reduction in calorie intake and body weight» | W16 (quita el hambre). Artículo ya en la bibliografía |
| 33068776 | «augmentation of hyperglycemia-induced insulin secretion, suppression of glucagon secretion at hyper- or euglycemia, deceleration of gastric emptying preventing large post-meal glycemic increments» | W13 (la frase ya está en el caso 34; aquí respalda «cuando la glucosa está alta») |
| 33068776 | «have more profound effects on overnight and fasting plasma glucose and HbA1c» | W14, W33 y K7 (en los pacientes baja también la de ayunas) |
| 36262089 | «The indication for treatment of type 1 diabetes(T1D) with the sodium-glucose cotransporter 2 inhibitor (SGLT2i) dapagliflozin has been withdrawn in Europe likely because of concern for diabetic ketoacidosis (DKA).» | W34 |
| 12766131 | «Reduced sympathoadrenal responses cause hypoglycemia unawareness.» | W8. Artículo ya en la bibliografía |
| 12766131 | «recent antecedent hypoglycemia causes both defective glucose counterregulation and hypoglycemia unawareness» | W8 y el aviso «Hipoglucemia» |
| 12766131 | «many episodes are not recognized» | Reserva para W8 |
| 2645125 | «virtually every unconscious patient should be considered hypoglycemic until immediate estimation of the blood sugar level rules it in or out» | W22 (lo más cercano a «si no se puede medir, se trata»). Artículo ya en la bibliografía |
| 21255074 | «Insulin should be infused intravenously at a weight-based fixed rate until the ketosis has resolved.» | W7 y W29. Artículo ya en la bibliografía |
| 21255074 | «Intermittent laboratory confirmation of pH, bicarbonate and electrolytes only.» | W29 (el potasio se vigila) |
| 11149158 | «Sick-day management requires increased monitoring of blood glucose and assessment for ketosis.» | W37 (medir las cetonas en los días de enfermedad) |

Citas nuevas: 27987248 (Bonnet y Scheen, *Diabetes Obes Metab* 2017), 26177483 (Filippatos et al., *Rev Diabet Stud* 2014), 36262089 (*Diab Vasc Dis Res* 2022) y 11149158 (*Endocrinol Metab Clin North Am* 2000); los autores de las dos últimas, por comprobar al añadirlas a la bibliografía. Las demás ya están.

**Lo que busqué y no tiene frase:** que el suplemento de insulina rápida sea «lo que dicen las reglas de los días de enfermedad» (la guía de la ISPAD, 25182314, no tiene resumen en PubMed); que la basal dé menos hipoglucemias que la rápida (por eso W5 quita la comparación); la postura de lado.

## 6. Supuestos para Edu

| # | Supuesto | Estado tras esta revisión |
| --- | --- | --- |
| S1 | Sin célula β el agonista de GLP-1 no frena el glucagón | **Cerrado: fuera del modelo** (K7). El caso 34, como límite |
| S2 | La fuerza del freno del iSGLT2 (464 en 5) | Sigue. Es lo que se ajusta si el sano con los tres fármacos se rompe (K8) |
| S3 | Glucosa oral: media rueda ≈ 15 g | Sigue, con la 468 en 0,75 (K4) |
| S4 | 250 mg/dL ≈ +0,5 | Sigue, hasta la fase G8 |
| S5 | Frases de «En la consulta» sin artículo | **Se acorta.** Pasan a tener fuente: las molestias digestivas de la metformina, las náuseas del agonista de GLP-1, «con insulina o sulfonilurea puede haberlas» y que la hipoglucemia de la sulfonilurea vuelve. **Siguen como consejo propio:** de lado si no está consciente; que no se quede solo y coma algo; que lleve su glucosa; no hacer ejercicio el día de una hipoglucemia con ayuda (el consenso 28126459 lo revisa la fase G7). **Nuevas:** «si hay síntomas y no se puede medir, se trata igual» (W22), «si lo notas torpe, confuso o irritable, para y mide» (W8), «ese día no hay sesión» tras el glucagón (W18) y «a urgencias» si la hipoglucemia de la sulfonilurea vuelve (W17) |
| S6 | Estrés 0,7 = «una infección con fiebre» | Sigue, y hace falta: con el estrés en 1 el caso 44a queda en el umbral de la acidosis (K6) |
| S7 (nuevo) | **El suplemento de insulina rápida de los días de enfermedad** (caso 44c) | Es práctica habitual, pero no tengo frase en un resumen de PubMed. El caso se apoya en 34838266 («inadequate insulin administration during illness») y 11149158. Si Edu no lo acepta: 44c como «más insulina», sin llamarlo «las reglas de los días de enfermedad» |

Ninguna relación nueva. K4 cambia un peso con frase (468) y K5 y K6, dosis de casos.

## 7. Decisiones

| # | Decisión | Principal | Alternativa |
| --- | --- | --- | --- |
| K1 | La G6c aplicó J1–J29 | Aprobada | — |
| K2 | 414 en 0,55 | Se queda | 0,6 con dos fallos de convergencia |
| K3 | Casos 19, 23 y 25b, «↓ o ↓↓» | Se acepta; ningún texto nombra la flecha | Bolo al 45 % solo en el 19 |
| K4 | **[MODELO]** Caso 21a en el borde del grado | **468 de 0,6 a 0,75**: una toma, «Hipoglucemia» con margen 0,039; dos, sale | Dejarlo con el grado sin fijar |
| K5 | **[MODELO]** Caso 42a en −0,3002 | **Sulfonilurea al 85 %** (−0,265); el grado, fijo en las dos filas | Dejarlo |
| K6 | **[MODELO]** Caso 44b | **Basal al 50 %**: sola, cetosis; con la infección, cetoacidosis. Comparación nueva. 44c con el suplemento, de acuerdo | 35 % y decir que ya hay cetoacidosis sin la infección |
| K7 | Caso 34 y S1 | S1 fuera. Comparaciones a 0,07 sin `pendiente`, test de límite y el límite de la HbA1c en los textos | Aceptar S1 |
| K8 | Sano con los tres fármacos (−0,148) | Se queda anotado; si se rompe, se ajusta la 464 | — |
| K9 | Celdas «o» de los casos 24, 28b, 29 y 33; caso 27 con 0,09 | Se quedan; el texto del 28 no nombra «↑↑» | — |
| K10 | 463, 443, 455, 456 y 497 | Se quedan | — |
| K11 | La basal al 35 % cambia de nombre entre «Días» y estado estable | Nada con K6 | — |
| K12 | Límites declarados de la G6c | De acuerdo, más el de K7 | — |
| K13 | Instantáneas | Regenerar solo `glucemia-tratamientos.json` si se aceptan K4, K5 o K6 (filas 21a, 21b, 42a y 44b); las demás, no | — |
| W1–W22 | Fichas de los tratamientos (8 de los 9 «En la consulta») | Los propuestos | — |
| W23–W37 | «Qué mirar» y notas de los casos | Los propuestos; W23, decir qué rueda se gira | Selector de situación (D7), otra fase |
| W38–W40 | Notas de «Horas» y aviso de cetosis con iSGLT2 | Los propuestos | — |
| D1 | Jeringa (móvil y escritorio) | Mayor (1,5 veces en el móvil, el doble en el escritorio) y con el cuerpo relleno | Solo el relleno |
| D2 | Rótulo del páncreas | «sin células β · se inyecta» | — |
| D3 | `revision-fichas.md` | Regenerar | — |
| D4, D6 | Nota de «Horas» en el escritorio; barra del móvil sobre la leyenda | Comprobar en las capturas nuevas | — |
| D5 | Pastillas | Se aprueban | — |
| D7 | Filas de un caso | W23 | Selector, otra fase |

## Límites de esta revisión

- **No he recalibrado.** K4, K5 y K6 están probados con el motor sobre una copia del modelo, también con la amortiguación en 0,1 y 0,2, pero no he pasado la batería entera ni la rejilla de convergencia con ellos.
- **No he visto la interfaz en un móvil**, solo las capturas. Las notas de «Horas» de las capturas son las del código (las cortas); las largas solo quedan en `revision-fichas.md`, que está sin regenerar (D3).
- **Los textos de las causas y de los mecanismos** de los casos 16–44 los he leído, pero no los he cotejado uno a uno con cada nodo; no he visto ninguno que contradiga al modelo.
