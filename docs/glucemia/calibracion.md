# Calibración del tema de glucemia (fases G2, G3, G3c, G6c, G6e, G7c y G7e)

28 nov 2026 · modelo v0.2 de `docs/glucemia/propuesta-modelo.md` (con las decisiones C1–C48 de `docs/glucemia/revision-g1-fable.md`) como datos en `src/fisiologia/glucosa.ts` y `src/temas/glucemia/` · 15 casos (19 filas), reglas R1–R15 y comparaciones como tests (`tests/glucemia.test.ts`) · ajustes en `src/temas/glucemia/calibracion.ts` · tema en construcción (`src/temas/en-construccion.ts`), sin vista ni fichas. **Revisada por Fable 5.2** (`docs/glucemia/revision-g3-fable.md`, G1–G26), aprobada por Edu con las opciones principales y **aplicada en la G3c** (sección siguiente). Lo que sigue a la sección «G3c» es la G3 tal como quedó, con notas donde la G3c lo cambia.

## G7e · Revisión de la calibración y los textos del ejercicio, aplicada (3 dic 2026)

La G7e aplica `docs/glucemia/revision-g7b-fable.md` (G7d: K1–K14, W1–W34, D1–D6), **aprobada por Edu el 3 dic 2026 con las opciones principales** (autorización general, también en lo [MODELO]), en el orden de su apartado 4.

- **Sin ajustes de pesos** (K1–K4): la 471 en 3,3, la 472 en 0,8 y la 473 en 0,68 se quedan. No hay tabla de ajustes. La rejilla de convergencia se ha vuelto a pasar con la batería entera, sin cambios.
- **X20 (2) cerrado como límite** (K5): −0,26 deja de ser desviación. Test nuevo: con resistencia (tipo 2 y tipo 2 leve), el mínimo de la rejilla es ≥ −0,22 (hoy **−0,193**; margen 0,027).
- **K6, corrección de la G7c:** la frase «el sano con metformina, iSGLT2 y GLP-1 sigue en −0,148 (el ejercicio no lo toca: sus ruedas valen 0)» solo es cierta con las ruedas de ejercicio en 0. **Con el entrenamiento sí lo toca:** el sano entrenado con metformina y GLP-1 queda en **−0,168** en reposo (−0,178 con los tres) y, con la sesión, sale «Glucosa baja: no empezar» sin insulina ni sulfonilurea. Ningún peso lo arregla sin romper el caso 57 o el 58 (la revisión probó la 474 en 0,2, en 0,15 y dentro de la 464). **Límite declarado:** test acotado (la tipo 2 y la tipo 2 leve entrenadas, en 0,5 y 1, con cualquier combinación de metformina, GLP-1 e iSGLT2: reposo > −0,13, hoy ≥ **−0,099**, y sin «Glucosa baja: no empezar» con la sesión suave, moderada o vigorosa), un test que dice el límite (el sano entrenado con metformina y GLP-1 por debajo de −0,15) y la frase en las fichas de la sesión y del entrenamiento (W14, W16). El aviso de «no empezar» por glucosa baja sigue sin condición de fármaco (X12).
- **K7:** la nota de precaución y la de la hipoglucemia tardía no salen con un aviso de «no empezar» (cualquier motivo) ni con cetoacidosis en reposo (`notaPrecaucionSesion` y `notaTardiaSesion` reciben el reposo). Casos: `notaPrecaucion: false` en el 52 y el 56 (durante); la tardía, que saldría al terminar en el 52 y el 59, ya no sale (test). Test en matriz y sobre todas las filas: «no empezar» y nota, nunca a la vez.
- **K8:** la nota de precaución en dos tramos (`precaucion.deficit`, `tipo1`, `otros`): con el déficit de insulina ≥ 0,5 (la tipo 1), hasta +0,15 (≈ 126 mg/dL, S-b) con el texto de la tipo 1 (126–180 mg/dL); los demás (la tipo 2 con insulina o sulfonilurea), hasta **+0,06** (≈ 100 mg/dL, supuesto S-g; `PRECAUCION_TIPO2`) con el de la tipo 2. Casos 48, 48c, 49, 50a y 58 (tipo 1) sin cambio; 53b sigue con nota (antes −0,092, margen 0,15) y 53 sin ella (+0,235). Test en matriz (tipo 1 y tipo 2 × glucemia × fármaco).
- **K9:** sin cambio de lógica; el texto de «Glucosa muy baja: hoy no hay sesión» lleva lo que hay que hacer (W22), porque en «Antes» tapa el aviso de «Hipoglucemia importante».
- **K10–K13:** se quedan. Regla de redacción del caso 56: ningún texto dice que «no llega a la hipoglucemia».
- **Interfaz:** D1 («repone glucógeno» solo si al terminar el músculo capta al menos 0,15 más que antes: `REPONE_GLUCOGENO`, con test en los casos), D3 (en la sesión, la leyenda del mapa dice «Antes de empezar», «Durante la sesión» o «Al terminar») y D6 (`revision-fichas` pone la fase de cada tema: también corrige la insuficiencia cardíaca, que decía «N7c»).
- **Instantáneas (K14):** ninguna cambia; las siete pasan sin tocar.

## G7c · Ejercicio (3 dic 2026)

La G7c programa `docs/glucemia/propuesta-g7.md` con las decisiones X1–X30 de `docs/glucemia/revision-g7-fable.md` (aprobada por Edu el 28 nov 2026 con las opciones principales; autorización general, también en lo [MODELO]). La calibración se ha hecho en el repo con el motor real sobre la G6e (no se han copiado los pesos de la revisión, que eran puntos de partida medidos sobre un prototipo con M1 emulado).

### Resumen

- **Motor (M1 con X2):** `Modelo.sesion.encima` (la glucemia: la comida, la insulina rápida y la glucosa oral). El reposo de la sesión no las lleva; en la sesión sus relaciones con `hasta` actúan enteras; no actúan las de `hasta: 'minutos'` **que salen de ellas** (la 404 y la 431; X2.1). `Resultado.sinSesion` es el paciente justo antes de empezar (reposo con lo de encima y sin ejercicio; X2.2): «Antes» lo enseña en la interfaz cuando hay algo encima (X3) y las comparaciones «frente a lo mismo sin la sesión» lo usan (`sinSesionDe`, X4). Sin `sesion.encima` (los otros tres temas) nada cambia: sus instantáneas no se han tocado.
- **Relaciones:** la 94 tal cual (una relación sin asterisco no cambia de explicación: lo que hace aquí lo cuenta la ficha de la sesión) y las 470–474 en `src/fisiologia/ejercicio-glucosa.ts`, con 33 frases literales cotejadas (las de la 471, en personas: 6768605, 3883072, 6938114, X6).
- **Casos 45–60** (40 filas) en `src/temas/glucemia/casos-ejercicio.ts` con los cambios X17 (50 con comida ligera), X18 (49, la corrección), X19 (53, la insulina sigue alta; 53b con enfermedad renal), X20 (54b moderada), X21 (56, «no empezar» por cetonas) y X22 (52, basal 0,48). **Sin celdas pendientes.** Topes: solo el glucógeno vacío del ayuno en los casos 56 y 60 (declarados; es el ayuno, no la sesión).
- **Avisos y notas** (`avisos.sesionGlucemia`): «no empezar» con la glucosa de antes en dos grados (X12) o con las cetonas de reposo en una persona con diabetes, con cualquier glucemia (X13); la nota de precaución (X14) y la de la hipoglucemia tardía (X16); el aviso de hipoglucemia con el texto de la sala en la sesión (X15, `hipoglucemia.sesion`).
- **Tests:** `tests/glucemia-ejercicio.test.ts` (M1 con los cuatro tests de X2.3, celdas, comparaciones, límites, avisos en matriz, márgenes de J20, reglas X5, X6, X8, X9, X13–X16, X20, X23 y banda de amortiguación) y la rejilla de la sesión en `tests/glucemia-convergencia.test.ts` (4320 sesiones: 8 pacientes × 6 tratamientos × 5 «encima» × 3 intensidades × 2 momentos × 3 amortiguaciones; cero sin converger).

### Tabla de ajustes de la G7c (relación, antes, después, motivo)

| Relación | Antes | Después | Motivo |
| --- | --- | --- | --- |
| 471 (cetonas ⊗ 470 y 473) | 3 | **3,3** | X6: el rango de la revisión es 3–3,5. Con 3 el caso 52 sube 0,036 con la sesión (la regla pide 0,03: margen 0,006); con 3,5 la tipo 1 con su basal en ayunas apenas baja (0,014, por debajo del margen 0,015). Con 3,3: el 52 sube 0,065 y el 56 baja 0,037 |
| 472 (sesión → lactato, desde 0,5) | 1 | **0,8** | X8: con 1 el sano vigoroso bajaba el bicarbonato a −0,39, como la cetoacidosis del 52b (−0,41). Con 0,8: lactato +0,54 («↑↑»), bicarbonato −0,27 (entre −0,30 y −0,15 y 0,15 por encima del 52b) |
| 473 (sesión → captación, al terminar) | 0,8 | **0,68** | X9: la revisión propone ≈ 0,65; con 0,65 la tipo 1 con su basal baja al terminar 0,164 desde antes (regla 0,15: margen 0,014). Con 0,68: sano vigoroso al terminar −0,102 (regla ≥ −0,12), tipo 1 con basal −0,113 (baja 0,169), 48c −0,197 con aviso |
| 470 (sesión → captación, durante) | 1,7 | 1,7 (sin ajuste) | X5 y P10: con 1,7 la tipo 1 con su basal llega a −0,181 durante la moderada (margen 0,031 sobre el aviso) |
| 474 (entrenamiento → captación) | 0,25 | 0,25 (sin ajuste) | X10: tipo 2 entrenada, glucemia −0,085 y HbA1c −0,077 frente al caso 7 con algo menos de insulina |

### Lo que no salió como pedía la revisión

- **X20 (2):** la revisión pedía que sin insulina ni sulfonilurea ninguna sesión de una persona con diabetes bajara de −0,25. El extremo de la rejilla (déficit 0,3 con metformina, GLP-1 e iSGLT2, entrenada, al terminar la sesión vigorosa) llega a **−0,253**. El test se escribe en **−0,26** y el aviso de hipoglucemia no sale nunca (pide el fármaco). Arreglarlo pediría bajar la 473 por debajo de lo que necesita la tipo 1 con basal (X9 b) o rehacer la 461 (D5). **G7e (K5):** aceptado como límite, con «con resistencia ≥ −0,22».
- **X20 (1)**, la regla acotada (tipo 2 y tipo 2 leve sedentarias, los tres fármacos en cualquier combinación, sesión moderada, glucemia ≥ −0,12): se cumple con **margen 0,003** (la tipo 2 leve con los tres, durante: −0,117). Es la que la revisión ya daba «al filo».
- **47 al terminar:** con la 473 en 0,68 la tipo 2 baja 0,098 al terminar (el borrador decía 0,12): la comparación pide 0,08.
- **51:** con los 15 g la glucosa durante queda en +0,14 (en el borde de «↑»): la celda acepta «= o ↑».
- **55b** (el sano tras comer, durante): +0,16, «= o ↑».
- **Unidades en «En la consulta»:** el test de la G5 prohibía mg/dL y mmol/L en las fichas; X24 pide las cifras con su fuente en «En la consulta» de la sesión. El test las admite solo ahí (las anclas de la escala del modelo siguen siendo de la G8).

### Valores de los casos (G7c, con dos decimales)

«Antes» es el paciente justo antes de empezar (`sinSesion`; sin nada encima, el reposo).

| Caso [fila] | Momento | Glucemia antes | Glucemia | Cetonas | Insulina |
| --- | --- | --- | --- | --- | --- |
| 45 [0] | durante | +0,00 | −0,00 | +0,00 | −0,29 |
| 45 [1] | al terminar | +0,00 | −0,05 | +0,00 | −0,09 |
| 46 [0] | vigorosa, durante (lactato +0,54, bicarbonato −0,27) | +0,00 | +0,01 | +0,00 | −0,45 |
| 46 [1] | vigorosa, al terminar | +0,00 | −0,10 | +0,00 | −0,18 |
| 46 [2] | suave (46b), durante | +0,00 | −0,00 | +0,00 | −0,12 |
| 47 [1] | durante | +0,35 | +0,21 | +0,00 | −0,19 |
| 47 [2] | al terminar | +0,35 | +0,25 | +0,00 | +0,04 |
| 48 [1] | durante | +0,06 | −0,18 | +0,04 | −0,01 |
| 48 [2] | al terminar | +0,06 | −0,11 | +0,04 | −0,01 |
| 48 [3] | suave (48b), durante | +0,06 | −0,05 | +0,04 | −0,01 |
| 48 [4] | intensa (48c), durante | +0,06 | −0,24 | +0,04 | −0,01 |
| 48 [5] | intensa (48c), al terminar | +0,06 | −0,20 | +0,04 | −0,01 |
| 49 [0] | durante (reposo sin la corrección: +0,22) | −0,09 | −0,23 | +0,11 | +0,09 |
| 49 [1] | al terminar | −0,09 | −0,20 | +0,11 | +0,09 |
| 50 [0] | el bolo de siempre (50a), durante | −0,07 | −0,22 | +0,04 | +0,53 |
| 50 [1] | 50a, al terminar | −0,07 | −0,20 | +0,04 | +0,53 |
| 50 [2] | la mitad del bolo (50b), durante | +0,19 | +0,01 | +0,04 | +0,29 |
| 50 [3] | 50b, al terminar | +0,19 | +0,04 | +0,04 | +0,29 |
| 51 [0] | durante | +0,35 | +0,14 | +0,04 | −0,01 |
| 51 [1] | al terminar | +0,35 | +0,20 | +0,04 | −0,01 |
| 52 [1] | durante | +0,39 | +0,45 | +0,30 | −0,42 |
| 52 [2] | basal 0,3 (52b), durante | +0,53 | +0,57 | +0,52 | −0,67 |
| 53 [0] | durante | +0,24 | +0,07 | +0,00 | +0,38 |
| 53 [1] | tipo 2 leve con enfermedad renal (53b), durante | −0,09 | −0,22 | +0,00 | +0,63 |
| 54 [0] | durante | +0,24 | +0,11 | +0,00 | −0,30 |
| 54 [1] | tipo 2 leve con tres fármacos (54b), durante | −0,06 | −0,12 | +0,00 | −0,52 |
| 55 [0] | durante | +0,69 | +0,59 | +0,00 | +0,39 |
| 55 [1] | el sano (55b), durante | +0,20 | +0,16 | +0,00 | +0,36 |
| 56 [1] | durante | −0,10 | −0,14 | +0,23 | −0,05 |
| 57 [0] | estado estable (caso 7: +0,35) | — | +0,27 | +0,00 | +0,05 |
| 58 [1] | durante | −0,09 | −0,25 | +0,04 | −0,01 |
| 59 [1] | durante | +0,43 | +0,46 | +0,30 | −0,01 |
| 60 [0] | durante | −0,02 | +0,06 | +0,25 | −0,32 |

### Márgenes más estrechos (G7c)

- Comparaciones: 48 al terminar 0,15 por debajo de antes (0,020); 56 durante más baja que antes (0,021); 47 al terminar (0,023); 58 durante frente al 48 (0,023); 57 HbA1c (0,027); 48 frente al 45 (0,029).
- Avisos y notas (mínimo 0,03): la hipoglucemia del caso 48 durante (−0,181: 0,031); 50b frente al 50a (0,030).
- Reglas: X20 (1), 0,003; X20 (2), 0,007 sobre −0,26.
- **El sano con metformina, iSGLT2 y GLP-1** sigue en −0,148 con las ruedas de ejercicio en 0. **Corregido en la G7e (K6):** con el entrenamiento sí lo toca (−0,178 entrenado; con metformina y GLP-1, −0,168): límite declarado, ver la sección «G7e».

### Instantáneas

Las seis existentes (hipertensión, natremia, insuficiencia cardíaca 1–15 y 16–40, glucemia 1–15 y 16–44) no cambian. Nueva: `tests/instantaneas/glucemia-ejercicio.json` (casos 45–60, cada fila y además estado estable, «Durante» y «Al terminar», con el reposo y el estado «sin la sesión»), guardada el 3 dic 2026 al acabar la G7c; no se regenera (`npm run instantanea -- glucemia-ejercicio`) sin el visto bueno de Edu.

## G6e · Revisión de la calibración de los tratamientos, aplicada (3 dic 2026)

La G6e aplica `docs/glucemia/revision-g6b-fable.md` (G6d: K1–K13, W1–W40, D1–D7), **aprobada por Edu el 28 nov 2026 con las opciones principales**. La calibración se ha repetido en el repo con el motor (no se han copiado los números de la revisión): los valores coinciden con los suyos al tercer decimal.

### Tabla de ajustes de la G6e (relación, antes, después, motivo)

| Relación o dosis | Antes | Después | Motivo |
| --- | --- | --- | --- |
| 468 (glucosa oral → glucemia) | 0,6 | **0,75** | K4: una toma (caso 21a) dejaba la glucemia en −0,311, a 0,009 del cambio de grado del aviso. Con 0,75, **−0,261** («Hipoglucemia», margen 0,039); dos tomas (21b), **+0,031** (sale de la hipoglucemia). Solo la usa la glucosa oral (`calibracion.ts`) |
| Sulfonilurea del caso 42a (`SULFONILUREA_SANO`) | 1 | **0,85** | K5: con 1, −0,3002 («importante» por 0,0002). Con 0,85, **−0,265** (margen 0,035) y péptido C +0,41 («↑»); el grado del aviso, fijo en las dos filas («Hipoglucemia»). La 463 no se toca (el caso 29 la necesita en 0,9) |
| Basal del caso 44b (`BASAL_POCA`) | 0,35 («la mitad») | **0,5** | K6: con 0,35 la partida ya era cetoacidosis sin la infección. Con 0,5, la partida («desde hace unos días», sin la infección) queda en cetosis sin acidosis (glucemia +0,38, cetonas **+0,256**, bicarbonato 0) y con la infección hay cetoacidosis (glucemia +0,61, cetonas +0,49, bicarbonato **−0,35**, celda «↓» en vez de «↓↓») |

### Cambios de casos y tests que no son pesos

- **Caso 21a:** glucemia «↓» (antes «↓ o ↓↓») y `avisoHipoglucemia: 'hipoglucemia'` fijo (antes «hipoglucemia o importante»).
- **Caso 42a:** `avisoHipoglucemia: 'hipoglucemia'` fijo.
- **Caso 44b:** bicarbonato «↓», `avisoCetonas: 'cetoacidosis'`, y **límite nuevo de la partida** (`Limite.partida`): con la basal al 50 % y sin la infección, cetonas < 0,35 (0,256, margen 0,094).
- **Caso 34 cerrado como límite (K7), sin pendientes:** las dos comparaciones con el caso 7 pasan de 0,1 (`pendiente`) a **0,07 la glucemia** (baja 0,091, margen 0,021) y **0,065 la HbA1c** (baja 0,083, margen 0,018). La revisión proponía 0,07 para las dos; con 0,07 la HbA1c quedaba con margen 0,013, por debajo del 0,015 de J20. Test de límite nuevo: el agonista de GLP-1 baja la glucemia y la HbA1c de ayunas de la tipo 2 menos de 0,1 (la HbA1c del simulador solo ve la glucosa de ayunas, y el fármaco actúa sobre todo tras comer). **El tema ya no tiene celdas ni comparaciones pendientes.**
- **K2, K3, K8–K12:** sin cambios (la 414 en 0,55; «↓ o ↓↓» en los casos 19, 23 y 25b, y ningún texto de esos casos nombra la flecha; la 463, la 443, la 455, la 456 y la 497 se quedan).

### Instantánea `glucemia-tratamientos.json` (K13)

Regenerada una vez (`npm run instantanea -- glucemia-tratamientos`) y comparada con la anterior entrada a entrada (tolerancia 1e-12). Cambian **solo** las entradas de las filas 21a, 21b, 42a y 44b y las de los mismos casos en cada escala, que usan esas dosis de base: `caso 21 expectativa 0` y `1`, `caso 21 horas cronica` y `horas aguda` (la 468); `caso 42 expectativa 0`, `caso 42 minutos`, `dias`, `estable`, `horas cronica` y `horas aguda` (la sulfonilurea al 85 %); y `caso 44 expectativa 1` (la basal al 50 %). La fila 42b (con la sulfonilurea a 0) y las otras 174 entradas, diferencia 0. **`glucemia.json` (casos 1–15) y las instantáneas de los otros tres temas no cambian.**

### Márgenes que vigilar

- **El sano con metformina + iSGLT2 + GLP-1 a dosis plena: −0,148** (el test exige > −0,15). Sin cambios en la G6e; lo primero que se romperá en la G7 (K8). Si se rompe, se ajusta la 464 (supuesto S2), no las relaciones de los fármacos.
- Caso 44b, partida: cetonas 0,256 (a 0,094 del umbral de la acidosis); con la infección, glucemia 0,61 (a 0,11 del corte de la euglucémica).

### Verificación

`npx vitest run`: 48 ficheros, 1241 tests, **ninguno omitido** (antes, 2 del caso 34), con la rejilla de convergencia. Cotejo de las frases: glucemia 352 de 352 (17 nuevas de la G6e), hipertensión 156, natremia 313, insuficiencia cardíaca 459.

## G6c · Tratamientos (28 nov 2026)

La G6c aplica `docs/glucemia/propuesta-g6.md` (v0.2) con las decisiones J1–J29 de `docs/glucemia/revision-g6-fable.md`, aprobadas por Edu con las opciones principales; la revisión manda sobre la propuesta. Código: `src/fisiologia/tratamientos-glucosa.ts` (450–469, sin la 467), la 497 y la 498 en `glucosa.ts`, las listas de la 402 y la 419, los avisos (`avisoHipoglucemia`, `avisoCetonas`), los casos 16–44 (`src/temas/glucemia/casos-tratamiento.ts`) y la calibración (`calibracion.ts`, al final). Tests: `tests/glucemia-tratamientos.test.ts` y `tests/glucemia-convergencia.test.ts` (la rejilla de J21).

### Resumen

- **Cambio de motor (J1):** `horas.tratamientosEnPartida`, opcional por tema. En «Horas» de la glucemia, la insulina basal, la metformina, el iSGLT2, el agonista de GLP-1 y la sulfonilurea van en la partida; encima, solo los cuatro «solo en Horas» por el dato (`tratamientosSoloEnHoras`, gemela de `ejerciciosSoloEnHoras`: la insulina rápida, el glucagón de rescate y la glucosa oral e intravenosa), la comida y el estrés agudo (desencadenantes, J3). La natremia y la insuficiencia cardíaca no la declaran: sus instantáneas pasan sin regenerar.
- **Lo que se aplica de la revisión, como dice:** J3 (estrés y comida, desencadenantes), J4 (la 498 en la lista de la 402), J5 (listas: 402 = 403, 404, 405, 411, 498 y 463; 419 = 416, 417 y 466; la 464 y la 467 de la propuesta sobran), J6 (la 460 sobre la 404 y la 498, en 0,5), J7 (la 464 nueva: glucemia ⊗ 457 y 458, `soloNegativo`, en 5; la 458 declarada como doble cuenta de la 457), J8 (la 455 en 0,1, la 456 en 3, la 443 en 2), J9 (450 = 451 = 2 y 452 = 453 = 0,3, con test; etiqueta «sin · dosis alta»; `DOSIS_BASAL_T1` = 0,7), J12 (466 en 8; caso 22 en dos filas), J13 (rueda de la glucosa oral: 0,5 ≈ 15 g; caso 21 en dos filas), J14 (497 = 431 y 498 = 404, con test), J15 y J16 (avisos), J18 y J19 (casos), J20 (márgenes) y J21 (la 414 y la rejilla).
- **Lo que no se aplica tal cual:** el **supuesto S1** (la 461 dentro de la lista de la 402) es una modulación sin artículo, con uno en contra (20207828): **no entra en el modelo**. Se aplica la alternativa de la revisión: la 461 fuera de la 402, en **0,3**, con el test de límite «la tipo 1 sin insulina con GLP-1 sigue en cetoacidosis» (cetonas +0,49, bicarbonato −0,36). Consecuencias: el caso 34 baja 0,09 frente al 7 (pendiente, abajo) y el GLP-1 sobre la tipo 1 tratada baja la glucemia 0,16 (sin hipoglucemia: test de límite). Para que Edu decida (`cambios-contenido.md`).
- **Convergencia (J21):** la 414 en 0,6 y J6 dejan 2 de 2976 de la rejilla sin converger (el sano y la enfermedad renal con basal 0,3 y GLP-1 0,5 en «Días», amortiguación 0,2: el codo de la 414). Con la **414 en 0,55**, 0 fallos en la rejilla entera (8 pacientes × 31 combinaciones × 2 dosis × 3 amortiguaciones) en estado estable, «Días», «Horas» con las dos partidas y «Horas» con un bolo y con la comida y el glucagón encima (8928 simulaciones).
- **Casos 1–15 idénticos:** `tests/instantanea-glucemia.test.ts` pasa sin regenerar (diferencia 0, las mismas iteraciones).

### Tabla de ajustes de la G6c (relación, antes, después, motivo)

«Antes» es el peso de partida (el de la biblioteca o el de la propuesta); los pesos que la revisión fija y se aplican tal cual van en la segunda tabla.

| Relación | Antes | Después | Motivo |
| --- | --- | --- | --- |
| 414 · glucemia → adrenalina | 1 | **0,55** | P19 y J21: con 0,6 (la propuesta) quedan 2 de 2976 sin converger; con 0,55, ninguna. La adrenalina del caso 19 sigue en «↑» (+0,19). Ningún caso 1–15 llega al umbral (−0,15) |
| 443 · lactato → bicarbonato | 1 | **2** | P10 y J8: con 1, la acidosis láctica del caso 28b no se ve (bicarbonato «=»). Ningún caso 1–15 llega al umbral 0,4 del lactato |
| 463 · sulfonilurea → secreción | 0,8 | **0,9** | J11 y J20: con 0,8 el caso 29 baja 0,109 frente al 7 (margen 0,009); con 0,9, 0,119. El sano con sulfonilurea queda en −0,30, en el borde del segundo grado: el caso 42 no fija el grado del aviso |
| 497 · comida → glucemia («Horas») | 1,6 (biblioteca) | **1,1** | J14: la misma que la 431 calibrada (test) |

| Relación | Propuesta v0.2 | Aplicado (revisión) | Por qué |
| --- | --- | --- | --- |
| 455 · metformina → lactato | 0,2 | 0,1 | J8: a dosis normales el lactato no sube (20393934): caso 27 en «=» (+0,10) |
| 456 · TFG ⊗ 455 | 1 | 3 | J8: con el riñón enfermo, «↑» (28a: +0,32) |
| 460 · GLP-1 ⊗ … | 403, 0,2 | **404 y 498**, 0,5 | J6: fuera del lazo glucosa–insulina (F5); la insulina de la comida, no la de ayunas |
| 461 · GLP-1 → glucagón | 0,5 | **0,3**, fuera de la 402 | Alternativa de S1 (arriba) |
| 464 | déficit ⊗ 463 | glucemia ⊗ 457 y 458, 5, `soloNegativo` | J5 y J7 (S2: la intensidad es de calibración) |
| 467 | glucógeno ⊗ 466 | libre | J5: la 466 entra en la lista de la 419 |
| 402, 419 (listas) | — | + 498, 463; + 466 | J4 y J5 |

### Cambios de casos que no son pesos

| Caso | Revisión | Aplicado | Por qué |
| --- | --- | --- | --- |
| 19, 23, 25b | glucemia «↓↓» | «↓ o ↓↓» | Con la 414 en 0,55 quedan en −0,50, −0,48 y −0,47: el titular es el aviso «Hipoglucemia importante» (≤ −0,3, con margen), no la flecha |
| 24 | glucemia «↑» | «= o ↑» | +0,163, a 0,013 del corte |
| 28b | lactato «↑↑» | «↑ o ↑↑» | +0,506, a 0,006 del corte |
| 29 | insulina y péptido C «↑» | «↑ o ↑↑» | +0,52 con la 463 en 0,9 |
| 33 | glucagón «↓» | «↓ o ↓↓» | −0,485 |
| 27 | HbA1c 0,1 más baja que en el 7 | 0,09 | 0,109 con 0,009 de margen; con 0,09, 0,019. Subir la 454 a 0,33 lo arregla, pero el sano con los tres fármacos entra en la hipoglucemia (−0,152) y rompe la regla de J7 |
| 21a, 42a | aviso de hipoglucemia (grado fijado) | «Hipoglucemia» o «importante» | −0,309 y −0,299: en el borde del segundo grado (margen de J20 de 0,03 imposible); la revisión ya no fijaba el grado del 42 |
| 44b | basal 0,35 encima, «Horas» crónica | basal 0,35, **«Horas» aguda** («lleva unos días con la mitad») | Con J1 la basal va en la partida: en la crónica, la partida sería meses con la mitad (HbA1c +0,46) |
| 44c | basal 0,9 encima | **suplemento de insulina rápida 0,2** encima | Con J1 la basal 0,9 iría en la partida, y sin la infección esa partida es una hipoglucemia (−0,26). El suplemento de rápida es además lo que dicen las reglas de los días de enfermedad. Glucemia +0,16 y cetonas +0,09 (44a: +0,46 y +0,30) |

### Celdas que no caben (`pendientes`)

**Cerradas en la G6e (K7):** el caso 34 pasa a límite, con las comparaciones a 0,07 (glucemia) y 0,065 (HbA1c); ver la sección «G6e». Lo que sigue es como quedó en la G6c.

| Caso | Celda | Valor | Motivo |
| --- | --- | --- | --- |
| 34 | Glucemia al menos 0,1 más baja que en el caso 7 | 0,091 | S1 sin aceptar: con la 461 en 0,3 fuera de la 402 (para que la tipo 1 con GLP-1 siga en cetoacidosis) la tipo 2 en ayunas solo baja 0,09; con S1 (0,5 dentro de la 402), 0,15. Pasa la comparación de 0,07 (lo que cabe sin S1). Lo decide Edu |
| 34 | HbA1c al menos 0,1 más baja que en el caso 7 | 0,083 | El mismo motivo |

### Márgenes más estrechos (G6c)

Todas las celdas a más de 0,015 de una frontera que las cambie de flecha aceptada a no aceptada; todas las comparaciones con al menos 0,015 (las «igual» de ±0,01 y ±0,02, por construcción); los avisos, a 0,03 o más de su umbral (tests). Los más justos: el caso 27 (glucemia y HbA1c, 0,018), el 29 (0,019), la HbA1c del 28b (igual a la de 28a, 0,020), el 34 con 0,07 (0,021), el 38a (0,021), el 35 (0,030) y el 43 (0,032).

### Valores de los casos (G6c, con dos decimales)

| Caso | Valores |
| --- | --- |
| 16 | glucemia +0,06, insulina −0,01, péptido C −0,90, glucagón +0,09, cetonas +0,04 (sin C40, +0,12: test) |
| 17 · 18 | +0,71 y glucosuria +0,41 · +0,17 (el sano tras comer en «Horas», +0,24) |
| 19 · 20 | −0,50 (glucagón +0,03, partida +0,09; adrenalina +0,19) · −0,21 (glucagón +0,18) |
| 21 | una toma −0,31 · dos tomas −0,10 |
| 22 | 22a −0,11 (sin glucagón −0,35; glucógeno −0,72, glucogenólisis +0,86) · 22b −0,27 |
| 23 | −0,48 con y sin glucagón (glucógeno −1, declarado) |
| 24 · 25 · 26 | +0,16, cetonas +0,11, potasio +0,06 (sin tratar +0,63, +0,63, +0,26) · +0,03 (sin glucosa −0,47), potasio −0,16 · +0,92, cetonas +0,63 |
| 27 · 28 | +0,24, lactato +0,10 · 28a lactato +0,32; 28b lactato +0,51, bicarbonato −0,21, HbA1c +0,21; 28c y 28d, bicarbonato 0 |
| 29 · 30 · 31 · 32 | +0,24, péptido C +0,52 · +0,20, insulina +0,67, péptido C 0 · −0,22, péptido C +0,72, glucagón +0,11 (sin ella +0,14) · igual al caso 4 |
| 33 · 34 | +0,47 frente a +0,70 con casi la misma insulina (+0,50 y +0,51) · +0,26 frente a +0,35 (pendiente) |
| 35 · 36 | +0,17, glucosuria +0,38, producción hepática +0,27 · +0,23 frente a +0,33 del 14 |
| 37 | +0,37, cetonas +0,57, bicarbonato −0,53 (euglucémica); sin iSGLT2, +0,57 y las mismas cetonas |
| 38 | 38a +0,10, cetonas +0,31 (cetosis con iSGLT2) · 38b +0,22, cetonas +0,50, bicarbonato −0,38 (euglucémica; sin iSGLT2, +0,42 y −0,08) |
| 39–42 | −0,07, glucosuria +0,26 · −0,07, lactato +0,10 · −0,05, glucagón −0,22 · sulfonilurea −0,30, péptido C +0,47; basal 0,4 −0,21, péptido C −0,39 |
| 43 · 44 | −0,06, insulina +0,13 · 44a +0,46, cetonas +0,30, bicarbonato 0 · 44b cetoacidosis (+0,68, cetonas +0,61) · 44c +0,16, cetonas +0,09 |
| Regla de J7 | metformina, iSGLT2 y GLP-1 a dosis plena: tipo 2 leve −0,11, tipo 2 −0,02, sano −0,15 (fuera de la zona) |

## G3c · Revisión de Fable aplicada (28 nov 2026)

Las 26 decisiones de `docs/glucemia/revision-g3-fable.md`, con su opción principal (también las [MODELO]). **Ninguna introduce un supuesto sin artículo** (la 499 lleva 6134753 y 7042239; el umbral de la 401, 22286529 y 2179721; el de la 442, 18184896; el peso de la 416, 21824265), y **C13 se retira** (G3). Las dos decisiones de escala sin artículo que la revisión pide que Edu conozca (las cetonas no bajan de lo normal, G8, y el tramo de abajo de la 406 y la 408, G13) quedan dichas aquí y en `cambios-contenido.md`.

### Resumen

- **Pasan todas las celdas, sin pendientes** (la glucogenólisis del caso 13 pasa a «= o ↑», G17), todas las reglas R1–R15, las comparaciones y las reglas nuevas **R16–R20** (G26), con **ningún margen por debajo de 0,015** (G19, con test): el mínimo es 0,016 (R4, glucemia de la tipo 1 de «minutos» a «días», y R10).
- **Estructura (G6–G12):** la **499 · Insulina ⊗ 439** (`modula`, −, `soloNegativo`, 2,3) y la 439 en dos tramos (0,4 por encima de lo normal, 1,47 por debajo): la tipo 1 bien tratada sale en «Glucosa normal, sin cetosis» (cetonas +0,01 con la rueda de ensayo). La **442 con umbral 0,35 y 2,65**: el bicarbonato con el déficit en 0,6 · 0,7 · 0,8 · 0,9 · 1 vale 0 · −0,22 · −0,44 · −0,56 · −0,63 (antes 0 · 0 · 0 · −0,31 · −0,53). **Cetonas de 0 a 1.** La **416 en 0,8** y R4 con la producción hepática en 0,2 de «minutos» a «días». La **429 en 0,71**, la **407 en su partida (0,3)**, la **203\* en 1** y la **435 en 0,3**.
- **Calibración:** desde los pesos del prototipo de la revisión (apartado 10), una búsqueda corta (1+1 en escala logarítmica, margen objetivo 0,025, con las celdas, las comparaciones, R4, R16–R18, el mapa, los topes y la convergencia) y la poda: cada peso vuelve a su partida o a su valor de la G3 si así sigue pasando todo con margen 0,015 (sin podar la 416, la 429, la 435, la 425, la 439 ni la 442, que fija la revisión). Quedan **28 ajustes** (31 en la G3): salen la 402 (a 1, lo que G16 pedía «si se puede»), la 407 (G11), la 428 y la 436, que vuelven a su partida.
- **Convergencia:** los 15 casos en las tres escalas con la amortiguación 0,1, 0,15 y 0,2 (test); máximo 955 iteraciones (caso 15 en estado estable). **«Días» depende de la amortiguación** (G5: hasta 0,04 en el glucógeno entre 0,1 y 0,2): no se cambia la del tema sin recalibrar «días».
- **Mapa (G23, G24):** nombres nuevos en `mapa.ts` (`NOMBRE_ZONA`, `nombreMapa`, `subtituloMapa`, `ESQUINAS_MAPA`), `CETONAS_ACIDOSIS` (0,35) atada con test al umbral de la 442, y la franja del bicarbonato («cerca de la acidosis», «acidosis en el límite»). Los casos 1–15 no cambian de lectura; el caso 10 es «Hiperglucemia con cetosis» con «sin acidosis: el bicarbonato no baja».
- **Instantánea de los casos 1–15** (`tests/instantaneas/glucemia.json`): **regenerada en la G3c por G6–G12, G15 y G18 de la revisión**. Las de la hipertensión, la natremia y la insuficiencia cardíaca, sin tocar (pasan sin regenerar).
- **Fuentes:** seis artículos nuevos en `bibliografia.ts` (G20) y sus frases; `npm run cotejar -- glucemia`: **172 de 172** frases literales en PubMed (88 artículos).
- **Los otros tres temas no cambian:** todo está en `glucosa.ts` (que solo usa este tema), en los `cambios` del tema (la 203\* a 1, el umbral de la 442) y en su calibración. La 203 de la biblioteca sigue en 0,6.

### Cambios que no son intensidades (G3c)

| Qué | Antes (G3) | Ahora | Dónde | Decisión |
| --- | --- | --- | --- | --- |
| 499 · Insulina ⊗ 439 | — | `modula`, −, `soloNegativo`, 2,3 (partida, sin ajuste) | `src/fisiologia/glucosa.ts` | G6: el glucagón alto solo abre la cetogénesis cuando falta insulina (6134753, 7042239). Factor 1 + 2,3 × lo que la insulina baja de lo normal. Es el último número de la reserva (la 497 y la 498 son de la comida de «Horas», `propuesta-g6.md`) |
| 439 en dos tramos | 1,17 | 0,4 por encima de 0 · 1,47 por debajo (`intensidadNegativa`) | `calibracion.ts` | G6 |
| Umbral de la 442 | 0,5 | **0,35** (≈ 3 mmol/L de β-hidroxibutirato, 18184896) | `cambios` del tema | G7 y G24 |
| Rango de las cetonas | −1 a 1 | **0 a 1** | nodo `cetonas` de `glucosa.ts` | G8: no bajan de lo normal, como la glucosuria. Las cetonas de los casos 6, 7, 12, 13 y 14 valen 0 |
| 203\* · peso | 0,6 (de la natremia) | **1** | `cambios` del tema | G12: la orina de la diuresis osmótica sigue a la glucosa que sale |
| R4 de «minutos» a «días» | glucemia y producción hepática ≤ 0,1 | glucemia ≤ 0,1; **producción hepática ≤ 0,2** | `tests/glucemia.test.ts` | G9: el pico de glucogenólisis de «minutos» es real (21824265) |
| Umbral de la 401 | 0,2, «decisión de calibración» | 0,2, **reserva de la célula β (22286529)**, con 22286529 y 2179721 en la 401 | `cambios` del tema | G1 |
| Pesos de la producción hepática | 0,3 y 0,7 | Sin cambios | nodo `phg` | G2 (0,4 y 0,6 queda como alternativa si la revisión de la fase G6 decide que el rescate tiene que sacar de la hipoglucemia) |
| Amortiguación | 0,15 (banda 0,1–0,2) | Sin cambios | `index.ts` | G5 |
| Supuesto C13 | Fuera del modelo, pendiente | **Retirado** | — | G3 |
| Flechas | — | Caso 13: glucogenólisis «= o ↑» (sin pendiente), diuresis «= o ↑», potasio «= o ↓», cetonas «=»; caso 14: glucógeno «= o ↓»; caso 5: potasio «= o ↑»; cetonas de los casos 6 y 12, «=» | `casos.ts` | G17, G12, G19, G8, G11 |
| Reglas nuevas | — | R16 (tipo 1 tratada sin cetosis, con rueda de ensayo), R17 (acidosis graduada), R18 (416 ≥ 0,8; el glucagón de ensayo sube la glucogenólisis ≥ 0,3 en «minutos» y no con el ayuno de «días»), R19 (cetonas del caso 3 en «días» ≥ 0,22 y del caso 9 en «días» ≤ 0,12, en `comparaciones`), R20 (429 ≥ 0,7) y margen mínimo 0,015 | `tests/glucemia.test.ts`, `casos.ts` | G26, G18, G19 |
| Mapa | «cetoacidosis» = cetosis y bicarbonato ≤ −0,15 | cetonas ≥ `CETONAS_ACIDOSIS` (0,35) y bicarbonato ≤ −0,15; nombres de G23 | `mapa.ts` | G23, G24 |
| Fuentes del caso 9 | — | 7042239 (la adrenalina con la insulina libre solo sube las cetonas de forma transitoria) | `casos.ts` | G18 |

### Tabla de ajustes de la G3c

`Antes` es el valor de la G3 (el de la tabla de abajo); `después`, el de la G3c. El motivo completo está en `src/temas/glucemia/calibracion.ts`. Con «partida», el ajuste se quita y la relación vuelve a su peso de la v0.2.

| Relación | Campo | Antes (G3) | Después (G3c) | Motivo |
| --- | --- | --- | --- | --- |
| 439 · Glucagón → Cetogénesis | por encima de 0 | 1,17 | **0,4** | G6: el glucagón alto solo abre la cetogénesis si falta insulina (la 499 lo multiplica por 3 sin insulina: el caso 4 no cambia). Con 1,17 la tipo 1 tratada salía en cetosis (+0,21) |
| 439 · Glucagón → Cetogénesis | por debajo de 0 | — (1,17) | **1,47** | G6: el glucagón bajo cierra el hígado (7042239). Prototipo de la revisión: 1,44 |
| 499 · Insulina ⊗ 439 | intensidad | — | **2,3** (partida) | G6. Prototipo de la revisión: 2,27; la poda la deja en su partida |
| 442 · Cetonas → Bicarbonato | intensidad | 6 (umbral 0,5) | **2,65** (umbral 0,35) | G7: acidosis gradual desde el déficit en 0,7 (R17). Dentro de 2,5–2,7 |
| 416 · Glucagón → Glucogenólisis | intensidad | 0,25 | **0,8** | G9 y R18: el glucagón abre el grifo del glucógeno (21824265); con el depósito vacío no puede (419) |
| 429 · Captación muscular → Glucemia | intensidad | 0,45 | **0,71** | G10 y R20: el músculo, mayor destino de la glucosa de una comida (aporte tras comer −0,25 frente a −0,17 en la G3; el del hígado, −0,65). La búsqueda la sube de 0,7 a 0,71 por el margen |
| 435 · Glucosuria → Glucemia | intensidad | 0,15 | **0,3** | G12: la válvula del riñón vuelve a contar |
| 407 · TFG → Insulina | intensidad | 0,08 | **0,3** (partida) | G11: con el riñón enfermo hace falta menos insulina (caso 15: insulina +0,08); caso 14, glucógeno «= o ↓» |
| 425 · Ayuno → Lipólisis | intensidad | 0,19 | **0,32** | G15 y G18: cetonas del ayuno +0,24 en «días» (R19), lejos de la raya |
| 415 · Insulina → Glucogenólisis | intensidad | 0,34 | 0,47 | G16 (reajuste; prototipo 0,45): con R4 en 0,2 cabe más pico de «minutos» |
| 418 · Glucógeno → Glucogenólisis | intensidad | 0,8 | 1,07 | G14 (reajuste; prototipo 1,01) |
| 420 · Insulina → Glucógeno | intensidad | 0,45 | 0,32 | G14 (reajuste; prototipo 0,36) |
| 421 · Glucogenólisis → Glucógeno | intensidad | 3,74 | 3,93 | G14 (reajuste; prototipo 3,87): el ayuno sigue en −0,90 en «días» |
| 432 · Ayuno → Glucógeno | intensidad | 3,14 | 3,62 | G14 (reajuste; prototipo 3,53) |
| 422 · Insulina → Gluconeogénesis | intensidad | 0,71 | 0,59 | G16 (reajuste; prototipo 0,6): con 0,6, R10 queda por debajo de 0,015 |
| 423 · Glucagón → Gluconeogénesis | intensidad | 0,84 | 0,8 | G16 (reajuste; prototipo 0,87) |
| 402 · Déficit ⊗ 403, 404, 405, 411 | intensidad | 0,94 | **1** (partida) | G16: «sin célula β no queda respuesta». La poda la devuelve a 1 |
| 428 · Glucemia → Captación muscular | intensidad | 0,18 | 0,3 (partida) | Poda: con la 429 en 0,71 ya no hace falta |
| 436 · Insulina → Lipólisis (tramo de abajo) | intensidad | 1,25 | 1,5 (partida) | Poda: con la 499 y las cetonas de 0 a 1, el caso 5 queda fuera de la franja (cetonas +0,05) sin bajarla. Lipólisis del caso 4, +0,71 |

Sin cambios respecto a la G3: 401 (1,37), 405 (0,44), 406 y 408 por debajo de 0 (1,76 y 1,86), 410 (0,57), 411 (0,97), 412 (0,38), 426 (1,2), 427 (0,64), 431 (1,1), 433 (1,4), 440 (0,2), 492 (0,14) y 495 (0,08). La poda las devuelve a su valor de la G3 desde el del prototipo de la revisión (401 en 1,44, 433 en 1,16…) porque con él sigue pasando todo: la revisión decía que sus pesos eran «punto de partida, no resultado final».

### Valores de los casos (G3c)

| Caso | Glucemia | Insulina | Péptido C | Glucagón | Glucógeno | Lipólisis | Cetonas | Bicarbonato | HbA1c | Diuresis | Mapa |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2. Comida · minutos | +0,20 | +0,49 | +0,49 | −0,38 | 0 | −0,29 | 0 | 0 | 0 | 0 | Hiperglucemia sin cetosis |
| 3. Ayuno · días | −0,02 | −0,17 | −0,18 | +0,05 | −0,90 | +0,31 | +0,24 | 0 | 0 | 0 | Cetosis con glucosa normal |
| 3. Ayuno · estable | −0,02 | −0,18 | −0,19 | +0,06 | −1,00 | +0,31 | +0,25 | 0 | −0,02 | 0 | Cetosis con glucosa normal |
| 4. Tipo 1 · días | +0,63 | −0,89 | −0,90 | +0,29 | −0,49 | +0,71 | +0,63 | −0,63 | 0 | +0,31 | Cetoacidosis |
| 4. Tipo 1 · estable | +0,62 | −0,89 | −0,90 | +0,29 | −0,56 | +0,71 | +0,63 | −0,63 | +0,55 | +0,29 | Cetoacidosis |
| 5. Insulina residual | +0,30 | −0,42 | −0,44 | −0,05 | −0,19 | +0,18 | +0,05 | 0 | +0,29 | 0 | Hiperglucemia sin cetosis |
| 6. Resistencia | +0,28 | +0,27 | +0,27 | −0,13 | −0,09 | 0 | 0 | 0 | +0,27 | 0 | Hiperglucemia sin cetosis |
| 7. Tipo 2 | +0,35 | +0,11 | +0,11 | −0,07 | −0,18 | 0 | 0 | 0 | +0,34 | 0 | Hiperglucemia sin cetosis |
| 8. Tipo 2 tras comer | +0,70 | +0,51 | +0,51 | −0,37 | 0 | 0 | 0 | 0 | 0 | +0,38 | Hiperglucemia sin cetosis |
| 9. Estrés · minutos | +0,25 | −0,15 | −0,16 | +0,02 | 0 | +0,43 | 0 | 0 | 0 | 0 | Hiperglucemia sin cetosis |
| 9. Estrés · días | +0,35 | +0,02 | +0,02 | −0,12 | −0,10 | +0,42 | +0,07 | 0 | 0 | 0 | Hiperglucemia sin cetosis |
| 10. Estrés en la tipo 2 · días | +0,63 | +0,07 | +0,07 | −0,02 | −0,33 | +0,43 | +0,21 | 0 | 0 | +0,30 | Hiperglucemia con cetosis (sin acidosis) |
| 11. Tipo 1 con infección · días | +0,74 | −0,80 | −0,82 | +0,31 | −0,56 | +0,84 | +0,65 | −0,66 | 0 | +0,41 | Cetoacidosis |
| 12. Corticoides | +0,23 | +0,22 | +0,22 | −0,30 | +0,34 | −0,13 | 0 | 0 | +0,23 | 0 | Hiperglucemia sin cetosis |
| 13. Corticoides con resistencia | +0,53 | +0,45 | +0,45 | −0,40 | +0,17 | 0 | 0 | 0 | +0,49 | +0,18 | Hiperglucemia sin cetosis |
| 14. Tipo 2 con enfermedad renal | +0,33 | +0,23 | +0,36 | −0,05 | −0,16 | 0 | 0 | 0 | +0,32 | 0 | Hiperglucemia sin cetosis |
| 15. Enfermedad renal sola | −0,04 | +0,08 | +0,21 | +0,05 | 0 | −0,05 | 0 | 0 | −0,04 | 0 | Glucosa normal, sin cetosis |

Monotonía de la tipo 1 (glucemia · producción hepática, minutos → días → estable): déficit 1, +0,72 → +0,63 → +0,62 · +0,66 → +0,49 → +0,46; déficit 0,8, +0,63 → +0,57 → +0,56 · +0,52 → +0,40 → +0,38. Ninguna situación de los casos cae en la franja de «cerca del límite».

### Márgenes más estrechos (G3c)

| Regla o celda | Valor | Esperado | Margen |
| --- | --- | --- | --- |
| R4: glucemia de la tipo 1 (déficit 1), de «minutos» a «días» | +0,719 → +0,634 | no baja más de 0,1 | 0,016 |
| R10: HbA1c del caso 6 frente a la del 7 | 0,273 / 0,339 | < − 0,05 | 0,016 |
| R5: glucemia del ayuno en «días» | −0,018 | ≤ 0 | 0,018 |
| R19: cetonas del caso 3 en «días» | +0,240 | ≥ 0,22 | 0,020 |
| R5: glucemia del ayuno en estado estable | −0,023 | ≤ 0 | 0,023 |
| R13: glucemia del caso 14 frente a la del 7 | 0,331 / 0,354 | ≤ | 0,023 |

R5 es una regla de signo (G19: −0,02 se lee «=»); R10 y R4 no se pudieron separar más sin mover otras celdas por debajo de 0,015.

### Lo que la base deja hacer a la fase G6 y la fase G7 (ruedas de ensayo de la revisión)

Con las ruedas de ensayo del apartado «Cómo lo he comprobado» de la revisión (insulina inyectada +2, sesión, metformina, iSGLT2 y glucagón de ensayo), sobre la base de la G3c:

| Situación | G3 | G3c |
| --- | --- | --- |
| Tipo 1 tratada (estado estable, dosis 0,8): glucemia · insulina · glucagón · cetonas | −0,01 · +0,24 · +0,30 · **+0,21** | +0,01 · +0,19 · +0,30 · **+0,01** |
| La misma con 0,2 menos de dosis: glucemia · cetonas | — | +0,30 · +0,21 (las cetonas vuelven) |
| La misma con 0,2 más de dosis: glucemia | −0,22 | −0,24 |
| Tipo 1 tratada con enfermedad renal | −0,04 | −0,10 |
| Tipo 1 tratada + sesión («minutos») | −0,02 → −0,10 | +0,05 → **−0,19** |
| Sano con la metformina de ensayo: cetonas | +0,22 | +0,12 |
| Tipo 2 con el iSGLT2 de ensayo | +0,35 → +0,31 | +0,35 → +0,28 |
| Glucagón de ensayo, glucogenólisis: depósito lleno («minutos») · ayuno de «días» | — | +0,46 · −0,71 → −0,77 (no sube) |

Notas de G21 y G22 para las fases G6 y G7: el peso de la insulina inyectada, 2 o más; la hipoglucemia tiene suelo (el segundo grado del aviso, en −0,3); C40 deja de hacer falta para las cetonas de la tipo 1 tratada; el aviso de cetoacidosis usa `CETONAS_ACIDOSIS`; la cetoacidosis euglucémica de la tipo 1 no sale sola; y en la fase G7 sigue sin salir la hiperglucemia del ejercicio con poca insulina (C41). Hay que **repetir el prototipo de `propuesta-g6.md` sobre esta base** antes de fijar sus pesos.

## Resumen de la G3

- **Pasan todas las celdas menos una** (glucogenólisis del caso 13, que queda como `pendiente` con su motivo: no cabe con ninguna intensidad sin romper la R4) y **todas las reglas R1–R14 y las comparaciones** de C32, en el orden de C48. La R15 (la 436 y la 494 sobre el mismo par) tiene sus tests.
- **El paso de «minutos» a «días» de la tipo 1 queda resuelto** (C5): con el déficit en 0,8, 0,9 y 1 la glucemia y la producción hepática no bajan más de 0,1 de «minutos» a «días» ni más de 0,05 de «días» a estado estable. Margen muy estrecho en la producción hepática (0,003 con el déficit en 1): ver «Preguntas para Fable».
- **El tope del glucógeno del caso 4 ya no hace falta** sin C13: el glucógeno de la tipo 1 sin insulina en estado estable queda en −0,54 («↓↓», lejos del tope). Se quita su declaración; el del ayuno (caso 3) se mantiene: llega a −1,00 en estado estable y se queda en −0,90 en «días» (casi vacío, sin tope).
- **31 ajustes de intensidad** (tabla) y **dos cambios que no son intensidades**: la 401 con umbral 0,2 y la producción hepática con 0,3 de glucogenólisis y 0,7 de gluconeogénesis (el extremo que permite C5).
- **Convergencia:** los 15 casos convergen en las tres escalas con la amortiguación del tema (0,15) y en la banda de 0,1 y 0,2 (test, C17). Con 0,3 no converge la enfermedad renal sola en estado estable: no se usa. Máximo 914 iteraciones (caso 12).
- **Los otros tres temas no cambian:** sus cinco instantáneas pasan sin regenerar, `npm run fuentes` de los tres no cambia sus documentos y no se tocó ninguna relación que usen (lo de la glucemia va en `glucosa.ts`, en los `cambios` del tema y en sus ajustes). Ningún cambio de motor.
- **Cotejo:** `npm run cotejar -- glucemia`: 153 de 153 frases literales en PubMed (82 artículos).

## Cómo se calibró

1. **Datos (G2)** tal cual la v0.2: 54 relaciones nuevas en `src/fisiologia/glucosa.ts` y 6 reutilizadas (9, 41, 45 y las 203\*, 209\* y 211\* con asterisco). Partida: 21 celdas y comparaciones fuera, además de la monotonía (la insulina del caso 4 en −0,64, el ayuno con la glucosa en +0,09, la lipólisis y el bicarbonato de la tipo 1 pegados al ayuno, la poliuria del debut que no se veía, y la producción hepática de la tipo 1 que caía 0,39 de «minutos» a «días»).
2. **Reglas en el orden de C48**, como objetivos con margen de una búsqueda: estrategia evolutiva 1+1 en escala logarítmica con las celdas, las comparaciones, la monotonía (R4), la convergencia, los topes no declarados y el glucógeno del ayuno en «días» por encima de −0,93, con margen objetivo 0,03. Límites: relaciones nuevas entre ×0,25 y ×4 de la partida; la 403, la 426 y la 429 hasta 1,2 (C17); la 442 hasta 6; la 402 entre 0,9 y 1 (C6); la 496 entre 0,3 y 0,5 (C12); la producción hepática entre 0,4/0,6 y 0,3/0,7 (C5).
3. **Poda:** redondeo a centésimas y se revierte a la partida todo ajuste cuya ausencia no añade fallos ni quita margen apreciable (salieron la 403, la 404, la 406 por encima de 0, la 438, la 445 y la 449, entre otras).

Lo que decidió cada paso, por orden:

| Regla (C48) | Qué hizo falta |
| --- | --- |
| (1) R1: insulina del caso 4 ≤ −0,85 sin hundir el caso 5 | Con la 406 en 1 la insulina no puede bajar de −0,76 (tanh 1), haga lo que haga la célula β: hace falta la `intensidadNegativa` de C14 en la 406 y la 408. Pero con una recta (la 401 sin umbral) la tipo 1 por debajo de −0,85 y la insulina residual por encima de −0,45 no caben a la vez (la residual quedaba en −0,62): **umbral 0,2 en la 401**. Y con la 406 a 1,76 por debajo de 0 el lazo glucosa–insulina oscilaba (ayuno, estrés, enfermedad renal): **la 429 y la 427 bajan** (C17) |
| (2) R2: tipo 1 separada del ayuno | 439 (glucagón → cetogénesis) arriba, 440 (insulina → cetogénesis) abajo, 442 a 6 y 425 abajo: lipólisis +0,62 frente a +0,19, cetonas +0,60 frente a +0,19, bicarbonato −0,53 frente a 0 |
| (3) R3: tipo 1 por encima de la tipo 2, con poliuria | 433 arriba y 435 abajo; producción hepática 0,3/0,7; la 426 a 1,2 |
| (4) R4: monotonía | 415 y 416 abajo (el pico de glucogenólisis de «minutos», como decía C5), 418 y 420 abajo, 421 arriba |
| (5) R5: glucemia del ayuno ≤ 0 con la insulina «↓» | 495 y 492 abajo (las dos que proponía C7), 432 arriba |
| (6) R6: el sano por debajo del umbral | 431 a 1,1 y 405 abajo |
| (7) R7: cetonas del sano con estrés < las del ayuno | 411 arriba (la glucosa alta frena el glucagón del estrés) |
| (8) R8: convergencia y banda | Ver (1): la 429 y la 427 |

## Cambios que no son intensidades

| Qué | Antes | Ahora | Dónde | Motivo |
| --- | --- | --- | --- | --- |
| Umbral de la 401 (déficit → secreción) | — | 0,2 | `cambios` del tema (`src/temas/glucemia/index.ts`) | R1. Con una recta, la tipo 1 «sin insulina» de verdad (≤ −0,85) y la insulina residual (≥ −0,45 con la mitad de la célula β) no caben a la vez: o se hunde el caso 5 o no llega el 4. Con el umbral, la rueda quita la secreción basal pasado un quinto de la célula β; por debajo, el déficit quita solo la respuesta a la glucosa y a las incretinas (402). Consecuencia: en la tipo 2 (déficit 0,3) la secreción basal casi no baja (0,1 de rueda útil) y el defecto es sobre todo de respuesta, que es lo que dice 33398164 («a loss of the normal insulin secretion response to glucose»). **G3c (G1):** no es una decisión de calibración sino la **reserva de la célula β (22286529)**: la tolerancia a la glucosa se altera con un 21 % de célula β perdida y la diabetes aparece hacia el 65 %; con medio páncreas, la glucosa en ayunas sigue normal (2179721) |
| Pesos de la producción hepática | 0,4 · glucogenólisis + 0,6 · gluconeogénesis | **0,3 y 0,7** | nodo `phg` de `src/fisiologia/glucosa.ts` (solo lo usa este tema) | C5 permite llegar a 0,3/0,7. Con 0,4/0,6 la poliuria del caso 4 en estado estable no se ve (diuresis +0,13), la glucemia del caso 13 queda en el borde de «↑↑» y la producción hepática de la tipo 1 baja 0,13 de «minutos» a «días» |
| Tope del glucógeno del caso 4 (estado estable) | Declarado | **Quitado** | `src/temas/glucemia/casos.ts` | El glucógeno queda en −0,54: no llega al tope sin C13. Si un cambio posterior lo lleva al tope, `topesNoDeclarados` lo detecta |
| 203\*: frase y PMID | La propuesta ponía 9398128 y 2509198 | Frase de 32984372, uno de los PMID de la 203 de la biblioteca | `src/temas/glucemia/frases.ts` | Una relación con asterisco conserva sus PMID (el tema no puede cambiarlos) y su frase tiene que ser de uno de ellos. Las frases de Spira 1997 y de Israel 1989 (cotejadas) van al caso 4, donde respaldan la poliuria del debut |
| 203\*: umbral y escala | 0,25 y «días» (en la natremia) | Sin umbral y en «minutos» | `cambios` del tema | Como dice la propuesta: la glucosuria ya lleva el umbral del riñón |

## Celdas que no caben (`pendientes`)

**G3c:** ninguna. La de abajo se cerró con «= o ↑» (G17), sin supuesto.

| Caso | Celda | Esperado | Modelo | Por qué no cabe |
| --- | --- | --- | --- | --- |
| 13 · estable | Glucogenólisis | ↑ | +0,05 | En estado estable lo que sale del glucógeno es lo que entra: la glucogenólisis queda en (420 / 421) × insulina, sea cual sea el glucagón o el cortisol. Con la insulina del caso (+0,44), «↑» pide una razón de 0,3 o más (hoy 0,12; de partida, 0,6). Con esa razón, la tipo 1 sin insulina pierde glucogenólisis de «días» a estado estable y la producción hepática baja más de 0,05 (R4). Es el mismo argumento de estructura de C5. Opciones para Fable: dejar la celda en «= o ↑», o un supuesto que haga que el cortisol empuje la glucogenólisis |

## Márgenes estrechos (menos de 0,03 de la frontera)

Los de la G3; los de la G3c, en su sección.

| Regla o celda | Valor | Esperado | Margen |
| --- | --- | --- | --- |
| R4: producción hepática de la tipo 1 (déficit 1), de «minutos» a «días» | 0,613 → 0,516 | no baja más de 0,1 | 0,003 |
| R13: glucemia del caso 14 frente a la del 7 | 0,349 / 0,354 | ≤ | 0,006 |
| R5: glucemia del ayuno en «días» | −0,012 | ≤ 0 | 0,012 |
| R4: producción hepática de la tipo 1, de «días» a estado estable | 0,516 → 0,479 | no baja más de 0,05 | 0,013 |
| Caso 13, glucemia | +0,513 | ↑↑ | 0,013 |
| R9: cetonas del caso 5 fuera de la franja | +0,106 | < 0,12 | 0,014 |
| R10: HbA1c del caso 6 frente a la del 7 | 0,275 / 0,340 | < − 0,05 | 0,015 |
| R5: glucemia del ayuno en estado estable | −0,018 | ≤ 0 | 0,018 |
| Caso 13, potasio | −0,131 | = | 0,019 |
| Caso 3 · estable, insulina | −0,170 | ↓ | 0,020 |
| R4: producción hepática (déficit 0,8), de «días» a estado estable | 0,427 → 0,399 | no baja más de 0,05 | 0,021 |
| Caso 14, glucógeno | −0,174 | ↓ | 0,024 |
| Caso 4 · estable, diuresis | +0,176 | ↑ | 0,026 |
| Caso 5, potasio | +0,124 | = | 0,026 |
| R4: glucemia de la tipo 1, de «días» a estado estable | 0,641 → 0,618 | no baja más de 0,05 | 0,027 |
| R2: bicarbonato del caso 4 en «días» | −0,527 | ≤ −0,5 | 0,027 |
| Caso 3 · días, gluconeogénesis | +0,178 | ↑ | 0,028 |
| Caso 3 · estable, péptido C | −0,179 | ↓ | 0,029 |
| R6: glucemia del caso 2 | +0,270 | ≤ +0,3 | 0,030 |

**Mapa glucosa–cetonas:** el caso 9 en «días» tiene las cetonas en +0,13, dentro de la franja («cerca de la cetosis»), aunque fuera de la zona; la tabla no pide más (R7). El caso 5 queda fuera de la franja (+0,11, R9).

## Valores de los casos que más enseñan

Los de la G3; los de la G3c, en su sección.

| Caso | Glucemia | Insulina | Péptido C | Glucagón | Glucógeno | Lipólisis | Cetonas | Bicarbonato | HbA1c | Diuresis |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2. Comida · minutos | +0,27 | +0,53 | +0,53 | −0,45 | 0 | −0,31 | 0 | 0 | 0 | 0 |
| 3. Ayuno · días | −0,01 | −0,16 | −0,17 | +0,05 | −0,90 | +0,19 | +0,19 | 0 | 0 | 0 |
| 3. Ayuno · estable | −0,02 | −0,17 | −0,18 | +0,05 | −1,00 | +0,19 | +0,20 | 0 | −0,02 | 0 |
| 4. Tipo 1 · días | +0,64 | −0,88 | −0,90 | +0,26 | −0,40 | +0,62 | +0,60 | −0,53 | 0 | +0,19 |
| 4. Tipo 1 · estable | +0,62 | −0,88 | −0,90 | +0,26 | −0,54 | +0,62 | +0,60 | −0,53 | +0,55 | +0,18 |
| 5. Insulina residual | +0,29 | −0,42 | −0,44 | −0,05 | −0,23 | +0,14 | +0,11 | 0 | +0,28 | 0 |
| 6. Resistencia | +0,28 | +0,27 | +0,27 | −0,14 | −0,12 | 0 | −0,21 | 0 | +0,28 | 0 |
| 7. Tipo 2 | +0,35 | +0,12 | +0,12 | −0,08 | −0,18 | 0 | −0,11 | 0 | +0,34 | 0 |
| 8. Tipo 2 tras comer | +0,75 | +0,54 | +0,54 | −0,42 | 0 | 0 | 0 | 0 | 0 | +0,27 |
| 9. Estrés · minutos | +0,25 | −0,14 | −0,15 | +0,01 | 0 | +0,43 | 0 | 0 | 0 | 0 |
| 9. Estrés · días | +0,34 | +0,01 | +0,01 | −0,11 | −0,16 | +0,42 | +0,13 | 0 | 0 | 0 |
| 10. Estrés en la tipo 2 · días | +0,63 | +0,07 | +0,07 | −0,03 | −0,32 | +0,43 | +0,20 | 0 | 0 | +0,18 |
| 11. Tipo 1 con infección · días | +0,73 | −0,80 | −0,82 | +0,28 | −0,50 | +0,79 | +0,63 | −0,66 | 0 | +0,25 |
| 12. Corticoides | +0,20 | +0,20 | +0,20 | −0,26 | +0,20 | −0,12 | −0,38 | 0 | +0,20 | 0 |
| 13. Corticoides con resistencia | +0,51 | +0,44 | +0,44 | −0,38 | +0,02 | 0 | −0,45 | 0 | +0,47 | +0,09 |
| 14. Tipo 2 con enfermedad renal | +0,35 | +0,15 | +0,37 | −0,07 | −0,17 | 0 | −0,12 | 0 | +0,34 | 0 |
| 15. Enfermedad renal sola | −0,01 | +0,02 | +0,25 | +0,01 | +0,01 | −0,01 | 0 | 0 | −0,01 | 0 |

Monotonía de la tipo 1 (glucemia · producción hepática, minutos → días → estable): déficit 1, +0,70 → +0,64 → +0,62 · +0,61 → +0,52 → +0,48; déficit 0,8, +0,62 → +0,57 → +0,55 · +0,50 → +0,43 → +0,40.

## Lo que queda para la G6 y la G7

Escrito en la G3; la G3c resuelve lo de la 416, la 429, la 435 y la 439 (ver su sección y G21–G22 de la revisión).

- **La 406 con `intensidadNegativa` 1,76 y la 429 en 0,45.** La insulina inyectada de la G6 entra en el nodo «Insulina»: con la 429 floja, la hipoglucemia por insulina saldrá más suave de lo esperable por la captación; habrá que mirar la glucemia de la tipo 1 tratada con la ganancia del lazo (C17) antes de subirla.
- **El umbral 0,2 de la 401:** la sulfonilurea (G6) empuja la secreción aunque la glucosa baje; con el umbral, la tipo 2 conserva casi toda la secreción basal, que es sobre lo que actúa.
- **La 416 en 0,25:** el glucagón de rescate de la G6 saca glucosa del glucógeno por la 416 (y la 419 lo frena con el depósito vacío). Con 0,25 su efecto en «Horas» será pequeño: la G6 necesitará su propia relación o subir la 416 con los tests de monotonía delante.
- **La 435 en 0,15:** la válvula del riñón pesa poco; el iSGLT2 de la G6 actúa sobre la glucosuria (433) y su efecto sobre la glucemia pasará por esta relación.
- **La 440 en 0,2 y la 439 en 1,17:** la cetoacidosis euglucémica del iSGLT2 (G6) sale por el glucagón que sube; el modelo ya la favorece.
- **El lactato** no llega al umbral de la 443 en ningún caso (R14, máximo +0,22): la metformina (G6) y el esfuerzo (G7) serán los primeros en usarla.
- **La sesión de ejercicio (G7):** la 427 en 0,64 y la 429 en 0,45 son el camino de la captación por contracción; la relación nueva de la contracción tendrá que pesar contando con eso.

## Preguntas para Fable 5.2 (revisión de la calibración)

Contestadas en `revision-g3-fable.md` y aplicadas en la G3c: (1) el umbral se mantiene (G1); (2) «= o ↑» (G17); (3) sobraba la mitad de R4 (G9); (4) la amortiguación no se toca (G5); (5) la 442 pasa a umbral 0,35 y 2,65 (G7).

1. **El umbral 0,2 de la 401.** ¿Vale como lectura fisiológica (por debajo de un quinto de la célula β perdida, solo se pierde la respuesta) o se prefiere otra salida para R1, por ejemplo aceptar la insulina del caso 4 en −0,81?
2. **La glucogenólisis del caso 13** (pendiente): ¿«= o ↑» o un supuesto nuevo?
3. **El paso de «minutos» a «días» de la tipo 1** se resuelve, pero con 0,003 de margen en la producción hepática y a costa de la 415 en 0,34, la 416 en 0,25 y la 420 en 0,45. ¿Se acepta, o se prefiere aceptar el límite (C5) y devolver esas relaciones hacia la partida?
4. **Los pesos del lazo glucosa–insulina** (427 en 0,64, 429 en 0,45; la 406 en 1,76 por debajo de 0): ¿hay que bajar la amortiguación del tema en vez de la 429?
5. **La 442 en 6:** el bicarbonato de la cetoacidosis cae casi como un interruptor en cuanto las cetonas pasan de 0,5.

## Tabla de ajustes de la G3

La de la G3c está en su sección. `antes` es la intensidad de partida de la v0.2 (en la biblioteca común o en los `cambios` del tema); con «—» en `intensidadNegativa`, la relación usaba su intensidad única. El motivo completo está en `src/temas/glucemia/calibracion.ts`.

| Relación | Campo | Antes | Después | Motivo |
| --- | --- | --- | --- | --- |
| 401 · Déficit → Secreción de insulina | intensidad | 1 | 1,37 | R1: con el umbral 0,2, la tipo 1 sin insulina deja la secreción en −0,78 y la insulina y el péptido C por debajo de −0,85; la residual, en −0,42 |
| 406 · Secreción → Insulina | por debajo de 0 | — (1) | 1,76 | R1 (C14): con 1 la insulina no baja de −0,76. Por encima de 0, sin cambios. G13 (G3c): no es más fisiología; es que la escala satura |
| 408 · Secreción → Péptido C | por debajo de 0 | — (1) | 1,86 | R1: péptido C de la tipo 1 ≤ −0,85 y el del ayuno en «↓» |
| 436 · Insulina → Lipólisis (tramo de abajo) | intensidad | 1,5 | 1,25 | R2 y R9: con la insulina de la tipo 1 más baja, basta para la lipólisis «↑↑» y deja al caso 5 fuera de la franja |
| 439 · Glucagón → Cetogénesis | intensidad | 0,6 | 1,17 | R2: el glucagón abre la cetogénesis; cetonas de la tipo 1 +0,60 y bicarbonato −0,53 |
| 440 · Insulina → Cetogénesis | intensidad | 0,6 | 0,2 | R9: la insulina residual hacía cetosis por la vía directa; el freno es sobre todo la lipólisis (matiz de 8896990) |
| 442 · Cetonas → Bicarbonato | intensidad | 3 | 6 | R2: bicarbonato de la tipo 1 ≤ −0,5 con el umbral 0,5. Tope de búsqueda |
| 425 · Ayuno → Lipólisis | intensidad | 0,4 | 0,19 | R2: con 0,4 la lipólisis del ayuno quedaba a 0,24 de la de la tipo 1 |
| 433 · Glucemia → Glucosuria | intensidad | 1 | 1,4 | R3: la poliuria del debut se ve (glucosuria y diuresis «↑») |
| 435 · Glucosuria → Glucemia | intensidad | 0,6 | 0,15 | R3: con 0,6 la orina devolvía la glucemia hacia el umbral y se llevaba la poliuria |
| 415 · Insulina → Glucogenólisis | intensidad | 1 | 0,34 | R4 (C5): el pico de glucogenólisis de «minutos» sin insulina; el glucógeno de la resistencia y la tipo 2 no se vacía |
| 416 · Glucagón → Glucogenólisis | intensidad | 1 | 0,25 | R4, como la 415. Tope de búsqueda |
| 418 · Glucógeno → Glucogenólisis | intensidad | 1,2 | 0,8 | R4 y glucógeno de los casos 4, 7 y 14 |
| 420 · Insulina → Glucógeno | intensidad | 1,8 | 0,45 | R4: en estado estable la glucogenólisis es (420/421) × insulina. Tope de búsqueda |
| 421 · Glucogenólisis → Glucógeno | intensidad | 3 | 3,74 | C8 y R4: el ayuno vacía el depósito en «días» (−0,90) sin tope |
| 432 · Ayuno → Glucógeno | intensidad | 1,8 | 3,14 | C8 y R5: el depósito del ayuno se vacía y la gluconeogénesis toma el relevo |
| 495 · Ayuno → Secreción de insulina | intensidad | 0,25 | 0,08 | R5: con 0,25 la glucosa del ayuno subía (+0,07); ahora −0,01 con la insulina «↓» (−0,17) |
| 492 · Lipólisis → Gluconeogénesis | intensidad | 0,4 | 0,14 | R5 (C7) |
| 431 · Comida → Glucemia | intensidad | 1,6 | 1,1 | R6: glucemia del sano tras comer +0,27 (con 1,6, +0,53) |
| 405 · Adrenalina → Secreción de insulina | intensidad | 0,6 | 0,44 | R6: glucemia del caso 9 en «días» +0,34 (con 0,6, +0,40) |
| 426 · Producción hepática → Glucemia | intensidad | 1 | 1,2 | Glucosa en ayunas por el hígado (casos 7 y 13) y poliuria del caso 4. Máximo de C17 |
| 410 · Resistencia ⊘ 415, 422, 427 | máximo | 0,5 | 0,57 | Diabetes esteroidea «↑↑» (caso 13) sin descompensar la resistencia sola |
| 427 · Insulina → Captación muscular | intensidad | 1 | 0,64 | Captación de la tipo 1 «↓» y ganancia del lazo (C17) |
| 429 · Captación muscular → Glucemia | intensidad | 1 | 0,45 | Lazo glucosa–insulina (C17): con la 406 a 1,76 oscilaba. Converge en la banda |
| 428 · Glucemia → Captación muscular | intensidad | 0,3 | 0,18 | Ajuste de márgenes (casos 13 y 5) |
| 422 · Insulina → Gluconeogénesis | intensidad | 0,6 | 0,71 | Casos 5 (R9) y 13 |
| 423 · Glucagón → Gluconeogénesis | intensidad | 1 | 0,84 | Ajuste de márgenes (caso 13 y ayuno) |
| 402 · Déficit ⊗ 403, 404, 405, 411 | intensidad | 1 | 0,94 | C6 y R9: queda un 6 % de respuesta. Ajuste de márgenes |
| 411 · Glucemia → Glucagón | intensidad | 0,6 | 0,97 | R7 y R9: la glucosa alta frena el glucagón del estrés y de la insulina residual |
| 412 · Secreción → Glucagón | intensidad | 0,6 | 0,38 | R9 y R4 |
| 407 · TFG → Insulina | intensidad | 0,3 | 0,08 | Caso 14 (glucógeno «↓») y R13 |
