# Glucemia, diabetes y ejercicio — Revisión de Fable 5.2 de la propuesta de la fase G6 (tratamientos)

28 nov 2026 · revisión fisiológica, farmacológica, docente y de fuentes de `docs/glucemia/propuesta-g6.md` (v0.2, sesión G6a' de Opus 5.5), sobre la base calibrada de la fase G3c. No se ha tocado código, datos ni tests: solo este documento. **Lo marcado [MODELO] cambia contenido docente (relaciones, pesos, casos, avisos); [MOTOR], un cambio pequeño de `src/motor/motor.ts`; [TEXTO], solo redacción.** Las decisiones van numeradas J1–J29, con opción principal y alternativa, y al final están mis respuestas a P1–P20, los supuestos para Edu y «Qué cambia lo esperable».

## Cómo lo he comprobado

- **Prototipo.** Copia del prototipo de la propuesta (`/tmp/claude-0/g6b/`) fuera del repositorio, con el motor real (`simular` de `src/motor/motor.ts`) y el modelo de la rama (`glucemia`, base de la fase G3c), los pesos de la v0.2 (458 en 0,25; 460 en 0,2; 461 en 0,5; 466 en 8; 443 en 2; 414 en 0,6) y los tratamientos de base emulados como en la propuesta (tipo `causa`). **Reproduce la tabla de la propuesta** (casos 16–44, con dos decimales) y los casos 1–15 dan diferencia 0.
- **Variantes.** Encima, una función que cambia relaciones, listas y pesos, para probar cada alternativa de este documento. Los números entre paréntesis son valores del modelo (−1 a +1). **No son una calibración**: dicen qué sale solo y qué no.
- **Convergencia.** Una rejilla que la propuesta no tenía: 8 pacientes (sano, tipo 2, tipo 1, resistencia 0,5, déficit 0,5, enfermedad renal, ayuno y estrés) × las 31 combinaciones de los cinco tratamientos de base × dos dosis × «Días» y estado estable × amortiguación 0,1, 0,15 y 0,2 (**2976 simulaciones**), y 1200 al azar con tres semillas, la mitad en «Horas».
- **Fuentes.** Las 60 frases de la propuesta, vueltas a cotejar con `/tmp/claude-0/g1s/cotejar-g1.mts` (E-utilities, `NODE_USE_ENV_PROXY=1`): **60 de 60 en el resumen de PubMed** (cuento 38 artículos distintos, no 35). Y **20 frases nuevas de 15 artículos, 20 de 20** (apartado 10).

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

  La lección queda mejor: la metformina sola no sube el lactato; con el riñón enfermo, sí; y la acidosis pide además el segundo golpe. Y desaparece el filo de «metformina y estrés sin enfermedad renal», que con la propuesta está a 0,004 de empezar a acidificar.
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
| Sano con GLP-1 e iSGLT2 | −0,17 y **no converge** | −0,12, converge |

  Los tres «no dan hipoglucemia» en sus fichas y la tipo 2 leve con los tres es un paciente real. La regla que pido a la fase G6b: **≥ −0,13 en la tipo 2 y en la tipo 2 leve**; el sano con los tres (que no es un paciente) queda como límite declarado si no cabe.
- **459 (TFG ⊗ 457 y 458): correcto.** El caso 36 enseña bien que con el riñón enfermo baja la mitad.
- **La cetoacidosis euglucémica**: ver 4.3 y los casos 37 y 38.

### 2.4 Agonista de GLP-1 (460–462): tres cambios [MODELO] (J6)

Es el tratamiento que peor queda en la propuesta. Tres hallazgos, los tres con el motor:

1. **Quita la cetoacidosis.** Tipo 1 sin insulina con GLP-1: cetonas de **+0,63 a 0,00** y bicarbonato de −0,63 a 0; glucagón de +0,29 a −0,19. La 461 es una suma de −0,5 sobre el glucagón, pasa por encima de lo que lo sube en la tipo 1 (la 412) y, con el glucagón por debajo de lo normal, la 439 cierra la cetogénesis. La tipo 1 con poca insulina (basal 0,2) y GLP-1 también sale sin cetonas. Es el mensaje contrario al que hay que dar: en la tipo 1 el GLP-1 no sustituye a la insulina.
2. **Empeora la hipoglucemia de la insulina y de la sulfonilurea por el mecanismo equivocado.** Sano con sulfonilurea: −0,27; con GLP-1 además, **−0,35** (pasa al segundo grado), con el glucagón en −0,24 en plena hipoglucemia. La frase de la propia relación dice que frena el glucagón «at hyper- or euglycemia», y el estudio que lo midió encontró lo contrario de lo que hace el modelo: «Glucagon was suppressed in the exenatide arm during euglycemia and higher than placebo during hypoglycemia» (15331551).
3. **La 460 (GLP-1 ⊗ 403) sigue sin converger, también con la 414 en 0,6.** Ver el apartado 6: las 25 simulaciones que no convergen de mi rejilla llevan todas el GLP-1 en una persona sin resistencia.

Y una observación docente: con la 460 en 0,2, **el GLP-1 no sube la insulina en ningún caso** (caso 34: insulina +0,03 frente a +0,11 sin él; caso 33: +0,50 frente a +0,56). «Potencia la insulina que pide la glucosa» no se ve en ninguna parte.

**Lo que propongo** (probado; números en el apartado 5):

- **460: GLP-1 ⊗ 404 y 498** (las relaciones del efecto incretina de la comida), no la 403. El agonista de GLP-1 *es* una incretina farmacológica, y la relación que el modelo ya tiene para «las incretinas potencian la insulina de la comida» es esa (29364588). No está dentro del lazo glucosa–insulina, así que no toca la convergencia; no hace nada en ayunas (sin hipoglucemia propia) ni sin célula β (la 402 ya modula la 404, y con J4 la 498). Con 0,5: tras la comida, la tipo 2 con GLP-1 tiene **casi la misma insulina con mucha menos glucosa** (+0,49 con +0,46, frente a +0,51 con +0,70), que es la forma honesta de enseñarlo.
- **461 dentro de la lista de la 402.** Sin célula β el GLP-1 tampoco frena el glucagón: la tipo 1 con GLP-1 queda **exactamente** como sin él (comprobado), y en la tipo 2 pierde efecto cuanto menos célula β queda, que es cierto en clínica. **Es un supuesto para Edu** (S1 del final): hay un estudio en contra (20207828: en la tipo 1 sin péptido C, el GLP-1 baja el glucagón en hiperglucemia). La ficha lo dice: «en la tipo 1 el simulador no le da efecto; en la realidad frena algo el glucagón, pero no sustituye a la insulina».
- **462 (vaciado gástrico): correcto.** Queda sobre la 431 y la 497.
- **El hallazgo 2 no lo he podido arreglar del todo y queda como límite con test.** Lo correcto sería que el GLP-1 potenciara la 411 (la célula α lee más la glucosa: frena más con la glucosa alta y deja subir el glucagón con la baja, como en 15331551). Lo he probado: con 461 en 0,3 y GLP-1 ⊗ 411 en 1, todo sale como en las fuentes (sano con sulfonilurea y GLP-1, −0,28 frente a −0,27 sin él; sano con los tres fármacos, −0,13), **pero no converge con amortiguación 0,2** (14 de 2976, todas con 0,2 y con el GLP-1 en una persona sin resistencia; con 0,1 y 0,15, todas). Con pesos más bajos (0,5 y 0,7), tampoco. **Principal:** la 461 como suma, entre 0,4 y 0,5, con un test de límite (*el GLP-1 añadido a la insulina o a la sulfonilurea no baja la glucemia más de 0,1*) y sin ninguna frase en las fichas que diga que el GLP-1 quita la defensa del glucagón. **Alternativa:** GLP-1 ⊗ 411 (número 467, libre con J5) si la fase G6b encuentra pesos que converjan en toda la banda.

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
- **La escala de la rueda de glucosa oral.** Con la 468 en 0,6, la rueda en 1 sube la glucosa de la tipo 1 tratada tanto como una comida entera (+0,43 frente a +0,47): eso no son 15 g. Propuesta: la rueda va de «sin» a **«dos tomas (30 g)»**, con **0,5 ≈ 15 g**. Y entonces la regla de los 15 se ve sola en el caso 21: con la hipoglucemia del caso 19, una toma (0,5) deja −0,31 («sigue baja: repetir») y dos (1), −0,10. Las cifras en gramos son anclas de la fase G8: **supuesto para Edu** (S3).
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

