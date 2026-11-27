# Fase IC8 de la insuficiencia cardíaca: uso docente (borrador)

27 nov 2026 · rama `insuficiencia-cardiaca` · **borrador para Edu y para la revisión de Fable 5.2** (IC8a). Solo documentos: no se ha tocado código, modelo ni tests.

La IC8 es la fila del plan de `docs/insuficiencia-cardiaca/propuesta-modelo.md`: «Retos, notas de interacción (también de los tratamientos), valores orientativos (NT-proBNP en pg/mL con los cortes de la aguda y la crónica, FEVI en %, natremia, creatinina, potasio)». Sigue el camino de la N8 de la natremia (`docs/natremia/propuesta-n8.md`, revisada en `revision-n8-fable.md` y `revision-n8c-fable.md`), que ya dejó en el motor los retos con escala, partida, ejercicio y ruedas ocultas, la respuesta con el extremo de la rueda y las notas con frase cotejada. Los valores orientativos van aparte, en `docs/insuficiencia-cardiaca/valores-orientativos.md`.

## Resumen

- **13 retos**: 5 de una causa (uno en «Minutos»), 3 de dos causas, 4 con un tratamiento o sin el que debería tener (uno en «Horas» con la partida aguda, la del tema) y uno de tres causas en «Horas» con la partida crónica (la fibrilación que empieza), 2 de ejercicio (la sesión «Durante» y el entrenamiento). Más 4 de reserva. Las 52 claves de los 13 retos y las 16 de las reservas son las que da el motor (comprobado con `npx tsx`): ninguna en el tope de escala, ningún reto es una «Combinación hipotética» y los avisos salen donde el reto los busca (potasio alto en el 9; «la presión no sube» en el 12). El margen más estrecho es 0,04 (reto 10, presión de llenado; es el «↑» del caso 28, que ya vigila su test).
- **Todos los perfiles hemodinámicos**: húmedo y frío (retos 1, 4, 7, 10, 11, 12), húmedo y caliente (2, 5, 6, 9, 13), seco y caliente (3) y seco y frío (8).
- **9 notas de interacción entre causas** y **6 interacciones de tratamientos** (las 2 que ya existen, IECA o ARA-II con ARNI, y 4 nuevas: IECA con ARA-II, asa con tiazida, nitroglicerina con estenosis aórtica y el betabloqueante empezado en «Horas»). 19 frases de PubMed en las notas y las interacciones nuevas, todas cotejadas literalmente contra el resumen con la normalización de `scripts/cotejo.ts` (19 de 19). 10 de esos artículos no están en la bibliografía común.
- **Lo que hay que programar** (IC8b): que un reto lleve su **momento** de la sesión (hoy solo lo tiene el reto del profesor); que la partida por defecto de un reto en «Horas» sea la del tema (en este tema, la aguda); un nivel de reto para el ejercicio; las notas y las interacciones nuevas como datos; el test de los retos de este tema; y la traducción del NT-proBNP con interpolación logarítmica. **Requisito duro:** la hipertensión, la natremia y los casos 1–55 de este tema salen idénticos; ninguna instantánea se regenera.
- **Dos hallazgos de paso** (apartado 4.3): `entradasDelReto` pone la partida crónica si el reto no la dice, y en este tema la partida por defecto es la aguda; y la nota «Estás mirando otra escala» no habla del momento de la sesión.
- **10 preguntas para Edu** (P1–P10), con la opción que recomiendo. Las que más pesan son la P1 (el momento en el reto) y la P3 (el reto del abandono).

## Cómo lo he comprobado

- Todos los valores son del modelo completo (`insuficienciaCardiaca`, con tratamientos y ejercicio), con `simular` y las mismas escalas, partidas y momentos que usa la interfaz. Los avisos (tope de escala, «Combinación hipotética», potasio alto, sesión no indicada, «la presión no sube» e interacciones) con las funciones de `src/motor/avisos.ts`, y el perfil con `perfilHemodinamico` de `perfil.ts`. Los scripts están en el directorio temporal de la sesión; no entran en el repositorio.
- Las flechas, con los umbrales de siempre (= por debajo de 0,15; ↑/↓ hasta 0,5; ↑↑/↓↓ desde 0,5). En la tabla 2.2 va el margen de cada clave hasta el umbral más cercano.
- Las frases, con E-utilities de NCBI (`esearch` y `efetch`, `NODE_USE_ENV_PROXY=1`), cotejadas con `normalizarXml` y `esta` de `scripts/cotejo.ts`. `npm run cotejar -- insuficiencia-cardiaca` no las ve todavía porque no están en los datos: en la IC8b entran con las notas y las interacciones (`frases`) y el script las vuelve a cotejar.

## 1. Qué enseña el modo reto en la insuficiencia cardíaca y cómo encaja

### 1.1 Qué quiere enseñar

En la hipertensión el reto enseña a llegar a la causa por la analítica y los mecanismos; en la natremia, a leer el panel de la hiponatremia con el volumen. Aquí el reto entrena **la lectura de la insuficiencia cardíaca por capas**: qué falla (contracción o llenado: FEVI y rigidez), cuánto líquido sobra y por qué (presión de llenado, volumen, sodio urinario, renina), qué más lo empeora (riñón, sal, fibrilación) y cómo responde a lo que se le pone (tratamientos, sesión, entrenamiento). El **perfil hemodinámico** (congestión × perfusión) está siempre a la vista y entra en «Lo que lo delataba».

Cada reto apunta a uno de los errores frecuentes (IC-E1–E14 de `propuesta-modelo.md`, IC-E19–E25 de `propuesta-ic7.md`) o a una lección de la IC6:

| Error frecuente o lección | Retos |
| --- | --- |
| IC-E1 · Insuficiencia = corazón que no se contrae; IC-E2 · FEVI normal = corazón sano | 4, 11 |
| IC-E3 · Si sobra líquido, el riñón debería eliminarlo | 7 (frente al 6) |
| IC-E7 · NT-proBNP alto = insuficiencia cardíaca | 3, 5 |
| IC-E13 · Si hay congestión, se ha ganado líquido; IC-E14 · Bajo gasto = presión baja | 1, 11 |
| Taquimiocardiopatía (caso 10) | 2 |
| La sal o el abandono: dos desencadenantes, la orina los distingue (casos 11 y 38, J19) | 6 y 7 |
| Los pilares secan de más con el asa de antes (caso 17); potasio (J8) | 8, 9 |
| «Horas»: el asa y la nitroglicerina en la descompensación reciente (casos 27 y 28); la fibrilación que empieza (caso 35) | 10, 11 |
| IC-E22 · Lo importante es que no suba demasiado la presión | 12 |
| IC-E19, IC-E20, IC-E24 · La capacidad depende del músculo; la rehabilitación no descongestiona | 13 |

Y lo que solo tiene este tema: el **perfil** como parte de la lectura, la **escala «Minutos»** como enunciado (reto 1), las **dos partidas de «Horas»** (aguda en el 10, crónica en el 11) y la **sesión «Durante»** (reto 12).

### 1.2 Cómo encaja

El modo reto ya funciona en cualquier tema: el botón sale si `tema.retos` no está vacío, y desde la N8 un reto lleva `escala`, `partida`, `ejercicio` y `ocultas`, la respuesta distingue el extremo de la rueda (`claveRespuesta`) y las claves se calculan en la escala del reto. Este tema tiene hoy `retos: []`. Lo que falta (detalle en el apartado 4):

1. **El reto no sabe del momento de la sesión.** `Reto` no tiene `momento` (solo `profesor.momento`) y `entradasDelReto` pone «Antes» salvo en el reto de un profesor. El reto 12 necesita «Durante» (P1).
2. **La partida por defecto.** Un reto en «Horas» sin `partida` se abre con la crónica (`entradasDelReto`), y en este tema la partida por defecto es la aguda (J1). Los retos 10 y 11 la declaran; propongo que el test lo exija (P2).
3. **El abandono no es una causa.** Lo que delata el reto 7 es lo que falta (los pilares), no una rueda girada (P3).
4. **Tres causas.** El reto 11 tiene tres (la edad y la hipertensión, dichas en el enunciado, y la fibrilación, que hay que encontrar). Los tests de la natremia exigen dos en el nivel «dos» (P4).
5. **El nivel del ejercicio.** `Reto.nivel` tiene `'prueba'` (el día de la prueba de la natremia). La sesión y el entrenamiento son otra cosa (P5).

## 2. Los retos

### 2.1 Los trece retos

Mismo formato que los de la hipertensión y la natremia: enunciado, dos pistas, «Lo que lo delataba» y cuatro claves. Los textos son **provisionales** (los revisa Fable 5.2). Las reglas de la hipertensión y de la natremia: si el enunciado da 65 años o más, la edad va en la solución. Y una regla nueva para este tema: **si el enunciado dice que el paciente toma un tratamiento, está en la pestaña «Tratamientos»; si no lo dice, la pestaña está vacía** (en el reto 7 eso es la pista).

Los ids de las ruedas son los del tema (`src/temas/insuficiencia-cardiaca/index.ts`). `PILARES` = `{ arni: 1, betabloqueante: 1, espironolactona: 1, isglt2: 1 }`, como en `casos-tratamiento.ts`.

#### Una causa

**Reto 1 · El corazón que falla de golpe** — `causas: { danoMiocardio: 1 }` · **«Minutos»**
- **Enunciado:** Varón de 55 años, fumador. Hace media hora empezó con un dolor opresivo en el pecho; ahora le falta el aire, está pálido y suda. No ha ganado peso ni tiene edemas. La tensión, casi normal.
- **Pistas:** 1) Mira la FEVI y el gasto: ¿cuánta sangre saca el ventrículo? 2) Hay congestión, pero no ha ganado líquido. Mira el volumen extracelular: ¿de dónde sale la presión de llenado?
- **Lo que lo delataba:** FEVI y gasto muy bajos de golpe: el ventrículo ha perdido músculo (un infarto extenso). · Presión de llenado alta con el volumen extracelular normal: lo que el ventrículo no saca se queda dentro, y el simpático cierra las venas y pasa sangre al tórax. No hace falta ganar líquido para congestionarse. · La presión arterial media se sostiene porque el simpático cierra las arterias: el gasto bajo no baja la presión hasta tarde. Perfil húmedo y frío.
- **Claves:** fevi ↓↓, presionLlenado ↑, vec =, pam =.
- **Por qué en «Minutos»:** en «Días» el volumen ya sube (0,38): la retención llega después. Es la lección de IC-E13 y IC-E14.

**Reto 2 · El corazón que se cansa de correr** — `causas: { fibrilacionAuricular: 1 }` · estado estable
- **Enunciado:** Mujer de 52 años. Desde hace unos meses nota palpitaciones y se cansa al subir escaleras. No ha tenido un infarto ni es hipertensa. En la ecografía el ventrículo se contrae algo peor que en la de hace dos años.
- **Pistas:** 1) Mira la frecuencia cardíaca. 2) La contractilidad ha bajado sin un infarto. ¿Qué la ha debilitado?
- **Lo que lo delataba:** Frecuencia muy alta y mantenida: una fibrilación auricular rápida sin controlar. · Contractilidad y FEVI bajas sin daño del músculo: una frecuencia rápida durante semanas debilita el ventrículo (taquimiocardiopatía). · Presión de llenado alta. · Se recupera al controlar la frecuencia o el ritmo: con el betabloqueante (caso 34) la FEVI pasa de «↓» a «=».
- **Claves:** fc ↑↑, fevi ↓, contractilidad ↓, presionLlenado ↑.
- **Comparación:** la misma fibrilación en «Minutos» no baja la FEVI (caso 8: el corazón sano la tolera); lo que la baja es el tiempo.

**Reto 3 · El NT-proBNP que engaña** — `causas: { caidaFiltracion: 1 }` · estado estable
- **Enunciado:** Varón de 58 años con diabetes desde hace veinte años. Se cansa, y en el centro de salud le han pedido un NT-proBNP, que está alto. Sospechan una insuficiencia cardíaca. No tiene edemas ni se ahoga al tumbarse.
- **Pistas:** 1) Mira la presión de llenado y la FEVI: ¿hay congestión?, ¿se contrae mal? 2) ¿Por dónde se elimina el NT-proBNP?
- **Lo que lo delataba:** Presión de llenado y FEVI normales: el corazón ni está congestionado ni se contrae mal; perfil seco y caliente. · Creatinina muy alta y potasio alto: el riñón filtra poco. · El NT-proBNP se elimina por el riñón: con la filtración baja sube aunque el corazón esté bien. Antes de leerlo, mira la creatinina.
- **Claves:** ntprobnp ↑, creatinina ↑↑, presionLlenado =, fevi =.

**Reservas de una causa:** R1 (daño 1 en «Días») y R2 (estenosis aórtica), en el apartado 2.3.

#### Dos causas

**Reto 4 · Se contrae bien y se ahoga** — `causas: { edad: 1, hipertensionCronica: 0.6 }` · estado estable
- **Enunciado:** Mujer de 79 años. Se ahoga al caminar y se le hinchan los tobillos por la tarde. En la ecografía, «el corazón se contrae bien». En la consulta le encuentran la tensión alta.
- **Pistas:** 1) La FEVI es normal. ¿Quiere decir que el corazón está bien? Mira la presión de llenado. 2) Mira la rigidez del ventrículo y la presión arterial: ¿qué lo ha vuelto rígido?
- **Lo que lo delataba:** FEVI normal con la presión de llenado alta: el ventrículo se contrae bien pero se llena mal. Es la insuficiencia con FE conservada. · Rigidez muy alta: la presión alta mantenida engruesa la pared, y la edad añade rigidez. · Capacidad muy baja. · La mayoría de los mayores con insuficiencia cardíaca tienen la FE conservada.
- **Claves:** fevi =, rigidezVentricular ↑↑, pam ↑, capacidad ↓↓.
- **Comparación:** con la edad sola, rigidez «↑» (0,16) y presión de llenado «=» (0,12): la edad sola no da insuficiencia (caso 15). Con la hipertensión sola (0,6), presión de llenado 0,46: las dos juntas, 0,54.

**Reto 5 · El corazón y el riñón** — `causas: { danoMiocardio: 0.4, caidaFiltracion: 1 }` · estado estable
- **Enunciado:** Varón de 61 años. Tuvo un infarto hace cuatro años. Viene a revisión: se cansa más y tiene los tobillos algo hinchados. En la analítica hay varias cosas alteradas.
- **Pistas:** 1) Mira la FEVI: ¿le dejó secuelas el infarto? 2) Mira la creatinina y el potasio: ¿es solo el corazón?
- **Lo que lo delataba:** FEVI baja: el infarto dejó un ventrículo débil. · Creatinina muy alta y potasio alto: además, el riñón filtra poco. Con el corazón solo (caso 4) estarían normales. · NT-proBNP muy alto: lo suben el corazón y el riñón (con el riñón solo, reto 3, solo «↑»). · El riñón enfermo retiene más sodio y agua, y la congestión de las venas lo daña a su vez.
- **Claves:** creatinina ↑↑, potasio ↑, ntprobnp ↑↑, fevi ↓.

**Reto 6 · Vuelve de las fiestas** — `causas: { danoMiocardio: 0.4, sal: 0.8 }` · estado estable
- **Enunciado:** Varón de 57 años con insuficiencia cardíaca con FE reducida, estable desde hace un año. Vuelve de las fiestas del pueblo con tres kilos más, se ahoga al tumbarse y tiene los tobillos hinchados.
- **Pistas:** 1) Mira el sodio de la orina: ¿retiene el riñón o elimina? 2) Mira la renina: ¿cree el riñón que falta volumen?
- **Lo que lo delataba:** Presión de llenado muy alta: congestión. · Sodio urinario muy alto y renina baja: el riñón no retiene, elimina sal, pero no toda la que entra. Sobra sal de fuera: comidas saladas. · Con el corazón enfermo, la sal de más solo se elimina cuando se ha acumulado mucho volumen. · Si hubiera dejado el tratamiento (reto 7), el sodio urinario estaría bajo y la renina alta.
- **Claves:** sodioU ↑↑, renina ↓, presionLlenado ↑↑, fevi ↓.
- **Por qué sal 0,8:** con la sal a tope (caso 11) el sodio llega al tope de escala; con 0,7 el sodio urinario se queda en el umbral (0,50).

#### Con un tratamiento (o sin el que debería tener)

**Reto 7 · Dice que come sin sal** — `causas: { danoMiocardio: 0.6 }` · **«Días»** · sin tratamientos
- **Enunciado:** Mujer de 60 años con insuficiencia cardíaca con FE reducida, estable desde hace dos años. Lleva unos días con ahogo y edemas. Dice que come sin sal. Mira la pestaña «Tratamientos».
- **Pistas:** 1) Mira el sodio de la orina y la renina, y compáralos con los del reto 6. 2) ¿Qué toma? Mira la pestaña «Tratamientos».
- **Lo que lo delataba:** Sodio urinario bajo y renina alta: el riñón retiene. No sobra sal de fuera: el riñón la guarda porque «cree» que falta volumen. · La pestaña «Tratamientos» está vacía: ha dejado los pilares. Con ellos (caso 16) el sodio no se acumula y la presión de llenado queda en «↑» bajo. · Dejar el tratamiento es una causa frecuente de ingreso, como la sal, pero la orina las distingue.
- **Claves:** sodioU ↓, renina ↑, presionLlenado ↑, fevi ↓.
- **Respuesta:** el daño del miocardio. Quien marque también «sal alta» recibe «A medias». Ver P3.
- **Por qué en «Días»:** en estado estable es el caso 38, con el sodio en el tope (declarado en el caso). En «Días», la descompensación de unos días, sin topes.

**Reto 8 · Mareado y sin edemas** — `causas: { danoMiocardio: 0.6 }, farmacos: { ...PILARES, diureticoAsa: 0.5 }` · estado estable
- **Enunciado:** Varón de 62 años con FE reducida. Hace tres meses ingresó con edemas y le pusieron furosemida. Desde entonces le han añadido los cuatro pilares (míralos en «Tratamientos»). Ahora se marea al levantarse y está cansado. Ya no tiene edemas.
- **Pistas:** 1) Mira el perfil: ¿húmedo o seco?, ¿frío o caliente? 2) ¿Sigue haciendo falta la dosis de diurético del ingreso?
- **Lo que lo delataba:** Perfil seco y frío: sin congestión (presión de llenado normal) y con el gasto bajo. · Volumen bajo y renina alta: le sobra diurético. · Con los pilares el riñón ya no retiene para compensar: el diurético que hacía falta antes ahora seca de más. Al entrar los pilares, se baja el diurético (sin el asa, caso 16, el gasto está mejor: −0,21 frente a −0,33).
- **Claves:** presionLlenado =, gc ↓, vec ↓, renina ↑.

**Reto 9 · La llamada del laboratorio** — `causas: { danoMiocardio: 0.4, caidaFiltracion: 1 }, farmacos: { ieca: 1, espironolactona: 1 }` · estado estable · aviso de potasio alto
- **Enunciado:** Mujer de 63 años con FE reducida, tratada con un IECA y un antagonista de mineralocorticoides (pestaña «Tratamientos»). Del laboratorio la llaman por un valor de la analítica de control.
- **Pistas:** 1) Mira el potasio. ¿Qué lo sube? 2) Mira la creatinina: ¿filtra bien el riñón?
- **Lo que lo delataba:** Potasio muy alto: lo retienen el antagonista y, más aún, un riñón que filtra poco. · Creatinina muy alta: además de la FE reducida, tiene una enfermedad renal. · NT-proBNP muy alto, por el corazón y por el riñón. · Con el mismo tratamiento y el riñón sano, el potasio se queda en «↑» (0,29). Aparece el aviso «Potasio muy alto».
- **Claves:** potasio ↑↑, creatinina ↑↑, ntprobnp ↑↑, fevi ↓.

**Reto 10 · En urgencias** — `causas: { danoMiocardio: 1 }, farmacos: { asaIntravenosa: 1, nitroglicerina: 1 }` · **«Horas», partida aguda**
- **Enunciado:** Varón de 59 años. Lleva una semana con más ahogo y esta noche no podía estar tumbado. En urgencias le ponen furosemida y nitroglicerina por la vena (pestaña «Tratamientos»). A las pocas horas respira mejor.
- **Pistas:** 1) Compara la presión de llenado con la de la partida, el paciente al llegar. 2) Mira la FEVI y el gasto: ¿ha cambiado el corazón?
- **Lo que lo delataba:** Al llegar: FEVI muy baja, presión de llenado muy alta y sodio urinario bajo: un corazón muy dañado que retiene desde hace días. · En horas la presión de llenado baja de «↑↑» a «↑»: la furosemida saca sodio (sodio urinario muy alto) y potasio, y la nitroglicerina abre las venas y vacía el ventrículo. · La FEVI y el gasto, igual: el corazón es el mismo y sigue húmedo y frío, menos.
- **Claves:** sodioU ↑↑, potasio ↓, presionLlenado ↑, fevi ↓↓.
- **Por qué la partida aguda:** es la del tema (J1) y la de los casos 27 y 28. Desde la crónica (el tope, caso 40) el diurético no se ve.

#### Tres causas, en «Horas»

**Reto 11 · Se ahoga esta mañana** — `causas: { edad: 1, hipertensionCronica: 0.6, fibrilacionAuricular: 1 }` · **«Horas», partida crónica**
- **Enunciado:** Mujer de 78 años, hipertensa, con insuficiencia cardíaca con FE conservada, estable hasta ayer. Esta mañana ha empezado a ahogarse. No ha comido salado ni ha dejado las pastillas, y no ha ganado peso.
- **Pistas:** 1) Mira la frecuencia. 2) La presión de llenado sube y la precarga baja: ¿por qué un ventrículo rígido se llena peor de repente?
- **Lo que lo delataba:** Frecuencia muy alta: una fibrilación auricular rápida que empieza. · El ventrículo rígido necesita la contracción de la aurícula y una diástole larga: la fibrilación le quita las dos. Se llena menos (precarga baja) y con más presión (de 0,54 a 0,74). · Sin ganar líquido: la congestión no siempre es volumen. · La FEVI sigue normal. El corazón sano tolera la misma fibrilación (caso 8).
- **Claves:** fc ↑↑, presionLlenado ↑↑, precarga ↓, fevi =.
- **Respuesta:** edad, hipertensión y fibrilación; las dos primeras las da el enunciado. Ver P4.
- **Por qué la partida crónica:** en la aguda la rigidez es de estado estable y está apagada (0,00): la fibrilación caería sobre un ventrículo que no es rígido. Es la del caso 35.

#### Ejercicio

**Reto 12 · Se agota en la bici** — `causas: { danoMiocardio: 1 }, farmacos: { diureticoAsa: 1, tiazida: 1 }, ejercicio: { sesionAerobica: 0.5 }` · estado estable, **«Durante»** · aviso «La presión no sube con el esfuerzo»
- **Enunciado:** Varón de 56 años con FE muy reducida. No tolera los pilares por la tensión baja y toma dos diuréticos (pestaña «Tratamientos»). En su primera sesión de rehabilitación, en la bici a intensidad moderada (pestaña «Ejercicio»), se agota enseguida.
- **Pistas:** 1) Compara «Antes» y «Durante»: ¿cuánto sube la sistólica?, ¿y el gasto? 2) Mira el simpático y la frecuencia.
- **Lo que lo delataba:** La sistólica apenas sube con el esfuerzo (de −0,30 a −0,24) y el gasto sigue bajo: el corazón no responde. En el corazón compensado (caso 42) la sistólica sube mucho más (de −0,07 a 0,35). · El simpático y la frecuencia se disparan para intentarlo. · Es un signo de alarma: aparece el aviso «La presión no sube con el esfuerzo». Si la sistólica bajara por debajo de la de reposo, habría que parar. · El potasio está bajo por los dos diuréticos.
- **Claves:** pas ↓, gc ↓, simpatico ↑↑, fc ↑↑.
- **Por qué con asa y tiazida:** con el daño a tope sin diuréticos el reposo llega al tope y salta «Sesión no indicada» (caso 45); con los pilares y el asa la sistólica sube 0,16 y no hay aviso. Con los dos diuréticos el reposo equilibra, sin topes, y es el único aviso.

**Reto 13 · Camina más, pero la FEVI es la misma** — `causas: { danoMiocardio: 0.4 }, ejercicio: { entrenoAerobico: 1 }` · estado estable
- **Enunciado:** Mujer de 54 años con FE reducida leve. Ha hecho un programa de rehabilitación cardíaca de tres meses (pestaña «Ejercicio»). Camina más que antes sin cansarse, pero en la ecografía la FEVI no ha cambiado.
- **Pistas:** 1) Si la FEVI no ha cambiado, ¿qué ha mejorado? Mira el músculo y la capacidad. 2) Mira la frecuencia en reposo.
- **Lo que lo delataba:** Músculo muy alto y capacidad alta: ha mejorado el músculo, que saca más oxígeno de la sangre. · FEVI igual (−0,37 frente a −0,38 sin entrenar): el corazón no ha cambiado. · Frecuencia en reposo más baja. · La presión de llenado sigue igual: la rehabilitación no descongestiona.
- **Claves:** musculo ↑↑, capacidad ↑, fc ↓, fevi ↓.

### 2.2 Comprobación con el motor

Valores del modelo completo (`insuficienciaCardiaca`). «Margen» es la distancia al umbral más cercano (0,15 o 0,5). En «Horas» y en la sesión, entre corchetes, el valor de la partida o del reposo.

| Reto | Claves (valor · margen) | Perfil (presión de llenado, gasto) | Topes | Avisos |
| --- | --- | --- | --- | --- |
| 1 («Minutos») | fevi ↓↓ −0,61 (0,11) · presionLlenado ↑ 0,34 (0,16) · vec = 0,00 (0,15) · pam = 0,10 (0,05) | Húmedo y frío (0,34, −0,53) | — | — |
| 2 | fc ↑↑ 0,78 (0,28) · fevi ↓ −0,26 (0,11) · contractilidad ↓ −0,26 (0,11) · presionLlenado ↑ 0,31 (0,16) | Húmedo y caliente (0,31, −0,09) | — | — |
| 3 | ntprobnp ↑ 0,28 (0,13) · creatinina ↑↑ 0,55 (0,05) · presionLlenado = 0,00 (0,15) · fevi = −0,01 (0,14) | Seco y caliente (0,00, 0,06) | — | — |
| 4 | fevi = −0,01 (0,14) · rigidezVentricular ↑↑ 0,68 (0,18) · pam ↑ 0,42 (0,08) · capacidad ↓↓ −0,61 (0,11) | Húmedo y frío (0,54, −0,19) | — | — |
| 5 | creatinina ↑↑ 0,59 (0,09) · potasio ↑ 0,40 (0,10) · ntprobnp ↑↑ 0,65 (0,15) · fevi ↓ −0,39 (0,11) | Húmedo y caliente (0,54, −0,05) | — | — |
| 6 | sodioU ↑↑ 0,56 (0,06) · renina ↓ −0,26 (0,11) · presionLlenado ↑↑ 0,71 (0,21) · fevi ↓ −0,40 (0,10) | Húmedo y caliente (0,71, 0,04) | — | — |
| 7 («Días») | sodioU ↓ −0,40 (0,10) · renina ↑ 0,30 (0,15) · presionLlenado ↑ 0,41 (0,09) · fevi ↓ −0,45 (0,05) | Húmedo y frío (0,41, −0,22) | — | — |
| 8 | presionLlenado = 0,02 (0,13) · gc ↓ −0,33 (0,17) · vec ↓ −0,24 (0,09) · renina ↑ 0,27 (0,12) | Seco y frío (0,02, −0,33) | — | — |
| 9 | potasio ↑↑ 0,62 (0,12) · creatinina ↑↑ 0,59 (0,09) · ntprobnp ↑↑ 0,60 (0,10) · fevi ↓ −0,37 (0,13) | Húmedo y caliente (0,42, −0,08) | — | **potasio alto** |
| 10 («Horas», aguda) | sodioU ↑↑ 0,83 (0,33) [−0,47] · potasio ↓ −0,37 (0,13) [−0,09] · presionLlenado ↑ 0,19 (**0,04**) [0,61] · fevi ↓↓ −0,60 (0,10) [−0,61] | Húmedo y frío (0,19, −0,53) | — | — |
| 11 («Horas», crónica) | fc ↑↑ 0,81 (0,31) [0,06] · presionLlenado ↑↑ 0,74 (0,24) [0,54] · precarga ↓ −0,27 (0,12) [−0,12] · fevi = 0,03 (0,12) [−0,01] | Húmedo y frío (0,74, −0,30) | — | — |
| 12 («Durante») | pas ↓ −0,24 (0,09) [−0,30] · gc ↓ −0,31 (0,16) [−0,63] · simpatico ↑↑ 0,81 (0,31) [0,54] · fc ↑↑ 0,70 (0,20) [0,27] | Húmedo y frío (0,68, −0,31) | — (reposo tampoco) | **la presión no sube** |
| 13 | musculo ↑↑ 0,58 (0,08) · capacidad ↑ 0,23 (0,08) · fc ↓ −0,24 (0,09) · fevi ↓ −0,37 (0,13) | Húmedo y caliente (0,41, −0,08) | — | — |

Ningún reto es una «Combinación hipotética» (el 11 tiene tres causas, pero ninguna es poco frecuente). Ninguno activa una interacción. «Sesión no indicada» no sale en ninguno.

**Comparaciones que usan los textos:** daño 1 en «Días», volumen 0,38 (reto 1); fibrilación en «Minutos», FEVI 0,04, y con betabloqueante en estado estable, −0,12 (reto 2); edad sola, rigidez 0,16 y presión de llenado 0,12; hipertensión 0,6 sola, 0,46 (reto 4); riñón solo, NT-proBNP 0,28 y FEVI −0,01; daño 0,4 solo, creatinina 0,00 y potasio 0,00 (retos 3 y 5); daño 0,4 solo, sodio urinario −0,03 y renina 0,03 (reto 6); caso 16, presión de llenado 0,18 y gasto −0,21 (retos 7 y 8); daño 0,4 con IECA y antagonista sin el riñón, potasio 0,29 (reto 9); mismas horas sin tratar, presión de llenado 0,68; solo con el asa, 0,55 (reto 10); fibrilación sola en «Minutos», presión de llenado 0,31 (reto 11); caso 42, sistólica de −0,07 a 0,35 (reto 12); daño 0,4 sin entrenar, músculo −0,15, capacidad −0,21, frecuencia 0,05, FEVI −0,38 (reto 13).

### 2.3 Reservas

| Reto | Ruedas | Claves (valor) | Para qué |
| --- | --- | --- | --- |
| R1 · La descompensación | `danoMiocardio: 1` · «Días» | fevi ↓↓ −0,61 · presionLlenado ↑↑ 0,61 · renina ↑↑ 0,63 · ntprobnp ↑↑ 0,64 (márgenes 0,11–0,14) | El caso 2: el clásico. Lo dejo fuera porque el reto 1 (la misma rueda) y el 7 (en «Días») ya lo cubren |
| R2 · Estenosis aórtica | `estenosisAortica: 1` · estable | poscarga ↑↑ 0,90 · pam = −0,04 · presionLlenado ↑↑ 0,60 · fevi ↓ −0,23 (márgenes 0,08–0,40) | IC-E10 (hipertensión y estenosis no hacen lo mismo): pareja del reto 4. Si entra, la persona tiene que tener menos de 65 años (válvula bicúspide) |
| R3 · La disnea al subir la cuesta | `edad: 1, hipertensionCronica: 0.6`, `sesionAerobica: 0.5` · «Durante» | presionLlenado ↑↑ 0,83 [0,54] · fevi ↑ 0,26 · pas ↑↑ 0,64 · fc ↑↑ 0,60 (márgenes 0,10–0,33) | IC-E11: la FE conservada en el esfuerzo. Perfil húmedo y caliente durante la sesión |
| R4 · El hipertenso de 50 años | `hipertensionCronica: 1` · estable | fevi = −0,01 · rigidezVentricular ↑↑ 0,80 · presionLlenado ↑↑ 0,63 · rvp ↑↑ 0,85 (márgenes 0,13–0,35) | La FE conservada sin la edad, si Edu prefiere el reto 4 con una causa |

## 3. Notas de interacción e interacciones de los tratamientos

### 3.1 Cómo funcionan

Como en la natremia: datos del tema (`avisos.notas`, con `nivel: 'nota'`), que saltan cuando las causas están activas (desde 0,15) y se muestran en «Qué mirar» con el icono «i». Cada una lleva sus fuentes como `frases: { pmid, frase }[]`, que `npm run cotejar` vigila. Máximo 260 caracteres. `notasActivas` mira las causas (`main.ts`), y aquí todas las notas son entre causas: no hace falta cambiarlo.

### 3.2 Las nueve notas entre causas

Valores del modelo en estado estable salvo que se diga otra cosa: la combinación y, entre paréntesis, cada causa sola. Textos provisionales.

| # | Nota (título y texto) | Salta con | Qué muestra el modelo | ¿Lo reproduce? | Fuentes (frase cotejada) |
| --- | --- | --- | --- | --- | --- |
| 1 | **La sal descompensa.** Con el corazón enfermo, la sal de más solo sale cuando ya se ha acumulado mucho volumen. Comer salado es, con dejar el tratamiento, un desencadenante frecuente de ingreso. | Daño del miocardio + sal alta | «Días», daño 0,4 y sal 1: presión de llenado 0,41 (daño solo 0,23) y sodio urinario 0,28 (−0,18). En estado estable el sodio llega al tope (caso 11) | Sí | 19781426: «Medication and dietary nonadherence are precipitating factors for heart failure (HF) hospitalization» |
| 2 | **Menos sal no es gratis.** Con el corazón enfermo, comer muy poca sal quita congestión, pero baja algo el gasto y sube la renina. En un ensayo con pacientes estables, comer menos sal no redujo los ingresos ni las muertes. | Daño del miocardio + sal baja | Daño 0,4 y sal −1: presión de llenado 0,19 (0,47), gasto −0,20 (−0,08), renina 0,34 (0,03) | Sí; el resultado del ensayo lo cuenta la nota | 35381194: «In ambulatory patients with heart failure, a dietary intervention to reduce sodium intake did not reduce clinical events.» |
| 3 | **El corazón y el riñón.** El riñón enfermo retiene sodio y agua, y la congestión de las venas lo daña más. El NT-proBNP sube por los dos: con la creatinina alta, no se lee igual. | Daño del miocardio + enfermedad renal | Caso 12: NT-proBNP 0,65 (0,47; 0,28), creatinina 0,59 (0,00; 0,55), potasio 0,40 (0,00; 0,37) | Sí | 19215833: «Venous congestion is the most important hemodynamic factor driving WRF in decompensated patients with advanced heart failure.» · 15689309: «In renal insufficiency, the interpretation of the increase in these two peptide concentrations may be difficult, particularly with the NT-proBNP which is mainly excreted by the kidneys.» |
| 4 | **La edad y la hipertensión.** Cada una vuelve algo rígido el ventrículo; juntas, lo bastante para que se llene con presión alta aunque se contraiga bien. Es la FE conservada, la más frecuente en los mayores. | Edad + hipertensión mantenida | Caso 6: presión de llenado 0,54 (edad 0,12; hipertensión 0,6, 0,46); rigidez 0,68 (0,16; 0,58); FEVI −0,01 | Sí | 28602367: «Most elderly patients, particularly women, who have heart failure, have a preserved ejection fraction.» |
| 5 | **La fibrilación en el ventrículo rígido.** El ventrículo rígido necesita la contracción de la aurícula y una diástole larga. La fibrilación rápida le quita las dos: sube mucho la presión de llenado y baja el gasto. | Fibrilación + hipertensión mantenida | Fibrilación 1 e hipertensión 0,6: presión de llenado 0,75 (0,31; 0,46), gasto −0,23 (−0,09; −0,18). Con la edad, caso 9 | Sí | 41282304: «Rapid atrial fibrillation (rapid AF) often induces or exacerbates acute heart failure (HF).» · 12771006: «Individuals with AF or CHF who subsequently develop the other condition have a poor prognosis.» |
| 6 | **La fibrilación en el corazón débil.** En la FE reducida la fibrilación quita el gasto que le quedaba. En el simulador, cada una por separado equilibra; juntas, el sodio no deja de subir. | Fibrilación + daño del miocardio | «Minutos», daño 0,4: gasto −0,26 (−0,18; −0,12). Estado estable: sodio en el tope (solos, 0,14 y 0,13) | Sí | 12771006 (la de la nota 5) |
| 7 | **Dos cargas a la vez.** La estenosis aórtica y la hipertensión obligan al ventrículo a empujar contra dos obstáculos seguidos. Engruesa más y se llena con más presión. La tensión alta no quiere decir que la estenosis sea leve. | Estenosis aórtica + hipertensión mantenida | Estenosis 1 e hipertensión 0,6: presión de llenado 0,77 (0,60; 0,46), rigidez 0,85 (0,54; 0,58), presión arterial media 0,41 (−0,04; 0,42) | Sí | 29658439: «These diseases represent two distinct forms of left ventricular systolic overload and in combination may be associated with disadvantageous left ventricular remodeling, increased mortality and heart failure.» |
| 8 | **La fibrilación en la estenosis aórtica.** El ventrículo engrosado de la estenosis depende de la aurícula para llenarse. La fibrilación sube la presión de llenado y baja el gasto, y empeora el pronóstico. | Estenosis aórtica + fibrilación | «Horas», crónica: presión de llenado 0,60 → 0,74, gasto −0,10 → −0,21. Estado estable: sodio en el tope | Sí | 32276775: «Patients with severe AS and concomitant AF have a distinct and significantly worse hemodynamic profile compared to patients with SR associated with worse clinical outcome.» |
| 9 | **Dos motivos para un NT-proBNP alto.** El NT-proBNP sube con la edad y con la enfermedad renal aunque el corazón esté bien. Con las dos, puede pasar de los cortes sin congestión. | Edad + enfermedad renal | NT-proBNP 0,39 (0,14; 0,28), presión de llenado 0,13, FEVI 0,00 | Sí | 12225726: «With both assays, BNP increased significantly with age and was significantly higher in women than men, leading to age-, gender-, and assay-specific reference ranges.» · 41143903: «More than 50% of healthy subjects aged 70 years and older have NT-proBNP values above the decision-making cut-off at 125 pg/mL, potentially causing unnecessary further diagnostics and referrals.» · 15689309 (la de la nota 3) |

### 3.3 Interacciones de los tratamientos

Las de este tema son avisos de interfaz en `avisos.interacciones` (no miran valores del modelo), con `frases` cotejadas. Las dos de la IC6 (J21) se quedan como están.

| # | Aviso | Nivel | Salta con | Qué muestra el modelo | Fuentes |
| --- | --- | --- | --- | --- | --- |
| I1 (existe) | **IECA con ARNI.** No se dan juntos: los dos suben la bradicinina y el riesgo de angioedema. | contraindicado | IECA + ARNI | — (de interfaz) | 30283782 (ya en el tema) |
| I2 (existe) | **ARA-II con ARNI.** El ARNI ya lleva un ARA-II: juntos doblan el bloqueo. | contraindicado | ARA-II + ARNI | — | 25176015 (ya en el tema) |
| I3 | **IECA con ARA-II.** Juntos no mejoran la supervivencia y dan más efectos adversos (tensión baja, riñón, potasio). Con un antagonista de mineralocorticoides, menos aún. En el simulador no suman: los dos frenan el mismo eje. | precaución (P8) | IECA + ARA-II | Daño 0,6: potasio 0,14 con el IECA y 0,14 con los dos; presión de llenado 0,79 → 0,69. El modelo no lo muestra: un eje, una fracción (J6). La nota lo dice | 14610160: «Combining valsartan with captopril increased the rate of adverse events without improving survival.» · 16493245: «Renal failure and hyperkalemia are the most important complications of suppression of the renin-angiotensin-aldosterone system (RAAS), and an increase in hospital admissions and death from hyperkalemia after publication of the RALES trial illustrates the danger of "casual" use of neurohormonal blockers.» |
| I4 | **Asa y tiazida.** Juntas sacan más líquido cuando el asa sola no basta, pero bajan el potasio y pueden empeorar el riñón. Hay que vigilar la analítica. | precaución | Asa (oral o intravenosa) + tiazida | Daño 1: potasio 0,06 → −0,36, natremia −0,21 → −0,26; la presión de llenado sale del tope (0,90 → 0,55). La creatinina baja algo (0,48 → 0,42): el modelo no muestra el daño renal | 36423214: «The addition of HCTZ to loop diuretic therapy improved diuretic response in patients with AHF.» · 36423214: «Patients assigned to HCTZ more frequently presented impaired renal function» · 40590131: «In patients treated with furosemide and HCTZ, it is advisable to add potassium supplements or a mineralocorticoid receptor antagonist.» |
| I5 | **Nitroglicerina en la estenosis aórtica.** El ventrículo de la estenosis depende de su llenado: si la nitroglicerina vacía las venas, el gasto y la tensión pueden caer. Se usa con mucha precaución. | precaución | Nitroglicerina + estenosis aórtica (solo en «Horas», donde está la nitroglicerina) | «Horas», crónica: gasto −0,10 → −0,31, sistólica −0,09 → −0,24; presión de llenado 0,60 → 0,57 | 12724481: «Vasodilators are considered to be contraindicated in patients with severe aortic stenosis because of concern that they may precipitate life-threatening hypotension.» · 12724481: «However, vasodilators such as nitroprusside may improve myocardial performance if peripheral vasoconstriction is contributing to afterload.» |
| I6 | **El betabloqueante, en plena descompensación.** Recién empezado resta fuerza al corazón en horas. Los pilares se empiezan con el paciente estable y el betabloqueante, a dosis baja. | precaución | Betabloqueante + daño del miocardio, solo en «Horas» (`escalas: ['horas']`) | Caso 25: gasto −0,49 (mismas horas sin tratar) → −0,61 | 41282304: «Nevertheless, HF guidelines clearly state that β-blockers should be used with caution during the acute decompensation phase to avoid the negative inotropic effect that may exacerbate the condition.» |

**El potasio con los tres que lo retienen** (IECA, ARA-II o ARNI con el antagonista y el riñón enfermo) no lleva interacción: ya lo dice el aviso de potasio alto (J8), que mira el valor.

**Las interacciones, durante un reto:** como en la natremia (P4 de la N8), no salen hasta corregir.

### 3.4 Parejas que se quedan fuera

| Pareja | Motivo |
| --- | --- |
| Nitroglicerina en la FE conservada | El modelo baja el gasto (−0,19 → −0,40, «Horas» crónica) y lo enseñaría bien, pero no he encontrado una frase en un resumen que lo diga para la FE conservada. Si aparece en la IC8b, puede entrar como I7 |
| Fibrilación + enfermedad renal | Las dos suben el NT-proBNP (0,65), pero la fibrilación sube también la presión de llenado (0,33): mezcla dos lecciones. La nota 9 ya lo cuenta con la edad |
| Estenosis aórtica + daño del miocardio | Agua, sodio y presión de llenado en el tope: no enseña nada que se pueda leer |
| Edad + daño del miocardio, edad + sal, hipertensión + sal | Casi suman sin interacción (presión de llenado 0,55, 0,21 y 0,57) |

### 3.5 Lo que las notas cuentan y el modelo no (decide Edu)

No he cambiado nada del modelo. Tres límites, ya anotados en las notas o en los valores orientativos:

| Límite | Posible cambio | Efecto y riesgo |
| --- | --- | --- |
| IECA con ARA-II no suman (I3) | Ninguno: es J6 («un eje, una fracción»), y cuadra con que juntos no mejoren | La nota dice que el simulador no muestra los efectos adversos |
| Asa con tiazida: la creatinina no sube (I4) | Que la tiazida sume a la creatinina con el asa | Cambia los casos 20 y la instantánea de los casos 16–40: no en la IC8 |
| El entrenamiento sube la capacidad mucho más que los ensayos (valores orientativos, V7) | Bajar el peso del músculo sobre la capacidad (383–386) | Cambia los casos 48–54: para una revisión del ejercicio, no en la IC8 |

## 4. Qué cambia en el motor, los datos y la interfaz

### 4.1 Requisito duro

- `tests/instantanea.test.ts` (hipertensión), `tests/instantanea-natremia.test.ts` (casos 1–36), `tests/instantanea-insuficiencia-cardiaca.test.ts` (casos 1–15) y `tests/instantanea-insuficiencia-cardiaca-tratamientos.test.ts` (casos 16–40) pasan sin regenerar. Los casos 41–55 tienen sus tests, que no cambian. Ninguna relación, intensidad ni parámetro cambia: los retos, las notas y los valores solo leen el modelo.
- Los retos de la hipertensión y de la natremia, sus notas e interacciones y su interfaz quedan como están.

### 4.2 Motor y tipos (`src/motor/`)

| Qué | Cambio | Otros temas |
| --- | --- | --- |
| `Reto.momento` (`tipos.ts`) | Campo opcional (P1). `entradasDelReto` lo usa: `r.momento ?? r.profesor?.momento ?? 'antes'` | Sin el campo, «Antes»: igual |
| `entradasDelReto` y la partida | Con `escala: 'horas'` sin `partida`, la del tema (P2); o el test exige que el reto la declare | La natremia declara las suyas (10, 11) y los del día de la prueba usan la crónica: igual |
| `Reto.nivel` | Añadir `'ejercicio'` (P5) | Solo datos: la interfaz no lo usa |
| `ValorOrientativo.interpolacion` | `'log'` para el NT-proBNP (valores orientativos, V2) | Sin el campo, lineal |
| Bibliografía común | 10 artículos nuevos para las notas y las interacciones: 35381194, 12771006, 29658439, 32276775, 41143903, 14610160, 16493245, 36423214, 40590131, 12724481 (la 41143903, la 16493245, la 40590131 y la 12724481 también para los valores), con su cita y `comprobado: 'resumen'`. Más los de los valores orientativos | — |

### 4.3 Interfaz (`src/app/main.ts`)

- **`cargarReto`** ya pone momento, escala y partida de `entradasDelReto`: con `Reto.momento`, el reto 12 se abre en «Durante» sin más cambios.
- **Hallazgo 1 · la partida.** `entradasDelReto` devuelve `'cronica'` si el reto no la dice; en este tema la partida por defecto es la aguda (`PARTIDA_POR_DEFECTO`, J1). Un reto del tema en «Horas» sin `partida` se abriría con la crónica y las claves se calcularían con ella. Los dos retos en «Horas» de esta propuesta la declaran; propongo además que `entradasDelReto` reciba la partida por defecto del tema (P2).
- **Hallazgo 2 · el momento en la nota.** «Estás mirando otra escala: las claves son las de «…»» (línea 1682) no habla del momento: si en el reto 12 se pasa a «Antes», las claves dejan de verse y la nota no lo explica. Propongo «Estás mirando otro momento de la sesión: las claves son las de «Durante»».
- **Avisos durante el reto:** como hoy, ninguno hasta corregir; al corregir, el de potasio (reto 9), «la presión no sube» (reto 12), las notas y las interacciones.
- **Textos del modo reto:** ya salen de `textosTema.dondeMirar` («el perfil hemodinámico, los mecanismos y la analítica»).
- **Retos por enlace:** ya funcionan en el tema; con `Reto.momento` el reto del profesor no cambia (ya guarda su momento).
- **Ficha de estudio:** ya existe para el tema; en la IC8b, comprobar que lleva las notas, las interacciones nuevas y el reto corregido.

### 4.4 Datos del tema

- `src/temas/insuficiencia-cardiaca/retos.ts`, nuevo (los 13 retos), y `retos` en `tema.ts`.
- `avisos.notas` (9) y 4 interacciones nuevas en `src/temas/insuficiencia-cardiaca/index.ts`.
- `valores` en `tema.ts` (`valores.ts`, nuevo, con `docs/insuficiencia-cardiaca/valores-orientativos.md`).

### 4.5 Tests y documentos

- `tests/retos-insuficiencia-cardiaca.test.ts`, como el de la natremia: trece retos con su nivel; claves en la escala, la partida y el momento del reto; ningún valor vigilado en el tope (también el reposo o la partida); ninguna «Combinación hipotética»; regla de la edad; regla de los tratamientos (solo hay `farmacos` si el enunciado los nombra); avisos (potasio solo en el 9, «la presión no sube» solo en el 12, «sesión no indicada» en ninguno); el perfil de cada reto (tabla 2.2). Y lo que cuentan: el 6 y el 7 con el sodio urinario y la renina de signo contrario; el 3 frente al 5 (NT-proBNP «↑» frente a «↑↑»); el 10 baja la presión de llenado desde la partida y el 11 la sube; el 13 deja la FEVI como sin entrenar (±0,05) y sube la capacidad.
- `tests/notas.test.ts` para el tema: cada nota salta con su pareja y no con una causa sola; cabe en 260 caracteres; el modelo sigue mostrando lo que cuenta (tabla 3.2). Las interacciones, en el test de avisos.
- `npm run revision-retos -- insuficiencia-cardiaca` genera `docs/insuficiencia-cardiaca/retos.md`; `docs/insuficiencia-cardiaca/notas-interaccion.md`, como los de los otros temas; `npm run cotejar` y `npm run fuentes -- insuficiencia-cardiaca` con las frases nuevas.
- Capturas de la IC8b (móvil 412×915, escritorio 1366×768 y letra grande): un reto de cada tipo sin corregir y corregido (uno en «Minutos», uno en «Horas» aguda, el de la sesión), una nota, una interacción, los valores orientativos y la hipertensión y la natremia sin cambios.

## 5. Valores orientativos

En `docs/insuficiencia-cardiaca/valores-orientativos.md`, con su comprobación caso a caso de los 55 casos y sus preguntas V1–V10. Lo que tocan los retos:

- Los enunciados no dan cifras («NT-proBNP alto», «la tensión alta»), como en la natremia (V8). Con los valores aprobados, los retos 3 (NT-proBNP ≈ 270 pg/mL con la creatinina ≈ 1,6) y 9 (potasio ≈ 5,7) pueden llevar cifra.
- El reto 10 en «Horas»: el NT-proBNP del modelo baja en horas más que en la clínica (V5); «Lo que lo delataba» no lo usa.

## 6. Preguntas para Edu

| # | Pregunta | Opciones | Recomiendo |
| --- | --- | --- | --- |
| P1 | ¿Un reto puede llevar el momento de la sesión? | **A.** Sí: `Reto.momento` (reto 12, reserva R3). **B.** No: los retos de ejercicio solo con el entrenamiento (sin el 12) | **A.** Es un campo opcional que ya usa el reto del profesor; «la presión no sube» solo se ve «Durante» |
| P2 | ¿Qué partida tiene un reto en «Horas» que no la dice? | **A.** La del tema (aguda aquí, crónica en la natremia). **B.** Siempre la declara (lo vigila un test) | **A y B a la vez**: el reto la declara y, si no, la del tema, igual que la interfaz |
| P3 | ¿Cómo se responde el reto del abandono? | **A.** La causa es el daño; la pestaña «Tratamientos» vacía es la pista; marcar la sal da «A medias». **B.** Los pilares ocultos como `ocultas` y «Dejó el tratamiento» como respuesta. **C.** Sin reto del abandono | **A.** No toca el motor y la lección (la orina distingue la sal del abandono) sale igual con el reto 6 al lado. B pide ocultar fármacos, que hoy no se ocultan |
| P4 | ¿Un reto de tres causas, con dos dadas en el enunciado? | **A.** Sí, en el nivel «dos» («más de una»), con el test por tema. **B.** Solo la fibrilación como causa (sin la edad ni la hipertensión, el ventrículo no es rígido y la lección se pierde). **C.** Fuera | **A.** La lección es la fibrilación sobre un corazón que ya se conoce |
| P5 | ¿Nivel propio para el ejercicio? | **A.** `'ejercicio'`. **B.** Reutilizar `'prueba'` | **A.** «Prueba» es el día de la prueba de la natremia |
| P6 | ¿Los 13 retos o con cambios? | Quitar, cambiar o añadir de las reservas (R1–R4) | Los 13. Si sobra uno, quitaría el 2 y pondría R2 (la estenosis, pareja del 4) |
| P7 | ¿Las 9 notas? | Todas, algunas o ninguna | Todas: las frases están cotejadas y ninguna nota cuenta algo que el modelo contradiga |
| P8 | ¿Nivel de IECA con ARA-II? | **A.** Precaución. **B.** Contraindicado. **C.** Dos avisos: precaución con los dos, contraindicado con el antagonista | **A.** Las guías no lo prohíben del todo; la frase del VALIANT habla de más efectos adversos sin beneficio |
| P9 | ¿Entran I3–I6? | Todas, algunas o ninguna (I5 e I6 solo salen en «Horas») | Todas |
| P10 | ¿Se cambia el modelo por los límites del apartado 3.5? | **A.** No en la IC8: quedan anotados. **B.** Sí, en una fase aparte con su recalibración | **A.** Romperían la instantánea de los casos 16–40 o los tests del ejercicio |

## 7. Límites

- **«Lo que más se mueve» no es siempre lo que distingue:** vale también para los retos del profesor de este tema. El simpático, la renina y el NT-proBNP se mueven en casi todos los cuadros: la pista automática puede nombrarlos.
- **Los retos van por pares a propósito** (3 y 5; 6 y 7; 10 y 11). Si se juegan seguidos, el segundo es más fácil.
- **Reto 7:** «Días» es la descompensación reciente desde cero, no desde el corazón tratado del caso 16. El modelo no tiene «dejar» un tratamiento: el paciente sin pilares es el mismo que nunca los tomó.
- **Reto 10:** su presión de llenado tiene poco margen (0,04), el del caso 28; si una recalibración lo mueve, el test lo detecta.
- **Reto 12:** un paciente con la FE muy reducida que no toma los pilares es real (no los tolera), pero no es el habitual. Con los pilares el aviso no sale.
- **Reto 13:** la capacidad sube más que en los ensayos (valores orientativos, V7). Las claves son flechas y la lección (el músculo, no la FEVI) no depende de cuánto.
- **Las notas cuentan lo que el modelo muestra;** la 2 añade el resultado de un ensayo que el modelo no tiene, y la I3 y la I4 dicen dónde no llega.

## 8. Fuentes nuevas

Cotejadas el 27 nov 2026 contra el resumen de PubMed. Las de los valores orientativos, en su documento.

| PMID | Cita | Para |
| --- | --- | --- |
| 35381194 | Ezekowitz JA, Colin-Ramirez E, Ross H, et al. Reduction of dietary sodium to less than 100 mmol in heart failure (SODIUM-HF): an international, open-label, randomised, controlled trial. Lancet. 2022;399(10333):1391-1400. | Nota 2 |
| 12771006 | Wang TJ, Larson MG, Levy D, et al. Temporal relations of atrial fibrillation and congestive heart failure and their joint influence on mortality: the Framingham Heart Study. Circulation. 2003;107(23):2920-5. | Notas 5 y 6 |
| 29658439 | Rassa A, Zahr F. Hypertension and Aortic Stenosis: A Review. Curr Hypertens Rev. 2018;14(1):6-14. | Nota 7 |
| 32276775 | Weber L, Rickli H, Ammann P, et al. Hemodynamic profile of patients with severe aortic valve stenosis and atrial fibrillation versus sinus rhythm. Int J Cardiol. 2020;311:39-45. | Nota 8 |
| 41143903 | Heinrich MA, Stark KJ, Zimmermann ME, et al. NT-proBNP in the very old population: reference values and heart failure specificity from the AugUR-study. Clin Res Cardiol. 2026;115(9):1571-1582. | Nota 9, valores |
| 14610160 | Pfeffer MA, McMurray JJ, Velazquez EJ, et al. Valsartan, captopril, or both in myocardial infarction complicated by heart failure, left ventricular dysfunction, or both. N Engl J Med. 2003;349(20):1893-906. | I3 |
| 16493245 | Jorde UP. Suppression of the renin-angiotensin-aldosterone system in chronic heart failure: choice of agents and clinical impact. Cardiol Rev. 2006;14(2):81-7. | I3, valores |
| 36423214 | Trullàs JC, Morales-Rull JL, Casado J, et al. Combining loop with thiazide diuretics for decompensated heart failure: the CLOROTIC trial. Eur Heart J. 2023;44(5):411-421. | I4 |
| 40590131 | Conde-Martel A, Hernández-Meneses M, Morales-Rull JL, et al. Hypokalemia During Decongestion With Loop Diuretics and Hydrochlorothiazide, a Post Hoc Analysis of the CLOROTIC Trial. Circ Heart Fail. 2025;18(9):e012914. | I4, valores |
| 12724481 | Khot UN, Novaro GM, Popović ZB, et al. Nitroprusside in critically ill patients with left ventricular dysfunction and aortic stenosis. N Engl J Med. 2003;348(18):1756-63. | I5, valores |

Ya en la bibliografía común: 19781426, 19215833, 15689309, 28602367, 41282304, 12225726.

## 9. Plan

| Paso | Qué | Modelo y sesión |
| --- | --- | --- |
| IC8a | Este borrador y los valores orientativos | Opus 5.5 (hecho) |
| Revisión | Revisión de Fable 5.2 de los dos documentos (retos, notas, interacciones, valores y preguntas), **en una sesión aparte**; resultado en `docs/insuficiencia-cardiaca/revision-ic8-fable.md` | Fable 5.2 |
| Decisión | Edu responde P1–P10 y V1–V10 a la vista de la revisión | Edu |
| IC8b | Programación: tipos y motor (momento del reto, partida, interpolación logarítmica), retos, notas, interacciones, valores, tests, documentos generados, cotejo y capturas. Instantáneas sin regenerar | **Opus 5.5** (sesión nueva, con estos documentos y la revisión) |
| IC8c | Revisión de Fable 5.2 de los textos tal como quedan en la interfaz; aplicarla | Fable 5.2 y después Opus 5.5 (o Sonnet 5.5 para los retoques pequeños) |

Al terminar la IC8b: previsualización en `https://insuficiencia-cardiaca-radiostasis.edu-gamboa-rodriguez.workers.dev`.
