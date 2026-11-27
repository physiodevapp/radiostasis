# Revisión de la fase N8 de la natremia (uso docente)

**Aprobada por Edu el 27 nov 2026 con las opciones principales** (T1 A en los dos temas, T2 A con R3 dentro: 13 retos, T16 sin la nota 10, U3 y U4 con la subida mínima de 0,4, etc.). Aplicada en la N8b (`docs/plan.md`).

27 nov 2026 · Fable 5.2 · rama `n8-uso-docente`, commit `da9ab4a` · revisión fisiológica, docente y de fuentes de `docs/natremia/propuesta-n8.md` (retos, notas de interacción, interacciones de tratamientos, P1–P9) y de `docs/natremia/valores-orientativos.md` (anclas, bandas, V1–V10). **Solo este documento:** no se ha tocado código, datos, tests ni los dos borradores.

Las decisiones van numeradas: **T1–T22** (retos, notas e interacciones) y **U1–U12** (valores orientativos). Cada una lleva opción principal y alternativa. **[MODELO]** marca lo que cambia el modelo o un aviso: solo la U3 (y la U4, que es su texto).

## Resumen

- **Los dos borradores son sólidos.** Las 60 claves de los 12 retos y las 3 reservas coinciden con el motor, sin topes ni «Combinación hipotética». Los valores de las 10 notas y las 5 interacciones coinciden. Las cifras de los 48 casos que he vuelto a calcular con las anclas A coinciden con la tabla de valores.
- **Retos: ninguno es injusto, pero cinco necesitan un retoque** para que solo haya una respuesta defendible o para que todas las claves se expliquen:
  - reto 2: «bebe mucha agua» invita a añadir «Polidipsia» (T6);
  - reto 5: rueda a −1 en vez de −0,7, y «sodio algo alto» no cuadra con ≈ 143 mmol/L (T8);
  - reto 8: la clave «sodio urinario ↑» no se explica, y la sed sale «↑↑» en una paciente que «nota menos la sed» (T10);
  - reto 11: ninguna clave señala la causa oculta; propongo la ADH en lugar del sodio urinario (T11);
  - reto 12: de acuerdo con la P2 A, con la reserva R3 dentro para que la respuesta de la bebida no sea siempre la misma (T2).
- **Notas:** las diez dicen lo que muestra el modelo. Cambios: el texto de la nota 7 (su explicación no es la del modelo ni la de la misma nota en la hipertensión, T14) y dejar fuera la nota 10 (el modelo sube la natremia 0,02: no se ve, T16).
- **Interacciones:** las cinco valen. La I4 («contraindicado») necesita una frase que lo diga; la he encontrado y cotejado (T19). La I3 debe decir que el simulador apenas lo muestra (T18).
- **Valores: de acuerdo con las anclas de la hipertensión** (120 · 130 · 140 · 146 · 160). El riesgo V3 es real y lo he medido: en el SIADH el aviso «riesgo» salta con +6 mmol/L. **Propuesta [MODELO] (U3):** que «riesgo» exija, además de la célula encogida, una subida de la natremia de 0,4 o más (≈ 8 mmol/L con estas anclas); por debajo, «precaución» con un texto que no dice que la subida haya sido rápida. **Ninguna expectativa de los casos 15–48 cambia** y las instantáneas no se tocan.
- **`scripts/cotejar.ts` tiene dos fallos de normalización, no uno.** Los dos dan falsos «no se encuentra», nunca falsos «encontrada»: ninguna de las 361 frases guardadas está mal cotejada por ellos. Afectan a 5 de las 44 frases de valores (4 por «<…>» y 1 por un guion codificado). Además, hoy `npm run cotejar` falla en una frase ya guardada de la hipertensión (relación 79), por otro motivo.
- **Fallo de la interfaz confirmado** leyendo el código: `cargarReto` no pone la partida. Detalle en el apartado 5.
- **Fuentes nuevas:** 4 artículos, 5 frases, cotejadas hoy con E-utilities (apartado 6).

## Cómo lo he comprobado

- Motor: `simular` sobre el modelo completo (`natremia`), con `npx tsx`, en la escala y la partida de cada reto, nota e interacción; avisos con `avisoCorreccionRapida`, `avisoHiponatremiaEjercicio`, `enTope` y `combinacionHipotetica`. Cifras con `interpolar` (`src/motor/valores.ts`) y las anclas A. Los scripts quedan fuera del repositorio.
- Barrido del aviso de corrección rápida: 7 partidas crónicas × 5 tratamientos × 10 dosis.
- Frases: las 23 citas con frase de la propuesta y las 44 de los valores, con E-utilities (`efetch`, `NODE_USE_ENV_PROXY=1`) y dos normalizaciones: la de `scripts/cotejar.ts` tal cual y una corregida (apartado 4). Con la corregida, 67 de 67. Además, `npm run cotejar` y `npm run cotejar -- natremia` sobre lo ya guardado.
- Lo que no he hecho: no he abierto la aplicación en un navegador. El fallo de la interfaz está confirmado en el código, no reproducido en pantalla.

## 1. Retos

### 1.1 Comprobación con el motor

Las claves, los márgenes y los avisos de la tabla 2.2 del borrador son exactos. Lo que añade esta revisión son los valores que los textos usan y que no son clave:

| Reto | Lo que dice el texto | Valor del modelo | Veredicto |
| --- | --- | --- | --- |
| 1 | «No falta sodio, sobra agua» | Sodio corporal −0,17 («↓», justo); agua +0,41 | Matizar (T5) |
| 1 | «El sodio urinario está alto» | +0,19 («↑», margen 0,04) | Vale; margen estrecho, que lo vigile el test |
| 2 | «Bebe mucha agua» | Sed +0,04 («=»). Con polidipsia 0,5 añadida, la natremia pasa a «↓↓» (−0,68) | Cambiar el enunciado (T6) |
| 4 | «Si sigue, la natremia puede acabar normal o alta» | En estado estable sigue en «↓» (−0,32); sube solo sin agua (nota 6: +0,42 en «Días») | Matizar (T7) |
| 5 | «Sodio en sangre algo alto» | +0,24: ≈ 143 mmol/L con las anclas A | Cambiar (T8) |
| 8 | «Nota menos la sed» | Sed +0,88 («↑↑») | Decir el límite (T10) |
| 8 | Clave «sodio urinario ↑» | +0,27; nada lo explica | Cambiar la clave (T10) |
| 11 | «A las 24 horas el sodio está casi normal» | De −0,58 a −0,08: ≈ 128 → ≈ 138 (+10) | Cuadra con el aviso y con la U3 |
| 12 | «La ADH del esfuerzo no se frena del todo» | ADH −0,07 («=») con la osmolaridad en «↓»; corriendo y bebiendo según la sed, +0,43 | Vale |
| 12 | «Pesa más que en la salida» | Agua corporal +0,18 («↑») | Vale |

### 1.2 Las preguntas P1–P5 y P8

**T1 · P1, los dos extremos de una rueda.**
- **Principal: A**, en los dos temas. En la natremia es imprescindible: los retos 1 y 5 son la misma rueda. En la hipertensión los 11 retos usan el extremo positivo (comprobado en `retos.ts`): ningún resultado cambia.
- Alternativa: B (solo en la natremia), si se prefiere no tocar la pantalla de respuesta de la hipertensión.
- Para la N8b: «Acceso al agua» tiene un solo extremo (rango −1 a 0); las de dos son «Secreción de ADH autónoma» y «Ingesta de sal».

**T2 · P2, el día de la prueba.**
- **Principal: A, y con la reserva R3 dentro** (13 retos). Motivos:
  - Con solo el reto 12, el bloque «La bebida durante la prueba» tiene siempre la misma respuesta correcta («Bebió de más») y se aprende a la primera. Con R3 («No bebió») hay que mirar.
  - La respuesta no es un cara o cruz: el estudiante puede marcar también causas. He probado la más tentadora, «Polidipsia primaria» con la maratón bebiendo según la sed: la natremia sale casi igual (−0,24), pero la célula del cerebro está en «=» (+0,01, adaptada) y la natremia de partida ya era «↓». La clave «célula del cerebro ↑» la descarta.
  - R3 comprobado: natremia +0,43 («↑», margen 0,07), célula −0,38, orina +0,61, creatinina +0,33, sin topes y sin aviso.
- Condiciones para la N8b: durante el reto se oculta solo la rueda de la bebida (la prueba y el calor se ven); la corrección cuenta la bebida como una causa más («Falta: bebió de más»).
- Alternativa: B con R2 (lo oculto es siempre una causa). Más barato, pero la lección del ejercicio se pierde.

**T3 · P3, cambiar la escala y la partida durante el reto.**
- **Principal: A.** En el reto 11, pasar a «Estado estable» enseña al paciente antes del suero (los sueros solo actúan en «Horas»): es lo que pide la pista 2.
- Añadir: mientras la escala o la partida no sean las del reto, una línea fija lo dice («Estás mirando otra escala: las claves son las de «Horas», partida crónica»), además del botón para volver.
- Alternativa: B (bloqueadas). Entonces la pista 2 del reto 11 no se puede seguir y hay que cambiarla.

**T4 · P4, avisos antes de corregir.**
- **Principal: A** (no salen hasta corregir). También las interacciones I1–I5: nombran el tratamiento, pero dan la lección (la I5 resuelve el reto 10).
- Alternativa: B solo para el tope de escala, que no nombra nada. No hace falta: ningún reto tiene topes.

**P5, la lista.** Los 12 con R3 (T2), y los cambios de 1.3. Un límite que conviene que Edu conozca: **tres de los doce retos tienen la misma respuesta, SIADH** (1, 10 y 11). Ver T11 para una forma de bajarlo a dos.

**P8, cifras en los enunciados.** De acuerdo con A (sin cifras) hasta aprobar los valores. Pero «algo alto» y «algo bajo» ya son cifras disfrazadas: ver T8.

### 1.3 Cambios reto a reto

**T5 · Reto 1, «Lo que lo delataba», punto 1.**
- **Principal:** «Natremia muy baja con el volumen extracelular normal y la renina normal: sobra agua. El sodio del cuerpo apenas ha bajado.»
- Motivo: el sodio corporal se ve en «↓» (−0,17). «No falta sodio» contradice la pantalla. La bajada pequeña es real (el escape de la antidiuresis elimina algo de sodio; nota del caso 1).
- Alternativa: dejarlo; el margen sobre «=» es de 0,02 y una recalibración puede devolverlo a «=».

**T6 · Reto 2, enunciado.**
- **Principal:** «Mujer de 34 años con tres días de diarrea y vómitos por una gastroenteritis. Bebe agua cuando tiene sed. Se marea al levantarse. Sodio en sangre algo bajo.»
- Motivo: es el mismo problema que la edad en los retos de la hipertensión. «Para no deshidratarse bebe mucha agua» hace razonable marcar «Polidipsia primaria», y el simulador contestará «Sobra». En el modelo la natremia baja con la sed normal: es la ADH del volumen bajo la que retiene el agua (N4), que es justo la lección.
- Alternativa: añadir la polidipsia al reto (0,5). Cambia las claves (natremia «↓↓») y lo convierte en un reto de dos causas.

**T7 · Reto 4, «Lo que lo delataba», punto 3.**
- **Principal:** «Si no puede beber lo que pierde, se va más agua que sodio y la natremia pasa de baja a alta: es el estado hiperosmolar.»
- Motivo: «si la hiperglucemia sigue» es el estado estable, y ahí el modelo mantiene la natremia en «↓». Lo que la sube es no reponer el agua (nota 6).
- Alternativa: quitar el punto; la nota 6 ya lo cuenta al corregir si el estudiante baja el agua.

**T8 · Reto 5: la rueda y el enunciado.**
- **Principal:** `adhAutonoma: -1` y «Sodio en sangre en el límite alto de lo normal».
  - Con −1 los márgenes mejoran (natremia +0,30, orina −0,65, diuresis +0,64; ADH −1,00) y el reto 5 queda igual que el 9 salvo la ADH, que es lo que el test propuesto quiere comprobar. La ADH no está entre los nodos con tope.
  - Con las anclas A, «↑» es 142–146: normal-alta. «Algo alto» enseña que la diabetes insípida con agua da hipernatremia, y la lección es la contraria.
- Alternativa: dejar −0,7 (forma parcial) y cambiar solo la frase del sodio.
- El reto 9 no dice nada del sodio: bien así.

**T9 · Reto 6.** Sin cambios. Tres claves tienen márgenes de 0,04–0,06, pero no hay otra rueda mejor: con 0,9 la natremia baja a un margen de 0,06 y con 0,8 sale «=». Se queda en 1 y lo vigila el test.

**T10 · Reto 8: una clave y un límite.**
- **Principal:** claves `natremia ↑↑, osmP ↑↑, osmU ↑, vec =` (el volumen extracelular en lugar del sodio urinario) y dos cambios en «Lo que lo delataba»:
  - punto 1: «Natremia y osmolaridad muy altas con la orina concentrada y el volumen extracelular normal: falta agua, no sodio (deshidratación, no depleción de volumen; compáralo con el reto 2).»
  - punto 2, al final: «El simulador no le baja la sed: la enseña muy alta.»
- Motivo: el sodio urinario «↑» se marca en violeta y nadie lo explica (el mismo error que la volemia del reto 10 de la hipertensión). El volumen extracelular en «=» (0,00) es la mitad que faltaba del par «2 frente a 8» (N2). Y la sed sale en +0,88: sin la frase, la pantalla contradice el texto.
- Alternativa: mantener el sodio urinario y explicarlo («la orina concentrada lleva más sodio por litro»). Es correcto, pero no es lo que distingue el cuadro.

**T11 · Reto 11: que una clave señale la causa.**
- **Principal:** claves `natremia =, volCerebro ↓, osmolitos ↓↓, adh ↑↑` (la ADH en lugar del sodio urinario) y, en «Lo que lo delataba», punto 1: «La ADH sigue muy alta con la natremia ya casi normal y el volumen alto: nada la pide. Es un SIADH; antes del suero tenía la natremia muy baja, la orina concentrada y el volumen normal (míralo en «Estado estable»).»
- Motivo: el sodio urinario «↑↑» lo da cualquier salino hipertónico (es el sodio del suero); no distingue nada. La ADH en +1,00 con la osmolaridad normal y el volumen alto es lo único de la pantalla de «Horas» que identifica el SIADH. He comprobado las otras partidas con el mismo suero: con vómitos la ADH queda en +0,29, y con cerveza y poca comida, en −0,37.
- **Alternativa (para no repetir SIADH tres veces):** que el paciente del reto 11 sea el del reto 7, bebedor y desnutrido (`polidipsia: 0.6, dietaSolutos: 1` con hipertónico a dosis plena). El modelo da lo mismo: natremia −0,09, célula −0,42, aviso «riesgo», sin topes. Y el alcoholismo y la desnutrición son los pacientes de riesgo alto (frase ya guardada de 41219109). Coste: dos causas ocultas más la lección del tratamiento; es el reto más difícil de la lista.

**T12 · Reto 12.** Sin cambios en el texto, salvo quitar «Se nota hinchada» del enunciado si Edu lo ve demasiado fácil con «pesa más que en la salida» (yo dejaría las dos: son los síntomas vagos que cita el aviso).

**Retos 3, 7, 9 y 10.** Sin cambios. Dos apuntes:
- Reto 3: el sodio urinario «=» es correcto en estado estable (sale lo que entra) y el texto lo explica bien. Depende de la U8 que la banda diga algo útil.
- Reto 9: de acuerdo con no nombrar el litio en el enunciado.

## 2. Notas de interacción

He simulado las diez parejas y cada causa por separado: todos los valores de la tabla 3.2 coinciden. Los diez textos caben en 260 caracteres (el más largo, la nota 1, tiene 240). Las frases respaldan las notas, con estas observaciones:

| Nota | Veredicto | Observación |
| --- | --- | --- |
| 1 | Bien | — |
| 2 | Bien | La frase de 9050029 habla de sobrecarga de agua «usually iatrogenic»: respalda la dilución, no la polidipsia. Suficiente junto a 3885698 |
| 3 | Bien | Dice el límite (la sed sube en el modelo) |
| 4 | Bien | Valores en «Días»; en estado estable el agua llega al tope (comprobado) |
| 5 | Bien | Igual: en estado estable, tope del agua |
| 6 | Bien | Igual |
| 7 | **Cambiar el texto** | T14 |
| 8 | Bien | Con sal alta el volumen extracelular sube a «↑» (+0,31): no hace falta decirlo |
| 9 | Bien | Cuenta un límite; ver T15 |
| 10 | **Fuera** | T16 |

**T13 · Escala de las notas 4, 5 y 6.**
- **Principal:** que el texto de las tres no dependa de la escala (ya es así) y que el test compruebe los valores en «Días». En estado estable las tres llevan el agua al tope: es el tope «sin agua» de siempre.
- Alternativa: que estas tres notas solo salten fuera del estado estable. Complica el motor sin ganancia.

**T14 · Nota 7, «Poca sal empeora el SIADH».**
- **Principal:** «Con la ADH alta, el agua que sale depende de los solutos que se eliminan: con poca sal se orina menos y se retiene más agua. Además, el riñón sigue perdiendo algo de sodio que la dieta no repone. La natremia baja más y el sodio urinario deja de estar alto.» (249 caracteres)
- Motivos:
  - El texto del borrador («entra menos: se pierde sodio») no se sigue: que entre menos no hace que se pierda.
  - La misma pareja ya tiene nota en la hipertensión (`siadh-sal-baja`), con la explicación de los solutos que Fable corrigió en la fase 6. Dos explicaciones distintas de lo mismo en dos temas es peor que una.
  - El modelo de la natremia muestra sobre todo la pérdida de sodio (sodio corporal de −0,17 a −0,40; agua de +0,41 a +0,45): el texto propuesto cuenta las dos cosas.
  - «El sodio urinario deja de estar alto» (+0,19 → −0,28) es la trampa diagnóstica del reto R1 y vale la pena decirla.
- Alternativa: copiar el texto de la hipertensión tal cual.

**T15 · P9, cambiar el modelo por las notas 9 y 10.** **Principal: A** (no en la N8). La nota 9 dice su límite con claridad. Alternativa: B en una fase aparte; rompería la instantánea.

**T16 · P6, nota 10 (edad y calor).**
- **Principal: B, fuera.** El modelo sube la natremia de +0,20 a +0,22 con la edad: misma flecha, misma cifra (≈ 142 y ≈ 143). Una nota que salta y no se ve en ningún valor desorienta. Además, su frase es del golpe de calor no de esfuerzo en una ola de calor, y la rueda «calor» es del día de la prueba. Y evita tocar `notasActivas`.
- Lo que se salva: añadir «o en una ola de calor» a la nota 3 no cabe (201 caracteres más el límite). Mejor dejarlo para la revisión del nodo edad.
- Alternativa: A, con el texto del borrador, que ya dice que el simulador se queda corto.

## 3. Interacciones de los tratamientos (P7)

Los valores de I1–I5 coinciden con el motor.

**T17 · I1, tiazida y mucha bebida.**
- **Principal:** que salte solo con tiazida + polidipsia. Con tiazida y dieta pobre en solutos sin beber de más, la natremia baja de −0,08 a −0,15: no se ve. Con las tres ruedas (tiazida, polidipsia 0,6 y dieta) la natremia va a −0,95 y el agua llega al tope: lo cubre la pareja con la polidipsia.
- Alternativa: las dos parejas, como en el borrador.

**T18 · I2 e I3, lo que el modelo apenas muestra.**
- **Principal:** mantener las dos, pero la I3 debe decirlo como ya hace la I2: añadir «En el simulador la natremia apenas baja más con la tiazida; con el diurético de asa mejora.» (−0,27 sin fármaco, −0,30 con tiazida, −0,07 con asa, en «Días»).
- Alternativa: dejar fuera la I3 y contar la diferencia entre tiazida y asa en la ficha del caso 30.

**T19 · I4, desmopresina con mucha bebida: nivel y fuente.**
- **Principal:** mantener «contraindicado» y cambiar la frase. La del borrador (38693275) dice que el efecto adverso principal es la hiponatremia dilucional; no dice que esté contraindicada. Frases nuevas, cotejadas (apartado 6): 16544179 («is thought to be contraindicated for fear of inducing water intoxication») y 2273207 («The importance of ruling out primary polydipsia when this drug is used»).
- Alternativa: bajar a «precaución» con la frase actual.

**T20 · I5.** Bien. Solo salta en «Horas», como el suero. La pareja insuficiencia cardíaca + salino 0,9 % se queda fuera con razón: he comprobado que el modelo sube un poco la natremia (−0,27 → −0,25) y lleva el agua y el sodio al tope.

**T21 · P7.** **Principal: las cinco**, con T17–T19. Alternativa: solo I1, I4 e I5 (las tres que el modelo muestra con claridad).

**T22 · Regla nueva de los enunciados.** De acuerdo con la del borrador (si come muy poco, la dieta va en la solución; si no puede beber, el acceso al agua). Añadir la que sale del reto 2: **si el enunciado dice que bebe mucho, la polidipsia va en la solución.** `tests/retos.test.ts` no puede comprobarlo: va como regla de redacción en `docs/natremia/retos.md`.

## 4. Valores orientativos

### 4.1 Anclas y analitos

**U1 · V1, anclas.** **Principal: A**, las de la hipertensión. He recalculado: SIADH ≈ 128, restricción hídrica +4, vaptán +5 en «Horas», hipertónico a dosis plena +10, maratón bebiendo de más ≈ 135, ultra ≈ 133, diabetes insípida con agua ≈ 144. Alternativa: B (−0,5 = 128); no arregla nada de lo que sigue.

**U2 · V2, dónde empieza «↓» y el aviso del ejercicio.**
- El riesgo es mayor de lo que dice el borrador. Con la maratón (prueba 0,6), el aviso de hiponatremia del ejercicio salta desde bebida 0,5, con la natremia en −0,16: **≈ 137 mmol/L**. Entre 0,5 y 0,9 la pantalla dirá «≈ 137», «≈ 136» o «≈ 135» junto a «Hiponatremia del ejercicio». Solo a tope sale ≈ 135.
- **Principal:** no tocar el aviso (pedirle −0,25, que son 135 mmol/L, deja al caso 38 a 0,003 del umbral) ni las anclas. Decirlo en la nota fija (U11) y mostrar en «Horas» la partida y el final («≈ 140 → ≈ 136»): lo que se enseña es la bajada.
- Alternativa: anclas B. «↓» empezaría en ≈ 136 y el caso 38 saldría en ≈ 134; el hueco se estrecha, no desaparece, y la natremia deja de coincidir con la hipertensión.

**U5 · V4, osmolaridad urinaria.** **Principal:** banda, con «≈ < 100 mOsm/kg» solo en «muy diluida» y la aclaración de la polidipsia de larga evolución. Alternativa: cifra; de acuerdo con el borrador en que enseña un criterio equivocado del SIADH.

**U6 · V5, sodio urinario.**
- **Principal:** banda, y que también la central lleve el corte: «muy bajo (< 30 mmol/L)» · «bajo» · «normal (> 30 mmol/L)» · «alto (> 30 mmol/L)» · «muy alto (> 30 mmol/L)».
- Motivo: en la insuficiencia suprarrenal el sodio urinario sale «=» y esa es la clave del reto 3 («inadecuadamente normal» con el volumen bajo). Si la banda dice solo «normal», el estudiante no sabe que eso es > 30, que es lo que el algoritmo pregunta. El ancla central (50) ya está por encima de 30.
- Alternativa: la del borrador (sin intervalo en la central) y decirlo en la ficha.

**U7 · V6, diuresis en «Horas».**
- **Principal:** solo la palabra, y con palabras neutras en «Horas»: «muy escasa» · «escasa» · «normal» · «abundante» · «muy abundante». «Oliguria» en una maratón bebiendo según la sed (caso 37) se lee como fracaso renal aunque no lleve cifra.
- Alternativa: las bandas de siempre sin intervalo, como propone el borrador.

**U8 · V7, V8 y V9.** De acuerdo con las tres recomendaciones del borrador: no traducir la ADH ni la aldosterona; el sodio del sudor y la corrección por glucosa, como texto de las fichas; los pendientes sin frase, con «≈» y sin el «< 20». Sin alternativa mejor.

### 4.2 El aviso de corrección rápida (V3)

Lo he medido con el barrido. Subida de la natremia en mmol/L con las anclas A; **R** = «riesgo», **P** = «precaución» (reglas de hoy):

| Partida crónica | Tratamiento | 0,4 | 0,5 | 0,6 | 0,7 | 0,8 | 0,9 | 1 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SIADH (≈ 128) | Hipertónico | +3,5 | +4,5 | +5,5 | +6,6 R | +7,7 R | +8,8 R | +9,9 R |
| Insuficiencia suprarrenal (≈ 129) | Hipertónico | +4,5 | +5,7 R | +7,0 R | +8,3 R | +9,5 R | +10,7 R | +11,7 R |
| Cerveza y poca comida (≈ 128) | Hipertónico | +3,5 | +4,4 | +5,5 | +6,5 R | +7,6 R | +8,8 R | +9,9 R |
| Vómitos (≈ 131) | Hipertónico | +4,5 | +5,8 P | +7,1 P | +8,4 P | +9,5 P | +10,2 P | +11,0 P |
| SIADH 0,5 (≈ 134) | Hipertónico | +4,3 P | +5,4 P | +6,3 P | +7,0 P | +7,7 P | +8,3 P | +8,8 P |
| Polidipsia (≈ 134) | Restricción hídrica | +2,3 | +2,9 | +3,5 P | +4,1 P | +4,8 P | +5,4 P | +5,9 P |
| SIADH 0,5 (≈ 134) | Vaptán | +2,6 | +3,1 | +3,5 P | +3,9 P | +4,2 P | +4,5 P | +4,7 P |

Confirma el borrador: «riesgo» desde ≈ +6 y «precaución» desde ≈ +3,5. Y un texto que cita «unos 10».

**Por qué pasa.** El aviso mira la célula (≤ −0,15), y eso equivale a una subida de 0,2–0,3 en la escala del modelo. En la N6 supuse que «↓↓» eran 20 mmol/L por debajo de lo normal; con las anclas aprobadas son 10. El error de escala es de aquella estimación mía, no de las anclas.

**Qué no lo arregla.**
- Las anclas: haría falta −0,5 ≈ 123, y el SIADH saldría en ≈ 121 (publicado: 127).
- Solo el texto: la pantalla seguiría diciendo «≈ 128 → ≈ 134» con «Riesgo de desmielinización osmótica». Una subida de 6 mmol/L en 24 horas es el objetivo que proponen los expertos, no un riesgo (frase nueva de 19523575: «we suggest therapeutic goals of 6 to 8 mmol/L in 24 hours»).

**U3 · [MODELO] Regla del aviso.**
- **Principal: dos condiciones para «riesgo».**
  - El aviso sigue saltando cuando la célula se encoge («↓» o «↓↓»), en «Horas», con partida crónica y natremia de partida «↓» o «↓↓». Eso no cambia.
  - **«riesgo»:** natremia de partida «↓↓» **y subida de la natremia de 0,4 o más** respecto a la partida (campo nuevo, por ejemplo `subidaMinima: 0.4`, en el nivel).
  - **«precaución»:** todo lo demás (partida «↓», o partida «↓↓» con subida menor de 0,4).
  - Por qué 0,4: por debajo de 0 las anclas son lineales, 20 mmol/L por unidad; 0,4 son **8 mmol/L**, el límite de las guías para el riesgo alto y el techo del objetivo de 6 a 8. La regla está en unidades del modelo: no depende de la vista. Un test de `valores.test.ts` debe atar las dos cosas (que 0,4 por debajo de 0 sean 8 mmol/L).
  - Efecto: en el SIADH y en «cerveza y poca comida», «riesgo» desde dosis ≈ 0,85 (≈ +8) en lugar de 0,65 (≈ +6); en la insuficiencia suprarrenal, desde 0,7 (≈ +8) en lugar de 0,5. Entre medias, «precaución».
- **Alternativa 1:** umbral 0,45 (≈ 9 mmol/L, más cerca de «unos 10»). El caso 16 sube 0,496: queda a 0,05 del umbral, y en el SIADH «riesgo» solo saldría a dosis casi plena.
- **Alternativa 2 (sin tocar la regla):** dejar el aviso como está, cambiar solo los textos (U4, sin las cifras) y no mostrar nunca la diferencia en mmol/L en «Horas». Es la opción B del borrador; la contradicción sigue en pantalla.
- **Qué cambia en los casos: ninguna expectativa.**

  | Caso | Subida | Célula | Hoy | Con la U3 |
  | --- | --- | --- | --- | --- |
  | 16 · SIADH crónico, hipertónico a dosis plena | 0,50 (+9,9) | −0,42 | riesgo | riesgo (margen 0,10) |
  | 17 · dosis baja | 0,13 (+2,5) | +0,06 | no | no |
  | 18 · partida aguda | 0,36 | +0,14 | no | no |
  | 19, 21, 23, 30, 31 | — | ≥ 0 | no | no |
  | 20 y 22 (no lo exigen) | 0,09 y 0,25 | +0,03 y −0,09 | no | no |
  | 32 · hipertónico en persona sana | 0,39 | −0,36 | no (partida «=») | no |
  | 36 · polidipsia crónica, hipertónico | 0,26 (+5,3) | −0,30 | precaución | precaución |
  | 45 · hiponatremia del ejercicio, hipertónico bajo | — | +0,17 | no | no |
  | Reto 11 | 0,50 | −0,42 | riesgo | riesgo |

  Las instantáneas no cambian (son valores numéricos; el aviso no entra). `tests/natremia-tratamientos.test.ts` sigue pasando; conviene añadir dos pruebas: SIADH con hipertónico 0,7 da «precaución» y con 0,9 da «riesgo».

**U4 · [MODELO] Textos de los dos niveles** (provisionales; se revisan en la N8c con el resto).
- **«riesgo» · título «Corrección demasiado rápida»:** «La natremia ha subido unos 8 mmol/L o más en 24 horas desde una hiponatremia crónica marcada. La célula del cerebro había soltado osmolitos y no los recupera en horas: se encoge por debajo de su tamaño. Riesgo de desmielinización osmótica. Las guías ponen el límite en unos 10 mmol/L en las primeras 24 horas, y en 8 si el riesgo es alto; el objetivo es quedarse por debajo. Se puede frenar: mira la ficha de la desmopresina.»
- **«precaución» · título «La célula se encoge»** (en lugar de «Subida rápida»: +4 no es rápida): «La célula del cerebro, adaptada a la hiponatremia crónica, se encoge por debajo de su tamaño al subir la natremia: es lo que hace daño cuando se corrige demasiado deprisa. Con una subida pequeña o una natremia de partida poco baja, el riesgo de desmielinización es bajo. Las guías ponen el límite en unos 10 mmol/L en las primeras 24 horas, y en 8 si el riesgo es alto.»
- Fuente que se añade al aviso: 19523575 (objetivo de 6 a 8 y definición de sobrecorrección). Las demás, como están.
- Alternativa: mantener el título «Subida rápida» y cambiar solo el cuerpo.
- Ojo en la N8b: buscar dónde se cita el título «Subida rápida» (fichas de casos, «Qué mirar», nota del caso 36).

**U9 · V10, partida y final en «Horas».** **Principal:** «≈ 128 → ≈ 138 mmol/L», y con la U3 aprobada, también la diferencia («sube ≈ 10»). Sin la U3, solo partida y final. Alternativa: solo el final.

### 4.3 Fuentes de los valores

Las 44 frases están en PubMed (43 en el resumen y la [33] en el texto completo). Observaciones:

**U10 · Calidad de tres fuentes.**
- **Principal:**
  - [3] (un caso clínico) se queda solo para «grave > 160». Para la definición «> 145», la revisión 27156758, cotejada: «Hypernatremia is defined as a serum sodium level above 145 mmol/L.»
  - [25] (150 en la prueba del hipertónico) sobra: con las anclas A no se usa en ninguna parte.
  - [38] (golpe de calor no de esfuerzo) solo tiene sentido si entra la nota 10; con la T16 sale.
- Alternativa: dejarlas; no hay nada falso en ellas.
- [5] y [29] también son casos clínicos, pero la frase es una afirmación general y no hay cifra en juego: valen.

**U11 · Nota fija de los valores.**
- **Principal:** «El simulador calcula flechas, no mmol/L. Con esta opción, cada flecha se traduce a una cifra típica para dar una idea del orden de magnitud. «↓» empieza en ≈ 137 mmol/L, todavía dentro de lo normal: es una natremia que baja, no siempre una hiponatremia (< 135). No es el valor de un paciente ni sirve para calcular cuánto corregir.»
- Motivo: cubre la U2 y quita «sodio menos agua», que es la mecánica del motor y no ayuda al estudiante.
- Alternativa: el texto del borrador, con la frase de «↓» añadida.

**U12 · Hiperglucemia: dos cifras que hay que explicar juntas.** Natremia ≈ 135 con osmolaridad ≈ 300 es coherente solo si ya se ha perdido agua (con 2,4 mmol/L por cada 100 mg/dL, una glucosa que sube la tonicidad a 300 bajaría más el sodio). **Principal:** que la aclaración de la ficha lo diga: «la glucosa saca agua de las células y baja el sodio; la diuresis que provoca se lleva agua y lo vuelve a subir». Alternativa: la frase del borrador (riesgo 6), más corta.

## 5. Los dos fallos

### 5.1 `scripts/cotejar.ts`

Comprobado ejecutando su `normalizar` tal cual sobre las frases. **Son dos fallos, y los dos dan falsos «no se encuentra»:**

1. **Borra lo que va entre «<» y «>».** `.replace(/<[^>]+>/g, ' ')` se aplica también a la frase. En el XML los signos vienen como `&lt;` y `&gt;` y se descodifican después, así que el texto los conserva y la frase los pierde. Frases afectadas del borrador de valores, exactamente cuatro: [13] 18617466, [26] 28781178 (la primera de sus dos frases), [27] 30036897 y [38] 22169586.
2. **Normaliza los guiones y las comillas antes de descodificar las entidades.** Si PubMed entrega un guion como `&#x2013;`, en el texto queda «–» y en la frase «-». Afecta a [2] 41493707 («135–145 mmol/L»; el XML trae `&#x2013;`). El borrador no lo vio porque su script descodificaba antes.

Con la normalización de hoy pasan 61 de 67 (las 5 de arriba y la [33], que solo está en el texto completo y exige `comprobado: 'texto completo'`, que ya tiene). Con la corregida, 67 de 67.

**Frases ya guardadas: ninguna queda sin cotejar de verdad.**
- He recorrido las 361 frases guardadas (relaciones, fichas, casos y avisos de los dos temas): 8 llevan «<», ninguna lleva «<» seguido de «>», y ninguna lleva entidades.
- Los dos fallos solo pueden hacer que una frase buena no se encuentre. No pueden dar por buena una frase que no está: la frase mutilada tendría que aparecer literalmente en el artículo.
- `npm run cotejar -- natremia`: 245 de 245.
- `npm run cotejar` (hipertensión): **155 de 156.** Falla la relación 79, PMID 39229379, por otro motivo: la frase guardada acaba en «hypotension.» y el texto completo dice «hypotension (12).» (hay una cita antes del punto). Las otras dos frases del mismo artículo pasan. Arreglo: quitar el punto final de la frase guardada. Es un cambio de datos de la bibliografía, no del modelo; la instantánea de la hipertensión no contiene esa frase (comprobado).

**Arreglo propuesto (N8b):** separar dos funciones. Para el XML: quitar etiquetas, descodificar entidades y después normalizar comillas, guiones y espacios. Para la frase: solo comillas, guiones y espacios. Y una prueba unitaria con las cinco frases de arriba.

### 5.2 Reto del profesor en «Horas» con partida aguda

Confirmado en `src/app/main.ts`:

- `retoDelProfesor` calcula las claves con `e.partida`, pero guarda en `profesor` solo `ejercicio`, `momento` y `escala`.
- `cargarReto` pone `escala = r.profesor?.escala ?? 'estable'` y no toca `partida`. Al abrir el enlace, la variable vale «crónica», su valor inicial.
- `terminarReto` tampoco la devuelve a «crónica».

Consecuencia con el ejemplo más claro (SIADH con hipertónico a dosis plena): las claves se calculan con la aguda (célula +0,14, «=»; osmolitos «=») y la pantalla enseña la crónica (célula −0,42, «↓»; osmolitos «↓↓»), con el aviso «riesgo» al corregir. Las claves en violeta no coinciden con lo que se ve.

El arreglo del apartado 4.3 del borrador es correcto. Añadir un caso a `tests/retos-enlace.test.ts` (hoy no menciona la partida).

## 6. Fuentes nuevas

Cotejadas el 27 nov 2026 con E-utilities: la frase está literalmente en el resumen de PubMed, también con la normalización actual de `scripts/cotejar.ts`. Ninguna está en la bibliografía común.

| PMID | Artículo | Frase literal | Para qué |
| --- | --- | --- | --- |
| [19523575](https://pubmed.ncbi.nlm.nih.gov/19523575/) | The treatment of hyponatremia. Semin Nephrol. 2009 | «Accordingly, we suggest therapeutic goals of 6 to 8 mmol/L in 24 hours, 12 to 14 mmol/L in 48 hours, and 14 to 16 mmol/L in 72 hours.» | U3 y U4: el objetivo está por debajo del límite |
| 19523575 | (el mismo) | «Virtually all investigators now agree that overcorrection of hyponatremia (which we define as 10 mmol/L in 24 hours, 18 mmol/L in 48 hours, and 20 mmol/L in 72 hours) risks iatrogenic brain damage.» | U4: el límite de 10 |
| [16544179](https://pubmed.ncbi.nlm.nih.gov/16544179/) | Dipsogenic diabetes insipidus: report of a novel treatment strategy and literature review. Clin Exp Nephrol. 2006 | «Therapy with antidiuretic hormone in patients with dipsogenic diabetes insipidus is thought to be contraindicated for fear of inducing water intoxication.» | T19: I4 «contraindicado» |
| [2273207](https://pubmed.ncbi.nlm.nih.gov/2273207/) | Acute water intoxication after intranasal desmopressin in a patient with primary polydispsia. J Endocrinol Invest. 1990 (caso clínico) | «The importance of ruling out primary polydipsia when this drug is used, not only for central diabetes insipidus but also for other current indications such as classic hemophilia, is stressed.» | T19: apoyo |
| [27156758](https://pubmed.ncbi.nlm.nih.gov/27156758/) | Diagnosis and treatment of hypernatremia. Best Pract Res Clin Endocrinol Metab. 2016 | «Hypernatremia is defined as a serum sodium level above 145 mmol/L.» | U10: definición de hipernatremia |

Solo he copiado título, revista y año. Los autores y la cita completa se toman de PubMed al añadirlas a la bibliografía, y manda `npm run cotejar`.

Los ocho artículos nuevos de la propuesta y los de los valores existen y dicen lo que se les atribuye.

## 7. Lo que decide Edu

| # | Decisión | Principal |
| --- | --- | --- |
| T1 | P1: la respuesta distingue los extremos | Sí, en los dos temas |
| T2 | P2 y P5: el día de la prueba | Lo oculto es la bebida; entra R3 (13 retos) |
| T3 | P3: escala durante el reto | Se puede cambiar; una línea avisa |
| T4 | P4: avisos antes de corregir | No salen |
| T5–T12 | Retoques de los retos 1, 2, 4, 5, 8 y 11 | Los de 1.3 |
| T13–T16 | Notas: escala, nota 7, P9 y nota 10 | Nota 7 nueva; nota 10 fuera; sin cambios de modelo |
| T17–T21 | P7: interacciones | Las cinco, con frase nueva en la I4 |
| T22 | Regla de redacción de la polidipsia | Sí |
| U1, U2 | Anclas | Las de la hipertensión |
| **U3, U4** | **[MODELO] Aviso de corrección rápida** | «riesgo» exige subida de 0,4 o más; textos nuevos |
| U5–U8 | Bandas y lo que no se traduce | Las del borrador, con «> 30» en la banda central del sodio urinario y palabras neutras para la diuresis en «Horas» |
| U9 | Partida y final en «Horas» | Sí, con la diferencia si se aprueba la U3 |
| U10–U12 | Fuentes, nota fija e hiperglucemia | Las de 4.3 |

Fuera de las decisiones, para la N8b: los dos arreglos de `scripts/cotejar.ts`, el punto final de la frase de la relación 79 y la partida del reto del profesor.

## 8. Siguiente paso

- **N8b (programación): sesión nueva con Opus 5.5**, con los dos borradores y esta revisión. La U3 toca `src/motor/avisos.ts`, `tipos.ts` y los datos del aviso: conviene hacerla primero y sola, con sus dos pruebas, antes de los retos.
- **N8c (textos tal como quedan en la interfaz): otra sesión con Fable 5.2.** Los textos propuestos aquí (U4, U11, T14 y los de los retos) son provisionales hasta entonces.
- Los retoques pequeños de interfaz que salgan de las capturas pueden ir con Sonnet 5.5.
