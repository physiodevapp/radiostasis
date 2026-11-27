# Insuficiencia cardíaca — Revisión de Fable 5.2 de la propuesta de la IC7 (ejercicio y rehabilitación cardíaca)

27 nov 2026 · revisión fisiológica, docente y de fuentes de `docs/insuficiencia-cardiaca/propuesta-ic7.md` (v0.1, borrador de Opus 5.5). No se ha tocado código, datos ni tests. **Lo marcado [MODELO] cambia contenido docente y lo marcado [MOTOR] cambia el motor: los dos necesitan el visto bueno de Edu.**

> **Aprobada por Edu el 27 nov 2026: X1–X28, todas con la opción principal.** Edu pidió completar el tema siguiendo las recomendaciones sin consultarle cada paso. Manda sobre el borrador donde lo corrige; la v0.2 de `propuesta-ic7.md` ya la integra. Se aplica en la IC7b, después de la IC6b. **Tres cosas conviene que Edu las mire aunque estén aplicadas**, porque son contenido nuevo: la relación 387 (el desuso, X13), el aviso con la estenosis aórtica (X18) y la 109 «neutra» (X11).

**Numeración.** La revisión de la IC6 añadió los casos 39 y 40 a los tratamientos (J20). Los casos de ejercicio pasan por eso de 39–50 a **41–52**, y los tres que propongo son el 53, el 54 y el 55. **En este documento uso los números del borrador (39–50)** para que se pueda leer junto a la v0.1; la v0.2 lleva ya los nuevos (cada uno, dos más).

## Resumen

- **La estructura aguanta.** La sesión de la fase 5 (opción A) da las lecciones de minutos sin tocar la hipertensión, la natremia ni los casos 1–15 (comprobado: diferencia 0). Quitar la 96 y llevar la sesión a la precarga (F1) es la decisión más importante del borrador y es correcta.
- **Las 46 frases del borrador están literalmente en PubMed** (44 con mi script y 2 a mano: ver 6.1, donde hay un fallo del script de cotejo que la IC7b tiene que arreglar).
- **Diez cosas no salen como están escritas** (comprobado con el motor):
  1. **El aviso «sesión no indicada» saltaría en el caso 41** (y en el 47 si se añade una sesión). Los casos 5, 6 y 9 son «húmedos y fríos» en reposo: es el límite O1 de la calibración, no una descompensación. El borrador dice que solo salta en el 43 y el 44.
  2. **El aviso «la presión no sube» saltaría en casi todos con una sesión suave.** Con la rueda en 0,1, la sistólica del sano sube 0,12 y la del caso 4, 0,05. Y en el paciente mejor tratado (entrenado y con betabloqueante) queda al borde con la sesión moderada.
  3. **El caso 42 (disnea «inexplicada») pasa por el motivo equivocado.** La presión de llenado sube +0,10 en la edad sola y +0,09 en el sano: la diferencia que mide el caso (0,22 frente a 0,09) es la que ya había en reposo (0,12).
  4. **El sano en la sesión vigorosa sale «húmedo y caliente»:** presión de llenado 0,43, como la del caso 4 en reposo (0,47).
  5. **Con betabloqueante la frecuencia no «sube menos»: es más baja.** En el caso 4 baja lo mismo en reposo que en la sesión (−0,13 con el 89 en 0,26); la subida es idéntica (+0,50). Y la contractilidad sube igual con el betabloqueante que sin él, cuando la propia fuente de la 370 dice lo contrario.
  6. **La 109 (0,3) es más de lo que la 108 quita.** El sano entrenado pierde sodio (−0,04): el entrenamiento regala gasto. Eso, y no una «rehabilitación», es lo que descongestiona el caso 4 (presión de llenado 0,47 → 0,30) y saca del tope el caso 11 (F5).
  7. **El músculo no enseña nada en el paciente típico** (F7): −0,05 en el caso 4, y el ergorreflejo (378) apenas actúa en el caso 40.
  8. **La capacidad sigue a la FEVI.** En la FE reducida sale casi toda de la contractilidad (383). Desde 1981 se sabe que la función del ventrículo en reposo no predice lo que el paciente puede hacer (PMID 7457405): es justo el error que un fisioterapeuta no debe llevarse.
  9. **La estenosis aórtica hace una sesión perfecta** (gasto 0,67, sistólica +0,49) y ningún aviso lo impide. La prueba de esfuerzo está contraindicada en la estenosis grave con síntomas (PMID 24524744).
  10. **«La FEVI sube un 2,6 %»** se lee como un 2,6 % del valor; son 2,6 puntos de fracción de eyección.
- **Se arreglan con datos y calibración, sin más motor que el del borrador:** dos relaciones reformuladas (375 y 376), dos nuevas (387 y 388), otro criterio para los dos avisos y cinco celdas. El prototipo con todo junto cumple los casos y converge (apartado 2.9).
- **Fuentes:** propongo 9 artículos nuevos y 24 frases, todas cotejadas (apartado 6).
- **Propongo 28 decisiones** (X1–X28), al final, con mi recomendación para P1–P10.

## Cómo lo he comprobado

Prototipo desechable fuera del repositorio, con el motor real (`src/motor/motor.ts`, sin copiar ni cambiar) y el modelo calibrado de esta rama: los nodos y las relaciones 370–386 del borrador como datos, con sus pesos de partida, y las ocho relaciones reutilizadas tomadas de `src/fisiologia/ejercicio.ts`. **Reproduce los números del borrador** a la centésima (caso 39: 0,52; 0,27; 0,75; 0,09; 0,50; −0,32; −0,38; 0,26; caso 46; caso 11 entrenado, 0,46; F4; F8; F9; F10). Los números entre paréntesis son valores del modelo (−1 a +1). No son una calibración.

- **Casos 1–15:** diferencia máxima 0 en las tres escalas, con el borrador y con los cambios que propongo.
- **Convergencia:** 360 sesiones con el borrador (10 pacientes × sedentario y entrenado × rueda 0,2, 0,5 y 1 × «Durante» y «Al terminar» × amortiguación 0,1, 0,15 y 0,3) y 720 con mis cambios (las mismas, con y sin betabloqueante): todas convergen.
- **Betabloqueante:** emulado con la 89 (⊘ 23, 51, 52) en 0,26 y en 0,6 y la 359 del borrador de la IC6 (suma 0,2). La IC6 la ha cambiado a un bloqueo de la 301 (J9): los números del caso 50 se recalculan en la IC7b.
- **Frases:** E-utilities de NCBI con la normalización de `scripts/cotejo.ts` (R = resumen; TC = texto completo de PubMed Central).

## 1. Cómo encaja la sesión

### 1.1 Opción A (P1): de acuerdo

Lo que se enseña es de minutos y la sesión de la fase 5 ya lo hace. La opción B perdería «Durante» y «Al terminar», y una sesión no cambia el sodio.

### 1.2 D1 y P2: el cambio de motor [MOTOR]

El diagnóstico del borrador es exacto. En cuanto la IC6 dé «Horas» al tema, `simular` quitará todas las ruedas de ejercicio fuera de «Horas» (`sinEjercicio`), el reposo de la sesión saldrá sin entrenamiento y el entrenamiento no hará nada en estado estable. Tres precisiones:

- **La regla tiene que decir «al menos una».** «Todas sus relaciones de suma acaban en "horas"» es verdad también para una rueda sin relaciones de suma. La regla: una rueda de ejercicio es «solo en Horas» si **tiene alguna relación de suma y todas llevan `hasta: 'horas'`**. Los `modula` y los `bloquea` no cuentan.
- **Son dos sitios, no uno.** `sinEjercicio` (lo que se quita fuera de «Horas») y `encimaDeHoras` (lo que «Horas» pone encima de la partida). Si solo se cambia el primero, el entrenamiento entraría en «Horas» encima de la partida, como si el paciente se entrenase en unas horas. Con la regla en los dos, el entrenamiento va en la partida.
- **La natremia no cambia, comprobado con sus datos:** prueba de resistencia (253, 257 y 258, las tres `horas/horas`; la 259 es un `modula`), bebida (251; la 252 es un `modula`) y calor (254). Las tres ruedas cumplen la regla. La instantánea de la natremia lo vigila sin regenerarse; la de la hipertensión no pasa por aquí (no tiene «Horas»).

Conviene hacerlo **encima del J3 de la IC6**, que toca la misma función (`encimaDeHoras` añade los desencadenantes del tema): los dos cambios juntos y con sus tests. Tests nuevos: en este tema, el entrenamiento actúa en estado estable; la partida de «Horas» lo lleva; la sesión en «Horas» no hace nada.

- **Principal:** la regla desde el dato, con las tres precisiones.
- **Alternativa:** una lista del tema (`ejercicioSoloEnHoras`). Más explícita, pero es un dato que hay que mantener a mano y la natremia tendría que declararla.

### 1.3 La sesión, el entrenamiento y «Horas» en la interfaz

- **La sesión no tiene escala.** `simular` atiende `momento` antes que la escala. Con «Durante» o «Al terminar», el selector de escala tiene que quedar en estado estable (como en la hipertensión) y, si el usuario está en «Horas», al girar la sesión se vuelve a estado estable. La IC6 hace que en este tema «Horas» sea por defecto la partida aguda (J1): un paciente en las primeras horas de una descompensación no hace una sesión.
- **El entrenamiento en «Minutos», «Días» y la partida aguda.** Sus relaciones de suma son de estado estable (108, 109, 381): no actúan. Sus bloqueos (385 y 386) sí, porque un bloqueo no tiene escala. Es lo mismo que pasa en la hipertensión con la 107. Se acepta y se escribe en la ficha («el entrenamiento se ve en estado estable»). No hace falta el `desde` de la IC6 (J9).

## 2. Las relaciones

| # | Veredicto | Qué cambiar |
| --- | --- | --- |
| 94, 95, 97, 98 | **Bien** | Tal cual |
| 96 | **Bien que no entre** (F1) | — |
| 104, 105 | **Bien** | Tal cual. F9 es correcto |
| 108 | **Bien** | Tal cual |
| 109 | **Bien que entre; el peso, no** [MODELO] | Peso del tema que deje al sano entrenado sin ganar ni perder sodio (2.5) |
| 370 | **Bien** | Además, el betabloqueante la recorta (388, 2.4) |
| 371, 372 | **Bien el signo; frase floja** | La frase es de un esfuerzo isométrico de la mano. A «Respaldo débil» (6.2) |
| 373 | **Bien; menos peso** | De partida 0,25 (2.3) |
| 374 | **Bien** | Frase directa |
| 375, 376 | **Reformular** [MODELO] | 375: la sesión ⊗ 318. 376: la sesión ⊘ 341 (2.2 y 2.3) |
| 377 | **Bien** | Comprobado: sin ella el simpático del sano se queda en 0,13 |
| 378 | **Bien** | Con la 387 actúa también en el caso 40 |
| 379, 380, 381 | **Bien** | La 379 sigue con respaldo débil |
| 382, 384 | **Bien** | — |
| 383 | **Bien el signo; menos peso** [MODELO] | Que no domine la capacidad en la FE reducida (2.7) |
| 385, 386 | **Bien** | La 386, con máximo bajo y contada con los pilares (2.8) |
| 387 (nueva) | **Añadir** [MODELO] | Capacidad funcional → Músculo (+): el desuso (2.6) |
| 388 (nueva) | **Añadir** [MODELO] | Betabloqueante ⊘ 370 (2.4) |

### 2.1 F1: quitar la 96 es lo correcto

Con la 96, el gasto sube lo mismo en el sano que en el corazón que falla, y el caso 3 pasa de −0,61 a +0,34 a tope. Con la 373 el gasto sale de la bomba. No tengo nada que añadir.

### 2.2 La presión de llenado en el ventrículo rígido (375 y 376) [MODELO]

El borrador avisa de que la 376 es una ganancia de 6 sobre una base de 0,05. El problema no es solo estético:

| Sesión moderada | Reposo | Sesión | Sube |
| --- | --- | --- | --- |
| Sano (caso 39) | 0,00 | 0,09 | +0,09 |
| Edad sola (caso 42) | 0,12 | 0,22 | **+0,10** |
| Caso 6 (caso 41) | 0,54 | 0,66 | +0,12 |
| Caso 4 (caso 40) | 0,47 | 0,64 | +0,17 |

La «disnea inexplicada» es que la presión **sube más** con el esfuerzo en el ventrículo rígido. En el prototipo sube lo mismo que en el sano; el caso 42 pasa porque compara valores, no subidas. Y casi toda la subida del sano no viene de la 375: viene de la 341 (la taquicardia sube la presión de llenado) y de la precarga. Sin la 375 ni la 376, el sano sube igual (+0,07).

**Propuesta: que la sesión multiplique lo que la rigidez ya hace.** La 318 (rigidez → presión de llenado) dice «el mismo volumen necesita más presión». Con el esfuerzo, el ventrículo rígido se vuelve todavía más rígido: no se relaja a tiempo. Tiene frase directa: «LV filling pressures increase during dynamic exercise in association with inadequate enhancement of relaxation and acute increases in LV chamber stiffness» y «LV diastolic chamber elastance acutely increased 50% during exercise» (PMID 21478380).

- **375 (nueva forma): Sesión aeróbica ⊗ 318 (+), «Durante»,** de partida 1 (a calibrar; con 2 la edad sola sube +0,17). En el sano no hace nada (rigidez 0). No hay base ni ganancia de 6.
- La 376 del borrador desaparece y su número lo usa la relación del apartado siguiente.

Con la 375 nueva en 1 (y lo demás del borrador): sano +0,07; edad sola +0,12; caso 6 **+0,21**; caso 5 +0,20; caso 4 +0,17 (por la precarga, como debe). Con 2: edad sola +0,17 y caso 6 +0,31.

- **Principal:** la 375 como `modula` de la sesión sobre la 318, y el caso 42 compara **subidas** (la del 42, mayor que la del 39 en 0,1).
- **Alternativa:** la 375 y la 376 del borrador con más base y menos ganancia (0,1 y 3). Lo probé: no separa mejor (sano +0,12; edad sola +0,13).

### 2.3 El sano a tope no puede salir húmedo (376 nueva y 373) [MODELO]

Sesión vigorosa en el sano: presión de llenado **0,43**. El indicador del tema diría «húmedo y caliente» de una persona sana haciendo ejercicio intenso. Sale de dos sitios:

- **La 341** (frecuencia → presión de llenado, umbral 0,3): está pensada para la taquicardia de la fibrilación, que acorta la diástole. En el esfuerzo el corazón sano se relaja más deprisa y aspira la sangre: se llena en menos tiempo sin que suba la presión de la aurícula. Frase: «In response to adrenergic stimulation, as occurs during exercise, the IVPD increases allowing rapid filling without an abnormal increase in LA pressure» (PMID 22974796). En el ventrículo rígido esa reserva falla («inadequate relaxation reserve relative to the shortening of diastole», 21478380), y de eso se ocupa ya la 375 nueva.
- **La 373** en 0,35: la precarga del sano a tope llega a 0,35 y pasa el umbral de la 319.

| Sano | Moderada | Vigorosa |
| --- | --- | --- |
| Borrador | 0,09 | **0,43** |
| Con la sesión ⊘ 341 | 0,04 | 0,32 |
| Con la 373 en 0,2 | 0,08 | 0,26 |
| Con las dos | 0,02 | **0,14** |
| Con las dos (373 en 0,25) y la 375 nueva | 0,00 | 0,16 |

- **376 (nueva forma): Sesión aeróbica ⊘ 341, «Durante»,** máximo de partida 1 (el bloqueo es proporcional a la rueda).
- **373 de partida en 0,25.** El gasto del sano en la sesión moderada baja de 0,75 a 0,71: sigue «↑↑».
- **Caso nuevo (53 en la v0.2): el sano en la sesión vigorosa.** Presión de llenado «=» y perfil «seco y caliente»; gasto ≤ 0,99 (D5).

- **Principal:** las dos, con el caso nuevo como test.
- **Alternativa:** dejarlo y escribir el límite («a tope, el simulador marca húmedo a cualquiera»). No la recomiendo: es lo primero que probará un alumno.

### 2.4 El betabloqueante en la sesión (D2, caso 50 y 388) [MODELO]

Con el 89 en 0,26 y en 0,6, sesión moderada:

| | Frecuencia en reposo | En la sesión | Sube | Contractilidad sube | Sistólica sube |
| --- | --- | --- | --- | --- | --- |
| Caso 4 | 0,05 | 0,55 | +0,50 | +0,15 | +0,42 |
| Caso 4, betabloqueante (0,26) | −0,08 | 0,42 | **+0,50** | +0,14 | +0,41 |
| Caso 4, betabloqueante (0,6) | −0,24 | 0,22 | **+0,46** | +0,10 | +0,27 |

Dos cosas:

1. **La frecuencia es más baja, pero sube lo mismo.** La curva entera baja. El caso 50 del borrador («la frecuencia sube menos que en el 40») se cumple si se lee «es más baja» (0,43 frente a 0,55) y no se cumple si se lee «sube menos» (+0,50 las dos). En la clínica también se recorta la subida, sobre todo cerca del máximo; el modelo no lo hace porque la 95 (retirada vagal) no se bloquea, y su frase dice justo eso. Para el fisioterapeuta la consecuencia práctica es la misma y es la que importa: **una frecuencia objetivo calculada con una fórmula (220 − edad) queda demasiado alta**.
2. **La reserva inotrópica es adrenérgica y el betabloqueante la recorta.** La 370 no pasa por el simpático, así que el betabloqueante no la toca. La fuente de la 370 (PMID 1975152) es un estudio con propranolol y dice: «Both acceleration and velocity are reduced in the presence of beta-blockade at rest and during exercise» y «Propranolol significantly reduced acceleration and velocity during all stages of exercise compared with control values».

- **388 (nueva): Betabloqueante ⊘ 370,** máximo de partida **la mitad** del del 89 del tema (con el mismo máximo y un 89 fuerte, el gasto del caso 4 deja de subir en la sesión: ver 3.2). Es una relación nueva y no un añadido a la lista del 89, porque la 89 es de la biblioteca y la hipertensión la usa: cambiarla movería su instantánea.
- **Caso 50 reescrito:** la frecuencia de la sesión es **más baja** que en el 40 (0,1) y sigue en «↑ o ↑↑»; la contractilidad sube menos que en el 40; la sistólica sigue subiendo (más de 0,1). Si con el 89 definitivo la diferencia a sesión moderada no llega a 0,1, se compara en la vigorosa (0,85 frente a 0,77 con 0,26; frente a 0,63 con 0,6).
- **Textos:** «con betabloqueante la frecuencia es más baja en reposo y en el esfuerzo», nunca «sube menos» sin más. El límite («el simulador baja toda la curva; en la clínica, además, se recorta la subida») va en la ficha.

- **Principal:** la 388, el caso reescrito y la redacción.
- **Alternativa:** sin la 388, con el límite escrito («el simulador no recorta la reserva contráctil con el betabloqueante»).

### 2.5 F4, F5 y P6: la 109 tiene que ser neutra [MODELO]

F4 es correcto: la 108 sola baja la frecuencia y el gasto, el riñón retiene y el entrenamiento congestiona (caso 4 entrenado sin la 109: presión de llenado 0,58, sodio 0,29). Hace falta la 109.

Pero con 0,3 la 109 da más gasto del que la 108 quita. Se ve en el sano, donde no hay nada que mejorar:

| Sano entrenado | 109 = 0,3 | 0,25 | 0,2 |
| --- | --- | --- | --- |
| Sodio | **−0,04** | −0,02 | **0,00** |

Ese gasto de regalo es lo que hace el entrenamiento en los casos enfermos:

| | Reposo | Borrador (0,3) | 109 = 0,25 | 109 = 0,2 | Sin 108 ni 109 |
| --- | --- | --- | --- | --- | --- |
| Caso 4: presión de llenado | 0,47 | **0,30** | 0,35 | 0,40 | 0,40 |
| Caso 4: NT-proBNP | 0,47 | **0,33** | 0,38 | 0,42 | 0,43 |
| Caso 11: sodio | 1,00 | **0,46** | 0,57 | 0,76 | 0,81 |

Con la 109 neutra (0,2 en el prototipo), el entrenamiento hace sobre la congestión lo mismo que sin la 108 ni la 109: lo poco que da frenar el remodelado (386). Es lo honrado. El entrenamiento no es un diurético: mejora la capacidad y cambia poco el corazón (lección 5), y en HF-ACTION el análisis principal no fue significativo («exercise training resulted in nonsignificant reductions in the primary end point», PMID 19351941).

- **Criterio de calibración:** el peso de la 109 del tema (`cambios`) es el que deja al sano entrenado con el sodio en 0 ± 0,01 y el gasto «=». La 108, tal cual.
- **Caso 46:** presión de llenado y NT-proBNP **no más altos** que en el caso 4 (margen 0,02) y el NT-proBNP algo más bajo (0,03). La bajada del NT-proBNP con el entrenamiento en la FE reducida tiene frase (35674912), pero no dice que sea grande.
- **Caso nuevo (54 en la v0.2): el entrenamiento no compensa la sal.** Caso 11 entrenado: sodio «↑↑» (≥ 0,5) y presión de llenado «↑↑». Con la 109 en 0,2 sale 0,76 y 0,74. El sodio deja el tope por la 386; si en la IC7b siguiera en el tope, el caso declara el tope.

- **Principal:** la 109 neutra, el caso 46 con esas celdas y el caso nuevo.
- **Alternativa:** dejar 0,3. El entrenamiento descongestiona de más y saca del tope la descompensación por sal.

**La frase de la 109** es de deportistas. Hay una que cubre la pareja 108 y 109: «Normal adaptations in the trained heart include resting bradycardia, increased LV end-diastolic volume and augmented early diastolic suction on exercise» (PMID 26001845). Se añade a las dos.

### 2.6 F7 y P3: el músculo del paciente típico (387, nueva) [MODELO]

Con la opción A del borrador, el músculo sale del simpático y de la edad. En el paciente de rehabilitación más corriente (FE reducida estable), el simpático está casi en reposo (0,10) y el músculo queda en −0,05. La lección 4 («el músculo también limita») no se ve donde más importa, y el ergorreflejo (378) multiplica la 94 por 1,05: nada.

Lo que más pesa en el músculo de estos pacientes es que se mueven menos. La fuente de la 379 lo dice antes que lo hormonal: «may be a result not only of **reduced physical activity**, but also of metabolic or hormonal derangements» (PMID 32743732). Y es un círculo: quien puede menos, hace menos, y pierde más músculo («a feedback loop links changes in skeletal muscle to abnormal reflex cardiopulmonary control», PMID 8938579).

- **387 (nueva): Capacidad funcional → Músculo periférico (+), estado estable,** de partida 0,4. Es el desuso: el que puede menos se mueve menos. El entrenamiento rompe el círculo (381).

| | Músculo (borrador) | Con la 387 en 0,4 | Entrenado, con la 387 | Capacidad: reposo → entrenado |
| --- | --- | --- | --- | --- |
| Sano | 0,00 | 0,00 | 0,63 | 0,00 → 0,36 |
| Caso 4 | −0,05 | **−0,20** | 0,52 | −0,39 → 0,05 |
| Caso 3 | −0,26 | −0,50 | 0,20 | −0,72 → −0,41 |
| Caso 6 | −0,25 | −0,45 | 0,24 | −0,58 → −0,24 |
| Edad sola | −0,21 | −0,31 | 0,42 | −0,27 → 0,16 |

El bucle es estable (ganancia 0,4 × 0,6 = 0,24): converge en todos. No vuelve al resto del modelo: los casos 1–15 no cambian. Con ella, el simpático de la sesión del caso 40 pasa de 0,32 a 0,36 (el sano, 0,26), y el entrenado vuelve a 0,12.

**Respaldo.** La frase respalda «menos actividad física → músculo». Que la capacidad baja lleve a moverse menos es el paso que pone el modelo. Lo dejo en «Respaldo débil» junto a la 379; no es un supuesto sin artículo, pero Edu debe saber que el origen («capacidad») es una lectura.

Probé también la alternativa sin relación nueva (la 379 en 1,5): caso 4 −0,14, pero cuelga de un simpático de 0,10 y de la mitad floja de la frase.

- **Principal:** la 387, con la 379 y la 380 como están.
- **Alternativa:** la opción A del borrador, con el límite escrito («en la FE reducida compensada el simulador no enseña el músculo enfermo»).

### 2.7 La capacidad no es la FEVI (383) [MODELO]

Con los pesos del borrador, la capacidad del caso 4 (−0,31) sale casi entera de la contractilidad: 0,6 × −0,41. Un alumno leerá «FEVI baja, capacidad baja». Es el error clásico:

- «measures of left ventricular performance obtained at rest do not accurately reflect exercise tolerance and symptomatic status of patients with congestive heart failure» (PMID 7457405; correlación con la fracción de eyección, r = −0,06).
- «This limitation bears little relationship to conventional measures of either left ventricular function or the haemodynamic profile of the patient» (PMID 8938579).

No propongo quitar la 383: por Fick, el corazón cuenta, y su frase lo respalda. Propongo que no mande:

- **Criterio de calibración:** en el caso 4, el músculo aporta a la capacidad al menos tanto como la contractilidad. Con la 387 en 0,4, la 383 en 0,4 y la 382 en 0,6 todavía no llega (−0,10 del músculo y −0,16 de la contractilidad; capacidad −0,30): la IC7b baja la 383 o sube la 382 hasta que se cumpla. Y el caso 4 entrenado tiene la capacidad «=» o mejor **con la contractilidad igual**: es el caso 46, que ya lo pide.
- **Error frecuente nuevo:** «con la FEVI baja, la capacidad es baja» (apartado 5).
- **Texto de la ficha de la capacidad:** «no se puede adivinar con la ecografía: hay que medirla».

- **Principal:** el criterio, el error y el texto.
- **Alternativa:** los pesos del borrador, con el error frecuente igualmente.

### 2.8 Lo demás

- **370–372.** La reserva inotrópica como suma con dos moduladores funciona: la contractilidad sube +0,27 en el sano, +0,15 en el caso 4 y +0,03 en el 3. Bien.
- **374.** La precarga del caso 6 apenas se mueve (−0,12 → −0,08) y la presión sube: Kitzman.
- **377.** Necesaria. Es la 99 sobre el sensor de este tema.
- **385.** Hace poco en el paciente compensado (simpático 0,10 → 0,08): es el límite C29 y está bien dicho. No le pongo `desde`.
- **386 y los pilares (J5 de la IC6).** La IC6 limita a 0,6 la suma de los bloqueos de la 302 que van juntos. La 386 se suma a ellos: con 0,3 serían 0,9 con los cuatro pilares y el entrenamiento. **Máximo de partida 0,2** y un test en la IC7b: con el daño a tope, los cuatro pilares y el entrenamiento, el remodelado no baja de un suelo (el mismo que fije la IC6b para los pilares, menos 0,1).
- **`momento` en los moduladores.** La 374 no lo necesita (modula una relación que solo actúa «Durante»). La 375 y la 376 nuevas sí lo llevan: son de la sesión.
- **D5.** Gasto del sano a tope: 0,97 con el borrador y 0,95 con mis cambios. Dentro del límite (≤ 0,99) y sin oscilar.

### 2.9 Todo junto

Con la 373 en 0,25, la 375 y la 376 nuevas (1 y 1), la 387 (0,4), la 388 (0,5), la 109 en 0,2 y la 383 en 0,4. No es una calibración: dice que cabe.

| Caso (número del borrador) | Qué se mira | Valor |
| --- | --- | --- |
| 39 | Frecuencia; contractilidad; gasto; presión de llenado; sistólica | 0,53; 0,27; 0,71; **0,00**; 0,48 |
| 39, vigorosa | Presión de llenado; gasto | **0,16** (a 0,01 del corte: lo afina la IC7b); 0,95 |
| 40 | Gasto; contractilidad sube; presión de llenado; sistólica; músculo | 0,59; +0,17; 0,47 → 0,59; 0,37; −0,17 |
| 41 | Precarga; presión de llenado; gasto | −0,12 → −0,08; 0,54 → **0,72**; 0,49 |
| 42 | Presión de llenado: sube | +0,06 frente a +0,00 del sano (con la 375 en 2, más) |
| 43 | Gasto; sistólica sube; simpático | −0,25; +0,08; 0,78 |
| 45 | Sistólica; media | −0,20; −0,20 |
| 46 | Frecuencia; capacidad; presión de llenado; NT-proBNP; remodelado; contractilidad | −0,24; −0,30 → **0,14**; 0,47 → 0,40; 0,47 → 0,42; 0,24 → 0,17; −0,41 → −0,39 |
| 47 | Capacidad; contractilidad | −0,58 → −0,25; 0,03 → 0,04 |
| 48 | Simpático; frecuencia; presión de llenado | 0,13; 0,21; 0,50 (frente a 0,36; 0,56; 0,59) |
| 49 | Frecuencia; capacidad; gasto; sodio | −0,29; 0,36; 0,00; 0,00 |
| 50 (89 en 0,26, 388 en 0,5) | Frecuencia; contractilidad sube; gasto; sistólica sube | 0,44 (frente a 0,56); 0,00 (frente a +0,17); 0,38 (frente a 0,59); +0,28 |
| Caso 11 entrenado | Sodio; presión de llenado | 0,76; 0,74 |

**Lo que queda justo y tiene que vigilar la IC7b:** la sistólica del paciente **entrenado y con betabloqueante** sube poco en la sesión moderada (caso 4: +0,10 con la rueda en 0,5 y +0,03 en 0,35; aquí con la 388 en 0,5). Sale del entrenado (menos simpático con el mismo esfuerzo y más vasodilatación) y del betabloqueante juntos. Pasa también con el borrador sin cambios (caso 6 entrenado con el 89 en 0,6: +0,08). Es lo que hace frágil el aviso 2 (3.2).

## 3. Los avisos (P7)

Son la parte que más le sirve a un fisioterapeuta y la que peor está definida. De acuerdo con que haya dos y con que lleven código propio.

### 3.1 Aviso 1, «sesión no indicada»: el criterio

El borrador: «si el paciente de reposo no equilibra (algún tope declarado de agua o sodio) o es húmedo y frío». Reposo de los 15 casos:

| Caso | Sodio | Gasto | Presión de llenado | Perfil |
| --- | --- | --- | --- | --- |
| 3 (daño 1) | **1,00** | −0,61 | 0,90 | Húmedo y frío |
| 4 | 0,14 | −0,08 | 0,47 | Húmedo y caliente |
| 5 (hipertensión) | 0,12 | **−0,23** | 0,63 | **Húmedo y frío** |
| 6 (FE conservada del mayor) | 0,10 | **−0,19** | 0,54 | **Húmedo y frío** |
| 9 (fibrilación y ventrículo rígido) | 0,29 | **−0,24** | 0,80 | **Húmedo y frío** |
| 11 (daño leve y sal) | **1,00** | 0,09 | 0,78 | Húmedo y caliente |

Los casos 5 y 6 son «fríos» por el límite O1 de la calibración (en la clínica, la FE conservada en reposo suele ser «húmeda y caliente»). Con el criterio del borrador, el aviso saltaría en el caso 41, que es la lección de la FE conservada, y diría «este paciente no está estable».

- **Criterio principal: el tope, no el perfil.** Salta si en reposo el sodio o el agua están en el tope del tema (`fueraDeRango.umbral`, 0,95), **lo declare el caso o no** (con las ruedas libres no hay caso). En este modelo, descompensado es eso: no equilibra. Casos 3 y 11: sí; 4, 5, 6, 7, 8, 9, 12 y 15: no.
- **También con el entrenamiento.** Con el caso 3 y la rueda de entrenamiento a tope, la capacidad sube de −0,64 a −0,33 y el remodelado baja: el simulador «rehabilita» a un paciente descompensado y nada lo avisa. El aviso sale también con la rueda de entrenamiento por encima de 0, con otra frase («no se empieza un programa»).
- **Alternativa:** añadir «o húmedo y frío con el gasto en "↓↓"». No cambia nada hoy (solo el caso 3 lo cumple y ya está en el tope) y arrastra el límite O1.

### 3.2 Aviso 2, «la presión no sube»: el criterio

Subida de la sistólica según la rueda de la sesión (borrador, sin betabloqueante):

| | 0,1 | 0,2 | 0,35 | 0,5 | 1 |
| --- | --- | --- | --- | --- | --- |
| Sano | 0,12 | 0,24 | 0,40 | 0,50 | 0,57 |
| Caso 4 | **0,05** | 0,15 | 0,29 | 0,42 | 0,58 |
| Caso 6 | **0,07** | 0,17 | 0,31 | 0,41 | 0,53 |
| Caso 8 (fibrilación) | **0,05** | 0,12 | 0,25 | 0,38 | 0,58 |
| Caso 3 | 0,02 | 0,04 | **0,06** | **0,06** | **0,04** |

Con «sube menos de 0,1», el aviso salta en cualquier paciente con una sesión suave: es poca carga, no un signo de alarma. Y en el paciente entrenado y con betabloqueante queda al borde con la sesión moderada (2.9).

- **Criterio principal, tres condiciones:** (1) la rueda de la sesión en «moderada» o más (≥ 0,35); (2) la sistólica sube menos de 0,1 respecto al reposo, o baja; (3) **el gasto de la sesión no llega a «↑»** (< 0,15). La tercera separa «la bomba no responde» (caso 3: gasto −0,26) de «el entrenado con betabloqueante sube poco la presión porque le cuesta poco» (gasto 0,3–0,5).
- **Test en matriz (IC7b):** no salta en ningún paciente estable (sano y casos 4, 6, 7, 8 y 15) × sedentario y entrenado × sin y con betabloqueante a dosis plena × rueda 0,35, 0,5, 0,65 y 1; salta en el caso 3 sin entrenar con la rueda en 0,35, 0,5 y 0,65.
- **Alternativa:** sin aviso, solo el texto de «Qué mirar» del caso 43.

**Es la pieza más frágil de la fase, y depende del betabloqueante definitivo de la IC6b.** La matriz con las tres condiciones, en mi prototipo:

| | 89 en 0,26 | 89 en 0,6 |
| --- | --- | --- |
| Borrador (sin la 388) | Solo el caso 3 y el caso 9 entrenado (fibrilación rápida con ventrículo rígido): **bien** | Además, tres celdas con la rueda en 0,35 (casos 6, 7 y 8, entrenados y con betabloqueante) |
| Con mis cambios y la 388 con el mismo máximo que el 89 | Además, dos celdas al borde con la rueda en 0,35 (casos 7 y 8, entrenados y con betabloqueante: gasto 0,14 y 0,08) | **Falla mucho:** el caso 4 con betabloqueante, rueda 0,35, tiene el gasto en −0,02 y la sistólica en +0,06 |

De ahí salen tres reglas para la IC7b:

1. **Una restricción de calibración nueva:** caso 4 con betabloqueante a dosis plena y sesión moderada (0,5): gasto «↑» o más y la sistólica sube 0,15 o más. Un betabloqueante que no deja subir el gasto en el paciente estable está mal calibrado, haya aviso o no. Ata el máximo de la 388 (por eso de partida va a la mitad del 89).
2. Si con eso la matriz falla solo con la rueda en 0,35, la condición (1) sube a 0,5.
3. Si aun así falla, **el aviso 2 pasa a la alternativa** (texto en «Qué mirar» del caso 43) y se dice en `calibracion.md`. Prefiero no tener aviso a tener uno que salte en el paciente bien tratado.

Los umbrales los reviso en la IC7b'.

**Lo que dice la clínica y lo que puede decir el texto.** Lo que obliga a parar es que la sistólica **baje** con el esfuerzo («a drop in systolic blood pressure below standing preexercise values during treadmill testing indicates an increased risk for cardiac events», PMID 3191592; la caída de la sistólica entre los signos que aparecen con un Borg bajo, 24778550). Que suba poco es un dato de mal pronóstico (20379044, 29470280), no una orden de parar por sí sola. En el modelo la sistólica del caso 3 no llega a bajar (+0,02 a +0,08; con betabloqueante a dosis alta, 0,00): el aviso es de un nivel, pero el texto tiene que distinguir.

### 3.3 La estenosis aórtica [MODELO]

Caso 7 con sesión moderada: gasto 0,67, sistólica +0,49, contractilidad +0,25. Una respuesta de libro. Es el efecto de la 343 que ya anunciaba D5: con la contractilidad alta, la poscarga deja de restar gasto. En la estenosis grave el obstáculo es fijo y el gasto no puede subir así; el síncope de esfuerzo es uno de sus tres síntomas. El modelo no puede enseñarlo sin tocar la 343, y no lo propongo.

Lo que sí propongo: que el aviso 1 salte también con la estenosis aórtica en «grave» (rueda ≥ 0,5) si el paciente tiene congestión (presión de llenado «↑» o más, que en el caso 7 es 0,60). Frase: «Exercise stress testing with or without imaging is strictly contraindicated in symptomatic patients with severe aortic stenosis» (PMID 24524744). Y un caso (55 en la v0.2): caso 7 con sesión moderada → aviso, con la nota de que la respuesta que dibuja el simulador no es fiable aquí.

- **Principal:** el aviso con la estenosis y el caso.
- **Alternativa:** solo el límite en la ficha de la estenosis y en la de la sesión.

**La fibrilación rápida sin controlar** (casos 8 y 9: frecuencia de reposo 0,78–0,80) también es motivo para no hacer la sesión. **No he encontrado una frase en PubMed que lo diga literalmente** (los documentos de consenso lo ponen en tablas, no en el resumen). No entra en el aviso. Va como texto en «Qué mirar» si en la IC7c aparece la frase; si no, a «Límites».

### 3.4 Los textos (borrador para la IC7c)

- **Aviso 1 (tope):** «Este paciente está descompensado: retiene sodio y agua sin llegar a un equilibrio. No es momento de una sesión de entrenamiento. Primero hay que tratar la congestión; el entrenamiento es para el paciente estable.»
- **Aviso 1 (con la rueda de entrenamiento):** «El entrenamiento es para el paciente estable. Lo que dibuja aquí el simulador no vale para un paciente descompensado.»
- **Aviso 1 (estenosis aórtica):** «Estenosis aórtica grave con síntomas: el esfuerzo está contraindicado hasta que se trate la válvula. El simulador no dibuja bien esta sesión.»
- **Aviso 2:** «La presión sistólica casi no sube y el gasto tampoco: el corazón no responde al esfuerzo. Es un signo de alarma. Si la sistólica baja por debajo de la de reposo, hay que parar la sesión y avisar.»

Fuera la frase «con betabloqueante la frecuencia sube menos, pero la presión tiene que subir»: mezcla dos cosas y la segunda mitad no es verdad para el entrenado. Los cuatro textos los repaso con las fichas en la IC7c.

**D4 (la IC6 no pone aviso de hipotensión, J18).** Compatible: el de la IC6 sería de la presión media en reposo con fármacos; este es de la respuesta al esfuerzo. La IC6 escribe el límite en tres fichas; la ficha de la sesión enlaza con él («con vasodilatadores, la presión al terminar baja más»). Test en la IC7b: «Al terminar» con los cuatro pilares, la sistólica no pasa a «↓↓».

## 4. Los casos (P9)

De acuerdo con usarlos como batería, con estos cambios. Números del borrador; en la v0.2, dos más.

| Caso | Borrador | Cambio |
| --- | --- | --- |
| 39 | Presión de llenado «=» | Igual. Añadir: perfil «seco y caliente». La sistólica «↑ o ↑↑» (F12), de acuerdo |
| 40 | Gasto y contractilidad menores que en el 39 | Igual. Añadir: simpático mayor que en el 39 (0,05), por el ergorreflejo (387 y 378) |
| 41 | Presión sin volumen | Igual. Añadir: **ningún aviso** (3.1) y la subida de la presión de llenado mayor que la del 39 (0,1) |
| 42 | «En la sesión, ↑ y mayor que en el 39 (0,1)» | **La subida** desde el reposo es mayor que la del 39 (0,1). El valor en la sesión, «= o ↑» |
| 43 | Los dos avisos | Igual, con los criterios nuevos. La sistólica «sube menos de 0,1» y el gasto «↓» |
| 44 | Aviso 1 por el tope | Igual. **El aviso 2 no salta** (la sistólica sube 0,46 y el gasto 0,73): se comprueba |
| 45 | Al terminar | Igual |
| 46 | Presión de llenado y NT-proBNP más bajos (0,1) | **No más altos** (0,02) y NT-proBNP más bajo (0,03); capacidad mayor (0,2); músculo de «↓ o =» a «↑»; contractilidad igual (0,05) (2.5) |
| 47 | Capacidad mayor; rigidez igual | Igual. Añadir: presión de llenado igual (0,05): el entrenamiento no descongestiona al ventrículo rígido |
| 48 | Simpático, frecuencia y presión de llenado más bajos | Igual. Añadir: la sistólica sigue subiendo (más de 0,1) y **el aviso 2 no salta** |
| 49 | Control | Igual. Añadir: sodio «=» con margen 0,01 (es el criterio de la 109) |
| 50 | «La frecuencia sube menos» | **Es más baja** (0,1) y sigue «↑ o ↑↑»; la contractilidad sube menos; el aviso 2 no salta (2.4) |
| 53 (nuevo) | — | El sano en la sesión vigorosa: presión de llenado «=», «seco y caliente», gasto ≤ 0,99 |
| 54 (nuevo) | — | Caso 11 entrenado: sodio y presión de llenado «↑↑». El entrenamiento no compensa la sal |
| 55 (nuevo) | — | Caso 7 con sesión moderada: aviso 1 por la estenosis |

**El perfil durante la sesión.** Los casos 5 y 6 pasan de «frío» en reposo (O1) a «caliente» en la sesión, porque el gasto sube. El alumno puede leer «el ejercicio lo calienta». La ficha del perfil y «Qué mirar» del caso 41 tienen que decirlo: durante el esfuerzo el gasto sube en casi todos; lo que se compara es **cuánto**, con el caso 39.

**Las parejas** del borrador están bien. Añado: 41 frente a 47 (la sesión congestiona al ventrículo rígido y el entrenamiento no lo descongestiona: mejora por el músculo) y 43 frente a 44 (dos descompensados: en uno fallan los dos avisos; en el otro la presión responde y aun así no se entrena).

## 5. «En la consulta de fisioterapia» y errores frecuentes

### 5.1 Las cifras, una a una

Todas tienen frase. Estas necesitan corrección:

| Cifra del borrador | Qué pasa | Cómo queda |
| --- | --- | --- |
| «La FEVI sube un **2,6 %**» | La frase da una diferencia de medias de 2,59 en fracción de eyección: son **puntos** | «La fracción de eyección sube unos **2,6 puntos** (por ejemplo, de 30 a 32,6 %)» |
| «+3,0 mL/kg/min en un programa de 6 meses» (31365304) | Es un estudio de 27 pacientes; «6 meses» está en otra frase del resumen | Añadir la frase («before and after 6 mo of exercise-based cardiac rehabilitation») y decir «en un estudio pequeño». O quitarla: ya está el metaanálisis |
| «Menos ingresos el primer año: **14**» | Correcto: es el número que hay que tratar para evitar **un ingreso por cualquier causa** hasta un año | Decir «por cualquier causa». Y añadir lo que no se sabe: en el primer año no cambia la mortalidad («may make little or no difference in all-cause mortality over the short term») |
| HF-ACTION, «reducción modesta al ajustar» | El análisis principal **no** fue significativo | Decirlo primero: «el resultado principal no fue significativo; al ajustar por los factores de pronóstico, una reducción modesta» |
| «Es seguro»: 3222 horas-paciente sin muertes | Son 174 pacientes que entrenaron, en ocho estudios | «En los ensayos (174 pacientes, 3222 horas de entrenamiento) no hubo ninguna muerte atribuible». No «es seguro» sin más |
| «La respuesta de la sistólica tiene valor pronóstico» | Correcto | Añadir la caída de la sistólica por debajo de la de reposo (3191592) |

Las demás (3,05 y 2,3 mL/kg/min; 37 y 35 m; 17 %; 95 y 74 minutos; 2,1 mL/kg/min de PRESERVE-HR) están bien.

**Tres líneas que añadiría**, las tres con frase:

- **«La ecografía no dice cuánto puede hacer».** La función del ventrículo en reposo no predice la tolerancia al esfuerzo (7457405): la capacidad se mide (prueba de esfuerzo, marcha de 6 minutos).
- **«Con betabloqueante, la frecuencia objetivo no sale de una fórmula».** La frecuencia es más baja en reposo y en el esfuerzo: frecuencia y Borg juntos (24778550).
- **«Cuándo no».** El paciente descompensado (19351941) y la estenosis aórtica grave con síntomas (24524744).

### 5.2 Errores frecuentes

| N.º | Decisión |
| --- | --- |
| IC-E19 | **Fuera.** Repite la IC-E11. La IC-E11 se queda y apunta a los casos 41 y 42 |
| IC-E20 | Bien |
| IC-E21 | Bien, con la redacción «es más baja», y la fórmula de la frecuencia objetivo |
| IC-E22 | Bien. Texto: «la alarma es que no suba; y si baja, se para» |
| IC-E23 | Bien. Añadir la estenosis aórtica |
| **Nuevo (IC-E19)** | «Con la FEVI baja, la capacidad es baja» → no se correlacionan (7457405, 8938579); caso 46: la capacidad mejora con la contractilidad igual |
| **Nuevo (IC-E24)** | «La rehabilitación descongestiona» → mejora la capacidad; la congestión se trata con fármacos y con la sal (casos 46, 47 y 54) |
| **Nuevo (IC-E25)** | «Al acabar, se para y ya está» → al terminar la presión baja (caso 45): vuelta a la calma |

## 6. Fuentes

### 6.1 Las del borrador

**46 de 46 literales.** 43 en el resumen y 1 en el texto completo (24975908) con el script; las 2 de 35775383 están en su texto completo (las he leído en PMC9542249), pero **`scripts/cotejar.ts` no las encontrará**: busca `<body>` y el XML de ese artículo trae `<body id="…">`. La IC7b tiene que cambiar esa expresión por `<body[^>]*>` (una línea, en el script y no en el motor; con su caso en `tests/cotejo.test.ts` si la función se saca a `cotejo.ts`). Si no se quiere tocar, hay una frase en el resumen que sirve para la P4 y la lección 3: «Cardiac as well as extracardiac components play a role for the limited exercise capacity, including an impaired cardiac and peripheral vascular reserve, a limitation in mechanical ventilation and/or gas exchange with reduced pulmonary vascular reserve, skeletal muscle dysfunction and iron deficiency/anaemia».

### 6.2 Respaldo débil (se añade a la lista del borrador)

- **371 y 372.** La frase de 37348013 es de un esfuerzo isométrico de la mano con oclusión (metaborreflejo), no de ejercicio dinámico, y habla de la reserva frente a un aumento de la resistencia. El sentido vale (la FE reducida no tiene reserva contráctil); el contexto, no del todo. La 372 no tiene frase propia: usa la misma.
- **387.** La frase respalda «menos actividad física → músculo»; que la capacidad baja lleve a moverse menos lo pone el modelo (2.6).
- **379, 376 y 109:** como dice el borrador; la 376 del borrador desaparece y la 109 gana una frase (2.5).

### 6.3 Artículos y frases nuevos (cotejados el 27 nov 2026: 24 de 24, todos en el resumen)

| PMID | Artículo | Frase | Para |
| --- | --- | --- | --- |
| 21478380 | Borlaug et al., reserva diastólica en el ejercicio en la FE conservada (Heart 2011) | «In patients with newly diagnosed HFpEF, LV filling pressures increase during dynamic exercise in association with inadequate enhancement of relaxation and acute increases in LV chamber stiffness.» · «LV diastolic chamber elastance acutely increased 50% during exercise» · «suggesting inadequate relaxation reserve relative to the shortening of diastole» | 375 nueva; casos 41 y 42 |
| 22974796 | Aumento adrenérgico de la succión diastólica (JACC Cardiovasc Imaging 2012) | «In response to adrenergic stimulation, as occurs during exercise, the IVPD increases allowing rapid filling without an abnormal increase in LA pressure.» · «In patients with preserved EF, DD is associated with a reduced adrenergic augmentation of the IVPD from the mid-LV to the LV apex, reflecting less apical suction.» | 376 nueva; caso 53 |
| 1975152 | (ya en el borrador, 370) | «Both acceleration and velocity are reduced in the presence of beta-blockade at rest and during exercise.» · «Propranolol significantly reduced acceleration and velocity during all stages of exercise compared with control values» · «Peak aortic blood flow acceleration and velocity measured by Doppler echocardiography have been documented to be accurate descriptors of left ventricular systolic function.» | 388; caso 50 |
| 26001845 | Fundamento de la prueba de esfuerzo diastólica (Heart 2015) | «Normal adaptations in the trained heart include resting bradycardia, increased LV end-diastolic volume and augmented early diastolic suction on exercise.» | 108 y 109 en este tema; caso 49 |
| 7457405 | Franciosa et al., capacidad de esfuerzo y función del ventrículo en reposo (Am J Cardiol 1981) | «Thus, measures of left ventricular performance obtained at rest do not accurately reflect exercise tolerance and symptomatic status of patients with congestive heart failure.» | 383; IC-E19 nuevo; consulta |
| 8938579 | Coats, la «hipótesis del músculo» (J Mol Cell Cardiol 1996) | «This limitation bears little relationship to conventional measures of either left ventricular function or the haemodynamic profile of the patient.» · «a feedback loop links changes in skeletal muscle to abnormal reflex cardiopulmonary control» | 387; 383; lección 4 |
| 10347330 | Ponikowski et al., el ergorreflejo y la limitación (Am Heart J 1999) | «In chronic heart failure, the overactivity of the ergoreflex is related to a degree of functional limitation» · «correlated highly with the ergoreflex contribution to ventilatory response during handgrip test» | 378; ficha del ergorreflejo |
| 32743732 | (ya en el borrador, 379 y 381) | «may be a result not only of reduced physical activity, but also of metabolic or hormonal derangements that favour catabolism over anabolism.» | 387 (la misma frase que la 379) |
| 24524744 | Prueba de esfuerzo en la estenosis aórtica (JACC Cardiovasc Imaging 2014) | «Exercise stress testing with or without imaging is strictly contraindicated in symptomatic patients with severe aortic stenosis.» · «the development of symptoms during exercise or an abnormal blood pressure response are associated with poor outcome» | Aviso 1 (estenosis); caso 55 |
| 3191592 | Hipotensión inducida por el ejercicio (Circulation 1988) | «a drop in systolic blood pressure below standing preexercise values during treadmill testing indicates an increased risk for cardiac events» · «is best defined as a drop in systolic blood pressure during exercise below the standing preexercise value» | Aviso 2; IC-E22; consulta |
| 19351941 | (ya en el borrador) | «In the protocol-specified primary analysis, exercise training resulted in nonsignificant reductions in the primary end point of all-cause mortality or hospitalization and in key secondary clinical end points.» | Consulta; 2.5 |
| 30695817 | (ya en el borrador) | «Cardiac rehabilitation may make little or no difference in all-cause mortality over the short term» | Consulta |
| 31365304 | (ya en el borrador) | «HFrEF patients were evaluated before and after 6 mo of exercise-based cardiac rehabilitation.» | Consulta |
| 27748473 | (ya en el borrador) | «Eight intervention studies were included providing a total of 174 exercising subjects and 143 control subjects» | Consulta |
| 35775383 | (ya en el borrador) | La frase del resumen de 6.1 | P4, lección 3 (si no se arregla el script) |

Artículos nuevos para `bibliografia.ts`, además de los del borrador: **21478380, 22974796, 26001845, 7457405, 8938579, 10347330, 24524744 y 3191592** (y 3191592 es de enfermedad coronaria sobre todo: se cita por la definición de la caída, no por la insuficiencia).

**Limitación.** 3191592 es de una población general de varones remitidos a prueba de esfuerzo, no de insuficiencia cardíaca. Para la insuficiencia quedan 20379044 y 29470280 (valor pronóstico de la respuesta) y 24778550 (la caída como signo clínico). El texto del aviso no debe decir más que eso.

## 7. Calibración: riesgos que añado

1. **El aviso 2 y el paciente entrenado con betabloqueante** (2.9 y 3.2): depende del 89 y de los pilares definitivos. Es el test en matriz, con sus tres reglas.
2. **El sano a tope** (0,16 en mi prototipo, a 0,01 del corte): la 373, la 376 y la 319 tiran de él.
3. **El caso 42** depende de una sola relación (375) sobre una rigidez de 0,16. Si no llega al margen 0,1 sin pasar al caso 6 de «↑↑» al tope, el margen baja a 0,05 y se dice.
4. **La 387 es un bucle.** Estable con 0,4 × 0,6; la IC7b comprueba la banda de amortiguación (0,1 a 0,3) con ella y limita el producto de la 382 y la 387 a 0,4.
5. **La 388 y la 359 de la IC6** (ahora un bloqueo de la 301 desde estado estable, J9): en la sesión actúa. La contractilidad de reposo del caso 4 con betabloqueante cambiará respecto a mi prototipo.
6. **Los tres cambios de motor de la IC6** (J2, J3 y J9) y el de D1 tocan `compilar`, `sumaEntradas` y `encimaDeHoras`. El de D1 va el último y con las dos instantáneas sin regenerar.
7. **Las dos instantáneas y los casos 1–40** no cambian con nada de esto: es el primer test de la IC7b, antes de calibrar.

## 8. Límites que faltan en el borrador

- **La estenosis aórtica en la sesión** responde como un corazón sano (3.3).
- **El betabloqueante baja toda la curva de la frecuencia;** no recorta la subida (2.4).
- **La sistólica no llega a bajar** por debajo de la de reposo en ningún caso: el simulador enseña «no sube», no «cae» (3.2).
- **El entrenamiento solo se ve en estado estable** (1.3).
- **El perfil «frío» de los casos 5 y 6 en reposo** (O1) se vuelve «caliente» en la sesión (4).
- **Sin fibrilación rápida en los avisos** (3.3).
- **La capacidad no cambia con los fármacos** (ni con el betabloqueante ni con los pilares, salvo por la contractilidad y el remodelado): es de reposo.

## 9. Decisiones para Edu

| # | Decisión | Principal | Alternativa |
| --- | --- | --- | --- |
| X1 | **P1:** cómo encaja la sesión | Opción A: la sesión de la fase 5 y el entrenamiento como rueda de estado estable | B: «Horas» |
| X2 | **D1, P2** [MOTOR]: «solo en Horas» desde el dato | Una rueda de ejercicio es «solo en Horas» si tiene alguna relación de suma y todas llevan `hasta: 'horas'`; en `sinEjercicio` y en `encimaDeHoras`; encima del J3 de la IC6; tests propios; instantáneas sin regenerar | Lista del tema |
| X3 | **La sesión y «Horas» en la interfaz** | La sesión no tiene escala: «Durante» y «Al terminar» van en estado estable y girarla saca de «Horas». El entrenamiento solo se ve en estado estable (ficha) | — |
| X4 | **F1 y 373** | Sin la 96; 373 de partida 0,25 | 0,35 |
| X5 | **375** [MODELO] | Sesión aeróbica ⊗ 318 (+), «Durante»: el ventrículo rígido se vuelve más rígido con el esfuerzo (21478380). Sin la ganancia de 6 | 375 y 376 del borrador |
| X6 | **376** [MODELO] | Sesión aeróbica ⊘ 341, «Durante» (22974796), y el caso del sano a tope: presión de llenado «=» | Aceptar «húmedo» a tope y escribirlo |
| X7 | **370–372, 374, 377, 378** | Como en el borrador; 371 y 372, a «Respaldo débil» | — |
| X8 | **388** [MODELO] | Betabloqueante ⊘ 370 (1975152), máximo de partida la mitad del del 89 del tema; restricción: caso 4 con betabloqueante y sesión moderada, gasto «↑» y la sistólica sube 0,15 | Sin ella, con el límite escrito |
| X9 | **D2 y caso 50** | «La frecuencia es más baja en reposo y en el esfuerzo»; el caso compara valores (0,1), la contractilidad y la sistólica | La redacción del borrador |
| X10 | **Barorreflejo** (99, 106, 377) | Como en el borrador | — |
| X11 | **F4, F5, P6** [MODELO]: la 109 | Neutra: el peso que deja al sano entrenado con el sodio en 0 ± 0,01 (0,2 en el prototipo). Caso 46 con celdas nuevas; caso 54 (el entrenamiento no compensa la sal) | 0,3 |
| X12 | **Frase de la 108 y la 109 en este tema** | Añadir 26001845 | Solo la de deportistas |
| X13 | **F7, P3** [MODELO]: el músculo | 387: Capacidad funcional → Músculo (+0,4, estable), el desuso. La 379 y la 380, como están. A «Respaldo débil» | Opción A del borrador, con el límite |
| X14 | **383** [MODELO]: la capacidad no es la FEVI | Criterio de calibración (en el caso 4 el músculo pesa al menos como la contractilidad), error frecuente y texto de la ficha | Pesos del borrador |
| X15 | **P10:** la capacidad, rasgo de reposo | Aprobar | Calcularla en la sesión |
| X16 | **385 y 386** | 385 como en el borrador; 386 con máximo 0,2 y contada con los bloqueos de la 302 de los pilares (J5 de la IC6), con test | 0,3 |
| X17 | **Aviso 1: criterio** | El tope de sodio o agua en reposo (declarado o no), no el perfil. También con la rueda de entrenamiento | Añadir «húmedo y frío con el gasto ↓↓» |
| X18 | **Aviso 1: estenosis aórtica** [MODELO] | Salta con la estenosis ≥ 0,5 y presión de llenado «↑» o más (24524744); caso 55. La fibrilación rápida, fuera hasta tener frase | Solo el límite en las fichas |
| X19 | **Aviso 2: criterio** | Rueda ≥ 0,35, la sistólica sube menos de 0,1 y el gasto no llega a «↑». Test en matriz con el betabloqueante definitivo; si no cabe ni con la rueda ≥ 0,5, pasa a la alternativa | Sin aviso: texto en «Qué mirar» del caso 43 |
| X20 | **Textos de los avisos** (3.4) | Los cuatro borradores; los repaso en la IC7c | — |
| X21 | **P4:** incompetencia cronotrópica | No ahora | Rigidez ⊗ 95 (389) |
| X22 | **P5:** fuerza | No en la IC7. El 389 queda libre | Importar 100–103 y 118 |
| X23 | **P8:** dónde se ven el músculo y la capacidad | Medidor y fila, sin diseño. Texto del perfil en la sesión (casos 5 y 6) | Encargo al modo diseño |
| X24 | **P9: casos** | La tabla del apartado 4; numeración 41–55 (dos más que el borrador, más los tres nuevos) | — |
| X25 | **«En la consulta»** | Las seis correcciones y las tres líneas nuevas de 5.1 | — |
| X26 | **Errores frecuentes** | IC-E19 pasa a ser «FEVI baja = capacidad baja»; nuevos IC-E24 e IC-E25 | — |
| X27 | **Fuentes** | Ocho artículos nuevos; arreglar `<body>` en `scripts/cotejar.ts` | Usar la frase del resumen de 35775383 |
| X28 | **Límites y riesgos** (apartados 7 y 8) | A la propuesta y a las fichas | — |

### Mi recomendación para P1–P10

| # | Borrador | Mi recomendación |
| --- | --- | --- |
| P1 | A: la sesión de la fase 5 | **De acuerdo** (X1) |
| P2 | Aprobar el cambio de motor | **De acuerdo, precisado** (X2): «al menos una», en los dos sitios |
| P3 | A: simpático y edad | **Cambiada** (X13): A más la 387 (el desuso) |
| P4 | No ahora | **De acuerdo** (X21) |
| P5 | No en la IC7 | **De acuerdo** (X22) |
| P6 | Revisar en la IC7b | **Decidida** (X11): la 109 neutra |
| P7 | Aprobar los dos avisos | **De acuerdo, con otros criterios** (X17–X20) |
| P8 | Medidor y fila | **De acuerdo** (X23) |
| P9 | Casos como batería | **De acuerdo, con los cambios del apartado 4** (X24) |
| P10 | Capacidad de reposo | **De acuerdo** (X15), con X14 |

### Dependencias con la IC6 (D1–D5), después de leer su revisión

| # | Estado |
| --- | --- |
| D1 | X2. Va encima del J3 (desencadenantes en `encimaDeHoras`). En este tema «Horas» parte por defecto de la aguda (J1): la sesión no tiene sentido ahí (X3) |
| D2 | X8 y X9. La 359 es ahora un bloqueo de la 301 desde estado estable (J9); en la sesión actúa. Los números del caso 50 se recalculan |
| D3 | La IC6 llega al caso 40 (J20): la IC7 usa **41–55**. Errores: la IC6, IC-E15–E18; la IC7, IC-E19–E25. Relaciones: la IC7 usa 370–388; libre, la 389. La reserva 390–399 es de la IC6 (J8) |
| D4 | Compatible con J18 (3.4) |
| D5 | Dentro del límite. Pero es la causa de que la estenosis aórtica responda como un corazón sano (3.3) |
| Nuevo | J5: la 386 cuenta en la suma de los bloqueos de la 302 (X16). J2: el arreglo de «Horas» no se extiende a la sesión, y está bien así: en la sesión el paciente lleva meses con su tratamiento |

**Sesión y modelo.** La IC7b (motor de D1, datos, tests y calibración) es de **Opus 5.5 en una sesión nueva**, después de la IC6b: es una calibración larga y depende del betabloqueante definitivo. Después conviene volver a mí en sesión aparte para dos cosas: la tabla de la calibración (IC7b': el aviso 2 en matriz, el sano a tope, el caso 42 y la 109) y los textos (IC7c: fichas, avisos y «En la consulta de fisioterapia»). El medidor y la fila de la IC7c son retoques de interfaz: pueden ir con Sonnet 5.5.
