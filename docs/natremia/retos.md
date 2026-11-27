# Modo reto: Natremia

13 pacientes con las causas ocultas. Son datos del tema (`src/temas/natremia/retos.ts`). Este documento se genera a partir de ellos (`npm run revision-retos -- natremia`); si se cambia un reto, hay que regenerarlo.

Fase N8. Borrador en `docs/natremia/propuesta-n8.md` y revisión de Fable 5.2 en `docs/natremia/revision-n8-fable.md` (T1–T12), aprobada por Edu el 27 nov 2026 con las opciones principales. Textos provisionales hasta la N8c.

**Reglas** (vigiladas por `tests/retos-natremia.test.ts`): ningún reto es una «Combinación hipotética»; las claves son flechas del modelo en la escala y la partida del reto, y ningún valor vigilado está en el tope de escala; el aviso de corrección rápida sale solo en el reto 11 y el de hiponatremia del ejercicio solo en el 12.

**Reglas de redacción:** si el enunciado da 65 años o más, la edad va en la solución; si dice que come muy poco, la dieta pobre en solutos; si dice que no puede beber o bebe poco, el acceso al agua; si dice que bebe mucho, la polidipsia (T22; esta última no la puede comprobar el test).

**Corrección:** acierto si la respuesta coincide con las causas; a medias si acierta alguna (aunque falte o sobre otra); fallo si no acierta ninguna. Se eligen una o dos causas. En una rueda de dos extremos cuenta el extremo (T1): SIADH y diabetes insípida central son la misma rueda, pero no la misma respuesta. En los retos del día de la prueba, la bebida está oculta y cuenta como una causa más (T2).

## Reto 1 · una causa

**Solución:** Secreción de ADH autónoma (1, SIADH)

**Escala:** Estado estable

**Enunciado:** Varón de 59 años, fumador, en estudio por una masa en el pulmón. Su familia lo nota despistado desde hace semanas. No tiene edemas ni parece deshidratado. Sodio en sangre muy bajo.

**Pistas:**

1. Mira el volumen extracelular: ¿falta líquido, sobra o está normal?
2. Con la osmolaridad del plasma tan baja, la orina debería salir muy diluida. ¿Cómo está?

**Lo que lo delataba:**

- Natremia muy baja con el volumen extracelular normal y la renina normal: sobra agua. El sodio del cuerpo apenas ha bajado.
- Orina concentrada (osmolaridad urinaria alta) con el plasma diluido: la ADH sigue alta sin que nada la pida.
- El sodio urinario está alto porque la orina está concentrada, no porque el riñón pierda más sodio del que entra. En un fumador con una masa pulmonar, el carcinoma microcítico es una causa clásica.

**Claves (se marcan al corregir):** Natremia ↓↓ (−0,58) · Osmolaridad urinaria ↑ (0,30) · Volumen extracelular = (0,00) · Renina = (−0,00)

## Reto 2 · una causa

**Solución:** Pérdidas digestivas (1)

**Escala:** Estado estable

**Enunciado:** Mujer de 34 años con tres días de diarrea y vómitos por una gastroenteritis. Bebe agua cuando tiene sed. Se marea al levantarse. Sodio en sangre bajo.

**Pistas:**

1. Mira el volumen: ¿qué se ha perdido, agua o sodio con su agua?
2. ¿Cómo responde el riñón cuando falta volumen? Mira el sodio de la orina.

**Lo que lo delataba:**

- Volumen extracelular muy bajo, con la renina muy alta: falta sodio con su agua (depleción de volumen, no deshidratación).
- Sodio urinario muy bajo: el riñón sano guarda todo el sodio que puede.
- Creatinina alta: llega poca sangre al riñón.
- La natremia baja porque, con poco volumen, la ADH se libera aunque el plasma esté diluido y el agua que bebe se queda.

**Claves (se marcan al corregir):** Sodio urinario ↓↓ (−0,54) · Volumen extracelular ↓↓ (−0,73) · Renina ↑↑ (0,85) · Creatinina plasmática ↑ (0,42)

## Reto 3 · una causa

**Solución:** Insuficiencia suprarrenal primaria (1)

**Escala:** Estado estable

**Enunciado:** Mujer de 41 años. Lleva meses cansada, ha perdido peso, se marea al ponerse de pie y tiene la piel más morena. Le apetece mucho lo salado. Sodio en sangre muy bajo.

**Pistas:**

1. Falta volumen, como en unos vómitos. Pero mira el sodio de la orina: ¿lo guarda el riñón?
2. Mira el potasio y la aldosterona.

**Lo que lo delataba:**

- Renina muy alta con la aldosterona muy baja: el riñón la pide y la suprarrenal no la fabrica.
- Potasio alto: sin aldosterona no se elimina.
- Sodio urinario «=» con el volumen bajo: debería estar bajo (reto 2). El riñón pierde sodio aunque falte: es inadecuadamente normal.

**Claves (se marcan al corregir):** Potasio plasmático ↑ (0,41) · Aldosterona ↓↓ (−0,76) · Renina ↑↑ (0,73) · Sodio urinario = (0,04)

## Reto 4 · una causa

**Solución:** Hiperglucemia (0.7)

**Escala:** Estado estable

**Enunciado:** Varón de 52 años con diabetes tipo 2. Hace un mes dejó la medicación. Orina mucho, tiene mucha sed y ha perdido peso. Sodio en sangre algo bajo.

**Pistas:**

1. Mira la osmolaridad del plasma: ¿va con la natremia?
2. Algo que no es sodio está sacando agua de las células.

**Lo que lo delataba:**

- La natremia baja y la osmolaridad del plasma sube: van en sentidos contrarios. El sodio está diluido por el agua que la glucosa saca de las células.
- Diuresis y sed muy altas: la glucosa que se escapa por la orina arrastra agua.
- Si no puede beber lo que pierde, se va más agua que sodio y la natremia pasa de baja a alta: es el estado hiperosmolar.

**Claves (se marcan al corregir):** Natremia ↓ (−0,32) · Osmolaridad plasmática efectiva (tonicidad) ↑ (0,26) · Diuresis ↑↑ (0,62) · Sed ↑↑ (0,71)

## Reto 5 · una causa

**Solución:** Secreción de ADH autónoma (-1, diabetes insípida central)

**Escala:** Estado estable

**Enunciado:** Varón de 27 años. Desde un traumatismo craneal en una caída de moto, hace dos meses, orina muchísimo, también de noche, y bebe agua fría a todas horas. Sodio en sangre en el límite alto de lo normal.

**Pistas:**

1. La orina sale muy diluida aunque el plasma esté concentrado. ¿Qué hormona falta o no funciona?
2. Mira la ADH: ¿está baja o alta?

**Lo que lo delataba:**

- Orina muy abundante y muy diluida aunque la natremia tiende a subir: el riñón no concentra.
- ADH muy baja: no se fabrica (central). En la diabetes insípida nefrogénica estaría alta.
- La sed compensa: mientras pueda beber, la natremia solo sube un poco.

**Claves (se marcan al corregir):** ADH (vasopresina) ↓↓ (−1,00) · Osmolaridad urinaria ↓↓ (−0,65) · Diuresis ↑↑ (0,64) · Natremia ↑ (0,30)

## Reto 6 · una causa

**Solución:** Insuficiencia cardíaca o cirrosis (1)

**Escala:** Días

**Enunciado:** Mujer de 63 años con insuficiencia cardíaca. Lleva unos días con más ahogo y los tobillos hinchados; ha ganado tres kilos. Sodio en sangre algo bajo.

**Pistas:**

1. Hay líquido de sobra (los edemas), pero ¿llena las arterias? Compara el volumen extracelular con el circulante efectivo.
2. Mira el sodio de la orina: ¿qué cree el riñón?

**Lo que lo delataba:**

- Volumen extracelular alto con el volumen circulante efectivo bajo: sobra líquido, pero no llena las arterias.
- Sodio urinario muy bajo y renina muy alta: el riñón recibe la señal de que falta volumen y retiene sodio y agua.
- Retiene más agua que sodio: la natremia baja con edemas.

**Claves (se marcan al corregir):** Volumen extracelular ↑ (0,44) · Volumen circulante efectivo ↓ (−0,46) · Sodio urinario ↓↓ (−0,56) · Natremia ↓ (−0,27)

## Reto 7 · dos causas

**Solución:** Polidipsia primaria (0.6) + Dieta pobre en solutos (1)

**Escala:** Estado estable

**Enunciado:** Varón de 58 años que bebe muchas cervezas al día y apenas come desde que vive solo. Lo traen por estar confuso. No tiene edemas. Sodio en sangre muy bajo.

**Pistas:**

1. Mira la ADH y la orina: ¿intenta el riñón eliminar el agua?
2. Si el riñón diluye al máximo, ¿por qué no le basta? Piensa en lo que necesita la orina además de agua.

**Lo que lo delataba:**

- ADH muy baja y orina muy diluida: el riñón hace lo que debe.
- Aun así, la natremia está muy baja: cada litro de orina necesita un mínimo de solutos, y quien apenas come excreta pocos. Con pocos solutos se orinan pocos litros, y lo que se bebe de más se queda. La célula del cerebro sigue algo hinchada.
- Con la misma bebida y una dieta normal, la natremia apenas bajaría (en el simulador, de «↓↓» a «=»): son las dos causas juntas.

**Claves (se marcan al corregir):** Natremia ↓↓ (−0,58) · Osmolaridad urinaria ↓↓ (−0,71) · ADH (vasopresina) ↓↓ (−0,87) · Volumen de las células del cerebro ↑ (0,20)

## Reto 8 · dos causas

**Solución:** Edad (0.8) + Acceso al agua (-0.3)

**Escala:** Estado estable

**Enunciado:** Mujer de 86 años con demencia, en una residencia. En las últimas semanas solo bebe si se lo ofrecen, y poco. Está más adormilada. Sodio en sangre muy alto.

**Pistas:**

1. Mira la orina: ¿intenta el riñón guardar agua?
2. Con tan poca falta de agua, ¿por qué sube tanto la natremia?

**Lo que lo delataba:**

- Natremia y osmolaridad muy altas con la orina concentrada y el volumen extracelular normal: falta agua, no sodio (deshidratación, no depleción de volumen; compáralo con el reto 2).
- Con la misma falta de agua, una persona joven apenas sube la natremia (en el simulador, «↑» en lugar de «↑↑»): la persona mayor nota menos la sed y concentra peor la orina. El simulador no le baja la sed: la enseña muy alta.
- Depende de que otros le ofrezcan agua.

**Claves (se marcan al corregir):** Natremia ↑↑ (0,68) · Osmolaridad plasmática efectiva (tonicidad) ↑↑ (0,64) · Osmolaridad urinaria ↑ (0,41) · Volumen extracelular = (−0,00)

## Reto 9 · con fármaco

**Solución:** Diabetes insípida nefrogénica (1) · tratamiento: Desmopresina

**Escala:** Estado estable

**Enunciado:** Varón de 47 años que toma desde hace años un fármaco para el trastorno bipolar. Orina mucho y tiene mucha sed. Le han dado desmopresina (míralo en la pestaña «Tratamientos») y sigue igual.

**Pistas:**

1. La desmopresina hace lo que la ADH. ¿Por qué no funciona aquí?
2. Mira la ADH: ¿le falta?

**Lo que lo delataba:**

- Orina muy abundante y muy diluida aunque la natremia tiende a subir, como en el reto 5.
- Pero la ADH está alta: no falta, es el riñón el que no responde (nefrogénica). Por eso la desmopresina no hace nada.
- El litio es una causa frecuente.

**Claves (se marcan al corregir):** Natremia ↑ (0,30) · Diuresis ↑↑ (0,64) · Osmolaridad urinaria ↓↓ (−0,65) · ADH (vasopresina) ↑ (0,29)

## Reto 10 · con fármaco

**Solución:** Secreción de ADH autónoma (1, SIADH) · tratamiento: Suero salino 0,9 %

**Escala:** Horas, partida crónica

**Enunciado:** Mujer de 55 años, ingresada tras una neumonía, con el sodio bajo desde hace días. Pensando que le faltaba volumen, le pusieron suero fisiológico (pestaña «Tratamientos»). Pasadas las horas, el sodio sigue igual de bajo.

**Pistas:**

1. Si faltara volumen, el suero lo repondría y el sodio subiría. ¿Faltaba?
2. Mira adónde va el sodio que entra con el suero.

**Lo que lo delataba:**

- La natremia no mejora con el suero y el volumen extracelular sube mucho: no faltaba volumen.
- El sodio del suero sale por la orina (sodio urinario muy alto), pero su agua se queda: la orina está más concentrada que el suero.
- Con unos vómitos el mismo suero sí mejora la natremia (caso 20, «Vómitos con salino 0,9 %»): por eso importa el diagnóstico antes de tratar.

**Claves (se marcan al corregir):** Natremia ↓↓ (−0,59) · Sodio urinario ↑↑ (0,87) · Osmolaridad urinaria ↑ (0,30) · Volumen extracelular ↑↑ (0,71)

## Reto 11 · con fármaco

**Solución:** Secreción de ADH autónoma (1, SIADH) · tratamiento: Salino hipertónico 3 %

**Escala:** Horas, partida crónica

**Enunciado:** Varón de 62 años con el sodio bajo desde hace semanas por una causa que nadie había estudiado. Ayer por la mañana le pusieron salino hipertónico a dosis plena. Hoy, a las 24 horas, el sodio es normal.

**Pistas:**

1. La natremia ha mejorado mucho. Mira la célula del cerebro: ¿está bien?
2. Antes de tratar, ¿qué causa explicaba el sodio bajo con el volumen normal?

**Lo que lo delataba:**

- La ADH sigue muy alta con la natremia ya normal y el volumen alto: nada la pide. Es un SIADH; antes del suero tenía la natremia muy baja, la orina concentrada y el volumen normal (míralo en «Estado estable»).
- La natremia vuelve a lo normal en 24 horas, pero la célula del cerebro se encoge por debajo de su tamaño: se había adaptado soltando osmolitos y no los recupera en horas.
- Es una hiponatremia crónica corregida demasiado deprisa: riesgo de desmielinización osmótica. Aparece el aviso «Corrección demasiado rápida».

**Claves (se marcan al corregir):** Natremia = (−0,08) · Volumen de las células del cerebro ↓ (−0,42) · Osmolitos cerebrales ↓↓ (−0,57) · ADH (vasopresina) ↑↑ (1,00)

## Reto 12 · el día de la prueba

**Solución:** Bebida el día de la prueba (1, de más), oculta · a la vista: Prueba de resistencia (0.6)

**Escala:** Horas (el día de la prueba)

**Enunciado:** Mujer de 38 años, corredora popular, en su primera maratón: más de cinco horas en un día fresco. Una hora después de llegar está confusa y vomita. Se nota hinchada y pesa más que en la salida.

**Pistas:**

1. ¿Le falta agua o le sobra? Mira la célula del cerebro.
2. Con el plasma diluido, la ADH tendría que estar muy baja. ¿Lo está? Mira también la sed.

**Lo que lo delataba:**

- Natremia baja con la célula del cerebro hinchada: le sobra agua, no le falta.
- Ha bebido más de lo que pedía la sed (la sed está baja). Con la osmolaridad baja, la ADH tendría que estar muy baja y sale «=»: el esfuerzo no la deja frenarse del todo y el riñón no elimina el exceso.
- Pesar más que en la salida es la señal de alarma. No se trata dando de beber ni con suero fisiológico.

**Claves (se marcan al corregir):** Natremia ↓ (−0,25) · Volumen de las células del cerebro ↑ (0,36) · Osmolaridad plasmática efectiva (tonicidad) ↓ (−0,28) · Sed ↓ (−0,24)

## Reto 13 · el día de la prueba

**Solución:** Bebida el día de la prueba (-1, nada), oculta · a la vista: Prueba de resistencia (0.6), Calor (1)

**Escala:** Horas (el día de la prueba)

**Enunciado:** Varón de 45 años, corredor popular, en una maratón con calor húmedo. Llega a la meta muy cansado y mareado, con mucha sed y la boca seca. Pesa bastante menos que en la salida.

**Pistas:**

1. ¿Le falta agua o le sobra? Mira la célula del cerebro.
2. Mira la orina y la creatinina: ¿qué intenta el riñón?

**Lo que lo delataba:**

- La natremia sube y la célula del cerebro se encoge: le falta agua. Ha perdido mucha agua (agua corporal «↓») y la sed está muy alta. Perder algo de peso en una maratón es lo normal; perder tanto, no.
- Orina muy concentrada y creatinina alta: el riñón guarda el agua que puede y le llega menos sangre.
- Compáralo con el reto 12: los dos llegan mal a la meta, con el problema contrario. La natremia alta no es rara en las pruebas con calor. Si además está confuso, hay que pensar en un golpe de calor. Por eso se mide el sodio antes de tratar.

**Claves (se marcan al corregir):** Natremia ↑ (0,43) · Volumen de las células del cerebro ↓ (−0,38) · Osmolaridad urinaria ↑↑ (0,61) · Creatinina plasmática ↑ (0,32)

## Qué se oculta durante el reto

- Los mandos de las causas, su valor y la pastilla de frecuencia: el panel de causas pasa a «Respuesta» y sus placas se eligen.
- En los retos del día de la prueba, la rueda de la bebida (en «Ejercicio»): su placa se elige como una causa, «Bebió de más» o «No bebió». La prueba y el calor se ven.
- En los retos del día de la prueba, también la flecha de «Bebida» del dibujo, el ritmo de sus gotas y la fila «Gotas de la bebida»: llevan «?» y las gotas caen al ritmo normal. La sed se ve.
- Se puede cambiar la escala y la partida (T3): si no son las del reto, una línea lo dice y un botón vuelve a ellas.
- El selector de casos, «Compartir», la «Combinación hipotética», los avisos de interacción y las notas entre causas (nombrarían la causa).
- En las fichas, el valor de todas las causas (activas o no, para que no se adivinen por eliminación), su peso en «La mueven» y «Mueve a», y su nombre en «En este caso» («una causa oculta»).
- Al corregir aparece todo, y las claves se marcan en violeta en la analítica, los mecanismos y la leyenda del dial.

