# Fase N8 de la natremia: uso docente (borrador)

27 nov 2026 · rama `n8-uso-docente` (sale de `n7-ejercicio`, con la N6 y la N7 completas) · **borrador para Edu y para la revisión de Fable 5.2**. Solo documentos: no se ha tocado código, modelo ni tests.

La N8 es la fila del plan de fases de `docs/natremia/propuesta-modelo.md`: «Retos, valores orientativos (mmol/L), notas de interacción, compartir por enlace · igual que la fase 6 de hipertensión». Este borrador propone los retos (apartados 1 y 2), las notas de interacción (apartado 3), qué cambia en el motor, los datos y la interfaz (apartado 4), remite a los valores orientativos (apartado 5) y deja las preguntas para Edu (apartado 6).

## Resumen

- **12 retos** de la natremia, con el formato de los de la hipertensión: 6 de una causa (uno en «Días»), 2 de dos causas, 3 con un tratamiento ya puesto (dos en «Horas», uno con el aviso de corrección rápida) y 1 del día de la prueba. Más 3 de reserva. Las 48 claves de los 12 retos y las 12 de las reservas son las que da el motor (comprobado con `npx tsx`, valores en la tabla 2.2): ninguna en el tope de escala y ningún reto es una «Combinación hipotética».
- **10 notas de interacción entre causas** y **5 interacciones de tratamientos** (como las de la fase 4 de la hipertensión). 26 frases de PubMed, todas cotejadas literalmente contra el resumen con el mismo criterio que `scripts/cotejar.ts` (26 de 26). 8 de esos artículos no están aún en la bibliografía común. Ninguna nota queda como supuesto; una (la 9) cuenta un límite del modelo.
- **Lo que hay que programar** (N8b): que un reto lleve su escala, su partida y su ejercicio (hoy el motor solo sabe de retos en estado estable); que la respuesta distinga los dos extremos de una rueda (SIADH y diabetes insípida central son la misma rueda); notas e interacciones con frase cotejada; y los tests y documentos por tema. **Requisito duro:** la hipertensión y los casos 1–48 de la natremia salen idénticos; las dos instantáneas no se regeneran.
- **Hallazgo de paso:** el reto de un profesor hecho en «Horas» con partida aguda se abre con la partida crónica (`cargarReto` no la pone). Las claves se calculan con la aguda. Se arregla en la N8b (apartado 4.3).
- **9 preguntas para Edu** (P1–P9), con la opción que recomiendo. La que más pesa es la P2: cómo se responde el reto del día de la prueba, donde lo oculto es la bebida, no una causa.

## Cómo lo he comprobado

- Todos los valores son del modelo completo (`natremia`, con tratamientos y ejercicio), con `simular` y las mismas escalas y partidas que usa la interfaz. Los avisos (tope de escala, «Combinación hipotética», corrección rápida e hiponatremia del ejercicio) con las funciones de `src/motor/avisos.ts`. Los scripts están en el directorio temporal de la sesión; no entran en el repositorio.
- Las flechas, con los umbrales de siempre (= por debajo de 0,15; ↑/↓ hasta 0,5; ↑↑/↓↓ desde 0,5). En la tabla 2.2 va el margen de cada clave hasta el umbral más cercano: el más estrecho es 0,04 (retos 2 y 6).
- Las frases, con E-utilities de NCBI (`efetch`, `NODE_USE_ENV_PROXY=1`) y la normalización de `scripts/cotejar.ts` (espacios, comillas, guiones y entidades; las mayúsculas cuentan). `npm run cotejar -- natremia` no las ve todavía porque no están en los datos: en la N8b entran en `frasesDeCasosYAvisos` (apartado 4.2) y el script las vuelve a cotejar.

## 1. Qué enseña el modo reto en la natremia y cómo encaja

### 1.1 Qué quiere enseñar

En la hipertensión, el reto enseña a leer la analítica y los mecanismos para llegar a la causa. En la natremia la natremia sola no basta: el mismo «↓↓» sale de causas opuestas (sobra agua en el SIADH; falta sodio en la insuficiencia suprarrenal). El reto entrena el razonamiento del diagnóstico de la hiponatremia que ya recogen los casos: **natremia, osmolaridad plasmática, osmolaridad urinaria y sodio urinario** (los cuatro valores del panel, PMID 28174217), más el **volumen** (extracelular y circulante efectivo).

Cada reto apunta a uno de los errores frecuentes N1–N8 (`propuesta-modelo.md`) o del ejercicio (apartado 6 de `revision-n7-fable.md`):

| Error frecuente | Retos |
| --- | --- |
| N1 · Hiponatremia = falta de sodio | 1 (SIADH, el sodio corporal apenas baja), 7 |
| N2 · Deshidratación y depleción de volumen son lo mismo | 2 frente a 8 |
| N3 · La natremia indica el volumen | 1, 2 y 6: la misma natremia baja con volumen normal, bajo y alto |
| N4 · La ADH solo responde a la osmolaridad | 2 |
| N5 · En la insuficiencia cardíaca sobra líquido, así que el riñón lo elimina | 6 |
| N6 · La hiponatremia baja siempre la osmolaridad | 4 |
| N7 · Cuanto más baja, más síntomas (importa la velocidad) | 11 |
| N8 · El sodio urinario dice cuánto sodio pierde el riñón | 1, 10 |
| Ejercicio 1, 5 y 6 (beber de más, «está deshidratado», hacen falta las dos llaves) | 12 |

Y tres cosas que solo tiene la natremia: la **escala de tiempo** como parte del enunciado (reto 6 en «Días», retos 10 y 11 en «Horas»), la **partida crónica** con el aviso de corrección rápida (reto 11) y el **día de la prueba** (reto 12).

### 1.2 Cómo encaja

La interfaz ya tiene el modo reto (fase 6) y los retos por enlace (v0.6.0) para cualquier tema: el botón sale si `tema.retos` no está vacío (`botonReto.hidden = retos.length === 0`). La natremia tiene hoy `retos: []`; con la N8 los tendría. Lo que no cambia: las pistas que se destapan, «Lo que lo delataba», las claves en violeta, el resultado final y «Compartir» de un reto del profesor.

Lo que falta para la natremia (detalle en el apartado 4):

1. **El reto no sabe de escalas.** `cargarReto` pone siempre «Estado estable» (salvo en el reto de un profesor) y `tests/retos.test.ts` comprueba las claves en estado estable. Los retos 6, 10, 11 y 12 necesitan su escala, su partida y, el 12, sus ruedas del día de la prueba.
2. **La respuesta no distingue los extremos de una rueda.** `corregirReto` compara ids: quien elige «Secreción de ADH autónoma» acierta tanto un SIADH como una diabetes insípida central. En la hipertensión no se notaba (todos los retos usan el extremo positivo); en la natremia son dos diagnósticos opuestos con la misma rueda (y la sal, alta o baja). Ver P1.
3. **El día de la prueba no tiene causa oculta.** En la hiponatremia del ejercicio lo que delata el cuadro es cuánto se bebe, que es una rueda de ejercicio, no una causa. Ver P2.
4. **Avisos durante el reto.** Hoy, mientras el reto no está corregido, no sale ningún aviso «porque nombraría la causa». El aviso de corrección rápida y el de hiponatremia del ejercicio no nombran la causa, pero sí dan la lección del reto 11 y la del 12. Ver P4.

## 2. Los retos

### 2.1 Los doce retos

Mismo formato que `src/temas/hipertension/retos.ts`: enunciado, dos pistas, «Lo que lo delataba» y cuatro claves. Los textos son **provisionales** (los revisa Fable 5.2). Mismas reglas que en la hipertensión (`docs/revision-fase-6-fable.md`): si el enunciado da 65 años o más, la edad va en la solución. Y una regla nueva para la natremia: si el enunciado dice que come muy poco, la dieta pobre en solutos va en la solución; si dice que no puede beber o bebe poco, va el acceso al agua.

Los ids de las ruedas son los del tema (`src/temas/natremia/index.ts`). «Horas» va siempre con la partida que se indica.

#### Una causa

**Reto 1 · SIADH** — `causas: { adhAutonoma: 1 }` · estado estable
- **Enunciado:** Varón de 59 años, fumador, en estudio por una masa en el pulmón. Su familia lo nota despistado desde hace semanas. No tiene edemas ni parece deshidratado. Sodio en sangre bajo.
- **Pistas:** 1) Mira el volumen extracelular: ¿falta líquido, sobra o está normal? 2) Con la osmolaridad del plasma tan baja, la orina debería salir muy diluida. ¿Cómo está?
- **Lo que lo delataba:** Natremia muy baja con el volumen extracelular normal y la renina normal: no falta sodio, sobra agua. · Orina concentrada (osmolaridad urinaria alta) con el plasma diluido: la ADH sigue alta sin que nada la pida. · El sodio urinario está alto porque la orina está concentrada, no porque el riñón pierda más sodio del que entra (N8). En un fumador con una masa pulmonar, el carcinoma microcítico es una causa clásica.
- **Claves:** natremia ↓↓, osmU ↑, vec =, renina =.

**Reto 2 · Pérdidas digestivas** — `causas: { perdidasDigestivas: 1 }` · estado estable
- **Enunciado:** Mujer de 34 años con tres días de diarrea y vómitos por una gastroenteritis. Para no deshidratarse bebe mucha agua. Se marea al levantarse. Sodio en sangre algo bajo.
- **Pistas:** 1) Mira el volumen: ¿qué se ha perdido, agua o sodio con su agua? 2) ¿Cómo responde el riñón cuando falta volumen? Mira el sodio de la orina.
- **Lo que lo delataba:** Volumen extracelular muy bajo, con la renina muy alta: falta sodio con su agua (depleción de volumen, no deshidratación; N2). · Sodio urinario muy bajo: el riñón sano guarda todo el sodio que puede. · Creatinina alta: llega poca sangre al riñón. · La natremia baja porque, con poco volumen, la ADH se libera aunque el plasma esté diluido y el agua que bebe se queda (N4).
- **Claves:** sodioU ↓↓, vec ↓↓, renina ↑↑, creatinina ↑.

**Reto 3 · Insuficiencia suprarrenal primaria** — `causas: { suprarrenal: 1 }` · estado estable
- **Enunciado:** Mujer de 41 años. Lleva meses cansada, ha perdido peso, se marea al ponerse de pie y tiene la piel más morena. Le apetece mucho lo salado. Sodio en sangre muy bajo.
- **Pistas:** 1) Falta volumen, como en unos vómitos. Pero mira el sodio de la orina: ¿lo guarda el riñón? 2) Mira el potasio y la aldosterona.
- **Lo que lo delataba:** Renina muy alta con la aldosterona muy baja: el riñón la pide y la suprarrenal no la fabrica. · Potasio alto: sin aldosterona no se elimina. · Sodio urinario «=» con el volumen bajo: debería estar bajo (reto 2). El riñón pierde sodio aunque falte: es inadecuadamente normal.
- **Claves:** potasio ↑, aldo ↓↓, renina ↑↑, sodioU =.

**Reto 4 · Hiperglucemia** — `causas: { hiperglucemia: 0.7 }` · estado estable
- **Enunciado:** Varón de 52 años con diabetes tipo 2. Hace un mes dejó la medicación. Orina mucho, tiene mucha sed y ha perdido peso. Sodio en sangre algo bajo.
- **Pistas:** 1) Mira la osmolaridad del plasma: ¿va con la natremia? 2) Algo que no es sodio está sacando agua de las células.
- **Lo que lo delataba:** Natremia baja con la osmolaridad del plasma alta: el sodio está diluido por el agua que la glucosa saca de las células (N6). · Diuresis y sed muy altas: la glucosa que se escapa por la orina arrastra agua. · Si la hiperglucemia sigue, se pierde más agua que sodio y la natremia puede acabar normal o alta.
- **Claves:** natremia ↓, osmP ↑, diuresis ↑↑, sed ↑↑.

**Reto 5 · Diabetes insípida central** — `causas: { adhAutonoma: -0.7 }` · estado estable
- **Enunciado:** Varón de 27 años. Desde un traumatismo craneal en una caída de moto, hace dos meses, orina muchísimo, también de noche, y bebe agua fría a todas horas. Sodio en sangre algo alto.
- **Pistas:** 1) La orina sale muy diluida aunque el plasma esté concentrado. ¿Qué hormona falta o no funciona? 2) Mira la ADH: ¿está baja o alta?
- **Lo que lo delataba:** Orina muy abundante y muy diluida con la natremia alta: el riñón no concentra. · ADH muy baja: no se fabrica (central). En la diabetes insípida nefrogénica estaría alta. · La sed compensa: mientras pueda beber, la natremia solo sube un poco.
- **Claves:** adh ↓↓, osmU ↓↓, diuresis ↑↑, natremia ↑.

**Reto 6 · Insuficiencia cardíaca, en «Días»** — `causas: { icCirrosis: 1 }` · **«Días»**
- **Enunciado:** Mujer de 63 años con insuficiencia cardíaca. Lleva unos días con más ahogo y los tobillos hinchados; ha ganado tres kilos. Sodio en sangre algo bajo.
- **Pistas:** 1) Hay líquido de sobra (los edemas), pero ¿llena las arterias? Compara el volumen extracelular con el circulante efectivo. 2) Mira el sodio de la orina: ¿qué cree el riñón?
- **Lo que lo delataba:** Volumen extracelular alto con el volumen circulante efectivo bajo: sobra líquido, pero no llena las arterias (N5). · Sodio urinario muy bajo y renina muy alta: el riñón recibe la señal de que falta volumen y retiene sodio y agua. · Retiene más agua que sodio: la natremia baja con edemas (N3).
- **Claves:** vec ↑, vce ↓, sodioU ↓↓, natremia ↓.
- **Por qué en «Días»:** en estado estable el caso 7 llega al tope de escala del agua y del sodio (paciente descompensado, declarado en el caso). En «Días» no hay ningún tope y la lección se ve igual.

#### Dos causas

**Reto 7 · Mucha cerveza y poca comida** — `causas: { polidipsia: 0.6, dietaSolutos: 1 }` · estado estable
- **Enunciado:** Varón de 58 años que bebe muchas cervezas al día y apenas come desde que vive solo. Lo traen por estar confuso. No tiene edemas. Sodio en sangre muy bajo.
- **Pistas:** 1) Mira la ADH y la orina: ¿intenta el riñón eliminar el agua? 2) Si el riñón diluye al máximo, ¿por qué no le basta? Piensa en lo que necesita la orina además de agua.
- **Lo que lo delataba:** ADH muy baja y orina muy diluida: el riñón hace lo que debe. · Aun así, la natremia está muy baja: cada litro de orina necesita un mínimo de solutos, y quien apenas come excreta pocos. Con pocos solutos se orinan pocos litros, y lo que se bebe de más se queda. · Con la misma bebida y una dieta normal, la natremia apenas bajaría (en el simulador, de «↓↓» a «=»): son las dos causas juntas.
- **Claves:** natremia ↓↓, osmU ↓↓, adh ↓↓, volCerebro ↑.

**Reto 8 · Falta de agua en la persona mayor** — `causas: { edad: 0.8, accesoAgua: -0.3 }` · estado estable
- **Enunciado:** Mujer de 86 años con demencia, en una residencia. En las últimas semanas bebe poco si no se lo ofrecen. Está más adormilada. Sodio en sangre muy alto.
- **Pistas:** 1) Mira la orina: ¿intenta el riñón guardar agua? 2) Con tan poca falta de agua, ¿por qué sube tanto la natremia?
- **Lo que lo delataba:** Natremia y osmolaridad muy altas con la orina concentrada: falta agua, no sobra sodio, y el riñón la guarda. · Con la misma falta de agua, una persona joven apenas sube la natremia (en el simulador, «↑» en lugar de «↑↑»): la persona mayor nota menos la sed y concentra peor la orina. · Depende de que otros le ofrezcan agua.
- **Claves:** natremia ↑↑, osmP ↑↑, osmU ↑, sodioU ↑.

#### Con un tratamiento ya puesto

**Reto 9 · Diabetes insípida que no responde a la desmopresina** — `causas: { diNefrogenica: 1 }, farmacos: { desmopresina: 1 }` · estado estable
- **Enunciado:** Varón de 47 años que toma desde hace años un fármaco para el trastorno bipolar. Orina mucho y tiene mucha sed. Le han dado desmopresina (míralo en la pestaña «Tratamientos») y sigue igual.
- **Pistas:** 1) La desmopresina hace lo que la ADH. ¿Por qué no funciona aquí? 2) Mira la ADH: ¿le falta?
- **Lo que lo delataba:** Orina muy abundante y muy diluida con la natremia alta, como en el reto 5. · Pero la ADH está alta: no falta, es el riñón el que no responde (nefrogénica). Por eso la desmopresina no hace nada. · El litio es una causa frecuente.
- **Claves:** natremia ↑, diuresis ↑↑, osmU ↓↓, adh ↑.
- **Nota:** el enunciado no nombra el litio para no dar la respuesta; lo nombra «Lo que lo delataba». Si Edu lo prefiere, se puede nombrar en el enunciado: entonces es un reto fácil.

**Reto 10 · Suero fisiológico que no corrige** — `causas: { adhAutonoma: 1 }, farmacos: { salinoIsotonico: 1 }` · **«Horas», partida crónica**
- **Enunciado:** Mujer de 55 años, ingresada tras una neumonía, con el sodio bajo desde hace días. Pensando que estaba seca, le pusieron suero fisiológico (pestaña «Tratamientos»). Pasadas las horas, el sodio sigue igual de bajo.
- **Pistas:** 1) Si faltara volumen, el suero lo repondría y el sodio subiría. ¿Faltaba? 2) Mira adónde va el sodio que entra con el suero.
- **Lo que lo delataba:** La natremia no mejora con el suero: no faltaba volumen. · El sodio del suero sale por la orina (sodio urinario muy alto), pero su agua se queda: la orina está más concentrada que el suero. · Con unos vómitos el mismo suero sí mejora la natremia (caso 20): por eso importa el diagnóstico antes de tratar.
- **Claves:** natremia ↓↓, sodioU ↑↑, osmU ↑, vec ↑↑.

**Reto 11 · Una corrección demasiado rápida** — `causas: { adhAutonoma: 1 }, farmacos: { salinoHipertonico: 1 }` · **«Horas», partida crónica** · aviso de corrección rápida «riesgo»
- **Enunciado:** Varón de 62 años con el sodio bajo desde hace semanas por una causa que nadie había estudiado. Esta mañana le han puesto salino hipertónico a dosis plena. A las 24 horas el sodio está casi normal.
- **Pistas:** 1) La natremia ha mejorado mucho. Mira la célula del cerebro: ¿está bien? 2) Antes de tratar, ¿qué causa explicaba el sodio bajo con el volumen normal?
- **Lo que lo delataba:** Antes del tratamiento: natremia muy baja con la orina concentrada y el sodio urinario alto, sin falta de volumen: SIADH. · La natremia sube casi a la normalidad en 24 horas, pero la célula del cerebro se encoge por debajo de su tamaño: se había adaptado soltando osmolitos y no los recupera en horas. · Es una hiponatremia crónica corregida demasiado deprisa: riesgo de desmielinización osmótica (N7). Aparece el aviso «Corrección demasiado rápida».
- **Claves:** natremia =, volCerebro ↓, osmolitos ↓↓, sodioU ↑↑.

#### El día de la prueba

**Reto 12 · Llega mal a la meta** — `ejercicio: { pruebaResistencia: 0.6, bebidaPrueba: 1 }` · **«Horas» (el día de la prueba)** · aviso de hiponatremia del ejercicio
- **Enunciado:** Mujer de 38 años, corredora popular, en su primera maratón: más de cinco horas en un día fresco. Una hora después de llegar está confusa y vomita. Se nota hinchada y pesa más que en la salida.
- **Pistas:** 1) ¿Le falta agua o le sobra? Mira la célula del cerebro. 2) Mira la sed y la ADH: ¿por qué no ha eliminado el riñón el agua de más?
- **Lo que lo delataba:** Natremia baja con la célula del cerebro hinchada: le sobra agua, no le falta (error 5 de la revisión de la N7). · Ha bebido más de lo que pedía la sed (la sed está baja), y la ADH del esfuerzo no se frena del todo: el riñón no elimina el exceso. · Pesar más que en la salida es la señal de alarma. No se trata dando de beber ni con suero fisiológico.
- **Claves:** natremia ↓, volCerebro ↑, osmP ↓, sed ↓.
- **Respuesta:** depende de la P2. Con la opción recomendada, la respuesta es «Bebió de más» (la rueda `bebidaPrueba` hacia el extremo positivo); la prueba se ve en la pestaña «Ejercicio» y la bebida no.

### 2.2 Comprobación con el motor

Valores del modelo completo (`natremia`). «Margen» es la distancia al umbral más cercano (0,15 o 0,5).

| Reto | Claves (valor · margen) | Topes | Aviso de corrección rápida | Aviso del ejercicio |
| --- | --- | --- | --- | --- |
| 1 | natremia ↓↓ −0,58 (0,08) · osmU ↑ 0,30 (0,15) · vec = 0,00 · renina = 0,00 | — | no | no |
| 2 | sodioU ↓↓ −0,54 (0,04) · vec ↓↓ −0,73 · renina ↑↑ 0,85 · creatinina ↑ 0,42 (0,08) | — | no | no |
| 3 | potasio ↑ 0,41 (0,09) · aldo ↓↓ −0,76 · renina ↑↑ 0,73 · sodioU = 0,04 (0,11) | — | no | no |
| 4 | natremia ↓ −0,32 · osmP ↑ 0,26 (0,11) · diuresis ↑↑ 0,62 (0,12) · sed ↑↑ 0,71 | — | no | no |
| 5 | adh ↓↓ −0,70 · osmU ↓↓ −0,57 (0,07) · diuresis ↑↑ 0,56 (0,06) · natremia ↑ 0,24 (0,09) | — | no | no |
| 6 («Días») | vec ↑ 0,44 (0,06) · vce ↓ −0,46 (0,04) · sodioU ↓↓ −0,56 (0,06) · natremia ↓ −0,27 | — | no | no |
| 7 | natremia ↓↓ −0,58 (0,08) · osmU ↓↓ −0,71 · adh ↓↓ −0,87 · volCerebro ↑ 0,20 (0,05) | — | no | no |
| 8 | natremia ↑↑ 0,68 · osmP ↑↑ 0,64 (0,14) · osmU ↑ 0,41 (0,09) · sodioU ↑ 0,26 (0,11) | — | no | no |
| 9 | natremia ↑ 0,30 · diuresis ↑↑ 0,64 · osmU ↓↓ −0,65 · adh ↑ 0,29 (0,14) | — | no | no |
| 10 («Horas», crónica) | natremia ↓↓ −0,59 (0,09; partida −0,58) · sodioU ↑↑ 0,87 · osmU ↑ 0,30 · vec ↑↑ 0,71 | — | no | no |
| 11 («Horas», crónica) | natremia = −0,08 (0,07; partida −0,58) · volCerebro ↓ −0,42 (0,08) · osmolitos ↓↓ −0,57 (0,07) · sodioU ↑↑ 0,88 | — | **riesgo** | no |
| 12 («Horas», prueba) | natremia ↓ −0,25 (0,10) · volCerebro ↑ 0,36 · osmP ↓ −0,28 (0,13) · sed ↓ −0,24 (0,09) | — | no | **sí** |

Ningún reto es una «Combinación hipotética» (el 7 tiene dos causas poco frecuentes; salta con tres). Comparaciones que usan los textos: polidipsia 0,6 sola, natremia −0,12 (reto 7); acceso al agua −0,3 sin edad, natremia +0,16 (reto 8); diabetes insípida central y nefrogénica, idénticas salvo la ADH (−1,00 frente a +0,29; retos 5 y 9); vómitos con salino 0,9 % en «Horas», natremia de −0,46 a −0,36 (reto 10); la maratón bebiendo según la sed, natremia «=» (caso 37, reto 12).

### 2.3 Reservas

Tres retos más, comprobados igual. Uno sustituye al 12 si Edu elige la opción B de la P2; los otros, si Edu prefiere más retos de dos causas o un segundo del día de la prueba.

| Reto | Ruedas | Claves (valor) | Para qué |
| --- | --- | --- | --- |
| R1 · SIADH con dieta sin sal | `adhAutonoma: 1, sal: -1` · estable | natremia ↓↓ −0,74 · sodioU ↓ −0,28 · renina ↑ 0,26 · vec ↓ −0,25 | Dos causas: con el SIADH solo, sodioU ↑ y renina =. Quien responda solo «SIADH» recibe «A medias» |
| R2 · Gastroenteritis antes de la maratón | `perdidasDigestivas: 0.7`; prueba: `pruebaResistencia: 0.6, bebidaPrueba: 1` · «Horas» | natremia ↓ −0,31 · sodioU ↓ −0,36 · vec ↓ −0,29 · renina ↑ 0,37 (aviso del ejercicio: sí) | **Opción B de la P2**: la prueba y la bebida a la vista; lo oculto es una causa. Con la maratón sola, sodioU, vec y renina están en «=» |
| R3 · Calor sin beber | prueba: `pruebaResistencia: 0.6, calor: 1, bebidaPrueba: -1` · «Horas» | natremia ↑ 0,43 · volCerebro ↓ −0,38 · osmU ↑↑ 0,61 · creatinina ↑ 0,32 | Pareja del reto 12 con la opción A: otro corredor confuso, con el problema contrario (error 8: la hipernatremia no es rara) |

## 3. Notas de interacción

### 3.1 Cómo funcionan (igual que en la hipertensión)

Son datos del tema (`avisos.notas`, `src/temas/natremia/index.ts`), con `nivel: 'nota'`. Saltan cuando las dos causas están activas (desde 0,15, con `signo` en las ruedas de dos extremos) y se muestran en «Qué mirar» con el icono «i»: informan, no avisan de un riesgo. `tests/notas.test.ts` comprueba que cada nota salta con su pareja y que el modelo sigue mostrando lo que cuenta. Máximo 260 caracteres.

**Cambio respecto a la hipertensión:** cada nota lleva sus fuentes como `{ pmid, frase }` (igual que los casos 15–48 y los dos avisos de la natremia), para que `npm run cotejar` las vigile. En la hipertensión sus fuentes siguen siendo texto («PMID · doi»), sin cambios (apartado 4.2).

**Escala:** las notas saltan en cualquier escala, como en la hipertensión. Las 4, 5 y 6 se leen mejor en «Días» (en estado estable, sin agua, el agua llega al tope); sus valores van en «Días».

### 3.2 Las diez notas entre causas

Valores del modelo: la combinación y, entre paréntesis, cada causa por separado. Textos provisionales.

| # | Nota (título y texto) | Salta con | Qué muestra el modelo | ¿Lo reproduce? | Fuentes (frase cotejada) |
| --- | --- | --- | --- | --- | --- |
| 1 | **Pocos solutos, poca orina.** Cada litro de orina necesita un mínimo de solutos. Quien bebe mucho y come muy poco (mucha cerveza, «té con tostadas») no puede orinar todo lo que bebe, aunque su orina sea la más diluida posible: el agua de más se queda y la natremia baja. | Polidipsia + dieta pobre en solutos | Polidipsia 0,6 y dieta 1: natremia −0,58 (polidipsia sola −0,12; dieta sola 0,00) | Sí | 9631849: «We postulated that the very low intake of solute limited her water excretion and caused the hyponatremia despite only a modest increase in fluid intake.» · 18337482: «a decrement in solute intake markedly reduces the above-mentioned flexibility and puts the individual at risk for the unexpected development of hyponatremia» |
| 2 | **La persona mayor diluye peor.** Con los años el riñón diluye y concentra peor la orina. Si una persona mayor bebe mucho, elimina peor el agua de más y la natremia baja más que en una joven. | Edad + polidipsia | Natremia −0,42 (polidipsia 1 sola −0,29; edad sola 0,00) | Sí | 3885698: «These changes make the elderly patient more susceptible both to hyponatremic and to hypernatremic states.» · 9050029: «Hyponatraemia (Nas < 130 mmol/l) is frequent among the elderly (7-11%) and is mainly due to water overload, which is usually iatrogenic.» |
| 3 | **Menos sed con la edad.** La persona mayor nota menos la sed y bebe menos de lo que pierde: con la misma falta de agua, la natremia sube más. El simulador no le baja la sed: hace que la misma falta de agua suba más la natremia. | Edad + acceso al agua bajo | Edad 0,8 y acceso −0,3: natremia +0,68 (sin edad, +0,16). La sed sube (+0,88 frente a +0,47): la nota lo dice. Es el caso 11 | Sí, por la natremia; la sed, no | 12152926: «Elderly persons have decreased thirst, and therefore, ingest less amounts of water than their younger counterparts.» |
| 4 | **La sed compensa la diabetes insípida.** Mientras pueda beber, la sed repone el agua que se orina y la natremia apenas sube. Si no puede beber (inconsciente, sin acceso al agua), la natremia sube deprisa. Vale para la central y para la nefrogénica. | Diabetes insípida (central o nefrogénica) + acceso al agua bajo | «Días», acceso −0,5: natremia +0,78 en las dos (diabetes insípida sola +0,24; acceso solo +0,34); célula del cerebro −0,57 | Sí | 12152926: «Persistent hypernatremia, therefore, implies an inability to sense thirst or lack of access to water, since ingestion of water will prevent development of significant hypernatremia even in the absence of antidiuretic hormone release or lack of renal response to its effect.» · 35771962: «resulting in a clinical syndrome of hypotonic polyuria with compensatory thirst» |
| 5 | **Sin agua, la diarrea sube el sodio.** Lo que se pierde por el intestino lleva menos sodio que el plasma. Si se bebe agua, la natremia baja; si no se puede beber, se pierde más agua que sodio y la natremia sube. | Pérdidas digestivas + acceso al agua bajo | «Días», acceso −0,5: natremia +0,31 (pérdidas solas −0,06 en «Días» y −0,46 en estado estable). Es el caso 6 sin agua | Sí | 2701836: «Although water loss may be high, the mean sodium loss is close to 40 mmol/l of stool in rotaviral diarrhoea» · 30203382: «Hypernatremia usually follows hypotonic fluid losses due to osmotic diuresis (glycosuria) or lactulose-induced diarrhea.» |
| 6 | **Hiperglucemia sin beber.** La glucosa arrastra agua por la orina. Si no se repone, se pierde más agua que sodio: la natremia pasa de baja a alta y la osmolaridad se dispara. Es el estado hiperosmolar, sobre todo en personas mayores con diabetes tipo 2. | Hiperglucemia + acceso al agua bajo | «Días», hiperglucemia 0,7 y acceso −0,5: natremia +0,42 y osmolaridad +0,80 (hiperglucemia sola: −0,33 y +0,24); célula del cerebro −0,62 | Sí | 32984372: «In hyperglycemia, hypertonicity results from solute (glucose) gain and loss of water in excess of sodium plus potassium through osmotic diuresis.» · 28372715: «DKA is more common in young people with type 1 diabetes and HHS in adult and elderly patients with type 2 diabetes.» |
| 7 | **Poca sal empeora el SIADH.** En el SIADH el riñón sigue eliminando el sodio que entra. Con una dieta sin sal, entra menos: se pierde sodio además de retener agua y la natremia baja más. | SIADH + sal baja | Natremia −0,74 (SIADH solo −0,58; sal baja sola −0,07); sodio urinario −0,28 (SIADH solo +0,19) | Sí | 39009016: «Mild and asymptomatic hyponatraemia is treated with adequate solute intake (salt and protein) and initial FR with adjustments based on sNa levels.» |
| 8 | **La sal ayuda en el SIADH.** Más sal es más soluto que eliminar: el riñón lo saca con agua y la natremia sube. Por eso los comprimidos de sal son uno de los tratamientos del SIADH. | SIADH + sal alta | Natremia −0,37 (SIADH solo −0,58; sal alta sola, «= o ↑», caso 12) | Sí | 30454744: «Treatment options include fluid restriction, intravenous saline solutions, oral sodium supplements, loop diuretics, oral urea, and vasopressin receptor antagonists (vaptans).» · 39009016 (la de la nota 7) |
| 9 | **Pocos solutos también cuentan en el SIADH.** En el SIADH la orina no se diluye: cuantos menos solutos se eliminan, menos agua sale, y la natremia baja más. Por eso se trata con urea. El simulador no lo recoge: la dieta pobre en solutos solo actúa cuando la orina está diluida. | SIADH + dieta pobre en solutos | Natremia −0,58, igual que el SIADH solo | **No: la nota lo dice** | 18337482: «In contrast, an increment in solute intake can be used therapeutically to treat this electrolyte disorder and allow those prone to it to liberalize their water intake.» · 39009016 (la de la nota 7) |
| 10 | **Calor en la persona mayor.** En una ola de calor, la persona mayor que vive en una residencia o tiene demencia suda y bebe poco: la natremia sube. El simulador sube un poco más la natremia con la edad, menos de lo que se ve en la clínica. | Edad + calor (solo en «Horas») | «Horas», calor 1: natremia +0,22 (sin edad +0,20). Con la maratón y calor: +0,18 frente a +0,13 (casos 41 y 42) | En parte: la nota lo dice | 22169586: «5 variables were independently associated with hypernatremia (living in an institution, dementia, serum creatinine>120 μmol/L, a blood urea nitrogen-creatinine ratio >100, and absence of long-term diuretic intake)» · 12152926 (la de la nota 3) |

**Nota 10 y las ruedas de ejercicio:** el calor es una rueda de ejercicio, no una causa. `notasActivas` mira hoy solo las causas (`notasActivas(causas, …)` en `main.ts`); para la nota 10 tiene que mirar también el ejercicio, como ya hace `interaccionesActivas` con `entradas()`. Si Edu prefiere no tocarlo, la nota 10 se queda fuera (P6).

### 3.3 Interacciones de los tratamientos

En la hipertensión, las interacciones de los fármacos (fase 4) son avisos de «precaución» o «contraindicado» en `avisos.interacciones`. La natremia no tiene ninguna. Propongo cinco, todas con una frase ya cotejada (casi todas están ya en los casos 26, 28 y 19).

| # | Aviso | Nivel | Salta con | Qué muestra el modelo | Fuentes |
| --- | --- | --- | --- | --- | --- |
| I1 | **Tiazida y mucha bebida.** La tiazida no deja diluir la orina. Quien bebe mucho (polidipsia, mucha cerveza) depende de diluirla para eliminar el agua: con la tiazida el agua se queda y la natremia baja. Mejor evitarla. | precaución | Tiazida + polidipsia, o tiazida + dieta pobre en solutos | Polidipsia 0,5 con tiazida: natremia −0,33 (polidipsia sola −0,09; tiazida sola −0,08). Caso 28 | 22099512: «Thiazides should be avoided in frail elderly patients with chronically high water intake or in others who depend on the excretion of maximally dilute urine to maintain fluid balance, such as patients with psychogenic polydipsia or heavy beer drinking.» |
| I2 | **Tiazida en la persona mayor.** La edad es un factor de riesgo de la hiponatremia por tiazida: conviene vigilar el sodio. En el simulador la natremia apenas baja más con la edad. | precaución | Tiazida + edad | Natremia −0,12 (tiazida sola −0,08). Caso 27 | 31606239: «Risk factors for thiazide-associated hyponatremia include age, female sex, and possibly low body mass.» · 21468197: «While taking thiazides, the elderly may have a greater defect in water excretion after a water load compared with young subjects.» |
| I3 | **Tiazida con el sodio bajo en la insuficiencia cardíaca.** Con una hiponatremia por agua retenida, la tiazida empeora la dilución; el diurético de asa no. | precaución | Tiazida + insuficiencia cardíaca o cirrosis | «Días»: natremia −0,30 con tiazida (−0,27 sin ella); con el asa, −0,07. El modelo lo muestra poco con la tiazida y bien con el asa | 25660927: «diuretic agents that impair this mechanism (e.g., thiazide-type diuretic agents and mineralocorticoid receptor antagonists) should be avoided, and proximally acting agents (e.g., acetazolamide and loop diuretic agents) are preferred» · 29897275: «However, they limit free water excretion and are relatively contraindicated in cases of hypotonic hyponatremia, where acetazolamide is the better option.» |
| I4 | **Desmopresina con mucha bebida.** La desmopresina retiene agua; si se sigue bebiendo mucho, el agua no sale: intoxicación por agua. | contraindicado | Desmopresina + polidipsia | «Días»: natremia −0,68 y célula del cerebro +0,70 (polidipsia sola −0,30 y +0,42). Caso 26 | 38693275: «The main adverse effect of desmopressin is dilutional hyponatraemia, which can be reduced by regularly performing the so-called desmopressin escape method.» |
| I5 | **Suero fisiológico en el SIADH.** En el SIADH la orina está más concentrada que el suero: su sodio sale por la orina y su agua se queda. La natremia no mejora o empeora. | precaución | Salino 0,9 % + SIADH (solo en «Horas») | Natremia −0,59 (partida −0,58); sodio urinario +0,87. Caso 19 | 23229664: «Worsening of hyponatremia may result from parenteral isotonic fluid administration» |

El salino 0,9 % con la hiponatremia del ejercicio no lleva interacción: ya lo dice el aviso de hiponatremia del ejercicio. El diurético de asa con polidipsia (caso 35) protege: iría como nota informativa, no como aviso; lo dejo fuera para no mezclar los dos tipos.

**Las interacciones salen también en un reto** sin corregir si Edu lo decide en la P4 (nombran el tratamiento, que está a la vista, no la causa). Con la opción recomendada, no.

### 3.4 Parejas que se quedan fuera

| Pareja | Motivo |
| --- | --- |
| Insuficiencia cardíaca + salino 0,9 % | La clínica dice que puede bajar más la natremia (25660927: «isotonic saline administration may further depress the serum sodium concentration», cotejada). El modelo la sube un poco (−0,29 → −0,25, «Horas» aguda) y lleva el agua y el sodio al tope: enseñaría lo contrario. Anotada como límite |
| Edad + hiperglucemia | La edad baja la natremia (−0,32 → −0,18) y sube la osmolaridad: mezcla dos cosas sin una lección clara |
| Insuficiencia suprarrenal + sal baja, o + pérdidas digestivas | Natremia −0,83 y −0,81, pero el sodio corporal llega al tope (−1,00) |
| Edad + pérdidas digestivas | Casi no cambia nada (natremia −0,49 frente a −0,46) |

### 3.5 Cambios del modelo que estas notas sugieren (decide Edu)

No he cambiado nada del modelo. Dos notas cuentan límites:

| Nota | Posible cambio | Efecto y riesgo |
| --- | --- | --- |
| 9 · Pocos solutos en el SIADH | Que la dieta pobre en solutos limite también la diuresis cuando la orina está concentrada (hoy, la relación 221 solo modula la 232, la diuresis que sale cuando la ADH está baja: solo actúa con la orina diluida) | Con SIADH y dieta pobre, la natremia bajaría más; la urea (relación 245) ganaría sentido. Cambia el caso 23 (urea) y pide revisar los casos 1, 5 y 15. Rompe la instantánea de la natremia: no entra en la N8 sin el visto bueno de Edu |
| 10 · Calor en la persona mayor | Que la edad atenúe la sed en el calor (como la 121 la atenúa con falta de agua) | La natremia subiría más con edad y calor. Cambia el caso 42 y rompe la instantánea. Para una revisión futura del nodo edad, como en la hipertensión |

## 4. Qué cambia en el motor, los datos y la interfaz

### 4.1 Requisito duro

- `tests/instantanea.test.ts` (hipertensión) y `tests/instantanea-natremia.test.ts` (casos 1–36) pasan sin regenerar. Los casos 37–48 tienen sus tests propios, que tampoco cambian. Ninguna relación, intensidad ni parámetro cambia: los retos y las notas solo leen el modelo.
- La hipertensión no cambia de comportamiento: sus retos, sus notas y su interfaz quedan como están, salvo lo que diga la P1 (si la respuesta con extremos se aplica también a ella).

### 4.2 Motor y tipos (`src/motor/`)

| Qué | Cambio | Hipertensión |
| --- | --- | --- |
| `Reto` (`tipos.ts`) | Campos opcionales: `escala` (sin él, «estable»), `partida` (solo con «horas»), `ejercicio` (las ruedas del día de la prueba) y `nivel: 'prueba'`. Con la P2 A, `respuesta`: qué ruedas cuentan en la corrección y con qué extremo | Sin cambios: sus retos no llevan los campos nuevos |
| `corregirReto` (`reto.ts`) | Compara el extremo en las ruedas de dos extremos (P1): el id y el signo. Con la P2 A, también la bebida del día de la prueba | Igual en sus retos (todos con el extremo positivo) |
| `Interaccion.fuentes` | Admite `Frase[]` (`{ pmid, frase }`) además de texto | Sus fuentes de texto no cambian |
| `frasesDeCasosYAvisos` (`bibliografia.ts`) | Añade las frases de las notas y de las interacciones, para `npm run cotejar` y para el test de frases | No tiene frases de notas: no cambia |
| Bibliografía común | 8 artículos nuevos: 3885698, 35771962, 30203382, 28372715, 30454744, 25660927, 29897275, 22169586, con su cita (y `comprobado: 'resumen'`) | — |
| `notasActivas` | Mira las entradas (causas y ejercicio), no solo las causas, para la nota 10 (P6) | Sus notas solo usan causas: mismo resultado |

### 4.3 Interfaz (`src/app/main.ts`)

- **`cargarReto`**: pone la escala, la partida y el ejercicio del reto (`r.escala ?? r.profesor?.escala ?? 'estable'`, y lo mismo con la partida). **Arregla de paso el hallazgo** del reto del profesor: `retoDelProfesor` calcula las claves con `e.partida`, pero `cargarReto` no pone la partida y el reto se ve con la que hubiera. `profesor` guarda también la partida, y `terminarReto` la devuelve a «crónica».
- **Escala durante el reto** (P3): con la opción recomendada, el selector de escala y el interruptor de la partida se pueden tocar, como hoy, y al corregir las claves se marcan en la escala del reto; un botón «Volver a la escala del reto» si se ha cambiado.
- **Respuesta con extremos** (P1): en la pestaña «Respuesta», las ruedas de dos extremos salen como dos opciones con el nombre de cada extremo (sus `etiquetas`: «SIADH» y «Diabetes insípida central»; «Ingesta de sal alta» y «baja»). La de un solo extremo, como hoy.
- **Día de la prueba** (P2 A): en «Respuesta», un bloque «La bebida durante la prueba» con dos opciones («Bebió de más», «No bebió»). La prueba y el calor se ven en la pestaña «Ejercicio» desde el principio, como los tratamientos ya puestos.
- **Avisos durante el reto** (P4): con la opción recomendada, siguen sin salir hasta corregir; al corregir, salen el aviso de corrección rápida, el de hiponatremia del ejercicio, las notas y las interacciones.
- **Textos del tema**: los del modo reto que hoy hablan de «la presión» salen de `textosTema.dondeMirar` («la natremia, los mecanismos y la analítica»), que ya existe. Revisar con Fable los que digan «Fármacos» en lugar de `textosFarmacos.pestana`.
- **«Compartir por enlace»**: ya funciona en la natremia (casos, retos del profesor, «Horas» con partida y ejercicio, `MandosEnlace.escalas`). Solo cambia lo de la partida del reto del profesor. Los retos de la lista se abren con `#tema=natremia&reto=3` (comprobar en la N8b que `decodificarReto` respeta el tema).
- **Ficha de estudio**: ya existe para la natremia (`textos.fichaEstudio`). En la N8b solo se comprueba que lleva las notas y las interacciones nuevas (`datosFicha` ya las incluye) y el reto corregido.

### 4.4 Datos del tema

- `src/temas/natremia/retos.ts`, nuevo (los 12 retos), y `retos` en `tema.ts`.
- `avisos.notas` (10) y `avisos.interacciones` (5) en `src/temas/natremia/index.ts`.
- `vista.textos`: los textos del reto que dependan del tema, si los hay.

### 4.5 Tests y documentos

- `tests/retos.test.ts` pasa a recorrer todos los temas del registro: claves en la escala y la partida del reto, ninguna en el tope, ninguna «Combinación hipotética», regla de la edad, y que el aviso de corrección rápida y el del ejercicio salen donde el reto lo dice (11 y 12). Para la natremia, además: los retos 5 y 9 tienen las mismas claves salvo la ADH; el reto 7 deja de ser «↓↓» sin la dieta; el reto 10 no mejora la natremia respecto a la partida y el 11 sí.
- `tests/notas.test.ts` por tema: cada nota salta con su pareja (y no con una causa sola ni con el extremo contrario), su texto cabe en 260 caracteres y el modelo sigue mostrando lo que cuenta (los valores de la tabla 3.2). Las interacciones, en `tests/avisos.test.ts`.
- `npm run revision-retos -- natremia` genera `docs/natremia/retos.md` (el script ya admite temas). Unas `docs/natremia/notas-interaccion.md` como las de la hipertensión.
- `npm run cotejar -- natremia` con las frases nuevas; `npm run fuentes -- natremia` las añade a `docs/natremia/fuentes.md`.
- Capturas de la N8b (móvil 412×915, escritorio 1366×768 y letra grande): un reto de cada tipo sin corregir y corregido, y la hipertensión sin cambios.

## 5. Valores orientativos

Los prepara otra sesión en paralelo, en `docs/natremia/valores-orientativos.md`; este borrador no los toca. Lo que la N8 necesita de ellos:

- El tema tiene hoy `valores: { orientativos: {}, nota: '' }`: la N8b los conecta (mmol/L de la natremia y de los demás valores del panel), igual que la fase 6 de la hipertensión (`docs/valores-orientativos.md`).
- La equivalencia del aviso de corrección rápida con «unos 10 mmol/L» no está calibrada (`propuesta-modelo.md`); si los valores orientativos la dan, el reto 11 puede citar la subida en mmol/L.
- Los enunciados de los retos no dan cifras de sodio («algo bajo», «muy bajo»). Si Edu lo prefiere, se ponen con los valores orientativos (P8).

## 6. Preguntas para Edu

| # | Pregunta | Opciones | Recomiendo |
| --- | --- | --- | --- |
| P1 | ¿La respuesta del reto distingue los dos extremos de una rueda (SIADH o diabetes insípida central; sal alta o baja)? | **A.** Sí, en los dos temas: dos opciones por rueda, con sus etiquetas. **B.** Solo en la natremia. **C.** No: elegir la rueda basta | **A.** En la natremia es imprescindible (retos 1 y 5 tienen la misma rueda). En la hipertensión ningún reto cambia de resultado; «Hipotiroidismo» e «Hipertiroidismo» se separan, que también es mejor |
| P2 | ¿Cómo se responde el reto del día de la prueba? | **A.** Lo oculto es la bebida: la respuesta incluye «Bebió de más» o «No bebió» (reto 12, y la reserva R3 como pareja). **B.** Lo oculto es siempre una causa: la prueba y la bebida, a la vista (reserva R2 en lugar del 12). **C.** Sin retos del día de la prueba | **A.** Es la lección del ejercicio: lo que delata la hiponatremia es haber bebido de más. B es más sencillo de programar, pero enseña otra cosa |
| P3 | ¿Se puede cambiar la escala y la partida durante un reto? | **A.** Sí, como hoy; al corregir, las claves en la escala del reto y un botón para volver. **B.** No: bloqueadas hasta corregir | **A.** Comparar escalas es parte de razonar (en el reto 11, ver la partida en estado estable) |
| P4 | ¿Salen los avisos de corrección rápida y de hiponatremia del ejercicio antes de corregir? | **A.** No, como todos los avisos hoy; salen al corregir. **B.** Sí: no nombran la causa | **A.** En los retos 11 y 12 el aviso da la lección; la pista 1 ya lleva a mirar la célula del cerebro |
| P5 | ¿Los 12 retos o con cambios? | Quitar, cambiar o añadir alguno de las reservas (R1, dos causas; R2 y R3, día de la prueba) | Los 12, con R3 si elige P2 A (dos corredores con problemas opuestos) |
| P6 | ¿Entra la nota 10 (edad + calor), que necesita que las notas miren también el ejercicio? | **A.** Sí. **B.** No, se queda fuera | **A.** El cambio es pequeño y no afecta a la hipertensión |
| P7 | ¿Las 5 interacciones de los tratamientos (I1–I5)? | Todas, algunas o ninguna (no estaban en la fila N8 del plan) | Todas: las frases ya están cotejadas y avisan de errores de tratamiento reales |
| P8 | ¿Cifras de sodio en los enunciados? | **A.** Sin cifras, como ahora («algo bajo», «muy alto»). **B.** Con cifras de los valores orientativos | **A** hasta que estén aprobados los valores orientativos; después, B solo si cuadran con las flechas |
| P9 | ¿Se cambia el modelo por las notas 9 y 10 (apartado 3.5)? | **A.** No en la N8: quedan anotadas. **B.** Sí, en una fase aparte con su recalibración | **A.** Romperían la instantánea de la natremia |

## 7. Límites

- **«Lo que más se mueve» no es siempre lo que distingue** (riesgo docente de `revision-retos-enlace-fable.md`): vale también para los retos del profesor de la natremia. La pista automática del reto del profesor puede nombrar la ADH o la sed, que se mueven en muchos cuadros.
- **Los retos de una causa se parecen entre sí por pares** a propósito (1 y 3; 5 y 9; 1 y 10). Si se juegan seguidos, la segunda vez es más fácil.
- **Reto 6:** «Días» es la descompensación reciente. El paciente crónico estable con insuficiencia cardíaca no se puede mostrar en estado estable sin llegar al tope.
- **Reto 8:** la sed sale muy alta en la persona mayor (el modelo no la atenúa), como en el caso 11. «Lo que lo delataba» no la usa.
- **Reto 12:** es el caso 38; su natremia tiene poca ventana (riesgo ya anotado en la revisión de la N7). Si una recalibración la mueve, el test lo detecta.
- **Las notas cuentan lo que el modelo muestra**; las 3, 9 y 10 dicen dónde no llega.

## 8. Plan

| Paso | Qué | Modelo y sesión |
| --- | --- | --- |
| N8a | Este borrador | Opus 5.5 (hecho) |
| Revisión | Revisión de Fable 5.2 de este borrador (retos, notas, interacciones y preguntas), **en una sesión aparte**, con los valores orientativos si ya están; resultado en `docs/natremia/revision-n8-fable.md` | Fable 5.2 |
| Decisión | Edu responde P1–P9 a la vista de la revisión | Edu |
| N8b | Programación: motor y tipos, interfaz, retos, notas, interacciones, valores orientativos, tests, documentos generados, cotejo y capturas. Instantáneas sin regenerar | **Opus 5.5** (sesión nueva, con este documento y la revisión) |
| N8c | Revisión de Fable 5.2 de los textos tal como quedan en la interfaz (retos, notas, interacciones y textos del modo reto), en sesión aparte; aplicarla | Fable 5.2 y después Opus 5.5 (o Sonnet 5.5 para los retoques pequeños) |

Al terminar la N8b: previsualización en `https://n8-uso-docente-radiostasis.edu-gamboa-rodriguez.workers.dev`.
