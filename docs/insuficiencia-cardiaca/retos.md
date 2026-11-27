# Modo reto: Insuficiencia cardíaca

13 pacientes con las causas ocultas. Son datos del tema (`src/temas/insuficiencia-cardiaca/retos.ts`). Este documento se genera a partir de ellos (`npm run revision-retos -- insuficiencia-cardiaca`); si se cambia un reto, hay que regenerarlo.

Fase IC8b. Borrador en `docs/insuficiencia-cardiaca/propuesta-ic8.md` y revisión de Fable 5.2 en `docs/insuficiencia-cardiaca/revision-ic8-fable.md` (T1–T13), aprobada por Edu el 27 nov 2026 con las opciones principales: la estenosis aórtica (reserva R2) en el sitio del 5. Textos provisionales hasta la IC8c.

**Reglas** (vigiladas por `tests/retos-insuficiencia-cardiaca.test.ts`): ningún reto es una «Combinación hipotética»; las claves son flechas del modelo en la escala, la partida y el momento del reto, y ningún valor vigilado está en el tope de escala (tampoco en la partida ni en el reposo); el aviso de potasio alto sale solo en el reto 9 y «La presión no sube con el esfuerzo» solo en el 12; «Sesión no indicada» en ninguno; el perfil de cada reto, salvo el del 4 (el gasto está a 0,04 del corte).

**Reglas de redacción:** si el enunciado da 65 años o más, la edad va en la solución; si dice que el paciente toma un tratamiento, está en la pestaña «Tratamientos» (si no, está vacía: en el reto 7 es la pista); el tipo de insuficiencia no se nombra si es la respuesta (T3); «Lo que lo delataba» no cita números de caso ni valores del modelo (T4).

**Reto 7:** marcar también «sal alta» da «A medias», con «Sobra: sal alta»: es la lección (T7). **Reto 11:** tres causas (el nivel «dos» es «más de una», P4); la respuesta admite hasta tres.

**Corrección:** acierto si la respuesta coincide con las causas; a medias si acierta alguna (aunque falte o sobre otra); fallo si no acierta ninguna. Se eligen hasta tres causas (el reto 11 tiene tres). En la sal cuenta el extremo (alta o baja).

## Reto 1 · una causa

**Solución:** Daño del miocardio (1)

**Escala:** Minutos

**Enunciado:** Varón de 55 años, fumador. Hace media hora empezó con un dolor opresivo en el pecho; ahora le falta el aire, está pálido y suda. No ha ganado peso ni tiene edemas. La tensión, algo baja.

**Pistas:**

1. Mira la FEVI y el gasto: ¿cuánta sangre saca el ventrículo?
2. Hay congestión, pero no ha ganado líquido. Mira el volumen extracelular: ¿de dónde sale la presión de llenado?

**Lo que lo delataba:**

- FEVI y gasto muy bajos de golpe: el ventrículo ha perdido músculo (un infarto extenso).
- Presión de llenado alta con el volumen extracelular normal: lo que el ventrículo no saca se queda dentro, y el simpático cierra las venas y pasa sangre al tórax. No hace falta ganar líquido para congestionarse.
- La sistólica baja algo y la presión media se sostiene porque el simpático cierra las arterias: el gasto bajo no baja la presión hasta tarde. Perfil húmedo y frío.

**Claves (se marcan al corregir):** Fracción de eyección (FEVI) ↓↓ (−0,61) · Presión de llenado izquierda (congestión pulmonar) ↑ (0,34) · Volumen extracelular = (0,00) · Presión arterial media (PAM) = (0,10)

## Reto 2 · una causa

**Solución:** Fibrilación auricular rápida (1)

**Escala:** Estado estable

**Enunciado:** Mujer de 52 años. Desde hace unos meses nota palpitaciones y se cansa al subir escaleras. No ha tenido un infarto ni es hipertensa. En la ecografía el ventrículo se contrae algo peor que en la de hace dos años.

**Pistas:**

1. Mira la frecuencia cardíaca.
2. La contractilidad ha bajado sin un infarto. ¿Qué la ha debilitado?

**Lo que lo delataba:**

- Frecuencia muy alta y mantenida: una fibrilación auricular rápida sin controlar.
- Contractilidad y FEVI bajas sin daño del músculo: una frecuencia rápida durante semanas debilita el ventrículo (taquimiocardiopatía).
- Presión de llenado alta.
- Se recupera al controlar la frecuencia o el ritmo: con el betabloqueante la FEVI pasa de «↓» a «=».

**Claves (se marcan al corregir):** Frecuencia cardíaca ↑↑ (0,78) · Fracción de eyección (FEVI) ↓ (−0,26) · Contractilidad ↓ (−0,26) · Presión de llenado izquierda (congestión pulmonar) ↑ (0,31)

## Reto 3 · una causa

**Solución:** Enfermedad renal (1)

**Escala:** Estado estable

**Enunciado:** Varón de 58 años con diabetes desde hace veinte años. Se cansa, y en el centro de salud le han pedido un NT-proBNP, que está alto. Sospechan una insuficiencia cardíaca. No tiene edemas ni se ahoga al tumbarse.

**Pistas:**

1. Mira la presión de llenado y la FEVI: ¿hay congestión?, ¿se contrae mal?
2. ¿Por dónde se elimina el NT-proBNP?

**Lo que lo delataba:**

- Presión de llenado y FEVI normales: el corazón ni está congestionado ni se contrae mal; perfil seco y caliente.
- Creatinina muy alta y potasio alto: el riñón filtra poco.
- El NT-proBNP se elimina por el riñón: con la filtración baja sube aunque el corazón esté bien. Antes de leerlo, mira la creatinina.

**Claves (se marcan al corregir):** NT-proBNP ↑ (0,28) · Creatinina plasmática ↑↑ (0,55) · Presión de llenado izquierda (congestión pulmonar) = (0,00) · Fracción de eyección (FEVI) = (−0,01)

## Reto 4 · más de una causa

**Solución:** Edad (1) + Hipertensión mantenida (0.6)

**Escala:** Estado estable

**Enunciado:** Mujer de 79 años. Se ahoga al caminar y se le hinchan los tobillos por la tarde. En la ecografía, «el corazón se contrae bien».

**Pistas:**

1. La FEVI es normal. ¿Quiere decir que el corazón está bien? Mira la presión de llenado.
2. Mira la rigidez del ventrículo y la presión arterial: ¿qué lo ha vuelto rígido?

**Lo que lo delataba:**

- FEVI normal con la presión de llenado alta: el ventrículo se contrae bien pero se llena mal. Es la insuficiencia con FE conservada.
- Rigidez muy alta: la presión alta mantenida engruesa la pared, y la edad añade rigidez.
- Capacidad muy baja.
- La mayoría de los mayores con insuficiencia cardíaca tienen la FE conservada.

**Claves (se marcan al corregir):** Fracción de eyección (FEVI) = (−0,01) · Rigidez del ventrículo (función diastólica) ↑↑ (0,68) · Presión arterial media (PAM) ↑ (0,42) · Capacidad funcional (VO₂ pico) ↓↓ (−0,61)

## Reto 5 · una causa

**Solución:** Estenosis aórtica (1)

**Escala:** Estado estable

**Enunciado:** Varón de 48 años. Desde hace unos meses se ahoga al subir escaleras y una vez estuvo a punto de desmayarse. Le oyen un soplo fuerte en el pecho. De joven le dijeron que tenía «una válvula del corazón distinta».

**Pistas:**

1. Mira la poscarga: ¿contra qué empuja el ventrículo?
2. La poscarga está muy alta. Mira la presión arterial media: ¿la sube la tensión?

**Lo que lo delataba:**

- Poscarga muy alta con la presión arterial media normal: el obstáculo no está en las arterias, sino antes, en la válvula aórtica. Es una estenosis aórtica; a esta edad, a menudo de una válvula bicúspide.
- Presión de llenado muy alta: el ventrículo engrosado se llena con presión alta. FEVI algo baja: empuja contra mucha carga.
- En la hipertensión la poscarga sube con la tensión (reto 4); en la estenosis, con la tensión normal. Perfil húmedo y caliente.

**Claves (se marcan al corregir):** Poscarga ↑↑ (0,90) · Presión arterial media (PAM) = (−0,04) · Presión de llenado izquierda (congestión pulmonar) ↑↑ (0,60) · Fracción de eyección (FEVI) ↓ (−0,23)

## Reto 6 · más de una causa

**Solución:** Daño del miocardio (0.4) + Ingesta de sal (0.8, alta)

**Escala:** Estado estable

**Enunciado:** Varón de 57 años con insuficiencia cardíaca, estable desde hace un año. Vuelve de las fiestas del pueblo con tres kilos más, se ahoga al tumbarse y tiene los tobillos hinchados.

**Pistas:**

1. Mira el sodio de la orina: ¿retiene el riñón o elimina?
2. Mira la renina: ¿cree el riñón que falta volumen?

**Lo que lo delataba:**

- Presión de llenado muy alta: congestión.
- Sodio urinario muy alto y renina baja: el riñón no retiene, elimina sal, pero no toda la que entra. Sobra sal de fuera: comidas saladas.
- Con el corazón enfermo, la sal de más solo se elimina cuando se ha acumulado mucho volumen.
- Si hubiera dejado el tratamiento (reto 7), el sodio urinario estaría bajo y la renina alta.

**Claves (se marcan al corregir):** Sodio urinario ↑↑ (0,56) · Renina ↓ (−0,26) · Presión de llenado izquierda (congestión pulmonar) ↑↑ (0,71) · Fracción de eyección (FEVI) ↓ (−0,40)

## Reto 7 · con tratamiento

**Solución:** Daño del miocardio (0.6)

**Escala:** Días

**Enunciado:** Mujer de 60 años con insuficiencia cardíaca, estable desde hace dos años. Lleva unos días con ahogo y edemas. Asegura que come igual que siempre. Mira la pestaña «Tratamientos».

**Pistas:**

1. Mira el sodio de la orina y la renina, y compáralos con los del reto 6.
2. ¿Qué toma? Mira la pestaña «Tratamientos».

**Lo que lo delataba:**

- Sodio urinario bajo y renina alta: el riñón retiene. No sobra sal de fuera: el riñón la guarda porque «cree» que falta volumen.
- La pestaña «Tratamientos» está vacía: ha dejado los pilares. Con ellos, con el tiempo, el sodio no se acumula y la presión de llenado se queda mucho más baja.
- Dejar el tratamiento es una causa frecuente de ingreso, como la sal, pero la orina las distingue.

**Claves (se marcan al corregir):** Sodio urinario ↓ (−0,40) · Renina ↑ (0,30) · Presión de llenado izquierda (congestión pulmonar) ↑ (0,41) · Fracción de eyección (FEVI) ↓ (−0,45)

## Reto 8 · con tratamiento

**Solución:** Daño del miocardio (0.6) · tratamiento: ARNI (sacubitrilo-valsartán), Betabloqueante, Antagonista de mineralocorticoides, iSGLT2, Diurético de asa

**Escala:** Estado estable

**Enunciado:** Varón de 62 años con insuficiencia cardíaca. Hace tres meses ingresó con edemas y le pusieron furosemida. Desde entonces le han añadido los cuatro pilares (míralos en «Tratamientos»). Ahora se marea al levantarse y está cansado. Ya no tiene edemas.

**Pistas:**

1. Mira el perfil: ¿húmedo o seco?, ¿frío o caliente?
2. ¿Sigue haciendo falta la dosis de diurético del ingreso?

**Lo que lo delataba:**

- Perfil seco y frío: sin congestión (presión de llenado normal) y con el gasto bajo.
- Volumen bajo y renina alta: le sobra diurético.
- Con los pilares el riñón ya no retiene para compensar: el diurético que hacía falta antes ahora seca de más. Al entrar los pilares, se baja el diurético: sin el asa, el gasto está mejor y no falta volumen.

**Claves (se marcan al corregir):** Presión de llenado izquierda (congestión pulmonar) = (0,02) · Gasto cardíaco (GC) ↓ (−0,33) · Volumen extracelular ↓ (−0,24) · Renina ↑ (0,27)

## Reto 9 · con tratamiento

**Solución:** Daño del miocardio (0.4) + Enfermedad renal (1) · tratamiento: IECA, Antagonista de mineralocorticoides

**Escala:** Estado estable

**Enunciado:** Mujer de 63 años con FE reducida, tratada con un IECA y un antagonista de mineralocorticoides (pestaña «Tratamientos»). Del laboratorio la llaman por un valor de la analítica de control.

**Pistas:**

1. Mira el potasio. ¿Qué lo sube?
2. Mira la creatinina: ¿filtra bien el riñón?

**Lo que lo delataba:**

- Potasio muy alto: lo retienen el antagonista y, más aún, un riñón que filtra poco.
- Creatinina muy alta: además de la FE reducida, tiene una enfermedad renal.
- NT-proBNP muy alto, por el corazón y por el riñón.
- Con el mismo tratamiento y el riñón sano, el potasio se queda en «↑». Aparece el aviso «Potasio muy alto».

**Claves (se marcan al corregir):** Potasio plasmático ↑↑ (0,62) · Creatinina plasmática ↑↑ (0,59) · NT-proBNP ↑↑ (0,60) · Fracción de eyección (FEVI) ↓ (−0,37)

## Reto 10 · con tratamiento

**Solución:** Daño del miocardio (1) · tratamiento: Diurético de asa intravenoso, Nitroglicerina intravenosa

**Escala:** Horas, partida aguda

**Enunciado:** Varón de 59 años. Lleva una semana con más ahogo y esta noche no podía estar tumbado. En urgencias le ponen furosemida y nitroglicerina por la vena (pestaña «Tratamientos»). A las pocas horas respira mejor.

**Pistas:**

1. Compara la presión de llenado con la de la partida, el paciente al llegar.
2. Mira la FEVI y el gasto: ¿ha cambiado el corazón?

**Lo que lo delataba:**

- Al llegar: FEVI muy baja, presión de llenado muy alta y sodio urinario bajo: un corazón muy dañado que retiene desde hace días.
- En horas la presión de llenado baja de «↑↑» a «↑»: la furosemida saca sodio (sodio urinario muy alto) y potasio, y la nitroglicerina abre las venas y vacía el ventrículo.
- La FEVI y el gasto, igual: el corazón es el mismo y sigue húmedo y frío, menos.

**Claves (se marcan al corregir):** Sodio urinario ↑↑ (0,83) · Potasio plasmático ↓ (−0,37) · Presión de llenado izquierda (congestión pulmonar) ↑ (0,32) · Fracción de eyección (FEVI) ↓↓ (−0,60)

## Reto 11 · más de una causa

**Solución:** Edad (1) + Hipertensión mantenida (0.6) + Fibrilación auricular rápida (1)

**Escala:** Horas, partida crónica

**Enunciado:** Mujer de 78 años, hipertensa, con insuficiencia cardíaca, estable hasta ayer. Esta mañana ha empezado a ahogarse. No ha comido salado ni ha dejado las pastillas, y no ha ganado peso.

**Pistas:**

1. Mira la frecuencia.
2. La presión de llenado sube y la precarga baja: ¿por qué un ventrículo rígido se llena peor de repente?

**Lo que lo delataba:**

- Frecuencia muy alta: una fibrilación auricular rápida que empieza.
- El ventrículo rígido necesita la contracción de la aurícula y una diástole larga: la fibrilación le quita las dos. Se llena menos (precarga baja) y con más presión.
- Sin ganar líquido: la congestión no siempre es volumen.
- La FEVI sigue normal. El corazón sano tolera la misma fibrilación.

**Claves (se marcan al corregir):** Frecuencia cardíaca ↑↑ (0,81) · Presión de llenado izquierda (congestión pulmonar) ↑↑ (0,74) · Precarga (volumen al final de la diástole) ↓ (−0,27) · Fracción de eyección (FEVI) = (0,03)

## Reto 12 · ejercicio

**Solución:** Daño del miocardio (1) · tratamiento: Diurético de asa, Tiazida · a la vista: Sesión aeróbica (0.5)

**Momento:** Durante la sesión (desde el estado estable)

**Enunciado:** Varón de 56 años con insuficiencia cardíaca avanzada. No tolera los pilares por la tensión baja y toma dos diuréticos (pestaña «Tratamientos»). Lo mandan a rehabilitación; en la primera sesión, en la bici a intensidad moderada (pestaña «Ejercicio»), se agota enseguida.

**Pistas:**

1. Compara «Antes» y «Durante»: ¿cuánto sube la sistólica?, ¿y el gasto?
2. Mira el simpático y la frecuencia.

**Lo que lo delataba:**

- La sistólica apenas sube con el esfuerzo y el gasto sigue bajo: el corazón no responde. En un corazón compensado la sistólica sube mucho más.
- El simpático y la frecuencia se disparan para intentarlo.
- Es un signo de alarma: aparece el aviso «La presión no sube con el esfuerzo». Si la sistólica bajara por debajo de la de reposo, habría que parar.
- Ya en reposo el gasto está muy bajo y la tensión baja: es un paciente para hablar con su cardiólogo antes de seguir, no para subir la carga.
- El potasio está bajo por los dos diuréticos.

**Claves (se marcan al corregir):** Presión sistólica (PAS) ↓ (−0,24) · Gasto cardíaco (GC) ↓ (−0,31) · Actividad simpática ↑↑ (0,81) · Frecuencia cardíaca ↑↑ (0,70)

## Reto 13 · ejercicio

**Solución:** Daño del miocardio (0.4) · a la vista: Entrenamiento aeróbico (1)

**Escala:** Estado estable

**Enunciado:** Mujer de 54 años con insuficiencia cardíaca leve. Ha hecho un programa de rehabilitación cardíaca de tres meses (pestaña «Ejercicio»). Camina más que antes sin cansarse, pero en la ecografía la FEVI no ha cambiado.

**Pistas:**

1. Si la FEVI no ha cambiado, ¿qué ha mejorado? Mira el músculo y la capacidad.
2. Mira la presión de llenado: ¿ha quitado la congestión el programa?

**Lo que lo delataba:**

- Músculo muy alto y capacidad por encima de la que tenía: ha mejorado el músculo, que saca más oxígeno de la sangre. El simulador exagera cuánto sube la capacidad: en los ensayos la mejora es modesta, y aun así se asocia a menos ingresos.
- FEVI igual que sin entrenar: el corazón no ha cambiado.
- Frecuencia en reposo más baja.
- La presión de llenado sigue alta: la rehabilitación no descongestiona.

**Claves (se marcan al corregir):** Músculo periférico ↑↑ (0,58) · Capacidad funcional (VO₂ pico) ↑ (0,23) · Fracción de eyección (FEVI) ↓ (−0,37) · Presión de llenado izquierda (congestión pulmonar) ↑ (0,41)

## Qué se oculta durante el reto

- Los mandos de las causas, su valor y la pastilla de frecuencia: el panel de causas pasa a «Respuesta» y sus placas se eligen.
- Se puede cambiar la escala y la partida (T3) y el momento de la sesión: si no son las del reto, una línea lo dice y un botón vuelve a ellas.
- El selector de casos, «Compartir», la «Combinación hipotética», los avisos de interacción y las notas entre causas (nombrarían la causa).
- En las fichas, el valor de todas las causas (activas o no, para que no se adivinen por eliminación), su peso en «La mueven» y «Mueve a», y su nombre en «En este caso» («una causa oculta»).
- Al corregir aparece todo, y las claves se marcan en violeta en la analítica, los mecanismos y la leyenda del dial.

