# Natremia — Revisión de Fable 5.2 de los textos de la N7c (ejercicio)

**Aprobada por Edu el 26 nov 2026: V1–V22, W1–W8, F1–F11 y D1–D8 con la recomendación de Fable.**

26 nov 2026 · revisión fisiológica y docente de la sección «Fase N7c» de `docs/natremia/revision-fichas.md` (rama `n7-ejercicio`, commit `9857d03`): las 4 fichas nuevas (E6, E7, E8 y M16), los «En este caso» de los casos 37–48 en otras fichas, «Qué mirar» de los casos 37–48, los textos de la interfaz del día de la prueba, los niveles de las ruedas y el aviso de hiponatremia del ejercicio. También el encargo para el modo diseño (`docs/natremia/encargo-n7-diseno.md`). No se ha tocado código, datos, tests ni otros documentos: este archivo es lo único que cambia. **Lo marcado [MODELO], [VISTA] o [CONTENIDO NUEVO] necesita el visto bueno de Edu.**

## Resumen

- **Los textos están bien y se pueden aprobar con retoques.** Son cortos, recogen los 10 errores frecuentes y las notas K2, K6, K7 y K11. Las reglas de la D9 se cumplen. No hay cifras en mmol/L.
- **No hay errores graves de fisiología.** Hay una frase que contradice una decisión ya tomada (S8): la ficha de la prueba dice que la menor llegada de sangre al riñón «ahorra orina», y en el modelo no lo hace (V2).
- **Siete textos no cuadran del todo con lo que enseña el modelo** (apartado 1). El más visible: los casos de calor según la sed dicen «la natremia sube algo» y la natremia sale «=».
- **Tres frases se leen mal o al revés** (apartado 3): «el riesgo es el edema del cerebro, no corregirla deprisa» (V4), la cuenta del sudor (V15) y «no es la misma agua» (V8, W2).
- **Falta un aviso clínico** que no está en el modelo: un corredor confuso con calor puede tener un golpe de calor. Hay frase en PubMed, de dos artículos nuevos (D1).
- **Las fichas nuevas no tienen sus frases guardadas.** Varios datos (deportes de equipo, las pastillas de sal, la cuenta del sudor, el frío de Boston) se apoyan en frases que cotejé en la N7 pero no están en `fuentesDeTextos`. Las listo para guardarlas (apartado 5).
- **El aviso (S17) queda mejor con tres retoques** (V21): la ADH «no se frena del todo» (en el caso 38 sale «=»), la forma leve y el golpe de calor.
- **El encargo de diseño tiene dos errores que conviene corregir antes de llevarlo a claude.ai** (apartado 6): el sudor también sale sin prueba (con calor), y falta decir que con el sudor las células también pierden agua.
- **Propongo 22 cambios de fichas e interfaz (V1–V22), 8 de «Qué mirar» (W1–W8), 11 frases para guardar (F1–F11) y 8 decisiones para Edu (D1–D8).**

## Cómo lo he comprobado

Script desechable fuera del repositorio, con `simular` y el modelo de la rama: los casos 37–48 en «Horas» con partida crónica, con todos los nodos, y 22 variantes (ruedas intermedias, calor sin prueba, tratamientos a otras dosis). Coinciden con la tabla de `calibracion.md`. Los números entre paréntesis son valores del modelo (−1 a +1). He visto las capturas de `docs/natremia/capturas-n7c/` (móvil y escritorio). Las frases nuevas están cotejadas con E-utilities contra el resumen de PubMed, con la misma normalización que `scripts/cotejar.ts` (26 nov 2026): 14 de 14.

## 1. Textos que no cuadran con el modelo

| # | Dónde | Qué dice | Qué enseña el modelo | Cambio |
| --- | --- | --- | --- | --- |
| 1 | E6 · Qué hace | La ADH y la menor llegada de sangre al riñón: «las dos cosas ahorran orina» | La 258 no llega al agua (S8): solo baja la filtración y, si acaso, sube la creatinina y la renina. La orina la ahorra la ADH | V2 |
| 2 | Casos 41 (E6, E8 y «Qué mirar») | «La natremia sube algo» | Natremia +0,13: sale «=». En el mayor (caso 42) sí sale «↑» (+0,18) | V12, W4 |
| 3 | E7 · Qué es | «Hasta mucho más de lo que se pierde» | Con calor a tope, la rueda «de más» no supera lo que se pierde (agua −0,06) | V6 |
| 4 | Caso 43 | «Apenas mueve nada» | Cierto, pero la sed sale «↑» (+0,16): el alumno lo ve | W6 |
| 5 | Caso 39 (ADH y «Qué mirar») | «Se orina mucho»; «mucha orina diluida» | Diuresis +0,24: «↑», no «↑↑». En los demás textos «muy» y «mucho» van con dos flechas | V16, W2 |
| 6 | Caso 48 | «La natremia vuelve a lo normal» | Cierto (+0,11 «=»), pero la sed sale «↑» y la ADH «↑↑»: la restricción a tope corta también lo que se bebe por sed | W8 |
| 7 | Aviso | «Con la ADH del esfuerzo, el riñón no elimina el exceso» | En el caso 38 la ADH sale «=» (K7), y con la rueda en media maratón, «↓» (−0,17) con aviso. Leído al lado de la flecha, despista | V21 |

Lo demás cuadra, flecha a flecha: casos 37, 38, 40, 42 y 44–47. En concreto: la ADH del 38 nunca se llama «alta» (K7); el 39 dice «el mismo hábito», no «la misma bebida» (K2); la creatinina del 37 «no se mueve» (K6); y el límite del calor está en su ficha (K11), comprobado: prueba corta con calor, +0,23 «↑»; maratón, +0,13 «=».

## 2. Reglas y errores frecuentes

| Regla | Resultado |
| --- | --- |
| Sed y ADH; angiotensina II y sed (D9) | **Se cumple.** «La sed y la ADH están muy altas» no las ordena. Mis propuestas tampoco |
| Sin mmol/L | **Se cumple.** La cuenta del sudor va sin cifras |
| K2, K6, K7, K11 | **Están.** K2 se entiende mal (V8, V9, W2) |
| S14 («el riesgo de desmielinización es muy bajo», no «no hay») | **Se cumple**: no se dice en ningún sitio. No hace falta añadirlo |
| Textos propios y frases cortas | **Se cumple** |

| Error frecuente (apartado 6 de la N7) | Dónde está | Resultado |
| --- | --- | --- |
| 1. Beber antes de tener sed | E7 · aviso | Bien |
| 2. Bebidas con sales o pastillas de sal | E7 · aviso | Faltan las pastillas (V9) |
| 3. Es por la sal del sudor | M16 · aviso | Bien |
| 4. Perder peso es estar deshidratado | E6 y E7 · consulta | Bien |
| 5. Si llega mal, que beba | Aviso y E6 · consulta | Bien; «horas después» solo está en el aviso (V5) |
| 6. Si bebes de más, la tendrás | E7 · aviso | Bien |
| 7. Es cosa de ultras o de élite | E6 · aviso | Choca con el caso 47, donde la ultra baja más: falta un «solo» (V4) |
| 8. La hipernatremia es rara | E8 · aviso | Bien |
| 9. Orina concentrada = deshidratación | Osmolaridad urinaria, casos 37 y 38 | No se llega a decir (V18) |
| 10. Corregirla despacio | E6 · aviso | La frase se puede leer al revés (V4) |

## 3. Cambios de texto

### Fichas nuevas

| # | Dónde | Texto actual | Propuesta | Motivo |
| --- | --- | --- | --- | --- |
| V1 | E6 · Qué es | «La rueda es la carga del día, duración por intensidad: de una carrera corta a una ultra.» | «La rueda es la carga del día: cuánto dura y lo intensa que es, de una carrera corta a una ultra.» | «Duración por intensidad» se lee como una multiplicación |
| V2 | E6 · Qué hace | «El esfuerzo libera ADH aunque la osmolaridad no suba, y en las pruebas largas llega menos sangre al riñón. Las dos cosas ahorran orina.» | «En las pruebas largas el esfuerzo libera ADH aunque la osmolaridad no suba, y el riñón ahorra orina. También llega menos sangre al riñón: baja la filtración.» | Fila 1. Es la corrección de la lección 2 que se aprobó en S8. «En las pruebas largas» vale para las dos: la 257 y la 258 tienen el mismo umbral |
| V3 | E6 · caso 40 | «Con calor y sin beber se suda mucho y no se repone…» | «Una maratón con calor y sin beber: se suda mucho y no se repone…» (el resto, igual) | El nombre del caso no dice que hay prueba (D2) |
| V4 | E6 · aviso | «No es cosa de ultras ni de élite: se ve sobre todo en corredores lentos, que pasan más horas bebiendo, y también en pruebas más cortas y en deportes de equipo. Es una hiponatremia aguda: el riesgo es el edema del cerebro, no corregirla deprisa. Límite del simulador: en una maratón en fresco la creatinina no se mueve, aunque en corredores reales sube en la mayoría.» | «No es solo cosa de ultras ni de élite: se ve sobre todo en corredores lentos, que pasan más horas bebiendo, y también en pruebas más cortas y en deportes de equipo. Es una hiponatremia aguda: el peligro es el edema del cerebro, no la corrección rápida. Límites del simulador: en una maratón en fresco la creatinina no se mueve, aunque en un estudio subió en la mayoría de los corredores. Y la prueba y el tratamiento cuentan a la vez, todo el día: no hay «primero la carrera y después el suero».» | (1) «Solo»: en el simulador la ultra baja más la natremia (caso 47). (2) «El riesgo es […] no corregirla deprisa» se puede leer como «el riesgo es no corregirla deprisa». (3) 28363731 son 22 corredores: «en un estudio». (4) El límite de la opción A (S2) no está escrito en ningún texto y afecta a los casos 44, 45 y 48 |
| V5 | E6 · consulta | «Un corredor confuso, con vómitos o dolor de cabeza que ha ganado peso no debe beber más: se deriva a urgencias. Solo un análisis distingue la hiponatremia de la deshidratación.» | «Un corredor confuso, con vómitos o con dolor de cabeza se deriva a urgencias, también si empieza horas después de la meta. Si ha ganado peso, que no beba más. Solo un análisis distingue la hiponatremia de la deshidratación.» | Tal como está, parece que solo se deriva al que ha ganado peso, y casi nunca se sabe el peso. «Horas después» es lo que más toca a un fisioterapeuta (17465635, ya guardada) |
| V6 | E7 · Qué es | «…desde nada hasta mucho más de lo que se pierde.» | «…desde nada hasta mucho más de lo que pide la sed.» | Fila 3. La referencia de la rueda es la sed, como dice la misma frase |
| V7 | E7 · Qué hace | «Beber de más mete agua que el riñón, con la ADH del esfuerzo, no puede eliminar» | «Beber de más mete agua que el riñón, con la ADH del esfuerzo, no llega a eliminar» | En el caso 38 la orina sale «=»: elimina, pero no lo bastante |
| V8 | E7 · caso 39 | «Control: el mismo hábito de bebida un día sin prueba. El riñón elimina el agua de más con una orina abundante y diluida, y la natremia apenas se mueve. No es la misma agua que en el caso 38: con la prueba, el mismo hábito suma más agua porque dura horas, y la ADH del esfuerzo impide eliminarla.» | «Control: el mismo hábito de bebida un día sin prueba. El riñón elimina el agua de más con más orina, y diluida, y la natremia apenas se mueve. En el caso 38 cambian dos cosas: entra más agua, porque con ese hábito se bebe de más durante todas las horas de la prueba, y la ADH del esfuerzo no deja eliminarla.» | «No es la misma agua» no se entiende sin haber leído K2. Decir qué cambia. «Más orina»: sale «↑» |
| V9 | E7 · aviso | «…«Las bebidas con sales la previenen»: una bebida deportiva sigue teniendo mucho menos sodio que el plasma y, si se bebe de más, diluye igual. «Si bebes de más, la tendrás»: no siempre; de quienes ganan peso en la carrera, la mayoría no la tiene. Hacen falta también los riñones que no eliminan el agua. Límite del simulador: en reposo elimina la bebida de la rueda a tope, pero no el agua total de una maratón bebiendo de más.» | «…«Las bebidas con sales o las pastillas de sal la previenen»: una bebida deportiva tiene mucho menos sodio que el plasma y, si se bebe de más, diluye igual; las pastillas tampoco la han prevenido. «Si bebes de más, la tendrás»: no siempre; de quienes ganan peso en la carrera, la mayoría no la tiene. Hace falta también un riñón que no elimine el agua. Límite del simulador: sin prueba, la rueda a tope mete menos agua que en una maratón. Con toda el agua del caso 38, la natremia bajaría también en reposo, aunque menos.» | Error 2 completo (F3). «Los riñones que no eliminan» suena a enfermedad. El límite, tal como está, no se entiende; el nuevo dice lo que comprobé en K1 (−0,19 en reposo frente a −0,25) |
| V10 | E8 · Qué hace | «Bebiendo de más con calor es más difícil que sobre agua: se pierde mucha.» | «Con calor, aunque se beba de más, es más difícil que sobre agua: se pierde mucha.» | Orden de la frase. El contenido es correcto (maratón con calor y «de más»: natremia −0,05 «=») |
| V11 | E8 · caso 40 | «Calor sin beber: se suda mucho, el volumen baja, sube la renina y la creatinina, y la natremia sube.» | «Una maratón con calor y sin beber: se suda mucho, el volumen baja, suben la renina y la creatinina, y la natremia sube.» | Concordancia, y D2 |
| V12 | E8 · caso 41 y E6 · caso 41 | E8: «Calor bebiendo según la sed: la natremia sube algo y la creatinina sube. La sed está muy alta.» E6: «Con calor, bebiendo según la sed, se pierde agua y la natremia sube algo: la sed no llega a reponer todo lo que se suda.» | E8: «Calor bebiendo según la sed: la natremia apenas sube (sale «=») y la creatinina sube. La sed está muy alta.» E6: «Con calor, bebiendo según la sed, se pierde agua y la natremia apenas sube: la sed repone casi todo lo que se suda, no todo.» | Fila 2. Encaja con la regla de la D9: mientras se pueda beber, la natremia apenas sube |
| V13 | E8 · aviso | «Que el calor dé más o menos hiponatremia es un dato discutido: en algunas carreras con calor hubo más casos. Límite del simulador: el calor suma el mismo sudor sea cual sea la prueba.» | «No está claro si el calor da más o menos hiponatremia: en el simulador da menos, pero en un estudio de ultras fue un factor de riesgo. Límite del simulador: el calor suma el mismo sudor sea cual sea la prueba, y también sin prueba.» (el principio y el final, igual) | Decir qué hace el simulador. «Algunas carreras» es un solo estudio (32097177; su odds ratio para la hiponatremia tiene un intervalo de 0,9 a 25,9: «factor de riesgo» es lo que dice su conclusión, no más). Con calor a tope y sin prueba el modelo suda 0,52 y la natremia sube (+0,20) |
| V14 | E8 · consulta | «Un corredor confuso tras una prueba con calor puede tener la natremia alta o baja: solo un análisis lo distingue.» | «Un corredor confuso tras una prueba con calor puede tener la natremia alta o baja, o un golpe de calor: es una urgencia y se deriva. La hiponatremia se confunde con el golpe de calor y solo un análisis la distingue.» | [CONTENIDO NUEVO] D1. Es lo primero que hay que pensar con calor y el simulador no lo tiene. Frases F10 y F11 |
| V15 | M16 · Qué hace | «El sodio que se va con el sudor es pequeño, pero en pruebas largas con calor cuenta: varios litros de sudor llevan más o menos el sodio que diluye algo más de un litro de agua de más.» | «El sodio que se va con el sudor es poco, pero en pruebas largas con calor cuenta: si varios litros de sudor se reponen solo con agua, el sodio que falta baja la natremia más o menos como retener algo más de un litro de agua.» | La frase actual no se entiende, y sin «se reponen solo con agua» contradice la anterior (sudar sube la natremia). La cuenta es la de S21 (F2) |

### Fichas que ya existían

| # | Dónde | Texto actual | Propuesta | Motivo |
| --- | --- | --- | --- | --- |
| V16 | ADH · caso 39 | «Sin prueba, con el agua de más la ADH se frena y se orina mucho y diluido: es la respuesta adecuada.» | «Sin prueba, con el agua de más la ADH se frena y se orina más y diluido: es la respuesta adecuada.» | Fila 5 |
| V17 | ADH · aviso | «Una pérdida importante de volumen la libera aunque la osmolaridad sea baja.» | «Una pérdida importante de volumen la libera aunque la osmolaridad sea baja, y un esfuerzo largo también.» | Opcional. La ficha habla de estímulos no osmóticos y ahora el tema tiene otro (257) |
| V18 | Osm. urinaria · casos 37 y 38 | 37: «Concentrada: la da la ADH del esfuerzo, no solo la falta de agua.» 38: «Con la natremia baja debería salir muy diluida, y no lo está: es «inadecuadamente normal», como en el SIADH.» | 37: «Concentrada sin que falte agua: la da la ADH del esfuerzo. Una orina concentrada tras la carrera no prueba que haya deshidratación.» 38: «Con la natremia baja debería salir muy diluida, y sale «=»: es «inadecuadamente normal». Como en el SIADH, el riñón no diluye lo que debería.» | 37: en este caso no falta agua (+0,02), y así el error 9 queda dicho. 38: en el SIADH la orina no sale «=», sale concentrada; lo común es que no se diluye |
| V19 | T1 · caso 44 | «En la hiponatremia del ejercicio no la corrige a tiempo: llena el volumen y el sodio sale por la orina. Aquí la ADH sí se frena y la orina sale diluida y abundante, pero en estas horas no da tiempo. Las guías no lo aconsejan: aumenta la sobrecarga.» | «En la hiponatremia del ejercicio no corrige la natremia a tiempo: llena el volumen extracelular y el sodio sale por la orina. La ADH se frena y sale más orina, diluida, pero en estas horas no basta. No se aconseja: aumenta la sobrecarga.» | «No la corrige» no tiene a qué referirse. «Las guías»: la frase es de una revisión (16180947), no de una guía; «Qué mirar» ya dice «no se aconseja». «Más orina»: sale «↑» |
| V20 | T3 · caso 48 | «Sin el agua de más, la natremia de la hiponatremia del ejercicio vuelve a lo normal: el agua sobrante era la causa.» | «En la hiponatremia del ejercicio, sin el agua de más la natremia vuelve a lo normal: el agua sobrante era la causa. Dejar de beber es el tratamiento de la forma leve.» | «La natremia de la hiponatremia». La frase de la 260 (32097926) dice lo segundo y es lo que un fisioterapeuta puede aconsejar |

### Aviso de hiponatremia del ejercicio (S17)

| # | Texto actual | Propuesta | Motivo |
| --- | --- | --- | --- |
| V21 | «Ha entrado más agua de la que se pierde y, con la ADH del esfuerzo, el riñón no elimina el exceso: las células del cerebro se hinchan. Los síntomas son vagos (sensación de hinchazón, vómitos, dolor de cabeza, confusión), pueden empezar horas después de la meta y solo un análisis la confirma. No se trata bebiendo: el agua, las bebidas deportivas y el suero salino 0,9 % aumentan la sobrecarga. Con confusión u otros síntomas del cerebro es una urgencia: salino al 3 % en bolos.» | «Ha entrado más agua de la que se pierde y el riñón no elimina el exceso, porque la ADH del esfuerzo no se frena del todo: las células del cerebro se hinchan. Los síntomas son vagos (sensación de hinchazón, vómitos, dolor de cabeza, confusión), pueden empezar horas después de la meta y se confunden con los del golpe de calor: solo un análisis la confirma. No se trata bebiendo: el agua, las bebidas deportivas y el suero salino 0,9 % aumentan la sobrecarga. Si es leve, se trata dejando de beber. Con confusión u otros síntomas del cerebro es una urgencia: salino al 3 % en bolos.» | (1) Fila 7: «no se frena del todo» vale para el caso 38 (ADH «=») y para la ultra («↑↑»). (2) El golpe de calor, si Edu aprueba D1; si no, se quita ese trozo y queda «…horas después de la meta y solo un análisis la confirma». (3) La forma leve (D4): el aviso decía qué no hacer y qué hacer en lo grave, pero no qué hacer en lo habitual; es el caso 48 y la frase de la 260 |

La primera frase es la que se ve en la barra del móvil cuando el aviso está plegado («Ha entrado más agua de la que se pierde y el riñón no elimina el exces…»): sigue diciendo lo esencial. En el escritorio pasa de 8 líneas a unas 10; cabe.

### Interfaz

| # | Dónde | Texto actual | Propuesta | Motivo |
| --- | --- | --- | --- | --- |
| V22 | Ayuda de la pestaña «Ejercicio» | «Gira una rueda · actúan en «Horas», el día de la prueba · toca la placa para ver la ficha» | Quitar el trozo central: «Mantén pulsada una rueda y gírala · toca la placa para ver la ficha», como en «Causas» | En el móvil ocupa dos líneas y la barra del aviso tapa la segunda (captura `movil-n-pestana-ejercicio.png`). Ya lo dicen el rótulo «El día de la prueba» y la pastilla «solo en Horas» de cada rueda |

### «Qué mirar»

| # | Caso | Texto actual | Propuesta | Motivo |
| --- | --- | --- | --- | --- |
| W1 | 37 | «Es la primera llave de la hiponatremia del ejercicio, sin la segunda.» | «Es una de las dos llaves de la hiponatremia del ejercicio, el riñón que ahorra orina, sin la otra: beber de más.» | La ficha de la prueba las ordena al revés (primero beber de más). Mejor nombrarlas |
| W2 | 39 | «La ADH se frena y sale mucha orina diluida: la natremia apenas se mueve. No es la misma agua que en el caso 38: con la prueba, el mismo hábito suma más agua porque dura horas, y la ADH del esfuerzo no deja eliminarla.» | «La ADH se frena y sale más orina, y diluida: la natremia apenas se mueve. En el caso 38 cambian dos cosas: entra más agua, porque con ese hábito se bebe de más durante todas las horas de la prueba, y la ADH del esfuerzo no deja eliminarla.» | Como V8 |
| W3 | 40 | «Calor sin beber: el otro extremo.» | «Una maratón con calor y sin beber: el otro extremo.» (el resto, igual) | D2 |
| W4 | 41 | «Con el mismo calor, bebiendo según la sed, la natremia sube mucho menos que sin beber (caso 40): la sed repone parte del sudor.» | «Con el mismo calor, bebiendo según la sed, la natremia apenas sube (sale «=»), mucho menos que sin beber (caso 40): la sed repone casi todo el sudor.» (el resto, igual) | Fila 2 |
| W5 | 42 | «…nota menos la sed y la natremia sube más que en el joven (caso 41).» | «…nota menos la sed y la natremia sube más que en el joven (caso 41): aquí ya sale «↑».» | Opcional. La diferencia es pequeña (+0,18 frente a +0,13) y lo que se ve es el cambio de flecha |
| W6 | 43 | «…apenas mueve nada. La ADH del esfuerzo aparece en las pruebas largas.» | «…apenas mueve nada: solo sube un poco la sed, porque algo se suda. La ADH del esfuerzo aparece en las pruebas largas.» | Fila 4 |
| W7 | 46 | «Compara nada, según la sed y de más: casos 46, 37 y 38.» | «Compara las tres bebidas en la misma maratón: nada (este caso), según la sed (caso 37) y de más (caso 38).» | No se entendía |
| W8 | 48 | «La misma hiponatremia del caso 38 con restricción hídrica: sin el agua de más, la natremia vuelve a lo normal y no hay aviso. El agua sobrante era la causa.» | Añadir: «La sed y la ADH salen altas: la restricción a tope corta también lo que se bebe por sed.» | Fila 6. Si se aprueba V4, el límite «a la vez, todo el día» ya queda dicho en la ficha |

**Sin cambios.** E6: casos 37, 38 y 42–48. E7: casos 38, 40, 46 y 47, y la consulta. E8: Qué es y caso 42. M16: Qué es, casos 38 y 40, y aviso. ADH: casos 37, 38 y 47. Células del cerebro: casos 38 y 40. Creatinina: casos 37 y 40. T2: caso 45. «Qué mirar» 38, 44, 45 y 47. «Cómo empezar», el rótulo «El día de la prueba», la escala «Horas · el día de la prueba» y su nota, y la nota de las ruedas fuera de «Horas». Los niveles de las tres ruedas: he comprobado que el aviso empieza justo en «de más» (bebida en 0,5 en la maratón: natremia −0,16 «↓»).

## 4. Dos observaciones que no son de texto

- **El aviso sale también con una hiponatremia que no es del ejercicio** [MODELO]. Sale con la prueba por encima de 0, natremia final «↓» y partida «=». Ejemplo: prueba corta (0,2), según la sed, con desmopresina a dosis plena: natremia −0,19 «↓» y aviso de «hiponatremia del ejercicio», con un texto que habla de la ADH del esfuerzo. En el modelo, la prueba sola nunca da «↓» si no se bebe de más (maratón −0,06; ultra −0,03). Decisión D3.
- **La osmolaridad urinaria del caso 37 sale «↑»** (+0,43) y la fuente del propio caso dice que durante el esfuerzo no cambia aunque la ADH esté alta (11560078). Por eso el test no la comprueba (S18). El texto (V18) describe lo que se ve y vale para «tras la carrera», que es lo que mide el error 9. No propongo cambiar nada; lo dejo escrito (D6).

## 5. Frases para guardar con las fichas

Las fichas E6, E7, E8 y M16 no tienen entradas en `fuentesDeTextos` (`src/fisiologia/bibliografia.ts`). La mayoría de sus datos se apoyan en frases de las relaciones 251–260, de los casos y del aviso. Estos no: sus frases las cotejé en la N7 (apartado 3.3) pero no se guardaron. Todas están en el resumen de PubMed (cotejadas otra vez hoy).

| # | Ficha y afirmación | PMID | Frase literal |
| --- | --- | --- | --- |
| F1 | E6 · «también en pruebas más cortas y en deportes de equipo» | 32097926 | «Cases of hyponatremia are mostly reported after endurance sports, but are also observed after shorter duration events and in team sport athletes.» |
| F2 | M16 · la cuenta del sudor | 16180947 | «a loss of 159 mEq of sodium plus potassium (roughly equivalent to 1.5 teaspoons of table salt) would be required to produce the same effect as the net increase of 1 L water» |
| F3 | E7 · las pastillas de sal no la previenen (V9) | 32097177 | «Sodium supplementation did not prevent EAH nor cause hypernatremia.» |
| F4 | E8 · el calor como factor de riesgo | 32097177 | «This was the first study to show that hot race climates are an independent risk factor for EAH and hypernatremia.» (ya está en la bibliografía; falta ligarla a la ficha) |
| F5 | E8 · la hiponatremia con frío | 29955376 | «Hyponatremia has been associated with high fluid intake in races performed under cool weather, such as the Boston Marathon during spring.» |
| F6 | E6 · corredores lentos | 32097177 | «averaged 5 to 6 hours longer to cover 50 miles (80 km) than the other participants» (apoyo de la de 15829535, que ya está en la 259) |
| F7 | E6 y E7 · pesar; ganar peso avisa | 17465635 | «by monitoring weight changes during races to detect positive fluid balance before the onset of mental status changes» |
| F8 | E6 y E7 · ganar peso avisa | 28781178 | «Body weight gain correlated with EAH (r=-0.21, P = .02).» |
| F9 | E6 · «en un estudio» (V4) | 28363731 | «22 marathon runners were included.» |
| F10 | E8 y aviso · se confunde con el golpe de calor (V14, V21) [CONTENIDO NUEVO] | 29365179 | «Symptoms of hyponatremia can be mistaken for heat exhaustion or heat stroke.» |
| F11 | E8 · corredor desplomado: pensar en lo grave (V14) [CONTENIDO NUEVO] | 21948122 | «providers must first maintain vigilance for other potential life-threatening aetiologies that cause collapse, such as cardiac arrest, exertional heat stroke or exercise-associated hyponatraemia» |

Lo demás ya tiene frase guardada: «la mayoría no la tiene» (caso 39), «tres veces más» (caso 40), «no da ventaja» (caso 38), «si se bebe de más, diluye» (251), la creatinina (258), la ADH del esfuerzo (257), el sodio del sudor (256), la forma leve (260) y todo el aviso.

**Sin frase:** «una bebida deportiva tiene mucho menos sodio que el plasma». La frase guardada dice el resultado («Sports drinks will, if overconsumed, result in hyponatraemia»), no la composición. Es un dato de etiqueta y lo dejaría; si Edu prefiere ceñirse a la frase: «una bebida deportiva, si se bebe de más, también diluye».

## 6. El encargo de diseño de la salida «sudor»

Está bien planteado: el sitio, los conflictos y los entregables. Antes de llevarlo a claude.ai corregiría esto (los dos primeros son errores; los demás, añadidos):

| # | Dónde | Qué dice | Qué cambiar | Motivo |
| --- | --- | --- | --- | --- |
| E1 | «Qué hay que colocar», 1 | «Solo existe en «Horas» con la prueba puesta […] sin prueba, no se dibuja» y «en reposo, 0» | «Solo existe en «Horas», cuando el sudor del modelo es mayor que 0: con la prueba, con el calor o con los dos» | K11: el calor suda aunque no haya prueba (calor a tope sin prueba: sudor +0,52 «↑↑», natremia +0,20). Si se ata a la prueba, ese estado sube la natremia sin que el dibujo enseñe por dónde se va el agua |
| E2 | «Qué hay que colocar», 1 | «Sale del volumen extracelular (como las pérdidas digestivas), no de las células» | Añadir: «Pero como lleva poco sodio, lo que queda fuera de las células se concentra y las células también pierden agua: la flecha blanca de las células al intersticio tiene que verse con el sudor (caso 40: natremia ↑, células ↓). Es la diferencia con las pérdidas digestivas, que solo vacían el extracelular» | Es la lección del sudor: una pérdida de agua con poco sodio se reparte entre los dos compartimentos y sube la natremia. La tabla de casos no trae el volumen de las células y el diseño podría dejarlas quietas |
| E3 | «Qué hay que colocar», 1 | «gotas claras, sin partículas de sodio o con muy pocas» | «con muy pocas partículas de sodio (más o menos una por cada cuatro del plasma), no sin ninguna» | El sudor lleva sodio y en pruebas largas con calor cuenta (aviso de la ficha). «Sin partículas» enseñaría que es agua sola |
| E4 | Tabla de casos | Casos 37, 38, 40, 46 y 47 | Añadir el **41** (calor según la sed: sudor +0,65, agua −0,21, sodio −0,12, vol. extracelular −0,24, vol. circulante −0,18, natremia +0,13, célula −0,13, ADH +0,64, sed +0,54, diuresis −0,71, osm. urinaria +0,55) y decir que en el **39** (sin prueba ni calor) no hay sudor | El 41 es el mismo sudor del 40 con la bebida repuesta casi del todo: mucho sudor y natremia «=». Sin él, el dibujo solo se prueba en los extremos. La «ingesta» del 41 la calcula la vista: pedírsela a la sesión de programación |
| E5 | «Lo que el dibujo tiene que dejar ver» | «Con el sudor al máximo (caso 40)…» | «Con mucho sudor (caso 40)…» | El máximo del modelo es la ultra con calor (+0,73) |
| E6 | «Lo que el dibujo tiene que dejar ver» | — | Añadir: «El dibujo tiene que dejar comparar de un vistazo lo que entra (bebida) con lo que sale (sudor y orina): la natremia depende de ese balance, no del sudor solo» | Es la idea de los casos 38, 41 y 47, y lo que deshace el error 3 |

Los valores de la tabla del encargo coinciden con el motor (sudor, agua, sodio, volúmenes, natremia, célula, ADH, sed, diuresis y osmolaridad urinaria de los casos 37, 38, 40, 46 y 47). La «ingesta» no la he comprobado: sale de la vista, no del modelo. «Unas cuatro veces menos» sodio que el plasma es correcto (27 %).

## 7. Decisiones para Edu

Responde con una lista (por ejemplo: «V y W todos sí, D1 sí…»).

| # | Decisión | Recomendación |
| --- | --- | --- |
| D1 | **Golpe de calor** [CONTENIDO NUEVO] en la consulta del calor (V14) y en el aviso (V21), con dos fuentes nuevas: 29365179 y 21948122 (F10 y F11). Alternativa: no nombrarlo, porque el simulador no lo tiene | **Sí.** Con calor y un corredor confuso es lo primero que hay que descartar, y la ficha ahora solo ofrece «natremia alta o baja» |
| D2 | **Nombres de los casos 40–42:** no dicen que hay una maratón («Calor sin beber»). Opciones: (a) dejarlos y decirlo en los textos (V3, V11, W3); (b) renombrarlos «Maratón con calor sin beber», «Maratón con calor bebiendo según la sed» y «Mayor: maratón con calor bebiendo según la sed» | **(a)**. Renombrar toca datos, documentos generados y capturas, y el nombre largo se corta en el móvil. Si se prefiere (b), es de Sonnet 5.5 |
| D3 | **El aviso con una hiponatremia que no es del ejercicio** [MODELO] (apartado 4). Opciones: (a) dejarlo; (b) exigir además la bebida por encima de 0 | **(b)**, si es un cambio pequeño: una condición más en `avisoHiponatremiaEjercicio` y un test. No cambia ningún caso (38, 44 y 47 tienen la bebida a tope) |
| D4 | **La forma leve en el aviso** (V21): «Si es leve, se trata dejando de beber.» Alarga el aviso una frase | **Sí.** Es lo que más se va a ver y lo que un fisioterapeuta puede hacer |
| D5 | **Guardar F1–F9** en `fuentesDeTextos`, ligadas a las fichas nuevas, y pasar `npm run cotejar -- natremia` | **Sí.** Es la regla del proyecto: cada dato, con su frase |
| D6 | **Osmolaridad urinaria del caso 37** («↑» en el modelo; la fuente dice que durante el esfuerzo no cambia) | **Dejarlo**, con el texto de V18 |
| D7 | **Límite «la prueba y el tratamiento cuentan a la vez»** en el aviso de la ficha de la prueba (V4). Alarga un aviso ya largo. Alternativa: solo en `calibracion.md` | **Sí**: los casos 44, 45 y 48 se leen como «después de la carrera» y el simulador no hace eso |
| D8 | **Encargo de diseño:** corregir E1–E6 en `docs/natremia/encargo-n7-diseno.md` antes de llevarlo a claude.ai | **Sí**, al menos E1, E2 y E3 |

**Sesión y modelo.** Aplicar V1–V22, W1–W8 y F1–F11 es cambiar textos en `fichas.ts`, `vista.ts` e `index.ts` (aviso), añadir las frases y los dos artículos a `bibliografia.ts`, y pasar `npm run cotejar -- natremia`, `npm run fuentes -- natremia` y `npm run revision-fichas -- natremia`: una sesión corta con Sonnet 5.5. Si se aprueba D3 (b), mejor Opus 5.5, porque toca el motor de avisos y sus tests. Corregir el encargo (D8) es de Sonnet 5.5, y después va al modo diseño de claude.ai. No hace falta otra revisión mía si los textos se copian tal cual; sí la pediría para los textos que salgan del diseño del sudor (rótulos y la fila de «Cómo leerla»).

## Fuentes

Según PubMed (resúmenes consultados y frases cotejadas con E-utilities el 26 nov 2026).

| PMID | Artículo | Para qué | DOI |
| --- | --- | --- | --- |
| 29365179 | Oh RC, Malave B, Chaltry JD. Collapse in the Heat - From Overhydration to the Emergency Room - Three Cases of Exercise-Associated Hyponatremia Associated with Exertional Heat Illness. Mil Med. 2018;183(3-4):e225-e228 | **Nueva** (D1). Tres casos clínicos: la hiponatremia se confunde con el golpe de calor (F10) | [10.1093/milmed/usx105](https://doi.org/10.1093/milmed/usx105) |
| 21948122 | Asplund CA, O'Connor FG, Noakes TD. Exercise-associated collapse: an evidence-based review and primer for clinicians. Br J Sports Med. 2011;45(14):1157-62 | **Nueva** (D1). Revisión: ante un corredor desplomado, descartar primero lo grave (F11) | [10.1136/bjsports-2011-090378](https://doi.org/10.1136/bjsports-2011-090378) |
| 32097926 | Hew-Butler T. Exercise-Associated Hyponatremia. Front Horm Res. 2019;52:178-189 | Ya en la bibliografía. Frase nueva F1 | [10.1159/000493247](https://doi.org/10.1159/000493247) |
| 16180947 | Weschler LB. Exercise-associated hyponatraemia: a mathematical review. Sports Med. 2005;35(10):899-922 | Ya en la bibliografía. Frase nueva F2 | [10.2165/00007256-200535100-00005](https://doi.org/10.2165/00007256-200535100-00005) |
| 32097177 | Lipman GS, et al. Effect of Sodium Supplements and Climate on Dysnatremia During Ultramarathon Running. Clin J Sport Med. 2021;31(6):e327-e334 | Ya en la bibliografía. Frases F3, F4 y F6. Estudio observacional de 266 corredores | [10.1097/JSM.0000000000000832](https://doi.org/10.1097/JSM.0000000000000832) |
| 17465635 | Siegel AJ. Hypertonic (3%) sodium chloride for emergent treatment of exercise-associated hypotonic encephalopathy. Sports Med. 2007;37(4-5):459-62 | Ya en la bibliografía. Frase nueva F7 | [10.2165/00007256-200737040-00049](https://doi.org/10.2165/00007256-200737040-00049) |
| 28363731 | Mansour SG, et al. Kidney Injury and Repair Biomarkers in Marathon Runners. Am J Kidney Dis. 2017;70(2):252-261 | Ya en la bibliografía. Frase nueva F9 | [10.1053/j.ajkd.2017.01.045](https://doi.org/10.1053/j.ajkd.2017.01.045) |

Los PMID 29955376 y 28781178 (F5 y F8) se citan tal como están en la bibliografía; he cotejado la frase, no he vuelto a leer el resumen entero.

**Alternativa a F10**, si Edu prefiere una revisión a tres casos clínicos: Gauer RL, McNutt R, Bryan K. Heat-Related Illnesses. Am Fam Physician. 2026;113(4):369-381 (PMID 42101601), con «because they can mimic heat stroke but require different treatments» (cotejada).

**Sin fuente comprobada:** que una bebida deportiva tiene mucho menos sodio que el plasma (apartado 5), y que a un corredor confuso no se le da de beber aunque no haya ganado peso (por eso V5 lo deja en «si ha ganado peso»).
