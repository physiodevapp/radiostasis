# Natremia — Revisión de Fable 5.2 de los textos de la salida «sudor»

27 nov 2026 · revisión de exactitud, claridad y longitud de los textos nuevos de la salida «sudor» del dibujo de la natremia (rama `n7-ejercicio`, commit `f129d74`): rótulos del SVG, lector de pantalla, «Cómo leerla», la fila de «Qué muestra la vista» y la ficha M16. No se ha tocado código, datos, tests ni otros documentos: este archivo es lo único que cambia. **Lo marcado [VISTA] toca el dibujo y necesita el visto bueno de Edu.** No se cita ningún dato nuevo: no hay frases que cotejar.

> **Aprobada por Edu el 27 nov 2026: X1–X7 y las tres dudas con la recomendación de Fable.**

## Resumen

- **Los textos se pueden aprobar con retoques.** Son cortos, no llevan cifras en mmol/L y cumplen las reglas de la D9.
- **No hay errores de fisiología.** Hay una frase incompleta: «si no se repone bebiendo […] sale agua de las células» es cierta en los casos 40 y 46, pero en el caso 38, que es el que lleva el aviso, el agua entra en las células. Falta la otra mitad (X1).
- **El conducto desde el plasma no enseña nada falso**, con una frase que lo aclare (X1 y X4). En el móvil no sale el rótulo «piel»: «Cómo leerla» tiene que decir qué es la barra marrón.
- **Cuatro puntos frente a uno es proporcionado**: una cuarta parte (25 %) frente al 27 % del modelo. Pero «agua con su sodio» choca con la ficha de las pérdidas digestivas (X1).
- **«poco sodio» suelto en el móvil se puede leer como un estado del cuerpo** (X2).
- **«Sudor =» con gotas cayendo se contradice** (caso 43): es la duda 1.
- **Propongo 7 cambios (X1–X7) y 3 dudas para Edu.**

## Cómo lo he comprobado

Test desechable (borrado después) con `simular` y `calcularDibujo` de la rama: los casos 37–48 en «Horas» con partida crónica, el calor a tope sin prueba con las tres bebidas y el caso 6 con la maratón. Los números entre paréntesis son valores del modelo (−1 a +1). He visto las capturas de `docs/natremia/capturas-n7f/`: móvil (casos 38, 40 y 6 con maratón, con su «antes»), escritorio (caso 38) y letra grande (caso 40).

| Estado | Sudor | Poros | Agua | Natremia | Células del cuerpo | Flecha blanca |
| --- | --- | --- | --- | --- | --- | --- |
| 37 · maratón, según la sed | +0,21 «↑» | 2 | +0,02 | −0,06 «=» | +0,06 | no sale |
| 38 · maratón, de más | +0,21 «↑» | 2 | +0,18 | −0,25 «↓» | +0,28 | **hacia dentro** |
| 40 · calor sin beber | +0,65 «↑↑» | 3 | −0,47 | +0,43 «↑» | −0,45 | hacia fuera |
| 41 · calor, según la sed | +0,65 «↑↑» | 3 | −0,21 | +0,13 «=» | −0,15 | no sale |
| 43 · prueba corta | +0,10 «=» | 1 | −0,05 | +0,04 «=» | −0,04 | no sale |
| 46 · maratón sin beber | +0,21 «↑» | 2 | −0,18 | +0,19 «↑» | −0,21 | hacia fuera |
| 47 · ultra, de más | +0,34 «↑» | 2 | +0,23 | −0,33 «↓» | +0,35 | **hacia dentro** |
| Calor a tope sin prueba | +0,52 «↑↑» | 3 | −0,25 | +0,20 «↑» | −0,22 | hacia fuera |
| 6 con maratón | +0,23 «↑» | 2 | −0,23 | −0,44 «↓» | +0,46 | **hacia dentro** |

## 1. Lo que se preguntaba

**«Si no se repone bebiendo, sale agua de las células».** La frase es condicional y, tal como está, es cierta: sin beber (casos 40 y 46) y con calor sin prueba, la flecha blanca va hacia fuera. Pero el alumno abre «Cómo leerla» sobre todo en el caso 38, y allí ve el sudor cayendo y la flecha hacia dentro. La frase no lo contradice, pero tampoco lo explica. Con una segunda mitad queda completa y además repite la lección: manda el balance, no el sudor (X1).

**El conducto sale de la pared del plasma.** No sugiere nada falso por tres motivos. Uno: el plasma es parte del líquido de fuera de las células, y la glándula toma el agua del intersticio, que la recibe de la sangre. Dos: en el dibujo todo lo que entra y sale lo hace ya por el plasma (la bebida y la orina); solo las pérdidas digestivas salen del intersticio. Tres: con el sudor bajan los tres depósitos, no solo el plasma (caso 40: células −0,45, extracelular −0,35, plasma −0,26), así que nadie verá «solo se vacía la sangre». Basta decir que el plasma es parte de ese líquido (X1 y X4). No pido cambios en el dibujo.

**Cuatro puntos frente a uno.** En el modelo, las pérdidas digestivas pierden agua y sodio en la misma proporción (relaciones 202 y 206, «convención isotónica») y el sudor lleva el 27 % de eso (relación 256). Uno de cuatro es el 25 %: proporcionado. No hace falta un tercer punto ni cambiar el número. El problema es de texto: «agua con su sodio» se lee como «con el mismo sodio que el plasma», y la ficha C6 dice que el líquido digestivo «lleva menos sodio que el plasma». Mejor contar los puntos y no calificar el líquido digestivo (X1).

**Claridad y longitud en el móvil.** Los rótulos caben y se leen. Dos cosas: «poco sodio» sin verbo (X2) y la barra de la piel sin rótulo (X1). El añadido de «Cómo leerla» pasa de 82 a unas 95 palabras con X1; no lo veo largo para un panel que se abre a propósito.

## 2. Cambios de texto

| # | Dónde | Texto actual | Texto propuesto | Motivo |
| --- | --- | --- | --- | --- |
| X1 | «Cómo leerla», parte del sudor (`src/temas/natremia/vista.ts`) | «El sudor (solo en «Horas», con la prueba o con calor) se forma del líquido de fuera de las células; el dibujo lo saca del plasma y lo hace salir por la piel. Más poros y gotas más rápidas, más sudor. Sus gotas llevan poco sodio (un punto); las de las pérdidas digestivas, agua con su sodio (cuatro puntos). Con el sudor se va sobre todo agua: si no se repone bebiendo, el sodio que queda se concentra y sale agua de las células.» | «El sudor solo sale en «Horas», con la prueba o con calor. Se forma del líquido de fuera de las células: en el dibujo sale del plasma, que es parte de ese líquido, y cruza la piel (la barra marrón). Más poros y gotas más rápidas, más sudor. Cada gota de sudor lleva un punto de sodio; cada gota de las pérdidas digestivas, cuatro. Con el sudor se va sobre todo agua: si no se repone, la natremia sube y sale agua de las células (caso 40); si se bebe más de lo que se suda, la natremia baja y entra agua en las células (caso 38).» | Falta el caso 38 (apartado 1). «Parte de ese líquido» explica por qué sale del plasma. En el móvil no hay rótulo «piel». «Agua con su sodio» choca con la ficha C6. «El sodio que queda se concentra» se cambia por «la natremia sube», que es lo que el alumno ve en el dial |
| X2 | Rótulo del móvil [VISTA] | «poco sodio» | «con poco sodio» | Suelto bajo «Sudor ↑↑» se puede leer como un estado del cuerpo («hay poco sodio»), justo en el caso 40, donde la natremia sube. Con «con» se lee seguido: «Sudor ↑↑ con poco sodio», igual que el lector de pantalla. Son cuatro letras más: en la captura quedan unos 35 px hasta el cráneo, pero hay que comprobarlo con una captura. Si no cabe, se queda como está |
| X3 | Rótulo de escritorio | «lleva poco sodio» | Sin cambios | Tiene verbo y se entiende. Si se aprueba X2 y Edu prefiere un solo texto en los tres sitios, vale «con poco sodio» también aquí |
| X4 | M16 · Qué es | «Se forma del líquido de fuera de las células: en el dibujo sale del plasma.» | «Se forma del líquido de fuera de las células: en el dibujo sale del plasma, que es parte de ese líquido.» | Lo mismo que X1: sin la aclaración, las dos mitades de la frase parecen contradecirse |
| X5 | M16 · Qué hace | «Como pierde más agua que sodio, sin reponer la natremia sube.» | «Con el sudor se pierde, en proporción, más agua que sodio: si no se repone, la natremia sube y sale agua de las células.» | «Pierde» no tiene sujeto claro. «En proporción» evita comparar litros con sodio. Y añade lo que el dibujo enseña con la flecha blanca (caso 40: células −0,45) |
| X6 | M16 · En este caso, 38 | «Se suda, pero menos de lo que se bebe: sobra agua y la natremia baja.» | «Se suda, pero menos de lo que se bebe: sobra agua, la natremia baja y entra agua en las células.» | Es la otra mitad de X1, en el caso donde más se va a mirar (células +0,28, flecha hacia dentro) |
| X7 | «Qué muestra la vista» | «Gotas del sudor · sudor» | «Poros y gotas del sudor · sudor» | La cantidad se lee sobre todo por los poros (1, 2 o 3), como dice «Cómo leerla». Es la misma forma que «Gotas y color de la orina · diuresis» |

Sin cambios: «Sudor ↑» (escritorio y móvil), «piel», el lector de pantalla («Sudor ↑, con poco sodio.»), el caso 40 de la ficha y el aviso de la ficha. Cuadran con el modelo: sudor «↑↑» en el 40 (+0,65), natremia «↑» y volumen extracelular «↓».

## 3. Dudas para Edu

1. **«Sudor =» con gotas cayendo [VISTA].** En la prueba corta (caso 43, sudor +0,10) el dibujo saca un poro con gotas y el rótulo dice «Sudor =»; el lector de pantalla, «Sudor =, con poco sodio». Lo normal del modelo es no sudar, así que «=» al lado de unas gotas confunde. Recomiendo que, por debajo de 0,15, el rótulo sea «Sudor» sin flecha y el lector diga «Algo de sudor, con poco sodio». La fila de «Qué muestra la vista» puede seguir con «=». La otra opción es no tocarlo: es coherente con el resto de flechas.
2. **Las gotas de las pérdidas digestivas tocan su rótulo en el móvil [VISTA].** En la captura del caso 6 con maratón, la gota con cuatro puntos cae sobre la «p» de «pérdidas digestivas». Antes del cambio la gota era más pequeña y ya quedaba pegada. Es un retoque de posición, no de texto. A ese tamaño los cuatro puntos no se cuentan: se ve «gota con puntos» frente a «gota clara». Me parece suficiente, porque el número lo dice «Cómo leerla».
3. **Las gotas del sudor caen pegadas al cráneo en el móvil.** Con tres poros (caso 40) la columna de gotas queda a pocos píxeles del arco del cráneo. No lo leo como «el sudor va al cerebro», porque la piel queda en medio y las gotas se paran antes, pero conviene que Edu lo mire en el Pixel.

## 4. Para aplicarlo

X1 y X4–X7 son cambios de texto en `src/temas/natremia/vista.ts` y `fichas.ts`, y después `npm run revision-fichas -- natremia`. X2 y la duda 1 tocan `src/app/natremia/vista.ts` y `calculo.ts`, con sus tests y una captura del móvil. Es una sesión corta: vale Sonnet 5.5.
