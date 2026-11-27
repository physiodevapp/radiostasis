# Insuficiencia cardíaca — Fase IC7: ejercicio y rehabilitación cardíaca (propuesta v0.2)

**v0.2 · Aprobada por Edu el 27 nov 2026 con las opciones principales de la revisión de Fable (X1–X28).**

27 nov 2026 · v0.1: borrador de Opus 5.5 · 27 nov 2026 · **v0.2**: integra la revisión de Fable 5.2 (`docs/insuficiencia-cardiaca/revision-ic7-fable.md`). Edu pidió completar el tema siguiendo las recomendaciones sin consultarle cada paso: se aplican las opciones principales de X1–X28 (ver «Decisiones de Edu», al final). Lo que cambia respecto a la v0.1 va marcado con su decisión (X…). **Los casos pasan de 39–50 a 41–52** (la IC6 usa ahora 16–40) y hay tres nuevos (53–55). **No hay código**: es la entrada de la IC7b (programación y calibración) y de la IC7c (interfaz, fichas y «En la consulta de fisioterapia»). Sigue el formato de `docs/natremia/propuesta-n7.md` y de `docs/insuficiencia-cardiaca/propuesta-ic6.md`, y parte del alcance aprobado en la IC1 (`propuesta-modelo.md`, «Qué queda para fases posteriores», fila IC7; P12: ejercicio en 370–389) y de lo que la calibración dejó para esta fase (`calibracion.md`: G9, la 343 y O1–O5).

**Público.** Estudiantes y profesionales de fisioterapia. Es la fase que más les toca: la rehabilitación cardíaca la prescriben y la supervisan ellos. Por eso la sesión enseña qué mirar mientras el paciente se mueve (frecuencia, presión, disnea) y cuándo parar, y el entrenamiento enseña por qué mejora la capacidad aunque el corazón cambie poco.

**Cómo se ha comprobado.** Con el motor real (`src/motor/motor.ts`, `simularSesion` de la fase 5) y el modelo calibrado de la IC3c, en un prototipo desechable que no se sube: los nodos y las relaciones de este documento como datos, añadidos al tema sin tocar nada de lo que ya hay. Los pesos se ajustaron a mano (sin búsqueda automática). Los números de las tablas son de ese prototipo, sin calibrar: dicen qué cabe y qué no, no cuánto vale cada peso. La revisión de Fable lo repitió con el motor real sin copiar y reproduce los números de la v0.1; los de las relaciones nuevas o cambiadas en la v0.2 son de su prototipo (apartado 2.9 de la revisión). Tres comprobaciones:

- **Los casos 1–15 no cambian**: diferencia máxima **0** en los 15 casos y las tres escalas, con todas las ruedas de ejercicio en 0 (las relaciones nuevas salen de la sesión o del entrenamiento, o llegan a nodos nuevos que no vuelven al resto del modelo fuera de la sesión).
- **Convergen** todas las sesiones y entrenamientos del prototipo (7 pacientes × 2 niveles de entrenamiento × 2 intensidades × «Durante» y «Al terminar») con la amortiguación del tema (0,15) y también con 0,1 y 0,3.
- **Frases**: las 46 frases de la v0.1 y las 24 de la revisión están cotejadas literalmente con E-utilities (`scripts/cotejo.ts`, la normalización de `npm run cotejar`) el 27 nov 2026: **70 de 70** (67 en el resumen de PubMed y 3 en el texto completo de PubMed Central). Ninguna relación nueva es un supuesto; cinco tienen respaldo débil (371, 372, 379, 387 y la 109 reutilizada, ver «Respaldo débil»). **El script `scripts/cotejar.ts` no lee el texto completo de 35775383** (su XML trae `<body id=…>`): se arregla en la IC7b (X27).

## Resumen

La IC7 reutiliza **dos ruedas** de la fase 5 (sesión aeróbica, E1, con el selector «Antes · Durante · Al terminar», y entrenamiento aeróbico, E3), **ocho relaciones** de la biblioteca (94, 95, 97, 98, 104, 105, 108 y 109) y añade **dos nodos** (músculo periférico y capacidad funcional), **19 relaciones** (370–388, queda libre la 389), **15 casos** (41–55) y **dos avisos** (sesión no indicada y presión que no sube con el esfuerzo). Lo que quiere enseñar:

1. **La disnea de esfuerzo es presión de llenado que sube con el esfuerzo.** Al moverse vuelve más sangre al corazón y late más deprisa; en el corazón que falla, la presión de la aurícula y de los capilares del pulmón sube más que en el sano. En la FE conservada puede estar normal en reposo y subir solo con el esfuerzo: la disnea «inexplicada» (PMID 36917048). El ventrículo rígido se vuelve aún más rígido con el esfuerzo (PMID 21478380; X5), y el sano se llena más deprisa sin que suba la presión (PMID 22974796; X6).
2. **En la FE conservada sube la presión y no el volumen.** El ventrículo rígido no se llena más: el volumen sistólico apenas crece y la presión de llenado sí (PMID 2007704). En la FE reducida sí se llena más, pero la curva de Frank-Starling es plana (321) y más volumen da poco gasto.
3. **La reserva del corazón: cronotrópica e inotrópica.** El gasto del sano sube con la frecuencia y la contractilidad; en la FE reducida la contractilidad sube poco (reserva contráctil perdida, PMID 37348013) y en la FE conservada fallan la frecuencia, la contractilidad y la vasodilatación (PMID 24975908, 35775383). Con betabloqueante, la frecuencia es más baja en reposo y en el esfuerzo y la contractilidad sube menos (PMID 1975152): la frecuencia no sirve sola para dosificar el esfuerzo (PMID 24778550) (X8, X9).
4. **El músculo también limita.** El músculo de la insuficiencia tiene menos fibras oxidativas (PMID 30178183) y su ergorreflejo está exagerado: más simpático y más ventilación con el mismo esfuerzo (PMID 8890800). Es la «hipótesis del músculo»: la fatiga y la disnea no salen solo del corazón. El que puede menos se mueve menos y pierde más músculo (X13), y por eso la capacidad no se adivina con la FEVI (PMID 7457405; X14).
5. **El entrenamiento aeróbico mejora la capacidad y baja el simpático.** Sube el VO₂ pico en la FE reducida y en la conservada (PMID 35674912), baja el simpático de reposo y el del ergorreflejo (PMID 28733092, 31365304) y, en la FE reducida, revierte algo el remodelado (PMID 17572248). En la FE conservada la mejora es sobre todo periférica, del músculo, no del corazón (PMID 24975908, 35353269). **El entrenamiento no descongestiona** (X11): la congestión se trata con fármacos y con la sal.
6. **Seguridad: cuándo no entrenar y cuándo parar.** El entrenamiento es para el paciente estable (PMID 19351941): con la insuficiencia descompensada (en el tope del sodio o del agua) la sesión no está indicada, y tampoco con la estenosis aórtica grave con síntomas (PMID 24524744) (X17, X18). Durante la sesión, que la presión sistólica no suba es un signo de alarma (PMID 20379044, 29470280) y que baje obliga a parar (PMID 3191592, 24778550) (X19).
7. **Al terminar, la presión baja** (hipotensión postejercicio, relaciones 104 y 105, como en la hipertensión): la vuelta a la calma importa.

Lo que **no** cambia (requisito duro): ningún nodo, relación ni intensidad de la hipertensión ni de la natremia (`tests/instantanea.test.ts` y `tests/instantanea-natremia.test.ts`, sin regenerar), ninguna relación de la biblioteca (las reutilizadas entran tal cual o con `cambios` del tema) y ninguna flecha de los casos 1–15 de este tema (las ruedas de ejercicio valen 0 en ellos). **El único cambio de motor** que pide la IC7 lo pide en realidad la IC6 al dar «Horas» al tema (D1, abajo); es de pocas líneas y deja la natremia igual. Los avisos piden además su función en `src/motor/avisos.ts`.

## Dependencias con la IC6

La IC6 (`propuesta-ic6.md`, v0.2, con la revisión J1–J24) cambia tres cosas que la IC7 necesita. Se construye **después** de la IC6b.

| # | Qué | Por qué importa a la IC7 | Propuesta |
| --- | --- | --- | --- |
| **D1** | La IC6 da «Horas» al tema (`parametros.horizonteHoras`) | Hoy, en un tema con «Horas», el motor **quita todas las ruedas de ejercicio fuera de «Horas»** (`sinEjercicio` en `simular`, S4 de la natremia) y las pone encima de la partida en «Horas» (`encimaDeHoras`). Con la IC6, la sesión dejaría de partir de un paciente entrenado (`simularSesion` calcula el reposo con `simular(…, 'estable')`, que pasa por `sinEjercicio`) y el entrenamiento no haría nada en estado estable | **Cambio de motor (P2, X2):** que «solo en Horas» salga del dato, como los sueros: una rueda de ejercicio solo actúa en «Horas» si **tiene alguna relación de suma y todas** acaban en «horas» (`hasta: 'horas'`; los `modula` y los `bloquea` no cuentan). La regla va **en los dos sitios**: `sinEjercicio` (lo que se quita fuera de «Horas») y `encimaDeHoras` (lo que «Horas» pone encima de la partida; así el entrenamiento va en la partida). Las tres de la natremia lo cumplen (253, 257 y 258; 251; 254; la 252 y la 259 son `modula`): no cambia nada (lo vigila su instantánea). La sesión y el entrenamiento de la fase 5 no lo cumplen y actúan como en la hipertensión. Se hace **encima del J3 de la IC6** (desencadenantes en `encimaDeHoras`), con tests propios: el entrenamiento actúa en estado estable, la partida de «Horas» lo lleva y la sesión en «Horas» no hace nada |
| **D2** | El betabloqueante de la IC6 (89 con su máximo del tema; 359; bloqueos del remodelado) | Es lo que más cambia la sesión que ve un fisioterapeuta: la frecuencia sube menos con el esfuerzo. En el prototipo, con el 89 del prototipo de la IC6 (máximo 0,26), la frecuencia de la sesión moderada del caso 4 pasa de **0,55 a 0,43**; con 0,6, a **0,24**. La 95 (retirada vagal) no se bloquea y la frecuencia sigue subiendo, como dice su frase (PMID 14555886) | Caso 52, que se calibra con el 89 definitivo de la IC6b. **En el modelo la frecuencia es más baja en reposo y en la sesión, pero sube lo mismo (+0,50): los textos dicen «es más baja», no «sube menos» (X9).** La relación 388 (betabloqueante ⊘ 370) recorta además la reserva inotrópica (X8). La 359 de la IC6 es ahora un bloqueo de la 301 desde estado estable (J9) y en la sesión actúa. El texto «con betabloqueante, Borg y frecuencia juntos» (PMID 24778550) va en la ficha de la sesión y en «En la consulta» |
| **D3** | La IC6 usa los casos 16–40 (J20) y los errores IC-E15–E18; su reserva de relaciones es 390–399 (J8) | Numeración | La IC7 usa los casos **41–55**, los errores **IC-E19–E25** y las relaciones 370–388 (libre, la 389) |
| D4 | P5 de la IC6: sin aviso de hipotensión con los fármacos | El aviso de la IC7 es otro: la presión sistólica que no sube **durante la sesión** (no la PAM en reposo) | Compatibles (J18 de la IC6: sin aviso, con el límite en tres fichas). La ficha de la sesión enlaza con ese límite; test en la IC7b: «Al terminar» con los cuatro pilares, la sistólica no pasa a «↓↓» |
| D5 | La 343 en 1,2 (G7) y la contractilidad que sube en la sesión | La calibración avisó de que con la contractilidad en +0,42 la 343 se anulaba (inotrópicos y ejercicio). En el prototipo la contractilidad de la sesión llega a +0,53 en el sano a tope (factor de la 343 = 0) y la 312 deja de restar gasto | Aceptable: el corazón sano en esfuerzo vigoroso apenas nota la poscarga. Se vigila en la IC7b (gasto del sano a tope ≤ 0,99, sin oscilar; caso 53). **Efecto no deseado: la estenosis aórtica responde a la sesión como un corazón sano** (gasto 0,67); lo cubre el aviso 1 (X18) y un límite |
| Nuevo | J5 de la IC6: los bloqueos de la 302 que van juntos suman ≤ 0,6 | La 386 (entrenamiento ⊘ 302) se suma a los de los pilares | 386 con máximo 0,2 y un test con los cuatro pilares y el entrenamiento (X16) |

**Lo de la IC6 que no toca la IC7:** «Horas» (la sesión es su propia escala, `momento`, y `simular` la atiende antes que «Horas»), los desencadenantes (J3) y el arreglo de los bloqueos sobre lo congelado (J2: solo en «Horas»; en la sesión el paciente lleva meses con su tratamiento).

**La sesión y «Horas» en la interfaz (X3).** La sesión no tiene escala: con «Durante» o «Al terminar» el selector queda en estado estable, como en la hipertensión, y girar la sesión saca de «Horas» (en este tema «Horas» parte por defecto de la descompensación aguda, J1: ahí no se hace una sesión). El entrenamiento solo se ve en estado estable: sus relaciones de suma no actúan en «Minutos», «Días» ni en la partida aguda (sus bloqueos sí, como la 107 de la hipertensión).

## Cómo encaja la sesión de ejercicio

### Tres opciones

| | **A. La sesión de la fase 5 (recomendada)** | B. «Horas», como la natremia | C. Las dos |
| --- | --- | --- | --- |
| Qué es | Selector «Antes · Durante · Al terminar» sobre el estado estable del paciente: `simularSesion` calcula el reposo (causas, fármacos y entrenamiento) y, encima, la respuesta de minutos; los acumuladores no cambian y las relaciones lentas quedan con el valor de reposo de su origen | La sesión como rueda «solo en Horas», encima de una partida | A para la sesión y B para una «descompensación por esfuerzo» en horas |
| Por qué | Lo que enseña la IC7 es de minutos: la presión de llenado, la frecuencia, el gasto y la presión arterial **mientras** el paciente se mueve. Es exactamente lo que hace la sesión de la fase 5, probada en la hipertensión | La natremia la necesitaba porque su lección **es** el agua que se acumula durante horas. Aquí no: una sesión no cambia el sodio | La descompensación por esfuerzo no es una lección de esta fase |
| Motor | Ninguno (con D1 resuelto) | Ninguno, pero pierde «Durante» y «Al terminar» | Los dos |
| Interfaz | La de la hipertensión: `mandos.sesion` y `mandos.entrenamiento` del tema (hoy vacíos) | La de la natremia: `mandos.prueba` | Las dos |

### Lo que se reutiliza y lo que no

| Relación | Qué hace | En la IC7 | Motivo |
| --- | --- | --- | --- |
| 94 | Sesión → simpático (orden central, metaborreflejo) | **Tal cual** | La 378 la modula (ergorreflejo) |
| 95 | Sesión → frecuencia (retirada vagal) | **Tal cual** | Sigue con betabloqueante (D2): por eso la subida es la misma y lo que baja es toda la curva |
| 96 | Sesión → gasto (+0,5, directo) | **No** (F1) | Sube el gasto igual en el corazón sano y en el que falla: rompe la lección 3. La sustituye la 373 (sesión → precarga), y el gasto sale de la bomba (54, 55, 56\* modulada por la 321) |
| 97 | Sesión → RVP (vasodilatación metabólica) | **Tal cual** | |
| 98 | Sesión → perfusión renal | **Tal cual** | |
| 99 y 106 | Bloquean la 65 (barorreflejo) | **No entran** | La 65 no está en el tema (C1): el barorreflejo es la 77\*. La 377 bloquea la 77\* durante la sesión, con la frase de la 99 (PMID 22002871) |
| 104 y 105 | Al terminar: vasodilatación y simpático a la baja | **Tal cual** | Hipotensión postejercicio |
| 100–103, 118 | Sesión de fuerza | **No en la IC7** (P5) | |
| 107 | Entrenamiento ⊘ simpático (de los hipertensos) | **No** | Su frase es de la hipertensión (PMID 17438307) y bloquea la 79, que no está. La sustituye la 385, con frases de la insuficiencia |
| 108 | Entrenamiento → frecuencia de reposo (−0,3) | **Tal cual** | Bradicardia de reposo |
| 109 | Entrenamiento → gasto (+0,3 en la biblioteca) | **Con peso del tema (`cambios`), siempre con la 108** (F4, X11) | Sin ella, la 108 baja el gasto de reposo y el entrenamiento **congestiona**. Con 0,3 da más gasto del que la 108 quita (el sano entrenado pierde sodio, −0,04): el peso del tema es el que deja al sano entrenado con el sodio en 0 ± 0,01 (0,2 en el prototipo) |
| 110, 111, 116, 117 | Rigidez arterial, endotelio, riñón, sal | **No entran** | Sus destinos o sus relaciones bloqueadas no están en el tema (110, 111, 117); la 116 no hace falta (la natriuresis del entrenado ya sale de la 109) |
| 112–115 | Entrenamiento de fuerza e isométrico | **No en la IC7** (P5) | |

## Nodos nuevos

| Id | Nodo | Tipo | Rango | Qué es | Entradas |
| --- | --- | --- | --- | --- | --- |
| M22 | **Músculo periférico** (`musculo`) | Mecanismo | −1 a +1 | Lo bien que el músculo esquelético usa el oxígeno (fibras oxidativas, mitocondrias, capilares). Negativo: el músculo de la insuficiencia o del mayor; positivo: el músculo entrenado | Simpático (379), edad (380), entrenamiento (381) y capacidad funcional (387, el desuso; X13), las cuatro de estado estable |
| S11 | **Capacidad funcional (VO₂ pico)** (`capacidad`) | Salida | −1 a +1 | El esfuerzo máximo que se puede hacer: lo que miden la prueba de esfuerzo con gases y, de forma indirecta, la marcha de 6 minutos. Por Fick, gasto por extracción de oxígeno (PMID 24975908) | Contractilidad (383), rigidez del ventrículo (384) y músculo (382), las tres de estado estable |

**La capacidad es un rasgo del paciente, no un valor de la sesión.** Se calcula en reposo, en estado estable; en la sesión se queda con su valor de reposo (sus relaciones son de estado estable, «congeladas»). Así responde a la pregunta del fisioterapeuta («¿cuánto puede hacer este paciente?») y el entrenamiento la mueve. El modelo no tiene un «esfuerzo máximo» que se alcance girando la rueda: la sesión vigorosa es intensa, no un VO₂ pico.

Ninguno de los dos vuelve al resto del modelo fuera de la sesión: el músculo solo modula la 94 (que solo actúa «durante») y la capacidad solo es origen de la 387, que va al músculo. Por eso los casos 1–15 no cambian (comprobado también con la 387: diferencia 0). El músculo y la capacidad forman un bucle (382 y 387): quien puede menos se mueve menos; el entrenamiento lo rompe. Es estable (ganancia 0,24 en el prototipo); la IC7b limita el producto de las dos a 0,4.

**La capacidad no es la FEVI (X14).** La función del ventrículo en reposo no predice la tolerancia al esfuerzo (PMID 7457405, 8938579). La 383 se queda, pero no manda: en el caso 4 el músculo tiene que aportar a la capacidad al menos tanto como la contractilidad (criterio de calibración).

## Relaciones nuevas (370–388)

Pesos de partida (sin calibrar). **Todas tienen frase literal cotejada** (apartado siguiente). «Durante»: `momento: 'durante'`. La 374 no lleva `momento` (modula una relación que solo actúa «Durante»); la 375 y la 376 sí, porque modulan o bloquean relaciones que actúan siempre. Cambios de la v0.2: 373 (peso), 375 y 376 (otra forma), 386 (máximo), 387 y 388 (nuevas).

### La sesión: reserva del corazón y presión de llenado

| N.º | Relación | Tipo | Peso | Tiempo | PMID | Explicación |
| --- | --- | --- | --- | --- | --- | --- |
| 370 | Sesión aeróbica → Contractilidad | + | 0,4 | Durante | 1975152 | Reserva inotrópica: con el esfuerzo el volumen sistólico sube porque el ventrículo se contrae más y se llena más. Es la respuesta que la calibración echaba en falta en el sano (G9): la 52 del tema es débil (0,28). El betabloqueante la recorta (388) |
| 371 | Daño del miocardio ⊗ 370 | modula (−) | 0,8 | — | 37348013 | Reserva contráctil perdida: el miocardio dañado apenas puede contraerse más con el esfuerzo. **Respaldo débil** (la frase es de un esfuerzo isométrico de la mano) |
| 372 | Remodelado ⊗ 370 | modula (−) | 0,8 | — | 37348013 | El ventrículo dilatado y fibroso tampoco tiene reserva |
| 373 | Sesión aeróbica → Precarga | + | **0,25** (X4) | Durante | 35290092, 1975152 | Más retorno venoso: la bomba muscular y la venoconstricción pasan sangre al tórax. En el corazón sano da gasto; en el que falla, con la presión de llenado ya alta, **congestiona** (la segunda frase de 35290092). Sustituye a la 96 (F1) |
| 374 | Rigidez del ventrículo ⊗ 373 | modula (−) | 1 | — | 2007704 | El ventrículo rígido no admite más volumen con el esfuerzo: el volumen al final de la diástole no sube |
| 375 | **Sesión aeróbica ⊗ 318** (X5) | modula (+) | 1 | Durante | 21478380, 2007704, 36917048 | Con el esfuerzo, el ventrículo rígido se vuelve todavía más rígido: no se relaja a tiempo y el mismo volumen necesita aún más presión. Multiplica lo que la rigidez ya hace sobre la presión de llenado (318); en el sano (rigidez 0) no hace nada. Es la disnea «inexplicada» de la FE conservada. Sustituye a la 375 y la 376 de la v0.1 (una suma de 0,05 con una ganancia de 6, que subía la presión lo mismo en la edad sola, +0,10, que en el sano, +0,09) |
| 376 | **Sesión aeróbica ⊘ 341** (X6) | bloquea | máx. 1 | Durante | 22974796 | La 341 (la taquicardia sube la presión de llenado) es de la taquicardia de la fibrilación. En el esfuerzo el corazón sano se relaja más deprisa y aspira la sangre: se llena en menos tiempo sin que suba la presión de la aurícula. Sin ella el sano a tope sale «húmedo» (presión de llenado 0,43) |
| 377 | Sesión aeróbica ⊘ 77\* | bloquea | máx. 0,4 | Durante | 22002871 | El barorreflejo se reajusta al alza durante el esfuerzo y deja subir el simpático, pero sigue regulando. Es la 99 de la hipertensión sobre el sensor de este tema (la 77\*). Sin ella el simpático del sano en la sesión moderada se queda en 0,13 (con ella, 0,26) |

### El músculo y el ergorreflejo

| N.º | Relación | Tipo | Peso | Tiempo | PMID | Explicación |
| --- | --- | --- | --- | --- | --- | --- |
| 378 | Músculo periférico ⊗ 94 | modula (−) | 1 | — | 8890800, 31365304, 10347330 | Ergorreflejo: el músculo que usa mal el oxígeno manda más señal al tronco y el mismo esfuerzo sube más el simpático (y la ventilación, que el modelo no tiene). El entrenado, menos |
| 379 | Actividad simpática → Músculo periférico | − | 0,5 | Estable | 32743732 | La miopatía de la insuficiencia no es solo desuso: el ambiente hormonal favorece el catabolismo. **Respaldo débil** (ver abajo) |
| 380 | Edad → Músculo periférico | − | 0,2 | Estable | 18347663 | Con los años baja la capacidad oxidativa del músculo, en parte por las mitocondrias |
| 381 | Entrenamiento aeróbico → Músculo periférico | + | 0,6 | Estable | 9352972, 32743732, 30178183 | El entrenamiento mejora la capacidad oxidativa del músculo y revierte sus alteraciones en la insuficiencia |
| 387 | **Capacidad funcional → Músculo periférico** (nueva, X13) | + | 0,4 | Estable | 32743732, 8938579 | El desuso: quien puede menos se mueve menos, y el músculo que no se usa pierde capacidad oxidativa. Cierra un círculo con la 382 que el entrenamiento rompe. Con ella el músculo del caso 4 pasa de −0,05 a −0,20 y el ergorreflejo (378) se ve en el paciente típico. **Respaldo débil** (ver abajo) |

### La capacidad funcional

| N.º | Relación | Tipo | Peso | Tiempo | PMID | Explicación |
| --- | --- | --- | --- | --- | --- | --- |
| 382 | Músculo periférico → Capacidad funcional | + | 0,6 | Estable | 30178183, 35353269 | Las alteraciones del músculo se asocian con fuerza a la intolerancia al esfuerzo, y la mejora tras entrenar es sobre todo periférica |
| 383 | Contractilidad → Capacidad funcional | + | **0,4** (X14) | Estable | 28870770, 24975908 | Se llega menos lejos si el corazón no aporta el oxígeno (la mitad de Fick). No manda: la función del ventrículo en reposo no predice la capacidad (7457405) |
| 384 | Rigidez del ventrículo → Capacidad funcional | − | 0,6 | Estable | 2007704 | En la FE conservada el VO₂ pico baja casi a la mitad, sobre todo porque el gasto máximo no sube |

### El entrenamiento

| N.º | Relación | Tipo | Peso | Tiempo | PMID | Explicación |
| --- | --- | --- | --- | --- | --- | --- |
| 385 | Entrenamiento aeróbico ⊘ 23, 53, 331, 342 | bloquea, solo el exceso | máx. 0,4 | — | 28733092, 31365304 | Baja el exceso de actividad simpática de la insuficiencia: menos renina, menos vasoconstricción, menos venoconstricción y menos daño simpático al miocardio. Como la 107 de la hipertensión, pero con frases de la insuficiencia y sin la 51 ni la 52: la bradicardia la da la 108 y la reserva inotrópica de la sesión no se recorta |
| 386 | Entrenamiento aeróbico ⊘ 302 | bloquea | máx. **0,2** (X16) | — | 17572248, 30227187 | El entrenamiento aeróbico revierte algo el remodelado en la FE reducida estable (la fracción de eyección sube unos 2,6 puntos). Se suma a los bloqueos de la 302 de los pilares (J5 de la IC6: ≤ 0,6 los que van juntos): test con el daño a tope, los cuatro pilares y el entrenamiento, el remodelado no baja del suelo de la IC6b menos 0,1 |

### El betabloqueante en la sesión

| N.º | Relación | Tipo | Peso | Tiempo | PMID | Explicación |
| --- | --- | --- | --- | --- | --- | --- |
| 388 | **Betabloqueante ⊘ 370** (nueva, X8) | bloquea | máx. la mitad del del 89 del tema | — | 1975152 | La reserva inotrópica del esfuerzo es adrenérgica y el betabloqueante la recorta. Es una relación nueva y no un añadido a la lista del 89, que es de la biblioteca y la usa la hipertensión. Restricción de calibración: caso 4 con betabloqueante a dosis plena y sesión moderada, gasto «↑» o más y la sistólica sube 0,15 o más |

**Libre: la 389.** Candidata, si Edu la quiere (P4): incompetencia cronotrópica (rigidez ⊗ 95). La sesión de fuerza (P5) iría a la reserva 390–399 que deje la IC6.

## Frases (cotejadas el 27 nov 2026: 70 de 70)

| PMID | Artículo | Frase | Usa |
| --- | --- | --- | --- |
| 1975152 | Doppler del ejercicio con betabloqueo en sanos (Am Heart J 1990) | «Our results suggest that during low levels of exercise stroke volume is increased as a consequence of both increased contractility and augmented left ventricular filling.» | 370, 373 |
| 37348013 | Metaborreflejo y función sistólica en la FE reducida (J Appl Physiol 2023) | «These findings suggest an impaired contractility reserve in response to increased TPR during MMA in HFrEF.» | 371, 372 |
| 24975908 | Fisiología del ejercicio en la FE conservada (texto completo, PMC4134949) | «was associated with reduced peak cardiac output which was due primarily to blunted heart rate response, myocardial contractility, and peripheral vascular vasodilator reserve.» | 383, lección 3 |
| 35290092 | Fudim et al., precarga en la insuficiencia (ya en la bibliografía, 342) | «Under normal conditions, sympathetic stimulation of these primary venous vessels promotes the shift of blood from the splanchnic to the thoracic compartment and elevates preload and cardiac output.» · «However, in heart failure, since filling pressures may be elevated at rest due to decreased venous capacitance, incremental recruitment of preload to enhance cardiac output may exacerbate congestion and limit exercise capacity.» | 373 |
| 2007704 | Kitzman et al. 1991 (ya en la bibliografía, 317 y 318) | «Increases in left ventricular filling pressure during exercise were not accompanied by increases in end-diastolic volume, indicating a limitation to left ventricular filling.» · «Pulmonary wedge pressure was markedly increased at peak exercise in patients compared with normal subjects» · «Compared with the normal subjects, patients demonstrates severe exercise intolerance with a 48% reduction in peak oxygen consumption» | 374, 375, 384 |
| 36917048 | Redfield y Borlaug 2023 (ya en la bibliografía) | «Approximately 35% of patients with HFpEF present with "unexplained" dyspnea on exertion, meaning they do not have clear physical, radiographic, or echocardiographic signs of HF. These patients have elevated atrial pressures with exercise as measured with invasive hemodynamic stress testing or estimated with Doppler echocardiography stress testing.» | 375, caso 44 |
| 35775383 | Consenso HFA y EAPC, prueba de esfuerzo en la FE conservada (texto completo, PMC9542249) | «The exercise-induced failure in LV reserve is typically driven by a progressive elevation in pulmonary capillary wedge pressure (PCWP) and CO reduction» · «Patients with HFpEF exhibit a limited cardiac reserve on exercise […] due to a multitude of factors including chronotropic incompetence» | 375, P4 (texto completo; ver X27) |
| 22002871 | Fadel y Raven 2012 (ya en la bibliografía, 99) | «the arterial baroreflex resets during exercise in an intensity-dependent manner to continue to regulate blood pressure as effectively as at rest.» | 377 |
| 8890800 | Piepoli et al., la periferia en la limitación al esfuerzo (J Am Coll Cardiol 1996) | «The ergoreflex appears to be greatly enhanced in CHF.» · «Impaired skeletal muscle function results in ergoreflex activation. In turn, this causes increased ventilation, thus linking the symptoms of breathlessness and fatigue.» | 378 |
| 31365304 | Entrenamiento y simpático durante el esfuerzo en la FE reducida (2019) | «In HFrEF patients, exercise training lowers MSNA at rest, desensitizes the sympathoexcitatory metaboreflex, and diminishes MSNA elicited by mild but not moderate cycling.» · «Training improved V̇o2peak (+3.0 ± 1.0 mL·kg-1·min-1; P < 0.001)» | 378, 385, consulta |
| 32743732 | Pérdida de músculo en la insuficiencia (Curr Heart Fail Rep 2020) | «may be a result not only of reduced physical activity, but also of metabolic or hormonal derangements that favour catabolism over anabolism.» · «Skeletal muscle alterations and exercise intolerance observed in HF are reversible by exercise training» | 379, 381 |
| 18347663 | Por qué baja el VO₂ máximo con la edad (2008) | «there is a decline in skeletal muscle oxidative capacity with aging, due in part to mitochondrial dysfunction» | 380 |
| 9352972 | Entrenamiento del cuádriceps en mujeres con insuficiencia (Am J Cardiol 1997) | «Because the skeletal muscle endurance training improved peripheral oxidative capacity, exercise tolerance, and the health-related quality of life without any adverse events» | 381 |
| 30178183 | El músculo en la intolerancia al esfuerzo (Curr Heart Fail Rep 2018) | «Both HFrEF and HFpEF patients exhibit a reduction in percent of type I (oxidative) muscle fibers and oxidative enzymes coupled with abnormal mitochondrial respiration.» · «These skeletal muscle abnormalities contribute to impaired oxidative metabolism with an earlier shift towards glycolytic metabolism during exercise that is strongly associated with exercise intolerance.» | 381, 382 |
| 35353269 | El músculo en la FE conservada (Heart Fail Rev 2023) | «Improvements in exercise tolerance following aerobic ET are largely mediated through peripheral SM adaptations with minimal change in central hemodynamics» | 382, lección 5 |
| 28870770 | Entrenamiento y VO₂ pico según el fenotipo (2017) | «A hallmark of both HF phenotypes is dyspnoea upon exertion and severe exercise intolerance secondary to impaired oxygen delivery and/or use by exercising skeletal muscle.» | 383 |
| 28733092 | Metaanálisis, entrenamiento y simpático en la insuficiencia (Braz J Phys Ther 2018) | «Exercise training could be effective in reducing sympathetic nerve activity in patients with heart failure.» | 385 |
| 17572248 | Metaanálisis, entrenamiento y remodelado (J Am Coll Cardiol 2007) | «Aerobic training reverses LV remodeling in clinically stable individuals with HF.» · «Aerobic training significantly improved EF (9 trials, 538 patients, WMD = 2.59%; 95% confidence interval [CI] 1.44% to 3.74%)» | 386, consulta |
| 30227187 | Metaanálisis, 10 años después (Prog Cardiovasc Dis 2019) | «In clinically stable HFrEF patients, MICT is an effective therapy to attenuate LV remodeling with the greatest benefits occurring with long-term (≥6 months) training.» | 386 |
| 19351941 | HF-ACTION (JAMA 2009) | «Guidelines recommend that exercise training be considered for medically stable outpatients with heart failure.» · «Exercise adherence decreased from a median of 95 minutes per week during months 4 through 6 of follow-up to 74 minutes per week during months 10 through 12.» · «After adjustment for highly prognostic predictors of the primary end point, exercise training was associated with modest significant reductions for both all-cause mortality or hospitalization and cardiovascular mortality or heart failure hospitalization.» | Aviso 1, consulta |
| 30695817 | Cochrane, rehabilitación basada en ejercicio (2019) | «CR probably reduces overall hospital admissions in the short term (up to one year of follow-up)» · «number needed to treat: 14» | Consulta |
| 35674912 | Metaanálisis, FE conservada y reducida (Sports Med Open 2022) | «HFpEF analysis demonstrated significant improvements in peak VO2 (weighted mean difference: 2.333 ml·min-1·kg-1, Pfixed < 0.001), 6MWD (WMD: 35.396 m, Pfixed < 0.001)» · «HFrEF analysis demonstrated significant improvements in peak VO2 (WMD: 3.050 ml·min-1·kg-1, Prandom < 0.001), 6MWD (WMD: 37.299 m, Prandom < 0.001)» · «In HFpEF patients, ET significantly improved an important index of diastolic function, with significant improvements in LVEF and NTproBNP/BNP seen in HFrEF patients only.» | Casos 48 y 49, consulta |
| 27748473 | Metaanálisis, FE conservada (2016) | «in exercise training versus sedentary control, equating to a 17% improvement from baseline.» · «In 3222 patient-hours of training, not a single death was directly attributable to exercise.» | Consulta |
| 24778550 | Borg con betabloqueante (J Sports Sci Med 2004) | «Some subjects exhibited clinical symptoms (e.g. fall of systolic blood pressure, ST depression/elevation) despite relatively low RPE.» · «Therefore, it is recommended to monitor the HR in combination with RPE when prescribing exercise intensity for CHF patients on beta blocker medication.» | Aviso 2, caso 52, consulta |
| 20379044 | Respuesta de la sistólica al esfuerzo y mortalidad (Int Heart J 2010) | «SBP response to exercise, HR recovery after exercise, and METs obtained from the routine exercise test predicted mortality in patients with CHF irrespective of the use of beta-adrenergic blocking agents.» | Aviso 2 |
| 29470280 | Presión en la prueba de esfuerzo con gases (Med Sci Sports Exerc 2018) | «changes in SBP during CPX testing provide additional prognostic information above standard clinical variables.» | Aviso 2 |
| 32164435 | Incompetencia cronotrópica en la FE conservada (Circ Heart Fail 2020) | «Chronotropic incompetence is common in heart failure with preserved ejection fraction (HFpEF) and is associated with impaired aerobic capacity.» | P4, consulta |
| 34794685 | PRESERVE-HR (J Am Coll Cardiol 2021) | «β-blocker withdrawal improved maximal functional capacity in patients with HFpEF and chronotropic incompetence.» · «Peak Vo2 and peak Vo2% increased significantly after β-blocker withdrawal (14.3 vs 12.2 mL/kg/min [Δ +2.1 mL/kg/min]; P < 0.001» | D2, P4, consulta |
| 37139124 | Simpático y hemodinámica en el esfuerzo en la FE conservada (2023) | «Excessive sympathetic activity during exercise causes heightened peripheral vasoconstriction, which can reduce oxygen delivery to active muscles, resulting in exercise intolerance.» | 378, ficha del ergorreflejo |

**Frases de la revisión de Fable (v0.2; 24 de 24, todas en el resumen):**

| PMID | Artículo | Frase | Usa |
| --- | --- | --- | --- |
| 21478380 | Borlaug et al., reserva diastólica en el ejercicio en la FE conservada (Heart 2011) | «In patients with newly diagnosed HFpEF, LV filling pressures increase during dynamic exercise in association with inadequate enhancement of relaxation and acute increases in LV chamber stiffness.» · «LV diastolic chamber elastance acutely increased 50% during exercise» · «suggesting inadequate relaxation reserve relative to the shortening of diastole» | 375; casos 43 y 44 |
| 22974796 | Aumento adrenérgico de la succión diastólica (JACC Cardiovasc Imaging 2012) | «In response to adrenergic stimulation, as occurs during exercise, the IVPD increases allowing rapid filling without an abnormal increase in LA pressure.» · «In patients with preserved EF, DD is associated with a reduced adrenergic augmentation of the IVPD from the mid-LV to the LV apex, reflecting less apical suction.» | 376; caso 53 |
| 1975152 | (arriba, 370) | «Both acceleration and velocity are reduced in the presence of beta-blockade at rest and during exercise.» · «Propranolol significantly reduced acceleration and velocity during all stages of exercise compared with control values» · «Peak aortic blood flow acceleration and velocity measured by Doppler echocardiography have been documented to be accurate descriptors of left ventricular systolic function.» | 388; caso 52 |
| 26001845 | Fundamento de la prueba de esfuerzo diastólica (Heart 2015) | «Normal adaptations in the trained heart include resting bradycardia, increased LV end-diastolic volume and augmented early diastolic suction on exercise.» | 108 y 109 en este tema (X12); caso 51 |
| 7457405 | Franciosa et al., capacidad de esfuerzo y función del ventrículo en reposo (Am J Cardiol 1981) | «Thus, measures of left ventricular performance obtained at rest do not accurately reflect exercise tolerance and symptomatic status of patients with congestive heart failure.» | 383; IC-E19; consulta |
| 8938579 | Coats, la «hipótesis del músculo» (J Mol Cell Cardiol 1996) | «This limitation bears little relationship to conventional measures of either left ventricular function or the haemodynamic profile of the patient.» · «a feedback loop links changes in skeletal muscle to abnormal reflex cardiopulmonary control» | 387; 383; lección 4 |
| 10347330 | Ponikowski et al., el ergorreflejo y la limitación (Am Heart J 1999) | «In chronic heart failure, the overactivity of the ergoreflex is related to a degree of functional limitation» · «correlated highly with the ergoreflex contribution to ventilatory response during handgrip test» | 378; ficha del ergorreflejo |
| 32743732 | (arriba, 379 y 381) | «may be a result not only of reduced physical activity, but also of metabolic or hormonal derangements that favour catabolism over anabolism.» | 387 (la misma frase que la 379) |
| 24524744 | Prueba de esfuerzo en la estenosis aórtica (JACC Cardiovasc Imaging 2014) | «Exercise stress testing with or without imaging is strictly contraindicated in symptomatic patients with severe aortic stenosis.» · «the development of symptoms during exercise or an abnormal blood pressure response are associated with poor outcome» | Aviso 1 (estenosis); caso 55 |
| 3191592 | Hipotensión inducida por el ejercicio (Circulation 1988; población general remitida a prueba de esfuerzo, no insuficiencia cardíaca) | «a drop in systolic blood pressure below standing preexercise values during treadmill testing indicates an increased risk for cardiac events» · «is best defined as a drop in systolic blood pressure during exercise below the standing preexercise value» | Aviso 2; IC-E22; consulta |
| 19351941 | (arriba) | «In the protocol-specified primary analysis, exercise training resulted in nonsignificant reductions in the primary end point of all-cause mortality or hospitalization and in key secondary clinical end points.» | Consulta |
| 30695817 | (arriba) | «Cardiac rehabilitation may make little or no difference in all-cause mortality over the short term» | Consulta |
| 31365304 | (arriba) | «HFrEF patients were evaluated before and after 6 mo of exercise-based cardiac rehabilitation.» | Consulta |
| 27748473 | (arriba) | «Eight intervention studies were included providing a total of 174 exercising subjects and 143 control subjects» | Consulta |
| 35775383 | (arriba; esta, del resumen) | «Cardiac as well as extracardiac components play a role for the limited exercise capacity, including an impaired cardiac and peripheral vascular reserve, a limitation in mechanical ventilation and/or gas exchange with reduced pulmonary vascular reserve, skeletal muscle dysfunction and iron deficiency/anaemia.» | P4, lección 3 (de reserva, si no se arregla el script; X27) |

Artículos nuevos para la bibliografía común (`bibliografia.ts`): 1975152, 37348013, 24975908 (ya candidato en la IC1), 35775383, 8890800, 31365304, 32743732, 18347663, 9352972, 30178183, 35353269, 28870770 (ya candidato), 28733092, 17572248, 30227187, 19351941 (ya candidato), 30695817 (ya candidato), 35674912, 27748473, 24778550, 20379044, 29470280, 32164435, 34794685 y 37139124; y, de la revisión, 21478380, 22974796, 26001845, 7457405, 8938579, 10347330, 24524744 y 3191592. Los textos completos (24975908 y 35775383) se marcan `comprobado: 'texto completo'`. **`scripts/cotejar.ts` busca `<body>` y el XML de 35775383 trae `<body id="…">`:** la IC7b cambia la expresión por `<body[^>]*>` (X27).

### Respaldo débil (para Edu)

- **371 y 372 (daño y remodelado ⊗ 370).** La frase de 37348013 es de un esfuerzo isométrico de la mano con oclusión (metaborreflejo), no de ejercicio dinámico. El sentido vale; el contexto, no del todo. La 372 usa la misma frase.
- **387 (capacidad → músculo).** La frase respalda «menos actividad física → músculo»; que la capacidad baja lleve a moverse menos lo pone el modelo. No es un supuesto sin artículo, pero el origen es una lectura: **conviene que Edu la mire.**
- **379 (simpático → músculo).** La frase dice que la miopatía de la insuficiencia no es solo desuso, que hay un ambiente hormonal catabólico; no dice que sea el simpático. Se elige el simpático porque es el nodo del modelo que mejor resume «la insuficiencia activa». Alternativas en P3.
- **109 reutilizada.** Su frase es de deportistas (PMID 2000315); en la insuficiencia el volumen sistólico de reposo del entrenado sube poco (la FEVI, un 2,6 %). Se usa porque sin ella la 108 congestiona (F4). En la v0.2 lleva además la frase de 26001845 (bradicardia de reposo y más volumen al final de la diástole en el corazón entrenado) y un peso del tema neutro (X11, X12).

## Lo que dice el prototipo

F1–F12 son de la v0.1, con sus números y la numeración nueva de los casos. **Lo que la revisión cambia va al final de cada punto, en negrita.**

**F1. La 96 rompe la lección.** Importada tal cual, el gasto de la sesión moderada sube lo mismo en el sano (0,58) que en la FE reducida compensada (0,49 desde −0,08), y en el caso 3 pasa de −0,61 a +0,34 a tope. El corazón que falla no se nota. Con la 373 (a la precarga) el gasto sale de la bomba y la 321 lo aplana: sano 0,75, caso 4 0,59, caso 6 0,47, caso 3 −0,26. **Confirmado (X4).**

**F2. El sensor del barorreflejo es otro.** La 99 y la 106 bloquean la 65, que no está (C1). Sin un bloqueo de la 77\* (377), el volumen circulante efectivo que sube con el gasto frena el simpático de la sesión (0,13 en el sano).

**F3. La FE conservada: presión sin volumen.** Con la 374, la precarga del caso 6 apenas se mueve en la sesión moderada (−0,12 → −0,08) mientras la presión de llenado sube (0,54 → 0,66), como en Kitzman (2007704). Sin la 374 la precarga subía como en el sano (+0,22). **Pero la presión subía lo mismo en el sano que en la edad sola: la 375 cambia de forma (X5); con ella el caso 6 pasa de 0,54 a 0,72–0,75.**

**F4. La 108 sola congestiona.** Sin la 109, el entrenamiento baja la frecuencia de reposo y el gasto, y el riñón retiene: caso 4 entrenado, presión de llenado 0,47 → **0,62**, NT-proBNP 0,47 → 0,58, sodio 0,14 → 0,34. Con la 108 y la 109: presión de llenado **0,30**, NT-proBNP **0,33**, sodio 0,08. El NT-proBNP que baja con el entrenamiento en la FE reducida tiene frase (35674912). **Confirmado, pero con 0,3 la 109 da más de lo que la 108 quita: con la 109 neutra (0,2), presión de llenado 0,40 y NT-proBNP 0,42 (X11).**

**F5. El entrenamiento saca del tope la descompensación por sal.** Caso 11 con el entrenamiento a tope: sodio 1,00 → 0,46. Es la 109 (más gasto, más llenado arterial, menos retención). HF-ACTION encontró efectos modestos (19351941): puede ser demasiado (P6). **Lo es: es el gasto de regalo de la 109. Con la 109 neutra, 0,76 (sigue «↑↑»): caso 54 (X11).**

**F6. La tanh aplana el gasto.** En la sesión moderada el gasto llega a «↑↑» en casi todos los pacientes que equilibran (0,47–0,75) y la frecuencia también (0,52–0,57). Las lecciones de la reserva van como **comparaciones** entre casos (diferencia mínima), como las parejas de la natremia y de la IC6, no como flechas.

**F7. El músculo en la FE reducida compensada apenas cambia.** Sale del simpático (379), que en los casos que equilibran está casi en reposo (C29): músculo −0,05 en el caso 4, −0,26 en el 3, −0,25 en el 6 (edad y simpático). La parte periférica del paciente de rehabilitación típico (FE reducida estable) queda corta (P3). **Con la 387 (el desuso): −0,20 en el caso 4, −0,50 en el 3 y −0,45 en el 6 (X13).**

**F8. La sesión del descompensado da las señales de alarma solas.** Caso 3 en la sesión moderada: gasto −0,61 → −0,26 (sigue «↓»), PAS −0,30 → −0,23 (sube 0,07), PAM 0,10 → −0,11, simpático 0,53 → 0,75, perfusión renal −0,83. Nada de eso se calibró: sale de la bomba plana y de la vasodilatación del músculo (97) sin gasto que la compense. **Confirmado. La sistólica no llega a bajar en ningún caso: el simulador enseña «no sube», no «cae».**

**F9. Al terminar, la presión baja.** Caso 4: PAS −0,07 → −0,20, PAM −0,03 → −0,20. En la insuficiencia no hay barorreflejo que lo frene (la 106 no entra): la hipotensión postejercicio es algo mayor que en el sano (PAM −0,18).

**F10. El entrenado hace la misma sesión con menos.** Caso 4 entrenado, sesión moderada: simpático 0,12 (sin entrenar, 0,32), frecuencia 0,21 (0,55), presión de llenado 0,47 (0,64). La PAM de la sesión baja algo (−0,17), pero la PAS sube (+0,29): el aviso 2 mira la PAS. **Con betabloqueante además, la sistólica del entrenado sube poco con la sesión moderada (+0,03 a +0,16 según el 89): es lo que hace frágil el aviso 2 (X19).**

**F11. Betabloqueante (con el 89 del prototipo de la IC6).** Caso 4, sesión moderada: frecuencia 0,55 → 0,43, gasto 0,59 → 0,47, PAS 0,35 → 0,21. La frecuencia sigue subiendo (la 95 no se bloquea). Con un 89 más fuerte (0,6), 0,24. **La frecuencia es más baja en reposo y en la sesión (−0,13 las dos con 0,26), pero sube lo mismo (+0,50): «es más baja», no «sube menos» (X9). Y la contractilidad subía igual con betabloqueante: 388 (X8).** El modelo **no** enseña PRESERVE-HR (quitar el betabloqueante en la FE conservada sube el VO₂ pico, 34794685): la capacidad es de reposo y no ve la reserva cronotrópica (P4).

**F12. Margen estrecho.** La PAS del sano en la sesión moderada vale 0,50, justo en el corte de «↑↑»; el caso 41 la acepta en «↑ o ↑↑».

**F13 (revisión). El sano a tope salía «húmedo».** Sesión vigorosa en el sano: presión de llenado 0,43, por la 341 y por la precarga. Con la 376 nueva y la 373 en 0,25: 0,14–0,16 (X6; caso 53).

**F14 (revisión). La estenosis aórtica hace una sesión perfecta.** Caso 7 con sesión moderada: gasto 0,67 y sistólica +0,49, por la 343 (D5). El modelo no puede enseñar el obstáculo fijo: aviso 1 y límite (X18; caso 55).

**F15 (revisión). El aviso 1 de la v0.1 saltaba en la FE conservada.** Los casos 5, 6 y 9 son «húmedos y fríos» en reposo (O1 de la calibración): el criterio pasa a ser el tope (X17).

### Pesos de partida (v0.2)

| Relación | Peso | Relación | Peso |
| --- | --- | --- | --- |
| 370 (sesión → contractilidad) | 0,4 | 379 (simpático → músculo) | −0,5 |
| 371, 372 (daño, remodelado ⊗ 370) | −0,8 · −0,8 | 380 (edad → músculo) | −0,2 |
| 373 (sesión → precarga) | **0,25** | 381 (entrenamiento → músculo) | 0,6 |
| 374 (rigidez ⊗ 373) | −1 | 382, 383, 384 (→ capacidad) | 0,6 · **0,4** · −0,6 |
| 375 (sesión ⊗ 318) | **+1** | 385 (entrenamiento ⊘ simpático) | máx. 0,4 |
| 376 (sesión ⊘ 341) | **máx. 1** | 386 (entrenamiento ⊘ 302) | máx. **0,2** |
| 377 (sesión ⊘ 77\*) | máx. 0,4 | 378 (músculo ⊗ 94) | −1 |
| 387 (capacidad → músculo) | **0,4** | 388 (betabloqueante ⊘ 370) | máx. **la mitad del del 89** |
| 94, 95, 97, 98, 104, 105, 108 | los de la biblioteca | 109 (peso del tema) | **el que deja neutro al sano entrenado (0,2 en el prototipo)** |
| 89 (betabloqueante, de la IC6) | el de la IC6b | | |

## Casos de ejercicio (41–55)

En estado estable para el reposo; la sesión, con `momento`. «Moderada» = rueda 0,5; «vigorosa» = rueda 1; «entrenado» = rueda 1. Flechas con los umbrales de siempre; «frente a» = comparación con otro caso (diferencia mínima entre paréntesis); «sube» = diferencia entre la sesión y el reposo del mismo caso. **v0.1**: el valor del prototipo de la v0.1 (con sus pesos). **v0.2**: el del prototipo de la revisión con los cambios (apartado 2.9 de la revisión; sin calibrar). Todos los casos que equilibran sin sesión equilibran con ella (la sesión no mueve los acumuladores). Entre paréntesis, el número que tenía el caso en la v0.1.

| N.º | Caso | Ruedas | Esperado | v0.1 | v0.2 |
| --- | --- | --- | --- | --- | --- |
| 41 (39) | El corazón sano se mueve | Sesión moderada · Durante | Frecuencia ↑↑; contractilidad ↑; gasto ↑↑; presión de llenado =; PAS ↑ o ↑↑; RVP ↓; perfusión renal ↓; simpático ↑; perfil seco y caliente | 0,52; 0,27; 0,75; 0,09; 0,50 (F12); −0,32; −0,38; 0,26 ✓ | 0,53; 0,27; 0,71; 0,00; 0,48; −0,30; −0,38; 0,26 ✓ |
| 42 (40) | FE reducida compensada: la reserva | Caso 4 + sesión moderada · Durante | Gasto menor que en el 41 (0,1); la contractilidad sube menos que en el 41 (0,1); presión de llenado ↑↑ y sube (0,1); PAS ↑; simpático mayor que en el 41 (0,05); perfil húmedo y caliente | 0,59 frente a 0,75; +0,15 frente a +0,27; 0,47 → 0,64; 0,35; 0,32 frente a 0,26 ✓ | 0,59 frente a 0,71; +0,17 frente a +0,27; 0,47 → 0,59; 0,37; 0,36 frente a 0,26 ✓ |
| 43 (41) | FE conservada: presión sin volumen | Caso 6 + sesión moderada · Durante | Precarga = (no sube más de 0,1); presión de llenado ↑↑, sube (0,1) y **sube más que en el 41** (0,1); gasto menor que en el 41 (0,1); PAS ↑↑; **ningún aviso** | −0,12 → −0,08; 0,54 → 0,66 (sube 0,12 frente a 0,09 **✗**); 0,47 frente a 0,75; 0,61 | −0,12 → −0,08; 0,54 → 0,72 (sube 0,18 frente a 0,00); 0,49 frente a 0,71; 0,64 ✓ |
| 44 (42) | La disnea de esfuerzo «inexplicada» | Caso 15 (edad) + sesión moderada · Durante | En reposo, presión de llenado =; en la sesión, = o ↑, y **sube más que en el 41** (0,1) | 0,12; 0,22; sube 0,10 frente a 0,09 **✗** | 0,12; 0,18; sube 0,06 frente a 0,00 **✗** con la 375 en 1 (con 2, 0,17): lo ajusta la IC7b; si no cabe, margen 0,05 |
| 45 (43) | Sesión en la insuficiencia descompensada | Caso 3 + sesión moderada · Durante | Gasto ↓; la PAS sube menos de 0,1; simpático ↑↑; **aviso 1** (tope) y **aviso 2** | −0,26; +0,06; 0,75 ✓ | −0,25; +0,08; 0,78 ✓; avisos: falta programarlos |
| 46 (44) | Descompensación por sal | Caso 11 + sesión moderada · Durante | **Aviso 1** (tope del sodio); **el aviso 2 no salta** (la PAS sube más de 0,1 y el gasto ↑↑) | Sodio 1,00; PAS +0,46; gasto 0,73 ✓ | Sodio 1,00; PAS +0,48; gasto 0,74 ✓ |
| 47 (45) | Al terminar | Caso 4 + sesión moderada · Al terminar | PAS ↓; PAM ↓; RVP ↓ | −0,20; −0,20; −0,18 ✓ | −0,20; −0,20; −0,18 ✓ |
| 48 (46) | Rehabilitación en la FE reducida | Caso 4 + entrenado | Frecuencia ↓; capacidad mayor que en el 4 (0,2); músculo ↑; presión de llenado y NT-proBNP **no más altos** que en el 4 (0,02) y NT-proBNP más bajo (0,03); remodelado menor que en el 4 (0,05); contractilidad igual (0,05) | −0,26; 0,04 frente a −0,31; 0,51; 0,30 y 0,33 frente a 0,47 y 0,47; 0,17 frente a 0,24; −0,40 frente a −0,41 ✓ | −0,24; 0,14 frente a −0,30; 0,54; 0,40 y 0,42 frente a 0,47 y 0,47; 0,17 frente a 0,24; −0,39 frente a −0,41 ✓ |
| 49 (47) | Rehabilitación en la FE conservada | Caso 6 + entrenado | Capacidad mayor que en el 6 (0,2); rigidez igual (0,02); contractilidad =; presión de llenado igual (0,05) | −0,19 frente a −0,49; 0,68 y 0,68; 0,03; 0,51 frente a 0,54 ✓ | −0,25 frente a −0,58; 0,68 y 0,68; 0,04; 0,54 y 0,54 ✓ |
| 50 (48) | El entrenado en la sesión | Caso 4 + entrenado + sesión moderada · Durante | Simpático, frecuencia y presión de llenado más bajos que en el 42 (0,05); la PAS sube más de 0,1; **el aviso 2 no salta** | 0,12, 0,21 y 0,47 frente a 0,32, 0,55 y 0,64; PAS +0,29 ✓ | 0,13, 0,21 y 0,50 frente a 0,36, 0,56 y 0,59; PAS +0,25 ✓ |
| 51 (49) | Control: el sano entrenado | Entrenado | Frecuencia ↓; capacidad ↑; gasto =; presión de llenado =; **sodio en 0 ± 0,01** (es el criterio de la 109) | −0,29; 0,31; 0,00; 0,00; −0,04 **✗** | −0,29; 0,36; 0,00; 0,00; 0,00 ✓ |
| 52 (50) | Con betabloqueante (depende de la IC6) | Caso 4 + betabloqueante + sesión moderada · Durante | La frecuencia de la sesión es **más baja** que en el 42 (0,1) y sigue ↑ o ↑↑; la contractilidad sube menos que en el 42; gasto ↑ o más; la PAS sube 0,15 o más; el aviso 2 no salta | 0,43 frente a 0,55 ✓ (con el 89 del prototipo de la IC6) | 0,44 frente a 0,56; 0,00 frente a +0,17; 0,38; +0,28 ✓ (89 en 0,26 y 388 en 0,5; se recalcula en la IC7b). Si la diferencia de frecuencia no llega a 0,1, se compara en la sesión vigorosa |
| 53 (nuevo, X6) | El sano a tope | Sesión vigorosa · Durante | Presión de llenado =; perfil seco y caliente; gasto ↑↑ y ≤ 0,99 (D5) | 0,43 **✗**; 0,97 | 0,16 **✗ por 0,01**; 0,95: lo afina la IC7b |
| 54 (nuevo, X11) | El entrenamiento no compensa la sal | Caso 11 + entrenado | Sodio ↑↑; presión de llenado ↑↑ (si el sodio siguiera en el tope, el caso lo declara) | 0,46 **✗**; 0,66 | 0,76; 0,74 ✓ |
| 55 (nuevo, X18) | Estenosis aórtica: no se hace la sesión | Caso 7 + sesión moderada · Durante | **Aviso 1** (estenosis aórtica grave con congestión). Nota del caso: la respuesta que dibuja el simulador no es fiable aquí | Gasto 0,67; PAS +0,49 | Aviso: falta programarlo |

**Las parejas que mejor enseñan:** 41 frente a 42 y 43 (la reserva: el sano, la FE reducida y la conservada con la misma sesión); 44 frente a 41 (la FE conservada que solo se ve con el esfuerzo); 48 frente a 49 (el entrenamiento mejora a los dos, al primero también algo por el corazón y al segundo por el músculo); 42 frente a 50 (la misma sesión cuesta menos al entrenado); 42 frente a 45 (cuándo sí y cuándo no); 43 frente a 49 (la sesión congestiona al ventrículo rígido y el entrenamiento no lo descongestiona: mejora por el músculo); 45 frente a 46 (dos descompensados: en uno saltan los dos avisos; en el otro la presión responde y aun así no se entrena).

**El perfil durante la sesión (X23).** Los casos 5 y 6 son «fríos» en reposo (límite O1) y pasan a «calientes» en la sesión, porque el gasto sube. La ficha del perfil y «Qué mirar» del caso 43 lo dicen: durante el esfuerzo el gasto sube en casi todos; lo que se compara es **cuánto**, con el caso 41.

## Avisos

De acuerdo con dos avisos y con código propio (P7), con otros criterios (X17–X20).

| Aviso | Cuándo sale | Texto (borrador para la IC7c) | Fuentes |
| --- | --- | --- | --- |
| **1a. Sesión no indicada: descompensado** | Con la sesión «Durante» o «Al terminar», si en reposo el sodio o el agua están en el tope del tema (`fueraDeRango.umbral`, 0,95), **lo declare el caso o no**. No mira el perfil: los casos 5, 6 y 9 son «húmedos y fríos» en reposo por el límite O1 y no están descompensados | «Este paciente está descompensado: retiene sodio y agua sin llegar a un equilibrio. No es momento de una sesión de entrenamiento. Primero hay que tratar la congestión; el entrenamiento es para el paciente estable.» | 19351941 |
| **1b. …con la rueda de entrenamiento** | Con el entrenamiento por encima de 0 y el mismo tope en reposo (el simulador «rehabilita» al caso 3: capacidad −0,64 → −0,33) | «El entrenamiento es para el paciente estable. Lo que dibuja aquí el simulador no vale para un paciente descompensado.» | 19351941 |
| **1c. …estenosis aórtica** [MODELO] | Con la sesión, si la estenosis aórtica está en 0,5 o más y la presión de llenado de reposo en «↑» o más | «Estenosis aórtica grave con síntomas: el esfuerzo está contraindicado hasta que se trate la válvula. El simulador no dibuja bien esta sesión.» | 24524744 |
| **2. La presión no sube con el esfuerzo** | «Durante», con tres condiciones: (1) la rueda de la sesión en «moderada» o más (≥ 0,35); (2) la PAS sube menos de 0,1 respecto al reposo, o baja; (3) el gasto de la sesión no llega a «↑» (< 0,15) | «La presión sistólica casi no sube y el gasto tampoco: el corazón no responde al esfuerzo. Es un signo de alarma. Si la sistólica baja por debajo de la de reposo, hay que parar la sesión y avisar.» | 20379044, 29470280, 3191592, 24778550 |

Como el aviso de hiponatremia del ejercicio de la natremia, van en `avisos` del tema con sus umbrales, su test (`Expectativa`) y sus frases cotejadas (`frasesDeCasosYAvisos`), y la interfaz los pone junto al perfil (`VistaCentral.ponerAviso`). **Piden código de motor**: una función por aviso que mire el resultado de la sesión y su `base`.

**Por qué las tres condiciones del aviso 2.** Con «sube menos de 0,1» a secas saltaba en cualquier paciente con una sesión suave (rueda 0,1: el sano sube 0,12 y el caso 4, 0,05) y quedaba al borde en el paciente entrenado y con betabloqueante. La tercera condición separa «la bomba no responde» (caso 3: gasto −0,26) de «al entrenado le cuesta poco».

**El aviso 2 es la pieza más frágil de la fase** y depende del betabloqueante definitivo de la IC6b. Test en matriz (IC7b): no salta en ningún paciente estable (sano y casos 4, 6, 7, 8 y 15) × sedentario y entrenado × sin y con betabloqueante a dosis plena × rueda 0,35, 0,5, 0,65 y 1; salta en el caso 3 sin entrenar con la rueda en 0,35, 0,5 y 0,65. En el prototipo, con el 89 en 0,26 la matriz casi cabe (dos celdas al borde con la rueda en 0,35) y con 0,6 no. Tres reglas:

1. **Restricción de calibración:** caso 4 con betabloqueante a dosis plena y sesión moderada: gasto «↑» o más y la PAS sube 0,15 o más. Ata el máximo de la 388.
2. Si la matriz falla solo con la rueda en 0,35, la condición (1) sube a 0,5.
3. Si aun así falla, **el aviso 2 se queda en texto** («Qué mirar» del caso 45) y se dice en `calibracion.md`. Mejor sin aviso que con uno que salte en el paciente bien tratado.

**Lo que no entra en los avisos.** La fibrilación rápida sin controlar (casos 8 y 9: frecuencia de reposo 0,78–0,80) también es motivo para no hacer la sesión, pero la revisión no encontró una frase de PubMed que lo diga literalmente: va en «Qué mirar» si en la IC7c aparece la frase; si no, a «Límites». **Sin aviso de disnea**: la presión de llenado que sube con el esfuerzo es la lección, no una alarma; «Qué mirar» la señala con el Borg.

## En la consulta de fisioterapia

Recuadro de la ficha de la sesión y del entrenamiento (como «Valores orientativos», pero sin pasar por el modelo). **Solo cifras con frase cotejada**; los textos son propios y los revisa Fable 5.2 en la IC7c. Corregido con X25.

- **Cuánto mejora la capacidad.** Tras un programa de entrenamiento, el VO₂ pico sube unos **3 mL/kg/min en la FE reducida** y **2,3 en la conservada**, y la marcha de 6 minutos, unos **37 y 35 m** (35674912). En la conservada, un **17 %** respecto al inicio (27748473). En un estudio pequeño, tras 6 meses de rehabilitación en la FE reducida, **+3,0 mL/kg/min** (31365304).
- **La ecografía no dice cuánto puede hacer.** La función del ventrículo en reposo no predice la tolerancia al esfuerzo (7457405): la capacidad se mide (prueba de esfuerzo, marcha de 6 minutos).
- **El corazón cambia poco.** La fracción de eyección sube unos **2,6 puntos** de media con el entrenamiento aeróbico en la FE reducida (por ejemplo, de 30 a 32,6 %) (17572248); en la conservada mejora la función diastólica, no la FEVI ni el NT-proBNP (35674912).
- **Lo que gana el paciente.** Menos ingresos por cualquier causa el primer año: hay que tratar a **14** pacientes para evitar uno (30695817). En ese primer año la mortalidad no cambia (30695817). En HF-ACTION el resultado principal no fue significativo; al ajustar por los factores de pronóstico, una reducción modesta de muerte o ingreso (19351941).
- **La adherencia cae.** En HF-ACTION, de **95 minutos a la semana** (meses 4–6) a **74** (meses 10–12) (19351941): la sesión supervisada es el principio, no el programa.
- **Seguridad.** En los ensayos de la FE conservada (174 pacientes que entrenaron, **3222 horas** de entrenamiento) no hubo ninguna muerte atribuible al ejercicio (27748473).
- **Cuándo no.** El candidato es el paciente estable (19351941): no el descompensado (aviso 1). En la estenosis aórtica grave con síntomas, la prueba de esfuerzo está contraindicada (24524744).
- **Con betabloqueante, frecuencia y Borg juntos.** La frecuencia es más baja en reposo y en el esfuerzo: una frecuencia objetivo calculada con una fórmula queda demasiado alta. Y el Borg solo no basta: hay pacientes con caída de la sistólica o cambios del ST con un Borg bajo (24778550).
- **La presión durante la sesión.** La respuesta de la sistólica al esfuerzo tiene valor pronóstico, con o sin betabloqueante (20379044). Que baje por debajo de la de reposo es un signo de riesgo (3191592): se para.
- **La frecuencia en la FE conservada.** La incompetencia cronotrópica es frecuente y se asocia con peor capacidad (32164435); en pacientes con ella, retirar el betabloqueante subió el VO₂ pico **2,1 mL/kg/min** (34794685). Es una decisión del médico, no de la sesión.

## Errores frecuentes nuevos (IC-E19…E25)

| N.º | Error | Lo que enseña el modelo | Fuente |
| --- | --- | --- | --- |
| IC-E11 (de la IC1) | «La disnea de esfuerzo es falta de forma» | La presión de llenado sube con el esfuerzo, más en la FE conservada (casos 43 y 44). Se queda la IC-E11; la IC-E19 de la v0.1 la repetía y desaparece | 36917048, 2007704, 21478380 |
| IC-E19 | «Con la FEVI baja, la capacidad es baja» | No se correlacionan: la capacidad depende también del músculo. Caso 48: la capacidad mejora con la contractilidad igual | 7457405, 8938579 |
| IC-E20 | «Si el corazón no mejora, el entrenamiento no sirve» | La capacidad sube por el músculo aunque la FEVI apenas cambie (caso 49) | 35353269, 35674912 |
| IC-E21 | «Con betabloqueante, la frecuencia sirve para dosificar como en cualquiera» | Es más baja en reposo y en el esfuerzo (caso 52): la frecuencia objetivo no sale de una fórmula; frecuencia y Borg juntos | 24778550, 1975152 |
| IC-E22 | «Lo importante es que no suba demasiado la presión» | En la insuficiencia, la alarma es que **no suba** (caso 45); y si baja, se para | 20379044, 29470280, 3191592 |
| IC-E23 | «El paciente con insuficiencia no debe hacer esfuerzo» | El estable entrena con beneficio; el descompensado y la estenosis aórtica grave con síntomas, no (casos 45, 46, 48 y 55) | 19351941, 27748473, 30695817, 24524744 |
| IC-E24 | «La rehabilitación descongestiona» | Mejora la capacidad; la congestión se trata con fármacos y con la sal (casos 48, 49 y 54) | 35674912, 19351941 |
| IC-E25 | «Al acabar, se para y ya está» | Al terminar la presión baja (caso 47): vuelta a la calma | 22872658 |

## Interfaz (IC7c)

- **Pestaña «Ejercicio»** con los mandos de la hipertensión: `mandos.sesion: ['sesionAerobica']` y `mandos.entrenamiento: ['entrenoAerobico']` en `tema.ts` (hoy vacíos), con el selector «Antes · Durante · Al terminar». Ya funciona en la hipertensión: no pide diseño nuevo. La sesión no tiene escala y saca de «Horas» (X3).
- **El perfil se mueve con la sesión.** El indicador «perfil» de la IC4 enseña ya el punto del caso 42 (húmedo y caliente) y del 45 (húmedo y frío). Es la vista que mejor cuenta la sesión: en «Durante» el punto sube (congestión) y se desplaza (gasto). Con el texto de los casos 5 y 6 (X23).
- **El músculo y la capacidad (P8, X23):** un medidor de la capacidad y una fila del músculo en el grupo «bomba», sin diseño nuevo. El dibujo del músculo con su ergorreflejo (modo diseño de claude.ai) queda como ampliación.
- **Fichas** de las dos ruedas con texto del tema, de los dos nodos nuevos y de las relaciones 370–388, «Qué mirar» de los casos 41–55, los avisos y «En la consulta de fisioterapia». La ficha de la capacidad dice que no se adivina con la ecografía; la del entrenamiento, que solo se ve en estado estable; la de la sesión, el límite del betabloqueante. Los textos los revisa **Fable 5.2 en una sesión aparte**.

## Preguntas de la v0.1 (P1–P10) y cómo quedan

| # | Pregunta | v0.1 | Decidido (v0.2) |
| --- | --- | --- | --- |
| P1 | Cómo encaja la sesión | A: la sesión de la fase 5 | **A** (X1) |
| P2 | El cambio de motor de D1 | Aprobar | **Aprobado, precisado** (X2): «alguna y todas», en los dos sitios |
| P3 | De dónde sale el músculo de la insuficiencia (F7) | A: simpático y edad | **A más la 387**, el desuso (X13) |
| P4 | Incompetencia cronotrópica en la FE conservada | No ahora | **No ahora** (X21); la 389 queda libre |
| P5 | La sesión y el entrenamiento de fuerza | No en la IC7 | **No en la IC7** (X22) |
| P6 | La 109 saca del tope el caso 11 (F5) | Revisar en la IC7b | **Decidido** (X11): la 109 neutra |
| P7 | Los dos avisos | Aprobar | **Aprobados, con otros criterios** (X17–X20) |
| P8 | Dónde se ven el músculo y la capacidad | Medidor y fila | **Medidor y fila** (X23) |
| P9 | Los casos como batería de tests | Aprobar tras la revisión | **Aprobados** (X24): 41–55 |
| P10 | La capacidad como rasgo de reposo | Aprobar | **Aprobado** (X15), con X14 |

## Decisiones de Edu

**Aprobadas el 27 nov 2026 con la opción principal en todas** (Edu pidió completar el tema siguiendo las recomendaciones de la revisión). El detalle, los números y las alternativas están en `docs/insuficiencia-cardiaca/revision-ic7-fable.md`, apartado 9. **Tres cosas conviene que Edu las mire aunque estén aplicadas:** la 387 (X13), el aviso con la estenosis aórtica (X18) y la 109 neutra (X11).

| # | Decisión aplicada |
| --- | --- |
| X1 | **P1:** opción A, la sesión de la fase 5 y el entrenamiento como rueda de estado estable |
| X2 | **D1, P2** [MOTOR]: «solo en Horas» desde el dato (alguna relación de suma y todas con `hasta: 'horas'`), en `sinEjercicio` y en `encimaDeHoras`, encima del J3 de la IC6 |
| X3 | La sesión no tiene escala y saca de «Horas»; el entrenamiento solo se ve en estado estable |
| X4 | Sin la 96; 373 de partida 0,25 |
| X5 | **375** [MODELO]: sesión ⊗ 318 (el ventrículo rígido se vuelve más rígido con el esfuerzo) |
| X6 | **376** [MODELO]: sesión ⊘ 341, y el caso 53 (el sano a tope no sale húmedo) |
| X7 | 370–372, 374, 377 y 378, como en la v0.1; 371 y 372, a «Respaldo débil» |
| X8 | **388** [MODELO]: betabloqueante ⊘ 370, con su restricción de calibración |
| X9 | **D2:** «la frecuencia es más baja en reposo y en el esfuerzo»; caso 52 reescrito |
| X10 | Barorreflejo: sin la 99 ni la 106; 377 |
| X11 | **P6** [MODELO]: la 109 neutra (peso del tema); caso 48 con celdas nuevas; caso 54 |
| X12 | La frase de 26001845 para la 108 y la 109 en este tema |
| X13 | **P3** [MODELO]: 387, capacidad → músculo (el desuso), con respaldo débil |
| X14 | **383** [MODELO]: la capacidad no es la FEVI (criterio de calibración, IC-E19 y texto de la ficha) |
| X15 | **P10:** la capacidad, rasgo de reposo |
| X16 | 385 como en la v0.1; 386 con máximo 0,2 y contada con los pilares |
| X17 | Aviso 1: el tope, no el perfil; también con la rueda de entrenamiento |
| X18 | Aviso 1 con la estenosis aórtica [MODELO]; caso 55. La fibrilación rápida, fuera hasta tener frase |
| X19 | Aviso 2: tres condiciones, test en matriz y tres reglas (puede quedarse en texto) |
| X20 | Textos de los avisos: los de la tabla; los repasa Fable en la IC7c |
| X21 | **P4:** incompetencia cronotrópica, no ahora |
| X22 | **P5:** fuerza, no en la IC7 |
| X23 | **P8:** medidor y fila, sin diseño; texto del perfil en la sesión |
| X24 | **P9:** casos 41–55 como batería, con las celdas de esta tabla |
| X25 | «En la consulta»: seis correcciones y tres líneas nuevas |
| X26 | Errores frecuentes IC-E19–E25 |
| X27 | Ocho artículos nuevos; arreglar `<body>` en `scripts/cotejar.ts` |
| X28 | Límites y riesgos de la revisión, aquí y en las fichas |

## Límites conocidos (previstos)

- **Sin ventilación ni gases.** El modelo no tiene la ventilación, el VE/VCO₂ ni la saturación: la disnea se lee en la presión de llenado y en el simpático, y el ergorreflejo solo sube el simpático.
- **La capacidad es una flecha, no mL/kg/min.** Las cifras de la consulta son de los artículos, no del modelo. No cambia en la sesión ni con los fármacos (salvo por la contractilidad y el remodelado).
- **Sin titulación ni progresión.** La rueda de entrenamiento es «sedentario → entrenado», sin semanas, ni intensidad del programa, ni intervalos (HIIT), ni desentrenamiento. **Solo se ve en estado estable.**
- **Sin isquemia de esfuerzo, arritmias ni angina.** Son motivos para parar que el modelo no ve; la ficha del aviso 2 los nombra sin simularlos. **Tampoco la fibrilación rápida sin controlar** (sin frase para el aviso).
- **La sesión no cambia el sodio ni el agua**: una descompensación por esfuerzo, o la retención de los días siguientes, no se ven.
- **La estenosis aórtica responde a la sesión como un corazón sano** (la 343): lo cubre el aviso 1c, no el dibujo.
- **El betabloqueante baja toda la curva de la frecuencia y no recorta la subida;** PRESERVE-HR no se puede enseñar (la capacidad es de reposo y no ve la reserva cronotrópica).
- **La sistólica no llega a bajar por debajo de la de reposo** en ningún caso: el simulador enseña «no sube», no «cae».
- **Los casos 5 y 6, «fríos» en reposo (O1), salen «calientes» en la sesión.**
- **Las neurohormonas del paciente compensado están casi en reposo** (C29): el entrenamiento les quita poco exceso que quitar; el beneficio del caso 48 sale del músculo y, algo, del remodelado.

## Riesgos de la calibración (IC7b)

1. **El aviso 2** con el betabloqueante y los pilares definitivos: la matriz y sus tres reglas.
2. **El sano a tope** (caso 53): la 373, la 376 y el umbral de la 319 tiran de él.
3. **El caso 44** cuelga de la 375 sobre una rigidez de 0,16: si no llega al margen 0,1 sin llevar el caso 6 al tope, el margen baja a 0,05 y se dice.
4. **El bucle del músculo** (382 y 387): banda de amortiguación 0,1–0,3 y producto ≤ 0,4.
5. **La 388 con la 359 de la IC6** (bloqueo de la 301 desde estado estable): la contractilidad de reposo con betabloqueante cambia respecto al prototipo.
6. **Los cuatro cambios de motor** (J2, J3 y J9 de la IC6, y D1) tocan `compilar`, `sumaEntradas` y `encimaDeHoras`: el de D1, el último.
7. **Las dos instantáneas y los casos 1–40** no cambian: es el primer test, antes de calibrar.

## Plan de la IC7

| Paso | Qué | Modelo y sesión |
| --- | --- | --- |
| IC7a | Borrador (v0.1) | Opus 5.5 (hecho) |
| IC7a' | Revisión fisiológica y de fuentes (`revision-ic7-fable.md`, X1–X28) | Fable 5.2, sesión aparte (hecho) |
| IC7a'' | Decisiones de Edu: opciones principales; esta v0.2 | Hecho el 27 nov 2026 |
| IC7b | Después de la IC6b: el cambio de motor de D1 (X2) y las funciones de los avisos; `src/fisiologia/ejercicio-corazon.ts` (370–388 con frases en la bibliografía), los dos nodos nuevos, importación en el tema (94, 95, 97, 98, 104, 105, 108 y la 109 con peso del tema); casos 41–55 como tests, el test en matriz del aviso 2, calibración con su tabla (relación, antes, después, motivo), cotejo de frases (con `<body[^>]*>` en `scripts/cotejar.ts`). Las instantáneas de la hipertensión y la natremia sin regenerar; `npm run fuentes` de los otros dos temas sin cambios | **Opus 5.5** (calibración: sesión nueva) |
| IC7b' | Revisión de la calibración: el aviso 2 en matriz, el sano a tope, el caso 44 y la 109 | Fable 5.2, sesión aparte |
| IC7c | Pestaña «Ejercicio», medidor de la capacidad y fila del músculo, fichas, «Qué mirar» de los casos 41–55, avisos, «En la consulta de fisioterapia», capturas y `docs/insuficiencia-cardiaca/revision-fichas.md` regenerado | Opus 5.5; los textos los revisa Fable 5.2 en sesión aparte. Los retoques pequeños de interfaz pueden ir con Sonnet 5.5 |
