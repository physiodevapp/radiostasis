# Glucemia, diabetes y ejercicio — Revisión de Fable 5.2 de la propuesta de la fase G7 (ejercicio)

28 nov 2026 · revisión fisiológica, docente y de fuentes de `docs/glucemia/propuesta-g7.md` (v0.1, borrador de Opus 5.5, repetido sobre la G6c real, `46cc8f0`). No se ha tocado código, datos ni tests. **Lo marcado [MODELO] cambia contenido docente y lo marcado [MOTOR] cambia el motor: los dos necesitan el visto bueno de Edu.** [TEXTO] es redacción.

> **Pendiente de aprobación de Edu.** Hasta entonces manda la propuesta v0.1 donde esta revisión no la corrige. Cuatro cosas conviene que Edu las mire aunque acepte todo lo demás, porque son contenido nuevo o un cambio de criterio mío: **X1** (rectifico J26: la sesión no va en «Horas»), **X13** (el aviso de «no empezar» por cetonas ya no pide la glucosa alta), **X14** (una nota nueva de precaución antes de empezar) y **X17–X19** (tres casos cambian de ruedas porque, como estaban, enseñaban otra cosa).

## Resumen

- **La estructura aguanta y la decisión principal es correcta.** La sesión de la fase 5 («Antes · Durante · Al terminar») con el cambio de motor M1 es mejor que la rueda de «Horas» que recomendé en J26: **rectifico** (X1). Lo que me hizo recomendar «Horas» (el bolo a bordo y los 15 g de antes) M1 lo resuelve con menos motor, y «Horas» pierde el «al terminar» y pone al sano en cetosis.
- **El prototipo se reproduce** a la centésima (casos 45–60 sobre `46cc8f0`), los 44 casos de la rama dan diferencia 0 y las 58 frases del borrador están literalmente en el resumen de PubMed (las he vuelto a cotejar: 58 de 58).
- **Diez cosas no salen como están escritas** (comprobado con el motor):
  1. **Las comparaciones «frente a las mismas horas sin sesión» mezclan dos cosas.** «Horas» crónica y la sesión no son el mismo marco (en la sesión las cetonas y el glucógeno están quietos): sin sesión, la misma comida con el mismo bolo da +0,17 en «Horas» y +0,10 en el marco de la sesión. El caso 50a no «baja 0,19»: la sesión baja **0,12**. El 55 baja 0,10 (margen 0) y el 55b, 0,04 (X4).
  2. **La pareja 50a/50b enseña lo contrario de G-E33.** Con el bolo entero y la sesión la glucosa queda perfecta (−0,02); con medio bolo, alta (+0,27). El alumno concluye que no hay que bajar el bolo. Con una comida ligera (0,5) sí sale la lección (X17).
  3. **El caso 49 ya está en «hipoglucemia importante» sin sesión** (−0,32 en el marco de la sesión): la caída que se ve desde «Antes» (+0,06 → −0,48) es en dos tercios del bolo, no del ejercicio (X3, X18).
  4. **«Antes» no enseña lo que hay justo antes de empezar** cuando hay comida, bolo o glucosa: el caso 55 se lee «andar después de comer sube la glucosa» (+0,35 → +0,59) (X3).
  5. **El caso 53 pide que la insulina «baje menos» con la sulfonilurea; el estudio en personas dice que baja igual y se queda más alta** (10526729) (X19).
  6. **La regla de D5 no cabe y la causa no es solo la 461.** Sin insulina ni sulfonilurea, 85 de 1152 sesiones bajan de −0,15 «durante» y 184 «al terminar» (128 con la 473 en 0,5); el sano con metformina y una sesión vigorosa, −0,17 al terminar. Lo de «al terminar» es de la 473 (X9, X20).
  7. **D6 dice que el mapa no puede llamar cetoacidosis a la acidosis del lactato; sí puede**, en la franja de cetonas 0,35–0,40, y el caso 52 está justo en 0,35 (X8, X22).
  8. **El sano en una sesión vigorosa baja el bicarbonato tanto como una cetoacidosis** (−0,39 frente a −0,41 del caso 52b) (X8).
  9. **Con comida y bolo, más intensidad no baja más la glucosa** (−0,02, −0,01, +0,01 con la sesión en 0,5, 0,8 y 1): la captación satura y la adrenalina empuja al hígado. Es lo contrario de la frase de 37014379 que el caso cita (X5).
  10. **El caso 56 (ayuno) y el 53b (sulfonilurea y ayuno) viven en márgenes de 0,02 y 0,00** y el 56, además, con cetonas +0,23, que con la mejor fuente que he encontrado es motivo para no empezar (X13, X21).
- **Fuentes: hay más de lo que el borrador creía.** Tres guías tienen el **texto completo en PubMed Central y se cotejan** con el script del proyecto: la de especialistas del ejercicio (31161377), la declaración conjunta ACSM/ADA de la tipo 2 (21115758) y el consenso ISPAD 2022 (36537529). Con ellas tienen frase literal los umbrales que el borrador dejaba como supuestos: cetonas ≥ 1,5 mmol/L, empezar entre 7 y 10 mmol/L, hidratos por debajo de 100 mg/dL, no empezar hasta 5,0 mmol/L tras una hipoglucemia, y que el betabloqueante tapa las palpitaciones. **48 frases nuevas de 20 artículos (18 que el borrador no tenía), todas cotejadas** (27 en el resumen, 21 en el texto completo; apartado 6).
- **La 471 tiene respaldo en personas** (6768605, 3883072, 6938114): los perros pasan a segundo plano (X6).
- **Propongo 30 decisiones** (X1–X30), al final, con mi respuesta a P1–P11 y los supuestos que quedan.

## Cómo lo he comprobado

Con el prototipo del borrador (`/tmp/claude-0/g7/proto2.mts`, motor real sobre una copia de `46cc8f0`) y un constructor propio de variantes fuera del repositorio (pesos de la 470–474, relaciones de prueba, M1 emulado igual que el borrador). Los números entre paréntesis son valores del modelo (−1 a +1); **no son una calibración**.

- **Reproducción:** casos 45–60 del borrador, a la centésima.
- **Invariancia:** los 44 casos de la rama, tres escalas, con las ruedas de ejercicio en 0: diferencia máxima 0 (sin emular M1, que quita la 404 y la 431 también fuera de la sesión).
- **Convergencia** con los pesos que recomiendo como punto de partida (471 en 3, 472 en 0,8, 473 en 0,65): 10 pacientes × 6 tratamientos × 5 «encima» (nada, comida, bolo, glucosa, comida ligera con bolo) × sesión 0, 0,2, 0,5, 0,8 y 1 × «Durante» y «Al terminar» × amortiguación 0,1, 0,15 y 0,2 = **9000 sesiones, todas convergen**.
- **Variantes probadas y descartadas:** insulina ⊗ 473 (no converge), insulina rápida ⊗ 470 y 473 (no arregla el caso 50), la 471 en 4 y en 5.
- **Frases:** E-utilities de NCBI con `/tmp/claude-0/g1s/cotejar-g1.mts` (la normalización y `cuerpoPmc` de `scripts/cotejo.ts`). R = resumen; TC = texto completo de PubMed Central.

## 1. Cómo encaja la sesión

### 1.1 P1: la opción A. Rectifico J26 [MOTOR] (X1)

En J26 recomendé la sesión como rueda de «Horas» por un solo motivo: la insulina rápida y la glucosa oral son «solo en Horas» y, sin ellas, el bolo a bordo y los 15 g de antes no se podían combinar con la sesión. El borrador lo resuelve de otra manera (M1) y, puestas las dos una al lado de la otra, la suya es mejor:

| | A (sesión de la fase 5 con M1) | B (rueda de «Horas») |
| --- | --- | --- |
| Lo que el fisioterapeuta necesita ver | Antes, durante y al terminar, que son sus tres momentos de decisión | Un solo final de horas |
| El sano | Glucosa 0,00 → 0,00 → −0,06; cetonas quietas | Cetosis +0,22 con una hora de paseo (las cetonas del modelo no tienen inercia) |
| La tipo 1 con basal | **−0,18** durante | −0,01 y cetosis +0,21 con los mismos pesos; el sano no converge |
| El bolo, la comida y la glucosa | Con M1 | Sin cambio de motor |
| Coherencia con los otros temas | La misma interfaz que la hipertensión y la insuficiencia cardíaca | La de la prueba de la natremia, que es otra cosa (una carrera de horas) |

Lo que B hace mejor (las cetonas se mueven, la enfermedad aguda va encima) no compensa: las cetonas que se mueven son justo las que estropean al sano, y el aviso de «no empezar» se decide con las de reposo en cualquier caso (C42).

- **Principal:** A con M1, con las precisiones de 1.2 y 1.3.
- **Alternativa:** B, con una relación que frene la cetogénesis del esfuerzo en el sano (sin fuente) y renunciando a «al terminar». No la recomiendo.

### 1.2 M1: tres precisiones [MOTOR] (X2)

`Modelo.sesion.encima` es pequeño y está bien pensado. Tres cosas:

1. **La regla 3 es demasiado ancha.** «En la sesión no actúan las relaciones con `hasta: 'minutos'`» vale hoy porque en la biblioteca solo hay dos (404 y 431), pero es una regla sobre todas las relaciones de todos los temas futuros. Mejor: **en la sesión no actúan las relaciones con `hasta: 'minutos'` cuyo origen está en `sesion.encima`**. Dice lo mismo hoy y no puede tocar otra cosa mañana.
2. **«Sin la sesión» tiene que existir como estado.** `simularSesion` con las ruedas de la sesión en 0 da el reposo con lo de encima y sin ejercicio. Lo he comprobado: «Durante» y «Al terminar» con la sesión en 0 son idénticos entre sí en los siete montajes probados. Ese estado es la referencia de X3 y X4; conviene que el motor lo dé con nombre (por ejemplo `Resultado.sinSesion`, junto a `base`) para que la interfaz, los avisos y los tests usen el mismo.
3. **Tests que añado a los del borrador:** (a) con `encima` vacío o sin declarar, `simularSesion` da lo de hoy bit a bit en los cuatro temas (las instantáneas ya lo vigilan en tres); (b) con la sesión en 0, «Durante» = «Al terminar»; (c) con la sesión en 0 y nada encima, el resultado es el reposo; (d) la 404 y la 431 siguen actuando en «Minutos» (la emulación del borrador las quitaba: es el fallo fácil de cometer).

### 1.3 «Antes» tiene que ser «justo antes de empezar» [MODELO] (X3)

El borrador deja «Antes» como el reposo sin la comida, el bolo ni la glucosa, y lo avisa con una nota. Con eso, el selector enseña esto:

| Montaje | «Antes» del borrador | Sin la sesión (reposo + lo de encima) | Durante | Lo que el alumno lee en el selector |
| --- | --- | --- | --- | --- |
| Tipo 2 que anda después de comer (55) | +0,35 | **+0,69** | +0,59 | «Andar después de comer sube la glucosa» |
| Tipo 1 con el bolo a bordo (49) | +0,06 | **−0,32** | −0,48 | «La sesión la baja 0,54» (son 0,16) |
| 15 g antes (51) | +0,06 | **+0,30** | +0,07 | «Los hidratos no hacen nada» |
| Comida y bolo entero (50a) | +0,06 | **+0,10** | −0,02 | Bien por casualidad |

- **Principal:** en un tema con `sesion.encima`, cuando alguna de esas ruedas está girada, **«Antes» enseña el estado «sin la sesión»** (reposo con lo de encima). Es lo que el fisioterapeuta mide al recibir al paciente: la glucosa de ahora, con la comida y la insulina que ya lleva. La nota de «Antes» pasa a decir qué hay encima («una hora después de comer, con su bolo»). El reposo sin nada sigue siendo la `base` (lo necesitan las cetonas del aviso, que son las mismas). Con nada encima, «Antes» es lo de siempre. El aviso de glucosa baja (X12) mira este «Antes».
- **Alternativa:** «Antes» como en el borrador y el valor «sin la sesión» escrito en «Qué mirar» de cada caso. Más barato, pero el selector sigue contando otra historia.

Una consecuencia menor: ese «Antes» no coincide con «Horas» crónica (comida con bolo: +0,10 frente a +0,17; bolo solo: −0,32 frente a −0,29), porque en la sesión las cetonas y el glucógeno no se mueven. Es un límite pequeño y hay que decirlo una vez (ficha de la sesión), no esconderlo.

### 1.4 P7: comparar dentro del mismo marco [MODELO] (X4)

Por lo mismo, las comparaciones de los casos 49–51 y 55 tienen que ser **«frente a lo mismo sin la sesión», en el marco de la sesión**, no frente a «Horas» crónica. Así miden solo el ejercicio, y `comparar.ts` no tiene que mezclar una sesión con una escala. Con esa referencia:

| Caso | Borrador (frente a «Horas») | En el marco de la sesión | Celda |
| --- | --- | --- | --- |
| 49 (bolo 0,2) | −0,29 → −0,48 (0,19) | −0,32 → −0,48 (**0,16**) | 0,15: margen 0,01 (X18 lo cambia) |
| 50a (comida y bolo 0,6) | +0,17 → −0,02 (0,19) | +0,10 → −0,02 (**0,12**) | 0,15: **no cabe** (X17 lo cambia) |
| 51 (glucosa 0,5) | — | +0,30 → +0,07 (0,23) | Añadir: «baja al menos 0,15 desde antes» y «más alta que el 48 durante (0,2)» ✓ |
| 55 (tipo 2, comida) | +0,70 → +0,59 (0,11) | +0,69 → +0,59 (**0,10**) | 0,1: margen 0 → pedir **0,05** o la sesión en 0,65 (+0,57: baja 0,12) |
| 55b (sano, comida) | +0,24 → +0,16 | +0,20 → +0,16 (**0,04**) | «No más alta» (el sano ya lo recoge solo) |

## 2. Las relaciones

| N.º | Borrador | Revisión |
| --- | --- | --- |
| 94 | Tal cual | De acuerdo. Explicación del tema con 34751700 y 11815492 |
| 470 | Sesión → captación, 1,7, durante | De acuerdo. Un límite nuevo (X5) |
| 471 | Cetonas ⊗ 470 y 473, 3 | Se queda, **con fuentes en personas** y otra explicación (X6, X7) |
| 472 | Sesión → lactato, 1, desde 0,5 | **Bajar a ≈ 0,8** y dos reglas (X8) |
| 473 | Sesión → captación, 0,8, al terminar | **Bajar a ≈ 0,65** y tres reglas (X9) |
| 474 | Entrenamiento → captación, 0,25, estable | De acuerdo (X10) |
| 475–477 | No propuestas | De acuerdo; dos variantes más descartadas (X11) |

### 2.1 La 470 [MODELO] (X5)

Signo, momento y respaldo, correctos; el peso mínimo (1,7 para −0,18 en la tipo 1 con basal) es de calibración. Añado:

- **La captación satura en +1 y con ella la lección de la intensidad.** Sin nada encima la intensidad baja más la glucosa (tipo 1 con basal: −0,06, −0,18, −0,25, −0,27 con la sesión en 0,2, 0,5, 0,8 y 1). **Con comida y bolo, no** (−0,02, −0,01, +0,01): la insulina ya tiene la captación en +0,5 y lo que añade la intensidad es adrenalina, que empuja al hígado. El borrador cita en ese caso 37014379, que dice que tras comer el mayor efecto es el del ejercicio continuo de alta intensidad. **Principal:** test de monotonía solo sin nada encima, y este límite escrito («con comida y bolo, el simulador no distingue la intensidad»). **Alternativa:** ninguna barata; es el techo de la 429 (G22).
- **Fuente que faltaba para la suma con la insulina:** «insulin and exercise act synergistically to enhance glucose disposal in man» (7033285, R). En el modelo la suma es aditiva dentro de una tangente, o sea, menos que aditiva arriba. Va a la ficha como dato y al apartado de límites.

### 2.2 La 471: mejor fuente en personas [MODELO] (X6)

El borrador la marca «respaldo débil» porque el mecanismo (el músculo aclara menos glucosa) solo lo tenía en perros. **En personas hay tres revisiones con la frase en el resumen** (cotejadas):

- 6768605 (Diabete Metab 1980): «On the other hand, in poorly controlled diabetics, physical activity can induce a rise in blood glucose.» y «Increased hepatic glucose output, decreased peripheral utilisation of glucose and increased growth hormone, glucagon, epinephrine and cortisol levels might even lead to development of ketosis.»
- 3883072 (Med Clin North Am 1985): «Exercising during relative insulin deprivation results in an increase in glycemia and ketosis.»
- 6938114 (Wahren, 1980): «In diabetic patients the metabolic response to physical exercise is to a large extent determined by the degree of insulin deficiency at the onset of exercise.» y «In contrast, patients in poor metabolic control with marked hyperglycaemia, elevated FFA levels and hyperketonemia may respond to exercise with a further rise in FFA, ketone levels and blood glucose, reflecting augmented rates of adipose tissue lipolysis and hepatic ketogenesis.»

La tercera respalda además **la decisión de modelo**: que lo que cuenta es el déficit *al empezar* y que la hipercetonemia de reposo lo señala. Con eso:

- **Principal:** la 471 entra como está (cetonas de reposo ⊗ 470 y 473, negativo), con 6768605, 3883072, 6938114, 3526507, 371613 y 1133176; los dos estudios en perros (9356030, 1996330) se quedan como apoyo del mecanismo, sin ser la base. **La explicación cambia:** hoy dice «el músculo que trabaja no aumenta la captación como en el sano». En personas la pierna captó lo mismo que la de los controles, con la glucosa alta («Leg uptake of blood glucose rose 13-18 fold during exercise in both the diabetics and controls», 1133176): lo que falla es que el hígado y la grasa responden al esfuerzo sin insulina que los frene. Texto propuesto: «Con poca insulina al empezar (cetonas altas en reposo), el ejercicio no baja la glucosa: el hígado y la grasa responden al esfuerzo sin freno y el músculo no saca de la sangre más glucosa de la que entra. En el simulador se ve como un músculo que no capta más; en las personas es sobre todo el hígado.» Deja de ser «respaldo débil» en el signo y sigue siéndolo en el **sitio** donde el modelo pone el efecto: eso es un supuesto de modelo para Edu (S-c).
- **Alternativa:** un brazo del hígado (476) en vez del músculo. Probado por el borrador y por mí: la suma no se puede apagar del todo sin cetosis y se come la hipoglucemia de la tipo 1 con basal. No (P4).

**La ventana es estrecha y hay que calibrarla con dos reglas.** Con la 471 en 3 la glucosa solo sube con las cetonas de reposo por encima de ≈ 0,30 (basal ≤ 0,48), y la cetoacidosis empieza en 0,35: 0,05 de ancho. Con 4 se ensancha (sube desde ≈ 0,21), pero la tipo 1 bien tratada en ayunas pasa a *subir* con la sesión (−0,10 → −0,06), que es falso. Rango recomendado: **3 a 3,5**, con estas reglas: (a) caso 52, glucemia durante ≥ la de antes + 0,03; (b) tipo 1 con basal y ayuno, glucemia durante no más alta que antes; (c) con las cetonas en 0, factor 1 (ya está en el borrador).

### 2.3 La 471 y el ayuno: límite, no caso [MODELO] (X7)

Las cetonas del ayuno cierran la contracción igual que las del déficit: el sano en ayunas apenas capta glucosa al moverse (captación −0,12 → +0,02) y la tipo 1 con basal en ayunas baja 0,07 con la sesión cuando sin ayuno baja 0,24. Lo primero es defendible (en el ayuno largo el músculo tira de grasa y de cetonas: «a prolonged exercise […] stimulates the capacity of muscle to extract ketones from blood», 2656155, R). Lo segundo no: nadie ha medido que ayunar proteja de la hipoglucemia del ejercicio con insulina.

- **Principal:** límite escrito («el simulador no distingue las cetonas del ayuno de las de la falta de insulina») y **el caso 56 deja de pedir nada sobre la hondura** (X21). P11: el caso 60, control.
- **Alternativa:** un umbral en el `modula` (cambio de motor) para que las cetonas por debajo de 0,25 no cuenten. No lo recomiendo: mueve la ventana de 2.2 contra la cetoacidosis.
- **Probado y descartado:** el marcador «insulina de reposo» (cambio de motor: un modulador que lee la `base`). No ve el caso 59: la tipo 1 con su basal y una infección tiene la insulina normal (−0,01) y cetosis (+0,30). Las cetonas recogen el déficit *relativo*; la insulina, no.

### 2.4 La 472 y el bicarbonato [MODELO] (X8)

- **El sano en una sesión vigorosa: lactato +0,60, bicarbonato −0,39.** El caso 52b, que es una cetoacidosis, tiene −0,41. En el medidor del bicarbonato las dos cosas se ven iguales. El esfuerzo intenso baja el bicarbonato, pero una sesión aeróbica vigorosa sostenida no es una prueba máxima. Con la 472 en 0,8: lactato +0,54 («↑↑») y bicarbonato −0,27; en 0,7, +0,50 y −0,20 (lactato al filo). **Principal:** 472 ≈ 0,8 con dos reglas: bicarbonato del sano en la sesión vigorosa entre −0,15 y −0,30, y al menos 0,1 por encima del del caso 52b. **Alternativa:** dejarla en 1 y decirlo en la ficha.
- **D6 está mal en un punto.** Dice que el mapa no puede llamar cetoacidosis a esto porque pide `CETONAS_ACIDOSIS`. El mapa pide cetonas ≥ 0,35 **y** bicarbonato ≤ −0,15, venga de donde venga el bicarbonato. Con las cetonas de reposo entre 0,35 y ≈ 0,40 (bicarbonato de reposo todavía por encima de −0,15), el lactato de una sesión vigorosa cruza la raya y el mapa dice «Cetoacidosis» durante la sesión. El caso 52 del borrador (basal 0,45) tiene las cetonas en **0,35 justas**. No es un disparate (cetosis franca más esfuerzo máximo es acidosis de verdad), pero no puede depender de la tercera cifra decimal. **Principal:** el caso 52 lejos del borde (X22) y un test: con las cetonas de reposo por debajo de 0,32, ninguna sesión hace cetoacidosis en el mapa. Lo que pase entre 0,35 y 0,40 se acepta y se dice («acidosis mixta»).
- Con metformina y riñón enfermo, la sesión vigorosa lleva el lactato a +0,77 y el bicarbonato a −0,63 (con la 472 en 1). No hay aviso de acidosis láctica en el tema y no propongo uno; la guía de especialistas lo nombra como hipótesis («Metformin use is postulated to increase the risk of lactic acidosis in those undertaking prolonged high-intensity exercise», 31161377, TC, sin cotejar por mí: no la uso). Queda para «Qué mirar» si la G7c monta ese caso.

### 2.5 La 473 [MODELO] (X9, P10)

Signo y momento, bien; las cinco fuentes dicen lo que la relación dice. El problema es el peso:

| 473 | Sano tras la vigorosa | Sano con metformina tras la vigorosa | Tipo 1 con basal: moderada · intensa · vigorosa | Sesiones sin insulina ni sulfonilurea ≤ −0,15 al terminar (de 576) |
| --- | --- | --- | --- | --- |
| 0,8 (borrador) | −0,12 | **−0,17** | −0,14 · −0,23 · −0,28 | 184 |
| 0,65 | −0,10 | −0,15 | −0,11 · −0,19 · −0,24 | ≈ 155 (146 con 0,6) |
| 0,5 | −0,08 | −0,13 | −0,07 · −0,14 · −0,18 | 128 |

En las personas, tras el esfuerzo intenso la glucosa del sano sube (11815492); que el modelo la baje a −0,12 va en dirección contraria, y con 0,8 arrastra a quien no lleva ningún fármaco que dé hipoglucemia.

- **Principal:** 473 ≈ **0,65** con tres reglas en vez de la pareja del borrador: (a) el sano tras la sesión vigorosa, glucemia ≥ −0,12 (hoy −0,10); (b) la tipo 1 con basal tras la moderada, al menos 0,15 más baja que antes (**sin exigir el aviso**: −0,11); (c) tras la intensa (48c), aviso de hipoglucemia con margen 0,03 (−0,19). La lección «al terminar no se ha acabado» se ve en que no vuelve a su sitio y, con más intensidad, en el aviso; la de horas después la lleva la nota (X16).
- **Alternativa:** 0,8 como el borrador, aceptando el sano en −0,12 y más sesiones «sin fármaco» por debajo de −0,15.
- **Probado y descartado:** hacer la 473 dependiente de la insulina (insulina ⊗ 473, positivo), que es lo que dicen las fuentes («an increase in insulin sensitivity of the muscles previously engaged», 34751700) y protegería al sano. **No converge** (sano tras la vigorosa, −0,39 sin converger con 473 en 1 y el modulador en 2; con 0,8 y 1 falla el sano con enfermedad renal y metformina). Es la misma inestabilidad de F2.
- Que la 471 module también la 473, de acuerdo.

### 2.6 La 474 [MODELO] (X10)

De acuerdo con que sea una suma y no un bloqueo de la 410. Lo que hace en reposo es correcto: el sano entrenado, glucemia −0,05 con insulina −0,08 (menos insulina para la misma glucosa: 34751700); la tipo 2, glucemia +0,35 → +0,27 y HbA1c +0,34 → +0,26. Dos avisos para la calibración: (a) la tipo 1 con su basal y entrenada queda en −0,09 en reposo y −0,26 durante: es la lección del caso 58 y está bien, pero es el paciente que más cerca queda del aviso «antes»; (b) el entrenamiento baja la glucosa de reposo de todos y agrava X20 (la tipo 2 leve con los tres fármacos y entrenada, −0,10 en reposo).

### 2.7 Lo que no se añade (X11)

- **Sesión → hígado (476, P4): no**, de acuerdo con el borrador.
- **Sesión de fuerza (P8): no** en esta fase, de acuerdo.
- **Sesión → glucagón: no**, de acuerdo (9781319).
- **Insulina rápida ⊗ 470 y 473** (probada por mí para el caso 50, con 7033285 como fuente): con comida 1 y bolo 0,6, la glucosa durante pasa de −0,02 a −0,07, −0,10 y −0,11 con el modulador en 1, 2 y 3. La captación ya está en +0,94–0,99: es el techo, no la fuerza. **No.** El caso 50 se arregla con otras ruedas (X17).

## 3. Los avisos

### 3.1 Glucosa baja antes de empezar: dos grados, con frase literal [MODELO] (X12)

El borrador tiene un grado (≤ −0,15: «15 g y volver a medir; no se empieza hasta que se recupere»). La guía de especialistas del ejercicio lo da en dos, y el texto completo está en PubMed Central (31161377, TC, cotejadas):

- «If glucose is between 2.9 and 3.9 mmol/L, exercise should not commence until the hypoglycaemia is treated.» · «If still wishing to exercise, ensure glucose is ≥ 5.0 mmol/L before beginning the exercise and follow up with one serve of slow-acting carbohydrate.» · «However, even after treatment, if starting glucose was 2.9–3.9 mmol/L, exercise should be avoided if alone»
- «Exercise is contraindicated if glucose has been < 2.9 mmol/L or if a hypoglycaemic event that required assistance from another person to treat the event within the previous 24 h.»

| Grado | Cuándo | Texto (borrador para la G7c) |
| --- | --- | --- |
| Glucosa baja | «Antes» (X3) con la glucemia ≤ −0,15 y > −0,3 | «La glucosa ya está baja antes de empezar. Primero 15 g de glucosa y medir a los 15 minutos. No se empieza hasta que pase de 90 mg/dL (5,0 mmol/L), y hoy no entrena solo.» |
| Glucosa muy baja | «Antes» con la glucemia ≤ −0,3 (el corte de «Hipoglucemia importante», J15) | «La glucosa está muy baja. Se trata como una hipoglucemia y hoy no hay sesión.» |

2,9 mmol/L son 52 mg/dL y el corte de J15 es ≈ 54 mg/dL: el mismo sitio. Sin condición de fármaco, como en el borrador (una glucosa baja antes de empezar se trata venga de donde venga), pero con X20 a la vista: sin insulina ni sulfonilurea no debería salir nunca, y un test lo vigila en los casos declarados.

### 3.2 P5: ni 0,4 ni 0,5. Las cetonas mandan [MODELO] (X13)

El borrador duda entre la glucemia ≥ 0,4 y ≥ 0,5 para acompañar a la cetosis, porque la frase que tenía dice «> 15,0 mmol/L […] with ketosis». Hay dos frases literales más, y la segunda cambia la pregunta:

- 2662324 (Sports Med 1989, R): «On the other hand, exercise should be postponed if blood glucose is greater than 2500 mg/L and ketones are present in the urine.» (250 mg/dL).
- **36537529 (ISPAD 2022, TC):** «Ketonemia ≥1.5 mmol/L is an absolute contraindication to initiation and continuation of physical exercise.» y «Exercise in children and adolescents with T1D and T2D is contraindicated in the presence of blood ketones ≥1.5 mmol/L or urine ketones: 2+ or 4.0 mmol/L.»

Es decir: con la glucosa alta, las cetonas hacen que se aplace; **con las cetonas por encima de 1,5 mmol/L no se empieza, sea cual sea la glucosa**. Lo he mirado en 38 pacientes en reposo:

| Paciente (reposo) | Glucemia | Cetonas | 0,5 | 0,4 | Solo cetonas (≥ 0,15, con diabetes) |
| --- | --- | --- | --- | --- | --- |
| Tipo 1, basal 0,5 | +0,36 | +0,26 | — | — | **Sí** |
| Tipo 1, basal 0,45 (52 del borrador) | +0,42 | +0,35 | — | Sí | **Sí** |
| Tipo 1 con basal y estrés 0,5 | +0,35 | +0,25 | — | — | **Sí** |
| Tipo 1 con basal y estrés 0,7 (59) | +0,43 | +0,30 | — | Sí | **Sí** |
| Tipo 1 con basal y ayuno (56) | −0,10 | +0,23 | — | — | **Sí** |
| Tipo 2 con iSGLT2 y ayuno | +0,10 | +0,31 | — | — | **Sí** (ya tiene el aviso de cetosis con iSGLT2) |
| Tipo 2 leve con metformina y ayuno | +0,08 | +0,29 | — | — | **Sí** |
| Tipo 2 y ayuno | +0,27 | +0,19 | — | — | **Sí** |
| Sano en ayunas (60) | −0,02 | +0,25 | — | — | No (sin diabetes) |
| Tipo 1 con basal (48) | +0,06 | +0,04 | — | — | No |

Con 0,5 se queda sin aviso una persona con insulina y 3 mmol/L de cetonas; con 0,4, una con unos 2,4.

- **Principal:** el aviso (b) sale con **las cetonas de reposo ≥ 0,15 (la cetosis del mapa) en una persona con diabetes** (déficit ≥ 0,15, resistencia ≥ 0,15 o algún tratamiento), **con cualquier glucemia**. La glucemia solo elige el texto, con el corte del mapa (0,15), que ya existe:
  - con hiperglucemia: «Glucosa alta con cetonas: falta insulina. El ejercicio puede subir más la glucosa y las cetonas. Hoy no es día de ejercicio: que lo valore su equipo.»
  - sin ella: «Cetonas altas aunque la glucosa no lo esté (ayuno largo, un iSGLT2, poca insulina sin comer). Con cetonas no se entrena: que lo valore su equipo.»
  Sin cifra de glucosa en el aviso; las cifras (250–270 mg/dL; 1,5 mmol/L) van en «En la consulta» con sus frases. **Resuelve el supuesto S2 del borrador.** Sin problemas de margen: ningún caso declarado tiene las cetonas entre 0,11 y 0,19 (los más cercanos: caso 48, +0,04; caso 56, +0,23).
- **Alternativa 1:** cetosis **e** hiperglucemia del mapa (≥ 0,15 las dos): no deja fuera a nadie con falta de insulina, pero sí a la cetosis con glucosa normal.
- **Alternativa 2:** la del borrador (0,4).
- **Lo que es supuesto (S-a):** que 0,15 de cetonas sean ≈ 1,5 mmol/L (las anclas son de la fase G8; hoy solo hay 0,33 ≈ 3 mmol/L) y que una guía pediátrica valga para adultos (el consenso de adultos, 28126459, dice lo mismo pero no tiene texto cotejable).

El aviso sigue mirando el **reposo**, de acuerdo con el borrador (C42). Y no sale con cetoacidosis en reposo: ahí ya está el aviso de la G6, que dice «no es momento de ejercicio» (comprobar en la G7b que no salen los dos a la vez: caso 52b).

### 3.3 Una nota nueva: «con insulina o sulfonilurea, por debajo de lo recomendado» [MODELO] (X14)

Lo más útil que el simulador puede decirle a un fisioterapeuta antes de la sesión no está en el borrador: el paciente central de la fase (la tipo 1 con su basal, +0,06, unos 100 mg/dL) **empieza por debajo de lo que las guías recomiendan**, y por eso hace la hipoglucemia del caso 48. Frases literales (cotejadas):

- «As a general guideline for most people intending to complete any type of exercise for around 1 h, a starting glucose between 7.0 and 10.0 mmol/L is recommended.» · «Glucose between 4.0 and 5.4 mmol/L may herald impending hypoglycaemia during exercise and warrants one to two serves of fast-acting carbohydrate.» (31161377, TC)
- «Insulin users should likely consume up to 15 g of carbohydrate before exercise for an initial BG level of 100 mg/dl or lower, with the actual amount dependent on injected insulin doses, exercise duration and intensity, and results of BG monitoring.» (21115758, TC)
- «guidelines recommend starting exercise with blood glucose (BG) concentration at 7-10 mmol/L» (36767477, R)

- **Principal:** una **nota de precaución** (no es un aviso de «no empezar») en «Antes» y «Durante»: sesión ≥ 0,35, insulina (basal o rápida) o sulfonilurea ≥ 0,15, y la glucemia de «Antes» entre −0,15 y +0,15 (por debajo del corte de hiperglucemia del mapa, ≈ 126 mg/dL). Texto: «Lleva insulina (o sulfonilurea) y empieza por debajo de lo recomendado (126–180 mg/dL): unos 15 g de hidratos antes y medir durante.» Sale en los casos 48, 48c, 49 (−0,09 con la corrección), 50a (−0,07), 53b, 56 (tapada por el aviso de cetonas) y 58, y **no** en el 50b (+0,19), el 51 (con los 15 g, +0,30) ni en el 47, 53 y 54. **Resuelve el supuesto S1 del borrador**, con cifra.
- **Alternativa:** sin nota; la cifra solo en «En la consulta».
- **Supuesto (S-b):** que +0,15 sean ≈ 126 mg/dL (interpolando C15: 0 ≈ 90 y +0,4 ≈ 180, sale ≈ 124). Hasta la G8.

### 3.4 Hipoglucemia en la sesión [TEXTO] (X15)

Condición y umbrales, los de la G6: de acuerdo. El texto del borrador («Hoy no se sigue») es más estricto que la fuente en el primer grado y está bien en el segundo:

- Primer grado (−0,15 a −0,3): «Se para. Si está consciente y puede tragar: 15 g de glucosa, medir a los 15 minutos y repetir si sigue baja; después, algo de comer. Solo se vuelve a empezar, más suave y acompañado, si pasa de 90 mg/dL y se encuentra bien.» (31161377, TC: «Initial hypoglycaemia treatment involves consuming one serve (15 g) of fast-acting carbohydrate and re-checking glucose after 15 min.», y las de 3.1).
- «Importante» (≤ −0,3): el texto de la G6 y «hoy no se sigue».

### 3.5 La hipoglucemia de horas después: nota, con mejores fuentes [MODELO] [TEXTO] (X16, P6)

De acuerdo con la opción principal de P6: **nota y ficha, no modelo**. La opción C pide un segundo cambio de motor para enseñar una cifra que el modelo no sabría situar en el tiempo. Tres mejoras:

- **Fuentes con el dato de cuándo** (cotejadas): «Glucose infusion rates to maintain stable glucose levels were elevated during and shortly after exercise, compared with the rest study, and again from 7-11 h after exercise.» y «The biphasic increase in glucose requirements […] suggests a unique pattern of early and delayed risk for nocturnal hypoglycemia after afternoon exercise.» (17118993, R); «These findings indicate that overnight hypoglycemia after exercise is common in children with T1DM […]» (16227041, R); y para la tipo 2: «Hypoglycaemia during exercise, or for up to 12 h after exercise, is the main risk for individuals with type 2 diabetes taking insulin and/or sulfonylurea medication.» (31161377, TC).
- **Qué hacer** tiene frase: «If the glucose level is < 7 mmol/L before bed, additional carbohydrates should be consumed.» (31161377, TC).
- **Texto:** «La glucosa puede volver a bajar entre 7 y 11 horas después, a menudo de noche, sobre todo tras un esfuerzo más largo o intenso de lo habitual o por la tarde. El simulador no llega a esas horas. Que mida antes de dormir y, si está por debajo de 126 mg/dL, que tome hidratos.»

La condición (insulina o sulfonilurea ≥ 0,15, sesión ≥ 0,35, «Al terminar»), de acuerdo.

## 4. Los casos (45–60)

| N.º | Veredicto | Cambio |
| --- | --- | --- |
| 45 | Bien | — |
| 46 | Bien, con reglas nuevas | Glucemia al terminar ≥ −0,12 (X9); bicarbonato entre −0,15 y −0,30 y por encima del de 52b (X8) |
| 47 | Bien | Sin nota de precaución ni aviso (test) |
| 48 | Bien | «Al terminar»: 0,15 más baja que antes, sin exigir aviso (X9). 48c: aviso también al terminar. La nota de X14 sale en «Antes» |
| 49 | **Cambia de ruedas** | X18 |
| 50 | **Cambia de ruedas** | X17 |
| 51 | Bien | Comparaciones de X4. Con X3, «Antes» enseña +0,30 |
| 52 | **Cambia la dosis** | X22 |
| 53 | **Cambia la celda** y el 53b, de ruedas | X19 |
| 54 | Bien; 54b, límite | X20 |
| 55 | Celda al filo | X4 |
| 56 | **Cambia de lección** | X21 |
| 57 | Bien | — |
| 58 | Bien | Nota de X14 en «Antes» (−0,09) |
| 59 | Bien | Con X13 el aviso sale con margen (cetonas +0,30). «No baja (0,05)»: +0,43 → +0,43 con la 471 en 3; +0,46 en 3,5. Fuente del texto: 36537529 (TC) |
| 60 | Bien, como control | P11 |

### 4.1 Caso 50: una comida ligera con su bolo [MODELO] (X17)

Con comida 1 y bolo 0,6, la pareja del borrador enseña que el bolo entero es lo correcto (resumen, punto 2). El motivo es el techo de la captación (X11). Con una comida más pequeña hay sitio:

| Ruedas (tipo 1 con basal, sesión 0,5) | Sin la sesión | Durante | Al terminar | Aviso |
| --- | --- | --- | --- | --- |
| Comida 0,5 y bolo 0,3 (**50a**: «el bolo de siempre») | −0,07 | **−0,22** | −0,20 | Hipoglucemia (margen 0,07) |
| Comida 0,5 y bolo 0,15 (**50b**: «la mitad») | +0,19 | +0,01 | +0,04 | Ninguno |
| Comida 1 y bolo 0,6 (borrador, 50a) | +0,10 | −0,02 | −0,02 | Ninguno |
| Comida 1 y bolo 0,3 (borrador, 50b) | +0,38 | +0,27 | +0,26 | Ninguno |

- **Principal:** 50a y 50b con **comida 0,5**. Esperado: 50a, «Antes» normal y sin aviso, «Durante» y «Al terminar» con aviso de hipoglucemia; 50b, glucemia «=» durante y al terminar, sin aviso, y al menos 0,2 más alta que el 50a. G-E33 se ve tal cual. **Supuesto (S-f):** comida 0,5 = «una comida ligera o una merienda».
- **Alternativa:** dejar la pareja del borrador y sacar G-E33 de los casos (solo ficha), diciendo que el simulador no llega.

### 4.2 Caso 49: la corrección antes de entrenar [MODELO] (X18)

El bolo de 0,2 sin comida ya es una hipoglucemia sin sesión. El caso real es otro y sale limpio: **tiene la glucosa alta, se pone una corrección y entrena**.

| Ruedas (sesión 0,5) | Reposo | Sin la sesión | Durante | Al terminar |
| --- | --- | --- | --- | --- |
| Tipo 1, basal 0,6, corrección 0,15 (**propuesto**) | +0,22 | −0,09 | **−0,24** | −0,20 |
| Tipo 1, basal 0,7, bolo 0,2 (borrador) | +0,06 | −0,32 | −0,48 | −0,43 |

- **Principal:** caso 49 = tipo 1 con basal 0,6 y corrección 0,15. Esperado: «Antes» normal (la corrección ha hecho su trabajo), «Durante» con aviso de hipoglucemia (margen 0,09), y frente a lo mismo sin sesión, al menos 0,1 más baja. Lección: la insulina de la corrección sigue a bordo. Fuentes: 3526507 y 3883072 («Exercise during insulin excess results in inhibition of hepatic glucose production and accelerated muscle glucose utilization and results in hypoglycemia.»).
- **Alternativa:** el del borrador como caso de «no empezar» (aviso de X12, grado «muy baja»): también es una lección, pero ya la da el caso 19 de la G6.

### 4.3 Caso 53: la sulfonilurea [MODELO] (X19)

- **La celda.** El borrador pide «la insulina baja menos con la sesión (0,1)» frente al caso 47. El único estudio en personas dice otra cosa: «Plasma insulin concentrations were always increased by glibenclamide, and they were lowered identically by exercise with and without glibenclamide.» y «In postabsorptive type 2 diabetic patients, the hypoglycemic action of glibenclamide and exercise is enhanced when the treatments are combined.» (10526729, R). **Principal:** la celda pasa a ser «durante la sesión la insulina sigue más alta que la del caso 47 (0,3)» (+0,38 frente a −0,19) y «el péptido C sigue ↑». Que en el modelo baje la mitad (0,14 frente a 0,30) no se pide ni se enseña. El artículo entra en la 470 y en el caso.
- **53b.** Con el ayuno llega a −0,15 con margen 0,00 (y con X13 y la 471, las cetonas del ayuno, +0,14, lo dejan al borde de otro aviso). Hay un paciente mejor y más de consulta: **tipo 2 leve con sulfonilurea y enfermedad renal** (la sulfonilurea se acumula, 465 de la G6): −0,09 → **−0,22** → −0,19 con la sesión moderada (margen 0,07). **Principal:** 53b con esas ruedas. **Alternativa:** tipo 2 leve con sulfonilurea y la sesión vigorosa, que se queda en −0,11 (no vale).

### 4.4 Caso 54b, D5 y P9: no cabe como regla [MODELO] (X20)

He pasado 1152 sesiones sin insulina ni sulfonilurea (9 pacientes × 8 combinaciones de metformina, GLP-1 e iSGLT2 × sedentario y entrenado × sesión 0,35, 0,5, 0,8 y 1 × dos momentos): **85 bajan de −0,15 durante y 184 al terminar** (128 con la 473 en 0,5), hasta −0,27. Lo que hay detrás:

- La mayoría son «sanos con fármacos de diabetes» (el sano con los tres ya está en −0,15 en reposo): no son pacientes y no deben decidir nada.
- En pacientes (tipo 2, tipo 2 leve, déficit 0,3), salen con **dos o tres fármacos, y casi siempre con la sesión intensa o vigorosa o con el entrenamiento**: tipo 2 leve con los tres y la sesión vigorosa, −0,16; con el entrenamiento, −0,18; déficit 0,3 con metformina y GLP-1, entrenado, −0,22.
- **Dos causas, no una.** «Durante», la partida baja que dejan los fármacos (la 461 como suma, D5 del borrador). «Al terminar», la 473 (X9), que el borrador no señala.

- **Principal:** (1) la regla se acota a lo que el modelo puede cumplir y se hace test: **tipo 2 y tipo 2 leve, sedentarias, con cualquier combinación de los tres fármacos y la sesión moderada: glucemia ≥ −0,12 durante y al terminar** (el mínimo hoy es −0,12, la tipo 2 leve con los tres: al filo, sin margen; la calibración de la 473 y la revisión de la calibración de la G6 lo tienen que mirar juntas). (2) Lo demás, **límite acotado con su test**: sin insulina ni sulfonilurea, ninguna sesión de un paciente con diabetes baja de −0,25 y nunca sale el aviso (ya es así: el aviso pide el fármaco). (3) El caso 54b pasa a la sesión **moderada** y enseña lo que es verdad: baja y no llega. (4) Texto en la ficha de la sesión: «Sin insulina ni sulfonilurea, la hipoglucemia del ejercicio es rara: el simulador la exagera con varios fármacos a la vez y esfuerzos intensos.» Fuente (21115758, TC): «Persons with type 2 diabetes not using insulin or insulin secretagogues are unlikely to experience hypoglycemia related to PA.»
- **Alternativa:** la del borrador (que la G6 cumpla −0,15 también en la sesión). No la veo posible sin rehacer la 461 y bajar la 473 a 0,4.

### 4.5 Caso 56: el ayuno [MODELO] (X21)

Con X13, la tipo 1 con su basal en ayuno largo (cetonas +0,23) **no empieza**: el caso pasa a ser el de «cetonas sin glucosa alta». Esperado: «Antes», glucemia «=» o baja sin llegar a −0,15, cetonas ↑, **aviso de «no empezar» con el segundo texto**; «Durante», glucemia más baja que antes, sin exigir aviso de hipoglucemia (hoy −0,17, margen 0,02: fuera de la celda). Pareja con el 60 (el sano con las mismas cetonas, sin aviso). **Alternativa:** quitarlo.

### 4.6 Caso 52: lejos del borde de la cetoacidosis [MODELO] (X22)

Basal **0,48** en vez de 0,45: cetonas +0,30 (a 0,05 de `CETONAS_ACIDOSIS`), glucemia +0,39 → +0,43 (471 en 3) o +0,46 (en 3,5), bicarbonato 0 → 0, y con la sesión vigorosa el bicarbonato baja por el lactato (−0,27) sin que el mapa diga cetoacidosis. Reglas: cetonas de reposo entre 0,25 y 0,32; glucemia durante ≥ antes + 0,03; frente al 48, este no baja y aquel baja 0,2. El 52b (basal 0,3), como está.

### 4.7 Celdas y tests que añado (X23)

- Margen 0,03 en todo lo que decide un aviso o una nota (J20), también en X12–X14.
- Matriz del aviso de cetonas (cetonas × diabetes sí o no × glucemia) y de la nota de precaución (glucemia × fármaco × sesión).
- En ningún caso salen a la vez el aviso de cetoacidosis de la G6 y el de «no empezar».
- Monotonía con la intensidad solo sin nada encima (X5).
- El «Antes» de X3 con nada encima es el reposo.

## 5. «En la consulta de fisioterapia» y errores frecuentes

### 5.1 Los textos, frase a frase [TEXTO] (X24)

En conjunto son útiles y prudentes: dicen qué preguntar, qué medir y qué no es cosa del fisioterapeuta (ajustar la insulina). Correcciones:

| Ficha | Problema | Propuesta |
| --- | --- | --- |
| Antes | «No se empieza con la glucosa por debajo de 70 mg/dL» se queda corto: falta qué hacer y cuándo sí | «Por debajo de 70 mg/dL (3,9 mmol/L) se trata primero y no se empieza hasta pasar de 90 (5,0 mmol/L); si ha estado por debajo de 52 (2,9 mmol/L), hoy no (31161377).» |
| Antes | «Si hoy ha tenido una hipoglucemia que necesitó ayuda» | «en las últimas 24 horas» (es lo que dice la frase). Motivo, con dato: una hipoglucemia previa apaga la defensa en el ejercicio siguiente (12829644: «antecedent hypoglycemia, in type 1 diabetes, can produce acute counterregulatory failure during a subsequent episode of prolonged moderate-intensity exercise») |
| Antes | Falta el intervalo recomendado y los hidratos | «Con insulina, lo recomendado es empezar entre 126 y 180 mg/dL (7–10 mmol/L). Por debajo de 100 mg/dL, hasta 15 g de hidratos antes (31161377, 21115758).» |
| Antes | «Ni con la glucosa alta y cetonas»: sin cifras y sin la cetosis con glucosa normal | «Con cetonas en sangre de 1,5 mmol/L o más no se hace ejercicio, esté como esté la glucosa (36537529). Por encima de 250–270 mg/dL, pregunta por la insulina olvidada o una infección y, si usa insulina, que mida las cetonas (2662324, 31161377).» |
| Antes | No distingue la tipo 2 sin insulina | Añadir: «La glucosa alta sin cetonas, en una tipo 2 que se encuentra bien, no es motivo para suspender.» **Sin frase cotejada: supuesto (S-e)**; si Edu no lo valida, fuera |
| Antes | Sitio de la inyección (619237) | Bien. Es un dato para preguntar, no una indicación del fisioterapeuta: «pregunta dónde se la ha puesto» |
| Durante | Señales (1987794) | Bien. Añadir el betabloqueante (X25) |
| Durante | «Con más intensidad o más duración la glucosa baja más» | Bien sin nada encima; con X5, no prometerlo tras una comida con bolo |
| Al terminar | «Que coma algo y que mida antes de dormir» | Con cifra: «si antes de dormir está por debajo de 126 mg/dL, hidratos (31161377)», y el «entre 7 y 11 horas después» de 17118993 |
| La comida | «en la tipo 2 más que la misma actividad a otra hora» | «Andar un rato después de cada comida baja más la glucosa de después de comer que el mismo tiempo de paseo de una vez (27747394).» |
| La tipo 2 | Bien | Añadir: «Sin insulina ni sulfonilurea no hace falta medir antes de cada sesión (31161377, TC).» y «con insulina o sulfonilurea, el riesgo dura hasta 12 horas» |
| Con poca insulina | Bien | Fuentes: 6768605, 3883072, 6938114 además de las dos que lleva |
| Entrenamiento | Bien | — |

### 5.2 El betabloqueante: deja de ser un supuesto [TEXTO] (X25)

El borrador lo deja fuera (S3) porque las fuentes se contradicen. No se contradicen si se dice entero:

- «beta-blockers—attenuate heart rate response to exercise; may mask hypoglycaemia symptoms of palpitations/racing heart.» (31161377, TC)
- «Both drugs blocked the hypoglycemia-induced tachycardia.» y «Symptoms of hypoglycemia were not masked by either blocking agent, and sweating was enhanced and prolonged by both drugs.» (6106148, R; personas sanas, un betabloqueante selectivo y otro no)

Texto para «Durante»: «Con un betabloqueante puede faltar la taquicardia de la hipoglucemia; el sudor no falta. Y el pulso tampoco sirve para medir el esfuerzo: usa la escala de esfuerzo percibido.» Es el paciente de rehabilitación cardíaca del caso 53 (35747218). **Principal:** entra, con las tres frases. **Alternativa:** fuera, como en el borrador.

### 5.3 «Que no se quede solo» [TEXTO] (X26)

Hay frase para una parte: tras una hipoglucemia antes de empezar, ya tratada, «exercise should be avoided if alone» (31161377, TC). **Principal:** decir eso («si ha empezado bajo y se ha recuperado, que hoy no entrene solo»). «Que no se quede solo después de una hipoglucemia en la sala» sigue sin frase: **supuesto S-d** (ya era S5 de la G6).

### 5.4 Errores frecuentes [TEXTO] (X27)

| # | Veredicto |
| --- | --- |
| G-E27 | Bien. Añadir 6768605 («this supra-normal level of insulin during physical activity decreases hepatic glucose production and increases peripheral glucose uptake with a resultant tendency to hypoglycemia») |
| G-E28 | Bien |
| G-E29 | Bien. «Dónde se ve»: caso 48 (no vuelve a su sitio) y 48c (aviso); fuente 17118993 |
| G-E30 | Bien. Con las fuentes de X6; «dónde se ve»: caso 52 y los dos textos del aviso |
| G-E31 | Bien |
| G-E32 | Bien como límite. Mejor fuente: 12829644 |
| G-E33 | Solo vale con el caso 50 de X17 |
| **G-E34 (nuevo)** | «Toda persona con diabetes puede hacer una hipoglucemia con el ejercicio» → solo con insulina o sulfonilurea; sin ellas es rara y no hace falta medir antes de cada sesión (21115758, 31161377, 34468859). Casos 47 y 54. Es el error que más ejercicio quita a quien más lo necesita |
| **G-E35 (nuevo)** | «Con cetonas, si la glucosa está bien, se puede entrenar» → no (36537529). Casos 56 y 60 |

## 6. Fuentes

### 6.1 Las del borrador

58 de 58 en el resumen (vuelto a pasar hoy). Una corrección: el borrador dice que los consensos con las cifras no tienen texto descargable. Es verdad para 28126459 (no está en PubMed Central) y 27926890 (está, sin XML), pero **31161377, 21115758 y 36537529 sí lo tienen** y `cuerpoPmc` los lee (X28).

### 6.2 Respaldo débil que queda

| # | Qué | Estado |
| --- | --- | --- |
| 471 | El signo, en personas (X6). El sitio del efecto (músculo y no hígado) y el marcador (cetonas) son decisión de modelo | Supuesto S-c |
| 473 | El peso | Calibración con las reglas de X9 |
| 405 en el esfuerzo | 11815492 | Bien |

### 6.3 Frases nuevas (cotejadas el 28 nov 2026: 48 de 48; R = resumen, TC = texto completo)

| PMID | Artículo | Dónde | Frase | Para |
| --- | --- | --- | --- | --- |
| 6768605 | Diabete Metab 1980 | R | «On the other hand, in poorly controlled diabetics, physical activity can induce a rise in blood glucose.» · «Increased hepatic glucose output, decreased peripheral utilisation of glucose and increased growth hormone, glucagon, epinephrine and cortisol levels might even lead to development of ketosis.» · «In diabetics on insulin this supra-normal level of insulin during physical activity decreases hepatic glucose production and increases peripheral glucose uptake with a resultant tendency to hypoglycemia.» | 471, casos 48 y 52, G-E27 |
| 3883072 | Med Clin North Am 1985 | R | «Exercising during relative insulin deprivation results in an increase in glycemia and ketosis.» · «Exercise during insulin excess results in inhibition of hepatic glucose production and accelerated muscle glucose utilization and results in hypoglycemia.» | 471, casos 48, 49 y 52 |
| 6938114 | Wahren, Acta Paediatr Scand Suppl 1980 | R | «In diabetic patients the metabolic response to physical exercise is to a large extent determined by the degree of insulin deficiency at the onset of exercise.» · «In contrast, patients in poor metabolic control with marked hyperglycaemia, elevated FFA levels and hyperketonemia may respond to exercise with a further rise in FFA, ketone levels and blood glucose, reflecting augmented rates of adipose tissue lipolysis and hepatic ketogenesis.» · «The accelerated rate of ketogenesis seen during exercise continues unabated in diabetics but not in healthy subjects during the post-exercise recovery period, thereby contributing to the development of post-exercise ketosis.» | 471 (marcador), límite de C42 |
| 1133176 | Wahren, J Clin Invest 1975 | R | «Leg uptake of blood glucose rose 13-18 fold during exercise in both the diabetics and controls» | Explicación de la 471 |
| 2662324 | Sports Med 1989 | R | «On the other hand, exercise should be postponed if blood glucose is greater than 2500 mg/L and ketones are present in the urine.» · «In general, a reduction in insulin dosage and the added ingestion and continual availability of carbohydrates are wise precautions.» | Aviso de cetonas, «En la consulta» |
| 36537529 | ISPAD 2022, Pediatr Diabetes | TC | «Ketonemia ≥1.5 mmol/L is an absolute contraindication to initiation and continuation of physical exercise.» · «Exercise in children and adolescents with T1D and T2D is contraindicated in the presence of blood ketones ≥1.5 mmol/L or urine ketones: 2+ or 4.0 mmol/L.» · «An episode of severe hypoglycemia or recurrent antecedent hypoglycemia within the previous 24 h is a temporary contraindication to PA» · «Antecedent severe hypoglycemia impairs the hormonal counter‐regulatory response during exercise, thus increasing the risk for recurrent hypoglycemia.» · «They may precipitate hyperglycemia in persons with diabetes because they tend to increase catecholamine and cortisol responses.» (de la lesión y la infección aguda) | Aviso de cetonas (X13), casos 56 y 59, G-E35 |
| 31161377 | Turner, Sports Med Open 2019 | TC | Las de 3.1, 3.3, 3.4, 3.5, 5.2 y 5.3, y además: «For people with type 2 diabetes managed with medications other than insulin or sulphonylureas (or with lifestyle alone), ongoing pre-exercise glucose testing is not generally necessary due to the low risk of hypoglycaemia.» · «The glucose target for the start of exercise for a person with type 2 diabetes treated with Insulin and/or Sulphonylureas is between 5.5 and 15.0 mmol/L.» · «A glucose level > 15.0 mmol/L is used as a threshold to investigate further.» · «If an individual has a glucose level > 15.0 mmol/L, assess whether it is due to inadequate insulin treatment, acute illness or infection or food intake.» | Avisos, nota de precaución, nota tardía, «En la consulta», G-E34 |
| 21115758 | Colberg, Diabetes Care 2010 | TC | «Insulin users should likely consume up to 15 g of carbohydrate before exercise for an initial BG level of 100 mg/dl or lower, with the actual amount dependent on injected insulin doses, exercise duration and intensity, and results of BG monitoring.» · «Persons with type 2 diabetes not using insulin or insulin secretagogues are unlikely to experience hypoglycemia related to PA.» | Nota de precaución, caso 51, X20, G-E34 |
| 36767477 | Int J Environ Res Public Health 2023 | R | «guidelines recommend starting exercise with blood glucose (BG) concentration at 7-10 mmol/L» | Nota de precaución |
| 16918071 | Acta Biomed 2006 | R | «it is advisable to achieve a blood glucose level of at least 120 mg/dl if not higher before starting an exercise in order to prevent hypoglycaemia episodes» | Apoyo (niños) |
| 34789504 | Diabetes Care 2022 | R | «15 g carbohydrates if pre-exercise glucose was <126 mg/dL to prevent hypoglycemia» (protocolo de un ensayo) | Apoyo |
| 10526729 | Larsen, Diabetes Care 1999 | R | «In postabsorptive type 2 diabetic patients, the hypoglycemic action of glibenclamide and exercise is enhanced when the treatments are combined.» · «Plasma insulin concentrations were always increased by glibenclamide, and they were lowered identically by exercise with and without glibenclamide.» | Caso 53 |
| 17118993 | McMahon, J Clin Endocrinol Metab 2007 | R | Las dos de 3.5 | Nota tardía, G-E29 |
| 16227041 | Tsalikian, J Pediatr 2005 | R | «These findings indicate that overnight hypoglycemia after exercise is common in children with T1DM and support the importance of modifying diabetes management after afternoon exercise to reduce the risk of hypoglycemia.» | Nota tardía |
| 12829644 | Galassetti, Diabetes 2003 | R | «Our results demonstrate that antecedent hypoglycemia, in type 1 diabetes, can produce acute counterregulatory failure during a subsequent episode of prolonged moderate-intensity exercise.» | «En la consulta», G-E32 |
| 6106148 | Metabolism 1980 | R | «Both drugs blocked the hypoglycemia-induced tachycardia.» · «Symptoms of hypoglycemia were not masked by either blocking agent, and sweating was enhanced and prolonged by both drugs.» | Betabloqueante |
| 85053 | Lancet 1979 | R | «When diabetics require beta-blockade a cardioselective beta 1-blocker should be used.» | Apoyo (no es para la ficha del fisioterapeuta) |
| 7033285 | DeFronzo, J Clin Invest 1981 | R | «These results demonstrate that (a) insulin and exercise act synergistically to enhance glucose disposal in man, and (b) muscle is the primary tissue responsible for the increase in glucose metabolism following hyperinsulinemia and exercise.» | 470, límite |
| 3042487 | Diabete Metab 1988 | R | «exercise must be performed only in good metabolic control conditions, for avoiding a worsening of ketonaemia» | Apoyo del aviso |
| 2656155 | Diabetes Metab Rev 1989 | R | «In the overnight-fasted state, a prolonged exercise (2 h) performed at moderate intensity (50% VO2 max) stimulates the capacity of muscle to extract ketones from blood as evidenced by a stimulation of the metabolic clearance rate.» | Límite del ayuno (X7) |

Archivos del cotejo, fuera del repositorio: `frases-rev.tsv` (42) y `f2.tsv` (6) en la carpeta de trabajo de esta sesión; la G7b los repite con `npm run cotejar -- glucemia` cuando estén en los datos.

**Lo que busqué y no tiene frase:** que no se quede solo tras una hipoglucemia en la sala; que la tipo 2 sin cetonas pueda entrenar con la glucosa alta (la declaración de 2010 solo dice que se hidrate por encima de 300 mg/dL, sin cotejar por mí); una cifra de hidratos **durante** la sesión para adultos.

## 7. Dependencias con la G6 (D1–D9) (X29)

- **D1, D3, D7, D8, D9:** de acuerdo.
- **D2:** X1.
- **D4** (la enfermedad aguda solo en estado estable, con la HbA1c de una infección eterna): se acepta como límite del caso 59; el aviso mira las cetonas de reposo y sale igual.
- **D5:** X20. La revisión de la calibración de la G6 tiene que saber que la sesión se come el margen de la regla de J7.
- **D6:** corregido en X8.

## 8. Decisiones para Edu

| # | Tipo | Problema | Principal | Alternativa |
| --- | --- | --- | --- | --- |
| X1 | [MOTOR] | Sesión de la fase 5 o rueda de «Horas» (P1, J26) | **La sesión de la fase 5 con M1.** Rectifico J26 | Rueda de «Horas» |
| X2 | [MOTOR] | M1 | Regla 3 solo para los orígenes de `encima`; el estado «sin la sesión» con nombre; cuatro tests | M1 como en el borrador |
| X3 | [MODELO] | «Antes» con comida, bolo o glucosa | «Antes» = reposo con lo de encima (lo que se mide al llegar) | Reposo pelado y la referencia en «Qué mirar» |
| X4 | [MODELO] | Comparaciones «sin sesión» (P7) | En el marco de la sesión; celdas del 49, 50, 51 y 55 rehechas | Frente a «Horas» crónica |
| X5 | [MODELO] | 470 y la intensidad | Monotonía solo sin nada encima; límite escrito; 7033285 | — |
| X6 | [MODELO] | 471 (C41, P3) | Entra, con fuentes en personas y otra explicación; rango 3–3,5 y tres reglas | Brazo del hígado |
| X7 | [MODELO] | 471 y el ayuno (P11) | Límite; caso 60 control | Umbral en el `modula` |
| X8 | [MODELO] | 472, bicarbonato y D6 | 472 ≈ 0,8; dos reglas; test del mapa | 1 y texto |
| X9 | [MODELO] | 473 (P10) | ≈ 0,65 con tres reglas | 0,8 |
| X10 | [MODELO] | 474 | Como está | — |
| X11 | [MODELO] | Relaciones que no se añaden (P4, P8) | Ninguna: hígado, fuerza, glucagón, insulina rápida ⊗ 470 | — |
| X12 | [MODELO] | Glucosa baja antes de empezar | Dos grados (−0,15 y −0,3) con texto y fuente; mira el «Antes» de X3 | Un grado |
| X13 | [MODELO] | Aviso de cetonas (P5, S2) | **Cetosis de reposo con diabetes, con cualquier glucemia**; dos textos | Cetosis e hiperglucemia del mapa; o 0,4 |
| X14 | [MODELO] | Empezar por debajo de lo recomendado (S1) | Nota de precaución nueva, con cifra | Solo en «En la consulta» |
| X15 | [TEXTO] | Hipoglucemia en la sesión | Primer grado: se puede volver a empezar desde 90 mg/dL; «importante»: hoy no | «Hoy no se sigue» en los dos |
| X16 | [MODELO] [TEXTO] | Hipoglucemia tardía (P6) | Nota, con «7–11 horas», la tipo 2 y qué hacer | Opción C |
| X17 | [MODELO] | Caso 50 | Comida 0,5 con bolo 0,3 y 0,15 | Sacar G-E33 de los casos |
| X18 | [MODELO] | Caso 49 | Basal 0,6 con corrección 0,15 | El del borrador como «no empezar» |
| X19 | [MODELO] | Caso 53 | Celda «insulina más alta durante»; 53b con enfermedad renal | — |
| X20 | [MODELO] | Caso 54b, D5, P9 | Regla acotada (sesión moderada, sedentario) y límite con test (≥ −0,25, sin aviso); texto | Que la G6 lo cumpla |
| X21 | [MODELO] | Caso 56 | «No empezar» por cetonas | Quitarlo |
| X22 | [MODELO] | Caso 52 | Basal 0,48 | — |
| X23 | [MODELO] | Tests | Los de 4.7 | — |
| X24 | [TEXTO] | «En la consulta» | Tabla de 5.1 | — |
| X25 | [TEXTO] | Betabloqueante (S3) | Entra, con las tres frases | Fuera |
| X26 | [TEXTO] | No entrenar solo (S4) | Lo que dice la frase; el resto, supuesto | Fuera |
| X27 | [TEXTO] | Errores | Ajustes y G-E34, G-E35 | Sin los nuevos |
| X28 | [TEXTO] | Fuentes | Tres guías con texto completo; 48 frases más de 20 artículos (18 nuevos) | — |
| X29 | — | D1–D9 | Apartado 7 | — |
| X30 | [TEXTO] | Límites que faltan | Los cinco de abajo | — |

**Límites que faltan en el borrador (X30):** con comida y bolo el simulador no distingue la intensidad (X5); «Antes» con algo encima no coincide con «Horas» (X3); las cetonas del ayuno cuentan como las del déficit también en el aviso (X7, X13); sin insulina ni sulfonilurea el simulador exagera la bajada con varios fármacos (X20); entre 0,35 y 0,40 de cetonas, la sesión vigorosa hace «cetoacidosis» por el lactato (X8).

### Mi respuesta a P1–P11

| # | Respuesta |
| --- | --- |
| P1 | **A** (X1) |
| P2 | Sí, las tres ruedas; regla 3 acotada; «Antes» con lo de encima (X2, X3) |
| P3 | Sí, cetonas de reposo, con las fuentes de X6 |
| P4 | No |
| P5 | Ninguna de las dos: cetonas con cualquier glucemia (X13) |
| P6 | Nota (X16) |
| P7 | Comparar en el marco de la sesión (X4) |
| P8 | No |
| P9 | Regla acotada y límite (X20) |
| P10 | 473 ≈ 0,65 con tres reglas (X9); 470 por el caso 48 |
| P11 | Control (X7) |

### Supuestos para Edu (sin artículo propio)

De los cuatro del borrador, **S1, S2 y S3 dejan de serlo** (X14, X13, X25) y S4 queda a medias (X26). Quedan:

| # | Supuesto | Por qué | Si no se acepta |
| --- | --- | --- | --- |
| S-a | 0,15 de cetonas ≈ 1,5 mmol/L, y la contraindicación de una guía pediátrica (36537529) aplicada a adultos | Las anclas de las cetonas son de la G8; el consenso de adultos dice lo mismo sin texto cotejable | Alternativa 1 de X13 |
| S-b | +0,15 de glucemia ≈ 126 mg/dL | Interpolación de C15 | La nota de X14 sin cifra |
| S-c | El efecto de la 471 se pone en el músculo y lo marca la cetosis de reposo | En personas es sobre todo el hígado; el modelo no puede abrir el hígado solo con cetosis | C41 como límite, sin caso 52 |
| S-d | Que no se quede solo tras una hipoglucemia en la sala | Sin frase (S5 de la G6) | Fuera |
| S-e | La glucosa alta sin cetonas no suspende la sesión de una tipo 2 que se encuentra bien | Sin frase cotejada | Fuera |
| S-f | Comida 0,5 = comida ligera; corrección 0,15 = una corrección | Anclas de las ruedas (como S3 de la G6) | Casos 49 y 50 del borrador |

Ninguna relación nueva queda sin frase.

## Qué cambia lo esperable

Respecto a la propuesta v0.1 (lo que un alumno vería distinto):

1. **«Antes» enseña la glucosa de justo antes de empezar**, con la comida, el bolo o los hidratos que el paciente lleva (X3). Andar después de comer se ve bajar (+0,69 → +0,59) y los 15 g se ven subir y gastarse (+0,30 → +0,07).
2. **Con cetonas no se empieza aunque la glucosa sea normal** (X13): el aviso sale también en la tipo 1 con su insulina en ayuno largo y en la tipo 2 con un iSGLT2 y cetosis. Antes pedía la glucosa alta.
3. **Una nota nueva antes de empezar**: con insulina o sulfonilurea y menos de ≈ 126 mg/dL, hidratos antes (X14). Sale en el paciente central (caso 48).
4. **La glucosa baja antes de empezar tiene dos grados** (X12): tratar y esperar, o no hay sesión.
5. **El bolo entero de una comida ligera sí da hipoglucemia con la sesión, y medio bolo no** (caso 50, X17). En el borrador el bolo entero quedaba perfecto.
6. **El bolo a bordo es una corrección de una glucosa alta** (caso 49, X18): normal antes, hipoglucemia durante.
7. **«Al terminar», la tipo 1 con su basal sigue baja pero sin aviso tras la sesión moderada** (−0,11); el aviso sale tras la intensa (X9). El sano baja menos (−0,10 tras la vigorosa).
8. **El esfuerzo vigoroso baja menos el bicarbonato** (−0,27 en vez de −0,39) (X8).
9. **La sulfonilurea se ve como «la insulina sigue alta»** y su hipoglucemia sale con el riñón enfermo (X19).
10. **Dos errores frecuentes nuevos** (G-E34, G-E35) y, en «En la consulta», cifras con fuente: 90, 100, 126–180 y 250–270 mg/dL, 1,5 mmol/L de cetonas, 7–11 horas, y el betabloqueante.

Lo que **no** cambia: las siete lecciones, las dos ruedas, las relaciones 470–474 (signo y momento; tres pesos de partida), el cambio de motor (uno, opcional por tema), la numeración y lo que el borrador ya tenía bien del sano, la tipo 2, la intensidad, los hidratos y el entrenamiento.

## Las instantáneas

**No cambia ninguna.**

- **Glucemia, casos 1–15 y 16–44:** con las ruedas de ejercicio en 0, las 470, 472, 473 y 474 no aportan (suma desde 0) y la 471 solo modula relaciones que salen de la sesión. Comprobado con los pesos que recomiendo: diferencia máxima 0 en los 44 casos y las tres escalas. La instantánea de los 16–44, si la G6 la guarda antes, tampoco.
- **M1** solo actúa en `simularSesion` y solo en un tema que declare `sesion.encima`. Fuera de la sesión no toca nada (cuidado con no quitar la 404 y la 431 de «Minutos», como hace la emulación del prototipo: test (d) de X2).
- **X3** («Antes» con lo de encima) es de la interfaz y de los casos nuevos: los casos 1–44 no tienen sesión.
- **Hipertensión, natremia e insuficiencia cardíaca (cuatro instantáneas):** no declaran `sesion.encima`; la 94 se usa sin tocarla. No he pasado la batería de tests (no he tocado código): la G7b tiene que pasarla con M1 puesto.
- Conviene una instantánea nueva de los casos 45–60 al acabar la G7b, como dice el borrador.

## Límites de esta revisión

- **No he calibrado.** Los pesos que doy (471 en 3–3,5, 472 ≈ 0,8, 473 ≈ 0,65) son puntos de partida que caben a la vez y convergen (9000 sesiones); los finales salen de las reglas.
- **M1 está emulado**, como en el borrador, no programado. La emulación quita la 404 y la 431 en todas las escalas: los valores de «Minutos» con ella no valen y no los he usado.
- **La rama se movía mientras revisaba** (la G6c seguía con textos sin confirmar). Todo está medido sobre `46cc8f0`; si la revisión de la calibración de la G6 mueve pesos, la G7b repite la tabla antes de calibrar.
- **Las cifras en mg/dL y mmol/L** de los textos son de las fuentes; su sitio en la escala del modelo es de la fase G8 (S-a, S-b).
- **«En la consulta»** es propuesta de contenido; la redacción final se revisa en la G7c con la interfaz delante.

## Cambio de sesión

- **Edu:** aprobar X1–X30 (o elegir alternativas); mirar sobre todo X1, X13, X14 y X17–X19, y los supuestos S-a a S-f.
- **G7b (Opus 5.5, sesión nueva, después de cerrar la G6c):** M1 con X2, `ejercicio-glucosa.ts`, avisos y nota, casos 45–60 con los cambios de X17–X22, rejilla, calibración y cotejo de las 106 frases.
- **G7b' (Fable 5.2, sesión aparte):** revisión de la calibración, junto con la de la G6 por X20.
