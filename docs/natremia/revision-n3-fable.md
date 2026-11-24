# Natremia — Revisión de Fable 5.2 de la fase N3 (calibración)

24 nov 2026 · revisión fisiológica y docente de `docs/natremia/calibracion.md` y del modelo calibrado (`src/temas/natremia/`, commit `e98d446`). No se ha tocado código, datos ni tests: este documento es lo único que cambia. **Todo lo marcado [MODELO] necesita el visto bueno de Edu.**

## Resumen

- **La calibración es correcta y honrada.** Ninguna relación cambia de signo, los motivos están escritos y las 22 celdas dudosas están a la vista. No he encontrado ningún error de fisiología en los datos.
- **Las 22 celdas no son 22 problemas. Son cuatro.** Casi todas salen de una de estas cuatro causas (apartado 1.1):
  1. **Se orina lo que se bebe.** En estado estable, la sed y la diuresis van juntas. La tabla pide a veces sed «↑» con orina «↓» y concentrada, y eso no cabe.
  2. **El riñón reabsorbe el sodio que entra.** Sin sal ni pérdidas, la reabsorción de sodio vuelve a 0 y el sodio urinario solo depende del agua de la orina.
  3. **La osmolaridad se mueve más que la natremia** (relación 210 a 1,65). Con el mismo paciente salen flechas distintas en dos valores que deberían ir juntos.
  4. **La insuficiencia suprarrenal quedó floja.** Cuatro «ajustes finos» (222, 223, 34 y 36) la debilitan y por eso la renina no llega a «↑↑».
- **La regla de motor «el volumen manda» no hace falta.** Sumar osmolaridad y volumen ya es la fisiología estándar: la falta de volumen baja el umbral osmótico (PMID 4750450). De las cuatro celdas que se le atribuyen, solo una depende de la ADH. Propongo expresarla con datos, como ya se hizo con la 16 y la 16b (apartado 3).
- **Las dos relaciones nuevas son correctas.** Para edad ⊗ 9 hay una frase literal mejor que la que se cita (PMID 1858944). Para hiperglucemia → sodio urinario no hay frase literal directa: tendría que entrar como supuesto, igual que la 230 (apartado 2).
- **De los 67 ajustes, los cuatro que llegaron al máximo son aceptables**: son ganancias de un bucle, no magnitudes fisiológicas. Los dudosos son otros: la 15 (se puede dejar en 1 sin romper nada), la 64 por encima de 0, la 210, la 216 por encima de 1 y los cuatro de la suprarrenal (apartado 4).
- **El modelo queda muy justo.** Muchas celdas pasan por una centésima. Con medio paso de integración se rompe una. Conviene exigir margen en la próxima calibración.
- **Propongo 14 decisiones** (apartado 5). Si se aceptan, quedan resueltas 19 de las 22 celdas con cambios de tabla o relaciones nuevas, y 3 pasan a una calibración corta (ADH del caso 6, renina del caso 8 y sed del caso 7).

## Cómo lo he comprobado

He simulado el modelo calibrado con el motor real (`src/motor/motor.ts`) en un prototipo desechable, fuera del repositorio. Encima he probado cada propuesta una a una, sin recalibrar, y he contado qué celdas se rompen y cuáles se resuelven de las 247 + 22. También he hecho barridos de cada mando de 0 a 1. No es una calibración: sirve para separar lo que es de estructura de lo que es de intensidades. Los números entre paréntesis son valores del modelo (−1 a +1).

## 1. Las 22 celdas pendientes

### 1.1 Las cuatro causas de fondo

**(a) Se orina lo que se bebe.** El agua corporal es un acumulador. Solo se detiene cuando lo que entra iguala lo que sale. Con la 13 en 1,5 y la 19 en 1,51, eso significa **sed ≈ diuresis**, salvo que haya otra entrada o salida de agua (polidipsia, pérdidas digestivas, falta de acceso). Además, la osmolaridad urinaria solo depende de la reabsorción de agua (18), que es la misma que decide la diuresis (16). Consecuencia: **en estado estable la orina solo se concentra si se bebe menos.** Lo he comprobado en el caso 8: aunque suba la ADH de 0,16 a 0,46, la reabsorción de agua se queda en 0,08–0,10, porque el agua retenida enciende el escape (75) hasta que la orina vuelve a igualar la bebida. Es la misma idea que el D3 de la hipertensión, aplicada al agua. Merece una frase en la propuesta, junto a la regla del estado estable.

**(b) El riñón reabsorbe el sodio que entra.** Es la regla del estado estable, ya aprobada. Sin sal ni pérdidas, la reabsorción de sodio acaba en 0 y la relación 225 no aporta nada: el sodio urinario sale solo de la 230 (el agua de la orina).

**(c) La 210 vale 1,65.** La osmolaridad amplifica la natremia. Sin glucosa, las dos deberían dar la misma flecha. No la dan en tres situaciones: caso 1 en días (natremia ↓ −0,39, osmolaridad ↓↓ −0,56), caso 6 (↓ −0,48 y ↓↓ −0,66) y caso 11 con edad 0 (↑ 0,37 y ↑↑ 0,54). Un alumno verá «sodio algo bajo» y «osmolaridad muy baja» en el mismo paciente.

**(d) La suprarrenal quedó floja.** En el caso 8 la aldosterona baja a −0,58 y el volumen circulante efectivo solo a −0,24. Con ese volumen, la renina no puede ser «↑↑» si la dieta baja en sal (volumen −0,22) tiene que dar «↑».

### 1.2 Las 12 contradicciones

| # | Celda | Tabla | Modelo | ¿Es correcto el razonamiento? | Flecha fisiológica | Recomendación |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Caso 1, días · Diuresis | ↓ | ↓↓ (−0,81) | Sí. En días no hay escape y la ADH está al máximo | **↓↓.** El SIADH recién instaurado concentra la orina al máximo; el escape llega después | **Cambiar la tabla** a «↓ o ↓↓». Enseña bien el escape: ↓↓ en días, «= o ↓» en estable |
| 2 | Caso 5 · Sodio urinario | ↓↓ | ↓ (−0,49) | Sí, por la causa (b) | ↓ o ↓↓. En la realidad es muy bajo porque esa dieta también es pobre en sal, y el modelo no lo ve | **Cambiar la tabla** a «↓ o ↓↓». La parte de T16 (que la dieta baje el sodio) ya se descartó por falta de frase. Ojo: la explicación de la rueda dice «muy pocas proteínas y sal» (ver D13) |
| 3 | Caso 5 · Diuresis | ↑ | = (0,11) | Sí, por la causa (a): diuresis = bebida de la polidipsia − lo que baja la sed | = o ↑. Lo que enseña el caso es que **no puede** orinar más; muchos pacientes no tienen poliuria | **Cambiar la tabla** a «= o ↑». Se mantiene el test «menos que en el caso 4» |
| 4 | Caso 6 · Sed | ↑ | = (−0,04) | A medias. No es imposible: falta margen. Sed = (1,51 × diuresis + pérdidas) / 1,5; con diuresis −0,44 y pérdidas 0,6 sale −0,04. Con una diuresis de −0,2 saldría «↑» | **↑.** La falta de volumen da sed; por eso bebe agua y la retiene | **Cambiar la tabla** a «= o ↑» por ahora y dejar «↑» como objetivo de la recalibración. No romper la convención isotónica |
| 5 | Caso 6, días sin agua · Natremia | ↑ | ↑↑ (0,80) | Sí. Una pérdida isotónica no cambia la natremia; sin agua sube como en el caso 10 | ↑ o ↑↑. La lección es el sentido, no el tamaño | **Cambiar la tabla** a «↑ o ↑↑» |
| 6 | Caso 6, días sin agua · Osmolaridad | ↑ | ↑↑ (0,86) | Ídem | Ídem | **Cambiar la tabla** a «↑ o ↑↑» |
| 7 | Caso 9 · Sodio urinario | = | ↑ (0,32) | Sí. El modelo no ve que la orina abundante diluye el sodio | **=.** En la diuresis osmótica el sodio urinario queda intermedio: no sirve para valorar el volumen | **Añadir la relación** hiperglucemia → sodio urinario (−), como supuesto (apartado 2). En el prototipo, con peso 0,3 sale «=» (0,11) y no rompe nada |
| 8 | Caso 9, minutos · Células del cerebro | ↓↓ | ↓ (−0,44) | Sí. En minutos y días solo cuenta la osmolaridad (227) | ↓ o ↓↓. La tabla pedía «↓↓» para marcar la diferencia con el estado estable, no por un dato | **Cambiar la tabla** a «↓ o ↓↓» |
| 9 | Caso 11, días · Células del cerebro | ↓ | ↓↓ (−0,54) | Sí. Con natremia «↑↑» sin adaptar, las células se encogen como en el caso 10 | **↓↓**, igual que el caso 10 en días. No hay motivo fisiológico para que el mayor se encoja menos | **Cambiar la tabla** a «↓ o ↓↓». Después, subir la 227 por encima de 0 (ver apartado 4.2): el 0,7 se puso para esta celda |
| 10 | Caso 11 · Sed | ↑ | ↑↑ (0,92) | Sí. La edad no toca la sed | ↑ o ↑↑, y **menos que un joven** con la misma osmolaridad | **Añadir la relación** edad ⊗ 9 con peso moderado y **cambiar la tabla** a «↑ o ↑↑», con un test de comparación (apartado 2) |
| 11 | Caso 11, días · Sed | ↑ | ↑↑ (0,93) | Ídem | Ídem | Ídem |
| 12 | Caso 11, días · Sodio urinario | = o ↑ | ↓ (−0,19) | Sí. En días el riñón ya retiene sodio y el mayor concentra peor | ↓ o =. Con falta de volumen añadida, el sodio urinario baja | **Cambiar la tabla** a «↓ o =» |

### 1.3 Las 4 del «límite del motor»

El motivo escrito («la ADH suma osmolaridad y volumen») solo explica bien una de las cuatro.

| # | Celda | Tabla | Modelo | Causa real | Flecha fisiológica | Recomendación |
| --- | --- | --- | --- | --- | --- | --- |
| 13 | Caso 6 · ADH | ↑ | = (0,15) | Sí es la ADH: la supresión osmótica (8 por debajo de 0, a 1,6) pelea con la 63. Falta una centésima | **↑.** Es la lección N4 | **Añadir una relación** (la regla N4 como datos, apartado 3) y recalibrar. En una búsqueda corta sale 0,19 sin romper nada |
| 14 | Caso 6 · Osmolaridad | ↓ | ↓↓ (−0,66) | Causa (c): la natremia es «↓» (−0,48) y la 210 la amplifica | ↓ o ↓↓, **la misma flecha que la natremia** | **Cambiar la tabla** a «↓ o ↓↓» y vigilar la causa (c) en la recalibración (D9) |
| 15 | Caso 8 · Osmolaridad urinaria | ↑ | = (0,07) | Causa (a), no la ADH. La tabla pide sed «= o ↑», diuresis «= o ↓» y orina concentrada: las tres no caben | **↑ respecto a lo que tocaría**: con osmolaridad baja la orina debería estar muy diluida. Respecto a una persona sana, puede ser «=» | **Cambiar la tabla** a «= o ↑» y explicarlo en la nota: «inadecuadamente normal» |
| 16 | Caso 8 · Sodio urinario | ↑ | = (0,04) | Causas (a) y (b): sin flujo de sodio, solo sube si la orina se concentra | **No bajo**, que es lo que se usa en la clínica: «alto para alguien a quien le falta volumen» | **Cambiar la tabla** a «= o ↑». La pareja 6–8 sigue enseñando: −0,57 frente a +0,04 |

**Una idea docente que sale de aquí.** En la hiponatremia, lo «normal» puede ser lo anormal. Una ADH «=», una orina «=» o un sodio urinario «=» con la osmolaridad baja son **inadecuadamente normales**: deberían estar muy bajos. Las flechas del simulador comparan con una persona sana, no con lo que tocaría. Conviene decirlo en las notas de los casos 6 y 8 y en una ficha. Es texto propio; no necesita relación nueva.

### 1.4 Las 6 «no conseguidas»

| # | Celda | Tabla | Modelo | Qué pasa | Flecha fisiológica | Recomendación |
| --- | --- | --- | --- | --- | --- | --- |
| 17 | Caso 7 · Sed | ↑ | = (0,08) | No es imposible: el caso 7 no llega al equilibrio y la causa (a) no lo ata. La sed por volumen (0,29) se anula con la osmolaridad baja (−0,27), y la 31 se bajó a 0,1 | **↑.** La angiotensina II da sed en la insuficiencia cardíaca | **Recalibrar** con «↑» como objetivo. Si no sale, «= o ↑» |
| 18 | Caso 8 · Sed | = o ↑ | ↓ (−0,16) | Causa (a): si la diuresis es «= o ↓», la sed también | = o ↓. La propia nota dice «más que sed, apetito por la sal» | **Cambiar la tabla** a «↓ o =», coherente con la diuresis |
| 19 | Caso 8 · Renina | ↑↑ | ↑ (0,37) | Causa (d). Con los pesos de partida de la suprarrenal (222, 223, 34 y 36 en 1) la renina sale ↑↑ (0,56), pero la natremia baja a ↓↓ (−0,57) | **↑↑.** Es el dato de laboratorio que la define (PMID 25617169) | **Cambiar la tabla y deshacer cuatro ajustes** [MODELO]: natremia, osmolaridad, sodio corporal y volumen extracelular del caso 8 a «↓ o ↓↓», y la suprarrenal a sus pesos de partida. Un Addison completo sin tratar es grave: «↓↓» es defendible |
| 20 | Caso 13 · ADH | = | ↓ (−0,15) | La osmolaridad baja un poco (−0,14, «=») y la 8 por debajo de 0 lo amplifica | = o ↓. Es el espejo del caso 12, donde la tabla ya acepta «= o ↑» | **Cambiar la tabla** a «= o ↓». La regla N4 como datos también la arregla (−0,12) |
| 21 | Caso 13 · Osmolaridad urinaria | = | ↓ (−0,20) | Sigue a la ADH | = o ↓, por lo mismo | **Cambiar la tabla** a «= o ↓» |
| 22 | Caso 13 · Sodio urinario | ↓ | ↓↓ (−0,54) | Causa (b) con flujo: se excreta lo que se ingiere | ↓ o ↓↓. Con una dieta muy baja en sal, el sodio urinario es muy bajo | **Cambiar la tabla** a «↓ o ↓↓» |

## 2. Las dos relaciones nuevas

### Edad ⊗ 9 (con los años, la misma osmolaridad da menos sed) [MODELO]

**Es correcta**, con un matiz.

- **Frase literal, mejor que la que se cita.** PMID 1858944 (Phillips et al., *Am J Physiol* 1991, «Reduced osmotic thirst in healthy elderly men»). Comprobado en PubMed el 24 nov 2026. Del resumen: «This reduced thirst in the old group seemed to be mainly due to a lower thirst sensitivity (P less than 0.05) to hypertonicity, although there was also a tendency toward an increased thirst threshold.» Es un ensayo con suero hipertónico, sin falta de volumen: aísla justo la relación 9. No está en la bibliografía común; hay que añadirlo y cotejar la frase con el script.
- **El PMID 6472364 también vale** («they were less thirsty and drank less after water deprivation»), pero mezcla osmolaridad y volumen.
- **El matiz.** Una revisión que ya está en la bibliografía, el PMID 11528342, dice lo contrario sobre el mecanismo: «a higher osmotic operating point for thirst sensation (with little or no change in sensitivity)» y «A diminished sensation of thirst in the elderly relative to young adults is generally absent when a volume stimulus is absent». Es decir: unos autores lo ponen en la sed osmótica y otros en la sed por volumen. Para el simulador da igual el matiz, pero la ficha no debe decir «está demostrado que la sed osmótica baja». Una redacción segura: «Con los años se nota menos la sed».
- **Cuánto.** No conviene buscar la flecha «↑» a toda costa. En el prototipo hace falta un peso de 0,7–0,8 para que la sed del caso 11 baje a «↑», y con ese peso **un mayor con diabetes insípida y agua libre se deshidrata hasta el tope** (natremia 0,93; agua −1,00). Con 0,3–0,4 no se rompe ninguna celda, la sed del caso 11 baja de 0,92 a 0,81–0,74 (la del caso 10 sigue en 0,92) y el mayor con diabetes insípida queda en natremia 0,36–0,44, sin tope.
- **Propuesta.** Relación `modula` de la edad sobre la 9, signo «−», peso 0,3–0,4. Tabla del caso 11: sed «↑ o ↑↑». Test nuevo de comparación: «con la misma falta de agua, el mayor tiene menos sed que el joven». Al entrar, la 121 (edad ⊗ 67, hoy en 1,14) debería bajar: hoy carga ella sola con «bebe menos».

### Hiperglucemia → sodio urinario (−) [MODELO]

**Es correcta como aritmética, pero no he encontrado una frase literal directa.**

- **Por qué es correcta.** El sodio urinario es una concentración (N8). La glucosa que no se reabsorbe arrastra agua: la misma cantidad de sodio sale en más orina. Es la misma lógica que la 230, y la 230 no la cubre porque en la hiperglucemia la orina abundante no viene de una reabsorción de agua baja.
- **Lo más cercano en PubMed** (resúmenes leídos el 24 nov 2026):
  - PMID 38610721, ya en la bibliografía: «osmotic diuresis with sums of the urinary sodium plus potassium concentration lower than the baseline euglycemic [Na]S, which results in a [Na]S increase». Dice que la orina de la diuresis osmótica lleva menos sodio y potasio que el plasma. Es la mejor frase, pero compara con el plasma, no con la orina de antes. (En el resumen, la S va como subíndice.)
  - PMID 29511980 (*Int Urol Nephrol* 2018): «Water loss is relatively greater than the loss of sodium plus potassium leading to hypernatremia». Misma idea.
  - PMID 9398128 (*Am J Kidney Dis* 1997): «Glucose accounted for 60% of the urinary osmoles in rats and humans.» Indirecta: la glucosa ocupa el sitio de los demás solutos.
  - PMID 31956343 (*Diabetol Metab Syndr* 2020, estudio piloto con 10 pacientes): «The spot urinary sodium concentration decreased from 159 ± 43 to 98 ± 35 mEq/L (p < 0.02)». Es con un inhibidor de SGLT2, no con hiperglucemia, y la renina sube a la vez. Sirve de apoyo, no de prueba.
- **Conclusión.** No hay frase que diga literalmente «la diuresis osmótica baja la concentración de sodio en la orina». Si entra, entra **como supuesto validado por Edu**, igual que la 230, con la frase del 38610721 como respaldo indirecto.
- **Propuesta.** Relación de suma, signo «−», umbral 0,25 (el mismo de la 203), escala «días», peso de partida 0,3–0,45. En el prototipo, con 0,3–0,6 el caso 9 da «=» y no se rompe nada.
- **Si Edu no quiere otro supuesto:** cambiar la tabla del caso 9 a «= o ↑».

## 3. La regla «una pérdida de volumen importante manda sobre la osmolaridad»

### ¿Es necesaria como regla de motor?

**No.** Por tres motivos.

1. **Sumar ya es la fisiología estándar.** El experimento que se cita (PMID 4750450) no dice que el volumen sustituya a la osmolaridad. Dice: «At these levels of hypovolemia, the osmoregulatory system continued to function but showed a lower threshold and increase sensitivity to osmotic stimulation.» El volumen **desplaza el umbral** osmótico. En una suma dentro de una tanh, añadir un término de volumen es justo eso: desplazar el umbral. Una regla de «máximo» o de sustitución sería menos fiel que lo que hay.
2. **No arreglaría lo que se le atribuye.** De las cuatro celdas, dos (osmolaridad urinaria y sodio urinario del caso 8) salen de la causa (a), no de la ADH: lo he probado subiendo la ADH del caso 8 hasta 0,46 y no se mueven. La tercera (osmolaridad del caso 6) sale de la 210. Solo la ADH del caso 6 depende de esto, y le falta una centésima.
3. **El motor se comparte con la hipertensión.** Un cambio de cálculo obliga a demostrar otra vez que la instantánea no cambia.

### Cómo expresarla con el menor cambio [MODELO]

**Con datos, repitiendo lo que ya se hizo con la 16 y la 16b (232) y la dieta pobre en solutos (221).**

- **Partir la 8 en dos**, solo en la natremia: la 8 actúa por encima de 0 (la osmolaridad alta sube la ADH) y una **8b** nueva actúa por debajo de 0 (la osmolaridad baja la frena). En la biblioteca común la 8 no cambia; el tema la importa con `intensidadNegativa: 0`, como hace con la 16.
- **Una relación `modula` del volumen circulante efectivo sobre la 8b**, signo «+»: factor = 1 + k × volumen. Con el volumen bajo, la osmolaridad baja frena menos la ADH. Con el volumen normal no cambia nada.
- **Fuente:** la frase de arriba del PMID 4750450 («a lower threshold»), ya en la bibliografía. Las dos relaciones nuevas necesitan explicación y frase propias.
- **No toca el motor** ni la hipertensión. La 63 sigue como está, con su umbral.

**Lo que da en el prototipo.** Sin recalibrar se pasa de largo (la ADH del caso 6 sube a 0,84 y la natremia baja a ↓↓). Con una búsqueda corta (unos 850 intentos sobre 19 pesos), con k = 1,27 y la 63 bajada de 2,89 a 1,5: **ninguna celda rota**, la ADH del caso 6 en «↑» (0,19) y la del caso 13 en «=» (−0,13). El caso 8 no cambia, como era de esperar. Es una prueba de que cabe, no la calibración definitiva.

**Ventaja añadida.** La 63 deja de necesitar un peso de 2,89, y el caso 13 deja de depender de que el volumen pase o no el umbral por dos centésimas.

**Si Edu prefiere no añadir relaciones:** aceptar «= o ↑» en la ADH del caso 6. Pero entonces la lección N4 casi no se ve: en el barrido de pérdidas digestivas la ADH no pasa de 0,07 hasta el 80 % del mando y solo llega a 0,15 al final.

## 4. Los 67 ajustes

### 4.1 Los que llegaron al máximo

**Idea previa.** Un acumulador se detiene cuando sus entradas y salidas se igualan. Si se multiplican todas por lo mismo, el estado estable no cambia. Por eso, en las relaciones que entran en el agua o en el sodio (13, 19, 67, 201, 202, 204, 205, 206), **el número solo significa algo comparado con los demás del mismo acumulador y con el horizonte de «días»**. Un «3» no quiere decir «tres veces más fuerte que en la realidad».

| # | Valor | Veredicto | Por qué |
| --- | --- | --- | --- |
| 67 | 3 | **Aceptable** | Es la velocidad con que se vacía el agua frente a la del sodio (205 = 0,7): el agua va unas cuatro veces más deprisa. El sentido es el correcto: el agua se ajusta en horas y el sodio tarda días. No está pegado al máximo por falta de sitio: con 2,5 se rompen 4 celdas y con 4 se rompen 2. Hay una ventana, y el 3 está dentro |
| 203 | 3 | **Aceptable, con una reserva** | Una diuresis osmótica que puede más que la ADH tiene fuente: PMID 108167, «an ineffective effort to conserve water in the face of an overwhelming solute diuresis caused by the glucosuria». También hay ventana (2,5 rompe 1; 4 rompe 5). La reserva: el agua solo baja al final del mando (−0,18 con el mando en 1; hasta 0,5 incluso sube algo) y la natremia no es monótona (mínimo −0,38 con el mando en 0,8; −0,31 en 1). Es el conflicto de la sed (E9), que sigue ahí. Enseña lo correcto, pero muy justo |
| 75 | 3 | **Aceptable** | El escape tiene que devolver la orina a lo que se bebe: es la ganancia de un bucle. Ventana clara: con 2 o menos, el agua del SIADH pasa a ↑↑; con 4, la natremia ya no llega a ↓↓. Efecto secundario: actúa con muy poca agua retenida (0,05 en el caso 8). Probé un umbral de 0,05–0,1 y rompe 3–5 celdas: no lo recomiendo ahora |
| 77 (por debajo de 0) | 3 | **Dudoso por la forma** | Crea un escalón al final del mando de pérdidas digestivas. De 0,9 a 1: simpático de 0,09 a 0,45, renina de 0,68 a 0,94, natremia de −0,29 a −0,48. No está acotado por arriba (con 4 no se rompe nada): el calibrador lo habría subido más. Además, el orden de los umbrales es raro: la ADH no osmótica empieza en −0,2 (la 63) y el simpático en −0,4, cuando el simpático responde antes que la ADH. Propuesta para la recalibración: probar en la natremia un umbral de −0,2 con un peso menor |
| 23 | 2 | **Aceptable** | Va con la 77. Con 3 no se rompe ninguna celda de flecha; bien dejarla en 2 para no tocar el tope de la renina |

### 4.2 Las asimetrías nuevas

| # | Por encima / por debajo de 0 | Veredicto | Por qué |
| --- | --- | --- | --- |
| 8 | 0,65 / 1,6 | **Dudosa en el tamaño** | El sentido es defendible: la ADH basal es baja y se suprime con poco. Pero 2,5 veces es mucho, y junto con la 210 (1,65) hace que una natremia de −0,08 (caso 13) baje la ADH a «↓». Además, por encima de 0 la ADH (0,65) responde menos que la sed (1,75), cuando en la fisiología la ADH responde antes. Con la regla N4 como datos se puede revisar |
| 9 | 1,75 / 0,7 | **Aceptable** | La sed tiene suelo: una persona sana casi no tiene sed, así que puede bajar poco. La ganancia alta por encima de 0 es lo que mantiene la natremia en la diabetes insípida |
| 64 | 1,75 / 0,62 | **Dudosa: va al revés** | No está en la lista del documento como asimetría nueva, pero lo es. La falta de volumen es un estímulo fuerte de la sed; el exceso de volumen la frena poco. Aquí es al contrario. Efecto visible: con la sal alta la sed sale «=» (−0,01) con la osmolaridad «↑» (0,32), y **la nota del caso 12 dice «da sed, se bebe»**. Con la 64 por encima de 0 en 1 no se rompe nada; con 0,6, la sed del caso 12 sale «↑» (0,18) y solo se rompe una celda por una centésima (sodio urinario 0,49) |
| 225 | 0,9 / 1,19 | **Aceptable, casi innecesaria** | Con 1 y 1 solo se rompe una celda por una centésima (caso 10 en días, −0,16). Tiene sentido (una concentración tiene suelo en 0), pero se puede quitar para simplificar |
| 227 | 0,7 / 1,5 | **Sentido defendible, tamaño exagerado** | Una célula que se comporta como un osmómetro se hincha algo más de lo que se encoge con el mismo cambio de osmolaridad (su volumen va con 1/osmolaridad). Es aritmética; no tengo frase de PubMed, así que no debe ir a una ficha. Pero el 0,7 se puso para la celda 9 de la tabla de arriba, que no se puede cumplir. Con 1 y 1 se resuelve el caso 9 en minutos (−0,59) y solo se rompe el caso 5 en días (0,37). Propuesta: acercarla a 1 / 1,3 en la recalibración |
| 229 | 0,85 / 1 | **Aceptable** | Diferencia pequeña |

### 4.3 Otros ajustes dudosos

| # | Ajuste | Veredicto | Por qué |
| --- | --- | --- | --- |
| 15 | 1 → 0,74 | **Innecesario: volver a 1** | Con 1 no se rompe ninguna de las 247 celdas, y el caso 11 sigue subiendo la natremia más que con la edad en 0 (0,93 frente a 0,47). Con 0,74, «acceso nulo» deja que una cuarta parte de la sed se convierta en bebida, que contradice el nombre del extremo. Y es la única relación heredada sin asterisco que cambia de peso |
| 210 | 1 → 1,65 | **Dudoso** | Causa (c). Con 1 o 1,2 se rompen 11–13 celdas: no se arregla con un retoque, hay que recalibrar repartiendo esa ganancia entre la 8, la 9 y la 227 |
| 216 | 0,7 → 1,06 | **Tope en 1** | Por encima de 1 no tiene sentido: el bloqueo ya es total con el mando en 0,94. Además corta del todo la 214, no solo el escape. Dejarla en 1 |
| 222, 223, 34, 36 | 1 → 0,81; 0,61; 0,84; 0,9 | **Dudosos: deshacer** | Causa (d). Los cuatro debilitan la insuficiencia suprarrenal. La 223 a 0,61 deja que la angiotensina II estimule una corteza que la fuente describe con «profoundly decreased aldosterone» (PMID 25617169) |
| 30 y 31 | 0,3 → 0,05 y 0,1 | **Dudosos** | Casi anulan a la angiotensina II como estímulo de la ADH y de la sed. La 31 es justo lo que le falta a la sed del caso 7. Revisar con la regla N4 como datos, que quita presión sobre el caso 13 |
| 42 y 43 | 0,6 → 0,14 y 0,11 | **Aceptables, con aviso** | Los pide la causa (a) en el caso 13. Pero «el agua sigue al sodio» casi desaparece del tema. Decirlo en «Límites conocidos» |
| 121 | 0,5 → 1,14 | **Aceptable por ahora** | Con la edad en 1 duplica el efecto de la falta de agua. Debería bajar cuando entre edad ⊗ 9 |
| 63 (por debajo de 0) | 1 → 2,89 | **Aceptable** | Con el umbral, un peso alto imita la respuesta exponencial que describe la fuente. Con la regla N4 como datos bajaría a ≈ 1,5 |
| 21 y 22 | 1 → 0,33; 0,6 → 0,12 | **Aceptables** | Dejan la renina en manos del volumen (69), que es lo que dice la fuente (PMID 23096366) |

Los demás ajustes (13, 19, 201, 204, 205, 208, 209, 211–215, 11, 16, 232, 18, 221, 69, 26, 28, 73, 74, 29, 37, 224, 231, 76, 40, 45, 230, 226, 228, 217, 218) me parecen razonables.

### 4.4 Umbral de la 63, paso y horizonte

- **Umbral −0,2 de la 63: correcto.** Si −0,2 es un 8 % del volumen, −1 es un 40 %, que es una pérdida extrema: la escala es coherente. Hay además una frase en humanos, en un artículo que ya está en la bibliografía (PMID 9050029): «Hypovolaemic hyponatraemia occurs when salt depletion causes ECV contraction > 10%». Aviso: es un valor muy sensible. Con −0,15 se rompen 8 celdas y con −0,25, 3. La regla N4 como datos le quita presión.
- **Paso 0,005: correcto, pero una frase del documento no es exacta.** «El resultado ya no depende del paso» es verdad en estado estable (con 0,0025 la diferencia máxima es 4 × 10⁻⁷). **En «días» no:** con 0,0025 cambia hasta 0,07 (caso 7, diuresis) y se rompe una celda (creatinina del caso 11: 0,14 en vez de «↑»); con 0,01 cambia hasta 0,23. El motivo: en «días» el número de pasos es horizonte / paso, y los nodos rápidos se relajan una vez por paso. Propuesta: corregir la frase y añadir un test que compare «días» con medio paso, con una tolerancia. Es de N3, no de fisiología.
- **Horizonte 0,4: correcto.** Lo que significa: en «días» el agua ya se ha movido y el sodio todavía no. La ventana que funciona es 0,4–0,5 (con 0,3 y con 0,6 se rompen 2 celdas; con 1, 10). El 0,4 está en el borde: probar 0,45 en la recalibración.

### 4.5 Fragilidad

Muchas celdas pasan o fallan por una o dos centésimas: ADH del caso 6 (0,15), ADH del caso 8 (0,16), osmolaridad del caso 8 (−0,50), natremia del caso 1 (−0,54), agua del caso 9 (−0,18), ADH del caso 13 (−0,15), sed del caso 8 (−0,16). Con un modelo así, cualquier cambio futuro (un fármaco en N6) romperá tests sin que haya un error real. **Propuesta:** en la próxima calibración, pedir un margen de 0,03 respecto a cada frontera (0,15 y 0,5) en las celdas de una sola flecha, y listar las que no lo cumplan.

## 5. Decisiones para Edu

Responde con una lista (por ejemplo: «D1 sí, D2 sí, D3 0,4, D4 no…»).

| # | Decisión | Recomendación | Celdas que resuelve |
| --- | --- | --- | --- |
| D1 | **Cambiar la tabla** en 9 celdas, aceptando la flecha del modelo: caso 1 días, diuresis «↓ o ↓↓» · caso 5, diuresis «= o ↑» y sodio urinario «↓ o ↓↓» · caso 6 sin agua, natremia y osmolaridad «↑ o ↑↑» · caso 9 minutos, células del cerebro «↓ o ↓↓» · caso 11 días, células del cerebro «↓ o ↓↓» y sodio urinario «↓ o =» · caso 6, osmolaridad «↓ o ↓↓» | **Sí** | 9 |
| D2 | **Caso 13, espejo del caso 12** [MODELO]: ADH «= o ↓», osmolaridad urinaria «= o ↓», sodio urinario «↓ o ↓↓» | **Sí** | 3 |
| D3 | **Caso 8, «inadecuadamente normal»** [MODELO]: osmolaridad urinaria «= o ↑», sodio urinario «= o ↑», sed «↓ o =». Con una frase en las notas de los casos 6 y 8 | **Sí** | 3 |
| D4 | **Relación nueva edad ⊗ 9** [MODELO], con el PMID 1858944, peso 0,3–0,4. Sed del caso 11 «↑ o ↑↑» y test «el mayor tiene menos sed que el joven». Bajar la 121 | **Sí** | 2 |
| D5 | **Relación nueva hiperglucemia → sodio urinario (−)** [MODELO], como **supuesto** (no hay frase literal directa), umbral 0,25, peso 0,3–0,45 | **Sí.** Si no quieres otro supuesto: tabla del caso 9 a «= o ↑» | 1 |
| D6 | **Regla N4: no cambiar el motor.** Expresarla con datos [MODELO]: partir la 8 (8 y 8b) y una relación del volumen circulante efectivo que module la 8b, con el PMID 4750450 | **Sí** | 1 (ADH del caso 6) y da margen al caso 13 |
| D7 | **Suprarrenal a sus pesos de partida** [MODELO] (222, 223, 34 y 36 en 1) y, en la tabla del caso 8, natremia, osmolaridad, sodio corporal y volumen extracelular «↓ o ↓↓», para que la renina llegue a «↑↑» | **Sí** | 1, tras recalibrar |
| D8 | **Sed de los casos 6 y 7:** tabla del caso 6 a «= o ↑» ya; «↑» como objetivo en los dos al recalibrar. Si el 7 no sale, «= o ↑» | **Sí** | 1 ya; 1 tras recalibrar |
| D9 | **Recalibración corta en una sesión aparte**, después de aplicar D1–D8, con estas condiciones: la 15 vuelve a 1 · la 216 no pasa de 1 · la 64 por encima de 0 no pasa de 1 · natremia y osmolaridad con la misma flecha cuando no hay glucosa · margen de 0,03 en las fronteras · probar horizonte 0,45 · revisar la 227 por encima de 0, la 31, y el umbral y el peso de la 77 | **Sí** | Las 3 que quedan y la fragilidad |
| D10 | **Pesos al máximo (67, 203, 75, 77 y la 23 en 2):** aceptarlos. Añadir en `calibracion.md` que en un acumulador el peso solo cuenta comparado con los demás | **Sí** | — |
| D11 | **Umbral −0,2 de la 63, paso 0,005 y horizonte 0,4:** aceptarlos. Corregir la frase «ya no depende del paso» y añadir un test de «días» con medio paso | **Sí** | — |
| D12 | **Añadir a la propuesta la idea «se orina lo que se bebe»** junto a la regla del estado estable, y a las fichas la idea «inadecuadamente normal» | **Sí** | — |
| D13 | **Dieta pobre en solutos:** la explicación de la rueda dice «muy pocas proteínas y sal», pero la rueda no baja la sal. Quitar «y sal» del texto, o montar el caso 5 con la sal algo baja | **Quitar «y sal»** (lo otro cambia más celdas) | — |
| D14 | **Nota del caso 12** («da sed, se bebe»): hoy el modelo da sed «=». Se arregla con la 64 de D9; si no, cambiar la nota | **Arreglar con D9** | — |

**Balance si se acepta todo:** 19 celdas resueltas con D1–D5 y D8 (16 solo con la tabla; 3 con relación nueva: la sed del caso 11, dos veces, y el sodio urinario del caso 9). Las otras 3 pasan a la recalibración de D9: la ADH del caso 6 (D6), la renina del caso 8 (D7) y la sed del caso 7 (D8).

**Sesiones y modelos.** D1–D8 son cambios de datos y de tabla: una sesión con Opus 5.5. La recalibración (D9) conviene en otra sesión aparte, también con Opus 5.5, porque cambia lo que hay que equilibrar. Las frases nuevas (PMID 1858944 y la del 4750450 para la 8b) se cotejan con `npm run cotejar -- natremia`. Los textos de las notas («inadecuadamente normal», «se orina lo que se bebe») los puedo revisar yo en la revisión de fichas de la N5.

## Fuentes

Según PubMed (resúmenes consultados con el conector de PubMed el 24 nov 2026). Las frases están copiadas del resumen; al entrar en el modelo hay que cotejarlas con el script.

| PMID | Artículo | Para qué | DOI |
| --- | --- | --- | --- |
| 1858944 | Phillips PA, Bretherton M, Johnston CI, Gray L. Reduced osmotic thirst in healthy elderly men. Am J Physiol. 1991;261(1 Pt 2):R166-71 | Edad ⊗ 9 (nuevo) | [10.1152/ajpregu.1991.261.1.R166](https://doi.org/10.1152/ajpregu.1991.261.1.R166) |
| 6472364 | Phillips PA, et al. Reduced thirst after water deprivation in healthy elderly men. N Engl J Med. 1984;311(12):753-9 | Edad ⊗ 9 (ya en la bibliografía) | [10.1056/NEJM198409203111202](https://doi.org/10.1056/NEJM198409203111202) |
| 11528342 | Kenney WL, Chiu P. Influence of age on thirst and fluid intake. Med Sci Sports Exerc. 2001;33(9):1524-32 | Matiz de edad ⊗ 9 (ya en la bibliografía) | [10.1097/00005768-200109000-00016](https://doi.org/10.1097/00005768-200109000-00016) |
| 38610721 | Wagner B, et al. Hypernatremia in Hyperglycemia. J Clin Med. 2024;13(7) | Hiperglucemia → sodio urinario, indirecta (ya en la bibliografía) | [10.3390/jcm13071957](https://doi.org/10.3390/jcm13071957) |
| 29511980 | Roumelioti ME, et al. Principles of quantitative water and electrolyte replacement of losses from osmotic diuresis. Int Urol Nephrol. 2018;50(7):1263-1270 | Ídem, indirecta (nuevo) | [10.1007/s11255-018-1822-0](https://doi.org/10.1007/s11255-018-1822-0) |
| 9398128 | Spira A, Gowrishankar M, Halperin ML. Factors contributing to the degree of polyuria in a patient with poorly controlled diabetes mellitus. Am J Kidney Dis. 1997;30(6):829-35 | Ídem, indirecta (nuevo) | [10.1016/s0272-6386(97)90089-5](https://doi.org/10.1016/s0272-6386(97)90089-5) |
| 31956343 | Kataoka H, Yoshida Y. Enhancement of the serum chloride concentration by administration of sodium-glucose cotransporter-2 inhibitor… Diabetol Metab Syndr. 2020;12:5 | Ídem, apoyo débil (nuevo) | [10.1186/s13098-020-0515-x](https://doi.org/10.1186/s13098-020-0515-x) |
| 108167 | Zerbe RL, Vinicor F, Robertson GL. Plasma vasopressin in uncontrolled diabetes mellitus. Diabetes. 1979;28(5):503-8 | Peso alto de la 203 (nuevo) | [10.2337/diab.28.5.503](https://doi.org/10.2337/diab.28.5.503) |
| 4750450 | Dunn FL, et al. The role of blood osmolality and volume in regulating vasopressin secretion in the rat. J Clin Invest. 1973;52(12):3212-9 | Regla N4 y umbral de la 63 (ya en la bibliografía) | [10.1172/JCI107521](https://doi.org/10.1172/JCI107521) |
| 9050029 | Andreucci VE, et al. Some sodium, potassium and water changes in the elderly and their treatment. Nephrol Dial Transplant. 1996;11 Suppl 9:9-17 | Umbral de la 63 en humanos (ya en la bibliografía) | [10.1093/ndt/11.supp9.9](https://doi.org/10.1093/ndt/11.supp9.9) |

Los PMID 25617169, 23096366 y 2193561 se citan tal como están en `docs/natremia/fuentes.md`; no los he vuelto a abrir.

**Lo que no tiene fuente comprobada** y no debe pasar a una ficha sin ella: que el simpático responde a la falta de volumen antes que la ADH (apartado 4.1), que la falta de volumen estimula la sed más de lo que el exceso la frena (4.2) y la aritmética del osmómetro de la 227 (4.2). Son fisiología estándar, pero no he buscado su frase.
