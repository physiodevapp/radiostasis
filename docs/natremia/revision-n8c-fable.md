# Natremia — Revisión de Fable 5.2 de los textos de la N8b (uso docente)

**Aprobada por Edu el 27 nov 2026: Y1–Y19, Z1–Z12 y D1–D4 con las opciones principales.** Aplicada en la N8d (textos en `retos.ts`, `notas.ts`, `valores.ts`, `index.ts`, `vista.ts`, `fichas.ts` y `src/app/main.ts`; la Y18 en el dibujo, `src/app/natremia/`).

27 nov 2026 · Fable 5.2 · rama `n8-uso-docente`, commit `198ffa2` · revisión fisiológica y docente de los textos de la N8b tal como quedan en la interfaz: los 13 retos y los textos del modo reto, las 9 notas entre causas, las 5 interacciones de los tratamientos, los valores orientativos con su nota fija y el aviso de corrección rápida en sus dos niveles. **Solo este documento:** no se ha tocado código, datos, tests ni otros documentos. **Pendiente de aprobar por Edu.**

Los cambios van numerados: **Y1–Y19** (retos y modo reto) y **Z1–Z12** (notas, interacciones, valores y avisos). Cada uno lleva texto actual → propuesto y motivo. **[VISTA]** marca lo que cambia la interfaz y no solo un texto; **[DATOS]** lo que cambia una banda de los valores. Ningún cambio toca el modelo, las claves de los retos ni las reglas de los avisos.

## Resumen

- **Los textos se pueden aprobar con retoques.** Las reglas de la D9 se cumplen (ningún texto ordena la sed y la ADH ni dice que la angiotensina II da sed). Las 52 claves de los 13 retos siguen coincidiendo con el motor.
- **El enunciado del reto 13 hay que cambiarlo (Y1).** «Pesa menos que en la salida» no es una pista: la ficha de la bebida dice que perder algo de peso en una carrera es lo normal y lo deseable. Y «confuso» con una natremia que el simulador traduce a ≈ 145 mmol/L, con calor, apunta antes a un golpe de calor que al sodio.
- **La duda de diseño está confirmada y es peor de lo descrito (Y18).** En los retos 12 y 13 el dibujo enseña «Bebida ↑» o «Bebida ↓», la fila «Gotas de la bebida» con su flecha y el ritmo de las gotas del grifo. La respuesta solo tiene dos opciones, así que el dibujo la da entera. Recomiendo neutralizarlo mientras el reto no esté corregido; la sed se queda.
- **Tres claves se marcan en violeta y ningún texto las explica** (el mismo fallo que la T10): el volumen extracelular del reto 10, la célula del cerebro del reto 7 y la osmolaridad del reto 12 (Y8, Y11, Y5).
- **Con los valores orientativos activados, seis textos chocan con la cifra de al lado** (apartado 1). Casi todos dicen «alta» de un valor con una flecha que la cifra deja dentro del rango normal. Se arreglan diciendo «sube» o «baja», y ampliando la nota fija (Z4).
- **Aviso de corrección rápida:** los dos niveles funcionan como se aprobó (U3). Propongo el título «La célula del cerebro se encoge» (Z2), volver a «el riesgo es menor», que era la decisión H10 y cambié sin querer en la U4 (Z3), y tres retoques en el nivel «riesgo» (Z1).
- **Valores:** las cifras de la aplicación coinciden con `valores-orientativos.md`. Un fallo mío de la U6: «muy alto (> 30 mmol/L) · normal > 30» se lee mal (Z5).
- **Las capturas de «valores» no enseñan ninguna cifra.** En el móvil queda abierta la pestaña «Causas» y en el escritorio la analítica cae fuera de la pantalla. Lo he comprobado abriendo la aplicación (ver abajo). Conviene rehacer esas tres capturas (final del apartado 3.4).
- **Fuentes nuevas: ninguna.** Todo lo que propongo se apoya en frases ya guardadas y cotejadas.

## Cómo lo he comprobado

- **Motor:** `simular` sobre el modelo completo (`natremia`) con `npx tsx`, en la escala y la partida de cada reto, con todos los nodos; y 11 variantes (la bebida del reto 13 en sus cinco niveles, el reto 13 con «Acceso al agua» añadido, la ultra, el SIADH con hipertónico a 0,7 y 0,85, el caso 36). Scripts fuera del repositorio.
- **Interfaz:** servidor local (`npx vite`) y Playwright a 1366×768 y 412×915. He leído el texto de la pantalla y hecho capturas propias de: los retos 1, 2, 5, 7, 8, 9, 11 (en otra escala), 12 y 13 (sin corregir y corregido con la respuesta equivocada); la analítica con valores en el SIADH, la diabetes insípida central, la hiperglucemia, la insuficiencia suprarrenal, el SIADH con hipertónico a dosis 1 y 0,7, y la maratón con la bebida a 1 y a 0,5; y la nota fija en Ajustes.
- **Capturas de `docs/natremia/capturas-n8/`:** vistas las del reto 12 (móvil y escritorio, sin corregir y corregido), el reto 11 corregido y las de valores.
- **Lo que no he hecho:** no he ejecutado `npm run cotejar` (no propongo frases nuevas) ni los tests (no cambio nada que vigilen).

## 1. Textos que no cuadran con lo que se ve

Valores del modelo entre paréntesis (−1 a +1). Las cifras son las que enseña la aplicación con «Valores orientativos».

| # | Dónde | Qué dice | Qué se ve | Cambio |
| --- | --- | --- | --- | --- |
| 1 | Reto 13, «Lo que lo delataba» | «Natremia alta»; «La hipernatremia…» | Natremia «↑» (+0,43): «≈ 140 → ≈ 145 mmol/L, sube ≈ 5 · normal 135–145» | Y2 |
| 2 | Reto 13, enunciado | «Pesa menos que en la salida», como pista | Ficha de la bebida: «lo normal y lo deseable es terminar con algo menos de peso» | Y1 |
| 3 | Reto 12, pista 2 y «Lo que lo delataba» | «Mira la sed y la ADH» | ADH «=» (−0,07). Lo que hay que ver es que no está baja | Y4, Y5 |
| 4 | Retos 5 y 9, «Lo que lo delataba» | «Con la natremia alta» | «↑» (+0,30): ≈ 144 mmol/L. El enunciado del 5 ya dice «en el límite alto de lo normal» (T8) | Y9 |
| 5 | Reto 4, «Lo que lo delataba» | «Con la osmolaridad del plasma alta» | «↑» (+0,26): ≈ 290 mOsm/kg, normal 275–295 | Y10 |
| 6 | Reto 11, enunciado y «Lo que lo delataba»; caso 16 | «El sodio está casi normal»; «sube casi a la normalidad» | Natremia «=» (−0,08): ≈ 138 mmol/L | Y12, Z10 |
| 7 | Reto 1, enunciado | «Sodio en sangre bajo» | «↓↓» (−0,58), ≈ 128. Los retos 3 y 7, con el mismo valor, dicen «muy bajo» | Y6 |
| 8 | Reto 2, enunciado | «Sodio en sangre algo bajo» | «↓» (−0,46), ≈ 131. Los retos 4 y 6 (≈ 134 y ≈ 135) también dicen «algo bajo» | Y7 |
| 9 | Reto 10 | Clave «volumen extracelular ↑↑» | Ningún texto la nombra | Y11 |
| 10 | Reto 7 | Clave «célula del cerebro ↑» | Ningún texto la nombra | Y8 |
| 11 | Analítica, sodio urinario | «muy alto (> 30 mmol/L)» y debajo «normal > 30» | Lo muy alto y lo normal llevan el mismo corte | Z5 |
| 12 | Aviso «La célula se encoge» | «Con una subida pequeña» | SIADH con hipertónico a 0,7: «sube ≈ 7» | Z3 |

Lo demás cuadra. En concreto: el reto 3 enseña «normal (> 30 mmol/L)» en el sodio urinario, que es lo que necesita su tercera frase (U6); el reto 10 enseña «≈ 128 → ≈ 128»; el reto 11, «≈ 128 → ≈ 138, sube ≈ 10» con el aviso «Corrección demasiado rápida»; el reto 7 enseña «Bebida =» con la sed «↓», sin delatar la polidipsia.

## 2. Retos y modo reto (Y1–Y19)

### 2.1 Reto 13

**Y1 · Enunciado.**
- Actual: «Varón de 45 años, corredor popular, en una maratón con calor húmedo. En la meta está confuso y muy cansado, y pesa menos que en la salida.»
- **Propuesto:** «Varón de 45 años, corredor popular, en una maratón con calor húmedo. Llega a la meta muy cansado y mareado, con mucha sed y la boca seca. Pesa bastante menos que en la salida.»
- Motivos:
  - **El peso.** «Pesa menos» lo cumple casi cualquier corredor. La ficha de la bebida y la consulta de la prueba dicen que perder algo de peso es lo normal y que lo que avisa es ganarlo (error frecuente 4 de la N7). Tal como está, el reto enseña lo contrario. «Bastante menos» sí cuadra con el modelo: agua corporal «↓» (−0,47), frente a «=» (+0,02) bebiendo según la sed.
  - **«Confuso».** La natremia sale «↑», ≈ 145 mmol/L. Con esa cifra la confusión no es del sodio. Un corredor confuso con calor húmedo es, antes que nada, un posible golpe de calor (D1 de la N7c). La sed y la boca seca son los síntomas que de verdad separan este cuadro del reto 12.
  - **La sed no regala la respuesta:** ya está en pantalla («↑↑», +0,92).
- Alternativa: mantener «confuso» para que la pareja con el reto 12 sea más limpia, y decir el golpe de calor en la solución (Y3). Entonces, al menos: «pesa bastante menos».
- La regla T22 se cumple: el enunciado no dice que beba mucho ni poco fuera de la prueba.

**Y2 · «Lo que lo delataba», punto 1.**
- Actual: «Natremia alta con la célula del cerebro encogida: le falta agua. La hipernatremia en una prueba con calor no es rara.»
- **Propuesto:** «La natremia sube y la célula del cerebro se encoge: le falta agua. Ha perdido mucha agua (agua corporal «↓») y la sed está muy alta. Perder algo de peso en una maratón es lo normal; perder tanto, no.»
- Motivo: fila 1 de la tabla. La frase de la hipernatremia pasa al punto 3 (Y3), donde se compara con el reto 12.

**Y3 · «Lo que lo delataba», punto 3.**
- Actual: «Compáralo con el reto 12: los dos llegan confusos a la meta, con el problema contrario. Por eso hace falta medir el sodio antes de tratar.»
- **Propuesto:** «Compáralo con el reto 12: los dos llegan mal a la meta, con el problema contrario. La natremia alta no es rara en las pruebas con calor. Si además está confuso, hay que pensar en un golpe de calor. Por eso se mide el sodio antes de tratar.»
- Motivo: Y1. El golpe de calor ya tiene frase guardada (29365179, en el aviso del ejercicio). Con la alternativa de la Y1, «los dos llegan confusos» se queda.

El punto 2 y las dos pistas, sin cambios. La pista 1 es igual que la del reto 12: está bien, es la misma pregunta con la respuesta contraria.

### 2.2 Reto 12

**Y4 · Pista 2.**
- Actual: «Mira la sed y la ADH: ¿por qué no ha eliminado el riñón el agua de más?»
- **Propuesto:** «Con el plasma diluido, la ADH tendría que estar muy baja. ¿Lo está? Mira también la sed.»
- Motivo: la ADH sale «=». Quien mira un «=» no ve nada. Hay que decirle con qué compararlo (es la misma idea que el «Qué mirar» del caso 38).

**Y5 · «Lo que lo delataba», punto 2.**
- Actual: «Ha bebido más de lo que pedía la sed (la sed está baja), y la ADH del esfuerzo no se frena del todo: el riñón no elimina el exceso.»
- **Propuesto:** «Ha bebido más de lo que pedía la sed (la sed está baja). Con la osmolaridad baja, la ADH tendría que estar muy baja y sale «=»: el esfuerzo no la deja frenarse del todo y el riñón no elimina el exceso.»
- Motivo: la osmolaridad «↓» es clave y no se nombraba; y la ADH, como en la Y4.

El enunciado y los puntos 1 y 3, sin cambios. Ver la duda D1 sobre «confusa» con ≈ 135 mmol/L.

### 2.3 Los demás retos

**Y6 · Reto 1, enunciado.** «Sodio en sangre bajo.» → **«Sodio en sangre muy bajo.»** Motivo: fila 7. Regla para todos: «muy bajo» o «muy alto» con dos flechas; «bajo» con una flecha cerca de las dos; «algo bajo» con una flecha corta.

**Y7 · Reto 2, enunciado.** «Sodio en sangre algo bajo.» → **«Sodio en sangre bajo.»** Motivo: fila 8.

**Y8 · Reto 7, «Lo que lo delataba».** Añadir al final del punto 2: **«La célula del cerebro sigue algo hinchada.»** Motivo: es clave («↑», +0,20) y no se nombraba; además explica la confusión del enunciado.

**Y9 · Retos 5 y 9, «Lo que lo delataba», punto 1.**
- Reto 5, actual: «Orina muy abundante y muy diluida con la natremia alta: el riñón no concentra.» → **«Orina muy abundante y muy diluida aunque la natremia tiende a subir: el riñón no concentra.»**
- Reto 9, actual: «Orina muy abundante y muy diluida con la natremia alta, como en el reto 5.» → **«Orina muy abundante y muy diluida aunque la natremia tiende a subir, como en el reto 5.»**
- Motivo: fila 4. La lección de la T8 es que la diabetes insípida con agua no da hipernatremia.

**Y10 · Reto 4, «Lo que lo delataba», punto 1.**
- Actual: «Natremia baja con la osmolaridad del plasma alta: el sodio está diluido por el agua que la glucosa saca de las células.»
- **Propuesto:** «La natremia baja y la osmolaridad del plasma sube: van en sentidos contrarios. El sodio está diluido por el agua que la glucosa saca de las células.»
- Motivo: fila 5. La pista 1 ya pregunta si «va con la natremia»; la respuesta debe decirlo igual.

**Y11 · Reto 10: una frase del enunciado y una clave sin explicar.**
- Enunciado, actual: «Pensando que estaba seca, le pusieron suero fisiológico…» → **«Pensando que le faltaba volumen, le pusieron suero fisiológico…»** Motivo: «seca» es coloquial y mezcla falta de agua con falta de volumen, que es justo lo que separan los retos 2 y 8.
- «Lo que lo delataba», punto 1, actual: «La natremia no mejora con el suero: no faltaba volumen.» → **«La natremia no mejora con el suero y el volumen extracelular sube mucho: no faltaba volumen.»** Motivo: fila 9.
- Punto 3: «(caso 20)» → **«(caso 20, «Vómitos con salino 0,9 %»)»**. Durante el reto el selector de casos no está: el nombre ayuda a encontrarlo después.

**Y12 · Reto 11: el tiempo del enunciado y «casi normal».**
- Enunciado, actual: «…Esta mañana le han puesto salino hipertónico a dosis plena. A las 24 horas el sodio está casi normal.»
- **Propuesto:** «…Ayer por la mañana le pusieron salino hipertónico a dosis plena. Hoy, a las 24 horas, el sodio es normal.»
- «Lo que lo delataba»: «con la natremia ya casi normal» → **«con la natremia ya normal»**; «La natremia sube casi a la normalidad en 24 horas» → **«La natremia vuelve a lo normal en 24 horas»**.
- Motivos: «esta mañana» y «a las 24 horas» no pueden ser el mismo momento; y la natremia sale «=» (fila 6). «Normal» refuerza la lección: el número queda bien y la célula, mal.

**Y13 · Reto 8, enunciado.** «En las últimas semanas bebe poco si no se lo ofrecen.» → **«En las últimas semanas solo bebe si se lo ofrecen, y poco.»** Motivo: la frase actual se lee dos veces.

**Retos 3, 6:** sin cambios.

### 2.4 Textos del modo reto

**Y14 · Corrección de la bebida.**
- Actual (reto 13 con «Bebió de más»): «✗ No: era No bebió» y «Sobra Bebió de más.»
- **Propuesto:** «✗ No: la respuesta era «No bebió»» y, en lugar de «Sobra…», nada: en la bebida solo hay dos opciones, y decir que sobra una es repetir que era la otra. Si también se ha marcado una causa de más, «Sobra» se queda para esa causa.
- Con acierto («✓ Correcto: Bebió de más»), bien como está.

**Y15 · Línea de estado en los retos del día de la prueba.** «Todavía no has elegido ninguna causa.» → **«Todavía no has elegido nada.»** Motivo: lo que se elige ahí es la bebida.

**Y16 · Ayuda de la pestaña «Ejercicio» durante el reto.** «Gira una rueda · toca la placa para ver la ficha» (escritorio) y «Mantén pulsada una rueda y gírala · toca la placa para ver la ficha» (móvil) → **«Toca la placa de la bebida para elegir tu respuesta»**. Motivo: durante el reto las ruedas no se giran y tocar esa placa no abre la ficha.

**Y17 · Texto bajo el enunciado, retos 12 y 13.**
- Actual: «¿Qué explica lo que ves? Mira la natremia, los mecanismos y la analítica. La bebida durante la prueba está oculta en «Ejercicio»: toca su placa para elegir «Bebió de más» o «No bebió». Si crees que hay además una causa, elígela en «Respuesta».»
- **Propuesto:** «¿Qué explica lo que ves? Mira la natremia, los mecanismos y la analítica. La bebida durante la prueba está oculta en «Ejercicio»: toca su placa para elegir «Bebió de más» o «No bebió». Las causas de «Respuesta» son las de todos los días: elige una solo si crees que además la hay.»
- Motivo: en el reto 13 es razonable marcar «Acceso al agua» por «no bebió», y el simulador contestará «Sobra». Son cosas distintas (con «Acceso al agua» añadido, el agua corporal llega al tope: −0,97), pero el estudiante no tiene por qué saberlo.
- En la pestaña «Respuesta» de esos dos retos, «Toca las causas que creas que explican el caso (una o dos)» → **«Solo si crees que además hay una causa de todos los días»**.

**Y18 · [VISTA] La bebida en el dibujo durante los retos 12 y 13.** Ver el apartado 4.

**Y19 · `docs/natremia/retos.md`, «Qué se oculta durante el reto».** Si se aprueba la Y18, añadir: «En los retos del día de la prueba, también la flecha de «Bebida» del dibujo, el ritmo de sus gotas y la fila «Gotas de la bebida». La sed se ve.» Es un documento generado: el texto va en `scripts/revision-retos.ts`.

Bien como están: «Estás mirando otra escala: las claves son las de «Horas», partida crónica» con su botón; el texto del reto 1 («¿Qué causa o causas explican lo que ves?…»); y el texto final de la solución («Los valores marcados en violeta…»).

## 3. Notas, interacciones, valores y avisos (Z1–Z12)

### 3.1 Aviso de corrección rápida

**Z1 · Nivel «riesgo», «Corrección demasiado rápida».**
- Actual: «La natremia ha subido unos 8 mmol/L o más en 24 horas desde una hiponatremia crónica marcada. La célula del cerebro había soltado osmolitos y no los recupera en horas: se encoge por debajo de su tamaño. Riesgo de desmielinización osmótica. Las guías ponen el límite en unos 10 mmol/L en las primeras 24 horas, y en 8 si el riesgo es alto; el objetivo es quedarse por debajo. Se puede frenar: mira la ficha de la desmopresina.»
- **Propuesto:** «En 24 horas la natremia ha subido el equivalente a unos 8 mmol/L o más desde una hiponatremia crónica con la natremia muy baja. La célula del cerebro había soltado osmolitos y no los recupera en horas: se encoge por debajo de su tamaño normal. Riesgo de desmielinización osmótica. Las guías ponen el límite en unos 10 mmol/L en las primeras 24 horas, y en 8 si el riesgo es alto; el objetivo es quedarse por debajo. Si se ha pasado, la natremia se puede volver a bajar: mira la ficha de la desmopresina.»
- Motivos:
  - «El equivalente a»: el simulador calcula flechas (lo dice la nota fija) y este texto sale también con los valores desactivados.
  - «Marcada» no es ninguna de las clases que usa la ficha de valores (leve, moderada, profunda), y ≈ 128 sería «moderada». «Con la natremia muy baja» es lo que se ve («↓↓»).
  - «Se puede frenar» llega tarde: el aviso dice que ya ha subido. Lo que cabe es volver a bajarla (frase guardada de 12861122, «relowering the serum sodium»).
- Comprobado: SIADH con hipertónico a 0,85, «sube ≈ 8» con «riesgo»; a dosis plena, «sube ≈ 10». El texto y la cifra coinciden.

**Z2 · Título del nivel «precaución».** «La célula se encoge» → **«La célula del cerebro se encoge»**. Motivo: el dibujo tiene dos tipos de célula y las del cuerpo también cambian de tamaño. En la barra del móvil cabe (el título «Corrección demasiado rápida» es igual de largo). El título dice lo que pasa sin decir «rápida», que era el objetivo de la U4.
- Alternativa: dejarlo. El texto lo aclara en la primera línea.
- Nadie cita este título en fichas, casos ni retos (buscado): el cambio es solo en `index.ts`.

**Z3 · Texto del nivel «precaución».**
- Actual: «…Con una subida pequeña o una natremia de partida poco baja, el riesgo de desmielinización es bajo. Las guías ponen el límite…»
- **Propuesto:** «…Si la subida no llega al límite o la natremia de partida era poco baja, el riesgo de desmielinización es menor. Las guías ponen el límite…» (el resto, igual, con «por debajo de su tamaño normal»).
- Motivos:
  - «Es bajo» lo escribí en la U4 sin darme cuenta de que la decisión H10 era **«el riesgo es menor»**. En un paciente desnutrido o con alcoholismo hay desmielinización con subidas pequeñas (frase guardada de 41219109): «menor» es lo que se puede sostener.
  - Este nivel sale con «sube ≈ 7» (SIADH, hipertónico a 0,7). Siete no es «pequeña»; es «por debajo del límite».

### 3.2 Valores orientativos

**Z4 · Nota fija de Ajustes (U11).**
- Actual: «El simulador calcula flechas, no mmol/L. Con esta opción, cada flecha se traduce a una cifra típica para dar una idea del orden de magnitud. «↓» empieza en ≈ 137 mmol/L, todavía dentro de lo normal: es una natremia que baja, no siempre una hiponatremia (< 135). No es el valor de un paciente ni sirve para calcular cuánto corregir.»
- **Propuesto:** «El simulador calcula flechas, no cifras. Con esta opción, cada flecha se traduce a una cifra típica para dar una idea del orden de magnitud. Una flecha sola («↑» o «↓») dice hacia dónde se mueve el valor, y la cifra puede seguir dentro de lo normal: en la natremia, «↓» empieza en ≈ 137 mmol/L y no siempre es una hiponatremia (< 135). No es el valor de un paciente ni sirve para calcular cuánto corregir.»
- Motivo: no pasa solo con la natremia. La osmolaridad «↑» va de ≈ 287 a ≈ 297 (normal hasta 295) y la natremia «↑», de ≈ 142 a ≈ 146. Y la nota sale junto a mOsm/kg y mg/dL: «no mmol/L» se queda corto.
- La nota sigue cubriendo el caso que medí en la U2, y lo he visto en pantalla: maratón con la bebida a 0,5, «≈ 140 → ≈ 137, baja ≈ 3» junto al aviso «Hiponatremia del ejercicio».

**Z5 · [DATOS] Banda del sodio urinario (corrige mi U6).**
- Actual: «alto (> 30 mmol/L)» y «muy alto (> 30 mmol/L)», con «normal > 30» debajo.
- **Propuesto:** el intervalo solo en «muy bajo (< 30 mmol/L)» y en «normal (> 30 mmol/L)»; «alto» y «muy alto», sin intervalo.
- Motivo: fila 11. El corte hace falta en la banda normal (reto 3) y sobra en las altas, donde nadie duda de que está por encima.

**Z6 · Aclaración de la osmolaridad urinaria.** Sin cambios. «Normal 50–1200» bajo «concentrada» se lee raro, pero la aclaración («según lo que se beba; se interpreta junto con la osmolaridad del plasma») lo explica en la ficha.

**Z7 · Coincidencia con `valores-orientativos.md`.**

| Lección | Documento | Aplicación |
| --- | --- | --- |
| SIADH, estado estable | ≈ 128; osmolaridad ≈ 260; orina concentrada | ≈ 128; ≈ 260; concentrada |
| Diabetes insípida central con agua | ≈ 144; orina muy diluida (≈ < 100) | ≈ 144; muy diluida (≈ < 100 mOsm/kg) |
| Insuficiencia suprarrenal | ≈ 129; potasio ≈ 5,3; creatinina ≈ 1,3 | ≈ 129; ≈ 5,3; ≈ 1,3 |
| SIADH con hipertónico a dosis plena, «Horas» | partida ≈ 128, final ≈ 138, +10 | «≈ 128 → ≈ 138, sube ≈ 10» |
| Maratón bebiendo de más (caso 38, reto 12) | partida ≈ 140, final ≈ 135, −5 | «≈ 140 → ≈ 135, baja ≈ 5» |
| Calor sin beber (caso 40, reto 13) | ≈ 145, +5 | «≈ 140 → ≈ 145, sube ≈ 5» |
| Polidipsia crónica con hipertónico (caso 36) | partida ≈ 134, +5, «precaución» | 134,3 → 139,6 en el motor (+5), «precaución» |

Todo coincide. Dos cosas del documento se han quedado viejas tras la U6 y la U7, y conviene decirlo en su cabecera (no lo he tocado): la tabla «Comprobación caso a caso» aún pone «oliguria (< 500)» y «escasa (≈ 500–800)» en las filas de «Horas», donde la aplicación dice «muy escasa» y «escasa»; y «normal» a secas en el sodio urinario, donde la aplicación dice «normal (> 30 mmol/L)».

### 3.3 Notas entre causas

Las nueve dicen lo que enseña el modelo (comprobado en la N8; los valores no han cambiado). Retoques de redacción:

**Z8 · Nota 3, «Menos sed con la edad».**
- Actual: «La persona mayor nota menos la sed y bebe menos de lo que pierde: con la misma falta de agua, la natremia sube más. El simulador no le baja la sed: hace que la misma falta de agua suba más la natremia.»
- **Propuesto:** «La persona mayor nota menos la sed y bebe menos de lo que pierde: con la misma falta de agua, la natremia sube más. Límite del simulador: no le baja la sed, que sale muy alta; solo hace que la natremia suba más.»
- Motivo: la segunda frase repetía la primera con las mismas palabras.

**Z9 · Nota 6, «Hiperglucemia sin beber».** «…la natremia pasa de baja a alta y la osmolaridad se dispara.» → **«…la natremia pasa de baja a alta y la osmolaridad sube mucho.»** Motivo: registro; «mucho» es la palabra de las dos flechas en todo el simulador.

Sin cambios: notas 1, 2, 4, 5, 7 (T14), 8 y 9.

### 3.4 Caso 16 e interacciones de los tratamientos

**Z10 · «Casi a lo normal» en el caso 16.** «Qué mirar» del caso 16 («sube la natremia casi a lo normal en 24 horas») y su «En este caso» de la ficha de los osmolitos («vuelve casi a lo normal») → **«sube la natremia a lo normal»** y **«vuelve a lo normal»**. Motivo: fila 6, igual que la Y12. No es texto de la N8b, pero se lee junto al aviso nuevo.

**Z11 · I3, «Tiazida con el sodio bajo en la insuficiencia cardíaca».**
- Actual: «Con una hiponatremia por agua retenida, la tiazida empeora la dilución; el diurético de asa no. En el simulador…»
- **Propuesto:** «Con una hiponatremia por agua retenida, la tiazida no deja diluir la orina y se retiene más agua; el diurético de asa no. En el simulador…» (el resto, igual).
- Motivo: «empeora la dilución» se puede leer como que diluye más el plasma o como que diluye peor la orina. La I1 ya lo dice con «no deja diluir la orina».

**Z12 · I5, «Suero fisiológico en el SIADH».** «La natremia no mejora o empeora.» → **«La natremia no mejora y puede bajar más.»** Motivo: «no mejora o empeora» se lee como una duda. En el modelo baja de −0,58 a −0,59; la frase guardada dice «worsening».

Sin cambios: I1, I2 e I4.

**Capturas (para la sesión que aplique esto).** Rehacer `*-n-valores-*`: en el móvil, con la pestaña «Analítica» abierta; en el escritorio, con la analítica a la vista. Tal como están no enseñan ninguna cifra. Añadir el reto 13 (sin corregir y corregido), el nivel «precaución» del aviso (SIADH con hipertónico a 0,7) y la nota fija en Ajustes.

## 4. Duda de diseño: la bebida en el dibujo durante los retos 12 y 13 (Y18)

**Lo que pasa.** Con la rueda de la bebida oculta, el dibujo sigue enseñando:

| Elemento | Reto 12 | Reto 13 |
| --- | --- | --- |
| Rótulo del grifo | «Bebida ↑» | «Bebida ↓» |
| Debajo | «sed ↓» | «sed ↑↑» |
| Fila «Gotas de la bebida · lo que se bebe» | «↑» | «↓» |
| Gotas del grifo | más rápidas | más lentas |

La respuesta tiene dos opciones, «Bebió de más» o «No bebió». El rótulo la da sin mirar nada más. El reto deja de ser un reto.

**Recomendación: neutralizar, no ocultar.** Mientras el reto no esté corregido y la bebida esté en `ocultas`:

1. **Rótulo del grifo:** «Bebida ?» en lugar de la flecha, con el violeta del reto.
2. **Gotas del grifo:** al ritmo normal, el de «=».
3. **Fila «Gotas de la bebida»:** se queda, con «?» en lugar de la flecha.
4. **«sed» se queda como está,** con su flecha.
5. **Al corregir,** todo vuelve a lo que calcula el modelo.

Por qué así:

- **La sed es un efecto y es la pista buena.** «Sed ↓» con la natremia baja (reto 12) y «sed ↑↑» con la natremia subiendo (reto 13) es lo que el estudiante tiene que leer. Las dos claves del reto 12 que señalan la respuesta son la sed y la célula del cerebro.
- **«?» mejor que un hueco.** Si el rótulo y la fila desaparecen, el dibujo cambia de forma entre el reto y la solución, y la ausencia también señala. El «?» dice lo mismo que la placa de «Ejercicio»: esto es lo que hay que averiguar.
- **El ritmo normal de las gotas** es la única opción que no miente ni informa. Quitarlas haría pensar que no bebió.
- **Lo demás no hay que tocarlo.** El agua corporal total («↑» o «↓»), la célula del cerebro, la orina y el sudor son efectos, y son las claves.

**Solo en los retos con algo en `ocultas`.** En los retos 1–11 el rótulo de la bebida se puede quedar. Lo he mirado en pantalla:

- reto 7 (cerveza y poca comida): «Bebida =», «sed ↓». No delata nada;
- reto 8 (mayor con poco acceso al agua): «Bebida ↓», «sed ↑↑». Sí señala el acceso al agua, pero el enunciado ya dice que bebe poco, y «bebe poco con mucha sed» es el razonamiento que se busca;
- retos 5 y 9: «Bebida ↑» con «sed ↑↑». Es la sed, no una causa.

**Alternativa:** ocultar del todo el rótulo «Bebida», sus gotas y la fila, y dejar solo «sed». Es más sencillo de programar (la fila ya sabe ocultarse, como la del sudor), pero tiene los dos inconvenientes de arriba.

**Dónde.** El rótulo y las gotas, en el dibujo de `src/app/natremia/`; la fila, en `valorLista` (ya admite `oculta`; haría falta un tercer estado o un texto). Es un cambio de vista, sin datos ni modelo. El móvil y el escritorio comparten el dibujo.

## 5. Dudas

**D1 · Síntomas graves con cifras casi normales, en los retos 12 y 13.**
- Con los valores activados, la corredora «confusa» que «vomita» tiene ≈ 135 mmol/L, y el corredor del reto 13, ≈ 145. Es el límite que medí en la U2: en «Horas» el modelo mueve poco la natremia (la ultra bebiendo de más llega a ≈ 133; la ultra con calor sin beber, a ≈ 146).
- **Principal:** el reto 13 se arregla con la Y1 (sin «confuso»). El reto 12 se deja: los síntomas son los del aviso, la lección es «pesa más y la célula está hinchada», y la nota fija dice que la cifra no es la de un paciente.
- Alternativa A: en el reto 12, síntomas más leves («le duele la cabeza y tiene náuseas») y dejar la confusión para el texto del aviso.
- Alternativa B: una frase en la solución del reto 12, «con síntomas así la natremia real suele estar más baja de lo que traduce el simulador». Necesita una frase de PubMed que hoy no está guardada; no la he buscado para no añadir fuentes sin que Edu lo pida.
- No recomiendo subir la rueda del reto 12 a «ultra»: cambia las claves (la ADH pasa a «↑↑» y la orina a «↑») y el enunciado.

**D2 · «Acceso al agua» en el reto 13.** Con la Y17 el texto avisa. Queda la pregunta de si «No bebió» más «Acceso al agua» debe contar como acierto a medias (hoy: acierto en la bebida y «Sobra» en la causa, que es lo correcto según las reglas). **Principal:** dejar la regla.

**D3 · Solo dos opciones en la bebida.** «Según la sed» no se puede elegir. En los dos retos sería una respuesta equivocada y clara (bebiendo según la sed, la natremia sale «=» en los dos), así que no hace falta. **Principal:** dejar dos.

**D4 · El título de la I3** dice «insuficiencia cardíaca» y salta también con la cirrosis (la rueda es una sola). **Principal:** dejarlo; el texto habla de «agua retenida», que vale para las dos.

## 6. Lo que decide Edu

| # | Decisión | Principal |
| --- | --- | --- |
| Y1–Y3 | Reto 13: enunciado y solución | Sin «confuso», con la sed y «bastante menos» peso; el golpe de calor, en la solución |
| Y4, Y5 | Reto 12: la ADH «=» y la osmolaridad | Decir con qué comparar la ADH |
| Y6–Y13 | Retoques de los retos 1, 2, 4, 5, 7, 8, 9, 10 y 11 | Los del apartado 2.3 |
| Y14–Y17 | Textos del modo reto el día de la prueba | Los del apartado 2.4 |
| **Y18, Y19** | **[VISTA] La bebida en el dibujo durante los retos 12 y 13** | «Bebida ?», gotas a ritmo normal, fila con «?»; la sed se queda |
| Z1–Z3 | Aviso de corrección rápida | Título «La célula del cerebro se encoge»; «el riesgo es menor» (H10) |
| Z4 | Nota fija de los valores | La flecha sola puede seguir dentro de lo normal, en cualquier analito |
| Z5 | [DATOS] Banda del sodio urinario | Sin «> 30» en «alto» y «muy alto» |
| Z8–Z12 | Notas 3 y 6, caso 16, I3 e I5 | Los del apartado 3 |
| D1–D4 | Dudas | Las opciones principales |

## 7. Siguiente paso

- **Aplicar los textos (Y1–Y17, Z1–Z4, Z8–Z12) y la Z5:** son cambios de datos en `retos.ts`, `notas.ts`, `valores.ts`, `index.ts`, `vista.ts` y `fichas.ts`, más los textos del modo reto en `src/app/`. Una sesión con **Sonnet 5.5** basta. Después, regenerar `retos.md` y `revision-fichas.md` y pasar los tests (ninguna clave ni regla cambia).
- **La Y18** toca el dibujo y la lista de «Qué muestra la vista»: mejor con **Opus 5.5**, en la misma sesión o en otra, con capturas nuevas de los retos 12 y 13 sin corregir y corregidos, en móvil y escritorio.
- **No hace falta otra revisión de Fable** si Edu aprueba las opciones principales. Sí convendría una lectura final si elige la alternativa B de la D1, porque trae una fuente nueva.
