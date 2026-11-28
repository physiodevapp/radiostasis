# Glucemia, diabetes y ejercicio — Revisión de Fable 5.2 de la G6c: calibración (K1–K13), textos (W1–W52) e interfaz (D1–D7)

28 nov 2026 · fase G6d · revisión de la calibración de los tratamientos (`docs/glucemia/calibracion.md`, sección «G6c»; `docs/glucemia/cambios-contenido.md`, apartado «G6c») y de sus textos tal como quedan en la interfaz (`docs/glucemia/revision-fichas.md`, «Fase G6c (SIN REVISAR)»; `src/temas/glucemia/fichas.ts`, `vista.ts`, `casos-tratamiento.ts` e `index.ts`; capturas de `docs/glucemia/capturas-g6/`). No se ha tocado código, datos ni otros documentos. **Lo marcado [MODELO] cambia contenido docente** (un peso, una dosis de un caso o una celda); **[TEXTO]**, solo redacción. Gravedad: **[ERROR]** (dice algo que no es o que el simulador no hace), **[MEJORA]** y **[ESTILO]**. Cada decisión lleva la opción principal y, si la hay, la alternativa. Pendiente de la aprobación de Edu.

## Resumen

- **La G6c aplicó bien la revisión anterior.** He repasado J1–J29 contra el código: listas de la 402 y la 419, la 460 sobre la 404 y la 498, la 464 nueva, los atados (450 = 451, 452 = 453, 497 = 431, 498 = 404), los avisos que leen el mapa y los márgenes. Todo está como se decidió, con sus tests (180 pasan). **S1 fuera del modelo es correcto** (K7).
- **La calibración se aprueba, con tres retoques pequeños de casos [MODELO]** que quitan tres resultados del filo sin tocar ninguna lección:
  1. **Caso 44b (K6):** con la mitad de la insulina la tipo 1 **ya está en cetoacidosis sin la infección** (cetonas +0,47, bicarbonato −0,32). El caso no enseña «menos insulina + infección». Con la basal al 50 % (en vez del 35 %), la partida es cetosis sin acidosis y la infección la lleva a cetoacidosis.
  2. **Caso 21a (K4):** la glucosa oral (468) de 0,6 a 0,75. Una toma deja la glucemia en −0,26 («Hipoglucemia», con margen) en vez de −0,31, a 0,009 del cambio de grado.
  3. **Caso 42a (K5):** la sulfonilurea al 85 %. Queda en −0,27 en vez de −0,300, que hoy cae en «importante» por 0,0002.
- **La 414 en 0,55 es defendible** (K2) y **«↓ o ↓↓» en los casos 19, 23 y 25b se acepta** (K3): el titular es el aviso, y «Hipoglucemia importante» (≤ −0,3) cae casi siempre dentro de «↓». Arreglarlo con más bolo rompe los casos 21 y 22b.
- **El caso 34 se cierra como límite, sin pendientes** (K7): no hay peso que lo arregle sin S1, y el motivo de fondo es otro: la HbA1c del simulador solo ve la glucosa de ayunas y el agonista de GLP-1 baja sobre todo la de después de comer.
- **Textos: 6 errores y 46 mejoras o retoques.** Los errores:
  1. La ficha del agonista de GLP-1 dice que «en ayunas no sube la insulina». Lo que dicen las fuentes es que la potencia **cuando la glucosa está alta**; lo de «solo con la comida» es una simplificación del simulador y hay que decirla como límite (W19, W20).
  2. El caso 25 dice que «la insulina que cierra las cetonas es más de la que la glucosa aguanta sola», y en el simulador el caso 24 las cierra con menos insulina y sin hipoglucemia (W8, W37).
  3. El caso 30 dice «La misma glucosa más baja que con la sulfonilurea» (se lee al revés) y contrapone la insulina, que sube en los dos casos (W3, W39).
  4. El caso 44 dice «con la mitad, cetoacidosis» como si fuera la infección (K6, W47).
  5. La ficha de la insulina basal manda «consultar» a quien ha dejado la insulina y respira deprisa: eso es una urgencia (W5).
  6. Las fichas dan las dosis como «0,7» o «(0,6)» y la rueda las enseña como «70 %» (W1).
- **Lo que más ayuda al alumno y hoy falta (W31):** los casos con «segunda situación» (21, 22, 25, 28, 37, 38, 42 y 44) no dicen qué rueda girar para verla, y la interfaz no tiene selector de filas.
- **«En la consulta de fisioterapia»:** el tono es prudente y sin cifras. Propongo retoques en ocho de los nueve (W5, W10, W12, W16, W22, W23, W25, W28): urgencia donde la hay, qué hacer sin glucómetro, y **cuatro frases del supuesto S5 pasan a tener fuente** (apartado 5).
- **Interfaz:** la jeringa del móvil no se reconoce (D1), el rótulo «sin células β · inyectada» se lee mal (D2) y `revision-fichas.md` está sin regenerar (D3).
- **Fuentes nuevas, cotejadas:** 14 frases de 8 artículos, 14 de 14 en el resumen de PubMed (apartado 5).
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

- **Principal:** 468 en 0,75; caso 21a con `avisoHipoglucemia: 'hipoglucemia'` fijo; textos W27, W29 y W34.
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

- **Principal:** 44b con la basal en 0,5 («lleva unos días poniéndose menos porque no come»); celda bicarbonato «↓» y `avisoCetonas: 'cetoacidosis'`; **comparación nueva:** esa partida sin la infección no tiene cetoacidosis (cetonas < 0,35). Texto en W47.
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

- **Principal:** las dos comparaciones del caso 34, a 0,07 y sin `pendiente`; test de límite «el agonista de GLP-1 baja la glucemia de ayunas de la tipo 2 menos de 0,1»; el límite, en la ficha (W20) y en el caso (W21). Sin celdas pendientes en el tema.
- **Alternativa:** aceptar S1 (la 461 en 0,5 dentro de la 402). El caso cabe, pero el modelo dice algo que un artículo contradice.

### K8. El sano con los tres fármacos: margen 0,002, anotado

Metformina, iSGLT2 y agonista de GLP-1 a dosis plena en una persona sana: −0,148. El test exige que no baje de −0,15. No es un caso ni un paciente, y está declarado como límite, pero **es lo primero que se romperá** cuando la fase G7 retoque algo.

- **Principal:** se queda. Si se rompe, se ajusta la 464 (su intensidad es el supuesto S2), no las relaciones de los fármacos.

### K9. Las demás celdas «o» y los márgenes: se quedan

- **Caso 24, glucemia «= o ↑»** (+0,163; +0,154 con la amortiguación en 0,1): bien, el texto no nombra la flecha.
- **Caso 28b, lactato «↑ o ↑↑»** (+0,506): bien como celda, pero «Qué mirar» dice «el lactato llega a ↑↑». El texto no puede colgar de 0,006 (W38).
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

