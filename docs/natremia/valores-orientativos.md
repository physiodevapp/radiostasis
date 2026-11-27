# Valores orientativos de la natremia (fase N8)

Fase N8 (uso docente), primera parte: búsqueda de fuentes y propuesta. Es el equivalente, para la natremia, del punto 5 de la fase 6 de la hipertensión (`docs/valores-orientativos.md`, revisado por Fable 5.2 en `docs/revision-valores-fable.md`). **Solo documento: no cambia el modelo, ni el código, ni los tests.** Las anclas las valida Edu; los rótulos y la nota se revisan con Fable 5.2 en una sesión aparte.

Fecha: 27 nov 2026 · rama `n8-uso-docente` · modelo de la natremia completo (`natremia`, con tratamientos y ejercicio), casos 1–48.

## Resumen

- **Misma capa que en la hipertensión.** Una tabla de traducción, como datos del tema (`Tema.valores.orientativos`, hoy vacía en `src/temas/natremia/tema.ts`), de la escala del modelo (−1 a 1) a valores clínicos, con cinco anclas por analito (v = −1, −0,5, 0, +0,5, +1) e interpolación lineal (`src/motor/valores.ts`). El motor no se toca.
- **Ocho analitos**, los del panel de la natremia (`panelAnalitica`): natremia, osmolaridad plasmática efectiva, osmolaridad urinaria, sodio urinario, potasio, creatinina, diuresis y renina.
  - **Con cifra:** natremia, osmolaridad plasmática, potasio y creatinina.
  - **Con banda:** osmolaridad urinaria, sodio urinario, diuresis y renina. En las dos primeras, el intervalo solo aparece donde hay un corte con fuente: «< 100 mOsm/kg» y «< 30 / > 30 mmol/L».
  - **Sin traducción:** ADH, aldosterona, sed, volumen extracelular y circulante, agua y sodio corporales, célula del cerebro y sudor. O no se miden en la analítica o no tienen una cifra útil.
- **Recomendación principal (V1): las mismas anclas que la hipertensión** en los cinco analitos que comparten los dos temas (natremia 120 · 130 · 140 · 146 · 160; osmolaridad 245 · 265 · 285 · 297 · 325; potasio, creatinina, diuresis y renina, iguales). Con ellas, las cifras de la natremia caen cerca de lo publicado en las lecciones que se pueden comparar:
  - SIADH ≈ 128 mmol/L (publicado: mediana 127, IQR 126–129);
  - SIADH con restricción hídrica, +4 (publicado: +4, IQR 2–6, a los 30 días);
  - SIADH con vaptán, +5 en «Horas» (publicado: +5,05 a las 12 h);
  - maratón bebiendo de más ≈ 135 y ultra ≈ 133 (definición del estudio de Boston: ≤ 135);
  - diabetes insípida con agua ≈ 144 (alto-normal, como se describe);
  - falta de agua en el mayor ≈ 156–158 (hipernatremia, sin llegar a grave, > 160).
- **Riesgo principal: el aviso de corrección rápida y la cifra se contradicen.** El aviso mira la célula del cerebro, no los mmol/L. Con estas anclas salta con subidas de **≈ 4–6 mmol/L** en 24 h: «riesgo» desde ≈ +6 en el SIADH y la insuficiencia suprarrenal, y «precaución» desde ≈ +4. Su texto dice que las guías limitan la subida «a unos 10 mmol/L». A dosis plena el SIADH sí sube ≈ +10 (caso 16). Ninguna ancla lo arregla sin estropear el SIADH (haría falta −0,5 ≈ 123 mmol/L). Es una decisión de modelo (V3).
- **Fuentes:** 44 frases literales de 38 artículos de PubMed, **todas cotejadas** con E-utilities el 27 nov 2026 (43 en el resumen y 1 en el texto completo de PubMed Central). Quedan **pendientes para Edu**, sin frase, los rangos normales de la renina y la creatinina, el «< 20 mmol/L» clásico del sodio urinario, la frecuencia de la hiperpotasemia en la insuficiencia suprarrenal del adulto y la diuresis por hora.
- **Preguntas para Edu: V1–V10**, al final, con la opción recomendada.

## Cómo se ha trabajado

1. Se leyeron `docs/valores-orientativos.md`, `docs/revision-valores-fable.md`, `src/temas/hipertension/valores.ts` y `src/motor/valores.ts` (anclas, bandas, tope y redondeo). En la natremia se leyeron `src/temas/natremia/` (panel, avisos, casos 1–48), «Límites conocidos» de `docs/natremia/propuesta-modelo.md` y el apartado 4.1 de `docs/natremia/revision-n6-fable.md`.
2. Se ejecutó `simular()` sobre los 48 casos, cada uno en su escala y con su partida, con un script tsx temporal que no queda en el repositorio. Cada valor se tradujo con `traducir()` y las anclas propuestas: ver «Comprobación caso a caso».
3. Se barrieron las 8 ruedas de tratamiento (de 0,05 en 0,05) sobre 8 partidas crónicas para ver con qué subida en mmol/L salta el aviso de corrección rápida: ver «El aviso de corrección rápida».
4. Las fuentes se buscaron en PubMed (conector y E-utilities). Cada frase se cotejó con un script equivalente a `scripts/cotejar.ts`: misma normalización, resumen de PubMed y, si no está ahí, texto completo de PubMed Central. Las 44 están. Ver «Fuentes».
   - **Aviso para cuando estas frases entren en el repositorio:** `scripts/cotejar.ts` normaliza la frase con la misma función que el XML, y esa función borra todo lo que parece una etiqueta (`<[^>]+>`). Una frase con «<» y luego «>», como «(Na+ <135 mmol·L-1) and hypernatremia (Na+ >145», pierde el trozo de en medio y no se encuentra, o se coteja mutilada. Hay que escapar `<` y `>` (como `&lt;` y `&gt;`) antes de normalizar la frase. Le pasa a 4 de las 44 de este documento. No se ha tocado el script.

## Qué se traduce

| Nodo | Analito | ¿Se traduce? | Modo propuesto | Motivo |
| --- | --- | --- | --- | --- |
| `natremia` | Sodio plasmático | Sí | Cifra (paso 1 mmol/L) | Es el indicador del tema; las lecciones son cifras (< 135, < 125, > 145, subida en 24 h) |
| `osmP` | Osmolaridad plasmática efectiva (tonicidad) | Sí | Cifra (paso 5 mOsm/kg) | Separa la hiponatremia hipotónica (< 275) de la hiperglucemia (> 300) |
| `osmU` | Osmolaridad urinaria | Sí | Banda; intervalo solo en «muy diluida» (≈ < 100) | El corte de 100 es la lección. El resto depende de lo que se bebe |
| `sodioU` | Sodio urinario (muestra aislada) | Sí | Banda; intervalo en «muy bajo» (< 30) y en la banda normal (> 30) (U6 y Z5 de la N8c) | El corte de 30 es la lección. El valor absoluto depende de la sal y del agua |
| `potasio` | Potasio plasmático | Sí | Cifra (paso 0,1) | Igual que en la hipertensión |
| `creatinina` | Creatinina plasmática | Sí | Cifra (paso 0,1; por debajo de −0,15, «normal») | Igual que en la hipertensión |
| `diuresis` | Diuresis | Sí | Banda (en «Horas», sin intervalo: V6) | Igual que en la hipertensión |
| `renina` | Actividad de renina plasmática | Sí | Banda | Igual que en la hipertensión |
| `adh` | ADH | No | Flecha | No se mide en la práctica; la copeptina, que la sustituye, no tiene un rango que sirva aquí |
| `aldo` | Aldosterona | No (no está en el panel) | Flecha | Si Edu la añade al panel, mismas bandas que en la hipertensión |
| `vec`, `vce`, `agua`, `sodio`, `volCerebro`, `sed`, `sudor` | — | No | Flecha o dibujo | No son analitos. El sodio del sudor va como texto fijo en la ficha (V8) |
| Glucosa (rueda «Hiperglucemia») | — | No es un nodo | Texto de la ficha (V8) | La rueda no tiene cifra; la corrección de 2,4 mmol/L por cada 100 mg/dL va como dato |

## Tabla principal (propuesta, opción A de V1)

Interpolación lineal entre anclas. En el tope de escala (|v| ≥ 0,95) se usa el ancla del extremo con «≥» o «≤», como en la hipertensión (corrección 11 de Fable).

| Analito | Unidad | Rango normal (adulto) | −1 | −0,5 | 0 | +0,5 | +1 | Bandas (de ↓↓ a ↑↑) | Fuentes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Natremia | mmol/L | 135–145 | 120 | 130 | 140 | 146 | 160 | — | [1] [2] [3] [4] |
| Osmolaridad plasmática efectiva | mOsm/kg | 275–295 | 245 | 265 | 285 | 297 | 325 | — | [13] [15] [34] [35] |
| Osmolaridad urinaria | mOsm/kg | 50–1200 (según lo que se beba) | (100) | (250) | (600) | (800) | (1000) | muy diluida (≈ < 100) · diluida · intermedia · concentrada · muy concentrada | [14] [15] [18] [19] [20] [21] [23] |
| Sodio urinario | mmol/L | Sin rango normal: depende de la sal y del agua | (10) | (20) | (50) | (100) | (150) | muy bajo (< 30) · bajo · normal (> 30) · alto · muy alto | [15] [16] [17] |
| Potasio | mmol/L | 3,5–5,0 | 2,5 | 3,0 | 4,2 | 5,5 | 6,5 | — | [27] [28] [29] [30] |
| Creatinina | mg/dL | ≈ 0,6–1,2 (**pendiente**) | 0,4 | 0,6 | 0,9 | 1,5 | 3,0 | — | [31] |
| Diuresis | mL/día | ≈ 800–2000 | (400) | (800) | (1500) | (3000) | (6000) | oliguria (< 500) · escasa (≈ 500–800) · normal (≈ 800–2000) · abundante (≈ 2000–3000) · poliuria (> 3000) | [23] [24] |
| Renina (ARP) | ng/mL/h | ≈ 0,5–3 (**pendiente**) | (0,1) | (0,3) | (1,5) | (5) | (15) | muy suprimida (< 0,2) · suprimida (≈ 0,2–0,5) · normal (≈ 0,5–3) · alta (≈ 3–10) · muy alta (> 10) | `docs/valores-orientativos.md` |

Entre paréntesis, las anclas de los analitos en modo banda: no se muestran (como en la hipertensión, corrección 12 de Fable). Las bandas se eligen con los umbrales de las flechas: «muy» hasta −0,5, la siguiente hasta −0,15, «normal» o «intermedia» hasta 0,15, la siguiente hasta 0,5 y «muy» por encima.

### Notas por analito

**Natremia.**
- Rango 135–145; hiponatremia < 135 [1]; leve 130–134, moderada 125–129 y profunda < 125 [2]; hipernatremia > 145, grave > 160 [3].
- Anclas de la hipertensión, validadas por Edu el 17 nov 2026. −0,5 = 130 (donde acaba la leve) y −1 = 120 (profunda; en Boston, «crítica» ≤ 120 [8]). +0,5 = 146 (empieza la hipernatremia) y +1 = 160 (empieza la grave).
- **«↑↑» empieza justo donde empieza la hipernatremia** (146 > 145). En la hipertensión el 146 se eligió por la sal; aquí, además, cuadra con la definición. Así la flecha y la cifra dicen lo mismo: «↑» es normal-alta (142–146) y «↑↑» es hipernatremia.
- **«↓» empieza en 137, dentro de lo normal** (v = −0,15). Afecta al ejercicio: ver V2.
- **Lo que no es.** El modelo resta el agua del sodio; no calcula el cociente de Edelman («Límites conocidos» de la propuesta). La cifra es una traducción de la flecha, no un cálculo de mmol/L. Por eso no se extrapola y se redondea a 1 mmol/L con «≈».

**Osmolaridad plasmática efectiva.**
- En la natremia el nodo es la **tonicidad**: sale de la natremia y de la glucosa, sin la urea (explicación del nodo en `src/temas/natremia/index.ts`). Las anclas de la hipertensión (≈ 2 × Na + 5) cuadran con la natremia cuando no hay glucosa.
- Corte del SIADH: < 275 mOsm/kg [13]. El SIADH sale en ≈ 260 y la polidipsia en ≈ 275 (en el borde).
- **En la hiperglucemia las dos cifras se separan a propósito:** natremia ≈ 135 y osmolaridad ≈ 300. Es la lección (hiponatremia no hipotónica [15]). En el estado hiperosmolar, la osmolaridad efectiva > 300 es el criterio más sensible [34], y el clásico es > 320 con glucosa > 600 mg/dL [35]. El modelo no llega a 320: la rueda a tope es una hiperglucemia, no un estado hiperosmolar.
- Aclaración propuesta para la ficha: «tonicidad: la osmolaridad que mueve agua; la urea cuenta en la que mide el laboratorio, pero no mueve agua».

**Osmolaridad urinaria.**
- El «normal» va de 50 a 1200 según lo que se beba (fuente de la hipertensión). En sanos que beben poco, 879 (705–996); con 1,5 L más al día, 384 [23].
- **El corte de 100 es la lección.** Con una sobrecarga de agua, sanos y polidípsicos bajan de 100 [19] [20]. En la dieta pobre en solutos la orina está «al máximo de dilución» [22]. En el SIADH, > 100 ya es inadecuado [13] [14] [15].
- **Matiz que conviene enseñar:** en la polidipsia ingresada con hiponatremia profunda, la mediana fue 167 (105–184) [21]. El corte clínico combinado es < 200 con copeptina baja [18]. «< 100» es la orina de la sobrecarga de agua, no la de todos los polidípsicos. Aclaración propuesta: «< 100 es la orina más diluida posible; en la polidipsia de larga evolución puede quedar algo por encima».
- **Por qué banda y no cifra:** en el SIADH la orina está concentrada para un plasma diluido, no en términos absolutos (igual que en la hipertensión). Con cifra, el SIADH saldría en ≈ 690 mOsm/kg (anclas 50 · 100 · 500 · 800 · 1100). Es posible, pero hace creer que el criterio es «muy concentrada».
- En la polidipsia, la diabetes insípida, la dieta pobre en solutos y el vaptán en «Horas», la banda dice «muy diluida (≈ < 100 mOsm/kg)».

**Sodio urinario.**
- No tiene rango normal: en una muestra aislada depende de la sal y del agua que se toman. Se interpreta con el volumen.
- **Cortes de la lección:**
  - < 30 mmol/L sugiere hipovolemia y respuesta al salino [17];
  - > 30 en el SIADH [16]; algunos textos dicen > 40 [15];
  - en el SIADH grave puede pasar de 130 [17].
- Propuesta de bandas: «muy bajo (< 30 mmol/L)» · «bajo» · «normal» · «alto (> 30 mmol/L)» · «muy alto (> 30 mmol/L)». Las dos centrales van sin intervalo: no hay fuente y el valor depende de la dieta.
- Los vómitos, la insuficiencia cardíaca y la dieta pobre en solutos salen «muy bajo (< 30)». El SIADH sale «alto (> 30)» en estado estable y «muy alto (> 30)» en días. La insuficiencia suprarrenal sale «normal», y en días «muy alto».
- **Riesgo:** la polidipsia, la diabetes insípida y la dieta baja en sal salen «bajo» (−0,44 a −0,47, casi «muy bajo»). Es correcto, porque la orina diluida lleva poco sodio por litro, pero en el algoritmo se lee como hipovolemia. Lo dice la aclaración propuesta: «en una orina muy diluida el sodio por litro también es bajo; se mira junto con la osmolaridad urinaria».
- El «< 20 mmol/L» clásico de la hipovolemia **no tiene frase cotejada** (pendiente). Solo se encontró en un caso de terlipresina, con una frase que no sirve.

**Potasio.**
- Hipopotasemia < 3,5 e hiperpotasemia > 5,0 [27]; leve 3,0–3,5, moderada 2,5–3,0 y grave < 2,5 [28]. Anclas de la hipertensión.
- Tiazida ≈ 3,4, asa ≈ 3,6, vómitos ≈ 3,7 (3,2 sin agua) e insuficiencia cardíaca con asa ≈ 3,2. La insuficiencia suprarrenal sale en ≈ 5,3: suele dar hiperpotasemia o un potasio normal [29]. En niños, hiperpotasemia en el 32,7 % [30]; **en adultos no hay cifra cotejada** (pendiente).
- El modelo no hace entrar ni salir el potasio de las células («Límites conocidos»). En la hiperglucemia, la cifra (≈ 4,3) no dice nada del potasio del cuerpo; la ficha ya lo avisa.

**Creatinina.** Anclas de la hipertensión. KDIGO 1: subida ≥ 0,3 mg/dL o 1,5–1,9 veces la basal [31]. Vómitos ≈ 1,4, insuficiencia cardíaca ≈ 1,4, suprarrenal ≈ 1,3, calor sin beber ≈ 1,3 (prerrenal). El rango normal sigue **pendiente** (como en la hipertensión).

**Diuresis.**
- Bandas de la hipertensión. En la poliuria hipotónica, > 50 mL/kg en 24 h con orina < 800 mOsm/kg [24]. Diabetes insípida, polidipsia e hiperglucemia salen «poliuria (> 3000)».
- **Riesgo en «Horas»:** la unidad es mL/día y el ejercicio dura unas horas. «Oliguria (< 500 mL/día)» en una maratón (casos 37, 40, 41, 46–48) se lee como un fracaso renal. Ver V6.

**Renina.** Bandas de la hipertensión, con la misma advertencia: rangos **pendientes** de comprobar con el laboratorio de Edu. Vómitos, insuficiencia cardíaca y suprarrenal: «muy alta (> 10)»; sal alta: «suprimida».

## Cómo se traduce el valor del modelo a mmol/L

1. **Una tabla por analito, en datos del tema** (`src/temas/natremia/valores.ts`, como en la hipertensión), con su nota fija (`notaValores`) y la opción desactivada por defecto en Ajustes. El motor no cambia.
2. **Interpolación lineal entre cinco anclas**, sin extrapolar. En el tope de escala, el ancla del extremo con «≥/≤».
3. **Redondeo honesto:** «≈ 128 mmol/L» (paso 1), «≈ 260 mOsm/kg» (paso 5). Nunca decimales en la natremia.
4. **Lo que dice la nota** (propuesta para revisar con Fable): «El simulador calcula la natremia como sodio menos agua, en flechas. Con esta opción, cada flecha se traduce a una cifra típica para hacerse una idea del orden de magnitud. No es el valor de un paciente, ni sirve para calcular cuánto corregir: el límite de subida en 24 horas se decide con la natremia medida».
5. **En «Horas», partida y final** («≈ 128 → ≈ 138 mmol/L»), porque la lección es la subida. Si se muestra la diferencia («sube ≈ 10»), hay que decidir antes el aviso (V3).
6. **Por qué no más precisión:**
   - el modelo suma y resta, no divide;
   - las intensidades están calibradas para que pasen las flechas de 48 casos, no para que salgan mmol/L;
   - el mismo v puede ser 135 o 137 según el ancla que se elija, y eso cambia si es hiponatremia o no.

   Mostrar «≈» y bandas donde el valor depende del laboratorio o de la dieta es la forma de no prometer lo que el simulador no hace.

## El aviso de corrección rápida (pendiente de la N8 desde la R12)

En la N6 Fable estimó que, si «↓↓» son unos 20 mmol/L por debajo de lo normal, la subida de 0,26 que dispara el aviso en el SIADH equivale a unos 10 mmol/L (`revision-n6-fable.md`, 4.1). **Con las anclas propuestas, «↓↓» (−0,5) son 10 mmol/L por debajo, no 20**, así que la equivalencia se queda en la mitad.

Barrido de dosis (de 0,05 en 0,05) sobre partidas crónicas; entre paréntesis, la rueda de la causa. «Salta en» es la primera dosis con aviso; las subidas se calculan con las anclas A (−0,5 = 130) y B (−0,5 = 128).

| Partida crónica | Natremia de partida (A) | Tratamiento | Salta en | Nivel | Subida al saltar (A / B) | Dosis plena: subida (A / B) |
| --- | --- | --- | --- | --- | --- | --- |
| SIADH (1) | ≈ 128 | Salino hipertónico | 0,65 | riesgo | +6 / +7 | +10 / +11 (caso 16) |
| SIADH (1) | ≈ 128 | Vaptán | — | — | — | +5 / +5 (caso 22) |
| SIADH (1) | ≈ 128 | Urea | — | — | — | +3 / +3 (caso 23) |
| SIADH (0,5) | ≈ 134 | Salino hipertónico | 0,35 | precaución | +4 / +4 | +9 / +10 |
| SIADH (0,5) | ≈ 134 | Vaptán | 0,60 | precaución | +4 / +4 | +5 / +6 |
| Vómitos (1) | ≈ 131 | Salino hipertónico | 0,45 | precaución | +5 / +6 | +11 / +13 |
| Polidipsia (1) | ≈ 134 | Salino hipertónico | 0,35 | precaución | +4 / +4 | +8 / +10 |
| Polidipsia (1) | ≈ 134 | Restricción hídrica | 0,60 | precaución | +4 / +4 | +6 / +7 |
| Insuficiencia suprarrenal (1) | ≈ 129 | Salino hipertónico | 0,50 | riesgo | +6 / +6 | +12 / +13 |
| Hiperglucemia (1) | ≈ 135 | Salino hipertónico | 0,70 | precaución | +7 / +8 | +9 / +10 |
| Persona sana (caso 32) | ≈ 140 | Salino hipertónico | — (partida «=») | — | — | +5 / +5, sin aviso |

Lo que dice la tabla:

1. **A dosis plena las cifras son razonables.** El SIADH con hipertónico sube ≈ 10 (el límite de las guías [9]) y salta «riesgo». El vaptán sube ≈ 5 (publicado: 5,05 a las 12 h [7]) y no salta.
2. **El aviso salta antes de la cifra del texto.** Con el hipertónico al 0,65 en el SIADH, la pantalla diría «≈ 128 → ≈ 134» y «Corrección demasiado rápida… las guías limitan la subida a unos 10 mmol/L, y a 8 si el riesgo es alto». Un estudiante ve que 6 es menos que 8 y que 10. Y una natremia de 128 no es de riesgo alto: el riesgo alto se da en ≤ 105, con alcoholismo, desnutrición, hepatopatía o hipopotasemia [10].
3. **La causa es del aviso, no de las anclas.** El aviso mira la célula (≤ −0,15), que se encoge antes de lo que la natremia sube. Para que +0,30 fueran 10 mmol/L, −0,5 tendría que ser ≈ 123, y el SIADH saldría en ≈ 121 (publicado: 127 [4]).
4. **La partida sin hiponatremia no avisa**, aunque suba ≈ 5 (caso 32). Es lo que se decidió (R12–R14): el aviso es de la hiponatremia crónica.

Opciones en V3.

## Comprobación caso a caso

Los 48 casos, cada uno en su escala y con su partida, traducidos con las anclas y bandas propuestas.
- **Actualizada el 27 nov 2026 (N8c)** con los rótulos que enseña la aplicación tras la U6, la U7 y la Z5 de `revision-n8c-fable.md`: en el sodio urinario, «normal (> 30)» en la banda normal y «alto» y «muy alto» sin intervalo; en las filas de «Horas», la diuresis solo con la palabra («muy escasa», «escasa», «normal», «abundante», «muy abundante»). Las cifras no cambian.
- «Na (A)» es la natremia con −0,5 = 130 (opción recomendada en V1) y «Na (B)», con −0,5 = 128 (alternativa de V2). El resto de columnas es igual con A y con B.
- En «Horas», la última columna dice si salta el aviso (riesgo, precaución o ejercicio), la natremia de partida y cuánto sube o baja en 24 h con cada ancla.
- Los valores del modelo (v) salen de `simular()` sobre `natremia`, con la rama en el commit `4398fe5`.

| Caso | Escala | Na (A) | Na (B) | Osm P | Osm U | Na orina | K | Creat. | Diuresis | Renina | En «Horas» |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 · SIADH | estable | ≈ 128 | ≈ 127 | ≈ 260 | concentrada | alto | ≈ 4,2 | ≈ 0,9 | escasa (≈ 500–800) | normal (≈ 0,5–3) |  |
| 1 · SIADH | días | ≈ 131 | ≈ 129 | ≈ 265 | muy concentrada | muy alto | ≈ 4,2 | ≈ 0,9 | oliguria (< 500) | normal (≈ 0,5–3) |  |
| 2 · Diabetes insípida central | estable | ≈ 144 | ≈ 144 | ≈ 295 | muy diluida (≈ < 100) | bajo | ≈ 4,2 | ≈ 0,9 | poliuria (> 3000) | normal (≈ 0,5–3) |  |
| 2 · Diabetes insípida central (sin agua) | días | ≈ 156 | ≈ 156 | ≈ 310 | muy diluida (≈ < 100) | muy bajo (< 30) | ≈ 4,0 | ≈ 1,1 | poliuria (> 3000) | alta (≈ 3–10) |  |
| 3 · Diabetes insípida nefrogénica | estable | ≈ 144 | ≈ 144 | ≈ 295 | muy diluida (≈ < 100) | bajo | ≈ 4,2 | ≈ 0,9 | poliuria (> 3000) | normal (≈ 0,5–3) |  |
| 4 · Polidipsia primaria | estable | ≈ 134 | ≈ 133 | ≈ 275 | muy diluida (≈ < 100) | bajo | ≈ 4,2 | ≈ 0,9 | poliuria (> 3000) | normal (≈ 0,5–3) |  |
| 4 · Polidipsia primaria | días | ≈ 134 | ≈ 133 | ≈ 270 | muy diluida (≈ < 100) | bajo | ≈ 4,2 | ≈ 0,9 | poliuria (> 3000) | normal (≈ 0,5–3) |  |
| 5 · Dieta pobre en solutos con mucha bebida | estable | ≈ 128 | ≈ 127 | ≈ 260 | muy diluida (≈ < 100) | muy bajo (< 30) | ≈ 4,2 | ≈ 0,9 | normal (≈ 800–2000) | normal (≈ 0,5–3) |  |
| 5 · Dieta pobre en solutos con mucha bebida | días | ≈ 134 | ≈ 133 | ≈ 270 | muy diluida (≈ < 100) | bajo | ≈ 4,2 | ≈ 0,9 | normal (≈ 800–2000) | normal (≈ 0,5–3) |  |
| 6 · Vómitos o diarrea | estable | ≈ 131 | ≈ 129 | ≈ 265 | concentrada | muy bajo (< 30) | ≈ 3,7 | ≈ 1,4 | escasa (≈ 500–800) | muy alta (> 10) |  |
| 6 · Vómitos o diarrea (sin agua) | días | ≈ 154 | ≈ 154 | ≈ 310 | muy concentrada | bajo | ≈ 3,2 | ≈ 1,3 | oliguria (< 500) | muy alta (> 10) |  |
| 7 · Insuficiencia cardíaca o cirrosis | estable | ≈ 136 | ≈ 135 | ≈ 275 | concentrada | muy bajo (< 30) | ≈ 4,4 | ≈ 1,4 | escasa (≈ 500–800) | muy alta (> 10) |  |
| 7 · Insuficiencia cardíaca o cirrosis | días | ≈ 135 | ≈ 134 | ≈ 275 | intermedia | muy bajo (< 30) | ≈ 3,8 | ≈ 1,4 | escasa (≈ 500–800) | muy alta (> 10) |  |
| 8 · Insuficiencia suprarrenal primaria | estable | ≈ 129 | ≈ 127 | ≈ 265 | intermedia | normal (> 30) | ≈ 5,3 | ≈ 1,3 | normal (≈ 800–2000) | muy alta (> 10) |  |
| 8 · Insuficiencia suprarrenal primaria | días | ≈ 135 | ≈ 134 | ≈ 275 | intermedia | muy alto | ≈ 4,7 | ≈ 0,9 | normal (≈ 800–2000) | normal (≈ 0,5–3) |  |
| 9 · Hiperglucemia | estable | ≈ 135 | ≈ 134 | ≈ 300 | concentrada | normal (> 30) | ≈ 4,3 | ≈ 1,1 | poliuria (> 3000) | alta (≈ 3–10) |  |
| 9 · Hiperglucemia | minutos | ≈ 132 | ≈ 130 | ≈ 295 | concentrada | alto | ≈ 4,2 | ≈ 0,9 | escasa (≈ 500–800) | normal (≈ 0,5–3) |  |
| 10 · Falta de agua | estable | ≈ 158 | ≈ 158 | ≈ 310 | muy concentrada | alto | ≈ 4,2 | ≈ 0,9 | oliguria (< 500) | normal (≈ 0,5–3) |  |
| 10 · Falta de agua | días | ≈ 155 | ≈ 155 | ≈ 310 | muy concentrada | normal (> 30) | ≈ 4,0 | ≈ 1,1 | oliguria (< 500) | alta (≈ 3–10) |  |
| 11 · Falta de agua en el mayor | estable | ≈ 158 | ≈ 158 | ≈ 310 | concentrada | alto | ≈ 4,2 | ≈ 0,9 | oliguria (< 500) | normal (≈ 0,5–3) |  |
| 11 · Falta de agua en el mayor | días | ≈ 156 | ≈ 156 | ≈ 310 | concentrada | bajo | ≈ 4,0 | ≈ 1,1 | oliguria (< 500) | alta (≈ 3–10) |  |
| 11 · Falta de agua en el mayor (con edad 0) | estable | ≈ 145 | ≈ 145 | ≈ 295 | concentrada | alto | ≈ 4,2 | ≈ 0,9 | oliguria (< 500) | normal (≈ 0,5–3) |  |
| 12 · Dieta alta en sal | estable | ≈ 141 | ≈ 141 | ≈ 285 | intermedia | muy alto | ≈ 4,2 | ≈ 0,9 | abundante (≈ 2000–3000) | suprimida (≈ 0,2–0,5) |  |
| 13 · Control: dieta baja en sal | estable | ≈ 139 | ≈ 138 | ≈ 280 | intermedia | bajo | ≈ 4,3 | ≈ 1,0 | normal (≈ 800–2000) | alta (≈ 3–10) |  |
| 14 · Control: edad sola | estable | ≈ 140 | ≈ 140 | ≈ 285 | intermedia | normal (> 30) | ≈ 4,2 | ≈ 0,9 | normal (≈ 800–2000) | normal (≈ 0,5–3) |  |
| 15 · SIADH con restricción hídrica | estable | ≈ 132 | ≈ 131 | ≈ 270 | muy concentrada | alto | ≈ 4,2 | ≈ 0,9 | oliguria (< 500) | normal (≈ 0,5–3) |  |
| 16 · SIADH crónico con salino hipertónico a dosis plena | horas, crónica | ≈ 138 | ≈ 138 | ≈ 280 | concentrada | muy alto | ≈ 4,4 | ≈ 0,9 | escasa | suprimida (≈ 0,2–0,5) | riesgo · partida ≈ 128 (A +10, B +11) |
| 17 · SIADH crónico con salino hipertónico a dosis baja | horas, crónica | ≈ 131 | ≈ 129 | ≈ 265 | concentrada | muy alto | ≈ 4,2 | ≈ 0,9 | escasa | suprimida (≈ 0,2–0,5) | no · partida ≈ 128 (A +3, B +2) |
| 18 · SIADH agudo con salino hipertónico a dosis plena | horas, aguda | ≈ 138 | ≈ 138 | ≈ 280 | muy concentrada | muy alto | ≈ 4,5 | ≈ 0,9 | muy escasa | suprimida (≈ 0,2–0,5) | no · partida ≈ 131 (A +7, B +9) |
| 19 · SIADH con salino 0,9 % | horas, crónica | ≈ 128 | ≈ 127 | ≈ 260 | concentrada | muy alto | ≈ 4,4 | ≈ 0,9 | escasa | suprimida (≈ 0,2–0,5) | no · partida ≈ 128 (A −0, B −0) |
| 20 · Vómitos con salino 0,9 % | horas, crónica | ≈ 133 | ≈ 131 | ≈ 270 | muy diluida (≈ < 100) | bajo | ≈ 4,1 | ≈ 0,9 | muy abundante | normal (≈ 0,5–3) | no · partida ≈ 131 (A +2, B +2) |
| 21 · Vómitos con salino 0,9 % y desmopresina | horas, crónica | ≈ 129 | ≈ 127 | ≈ 265 | concentrada | alto | ≈ 4,1 | ≈ 0,9 | escasa | normal (≈ 0,5–3) | no · partida ≈ 131 (A −2, B −2) |
| 22 · SIADH con vaptán | horas, crónica | ≈ 133 | ≈ 132 | ≈ 270 | muy diluida (≈ < 100) | muy bajo (< 30) | ≈ 4,2 | ≈ 0,9 | muy abundante | normal (≈ 0,5–3) | no · partida ≈ 128 (A +5, B +5) |
| 22 · SIADH con vaptán | estable | ≈ 141 | ≈ 141 | ≈ 285 | diluida | normal (> 30) | ≈ 4,2 | ≈ 0,9 | abundante (≈ 2000–3000) | normal (≈ 0,5–3) |  |
| 23 · SIADH con urea | horas, crónica | ≈ 132 | ≈ 130 | ≈ 265 | concentrada | normal (> 30) | ≈ 4,2 | ≈ 0,9 | abundante | normal (≈ 0,5–3) | no · partida ≈ 128 (A +3, B +3) |
| 23 · SIADH con urea | estable | ≈ 134 | ≈ 133 | ≈ 275 | muy concentrada | alto | ≈ 4,2 | ≈ 0,9 | escasa (≈ 500–800) | normal (≈ 0,5–3) |  |
| 24 · Diabetes insípida central con desmopresina | estable | ≈ 140 | ≈ 140 | ≈ 285 | intermedia | normal (> 30) | ≈ 4,2 | ≈ 0,9 | normal (≈ 800–2000) | normal (≈ 0,5–3) |  |
| 25 · Diabetes insípida nefrogénica con desmopresina | estable | ≈ 144 | ≈ 144 | ≈ 295 | muy diluida (≈ < 100) | bajo | ≈ 4,2 | ≈ 0,9 | poliuria (> 3000) | normal (≈ 0,5–3) |  |
| 26 · Polidipsia con desmopresina | días | ≈ 126 | ≈ 125 | ≈ 260 | intermedia | muy alto | ≈ 4,2 | ≈ 0,9 | normal (≈ 800–2000) | normal (≈ 0,5–3) |  |
| 27 · Tiazida en el mayor | estable | ≈ 138 | ≈ 137 | ≈ 280 | intermedia | normal (> 30) | ≈ 3,4 | ≈ 1,0 | normal (≈ 800–2000) | alta (≈ 3–10) |  |
| 27 · Tiazida en el mayor | días | ≈ 138 | ≈ 138 | ≈ 280 | intermedia | alto | ≈ 3,3 | ≈ 0,9 | normal (≈ 800–2000) | alta (≈ 3–10) |  |
| 28 · Tiazida con polidipsia | estable | ≈ 133 | ≈ 132 | ≈ 270 | diluida | bajo | ≈ 3,4 | ≈ 1,0 | abundante (≈ 2000–3000) | alta (≈ 3–10) |  |
| 29 · Diurético de asa | estable | ≈ 141 | ≈ 141 | ≈ 285 | diluida | bajo | ≈ 3,6 | ≈ 1,1 | abundante (≈ 2000–3000) | alta (≈ 3–10) |  |
| 30 · Insuficiencia cardíaca o cirrosis con diurético de asa | horas, aguda | ≈ 136 | ≈ 136 | ≈ 275 | diluida | muy bajo (< 30) | ≈ 3,2 | ≈ 1,4 | abundante | muy alta (> 10) | no · partida ≈ 135 (A +2, B +2) |
| 31 · Control: salino 0,9 % solo | horas, crónica | ≈ 140 | ≈ 140 | ≈ 285 | intermedia | muy alto | ≈ 4,4 | ≈ 0,9 | normal | suprimida (≈ 0,2–0,5) | no · partida ≈ 140 (A −0, B −0) |
| 32 · Control: salino hipertónico solo | horas, crónica | ≈ 145 | ≈ 145 | ≈ 295 | concentrada | muy alto | ≈ 4,4 | ≈ 0,9 | escasa | suprimida (≈ 0,2–0,5) | no · partida ≈ 140 (A +5, B +5) |
| 33 · Control: vaptán solo | estable | ≈ 142 | ≈ 142 | ≈ 290 | diluida | bajo | ≈ 4,2 | ≈ 0,9 | abundante (≈ 2000–3000) | normal (≈ 0,5–3) |  |
| 34 · Control: desmopresina sola | estable | ≈ 135 | ≈ 134 | ≈ 275 | concentrada | normal (> 30) | ≈ 4,2 | ≈ 0,9 | escasa (≈ 500–800) | normal (≈ 0,5–3) |  |
| 35 · Diurético de asa con polidipsia | estable | ≈ 137 | ≈ 137 | ≈ 280 | muy diluida (≈ < 100) | bajo | ≈ 3,6 | ≈ 1,1 | poliuria (> 3000) | alta (≈ 3–10) |  |
| 36 · Polidipsia crónica con salino hipertónico | horas, crónica | ≈ 140 | ≈ 139 | ≈ 285 | diluida | muy alto | ≈ 4,3 | ≈ 0,9 | abundante | suprimida (≈ 0,2–0,5) | precaución · partida ≈ 134 (A +5, B +6) |
| 37 · Maratón en fresco bebiendo según la sed | horas, crónica | ≈ 139 | ≈ 139 | ≈ 280 | concentrada | normal (> 30) | ≈ 4,2 | ≈ 0,9 | muy escasa | normal (≈ 0,5–3) | no · partida ≈ 140 (A −1, B −1) |
| 38 · Maratón en fresco bebiendo de más | horas, crónica | ≈ 135 | ≈ 134 | ≈ 275 | intermedia | normal (> 30) | ≈ 4,2 | ≈ 0,9 | normal | normal (≈ 0,5–3) | ejercicio · partida ≈ 140 (A −5, B −6) |
| 39 · Control: el mismo hábito de bebida, un día sin prueba | horas, crónica | ≈ 138 | ≈ 138 | ≈ 280 | diluida | normal (> 30) | ≈ 4,2 | ≈ 0,9 | abundante | normal (≈ 0,5–3) | no · partida ≈ 140 (A −2, B −2) |
| 40 · Calor sin beber | horas, crónica | ≈ 145 | ≈ 145 | ≈ 295 | muy concentrada | normal (> 30) | ≈ 3,9 | ≈ 1,3 | muy escasa | alta (≈ 3–10) | no · partida ≈ 140 (A +5, B +5) |
| 41 · Calor bebiendo según la sed | horas, crónica | ≈ 142 | ≈ 142 | ≈ 290 | muy concentrada | normal (> 30) | ≈ 4,1 | ≈ 1,2 | muy escasa | alta (≈ 3–10) | no · partida ≈ 140 (A +2, B +2) |
| 42 · Mayor en calor bebiendo según la sed | horas, crónica | ≈ 142 | ≈ 142 | ≈ 290 | concentrada | normal (> 30) | ≈ 4,1 | ≈ 1,2 | muy escasa | alta (≈ 3–10) | no · partida ≈ 140 (A +2, B +2) |
| 43 · Control: prueba corta en fresco bebiendo según la sed | horas, crónica | ≈ 140 | ≈ 140 | ≈ 285 | intermedia | normal (> 30) | ≈ 4,2 | ≈ 0,9 | normal | normal (≈ 0,5–3) | no · partida ≈ 140 (A +0, B +0) |
| 44 · Hiponatremia del ejercicio con salino 0,9 % | horas, crónica | ≈ 135 | ≈ 134 | ≈ 275 | diluida | muy alto | ≈ 4,3 | ≈ 0,9 | abundante | suprimida (≈ 0,2–0,5) | ejercicio · partida ≈ 140 (A −5, B −6) |
| 45 · Hiponatremia del ejercicio con salino hipertónico a dosis baja | horas, crónica | ≈ 138 | ≈ 137 | ≈ 280 | concentrada | muy alto | ≈ 4,2 | ≈ 0,9 | escasa | suprimida (≈ 0,2–0,5) | no · partida ≈ 140 (A −2, B −3) |
| 46 · Maratón en fresco sin beber | horas, crónica | ≈ 142 | ≈ 142 | ≈ 290 | muy concentrada | normal (> 30) | ≈ 4,2 | ≈ 1,0 | muy escasa | alta (≈ 3–10) | no · partida ≈ 140 (A +2, B +2) |
| 47 · Ultra en fresco bebiendo de más | horas, crónica | ≈ 133 | ≈ 132 | ≈ 270 | concentrada | alto | ≈ 4,2 | ≈ 1,1 | muy escasa | normal (≈ 0,5–3) | ejercicio · partida ≈ 140 (A −7, B −8) |
| 48 · Hiponatremia del ejercicio con restricción hídrica | horas, crónica | ≈ 141 | ≈ 141 | ≈ 290 | muy concentrada | normal (> 30) | ≈ 4,2 | ≈ 1,0 | muy escasa | alta (≈ 3–10) | no · partida ≈ 140 (A +1, B +1) |

### Lo que coincide con lo publicado

| Lección | Simulador (anclas A) | Publicado | Fuente |
| --- | --- | --- | --- |
| Natremia del SIADH | ≈ 128 mmol/L | Mediana 127 (IQR 126–129) | [4] |
| SIADH con restricción hídrica (caso 15, estado estable) | +4 | +4 (IQR 2–6) a los 30 días | [4] |
| SIADH con vaptán (caso 22, «Horas») | +5 en 24 h | +5,05 a las 12 h | [7] |
| SIADH con urea (caso 23, «Horas») | +3 en 24 h | +1,10 a las 12 h (el modelo sube algo más) | [7] |
| SIADH crónico con hipertónico a dosis plena (caso 16) | +10 en 24 h, aviso «riesgo» | Límite de las guías: 10 en 24 h (8 con riesgo alto) | [9] [10] |
| Maratón bebiendo de más (38) y ultra (47) | ≈ 135 y ≈ 133 | Hiponatremia en Boston: ≤ 135 (13 %); crítica ≤ 120 (0,6 %) | [8] |
| Calor sin beber (40) y maratón sin beber (46) | ≈ 145 y ≈ 142 | Hipernatremia (> 145) acumulada del 52 % en ultras por etapas | [26] |
| Diabetes insípida con agua (2, 3) | ≈ 144 | Con sed y acceso al agua, la natremia puede ser normal | [5] |
| Falta de agua en el mayor (11) | ≈ 156–158 | Hipernatremia > 145; grave > 160 | [3] [6] |
| Hiperglucemia (9) | Na ≈ 135 con osmolaridad ≈ 300 | 2,4 mmol/L menos por cada 100 mg/dL de glucosa; osmolaridad efectiva > 300 en el estado hiperosmolar | [32] [34] |
| Dieta alta en sal (12) | ≈ 141 (+1) | La sal mueve el sodio entre 0,4 y 3 mmol/L | [37] |

Por el lado de la urea, el modelo sube algo más que lo publicado, pero son 24 horas frente a 12. No es motivo para tocar nada.

## Riesgos de la traducción

1. **El aviso de corrección rápida salta con subidas menores que las que cita** (≈ 4–6 frente a «unos 10»). Ver «El aviso de corrección rápida» y V3.
2. **«↓» empieza en ≈ 137, dentro de lo normal.** El aviso de hiponatremia del ejercicio pide natremia «↓», y puede salir con ≈ 136–137, que no es hiponatremia (< 135 [1]; ≤ 135 en Boston [8]). En los casos 38, 44 y 47 sale en ≈ 135, 135 y 133: correcto o en el borde. Ver V2.
3. **La diuresis en mL/día dentro de «Horas»** se lee como un fracaso renal en una maratón. Ver V6.
4. **El sodio urinario «bajo» en una orina diluida** (polidipsia, diabetes insípida) se confunde con hipovolemia si no se mira con la osmolaridad urinaria. Hace falta la aclaración de la ficha.
5. **«< 100 mOsm/kg» no es la orina de todos los polidípsicos** [21]. Hace falta la aclaración de la ficha.
6. **La osmolaridad y la natremia se separan en la hiperglucemia** (135 y 300). Es la lección, pero la ficha tiene que decirlo: «la glucosa también cuenta; si la natremia baja y la osmolaridad no, el agua ha salido de las células».
7. **Mismo analito, mismas anclas, distinto modelo.** Con las anclas comunes, el mismo paciente sale casi igual en los dos temas (SIADH: 129 en la hipertensión, 128 en la natremia; diabetes insípida con agua: 146 y 144). Con anclas propias (V1 B), un estudiante que cambie de tema verá cifras distintas para la misma causa.
8. **Falsa precisión en el tope.** Sin agua, la natremia llega a ≈ 156–158 con «↑↑»; en el tope saldría «≥ 160». El texto del tope ya dice que el simulador no distingue más allá.

## Fuentes

Todas cotejadas con E-utilities el 27 nov 2026: la frase está literalmente en el resumen de PubMed, salvo [33], que está en el texto completo de PubMed Central (PMC5371639). Ya estaban en la bibliografía común: [7], [9], [10], [11], [12], [32], [33], [36] y [37]. [1], [2], [4], [15], [23], [24], [25] y [31] ya los citaba `docs/valores-orientativos.md`; aquí llevan su frase.

| # | PMID | Artículo | Frase literal | Para qué |
| --- | --- | --- | --- | --- |
| 1 | [24569125](https://pubmed.ncbi.nlm.nih.gov/24569125/) | Spasovski G, et al. Eur J Endocrinol. 2014 (guía europea) | «Hyponatraemia, defined as a serum sodium concentration <135 mmol/l, is the most common disorder of body fluid and electrolyte balance encountered in clinical practice.» | Natremia: < 135 |
| 2 | [41493707](https://pubmed.ncbi.nlm.nih.gov/41493707/) | Al Alawi AM, et al. Endocrine. 2026 | «serum sodium concentrations categorized as normal (135–145 mmol/L), mild hyponatremia (130–134 mmol/L), moderate hyponatremia (125–129 mmol/L), and profound hyponatremia (< 125 mmol/L)» | Rango y clases |
| 3 | [37560549](https://pubmed.ncbi.nlm.nih.gov/37560549/) | Kamatam S, et al. J Med Cases. 2023 | «Hypernatremia is defined as having a serum sodium concentration exceeding 145 mmol/L (normal range is 136 - 145 mmol/L).» · «When the serum sodium level surpasses 160 mmol/L and 190 mmol/L, it is classified as severe and extreme hypernatremia, respectively.» | Hipernatremia: > 145, grave > 160 |
| 4 | [32879954](https://pubmed.ncbi.nlm.nih.gov/32879954/) | Garrahy A, et al. J Clin Endocrinol Metab. 2020 | «Median baseline pNa was similar in the 2 groups [127 mmol/L (interquartile range [IQR] 126-129) FR and 128 mmol/L (IQR 126-129) NoTx, P = 0.36].» · «median pNa increased from baseline by 4 mmol/L (IQR 2-6) in FR» | SIADH ≈ 127; restricción +4 |
| 5 | [36274908](https://pubmed.ncbi.nlm.nih.gov/36274908/) | Takkavatakarn K, et al. Case Rep Nephrol. 2022 | «However, patients with central DI who have functioning thirst mechanisms and access to water may initially exhibit normal sodium levels.» | Diabetes insípida con agua |
| 6 | [33765147](https://pubmed.ncbi.nlm.nih.gov/33765147/) | Brennan M, et al. Age Ageing. 2021 | «Age-related physiology and physical/cognitive barriers to accessing water predispose older patients to developing hypernatraemia.» | Falta de agua en el mayor |
| 7 | [38652561](https://pubmed.ncbi.nlm.nih.gov/38652561/) | Scalla PA, et al. J Pharm Pract. 2024 | «After 12 hours, tolvaptan was associated with a significantly higher rate of serum sodium increase compared with urea (5.05 mEq/L vs 1.10 mEq/L; P = .001).» | Vaptán y urea en «Horas» |
| 8 | [15829535](https://pubmed.ncbi.nlm.nih.gov/15829535/) | Almond CS, et al. N Engl J Med. 2005 | «Thirteen percent had hyponatremia (a serum sodium concentration of 135 mmol per liter or less); 0.6 percent had critical hyponatremia (120 mmol per liter or less).» | Ejercicio: ≤ 135 y ≤ 120 |
| 9 | [35852524](https://pubmed.ncbi.nlm.nih.gov/35852524/) | (ya en el aviso) | «by no more than 10 mEq/L (correction limit) within the first 24 hours» | Límite de 10 en 24 h |
| 10 | [41219109](https://pubmed.ncbi.nlm.nih.gov/41219109/) | Beck J, et al. Best Pract Res Clin Endocrinol Metab. 2026 | «Current guidelines recommend limiting sodium correction to ≤ 10-12 mmol/L per 24 h (≤8 mmol/L in high-risk patients).» · «with highest risk in patients with severe hyponatremia (≤105 mmol/L), alcoholism, malnutrition, liver disease, or hypokalemia» | 10–12, 8 con riesgo alto; quién es de riesgo alto |
| 11 | [42946956](https://pubmed.ncbi.nlm.nih.gov/42946956/) | (ya en el aviso) | «initial serum sodium ≤ 105 meq/L» | Riesgo por natremia de partida |
| 12 | [12861122](https://pubmed.ncbi.nlm.nih.gov/12861122/) | (ya en la ficha de la desmopresina) | «When patients are overtreated, neurologic damage can be prevented by relowering the serum sodium (SNa) so that the daily increase in SNa remains below 10 mmol/L/24 hours.» | Volver a bajar |
| 13 | [18617466](https://pubmed.ncbi.nlm.nih.gov/18617466/) | Laczi F. Orv Hetil. 2008 (resumen en inglés) | «low plasma osmolality (<275 mosmol/kg) and inappropriate urine concentration (urine osmolality >100 mosmol/kg) are of pathognomic value» | SIADH: osmolaridad < 275 y orina > 100 |
| 14 | [37007374](https://pubmed.ncbi.nlm.nih.gov/37007374/) | Reddy P. Cureus. 2023 | «SIADH diagnosis is confirmed by decreased serum osmolality, inappropriately elevated urine osmolality (>100 mosmol/L), and elevated urine sodium (Na) levels.» | SIADH: orina > 100 |
| 15 | [19769706](https://pubmed.ncbi.nlm.nih.gov/19769706/) | Reddy P, et al. Int J Clin Pract. 2009 | «The syndrome of inappropriate ADH (SIADH) should be suspected in any patient with euvolaemic hyponatraemia with a urine osmolality above 100 mOsm/kg and urine sodium concentration above 40 mEq/l.» · «Hyponatraemia with a normal plasma osmolality usually indicates pseudohyponatraemia, while hyponatraemia because of a high plasma osmolality is typically caused by hyperglycaemia.» | SIADH > 100 y > 40; hiperglucemia |
| 16 | [2257702](https://pubmed.ncbi.nlm.nih.gov/2257702/) | DeVita MV, et al. Clin Nephrol. 1990 | «urine osmolality was not maximally dilute and urine sodium concentration was greater than 30 mmol/l (30 mEq/l) suggesting inappropriate antidiuretic hormone secretion (SIADH)» | Sodio urinario > 30 en el SIADH |
| 17 | [35602488](https://pubmed.ncbi.nlm.nih.gov/35602488/) | Lee LMY, et al. Front Med (Lausanne). 2022 | «Although a low urine sodium of <30 mmol/L is highly suggestive of hypovolemic hyponatremia and good response to saline infusion» · «very high urine sodium concentrations (>130 mmol/L)» | Sodio urinario < 30 en la hipovolemia; > 130 en el SIADH grave |
| 18 | [18984663](https://pubmed.ncbi.nlm.nih.gov/18984663/) | Fenske W, et al. J Clin Endocrinol Metab. 2009 | «The combined information of plasma copeptin less than 3 pmol/liter and urine osmolality less than 200 mOsm/kg ensured primary polydipsia in 100% of suspected patients.» | Polidipsia: < 200 con copeptina baja |
| 19 | [7458496](https://pubmed.ncbi.nlm.nih.gov/7458496/) | Hariprasad MK, et al. Arch Intern Med. 1980 | «Urine was dilute during this water load (37 to 95 mOsm/kg)» | Polidipsia: < 100 con sobrecarga de agua |
| 20 | [11128062](https://pubmed.ncbi.nlm.nih.gov/11128062/) | Marar IE, et al. J Geriatr Psychiatry Neurol. 2000 | «Both the patients and the control subjects excreted > 90% of the ingested water and lowered urine osmolality to < 100 mosmol/kg.» | Dilución máxima en sanos |
| 21 | [28556237](https://pubmed.ncbi.nlm.nih.gov/28556237/) | Sailer CO, et al. Clin Endocrinol (Oxf). 2017 | «Median serum sodium of all patients was 121 mmol/L (IQR 114-123), median urine osmolality 167 mmol/L (IQR 105-184)» | Matiz: la polidipsia ingresada no siempre < 100 |
| 22 | [9631849](https://pubmed.ncbi.nlm.nih.gov/9631849/) | Thaler SM, et al. Am J Kidney Dis. 1998 | «She had maximally dilute urine and undetectable vasopressin levels.» | Dieta pobre en solutos |
| 23 | [30566641](https://pubmed.ncbi.nlm.nih.gov/30566641/) | Enhörning S, et al. J Clin Endocrinol Metab. 2019 | «urine osmolality was reduced from 879 (705, 996) to 384 (319, 502) mOsm · kg-1 (P < 0.001); urine volume increased from 1.06 (0.90, 1.20) to 2.27 (1.52, 2.67) L · d-1» | Orina y diuresis según lo que se bebe |
| 24 | [40294614](https://pubmed.ncbi.nlm.nih.gov/40294614/) | Atila C, et al. Lancet Diabetes Endocrinol. 2025 | «hypotonic polyuria (>50 mL/kg bodyweight in 24 h and urine osmolality <800 mOsm/kg)» | Poliuria |
| 25 | [30067922](https://pubmed.ncbi.nlm.nih.gov/30067922/) | Fenske W, et al. N Engl J Med. 2018 | «plasma copeptin was measured when the plasma sodium level had increased to at least 150 mmol per liter after infusion of hypertonic saline» | 150 como «↑↑» de referencia (prueba del hipertónico) |
| 26 | [28781178](https://pubmed.ncbi.nlm.nih.gov/28781178/) | Krabak BJ, et al. Wilderness Environ Med. 2017 | «exercise-associated hyponatremia (EAH) (Na+ <135 mmol·L-1) and hypernatremia (Na+ >145 mmol·L-1)» · «Per-stage prevalence of hypernatremia was 35.2% (S1), 20.2% (S3), and 19.3% (S5) with a cumulative incidence of 52.3%.» | Ejercicio: < 135 y > 145 |
| 27 | [30036897](https://pubmed.ncbi.nlm.nih.gov/30036897/) | Koeppen M, et al. Anasthesiol Intensivmed Notfallmed Schmerzther. 2018 | «Changes in the blood serum potassium concentration are defined as hypokalemia (< 3,5 mmol/l) or hyperkalemia (> 5,0 mmol/l).» | Potasio 3,5–5,0 (resuelve el «no comprobado» de la hipertensión) |
| 28 | [36096723](https://pubmed.ncbi.nlm.nih.gov/36096723/) | Chu T, et al. BMC Geriatr. 2022 | «Hypokalemia can be divided into mild (potassium level 3.0 to 3.5 mmol/L), moderate (potassium level 2.5 to 3.0 mmol/L) and severe (potassium level < 2.5 mmol/L), respectively.» | Clases de hipopotasemia |
| 29 | [33761983](https://pubmed.ncbi.nlm.nih.gov/33761983/) | Abdalla M, et al. J Med Case Rep. 2021 | «Primary adrenal insufficiency (Addison's disease) is a rare medical condition usually associated with hyperkalemia or normokalemia.» | Potasio en la insuficiencia suprarrenal |
| 30 | [33247909](https://pubmed.ncbi.nlm.nih.gov/33247909/) | Capalbo D, et al. J Clin Endocrinol Metab. 2021 (niños) | «Elevated adrenocorticotropic hormone (96.4%) was the most common laboratory finding followed by hyponatremia (55%), hyperkalemia (32.7%), and hypoglycemia (33.7%).» | Frecuencia en niños (no en adultos) |
| 31 | [33931017](https://pubmed.ncbi.nlm.nih.gov/33931017/) | Joosten A, et al. BMC Anesthesiol. 2021 | «a mild injury corresponds to a KIDIGO stage 1, characterized by an increase in creatinine of at least 0.3 mg/dl within a 48-h window or 1.5 to 1.9 times the baseline level within the first week post-surgery» | Creatinina (KDIGO 1) |
| 32 | [10225241](https://pubmed.ncbi.nlm.nih.gov/10225241/) | Hillier TA, et al. Am J Med. 1999 (ya en la 209) | «Overall, the mean decrease in serum sodium concentration averaged 2.4 meq/L for every 100 mg/dL increase in glucose concentration.» | Hiperglucemia |
| 33 | [28332116](https://pubmed.ncbi.nlm.nih.gov/28332116/) | Baker LB. Sports Med. 2017 (texto completo, PMC5371639; ya en la bibliografía) | «whole-body sweat [Na+] is approximately 10-70 mmol/L» | Sodio del sudor |
| 34 | [40690721](https://pubmed.ncbi.nlm.nih.gov/40690721/) | Cao S, et al. J Clin Endocrinol Metab. 2026 | «Effective serum osmolarity > 300 mOsm/L was more sensitive than total serum osmolarity > 320 mOsm/L for diagnosing HHS.» | Osmolaridad efectiva > 300 |
| 35 | [25342831](https://pubmed.ncbi.nlm.nih.gov/25342831/) | Pasquel FJ, et al. Diabetes Care. 2014 | «Current diagnostic HHS criteria include a plasma glucose level >600 mg/dL and increased effective plasma osmolality >320 mOsm/kg in the absence of ketoacidosis.» | Estado hiperosmolar |
| 36 | [2701836](https://pubmed.ncbi.nlm.nih.gov/2701836/) | (ya en la 202 y la 206) | «the mean sodium loss is close to 40 mmol/l of stool in rotaviral diarrhoea, and to 60 mmol/l in diarrhoeas due to invasive pathogens» | Sodio de la diarrea (ficha) |
| 37 | [15557392](https://pubmed.ncbi.nlm.nih.gov/15557392/) | He FJ, et al. Hypertension. 2005 (ya en la hipertensión) | «plasma sodium of approximately 3 mmol/L» | La sal mueve poco la natremia |
| 38 | [22169586](https://pubmed.ncbi.nlm.nih.gov/22169586/) | Hausfater P, et al. Am J Emerg Med. 2012 | «Hyponatremia (<135 mmol/L) was reported in 409 (32%) and hypernatremia (>145 mmol/L) in 220 patients (17%).» | Golpe de calor no de esfuerzo, en mayores: las dos alteraciones |

Los DOI de cada artículo se añaden a la bibliografía común (`src/fisiologia/bibliografia.ts`) cuando se implemente; aquí basta el PMID.

### Pendientes para Edu (sin frase cotejada)

No se han inventado. Conviene contrastarlos con el laboratorio de referencia de Edu o dejarlos sin cifra:

- **Rango normal de la creatinina** (≈ 0,6–1,2 mg/dL) y de la **renina** (≈ 0,5–3 ng/mL/h), igual que en la hipertensión.
- **«< 20 mmol/L» del sodio urinario** en la hipovolemia: no se ha encontrado en un resumen que sirva. La propuesta usa solo el corte de 30.
- **Frecuencia de la hiperpotasemia en la insuficiencia suprarrenal del adulto:** solo hay una cifra en niños [30].
- **Diuresis en mL/h** (para «Horas»): no hay ancla con fuente.
- **Sodio del sudor «típico» de un corredor aficionado:** solo el intervalo 10–70 [33]. No se propone ninguna cifra única.
- **Tamaño del volumen de agua de una maratón** («más de 3 litros» en Boston está en el resumen de [8], pero no va en el panel; puede ir en la ficha de la bebida si Edu quiere).

## Preguntas para Edu

**V1. ¿Qué anclas para la natremia y la osmolaridad plasmática?**
- **A (recomendada): las de la hipertensión**: 120 · 130 · 140 · 146 · 160 y 245 · 265 · 285 · 297 · 325. También el potasio, la creatinina, la diuresis y la renina, iguales.
  - Ya están validadas.
  - Con el 146, «↑↑» empieza donde empieza la hipernatremia.
  - El mismo paciente sale casi igual en los dos temas.
  - Las lecciones comparables caen en lo publicado («Lo que coincide con lo publicado»).
- B: propias de la natremia, con −0,5 = 128 (ver V2).
- C: simétricas (+0,5 = 150). La diabetes insípida con agua saldría en ≈ 146 (hipernatremia), en contra de su lección.

**V2. ¿Dónde empieza «↓↓» de la natremia (ancla −0,5)?**
- **130 (recomendada, opción A de V1).**
  - «↓↓» empieza donde acaba la hiponatremia leve.
  - El SIADH sale en 128 (publicado: 127).
  - El maratón bebiendo de más sale en 135, que es hiponatremia en la definición de Boston (≤ 135).
  - Coste: «↓» empieza en 137, y el aviso de hiponatremia del ejercicio podría salir con ≈ 136–137. En los casos de la tabla no pasa (sale en 135, 135 y 133).
- 128: el SIADH sale en 127 y los maratones, en 134 y 132, por debajo de 135 sin discusión; «↓» empieza en 136. Coste: se separa de la hipertensión (allí el SIADH sale en 129) y «↓↓» empieza dentro de la hiponatremia moderada.

**V3. ¿Qué se hace con el aviso de corrección rápida, que salta con subidas de ≈ 4–6 mmol/L y cita «unos 10»?** (Cambiaría el modelo: lo decide Edu.)
- **A (recomendada): revisarlo en una sesión aparte con Fable 5.2, antes de enseñar la cifra de la subida.** Dos caminos para esa revisión:
  - que «riesgo» exija, además de la célula, una subida traducida de unos 8–10 mmol/L;
  - o bajar el umbral de la célula para el nivel «riesgo».

  Mientras tanto, en «Horas» se muestran la partida y el final, pero no la diferencia.
- B: dejar el aviso como está y cambiar su texto: que diga que lo dispara la célula que se encoge y que el simulador no calcula los mmol/L del límite. Más barato, pero la pantalla seguirá mostrando 128 → 134 con «riesgo».
- C: no mostrar cifras de natremia en «Horas» hasta resolverlo. Quita la lección de los mmol/L, que es la que más se pide.

**V4. ¿Osmolaridad urinaria con banda o con cifra?**
- **Banda, con intervalo solo en «muy diluida (≈ < 100 mOsm/kg)» (recomendada)**, y la aclaración de la polidipsia de larga evolución [21].
- Cifra, con anclas 50 · 100 · 500 · 800 · 1100. El SIADH saldría en ≈ 690 y la falta de agua en ≈ 820. Da a entender que el criterio del SIADH es «muy concentrada».

**V5. ¿Sodio urinario con banda, con cifra o sin traducir?**
- **Banda, con «< 30» en «muy bajo» y «> 30» en «alto» y «muy alto», sin intervalo en «bajo» ni en «normal» (recomendada).**
- Cifra. No tiene rango normal y depende de la sal y del agua: es el caso más claro de falsa precisión.
- Sin traducir (solo flecha).

**V6. ¿Cómo se muestra la diuresis en «Horas»?**
- **Solo la palabra, sin intervalo en mL/día (recomendada):** «escasa», «oliguria»…
- Ocultarla en «Horas».
- En mL/h: no hay fuente para las anclas (pendiente).

**V7. ¿Se traducen la ADH y la aldosterona?**
- **No (recomendada).** La ADH no se mide en la práctica, y la aldosterona no está en el panel de la natremia.
- Añadir la aldosterona al panel, con las bandas de la hipertensión.

**V8. ¿Cómo entran el sodio del sudor y la glucosa?**
- **Como texto fijo de las fichas (recomendada):**
  - sudor: «entre 10 y 70 mmol/L, menos que el plasma» [33];
  - hiperglucemia: «por cada 100 mg/dL de glucosa, la natremia baja unos 2,4 mmol/L» [32].
- Traducir el nodo «sudor» a mmol/L: el nodo es un caudal, no una concentración, y no hay ancla.

**V9. ¿Qué se hace con los pendientes sin frase** (creatinina, renina, «< 20» del sodio urinario, hiperpotasemia del adulto)?
- **Mantenerlos como en la hipertensión, con «≈» y la nota de que dependen del laboratorio, y no usar el «< 20» (recomendada).**
- Que Edu los contraste con su laboratorio y se añadan como supuesto validado.

**V10. ¿En «Horas» se muestra la natremia de partida junto a la final?**
- **Sí, «≈ 128 → ≈ 138 mmol/L» (recomendada)**: es la lección del tratamiento. La diferencia («sube ≈ 10») solo después de V3.
- Solo la final, como en las otras escalas.

## Siguientes pasos

1. Edu responde V1–V10. Las anclas son datos de la vista, pero V3 toca el modelo.
2. **Revisión con Fable 5.2 en una sesión aparte** de los rótulos, las aclaraciones de las fichas y la nota fija. Si Edu elige V3 A, también del umbral del aviso, en una sesión de modelo.
3. **Implementación**: puede ir con Sonnet 5.5 u Opus 5.5 en otra sesión, cuando estén cerradas las anclas.
   - Crear `src/temas/natremia/valores.ts`, rellenar `valores` en `src/temas/natremia/tema.ts` y añadir los tests del tipo de `tests/valores.test.ts`: centro en el rango normal, banda normal igual al campo `normal`, osmolaridad ≈ 2 × Na + 5 y los cuadros de la tabla de coincidencias.
   - Llevar las frases nuevas a la bibliografía común.
   - Corregir el escape de `<` y `>` en `scripts/cotejar.ts`.
