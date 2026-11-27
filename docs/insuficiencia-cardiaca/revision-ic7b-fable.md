# Insuficiencia cardíaca — Revisión de Fable 5.2 de la calibración del ejercicio (IC7b) y de sus textos (IC7c)

**Aprobada por Edu el 27 nov 2026 con las opciones principales.** Aplicada en la IC7d (`calibracion.md`, sección IC7d).

27 nov 2026 · revisión de la sección «IC7b» de `calibracion.md`, de `src/fisiologia/ejercicio-corazon.ts`, de los casos 41–55 y de los textos de la IC7c (`revision-fichas.md`: fichas de la sesión, del entrenamiento, del músculo y de la capacidad, «En la consulta de fisioterapia», «Qué mirar» de los casos 41–55 y los dos avisos). No se ha tocado código, datos ni otros documentos. **Lo marcado [MODELO] cambia contenido docente: conviene que Edu lo mire aunque se aplique.**

## Resumen

- **La calibración cumple lo que pedía la revisión de la IC7 (X1–X28).** Los 15 casos, sus 29 comparaciones, la matriz del aviso 2 y los criterios X14 y X16 pasan; he reproducido todos los números de `calibracion.md`. Apruebo los seis ajustes y la decisión del caso 48 (L1).
- **Tres cosas no salen como dicen los textos** (comprobado con el motor):
  1. **En el entrenado, el simpático casi no sube con la sesión** (caso 50: de 0,10 a 0,12; sano entrenado: 0,05, «=»). La 378 con peso 1 resta el 60 % de la 94 con el músculo entrenado, y la presión media del entrenado baja durante la sesión (caso 50: −0,22, «↓»). La fuente del propio caso 50 dice que el entrenamiento baja el simpático del esfuerzo suave «but not moderate» (PMID 31365304). Propongo que la 378 solo actúe con el músculo por debajo de lo normal (L2).
  2. **El aviso «sesión no indicada» se apaga al girar la rueda de entrenamiento** en la descompensación por sal: el sodio del caso 11 baja del tope (1,00 → 0,94 con media rueda; 0,83 con la rueda entera) y el caso 54 queda sin aviso, cuando la ficha dice que sale (L5).
  3. **En el caso 45 «el gasto no sube» no es verdad en el modelo:** sube de −0,61 a −0,26. Lo que no hace es llegar al de una persona sana en reposo. Afecta al texto del aviso 2 y a dos más (Z2, Z23, Z30).
- **Los textos están bien orientados** y las cifras de «En la consulta de fisioterapia» tienen todas su frase (cotejo de hoy: 378 de 378 en el tema). Corrijo 30 textos; los más importantes: «sube menos» donde el modelo enseña «es más bajo» (el mismo error que ya corregí con el betabloqueante), «apenas» donde sube la mitad, el músculo del caso 48 («↑↑», no «↑») y el 17 %, que es de otro metaanálisis que el 2,3.
- **Los cambios de la IC6b' (K3 y K8) no afectan a la IC7** (apartado 2): probado con la 356 en 0,30 y en estado estable.
- **Decisiones:** L1–L11 (calibración) y Z1–Z30 (textos), con dos frases nuevas cotejadas (apartado 4).

## Cómo lo he comprobado

Con el motor real (`npx tsx`, scripts desechables fuera del repositorio) y el modelo de esta rama (commit `5e5876c`): los casos 41–55 con su reposo, las 29 comparaciones, la matriz del aviso 2 (6 pacientes × sedentario y entrenado × sin y con betabloqueante × 4 intensidades), las sesiones de 12 pacientes, «Al terminar» con y sin pilares, y variantes del modelo cambiando una relación cada vez (378, 375, 356, 385, 386, 108 y 109). Los números entre paréntesis son valores del modelo (−1 a +1). Convergencia de las variantes que propongo: 648 sesiones con la amortiguación 0,1, 0,15 y 0,3, todas convergen. Cotejo: `NODE_USE_ENV_PROXY=1 npm run cotejar -- insuficiencia-cardiaca`, 378 de 378; las dos frases nuevas, con `scripts/cotejo.ts` sobre el resumen de PubMed.

## 1. Calibración

### L1. El remodelado del caso 48 frente a X16: aprobado

El bloqueo de la 302 es lineal y las dos condiciones no caben; la IC7b eligió bien cuál ceder. X16 es la guarda que protege la lección de los pilares (con el daño a tope y los pilares, 0,235 → 0,143 con el entrenamiento: baja 0,092). La celda del caso 48 era mía y era arbitraria: lo que enseña el caso es que **el corazón cambia poco**, y 0,235 → 0,199 lo enseña igual que 0,05. El NT-proBNP (0,472 → 0,437) y el remodelado no cambian de flecha: los textos tienen que decir «muy poco», no «algo» (Z7, Z24).

- **Principal:** la 386 en 0,16 y las celdas en 0,03, como están. Los márgenes (0,005 y 0,007) son estrechos pero no dependen de nada que vaya a moverse: la IC6b' no toca ninguna relación de este caso.
- **Alternativa:** la 386 en 0,2 y X16 a 0,12. No la recomiendo: afloja la guarda de los pilares para ganar una diferencia que no se ve.

### L2. La 378 y el paciente entrenado [MODELO]

La 378 (músculo ⊗ 94, signo −, peso 1) multiplica la orden simpática de la sesión por 1 − músculo. Con el músculo entrenado (0,58 en el caso 48; 0,66 en el sano) la deja en el 34–42 %.

| Sesión moderada | Simpático: reposo → sesión | Frecuencia | Sistólica sube | Media |
| --- | --- | --- | --- | --- |
| Sano | 0,00 → 0,27 | 0,53 | +0,48 | 0,10 |
| Sano entrenado | 0,00 → **0,05** | 0,17 | +0,29 | **−0,11** |
| Caso 4 (caso 42) | 0,10 → 0,36 | 0,56 | +0,42 | 0,01 |
| Caso 4 entrenado (caso 50) | 0,10 → **0,12** | 0,21 | +0,22 | **−0,22** |
| Caso 4 entrenado con betabloqueante, rueda 0,35 | 0,13 → 0,11 | −0,07 | **+0,09** | −0,23 |

Tres problemas: (1) un simpático que no sube con el ejercicio moderado no es fisiología de nadie; (2) la presión media en «↓» durante la sesión del paciente entrenado es lo contrario de lo que debe ver un fisioterapeuta; (3) es lo que deja al entrenado con betabloqueante al borde del aviso 2 (sistólica +0,09: lo salva solo la condición del gasto). Y la fuente: en 31365304 el entrenamiento bajó el simpático en el pedaleo sin carga y **no** al 50 % del VO₂ pico («diminishes MSNA elicited by mild but not moderate cycling»), y lo que hace con el reflejo es **desensibilizarlo** en pacientes que lo tenían exagerado. Las otras dos fuentes de la 378 (8890800 y 10347330) son de la hiperactividad del ergorreflejo en la insuficiencia. Ninguna dice que el músculo entrenado lleve el reflejo por debajo de lo normal.

- **Principal: la 378 con `soloNegativo: true`** (el campo ya existe en el motor desde la N7; peso 1, sin cambiar). El músculo por debajo de lo normal exagera la orden simpática; el entrenado la deja como la del sano. El entrenamiento sigue ayudando en la sesión por tres vías: quita el exceso del reflejo (el músculo pasa de −0,15 a positivo), baja el exceso de simpático (385) y deja la frecuencia más baja (108). Con ella:

| Sesión moderada | Simpático | Frecuencia | Sistólica sube | Media | Gasto | Presión de llenado |
| --- | --- | --- | --- | --- | --- | --- |
| Sano entrenado | 0,00 → 0,27 | 0,28 | +0,45 | 0,04 | 0,72 | 0,00 |
| Caso 50 | 0,10 → 0,31 | 0,30 | +0,37 | −0,10 | 0,58 | 0,41 → 0,55 |
| Caso 4 entrenado con betabloqueante, rueda 0,35 | 0,13 → 0,24 | −0,02 | +0,20 | −0,14 | 0,31 | — |

  Los casos 41–49 y 51–55 no cambian (ni una milésima: en ellos el músculo no está por encima de 0, o no hay sesión). La matriz del aviso 2 mejora (margen mínimo de 0,042 a 0,065). Los casos 1–40 y las instantáneas no cambian: la 378 solo modula la 94, que solo actúa «durante». Converge.
  **Celdas del caso 50 que cambian:** «simpático al menos **0,03** más bajo que en el 42» (0,305 frente a 0,356: margen 0,021; antes 0,05) y «presión de llenado al menos **0,03** más baja que en el 42» (0,554 frente a 0,601: margen 0,017; antes 0,05). Las de la frecuencia (0,05: margen 0,21) y la sistólica (sube 0,37) quedan igual.
  **Test nuevo:** en el sano entrenado, el simpático de la sesión moderada es el del sano sin entrenar (±0,02).
  **Explicación de la 378:** quitar «El entrenado, menos» y poner «El entrenamiento quita ese exceso (el reflejo vuelve a lo normal)».
- **Alternativa:** la 378 en 0,5, sin `soloNegativo`. Pasa todo sin tocar celdas salvo la presión de llenado del caso 50 (margen 0,006: a 0,03). El simpático del caso 50 sube 0,11 y el del sano entrenado 0,16, pero la presión media del caso 50 sigue en «↓» (−0,16) y el ergorreflejo del caso 42 se queda en la mitad (de +0,05 a +0,02 sobre el simpático).
- **Si no se aplica ninguna:** el límite tiene que escribirse en la ficha del entrenamiento («en el simulador el simpático del entrenado casi no sube con la sesión y su presión media baja: está exagerado») y los textos del caso 50 valen como están.

**Lo que queda aun con la principal:** la presión media del caso 50 baja algo en la sesión (−0,05 → −0,10, sin cambiar de flecha). Sale de la 385, que recorta el 40 % de la vasoconstricción simpática también durante el esfuerzo. Es pequeño y es el mismo comportamiento que la 107 en la hipertensión: se deja y se anota en `calibracion.md`.

### L3. La 375 en 1,9 y el caso 44: aprobado, con dos apuntes

Cumple el riesgo 3 de mi revisión (subida de 0,1 sobre el sano sin que el caso 6 llegue al tope). He probado bajarla:

| 375 | Caso 44: sube | Caso 43 | Caso 6 a tope | Caso 5 a tope | Caso 7 a tope | Caso 9 a tope |
| --- | --- | --- | --- | --- | --- | --- |
| 1,9 (ahora) | +0,111 | 0,83 | 0,94 | **0,97** | **0,97** | **0,99** |
| 1,6 | +0,094 (falla) | 0,80 | 0,92 | 0,96 | 0,95 | 0,98 |
| 1,4 | +0,082 | 0,77 | 0,90 | 0,95 | 0,94 | 0,97 |

Lo que el alumno ve en el caso 44 es la flecha: «=» en reposo (0,12) y «↑» en la sesión (0,23), con el sano en «=». Eso se cumple con cualquiera de los tres pesos.

- **Principal:** dejar 1,9. Apuntes: (1) `calibracion.md` dice que con la sesión vigorosa llega al tope el caso 9 y «casi» el 6; **también llegan el 5 (0,97) y el 7 (0,97)**: se añade a «Topes con la sesión». (2) El margen de 0,011 se queda en la tabla de márgenes como está.
- **Alternativa:** 1,4 y la celda del caso 44 a 0,05 (margen 0,032). Menos topes a tope de rueda; la lección se ve igual. Es la que elegiría si en la IC8 molestan los topes con la sesión vigorosa.

### L4. La 371 en 1: aprobado

Respaldo débil, pero el signo y el orden de magnitud son razonables: la contractilidad sube +0,15 en el caso 42 frente a +0,27 en el sano y +0,03 en el caso 45. **Sube algo más de la mitad, no «apenas»:** tres textos lo exageran (Z1, Z19, Z20). Sin alternativa.

### L5. El aviso 1 y la rueda de entrenamiento [AVISO]

| Caso 11 (daño leve y sal) | Entrenamiento 0 | 0,25 | 0,5 | 1 (caso 54) |
| --- | --- | --- | --- | --- |
| Sodio en reposo | 1,00 | 0,99 | **0,94** | **0,83** |
| Aviso con la rueda de entrenamiento | — | «Programa no indicado» | **nada** | **nada** |
| Aviso con una sesión moderada | «Sesión no indicada» | sí | **nada** | **nada** |

El sodio baja por la 386 (−0,11) y por la pareja 108–109 (−0,07), que es neutra en el sano pero no aquí. Las flechas del caso 54 aguantan (sodio y presión de llenado «↑↑»), pero el aviso desaparece al girar la misma rueda que lo provoca: el alumno lee «entrenado, ya puede hacer la sesión». En el caso 3 no pasa (el sodio sigue en 1,00).

- **Principal: el tope se mira en el paciente sin el entrenamiento.** «Descompensado» es cómo llega el paciente, antes del programa. En `avisoSesionNoIndicada`, la condición del tope usa el reposo simulado con la rueda de entrenamiento en 0 (una simulación más, solo cuando la rueda está por encima de 0; el resto de la función, igual). Es el criterio de X17 («el tope de sodio o agua en reposo»), precisado. Consecuencias: el caso 54 declara `avisoSesion: 'entrenamiento'`; tests nuevos: caso 11 con el entrenamiento en 0,5 y en 1 → «entrenamiento»; con una sesión además → «tope». La estenosis no cambia.
- **Alternativa:** sin tocar código. Entonces la ficha del entrenamiento no puede decir «sale el aviso» sin más (Z12) y «Qué mirar» del caso 54 tiene que decir que aquí el aviso no sale y por qué.

### L6. El aviso 2: aprobado con los umbrales actuales

Cabe con las tres condiciones y 0,35, sin las reglas 2 y 3. Margen mínimo de la matriz: 0,042 (caso 7 entrenado con betabloqueante, rueda 0,35); con L2, 0,065. Salta en el caso 3 con 0,35, 0,5, 0,65 y también con 1 y entrenado: bien.

- El **caso 9 entrenado** (fuera de la matriz: fibrilación rápida sobre ventrículo rígido) no salta por 0,01 hoy y por 0,02 con L2 (sistólica +0,12, gasto 0,03). No hace falta protegerlo: si saltara, no sería un falso aviso grave (es un paciente al que hay que controlar la frecuencia antes de entrenar). Se deja anotado.
- **El texto dice una cosa que el modelo no hace** («el gasto tampoco sube»): Z30.
- Sin alternativa.

### L7. La 109 «neutra» (0,2): aprobado

Sano entrenado: sodio −0,003, gasto 0,000, presión de llenado 0,000. Es neutra donde se calibró. No lo es del todo en los enfermos: en el caso 4 la presión de llenado baja 0,05 (0,47 → 0,41, misma flecha) y en el caso 11 baja el sodio (L5). Es coherente con «cambia poco» y no pide más ajuste; se anota en `calibracion.md` que la neutralidad es la del sano. La frase de 26001845 en el caso 51 y no en la 108–109: de acuerdo con la razón (la instantánea de la hipertensión compara el modelo como datos).

### L8. La 387, la 383 y el músculo del caso 4 (X14): aprobado, con una guarda

| | Músculo: reposo → entrenado | Capacidad: reposo → entrenado |
| --- | --- | --- |
| Sano | 0,00 → 0,66 | 0,00 → 0,37 |
| Caso 4 | **−0,154** → 0,58 | −0,21 → 0,23 |
| Caso 6 | −0,51 → 0,20 | −0,61 → −0,27 |
| Caso 3 | −0,48 → 0,29 | −0,53 → −0,09 |

El criterio X14 se cumple (−0,09 del músculo frente a −0,08 de la contractilidad) y el bucle (0,3) converge. La capacidad sube 0,44 en la FE reducida y 0,33 en la conservada: la misma proporción que 3,05 y 2,3 mL/kg/min. Buen resultado, y sin buscarlo.

**El músculo del caso 4 es «↓» por 0,004** (−0,154) y ningún test lo vigila, pero cuatro textos dicen «de «↓» a «↑»». Además, entrenado no es «↑»: es «↑↑» (0,58), y así sale en la captura del caso 48.

- **Principal:** (1) comparación nueva en el caso 42: «músculo al menos 0,1 más bajo que en el sano» (−0,154: margen 0,054); (2) los textos no dependen de esa flecha: «por debajo de lo normal» (Z7, Z15, Z24). No toco pesos.
- **Alternativa:** subir la 379 hasta dar margen a «↓» (sin probar). Mueve X14 y el bucle para proteger una flecha que el texto puede no nombrar.

### L9. La 373 (0,23), la 388 (0,12) y la 383 (0,2): aprobados

Caso 53: presión de llenado 0,130 («=», margen 0,02), gasto 0,945, seco y caliente. Caso 52: frecuencia 0,44 frente a 0,56 (sube lo mismo: +0,51 las dos), contractilidad +0,11 frente a +0,15, gasto 0,51, sistólica +0,38. La restricción de la 388 (gasto «↑» o más y sistólica +0,15) se cumple con holgura. Sin alternativa.

### L10. Márgenes estrechos

Los de la tabla de `calibracion.md` son correctos (los he reproducido). Ninguno pide un ajuste. Con L2 cambian los del caso 50 (arriba) y desaparece el de la presión de llenado a 0,05. Tras aplicar L2, L5 y L8, la tabla se regenera.

### L11. Límites que faltan en `calibracion.md` (solo documentar)

- **La presión media en la sesión del descompensado baja** (caso 45: 0,10 → −0,09; a tope, −0,39) mientras la sistólica sube +0,07. El texto «la sistólica no llega a bajar» es exacto; se añade que la media sí.
- **La capacidad del caso 3 entrenado llega a «=»** (−0,09): lo cubre el aviso «Programa no indicado».
- **La capacidad de la fibrilación rápida sola (caso 8) sale «=»** (−0,12): la capacidad no ve la frecuencia. Se añade al límite de la ficha (Z18).
- **Con los cuatro pilares el músculo del caso 4 baja un poco** (−0,15 → −0,18): el betabloqueante sube el nodo del simpático (barorreflejo) y la 379 lo lee. Es un artefacto de 0,03; no se corrige.
- **Topes con la sesión vigorosa:** casos 5, 7 y 9 (L3).

## 2. ¿Afectan a la IC7 los cambios de la IC6b' (K3 y K8)?

**No.** Probado con la 356 en 0,30 y `tiempo: 'estable'` sobre el modelo actual:

- Los casos 41–55, sus 29 comparaciones y la matriz del aviso 2 dan los mismos números a la milésima (ningún caso lleva el antagonista, y el potasio no vuelve a la hemodinámica de la sesión).
- Los dos tests de la IC7 que usan los cuatro pilares: X16 (0,235 → 0,143) no cambia; D4 (sistólica al terminar la sesión vigorosa con los pilares) pasa de −0,358 a −0,360: sigue lejos de «↓↓».
- K8 solo cambia la dosis del asa del caso 31: ningún caso de ejercicio lleva el asa.

**Orden:** indiferente. Las dos sesiones tocan `calibracion.ts`, `calibracion.md` y `revision-fichas.md`: si hay conflicto será de texto, no de números. Después de tener las dos aplicadas: `npm test` entero y regenerar `revision-fichas.md` y `fuentes.md`. La instantánea de los casos 16–40 la regenera la IC6b' (cambia con K3); **la IC7 no tiene que regenerar ninguna** con L1–L11.

## 3. Textos (IC7c)

Reglas: las de `docs/natremia/revision-d9-fable.md` (no decir más de lo que el modelo enseña; lo que es límite se llama límite) y X9 («es más baja», no «sube menos»). Los textos propuestos valen **con las opciones principales de L2 y L5**; donde cambian con la alternativa, lo digo. Lo que no aparece se aprueba como está: «Qué es» de las cuatro fichas, «Qué hace» de la sesión y de la capacidad, los «En este caso» de la sesión de los casos 41, 43, 44, 46, 47, 52, 53 y 55, y «Qué mirar» y nota de los casos 41, 46, 47, 53 y 55.

### 3.1 Ficha E1 · Sesión aeróbica

| # | Dónde | Actual | Propuesto | Motivo |
| --- | --- | --- | --- | --- |
| Z1 | En este caso · 42 | «…la contractilidad sube menos (no hay reserva) y el gasto también. La presión de llenado, ya alta, sube más.» | «La misma sesión que el caso 41: la contractilidad sube la mitad (queda poca reserva) y el gasto sube menos. La presión de llenado, ya alta, pasa a «↑↑».» | +0,15 frente a +0,27: hay reserva, poca. «Sube más» no dice más que qué: en el sano no sube |
| Z2 | En este caso · 45 | «El gasto no sube y la sistólica casi tampoco, mientras el simpático se dispara: salen los dos avisos. Este paciente no debería estar haciendo la sesión.» | «El gasto sigue por debajo del de una persona sana en reposo («↓») y la sistólica casi no sube, mientras el simpático se dispara: salen los dos avisos. Este paciente no debería estar haciendo la sesión.» | El gasto sube de −0,61 a −0,26 |
| Z3 | En este caso · 50 | «Entrenado, la misma sesión le cuesta menos: el simpático, la frecuencia y la presión de llenado suben menos que en el caso 42.» | «Entrenado, la misma sesión le cuesta menos: la frecuencia es mucho más baja que en el caso 42 y el simpático y la presión de llenado, algo más bajos.» | La frecuencia sube lo mismo (+0,54 frente a +0,51): es más baja porque parte de la bradicardia. Lo mismo la presión de llenado. Con la alternativa de L2: «…el simpático sube la mitad y la frecuencia y la presión de llenado son más bajas» |
| Z4 | ⚠ | «…Límites del simulador: la sesión no tiene escala (parte del estado estable) y no cambia el sodio ni el agua; la sistólica no llega a bajar en ningún caso (enseña «no sube», no «cae»); no ve la isquemia, las arritmias ni la fibrilación rápida sin controlar; y en la estenosis aórtica dibuja una respuesta de corazón sano que no es real.» | Igual hasta «Límites del simulador:», y después: «la sesión no tiene escala (parte del estado estable) y no cambia el sodio ni el agua; las flechas comparan con una persona sana en reposo, así que durante la sesión el gasto sale alto en casi todos: lo que se compara es cuánto, con el caso 41; la sistólica no llega a bajar en ningún caso (enseña «no sube», no «cae»); con betabloqueante baja toda la curva de la frecuencia, cuando en la clínica además se recorta la subida; no ve la isquemia, las arritmias ni la fibrilación rápida sin controlar; y en la estenosis aórtica dibuja una respuesta de corazón sano que no es real.» | Faltan dos límites de X28: la referencia de las flechas (es lo que confunde en los casos 43 y 45) y el betabloqueante |
| Z5 | En la consulta de fisioterapia | (texto actual) | «Con betabloqueante, frecuencia y esfuerzo percibido (Borg) juntos: la frecuencia es más baja en reposo y en el esfuerzo, y una frecuencia objetivo sacada de una fórmula queda demasiado alta. El Borg solo tampoco basta: en un estudio pequeño hubo pacientes con caída de la sistólica o cambios del ST con un Borg bajo. La respuesta de la sistólica al esfuerzo tiene valor pronóstico en la insuficiencia, con o sin betabloqueante. Que baje por debajo de la de antes de empezar es un signo de riesgo en cualquier prueba de esfuerzo: se para la sesión y se avisa. Cuándo no: el paciente descompensado y la estenosis aórtica grave con síntomas, en la que la prueba de esfuerzo está contraindicada. En la FE conservada la incompetencia cronotrópica es frecuente y se asocia con peor capacidad; en un ensayo, retirar el betabloqueante a esos pacientes subió el VO₂ pico 2,1 mL/kg/min. Es una decisión del médico, no de la sesión: si la frecuencia apenas sube y el paciente se agota pronto, se le cuenta.» | 24778550 son 14 pacientes; 3191592 no es de insuficiencia (lo dije en 6.3 de la revisión de la IC7): el texto no debe atribuírselo. «Se para» → qué se hace. La última frase convierte el dato en algo que el fisioterapeuta puede hacer. Sin cifras nuevas |

«Qué hace» se aprueba. Los demás «En este caso», también.

### 3.2 Ficha E3 · Entrenamiento aeróbico

| # | Dónde | Actual | Propuesto | Motivo |
| --- | --- | --- | --- | --- |
| Z6 | Qué hace | «El músculo usa mejor el oxígeno y la capacidad sube. Baja el exceso de simpático, también el que el músculo provoca al moverse (ergorreflejo): la misma sesión cuesta menos. En reposo el corazón late más despacio y llena más en cada latido, sin cambiar el gasto. …No descongestiona.» | «El músculo usa mejor el oxígeno y la capacidad sube. Baja el exceso de simpático, también el que el músculo enfermo provoca al moverse (ergorreflejo): la misma sesión cuesta menos. En reposo el corazón late más despacio y saca más en cada latido: el gasto no cambia. En la FE reducida frena algo el remodelado; en la conservada la mejora es del músculo, no del corazón. No descongestiona.» | «Enfermo»: con L2 el reflejo vuelve a lo normal, no baja de ahí. «Llena más»: la precarga del caso 51 sale «=» (−0,005); el modelo sube el gasto por latido sin dibujar el llenado |
| Z7 | En este caso · 48 | «El músculo pasa de «↓» a «↑» y la capacidad sube mucho, con la contractilidad casi igual. El remodelado y el NT-proBNP bajan algo: el corazón cambia poco.» | «El músculo pasa de estar por debajo de lo normal a «↑↑» y la capacidad, de «↓» a «↑», con la contractilidad casi igual. El remodelado y el NT-proBNP bajan muy poco, sin cambiar de flecha: el corazón cambia poco.» | L8 y L1; la captura enseña «↑↑» |
| Z8 | En este caso · 49 | «La capacidad sube por el músculo: la rigidez y la presión de llenado no cambian.» | «La capacidad sube por el músculo, algo menos que en el caso 48, y sigue por debajo de lo normal («↓»): la rigidez y la presión de llenado no cambian.» | +0,33 frente a +0,44; −0,27 |
| Z9 | En este caso · 50 | «El entrenamiento del caso 48, en la sesión del caso 42: la misma sesión cuesta menos.» | «El entrenamiento del caso 48, en la sesión del caso 42: la misma sesión se hace con menos frecuencia y algo menos de simpático.» | Dice qué se ve |
| Z10 | En este caso · 51 | «En el sano: bradicardia de reposo y más capacidad; el gasto, la presión de llenado y el sodio no cambian.» | Igual | Exacto |
| Z11 | En este caso · 54 | «Con la sal, la capacidad sube, pero el sodio y la congestión siguen altos: el entrenamiento no compensa la sal.» | «Con la sal, la capacidad sube, pero el sodio y la congestión siguen en «↑↑»: el entrenamiento no compensa la sal. Sale el aviso: a este paciente no se le empieza un programa hasta tratar la congestión.» | L5. Con la alternativa de L5, sin la última frase |
| Z12 | ⚠ | «…Y otro: «el paciente con insuficiencia no debe hacer esfuerzo»; el estable entrena con beneficio. Límites del simulador: la rueda es «sedentario → entrenado», sin semanas, intensidad del programa ni intervalos; solo actúa en estado estable; y en el paciente descompensado dibuja una mejora que no vale (sale el aviso).» | Igual hasta «el estable entrena con beneficio.», y después: «Límites del simulador: la rueda es «sedentario → entrenado», sin semanas, intensidad del programa ni intervalos; solo se ve en estado estable; no tiene el entrenamiento de fuerza; y en el paciente descompensado dibuja una mejora que no vale (sale el aviso).» | X22 dejó fuera la fuerza: se dice. Con la alternativa de L5: «…una mejora que no vale (el aviso sale si el sodio o el agua siguen en el tope)» |
| Z13 | En la consulta de fisioterapia | «Tras un programa de entrenamiento, el VO₂ pico sube unos 3 mL/kg/min en la FE reducida y 2,3 en la conservada, y la marcha de 6 minutos, unos 37 y 35 m. En la conservada es un 17 % respecto al inicio. La fracción de eyección sube unos 2,6 puntos de media en la FE reducida; en la conservada mejora la función diastólica, no la FEVI ni el NT-proBNP. Menos ingresos el primer año: hay que tratar a 14 pacientes para evitar uno; la mortalidad a corto plazo apenas cambia. En HF-ACTION el resultado principal no fue significativo; al ajustar por los factores de pronóstico, hubo una reducción modesta de muerte o ingreso. La adherencia cae: de 95 minutos a la semana (meses 4–6) a 74 (meses 10–12); la sesión supervisada es el principio, no el programa. En los ensayos de la FE conservada no hubo ninguna muerte atribuible al ejercicio en 3222 horas de entrenamiento. El candidato es el paciente estable.» | «El candidato es el paciente estable. Tras un programa de entrenamiento, el VO₂ pico sube unos 3 mL/kg/min en la FE reducida y 2,3 en la conservada, y la marcha de 6 minutos, unos 37 y 35 m. Otro metaanálisis de la FE conservada lo cuenta como un 17 % de mejora del VO₂ pico respecto al inicio. La fracción de eyección sube unos 2,6 puntos de media en la FE reducida (puntos de fracción de eyección, no un 2,6 % más); en la conservada mejora la función diastólica, no la FEVI ni el NT-proBNP. Menos ingresos por cualquier causa el primer año: hay que tratar a 14 pacientes para evitar uno; la mortalidad a corto plazo apenas cambia. En HF-ACTION, el mayor ensayo (36 sesiones supervisadas y después ejercicio en casa), el resultado principal no fue significativo; al ajustar por los factores de pronóstico, hubo una reducción modesta de muerte o ingreso. La adherencia cae: de 95 minutos a la semana (meses 4–6) a 74 (meses 10–12); la sesión supervisada es el principio, no el programa. En los ensayos de la FE conservada (174 pacientes entrenados, 3222 horas de entrenamiento) no hubo ninguna muerte atribuible al ejercicio.» | El 17 % es de 27748473 (diferencia de 2,08), no del 2,3 de 35674912: juntos parecían el mismo dato y no decía de qué. «Por cualquier causa» y los 174 pacientes eran de X25 y faltaban. Las 36 sesiones dan sentido a «el principio, no el programa». El candidato, primero. Dos frases nuevas, cotejadas (apartado 4) |

### 3.3 Ficha M22 · Músculo periférico

| # | Dónde | Actual | Propuesto | Motivo |
| --- | --- | --- | --- | --- |
| Z14 | Qué hace | «…Durante el esfuerzo, además, manda más señal al tronco cerebral (ergorreflejo) y el mismo esfuerzo sube más el simpático. El entrenamiento rompe el círculo.» | «…Durante el esfuerzo, además, el músculo enfermo manda más señal al tronco cerebral (ergorreflejo) y el mismo esfuerzo activa más el simpático. El entrenamiento rompe el círculo y devuelve el reflejo a lo normal.» | L2. Con la alternativa de L2, sin «y devuelve el reflejo a lo normal» |
| Z15 | En este caso · 42, 48 y 50 | 42: «…con la misma sesión, el simpático sube más que en el sano.» · 48: «Entrenado, el músculo pasa a «↑»: es lo que más sube la capacidad.» · 50: «El músculo entrenado manda menos señal durante la sesión: el simpático sube menos que en el caso 42.» | 42: «El músculo de este paciente está por debajo de lo normal: en la misma sesión, el simpático queda más alto que en el sano.» · 48: «Entrenado, el músculo pasa a «↑↑»: es lo que más sube la capacidad.» · 50: «El músculo entrenado ya no manda señal de más durante la sesión: el simpático queda algo más bajo que en el caso 42.» | Caso 42: el simpático no sube más (+0,26 frente a +0,27); queda más alto (0,36 frente a 0,27) porque parte de más arriba y por el reflejo (+0,05). 48: L8 |
| Z16 | ⚠ | «Es la «hipótesis del músculo»: … Límites del simulador: el ergorreflejo solo sube el simpático (el modelo no tiene la ventilación); el músculo es un rasgo de reposo y no cambia durante la sesión. Respaldo débil: que el simpático y la capacidad baja mermen el músculo es una lectura del modelo, no una medida.» | «Es la «hipótesis del músculo»: la fatiga y la disnea no salen solo del corazón. Límites del simulador: el ergorreflejo solo sube el simpático (el modelo no tiene la ventilación) y solo cuenta el músculo enfermo: el entrenado se comporta como el sano; el músculo es un rasgo de reposo y no cambia durante la sesión. Respaldo débil: que el simpático y la capacidad baja mermen el músculo es una lectura del modelo, no una medida.» | L2. Con la alternativa de L2, como está |

### 3.4 Ficha S11 · Capacidad funcional

| # | Dónde | Actual | Propuesto | Motivo |
| --- | --- | --- | --- | --- |
| Z17 | En este caso · 49 | «Sube mucho, aunque sigue por debajo de lo normal: el ventrículo rígido limita el gasto.» | «Sube, algo menos que en el caso 48, y sigue por debajo de lo normal («↓»): el ventrículo rígido limita el gasto.» | Como Z8 |
| Z18 | ⚠ · límites | «…es una flecha, no mL/kg/min; no cambia con los fármacos salvo por la contractilidad y el remodelado; y no ve la reserva de la frecuencia (la incompetencia cronotrópica de la FE conservada).» | «…es una flecha, no mL/kg/min; no cambia con los fármacos salvo por la contractilidad y el remodelado; y no ve la frecuencia: ni su reserva (la incompetencia cronotrópica de la FE conservada) ni la fibrilación rápida, que en el simulador no la baja.» | L11: caso 8, capacidad «=» |

El error frecuente («con la FEVI baja, la capacidad es baja») y el «En este caso» de los casos 48 y 51 se aprueban.

### 3.5 «Qué mirar» y notas de los casos

La nota («La fisiología» / «El tratamiento») es `Caso.nota`; donde propongo las dos cosas, van en la misma fila.

| # | Caso | Actual | Propuesto | Motivo |
| --- | --- | --- | --- | --- |
| Z19 | 42 · Qué mirar | «…La banda ámbar apenas se ensancha: el miocardio dañado no tiene reserva y el gasto sube menos que en el sano. La presión de llenado, ya alta, sube más: la aurícula se tensa y el pulmón se moja. Es la disnea de esfuerzo. El simpático sube más que en el sano: el músculo de este paciente pide más (ergorreflejo).» | «El corazón compensado del caso 4 en la misma sesión que el 41. La banda ámbar se ensancha la mitad: al miocardio dañado le queda poca reserva y el gasto sube menos que en el sano. La presión de llenado, ya alta, pasa a «↑↑»: la aurícula se tensa más y el pulmón se moja. Es la disnea de esfuerzo. El simpático queda más alto que en el sano: parte de más arriba y el músculo de este paciente manda señal de más (ergorreflejo).» | FEVI: +0,13 frente a +0,25. Simpático: Z15 |
| Z20 | 42 · nota | «…porque el miocardio dañado apenas puede contraerse más (reserva contráctil) y la curva de Frank-Starling es plana. La presión de llenado, ya alta, sube más: es la disnea de esfuerzo.» | «La misma sesión que el caso 41: el gasto sube menos, porque al miocardio dañado le queda poca reserva para contraerse más y su curva de Frank-Starling es plana. La presión de llenado, ya alta, sube todavía: es la disnea de esfuerzo.» | Igual |
| Z21 | 43 · Qué mirar | «…El gasto sube, y por eso el perfil pasa de «frío» a «caliente»: lo que se compara es cuánto sube, con el caso 41. No sale ningún aviso: este paciente puede entrenar.» | «…El gasto sube, y por eso el perfil pasa de «frío» a «caliente»: no es que el ejercicio lo arregle. Las flechas comparan con una persona sana en reposo; lo que hay que mirar es cuánto sube, y sube menos que en el caso 41. No sale ningún aviso: este paciente puede entrenar.» | X24: el alumno puede leer «el ejercicio lo calienta». Gasto 0,50 frente a 0,70. La nota, igual que está |
| Z22 | 44 · Qué mirar | «…es la disnea de esfuerzo «inexplicada» de la FE conservada, la que solo se ve al moverse. Mira el Borg y la disnea, no solo la frecuencia.» | «La edad sola. En reposo (primera situación) la presión de llenado está en «=»: nada en la exploración. En la sesión (segunda) pasa a «↑», y en el sano sigue en «=»: es la disnea de esfuerzo «inexplicada» de la FE conservada, la que solo se ve al moverse. En un mayor que se ahoga al caminar con una exploración normal en reposo, no la des por falta de forma: cuéntalo.» | Dice las flechas que se ven. La frase del Borg no sale de este caso; la de derivar, sí (y es el aviso de la ficha de la presión de llenado). La nota, igual |
| Z23 | 45 · Qué mirar y nota | Qué mirar: «…El gasto no sube («↓»), la sistólica casi no se mueve y el simpático se dispara: salen los dos avisos. Primero, que este paciente no debería entrenar: retiene sodio y agua sin equilibrio. Segundo, que la presión no sube con el esfuerzo: es un signo de alarma. …» · Nota: «El corazón no responde: el gasto sigue bajo y la sistólica casi no sube…» | Qué mirar: «El corazón descompensado del caso 3 en la sesión. El gasto sube algo, pero ni con el esfuerzo llega al de una persona sana en reposo («↓»); la sistólica casi no se mueve y el simpático se dispara: salen los dos avisos. Primero, que este paciente no debería entrenar: retiene sodio y agua sin equilibrio. Segundo, que la presión no sube con el esfuerzo: es un signo de alarma. Compara con el caso 42 (cuándo sí) y con el 46.» · Nota: igual que está | La nota ya dice «sigue bajo», que es exacto |
| Z24 | 48 · Qué mirar y nota | Qué mirar: «…Sale sobre todo del músculo, que pasa de «↓» a «↑»; la contractilidad casi no cambia. El remodelado y el NT-proBNP bajan algo y la frecuencia de reposo baja («↓»). El corazón cambia poco y la capacidad mucho: no se adivina con la FEVI.» · Nota: «…El corazón cambia poco: algo menos de remodelado y de NT-proBNP. …» | Qué mirar: «El corazón del caso 4 tras meses de rehabilitación. Mira la capacidad: de «↓» a «↑». Sale sobre todo del músculo, que pasa de estar por debajo de lo normal a «↑↑»; la contractilidad casi no cambia. El remodelado y el NT-proBNP bajan muy poco (no cambian de flecha) y la frecuencia de reposo baja («↓»). El corazón cambia poco y la capacidad mucho: no se adivina con la FEVI.» · Nota: «…El corazón cambia poco: muy poco menos de remodelado y de NT-proBNP. …» | L1 y L8 |
| Z25 | 49 · Qué mirar y nota | «La capacidad sube casi tanto como en el caso 48, pero por el músculo…» · Nota: «La capacidad mejora casi tanto como en la FE reducida, pero por el músculo, no por el corazón…» | Qué mirar: «La FE conservada del caso 6, entrenada. La capacidad sube, algo menos que en el caso 48, y sigue en «↓»; sube por el músculo: la pared sigue igual de gruesa (rigidez como en el 6) y la aurícula igual de tensa (presión de llenado igual). El entrenamiento no descongestiona. Compara con el caso 43.» · Nota: «La capacidad mejora, algo menos que en la FE reducida, y por el músculo, no por el corazón: la rigidez del ventrículo y la presión de llenado no cambian. El entrenamiento no descongestiona.» | +0,33 frente a +0,44, y acaba en −0,27 |
| Z26 | 50 · Qué mirar y nota | Qué mirar: «…La misma sesión le cuesta menos: el simpático, la frecuencia y la presión de llenado suben menos. La sistólica sigue subiendo: el aviso de la presión no sale.» · Nota: «…el músculo entrenado manda menos señal (ergorreflejo) y el simpático, la frecuencia y la presión de llenado suben menos.» | Qué mirar: «El paciente del caso 48 en la sesión del caso 42. La misma sesión le cuesta menos: la frecuencia es mucho más baja (parte de la bradicardia de reposo) y el simpático y la presión de llenado, algo más bajos. El gasto es el mismo. La sistólica sigue subiendo: el aviso de la presión no sale.» · Nota: «La misma sesión que el caso 42 le cuesta menos: el músculo entrenado ya no manda señal de más (ergorreflejo) y el corazón parte de una frecuencia más baja: hace el mismo gasto con menos frecuencia y algo menos de simpático.» | Z3. Gasto 0,58 frente a 0,57. Con la alternativa de L2: «…el simpático sube la mitad…» y sin «El gasto es el mismo» (0,52 frente a 0,56) |
| Z27 | 51 · Qué mirar y nota | «…el gasto, la presión de llenado y el sodio no cambian: el corazón entrenado llena más en cada latido.» · Nota: «El corazón entrenado late más despacio en reposo y llena más en cada latido: el gasto no cambia. Sube la capacidad.» | Qué mirar: «Control: el sano entrenado. Bradicardia de reposo («↓») y más capacidad («↑»); el gasto, la presión de llenado y el sodio no cambian: el corazón entrenado saca más en cada latido (se llena más; el simulador no lo dibuja).» · Nota: «El corazón entrenado late más despacio en reposo y saca más en cada latido, porque se llena más: el gasto no cambia. Sube la capacidad.» | La precarga sale «=» |
| Z28 | 52 · Qué mirar | «…Con betabloqueante, la frecuencia no sirve sola para dosificar: frecuencia y Borg juntos.» | Igual, y la nota también | Cumple X9 |
| Z29 | 54 · Qué mirar | «…La capacidad sube, pero el sodio y la presión de llenado siguen en «↑↑»: el entrenamiento no compensa la sal. La congestión se trata con los fármacos y con la sal.» | «La descompensación por sal del caso 11 con el entrenamiento a tope. La capacidad sube, pero el sodio y la presión de llenado siguen en «↑↑»: el entrenamiento no compensa la sal. Sale el aviso: no se empieza un programa con el paciente descompensado. La congestión se trata con los fármacos y quitando sal.» | L5. «Con la sal» se lee al revés. Con la alternativa de L5: «…Aquí el aviso no sale porque el sodio baja algo del tope; el paciente sigue congestionado.» La nota: «…con los fármacos y quitando sal, no con el ejercicio.» |

### 3.6 Los avisos

| # | Aviso | Actual | Propuesto | Motivo |
| --- | --- | --- | --- | --- |
| Z30 | «La presión no sube con el esfuerzo» | «La presión sistólica casi no sube y el gasto tampoco: el corazón no responde al esfuerzo. Es un signo de alarma. Si la sistólica baja por debajo de la de reposo, hay que parar la sesión y avisar.» | «La presión sistólica casi no sube y el gasto no llega ni al de una persona sana en reposo: el corazón no responde al esfuerzo. Es un signo de alarma. Si la sistólica baja por debajo de la de antes de empezar, hay que parar la sesión y avisar.» | Es la condición 3 del aviso tal como es (gasto por debajo de «↑»); en el caso 45 el gasto sube 0,34. «Antes de empezar» es lo que dice la fuente («standing preexercise value») |

Los tres textos de «Sesión no indicada» (tope, entrenamiento y estenosis) y los dos títulos se aprueban como están. Con L5, el de entrenamiento sale también en el caso 54 y sigue valiendo.

## 4. Fuentes

- **Cotejo de hoy:** `insuficiencia-cardiaca: 378 de 378 frases encontradas literalmente en PubMed (215 artículos)`. `calibracion.md` dice 354: es el número de antes de las frases de la IC7c; se actualiza.
- **«En la consulta de fisioterapia», cifra a cifra:** 3 y 2,3 mL/kg/min, 37 y 35 m (35674912); 17 % (27748473); 2,6 puntos (17572248: «WMD = 2.59%»); 14 (30695817: «number needed to treat: 14», de los ingresos por cualquier causa hasta un año); 95 y 74 minutos (19351941); 3222 horas (27748473); 2,1 mL/kg/min (34794685). Todas tienen su frase en `fuentesDeTextos` y están cotejadas.
- **Dos frases nuevas para `fuentesDeTextos`** (ficha `insuficiencia-cardiaca:entrenoAerobico`), cotejadas hoy en el resumen:

| PMID | Afirmación | Frase |
| --- | --- | --- |
| 19351941 | HF-ACTION: 36 sesiones supervisadas y después ejercicio en casa | «Usual care plus aerobic exercise training, consisting of 36 supervised sessions followed by home-based training, or usual care alone.» |
| 27748473 | 174 pacientes entrenados en los ensayos de la FE conservada | «Eight intervention studies were included providing a total of 174 exercising subjects and 143 control subjects» |

- **Una discrepancia que conviene saber y no escribir:** 35674912 no encuentra menos ingresos con el entrenamiento en la FE reducida («did not translate into significantly reduced hospitalisation or mortality after short-term follow-up») y la revisión Cochrane (30695817) sí («probably reduces overall hospital admissions», evidencia moderada). El texto usa la Cochrane, que es la fuente más sólida para ese resultado; «menos ingresos» se queda.
- **31365304 y el caso 50:** la frase del caso dice «mild but not moderate». Con L2 el modelo deja de contradecirla.
- **Sin frase para la fibrilación rápida** como motivo para no hacer la sesión: sigue en «Límites», como decidió X18. No he encontrado nada nuevo.

## 5. Orden de aplicación

1. **Datos:** 378 con `soloNegativo: true` y su explicación (L2); celdas del caso 50 a 0,03 y 0,03 (L2); comparación del músculo en el caso 42 (L8); `avisoSesion: 'entrenamiento'` en el caso 54 (L5).
2. **Aviso 1** (`src/motor/avisos.ts` y quien lo llama en `src/app/main.ts`): el tope, con el reposo sin la rueda de entrenamiento (L5). Tests: caso 11 con el entrenamiento en 0,5 y en 1; caso 11 entrenado con sesión; el sano entrenado con el simpático del sano (L2).
3. **Textos:** Z1–Z30 en `fichas.ts`, `vista.ts`, `casos-ejercicio.ts` (notas) e `index.ts` (aviso 2); las dos frases en `bibliografia.ts`.
4. **Comprobar:** `npm test` (las tres instantáneas pasan sin regenerar: la 378 solo actúa «durante»), `npm run cotejar -- insuficiencia-cardiaca`, regenerar `revision-fichas.md` y `fuentes.md`, capturas de los casos 48, 50 y 54.
5. **`calibracion.md`:** L2 en la tabla de ajustes (378: `soloNegativo`, con el motivo), los márgenes nuevos del caso 50, los topes de L3, los límites de L11, la nota de L7 y el cotejo (378 de 378 más las dos frases).

Después de aplicar L2 no hace falta otra revisión mía de la calibración: los números de las tablas de L2 son los que tienen que salir; si alguno difiere en más de 0,01, se me devuelve.

## 6. Decisiones

| # | Decisión | Principal | Alternativa |
| --- | --- | --- | --- |
| L1 | Remodelado del caso 48 frente a X16 | Como está: 386 en 0,16, celdas a 0,03 | 386 en 0,2 y X16 a 0,12 |
| L2 | **378** [MODELO] | `soloNegativo: true`: el músculo enfermo exagera el simpático de la sesión; el entrenado, como el sano. Celdas del caso 50: simpático 0,03 y presión de llenado 0,03. Test del sano entrenado | 378 en 0,5 (presión de llenado del caso 50 a 0,03) |
| L3 | 375 en 1,9 (caso 44) | Como está; añadir los topes de los casos 5 y 7 con la sesión vigorosa | 1,4 y la celda del caso 44 a 0,05 |
| L4 | 371 en 1 | Como está; los textos, «la mitad», no «apenas» | — |
| L5 | **Aviso 1 con la rueda de entrenamiento** [AVISO] | El tope se mira en el paciente sin el entrenamiento; el caso 54 declara el aviso | Sin código: el límite en la ficha y en el caso 54 |
| L6 | Aviso 2 | Umbrales como están (0,35; 0,1; 0,15); texto Z30 | — |
| L7 | 109 en 0,2 | Como está; anotar que es neutra en el sano | — |
| L8 | 387, 383 y el músculo del caso 4 | Pesos como están; comparación nueva (músculo del caso 42, 0,1 por debajo del sano); los textos no nombran la flecha «↓» | Subir la 379 |
| L9 | 373, 388 y 383 | Como están | — |
| L10 | Márgenes estrechos | Aceptados; regenerar la tabla tras L2, L5 y L8 | — |
| L11 | Límites sin documentar | A `calibracion.md` (y Z4, Z18) | — |
| Z1–Z30 | Textos | Los propuestos (apartado 3), con las dos frases nuevas | Donde L2 o L5 vayan con la alternativa, la variante indicada en cada fila |

**Para Edu, aunque se aplique:** L2 cambia cómo actúa una relación (la 378 deja de atenuar el simpático del entrenado por debajo de lo normal) y L5 cambia cuándo sale un aviso. Son las dos únicas cosas de esta revisión que tocan contenido docente; lo demás es redacción y documentación.

**IC6b' (K3 y K8):** no afectan a la IC7 (apartado 2).

**Sesión y modelo.** Aplicar L1–L11 y Z1–Z30 es trabajo de **Opus 5.5** (datos, un cambio pequeño en el aviso, tests y textos ya escritos); puede hacerlo la misma sesión que aplica la IC6b' cuando termine, o una nueva. Las capturas y cualquier retoque de la pestaña «Ejercicio», con **Sonnet 5.5**. La fase siguiente (IC8: retos, notas de interacción y valores orientativos) empieza con un borrador de Opus 5.5 y vuelve a mí para la revisión, en sesión aparte.
