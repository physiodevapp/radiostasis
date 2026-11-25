# Natremia — Revisión de Fable 5.2 de la calibración de «Horas» (N6b)

25 nov 2026 · revisión de la N6b (rama `n6-tratamientos`, commit `b24879f`): motor de «Horas», relaciones 237–250, aviso, casos 15–36 y `docs/natremia/calibracion.md` (sección N6). No se ha tocado código, datos ni tests: este documento es lo único que cambia. **Lo marcado [MODELO] necesita el visto bueno de Edu.**

**Aprobación (25 nov 2026):** Edu aprobó H1–H12 con la opción principal: H6 (250 = 242 = 0,6, con un test que las ate), H7 (248 de 0,3 a 0,6, recalibrando los casos 29, 30 y 35), H8 (la 246 modula también la 18; celda de la orina del caso 27 a «=»), H9 (en «Horas» los diuréticos empiezan ahora: nota en la interfaz y línea en «Límites conocidos»), H10 (sin cambios de celdas; cinco notas para las fichas) y H11 (12861122 y 41589540 a la bibliografía, cotejados; 17395650 no). Aplicadas en la N6c: datos en `docs/natremia/calibracion.md` (sección «Revisión de «Horas» aplicada»), interfaz y fichas en `docs/plan.md`.

## Resumen

- **El motor hace lo aprobado en R1–R5.** Sin cambios (H1).
- **Las dosis y la velocidad son defendibles** (H2). El hipertónico a dosis 0,3 sube despacio y sin aviso; el aviso de «riesgo» empieza en la dosis 0,7.
- **Acepto los tres ajustes que se apartan de mi revisión** (240, 239 y 245; H3–H5). En la 240 la cuenta buena es la de la N6b, no la mía.
- **Propongo tres cambios pequeños del modelo**, los tres [MODELO]:
  1. **250 = 242** (0,6): mismo receptor, mismo bloqueo (H6).
  2. **248 de 0,3 a 0,6**: con 0,3 el asa empeora la polidipsia y el SIADH, al revés de lo que dicen sus fuentes (H7).
  3. **La 246 modula también la 18**: hoy la orina sale *más* diluida con tiazida, lo contrario de su mecanismo (H8).
- **Una decisión para la N6c:** en «Horas», la tiazida y el asa cuentan como tratamientos que empiezan ahora, no como parte del paciente (H9).
- La interfaz sin tratamientos hasta la N6c: **bien** (H10).

## Cómo lo he comprobado

Script temporal fuera del repositorio, con `simular` y el modelo completo de la rama. Las variantes (otra intensidad en una relación) son copias del modelo en memoria. Los números entre paréntesis son valores del modelo (−1 a +1).

## 1. Motor de «Horas»

**H1. Conforme con R1–R5.** Comprobado:

- **Partida crónica sin tratamiento = estado estable** en los 14 casos (diferencia máxima 0,000003).
- **Partida aguda:** las cuatro relaciones de estado estable, apagadas (osmolitos 0). Sin tratar, la enfermedad sigue: SIADH, natremia de −0,46 a −0,59. En el resto de los casos el avance es pequeño (0,00 a 0,06).
- **Lo lento, congelado** en la crónica: osmolitos −0,57 antes y después del hipertónico.
- **Sueros solo en «Horas»:** `tiempo` y `hasta` en «horas»; en las demás escalas no hacen nada.
- **Horizonte 0,2.** SIADH crónico con vaptán: −0,58 → −0,33, célula −0,09 (mi prototipo: −0,31 y −0,11).

## 2. Dosis y velocidad

**H2. Defendibles; no cambiar.** SIADH crónico (partida: natremia −0,58, célula +0,19) con hipertónico:

| Dosis | Natremia | Subida | Célula | Aviso |
| --- | --- | --- | --- | --- |
| 0,3 (caso 17) | −0,45 | 0,13 | +0,06 | No |
| 0,5 | −0,35 | 0,23 | −0,06 | No |
| 0,6 | −0,30 | 0,28 | −0,13 | No (justo) |
| 0,7 | −0,25 | 0,33 | −0,20 | Riesgo |
| 1 (caso 16) | −0,08 | 0,50 | −0,42 | Riesgo |

- Si «↓↓» (−0,5) son unos 20 mmol/L, la dosis 0,3 sube unos 5 mmol/L en 24 horas (lo que se busca) y el aviso salta al pasar de unos 12. Coincide con el límite de las guías (10).
- **La dosis plena es deliberadamente excesiva** (unos 20 mmol/L en un día: más de un litro de suero al 3 %). La ficha tiene que decirlo: «la dosis habitual está en el primer tercio de la rueda».
- **Salino 0,9 %:** la dosis plena rellena justo un déficit «↓↓» (vómitos: volumen circulante de −0,51 a −0,02). Buena definición de «dosis plena».
- Partida aguda, dosis 1: natremia −0,10, célula +0,14 (sin tratar, +0,65), sin aviso. La lección central sale.

## 3. Ajustes que se apartan de mi revisión

**H3. La 240 con la cuenta de la N6b: sí.** Es la correcta. Si el agua del salino 0,9 % pesa 1/1,21 de su sodio (237), el agua del hipertónico tiene que llevar el mismo factor. La mía (239 × 0,3) mezclaba dos unidades. Con una y otra: caso 16, −0,08 y −0,13; mismas flechas.

**H4. La 239 en 4,4: sí.** El motivo (natremia y osmolaridad del caso 18 con la misma flecha) es la regla de la D9. La tabla de H2 sigue siendo buena con 4,4.

**H5. La 245 en 0,65: sí.** Mi intervalo era orientativo. La urea sigue por debajo del vaptán en «Horas» (subida 0,16 frente a 0,25). Un aviso para la N6c: persona sana con urea, natremia +0,146, en la frontera de «↑» (con 0,6: +0,13). No es un caso; si molesta en la interfaz, se vuelve a 0,6 y la celda de la diuresis del caso 23 en «Horas» pasa a «= o ↑».

## 4. Cambios que propongo [MODELO]

### H6. 250 = 242 (0,6), con un test que las ate

El vaptán bloquea el 60 % del efecto de la ADH (242). La desmopresina usa el mismo receptor: no hay motivo para que le bloquee el 80 %. Con 0,6 el modelo es un receptor único: (ADH + desmopresina) × 0,4.

| 250 | Sano, vaptán + desmopresina | Diabetes insípida central + los dos | SIADH + los dos, «Horas» |
| --- | --- | --- | --- |
| **0,6** | **+0,07 «=»** | +0,21 | −0,37 |
| 0,8 (hoy) | +0,13 | +0,26 | −0,35 |
| 1 | +0,19 (= vaptán solo) | +0,30 (= sin tratar) | −0,33 |

Con 0,6 sigue «más cerca del vaptán (+0,19) que de la desmopresina (−0,26)», como exige el test. **Principal:** 0,6 atada a la 242. **Alternativa:** dejar 0,8.

### H7. 248 (asa → reabsorción de agua) de 0,3 a 0,6

Propuse 0,3 «de partida» y la calibración no la tocó. Con 0,3 el asa baja la natremia siempre que hay agua retenida:

| 248 | Asa sola | Polidipsia 0,5 + asa (caso 35) | SIADH + asa, estable | Caso 30, natremia |
| --- | --- | --- | --- | --- |
| Sin asa | 0,00 | −0,09 | −0,58 | −0,29 |
| 0,3 (hoy) | −0,02 | **−0,20 «↓»** | **−0,68** | −0,25 |
| **0,6** | +0,05 «=» | −0,13 «=» | −0,57 | −0,18 «↓» |
| 0,8 | +0,09 | −0,09 | −0,48 | −0,15 (frontera) |

- Con 0,3 el asa **empeora** la polidipsia y el SIADH. Las fuentes dicen lo contrario: el asa «appear to decrease the risk for hyponatremia» (PMID 40328519, la frase del caso 35) y el SIADH se trata con «loop diuretics» (PMID 23905047).
- Con 0,6 el asa es neutra en los dos y el caso 29 sigue entero (osmolaridad urinaria −0,34 «↓», volumen extracelular −0,33, potasio −0,23, renina 0,41). Más de 0,6 no cabe por el caso 30.
- Queda un límite: con polidipsia a tope, el asa aún la baja (−0,29 → −0,49), por el sodio que pierde.

**Principal:** 0,6, recalibrando los casos 29, 30 y 35. **Alternativa:** dejar 0,3, quitar la frase de 40328519 del caso 35 y escribir en la ficha solo «baja menos que la tiazida».

### H8. La 246 (tiazida) modula también la 18

La osmolaridad urinaria solo depende de la reabsorción de agua (18). La tiazida actúa sobre la diuresis (232), y la orina sale **más** diluida con ella:

| | Polidipsia 0,5 | Con tiazida (caso 28), hoy | Con la 246 también sobre la 18 |
| --- | --- | --- | --- |
| Osmolaridad urinaria | −0,36 | **−0,58 «↓↓»** | −0,32 «↓» |
| Natremia | −0,09 | −0,33 | −0,33 (igual) |

La ficha dirá «bloquea el segmento que diluye» y el dibujo enseñará la orina más diluida que sin tiazida. Con el cambio, ninguna natremia se mueve; tiazida sola y caso 27, orina −0,09 «=» (antes −0,17 y −0,18). Es el mismo mecanismo y las mismas frases.

Un efecto que no es real: con la ADH alta también concentra algo menos (SIADH con tiazida, +0,25 → +0,13). Pequeño.

**Principal:** añadir la 18 a la lista de la 246 y revisar la celda de la orina del caso 27 («=»). **Alternativa:** no tocar y no enseñar la osmolaridad urinaria como lección de la tiazida.

### H9. En «Horas», los diuréticos empiezan «ahora» (para la N6c)

La partida quita **todos** los tratamientos, también la tiazida y el asa. Caso 28 (tiazida con polidipsia): estado estable −0,33; al pasar a «Horas», partida −0,09 y natremia −0,19. No se puede enseñar «hiponatremia por tiazida corregida con hipertónico».

**Principal:** dejarlo así en la N6c, con una nota en «Horas» («los tratamientos empiezan ahora») y una línea en «Límites». **Alternativa:** marcar la tiazida como tratamiento crónico que entra en la partida; toca el motor y el caso 30 (el asa ahí sí es un tratamiento nuevo).

## 5. Casos 15–36: celdas y textos

**H10. Ninguna celda que cambiar** (aparte de H7 y H8). Para las fichas de la N6c:

- **Caso 20** (vómitos con salino): el mecanismo sale (ADH «↓↓», orina diluida) pero la natremia solo sube 0,10 y no hay aviso: el horizonte acaba cuando el volumen se acaba de llenar. La ficha debe decir que la sobrecorrección llega después. Fuente nueva, mejor que las actuales: predictores de sobrecorrección, «higher volumes of 0.9% NaCl administered in the emergency room» (PMID 41589540).
- **Caso 21** (salino y desmopresina): natremia −0,53, **más baja que la partida** (−0,46). Es correcto: con la orina fija, el salino 0,9 % se comporta como en el SIADH. Decirlo, y que en la clínica la desmopresina se combina con hipertónico.
- **Caso 19** (SIADH con salino): volumen extracelular +0,71 y agua +0,88, cerca del tope. En el SIADH real el sodio sale por la orina más deprisa. No apoyar la ficha en el volumen.
- **Aviso, nivel «precaución»:** vómitos crónicos (−0,46, a 0,04 de «↓↓») con hipertónico a dosis plena: célula −0,57 y el texto dice «el riesgo es bajo». Cambiar a «el riesgo es menor» al revisar los textos.
- **Fuera de los casos:** tiazida con polidipsia a tope lleva el agua al tope (+1,00; natremia −0,95). La interfaz dará el aviso de tope; no es un caso declarado.

## 6. Artículos que quedaron fuera

Según PubMed (resúmenes consultados el 25 nov 2026):

| PMID | ¿A una ficha? | Para qué |
| --- | --- | --- |
| [12861122](https://pubmed.ncbi.nlm.nih.gov/12861122/) ([DOI](https://doi.org/10.1097/00000441-200307000-00004)) | **Sí** | Caso 21 y ficha de la desmopresina: «When patients are overtreated, neurologic damage can be prevented by relowering the serum sodium (SNa)…» |
| [41589540](https://pubmed.ncbi.nlm.nih.gov/41589540/) ([DOI](https://doi.org/10.1590/2175-8239-JBN-2025-0161en)) | **Sí** | Caso 20 (frase de arriba) y matiz del aviso: hay guías que dicen 8 mmol/L. Es retrospectivo |
| [17395650](https://pubmed.ncbi.nlm.nih.gov/17395650/) ([DOI](https://doi.org/10.1093/ndt/gfm138)) | Opcional | Ficha de la urea, como límite: «a specific brain-protective effect of urea itself against myelinolysis». En ratas: decirlo |
| 11723783 | No | Repite a 12861122 (mismo autor, en francés) |
| [24569125](https://pubmed.ncbi.nlm.nih.gov/24569125/) ([DOI](https://doi.org/10.1530/EJE-13-1020)) | No | La cifra no está en el resumen; 35852524 ya cita las guías |
| [39845881](https://pubmed.ncbi.nlm.nih.gov/39845881/) ([DOI](https://doi.org/10.3389/fendo.2024.1479764)) | No | No nombra la desmopresina en la nefrogénica |
| [34718110](https://pubmed.ncbi.nlm.nih.gov/34718110/) ([DOI](https://doi.org/10.1016/j.lpm.2021.104093)) | No | No añade nada a 38693275 |

**H11.** Añadir 12861122 y 41589540 en la N6c, cotejados; 17395650 si Edu quiere el matiz de la urea.

## 7. Interfaz hasta la N6c

**H12. Bien.** `natremiaInterfaz` da exactamente lo mismo que el modelo completo sin tratamientos, con test. Es la forma correcta de no enseñar ruedas sin fichas.

## 8. Decisiones para Edu

| # | Decisión | Mi recomendación |
| --- | --- | --- |
| H1 | Motor de «Horas» conforme con R1–R5 | **Sí, sin cambios** |
| H2 | Horizonte 0,2; 238 en 3; dosis plena del hipertónico deliberadamente excesiva | **Sí.** Decirlo en la ficha |
| H3 | 240 = 239 × 154/513 / 1,21 | **Sí.** La cuenta buena es esa |
| H4 | 239 en 4,4 | **Sí** |
| H5 | 245 en 0,65 | **Sí** |
| H6 | **250 = 242 (0,6)** [MODELO], con test | **Principal.** Alternativa: 0,8 |
| H7 | **248 de 0,3 a 0,6** [MODELO] | **Principal.** Alternativa: 0,3 y cambiar la fuente del caso 35 |
| H8 | **La 246 modula también la 18** [MODELO] | **Principal.** Alternativa: no tocar |
| H9 | Diuréticos en «Horas» [MODELO]: empiezan ahora, con nota (principal) o tiazida en la partida (alternativa) | **Principal** |
| H10 | Celdas de los casos 15–36: sin cambios; cinco notas para las fichas | **Sí** |
| H11 | Añadir 12861122 y 41589540; 17395650 opcional | **Sí** |
| H12 | Interfaz sin tratamientos hasta la N6c | **Sí** |

**Sesión y modelo.** H6–H8 son tres cambios de datos con recalibración corta: Opus 5.5, al empezar la N6c y antes de las fichas. Los textos de las fichas y del aviso vuelven a Fable 5.2 en sesión aparte, con `npm run revision-fichas -- natremia`. No hace falta que vuelva a ver los números si H6–H8 dan lo de las tablas de arriba.
