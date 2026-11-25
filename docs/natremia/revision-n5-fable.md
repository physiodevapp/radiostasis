# Natremia — Revisión de Fable 5.2 de los textos de la fase N5

25 nov 2026 · revisión fisiológica y docente de `docs/natremia/revision-fichas.md` (fichas de los 35 nodos, «Qué mirar» de los 14 casos, textos de la vista y animación de los osmolitos) y de las notas de `src/temas/natremia/casos.ts`. No se ha tocado código, datos ni tests: este documento es lo único que cambia. **Lo marcado [MODELO] o [CONTENIDO NUEVO] necesita el visto bueno de Edu.**

## Resumen

- **Los textos están bien encaminados.** Son cortos, propios y siguen las notas aprobadas. No hay cifras en mmol/L. Las dos reglas de la D9 se cumplen.
- **Hay 6 errores de fisiología**, todos de redacción y fáciles de corregir (apartado 1.1). El más importante: la nota del caso 8 dice que la osmolaridad de la orina «debería estar baja» por el poco volumen. Es al revés: el poco volumen la sube; lo que la debería bajar es la osmolaridad baja del plasma.
- **Hay 11 sitios donde el texto no cuadra con lo que enseña el modelo** (apartado 1.2). Ejemplos: «sin que falte sodio» cuando la flecha del sodio corporal es «↓»; «una ADH normal» cuando la flecha de la ADH es «↑»; «gotas de la bebida (sed)» cuando las gotas no siguen a la sed.
- **«Días» choca con «en uno o dos días se adapta».** El alumno lee que el cerebro se adapta en dos días y ve que en «Días» no se ha adaptado nada. Hay que decir qué enseña cada escala.
- **«Inadecuadamente normal» no se entiende tal como está.** Aparece sin definir, en dos notas largas, y en el caso 6 no coincide con las flechas. Propongo definirlo una vez y explicarlo comparando con otro caso.
- **La adaptación del cerebro se repite cinco veces** y ninguna dice lo que el alumno necesita: que es un límite del simulador, no una lección.
- **Fuentes:** he encontrado frase literal en PubMed para 7 afirmaciones que no la tenían. Para 4 no la he encontrado: propongo suavizarlas o dejarlas marcadas.
- **Propongo 42 cambios de texto** (T1–T42) y **7 decisiones** para Edu (apartado 6).

## Cómo lo he comprobado

He simulado con el motor real (`src/motor/motor.ts`) y el modelo calibrado los 14 casos en las tres escalas, más diez variantes: sin agua en los casos 2, 3 y 6; el caso 11 con edad 0; pérdidas digestivas a 0,5 y 0,8; la dieta pobre en solutos sola; la polidipsia a 0,6; el SIADH a 0,5. El script es desechable y está fuera del repositorio. Los números entre paréntesis son valores del modelo (−1 a +1). He leído cada texto contra esas flechas.

## 1. Errores de fisiología

### 1.1 Errores de fisiología estándar

| # | Dónde | Qué dice | Por qué está mal | Corrección |
| --- | --- | --- | --- | --- |
| F1 | Nota del caso 8 | «El sodio y la osmolaridad de la orina pueden salir normales. Con poco volumen y la osmolaridad baja deberían estar bajos» | Mezcla dos razones. Con poco volumen, el sodio urinario debería estar bajo, pero la orina debería estar **concentrada** (la falta de volumen libera ADH). Lo que pide una orina diluida es la osmolaridad baja del plasma | Separar las dos frases (T31) |
| F2 | M5 · Qué es | «Hormona que se forma a partir de la renina» | La angiotensina II no sale de la renina. Sale del angiotensinógeno, por la acción de la renina y de la enzima convertidora | T15. La ficha de la hipertensión ya lo dice bien |
| F3 | M15 · Qué hace | «La célula los suelta o los acumula para igualar su osmolaridad con la de fuera» | La osmolaridad se iguala sola en minutos: lo hace el agua al entrar o salir. Los osmolitos sirven para otra cosa: recuperar el **tamaño** | T21 |
| F4 | M8 · Qué es | «La parte del sistema nervioso que se activa cuando falta volumen» | No es una definición del simpático. Se activa por muchas cosas | T16 |
| F5 | M10 · Qué es | «cuánta sangre filtra el riñón por minuto» | Se filtra plasma, no sangre. Y «azotemia» habla de la urea, no de la creatinina | T17 |
| F6 | M14 · caso 7 | «el líquido se queda en el intersticio (edemas) y las arterias están poco llenas» | En la insuficiencia cardíaca buena parte del líquido está en las venas, y en la cirrosis en el abdomen. No todo es intersticio | T20. La fuente del modelo dice «edemas y ascitis» (PMID 21852582) |

Dos imprecisiones menores, también corregidas en la tabla:

- **M15 · aviso:** «Una célula adaptada ya no tiene esos osmolitos». Tiene menos, no ninguno (T22).
- **M4 · Qué hace:** «llega poco sodio al riñón» se lee como «se come poca sal». Es poco cloruro sódico en la mácula densa. Y la renina no «genera» la angiotensina II: pone en marcha su formación (T14).

### 1.2 Textos que no cuadran con lo que enseña el modelo

| # | Dónde | Qué dice | Qué enseña el modelo | Corrección |
| --- | --- | --- | --- | --- |
| V1 | C4 · caso 1 y «Qué mirar» 1 | «sin que falte sodio en el cuerpo»; «el sodio del cuerpo apenas cambia» | En estado estable el sodio corporal sale «↓» (−0,17). Es el escape del riñón, que la nota del caso ya cuenta. En «Días» sale «=» (−0,03) | «baja poco» (T5, T25) |
| V2 | Nota del caso 6 | «una ADH «normal» aquí es inadecuadamente normal» | En el caso 6 la ADH sale «↑» (0,20) y la osmolaridad urinaria «↑» (0,22). No hay nada «normal» que mirar | Explicarlo comparando con el caso 4, donde la misma osmolaridad baja frena la ADH (T29) |
| V3 | Vista · «Lo que muestra la vista» | «Gotas de la bebida (sed)» | Las gotas salen de la sed, el acceso al agua y la polidipsia (corrección 1 de `vista-n4.md`). En la polidipsia hay muchas gotas con la sed «↓». Sin agua no hay gotas con la sed «↑↑» | «(lo que se bebe)» (T39) |
| V4 | «Qué mirar» 5 | «Se bebe casi como en la polidipsia» | El caso 5 lleva la polidipsia a 0,6. Sola, esa polidipsia deja la natremia en «=» (−0,12). Es mejor lección decirlo | T27 |
| V5 | «Qué mirar» 10 y 11 | «Falta agua, no sodio… el extracelular baja poco» | Eso se ve en «Días». En estado estable el sodio corporal sale «↑» (0,41) y los volúmenes «=». Es la regla del estado estable: nadie vive así sin agua | Mandar primero a «Días» (T32, T33) |
| V6 | «Qué mirar» 9 | «La orina arrastra agua… Cambia a «Minutos»» | En «Minutos» la diuresis sale «↓» (−0,49): manda la ADH y el arrastre de la glucosa aún no ha llegado. El alumno ve menos orina justo después de leer que hay más | Decir qué mirar en «Minutos»: solo la célula (T30) |
| V7 | C1 · caso 11, C10 y M3 · aviso | «nota menos la sed» | En el caso 11 la sed sale «↑↑» (0,91), más alta que en el joven (0,86), porque la osmolaridad es mucho mayor. La sed del mayor es menor **para la misma osmolaridad** (así lo vigila el test de la 233) | Decirlo así (T2, T13) |
| V8 | C2, C4 · caso 2, M3 · caso 2 | «la natremia apenas baja»; «apenas sube» | Con el mando al máximo las flechas salen «↓» (−0,29) y «↑» (0,30). «Apenas» suena a «=» | «baja poco», «sube poco» (T3, T6, T12) |
| V9 | C6 · caso 6 y nota | «el agua que se bebe se queda» | El agua corporal sale «↓» (−0,18). El alumno ve que falta agua y lee que el agua se queda | Añadir la comparación: el agua baja poco y el sodio mucho (T28) |
| V10 | C11 | No hay «En este caso» para la rueda sola | Sola no mueve nada (todo en 0,00). El alumno la gira y no pasa nada | Decirlo (T10) |
| V11 | «Qué mirar» 7 | «el plasma queda bajo su línea» | Es el diseño: el depósito del plasma sigue al volumen circulante efectivo. Pero se lee como «hay poco plasma», y en la insuficiencia cardíaca no es así | Una frase (T30) |

**Observaciones del modelo que no son de texto** (para Edu, decisión P4):

- En «Días», la célula del cerebro llega a «↑↑» con una natremia solo «↓»: caso 4 (0,59 con natremia −0,30), caso 7 (0,54 con −0,27) y caso 8 (0,52 con −0,26). Ningún texto lo promete ni lo niega.
- El control de la dieta baja en sal sigue enseñando TFG «↓» (−0,40). Quedó anotado en la revisión de la D9 (2.3).

## 2. Cumplimiento de las reglas

| Regla | Resultado |
| --- | --- |
| No decir que la sed responde antes o más que la ADH | **Se cumple.** Ningún texto las ordena. M3 usa la redacción segura. Solo pido precisar «la defensa que más pesa» con «contra la subida de la natremia» (T11) |
| No decir que la angiotensina II da sed | **Se cumple.** M5 no nombra la sed. M3 · caso 7 dice «porque falta volumen circulante». Aviso: la ficha de la angiotensina II de la **hipertensión** sí dice que «estimula… la sed» (decisión P6) |
| Sin cifras en mmol/L | **Se cumple.** Las únicas cantidades son «dos tercios», «un tercio», «uno o dos días» y «unos pocos litros» |
| Frases cortas | **Casi.** Sobran palabras en seis sitios: nota del caso 5 (una frase de 27 palabras), aviso de C6, «Qué mirar» 1 (siete frases), notas de los casos 6 y 8 (siete y ocho frases) y M15 · Qué hace. Todos están en la tabla |
| Textos propios | **Se cumple.** No he visto frases que resuman material docente. «Té con tostadas» y «potomanía de cerveza» son nombres de uso común, no texto de terceros. Las citas literales están solo en `fuentes.md` |

Mis propuestas de la tabla final también pasan la expresión regular del test (ninguna frase junta «sed» con «angiotensina II», ni compara la sed con la ADH).

## 3. Claridad docente

### 3.1 «Inadecuadamente normal»

**Problema.** El término sale en las notas de los casos 6 y 8, sin definir y al final de un párrafo largo. En el caso 6 no coincide con la pantalla (V2). La frase «no con lo que tocaría» es coloquial y ambigua.

**Propuesta.**

1. Definirlo una vez, en el aviso de la osmolaridad urinaria (A3): «sale «=», pero en esa situación debería estar alto o bajo» (T36).
2. En cada caso, enseñarlo con otro caso: «compárala con la polidipsia (caso 4)». El alumno ve la misma osmolaridad baja con la ADH «↓↓» y la orina «↓↓». Eso es lo «adecuado».
3. Cambiar «lo que tocaría» por «lo esperable en esa situación».

### 3.2 «Se orina lo que se bebe»

**Problema.** La frase es buena, pero el aviso de M13 saca una conclusión imprecisa: «una diuresis normal no dice si el riñón retiene agua». En estado estable el riñón ya no retiene: retuvo antes. Además falta la condición («si no hay otras pérdidas»), que en el modelo importa: en el caso 6 la sed es «=» y la diuresis «↓».

**Propuesta (T19).** «En estado estable sale tanta agua como entra. Si no hay otras pérdidas, se orina lo que se bebe. Por eso la cantidad de orina no dice si el riñón maneja bien el agua: hay que mirar su concentración.»

**Falta.** Ningún texto dice qué es el «estado estable». Propongo una frase en «Cómo empezar» (T38).

### 3.3 La adaptación del cerebro

**Problema 1: se repite.** La misma advertencia está en la nota bajo la vista, en «Qué mirar» 1, en S5 · caso 1, en el aviso de S5 y en el aviso de M15.

**Problema 2: no dice lo que hace falta.** «El simulador solo calcula la adaptación en el cerebro» deja una duda: ¿las demás células se quedan hinchadas de verdad? No. Todas las células regulan su tamaño (PMID 30554800, ya en la bibliografía: «cells export organic osmolytes when exposed to a low serum sodium concentration»). Lo que falta es decir que es un **límite del simulador, no una lección**.

**Problema 3: «Días» contra «en uno o dos días».** M15 dice que la célula se adapta «en uno o dos días». En la escala «Días» los osmolitos valen 0,00 en todos los casos. El alumno lo lee como una contradicción.

**Propuesta.**

- Dejar la explicación completa en **un** sitio: el aviso de S5 (T35). En la nota bajo la vista, una frase (T40). En «Qué mirar» 1, media frase que remite a la nota (T25). Quitarla de M15 (T22) y de S5 · caso 1 (T34).
- Decir qué enseña cada escala, con las mismas palabras en «Cómo empezar», M15 y S5: «Días» es la hiponatremia **reciente**, aún sin adaptar; «estado estable» es la **crónica**, ya adaptada (T21, T38).
- Decir por qué se elige el cerebro: «La hiponatremia da sobre todo síntomas del cerebro». Tiene fuente (PMID 16843080).

### 3.4 El escalón de las pérdidas digestivas

**Problema.** La frase actual es correcta, pero habla del sodio corporal, que no es lo que el alumno mira. Lo que le pasa es otra cosa: gira el mando y la natremia no se mueve hasta casi el final. Con el mando en 0,5 y en 0,8 la natremia sale «=» (−0,03 y −0,11); con 0,9 ya sale «↓». Mientras tanto sí ve la renina «↑», la aldosterona «↑» y el sodio urinario «↓». Además, el aviso mezcla esta idea con otra distinta (vómitos frente a diarrea).

**Propuesta (T8).** Empezar por lo que se ve: «La natremia solo baja con pérdidas grandes. Hasta cerca del máximo del mando verás solo al riñón reteniendo sodio: renina y aldosterona altas y sodio urinario bajo. Al final, el riñón ya no puede retener más y cada pérdida de más baja el sodio del cuerpo.» Y después, aparte, lo de los vómitos.

### 3.5 Qué sobra

- **Las notas de los casos 6 y 8** llevan pegado el párrafo de «inadecuadamente normal». Con la definición en A3 se acortan (T29, T31).
- **La nota del caso 9** repite en «La fisiología» lo que ya dice el aviso de C9 (pseudohiponatremia y potasio). Basta en un sitio. Propongo dejarlo en el aviso de C9 y acortar la nota (T30). Si Edu prefiere no tocar una nota ya aprobada, se deja.
- **«azotemia prerrenal»** en M10: jerga que no se usa después.

### 3.6 Qué falta

- **Las siglas.** SIADH no se desarrolla nunca. Una vez, en C4 (T4).
- **Los síntomas.** La hoja de trabajo pregunta «¿Qué vigilarías en la consulta de fisioterapia y cuándo avisarías al médico?», pero ningún texto dice qué síntomas da la hiponatremia. El aviso de la natremia solo dice «da más síntomas». Para un fisioterapeuta el dato útil es este: la hiponatremia leve y crónica se asocia a caídas, marcha inestable y peor atención (PMID 16431193). Es contenido nuevo: decisión P1.
- **Qué es el estado estable** (3.2).
- **La rueda de solutos sola no hace nada** (V10).

### 3.7 Qué se presta a malentendidos

- **«El sodio está muy bajo»** («Qué mirar» 1 y 9, C9). En este tema hay dos sodios: la natremia y el sodio corporal. Conviene decir siempre «la natremia» cuando es la concentración (T25, T30).
- **La pseudohiponatremia dentro de la hiperglucemia** (aviso de C9 y nota del caso 9). «Si la osmolaridad fuera normal, un sodio bajo sería un artefacto» se lee como algo que pasa con la glucosa. Es otra situación: muchos lípidos o proteínas en sangre (T9).
- **«Esa es la definición del SIADH»** (M2 · caso 1). El diagnóstico pide más cosas (volumen normal, descartar la suprarrenal…). Mejor «esa es la idea central» (T12).
- **«si falta, falta volumen»** (S3): no explica nada (T23).
- **«Más que sed, lo típico es el apetito por la sal»** (C8 y nota del caso 8): la comparación no tiene fuente. El apetito por la sal sí (apartado 4).
- **El plasma del dibujo** (V11).

## 4. Afirmaciones que necesitarían fuente

Según PubMed (resúmenes consultados con el conector el 25 nov 2026). Las frases están copiadas del resumen. Los textos de las fichas son propios y no llevan PMID en la interfaz; esta tabla dice cuáles tienen respaldo y cuáles no.

### 4.1 Con frase literal encontrada

| Afirmación del texto | Dónde | PMID | Frase literal |
| --- | --- | --- | --- |
| La copeptina «sale con» la ADH | M2 · aviso | 39086073 | «This similarity can be attributed to equimolar production of copeptin alongside AVP.» |
| Con litio, la diabetes insípida nefrogénica es frecuente | C5 · aviso | 30658901 y 10612269 | «Lithium-induced polyuria is frequent, estimated to affect up to 40% of patients» · «not a common disorder except in patients receiving treatment with lithium salts» |
| El apetito por la sal es típico de la enfermedad de Addison | C8 · aviso, nota del caso 8 | 20964584 | «clear hall-marks of the disease, such as pigmentation, salt craving, hypotension, and concomitant hyperkalemia» |
| El cerebro se adapta soltando osmolitos; corregir deprisa una hiponatremia crónica daña la mielina; crónica es más de dos días | M15, S5, S4 | 16843080 | «Adaptation to severe hyponatremia is critically dependent on the loss of organic osmolytes from brain cells.» · «chronic (>48 hours' duration) hyponatremia also makes the brain vulnerable to injury (osmotic demyelination) if the electrolyte disturbance is corrected too rapidly» |
| Taurina y mioinositol; con la sangre concentrada los acumula; en la hiperglucemia crónica también | M15, M15 · caso 9, animación | 1536729 | «accumulation of electrolytes and organic osmolytes including myo-inositol, taurine, glutamine, glycerophosphorylcholine, and betaine» · «Chronic hyperglycemia activates the brain cell volume regulatory adaptations in the same manner as hypernatremia.» |
| Pseudohiponatremia: artefacto por lípidos o proteínas | C9 · aviso, nota del caso 9 | 21466372 | «If the water concentration is altered by the presence of increased lipid or protein, the dilution step and the subsequent calculation of concentration by the analyzer results in a falsely low sodium value.» |
| Polidipsia primaria: trastornos psiquiátricos y quien se obliga a beber; baja mucho con pocos solutos o si algo impide eliminar el agua | C2 | 29120013 | «PP coincides with schizophrenia, anxiety disorder and depression» · «especially in health-conscious and active people» · «factors reducing the renal excretory capacity of the kidney such as acute illness, medications or low solute intake» |
| [CONTENIDO NUEVO] La hiponatremia leve y crónica se asocia a caídas | S4 (propuesta T37) | 16431193 | «Mild chronic hyponatremia induces a high incidence of falls possibly as the result of marked gait and attention impairments.» |

Con el 30658901 y el 10612269 las cifras del litio no coinciden (poliuria en hasta un 40 %; diabetes insípida en un 10 % a largo plazo). Por eso propongo «con litio no es rara» en lugar de «es frecuente» (T7).

### 4.2 Sin frase encontrada: suavizar o marcar

| Afirmación | Dónde | Qué he buscado | Propuesta |
| --- | --- | --- | --- |
| «Con vómitos, el sodio urinario puede salir alto» | C6 · aviso, nota del caso 6 | Dos búsquedas (vómitos, bicarbonato en orina, sodio y cloro urinarios). Ningún resumen con la frase | Es fisiología estándar y ya está en «Límites conocidos». Dejarla una sola vez, en el aviso de C6, con «el modelo no lo ve». Quitarla de la nota (T29) |
| «Sin insulina el potasio sale de las células: en sangre puede estar normal o alto aunque falte en el cuerpo» | C9 · aviso, nota del caso 9 | Dos búsquedas. Sin resultado útil | Igual: una sola vez, en el aviso de C9. Buscarla con más calma si Edu quiere mantenerla (decisión P2) |
| «La urea… no mueve agua entre compartimentos» | M1 · aviso | Dos búsquedas. Sin resultado | Mantener: es la definición de tonicidad y viene de la revisión de la N1. Buscar frase si se quiere citar |
| «Más que sed…» | C8 · aviso, nota del caso 8 | La fuente del apetito por la sal no compara con la sed | Quitar la comparación. En el modelo la sed del caso 8 sale «=» (−0,14): se puede decir eso (T31) |
| Calcio alto y causa genética en la diabetes insípida nefrogénica; causas del SIADH; pérdidas por la piel y la respiración | C5, C4, C1 | No buscado: son listas de causas de manual | Mantener. No son relaciones del modelo |

Ninguno de estos PMID entra en el modelo: no respaldan relaciones. Si Edu quiere que las fichas tengan sus fuentes a la vista, hay que decidir dónde (decisión P2).

## 5. Tabla de cambios propuestos

La clave es la de `revision-fichas.md`. «Nota» es «La fisiología» del caso (`casos.ts`). Los números no van seguidos en todas las tablas: cada cambio está en la tabla de su tipo de texto.

### Causas

| # | Clave | Texto actual | Texto propuesto | Motivo |
| --- | --- | --- | --- | --- |
| T1 | C1 · caso 10 | «…En «Días» la célula del cerebro está encogida.» | «…Míralo en «Días»: la célula del cerebro está encogida y el volumen extracelular baja poco.» | V5: la lección está en «Días» |
| T2 | C1 · caso 11 | «…la persona mayor bebe menos de lo que necesita: nota menos la sed. La natremia sube mucho.» | «…la persona mayor bebe menos de lo que necesita. Para la misma osmolaridad nota menos sed. La natremia sube mucho.» | V7 |
| T3 | C2 · Qué hace | «…así que la natremia apenas baja. Solo baja mucho si…» | «…así que la natremia baja poco. Solo baja mucho si…» | V8: la flecha es «↓» |
| T4 | C4 · Qué es | «…Hacia la derecha, de más: SIADH (por fármacos, tumores…» | «…Hacia la derecha, de más: síndrome de secreción inadecuada de ADH o SIADH (por fármacos, tumores…» | Falta desarrollar la sigla |
| T5 | C4 · caso 1 | «…Sobra agua: la natremia baja mucho sin que falte sodio en el cuerpo, y no hay edemas.» | «…Sobra agua: la natremia baja mucho aunque el sodio del cuerpo baje poco, y no hay edemas.» | V1 |
| T6 | C4 · caso 2 | «…La sed compensa: la natremia apenas sube mientras se pueda beber.» | «…La sed compensa: la natremia sube poco mientras se pueda beber.» | V8: la flecha es «↑» |
| T7 | C5 · aviso | «La frecuencia depende de la causa: la genética es rara; con litio es frecuente.» | «La frecuencia depende de la causa: la genética es rara; con litio no es rara.» | Las dos fuentes dan cifras distintas (4.1) |
| T8 | C6 · aviso | «Vómitos y diarrea difieren en lo que el modelo no ve: el equilibrio ácido-base y, con vómitos, un sodio urinario que puede salir alto. Cerca del máximo, el sodio del cuerpo cae más deprisa al girar el mando: el riñón ya retiene todo el sodio que puede y cada pérdida de más se nota entera.» | «La natremia solo baja con pérdidas grandes. Hasta cerca del máximo del mando verás solo al riñón reteniendo sodio: renina y aldosterona altas y sodio urinario bajo. Al final, el riñón ya no puede retener más y cada pérdida de más baja el sodio del cuerpo. Vómitos y diarrea difieren en lo que el modelo no ve: el equilibrio ácido-base y, con vómitos, un sodio urinario que puede salir alto.» | 3.4: empezar por lo que el alumno ve |
| T9 | C9 · aviso | «Si la osmolaridad fuera normal, un sodio bajo sería un artefacto del laboratorio (pseudohiponatremia). Sin insulina el potasio sale…» | «No lo confundas con la pseudohiponatremia: un sodio bajo falso, por muchos lípidos o proteínas en sangre. Ahí la osmolaridad medida es normal. Sin insulina el potasio sale…» | 3.7: no es cosa de la glucosa. Fuente: PMID 21466372 |
| T10 | C11 · Qué es y Qué hace | «Comer muy poco: pocas proteínas y poca sal. Por ejemplo…» · «…Con pocos solutos al día solo puede eliminar un poco de agua, aunque la orina esté muy diluida. Si se bebe más, el agua se queda y la natremia baja.» | «Comer muy poco, sobre todo pocas proteínas. Por ejemplo…» · «…Con pocos solutos al día solo puede eliminar unos pocos litros, aunque la orina esté muy diluida. Si se bebe más, el agua se queda y la natremia baja. Sola no mueve nada: gira también la polidipsia.» | La D13 quitó «y sal» (la rueda no baja la sal) y la ficha lo ha vuelto a poner. «Un poco de agua» no es verdad: son litros. V10 |
| T26 | C9 · Qué hace | «La glucosa no entra en las células sin insulina y saca agua de ellas: el sodio se diluye y baja, pero la osmolaridad sube…» | «Sin insulina la glucosa se queda fuera de las células y saca agua de ellas: la natremia se diluye y baja, pero la osmolaridad sube…» | Hay células que no necesitan insulina para la glucosa. Y «el sodio» aquí es la natremia (3.7) |

### Mecanismos

| # | Clave | Texto actual | Texto propuesto | Motivo |
| --- | --- | --- | --- | --- |
| T11 | M3 · Qué hace | «…Es la defensa que más pesa: mientras se pueda beber, la natremia apenas sube. Con la osmolaridad baja se frena.» | «…Es la defensa que más pesa contra la subida de la natremia: mientras se pueda beber, apenas sube. Con la osmolaridad baja se frena.» | Precisa contra qué defiende. Sigue la redacción segura de la D9 |
| T12 | M3 · caso 2 y M2 · caso 1 | «…Mientras haya agua, la natremia apenas sube.» · «Al máximo con la osmolaridad baja: es inadecuada. Esa es la definición del SIADH.» | «…Mientras haya agua, la natremia sube poco.» · «Al máximo con la osmolaridad baja: es inadecuada. Esa es la idea central del SIADH.» | V8 · 3.7 |
| T13 | M3 · aviso y C10 · Qué hace | «En la persona mayor la sed se nota menos: con la misma falta de agua, bebe menos.» · «Con los años se nota menos la sed y el riñón concentra peor la orina…» | «En la persona mayor, la misma osmolaridad da menos sed: bebe menos de lo que necesita. Su flecha de la sed puede salir alta igualmente, porque su osmolaridad sube más.» · (C10 sin cambios) | V7: explica por qué la flecha no «baja» |
| T14 | M4 · Qué hace | «Se libera cuando baja el volumen circulante efectivo o llega poco sodio al riñón. Genera angiotensina II, que estimula la aldosterona.» | «Se libera cuando baja el volumen circulante efectivo o pasa poca sal por el final del túbulo (mácula densa). Pone en marcha la formación de angiotensina II, que estimula la aldosterona.» | 1.1 |
| T15 | M5 · Qué es | «Hormona que se forma a partir de la renina.» | «Hormona que se forma en la sangre cuando actúa la renina. Sale del angiotensinógeno, una proteína del hígado.» | F2 |
| T16 | M8 · Qué es | «La parte del sistema nervioso que se activa cuando falta volumen.» | «La actividad del sistema nervioso simpático. Aquí interesa porque sube cuando falta volumen.» | F4 |
| T17 | M10 · Qué es y Qué hace | «Tasa de filtración glomerular: cuánta sangre filtra el riñón por minuto.» · «Baja con poca perfusión renal. Si baja bastante, sube la creatinina (azotemia prerrenal).» | «Tasa de filtración glomerular: cuánto plasma filtran los riñones por minuto.» · «Baja con poca perfusión renal. Si baja bastante, sube la creatinina. El riñón está sano: le llega poca sangre.» | F5 y jerga |
| T18 | M12 · Qué es | «Agua que el túbulo colector devuelve a la sangre, gracias a la ADH.» | «Agua que el túbulo colector devuelve a la sangre cuando hay ADH. Es la parte que el cuerpo regula.» | El resto del agua se recupera antes y no depende de la ADH |
| T19 | M13 · aviso | «En estado estable se orina lo que se bebe. Por eso una diuresis normal no dice si el riñón retiene agua: hay que mirar la concentración de la orina.» | «En estado estable sale tanta agua como entra. Si no hay otras pérdidas, se orina lo que se bebe. Por eso la cantidad de orina no dice si el riñón maneja bien el agua: hay que mirar su concentración.» | 3.2 |
| T20 | M14 · caso 7 | «Baja aunque sobre líquido: el líquido se queda en el intersticio (edemas) y las arterias están poco llenas.» | «Baja aunque sobre líquido: el líquido se acumula fuera de las arterias (venas, edemas, ascitis) y las arterias están poco llenas.» | F6 |
| T21 | M15 · Qué hace | «La célula los suelta o los acumula para igualar su osmolaridad con la de fuera. Si la sangre se diluye, entra agua y la célula se hincha; en uno o dos días suelta osmolitos, el agua sale con ellos y la célula recupera su tamaño. Con la sangre concentrada pasa lo contrario: los acumula.» | «La célula los suelta o los acumula para recuperar su tamaño. Si la sangre se diluye, entra agua y la célula se hincha. En unos dos días suelta osmolitos, el agua sale con ellos y la célula vuelve casi a su tamaño. Con la sangre concentrada pasa lo contrario: los acumula. «Días» enseña el cambio reciente, aún sin adaptar. «Estado estable» enseña el crónico, ya adaptado.» | F3 · frases cortas · 3.3 (problema 3) |
| T22 | M15 · aviso | «Una célula adaptada ya no tiene esos osmolitos. Si la natremia se corrige deprisa, el agua sale de golpe y la célula se encoge: puede dañarse la mielina. Por eso la hiponatremia crónica se corrige despacio. El modelo solo calcula esta adaptación en el cerebro.» | «Una célula adaptada tiene menos osmolitos. Si la natremia se corrige deprisa, el agua sale de golpe y la célula se encoge: puede dañarse la mielina. Por eso la hiponatremia crónica se corrige despacio.» | 1.1 · 3.3: la última frase pasa a S5 |

### Salidas y analítica

| # | Clave | Texto actual | Texto propuesto | Motivo |
| --- | --- | --- | --- | --- |
| T23 | S3 · Qué hace | «…Si sobra, hay edemas; si falta, falta volumen.» | «…Si sobra, hay edemas; si falta, las arterias se llenan mal.» | 3.7 |
| T24 | S2 · Qué es | «La cantidad de sodio del cuerpo. Casi todo está fuera de las células.» | «La cantidad de sodio del cuerpo. La mayor parte está fuera de las células.» | Parte del sodio está en el hueso; «casi todo» es demasiado |
| T34 | S5 · caso 1 | «En «Días» están muy hinchadas: la hiponatremia es reciente. En estado estable casi han recuperado su tamaño. Las células del cuerpo del dibujo siguen hinchadas porque el simulador solo calcula la adaptación en el cerebro.» | «En «Días» están muy hinchadas: la hiponatremia es reciente. En estado estable casi han recuperado su tamaño.» | 3.3: la explicación va en el aviso |
| T35 | S5 · aviso | «En el dibujo, las células del cuerpo se dibujan según la osmolaridad y no se adaptan. Solo se modela la adaptación de las células del cerebro.» | «Límite del simulador, no una lección: en el dibujo, las células del cuerpo siguen a la osmolaridad y no se adaptan. En el cuerpo real también regulan su tamaño. El simulador solo lo calcula en el cerebro, porque la hiponatremia da sobre todo síntomas del cerebro.» | 3.3. Fuentes: PMID 30554800 y 16843080 |
| T36 | A3 · aviso | «En la hiponatremia, una orina «normal» es inadecuada: con la osmolaridad baja, la orina debería salir muy diluida.» | «En la hiponatremia, una orina «=» no es normal: con la osmolaridad baja debería salir muy diluida. A eso se le llama «inadecuadamente normal»: sale «=», pero en esa situación debería estar alto o bajo. Las flechas comparan con una persona sana.» | 3.1: la definición, una vez |
| T37 | S4 · aviso [CONTENIDO NUEVO] | «Importa la velocidad: la que baja deprisa da más síntomas que la que lleva días, porque el cerebro aún no se ha adaptado.» | «Importa la velocidad: la que baja deprisa da más síntomas que la que lleva días, porque el cerebro aún no se ha adaptado. La leve y crónica tampoco es inocua: se asocia a caídas, marcha inestable y peor atención.» | 3.6. PMID 16431193. Decisión P1 |

### «Qué mirar» y notas de los casos

| # | Clave | Texto actual | Texto propuesto | Motivo |
| --- | --- | --- | --- | --- |
| T25 | Qué mirar 1 | «El sodio está muy bajo, pero el sodio del cuerpo apenas cambia: lo que sobra es agua. […] En estado estable ha soltado osmolitos y casi recupera su tamaño. Las células del cuerpo del dibujo siguen hinchadas: el simulador solo calcula la adaptación de la célula del cerebro.» | «La natremia está muy baja, pero el sodio del cuerpo baja poco: lo que sobra es agua. […] En estado estable ha soltado osmolitos y casi recupera su tamaño. Las células del cuerpo del dibujo no se adaptan: es un límite del simulador (mira la nota bajo la vista).» | V1 · 3.7 · 3.3. Lo de entre corchetes no cambia |
| T27 | Qué mirar 5 | «Se bebe casi como en la polidipsia, pero aquí la natremia baja mucho. La orina es muy diluida y no aumenta: sin solutos, el riñón no puede eliminar más agua. Cambia a «Días»…» | «Se bebe menos que en el caso 4, y aun así la natremia baja mucho. La orina es muy diluida y no aumenta: sin solutos, el riñón no puede eliminar más agua. Quita la dieta pobre en solutos: con la misma bebida, la natremia apenas se mueve. Cambia a «Días»…» | V4. Con la polidipsia a 0,6 sola, la natremia sale «=» (−0,12) |
| T28 | Qué mirar 6 | «Se vacía el extracelular: bajan el intersticio y el plasma, y el sodio del cuerpo cae mucho. La renina…» | «Se vacía el extracelular: bajan el intersticio y el plasma. El sodio del cuerpo cae mucho y el agua poco: por eso baja la natremia. La renina…» | V9. El resto no cambia |
| T29 | Nota 6 | «…Baja porque, con poco volumen, la ADH se libera aunque la natremia sea baja y el agua que se bebe se queda. Con vómitos, el sodio urinario puede salir alto. Con la osmolaridad baja, la ADH debería estar frenada y la orina muy diluida. No lo están: una ADH «normal» aquí es inadecuadamente normal. Las flechas comparan con una persona sana, no con lo que tocaría.» | «…Baja porque, con poco volumen, la ADH se libera aunque la natremia sea baja y el agua que se bebe se queda. La ADH sube poco, pero aquí debería estar frenada: compárala con la polidipsia (caso 4), con la misma osmolaridad baja. Las flechas comparan con una persona sana, no con lo esperable en cada situación.» | V2 · 3.1 · frases cortas. Lo de los vómitos queda en el aviso de C6 |
| T30 | Qué mirar 7 y 9; nota 9 | 7: «…Pero el plasma queda bajo su línea: el volumen circulante efectivo baja.» · 9: «Sodio bajo con osmolaridad alta: […] Cambia a «Minutos»: la célula del cerebro se encoge antes de adaptarse…» · Nota 9: «…Si la osmolaridad fuera normal, el sodio bajo sería un artefacto del laboratorio (pseudohiponatremia). Sin insulina, el potasio sale de las células…» | 7: «…Pero el plasma queda bajo su línea: el depósito enseña lo llenas que están las arterias, no la cantidad de plasma.» · 9: «Natremia baja con osmolaridad alta: […] Cambia a «Minutos» y mira solo la célula del cerebro: se encoge antes de adaptarse…» · Nota 9: quitar las dos últimas frases (ya están en el aviso de C9, con T9) | V11 · V6 · 3.7 · 3.5 |
| T31 | Nota 8 y C8 · aviso | «…Sin cortisol, además, la ADH sube. Más que sed, lo típico es el apetito por la sal. El sodio y la osmolaridad de la orina pueden salir normales. Con poco volumen y la osmolaridad baja deberían estar bajos: son inadecuadamente normales. Las flechas comparan con una persona sana, no con lo que tocaría.» · Aviso: «Más que sed, lo típico es el apetito por la sal.» | «…Sin cortisol, además, la ADH sube. El sodio y la osmolaridad de la orina salen «=», pero no son normales. Con poco volumen, el sodio urinario debería estar bajo (caso 6). Con la osmolaridad baja, la orina debería salir muy diluida (caso 4). Son inadecuadamente normales. Es típico el apetito por la sal.» · Aviso: «Es típico el apetito por la sal. La sed, en cambio, no destaca.» | F1 · 3.1 · 4.2. En el modelo la sed sale «=» |
| T32 | Qué mirar 10 | «Falta agua, no sodio: la natremia y la osmolaridad suben mucho. La ADH y la sed están muy altas y la orina sale escasa y muy concentrada. Cambia a «Días»: baja sobre todo el agua de las células, el extracelular baja poco y la célula del cerebro se encoge.» | «Míralo en «Días»: nadie vive en estado estable sin agua. Falta agua, no sodio: la natremia y la osmolaridad suben mucho. La ADH y la sed están muy altas y la orina sale escasa y muy concentrada. Baja sobre todo el agua de las células, el extracelular baja poco y la célula del cerebro se encoge.» | V5. En estado estable el sodio corporal sale «↑» y los volúmenes «=» |
| T33 | Qué mirar 11 | «La misma falta de agua da más hipernatremia en la persona mayor: nota menos la sed y concentra peor la orina. Gira la edad hasta «joven» y compara la natremia.» | «La misma falta de agua da más hipernatremia en la persona mayor: bebe menos de lo que necesita y concentra peor la orina. Gira la edad hasta «joven» y compara la natremia.» | V7. Con edad 0 la natremia pasa de «↑↑» (0,92) a «↑» (0,42) |

Las notas de los casos 6, 8 y 9 están copiadas en la tabla «Notas «La fisiología»» de `propuesta-modelo.md`. Si se aceptan T29, T30 y T31, hay que cambiarlas también allí. La nota del caso 5 tiene una frase de 27 palabras; propongo partirla: «Quien come muy poco excreta pocos solutos al día. Aunque su orina sea lo más diluida posible, solo puede eliminar unos pocos litros.» (T41).

### Vista, interfaz y animaciones

| # | Clave | Texto actual | Texto propuesto | Motivo |
| --- | --- | --- | --- | --- |
| T38 | Cómo empezar | «Elige un caso en la cabecera o gira un mando de causa. Después cambia la escala de tiempo: en «Días» el cerebro aún no se ha adaptado; en estado estable, sí.» | «Elige un caso en la cabecera o gira un mando de causa. Después cambia la escala de tiempo. «Días» enseña el cambio reciente: el cerebro aún no se ha adaptado. «Estado estable» enseña el equilibrio nuevo, cuando ya nada cambia: el cerebro se ha adaptado.» | 3.2 y 3.3: define las dos escalas |
| T39 | Lo que muestra la vista | «Gotas de la bebida (sed)» | «Gotas de la bebida (lo que se bebe)» | V3. Es el rótulo de `vista.ts` (`texto: 'sed'`); el nodo enlazado puede seguir siendo la sed |
| T40 | Nota bajo la vista | «**Concentración no es cantidad.** Las células del cuerpo se dibujan según la osmolaridad: el modelo solo calcula la adaptación de la célula del cerebro.» | «**Concentración no es cantidad.** La natremia es sodio por litro, no el sodio del cuerpo. Las células del cuerpo del dibujo no se adaptan con el tiempo; la del cerebro, sí. Es un límite del simulador.» | Las dos ideas iban pegadas y la primera no se explicaba |
| T41 | Nota 5 | «Quien come muy poco excreta pocos solutos al día y, aunque su orina sea lo más diluida posible, solo puede eliminar unos pocos litros.» | «Quien come muy poco excreta pocos solutos al día. Aunque su orina sea lo más diluida posible, solo puede eliminar unos pocos litros.» | Frases cortas |
| T42 | Animación osmolitos · paso 3 y descripción | «Suelta osmolitos, sale agua con ellos y recupera casi su tamaño (días).» | «Suelta osmolitos, sale agua con ellos y recupera casi su tamaño (unos dos días).» | Para no chocar con la escala «Días». Los pasos 1 y 2, la nota y la descripción para lector de pantalla están bien |

**Sin cambios.** C3, C7, M1, M6, M7, M9, M11, S1, A4, A5, A6, «Qué mirar» 2, 3, 4, 12, 13 y 14, las notas de los casos 1–4, 7 y 10–12, las tres preguntas de la hoja de trabajo, el subtítulo, «Cómo leer la vista» y las animaciones de la ADH, la aldosterona y la renina. Cuadran con el modelo y con la fisiología.

## 6. Decisiones para Edu

Responde con una lista (por ejemplo: «T todos sí, P1 sí, P2 no…»).

| # | Decisión | Recomendación |
| --- | --- | --- |
| P1 | **Síntomas para el fisioterapeuta** [CONTENIDO NUEVO]: añadir al aviso de la natremia que la hiponatremia leve y crónica se asocia a caídas, marcha inestable y peor atención (T37, PMID 16431193). Da respuesta a la pregunta 3 de la hoja de trabajo | **Sí** |
| P2 | **Fuentes de las fichas:** los 9 PMID de 4.1 respaldan textos, no relaciones. Opciones: (a) añadirlos a la bibliografía común como fuentes de fichas y cotejar sus frases con `npm run cotejar`; (b) dejarlos solo en este documento. Y las dos afirmaciones sin frase (sodio urinario alto con vómitos; potasio en la hiperglucemia): dejarlas una sola vez, en su aviso, con «el modelo no lo ve» | **(a)**, en la misma sesión que aplique los cambios. Las dos sin frase, **dejarlas** como están en «Límites conocidos» |
| P3 | **«Días» contra «unos dos días»:** no cambiar el nombre de la escala (es del motor y la comparte la hipertensión). Explicarlo en los textos: «Días» es el cambio reciente, sin adaptar (T21, T38, T42) | **Sí** |
| P4 | **Célula del cerebro en «Días»** [MODELO]: llega a «↑↑» con una natremia solo «↓» en los casos 4, 7 y 8. No lo pide la tabla ni lo cuenta ningún texto. Opciones: dejarlo, o revisar el peso de la osmolaridad sobre el volumen de las células del cerebro en una calibración futura | **Dejarlo ahora.** Anotarlo en «Límites conocidos». No merece recalibrar solo por esto |
| P5 | **«y poca sal» en la dieta pobre en solutos** (T10): la D13 lo quitó de la explicación de la rueda y la ficha lo ha vuelto a poner | **Quitarlo** |
| P6 | **La angiotensina II y la sed, en la hipertensión:** su ficha dice que la angiotensina II «estimula la ADH, la sed y el simpático». En la natremia la regla es no decirlo. Los dos temas se contradicen si el alumno abre las dos fichas | **No tocar la hipertensión ahora.** Decidirlo cuando la natremia pase al registro. Mi propuesta entonces: «en animales estimula la sed; en personas, poco» (PMID 2485268), en los dos temas |
| P7 | **TFG «↓» en el control de la dieta baja en sal:** sigue pendiente desde la revisión de la D9 (2.3). Con las fichas ya escritas, el alumno puede abrir la de la TFG en el caso 13 | **Dejarlo** hasta que haya una calibración por otro motivo. No añadir texto: no tengo frase de PubMed para «una dieta baja en sal apenas baja la filtración» |

**Sesión y modelo.** Aplicar T1–T42 es cambiar textos en `fichas.ts`, `vista.ts`, `casos.ts` y `src/app/animaciones.ts`, y regenerar `revision-fichas.md`: una sesión corta con Sonnet 5.5 (u Opus 5.5 si se hace a la vez la opción (a) de P2, que toca la bibliografía y el cotejo). Hay que copiar las notas cambiadas a `propuesta-modelo.md` y pasar el test de las reglas (`tests/natremia-vista.test.ts`). La animación de los osmolitos está en `src/app/animaciones.ts`, pero solo la usa la natremia. No hace falta otra revisión mía si los textos se copian tal cual; si se reescriben, sí.

## Fuentes

Según PubMed (resúmenes consultados con el conector de PubMed el 25 nov 2026). Las frases de 4.1 están copiadas del resumen; si entran en la bibliografía hay que cotejarlas con el script.

| PMID | Artículo | Para qué | DOI |
| --- | --- | --- | --- |
| 39086073 | Choy KW, Wijeratne N, Chiang C, Don-Wauchope A. Copeptin as a surrogate marker for arginine vasopressin: analytical insights, current utility, and emerging applications. Crit Rev Clin Lab Sci. 2025;62(1):24-44 | Copeptina (nuevo) | [10.1080/10408363.2024.2383899](https://doi.org/10.1080/10408363.2024.2383899) |
| 30658901 | Servais A. [Renal toxicity of lithium]. Nephrol Ther. 2019;15(2):120-126 | Litio y poliuria (nuevo; artículo en francés, resumen en inglés) | [10.1016/j.nephro.2018.11.001](https://doi.org/10.1016/j.nephro.2018.11.001) |
| 10612269 | Bendz H, Aurell M. Drug-induced diabetes insipidus: incidence, prevention and management. Drug Saf. 1999;21(6):449-56 | Litio y diabetes insípida nefrogénica (nuevo) | [10.2165/00002018-199921060-00002](https://doi.org/10.2165/00002018-199921060-00002) |
| 20964584 | Liamis G, Milionis HJ, Elisaf M. Endocrine disorders: causes of hyponatremia not to neglect. Ann Med. 2011;43(3):179-87 | Apetito por la sal en la enfermedad de Addison (nuevo) | [10.3109/07853890.2010.530680](https://doi.org/10.3109/07853890.2010.530680) |
| 16843080 | Sterns RH, Silver SM. Brain volume regulation in response to hypo-osmolality and its correction. Am J Med. 2006;119(7 Suppl 1):S12-6 | Adaptación del cerebro, dos días, mielina (nuevo) | [10.1016/j.amjmed.2006.05.003](https://doi.org/10.1016/j.amjmed.2006.05.003) |
| 1536729 | Trachtman H. Cell volume regulation: a review of cerebral adaptive mechanisms and implications for clinical treatment of osmolal disturbances: II. Pediatr Nephrol. 1992;6(1):104-12 | Taurina y mioinositol; hipernatremia e hiperglucemia (nuevo) | [10.1007/BF00856852](https://doi.org/10.1007/BF00856852) |
| 21466372 | Fortgens P, Pillay TS. Pseudohyponatremia revisited: a modern-day pitfall. Arch Pathol Lab Med. 2011;135(4):516-9 | Pseudohiponatremia (nuevo) | [10.5858/2010-0018-RS.1](https://doi.org/10.5858/2010-0018-RS.1) |
| 29120013 | Sailer C, Winzeler B, Christ-Crain M. Primary polydipsia in the medical and psychiatric patient: characteristics, complications and therapy. Swiss Med Wkly. 2017;147:w14514 | Polidipsia primaria (nuevo) | [10.4414/smw.2017.14514](https://doi.org/10.4414/smw.2017.14514) |
| 16431193 | Renneboog B, Musch W, Vandemergel X, Manto MU, Decaux G. Mild chronic hyponatremia is associated with falls, unsteadiness, and attention deficits. Am J Med. 2006;119(1):71.e1-8 | Caídas (nuevo; decisión P1) | [10.1016/j.amjmed.2005.09.026](https://doi.org/10.1016/j.amjmed.2005.09.026) |

Los PMID 30554800, 21852582 y 2485268 se citan tal como están en `docs/natremia/fuentes.md` y en la revisión de la D9; no los he vuelto a abrir.

**Lo que no tiene fuente comprobada** (4.2): el sodio urinario alto con vómitos, el potasio en la hiperglucemia sin insulina, que la urea no mueve agua entre compartimentos y que una dieta baja en sal apenas baja la filtración. Son fisiología estándar, pero no he encontrado su frase.
