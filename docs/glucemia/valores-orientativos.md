# Valores orientativos de la glucemia (fase G8a)

**G8b (3 dic 2026):** programado con la revisión de Fable 5.2 (`docs/glucemia/revision-g8-fable.md`, U1–U15), aprobada por Edu con las opciones principales. Cambia respecto a este borrador: un punto más en la glucemia (+0,06 → 100 mg/dL, U1) y en las cetonas (+0,12 → 0,6 mmol/L, U4); la glucemia de estado estable es la habitual y la diabetes se dice con la HbA1c (U2); la frase del lactato es la de 34224051 (U6); la segunda unidad va en la ficha (U11). La tabla caso a caso de abajo está regenerada con los puntos de la G8b (`src/temas/glucemia/valores.ts`); `tests/valores-glucemia.test.ts` vigila una muestra de filas y los cortes de U14.

3 dic 2026 · rama `glucemia` · **borrador para Edu y para la revisión de Fable 5.2**. Solo documento: no cambia el modelo, el código ni los tests. Es el equivalente, para este tema, de `docs/valores-orientativos.md` (hipertensión), `docs/natremia/valores-orientativos.md` y `docs/insuficiencia-cardiaca/valores-orientativos.md`. La propuesta del uso docente (retos, notas e interacciones) está en `docs/glucemia/propuesta-g8.md`.

## Resumen

- **La misma capa que en los otros temas.** Una tabla de traducción, como datos del tema (`Tema.valores.orientativos`, hoy vacía en `src/temas/glucemia/tema.ts`), de la escala del modelo (−1 a 1) a valores clínicos. El motor no se toca, salvo **una novedad**: las anclas de la glucemia aprobadas en la G1 (C15: 0 ≈ 90 mg/dL, +0,3 ≈ 140, +0,4 ≈ 180, −0,15 ≈ 70) y los supuestos de la G6 y la G7 (S4: +0,5 ≈ 250; S-a: 0,15 de cetonas ≈ 1,5 mmol/L; S-b: +0,15 ≈ 126; S-g: +0,06 ≈ 100) están en puntos que no son las cinco anclas fijas (−1, −0,5, 0, +0,5, +1). Hace falta un campo opcional `puntos` (V1, y P10 de la propuesta).
- **Los once valores del panel** (`panelAnalitica`): glucemia, cetonas, HbA1c, péptido C, bicarbonato, potasio, natremia, creatinina, glucosuria, lactato y diuresis.
  - **Con cifra:** glucemia (mg/dL y mmol/L), cetonas (β-hidroxibutirato, mmol/L), HbA1c (% y mmol/mol), péptido C (nmol/L, logarítmica), bicarbonato, lactato, potasio, natremia y creatinina.
  - **Con banda:** glucosuria (como la tira de orina, V8) y diuresis (las bandas de la hipertensión).
  - **Sin traducción:** los mecanismos (insulina, glucagón, adrenalina, cortisol, glucógeno…), la osmolaridad y la sed.
- **Recomendación principal:** las anclas de C15 y de los supuestos tal cual, en puntos, más las de la hipertensión en lo que comparte (potasio 2,5 · 3,0 · 4,2 · 5,5 · 6,5; creatinina 0,4 · 0,6 · 0,9 · 1,5 · 3,0; natremia 120 · 130 · 140 · 146 · 160; diuresis en bandas). La HbA1c sale de la glucemia con la fórmula de la glucosa media estimada (ADAG, 18540046) por encima de lo normal. Con ellas las lecciones caen donde las pone la clínica:
  - Sano: 90 mg/dL (5,0 mmol/L), HbA1c 5,3 % (34 mmol/mol), cetonas 0,1 mmol/L, péptido C 0,6 nmol/L.
  - Prediabetes por resistencia (caso 6): glucosa media ≈ 140 mg/dL, HbA1c ≈ 6,4 % (prediabetes: 5,7–6,4), péptido C ≈ 1,0 nmol/L.
  - Tipo 2 (caso 7): ≈ 160 mg/dL, HbA1c ≈ 7,1 % (54 mmol/mol), péptido C ≈ 0,7.
  - Tipo 1 sin insulina (caso 4): ≈ 320–330 mg/dL, cetonas ≈ 6,3 mmol/L, bicarbonato ≈ 12 mEq/L (cetoacidosis moderada), HbA1c ≈ 11 %, péptido C ≈ 0,03 (indetectable; tipo 1 por debajo de 0,2).
  - Cetoacidosis con la glucosa poco alta con un iSGLT2 (caso 37): ≈ 170 mg/dL con cetonas ≈ 5,7 y bicarbonato ≈ 14.
  - Ayuno de días (caso 3): ≈ 90 mg/dL con cetonas ≈ 2,2 y bicarbonato normal.
  - Hipoglucemia importante (caso 19): ≈ 40 mg/dL; el aviso salta en −0,3, que es 54 mg/dL (nivel 2); el de hipoglucemia en −0,15, 70 mg/dL (nivel 1).
  - «No empezar» con cetonas (casos 52 y 59): ≈ 175–200 mg/dL con cetonas ≈ 2,6 (≥ 1,5).
- **Riesgos que hay que decidir:** las anclas de C15 dejan un tramo muy plano entre +0,15 y +0,3 (126 → 140 mg/dL) (V1); la glucemia del modelo se pasa en «Minutos» y «Horas» (la tipo 2 tras comer, ≈ 370 mg/dL; V9); el «↑» de las cetonas empieza en 1,5 mmol/L y no en 0,6 (V4); la cetoacidosis del mapa empieza con el bicarbonato en ≈ 21 y la de la clínica en 18 (V5).
- **Fuentes:** 19 frases de 17 artículos de PubMed, **18 cotejadas** con E-utilities el 3 dic 2026 contra el resumen, con la normalización de `scripts/cotejo.ts`; la que falta (36537529) ya está en el repositorio y `npm run cotejar -- glucemia` la coteja con el texto completo. 10 artículos no están en la bibliografía común. Sin frase: lo normal de las cetonas por debajo de 0,6 (solo la tengo como corte de la «cetosis diabética», 28685968), y el lactato normal por debajo de 2 (la frase es de sepsis, 23649098).
- **Preguntas para Edu: V1–V12**, al final.

## Cómo se ha trabajado

1. Se leyeron `src/motor/valores.ts`, los `valores.ts` de los otros temas, `docs/insuficiencia-cardiaca/valores-orientativos.md` y su revisión (U1–U14). En la glucemia, `src/temas/glucemia/` (panel, mapa, avisos y los 60 casos), C15 de `revision-g1-fable.md`, S4 de `revision-g6-fable.md` y S-a, S-b y S-g de `revision-g7-fable.md` y `revision-g7b-fable.md`.
2. Se simularon los 60 casos (todas sus filas: 99) en la escala, la partida y el momento de cada expectativa, con un script tsx temporal que no queda en el repositorio, y se tradujeron con las anclas propuestas (interpolación lineal entre puntos; el péptido C, sobre el logaritmo). Tabla en «Comprobación caso a caso».
3. Las frases se buscaron con E-utilities (`esearch`, `efetch`, `NODE_USE_ENV_PROXY=1`) y se cotejaron con `normalizarXml` y `esta` de `scripts/cotejo.ts`.

## Qué se traduce

| Valor | Qué es en el simulador | Traducción |
| --- | --- | --- |
| Glucemia | En estado estable, la glucosa media del día (la que resume la HbA1c); en «Minutos», «Horas» y la sesión, la del momento | Cifra en mg/dL y mmol/L (÷ 18), con puntos |
| Cetonas | β-hidroxibutirato en sangre (de 0 a 1 en el modelo: no bajan de lo normal) | Cifra en mmol/L, con puntos |
| HbA1c | Solo en estado estable (`analiticaSoloEstable`): fuera, «—» | Cifra en % (NGSP) y mmol/mol (IFCC), con puntos |
| Péptido C | Lo que fabrica el páncreas (no la insulina inyectada); lo elimina el riñón | Cifra en nmol/L, logarítmica (en la aclaración, × 3 = ng/mL) |
| Bicarbonato | Lo baja la acidosis (cetonas, lactato) | Cifra en mEq/L, con puntos |
| Lactato | Lo sube el esfuerzo intenso, el estrés y la metformina con el riñón | Cifra en mmol/L, con puntos |
| Potasio, creatinina, natremia | Como en los otros temas | Anclas de la hipertensión (U1 de la natremia) |
| Glucosuria | De 0 a 1: la glucosa que pasa a la orina por encima del umbral del riñón | Banda, como la tira de orina |
| Diuresis | La orina de la diuresis osmótica | Bandas de la hipertensión (en «Horas», solo la palabra) |

## Tabla principal (propuesta)

Puntos `[v, valor]`; entre dos puntos, interpolación lineal (el péptido C, sobre el logaritmo). Las cinco anclas de siempre (−1, −0,5, 0, +0,5, +1) son puntos más.

| Valor | Unidad | Referencia | Puntos | Bandas o cortes que se leen | Fuentes |
| --- | --- | --- | --- | --- | --- |
| Glucemia | mg/dL (mmol/L) | 70–130 en el sano (en ayunas, 70–99) | −1 → 30 · −0,5 → 40 · **−0,3 → 54** · **−0,15 → 70** · **0 → 90** · **+0,06 → 100** (U1) · **+0,15 → 126** · **+0,3 → 140** · **+0,4 → 180** · **+0,5 → 250** · +0,75 → 400 · +1 → 600 | < 54 nivel 2 (aviso «importante», −0,3) · 54–69 nivel 1 (aviso, −0,15) · ≥ 126 en ayunas, diabetes (corte de «↑») · 140 el sano tras comer (C15) · ≈ 180 umbral del riñón (433) · > 250 cetoacidosis clásica (S4, mapa) | [1] [2] [3] [4] [5] [6] |
| Cetonas | mmol/L | < 0,6 | 0 → 0,1 · **+0,12 → 0,6** (U4) · **+0,15 → 1,5** · **+0,35 → 3,0** · +0,6 → 6,0 · +1 → 10 | ≥ 0,6 cetosis · ≥ 1,5 no se hace ejercicio (corte de «↑», S-a) · ≥ 3,0 cetoacidosis (umbral de la 442 y del mapa) | [7] [8] [9] |
| HbA1c | % (mmol/mol) | < 5,7 (< 39) | −1 → 4,0 · −0,3 → 4,5 · −0,15 → 4,8 · 0 → 5,3 · +0,15 → 6,0 · +0,3 → 6,5 · +0,4 → 7,9 · +0,5 → 10,3 · +0,75 → 14 · +1 → 15 | 5,7–6,4 prediabetes · ≥ 6,5 (48 mmol/mol) diabetes. De +0,15 a +0,5, la glucosa media estimada de los mismos puntos (ADAG: HbA1c = (glucosa + 46,7) / 28,7) | [2] [10] [11] |
| Péptido C | nmol/L | 0,17–0,85 | −1 → 0,02 · −0,5 → 0,2 · 0 → 0,6 · +0,5 → 1,5 · +1 → 3 (logarítmica) | < 0,2 sugiere tipo 1 · > 0,6 sugiere tipo 2 | [12] [13] |
| Bicarbonato | mEq/L | 22–26 | −1 → 5 · −0,7 → 10 · −0,5 → 15 · −0,3 → 18 · −0,15 → 21 · 0 → 24 · +0,5 → 28 · +1 → 32 | ≤ 18 cetoacidosis · 15–18 leve · 10–15 moderada · < 10 grave | [5] [14] |
| Lactato | mmol/L | < 2 | −1 → 0,5 · 0 → 1,0 · **+0,15 → 2,0** · +0,5 → 4,0 · +1 → 8 | > 2 hiperlactatemia (corte de «↑») · > 5 con acidosis y metformina, acidosis láctica | [15] [16] [17] |
| Potasio | mmol/L | 3,5–5,0 | anclas de la hipertensión: 2,5 · 3,0 · 4,2 · 5,5 · 6,5 | — | (las de la hipertensión) |
| Creatinina | mg/dL | 0,6–1,2 | anclas de la hipertensión: 0,4 · 0,6 · 0,9 · 1,5 · 3,0 (`minimo` −0,15) | — | (las de la hipertensión) |
| Natremia | mmol/L | 135–145 | anclas de la hipertensión: 120 · 130 · 140 · 146 · 160 | — | (las de la hipertensión) |
| Glucosuria | tira | negativa | banda: hasta 0,15 «negativa» · hasta 0,5 «positiva» · desde 0,5 «muy positiva» | aparece por encima del umbral del riñón (≈ 180 mg/dL) | [6] |
| Diuresis | mL/día | 800–2000 | bandas de la hipertensión (oliguria · escasa · normal · abundante · poliuria) | > 3000 poliuria (la del debut) | (las de la hipertensión) |

### Notas por valor

- **Glucemia.** Los puntos en negrita son los de C15 y de los supuestos (S4, S-b); se mantienen tal cual. El tramo de +0,15 a +0,3 es muy plano (126 → 140): todo el «↑» bajo de la glucosa queda en 126–140, y el «↑» alto (+0,3 a +0,5) en 140–250 (V1). En estado estable la cifra es la **glucosa media**: por eso la tipo 2 del caso 7 (≈ 160) cuadra con su HbA1c (≈ 7,1 %). Aclaración propuesta: «en estado estable, la glucosa media del día; en "Minutos", "Horas" y la sesión, la del momento. Sano: 70–130 mg/dL a lo largo del día; diabetes con 126 o más en ayunas o 200 o más a las dos horas de una sobrecarga».
- **Cetonas.** Lo normal es 0,1 (el modelo no baja de 0). La flecha «↑» empieza en 1,5 (S-a, la contraindicación del ejercicio) y no en 0,6 (la cetosis): entre 0,6 y 1,5 la flecha dice «=» (V4). La cetoacidosis del mapa (0,35) cae en 3,0 mmol/L, el β-hidroxibutirato que corresponde a un bicarbonato de 18 (18184896, ya en la bibliografía).
- **HbA1c.** Por encima de lo normal (de +0,15 a +0,5) es la de la glucosa media de los mismos puntos con la fórmula del ADAG: 126 → 6,0 %; 140 → 6,5 %; 180 → 7,9 %; 250 → 10,3 %. Por debajo, la fórmula da cifras demasiado bajas (90 → 4,8 %), y se usa 5,3 % como lo normal (V2). Por encima de +0,75 se recorta en 14–15 % (V3). mmol/mol = (% − 2,15) × 10,929 (6,5 % → 48; 9,0 % → 75, [11]). En el modelo, la HbA1c de la tipo 1 sin insulina (0,55) queda algo por debajo de su glucemia (0,62): ≈ 11 % frente a una glucosa media de ≈ 320 (V2).
- **Péptido C.** Logarítmica, porque va de lo indetectable (tipo 1) al triple de lo normal (sulfonilurea con el riñón). Los cortes de las guías (< 0,2 tipo 1; > 0,6 tipo 2) caen en −0,5 y 0: el «↓↓» de la tipo 1 (−0,90) es ≈ 0,03, y la tipo 2 (+0,11) ≈ 0,7. Aclaración: «el péptido C sale del páncreas con la insulina propia: la inyectada no lo lleva. Con la enfermedad renal sale más alto (se elimina por el riñón)». Unidad: nmol/L, con ng/mL en la aclaración (V7).
- **Bicarbonato.** El mapa llama cetoacidosis a cetonas ≥ 0,35 con el bicarbonato ≤ −0,15, que es ≈ 21 mEq/L; la definición clínica pide 18 o menos (−0,3). Los casos con cetoacidosis del tema están todos en 17 o menos (caso 44b, 17; 38b, 17; 37a, 14; 4, 12; 11, 11) salvo el reto 8 (19) (V5). El ejercicio vigoroso (caso 46) baja a ≈ 19 por el lactato.
- **Lactato.** Ningún caso pasa de ≈ 4,3 (el ejercicio vigoroso) ni de 4,0 (la metformina con el riñón y una infección grave, 28b): el modelo no llega a la acidosis láctica de la metformina (> 5 con acidosis) (V6).
- **Glucosuria.** Sin cifra: la tira es lo que se mira en la consulta. El iSGLT2 la deja en «positiva» (0,35–0,38); en el paciente es muy positiva (V8).
- **Lo compartido.** Potasio, creatinina, natremia y diuresis con las anclas de la hipertensión (U1 de la natremia; V10). La enfermedad renal del tema (filtración −0,76) da creatinina ≈ 1,4 mg/dL.

## Comprobación caso a caso

Los 60 casos, fila a fila (98 filas; U14), en la escala, la partida y el momento de cada expectativa, con la calibración de la G7c (las instantáneas de `tests/instantaneas/glucemia*.json`). Entre corchetes, el valor del modelo. En «Horas», partida → final de la glucemia. La HbA1c, solo en estado estable sin la sesión (fuera, «—», como en la interfaz). Potasio y natremia en mmol/L; creatinina en mg/dL; péptido C en nmol/L.

| Caso · fila | Escala | Glucemia mg/dL (mmol/L) | Cetonas mmol/L | HCO₃ mEq/L | HbA1c % (mmol/mol) | Lactato | Péptido C nmol/L | K | Creat. | Na |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1a · Control: sano | Minutos | 90 (5,0) [0,00] | 0,1 [0,00] | 24 | — | 1,0 | 0,60 | 4,2 | 0,9 | 140 |
| 1b · Control: sano | Estable | 90 (5,0) [0,00] | 0,1 [0,00] | 24 | 5,3 (34) | 1,0 | 0,60 | 4,2 | 0,9 | 140 |
| 2 · Tras una comida rica en hidratos | Minutos | 130 (7,3) [0,20] | 0,1 [0,00] | 24 | — | 1,0 | 1,47 | 3,8 | 0,9 | 140 |
| 3a · Ayuno (cetosis fisiológica) | Días | 90 (4,9) [−0,02] | 2,2 [0,24] | 24 | — | 1,0 | 0,40 | 4,3 | 0,9 | 140 |
| 3b · Ayuno (cetosis fisiológica) | Estable | 85 (4,8) [−0,02] | 2,2 [0,25] | 24 | 5,2 (34) | 1,0 | 0,40 | 4,3 | 0,9 | 140 |
| 4a · Diabetes tipo 1 sin insulina: hacia la cetoacidosis | Días | 330 (18,4) [0,63] | 6,3 [0,63] | 12 | — | 1,0 | 0,03 | 4,9 | 0,9 | 138 |
| 4b · Diabetes tipo 1 sin insulina: hacia la cetoacidosis | Estable | 320 (17,9) [0,62] | 6,3 [0,63] | 12 | 11,1 (97) | 1,0 | 0,03 | 4,9 | 0,9 | 138 |
| 5 · Insulina residual | Estable | 140 (7,8) [0,30] | 0,3 [0,05] | 24 | 6,5 (47) | 1,0 | 0,23 | 4,5 | 0,9 | 140 |
| 6 · Resistencia a la insulina compensada (prediabetes) | Estable | 140 (7,7) [0,28] | 0,1 [0,00] | 24 | 6,4 (47) | 1,0 | 0,98 | 4,0 | 0,9 | 140 |
| 7 · Diabetes tipo 2 | Estable | 160 (9,0) [0,35] | 0,1 [0,00] | 24 | 7,1 (54) | 1,0 | 0,73 | 4,1 | 0,9 | 140 |
| 8 · Diabetes tipo 2 tras una comida | Minutos | 370 (20,6) [0,70] | 0,1 [0,00] | 24 | — | 1,0 | 1,52 | 3,8 | 0,9 | 137 |
| 9a · Estrés agudo en una persona sana | Minutos | 135 (7,5) [0,25] | 0,1 [0,00] | 24 | — | 2,4 | 0,43 | 4,3 | 0,9 | 140 |
| 9b · Estrés agudo en una persona sana | Días | 160 (9,0) [0,35] | 0,4 [0,07] | 24 | — | 2,4 | 0,62 | 4,2 | 0,9 | 140 |
| 10 · Estrés agudo en la tipo 2 (una infección) | Días | 325 (18,2) [0,63] | 1,9 [0,21] | 24 | — | 2,4 | 0,68 | 4,2 | 0,9 | 138 |
| 11 · Diabetes tipo 1 con una infección | Días | 395 (21,8) [0,74] | 6,5 [0,65] | 11 | — | 2,4 | 0,04 | 4,8 | 0,9 | 137 |
| 12 · Corticoides en una persona sana | Estable | 135 (7,4) [0,23] | 0,1 [0,00] | 24 | 6,3 (45) | 1,0 | 0,90 | 4,0 | 0,9 | 140 |
| 13 · Corticoides con resistencia (diabetes esteroidea) | Estable | 270 (15,0) [0,53] | 0,1 [0,00] | 24 | 10,0 (86) | 1,0 | 1,38 | 3,9 | 0,9 | 139 |
| 14 · Diabetes tipo 2 con enfermedad renal | Estable | 150 (8,5) [0,33] | 0,1 [0,00] | 24 | 6,8 (50) | 1,0 | 1,15 | 4,0 | 1,4 | 140 |
| 15 · Control: enfermedad renal sola | Estable | 85 (4,7) [−0,04] | 0,1 [0,00] | 24 | 5,2 (33) | 1,0 | 0,88 | 4,1 | 1,4 | 140 |
| 16 · La tipo 1 con insulina basal | Estable | 100 (5,5) [0,06] | 0,3 [0,04] | 24 | 5,6 (37) | 1,0 | 0,03 | 4,2 | 0,9 | 140 |
| 17 · Comer sin el bolo | Horas crónica | 100 (5,5) → 380 (21,0) [0,71] | 0,3 [0,04] | 24 | — | 1,0 | 0,03 | 4,2 | 0,9 | 137 |
| 18 · Comer con el bolo | Horas crónica | 100 (5,5) → 130 (7,1) [0,17] | 0,1 [0,00] | 24 | — | 1,0 | 0,03 | 3,6 | 0,9 | 140 |
| 19 · El bolo sin comer: hipoglucemia | Horas crónica | 100 (5,5) → 40 (2,2) [−0,50] | 0,1 [0,00] | 24 | — | 1,4 | 0,03 | 3,7 | 0,9 | 140 |
| 20 · El sano con la misma dosis | Horas crónica | 90 (5,0) → 65 (3,5) [−0,21] | 0,1 [0,00] | 24 | — | 1,1 | 0,25 | 3,9 | 0,9 | 140 |
| 21a · Una toma (15 g) | Horas crónica | 100 (5,5) → 60 (3,2) [−0,26] | 0,1 [0,00] | 24 | — | 1,1 | 0,03 | 3,7 | 0,9 | 140 |
| 21b · Dos tomas (30 g) | Horas crónica | 100 (5,5) → 95 (5,3) [0,03] | 0,1 [0,00] | 24 | — | 1,0 | 0,03 | 3,7 | 0,9 | 140 |
| 22a · Con poca insulina encima (22a) | Horas crónica | 100 (5,5) → 75 (4,2) [−0,11] | 0,1 [0,00] | 24 | — | 1,0 | 0,03 | 3,9 | 0,9 | 140 |
| 22b · Con mucha insulina encima (22b) | Horas crónica | 100 (5,5) → 60 (3,2) [−0,27] | 0,1 [0,00] | 24 | — | 1,1 | 0,03 | 3,7 | 0,9 | 140 |
| 23 · Glucagón con el depósito vacío | Horas crónica | 75 (4,2) → 40 (2,3) [−0,48] | 0,3 [0,05] | 24 | — | 1,4 | 0,03 | 3,9 | 0,9 | 140 |
| 24 · Cetoacidosis: la insulina | Horas aguda | 330 (18,4) → 125 (7,1) [0,16] | 0,6 [0,11] | 24 | — | 1,0 | 0,03 | 4,4 | 0,9 | 140 |
| 25a · Con la glucosa por vena | Horas aguda | 330 (18,4) → 95 (5,3) [0,03] | 0,1 [0,00] | 24 | — | 1,0 | 0,03 | 3,8 | 0,9 | 140 |
| 25b · La misma insulina sin glucosa | Horas aguda | 330 (18,4) → 40 (2,4) [−0,47] | 0,1 [0,00] | 24 | — | 1,3 | 0,03 | 3,8 | 0,9 | 140 |
| 26 · Glucosa sin insulina en la cetoacidosis | Horas aguda | 330 (18,4) → 535 (29,7) [0,92] | 6,3 [0,63] | 12 | — | 1,0 | 0,03 | 4,9 | 0,9 | 135 |
| 27 · Tipo 2 con metformina | Estable | 135 (7,4) [0,24] | 0,1 [0,00] | 24 | 6,3 (45) | 1,7 | 0,63 | 4,2 | 0,9 | 140 |
| 28a · Con enfermedad renal (28a) | Estable | 130 (7,3) [0,21] | 0,1 [0,00] | 24 | 6,2 (44) | 3,0 | 1,00 | 4,1 | 1,4 | 140 |
| 28b · Y una infección grave (28b) | Horas crónica | 130 (7,3) → 285 (15,7) [0,56] | 2,1 [0,23] | 20 | — | 4,0 | 1,01 | 4,1 | 1,4 | 139 |
| 28c · La infección sin metformina (28c) | Horas crónica | 150 (8,5) → 330 (18,4) [0,64] | 1,7 [0,17] | 24 | — | 2,4 | 1,11 | 4,1 | 1,4 | 138 |
| 28d · La infección sin enfermedad renal (28d) | Horas crónica | 135 (7,4) → 285 (15,9) [0,56] | 2,3 [0,25] | 24 | — | 3,0 | 0,62 | 4,2 | 0,9 | 139 |
| 29 · Tipo 2 con sulfonilurea | Estable | 135 (7,4) [0,24] | 0,1 [0,00] | 24 | 6,3 (45) | 1,0 | 1,54 | 3,8 | 0,9 | 140 |
| 30 · Tipo 2 con insulina basal | Estable | 130 (7,3) [0,20] | 0,1 [0,00] | 24 | 6,2 (44) | 1,0 | 0,60 | 3,7 | 0,9 | 140 |
| 31 · La hipoglucemia de la sulfonilurea | Estable | 65 (3,5) [−0,22] | 0,4 [0,06] | 24 | 4,7 (28) | 1,1 | 2,02 | 3,7 | 1,4 | 140 |
| 32 · Sulfonilurea sin célula β | Estable | 320 (17,9) [0,62] | 6,3 [0,63] | 12 | 11,1 (97) | 1,0 | 0,03 | 4,9 | 0,9 | 138 |
| 33 · GLP-1 y la comida | Horas crónica | 135 (7,6) → 225 (12,6) [0,47] | 0,1 [0,00] | 24 | — | 1,0 | 1,49 | 3,8 | 0,9 | 139 |
| 34 · Tipo 2 con GLP-1 | Estable | 135 (7,6) [0,26] | 0,1 [0,00] | 24 | 6,4 (46) | 1,0 | 0,65 | 4,2 | 0,9 | 140 |
| 35 · Tipo 2 con iSGLT2 | Estable | 130 (7,1) [0,17] | 0,3 [0,04] | 24 | 6,1 (43) | 1,0 | 0,56 | 4,2 | 0,9 | 140 |
| 36 · iSGLT2 con enfermedad renal | Estable | 135 (7,4) [0,23] | 0,1 [0,00] | 24 | 6,3 (45) | 1,0 | 1,03 | 4,1 | 1,4 | 140 |
| 37a · Con poca insulina y el iSGLT2 | Estable | 170 (9,4) [0,37] | 5,7 [0,57] | 14 | 7,3 (56) | 1,0 | 0,03 | 4,8 | 0,9 | 140 |
| 37b · La misma insulina sin el iSGLT2 | Estable | 290 (16,2) [0,57] | 5,7 [0,57] | 14 | 10,5 (92) | 1,0 | 0,03 | 4,8 | 0,9 | 138 |
| 38a · Tipo 2 (38a) | Días | 115 (6,3) [0,10] | 2,7 [0,31] | 24 | — | 1,0 | 0,34 | 4,4 | 0,9 | 140 |
| 38b · Tipo 2 con poca reserva (38b) | Días | 135 (7,4) [0,22] | 4,8 [0,50] | 17 | — | 1,0 | 0,13 | 4,6 | 0,9 | 140 |
| 39 · Control: sano con iSGLT2 | Estable | 80 (4,5) [−0,07] | 0,4 [0,07] | 24 | 5,1 (32) | 1,0 | 0,46 | 4,3 | 0,9 | 140 |
| 40 · Control: sano con metformina | Estable | 80 (4,5) [−0,07] | 0,4 [0,07] | 24 | 5,1 (32) | 1,7 | 0,46 | 4,3 | 0,9 | 140 |
| 41 · Control: sano con GLP-1 | Estable | 85 (4,6) [−0,05] | 0,1 [0,00] | 24 | 5,1 (32) | 1,0 | 0,48 | 4,3 | 0,9 | 140 |
| 42a · Con sulfonilurea | Estable | 60 (3,2) [−0,27] | 0,1 [0,00] | 24 | 4,6 (27) | 1,1 | 1,28 | 3,9 | 0,9 | 140 |
| 42b · Con insulina basal | Estable | 65 (3,5) [−0,21] | 0,1 [0,00] | 24 | 4,7 (28) | 1,1 | 0,25 | 3,9 | 0,9 | 140 |
| 43 · Insulina y enfermedad renal | Estable | 85 (4,6) [−0,06] | 0,1 [0,00] | 24 | 5,1 (32) | 1,0 | 0,04 | 4,1 | 1,4 | 140 |
| 44a · Con la insulina de siempre (44a) | Horas crónica | 100 (5,5) → 220 (12,2) [0,46] | 2,6 [0,30] | 24 | — | 2,2 | 0,03 | 4,2 | 0,9 | 140 |
| 44b · Lleva unos días poniéndose menos «porque no come» (4 | Horas aguda | 170 (9,6) → 315 (17,5) [0,61] | 4,6 [0,49] | 17 | — | 2,2 | 0,03 | 4,5 | 0,9 | 138 |
| 44c · Con un suplemento de insulina rápida (44c) | Horas crónica | 100 (5,5) → 125 (7,0) [0,16] | 0,5 [0,09] | 24 | — | 2,2 | 0,03 | 3,9 | 0,9 | 140 |
| 45a · durante | Estable · durante | 90 (5,0) [−0,00] | 0,1 [0,00] | 24 | — | 1,8 | 0,31 | 4,4 | 0,9 | 140 |
| 45b · al terminar | Estable · al terminar | 85 (4,6) [−0,05] | 0,1 [0,00] | 24 | — | 1,0 | 0,48 | 4,3 | 0,9 | 140 |
| 46a · vigorosa, durante | Estable · durante | 90 (5,1) [0,01] | 0,1 [0,00] | 19 | — | 4,3 | 0,21 | 4,5 | 0,9 | 140 |
| 46b · vigorosa, al terminar | Estable · al terminar | 75 (4,2) [−0,10] | 0,1 [0,00] | 24 | — | 1,0 | 0,40 | 4,3 | 0,9 | 140 |
| 46c · suave (46b), durante | Estable · durante | 90 (5,0) [−0,00] | 0,1 [0,00] | 24 | — | 1,3 | 0,45 | 4,3 | 0,9 | 140 |
| 47a · antes (en reposo) | Estable | 160 (9,0) [0,35] | 0,1 [0,00] | 24 | 7,1 (54) | 1,0 | 0,73 | 4,1 | 0,9 | 140 |
| 47b · durante | Estable · durante | 130 (7,3) [0,21] | 0,1 [0,00] | 24 | — | 1,8 | 0,39 | 4,3 | 0,9 | 140 |
| 47c · al terminar | Estable · al terminar | 135 (7,5) [0,25] | 0,1 [0,00] | 24 | — | 1,0 | 0,64 | 4,2 | 0,9 | 140 |
| 48a · antes (en reposo) | Estable | 100 (5,5) [0,06] | 0,3 [0,04] | 24 | 5,6 (37) | 1,0 | 0,03 | 4,2 | 0,9 | 140 |
| 48b · durante | Estable · durante | 65 (3,7) [−0,18] | 0,3 [0,04] | 24 | — | 1,8 | 0,03 | 4,2 | 0,9 | 140 |
| 48c · al terminar | Estable · al terminar | 75 (4,2) [−0,11] | 0,3 [0,04] | 24 | — | 1,0 | 0,03 | 4,2 | 0,9 | 140 |
| 48d · suave (48b), durante | Estable · durante | 85 (4,6) [−0,05] | 0,3 [0,04] | 24 | — | 1,3 | 0,03 | 4,2 | 0,9 | 140 |
| 48e · intensa (48c), durante | Estable · durante | 60 (3,3) [−0,24] | 0,3 [0,04] | 24 | — | 3,4 | 0,03 | 4,2 | 0,9 | 140 |
| 48f · intensa (48c), al terminar | Estable · al terminar | 65 (3,6) [−0,20] | 0,3 [0,04] | 24 | — | 1,1 | 0,03 | 4,2 | 0,9 | 140 |
| 49a · durante | Estable · durante | 60 (3,4) [−0,23] | 0,6 [0,11] | 24 | — | 1,8 | 0,03 | 4,1 | 0,9 | 140 |
| 49b · al terminar | Estable · al terminar | 65 (3,6) [−0,20] | 0,6 [0,11] | 24 | — | 1,1 | 0,03 | 4,1 | 0,9 | 140 |
| 50a · el bolo de siempre (50a), durante | Estable · durante | 65 (3,5) [−0,22] | 0,3 [0,04] | 24 | — | 1,8 | 0,03 | 3,8 | 0,9 | 140 |
| 50b · el bolo de siempre (50a), al terminar | Estable · al terminar | 65 (3,6) [−0,20] | 0,3 [0,04] | 24 | — | 1,1 | 0,03 | 3,8 | 0,9 | 140 |
| 50c · la mitad del bolo (50b), durante | Estable · durante | 90 (5,1) [0,01] | 0,3 [0,04] | 24 | — | 1,8 | 0,03 | 4,0 | 0,9 | 140 |
| 50d · la mitad del bolo (50b), al terminar | Estable · al terminar | 95 (5,4) [0,04] | 0,3 [0,04] | 24 | — | 1,0 | 0,03 | 4,0 | 0,9 | 140 |
| 51a · durante | Estable · durante | 125 (6,9) [0,14] | 0,3 [0,04] | 24 | — | 1,8 | 0,03 | 4,2 | 0,9 | 140 |
| 51b · al terminar | Estable · al terminar | 130 (7,2) [0,20] | 0,3 [0,04] | 24 | — | 1,0 | 0,03 | 4,2 | 0,9 | 140 |
| 52a · antes (en reposo) | Estable | 175 (9,8) [0,39] | 2,6 [0,30] | 24 | 7,5 (59) | 1,0 | 0,03 | 4,5 | 0,9 | 140 |
| 52b · durante | Estable · durante | 220 (12,1) [0,45] | 2,6 [0,30] | 24 | — | 1,8 | 0,03 | 4,5 | 0,9 | 140 |
| 52c · con menos insulina (52b), durante | Estable · durante | 295 (16,4) [0,57] | 5,0 [0,52] | 16 | — | 1,8 | 0,03 | 4,7 | 0,9 | 138 |
| 53a · durante | Estable · durante | 105 (5,7) [0,07] | 0,1 [0,00] | 24 | — | 1,8 | 1,21 | 3,9 | 0,9 | 140 |
| 53b · tipo 2 leve con enfermedad renal (53b), durante | Estable · durante | 65 (3,5) [−0,22] | 0,1 [0,00] | 24 | — | 1,8 | 1,99 | 3,8 | 1,4 | 140 |
| 54a · durante | Estable · durante | 115 (6,3) [0,11] | 0,1 [0,00] | 24 | — | 2,3 | 0,30 | 4,4 | 0,9 | 140 |
| 54b · tipo 2 leve con metformina, GLP-1 e iSGLT2 (54b), du | Estable · durante | 75 (4,1) [−0,12] | 0,1 [0,00] | 24 | — | 2,3 | 0,17 | 4,6 | 0,9 | 140 |
| 55a · durante | Estable · durante | 300 (16,7) [0,59] | 0,1 [0,00] | 24 | — | 1,8 | 1,22 | 3,9 | 0,9 | 138 |
| 55b · el sano (55b), durante | Estable · durante | 125 (7,1) [0,16] | 0,1 [0,00] | 24 | — | 1,8 | 1,16 | 3,9 | 0,9 | 140 |
| 56a · antes (en reposo) | Estable | 75 (4,2) [−0,10] | 2,1 [0,23] | 24 | 5,0 (31) | 1,0 | 0,03 | 4,2 | 0,9 | 140 |
| 56b · durante | Estable · durante | 70 (4,0) [−0,14] | 2,1 [0,23] | 24 | — | 1,8 | 0,03 | 4,2 | 0,9 | 140 |
| 57 · estado estable | Estable | 135 (7,6) [0,27] | 0,1 [0,00] | 24 | 6,4 (46) | 1,0 | 0,66 | 4,2 | 0,9 | 140 |
| 58a · antes (en reposo) | Estable | 80 (4,4) [−0,09] | 0,3 [0,04] | 24 | 5,0 (31) | 1,0 | 0,03 | 4,2 | 0,9 | 140 |
| 58b · durante | Estable · durante | 60 (3,3) [−0,25] | 0,3 [0,04] | 24 | — | 1,9 | 0,03 | 4,2 | 0,9 | 140 |
| 59a · antes (en reposo) | Estable | 200 (11,1) [0,43] | 2,6 [0,30] | 24 | 8,0 (64) | 2,2 | 0,03 | 4,2 | 0,9 | 140 |
| 59b · durante | Estable · durante | 220 (12,3) [0,46] | 2,6 [0,30] | 24 | — | 2,5 | 0,03 | 4,2 | 0,9 | 139 |
| 60 · durante | Estable · durante | 100 (5,5) [0,06] | 2,2 [0,25] | 24 | — | 1,8 | 0,28 | 4,5 | 0,9 | 140 |

### Lo que dice la tabla

- **Cuadra con la clínica:** el sano (90 mg/dL, 5,3 %); la prediabetes por resistencia (≈ 140 de media y 6,4 %) y por corticoides (≈ 135 y 6,3 %); la tipo 2 (≈ 160 y 7,1 %); la cetoacidosis del debut (≈ 330 mg/dL, cetonas ≈ 6,3, bicarbonato ≈ 12, potasio ≈ 4,9, natremia ≈ 138, HbA1c ≈ 11 %); la euglucémica con un iSGLT2 (≈ 170 mg/dL, cetonas ≈ 5,7, bicarbonato ≈ 14); la cetosis del ayuno (≈ 90 mg/dL con cetonas ≈ 2,2 y bicarbonato 24); las hipoglucemias de los tratamientos y de la sesión (40–70 mg/dL); el «no empezar» de la sesión (52a, 56a y 59a: cetonas ≈ 2,1–2,6, por encima de 1,5); el péptido C de la tipo 1 (≈ 0,03), de la sulfonilurea (1,3–2,0) y de la enfermedad renal (0,9–1,2).
- **Se pasa:** la glucosa tras comer sin insulina suficiente. La tipo 2 tras comer (caso 8, «Minutos»): ≈ 370 mg/dL; comer sin el bolo (17, «Horas»): ≈ 380; la tipo 2 andando después de comer (55a): ≈ 300. En la clínica, la tipo 2 tras una comida suele quedar en 180–250. Es el límite de la glucemia sin inercia del modelo, con el tramo de +0,5 a +0,75 (250 → 400) (V9).
- **Se queda corto:** el ayuno largo (caso 3b, estado estable): cetonas ≈ 2,2 mmol/L; tras varios días de ayuno pueden ser más altas. El iSGLT2 deja la glucosuria en «positiva» (V8). La metformina con el riñón no llega a la acidosis láctica (V6).
- **En el borde:** la tipo 1 con su basal (16, 48a, 58a) tiene las cetonas en ≈ 0,5 mmol/L, justo por debajo de 0,6. Sale «=» y la cifra es normal, pero cerca del corte de la cetosis (V4). El caso 44c (suplemento de rápida) baja a ≈ 125 mg/dL con cetonas ≈ 1,0: la cetosis ya no es «↑» pero en la clínica seguiría por encima de 0,6.
- **La HbA1c de los sanos con fármacos** (39–41) es ≈ 5,1 % y la de la hipoglucemia de la sulfonilurea (31, 42a) ≈ 4,6–4,7 %: no hay casos con la HbA1c en el tramo de −0,3 o menos.

## Fuentes

Cotejadas el 3 dic 2026 contra el resumen de PubMed salvo [8], que está en el texto completo (ya cotejada en el repositorio). «Nuevo»: no está en la bibliografía común.

| # | PMID | Cita | Frase | Para |
| --- | --- | --- | --- | --- |
| [1] | 3524617 | Levine R. Monosaccharides in health and disease. Annu Rev Nutr. 1986;6:211-24. | «In healthy persons, glucose homeostasis maintains blood glucose levels between 70 and 130 mg/dl despite perturbations by meals, fasting, and exercise.» | Glucemia: rango del sano |
| [2] | 28613650 (nuevo) | Regalla DKR, Easton-Carr R. Prediabetes (StatPearls). 2026. | «Diabetes mellitus is diagnosed by a fasting plasma glucose of 126 mg/dL (7.0 mmol/L) or higher, a 2-hour plasma glucose of 200 mg/dL (11.1 mmol/L) or higher during a 75-g oral glucose tolerance test, an HbA1c of 6.5% or higher, or a random plasma glucose of 200 mg/dL or higher in a patient with classic symptoms or hyperglycemic crisis.» · «Prediabetes is defined as fasting plasma glucose 100 to 125 mg/dL, 2-hour plasma glucose 140 to 199 mg/dL, or HbA1c 5.7% to 6.4%.» | Glucemia y HbA1c: cortes de la diabetes y la prediabetes |
| [3] | 42383405 | Copur S, Mizrak B, Ozbek L, et al. Once-Weekly Subcutaneous Insulin Efsitora for the Management of Diabetes Mellitus: A Systematic Review and Meta-Analysis Study. Medeni Med J. 2026;41(2):203-211. | «classified as level 1 (54-69 mg/dL), level 2 (<54 mg/dl), or level 3 (any hypoglycemic episode characterized by altered mental and/or physical functioning requiring assistance)» | Glucemia: −0,15 ≈ 70 y −0,3 ≈ 54 |
| [4] | 33651569 (nuevo) | Cowie CC, Casagrande SS, Menke A, et al. Classification and Diagnosis of Diabetes (Diabetes in America, 3.ª ed.). 2018. | «impaired glucose tolerance (IGT), 2-hour PG 140-199 mg/dL» | Glucemia: después de comer (y apartado 3.4 de la propuesta) |
| [5] | 15887449 | Trachtenbarg DE. Diabetic ketoacidosis. Am Fam Physician. 2005;71(9):1705-14. | «A diagnosis of diabetic ketoacidosis requires the patient's plasma glucose concentration to be above 250 mg per dL (although it usually is much higher), the pH level to be less than 7.30, and the bicarbonate level to be 18 mEq per L or less.» | Glucemia +0,5 ≈ 250 (S4); bicarbonato ≤ 18 |
| [6] | 31770476 (nuevo) | Hieshima K, Sugiyama S, Yoshida A, et al. Elevation of the renal threshold for glucose is associated with insulin resistance and higher glycated hemoglobin levels. J Diabetes Investig. 2020;11(3):617-625. | «The renal threshold for glucose (RTg) corresponds to a blood glucose level of ~180 mg/dL» | Glucemia +0,4 ≈ 180; glucosuria |
| [7] | 28685968 (nuevo) | Gao L, Li Y, Fei D, et al. Prevalence of and risk factors for diabetic ketosis in Chinese diabetic patients with random blood glucose levels >13.9 mmol/L: Results from the CHina study in prEvalence of diabetiC Ketosis (CHECK) study. J Diabetes. 2018;10(3):249-255. | «242 (19.6%) had DK (blood ketone levels ≥0.6 mmol/L)» | Cetonas: cetosis desde 0,6 |
| [8] | 36537529 | Adolfsson P, Taplin CE, Zaharieva DP, et al. ISPAD Clinical Practice Consensus Guidelines 2022: Exercise in children and adolescents with diabetes. Pediatr Diabetes. 2022;23(8):1341-1372. | «Ketonemia ≥1.5 mmol/L is an absolute contraindication to initiation and continuation of physical exercise.» | Cetonas +0,15 ≈ 1,5 (S-a) |
| [9] | 18184896 | Sheikh-Ali M, Karon BS, Basu A, et al. Can serum beta-hydroxybutyrate be used to diagnose diabetic ketoacidosis? Diabetes Care. 2008;31(4):643-7. | «A HCO(3) level of 18 mEq/l corresponded with betaOHB levels of 3.0 and 3.8 mmol/l in children and adults, respectively.» | Cetonas +0,35 ≈ 3,0 (umbral de la 442) |
| [10] | 18540046 | Nathan DM, Kuenen J, Borg R, et al. Translating the A1C assay into estimated average glucose values. Diabetes Care. 2008;31(8):1473-8. | «Linear regression analysis between the A1C and AG values provided the tightest correlations (AG(mg/dl) = 28.7 x A1C - 46.7, R(2) = 0.84, P < 0.0001), allowing calculation of an estimated average glucose (eAG) for A1C values.» · «A1C levels can be expressed as eAG for most patients with type 1 and type 2 diabetes.» | HbA1c desde la glucosa media |
| [11] | 29921132 (nuevo) | Lenters-Westra E, English E. Evaluation of Four HbA1c Point-of-Care Devices Using International Quality Targets: Are They Fit for the Purpose? J Diabetes Sci Technol. 2018;12(4):762-770. | «at 48 and 75 mmol/mol (6.5 and 9.0% NGSP)» | HbA1c en mmol/mol |
| [12] | 40781799 (nuevo) | Schleicher E, Kabytaev K, Nauck M, et al. Call for Standardization of C-Peptide Measurement. J Diabetes Sci Technol. 2026;20(6):1975-1984. | «<0.2 nmol/L C-peptide levels suggest the presence of type 1 DM while C-peptide levels >0.6 nmol/L indicate type 2 DM.» | Péptido C: cortes |
| [13] | 30027696 (nuevo) | Oh J, Kim JH, Park HD. Clinical Utility and Cross-Reactivity of Insulin and C-Peptide Assays by the Lumipulse G1200 System. Ann Lab Med. 2018;38(6):530-537. | «Reference intervals of insulin and C-peptide were 7.64-70.14 pmol/L and 0.17-0.85 nmol/L, respectively.» | Péptido C: rango normal |
| [14] | 41375809 (nuevo) | Alfayez OM, Almutairi GG, Alqudhibi SB, et al. Precipitating Factors, Complications, and Outcomes of Diabetic Ketoacidosis (DKA) in Adults and Pediatrics: A Descriptive Study from Two Tertiary Centers in Riyadh, Saudi Arabia. J Clin Med. 2025;14(23). | «mild (pH 7.25-7.30; HCO3- 15-18 mmol/L), moderate (pH 7.00-7.24; HCO3- 10-15 mmol/L), and severe (pH < 7.00; HCO3- < 10 mmol/L)» | Bicarbonato: gravedad de la cetoacidosis |
| [15] | 23649098 (nuevo) | Sterling SA, Puskarich MA, Shapiro NI, et al. Characteristics and outcomes of patients with vasoplegic versus tissue dysoxic septic shock. Shock. 2013;40(1):11-4. | «Some patients with septic shock present with hypotension and hyperlactatemia greater than 2 mmol/L (tissue dysoxic shock), whereas others have hypotension alone with normal lactate (vasoplegic shock).» | Lactato: > 2 (frase de sepsis; V6) |
| [16] | 36040976 (nuevo) | Thammavaranucupt K, Phonyangnok B, Parapiboon W, et al. Metformin-associated lactic acidosis and factors associated with 30-day mortality. PLoS One. 2022;17(8):e0273678. | «MALA was defined by a history of metformin administration, metabolic acidosis (arterial blood gas pH <7.35 or HCO3 <15 mmol/L), and elevated plasma lactate level (>5 mmol/L).» | Lactato: la acidosis láctica de la metformina |
| [17] | 24703052 | Garcia-Alvarez M, Marik P, Bellomo R. Stress hyperlactataemia: present understanding and controversy. Lancet Diabetes Endocrinol. 2014;2(4):339-347. | «An increased blood lactate concentration is common during physiological (exercise) and pathophysiological stress (stress hyperlactataemia).» | Lactato: ejercicio y estrés |

17 artículos y 19 frases; 10 nuevos. Las anclas compartidas (potasio, creatinina, natremia, diuresis) llevan las frases de la hipertensión y la natremia, que ya están en el repositorio. Dos de los nuevos ([2] StatPearls y [4] Diabetes in America) son capítulos de libro indexados en PubMed, sin revista: valen para el cotejo (tienen resumen), pero si Fable prefiere artículos, la ADA tiene frases parecidas en sus «Standards of Care» (su resumen en PubMed no trae las cifras).

## Qué necesita el motor o la interfaz

| Qué | Cambio | Otros temas |
| --- | --- | --- |
| `ValorOrientativo.puntos` (`src/motor/valores.ts`) | Opcional: `[v, valor][]` ordenados, con interpolación lineal entre puntos (o sobre el logaritmo con `interpolacion: 'log'`). Si está, manda sobre `anclas`. Test: los puntos de C15 caen donde dicen | Sin el campo, igual |
| `conPartida` | En «Horas», partida → final en la glucemia, las cetonas, el bicarbonato y el potasio (como la natremia de U9) | Ya existe |
| HbA1c fuera del estado estable | «—», también con los valores orientativos (`analiticaSoloEstable`) | Ya existe |
| Glucosuria | Bandas con `hasta` propios (0,15 y 0,5), sin cifra | Ya existe |
| `Tema.valores` del tema | `orientativos` y `nota` (como `notaValores` de la IC: «el simulador calcula flechas, no cifras…»), con una frase propia: «en estado estable, la glucemia es la media del día» | — |
| Fuentes | `fuentesValores` con las 19 frases, en `fuentesDeTextos` o como en la IC, cotejadas por `npm run cotejar -- glucemia` | — |
| Tests | `tests/valores-glucemia.test.ts`: puntos, la tabla caso a caso (una muestra) y la HbA1c con «—» | — |

## Preguntas para Edu

| # | Pregunta | Opciones | Recomiendo |
| --- | --- | --- | --- |
| V1 | Las anclas de C15 y de S-b (+0,15 ≈ 126, +0,3 ≈ 140) dejan el «↑» bajo de la glucosa muy plano | **A.** Tal cual, con `puntos`: el corte de «↑» es el de la diabetes en ayunas y el sano tras comer no pasa de 140. **B.** Una curva suave (+0,15 ≈ 115; S-b deja de valer y la nota de la sesión pierde el 126). **C.** Cinco anclas fijas | **A.** Las dos anclas están aprobadas (C15) o en uso (S-b, nota de precaución de la sesión) |
| V2 | La HbA1c: ¿con la fórmula del ADAG desde la glucemia por encima de lo normal, y 5,3 % en 0? | **A.** Sí. **B.** Anclas propias sin la fórmula | **A.** La glucosa media y la HbA1c dicen lo mismo, como en la clínica |
| V3 | HbA1c por encima de +0,75: ¿se recorta en 14–15 %? | **A.** Sí. **B.** La fórmula sin recorte (llegaría a 22 %) | **A.** |
| V4 | Cetonas: el «↑» empieza en 1,5 (S-a) y la cetosis clínica en 0,6 | **A.** Tal cual, con la aclaración «entre 0,6 y 1,5 hay cetosis leve; el simulador marca "↑" desde 1,5». **B.** Mover S-a (+0,15 ≈ 0,6): cambia el «no empezar» de la sesión, que lee la flecha | **A.** B cambia el sentido de un aviso aprobado |
| V5 | Bicarbonato: la cetoacidosis del mapa empieza en ≈ 21 y la clínica en 18 | **A.** Anclas de la tabla (−0,15 ≈ 21, −0,3 ≈ 18), con la aclaración. **B.** −0,15 ≈ 18 (el esfuerzo vigoroso bajaría a ≈ 15, que no es real) | **A.** Los casos con cetoacidosis están todos en 17 o menos, salvo el reto 8 (19) |
| V6 | Lactato: la frase del > 2 es de sepsis; el modelo no llega a la acidosis láctica de la metformina | **A.** Las anclas y la frase; la aclaración dice que el simulador no llega a la acidosis láctica. **B.** Buscar otra frase del rango normal en la G8b | **A** y, si aparece, **B** |
| V7 | Péptido C: ¿en nmol/L o en ng/mL? | **A.** nmol/L (las guías), con «× 3 = ng/mL» en la aclaración. **B.** ng/mL (lo que dan muchos laboratorios en España) | **A.** Los cortes de las guías están en nmol/L |
| V8 | Glucosuria: ¿banda de la tira o cifra? | **A.** Banda («negativa», «positiva», «muy positiva»), con la aclaración de que el iSGLT2 la deja muy positiva en el paciente. **B.** Cifra en g/día | **A.** El modelo no la calibra en g/día |
| V9 | La glucemia tras comer sin insulina suficiente se pasa (≈ 300–380 mg/dL) | **A.** Dejarlo y decirlo en la aclaración de «Minutos» y «Horas»: «tras una comida el simulador exagera el pico». **B.** Bajar el punto +0,75 a ≈ 330 (el debut pasaría a ≈ 300) | **A.** El debut con cetoacidosis tiene que seguir por encima de 250 |
| V10 | ¿Las anclas compartidas (potasio, creatinina, natremia, diuresis) iguales que en los otros temas? | **A.** Sí. **B.** Propias | **A.** El mismo paciente sale igual en los cuatro temas |
| V11 | ¿Cifras en los enunciados de los retos? | **A.** Sin cifras, como en los otros temas. **B.** Con las de esta tabla | **A** hasta que estén aprobadas; después, B en los retos 2 y 6 (HbA1c) |
| V12 | Glucemia en estado estable = glucosa media del día | **A.** Sí, y se dice en la nota de los valores. **B.** Glucosa en ayunas | **A.** Es lo que cuadra con la HbA1c y con la sesión; en ayunas, el ayuno es otra rueda |
