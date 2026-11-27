# Valores orientativos de la insuficiencia cardíaca (fase IC8a)

27 nov 2026 · rama `insuficiencia-cardiaca` · **borrador para Edu y para la revisión de Fable 5.2**. Solo documento: no cambia el modelo, el código ni los tests. Es el equivalente, para este tema, de `docs/valores-orientativos.md` (hipertensión) y `docs/natremia/valores-orientativos.md`. La propuesta del uso docente (retos, notas e interacciones) está en `docs/insuficiencia-cardiaca/propuesta-ic8.md`.

## Resumen

- **La misma capa que en los otros dos temas.** Una tabla de traducción, como datos del tema (`Tema.valores.orientativos`, hoy vacía en `src/temas/insuficiencia-cardiaca/tema.ts`), de la escala del modelo (−1 a 1) a valores clínicos, con cinco anclas por analito (v = −1, −0,5, 0, +0,5, +1). El motor no se toca. **Una novedad:** el NT-proBNP necesita interpolación logarítmica (V2).
- **Diez valores.** Los siete del panel (`panelAnalitica`: NT-proBNP, FEVI, natremia, creatinina, potasio, sodio urinario y diuresis) y tres que no son analítica pero tienen cifra clínica y salen en el plano del perfil o en la pestaña «Ejercicio»: **presión de llenado** (como presión capilar pulmonar), **gasto cardíaco** (como índice cardíaco) y **capacidad** (como VO2 pico).
  - **Con cifra:** NT-proBNP (logarítmica), FEVI, presión capilar pulmonar, índice cardíaco, natremia, potasio y creatinina.
  - **Con banda:** sodio urinario, diuresis y capacidad (VO2 pico, V7).
  - **Sin traducción:** mecanismos, volúmenes, agua y sodio corporales, presiones arteriales (V9).
- **Recomendación principal:** las anclas de la natremia y de la hipertensión en lo que comparten (natremia 120 · 130 · 140 · 146 · 160; potasio 2,5 · 3,0 · 4,2 · 5,5 · 6,5; creatinina 0,4 · 0,6 · 0,9 · 1,5 · 3,0), y anclas nuevas en el resto. Con ellas las lecciones caen donde las pone la clínica:
  - FE reducida descompensada (caso 3): NT-proBNP ≈ 3100 pg/mL, FEVI ≈ 25 %, presión capilar ≈ 32 mmHg, índice ≈ 2,1 L/min/m², natremia ≈ 136.
  - FE reducida compensada (caso 4): NT-proBNP ≈ 850, FEVI ≈ 37 %.
  - FE conservada del mayor (caso 6): FEVI ≈ 60 % con NT-proBNP ≈ 1100 y presión capilar ≈ 21: la FEVI normal con congestión.
  - Enfermedad renal sola (caso 14): NT-proBNP ≈ 270 con la presión capilar en 10 (la trampa del NT-proBNP, IC-E7).
  - Hiperpotasemia (caso 33): potasio ≈ 5,7 mmol/L; el aviso salta en v = 0,5, que es 5,5 (el corte clásico).
  - Sesión en la FE conservada (caso 43): presión capilar ≈ 30 mmHg durante el esfuerzo (corte del estudio de esfuerzo, ≥ 25).
- **Riesgos que hay que decidir:** el perfil hemodinámico corta en v = ±0,15, que son ≈ 13 mmHg y ≈ 2,8 L/min/m², por debajo de los cortes del catéter (18 y 2,2) (V3); la capacidad del entrenamiento sube mucho más que en los ensayos (V7); el NT-proBNP del modelo se mueve en horas y durante la sesión, y en la clínica no (V5).
- **Fuentes:** 31 frases de 22 artículos de PubMed, **todas cotejadas** con E-utilities el 27 nov 2026 contra el resumen, con la normalización de `scripts/cotejo.ts`. 14 artículos no están en la bibliografía común. Sin frase: el corte del sodio urinario tras el diurético (< 50–70 mmol/L, del documento de la HFA de 2019, PMID 30600580, que no tiene el texto completo en PubMed Central) y el rango normal de la FEVI por encima de 50 %.
- **Preguntas para Edu: V1–V10**, al final.

## Cómo se ha trabajado

1. Se leyeron `src/motor/valores.ts`, `src/temas/hipertension/valores.ts`, `src/temas/natremia/valores.ts`, `docs/natremia/valores-orientativos.md` y `docs/natremia/revision-n8-fable.md` (U1–U12). En la insuficiencia cardíaca, `src/temas/insuficiencia-cardiaca/` (panel, avisos, perfil y los 55 casos).
2. Se simularon los 55 casos (con la calibración de la IC7d) en la escala, la partida y el momento de su primera expectativa, con un script tsx temporal que no queda en el repositorio, y se tradujeron con las anclas propuestas (`interpolar` de `src/motor/valores.ts`; el NT-proBNP, sobre el logaritmo). Tabla en «Comprobación caso a caso».
3. Las frases se buscaron con E-utilities (`esearch`, `efetch`, `NODE_USE_ENV_PROXY=1`) y se cotejaron con `normalizarXml` y `esta` de `scripts/cotejo.ts`.

## Qué se traduce

| Nodo | Valor clínico | ¿Se traduce? | Modo propuesto | Motivo |
| --- | --- | --- | --- | --- |
| `ntprobnp` | NT-proBNP | Sí | Cifra, **interpolación logarítmica**, dos cifras significativas | Los cortes son la lección (125 en la crónica; 300 y 450 · 900 · 1800 por edad en la aguda). Va de decenas a miles de pg/mL: lineal no sirve (V2) |
| `fevi` | FEVI | Sí | Cifra (paso 1 %) | Las categorías (≤ 40, 41–49, ≥ 50, y «mejorada») son la lección (IC-E1, IC-E2) |
| `presionLlenado` | Presión capilar pulmonar | Sí, en la ficha y en el perfil | Cifra (paso 1 mmHg) | Es el eje «congestión» del perfil. En la clínica se estima con la exploración, no con un catéter (V3) |
| `gc` | Índice cardíaco | Sí, en la ficha y en el perfil | Cifra (paso 0,1 L/min/m²) | Es el eje «perfusión» del perfil (V3) |
| `natremia` | Sodio plasmático | Sí | Cifra (paso 1 mmol/L) | Anclas de la natremia: la hiponatremia por dilución (IC-E8) |
| `potasio` | Potasio plasmático | Sí | Cifra (paso 0,1) | Anclas compartidas; el aviso de potasio alto salta en 5,5 |
| `creatinina` | Creatinina plasmática | Sí | Cifra (paso 0,1; por debajo de −0,15, «normal») | Anclas compartidas |
| `sodioU` | Sodio urinario (muestra aislada) | Sí | Banda, como en la natremia | La retención y la respuesta al diurético (V6) |
| `diuresis` | Diuresis | Sí | Banda; en «Horas», solo la palabra | Como en la natremia (U7) |
| `capacidad` | VO2 pico | Sí, como banda | Banda sin cifra (V7) | La subida del entrenamiento es mucho mayor que la de los ensayos |
| `pas`, `pad`, `pam` | Presión arterial | No (V9) | Flecha | En este tema la lección es su forma (no baja hasta tarde, no sube con el esfuerzo), no la cifra |
| Mecanismos, `vec`, `agua`, `sodio`, `presionVenosa`, `musculo` | — | No | Flecha | No se miden como cifra |

## Tabla principal (propuesta)

| Valor | Unidad | Referencia | −1 | −0,5 | 0 | +0,5 | +1 | Bandas o cortes que se leen | Fuentes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| NT-proBNP | pg/mL | < 125 fuera de la urgencia; < 300 descarta la aguda | 10 | 25 | 50 | 1000 | 10 000 | 125 en v ≈ 0,15; 300 en v ≈ 0,30; 900 en v ≈ 0,48; 1800 en v ≈ 0,63; 5180 en v ≈ 0,86 | [1] [2] [3] [4] [5] [6] |
| FEVI | % | ≥ 50 | 15 | 30 | 60 | 68 | 75 | ≥ 50 conservada (v ≥ −0,17); 41–49 ligeramente reducida; ≤ 40 reducida (v ≤ −0,33) | [7] |
| Presión capilar pulmonar | mmHg | < 15 en reposo | 3 | 6 | 10 | 20 | 35 | 15 en v ≈ 0,25; 18 en v ≈ 0,40; 25 en v ≈ 0,67 (esfuerzo) | [8] [9] [10] |
| Índice cardíaco | L/min/m² | ≈ 2,5–4 | 1,5 | 2,2 | 3,0 | 5,0 | 8,0 | ≤ 2,2 bajo (v ≤ −0,5) | [8] [11] [10] |
| Natremia | mmol/L | 135–145 | 120 | 130 | 140 | 146 | 160 | < 135 hiponatremia (v ≤ −0,25) | [12] [13] |
| Potasio | mmol/L | 3,5–5,0 (óptimo en la insuficiencia, 4,2–5,0) | 2,5 | 3,0 | 4,2 | 5,5 | 6,5 | < 3,5 en v ≈ −0,29; 5,0 en v ≈ 0,31; 5,5 en v = 0,5 | [14] [15] [16] [17] |
| Creatinina | mg/dL | ≈ 0,6–1,2 (**pendiente**, como en la natremia) | 0,4 | 0,6 | 0,9 | 1,5 | 3,0 | — | [18] |
| Sodio urinario | mmol/L | Sin rango: depende de la sal y del diurético | (10) | (20) | (50) | (100) | (150) | muy bajo (< 30) · bajo · normal (> 30) · alto · muy alto | `docs/natremia/valores-orientativos.md`; corte tras el diurético pendiente (V6) |
| Diuresis | mL/día | ≈ 800–2000 | (400) | (800) | (1500) | (3000) | (6000) | oliguria · escasa · normal · abundante · poliuria; en «Horas», solo la palabra | `docs/valores-orientativos.md` |
| VO2 pico | mL/kg/min | Depende de la edad y del sexo | — | — | — | — | — | muy baja (≤ 14) · baja (≈ 14–20) · normal para la edad · alta · muy alta | [19] [20] [21] [22] |

Entre paréntesis, las anclas de los valores en modo banda, que no se muestran.

### Notas por valor

**NT-proBNP.**
- Dos escenarios, dos cortes [2]: fuera de la urgencia (disnea de esfuerzo) descarta por debajo de **125 pg/mL** [4]; en la urgencia, **300** descarta y **450 · 900 · 1800** confirman según la edad (< 50, 50–75, > 75) [3]. Por encima de 5180, peor pronóstico a corto plazo [3].
- Sube con la edad [5] [6] (más de la mitad de los sanos de 70 años o más pasan de 125), con la enfermedad renal [23] y con la fibrilación [24]. La obesidad lo baja (cortes un 50 % más bajos) [2].
- **Por qué logarítmica.** Con anclas 50 · 1000 · 10 000 en v = 0 · 0,5 · 1, la interpolación sobre el logaritmo pone el 125 justo en v = 0,15, donde empieza «↑», y el 900 cerca de v = 0,5, donde empieza «↑↑». Con interpolación lineal y las mismas anclas, v = 0,15 sería ≈ 340: el «↑» empezaría por encima del corte de la crónica. Ninguna elección de anclas lineales deja a la vez el sano en ≈ 50 y la descompensada en miles (V2).
- **El ARNI.** En el modelo el ARNI baja el NT-proBNP (relación 354) y sube los péptidos activos: la cifra es la del NT-proBNP, que es la que se sigue midiendo con el ARNI (caso 22, «la trampa del BNP»).
- **Lo que no es.** El modelo no tiene la vida media del péptido. En «Horas» (caso 28: de ≈ 1900 a ≈ 470 en las primeras horas) y durante la sesión (caso 43: de ≈ 1100 a ≈ 1900) baja o sube más deprisa que en la clínica (V5).

**FEVI.**
- Categorías de la definición universal [7]: reducida ≤ 40 %, ligeramente reducida 41–49 %, conservada ≥ 50 % y **mejorada** (de ≤ 40 a > 40 con una subida de al menos 10 puntos).
- Con estas anclas: caso 4 (daño 0,4) ≈ 37 %; caso 3 (daño 1) ≈ 25 %; caso 16 (daño 0,6 con los pilares) ≈ 40 %, desde ≈ 30 % sin ellos (caso 38): **sube 10 puntos, pero no pasa de 40**. Es una buena lección y está en el borde: con una décima más de pilares sería «mejorada» (V4).
- En la sesión sube a ≈ 64 % en el sano (contractilidad del simpático). No se suele medir así: la ficha lo dice.

**Presión capilar pulmonar e índice cardíaco.**
- Los cortes clásicos de los cuatro perfiles con catéter son **18 mmHg y 2,2 L/min/m²** [8]. Los perfiles de Nohria se estiman con la exploración [10]. Normal en reposo: presión capilar < 15 [9]; en el esfuerzo, ≥ 25 es la FE conservada [9].
- **El perfil del simulador corta antes**: «húmedo» desde v = 0,15 (≈ 13 mmHg) y «frío» desde v = −0,15 (≈ 2,8 L/min/m²). Con unas anclas que pusieran los cortes del catéter en ±0,15, el sano y el descompensado quedarían casi juntos. Propuesta: las anclas de la tabla y una frase en la ficha del perfil («los cortes del catéter son 18 y 2,2; el simulador marca la tendencia antes») (V3).
- Durante la sesión: sano ≈ 6,2 L/min/m² y 10 mmHg; FE conservada ≈ 30 mmHg (caso 43); el mayor sin diagnóstico (caso 44) ≈ 15 mmHg, en el borde, que es la lección de la disnea «inexplicada».

**Natremia.**
- Anclas de la natremia y de la hipertensión. En la insuficiencia cardíaca la hiponatremia (< 135) es frecuente al ingreso y empeora el pronóstico [12]; el riesgo sube por cada 3 mmol/L por debajo de 140 [12].
- El modelo la baja poco: ≈ 136 en la FE reducida descompensada (caso 3), ≈ 134–135 en «Horas» (casos 25, 27 y 28). Cuadra con una hiponatremia leve, la más frecuente. La profunda (< 125) no sale.

**Potasio.**
- Anclas compartidas. En la insuficiencia el riesgo más bajo está entre 4,2 y 5,0 [14]; la hipopotasemia empeora el pronóstico [14]. El antagonista dobla la hiperpotasemia [15], y el bloqueo del eje con el riñón enfermo es la complicación más importante [16].
- Con los pilares el potasio queda en ≈ 5,0–5,4 (casos 16, 18, 19): **«hiperpotasemia leve»**, que en la FE reducida no empeora el pronóstico [14]. Con el IECA, el antagonista y el riñón enfermo, ≈ 5,7 (caso 33, aviso). Con el asa intravenosa (casos 27 y 28) o con asa y tiazida (reto 12 de la propuesta), ≈ 3,3 [17].

**Creatinina.** Anclas compartidas (rango normal pendiente, como en la natremia). Cardiorrenal (caso 12) ≈ 1,8 mg/dL; enfermedad renal sola ≈ 1,6; FE reducida descompensada ≈ 1,5, por la congestión venosa más que por el gasto [18].

**Sodio urinario.** Bandas de la natremia. La lección aquí: **bajo** con edemas (el riñón retiene, IC-E3: casos 2, 3, 20) y **muy alto** con el asa intravenosa (casos 27, 28, 40). El corte de la respuesta al diurético (< 50–70 mmol/L a las 2 horas) es del documento de la HFA [25], sin frase en el resumen: queda **pendiente** (V6).

**VO2 pico (capacidad).**
- Clases de Weber [19]: de 23 (A) a 8,4 mL/kg/min (D). Corte del trasplante: 14 [20].
- **La subida del entrenamiento del modelo es demasiado grande.** Con anclas lineales (28 en v = 0, 14 en −0,5), la FE reducida compensada pasaría de ≈ 22 a ≈ 31 mL/kg/min con el entrenamiento (caso 48). En el HF-ACTION la mediana subió de 15,0 a 15,4 [21], y aun así una subida pequeña se asocia a menos eventos [21] [22]. Propuesta: banda sin cifra y un dato fijo en la ficha del entrenamiento (V7).

## Comprobación caso a caso

Primera expectativa de cada caso (escala, partida y momento). EE: estado estable; Min: «Minutos». NT-proBNP en pg/mL (dos cifras significativas), FEVI en %, PCP (presión capilar pulmonar) en mmHg, IC (índice cardíaco) en L/min/m², Na y K en mmol/L, creatinina en mg/dL. «≥» en el tope de escala.

| Caso | Escala | NT-proBNP | FEVI | PCP | IC | Na | K | Creat. | Sodio U | VO2 pico | Topes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Min | 300 | 27 | 17 | 2,2 | 140 | 4,2 | 0,9 | alto | normal | — |
| 2 | Días | 1900 | 27 | 23 | 2,2 | 136 | 4,0 | 1,4 | bajo | normal | — |
| 3 | EE | 3100 | 25 | 32 | 2,1 | 136 | 4,8 | 1,5 | bajo | muy baja | agua, sodio |
| 4 | EE | 850 | 37 | 19 | 2,9 | 140 | 4,2 | 0,9 | normal | baja | — |
| 5 | EE | 1400 | 59 | 24 | 2,6 | 139 | 4,3 | 1,0 | normal | muy baja | — |
| 6 | EE | 1100 | 60 | 21 | 2,7 | 139 | 4,2 | 0,9 | normal | muy baja | — |
| 7 | EE | 1300 | 46 | 23 | 2,8 | 139 | 4,3 | 1,0 | normal | baja | — |
| 8 | Min | 620 | 61 | 16 | 2,8 | 140 | 4,2 | 0,9 | alto | normal | — |
| 9 | EE | 2700 | 43 | 29 | 2,6 | 139 | 4,5 | 1,1 | normal | muy baja | — |
| 10 | EE | 960 | 45 | 16 | 2,9 | 139 | 4,2 | 0,9 | normal | normal | — |
| 11 | EE | 1700 | 36 | 28 | 3,4 | 140 | 4,2 | 0,9 | muy alto | baja | sodio |
| 12 | EE | 2000 | 37 | 21 | 2,9 | 140 | 5,2 | 1,8 | normal | baja | — |
| 13 | EE | 100 | 58 | 12 | 4,0 | 140 | 4,2 | 0,9 | muy alto | normal | — |
| 14 | EE | 270 | 59 | 10 | 3,3 | 140 | 5,2 | 1,6 | normal | normal | — |
| 15 | EE | 110 | 60 | 12 | 3,0 | 140 | 4,2 | 0,9 | normal | baja | — |
| 16 | EE | 280 | 40 | 14 | 2,7 | 139 | 5,1 | 1,0 | normal | baja | — |
| 17 | EE | 140 | 40 | 10 | 2,5 | 139 | 5,0 | 1,1 | normal | baja | — |
| 18 | EE | 1500 | 31 | 24 | 2,6 | 137 | 5,4 | 1,3 | normal | baja | — |
| 19 | EE | 660 | 31 | 16 | 2,4 | 137 | 5,2 | 1,3 | normal | baja | — |
| 20 | EE | 3100 | 25 | 32 | 2,1 | 136 | 4,3 | 1,5 | bajo | muy baja | agua, sodio |
| 21 | EE | 2200 | 30 | 29 | 2,8 | 139 | 4,6 | 1,2 | normal | baja | — |
| 22 | EE | 280 | 40 | 14 | 2,7 | 139 | 5,1 | 1,0 | normal | baja | — |
| 23 | Min | 360 | 26 | 18 | 2,0 | 140 | 4,2 | 0,9 | alto | normal | — |
| 24 | EE | 870 | 38 | 19 | 2,7 | 139 | 4,4 | 1,0 | normal | baja | — |
| 25 | Horas, aguda | 2300 | 26 | 26 | 2,0 | 134 | 4,1 | 1,5 | bajo | normal | — |
| 26 | Horas, crónica | 2600 | 25 | 32 | 1,9 | 136 | 5,0 | 1,6 | bajo | muy baja | agua, sodio |
| 27 | Horas, aguda | 1600 | 27 | 21 | 2,2 | 135 | 3,3 | 1,4 | muy alto | normal | — |
| 28 | Horas, aguda | 470 | 27 | 14 | 2,2 | 135 | 3,3 | 1,3 | muy alto | normal | — |
| 29 | EE | 160 | 37 | 12 | 2,6 | 141 | 3,8 | 1,0 | bajo | baja | — |
| 30 | EE | 1000 | 57 | 19 | 2,5 | 138 | 5,3 | 1,2 | normal | muy baja | — |
| 31 | EE | 880 | 60 | 18 | 2,4 | 140 | 4,1 | 1,1 | bajo | muy baja | — |
| 32 | EE | 1100 | 60 | 21 | 2,7 | 139 | 4,3 | 0,9 | normal | muy baja | — |
| 33 | EE | 1600 | 38 | 18 | 2,9 | 139 | 5,7 | 1,8 | normal | baja | — |
| 34 | EE | 860 | 53 | 15 | 2,7 | 139 | 4,3 | 1,0 | normal | normal | — |
| 35 | Horas, crónica | 2600 | 60 | 27 | 2,5 | 139 | 4,2 | 1,2 | bajo | muy baja | — |
| 36 | EE | 91 | 59 | 10 | 2,7 | 139 | 5,0 | 0,9 | normal | normal | — |
| 37 | EE | 100 | 60 | 10 | 2,6 | 141 | 3,7 | 0,9 | bajo | normal | — |
| 38 | EE | 2300 | 30 | 30 | 2,7 | 139 | 4,6 | 1,2 | bajo | baja | sodio |
| 39 | Horas, aguda | 98 | 61 | 10 | 2,7 | 140 | 4,1 | 0,9 | muy bajo | normal | — |
| 40 | Horas, crónica | 3000 | 25 | 32 | 2,1 | 135 | 4,0 | 1,5 | muy alto | muy baja | agua |
| 41 | durante | 50 | 64 | 10 | 6,2 | 140 | 4,2 | 0,9 | normal | normal | — |
| 42 | durante | 1200 | 45 | 23 | 5,4 | 140 | 4,2 | 0,9 | normal | baja | — |
| 43 | durante | 1900 | 64 | 30 | 5,0 | 139 | 4,2 | 0,9 | normal | muy baja | — |
| 44 | durante | 210 | 64 | 15 | 6,3 | 140 | 4,2 | 0,9 | normal | baja | — |
| 45 | durante | 3200 | 26 | ≥35 | 2,6 | 136 | 4,8 | 1,5 | muy bajo | muy baja | agua, sodio, presionLlenado |
| 46 | durante | 1900 | 44 | 30 | 6,3 | 140 | 4,2 | 0,9 | muy alto | baja | sodio |
| 47 | al terminar | 790 | 37 | 19 | 2,9 | 140 | 4,2 | 0,9 | normal | baja | — |
| 48 | EE | 690 | 38 | 18 | 2,9 | 140 | 4,2 | 0,9 | normal | alta | — |
| 49 | EE | 1100 | 60 | 21 | 2,7 | 139 | 4,3 | 1,0 | normal | baja | — |
| 50 | durante | 1100 | 45 | 22 | 5,5 | 140 | 4,2 | 0,9 | normal | alta | — |
| 51 | EE | 50 | 60 | 10 | 3,0 | 140 | 4,2 | 0,9 | normal | alta | — |
| 52 | durante | 680 | 49 | 18 | 5,1 | 139 | 4,2 | 0,9 | normal | baja | — |
| 53 | durante | 100 | 68 | 13 | 7,7 | 140 | 4,2 | 0,9 | normal | normal | — |
| 54 | EE | 1700 | 36 | 28 | 3,4 | 140 | 4,2 | 0,9 | muy alto | alta | — |
| 55 | durante | 2100 | 60 | 31 | 6,2 | 139 | 4,3 | 1,0 | normal | baja | — |

**Lo que cuadra.** La FE reducida (casos 2–4, 18–20) sale con NT-proBNP de cientos a miles, FEVI de 25 a 40 %, presión capilar de 19 a 32 y la natremia en 136–140. La FE conservada (5, 6, 30–32) con FEVI ≈ 57–60 % y NT-proBNP ≈ 900–1400: la FEVI normal con congestión. Los controles (13–15, 36, 37, 39, 51) quedan en el rango normal, con el NT-proBNP del mayor en ≈ 110 y el del riñón enfermo en ≈ 270. La hiperpotasemia (33) en 5,7. La reserva de la sesión (41–44) con el índice cardíaco al doble y la presión capilar de la FE conservada por encima de 25.

**Lo que no cuadra o hay que explicar.**
- **Caso 1 (infarto, «Minutos»):** NT-proBNP ≈ 300 a los minutos. El péptido tarda horas en subir; el modelo no tiene esa latencia (V5).
- **Casos 27 y 28 («Horas»):** el NT-proBNP baja de ≈ 1900 a ≈ 1600 y ≈ 470 en horas (V5).
- **Sesión (41–55):** el NT-proBNP «durante» sube o baja con la presión de llenado; no se mide durante una sesión (V5).
- **Caso 16:** FEVI de ≈ 30 a ≈ 40 %: en el borde de «mejorada» (V4).
- **Caso 48 y 54 (entrenamiento):** VO2 de «baja» a «alta» (V7).
- **Casos con tope** (3, 11, 20, 26, 38, 40, 45, 46): la cifra con «≥» solo en la presión capilar del caso 45; en los demás el tope es del agua o del sodio, que no se traducen.

## Fuentes

Todas cotejadas el 27 nov 2026 contra el resumen de PubMed (E-utilities, `efetch`), con la normalización de `scripts/cotejo.ts`: 31 de 31. «Bib.»: si el artículo ya está en `src/fisiologia/bibliografia.ts`.

| # | PMID | Cita | Bib. | Frase literal |
| --- | --- | --- | --- | --- |
| 1 | 31222929 | Mueller C, et al. HFA-ESC practical guidance on the use of natriuretic peptide concentrations. Eur J Heart Fail. 2019;21(6):715-731. | sí | «NPs are reasonable surrogates for intracardiac volumes and filling pressures.» |
| 2 | 31222929 | (la misma) | sí | «Optimal NP cut-off concentrations for the diagnosis of acute HF (very high filling pressures) in patients presenting to the emergency department with acute dyspnoea are higher compared with those used in the diagnosis of chronic HF in patients with dyspnoea on exertion (mild increase in filling pressures at rest).» · «Obese patients have lower NP concentrations, mandating the use of lower cut-off concentrations (about 50% lower).» |
| 3 | 16293638 | Januzzi JL, van Kimmenade R, Lainchbury J, et al. NT-proBNP testing for diagnosis and short-term prognosis in acute destabilized heart failure: an international pooled analysis of 1256 patients: the International Collaborative of NT-proBNP Study. Eur Heart J. 2006;27(3):330-7. | no | «An optimal strategy to identify acute HF was to use age-related cut-points of 450, 900, and 1800 pg/mL for ages <50, 50-75, and >75, which yielded 90% sensitivity and 84% specificity for acute HF.» · «An age-independent cut-point of 300 pg/mL had 98% negative predictive value to exclude acute HF.» · «Among those with acute HF, a presenting NT-proBNP concentration >5180 pg/mL was strongly predictive of death by 76 days» |
| 4 | 36543554 | Taylor CJ, Ordóñez-Mena JM, Lay-Flurrie SL, et al. Natriuretic peptide testing and heart failure diagnosis in primary care: diagnostic accuracy study. Br J Gen Pract. 2023;73(726):e1-e8. | no | «The ESC NT-proBNP threshold ≥125 pg/mL had a sensitivity of 94.6%» |
| 5 | 12225726 | Redfield MM, et al. Plasma brain natriuretic peptide concentration: impact of age and gender. J Am Coll Cardiol. 2002;40(5):976-82. | sí | «With both assays, BNP increased significantly with age and was significantly higher in women than men, leading to age-, gender-, and assay-specific reference ranges.» |
| 6 | 41143903 | Heinrich MA, Stark KJ, Zimmermann ME, et al. NT-proBNP in the very old population: reference values and heart failure specificity from the AugUR-study. Clin Res Cardiol. 2026;115(9):1571-1582. | no | «More than 50% of healthy subjects aged 70 years and older have NT-proBNP values above the decision-making cut-off at 125 pg/mL, potentially causing unnecessary further diagnostics and referrals.» |
| 7 | 33663906 | Bozkurt B, Coats AJ, Tsutsui H, et al. Universal Definition and Classification of Heart Failure. J Card Fail. 2021;27(4):387-413. | no | «The classification includes HF with reduced EF (HFrEF): HF with an LVEF of ≤40%; HF with mildly reduced EF (HFmrEF): HF with an LVEF of 41% to 49%; HF with preserved EF (HFpEF): HF with an LVEF of ≥50%; and HF with improved EF (HFimpEF): HF with a baseline LVEF of ≤40%, a ≥10-point increase from baseline LVEF, and a second measurement of LVEF of >40%.» |
| 8 | 10190514 | Hozumi T, Yoshida K, Mori I, et al. Noninvasive assessment of hemodynamic subsets in patients with acute myocardial infarction using digital color Doppler velocity profile integration and pulmonary venous flow analysis. Am J Cardiol. 1999;83(7):1027-32. | no | «subset I: normal hemodynamics (CI >2.2 L/min/m2, PA wedge pressure < or =18 mm Hg); subset II: pulmonary congestion (CI >2.2 L/min/m2, PA wedge pressure >18 mm Hg); subset III: peripheral hypoperfusion (CI < or =2.2 L/min/m2, PA wedge pressure < or =18 mm Hg); and subset IV: pulmonary congestion and peripheral hypoperfusion (CI < or =2.2 L/min/m2, PA wedge pressure >18 mm Hg).» |
| 9 | 20543134 | Borlaug BA, Nishimura RA, Sorajja P, et al. Exercise hemodynamics enhance diagnosis of early heart failure with preserved ejection fraction. Circ Heart Fail. 2010;3(5):588-95. | no | «normal resting hemodynamics (mean pulmonary artery pressure <25 mm Hg and pulmonary capillary wedge pressure [PCWP] <15 mm Hg)» · «The exercise PCWP was used to classify patients as having HFpEF (PCWP ≥25 mm Hg) (n=32) or noncardiac dyspnea (PCWP <25 mm Hg) (n=23).» |
| 10 | 12767667 | Nohria A, et al. Clinical assessment identifies hemodynamic profiles that predict outcomes in patients admitted with heart failure. J Am Coll Cardiol. 2003;41(10):1797-804. | sí | «profile A, patients with no evidence of congestion or hypoperfusion (dry-warm, n = 123); profile B, congestion with adequate perfusion (wet-warm, n = 222); profile C, congestion and hypoperfusion (wet-cold, n = 91); and profile L, hypoperfusion without congestion (dry-cold, n = 16).» |
| 11 | 12724481 | Khot UN, Novaro GM, Popović ZB, et al. Nitroprusside in critically ill patients with left ventricular dysfunction and aortic stenosis. N Engl J Med. 2003;348(18):1756-63. | no | «a depressed cardiac index (<or=2.2 liters per minute per square meter)» |
| 12 | 17309900 | Gheorghiade M, Abraham WT, Albert NM, et al. Relationship between admission serum sodium concentration and clinical outcomes in patients hospitalized for heart failure: an analysis from the OPTIMIZE-HF registry. Eur Heart J. 2007;28(8):980-8. | no | «Admission serum sodium levels were analysed both as a continuous variable and by grouping patients with admission Na < 135 and Na > or = 135 mmol/L.» · «Hyponatraemia in hospitalized patients with heart failure is relatively common and is associated with longer hospital stays and higher in-hospital and early post-discharge mortality.» |
| 13 | — | Anclas de la natremia: `docs/natremia/valores-orientativos.md` (fuentes [1]–[4] de ese documento) | — | — |
| 14 | 42206478 | Ono R, Chimura M, Docherty KF, et al. Optimal serum potassium concentrations in heart failure: an individual patient data meta-analysis. Eur Heart J. 2026;47(32):4480-4499. | no | «In terms of safety, the optimal serum potassium concentration in both HFrEF and HFpEF appears to be in the range 4.2-5.0 mmol/L.» · «In HFrEF, hypokalaemia is strongly associated with worse outcomes and should be avoided.» |
| 15 | 24716680 | Pitt B, et al. Spironolactone for heart failure with preserved ejection fraction (TOPCAT). N Engl J Med. 2014. | sí | «Treatment with spironolactone was associated with increased serum creatinine levels and a doubling of the rate of hyperkalemia (18.7%, vs. 9.1% in the placebo group) but reduced hypokalemia.» |
| 16 | 16493245 | Jorde UP. Suppression of the renin-angiotensin-aldosterone system in chronic heart failure: choice of agents and clinical impact. Cardiol Rev. 2006;14(2):81-7. | no | «Renal failure and hyperkalemia are the most important complications of suppression of the renin-angiotensin-aldosterone system (RAAS), and an increase in hospital admissions and death from hyperkalemia after publication of the RALES trial illustrates the danger of "casual" use of neurohormonal blockers.» |
| 17 | 40590131 | Conde-Martel A, Hernández-Meneses M, Morales-Rull JL, et al. Hypokalemia During Decongestion With Loop Diuretics and Hydrochlorothiazide, a Post Hoc Analysis of the CLOROTIC Trial. Circ Heart Fail. 2025;18(9):e012914. | no | «The incidence of hypokalemia was significantly higher in the HCTZ group (compared with the placebo group) at 48 and 96 hours after randomization, and at discharge (P<0.001).» |
| 18 | 19215833 | Mullens W, et al. Importance of venous congestion for worsening of renal function in advanced decompensated heart failure. J Am Coll Cardiol. 2009;53(7):589-596. | sí | «Venous congestion is the most important hemodynamic factor driving WRF in decompensated patients with advanced heart failure.» |
| 19 | 6804111 | Weber KT, Kinasewitz GT, Janicki JS, et al. Oxygen utilization and ventilation during exercise in patients with chronic cardiac failure. Circulation. 1982;65(6):1213-23. | no | «As the severity of heart failure increased from class A to D, there was a progressive decrease in exercise capacity (from 1157 +/- 154 to 373 +/- 157 seconds) and maximum VO2 (23 +/- 3.2 to 8.4 +/- 1.5 ml/min/kg).» |
| 20 | 1999029 | Mancini DM, Eisen H, Kussmaul W, et al. Value of peak exercise oxygen consumption for optimal timing of cardiac transplantation in ambulatory patients with heart failure. Circulation. 1991;83(3):778-86. | no | «These data suggest that cardiac transplantation can be safely deferred in ambulatory patients with severe left ventricular dysfunction and peak exercise VO2 of more than 14 ml/min/kg.» |
| 21 | 22773109 | Swank AM, Horton J, Fleg JL, et al. Modest increase in peak VO2 is related to better clinical outcomes in chronic heart failure patients: results from HF-ACTION. Circ Heart Fail. 2012;5(5):579-85. | no | «Median peak VO(2) in the combined sample increased from 15.0 (11.9-18.0 Q1-Q3) to 15.4 (12.3-18.7 Q1-Q3) mL·kg(-1)·min(-1).» · «Among patients with chronic systolic heart failure, a modest increase in peak VO(2) over 3 months was associated with a more favorable outcome.» |
| 22 | 19351941 | O'Connor CM, et al. Efficacy and safety of exercise training in patients with chronic heart failure: HF-ACTION randomized controlled trial. JAMA. 2009. | sí | «Guidelines recommend that exercise training be considered for medically stable outpatients with heart failure.» |
| 23 | 15689309 | Cauliez B, et al. [Brain natriuretic peptide: physiological, biological and clinical aspects]. Ann Biol Clin (Paris). 2005;63(1):15-25. | sí | «In renal insufficiency, the interpretation of the increase in these two peptide concentrations may be difficult, particularly with the NT-proBNP which is mainly excreted by the kidneys.» |
| 24 | 16919342 | Corell P, et al. Effect of atrial fibrillation on plasma NT-proBNP in chronic heart failure. Int J Cardiol. 2007;117(3):395-402. | sí | «Brain natriuretic peptides are elevated in patients with systolic heart failure (HF) as well as in patients with atrial fibrillation (AF) and normal left ventricular ejection fraction (LVEF) and are strong predictors of death in HF patients.» |
| 25 | 30600580 | Mullens W, et al. The use of diuretics in heart failure with congestion - a position statement from the HFA of the ESC. Eur J Heart Fail. 2019. | sí | Sin frase para el corte del sodio urinario (no está en el resumen ni hay texto completo en PubMed Central): **pendiente** |

## Qué necesita el motor o la interfaz

| Qué | Cambio | Otros temas |
| --- | --- | --- |
| `ValorOrientativo.interpolacion?: 'lineal' \| 'log'` (`src/motor/valores.ts`) | Interpola sobre el logaritmo de las anclas; redondeo a dos cifras significativas (`paso` como «cifras») | Sin el campo, lineal: la hipertensión y la natremia, idénticas |
| Traducir nodos fuera del panel | La presión de llenado y el gasto se traducen en su ficha y en la ficha del perfil; la capacidad, en su ficha y en la pestaña «Ejercicio» | Solo si el tema los declara en `valores.orientativos` |
| `ValorOrientativo.enSesion?: string` | Texto en lugar de la cifra «durante» y «al terminar» (como `enSesionFuerza`): «no se mide durante la sesión» para el NT-proBNP (V5) | Sin el campo, igual |
| `bandasHoras` en el NT-proBNP (V5) | En «Horas», solo «sigue alto», «baja» o la banda, sin cifra | — |
| Tests | Anclas monótonas, cortes donde dice la tabla (125 ↔ 0,15, 5,5 ↔ 0,5), y la tabla caso a caso como test de valores (como en la natremia) | — |

## Preguntas para Edu

| # | Pregunta | Opciones | Recomiendo |
| --- | --- | --- | --- |
| V1 | ¿Las anclas compartidas (natremia, potasio, creatinina) iguales que en la natremia y la hipertensión? | **A.** Sí. **B.** Anclas propias | **A.** El mismo paciente sale igual en los tres temas |
| V2 | ¿Cómo se traduce el NT-proBNP? | **A.** Cifra con interpolación logarítmica (cambio pequeño en `valores.ts`). **B.** Bandas («normal < 125», «alto», «muy alto») sin cifra. **C.** Lineal | **A.** Los cortes (125, 300, 450 · 900 · 1800) son la lección; con B no se ve la edad, y con C el «↑» empieza en ≈ 340 |
| V3 | El perfil corta en ≈ 13 mmHg y ≈ 2,8 L/min/m²; el catéter, en 18 y 2,2 | **A.** Anclas de la tabla y una frase en la ficha del perfil. **B.** Anclas que pongan 18 y 2,2 en ±0,15 (el sano y el enfermo quedan casi juntos). **C.** No traducir la presión de llenado ni el gasto | **A.** El perfil es del simulador y ya se dice que en la clínica se estima con la exploración |
| V4 | Caso 16: FEVI ≈ 30 → 40 %, en el borde de «mejorada» | **A.** Dejarlo y decirlo en «Qué mirar» («sube 10 puntos; para ser "mejorada" tendría que pasar de 40»). **B.** Mover el ancla −0,5 a 31 % | **A.** No hace falta tocar anclas por un caso |
| V5 | El NT-proBNP del modelo cambia en minutos, en horas y durante la sesión | **A.** Sin cifra en «Minutos», «Horas» y la sesión («sube en horas», «no se mide durante la sesión»). **B.** Cifra siempre | **A.** La cifra en horas enseñaría algo falso |
| V6 | Sodio urinario: ¿el corte de la respuesta al diurético (< 50–70 mmol/L)? | **A.** Bandas de la natremia y el corte, pendiente de fuente. **B.** Buscar otra fuente con frase en el resumen antes de la IC8b | **B** si se encuentra en la IC8b; si no, **A** |
| V7 | VO2 pico: la subida del entrenamiento es demasiado grande | **A.** Banda sin cifra y el dato del HF-ACTION en la ficha. **B.** Cifra. **C.** No traducir | **A.** La banda baja dice lo que importa (≤ 14 y Weber); la cifra del entrenado sería falsa |
| V8 | ¿Cifras en los enunciados de los retos? | **A.** Sin cifras («NT-proBNP alto»), como en la natremia. **B.** Con las cifras de esta tabla | **A** hasta que estén aprobadas; después, B en los retos 3 y 9 (NT-proBNP y potasio) |
| V9 | ¿Se traducen las presiones arteriales? | **A.** No: la lección es su forma. **B.** Sí, con las anclas de la hipertensión | **A.** Con las anclas de la hipertensión, la sistólica del descompensado sería ≈ 108: cuadra, pero no enseña nada nuevo |
| V10 | ¿Rango normal de la creatinina? | Pendiente, como en la natremia | Mismo texto que en los otros temas |
