# Insuficiencia cardíaca — Revisión de Fable 5.2 de las fases IC2 e IC3 (modelo como datos y calibración)

**Aprobada por Edu el 27 nov 2026 con las opciones principales.** Aplicada en la IC3c (`docs/insuficiencia-cardiaca/calibracion.md`), con una alternativa prevista: la rigidez del caso 15 en «= o ↑» (G19).

27 nov 2026 · revisión fisiológica y docente de `docs/insuficiencia-cardiaca/calibracion.md` y del modelo calibrado (`src/fisiologia/corazon.ts` y `src/temas/insuficiencia-cardiaca/`, commit `c5e7fd2`). Mismo formato que `docs/natremia/revision-n3-fable.md`. No se ha tocado código, datos ni tests: este documento es lo único que cambia.

Las decisiones van numeradas **G1–G24**. Edu pidió completar el tema siguiendo las recomendaciones: la coordinadora aplica las **opciones principales** sin volver a consultarle (fase IC3b). **[MODELO]** marca todo cambio de modelo fisiológico (relación nueva, umbral, flecha esperada), para que Edu los tenga a la vista.

## Resumen

- **La calibración es correcta y está bien contada.** Ningún signo cambia, los 49 ajustes llevan motivo, las 4 celdas pendientes son de verdad incompatibles y las tres recomendaciones de la sesión para ellas son las que yo elegiría. La he reproducido entera: 292 de 292 celdas y los mismos márgenes.
- **El umbral de la 319 es buena fisiología** (G1) y no está en el filo: con 0,2 también pasan todas las celdas; con 0,1 fallan 2 y sin umbral, 8. **La amortiguación 0,15 es un parámetro numérico** y no cambia el estado estable (G3), pero el margen era estrecho: con 0,2 ya no converge la estenosis. La causa es la 343 en 2,4.
- **Los ajustes grandes son defendibles, salvo uno** (apartado 3). La **343 en 2,4 no hace lo que dice su motivo**: en los casos 1–3 la poscarga vale 0,03 y el desajuste resta 0,05 de gasto. Solo la necesita una celda (ADH del caso 2, por 0,002), y a cambio estrecha la convergencia. Baja a 1,2 (G7). La 41 en 2,12 y la 305 en 2,28 saturan su rueda sin necesidad (G11, G12).
- **La calibración deja ver cuatro fallos de estructura que no están en los 15 casos** (apartado 2). No los tapa ningún ajuste: salen al girar dos ruedas a la vez.
  1. **En el ventrículo rígido el volumen no cuenta** (G2). Con sal alta, la presión de llenado de la FE conservada no se mueve (0,52 → 0,52) y con sal baja sube (0,55). Es consecuencia del umbral de la 319: el ventrículo rígido tiene la precarga por debajo de 0,15. La clínica es la contraria: es el más sensible al volumen.
  2. **La fibrilación rápida mejora al corazón dañado** (G4). Encima del caso 1, el gasto pasa de −0,52 a −0,37; encima del caso 2, la presión de llenado baja de 0,55 a 0,37. Con la curva de Frank-Starling plana, perder llenado no cuesta nada y la frecuencia da gasto.
  3. **La hipertensión sola queda «fría»** (G5): gasto −0,37 con la rueda a tope y −0,24 con 0,4. Sale de la 340, que añadí yo en la IC1 con demasiado peso.
  4. **La sal baja remodela un corazón sano** (G6): remodelado 0,35 con la rueda de sal en −1, por la renina y la aldosterona que la propia dieta activa.
- **Dos relaciones nuevas, un umbral y dos pesos** arreglan los cuatro: modulador **344** (Volumen extracelular ⊗ 318), relación **345** (Fibrilación auricular → Gasto cardíaco, −), **329–331 con umbral 0,25** y la **340 a 0,15**. Todas con frase literal cotejada (apartado 7).
- **Lo he comprobado junto.** Con todas las opciones principales puestas en un prototipo y una calibración corta (400 evaluaciones, tres semillas), **pasan las 296 celdas, sin pendientes**, con los cuatro fallos de estructura corregidos, y el modelo converge con amortiguación 0,1, 0,2 y 0,3. Los pesos del prototipo van en el apartado 9, como punto de partida de la IC3b.
- **Una cosa no cabe:** que el caso 6 (FE conservada del mayor) quede «húmedo y caliente» a la vez que el caso 1 conserva el gasto «↓↓». Lo dejo como límite (G5).
- **La hipertensión y la natremia no cambian** (apartado 6): comprobado con las instantáneas, los documentos de fuentes y el diff.

Tipos: **error** (contradice la fisiología estándar, o el modelo enseña lo contrario de lo que debe), **mejora** (correcto pero impreciso o frágil), **estilo** (redacción).

## Cómo lo he comprobado

Motor real (`src/motor/motor.ts`) y modelo real, importados desde un prototipo desechable fuera del repositorio. Cuatro tipos de prueba:

1. **Reproducir**: los 15 casos tal cual. Coinciden con `calibracion.md`.
2. **Revertir**: cada ajuste grande devuelto a su valor de partida, de uno en uno, contando qué celdas se rompen.
3. **Barrer**: cada rueda de 0 a 1 en las tres escalas, y combinaciones de dos ruedas que no están en la tabla (sal encima de cada caso, fibrilación encima de cada caso, daño con hipertensión o estenosis). Aquí salieron los cuatro fallos de estructura.
4. **Probar junto**: las opciones principales puestas a la vez y una calibración corta propia (estrategia evolutiva, 47 pesos libres, margen objetivo 0,04), para saber si caben. No sustituye a la calibración de la IC3b.

Los números entre paréntesis son valores del modelo (−1 a +1). «Hoy»: el modelo del repositorio. «Prueba»: el prototipo con las opciones principales.

## 1. Lo que no son intensidades

| # | Tipo | Dónde | Problema | Opción principal | Alternativa |
| --- | --- | --- | --- | --- | --- |
| G1 | mejora | **[MODELO]** 319 · umbral 0,15 | Es correcto: la curva presión-volumen de la diástole es curvilínea, plana con poco volumen y empinada con mucho. Es lo que separa el caso 13 (precarga 0,21, presión de llenado 0,07) del caso 2. No está en el filo (umbral 0,2: 0 fallos; 0,1: 2 fallos, caso 4; sin umbral: 8). Tiene tres consecuencias que el documento no dice: (a) la precarga baja nunca baja la presión de llenado por debajo de lo normal, y eso está bien («seco» es presión normal); (b) en el ventrículo rígido el volumen deja de contar (G2); (c) la regla del obstáculo al llenado se cumple «por construcción» solo si la precarga está por debajo de 0,15: en un ventrículo dilatado, no (G4) | **Mantener el umbral 0,15.** En `calibracion.md`, cambiar «se cumple por construcción» por «se cumple mientras la precarga no pase de 0,15; en el ventrículo dilatado la vigila el test de G4». En la ficha de la 319 (IC5): «con poco volumen de más la presión apenas sube; cuando el ventrículo ya está lleno, cada poco de volumen sube mucho la presión». Matiz para la ficha: una carga rápida de suero sí sube la presión de llenado en sanos (PMID 23172838); el umbral describe la sal de la dieta, no una infusión | Umbral 0,2. Pasa igual hoy; deja más lejos el caso 13 y algo más cerca del corte el caso 4 |
| G2 | error | **[MODELO]** 318 y 319 · el volumen en el ventrículo rígido | En la FE conservada la precarga queda en −0,17 a −0,19 (por la 317), lejos del umbral. La presión de llenado sale solo de la rigidez (318) y el volumen no la mueve. Hoy, caso 6 con la sal en −1, 0 y +1: presión de llenado **0,55 · 0,52 · 0,52** (y el gasto mejora con la sal: −0,48 · −0,32 · −0,12). El sano con sal: 0,07. O sea: la sal no congestiona al paciente con FE conservada y la dieta sin sal lo empeora. Es al revés: su presión de llenado sube con el volumen más deprisa que en nadie (PMID 23172838), y los diuréticos de la IC6 no podrían aliviarle la congestión pulmonar | Modulador nuevo **344 · Volumen extracelular ⊗ 318 (+, peso de partida 1,2)**: en el ventrículo rígido, el volumen se convierte en presión. Factor 1 + 1,2 × volumen extracelular sobre la 318. Con la rigidez en 0 no hace nada: el corazón sano y el caso 13 no cambian. Prueba (peso 1,38): caso 6 con sal −1, 0 y +1, **0,43 · 0,54 · 0,65**; sano con sal, 0,11. Texto: «El ventrículo rígido no admite más volumen sin que suba la presión: lo que se retiene pasa a la aurícula y al pulmón». Fuentes: 23172838 (nueva) y 2007704 (ya en la biblioteca). Tests nuevos en G22 | No añadirlo y anotar en «Límites conocidos» que la FE conservada no responde al volumen. Habría que resolverlo en la IC6 de todos modos, con las fichas y la vista ya hechas |
| G3 | mejora | Amortiguación 0,15 | Es numérica, no fisiológica: el estado estable es el mismo punto fijo (entre 0,1 y 0,15, la mayor diferencia en los casos de estado estable es de 0,00001). Tres cosas que conviene saber: (a) **el margen era estrecho**: paso 0,005 y amortiguación 0,2, el caso 7 no converge en días ni en estable; con 0,3, tampoco en minutos, ni el 15. La causa es la 343 en 2,4: con la poscarga de la estenosis en 0,98, añade 1,6 a la ganancia del bucle simpático → contractilidad → gasto. Con la 343 en 1,2, converge con 0,2; en la prueba, con 0,1, 0,2 y 0,3. (b) **«Días» sí depende de ella**: son 90 pasos con una sola relajación de los nodos rápidos por paso. Caso 2, volumen extracelular: 0,31 (amortiguación 0,15, paso 0,005), 0,36 (0,3 y 0,005, la proporción de la natremia), 0,38 (0,15 y 0,001). (c) Con amortiguación baja y el mismo paso, los nodos rápidos van por detrás de los acumuladores y el bucle del agua oscila: con 0,05, no convergen 10 casos | **Mantener 0,15 y paso 0,005.** Tras G7, test nuevo: los 15 casos convergen en las tres escalas también con amortiguación 0,1 y 0,2 (banda de seguridad). En `calibracion.md`, cambiar «el paso de los acumuladores no cambia nada» por lo de (b). Para la IC6: «Horas» tendrá pocos pasos y con 0,15 los nodos rápidos necesitan unas 7 iteraciones para recorrer dos tercios del camino; comprobar entonces si hace falta un paso menor en «Horas» | Paso 0,0025 con amortiguación 0,15 (la proporción de la natremia): «días» mejor resuelto, el doble de iteraciones y recalibrar las celdas del caso 2 |

## 2. Estructura: lo que los 15 casos no ven

Los cuatro salen al combinar ruedas. Ninguno rompe una celda de la tabla, y por eso la calibración no los encontró.

| # | Tipo | Dónde | Problema | Opción principal | Alternativa |
| --- | --- | --- | --- | --- | --- |
| G4 | error | **[MODELO]** 308, 309, 320, 54 y 321 · fibrilación rápida sobre un corazón dañado | La fibrilación resta gasto solo por la precarga (309 y 320 → 56\*). En el corazón dañado la 321 aplana esa vía (factor 0,18 con el daño a tope), así que perder llenado no cuesta, y la frecuencia sigue dando gasto (54). Hoy, fibrilación a tope encima del caso 1 (minutos): gasto **−0,52 → −0,37**; encima del caso 2 (días): gasto −0,49 → −0,35 y presión de llenado **0,55 → 0,37** (la precarga cae de 0,62 a 0,02 y arrastra la 319: la regla del obstáculo al llenado, incumplida); encima del caso 3: gasto −0,62 → −0,53. El simulador enseña que una fibrilación rápida alivia un infarto. En el corazón sano sí resta (−0,16). Falta lo que la fibrilación quita sin pasar por el volumen del ventrículo: el ritmo irregular baja el gasto y sube la presión capilar a igual frecuencia (PMID 9316536) | Relación nueva **345 · Fibrilación auricular rápida → Gasto cardíaco (−, moderada: 0,4 de partida, minutos)**: «El ritmo irregular y la pérdida del empuje de la aurícula restan gasto a igual frecuencia». No pasa por la 56\* y la 321 no la aplana. A cambio, la **309 baja a 0,13** y la **320 a 0,3**: la precarga del corazón sano cae menos (−0,19, sigue «↓») y en el dilatado la 319 pierde menos de lo que suman la 339 y la 341. Prueba: sobre el caso 1, gasto −0,50 → −0,52; sobre el 2, gasto −0,47 → −0,48 y presión de llenado 0,60 → 0,66; sobre el 3, −0,58 → −0,69; sobre el 4, −0,08 → −0,20 y presión de llenado 0,47 → 0,87. Caso 8: gasto −0,10. Test nuevo en G22. Fuentes: 9316536 (nueva); 36069129 y 29627355 ya están en la biblioteca y dicen lo mismo | Sin relación nueva: anotarlo en «Límites conocidos» y avisar en la nota de interacción daño + fibrilación (IC8). No lo recomiendo: es la descompensación más frecuente de la FE reducida y la IC6 la necesita para «Horas» (C44) |
| G5 | mejora | **[MODELO]** 340 y 303 · gasto en la hipertensión | En equilibrio la reabsorción de sodio vuelve a su tono y eso fija el volumen circulante efectivo cerca de 0. Como este sale del gasto (322, 0,99) y de la resistencia (340, 0,3), con la resistencia en 0,95 el equilibrio exige gasto ≈ −0,29, y los péptidos añaden −0,08. Hoy: gasto **−0,37** con la hipertensión a tope, −0,24 con 0,4 y −0,20 en minutos. La rueda deja «fría» a cualquier hipertensión desde 0,3, y la 303 sube a 1,86 para compensar el gasto que se pierde. En la clínica el hipertenso con FE conservada tiene el gasto en reposo normal o poco bajo y es «húmedo y caliente». La 340 la propuse yo (C1) con 0,3; hace falta, pero pesa demasiado | **340 de 0,3 a 0,15** y **303 a recalibrar (1,2–1,4)** con la PAM del caso 5 en «↑↑». Objetivos de la IC3b: caso 5, gasto ≥ −0,27; hipertensión 0,4, gasto por encima de −0,15 («caliente»). Prueba (340 en 0,15, 303 en 1,3): gasto −0,23 (rueda en 1), −0,13 (0,4) y −0,11 (minutos); resistencia 0,87; volumen extracelular 0,21; renina 0,03 y natremia −0,03 (C1 se sigue cumpliendo: la hipertensión sola no activa la renina ni diluye); PAM de los casos 1–3, 0,09–0,11. **Lo que no cabe:** el caso 6 «húmedo y caliente» (gasto por encima de −0,15) junto con el gasto «↓↓» del caso 1; con tres semillas se queda en −0,15 a −0,21. No se añade su perfil a los tests; la ficha del caso 6 (IC5) dirá que el gasto en reposo baja poco | Dejar la 340 en 0,3 y decir en la ficha del caso 5 que el gasto baja. La vista de la IC4 enseñaría «húmedo y frío» en toda FE conservada |
| G6 | mejora | **[MODELO]** 329, 330 y 331 · umbral 0 | Las tres actúan desde 0. La sal baja activa la renina y la aldosterona en cualquiera (es la respuesta normal a la dieta) y el modelo lo convierte en remodelado. Hoy, sal −1: remodelado **0,35** en un corazón sano; con el caso 4, de 0,30 a 0,56, contractilidad −0,45 y gasto de −0,07 a −0,24. El simulador enseña que quitar la sal remodela el corazón. El daño de la aldosterona necesita un exceso inapropiado y sal alta (PMID 20234356) | **Umbral de 0 a 0,25 en las tres** (329, 330 y 331; en `corazon.ts`, que solo usa este tema). Prueba: sal −1 en sano, remodelado 0,02; con el caso 4, 0,24 → 0,25; caso 3, 0,74 («↑↑» se mantiene: angiotensina II 0,59, actividad mineralocorticoide 0,42 y simpático 0,56). Coherente con la C9: el remodelado por neurohormonas solo progresa en la descompensada. El test «solo por encima de 0» pasa a «solo por encima de 0,25». La 331 no tiene frase propia para el umbral: mismo criterio que las otras dos, por coherencia | Umbral 0,15 (remodelado 0,14 con sal −1 en sano: en el corte) |

**La sal baja a tope da «seco y frío» en un corazón sano** (gasto −0,21 hoy, −0,16 en la prueba; presión de llenado 0,00–0,08). No es un error: es el perfil de la falta de volumen. Pero la propuesta y un test dicen que ninguna rueda de la IC1 lo da (el test solo mira los 15 casos). Ver G24.

## 3. Los ajustes grandes

Revertidos de uno en uno (celdas que se rompen, sin contar las pendientes):

| Ajuste | Revertido a | Qué se rompe | Veredicto |
| --- | --- | --- | --- |
| 343 · 0,6 → 2,4 | 0,6 | 1 celda: ADH del caso 2 (0,148) | **No se sostiene** (G7) |
| 27 · 1 → 0,25 | 1 | 4 celdas (PAM de 1, 2 y 3; gasto del 2) y no convergen el 7 y el 15 | Defendible (G8) |
| 52 · 1 → 0,28 | 1 | 21 celdas y no convergen 4 casos | Defendible (G9) |
| 236 · 1,1 → 2,75 | 1,1 | 4 celdas (ADH y diuresis de 2 y 3) | Defendible (G10) |
| 41 · 1 → 2,12 | 1 | 2 celdas (creatinina de 12 y 14) | Se puede hacer mejor (G11) |
| 305 · 1 → 2,28 | 1,5 | Nada, y con los mismos márgenes | Sobra (G12) |
| 303 · 1 → 1,86 | 1 | 1 celda (PAM del caso 5) | Consecuencia de la 340 (G5) |
| 339 · 1 → 0,25 y 341 · 0,6 → 0,25 | 1 y 0,6 | 6 y 4 celdas (casos 8, 9 y 10) | Consecuencia del umbral de la 319 (G13) |
| 324 · 0,6 → 0,23 | 0,6 | 2 celdas (presión venosa del 9) | Defendible (G13) |

| # | Tipo | Dónde | Problema | Opción principal | Alternativa |
| --- | --- | --- | --- | --- | --- |
| G7 | error | 343 · Contractilidad ⊗ 312 en 2,4 | El motivo escrito («es lo que deja el gasto del caso 1 en ↓↓») no es cierto. La poscarga sigue a la PAM (311, 0,38) y la PAM se sostiene: en los casos 1, 2 y 3 la poscarga vale **0,03–0,04** y la 312 con su modulador resta 0,05 de gasto. Con la 343 en 0,6 el gasto del caso 1 es −0,506. La única celda que la necesita es la ADH del caso 2 (0,148 frente a 0,15). El precio: (a) el bucle rápido de la estenosis, al borde de oscilar (G3); (b) fuera de la tabla, el factor 1 − 2,4 × contractilidad se anula con la contractilidad en +0,42: con un inotrópico o con el ejercicio (IC6, IC7) la poscarga dejaría de contar. Lo que sí hace bien: quitar la vasoconstricción (27 y 53 a 0) en el caso 3 sube el gasto de −0,62 a −0,46, porque la PAM baja a −0,24. Esa lección (la base de los vasodilatadores) se conserva con menos peso: −0,61 → −0,49 con 1,2 | **343 de 2,4 a 1,2** y **63\* por debajo de 0 de 1,02 a 1,10** (ADH del caso 2: 0,165). Probado sobre el modelo de hoy: 0 fallos. Motivo nuevo: «Desajuste de poscarga: en el corazón que falla, bajar la presión (vasodilatadores) devuelve gasto; con la presión sostenida, apenas resta». Quitar de `calibracion.md` «el desajuste de poscarga es lo que deja el gasto en ↓↓» y «en el límite de la búsqueda» | 343 en 0,6 (la de partida) y 63\* en 1,12: 0 fallos; el vasodilatador devuelve algo menos (−0,61 → −0,51) |
| G8 | mejora | 27 en 0,25 y 53 en 0,69 | Defendibles con un matiz. Las dos dicen lo mismo: la vasoconstricción sostiene la presión, no la sube (C30). La resistencia sigue subiendo «↑» (0,42–0,49). El matiz: el reparto deja casi toda la vasoconstricción al simpático; la angiotensina II aporta 0,15 de 0,49 en el caso 3. Un IECA (IC6) bajaría poco la resistencia | **Sin cambio en la IC3b.** Anotar para la IC6: al calibrar el IECA y el ARNI, repartir de nuevo 27 y 53 (por ejemplo 0,45 y 0,5) con la PAM de los casos 1–3 en «= o ↓» como límite. Hoy, 27 en 0,5 sola deja la PAM del caso 2 en 0,165 | Repartirlas ya en la IC3b |
| G9 | mejora | 52 en 0,28; 51 en 0,64; 54 en 0,61 | Defendibles en el corazón que falla: receptores β1 desensibilizados (PMID 11527117, ya en la 52) y volumen sistólico casi fijo. Pero el peso es del tema, no del corazón enfermo: también el corazón sano responde poco al simpático en este tema. En los 15 casos no se nota | **Sin cambio.** Anotar para la IC7: el ejercicio en un corazón sano necesita más respuesta inotrópica y cronotrópica; comprobar que llega por las relaciones de la sesión (94–99) y no por la 52 | Un modulador Contractilidad ⊗ 52. Más modelo sin un caso que lo pida |
| G10 | mejora | 236 en 2,75 | Defendible: es una ganancia de bucle, como la 9 de la natremia. El factor 1 + 2,75 × volumen circulante efectivo se anula en −0,36: solo en los casos 2 y 3 y en la descompensada deja de frenar la ADH la natremia baja. Es el «predominance of nonosmotic AVP secretion» de su fuente | **Sin cambio** | — |
| G11 | mejora | 41 en 2,12 · Enfermedad renal → TFG | No es fisiología, es la escala de la rueda, y la satura: 0,3 ya da TFG −0,57 y 0,6 da −0,86; de 0,6 a 1 la rueda casi no hace nada. La tabla pide creatinina «↑↑» con la rueda en 0,6, y la creatinina tiene umbral (−0,3) | **41 a 1,27 y los casos 12 y 14 con la rueda en 1** (antes 0,6). Los valores de los dos casos **no cambian** (2,12 × 0,6 = 1,27 × 1) y la rueda deja de saturar (0,5 → TFG −0,56). Cambiar la tabla de casos de la propuesta | Dejarlo y decir en la ficha que la rueda satura |
| G12 | mejora | 305 en 2,28 · Estenosis aórtica → Poscarga | También satura: con la rueda en 0,4 la poscarga ya es 0,72. Con 1,5 no falla nada y los márgenes son los mismos (poscarga 0,91 a tope; 0,54 con 0,4) | **305 a 1,5** | Dejarla |
| G13 | estilo | 339 y 341 en 0,25; 324 en 0,23 | Correctas. Las dos primeras son la consecuencia del umbral de la 319 (G1). La 324 débil hace que la presión venosa siga sobre todo a la presión de llenado: es defendible (la causa más frecuente de fallo derecho es el izquierdo), y los edemas se leen en el volumen extracelular | **Sin cambio** (con G4 quedan cerca de 0,22 y 0,23) | — |

## 4. Celdas pendientes y otras flechas

| # | Tipo | Dónde | Problema | Opción principal | Alternativa |
| --- | --- | --- | --- | --- | --- |
| G14 | mejora | **[MODELO]** Caso 2 · presión venosa | De acuerdo con la sesión: con las mismas entradas que el caso 12, no puede ser «↑↑» aquí y «↑» allí. En días el volumen extracelular solo va por 0,31: la congestión sistémica todavía se está formando | **«↑»** | «↑↑» en el caso 12 |
| G15 | mejora | **[MODELO]** Caso 5 · presión de llenado y NT-proBNP | De acuerdo: una hipertensión a tope mantenida con la presión de llenado «↑↑» es verosímil. Con G2 sube algo más (0,63) | **«↑ o ↑↑»** en las dos | «↑ o ↑↑» en el caso 6 |
| G16 | mejora | **[MODELO]** Caso 7 · remodelado | De acuerdo. El nodo «Remodelado» es dilatación y fibrosis; lo que hace la sobrecarga de presión es hipertrofia concéntrica, y eso el modelo lo cuenta como rigidez («↑ o ↑↑»). El caso 5 ya tiene el remodelado en «=» por lo mismo | **«= o ↑»** | Relación Estenosis aórtica → Remodelado, con fuente nueva |
| G17 | mejora | **[MODELO]** Caso 2 · gasto «↓» | Caso 1, −0,519 («↓↓»); caso 2, −0,492 («↓»): 0,03 de diferencia a los dos lados de un corte, con 0,019 y 0,008 de margen. Con el daño a tope la reserva de precarga está agotada por diseño (321) y el volumen devuelve muy poco gasto. La lección «el volumen devuelve gasto» la enseña bien el caso 4 (daño 0,4: −0,17 en minutos, −0,11 en días, −0,07 en estable) | **«↓ o ↓↓»** y test nuevo: el gasto en días es mayor que en minutos con el mismo daño (casos 1 y 2, y daño 0,4). Nota del caso 2 (IC5): «…devuelve algo de gasto; con tanto daño, poco. El precio es la congestión» | Dejar «↓» y vivir con el margen |
| G18 | mejora | **[MODELO]** Caso 8 · gasto y perfil | Gasto −0,159: cruza el corte por 0,009 y el perfil sale **«húmedo y frío» en un corazón sano**. La nota dice «el gasto apenas baja» | **Gasto «=»** y perfil esperado **«húmedo y caliente»**. Sale con G4 (prueba: −0,10) | Solo el perfil |
| G19 | mejora | **[MODELO]** Caso 15 · presión de llenado y perfil | Presión de llenado 0,18: «= o ↑» vale, pero el perfil sale **«húmedo y caliente» con la edad sola**, y la nota dice que la edad sola no da insuficiencia cardíaca. En reposo la presión de llenado del mayor sano es normal | **Presión de llenado «=»** y perfil esperado **«seco y caliente»**; 307 hacia 0,16–0,19. Con el caso 5 liberado (G15) cabe: la 304 lleva más rigidez y la 307, menos. Queda justo por diseño (rigidez «↑», ≥ 0,15, y presión de llenado por debajo de 0,15 con la 318 en 0,73–0,77): en la prueba, rigidez 0,16–0,18 y presión de llenado 0,12–0,14. Si la IC3b no consigue 0,02 de margen en las dos, la rigidez del caso 15 pasa a «= o ↑» | No comprobar el perfil del caso 15 y avisar en la ficha |
| G20 | mejora | **[MODELO]** Caso 9 · precarga «↓ o ↓↓» | Con G2 y G4 el ventrículo rígido en fibrilación retiene más volumen (extracelular 0,42) y la precarga se repone: −0,02 a −0,11 en la prueba. Es el mismo argumento de la C31 para el caso 6, que ya es «= o ↓» | **«= o ↓»** | Mantener «↓ o ↓↓» y aceptar que G4 quede más débil |

Con G14–G20 **no queda ninguna celda pendiente**.

## 5. Márgenes y el salto

| # | Tipo | Dónde | Problema | Opción principal | Alternativa |
| --- | --- | --- | --- | --- | --- |
| G21 | mejora | Once celdas a menos de 0,03 de su corte | Ninguna es un error; son frágiles ante cualquier cambio posterior (IC6 añadirá relaciones). Tres se resuelven con la tabla: gasto del caso 2 (G17), presión de llenado y NT-proBNP del caso 6 (G15 libera el 5). Las del caso 4 (precarga 0,485; presión de llenado 0,471; NT-proBNP 0,474) dicen que «compensada» está cerca de «↑↑»: es el precio del salto (G23). El gasto del caso 11 (+0,123, «= o ↓») es coherente con la regla del estado estable: para excretar la sal el riñón tiene que ver las arterias llenas, y el corazón enfermo lo consigue con la precarga en 0,80 | En la IC3b, **margen objetivo 0,03** en el calibrador (hoy 0,04 en la búsqueda, pero la poda lo pierde: podar solo lo que no baje ningún margen de 0,03). Lo que no llegue se lista, como ahora. Prioridad: gasto del caso 1 (en la prueba se queda en −0,50: es la celda más difícil), NT-proBNP del caso 6, presión venosa del caso 9 | Sin objetivo: listar y seguir |
| G22 | mejora | Tope del sodio del caso 11 en 0,957 | El caso **equilibra** en 0,957, a 0,007 del umbral del aviso, tras 25 939 iteraciones (614 ms aquí; en el móvil, bastante más). No es una descompensación que no para: es un equilibrio muy alto que roza el aviso. Cualquier retoque lo deja sin aviso o lo cambia de naturaleza | **204 (Sal → Sodio) de 0,35 a 0,37** en el tema: el caso 11 llega al tope de verdad (sodio 1,00 en 2600–4900 iteraciones) y el caso 13 sigue «seco» (presión de llenado 0,08–0,11). Tests nuevos, con G2, G4 y G5: (a) la sal encima del caso 6 sube la presión de llenado al menos 0,08 y la sal baja la baja; (b) la fibrilación a tope encima de los casos 1, 2, 3, 4 y 11 no sube el gasto ni baja la presión de llenado, en su escala; (c) hipertensión 0,4: gasto por encima de −0,15; (d) sal −1 en un corazón sano: remodelado por debajo de 0,15 | Quitar el tope declarado del caso 11 y bajar el sodio por debajo de 0,90. Más difícil: el volumen extracelular y la presión venosa tienen que seguir «↑↑» |
| G23 | mejora | Salto entre compensada y descompensada (C9) | Hoy: sodio 0,40 con el daño en 0,5, 0,52 con 0,52, 0,79 con 0,54 y tope con 0,55. El objetivo de 0,6–0,7 que puse en la IC1 no cabe sin romper la C5, como dice la sesión. Pero el sitio del salto tiene sentido: es donde la precarga satura (0,71 → 0,86) y la curva de Frank-Starling ya no da más. El caso 4 (0,4) queda a 0,12 del salto. Entre 0,55 y 0,6 hay una zona rara que conviene conocer: sodio a tope con las neurohormonas casi en reposo (renina 0,02) | **Aceptarlo.** Reescribir la regla en la propuesta: «equilibra con holgura hasta 0,5 y llega al tope desde 0,6; el salto está donde la precarga satura». El test queda como está. En la prueba: 0,32 con 0,5; 0,63 con 0,55; tope con 0,6 | Bajar el daño del caso 4 a 0,35. Arrastra los casos 11 y 12 |

## 6. La hipertensión y la natremia no cambian

Comprobado sobre el commit `c5e7fd2`:

- `tests/instantanea.test.ts`, `tests/instantanea-natremia.test.ts`, `tests/temas.test.ts` y `tests/insuficiencia-cardiaca.test.ts`: 78 pasan y 4 se omiten (las pendientes), sin regenerar nada.
- `npm run fuentes`, `npm run fuentes -- natremia` y `npm run fuentes -- insuficiencia-cardiaca` no cambian ningún documento.
- El diff de las fases IC2 e IC3 fuera del tema: `bibliografia.ts` solo añade (107 líneas, ninguna quitada), `fisiologia/index.ts` solo añade `corazon.ts` a la biblioteca, y `motor/` no se toca. Los pesos y umbrales del tema van en `cambios` y en los ajustes.

**Para la IC3b:** el umbral de las 329–331 (G6), la 344 y la 345 van en `corazon.ts`, que solo usa este tema. La 204 y la 63\* cambian como ajuste del tema, no en la biblioteca. Repetir las tres comprobaciones al terminar. Recuentos nuevos: 101 relaciones, 45 nuevas (301–345), con tres moduladores (321, 343 y 344).

## 7. Fuentes nuevas

Todas de PubMed, frase literal en el resumen, cotejadas el 27 nov 2026 con E-utilities y la normalización de `scripts/cotejo.ts`. Ninguna está todavía en `bibliografia.ts`.

| PMID | Artículo | Frase | Para |
| --- | --- | --- | --- |
| 23172838 | Fujimoto et al., Hemodynamic responses to rapid saline loading (Circulation 2013;127:55-62) | «Filling pressures rise significantly with volume loading, even in healthy volunteers. Older women and patients with heart failure with preserved ejection fraction exhibit the largest increases in pulmonary capillary wedge pressure and mean pulmonary arterial pressure.» | 344 (G2); matiz de la 319 (G1) |
| 9316536 | Clark et al., Hemodynamic effects of an irregular sequence of ventricular cycle lengths during atrial fibrillation (J Am Coll Cardiol 1997;30:1039-45) | «An irregular sequence of RR intervals produces adverse hemodynamic consequences that are independent of heart rate.» · «Atrial fibrillation may reduce cardiac output by several possible mechanisms, including loss of the atrial contribution to left ventricular filling, valvular regurgitation, increased ventricular rate or irregular RR intervals.» | 345 (G4) |
| 20234356 | Briet y Schiffrin, Aldosterone: effects on the kidney and cardiovascular system (Nat Rev Nephrol 2010;6:261-73) | «The deleterious effects of aldosterone on the cardiovascular system require concomitant pathophysiological conditions such as a high salt diet, increased oxidative stress, or inflammation.» | Umbral de la 330 y la 329 (G6) |
| 99030 | Mason, Afterload reduction and cardiac performance (Am J Med 1978;65:106-25) | «Thus, vasodilators increase cardiac output (CO) by diminishing peripheral vascular resistance (PVR) and/or decrease increased left ventricular end-diastolic pressure (LVEDP) (ventricular preload) by diminishing venous tone.» | Candidata para la 343 y los vasodilatadores de la IC6 (G7). No entra en `bibliografia.ts` hasta que una relación la use |

Ya en la biblioteca y cotejadas otra vez: 2007704 (Kitzman, para la 344), 36069129 y 29627355 (para la 345). El test «no se repite la misma frase del mismo artículo» obliga a que la 344 y la 345 lleven como frase propia las de Fujimoto y Clark, y citen las otras solo por su PMID, como se hizo con la 64\* (C17).

## 8. Qué debe tener en cuenta la IC4 (vista «corazón»)

Con el modelo como queda (los valores entre paréntesis son de hoy; con la IC3b cambian poco):

1. **El tamaño del ventrículo es la precarga**, y va de −0,43 (fibrilación en un corazón sano) a +0,94 (caso 3). En la FE conservada es algo menor de lo normal (−0,17), no mayor: el dibujo no debe agrandarlo. La dilatación crónica entra también por la precarga (327): no hace falta otra propiedad para el tamaño.
2. **La presión de llenado vive en la aurícula izquierda** y no sigue al tamaño del ventrículo: 0,57 con el ventrículo pequeño del caso 5 y 0,07 con el ventrículo algo lleno del caso 13 (umbral de la 319). El dibujo tiene que poder enseñar «ventrículo normal o pequeño, aurícula tensa» y «ventrículo algo grande, aurícula normal».
3. **El grosor de la pared no puede ser la rigidez sin más** (C43a, confirmado): el caso 3 tiene rigidez 0,26 con la pared adelgazada, porque le llega del remodelado (328). Regla que propongo para la tabla «valor → propiedad visual»: grosor = rigidez que no viene del remodelado (rigidez − 0,3 × remodelado, sin bajar de 0); fibrosis (trama) = remodelado.
4. **La poscarga no se dibuja como vasoconstricción.** En los casos 1–3 la resistencia sube (0,42–0,49) y la poscarga se queda en 0,03, porque sigue a la PAM. Las arterias se dibujan con la resistencia; la válvula, con la rueda de estenosis; la poscarga solo se ve en la estenosis (0,98) y en la hipertensión (0,20).
5. **El perfil hemodinámico** (presión de llenado, gasto) de los 15 casos hoy: 1 (0,32, −0,52), 2 (0,55, −0,49), 3 (0,85, −0,62), 4 (0,47, −0,07), 5 (0,57, −0,37), 6 (0,52, −0,32), 7 (0,57, −0,08), 8 (0,36, −0,16), 9 (0,74, −0,36), 10 (0,37, −0,08), 11 (0,72, +0,12), 12 (0,54, −0,04), 13 (0,07, +0,24), 14 (0,01, +0,06), 15 (0,18, −0,03). Tres avisos: (a) casi todo cae en «húmedo»: la escala del eje de congestión tiene que separar bien 0,3, 0,5 y 0,8, porque la lección está en cuánto; (b) hoy los casos 5, 6 y 9 salen «fríos» y el 8 y el 15 cruzan un corte por centésimas (G5, G18, G19): diseñar con los valores de la IC3b; (c) el punto cruza los cortes de forma continua: la etiqueta no debería saltar con una centésima (una franja de «límite» alrededor de 0,15 ayudaría).
6. **«Seco y frío» sí existe ya**: sal muy baja en un corazón sano (G24). El plano necesita los cuatro cuadrantes desde la primera versión.
7. **Venas y congestión sin líquido.** En minutos el volumen extracelular es 0 y la precarga del caso 1 es 0,40: viene del ventrículo que se vacía peor (316) y de la venoconstricción (342, simpático 0,49). Si la vista dibuja las venas, su calibre sale del simpático, no del volumen.
8. **La presión venosa casi repite a la presión de llenado** (324 débil): 0,62 frente a 0,85 en el caso 3, 0,10 frente a 0,07 en el 13. Los edemas se enseñan con el volumen extracelular, no con ella.
9. **La TFG baja en casi todos los casos y la creatinina no** (umbral de −0,3): caso 4, TFG −0,31 y creatinina 0,02. Si la vista o la lista enseñan la TFG, hay que explicar que la creatinina tarda en subir.
10. **Avisos de tope.** Solo los declaran los casos 3 (agua y sodio) y 11 (sodio). Entre el daño 0,55 y 0,6 el sodio llega al tope con las neurohormonas casi en reposo; con el daño en 0,4, la estenosis en 0,5 lleva al tope. La vista tiene que poder enseñar «edemas a tope» con el perfil «caliente».
11. **Rendimiento.** Cerca del salto el motor tarda más: 9600 iteraciones con el daño en 0,54 y 25 939 en el caso 11 (0,2–0,6 s aquí). Con G22 el caso 11 baja a unas 4000. Al arrastrar una rueda en el móvil, simular al soltar o con un retardo, no en cada movimiento.
12. **«Días» es la escala peor resuelta** (G3): sus valores dependen algo de la amortiguación. No enseñar en la vista diferencias finas entre «días» y «estable».

## 9. Orden de aplicación para la IC3b y pesos del prototipo

1. **Tabla de casos** (G11, G14–G20): caso 2, presión venosa «↑» y gasto «↓ o ↓↓»; caso 5, presión de llenado y NT-proBNP «↑ o ↑↑»; caso 7, remodelado «= o ↑»; caso 8, gasto «=»; caso 9, precarga «= o ↓»; caso 15, presión de llenado «=»; casos 12 y 14, enfermedad renal en 1. Perfil esperado nuevo: caso 8, húmedo y caliente; caso 15, seco y caliente. Se quitan los cuatro `pendientes`.
2. **Estructura** (G2, G4, G6): 344 y 345 en `corazon.ts` con sus fuentes en `bibliografia.ts`; umbral 0,25 en 329, 330 y 331.
3. **Pesos de partida** (G5, G7, G11, G12, G22): 340 en 0,15; 343 en 1,2; 41 en 1,27; 305 en 1,5; 204 en 0,37; 309 en 0,13; 320 en 0,3.
4. **Recalibrar** con margen objetivo 0,03 (G21) y los objetivos de G5 y G22 dentro del calibrador.
5. **Tests nuevos** (G3, G17, G22) y recuentos (apartado 6). **Documentos:** `calibracion.md` (G1, G3, G7), propuesta (G23, G24), `fuentes.md` regenerado, cotejo.

Pesos con los que el prototipo pasa las 296 celdas y los objetivos (una de las tres semillas; no están podados ni redondeados con criterio: son un punto de partida, no la calibración):

23 = 1 · 27 = 0,25 · 28 = 1,2 · 28 por debajo de 0 = 0,65 · 34 = 0,66 · 36 = 1,28 · 41 = 1,27 · 51 = 0,53 · 52 = 0,3 · 53 = 0,68 · 54 = 0,66 · 55 = 1,19 · 56\* = 1,51 · 63\* por debajo de 0 = 0,82 · 77\* = 0,52 y 1,3 por debajo de 0 · 204 = 0,38 · 212 = 1,08 · 213 = 0,55 · 224 = 1,24 · 236 = 2,92 · 303 = 1,3 · 304 = 1,07 · 305 = 1,45 · 306 = 0,63 · 307 = 0,16 · 309 = 0,12 · 311 = 0,29 · 312 = 0,56 · 317 = 0,52 · 318 = 0,73 · 319 = 1,4 · 320 = 0,25 · 321 = 1,2 · 323 = 0,53 · 324 = 0,21 · 325 = 0,51 · 332 = 0,9 · 333 = 0,33 · 334 = 0,46 · 335 = 0,12 · 339 = 0,22 · 340 = 0,15 · 341 = 0,23 · 342 = 0,45 · 343 = 1,3 · 344 = 1,38 · 345 = 0,37. Los demás, como en `calibracion.ts`.

Con ellos: las reglas de la v0.2 que comprobé se cumplen (C5; C11: gasto −0,079 con remodelado y −0,062 sin él con el daño en 0,4; la fibrilación cae peor en el ventrículo rígido: presión de llenado 0,32 frente a 0,80), el máximo es de 4088 iteraciones y el modelo converge con amortiguación 0,1, 0,2 y 0,3. Márgenes por debajo de 0,03 que quedaron: gasto del caso 1 (−0,502), NT-proBNP del caso 6 (0,507), rigidez del caso 15 (0,159), presión venosa de los casos 1 y 9, simpático del caso 5.

## 10. Textos que corregir

| # | Tipo | Dónde | Problema | Opción principal | Alternativa |
| --- | --- | --- | --- | --- | --- |
| G24 | estilo | Textos de la propuesta y de `calibracion.md` | (a) «Ninguna rueda de IC1 da seco y frío»: la sal muy baja sí (falta de volumen). (b) La regla del salto habla de 0,6 y 0,7–0,8. (c) Motivo de la 343, «por construcción» y «el paso no cambia nada» (G1, G3, G7). (d) La nota del caso 2 (G17) | (a) «Seco y frío: con la sal muy baja (falta de volumen) y, en la IC6, con el diurético de más»; el test «ninguna rueda da seco y frío» pasa a llamarse «ningún caso de la tabla da seco y frío». (b) Como en G23. (c) y (d) Como en sus decisiones | — |

## Decisiones

La coordinadora aplica las opciones principales. Los cambios de modelo que conviene que Edu conozca:

| # | Decisión | Recomendación |
| --- | --- | --- |
| 1 | Umbral 0,15 en la 319: se queda (G1) | Sí |
| 2 | Modulador nuevo 344: en el ventrículo rígido el volumen se convierte en presión (G2) | Sí |
| 3 | Relación nueva 345: la fibrilación resta gasto sin pasar por el volumen; 309 y 320 más débiles (G4) | Sí |
| 4 | 340 a 0,15 para que la hipertensión sola no quede «fría» (G5) | Sí |
| 5 | Remodelado por neurohormonas solo desde 0,25 (G6) | Sí |
| 6 | 343 de 2,4 a 1,2 (G7); 41 a 1,27 con los casos 12 y 14 en 1 (G11); 305 a 1,5 (G12); 204 a 0,37 (G22) | Sí |
| 7 | Las tres celdas pendientes, como recomendó la sesión (G14–G16) | Sí |
| 8 | Flechas: gasto del caso 2 «↓ o ↓↓», gasto del caso 8 «=», presión de llenado del caso 15 «=», precarga del caso 9 «= o ↓» (G17–G20) | Sí |
| 9 | El salto, en 0,5–0,6 (G23) | Sí |
| 10 | Amortiguación 0,15, con test de banda (G3) | Sí |

## Límites de esta revisión

- La calibración de prueba es corta y no está podada: demuestra que las opciones principales caben juntas, no qué pesos son los mejores. El gasto del caso 1 se queda en el corte (−0,50) en las tres semillas: la IC3b tendrá que darle margen o listarlo.
- Los cuatro fallos de estructura salieron de barrer parejas de ruedas. No he barrido tríos ni todas las parejas: puede haber más. Los tests nuevos de G22 vigilan los que encontré.
- No he probado un diurético ni un vasodilatador de verdad (no existen hasta la IC6): lo del vasodilatador es quitar la 27 y la 53 a mano.
- Una primera versión de la prueba llevaba la poscarga colgada de la resistencia en vez de la PAM. La descarté: con la estructura de hoy, bajar la presión ya devuelve gasto (G7), y el cambio no mejoraba nada.
- He leído los resúmenes de PubMed, no los textos completos. La 331 queda sin frase propia para su umbral (G6).
- No he revisado fichas ni vista, que no existen todavía.

## Cambio de sesión

La IC3b (aplicar G1–G24 y recalibrar) es trabajo de calibración: **Opus 5.5**, como la IC3. La IC4 (diseño de la vista «corazón») va en el **modo diseño de claude.ai**, con el apartado 8 de este documento en el encargo y con los valores de la IC3b, no los de hoy. Los textos de las fichas (IC5) vuelven a **Fable 5.2 en una sesión aparte**.
