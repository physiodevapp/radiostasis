# Natremia — Revisión de Fable 5.2 de la propuesta de la N6 (tratamientos)

25 nov 2026 · revisión fisiológica, de fuentes y de casos de `docs/natremia/propuesta-n6.md` (v0.1, borrador de Opus 5.5). No se ha tocado código, datos ni tests: este documento es lo único que cambia. **Lo marcado [MODELO] necesita el visto bueno de Edu.**

## Resumen

- **La idea es buena y el motor la aguanta.** «Horas» como tratamiento sobre un paciente ya enfermo funciona, y la lección central sale: la misma subida de la natremia encoge la célula adaptada y no la que no lo está.
- **Seis cosas del borrador no salen como están escritas** (comprobado con el motor):
  1. La **248** (asa) empuja al revés: con ella el asa baja la natremia igual o más que la tiazida.
  2. La **249** y la **250** como «bloquea» cambian el caso 3 sin tratamiento. Tienen que ser «modula».
  3. Los **sueros en estado estable** llevan el sodio al tope. Con el salino 0,9 % el SIADH sale *corregido*: lo contrario de la lección. Los sueros solo valen en «Horas».
  4. El **salino 0,9 %** con 237 = 238 baja la natremia de una persona sana. La 237 tiene que ser la 238 dividida por 1,21.
  5. **«Sin tratamiento, "Horas" da lo mismo que la partida»** solo es verdad en la partida crónica. En la aguda la enfermedad sigue avanzando.
  6. El **caso 30** (insuficiencia cardíaca con asa) no cabe en estado estable: o no se mueve del tope o salta al tope contrario.
- **Lo que sí sale solo:** el salino 0,9 % no mejora el SIADH y sí la hipovolemia (apaga la ADH y sale orina diluida); la desmopresina lo frena; la sed del vaptán; la tiazida con polidipsia; el vaptán sube más deprisa que la urea.
- **Fuentes:** las 22 frases del borrador están literalmente en PubMed. F1–F4 tienen frase (apartado 3).
- **Retiro mi B6.** Con «Horas» como escala de tratamiento, «Días» puede seguir siendo la hiponatremia de menos de 48 h, sin adaptar (R1).
- **Propongo 20 decisiones** (R1–R20), al final.

## Cómo lo he comprobado

Prototipo desechable fuera del repositorio, con el motor real: una copia de `src/motor/motor.ts` sin cambios (solo exporta `compilar` y `sumaEntradas`), el modelo actual de la natremia con la 227 por debajo de 0 en 1,35 y la 229 en 1, los 8 tratamientos como nodos `farmaco` y las relaciones 237–250 con las intensidades del borrador. «Horas» la he escrito como dice el borrador: partida sin tratamientos, acumuladores integrados un horizonte corto, y las relaciones de estado estable con el valor de partida de su origen (el modo `congelada` de la sesión de ejercicio). Los números entre paréntesis son valores del modelo (−1 a +1). No son una calibración: son para ver qué sale solo y qué no.

Los 14 casos sin tratamiento dan exactamente lo mismo con el modelo ampliado (diferencia 0), salvo con la 249 y la 250 como «bloquea» (R6). Las frases están cotejadas con E-utilities contra el resumen de PubMed.

## 1. La escala «Horas»

### 1.1 El diseño es correcto (P2)

Tratamiento sobre un paciente ya enfermo, con lo lento congelado: es lo que pasa en el cuerpo. Los osmolitos orgánicos no vuelven en horas (PMID 8096428 y 2056123; las frases del borrador lo dicen). Dos precisiones:

- **La regla congela las cuatro relaciones de estado estable**, no solo la 228 y la 229: también la 75 (el «escape» de la ADH) y la 66. Está bien: ninguna cambia en horas. Conviene escribirlo.
- **En la partida aguda esas cuatro tienen que estar apagadas**, como en «Días». Si actúan congeladas, la partida ya no coincide con «Días».

### 1.2 Partida aguda: desde «Días» (P9). Retiro B6 [MODELO]

En la revisión del cerebro propuse (B6) estudiar que «Días» tuviera adaptación parcial y que la célula sin adaptar pasara a «Horas». Con el diseño de la N6 ya no hace falta:

- «Horas» no enseña cómo empieza la enfermedad, sino cómo responde al tratamiento. La hiponatremia recién instaurada sigue en «Días».
- «Días» como «menos de 48 h, sin adaptar» coincide con la definición clínica («Symptomatic acute hyponatraemia (< 48 h)», PMID 19769706).
- La parte rápida de la adaptación (electrolitos, en horas) ya está recogida en la 227 a 1,35: el cerebro se hincha menos que una célula ideal.
- No hay que tocar los textos aprobados (T21, T38).

**Principal:** partida aguda = «Días», como en el borrador; B6 queda retirada. **Alternativa:** la del borrador («Minutos» con los acumuladores de «Días»): da lo mismo, porque en «Días» la 228 y la 229 ya están apagadas. No aporta nada.

### 1.3 En la partida aguda la enfermedad sigue [MODELO]

El borrador dice: «Sin ningún tratamiento, "Horas" da lo mismo que la partida». En la partida crónica es verdad (diferencia 0,000003). En la aguda no: «Días» no es un equilibrio y los acumuladores siguen. SIADH agudo sin tratar, tras el horizonte de «Horas»: natremia de −0,46 a −0,59 y célula de 0,57 a 0,65.

Es fisiología correcta (unas horas después, un SIADH agudo está peor). Pero hay que decidir con qué se compara:

- **Principal:** aceptarlo y decirlo. En la partida aguda, la interfaz y los tests comparan con «las mismas horas sin tratar», no con la partida. Texto: «sin tratamiento, sigue empeorando».
- **Alternativa:** que la partida aguda sea «Días» con el horizonte acortado, de modo que «Días» más «Horas» sume el horizonte de «Días». Más limpio de comparar, más raro de explicar.

### 1.4 El horizonte y qué significa «dosis plena» [MODELO]

Con el horizonte que sugiere el borrador (una cuarta parte de «Días», 0,11) y los sueros en «Fuerte» y «Moderada» (1 y 0,6), en «Horas» no pasa casi nada: hipertónico a dosis plena en el SIADH crónico, natremia de −0,58 a −0,53; ningún aviso.

Motivo: una enfermedad tarda días en instaurarse y un suero actúa en horas. Sus flujos no son comparables. Los nombres «débil, moderada, fuerte» no sirven para los sueros.

**Propuesta:**

- **Fijar el horizonte con el vaptán**, que no tiene intensidad libre (es un bloqueo). Con 0,2, SIADH crónico con vaptán a dosis plena: natremia de −0,58 a −0,31, célula −0,11. Con 0,11: −0,46 y +0,06. Con 0,22: −0,28 y −0,16.
- **«Horas» = las primeras 24 horas.** Es la unidad del límite de corrección («within the first 24 hours», PMID 35852524). Horizonte de partida: **0,2** (algo menos de la mitad de «Días»).
- **Calibrar los sueros para ese horizonte:** la dosis plena es la que sobrecorrige; la dosis baja, la que corrige bien.

Con horizonte 0,2, la 239 en 4 y la 240 en 1,2 (SIADH crónico, partida −0,58 y célula +0,19):

| Hipertónico | Natremia | Célula del cerebro | Aviso |
| --- | --- | --- | --- |
| 0,3 | −0,47 «↓» | +0,09 «=» | No |
| 0,5 | −0,40 «↓» | −0,01 «=» | No |
| 1 | −0,18 «↓» | −0,29 «↓» | **Sí** |
| 1, partida aguda | −0,19 «↓» | +0,28 «↑» (sin tratar, +0,65) | No |

La lección central sale: misma natremia final (−0,18 y −0,19), célula encogida en la crónica e hinchada, pero menos, en la aguda.

### 1.5 Los sueros, solo en «Horas» [MODELO]

Con flujos de ese tamaño, un suero mantenido en «Días» o en estado estable no tiene sentido, y ya con las intensidades del borrador rompe la regla de los topes:

- Caso 19 en estado estable (SIADH con salino 0,9 %, 237 = 238 = 0,6): sodio corporal 1,00 (tope), volumen extracelular 0,91 y **natremia +0,09 «=»**. El SIADH sale corregido por un artefacto del tope. La lección es la contraria.
- Caso 31 (salino solo, estado estable): sodio 1,00 (tope), natremia +0,19 «↑».

**Principal:** las relaciones de los sueros (237–240) solo actúan en «Horas» (`tiempo: 'horas'`, `hasta: 'horas'`) y sus ruedas se desactivan en las demás escalas con una nota («un suero se pone unas horas»). **Alternativa:** dejarlas actuar en «Días» con otra intensidad; complica y no enseña nada nuevo.

### 1.6 Lo que el motor necesita (para la N6b)

- `'horas'` en el orden de las escalas, entre «minutos» y «días», y relaciones que actúan solo en ella.
- Las relaciones que salen de un fármaco no tienen «tono normal» (R6).
- La hipertensión no pasa por nada de esto; la instantánea lo vigila.

## 2. Las relaciones 237–250

| # | Veredicto | Qué cambiar |
| --- | --- | --- |
| 237, 238 | **Cambiar** [MODELO] | 237 = 238 / 1,21. Ver 2.1. Solo en «Horas» |
| 239, 240 | **Aceptables** | Proporción 0,3 correcta (154 / 513). Intensidad para «Horas» (del orden de 4 y 1,2). La 240 es aritmética: comparte frase con la 239 |
| 241 | **Bien** | Bloquear la 13 con su tono normal es lo correcto: se bebe menos de lo normal, con o sin sed. Ver 2.2 |
| 242 | **Bien; el máximo, a 0,6** | Con 0,8, el SIADH con vaptán en estado estable se pasa a natremia «↑». Ver 2.3 |
| 243 | **Sobra** | La sed sale sola. Ver 2.3 |
| 244 | **Bien; intensidad = la de la 11** | Con 1,26, la diabetes insípida central queda exactamente normal. Ver 2.4 |
| 245 | **Bien** | Entre 0,3 y 0,6. Ver 2.5 |
| 246 | **Bien** | Es el mismo mecanismo que la 221 y es el que hace la lección. Ver 2.6 |
| 247 | **Opcional** | Ayuda al caso 27, pero hace que la tiazida sola baje la natremia. Ver 2.6 |
| 248 | **Cambiar de tipo** [MODELO] | De «modula la 11» a suma: asa → reabsorción de agua (−). Ver 2.7 |
| 249 | **Cambiar de tipo** [MODELO] | De «bloquea» a «modula» (−, 1). Ver 2.8 |
| 250 | **Cambiar de tipo** [MODELO] | De «bloquea» a «modula» (−, 0,8). Ver 2.8 |
| 82–85 | **Bien** | La 84 no puede pasar de 1 más o menos: con 1,6 el asa sola lleva el sodio al tope (−1,00) |

### 2.1 Salino 0,9 %: la 237 no puede ser igual a la 238

En el modelo, la natremia es sodio menos 1,21 × agua (207 y 208). Un líquido que suma lo mismo a los dos **baja** la natremia. Persona sana con salino 0,9 % en «Horas», 237 = 238: natremia −0,11. Con 237 = 238 / 1,21: 0,00.

La convención isotónica dice que un líquido igual al plasma no cambia la natremia. Para que se cumpla con la 208 calibrada, el agua del suero tiene que pesar 1 / 1,21 de su sodio. El control (caso 31: sano con salino, natremia «=») lo vigila.

### 2.2 Restricción hídrica

SIADH en estado estable: natremia de −0,58 a −0,38 «↓»; célula «=»; diuresis −0,64; orina 0,50. En «Horas» apenas mueve (−0,58 a −0,50): es lenta, como en la clínica. Persona sana con restricción: natremia +0,21 «↑» y sed «↑↑». Coherente.

### 2.3 Vaptán

- **Sed sin la 243.** SIADH con vaptán en estado estable, sin la 243: sed +0,60 «↑↑». Sale de «se orina lo que se bebe»: con la diuresis alta, el equilibrio exige beber más. La 243 no hace falta y, además, baja la natremia (más sed, más agua).
- **Máximo de la 242.** SIADH con vaptán a dosis plena, estado estable:

| Máximo | Natremia | Sed | Diuresis |
| --- | --- | --- | --- |
| 0,5 | 0,00 «=» | 0,00 | 0,00 (anula exactamente la ADH del SIADH) |
| **0,6** | +0,08 «=» | +0,25 «↑» | +0,22 «↑» |
| 0,8 | +0,21 «↑» | +0,60 «↑↑» | +0,52 «↑↑» |

Con 0,6 sale lo que dice el caso 22 («= o ↓», sed «↑», diuresis «↑»).

- **Vaptán con desmopresina** (250 como «modula»): igual que el vaptán solo. Bien.

### 2.4 Desmopresina

El modelo suma la desmopresina a la ADH propia (11 + 244). Consecuencias:

| 244 | Diabetes insípida central, dosis plena | Polidipsia con desmopresina, «Días» | Persona sana |
| --- | --- | --- | --- |
| 1 (borrador) | Natremia +0,08; sed «↑», diuresis «↑», orina «↓»: se queda corta | −0,60 «↓↓»; célula 0,66 | −0,20 «↓» |
| **1,26 (= la 11)** | **Todo 0,00** | −0,68 «↓↓»; célula 0,70; diuresis y orina «=» | −0,26 «↓» |
| 2,5 | −0,57 «↓↓»: como un SIADH. Con dosis 0,5, normal | −0,82; diuresis «↓↓», orina «↑↑» | −0,62 «↓↓» |

**Principal:** 244 = intensidad de la 11 (hoy 1,26), con un test que las ate: «dosis plena = sustitución completa». El caso 24 sale exacto. **Alternativa:** 2,5 («dosis plena = antidiuresis máxima»): enseña la sobredosis, pero la dosis plena en la diabetes insípida da hiponatremia grave y el caso 24 pasa a dosis 0,5.

Con la principal, en la polidipsia con desmopresina la diuresis y la orina salen «=». Es **inadecuadamente normal** (en el caso 4 son «↑↑» y «↓↓»): encaja con la regla de las flechas y es buena lección. Hay que cambiar las celdas del caso 26 (apartado 5).

### 2.5 Urea

SIADH crónico, horizonte 0,2: con la 245 en 0,6, natremia de −0,58 a −0,44 (vaptán: −0,31). En estado estable, −0,31 «↓». Con 0,3: −0,51 y −0,46. La urea sube menos que el vaptán en «Horas» con cualquier valor entre 0,3 y 0,6; la proporción de 1 a 5 de PMID 38652561 no hay que forzarla (es un estudio retrospectivo).

La diuresis del caso 23 en estado estable sale «↓» (−0,24 con 0,6): más que sin tratar (−0,39), menos que una persona sana. La celda «↑» solo vale en «Horas» (+0,17).

### 2.6 Tiazida

Estado estable, natremia:

| 246 / 247 | Tiazida sola | Con edad (caso 27) | Con polidipsia 0,5 (caso 28) |
| --- | --- | --- | --- |
| 0 / 0 | −0,05 | −0,08 | −0,21 |
| 0,5 / 0 | −0,08 «=» | −0,12 «=» | −0,33 «↓» |
| 0,5 / 0,3 (borrador) | −0,16 «↓» | −0,20 «↓» | −0,37 «↓» |
| 0,9 / 0 | −0,15 (justa) | −0,22 «↓» | −0,76 «↓↓» |

Polidipsia 0,5 sola: −0,09 «=».

- **La 246 hace la lección:** la misma polidipsia pasa de «=» a «↓» o «↓↓» con la tiazida. Bien diseñada.
- **La edad pesa poco** (0,04–0,07). El caso 27 depende de la 247 o de una 246 alta.
- **Objetivo que propongo para la calibración** [MODELO]: tiazida sola «=» (la mayoría de quienes la toman no tienen hiponatremia), con edad «= o ↓», con polidipsia «↓ o ↓↓». La 247 solo si hace falta para el caso 27, y pequeña.
- **Sodio urinario en estado estable: «=»**, no «↑» (−0,02 a −0,11). Es la regla del estado estable: se excreta lo que se come. En «Días» sí sale «↑» (+0,16). La «ADH no osmótica» que dice el borrador no llega a actuar: el volumen circulante (−0,18) no pasa el umbral de la 63 (−0,2).

### 2.7 Asa: la 248 del borrador va al revés

La 248 como «modula la 11» multiplica el efecto de la ADH. Con la ADH normal no hace nada. Con la ADH frenada (lo que pasa cuando baja la natremia) **reduce la dilución** de la orina: empuja hacia la hiponatremia.

| 248 | Natremia | Osm. urinaria | Diuresis |
| --- | --- | --- | --- |
| Sin 248 | −0,14 | −0,12 | +0,09 |
| Modula la 11, 0,5 (borrador) | **−0,17 «↓»** | −0,09 «=» | +0,07 |
| **Suma, asa → reabsorción de agua (−), 0,3** | **−0,05 «=»** | −0,20 «↓» | +0,17 «↑» |
| Suma, 0,5 | +0,01 «=» | −0,26 «↓» | +0,23 «↑» |

Con el borrador, el asa da la misma hiponatremia que la tiazida (−0,17 frente a −0,16) y no baja la osmolaridad urinaria: la lección 4 no sale.

**Principal:** 248 = suma, asa → reabsorción de agua (−), minutos, intensidad de partida 0,3. Cumple todo el caso 29. Tiene mejor fuente que la del borrador: el asa «promote a negative water balance» (PMID 40328519, ya en la tabla) y rompe el gradiente (F3). **Alternativa:** bloqueo de la 11 «solo exceso»: es más fiel («no concentra aunque haya ADH»), pero con la ADH normal no hace nada y el caso 29 sigue en «↓».

El contraste con la tiazida sale mejor en pareja: con polidipsia 0,5, tiazida −0,33 «↓» y asa −0,24 (248 en 0,3) o −0,18 (en 0,5).

### 2.8 249 y 250: «modula», no «bloquea»

El motor trata el origen de una relación bloqueada como algo con tono normal si no es una causa: lo ve como (1 + x)(1 − b) − 1. Un fármaco a dosis 0 con la relación bloqueada del todo se ve como −1. Resultado con la 249 como «bloquea»: en la diabetes insípida nefrogénica **sin desmopresina**, la 244 resta reabsorción de agua (−0,85 a −0,98 en el caso 3 en «Días»). Cambia un caso sin tratamiento.

**Principal:** 249 = diabetes insípida nefrogénica modula la 244 (−, 1); 250 = vaptán modula la 244 (−, 0,8). Comprobado: los 14 casos, idénticos; nefrogénica con desmopresina = sin ella; vaptán con desmopresina = vaptán solo. **Alternativa:** cambiar el motor para que un fármaco no tenga tono normal; hay que comprobar que la hipertensión no bloquea ninguna relación que salga de un fármaco.

### 2.9 «Lo que el modelo ya hace solo»

Horizonte 0,2; 237 = 4,13 y 238 = 5 (demasiado para ese horizonte: sirve para ver el sentido).

| Afirmación del borrador | ¿Sale? | Qué da el motor |
| --- | --- | --- |
| Salino 0,9 % en la hipovolemia: se apaga la ADH, sale orina diluida y la natremia sube | **Sí, pero poco** | Vómitos crónicos, dosis 0,5: volumen circulante de −0,51 a −0,13; ADH de +0,20 a −0,57; diuresis +0,48; orina −0,51; natremia de −0,46 a −0,38. La célula no llega a encogerse (+0,05): **no hay aviso** |
| Salino 0,9 % en el SIADH: no mejora o baja | **Sí, en «Horas»; no en estado estable** | «Horas» (horizonte 0,11): natremia −0,58 → −0,58; sodio urinario «↑↑»; volumen extracelular «↑↑». En estado estable, artefacto del tope (1.5) |
| Tiazida: hiponatremia, más en el mayor y si se bebe mucho | **Sí con polidipsia; poco con la edad** | 2.6 |
| Asa: la natremia apenas cambia | **No con la 248 del borrador; sí con la suma** | 2.7 |

Dos más que salen solas y el borrador no lista: la desmopresina frena la diuresis del caso 20 (diuresis +0,60 → +0,17; natremia −0,31 → −0,48) y el hipertónico en el SIADH se pierde en parte por la orina (sodio urinario «↑↑»).

## 3. Fuentes

### 3.1 Las frases del borrador

Las 22 están literalmente en el resumen de PubMed (E-utilities, 25 nov 2026; espacios y entidades normalizados). Todas respaldan lo que dicen, con estos matices:

- **240:** la frase es la de la 239. La proporción es aritmética (513 frente a 154 mmol/L): supuesto de cálculo, como la tabla de Boyle–van 't Hoff.
- **250:** necesita las dos frases: el vaptán es antagonista V2 (17105757) y la desmopresina es «specific for AVP receptor 2» (38693275).
- **Caso 19:** hay una frase más directa que la de 20935451: «Worsening of hyponatremia may result from parenteral isotonic fluid administration» (PMID 23229664, resumen en inglés de un artículo en italiano).
- **Caso 20:** añadir «saline infusion and water diuresis are 2 common factors underlying the overcorrection of hyponatremia» (PMID 42812502).
- **38652561** (vaptán frente a urea) es un estudio retrospectivo: vale para «sube antes», no para una proporción.
- **30948456** (P4) es observacional y de pacientes críticos adultos. Ver 4.2.

### 3.2 F1–F4

| # | PMID | Cita | Frase literal (resumen) |
| --- | --- | --- | --- |
| F1 | [35852524](https://pubmed.ncbi.nlm.nih.gov/35852524/) | Adrogué HJ, Tucker BM, Madias NE. Diagnosis and Management of Hyponatremia: A Review. JAMA. 2022 | «US and European guidelines recommend treating severely symptomatic hyponatremia with bolus hypertonic saline to reverse hyponatremic encephalopathy by increasing the serum sodium level by 4 mEq/L to 6 mEq/L within 1 to 2 hours but by no more than 10 mEq/L (correction limit) within the first 24 hours.» |
| F1 | [12861122](https://pubmed.ncbi.nlm.nih.gov/12861122/) | Treatment of symptomatic hyponatremia. 2003 | «When patients are overtreated, neurologic damage can be prevented by relowering the serum sodium (SNa) so that the daily increase in SNa remains below 10 mmol/L/24 hours.» |
| F2 | [23905047](https://pubmed.ncbi.nlm.nih.gov/23905047/) | Vaptans and hyponatremia in critical patients. 2012 | «While hypovolaemic hyponatremia needs to be corrected with the replacement of the lost extracellular fluid by isotonic saline, euvolaemic (SIADH) and hypervolaemic hyponatremia (oedematous states like decompensated heart failure, liver cirrhosis, i.e.) are treated by restriction of fluid intake, loop diuretics and hypertonic saline.» |
| F2 | [28806046](https://pubmed.ncbi.nlm.nih.gov/28806046/) | Electrolytes: Sodium Disorders. 2017 | «Hypovolemic hyponatremia is managed by rehydration with isotonic saline.» |
| F3 | [11961000](https://pubmed.ncbi.nlm.nih.gov/11961000/) | Low tonicity mediates a downregulation of cyclooxygenase-1 expression by furosemide… 2002 (rata) | «This effect could be related to the breakdown of the papillary osmotic gradient induced by loop diuretics.» |
| F3 | [24482024](https://pubmed.ncbi.nlm.nih.gov/24482024/) | Draining the edema: a new role for aquaretics? 2014 | «urine in nephrotic patients is typically highly concentrated (unless urinary concentrating ability is impaired by loop diuretics)» |
| F4 | [28967192](https://pubmed.ncbi.nlm.nih.gov/28967192/) | Polyuria-polydipsia syndrome: a diagnostic challenge. 2018 | «nephrogenic DI caused by renal insensitivity to AVP action» |
| F4 | [41631218](https://pubmed.ncbi.nlm.nih.gov/41631218/) | An Unusual Case of Lithium-Induced Nephrogenic Diabetes Insipidus. 2025 (caso clínico) | «no response to desmopressin excluded central diabetes insipidus (CDI) and supported nephrogenic diabetes insipidus (NDI)» |

Avisos:

- **Autores y revista.** Solo he copiado título, año y frase del resumen. La cita completa (autores, revista, páginas) hay que tomarla de PubMed al añadirlas a la bibliografía, y pasar `npm run cotejar`: mi cotejo normaliza espacios y el del proyecto es el que manda.
- **F1:** la frase de 35852524 respalda «10 mEq/L en las primeras 24 horas» y «guías europea y estadounidense». Hay revisiones recientes que hablan de 8 («Current guidelines recommend limiting sodium correction to ≤8 mmol/L per 24 hours», PMID 41589540). El texto del aviso puede decir «unos 10 mmol/L».
- **F3:** la frase del mecanismo es de rata y la otra lo dice de pasada. Con la 248 como suma (2.7), la frase principal pasa a ser la de 40328519 («promote a negative water balance») y estas dos apoyan.
- **F4:** hay casos de nefrogénica adquirida que responden en parte a dosis altas («patients with non-hereditary nephrogenic DI may have partial rather than complete resistance to ADH», PMID 34235046). La rueda a tope es la forma completa: una frase en la ficha.

### 3.3 Fuente nueva para el aviso

El riesgo depende de lo baja que estaba la natremia: «initial serum sodium ≤ 105 meq/L [aOR 10.3, 95% confidence interval (CI) 3.3-32.3], initial serum potassium < 3.0 meq/L (aOR 3.4, 95% CI 1.2-9.3), and history of alcohol abuse (aOR 3.9, 95% CI 1.7-8.8)» (PMID [42946956](https://pubmed.ncbi.nlm.nih.gov/42946956/), 2026, casos y controles). Sirve para R12.

## 4. Los avisos

### 4.1 Corrección rápida de la hiponatremia (P3)

**De acuerdo con el umbral en el volumen de la célula.** Es el mecanismo, no depende de mmol/L y trata sola la partida aguda: sin osmolitos soltados, la célula no baja de su tamaño salvo que la natremia se pase de lo normal.

Equivale a un umbral de subida. Con la 227 en 1,35 y la 229 en 1, la célula llega a −0,15 cuando la osmolaridad ha subido:

| Partida crónica | Osmolaridad de partida | Subida que dispara el aviso |
| --- | --- | --- |
| SIADH (caso 1) | −0,57 | 0,26 |
| Vómitos (caso 6) | −0,47 | 0,22 |
| Polidipsia (caso 4) | −0,31 | 0,17 |

Si «↓↓» (−0,5) son unos 20 mmol/L por debajo de lo normal, 0,26 son unos 10 mmol/L. No lo he calibrado (los mmol/L llegan en la N8), pero el orden de magnitud coincide con el límite de las guías.

**Un defecto:** el aviso salta antes cuanto más leve es la hiponatremia. El riesgo real va al revés (3.3). Polidipsia crónica (natremia −0,29) con hipertónico 0,5 (239 en 6): natremia normal y célula −0,37: aviso.

- **Principal [MODELO]:** el mismo umbral, con dos niveles según la partida: **«riesgo»** si la natremia de partida es «↓↓»; **«precaución»** si es «↓» («la subida ha sido rápida; el riesgo de desmielinización es bajo con natremias poco bajas»). El motor ya tiene los dos niveles en los avisos.
- **Alternativa:** un solo aviso y la gradación en el texto.

La alternativa del borrador (umbral de subida de la natremia) da casi lo mismo, pero habría que apagarla a mano en la partida aguda. Mejor el volumen.

### 4.2 Hipernatremia corregida deprisa (P4)

**De acuerdo: sin aviso.** La frase de 30948456 lo respalda, con sus límites (observacional, adultos críticos). Pero hoy la pregunta casi no se puede plantear: «Horas» solo añade tratamientos y ninguno da agua. Ver R15.

Si se añade «Agua libre», la célula adaptada a una hipernatremia crónica se hinchará en el dibujo al corregir deprisa. Entonces conviene una **nota**, no un aviso: «En adultos no se ha visto daño por corregir deprisa; en niños se recomienda bajar despacio». La segunda mitad no tiene frase cotejada: supuesto, o buscarla.

## 5. Los casos 15–33

«Sale» = con el prototipo y los cambios de los apartados 1 y 2. Los casos en «Horas» comparan con la partida (crónica) o con las mismas horas sin tratar (aguda).

| Caso | Veredicto | Qué cambiar |
| --- | --- | --- |
| 15 SIADH con restricción | **Sale** | Diuresis «↓ o ↓↓» (−0,64). Orina «↑ o ↑↑» (0,50, justa) |
| 16 SIADH crónico, hipertónico 1 | **Sale** con la calibración de 1.4 | Natremia «↓ o =»; célula «↓»; aviso |
| 17 SIADH crónico, hipertónico 0,3 | **Sale** | Natremia «↓» (sube desde «↓↓»), no «↓ o ↓↓»; célula «=» |
| 18 SIADH agudo, hipertónico 1 | **Cambiar celda** | Célula «= o ↑» (menos que sin tratar), no «=»: +0,28 frente a +0,65 |
| 19 SIADH con salino 0,9 % | **Solo en «Horas»** | Quitar el estado estable (1.5). Natremia «↓↓» (igual que la partida); célula «↑»; sodio urinario «↑↑»; orina «↑» (0,30), no «↑↑» |
| 20 Vómitos con salino 0,9 % | **Cambiar** [MODELO] | El aviso no sale sin pesos irreales. Natremia «↓» (sube respecto a la partida); célula «=»; volumen circulante «= o ↓»; ADH «↓ o ↓↓»; diuresis «↑ o ↑↑»; orina «↓ o ↓↓»; **aviso: no exigirlo** |
| 21 Vómitos con salino y desmopresina | **Sale** | Como comparación con el 20: natremia más baja y diuresis menor que en el 20 |
| 22 SIADH con vaptán | **Sale**; aviso justo | «Horas»: natremia «↓», célula «=» (−0,11 con horizonte 0,2). **No exigir el aviso.** Estado estable con la 242 en 0,6: natremia «=», sed «↑», diuresis «↑», orina «↓» |
| 23 SIADH con urea | **Cambiar celda** | Diuresis en estado estable «↓ o =»; «↑» solo en «Horas». Añadir: sube menos que el caso 22 en «Horas» (comparación numérica) |
| 24 Diabetes insípida central con desmopresina | **Sale exacto** con la 244 = la 11 | Sin cambios |
| 25 Nefrogénica con desmopresina | **Sale** con la 249 como «modula» | Añadir: igual que el caso 3 (comparación numérica) |
| 26 Polidipsia con desmopresina | **Cambiar** [MODELO] | Enseñarlo en «Días» (no hay equilibrio real: es una intoxicación por agua). «Días»: natremia «↓↓», célula «↑↑», diuresis «=», orina «=» (inadecuadamente normales). Quitar el estado estable o dejar solo natremia «↓ o ↓↓» |
| 27 Tiazida en el mayor | **Cambiar celdas** | Natremia «= o ↓». Sodio urinario «=» en estado estable («↑» en «Días»). Orina «=» o «↓», no «↑». Lo demás sale (volumen extracelular «↓», potasio «↓») |
| 28 Tiazida con polidipsia | **Sale** | Natremia «↓ o ↓↓». Añadir: más baja que la polidipsia 0,5 sola (−0,09) |
| 29 Asa | **Sale** con la 248 como suma | Sin cambios |
| 30 Insuficiencia cardíaca con asa | **Cambiar de escala** [MODELO] | En estado estable el caso 7 está en el tope: con la 84 en 0,8 no se mueve (tampoco en «Horas» crónica) y con 1,6 el asa sola hunde el sodio a −1. En «Horas», partida aguda: volumen extracelular 0,51 frente a 0,59 sin asa. Celda: «menor que sin asa» (comparación numérica), natremia «↓». Si no convence, quitar el caso |
| 31 Control: salino solo | **Pasar a «Horas»** | Natremia «=» (vigila 2.1), volumen extracelular «↑ o ↑↑», sodio urinario «↑↑» |
| 32 Control: hipertónico solo | **Pasar a «Horas»** | Natremia «↑», célula «↓», sed «↑ o ↑↑», ADH «↑». Con dosis 0,5 y la 239 en 6: +0,24 y −0,23 |
| 33 Control: vaptán solo | **Sale** | Natremia «= o ↑», sed «↑ o ↑↑», diuresis «↑ o ↑↑» |

### Casos que propongo añadir [MODELO]

| Caso | Por qué | Lo que da el prototipo |
| --- | --- | --- |
| 34. Control: desmopresina sola (estado estable) | Enseña el efecto adverso de la frase de 38693275 y vigila la 244 | Natremia −0,26 «↓», ADH «↓↓», sed «↓» |
| 35. Asa con polidipsia 0,5 (estado estable) | Pareja del 28: la lección 4 se ve mejor aquí que con los fármacos solos | −0,24 (tiazida, −0,33) |
| 36. Polidipsia crónica con hipertónico 0,5 («Horas») | Hiponatremia leve corregida del todo: el nivel «precaución» del aviso (4.1) | Natremia +0,04, célula −0,37 (239 en 6) |

### Casos que sobran

Ninguno. El 19 pierde su mitad de estado estable y el 26 la suya.

### P5: «Agua libre» [MODELO]

No es tan simple como dice el borrador. En el caso 10 la falta de agua es un drenaje constante (la 67, con 2,68): un tratamiento que solo suma agua tiene que superar ese drenaje. Con la 251 en 3,5, la natremia del caso 10 pasa de +0,83 a +0,76; con 6, a +0,58; y esa misma dosis en una persona sana da una intoxicación por agua (−0,64, célula +0,68). El tratamiento real de la falta de agua es devolver el acceso, y «Horas» no puede quitar una causa.

- **Principal:** no añadirla en la N6. Anotar en «Límites» que «Horas» no trata la hipernatremia y que se enseña girando el acceso al agua. Con eso, P4 queda sin objeto.
- **Alternativa:** añadir T7 con una intensidad por encima del drenaje de la 67 y un aviso de «tope» declarado; necesita su propia calibración y la nota de 4.2.

### P1: lo que queda fuera

De acuerdo. Añadiría a la lista de fuera, dicho en una ficha: **hidrocortisona** (el tratamiento de la insuficiencia suprarrenal no es el suero) y **comer** (el tratamiento de la dieta pobre en solutos es dar solutos; ya se hace quitando la rueda).

## 6. Decisiones para Edu

| # | Decisión | Mi recomendación |
| --- | --- | --- |
| R1 | **P9 y B6** [MODELO]: partida aguda desde «Días»; retirar la B6 de la revisión del cerebro | **Sí.** «Días» sigue siendo «menos de 48 h, sin adaptar» |
| R2 | **«Horas» congela las cuatro relaciones de estado estable** (66, 75, 228, 229) en la partida crónica y las apaga en la aguda | **Sí** |
| R3 | **Partida aguda** [MODELO]: la enfermedad sigue avanzando en «Horas». Comparar con «las mismas horas sin tratar» (principal) o acortar la partida (alternativa) | **Principal** |
| R4 | **Horizonte de «Horas»** [MODELO]: de partida 0,2, fijado con el vaptán; «Horas» = primeras 24 h | **Sí** |
| R5 | **Sueros solo en «Horas»** [MODELO] (237–240), con intensidades calibradas para ese horizonte | **Sí.** En estado estable tocan el tope y dan la lección contraria |
| R6 | **249 y 250 como «modula»** [MODELO], no «bloquea» | **Sí.** Como «bloquea» cambian el caso 3 |
| R7 | **237 = 238 / 1,21** [MODELO] | **Sí.** Si no, el salino baja la natremia de una persona sana |
| R8 | **248 como suma** [MODELO]: asa → reabsorción de agua (−), 0,3 | **Sí.** La del borrador va al revés |
| R9 | **244 = intensidad de la 11** [MODELO] (dosis plena = sustitución completa), con un test que las ate. Alternativa: 2,5 | **Principal** |
| R10 | **242: máximo 0,6**; **243 fuera** (P6) | **Sí** |
| R11 | **247** (P6): solo si la calibración la necesita para el caso 27. Objetivo: tiazida sola «=» | **Sí** |
| R12 | **Aviso** (P3) [MODELO]: umbral en el volumen de la célula, con dos niveles según la natremia de partida («riesgo» si «↓↓», «precaución» si «↓») | **Sí** |
| R13 | **Texto del aviso:** «unos 10 mmol/L en las primeras 24 horas» con PMID 35852524 | **Sí** |
| R14 | **P4:** sin aviso al corregir deprisa la hipernatremia | **Sí.** Si hay «Agua libre», una nota |
| R15 | **P5** [MODELO]: no añadir «Agua libre» en la N6 (principal) o añadirla con calibración propia (alternativa) | **Principal** |
| R16 | **Casos 19, 31 y 32** solo en «Horas»; **26** en «Días»; **30** en «Horas» (partida aguda) con comparación numérica, o fuera | **Sí** |
| R17 | **Casos 20 y 22:** no exigir el aviso | **Sí.** Que lo decida la calibración |
| R18 | **Celdas** de los casos 15, 17, 18, 23 y 27 (apartado 5) | **Sí** |
| R19 | **Casos nuevos 34–36** [MODELO] | **Sí** |
| R20 | **P7, fuentes:** añadir a la bibliografía 35852524, 23905047, 28806046, 11961000, 24482024, 28967192, 41631218, 23229664 y 42946956, y cotejarlas | **Sí.** Con ellas, ninguna relación queda sin frase; la 240 y la proporción de la 237 son aritmética (supuesto) |

**Sesión y modelo.** Tras las decisiones de Edu, la N6b (motor, datos, tests y calibración) es de Opus 5.5, como dice el plan. Pediría volver a verme dos cosas, en sesión corta: la tabla de la calibración de «Horas» (horizonte e intensidades de los sueros) y los textos de las fichas y del aviso. Si se elige alguna alternativa (R3, R9, R15), antes de programarla.
