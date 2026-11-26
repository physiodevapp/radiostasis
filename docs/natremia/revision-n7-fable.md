# Natremia — Revisión de Fable 5.2 de la propuesta de la N7 (ejercicio)

26 nov 2026 · revisión fisiológica, de fuentes y de casos de `docs/natremia/propuesta-n7.md` (v0.1, borrador de Opus 5.5). No se ha tocado código, datos, tests ni el borrador: este documento es lo único que cambia. **Lo marcado [MODELO] necesita el visto bueno de Edu.**

> **Aprobada por Edu el 26 nov 2026: S1–S24, todas con la opción principal.** Manda sobre el borrador (`propuesta-n7.md`) donde lo corrige. Se aplica en la N7b.

## Resumen

- **La idea es buena y la opción A aguanta.** Reutilizar «Horas» da las cinco lecciones sin tocar la hipertensión ni los casos 1–36 (comprobado: diferencia 0).
- **Las 37 frases del borrador están literalmente en PubMed.** Pero no todas respaldan su relación: la 253, la 254 y la 257 necesitan una frase mejor, y la tienen (apartado 3).
- **Siete cosas del borrador no salen como están escritas** (comprobado con el motor):
  1. **La hiponatremia del caso 38 no sale de beber de más.** La bebida (0,8) apenas iguala al sudor (0,84). Sale de que la ADH del esfuerzo (257, intensidad 2) ahorra orina: un SIADH pequeño. Por eso una maratón en fresco **bebiendo según la sed** ya gana agua (+0,03, célula +0,13) y la prueba corta hincha la célula (caso 43).
  2. **La 258 no hace nada sobre el agua.** Sin ella, la natremia de los nueve casos cambia 0,01 como mucho: la 42 (filtración → diuresis) está calibrada en 0,05. Solo mueve la creatinina y la renina.
  3. **«Nada» no hace nada si no hay sed.** Maratón en fresco sin beber: agua +0,03 y natremia −0,09, lo mismo que bebiendo según la sed. La 252 solo corta la sed, no lo que se bebe normalmente.
  4. **El control (caso 39) no es un control:** natremia −0,14 (a 0,01 de «↓») y célula del cerebro +0,21 «↑».
  5. **Los casos 37 y 38 se diferencian en dos ruedas** (la bebida y el calor): no enseñan qué hace la bebida.
  6. **La ultra da menos hiponatremia que la maratón** (−0,20 frente a −0,26), al revés de lo que dice la epidemiología. El borrador lo deja como límite; tiene arreglo sin motor.
  7. **El 35 % del sodio del sudor es alto.** La media de cuerpo entero es 36 mmol/L (26 % del plasma); 35 % son 50 mmol/L.
- **Se arreglan con calibración y cambios de datos, sin más motor que el del borrador** (un umbral, un lado negativo, dos moduladores y otra proporción del sudor). Con ellos, el prototipo cumple todas las celdas a la vez (apartado 2.9).
- **Fuentes:** propongo 9 artículos nuevos y 32 frases, todas cotejadas (apartado 3).
- **Propongo 24 decisiones** (S1–S24), al final.

## Cómo lo he comprobado

Prototipo desechable fuera del repositorio, con el motor y el modelo de esta rama (`n7-ejercicio`, que ya incluye la N6). Una copia de `src/motor/motor.ts` con los dos cambios del borrador («Horas» pone encima también los nodos de ejercicio; `modula` con `soloNegativo`) y, encima, los nodos y las relaciones 251–258 con las intensidades de partida. **Reproduce los números del borrador** en los casos 37–46 (todos, a la centésima). Las variantes son copias del modelo en memoria. Los números entre paréntesis son valores del modelo (−1 a +1). No son una calibración.

Los casos 1–36 dan exactamente lo mismo con el modelo ampliado (diferencia máxima 0), también con los cambios que propongo (S6, S7, S9, S10 y S11).

Las frases están cotejadas con E-utilities de NCBI con la misma normalización que `scripts/cotejar.ts` (R = resumen de PubMed; TC = texto completo de PubMed Central): las 37 del borrador y 32 nuevas, **69 de 69**.

## 1. Cómo encaja la sesión (P2 y P3)

### 1.1 De acuerdo con la opción A

- **La hipertensión no pasa por nada de esto:** no tiene `horizonteHoras`, y las relaciones nuevas solo las importa la natremia.
- **Casos 1–36:** las ruedas nuevas valen 0 y sus relaciones son sumas desde 0 o un factor 1. Diferencia 0 en las cuatro escalas y las dos partidas.
- **El cambio de motor es necesario, no opcional.** La 252 es un `modula`, y los `modula` actúan en todas las escalas. Si la partida no quita las ruedas de ejercicio, «sin beber» cortaría la sed también en el estado estable de partida. Conviene renombrar `tratamientos()` (por ejemplo, `encimaDeHoras`) y dejarlo escrito.
- **B y C, no ahora.** C es lo que pasa de verdad (primero la carrera, después la carpa), pero A basta para las lecciones.

### 1.2 Qué significa «Horas» con ejercicio

La interfaz dice que «Horas» son 24 horas. Una maratón dura 4. El borrador no dice qué significa el horizonte con una prueba.

**Propuesta:** con ruedas de ejercicio, «Horas» es **el día de la prueba**: la prueba y las horas siguientes. Encaja con lo que ya hay y con la clínica:

- Los sueros siguen calibrados para 24 horas. Los casos 44 y 45 dejan de ser «suero durante la carrera»: son «suero ese mismo día».
- La hiponatremia del ejercicio puede dar la cara después de la meta («cases occurring after only moderate fluid intake or presenting hours after races», PMID 17465635; «during and after the sporting event», PMID 23099986).
- Cada rueda es el total del día (lo sudado, lo bebido), no un ritmo por hora.

### 1.3 Partida

Con ejercicio la partida es siempre la crónica: la persona en su estado habitual. Bien. En una persona sana la aguda da lo mismo. No hace falta ocultarla; basta con que girar una rueda de ejercicio pase a «Horas» con partida crónica, como dice el borrador.

## 2. Las relaciones 251–258

| # | Veredicto | Qué cambiar |
| --- | --- | --- |
| 251 | **Bien el signo; ampliar** [MODELO] | Intensidad más baja (del orden de 0,5) y un lado negativo: sin beber también se pierde lo que se bebe normalmente (2.1). Frases suficientes; añadir 16344476 |
| 252 | **Aceptable** | Débil pero suficiente: es el mismo mecanismo que la 15 y la frase respalda el sentido. Por sí sola no basta (2.1). `soloNegativo`, sí (P4) |
| 253 | **Bien; cambiar la frase** | La del borrador habla del sodio del sudor. Hay una directa (3.1) |
| 254 | **Bien; cambiar la frase** | 32097177 no dice que el calor haga sudar: es epidemiología. La misma frase directa de la 253 |
| 255 | **Bien** | Signo, escala y frases correctos |
| 256 | **Bien el signo; proporción 0,27** [MODELO] | 36 mmol/L de media en cuerpo entero, no 50 (2.4) |
| 257 | **Bien el signo; con umbral y menos peso** [MODELO] | Sin umbral hace de SIADH (2.2). Frases directas en 3.1 |
| 258 | **Bien el signo; no hace lo que dice el borrador** | No mueve el agua. Dejarla para la analítica, con frase (2.3) |
| 259 (nueva) | **Añadir** [MODELO] | Prueba ⊗ 251 (+): cuanto más larga la prueba, más tiempo bebiendo de más (2.5) |
| 260 (nueva) | **Añadir** | Restricción hídrica ⊗ 251 (−): la restricción corta también la bebida de más (2.6) |

### 2.1 Bebida: «nada» tiene que quitar también lo que se bebe normalmente (251 y 252)

La 252 multiplica la 13 (sed → agua). Con la sed en 0, multiplicar no cambia nada. Resultado con las intensidades del borrador:

| Rueda | Maratón en fresco | Maratón con calor |
| --- | --- | --- |
| Según la sed | Agua +0,03; natremia −0,09 | Agua −0,26; natremia +0,13 |
| Nada | Agua +0,03; natremia −0,09 | Agua −0,32; natremia +0,20 |

Correr una maratón sin beber y no perder agua no se sostiene. Pasa lo mismo que con el acceso al agua, que en el modelo tiene dos relaciones: la 15 (la sed no se traduce en agua) y la 67 (se pierde la ingesta de siempre).

- **Principal [MODELO]:** la 251 actúa también por debajo de 0 (`intensidadNegativa`, de partida 0,5). Con ella y las demás intensidades del borrador, maratón en fresco sin beber: agua −0,07, natremia +0,03 y sed «↑»; con calor: natremia +0,32. Con las del apartado 2.9: agua −0,13 y natremia +0,13 en fresco; +0,42 con calor. La frase de la 252 (29955376) vale para las dos. La 252 sigue haciendo falta: sin ella, «nada» dejaría beber por sed.
- **Alternativa:** dejar la 252 sola y que «nada» solo se note con calor. El caso 40 sale igual, pero la rueda no hace nada en fresco.

**`soloNegativo` (P4): sí.** Una rueda se entiende mejor que dos, el campo es opcional y la instantánea de la hipertensión lo vigila. No hace falta para la 259.

### 2.2 La ADH del esfuerzo (257): umbral, sí; intensidad 2 sin umbral, no

**El signo y la forma (suma) son correctos.** La ADH sube con la intensidad y la duración del esfuerzo por estímulos no osmóticos, y no se frena del todo aunque baje la osmolaridad (frases en 3.1).

**El problema es el peso.** Con 2 y sin umbral, la prueba es un SIADH pequeño:

| Situación (borrador) | Natremia | Agua | Célula | ADH | Diuresis |
| --- | --- | --- | --- | --- | --- |
| Prueba corta en fresco, según la sed (caso 43) | −0,11 | +0,07 | +0,16 «↑» | +0,32 | −0,45 |
| Maratón en fresco, según la sed | −0,09 | +0,03 | +0,13 | +0,76 | −0,74 |
| Maratón en fresco, de más (caso 38) | −0,26 | +0,17 | +0,36 | +0,49 | −0,62 |
| El caso 38 **sin** la 257 | −0,05 | 0,00 | +0,07 | — | — |

Leído así: quien bebe según la sed ya retiene agua, y la bebida de más solo añade la mitad del efecto. En una carrera real, lo que se ahorra de orina es poco frente a lo que se suda y se bebe; el papel de la ADH es **impedir que el riñón elimine el exceso**, no fabricar el exceso. Y bebiendo según la sed la natremia se mantiene con la ADH casi 4 veces más alta («Fluid homeostasis during exercise (356 +/- 4 min) was maintained with ad libitum fluid intakes», PMID 18349067).

**Propuesta [MODELO]:**

- **Umbral en la 257 (P6: sí), de partida 0,3.** Además de arreglar el caso 43, tiene fuente: la ADH sube con la intensidad y la duración (PMID 20524712).
- **La intensidad se calibra con «las dos llaves»** (dos tests nuevos, apartado 5):
  - *Sin beber de más no hay hiponatremia:* maratón en fresco según la sed, natremia y célula «=», agua «= o ↓».
  - *Sin la ADH del esfuerzo tampoco:* el caso 38 sin la relación 257, natremia «=».
- **La celda de la ADH del caso 38 es «= o ↑», no «↑».** Lo que enseña es que **no está frenada** con la osmolaridad baja (en el control, caso 39, está «↓»). Es «inadecuadamente normal», como la orina del caso 26. Coincide con los datos: en corredores con hiponatremia, ADH medible solo en el 43 % (PMID 17466660).

Probé también la otra forma de escribirlo (la prueba atenúa la 235, la frenada osmótica de la ADH) y un modulador de la 232 (la prueba limita la dilución de la orina, como la 221 y la 246). **No aportan nada** sobre la suma con umbral: no las propongo.

### 2.3 La perfusión renal (258)

El matiz del borrador es correcto: en PMID 11560078 la antidiuresis del esfuerzo no viene de concentrar más la orina. Pero en este modelo la 258 no llega al agua:

| | Con 258 | Sin 258 |
| --- | --- | --- |
| Caso 38, natremia | −0,26 | −0,26 |
| Caso 40, natremia | +0,20 | +0,19 |
| Caso 40, creatinina | +0,40 «↑» | +0,23 «↑» |
| Caso 37, creatinina | +0,31 «↑» | +0,04 «=» |

La 42 (filtración → diuresis) quedó en 0,05 en la N3 y no se puede tocar sin cambiar los casos 1–36.

- **Principal:** dejar la 258 y decir para qué sirve: la analítica del corredor (creatinina, renina y aldosterona «↑»). Ahora sí hay frase: «a reduction in creatinine clearance and more marked increases in plasma renin and aldosterone» (PMID 11560078) y «82% of runners developed an increase in creatinine level» (PMID 28363731). **Se puede comprobar la creatinina «= o ↑»** en los casos 37, 40 y 41 (al revés que el riesgo 5 del borrador). Y corregir la lección 2: en el modelo, el riñón no elimina el exceso **por la ADH**; «llega menos sangre al riñón» explica la creatinina.
- **Alternativa:** quitarla. Un nodo menos que explicar, pero se pierde la analítica.

Un detalle para la calibración: la frase de 29525855 dice que el flujo renal no baja hasta esfuerzos altos. La 258 puede llevar el mismo umbral que la 257.

### 2.4 El sodio del sudor (256 y P5)

- **Signo y forma: bien.** Con la convención isotónica de la N6 (237 = 238 / 1,21), la cuenta del borrador es la correcta.
- **La proporción:** la cifra del borrador (19–59 mmol/L) es de antebrazo. De cuerpo entero hay datos de 506 deportistas: 35,9 ± 10,4 mmol/L, entre 18 y 71 (PMID 26070030). Frente a 140 del plasma, **0,26**. Contando el potasio (el sudor lleva más o menos el del plasma, PMID 28332116), **0,28**.
- **Principal [MODELO]: 0,27** (sudor de 36–38 mmol/L), con la frase de 26070030. Sigue siendo un parámetro. **Alternativa:** 0,35 (sudor de 50 mmol/L, dentro del intervalo pero por encima de la media).
- Con 0,27 la lección 3 sale con más margen (caso 40: +0,26 en vez de +0,21 con la misma calibración) y el sodio corporal del caso 40 pasa a «= o ↓» (−0,13).
- **«Sudor salado»:** 0,5 (70 mmol/L, el máximo de cuerpo entero), no 0,6 (84 mmol/L, fuera del intervalo).

### 2.5 La duración (259, nueva) [MODELO]

El borrador rotula la rueda con distancias (10 km, media, maratón, ultra) y dice que es «duración por intensidad». Con el horizonte fijo, subir la rueda sube el sudor y la ADH, pero no lo bebido. Resultado, bebiendo de más en fresco:

| Rueda de la prueba | 0 | 0,3 | 0,45 | 0,6 | 0,8 | 1 |
| --- | --- | --- | --- | --- | --- | --- |
| Natremia (borrador) | −0,14 | −0,25 | −0,27 | −0,26 | −0,23 | −0,20 |
| Natremia (con 259 y 2.2) | −0,09 | −0,06 | — | −0,20 | — | −0,22 |

Quien lo vea concluirá que la ultra protege. La epidemiología dice lo contrario: tardar más de 4 horas se asocia a más hiponatremia (odds ratio 7,4 frente a menos de 3:30; PMID 15829535) y «the incidence of hyponatremia, in fact, increases with duration» (PMID 23099986).

- **Principal [MODELO]:** una relación más, **259. Prueba ⊗ 251 (+)**: se bebe de más durante toda la prueba; cuanto más larga, más agua de más en total. Es un `modula` normal, sin cambio de motor. Con ella, la ultra no baja menos que la maratón. **Aviso de fuente:** las dos frases respaldan el resultado (más duración, más hiponatremia), no el mecanismo (más bebida total). Es un supuesto razonable que Edu tiene que validar.
- **Alternativa:** sin 259, quitar las distancias de los niveles («suave», «exigente», «extenuante»), dejar la duración en «Límites» y no comparar maratón con ultra.

Con la 259, el control del caso 39 sigue valiendo: es el mismo hábito de bebida, un día sin prueba.

### 2.6 Restricción hídrica y bebida a la vez

La 241 corta la 13 y la 201, no la 251. Con «bebe de más» y «restricción hídrica» a la vez, la persona seguiría bebiendo de más. Además, la restricción es el primer tratamiento de la forma leve (PMID 32097926).

**Propuesta:** una relación más, **260. Restricción hídrica ⊗ 251 (−, 1)**, como `modula` y no añadiendo la 251 a la lista de la 241. Es la misma razón que la R6 de la N6: el motor ve con tono normal el origen de una relación bloqueada si no es una causa, y con el lado negativo de 2.1 la restricción restaría agua en «Horas» aunque la rueda de la bebida esté en 0 (los casos 1–36 no lo notan porque ninguno pone la restricción en «Horas», pero la interfaz sí). Como `modula`: casos 1–36 idénticos (diferencia 0) y el caso 38 con restricción pasa de −0,20 a +0,11.

### 2.7 Lo que el modelo hace solo con el calor

- **Con calor, «de más» no da hiponatremia** (borrador: 0,00; con mis cambios: +0,04): con mucho sudor, la bebida de la rueda no llega a superar lo perdido. **Es defendible y enseña:** lo que cuenta es beber más de lo que se pierde. Tiene frase: «Hyponatremia has been associated with high fluid intake in races performed under cool weather, such as the Boston Marathon during spring» (PMID 29955376). Pero 32097177 encontró más hiponatremia en carreras calurosas: decirlo en la ficha del calor como dato discutido, no como lección.
- **En reposo con calor y bebiendo según la sed, la natremia sube más que corriendo** (+0,23 frente a +0,13): corriendo, la ADH del esfuerzo ahorra agua. No es un caso; la rueda se llama «calor durante la prueba» y la ficha debe decirlo.

### 2.8 Lo que sale solo

Con las intensidades del borrador ya salen: la hipernatremia sin beber, el orden 40 > 41, la sed del mayor (42 > 41), el salino 0,9 % que no corrige (caso 44, natremia idéntica a la del 38) y el hipertónico a dosis baja que sí (caso 45).

### 2.9 Todo junto

Para saber si mis cambios caben a la vez, busqué intensidades con una búsqueda corta (no es la calibración). Un ejemplo que cumple todas las celdas: 251 en 0,49; 253 en 0,43; 254 en 1,24; 255 en 2,88; 256 al 27 %; 257 en 2,26 con umbral 0,32; 258 en 0,6; 259 en 0,9.

| Caso | Natremia | Agua | Célula | ADH | Diuresis |
| --- | --- | --- | --- | --- | --- |
| Maratón en fresco, según la sed | −0,06 | +0,02 | +0,09 | +0,46 | −0,60 |
| 38. Maratón en fresco, de más | −0,20 «↓» | +0,14 | +0,29 «↑» | +0,10 «=» | −0,18 «↓» |
| 39. Control en reposo | −0,09 «=» | +0,07 | +0,13 «=» | −0,23 «↓» | +0,25 «↑» |
| 40. Calor sin beber | +0,26 «↑» | −0,33 | −0,25 «↓» | +0,75 | −0,76 |
| 41. Calor según la sed | +0,17 «↑» | −0,25 | −0,17 | +0,69 | −0,73 |
| 42. Mayor, calor, según la sed | +0,22 «↑» | −0,30 | −0,22 | +0,73 | −0,65 |
| 43. Prueba corta | +0,04 «=» | −0,04 | −0,04 «=» | +0,05 «=» | −0,10 «=» |
| 44. Con salino 0,9 % | −0,20 «↓» | +0,61 | +0,29 | −0,19 | +0,22 |
| 45. Con hipertónico 0,3 | −0,06 «=» | +0,23 | +0,09 «=» | +0,40 | −0,53 |
| Ultra en fresco, de más | −0,22 «↓» | +0,15 | +0,32 | +0,75 | −0,74 |
| El 38 sin la 257 | −0,04 «=» | +0,01 | +0,06 | — | — |

Sin la 259 la búsqueda se queda cerca, pero no llega (la célula de la maratón según la sed queda en +0,13). Los márgenes del caso 38 (−0,20) y del agua (+0,14, a 0,01 de «↑») son estrechos: es el caso que va a costar.

## 3. Fuentes

### 3.1 Frases del borrador que no respaldan su relación

Las 37 están en PubMed. Estas no dicen lo que la relación necesita:

| Relación | Frase del borrador | Problema | Frase que propongo (cotejada) |
| --- | --- | --- | --- |
| 253, 254 | «any factors stimulating acute increases in sweating rate (e.g. increases in air temperature or exercise intensity)…» (31608304) | Habla del sodio del sudor; la causa del sudor va en un paréntesis | «The primary means by which the body gains heat is from metabolism (which is directly proportional to exercise intensity) and the environment, therefore these factors are also the primary determinants of sudomotor activity» (28332116, TC) |
| 254 | «hot race climates are an independent risk factor for EAH and hypernatremia» (32097177) | Epidemiología de la natremia, no del sudor | La de arriba. Esta pasa a la ficha del calor |
| 257 | «Non-osmotic arginine vasopressin (AVP) remains the unifying pathogenic stimulus…» (32097926) | Respalda la ADH no osmótica en quien ya tiene hiponatremia, no que el esfuerzo la suba | «(i) stimulatory effects of exercise intensity and duration on [AVP](p)» (20524712, R) y «(AVP)(p) was markedly elevated after the ultramarathon despite unchanged plasma [Na(+)]» (18349067, R). La del borrador se queda como apoyo |
| 258 | Las tres de 11560078 | Respaldan la diuresis, que en el modelo la 258 no mueve | Añadir «An increase in plasma catecholamines occurred only during exercise, together with a reduction in creatinine clearance and more marked increases in plasma renin and aldosterone than during passive heat exposure (P < 0.05).» (11560078, R) |
| 256, proporción | «sweat [Na] increased from 19 ± 5 to 59 ± 10 mmol/L» (31608304) | Antebrazo | «Forearm sweat [Na+] and predicted whole-body sweat [Na+] were 43.6 ± 18.2 (12.6-104.8) mmol · L(-1) and 35.9 ± 10.4 (18.2-70.8) mmol · L(-1), respectively.» (26070030, R) y «whole-body sweat [Na+] is approximately 10-70 mmol/L» (28332116, TC) |
| Lección 5 | «no hay riesgo de desmielinización» (32097926, 16180947) | Ninguna de las dos lo dice | Ver 3.3 |

La 252 (29955376) y la 255 quedan como están. La 251 mejora con «Weight gain consequent to excessive fluid consumption was the principal cause of a reduced serum [Na+] after exercise» (16344476, R).

### 3.2 Artículos nuevos

Ninguno está en `bibliografia.ts`. Cita tomada de PubMed (E-utilities); al añadirlos, pasar `npm run cotejar`.

| PMID | Cita | Para qué |
| --- | --- | --- |
| [18349067](https://pubmed.ncbi.nlm.nih.gov/18349067/) | Hew-Butler T, Jordaan E, Stuempfle KJ, et al. Osmotic and nonosmotic regulation of arginine vasopressin during prolonged endurance exercise. J Clin Endocrinol Metab. 2008;93(6):2072-8. | 257; caso «según la sed» |
| [20524712](https://pubmed.ncbi.nlm.nih.gov/20524712/) | Hew-Butler T. Arginine vasopressin, fluid balance and exercise: is exercise-associated hyponatraemia a disorder of arginine vasopressin secretion? Sports Med. 2010;40(6):459-79. | 257 y su umbral |
| [16344476](https://pubmed.ncbi.nlm.nih.gov/16344476/) | Noakes TD, Sharwood K, Speedy D, et al. Three independent biological mechanisms cause exercise-associated hyponatremia: evidence from 2,135 weighed competitive athletic performances. Proc Natl Acad Sci U S A. 2005;102(51):18550-5. | 251; las dos llaves; peso |
| [17466660](https://pubmed.ncbi.nlm.nih.gov/17466660/) | Siegel AJ, Verbalis JG, Clement S, et al. Hyponatremia in marathon runners due to inappropriate arginine vasopressin secretion. Am J Med. 2007;120(5):461.e11-7. | Caso 38 (ADH y orina); casos 44–45; aviso |
| [17465635](https://pubmed.ncbi.nlm.nih.gov/17465635/) | Siegel AJ. Hypertonic (3%) sodium chloride for emergent treatment of exercise-associated hypotonic encephalopathy. Sports Med. 2007;37(4-5):459-62. | «Horas» como el día de la prueba; aviso |
| [26070030](https://pubmed.ncbi.nlm.nih.gov/26070030/) | Baker LB, Barnes KA, Anderson ML, et al. Normative data for regional sweat sodium concentration and whole-body sweating rate in athletes. J Sports Sci. 2016;34(4):358-68. | 256 (proporción) |
| [28363731](https://pubmed.ncbi.nlm.nih.gov/28363731/) | Mansour SG, Verma G, Pata RW, et al. Kidney Injury and Repair Biomarkers in Marathon Runners. Am J Kidney Dis. 2017;70(2):252-61. | 258 (creatinina) |
| [21346332](https://pubmed.ncbi.nlm.nih.gov/21346332/) | Noakes TD. Is drinking to thirst optimum? Ann Nutr Metab. 2010;57 Suppl 2:9-17. | Ficha de la bebida |
| [21823061](https://pubmed.ncbi.nlm.nih.gov/21823061/) | Bürge J, Knechtle B, Knechtle P, et al. Maintained serum sodium in male ultra-marathoners--the role of fluid intake, vasopressin, and aldosterone in fluid and electrolyte regulation. Horm Metab Res. 2011;43(9):646-52. | Casos «según la sed» (peso) |

Avisos:

- **16344476** habla de un tercer mecanismo (sodio que el cuerpo guarda sin efecto osmótico) que el modelo no tiene. Va a «Límites».
- **28363731** tiene 22 corredores. Vale para «la creatinina sube tras una maratón», no para más.
- **21346332** es una revisión de autor con una postura muy marcada. La frase que uso es descriptiva.
- **18349067 y 17466660** son observacionales, de campo.

### 3.3 Frases nuevas para casos, fichas y aviso

Todas en el resumen de PubMed (R).

| PMID | Frase literal | Para |
| --- | --- | --- |
| 16344476 | «Thus, EAH occurs in athletes who (i) drink to excess during exercise, (ii) retain excess fluid because of inadequate suppression of antidiuretic hormone secretion, and (iii) osmotically inactivate circulating Na+ or fail to mobilize osmotically inactive sodium from internal stores.» | Las dos llaves (casos 38 y 39) |
| 16344476 | «Of 231 (11%) athletes who gained weight during exercise, 70% were normonatremic or hypernatremic» | No todo el que bebe de más la tiene (caso 39) |
| 16344476 | «Eighty-nine percent of athletes completed these events either euhydrated (39%) or with weight loss (50%) and with normal (80%) or elevated (13%) serum [Na+].» | Casos «según la sed»: perder algo de peso es lo normal |
| 18349067 | «Therefore, an inability to maximally suppress (AVP)(P) during exercise as a result of nonosmotic stimulation of AVP secretion may contribute to the pathogenesis of exercise-associated hyponatremia if voluntary fluid intake were to exceed fluid output.» | 257; caso 38 |
| 18349067 | «Fluid homeostasis during exercise (356 +/- 4 min) was maintained with ad libitum fluid intakes.» | Caso «según la sed» |
| 18349067 | «Increases in the plasma (AVP)(p) (3.9-fold), oxytocin (1.9-fold), brain natriuretic peptide (4.5-fold), and IL-6 (12.5-fold) were highly significant (P < 0.0001).» | 257 |
| 17466660 | «Cases of EAH fulfill the essential diagnostic criteria for the syndrome of inappropriate antidiuretic hormone secretion (SIADH).» | Casos 38 y 44 (como el 1 y el 19) |
| 17466660 | «Two marathon runners with fatal cerebral edema additionally showed less than maximally dilute urines (>100 mmol/kg/H2O) and urine [Na+] greater than 25 mEq/L.» | Caso 38: orina no diluida |
| 17466660 | «measurable plasma levels of arginine vasopressin (>0.5 pg/mL) in 43% of cases» | Caso 38: ADH «= o ↑» |
| 17466660 | «which resulted in rapid clinical improvement without adverse effects» | Caso 45; lección 5 |
| 17465635 | «Both excessive fluid intake and a concurrent decrease in urine formation contribute to this rapid-onset, predominantly dilutional, decrease in serum sodium, which can result in life-threatening pulmonary and cerebral oedema.» | Aviso; las dos llaves |
| 17465635 | «cases occurring after only moderate fluid intake or presenting hours after races» | «Horas» como el día de la prueba |
| 21823061 | «Serum [Na+] increased by 1.6%; body mass decreased by 1.9 kg.» | Casos «según la sed» |
| 34867470 | «regardless of race duration slight decrease in body mass and a slight increase in serum sodium concentration should be targeted to complete the race» | Casos «según la sed»; fisioterapia |
| 21346332 | «No study found that drinking more than ad libitum during exercise produced any biological advantage, but it could cause exercise-associated hyponatremia.» | Ficha de la bebida |
| 32097177 | «Sodium supplementation did not prevent EAH nor cause hypernatremia.» | Error frecuente 2 |
| 32097177 | «Neither rate nor total ingested supplemental sodium was correlated with dysnatremia» | Error frecuente 2 |
| 16180947 | «Administration of a sports drink to an athlete with fluid overload hyponatraemia further lowers [Na+]p and increases fluid overload.» | Aviso; error frecuente 5 |
| 23099986 | «The incidence of hyponatremia, in fact, increases with duration, especially 4-8 hours after the start of the race.» | 259 |
| 15829535 | «a racing time of >4:00 hours (odds ratio for the comparison with a time of <3:30 hours, 7.4; 95 percent confidence interval, 2.9 to 23.1)» | 259 |
| 29955376 | «Hyponatremia has been associated with high fluid intake in races performed under cool weather, such as the Boston Marathon during spring.» | Ficha del calor (2.7) |
| 28781178 | «Body weight gain correlated with EAH (r=-0.21, P = .02).» | Fisioterapia: el peso |
| 28363731 | «82% of runners developed an increase in creatinine level equivalent to AKIN-defined AKI stages 1 and 2.» | 258; creatinina |
| 11560078 | «Despite high plasma vasopressin concentrations during the two dehydrating events, the observed antidiuresis was not due to an increased renal concentrating ability, and the vasopressin was more effective after the dehydration procedures.» | Ficha de la prueba; osmolaridad urinaria del caso 37 |
| 32097926 | «A diagnosis of EAH can only be confirmed by a blood test, whereas signs/symptoms guide the most appropriate treatment strategy.» | Aviso |

**Lección 5, «no hay riesgo de desmielinización»:** no hay frase que lo diga así. Lo que hay: es aguda (la frase de 19769706, ya en el caso 18) y los bolos de hipertónico dieron «rapid clinical improvement without adverse effects» (17466660). Escribir **«el riesgo de desmielinización es muy bajo»**, no «no hay».

### 3.4 Fuera

De acuerdo con dejar fuera 26102445 (el consenso no tiene resumen ni texto en PubMed Central). 32097926 lo sustituye bien.

## 4. El aviso (P7)

**Un nivel (principal).** En el modelo no hay con qué separar dos:

- La célula no está adaptada, así que sigue siempre a la natremia: con la natremia en «↓», la célula ya está en «↑» (caso 38: −0,20 y +0,29). «Precaución con la célula "="» no saldría nunca.
- En la clínica, la gravedad la marcan los síntomas, no la cifra (PMID 32097926). El texto ya gradúa.

**Alternativa:** dos niveles por la célula («precaución» con «↑», «urgencia» con «↑↑»). Con las ruedas solas, «↑↑» casi no se alcanza: sería un nivel que no se ve.

**Cuándo sale (cambio):** el borrador dice «con la prueba por encima de 0, si la natremia sale "↓" o menos». Saltaría en un SIADH crónico que hace una prueba corta bebiendo según la sed. **Propuesta:** prueba por encima de 0, natremia final «↓» o menos **y natremia de partida «=»**. Con una partida ya baja, el aviso es el que toque de la N6.

**Texto (propuesta):**

> «Hiponatremia del ejercicio. Ha entrado más agua de la que se pierde y, con la ADH del esfuerzo, el riñón no elimina el exceso: las células del cerebro se hinchan. Los síntomas son vagos (sensación de hinchazón, vómitos, dolor de cabeza, confusión) y solo un análisis la confirma. No se trata bebiendo: el agua, las bebidas deportivas y el suero salino 0,9 % aumentan la sobrecarga. Con confusión u otros síntomas del cerebro es una urgencia: salino al 3 % en bolos.»

Cambios respecto al borrador:

- «Ha entrado más agua de la que se pierde», no «se ha bebido más»: vale también con suero.
- Quito «nunca». La frase dice que el salino 0,9 % «increases fluid overload» (16180947), no que esté prohibido.
- «Hinchazón» sola se confunde con edema: «sensación de hinchazón» («bloating»).
- Fuentes del aviso: 32097926 (tres frases del borrador y la del diagnóstico), 16180947 (dos) y 17465635.

**Sin aviso de hipernatremia:** de acuerdo.

**Relación con el aviso de corrección rápida:** de acuerdo, no salta (partida normal, osmolitos 0,00). Comprobado también en el caso 46: natremia +0,22 y célula −0,21, sin aviso. Está bien: la célula encogida ahí es hipernatremia, no desmielinización.

## 5. Los casos

Con el prototipo del borrador y, donde lo digo, con los cambios del apartado 2.

| Caso | Veredicto | Qué cambiar |
| --- | --- | --- |
| 37. Maratón según la sed | **Cambiar las ruedas** [MODELO] | Quitar el calor (prueba 0,6 sola), para que el 37 y el 38 solo se diferencien en la bebida. Natremia «=», agua «= o ↓», célula «=», ADH «↑ o ↑↑», diuresis «↓ o ↓↓», creatinina «= o ↑». **No comprobar la osmolaridad urinaria:** durante el esfuerzo no sube aunque la ADH esté alta (11560078) |
| 38. Maratón en fresco bebiendo de más | **Cambiar celdas** | ADH «= o ↑» (2.2). Diuresis «= , ↓ o ↓↓» y **menor que en el 39**. Osmolaridad urinaria «= o ↑» y **mayor que en el 39** (orina no diluida, 17466660). Natremia «↓», agua «↑», célula «↑», aviso |
| 39. Control en reposo | **Endurecer** | Natremia «=» (no «= o ↓») y **célula «=»**. ADH «↓», diuresis «↑», osmolaridad urinaria «↓». Un control con la célula hinchada no es un control |
| 40. Calor sin beber | **Sale** | Sodio «= o ↓» (con el 27 %). Añadir creatinina «= o ↑» y renina «↑» (11560078) |
| 41. Calor según la sed | **Sale** | Natremia «= o ↑» y más baja que en el 40; agua «↓». Quitar «sodio ↓» o dejarlo en «= o ↓» |
| 42. Mayor en calor | **Sale** | La diferencia con el 41 es de 0,04–0,05: pedirla con margen 0,03 |
| 43. Control: prueba corta | **Sale con el umbral** | Todo «=» |
| 44. Con salino 0,9 % | **Sale** | Añadir sodio urinario «↑↑»: el sodio del suero sale por la orina y el agua se queda. Es el caso 19 con otro origen (17466660) |
| 45. Con hipertónico a dosis baja | **Sale** | Natremia «=» o «↓» **y más alta que en el 38** (con mis cambios, −0,06; con el borrador, −0,10) |
| 46. Hipertónico a dosis plena | **Fuera** (P8) | De acuerdo con el borrador. Frase para la ficha: bolos de 100 mL (32097926) |
| 47. Sudor salado | **Fuera** (P9) | Ver abajo |

### Casos y tests que propongo añadir [MODELO]

| Nuevo | Ruedas | Qué tiene que salir | Por qué |
| --- | --- | --- | --- |
| A. Maratón con calor moderado según la sed | Prueba 0,6, calor 0,4 (el 37 del borrador) | Natremia «=», agua «= o ↓» | Opcional: si se quiere conservar el 37 del borrador |
| B. Maratón en fresco sin beber | Prueba 0,6, bebida −1 | Agua «↓», natremia «= o ↑», sed «↑ o ↑↑» | Vigila 2.1: «nada» tiene que notarse sin calor |
| C. Ultra en fresco bebiendo de más | Prueba 1, bebida 1 | Natremia «↓» y **no más alta que en el 38** | Vigila 2.5. Solo con la 259 |
| D. Hiponatremia del ejercicio con restricción hídrica | Como el 38 y restricción 1 | Natremia **más alta que en el 38**, sin aviso | El tratamiento de la forma leve, y lo que un fisioterapeuta puede decir: dejar de beber. Vigila 2.6 |
| E. Calor bebiendo de más | Prueba 0,6, calor 1, bebida 1 | Natremia «=» y más alta que en el 38 | Opcional: «lo que cuenta es beber más de lo que se pierde» (2.7) |
| Test «dos llaves» | El 38 sin la relación 257 | Natremia «=» | Solo test, no caso de la interfaz (2.2) |
| Test de invariancia | Ruedas de ejercicio a 0 | Casos 1–36 idénticos con y sin las relaciones nuevas | Ya lo propone el borrador |

### Caso 47 y la lección 4 (P9)

**No añadir la variante.** Las variantes son de causas, pide interfaz nueva y, con un sudor del 50 %, el prototipo no llega a «↓» (−0,07 con calor y bebida a tope). **La lección 4 cabe en la ficha del sudor con una cuenta:** 5 litros de sudor de 36 mmol/L llevan unos 180 mmol de sodio, lo mismo que baja la natremia algo más de un litro de agua de más (159 mEq por litro, PMID 16180947; 36 mmol/L, PMID 26070030). Es aritmética sobre dos frases: decirlo así.

### Las parejas

Con los cambios: 37 y 38 (solo cambia la bebida), 38 y 39 (solo cambia la prueba), B, 37 y 38 (nada, según la sed, de más), 40, 41 y 42, y 38, 44, 45 y D (el mismo trastorno con tres tratamientos).

## 6. Errores frecuentes y matices para las fichas

Ninguno está en el borrador como tal. Todos con frase cotejada (apartado 3 o el borrador).

1. **«Hay que beber antes de tener sed, todo lo que se pueda.»** No: beber más que la sed no da ventaja y puede dar hiponatremia (21346332, 32097926).
2. **«Las bebidas con sales o las pastillas de sal la previenen.»** No: una bebida deportiva sigue siendo hipotónica y, si se bebe de más, diluye (16180947); los suplementos de sodio no la previnieron (32097177); la composición de lo bebido no cambió el riesgo (15829535).
3. **«Es por perder sal con el sudor.»** Sobre todo es agua de más; el sodio del sudor cuenta en pruebas largas con calor, pero menos (16180947, 16344476).
4. **«Perder peso en la carrera es estar deshidratado.»** Perder algo de peso es lo normal y lo deseable; lo que avisa es **ganar** peso (16344476, 34867470, 21823061, 28781178).
5. **«Si llega mal a meta, está deshidratado: que beba o ponle suero.»** Los síntomas no distinguen y solo un análisis confirma; el salino 0,9 % y las bebidas aumentan la sobrecarga (32097926, 16180947). Puede empezar horas después de la meta (17465635).
6. **«Si bebes de más, la tendrás.»** No siempre: de quienes ganaron peso, el 70 % no tenía hiponatremia (16344476). Hacen falta las dos llaves.
7. **«Es cosa de ultras o de élite.»** Al revés: corredores no de élite, lentos (15829535); también en pruebas más cortas y deportes de equipo (32097926).
8. **«La hipernatremia es rara.»** En ultras por etapas fue tres veces más frecuente que la hiponatremia (28781178).
9. **«La orina concentrada tras la carrera indica deshidratación.»** También la da la ADH del esfuerzo. En la hiponatremia del ejercicio la orina no sale diluida, como en el SIADH (17466660).
10. **«Hay que corregirla despacio, como toda hiponatremia.»** Es aguda: el riesgo es el edema, no la corrección (19769706, 17466660).

**Para «En la consulta de fisioterapia»:** lo del borrador (pesar antes y después, beber según la sed) y dos más: el objetivo es terminar con algo menos de peso, no con el mismo (34867470); ante un corredor confuso que ha ganado peso, no dar de beber y derivar.

## 7. Calibración: riesgos que añado

- **El caso 38 es el estrecho.** Natremia «↓» con el control en «=» deja una ventana de unas 0,10. La 251 no puede pasar de 0,5–0,6 (por encima, el caso 39 se hincha) y entonces la bebida tiene que superar al sudor de la maratón en fresco con ayuda de la 259.
- **Si no cabe**, prefiero bajar la exigencia del 38 (natremia «↓» con margen 0,02) antes que soltar el control o las dos llaves.
- **La 253 y la 255 deciden cuánto se suda en fresco.** En el borrador, el sudor de la maratón en fresco (0,84) ya iguala a la bebida (0,8).
- **Riesgos 1 a 6 del borrador:** de acuerdo. El 5 (creatinina) cambia: ahora se puede comprobar (2.3). El 6 se arregla con la 259.

## 8. Límites que faltan en el borrador

- **Sodio que el cuerpo guarda sin efecto osmótico** (el tercer mecanismo de 16344476): fuera.
- **Interleucina 6 y daño muscular** como estímulos de la ADH (17466660, 23099986): la 257 los resume en «carga de la prueba».
- **La 258 no llega al agua** en este modelo (2.3).
- **Calor y hiponatremia:** el modelo da menos hiponatremia con calor; hay un estudio que encuentra más (32097177).
- **La bebida es una cantidad fija por encima de la sed**, no un tanto por ciento de lo que se suda.

## 9. Decisiones para Edu

P1–P12 son las preguntas del borrador.

| # | Decisión | Mi recomendación |
| --- | --- | --- |
| S1 | **P1:** rueda nueva «Prueba de resistencia» (E6), sin reutilizar la sesión aeróbica | **Sí.** Es otro «qué es» y sus relaciones no llevan `momento` |
| S2 | **P2:** opción A (reutilizar «Horas»). B y C, más adelante si se piden | **A** |
| S3 | **«Horas» con ejercicio = el día de la prueba** (la prueba y las horas siguientes), dicho en la interfaz y en las fichas | **Sí** (1.2). Alternativa: «al terminar la prueba», que deja raros los casos 44 y 45 |
| S4 | **P3:** las ruedas de ejercicio solo actúan en «Horas»; la partida las quita (cambio de motor obligado) | **Sí** |
| S5 | **P4:** `soloNegativo` en `modula` para la 252 | **Sí.** Alternativa: dos ruedas |
| S6 | **251 también por debajo de 0** [MODELO]: sin beber se pierde lo que se bebe normalmente (de partida 0,5) | **Sí** (2.1). Alternativa: solo la 252; «nada» no se nota en fresco |
| S7 | **P6: umbral en la 257** [MODELO], de partida 0,3, e intensidad calibrada con las dos llaves | **Sí** (2.2) |
| S8 | **258:** dejarla para la analítica (creatinina, renina, aldosterona) y corregir la lección 2. Alternativa: quitarla | **Dejarla** (2.3) |
| S9 | **259 nueva** [MODELO]: Prueba ⊗ 251 (+), la duración alarga lo bebido de más. Supuesto que Edu valida. Alternativa: sin 259 y sin distancias en la rueda | **Principal** (2.5) |
| S10 | **P5: sodio del sudor al 27 %** [MODELO] (36 mmol/L de cuerpo entero). Alternativa: 35 % | **27 %** (2.4) |
| S11 | **260 nueva:** Restricción hídrica ⊗ 251 (−), como `modula` (la restricción corta también la bebida de más) | **Sí** (2.6) |
| S12 | **Frases:** cambiar las de la 253, la 254 y la 257, añadir a la 251, la 256 y la 258 (3.1) | **Sí** |
| S13 | **Bibliografía:** añadir 18349067, 20524712, 16344476, 17466660, 17465635, 26070030, 28363731, 21346332 y 21823061, y cotejarlas | **Sí** (3.2) |
| S14 | **Lección 5:** «el riesgo de desmielinización es muy bajo», no «no hay» | **Sí** (3.3) |
| S15 | **P7: aviso de un nivel.** Alternativa: dos por la célula | **Uno** (4) |
| S16 | **El aviso exige natremia de partida «=»** | **Sí** |
| S17 | **Texto del aviso** del apartado 4 | **Sí**; lo repaso con las fichas en la N7c |
| S18 | **Caso 37 sin calor** [MODELO] (pareja limpia con el 38); el del borrador, opcional como caso A | **Sí** |
| S19 | **Celdas** de los casos 38, 39, 40, 41, 44 y 45 (apartado 5); ADH del 38 «= o ↑»; control con célula «=» | **Sí** |
| S20 | **Casos nuevos B, C y D** y los tests «dos llaves» e invariancia [MODELO]. A y E, opcionales | **Sí** a B, C, D y los tests |
| S21 | **P8 y P9:** casos 46 y 47, fuera; la lección 4, en la ficha del sudor con la cuenta | **Sí** |
| S22 | **Creatinina «= o ↑»** en los casos 37, 40 y 41 (contra el riesgo 5 del borrador) | **Sí.** Ahora tiene frase |
| S23 | **P10 y P11:** salida «sudor» en el dibujo; retos y valores orientativos, en la N8 | **Sí** a las dos |
| S24 | **P12 y fichas:** aprobar los casos como batería con estos cambios; los 10 errores frecuentes del apartado 6, a las fichas de la N7c | **Sí** |

**Sesión y modelo.** Tras las decisiones de Edu, la N7b (motor, datos, tests y calibración) es de Opus 5.5, como dice el plan. Pediría volver a verme dos cosas, en sesión corta: la tabla de la calibración (sobre todo los casos 38 y 39 y las dos llaves) y los textos de las fichas y del aviso. Si la salida del sudor no cabe en el dibujo, ronda corta en el modo diseño de claude.ai. Si se elige alguna alternativa (S6, S8, S9, S10), antes de programarla.
