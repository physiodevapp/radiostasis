# Glucemia, diabetes y ejercicio — Revisión de Fable 5.2 de la propuesta de la fase G6 (tratamientos)

> **Aprobada por Edu con las opciones principales (28 nov 2026); aplicada en la G6c.** El supuesto S1 (la 461 dentro de la lista de la 402) no tiene artículo y no entra en el modelo: se aplica la alternativa (la 461 fuera de la 402, en 0,3, con su test de límite). S2–S6, usados como supuestos para validar. Lo que se aplicó y cómo, en `docs/glucemia/calibracion.md` (sección «G6c») y `docs/glucemia/cambios-contenido.md` (apartado «G6c»).

28 nov 2026 · revisión fisiológica, farmacológica, docente y de fuentes de `docs/glucemia/propuesta-g6.md` (v0.2, sesión G6a' de Opus 5.5), sobre la base calibrada de la fase G3c. No se ha tocado código, datos ni tests: solo este documento. **Lo marcado [MODELO] cambia contenido docente (relaciones, pesos, casos, avisos); [MOTOR], un cambio pequeño de `src/motor/motor.ts`; [TEXTO], solo redacción.** Las decisiones van numeradas J1–J29, con opción principal y alternativa, y al final están mis respuestas a P1–P20, los supuestos para Edu y «Qué cambia lo esperable».

## Resumen

- **La propuesta se aprueba en lo esencial.** Los nueve tratamientos, «Horas» con la partida crónica por defecto, el cambio de motor (tratamientos de base en la partida), las siete lecciones, la insulina como suma sobre «Insulina», C40 con su frase, la sulfonilurea, la cetoacidosis tratada y los avisos atados a `CETONAS_ACIDOSIS` están bien. Las 60 frases están literalmente en PubMed.
- **Nueve cosas no son como están escritas** (todas comprobadas con el motor):
  1. **La tipo 1 segrega insulina al comer en «Horas»**: la 498 (comida → secreción) no está en la lista de la 402. Los casos 17 y 18 salen con una insulina que no existe (J4).
  2. **El agonista de GLP-1 quita la cetoacidosis de la tipo 1** (cetonas de +0,63 a 0,00) y hunde el glucagón en plena hipoglucemia, al revés que en las fuentes (J6).
  3. **La 414 en 0,6 no arregla la convergencia**: 25 de 2976 simulaciones de una rejilla siguen sin converger, 24 con el GLP-1 en una persona sin resistencia y 4 con la amortiguación del tema. Con el GLP-1 fuera del lazo glucosa–insulina, ninguna (J21).
  4. **Toda persona con metformina sale con el lactato «↑»**, como en una enfermedad grave; los ensayos no ven diferencia (J8).
  5. **Los tres fármacos «que no dan hipoglucemia», juntos, la dan**: −0,23 en el sano y −0,20 en una tipo 2 leve, sin aviso (J7).
  6. **La enfermedad renal no actúa en «Días»**, y el caso 28b solo sale en estado estable con el estrés girado para siempre (HbA1c +0,50). El estrés agudo tiene que ser desencadenante de «Horas» (J3).
  7. **«Euglucémica» tiene dos cortes** (0,4 en el aviso, 0,15 en el mapa de la rama) y **el segundo grado de hipoglucemia no es «grave»**: grave es la que necesita ayuda de otra persona (J15, J16).
  8. **El techo del glucagón de rescate no es una lección**: en los ensayos resuelve la hipoglucemia, y en el modelo también cuando la insulina no es mucha (de −0,35 a −0,11) (J12).
  9. **El tope del glucógeno del caso 38 no está declarado** (J18).
- **Se confirman tal cual** F1 (peso 2 de la insulina), F3 (el cambio de motor), F4 (la 458), F10 (las cetonas sin inercia, como límite), P10 (la 443 en 2) y el caso 43.
- **Un solo cambio de motor** (J1), opcional por tema. Lo demás son listas, pesos, casos y textos.
- **Fuentes nuevas, cotejadas:** 24 frases de 16 artículos (apartado 10).
- **Propongo 29 decisiones** (J1–J29), mis respuestas a P1–P20 y seis supuestos para Edu (S1–S6), al final.
- **Las instantáneas no cambian**: los casos 1–15 dan diferencia 0 con todo lo de esta revisión aplicado en el prototipo.

## Cómo lo he comprobado

- **Prototipo.** Copia del prototipo de la propuesta (`/tmp/claude-0/g6b/`) fuera del repositorio, con el motor real (`simular` de `src/motor/motor.ts`) y el modelo de la rama (`glucemia`, base de la fase G3c), los pesos de la v0.2 (458 en 0,25; 460 en 0,2; 461 en 0,5; 466 en 8; 443 en 2; 414 en 0,6) y los tratamientos de base emulados como en la propuesta (tipo `causa`). **Reproduce la tabla de la propuesta** (casos 16–44, con dos decimales) y los casos 1–15 dan diferencia 0.
- **Variantes.** Encima, una función que cambia relaciones, listas y pesos, para probar cada alternativa de este documento. Los números entre paréntesis son valores del modelo (−1 a +1). **No son una calibración**: dicen qué sale solo y qué no.
- **Convergencia.** Una rejilla que la propuesta no tenía: 8 pacientes (sano, tipo 2, tipo 1, resistencia 0,5, déficit 0,5, enfermedad renal, ayuno y estrés) × las 31 combinaciones de los cinco tratamientos de base × dos dosis × «Días» y estado estable × amortiguación 0,1, 0,15 y 0,2 (**2976 simulaciones**), y 1200 al azar con tres semillas, la mitad en «Horas».
- **Fuentes.** Las 60 frases de la propuesta, vueltas a cotejar con `/tmp/claude-0/g1s/cotejar-g1.mts` (E-utilities, `NODE_USE_ENV_PROXY=1`): **60 de 60 en el resumen de PubMed** (cuento 38 artículos distintos, no 35). Y **24 frases nuevas de 16 artículos (15 que no estaban en la bibliografía), 24 de 24** (apartado 10).

## 1. La escala «Horas»

### 1.1 P1: los tratamientos de base, en la partida. Confirmado [MOTOR] (J1)

He repetido la cuenta de F3 con el prototipo montado como en la natremia y la insuficiencia cardíaca (todo tratamiento encima): la tipo 1 con insulina basal 0,7 en «Horas», sin nada más, sale con la **HbA1c en +0,55** (la del debut) y el glucógeno en −0,32, y el glucagón de rescate del caso 22 sube la glucosa 0,08 (de −0,55 a −0,48). Con los tratamientos de base en la partida, «Horas» sin nada encima es el estado estable del paciente tratado (glucemia +0,06, HbA1c +0,06, glucógeno −0,07) y el rescate funciona. No hay otra forma de enseñar al paciente tratado en «Horas».

La insuficiencia cardíaca eligió lo contrario (J4 de su revisión) porque allí el caso de «Horas» es el paciente que llega sin tratar y se le pone el tratamiento. Aquí el paciente de «Horas» **ya vive con su insulina**: es otra pregunta, y por eso tiene que ser una opción del tema, no del motor.

- **Principal.** Opción del tema `horas.tratamientosEnPartida: true` (mejor que `encima: 'soloHoras'`: dice lo que hace). Con ella, `encimaDeHoras` lleva solo los tratamientos **«solo en Horas» según el dato**, con la misma regla que ya usa `ejerciciosSoloEnHoras` (alguna relación de suma y todas con `hasta: 'horas'`: una función gemela, `tratamientosSoloEnHoras`), más los desencadenantes y el ejercicio de «Horas». Tests: (a) la natremia y la insuficiencia cardíaca no la declaran y sus cuatro instantáneas no cambian; (b) en la glucemia, «Horas» crónica sin nada encima da el estado estable con los mismos tratamientos (diferencia < 1e-9) en la tipo 1 con basal y en la tipo 2 con cada fármaco; (c) los cuatro «solo en Horas» salen del dato y coinciden con lo que marca la interfaz.
- **Dos consecuencias que hay que escribir** (fase G6c): en «Horas», girar un tratamiento de base **cambia la partida** (el paciente «ya lo tomaba»), no «lo empieza hoy». La nota de «Horas» lo dice, y las cinco ruedas de base llevan en «Horas» la marca «en la partida», como las cuatro de rescate llevan «solo en Horas». Y la comparación «partida → final» de los valores orientativos (fase G8) parte del paciente tratado.
- **Alternativa:** J4 como en la insuficiencia cardíaca. No sirve (F3).

### 1.2 P2: la partida por defecto, la crónica (J2)

De acuerdo. Las lecciones más usadas de «Horas» (comida, bolo, hipoglucemia, rescate) son del paciente de siempre. La cetoacidosis (casos 24–26) se enseña desde la aguda y obliga a mover el interruptor: los casos lo llevan en su enlace (`pa=aguda`), como en la natremia. Nombres: «Su día a día (estado estable)» y «Desde hace unos días (debut o descompensación)»; «enfermedad» en el nombre se confunde con la rueda de estrés (1.3).

### 1.3 P15: el estrés agudo tiene que ser desencadenante de «Horas» [MODELO] (J3)

Aquí cambio la opción principal de la propuesta. El motivo es un dato de la base que la propuesta no dice: **la enfermedad renal no actúa en «Días»** (la 41 es de estado estable). Lo he comprobado: el caso 31 en «Días» da exactamente lo mismo con la enfermedad renal y sin ella, y el 28b también.

Consecuencia: la combinación que más importa en clínica, **un paciente crónico (enfermedad renal, su fármaco de siempre) al que le llega una enfermedad aguda**, hoy solo se puede montar en estado estable con el estrés girado «para siempre». Es lo que hace el caso 28b de la propuesta, y sale con la **HbA1c en +0,50** por una infección: una analítica imposible. Lo mismo le pasa a los «días de enfermedad» de la tipo 1 tratada si se quiere ver sobre su estado estable.

Con `horas.desencadenantes: ['comida', 'estresAgudo']` (sin tocar el motor: es la lista de J3 de la insuficiencia cardíaca), en «Horas» el estrés deja de ir en la partida y se pone encima, como la fibrilación allí:

| Caso | Como en la propuesta | Con el estrés como desencadenante («Horas», crónica) |
| --- | --- | --- |
| 28b · tipo 2, metformina, enfermedad renal y estrés 1 | Estable: lactato +0,52, bicarbonato −0,24, **HbA1c +0,50** | Lactato +0,52, bicarbonato −0,24, **HbA1c +0,21** (la del paciente) |
| 44 · tipo 1 con basal 0,7 y estrés 1 | «Días»: glucemia +0,51, cetonas +0,351, HbA1c 0 (en «Días» no hay) | Glucemia +0,53, cetonas +0,351, **HbA1c +0,06** (la del paciente tratado) |
| Sano con estrés 1 | «Días»: glucemia +0,35 | +0,35 (igual) |
| Tipo 1 sin insulina con estrés, partida aguda | Glucemia +0,76, cetonas +0,70 | +0,77 y +0,70 (igual) |

No se pierde nada: en «Minutos», «Días» y estado estable el estrés sigue como hoy (los casos 9–11 no cambian; «Horas» no existía). Y el nombre de la rueda lo pide: «Estrés **agudo**».

- **Principal:** el estrés agudo, desencadenante de «Horas». Los casos 28b y 44 pasan a «Horas» con la partida crónica (apartado 5). La interfaz lo marca en «Horas» como la comida: «lo que empieza ahora».
- **Alternativa:** dejarlo en la partida (propuesta) y aceptar el caso 28b con la HbA1c de una infección eterna, dicho en su «Qué mirar».

### 1.4 La 498 se le escapa a la 402: la tipo 1 segrega insulina al comer [MODELO] (J4)

Es un fallo del prototipo, no de pesos. La 402 (déficit ⊗ 403, 404, 405 y 411) apaga la respuesta de la célula β perdida, también la de las incretinas de la comida (404). La comida de «Horas» entra por una relación nueva, la **498**, que **no está en la lista de la 402**. Resultado: en «Horas», la tipo 1 con déficit 1 responde a la comida con insulina propia.

| Tipo 1 con basal 0,7, «Horas» | Propuesta | Con la 498 en la lista de la 402 |
| --- | --- | --- |
| Caso 17 (comer sin el bolo): secreción · insulina · péptido C | −0,60 · **+0,33** · −0,81 | −0,80 · −0,01 · −0,90 (los de su partida) |
| Caso 17: glucemia · glucosuria | +0,53 · +0,17 | **+0,71 · +0,41** |
| Caso 18 (con la rápida 0,4): glucemia | +0,17 | **+0,32**; con la rápida 0,6, +0,17 |
| Tipo 1 sin insulina que come, partida aguda: cetonas | +0,57 (bajan al comer) | +0,63 (no bajan) |

La pista estaba en la propia tabla de la propuesta: el péptido C de los casos 17 y 18 es −0,81 y el de su partida, −0,90. La 497 no tiene este problema (va a la glucemia).

- **Principal:** la 498 entra en la lista de la 402 (ver J5). Los casos 17 y 18 se rehacen: el bolo que cubre una comida grande pasa de 0,4 a **0,6**, y el caso 17 queda en «↑↑» con margen (0,21 en vez de 0,03) y con glucosuria «↑». Test: en la tipo 1 con déficit 1, comer en «Horas» no mueve la secreción ni el péptido C (±0,01).
- **Alternativa:** ninguna; sin esto la lección «sin bolo, la comida se queda en la sangre» sale a medias.

### 1.5 Lo demás de «Horas»

- **`horizonteHoras` 0,2 y paso 0,005:** de acuerdo. El glucógeno se mueve en el horizonte y eso se nota en el rescate (2.6).
- **La comida como desencadenante con la 497 y la 498 (P6):** de acuerdo con la opción limpia de C2. Pido **atar con test 497 = 431 y 498 = 404** tal como queden calibradas (hoy 1,1 y 0,4): son la misma comida en dos escalas. Sano tras comer: +0,20 en «Minutos» y +0,24 en «Horas», coherente.
- **«Horas» es el final de esas horas**, no una película: de acuerdo, y hay que decirlo en la nota de la escala porque tres lecciones de esta fase son de tiempo (el bolo, el glucagón que se agota, las cetonas que tardan). Ver los límites (apartado 7).

## 2. Los nueve tratamientos y su mecanismo

### 2.1 Insulina basal y rápida (450, 451) y C40 (452, 453) (J9, J10)

- **Suma sobre «Insulina» y no sobre la secreción: correcto.** Es lo que separa el péptido C de la insulina (lección 1) y lo que hace que la insulina inyectada no baje cuando baja la glucosa (lección 2). El peso 2 es el de G13 y G21a: lo confirmo (tipo 1 con basal 0,7: +0,06; 0,6: +0,22; 0,8: −0,12).
- **La rueda no dice «dosis plena».** Con el peso 2, la tipo 1 queda repuesta en 0,7; una comida grande pide un bolo de 0,6 (J4); 1 es una sobredosis en casi todos los casos. La etiqueta «sin · dosis plena» de los otros fármacos aquí engaña: la insulina no tiene dosis plena, se ajusta. [TEXTO] Etiquetas de las dos insulinas: **«sin · dosis alta»**, y la ficha dice dónde está cada cosa («0,7 repone lo que falta en la tipo 1 de este simulador»). La dosis de «T1B» va como constante con nombre (`DOSIS_BASAL_T1`), como `DOSIS_ASA_FE_CONSERVADA` en la insuficiencia cardíaca.
- **Atar con test 450 = 451 y 452 = 453.** La propuesta lo dice con palabras («se diferencian por la escala, no por su curva») y la frase es la misma (30929185: «all insulins have the same mechanism of action at the target tissue level»). Si la calibración las separa, la lección «misma insulina, otro horario» deja de ser cierta en el modelo.
- **C40 (P3): sí, con 0,3 y desde los dos nodos de insulina inyectada.** La frase es buena y es justo de este caso (20811038: personas con tipo 1 e insulina infundida). He comprobado lo que dice la propuesta: sin C40 la tipo 1 tratada queda en +0,16 («↑») y la diferencia con el sano en la hipoglucemia baja de 0,29 a 0,17. Dos cosas que hay que saber: (a) queda una asimetría que es de estructura y se acepta: la insulina propia que llega por la sangre no frena la célula α por esta vía (lo hace la 412, desde el islote), y por eso con una sulfonilurea el glucagón se frena por la 412 y no por C40; (b) el caso 16 debe llevar la regla «cetonas fuera de la franja **también sin C40**» como test de estructura (hoy +0,12), para que C40 no vuelva a ser lo que sostiene las cetonas.
- **Un efecto que sale solo y es cierto:** un fármaco que baja la glucosa añadido a la tipo 1 con su insulina de siempre da hipoglucemia (tipo 1 con basal 0,7 más iSGLT2: −0,23; más metformina: −0,15), porque en la tipo 1 nada amortigua: la insulina no baja y el glucagón no sube. En la clínica, al añadirlos se baja la insulina. Vale como nota de interacción de la fase G8.

### 2.2 Metformina (454–456): el lactato está mal de escala [MODELO] (J8)

- **454 (frena la gluconeogénesis): correcto**, con su frase (32897388). Sano con metformina, −0,07 y sin aviso; la tipo 2 baja 0,12.
- **455 (lactato) con 0,2 enseña algo que no es cierto.** Con ese peso, **toda** persona con metformina tiene el lactato en «↑» (+0,20), casi lo mismo que una enfermedad aguda grave (estrés 1: +0,22). Los ensayos dicen lo contrario: «There was no difference in lactate levels, either as mean treatment levels or as a net change from baseline, for metformin compared to non-metformin therapies» (20393934, revisión Cochrane, 347 estudios). Y con enfermedad renal leve o moderada, tampoco sube de forma apreciable (25536258: «lactate concentrations are not substantially increased when used in patients with mild to moderate chronic kidney disease»). La 26773926 (sube según su concentración) es cierta como mecanismo, pero a dosis normales no se ve.
- **Lo que propongo:** la 455 a **0,1** y la 456 (TFG ⊗ 455) a **3**. Probado:

| | Propuesta (455 en 0,2; 456 en 1) | 455 en 0,1; 456 en 3 |
| --- | --- | --- |
| Caso 27 (tipo 2 con metformina): lactato | +0,20 «↑» | **+0,10 «=»** |
| Caso 28a (con enfermedad renal 1): lactato · bicarbonato | +0,34 · 0 | +0,32 «↑» · 0 |
| Con enfermedad renal 0,5: lactato | +0,28 | +0,23 |
| Caso 28b (y estrés 1): lactato · bicarbonato | +0,52 · −0,24 | +0,51 «↑↑» · **−0,21 «↓»** |
| Metformina y estrés sin enfermedad renal: lactato · bicarbonato | +0,40 · −0,01 (al filo) | +0,32 · 0 |
| Enfermedad renal y estrés sin metformina (28c): bicarbonato | 0 | 0 |

  La lección queda mejor: la metformina sola no sube el lactato; con el riñón enfermo, sí; y la acidosis pide además el segundo golpe. Y desaparece el filo de «metformina y estrés sin enfermedad renal», que con la propuesta ya pasa el umbral de la 443 por 0,004 (bicarbonato −0,01): una acidosis láctica que empieza sin enfermedad renal.
- **443 de 1 a 2 (P10): de acuerdo.** La alternativa 1,5 deja el caso 28b en −0,16 (margen 0,01): no. Aviso para la fase G7: con la 443 en 2, un lactato de ejercicio por encima de +0,4 baja el bicarbonato el doble que hoy; es fisiología (el ejercicio intenso lo baja), pero hay que mirarlo al calibrar la sesión.
- **Las cetonas del sano con metformina** (+0,07): de acuerdo con G21d; la regla «< 0,15» se queda como test.

### 2.3 iSGLT2 (457–459): falta que dependa de la glucosa filtrada [MODELO] (J7)

- **457 y 458 (P4).** Acepto que la 458 se quede en 0,25: con la 435 en 0,3 la vía física sola baja la tipo 2 a +0,30 (lo he repetido: con la 458 quitada y la 457 en 0,6, +0,28 y la glucosuria del sano en +0,54). Pero la 458 **es la misma glucosa que la 457, contada dos veces** (su frase lo dice: «lower glycemia by enhancing urinary glucose excretion»). Hay que escribirlo así en su explicación y en `calibracion.md`: «va aparte porque la 435 está calibrada para la poliuria del debut (G12)». No es un supuesto; es una decisión de calibración declarada.
- **Lo que falta.** En la propuesta el iSGLT2 saca la misma glucosa con la glucemia que sea: glucosuria +0,38 en el sano, en la tipo 2 y en la hipoglucemia. La fuente que ya tiene la relación dice otra cosa, y es justo por lo que no dan hipoglucemia: «their risk of causing hypoglycaemia is low because they naturally stop working when the filtered glucose load falls below ∼80 g/day and they do not otherwise interfere with metabolic counterregulation» (27878313), y «The amount of glucose excreted in the urine depends on both the level of hyperglycaemia and the glomerular filtration rate» (25488697). La 459 pone la filtración; falta la glucosa.
- **Propuesta:** un `modula` nuevo, **glucemia ⊗ 457 y 458, con `soloNegativo`** (número 464, que J5 deja libre): por debajo de lo normal el iSGLT2 pierde efecto; por encima no cambia nada, así que los casos de la tipo 2 no se mueven. Con intensidad 5: sano con iSGLT2, −0,07 con glucosuria +0,26 (antes −0,10 y +0,38); la tipo 1 tratada con iSGLT2, −0,10 (antes −0,23); casos 35, 36, 37 y 38, iguales.
- **Y una regla nueva, con test, que la propuesta no tiene:** *sin insulina ni sulfonilurea, ninguna combinación de metformina, iSGLT2 y agonista de GLP-1 lleva la glucemia a la zona de hipoglucemia.* Hoy no se cumple:

| Metformina + iSGLT2 + GLP-1, dosis plena | Propuesta | Con el paquete de esta revisión (J5–J8) |
| --- | --- | --- |
| Sano | **−0,23** (zona «Hipoglucemia» del mapa, sin aviso) | −0,17 |
| Tipo 2 leve (resistencia 0,5, déficit 0,2) | **−0,20** | −0,12 |
| Tipo 2 (resistencia 1, déficit 0,3) | −0,08 | −0,02 |
| Sano con GLP-1 e iSGLT2 | −0,17 y **no converge** | −0,13, converge |

  Los tres «no dan hipoglucemia» en sus fichas y la tipo 2 leve con los tres es un paciente real. La regla que pido a la fase G6b: **≥ −0,13 en la tipo 2 y en la tipo 2 leve**; el sano con los tres (que no es un paciente) queda como límite declarado si no cabe.
- **459 (TFG ⊗ 457 y 458): correcto.** El caso 36 enseña bien que con el riñón enfermo baja la mitad.
- **La cetoacidosis euglucémica**: ver 4.3 y los casos 37 y 38.

### 2.4 Agonista de GLP-1 (460–462): tres cambios [MODELO] (J6)

Es el tratamiento que peor queda en la propuesta. Tres hallazgos, los tres con el motor:

1. **Quita la cetoacidosis.** Tipo 1 sin insulina con GLP-1: cetonas de **+0,63 a 0,00** y bicarbonato de −0,63 a 0; glucagón de +0,29 a −0,19. La 461 es una suma de −0,5 sobre el glucagón, pasa por encima de lo que lo sube en la tipo 1 (la 412) y, con el glucagón por debajo de lo normal, la 439 cierra la cetogénesis. La tipo 1 con poca insulina (basal 0,2) y GLP-1 también sale sin cetonas. Es el mensaje contrario al que hay que dar: en la tipo 1 el GLP-1 no sustituye a la insulina.
2. **Empeora la hipoglucemia de la insulina y de la sulfonilurea por el mecanismo equivocado.** Sano con sulfonilurea: −0,27; con GLP-1 además, **−0,35** (pasa al segundo grado), con el glucagón en −0,24 en plena hipoglucemia. La frase de la propia relación dice que frena el glucagón «at hyper- or euglycemia», y el estudio que lo midió encontró lo contrario de lo que hace el modelo: «Glucagon was suppressed in the exenatide arm during euglycemia and higher than placebo during hypoglycemia» (15331551).
3. **La 460 (GLP-1 ⊗ 403) sigue sin converger, también con la 414 en 0,6.** Ver el apartado 6: de las 25 simulaciones que no convergen de mi rejilla, 24 llevan el GLP-1 en una persona sin resistencia.

Y una observación docente: con la 460 en 0,2, **el GLP-1 no sube la insulina en ningún caso** (caso 34: insulina +0,03 frente a +0,11 sin él; caso 33: +0,50 frente a +0,56). «Potencia la insulina que pide la glucosa» no se ve en ninguna parte.

**Lo que propongo** (probado; números en el apartado 5):

- **460: GLP-1 ⊗ 404 y 498** (las relaciones del efecto incretina de la comida), no la 403. El agonista de GLP-1 *es* una incretina farmacológica, y la relación que el modelo ya tiene para «las incretinas potencian la insulina de la comida» es esa (29364588). No está dentro del lazo glucosa–insulina, así que no toca la convergencia; no hace nada en ayunas (sin hipoglucemia propia) ni sin célula β (la 402 ya modula la 404, y con J4 la 498). Con 0,5: tras la comida, la tipo 2 con GLP-1 tiene **casi la misma insulina con mucha menos glucosa** (+0,49 con +0,46, frente a +0,51 con +0,70), que es la forma honesta de enseñarlo.
- **461 dentro de la lista de la 402.** Sin célula β el GLP-1 tampoco frena el glucagón: la tipo 1 con GLP-1 queda **exactamente** como sin él (comprobado), y en la tipo 2 pierde efecto cuanto menos célula β queda, que es cierto en clínica. **Es un supuesto para Edu** (S1 del final): hay un estudio en contra (20207828: en la tipo 1 sin péptido C, el GLP-1 baja el glucagón en hiperglucemia). La ficha lo dice: «en la tipo 1 el simulador no le da efecto; en la realidad frena algo el glucagón, pero no sustituye a la insulina».
- **462 (vaciado gástrico): correcto.** Queda sobre la 431 y la 497.
- **El hallazgo 2 no lo he podido arreglar del todo y queda como límite con test.** Lo correcto sería que el GLP-1 potenciara la 411 (la célula α lee más la glucosa: frena más con la glucosa alta y deja subir el glucagón con la baja, como en 15331551). Lo he probado: con 461 en 0,3 y GLP-1 ⊗ 411 en 1, todo sale como en las fuentes (sano con sulfonilurea y GLP-1, −0,28 frente a −0,27 sin él; sano con los tres fármacos, −0,13), **pero no converge con amortiguación 0,2** (14 de 2976, todas con 0,2 y con el GLP-1 en una persona sin resistencia; con 0,1 y 0,15, todas). Con pesos más bajos (0,5 y 0,7), tampoco. **Principal:** la 461 como suma, entre 0,4 y 0,5, con un test de límite (*el GLP-1 añadido a la insulina o a la sulfonilurea no baja la glucemia más de 0,15*; hoy, 0,10 en el sano con sulfonilurea y 0,12 en la tipo 2 leve con sulfonilurea, que pasa de −0,05 a −0,17) y sin ninguna frase en las fichas que diga que el GLP-1 quita la defensa del glucagón. **Alternativa:** GLP-1 ⊗ 411 (número 467, libre con J5) si la fase G6b encuentra pesos que converjan en toda la banda. El resultado clínico del límite no es falso (añadir un GLP-1 a una sulfonilurea da más hipoglucemias y por eso se baja la dosis de la sulfonilurea); lo que no es cierto es el camino por el que sale en el modelo.

### 2.5 Sulfonilurea (463–465) (J11)

- **Estructura correcta**: suma sobre la secreción, sin pasar por la glucosa (por eso da hipoglucemia), apagada por el déficit y multiplicada por la filtración baja. Lo mejor del modelo sale solo: en la hipoglucemia de la sulfonilurea **el glucagón no responde** (caso 31: +0,11) porque la insulina del islote lo frena (412), que es exactamente 11916913.
- **464 (déficit ⊗ 463):** en vez de un `modula` nuevo con el mismo peso que la 402, la 463 entra en la lista de la 402 (J5): es la misma célula β.
- **465 (TFG ⊗ 463):** la frase (2645125) sostiene «la enfermedad renal prepara la hipoglucemia», no el mecanismo. Se acepta como está; el texto de la ficha tiene que decir que depende del fármaco (más con glibenclamida, que se acumula; menos con gliclazida: 27426428) y no «todas por igual».
- **El filo del caso 29** (margen 0,009) y el sano con sulfonilurea: ver 5.3.

### 2.6 Glucagón de rescate (466, 467): el techo no es una lección [MODELO] (J12)

- **La estructura es la buena**: va a la glucogenólisis y no al nodo «Glucagón», para que el depósito vacío lo apague (419) y la insulina alta lo frene (415). Las dos cosas están en las fuentes (27797928, 29393039). Como en 2.5, la 466 entra en la lista de la 419 (J5) y la 467 queda libre.
- **Pero «sube la glucosa y saca de lo peor, sin sacar de la hipoglucemia» no se puede enseñar como lección.** En los ensayos el glucagón resuelve la hipoglucemia por insulina: «All NG- and IMG-treated patients achieved treatment success» (32115879; éxito: glucosa ≥ 70 mg/dL o subida ≥ 20 mg/dL en 30 minutos). Lo que el modelo tiene es un techo de estructura (el hígado solo pasa 0,3 de la glucogenólisis) y hay que tratarlo como límite, no como contenido.
- **Y el techo solo aparece porque el caso 19 es muy hondo.** Dosis-respuesta con la 466 en 8:

| Hipoglucemia de partida (tipo 1 con basal 0,7) | Sin rescate | Con glucagón | Con glucosa oral 1 |
| --- | --- | --- | --- |
| Rápida 0,2 | −0,29 | **−0,04** | +0,17 |
| Rápida 0,25 | −0,35 | **−0,11** (fuera de la hipoglucemia) | +0,10 |
| Rápida 0,3 | −0,41 | −0,17 | +0,02 |
| Rápida 0,4 (caso 19) | −0,50 | −0,27 | −0,10 |

  Con una hipoglucemia de −0,35 (ya en el segundo grado) el glucagón **saca de la hipoglucemia**; con mucha insulina encima, no del todo. Eso es justo lo que dice 29393039 («impaired during high blood levels of insulin»). **Propuesta:** el caso 22 en dos filas, 22a (rápida 0,25: sale) y 22b (rápida 0,4: mejora pero sigue baja, «con mucha insulina encima no basta: después, comer y vigilar»), y el caso 23 con la misma rápida 0,25 (depósito vacío: −0,48 con y sin glucagón, idénticos).
- **El glucógeno cae demasiado.** Una dosis de glucagón deja el depósito en **−0,70** (de +0,12), y con un tercio de la dosis, en −0,54. Un miligramo de glucagón no vacía el hígado. Viene del ritmo de la 421, que está calibrado para el ayuno de «Días», y no tiene arreglo barato. Además, la propuesta espera «glucógeno ↓» y −0,70 es «↓↓». **Propuesta:** la celda del caso 22 es «glucógeno más bajo que en el 19», sin flecha; el texto dice «gasta parte del depósito», nunca «lo vacía»; y va a los límites.
- **466 en 8:** de acuerdo como peso de partida (con 4, el rescate desde −0,35 se queda en −0,24).

### 2.7 Glucosa oral e intravenosa (468, 469) (J13)

- **Correctas.** Sumas sobre la glucemia, solo en «Horas», con sus frases.
- **La escala de la rueda de glucosa oral.** Con la 468 en 0,6, la rueda en 1 sube la glucosa de la tipo 1 tratada +0,43, dos tercios de lo que sube una comida grande sin bolo (+0,66, ya con J4): eso no son 15 g. Propuesta: la rueda va de «sin» a **«dos tomas (30 g)»**, con **0,5 ≈ 15 g**. Y entonces la regla de los 15 se ve sola en el caso 21: con la hipoglucemia del caso 19, una toma (0,5) deja −0,31 («sigue baja: repetir») y dos (1), −0,10. Las cifras en gramos son anclas de la fase G8: **supuesto para Edu** (S3).
- **Glucosa intravenosa (P7): se queda.** Es la que deja montar los casos 25 y 26.

### 2.8 Lo que queda fuera (P14)

De acuerdo: inhibidores de la DPP-4, pioglitazona, premezclas, bombas, duales, acarbosa, meglitinidas, bicarbonato, potasio y suero. Una frase en la ficha del agonista de GLP-1 para los duales (tirzepatida), porque los alumnos los van a ver.

## 3. Las relaciones, una a una

| # | Relación | Signo | Escala | Respaldo de la frase | Veredicto |
| --- | --- | --- | --- | --- | --- |
| 450 | Insulina basal → Insulina | + ✓ | Minutos ✓ | 30929185 (perfil de 24 h), 27196896 (péptido C) ✓ | **Aprobada**; atada a la 451 |
| 451 | Insulina rápida → Insulina | + ✓ | Horas ✓ | 30929185, 28183452 ✓ | **Aprobada** |
| 452, 453 | Insulina inyectada → Glucagón | − ✓ | Como la 450 y la 451 ✓ | 20811038 ✓ (en tipo 1 con insulina infundida) | **Aprobadas** (C40); atadas entre sí |
| 454 | Metformina → Gluconeogénesis | − ✓ | Minutos ✓ | 32897388 ✓ | **Aprobada** |
| 455 | Metformina → Lactato | + ✓ | Minutos ✓ | 26773926 ✓ (mecanismo); **añadir 20393934** (a dosis normales no se ve) | **Peso a 0,1** (J8) |
| 456 | TFG ⊗ 455 | − con `soloNegativo` ✓ | — | 26773926 ✓; **añadir 25536258** | **Peso a 3** (J8) |
| 457 | iSGLT2 → Glucosuria | + ✓ | Minutos ✓ | 33190567 ✓ | **Aprobada** |
| 458 | iSGLT2 → Glucemia | − ✓ | Minutos ✓ | 33190567, 24463454 ✓ | **Aprobada como doble cuenta declarada** de la 457 (J7) |
| 459 | TFG ⊗ 457 y 458 | + ✓ | — | 27878313, 26511213 ✓; **añadir 25488697** | **Aprobada** |
| 460 | GLP-1 ⊗ … | + ✓ | — | 33068776 ✓, **29364588** | **Sobre la 404 y la 498, no la 403** (J6) |
| 461 | GLP-1 → Glucagón | − ✓ | Minutos ✓ | 33068776 ✓ («at hyper- or euglycemia»); **añadir 15331551** | **Dentro de la lista de la 402**; 0,4–0,5; límite con test (J6) |
| 462 | GLP-1 ⊗ 431 y 497 | − ✓ | — | 33068776 ✓ | **Aprobada** |
| 463 | Sulfonilurea → Secreción | + ✓ | Minutos ✓ | 15200348, 11916913 ✓ | **Aprobada**; en la lista de la 402 |
| 464 | ~~Déficit ⊗ 463~~ | — | — | — | **Sobra** (J5). El número, para **glucemia ⊗ 457 y 458** (27878313, 25488697) |
| 465 | TFG ⊗ 463 | − con `soloNegativo` ✓ | — | 2645125 (la situación, no el mecanismo) | **Aprobada**, con el matiz en la ficha |
| 466 | Glucagón de rescate → Glucogenólisis | + ✓ | Horas ✓ | 12626323, 21824265, 35775070 ✓; **añadir 32115879** | **Aprobada**; en la lista de la 419 |
| 467 | ~~Glucógeno ⊗ 466~~ | — | — | — | **Sobra** (J5). El número queda libre (o para GLP-1 ⊗ 411, alternativa de J6) |
| 468 | Glucosa oral → Glucemia | + ✓ | Horas ✓ | 35775070, 41821607 ✓ | **Aprobada**; escala de la rueda (J13) |
| 469 | Glucosa intravenosa → Glucemia | + ✓ | Horas ✓ | 35775070, 2645125 ✓; **añadir 21255074** | **Aprobada** |
| 497 | Comida → Glucemia | + ✓ | Horas ✓ | 3524617 ✓ | **Aprobada**; atada a la 431 |
| 498 | Comida → Secreción | + ✓ | Horas ✓ | 29364588 ✓ | **Aprobada**; atada a la 404 y **en la lista de la 402** (J4) |
| 443 | Lactato → Bicarbonato, de 1 a 2 | — | — | — | **Aprobada** (P10) |
| 414 | Glucemia → Adrenalina, de 1 a 0,6 | — | — | — | **Aprobada, pero no basta** (apartado 6) |

**P5: ampliar las listas, no crear moduladores gemelos (J5).** La propuesta prefería no tocar la 402 ni la 419. Pero J4 obliga a tocar la 402 de todos modos (la 498), y un `modula` nuevo «con el mismo peso que la 402» es la misma relación escrita dos veces, con un test más para que no se separen. Propongo: **lista de la 402 = 403, 404, 405, 411, 498, 463 y 461; lista de la 419 = 416, 417 y 466.** Cada una añade los PMID y la frase del tratamiento que cubre (15200348 y 19729529 en la 402; 27797928 y 29393039 ya están o se añaden a la 419). Las dos relaciones son solo de este tema y la instantánea de los casos 1–15 compara valores, no listas: **diferencia 0, comprobado** con el paquete entero. Quedan libres dos números del bloque (464 y 467), que es justo lo que hace falta para J7 y deja uno de reserva.

## 4. Avisos

### 4.1 Hipoglucemia: los umbrales, bien; el nombre del segundo grado, no [MODELO] [TEXTO] (J15)

- **Umbrales −0,15 y −0,3 (P18): de acuerdo.** Corresponden a 70 y 54 mg/dL con las anclas de C15, y en «Horas» los dos se alcanzan (G21b hablaba del estado estable). La condición «con insulina o sulfonilurea ≥ 0,15» es correcta.
- **El segundo grado no se puede llamar «grave».** En la clasificación que usan hoy los ensayos, el número separa el nivel 1 del nivel 2, y **grave (nivel 3) no es un número**: es la hipoglucemia que necesita la ayuda de otra persona («level 1 (54-69 mg/dL), level 2 (<54 mg/dl), or level 3 (any hypoglycemic episode characterized by altered mental and/or physical functioning requiring assistance)», 42383405; «a hypoglycemic episode requiring the assistance of another person», 27766794). El simulador no sabe si la persona está consciente. Si el aviso dice «grave» a −0,3, el alumno aprende que con 50 mg/dL se pone glucagón, y una persona con 50 mg/dL que habla y traga se trata con glucosa por boca.
- **Principal:** dos grados con estos nombres y textos (para la revisión de textos de la fase G6c):
  1. **«Hipoglucemia»** (≤ −0,15): «Glucosa baja con un fármaco que la baja (insulina o sulfonilurea). Si está consciente y puede tragar: 15 g de glucosa, medir a los 15 minutos y repetir si sigue baja; después, algo de comer. No se empieza ni se sigue el ejercicio hasta que se recupere. Con muchos años de diabetes o hipoglucemias repetidas, los síntomas pueden faltar.»
  2. **«Hipoglucemia importante»** (≤ −0,3, por debajo de 54 mg/dL): «Glucosa muy baja. Si está consciente y traga, glucosa ya, y no se le deja solo. Si está confuso, no puede tragar o pierde el conocimiento, es una hipoglucemia grave: nada por boca, de lado, glucagón si lo lleva y 112. Con una sulfonilurea puede repetirse durante horas.»
- **Test nuevo:** en toda la batería, zona «Hipoglucemia» del mapa ⇒ aviso (ningún caso con la glucemia ≤ −0,15 sin insulina ni sulfonilurea; es la regla de J7 vista desde el aviso).
- **Alternativa:** un solo grado en esta fase y el segundo en la fase G8, con las anclas.

### 4.2 Cetosis con iSGLT2

De acuerdo con la condición (cetonas ≥ 0,15 con iSGLT2 ≥ 0,15, sin cetoacidosis) y con las fuentes. Al texto le añadiría los otros síntomas que la persona cuenta en una consulta: «náuseas, vómitos, dolor de barriga, cansancio que no es el suyo o respiración rápida». El sano con iSGLT2 queda a 0,04 de este aviso en la propuesta (cetonas +0,11) y a 0,08 con J7 (+0,07).

### 4.3 Cetoacidosis y cetoacidosis euglucémica: el mapa y el aviso dicen cosas distintas [MODELO] (J16)

- **Atado a `CETONAS_ACIDOSIS`: bien, y mejor aún si no se repite la condición.** `mapaGlucosaCetonas(v).cetoacidosis` ya es «cetonas ≥ `CETONAS_ACIDOSIS` y bicarbonato ≤ −0,15». El aviso debe **llamar a esa función**, no volver a escribirla: así no hace falta el test de «usan la misma constante».
- **El corte de «euglucémica» no es el mismo en los dos sitios.** El aviso de la propuesta usa glucemia < 0,4. El mapa de la rama (`nombreMapa`) llama «Cetoacidosis con glucosa normal» solo con la glucemia < 0,15. En el caso 37 (glucemia +0,37) el aviso diría «cetoacidosis con la glucosa casi normal» y el mapa, al lado, «Cetoacidosis» a secas.
- **Y 0,4 no es el corte de las fuentes.** El criterio clásico es «plasma glucose concentration to be above 250 mg per dL» (15887449), y la euglucémica es la que no llega. Con las anclas de C15 (0,3 ≈ 140; 0,4 ≈ 180), 250 mg/dL cae hacia 0,5, que además es el corte de «↑↑».
- **Principal:** una constante en `mapa.ts`, `GLUCEMIA_CETOACIDOSIS_CLASICA = 0,5`, que usan el mapa y el aviso. Nombres del mapa: glucemia ≥ 0,5, «Cetoacidosis»; entre 0,15 y 0,5, **«Cetoacidosis con la glucosa poco alta»**; por debajo de 0,15, «Cetoacidosis con glucosa normal» (y «con glucosa baja», como hoy). El aviso euglucémico sale en las dos últimas. Ningún caso 1–15 cambia de nombre (los únicos con cetoacidosis son el 4 y el 11, con la glucemia en +0,62 y +0,74). Con esto el caso 37 pasa de 0,03 de margen a **0,13** y deja de depender del peso de la 458; el mismo paciente sin iSGLT2 (+0,57) queda fuera con 0,07. El ancla de 250 mg/dL en 0,5 es de la fase G8: **supuesto para Edu** (S4).
- **Alternativa:** 0,4 en los dos sitios (el umbral del riñón), con el caso 37 al filo.
- **Texto del aviso euglucémico:** «Cetoacidosis sin la glucosa muy alta. Con un iSGLT2, o con poca insulina y sin comer, la glucosa no avisa: lo que manda son las cetonas. Es una urgencia.»

### 4.4 Lo demás

- **P17 (aviso de acidosis láctica): no**, de acuerdo. Es rara, el modelo la saca con tres ruedas a la vez y el caso 28 la cuenta. Sí pido que «Qué mirar» del caso 28b diga la palabra.
- **Orden cuando coinciden dos:** primero el de hipoglucemia (es lo que se trata en el momento), después el de cetonas.
- **Una cetosis que hoy no tiene aviso y un fisioterapeuta debería ver:** la tipo 1 con su insulina y una enfermedad (caso 44: glucosa alta y cetonas altas, sin acidosis todavía). Es el «cuándo no empezar» de la fase G7 (C42), que usa las cetonas de reposo: no lo adelanto, pero el «Qué mirar» del caso 44 lo tiene que decir ya.
- **Expectativas:** `avisoHipoglucemia: 'no' | 'hipoglucemia' | 'importante'` y `avisoCetoacidosis: 'no' | 'cetosis-isglt2' | 'cetoacidosis' | 'euglucemica'`, con test en matriz, y **margen mínimo de 0,03** entre el valor del caso y el umbral de su aviso (es un titular: no puede aparecer o desaparecer con un retoque de pesos).

## 5. Los casos 16–44

### 5.1 Tabla

«Paquete» = J3–J8 aplicados sobre los pesos de la v0.2 (461 en 0,5 dentro de la 402; 460 sobre la 404 y la 498 en 0,5; glucemia ⊗ 457 y 458 en 5; 455 en 0,1 y 456 en 3; estrés como desencadenante). No es una calibración.

| N.º | Veredicto | Qué cambia | Valores (propuesta → paquete, si cambian) |
| --- | --- | --- | --- |
| 16 | **Bien** | Añadir el test «cetonas fuera de la franja también sin C40» | +0,06; péptido C −0,90 |
| 17 | **Cambia** (J4) | Glucemia ↑↑ con margen; glucosuria ↑; **péptido C e insulina iguales a los de su partida** | +0,53 → **+0,71**; glucosuria +0,17 → +0,41 |
| 18 | **Cambia** (J4) | Bolo de **0,6**. Celda: «glucemia ≤ +0,3, como el sano tras comer (R6), y al menos 0,3 más baja que en el 17; sin hipoglucemia». «= o ↑» no es una celda | Rápida 0,4: +0,32; **0,6: +0,17** |
| 19 | **Bien** | El aviso es el del segundo grado («importante», J15) | −0,50; glucagón +0,03; adrenalina +0,20 |
| 20 | **Bien** | — | −0,21; glucagón +0,18; diferencia con el 19, 0,29 |
| 21 | **Cambia** (J13) | Dos filas: una toma (0,5), sigue en hipoglucemia; dos (1), sale | 0,5: **−0,31**; 1: −0,10 |
| 22 | **Cambia** (J12) | 22a con rápida 0,25: **sale de la hipoglucemia**. 22b con rápida 0,4: sube 0,2 y sigue baja. Glucógeno «más bajo que sin rescate», sin flecha; glucogenólisis ↑↑ | 22a: −0,35 → **−0,11**. 22b: −0,50 → −0,27 |
| 23 | **Bien**, con la rápida de 22a | Con y sin glucagón, iguales; glucógeno en el tope (declarado) | −0,48 y −0,48 |
| 24 | **Bien**, con un límite que hay que escribir | En el modelo las cetonas se normalizan **antes** que la glucosa (con la rápida 0,6: cetonas +0,11 «=», glucemia +0,16 «↑»). En la clínica es al revés. Ver 7.1 | — |
| 25 | **Cambia** | Glucosa intravenosa **0,7** (con 0,5 queda a 0,015 del aviso). Añadir: **potasio al menos 0,3 por debajo del de sin tratar** (G-E24 se ve mejor aquí que en el 24) | −0,13 → **+0,03**; potasio −0,16 (sin tratar, +0,26) |
| 26 | **Bien** | — | +0,92; cetonas +0,63 |
| 27 | **Cambia** (J8) | **Lactato «=»** | Lactato +0,20 → **+0,10** |
| 28 | **Cambia** (J3, J8) | 28a (estable): lactato ↑, bicarbonato =. **28b en «Horas», crónica, con el estrés encima**: lactato más alto que en 28a (0,15) y bicarbonato ↓. Controles: 28c (sin metformina) y **28d (sin enfermedad renal)**, los dos con bicarbonato = | 28a +0,32. 28b: lactato +0,51, bicarbonato −0,21, HbA1c +0,21. 28d: +0,32 y 0 |
| 29 | **Al filo** | Ver 5.3 | 0,109 de diferencia |
| 30 | **Bien** | — | +0,20; insulina +0,67; péptido C 0,00 |
| 31 | **Bien, con otro nombre** | Solo se puede montar en estado estable (la enfermedad renal no actúa en «Días»: 1.3), y ahí el ayuno son semanas: «persona mayor con enfermedad renal que lleva semanas comiendo poco», no «se ha saltado una comida». Glucógeno en el tope, declarado | −0,19; péptido C +0,68; glucagón +0,11 |
| 32 | **Bien** | Sale por la lista de la 402 (J5): idéntico al 4 | — |
| 33 | **Cambia** (J6) | Añadir la celda que enseña la insulina: **«insulina no más de 0,1 por debajo de la de la misma comida sin GLP-1, con la glucemia al menos 0,15 más baja»** | Glucemia +0,70 → +0,46; insulina +0,51 → +0,49; glucagón −0,37 → −0,52 |
| 34 | **Bien** | Con el paquete queda al filo (0,106): lo calibra la 461 | +0,35 → +0,25; glucagón −0,32 |
| 35, 36 | **Bien** | No cambian con J7 (el `modula` solo actúa por debajo de lo normal) | +0,17; +0,23 |
| 37 | **Bien** (J16) | «Glucemia ↑ y < 0,5» | +0,37; cetonas +0,57; bicarbonato −0,53 |
| 38 | **Cambia**: dos filas | 38a, la de la propuesta (tipo 2, iSGLT2, ayuno, «Días»): cetosis con aviso de precaución. **38b, la euglucémica de la tipo 2**: lo mismo con el **déficit en 0,5** (tipo 2 de muchos años, con poca reserva). **El glucógeno llega al tope en las dos (−1,00) y la propuesta no lo declara** | 38a: +0,10; cetonas +0,31. 38b: **+0,22; cetonas +0,50; bicarbonato −0,38**; sin iSGLT2: +0,42; +0,38; −0,08 |
| 39 | **Bien** | Con J7, glucosuria algo menor | −0,10 → −0,07; glucosuria +0,38 → +0,26; cetonas +0,07 |
| 40 | **Cambia** (J8) | Lactato «=» | +0,20 → +0,10 |
| 41 | **Bien** | — | −0,09; glucagón −0,37 |
| 42 | **Cambia** | Insulina basal **0,4** (con 0,3 la glucemia queda a 0,01 del umbral del aviso). Con la sulfonilurea, «aviso de hipoglucemia» sin fijar el grado | Basal 0,4: −0,21; péptido C −0,39. Sulfonilurea: −0,27; +0,43 |
| 43 | **Al filo** | La comparación de glucemia tiene 0,012 de margen (menos que el mínimo de 0,015). Celda principal: **insulina más alta con la misma dosis (0,1)**, que es lo que dice la fuente; glucemia más baja (0,08) | Insulina −0,01 → +0,13; glucemia +0,06 → −0,06 |
| 44 | **Cambia** (J3, P20) | Tres filas en «Horas», crónica, con **estrés 0,7** encima. 44a, con su insulina de siempre: glucemia ↑, cetonas ↑ y por debajo de 0,35, bicarbonato =. **44b, se pone la mitad «porque no come»** (basal 0,35): cetoacidosis. **44c, sube la dosis** (basal 0,9): glucemia y cetonas más bajas que en 44a | 44a: +0,46; +0,30; 0. 44b: +0,68; +0,61; −0,59. 44c: +0,19; +0,09; 0 |

Además, cuatro filas de control que van como tests, sin número de caso: la tipo 1 sin insulina con GLP-1 es idéntica al caso 4; la regla de J7 (tres pacientes con los tres fármacos); el límite de J6 (GLP-1 con sulfonilurea); y la tipo 1 tratada con iSGLT2 (glucemia más baja, con aviso si llega).

### 5.2 P20 y el caso 44

Ninguna de las tres salidas de la propuesta me convence: «= o ↓» no es una celda, calibrar las cetonas contra un umbral que es de la base es frágil, y la basal 0,8 rompe la pareja. **No hay que tocar la celda ni los pesos: hay que tocar la rueda.** Con estrés 1 («una enfermedad grave», según la propia ficha de la rueda) es razonable que la tipo 1 esté en el borde de la acidosis; con **estrés 0,7** las cetonas quedan en +0,30, a 0,05 del umbral de la 442 y a 0,15 de la franja de cetosis.

Y el caso gana lo que le faltaba. La propuesta lo resume como «no dejar la insulina en los días de enfermedad», pero el caso que monta **no deja la insulina**: la mantiene y aun así sube. La lección de los días de enfermedad son las tres filas juntas: con la de siempre, cetosis; con menos, cetoacidosis; con más, se controla. Tiene fuente: «In established T1D patients, DKA is frequently a result of insulin omission or inadequate insulin administration during illness or stress» (34838266).

### 5.3 Márgenes (J20)

| Celda | Margen en la propuesta | Qué hacer |
| --- | --- | --- |
| Caso 29, glucemia más baja que en el 7 (0,1) | 0,009 | La 463 entre 0,9 y 1 (0,13 de diferencia con 1). El precio es el sano con sulfonilurea en −0,31: por eso el caso 42 no fija el grado del aviso. Es una sobredosis en una persona sin diabetes; que llegue al segundo grado no es falso |
| Caso 43, glucemia más baja que en el 16 (0,1) | 0,012 | Celda principal, la insulina (margen 0,04); la de glucemia, con 0,08 |
| Caso 37, glucemia < 0,4 | 0,03 | J16: < 0,5, margen 0,13 |
| Caso 25, glucemia fuera del aviso | 0,015 | Glucosa intravenosa 0,7 |
| Caso 42, basal 0,3, glucemia dentro del aviso | 0,01 | Basal 0,4 |
| Caso 44, bicarbonato «=» | 0,002 | Estrés 0,7 (5.2) |
| Caso 17, glucemia «↑↑» | 0,03 | J4: +0,71 |
| Caso 34 con el paquete | 0,006 | Calibración de la 461 |

Regla para la fase G6b, como en la fase G3c: **margen mínimo 0,015 en celdas y comparaciones, y 0,03 en lo que decide un aviso.**

### 5.4 Topes

Declarados: el glucógeno de los casos 23 y 31 (propuesta) **y de las dos filas del 38**, que la propuesta no cuenta (tipo 2 con ayuno en «Días»: −1,00). Sin declarar, `topesNoDeclarados` fallaría.

## 6. Convergencia (P19, F11)

La propuesta comprobó 600 combinaciones al azar. Con la rejilla (apartado «Cómo lo he comprobado») sale más:

| Configuración | Rejilla (2976) | Azar, tres semillas (3600) |
| --- | --- | --- |
| 414 en 1 (la base) | **101** | 20 |
| 414 en 0,8 | 59 | 8 |
| **414 en 0,6 (la propuesta, «0 de 1800»)** | **25** | 3 |
| 414 en 0,4 | 4 | 1 |
| 414 en 0,6 y el paquete de esta revisión (J5–J8) | **0** | 1 |

- **Bajar la 414 a 0,6 ayuda y está bien de fisiología** (la adrenalina del caso 19 sigue en «↑», +0,20; en la diabetes de años responde de menos, 23506375). Los casos 1–15 no la alcanzan: diferencia 0, comprobado también con el paquete entero (1485 valores).
- **Pero no basta.** De las 25 simulaciones que no convergen con la 414 en 0,6, **24 llevan el agonista de GLP-1 en una persona sin resistencia** (12 en el sano y 12 con enfermedad renal), solo o con insulina basal, metformina o iSGLT2; 21 son con amortiguación 0,2 y **4 con 0,15, que es la del tema**. Es F5: la 460 sobre la 403 mete ganancia en el lazo glucosa–insulina. Con la 460 en 0,1 quedan 4 de 744; con la 460 fuera del lazo (J6), ninguna.
- **Queda una** con el paquete: sano con basal 0,2 y GLP-1 0,8, amortiguación 0,2, glucemia −0,21 (con 0,1 y 0,15 converge en −0,18). Es el codo de la 414 otra vez. La fase G6b tiene que cerrarla (la 461 algo más baja o la 414 en 0,5) o declararla.
- **Principal (J21):** la 414 en 0,6 **y** J6. El test de convergencia de la fase G6b es la rejilla entera (con «Horas» y las dos partidas), no una muestra al azar, y con cero fallos en la banda 0,1–0,2.
- **Alternativa:** estrechar la banda de amortiguación del tema a 0,1–0,15. No la recomiendo: «Días» depende de la amortiguación (G5 de la revisión anterior) y la banda es lo que vigila que el resultado no sea del método.

## 7. Límites

### 7.1 Las cetonas sin inercia (F10): se queda como límite, pero el modelo lo enseña al revés [TEXTO] (J22)

De acuerdo en no convertir las cetonas en acumulador en esta fase (cambiaría «Días» de los casos 1–15). Pero hay que saber qué sale: al tratar la cetoacidosis con dosis crecientes de rápida, **las cetonas se normalizan antes que la glucosa**.

| Rápida (partida aguda) | Glucemia | Cetonas | Bicarbonato |
| --- | --- | --- | --- |
| 0 | +0,63 | +0,63 | −0,63 |
| 0,4 | +0,45 | +0,42 | −0,18 |
| 0,6 (caso 24) | **+0,16 «↑»** | **+0,11 «=»** | 0 |
| 0,8 | −0,20 | 0 | 0 |
| 1 | −0,46 | 0 | 0 |

En el paciente la glucosa baja primero y las cetonas tardan: por eso se sigue con la insulina y se añade glucosa («When the blood glucose falls below 14 mmol/l, 10% glucose should be added to allow the fixed-rate insulin to be continued», 21255074), y por eso el tratamiento se guía por las cetonas (28183452, 21255074). **Regla de redacción:** ningún texto de los casos 24–26 puede decir «mira cómo la glucosa se corrige antes»; el 24 dice «en el simulador las dos bajan a la vez; en el paciente las cetonas tardan horas más», y el 25 enseña la consecuencia (la insulina que hace falta para las cetonas es más de la que la glucosa aguanta sola).

### 7.2 El resto

| Límite | Qué decir |
| --- | --- |
| **El techo del rescate** (F7) | Es de estructura, no una lección (J12). «Con mucha insulina encima el glucagón se queda corto» sí lo es y tiene fuente |
| **El glucagón «vacía» el depósito** | Cae a −0,70 con una dosis: exagerado. «Gasta parte del depósito» |
| **GLP-1 con insulina o sulfonilurea** | El modelo hunde el glucagón en la hipoglucemia; en las personas se conserva (15331551). Test de límite (J6) |
| **GLP-1 en la tipo 1** | Sin efecto en el simulador; en la realidad frena algo el glucagón (20207828) |
| **Una curva por insulina; «Horas» es un final, no una película** | De acuerdo con la propuesta |
| **La hipoglucemia que no avisa** | No se modela: de acuerdo. En el aviso y en la ficha |
| **El sano con iSGLT2 y ayuno hace cetonas** (+0,38) | De acuerdo: pasa también sin diabetes (42882058), pero no es lo habitual |
| **La cetoacidosis euglucémica de la tipo 1 pide bajar la insulina** (G21h) | De acuerdo. Y hay que decir lo que el caso 37 enseña de verdad: el iSGLT2 **no sube las cetonas** de la tipo 1 en el modelo (+0,57 con y sin él); **tapa la glucosa** (+0,57 → +0,37). «La glucosa no avisa» es exacto; «el iSGLT2 provoca la cetoacidosis» no sale del modelo en la tipo 1 (en la tipo 2 sí: caso 38) |
| **La enfermedad renal no actúa en «Días»** | Es de la base (41). Los casos con enfermedad renal son de estado estable o de «Horas» crónica |
| **Sin agua ni volumen** | La deshidratación del iSGLT2 y de la cetoacidosis, solo en el texto |

## 8. «En la consulta de fisioterapia»

Los borradores van bien de tono. Cambios de contenido, uno por tratamiento, y el texto que propongo (para la revisión de textos de la fase G6c; lo que no lleva PMID es consejo general sin artículo y va a los supuestos, S5):

| Tratamiento | Qué falla en el borrador | Texto propuesto |
| --- | --- | --- |
| **Insulina basal** | «Sola, rara vez da una hipoglucemia» tranquiliza de más: el propio modelo la da con la dosis algo alta (sano con 0,4: −0,21), y el ejercicio la saca. Y el caso 44 no es «dejar la insulina» | «Da menos hipoglucemias que la rápida, pero las da: si la dosis es más de la que hace falta, si ha comido menos o con el ejercicio, también horas después y por la noche (37014379). Pregunta si le han cambiado la dosis hace poco. En la tipo 1 no se deja nunca, tampoco los días que está enfermo o no come: la cetoacidosis de quien ya está diagnosticado suele venir de dejar la insulina o de ponerse poca durante una enfermedad (34838266). Si la ha dejado y tiene náuseas, mucha sed o respira deprisa, no hay sesión: que mida las cetonas y consulte.» |
| **Insulina rápida** | Falta lo que el fisioterapeuta pregunta y lleva | «Las horas que siguen al bolo son las de más riesgo, más si ha comido menos de lo previsto o si hace ejercicio con ese bolo todavía actuando: quien entrena después de comer suele tener que bajar el bolo de esa comida (37014379). Antes de empezar, tres preguntas: cuándo se puso la última dosis, qué ha comido y cuánto marca ahora. Ten glucosa a mano y que lleve la suya. La hipoglucemia de quien lleva insulina es más honda y puede avisar menos: la insulina inyectada no baja cuando baja la glucosa y el glucagón no responde (12766131).» |
| **Metformina** | Bien. Falta decir que a dosis normales no sube el lactato (si no, el alumno lee el caso 28 como lo habitual) | «Sola no da hipoglucemia: no sube la insulina (32897388). A dosis normales tampoco sube el lactato (20393934). Lo frecuente son las molestias digestivas, sobre todo al empezar. La acidosis láctica es rara y pide dos cosas a la vez: riñón enfermo y un segundo golpe, como una infección grave, vómitos o deshidratación (26773926). En esos días su médico suele retirarla un tiempo (36470530), y no es momento de ejercicio.» |
| **iSGLT2** | «Vigilar infecciones urinarias» no es lo que dicen las fuentes: suben las genitales por hongos; las de orina son raras. Falta que solo no da hipoglucemia y con insulina o sulfonilurea sí | «Orina glucosa y, con ella, más agua: que beba, y cuidado con el calor y con levantarse deprisa en personas mayores (25488697). Lo más frecuente son las infecciones genitales por hongos; las de orina son raras (26513131). Solo no da hipoglucemia; con insulina o sulfonilurea, sí (31081590). Lo importante para ti: si está enfermo, vomita, lleva días comiendo muy poco o va a operarse, **la glucosa normal no tranquiliza**; las cetonas pueden estar altas con la glucosa casi normal (42352947, 42882058). Con náuseas, vómitos, dolor de barriga, cansancio que no es el suyo o respiración rápida: sin sesión, y que le midan las cetonas (26078479). En esos días suele retirarse un tiempo (36470530).» |
| **Agonista de GLP-1** | «Pierde peso: es buen momento para el trabajo de fuerza» no dice por qué, y el porqué es lo que le importa a un fisioterapeuta | «No da hipoglucemia por sí solo (33068776); con insulina o sulfonilurea, sí. Al empezar o al subir la dosis da náuseas y quita el hambre: puede llegar a la sesión habiendo comido muy poco; pregúntalo. Con el peso que se pierde se va también músculo, y el entrenamiento de fuerza ayuda a conservarlo (38687506): es el momento de pautarlo.» |
| **Sulfonilurea** | Bien. Falta lo práctico: vuelve después de corregirla | «Da hipoglucemias como la insulina (15200348), más en personas mayores, si come poco o tiene enfermedad renal (2645125). Pueden durar horas y volver después de corregirlas: tras la glucosa, que coma algo y que no se quede solo. Si se repiten, que lo sepa su médico: no todas las sulfonilureas tienen el mismo riesgo (27426428).» |
| **Glucagón de rescate** | «…o ha bebido alcohol» afirma más que la fuente («**perhaps** 8-9 hours after ethanol intake», 29393039). Falta que funciona, que da náuseas y la postura | «Para quien no puede tragar, está confuso o ha perdido el conocimiento: nada por boca, de lado, glucagón (nasal o inyectado) si lo lleva y sabes usarlo, y 112 (35775070). En la hipoglucemia por insulina funciona (32115879). Funciona peor si lleva días comiendo muy pocos hidratos (27797928) y quizá tras beber alcohol (29393039), y se queda corto con mucha insulina actuando. Puede dar náuseas y vómitos (32115879): por eso de lado. Cuando despierte, que coma: el efecto se agota (21824265).» |
| **Glucosa oral** | «Por debajo del umbral» no dice cuál | «La regla de los 15: 15 g de glucosa (pastillas de glucosa, un vaso de zumo o de refresco con azúcar), medir a los 15 minutos y repetir si sigue baja (41821607); después, algo de comer. Con la glucosa por debajo de 70 mg/dL no se empieza ni se sigue la sesión: se trata y se espera. Y si ese día ha tenido una hipoglucemia en la que necesitó ayuda de otra persona, no hay ejercicio.» |
| **Glucosa intravenosa** | Bien | «Es del hospital: la hipoglucemia grave cuando hay una vía (35775070) y la cetoacidosis cuando la glucosa ya ha bajado, para poder seguir con la insulina (21255074). Un paciente con una perfusión de insulina y glucosa está en el tratamiento de una urgencia: no es momento de rehabilitación activa.» |

**Lo que falta en conjunto y es de la fase G7** (no hay que adelantarlo, pero sí reservarle sitio): las cifras de «cuándo no empezar» (glucosa y cetonas antes de la sesión), los hidratos antes y durante, el sitio de la inyección y la hipoglucemia tardía. El consenso de 2017 (28126459) y la posición de la ADA (27926890) **no tienen esas cifras en el resumen de PubMed** (lo he mirado: el de 27926890 está vacío); harán falta frases del texto completo en PubMed Central o irán como supuestos.

**Errores frecuentes (G-E17–G-E24):** de acuerdo con los ocho. Retoques: G-E19, «quizá con alcohol» y añadir que en la hipoglucemia por insulina sí funciona (32115879); G-E21, añadir 21255074; G-E22, «en la serie clásica de hipoglucemias por fármacos» (2645125 es de 1989: «la causa más frecuente» en presente pide una fuente de hoy); G-E23, añadir 34838266 y remitir a las tres filas del caso 44. Y dos nuevos: **G-E25**, «con metformina el lactato está alto» (no a dosis normales, 20393934; caso 27), y **G-E26**, «una hipoglucemia de 50 mg/dL es grave y pide glucagón» (grave es la que necesita ayuda; si traga, glucosa por boca: 42383405, 35775070; casos 19 y 21).

## 9. ¿Deja la base hacer la fase G7 (ejercicio)?

Sí, con cuatro avisos que salen de esta fase. He puesto una sonda (una rueda de sesión en «Horas» que sube la captación muscular 0,4–0,6 y el simpático 0,3; no es una propuesta):

| Paciente | Sin sesión | Con sesión (captación 0,6) |
| --- | --- | --- |
| Sano | 0,00 | −0,01 |
| Tipo 2 | +0,35 | +0,23 |
| Tipo 2 con sulfonilurea | +0,25 | +0,11 |
| Tipo 1 con basal 0,7 | +0,06 | **−0,18** (aviso) |
| … con rápida 0,2 a bordo | −0,29 | **−0,45** |
| … con glucosa oral 0,5 antes | +0,30 | +0,08 |
| Tipo 1 con poca insulina (basal 0,3) | +0,53 | +0,31 (baja; C41 sigue en pie) |

1. **La insulina rápida y la glucosa oral son «solo en Horas».** Si la sesión de la glucemia se hace como en la hipertensión y la insuficiencia cardíaca («Antes · Durante · Al terminar», fuera de «Horas»), **el bolo a bordo y los 15 g de antes no se pueden combinar con ella**, y son las dos situaciones que más le importan a un fisioterapeuta. La fase G7 tiene que decidirlo al principio: o la sesión de este tema es una rueda de «Horas», como la prueba de la natremia (lo que he sondeado, y sale lo que tiene que salir), o la 451, la 453 y la 468 necesitan actuar también en la sesión. Recomiendo lo primero. La fase G6 no lo condiciona más allá de esto.
2. **En «Horas» las cetonas no se congelan** (C42 hablaba de la sesión): con la sonda, las cetonas del sano suben a +0,20–0,24 por la adrenalina y la insulina que baja. Si la sesión va en «Horas», hay que mirarlo desde el primer día.
3. **La 414 en 0,6** no estorba: la adrenalina de la sesión entra por la rueda. **La 443 en 2** dobla lo que el lactato del ejercicio baja el bicarbonato (2.2).
4. **Con el estrés como desencadenante** (J3), «sesión el día que está enfermo» se puede montar en «Horas» sobre el paciente tratado.

Numeración: los casos de la fase G7 desde el 45 (P16), con las filas a, b y c de esta revisión dentro de su número.

## 10. Fuentes

### 10.1 Las de la propuesta

Cotejadas de nuevo: 60 de 60 en el resumen. Tres observaciones: (a) 29393039 dice «**perhaps** 8-9 hours after ethanol intake»: el alcohol va siempre con «quizá» (ficha, G-E19, «En la consulta»); (b) 2645125 es de 1989: sirve para «la enfermedad renal y comer poco preparan la hipoglucemia», no para «es la causa más frecuente» en presente; (c) 33068776 dice que el glucagón se frena «at hyper- or euglycemia»: no respalda una 461 que actúe en la hipoglucemia (J6).

### 10.2 Nuevas (cotejadas el 28 nov 2026: 24 de 24 en el resumen)

| PMID | Frase literal | Para |
| --- | --- | --- |
| 15331551 | «Glucagon was suppressed in the exenatide arm during euglycemia and higher than placebo during hypoglycemia.» | 461 (J6), límite |
| 15331551 | «In the presence of exenatide, there was a preserved, glucose-dependent insulin secretory response and counterregulatory response during hypoglycemia.» | 460, 461 |
| 20207828 | «In type 1 diabetic patients without endogenous insulin secretion, GLP-1 decreases the glucagon secretion as well as the arginine-induced glucagon response during hyperglycemia.» | En contra del supuesto S1 (se cita para decirlo) |
| 27878313 (ya en la bibliografía) | «their risk of causing hypoglycaemia is low because they naturally stop working when the filtered glucose load falls below ∼80 g/day and they do not otherwise interfere with metabolic counterregulation» | 464 nueva: glucemia ⊗ 457 y 458 (J7) |
| 25488697 | «The amount of glucose excreted in the urine depends on both the level of hyperglycaemia and the glomerular filtration rate.» | 464 nueva, 459 |
| 25488697 | «The risk of hypoglycaemia was much lower with SGLT2 inhibitors than with sulphonylureas and was similarly low as that reported with metformin, pioglitazone or sitagliptin.» | Regla de J7 |
| 25488697 | «Caution is also recommended in the elderly population because of a higher risk of renal impairment, orthostatic hypotension and dehydration, even if the absence of hypoglycaemia represents an obvious advantage in this population.» | «En la consulta», iSGLT2 |
| 26513131 | «An increased risk of genital mycotic infections is observed, but urinary tract infections are rare.» | «En la consulta», iSGLT2 |
| 31081590 | «Hypoglycaemia can occur when an SGLT2i is added to agents that cause hypoglycaemia, such as insulin or sulphonylureas.» | «En la consulta», iSGLT2; 2.1 |
| 20393934 | «There was no difference in lactate levels, either as mean treatment levels or as a net change from baseline, for metformin compared to non-metformin therapies.» | 455 (J8), caso 27, G-E25 |
| 25536258 | «Although metformin is renally cleared, drug levels generally remain within the therapeutic range and lactate concentrations are not substantially increased when used in patients with mild to moderate chronic kidney disease (estimated glomerular filtration rates, 30-60 mL/min per 1.73 m2).» | 456 (J8), caso 28a |
| 32115879 | «All NG- and IMG-treated patients achieved treatment success» | 466 (J12), G-E19 |
| 32115879 | «Nasal glucagon was non-inferior to IMG for successful treatment of insulin-induced hypoglycaemia in Japanese patients with T1DM/T2DM, supporting use of NG as a rescue treatment for severe hypoglycaemia.» | «En la consulta», glucagón |
| 32115879 | «Study drug-related treatment-emergent adverse events affecting >2 patients were rhinalgia, increased blood pressure, nausea, ear pain and vomiting in the NG group, and nausea and vomiting in the IMG group.» | «En la consulta», glucagón |
| 21255074 | «When the blood glucose falls below 14 mmol/l, 10% glucose should be added to allow the fixed-rate insulin to be continued.» | Caso 25, G-E21, 469 |
| 21255074 | «The method of choice for monitoring the response to treatment is bedside measurement of capillary blood ketones using a ketone meter.» | Caso 24, límite 7.1 |
| 42383405 | «classified as level 1 (54-69 mg/dL), level 2 (<54 mg/dl), or level 3 (any hypoglycemic episode characterized by altered mental and/or physical functioning requiring assistance)» | Aviso de hipoglucemia (J15), G-E26 |
| 27766794 | «severe hypoglycemia (SH), which is defined as a hypoglycemic episode requiring the assistance of another person to raise the patient's glucose level» | Aviso (J15) |
| 36470530 | «There was consensus that renin-angiotensin system inhibitors, diuretics, nonsteroidal anti-inflammatory drugs, sodium/glucose cotransporter 2 inhibitors, and metformin should be temporarily stopped.» | «En la consulta», metformina e iSGLT2 |
| 38687506 | «We propose that tailored resistance exercise training be recommended as an adjunct to incretin therapy to optimize changes in body composition by preserving lean mass while achieving fat loss.» | «En la consulta», GLP-1 |
| 34838266 | «In established T1D patients, DKA is frequently a result of insulin omission or inadequate insulin administration during illness or stress.» | Caso 44, G-E23, «En la consulta» |
| 37014379 | «individuals with type 1 diabetes exercising postprandially should substantially reduce insulin with the pre-exercise meal to avoid exercise-induced hypoglycaemia» | «En la consulta», insulina rápida |
| 37014379 | «To protect against late-onset hypoglycaemia, a post-exercise meal with insulin adjustments might be advisable, especially for exercise in the evening or with a high-intensity component.» | «En la consulta», insulina basal |
| 37014379 | «Nocturnal hypoglycaemia occurred after higher intensity postprandial exercise, a risk that could be diminished by a post-exercise snack with concomitant bolus insulin reduction.» | «En la consulta», insulina basal |

**Citas para `bibliografia.ts`** (15 artículos nuevos): 15331551 · Degn KB, Brock B, Juhl CB, et al. Diabetes. 2004;53(9):2397-403. doi:10.2337/diabetes.53.9.2397 · 20207828 · Kielgast U, Asmar M, Madsbad S, Holst JJ. J Clin Endocrinol Metab. 2010;95(5):2492-6. doi:10.1210/jc.2009-2440 · 25488697 · Scheen AJ. Drugs. 2015;75(1):33-59. doi:10.1007/s40265-014-0337-y · 26513131 · Scheen AJ. Expert Opin Drug Saf. 2015;14(12):1879-904. doi:10.1517/14740338.2015.1100167 · 31081590 · Fitchett D. Diabetes Obes Metab. 2019;21 Suppl 2:34-42. doi:10.1111/dom.13611 · 20393934 · Salpeter SR, Greyber E, Pasternak GA, Salpeter EE. Cochrane Database Syst Rev. 2010;(4):CD002967. doi:10.1002/14651858.CD002967.pub4 · 25536258 · Inzucchi SE, Lipska KJ, Mayo H, Bailey CJ, McGuire DK. JAMA. 2014;312(24):2668-75. doi:10.1001/jama.2014.15298 · 32115879 · Matsuhisa M, Takita Y, Nasu R, et al. Diabetes Obes Metab. 2020;22(7):1167-1175. doi:10.1111/dom.14019 · 21255074 · Savage MW, Dhatariya KK, Kilvert A, et al. Diabet Med. 2011;28(5):508-15. doi:10.1111/j.1464-5491.2011.03246.x · 42383405 · Copur S, Mizrak B, Ozbek L, et al. Medeni Med J. 2026;41(2):203-211. doi:10.4274/MMJ.galenos.2026.35858 · 27766794 · Yun JS, Ko SH. Diabetes Metab J. 2016;40(6):423-432. doi:10.4093/dmj.2016.40.6.423 · 36470530 · Watson KE, Dhaliwal K, Robertshaw S, et al. Am J Kidney Dis. 2023;81(5):564-574. doi:10.1053/j.ajkd.2022.10.012 · 38687506 · Locatelli JC, Costa JG, Haynes A, et al. Diabetes Care. 2024;47(10):1718-1730. doi:10.2337/dci23-0100 · 34838266 · Dye AM, Alemzadeh R, Wang J, Tolley EA, Lahoti A. J Natl Med Assoc. 2022;114(1):30-37. doi:10.1016/j.jnma.2021.10.001 · 37014379 · Helleputte S, Yardley JE, Scott SN, et al. Diabetologia. 2023;66(7):1179-1191. doi:10.1007/s00125-023-05910-x. Los títulos completos, con `efetch` al cargarlos.

**Lo que busqué y no tiene frase en el resumen:** las cifras de glucosa y cetonas para empezar el ejercicio (28126459, 27926890); una fuente actual de «la sulfonilurea es la causa más frecuente de hipoglucemia por fármacos»; y la clasificación de la hipoglucemia en su documento original (27872155, sin resumen: uso 42383405, que la reproduce literal).

## Decisiones

| # | Asunto | Opción principal | Alternativa |
| --- | --- | --- | --- |
| J1 | **[MOTOR]** P1: tratamientos de base en la partida de «Horas» | Sí: `horas.tratamientosEnPartida` del tema; encima, solo los «solo en Horas» según el dato (`tratamientosSoloEnHoras`, gemela de `ejerciciosSoloEnHoras`), los desencadenantes y el ejercicio de «Horas». Tres tests (1.1). En la interfaz, las ruedas de base llevan «en la partida» | Todo encima, como la insuficiencia cardíaca: no sirve (F3) |
| J2 | P2: partida por defecto | La crónica. Nombres: «Su día a día (estado estable)» y «Desde hace unos días (debut o descompensación)» | La aguda |
| J3 | **[MODELO]** P15: el estrés agudo, desencadenante de «Horas» | **Sí** (cambia la opción de la propuesta): `desencadenantes: ['comida', 'estresAgudo']`. La enfermedad renal no actúa en «Días», y sin esto el paciente crónico con una enfermedad aguda solo sale en estado estable con la HbA1c de una infección eterna (+0,50). Casos 28b y 44, a «Horas» crónica | Dejarlo en la partida y decir el artefacto en el caso 28b |
| J4 | **[MODELO]** La 498 no está en la lista de la 402 | Meterla: hoy la tipo 1 segrega insulina al comer en «Horas» (insulina +0,33). Casos 17 y 18 rehechos (bolo 0,6); test | — |
| J5 | **[MODELO]** P5: listas o moduladores nuevos | **Ampliar las listas**: 402 = 403, 404, 405, 411, 498, 463 y 461; 419 = 416, 417 y 466. Sobran la 464 y la 467 de la propuesta; sus números quedan libres. Casos 1–15: diferencia 0 | Moduladores gemelos (propuesta), más la 498 en la 402 de todos modos |
| J6 | **[MODELO]** Agonista de GLP-1 | 460 sobre la **404 y la 498** (no la 403); 461 como suma (0,4–0,5) **dentro de la 402** (supuesto S1); 462 igual. Tests: la tipo 1 con GLP-1 es idéntica a sin él; el GLP-1 con insulina o sulfonilurea no baja la glucemia más de 0,15 (límite) | GLP-1 ⊗ 411 (lo que dicen las fuentes; hoy no converge con amortiguación 0,2). O la propuesta, con el límite «el GLP-1 quita la cetosis de la tipo 1» declarado: no lo recomiendo |
| J7 | **[MODELO]** iSGLT2 | 457, 458 y 459 como en la propuesta, con la 458 declarada como doble cuenta de la 457. **Relación nueva 464: glucemia ⊗ 457 y 458, `soloNegativo`** (27878313, 25488697). **Regla nueva:** sin insulina ni sulfonilurea, ninguna combinación de metformina, iSGLT2 y GLP-1 baja de −0,13 en la tipo 2 ni en la tipo 2 leve | Sin la 464 y con la regla como límite declarado (hoy −0,20 en la tipo 2 leve) |
| J8 | **[MODELO]** Metformina y lactato | 455 a **0,1** y 456 a **3**: el lactato del caso 27 y del 40, «=» (20393934); con enfermedad renal, «↑»; con el segundo golpe, bicarbonato «↓». 443 a 2 (P10) | 455 en 0,2 (propuesta): toda persona con metformina con el lactato de una enfermedad grave |
| J9 | Insulina (450, 451) | Peso 2. Tests 450 = 451 y 452 = 453. **[TEXTO]** Etiqueta «sin · dosis alta»; `DOSIS_BASAL_T1` = 0,7 | — |
| J10 | P3: C40 (452, 453) | Sí, 0,3, desde los dos nodos de insulina inyectada. Test: las cetonas del caso 16 fuera de la franja también sin C40 | Sin C40: todo más flojo |
| J11 | Sulfonilurea (463, 465) | Como en la propuesta; 463 entre 0,9 y 1 para el caso 29; el matiz del riñón según el fármaco, en la ficha | 463 en 0,8 y la comparación del caso 29 con 0,08 |
| J12 | **[MODELO]** P8: glucagón de rescate | Estructura y 466 en 8, de acuerdo. **El techo no es una lección** (32115879): caso 22 en dos filas (22a sale de la hipoglucemia; 22b, con mucha insulina, no del todo). El glucógeno del caso 22, sin flecha. «Gasta parte del depósito» | Aceptar «no saca de la hipoglucemia» como lección (propuesta): contradice las fuentes |
| J13 | Glucosa oral e intravenosa (P7) | Las dos se quedan. **[MODELO]** La rueda oral: 0,5 ≈ 15 g y 1 ≈ dos tomas; caso 21 en dos filas (supuesto S3) | La rueda como en la propuesta |
| J14 | P6: 497 y 498 | En la reserva del modelo; tests 497 = 431 y 498 = 404 | En 500–519 |
| J15 | **[MODELO] [TEXTO]** Aviso de hipoglucemia (P18) | Umbrales −0,15 y −0,3. El segundo grado se llama **«Hipoglucemia importante»**, no «grave» (grave es la que necesita ayuda: 42383405, 27766794). Textos de 4.1. Test: zona de hipoglucemia ⇒ aviso | Un solo grado hasta la fase G8 |
| J16 | **[MODELO]** Cetoacidosis y euglucémica | El aviso llama a `mapaGlucosaCetonas`. **Un solo corte de «euglucémica» para el mapa y el aviso, en 0,5** (≈ 250 mg/dL, 15887449; supuesto S4), con el nombre «Cetoacidosis con la glucosa poco alta» entre 0,15 y 0,5 | 0,4 en los dos sitios |
| J17 | P17: aviso de acidosis láctica | No; el caso 28b lo nombra en «Qué mirar» | Sí |
| J18 | **[MODELO]** Casos 16–44 | La tabla de 5.1: cambian 17, 18, 21, 22, 25, 27, 28, 33, 38, 40, 42, 43 y 44; filas nuevas 22a/22b, 28d, 38b y 44a/44b/44c; cuatro controles como tests; tope del glucógeno declarado también en el 38 | — |
| J19 | **[MODELO]** P20: caso 44 | Estrés 0,7 y tres filas (5.2). Ni «= o ↓» ni calibrar contra el umbral | Las de la propuesta |
| J20 | Márgenes | 0,015 en celdas y comparaciones; **0,03 en lo que decide un aviso**. Tabla de 5.3 | — |
| J21 | **[MODELO]** P19: la 414 a 0,6 | Sí, **junto con J6** (sola deja 25 de 2976). El test de convergencia es la rejilla, con «Horas» | Banda de amortiguación 0,1–0,15 |
| J22 | **[TEXTO]** Límites | Los de 7.1 y 7.2, con la regla de redacción de las cetonas (el modelo las normaliza antes que la glucosa) y la del caso 37 (el iSGLT2 tapa la glucosa; no sube las cetonas de la tipo 1) | Las cetonas como acumulador: otra fase, con instantánea nueva |
| J23 | **[TEXTO]** Las siete lecciones | Lección 3: «el glucagón no funciona con el depósito vacío y se queda corto con mucha insulina»; lección 6: casos 37 y 38b (el 38a es cetosis); lección 5: «la metformina no sube el lactato a dosis normales; la acidosis láctica pide riñón enfermo y segundo golpe» | — |
| J24 | **[TEXTO]** «En la consulta de fisioterapia» | Los nueve textos del apartado 8 | — |
| J25 | **[TEXTO]** Errores frecuentes | Retoques de G-E19, G-E21, G-E22 y G-E23; nuevos G-E25 (lactato) y G-E26 (grave no es un número) | — |
| J26 | Fase G7 | La base la deja hacer. La fase G7 decide al empezar cómo conviven la sesión y lo que es «solo en Horas» (recomiendo la sesión como rueda de «Horas»); cetonas del sano en la sesión; 443 en 2 | — |
| J27 | Fuentes | 15 artículos y 24 frases nuevas (10.2); 29393039 siempre con «quizá» | — |
| J28 | P7, P14 y P16 | Nueve tratamientos; fuera la pioglitazona y los iDPP-4 (una frase para los duales en la ficha del GLP-1); casos 16–44 y la fase G7 desde el 45 | — |
| J29 | Interfaz (fase G6c) | «en la partida» y «solo en Horas» en las ruedas; el estrés y la comida, «lo que empieza ahora» en «Horas»; el plano del mapa hasta −0,7 de glucemia (la tipo 1 con rápida 1 llega a −0,70) | — |

### Mis respuestas a P1–P20

| # | Respuesta |
| --- | --- |
| P1 | **Sí** (J1) |
| P2 | **Crónica** (J2) |
| P3 | **Sí**, 0,3 (J10) |
| P4 | La 458 se queda en 0,25, declarada como doble cuenta, y con la 464 nueva (J7) |
| P5 | **La alternativa: ampliar las listas** (J5) |
| P6 | **Sí**, en la reserva, atadas a la 431 y la 404 (J14) |
| P7 | **Sí**, las nueve (J13) |
| P8 | Estructura sí; **el techo es un límite, no una lección** (J12) |
| P9 | Retirada: de acuerdo. El aviso llama a la función del mapa (J16) |
| P10 | **Sí**, la 443 a 2 (J8) |
| P11 | Cerrada: de acuerdo |
| P12 | Cerrada: de acuerdo (con J7 queda más lejos: cetonas +0,07) |
| P13 | El caso 43, sí (con otra celda principal). La inercia, límite, con regla de redacción (J22) |
| P14 | **Sí** (J28) |
| P15 | **Sí: el estrés, desencadenante** (J3). Con P5 y P20, las tres respuestas contrarias a la opción principal de la propuesta; P8, P18 y P19, de acuerdo con matices |
| P16 | **16–44**, con filas a, b, c; la fase G7 desde el 45 |
| P17 | **No** (J17) |
| P18 | **Sí** a los umbrales; **no** al nombre «grave» (J15) |
| P19 | **Sí, pero no basta sola** (J21) |
| P20 | **Ninguna de las tres: estrés 0,7 y tres filas** (J19) |

### Supuestos para Edu (sin artículo propio, o con uno en contra)

| # | Supuesto | Por qué | Si no se acepta |
| --- | --- | --- | --- |
| S1 | **Sin célula β, el agonista de GLP-1 no frena el glucagón** (la 461 dentro de la 402) | Sin esto, el GLP-1 quita la cetosis de la tipo 1 en el modelo (cetonas +0,63 → 0,00, o → +0,49 con la 461 en 0,3). Hay un estudio **en contra**: en la tipo 1 sin péptido C el GLP-1 baja el glucagón en hiperglucemia (20207828). Es una simplificación a favor del mensaje seguro («en la tipo 1 no sustituye a la insulina») | La 461 fuera de la 402, en 0,3, y un test de límite: la tipo 1 sin insulina con GLP-1 sigue en cetoacidosis (hoy sí: cetonas +0,49, bicarbonato −0,36), dicho en la ficha |
| S2 | **La fuerza del freno del iSGLT2 por debajo de lo normal** (464 en 5: deja de actuar hacia −0,2) | La fuente dice que deja de actuar cuando lo filtrado baja de unos 80 g al día, que es una glucosa bastante más baja. La intensidad es de calibración, para que la regla de J7 quepa | Intensidad 2 y la regla de J7 como límite |
| S3 | **Glucosa oral: 0,5 ≈ 15 g; 1 ≈ dos tomas** | Ancla de la rueda; las cifras son de la fase G8 | Rueda «sin · dosis plena» y el caso 21 en una fila |
| S4 | **250 mg/dL ≈ +0,5** (corte de la cetoacidosis clásica) | Las anclas de C15 llegan a 180 mg/dL (+0,4); 250 es una extrapolación hasta la fase G8 | 0,4 (el umbral del riñón), con el caso 37 al filo |
| S5 | **Frases de «En la consulta» sin artículo**: de lado si no está consciente; que no se quede solo tras una hipoglucemia; que lleve su glucosa; las molestias digestivas de la metformina y las náuseas del GLP-1; «con GLP-1 más insulina o sulfonilurea sí hay hipoglucemias»; no hacer ejercicio el día de una hipoglucemia grave | Son práctica habitual, pero no he encontrado la frase literal en un resumen de PubMed. Las dos últimas tienen artículo candidato con texto en PubMed Central (28126459) para la fase G7 | Quitarlas hasta tener la frase |
| S6 | **Estrés 0,7 = «una infección con fiebre»** (casos 28b y 44) | La rueda no tiene anclas intermedias | Estrés 1 y el caso 44a como «cetosis en el borde de la acidosis» |

Ninguna relación nueva queda sin frase: la 464 que propongo tiene dos (27878313, 25488697).

## Qué cambia lo esperable

Respecto a la propuesta v0.2 (lo que un alumno vería distinto):

1. **La tipo 1 que come sin bolo sube más** (+0,71 en vez de +0,53, con glucosa en la orina) y el bolo que lo cubre es mayor (0,6): antes la tipo 1 respondía a la comida con insulina propia (J4).
2. **El agonista de GLP-1 no hace nada en la tipo 1** (antes quitaba la cetosis y daba hipoglucemia sobre la insulina basal) y, tras una comida, se ve «casi la misma insulina con mucha menos glucosa» (J6).
3. **La metformina no sube el lactato** salvo con el riñón enfermo; la acidosis láctica sigue pidiendo el segundo golpe (J8).
4. **El iSGLT2 pierde efecto con la glucosa baja**: menos glucosuria en el sano y sin hipoglucemia al sumarlo a la tipo 1 tratada; los tres fármacos «que no dan hipoglucemia» juntos dejan de darla en la tipo 2 leve (J7).
5. **El glucagón saca de la hipoglucemia** cuando la insulina no es mucha (caso 22a), y se queda corto cuando lo es (22b) (J12).
6. **El segundo grado de hipoglucemia no se llama «grave»**, y la cetoacidosis del caso 37 se llama igual en el mapa y en el aviso (J15, J16).
7. **El estrés agudo, en «Horas», es lo que empieza ahora** sobre el paciente de siempre: el caso 28b y los días de enfermedad (44) salen con la HbA1c del paciente (J3).
8. **Los días de enfermedad son tres filas**: con la insulina de siempre, cetosis; con la mitad, cetoacidosis; con más, control (J19).
9. **La tipo 2 con poca reserva, iSGLT2 y ayuno** hace cetoacidosis euglucémica (caso 38b): la lección 6 ya no depende solo de la tipo 1 (J18).
10. Dos errores frecuentes nuevos (G-E25 y G-E26) y nueve textos de «En la consulta» cambiados (J24, J25).

Lo que **no** cambia: las siete lecciones, los nueve tratamientos, la numeración, el cambio de motor (uno, opcional por tema) y todo lo que la propuesta ya tenía bien de las insulinas, la sulfonilurea, la cetoacidosis tratada y el péptido C.

## Las instantáneas

- **Glucemia, casos 1–15: no cambian.** Con todo lo de esta revisión aplicado en el prototipo (listas ampliadas de la 402 y la 419, la 464 nueva, la 460 sobre la 404 y la 498, la 414 en 0,6, la 443 en 2, el estrés como desencadenante) los 1485 valores de las tres escalas dan **diferencia 0**, con las mismas iteraciones. `tests/instantaneas/glucemia.json` no se regenera. El motivo, uno por uno: los tratamientos valen 0 (una suma desde 0 no aporta y un `modula` desde 0 multiplica por 1); la 464 nueva tiene de origen la glucemia y solo modula relaciones que salen del iSGLT2, que vale 0; las listas de la 402 y la 419 solo ganan relaciones con el origen en 0 o que solo actúan en «Horas»; la 414 y la 443 no se alcanzan (glucemia mínima −0,02; lactato máximo +0,22); y los desencadenantes solo cuentan en «Horas», que esos casos no usan.
- **Único cuidado:** el cambio de nombre del mapa (J16) no toca valores ni el nombre de ningún caso 1–15, pero sí `nombreMapa` y su test; va con la fase G6b, no con la instantánea.
- **Hipertensión, natremia e insuficiencia cardíaca (cuatro instantáneas): no cambian.** J1 es una opción que solo declara la glucemia; J3 usa una lista que ya existe. No he pasado la batería de tests (no he tocado código): la fase G6b tiene que pasarla con el cambio de motor puesto.
- Conviene una instantánea nueva de los casos 16–44 al acabar la fase G6b, como dice la propuesta.

## Límites de esta revisión

- **No he calibrado.** El «paquete» demuestra que la estructura cabe (todas las celdas de 5.1 con los pesos de partida, salvo las tres al filo que nombro), no los pesos finales.
- **El cambio de motor (J1) no lo he programado**: lo he emulado como la propuesta (tratamientos de base con tipo `causa`). Es equivalente para los valores, pero los tests de 1.1 son de la fase G6b.
- **La convergencia en «Horas»** está en la muestra al azar (la mitad de 3600), no en la rejilla, que es de «Días» y estado estable.
- **Queda una simulación sin converger** con el paquete (apartado 6) y **un límite que no he sabido cerrar** (GLP-1 con insulina o sulfonilurea, 2.4).
- **«En la consulta»**: los textos son propuesta de contenido; la redacción final se revisa en la fase G6c con la interfaz delante.

## Cambio de sesión

- **Edu:** hay que decidir J1–J29 (las que cambian contenido son J3–J8, J12, J13, J15, J16, J18 y J19) y los supuestos S1–S6.
- **Después, la v0.3 de la propuesta o directamente la fase G6b**, con Opus 5.5 en una sesión nueva (calibración larga): cambio de motor con sus tests, `tratamientos-glucosa.ts`, listas de la 402 y la 419, casos y avisos, rejilla de convergencia y tabla de ajustes.
- **Fable 5.2, sesión aparte:** la revisión de la calibración (fase G6b') y la de los textos de la fase G6c.
