# Glucemia, diabetes y ejercicio — Revisión de Fable 5.2 de la G7c: calibración (K1–K14), textos (W1–W34) e interfaz (D1–D6)

3 dic 2026 · fase G7d · revisión de la calibración del ejercicio (`docs/glucemia/calibracion.md`, sección «G7c»; `docs/glucemia/cambios-contenido.md`, apartado «G7c») y de sus textos tal como quedan en la interfaz (`docs/glucemia/revision-fichas.md`, «Fase G7c (SIN REVISAR)»; `src/temas/glucemia/fichas.ts`, `vista.ts`, `casos-ejercicio.ts` e `index.ts`; `src/app/glucemia/calculo.ts`; capturas de `docs/glucemia/capturas-g7/`). No se ha tocado código, datos ni otros documentos. **Lo marcado [MODELO] cambia contenido docente** (un aviso, una nota, una celda o un límite declarado); **[TEXTO]**, solo redacción. Gravedad: **[ERROR]** (dice algo que no es o que el simulador no hace), **[MEJORA]** y **[ESTILO]**. Cada decisión lleva la opción principal y, si la hay, la alternativa. **Aprobada por Edu el 3 dic 2026 con las opciones principales** (autorización general, también en lo [MODELO]) y aplicada en la G7e (`calibracion.md`, sección «G7e»; `cambios-contenido.md`, apartado «G7e»).

## Resumen

- **La G7c aplicó bien la revisión anterior** (X1–X30): M1 con sus tres precisiones, «Antes» con lo de encima, las 470–474, los avisos en dos grados, la nota de precaución, la nota tardía y los casos 45–60 con los cambios de X17–X22. Los 136 tests de `glucemia-ejercicio` e `instantanea-glucemia-ejercicio` pasan y he vuelto a sacar los valores de las 40 filas: coinciden con la tabla de `calibracion.md` (K1).
- **Los tres pesos calibrados se aprueban sin cambios:** 471 en 3,3, 472 en 0,8 y 473 en 0,68 (K2–K4). **Ningún peso cambia en esta revisión.**
- **La desviación de X20 (2) se acepta:** el límite queda en −0,26 (K5). El −0,25 era un número mío sin fuente; con la 473 en 0,65 el extremo queda en −0,248 (margen 0,002) y se rompe el margen del caso 48 al terminar. No compensa.
- **Cuatro cosas [MODELO], todas de avisos y límites, ninguna de pesos:**
  1. **La nota «Empieza por debajo de lo recomendado» sale junto al aviso «Cetonas altas: no empezar»** (caso 56, se ve en la captura): una dice «unos 15 g de hidratos antes y medir durante» y la otra, que no se empieza. La nota no debe salir cuando hay un aviso de «no empezar» (K7).
  2. **La nota de precaución aplica a la tipo 2 con sulfonilurea el intervalo de la tipo 1** (126–180 mg/dL). La misma guía da para la tipo 2 con insulina o sulfonilurea 5,5–15 mmol/L (100–270 mg/dL). El error es de X14, mío. Dos umbrales y dos textos (K8).
  3. **Con el entrenamiento, la regla de J7 deja de cumplirse fuera de los pacientes:** el sano entrenado con metformina y GLP-1 queda en −0,17 en reposo y, con la sesión puesta, sale «Glucosa baja: no empezar todavía» sin insulina ni sulfonilurea. `calibracion.md` dice que «el ejercicio no lo toca»; solo es cierto con las ruedas en 0. No hay peso que lo arregle sin romper el caso 58: límite declarado, con test acotado y frase en la ficha (K6).
  4. **Con la glucosa muy baja antes de empezar, el aviso de «no empezar» tapa el de «Hipoglucemia importante»** y el alumno se queda sin lo que hay que hacer (glucosa ya; si no traga, nada por boca, glucagón y 112). El texto de «no empezar» tiene que llevarlo (K9, W22).
- **Textos: 7 errores (en 9 de las 34 entradas y un rótulo del dibujo) y 25 mejoras o retoques.** Los errores:
  1. La nota de precaución y «En la consulta» dan a la sulfonilurea el intervalo de la tipo 1 (K8, W10, W24).
  2. El caso 50 dice «la insulina del bolo y la del músculo suman»: el músculo no tiene insulina propia; suman la insulina y la contracción (W5).
  3. La ficha remite al caso 48c para «si al terminar está bien, ya no hay riesgo», y en el 48c al terminar hay hipoglucemia con aviso. El caso es el 48 (W13).
  4. Los casos 52 y 53 dan la dosis y la rueda como «0,3» y «0,6»: la rueda enseña «30 %» y «+0,6» (regla W1 de la G6d) (W2).
  5. «Qué hace» promete «hipoglucemia durante y también al terminar»; tras la sesión moderada no la hay (−0,11, sin aviso) (W1, W6).
  6. Los límites de la ficha hablan de «entre 0,35 y 0,40 de cetonas», números del modelo que el alumno no ve en ningún sitio (W14).
  7. El rótulo «repone glucógeno» sale con el músculo que no capta más (casos 52, 52b, 56 y 60: «capta glucosa ↓ · repone glucógeno») (D1).
- **Lo que más ayuda y hoy falta:** que los casos con segunda situación digan qué rueda girar (54b y 55b no lo dicen; W2), que la nota bajo el dibujo explique por qué el hígado dice «cetonas ↑» durante la sesión del sano mientras la sangre dice «=» (W28), y partir en dos párrafos el aviso de la ficha de la sesión, que hoy es un bloque de 170 palabras (W12).
- **«En la consulta de fisioterapia»:** bien de tono y de cifras; las cifras tienen frase cotejada. Retoques: el intervalo de la tipo 2 (W10), qué hacer si no puede medir las cetonas (W9, consejo propio) y el orden (W11).
- **Fuentes nuevas, cotejadas hoy:** 2 frases del texto completo de 31161377 (apartado 5). El resto de lo que propongo usa frases que ya están en los datos.
- **Instantáneas:** no cambia ninguna (K14). Esta revisión no mueve ningún valor numérico.

## Cómo lo he comprobado

- **Motor real y modelo calibrado de la rama** (`glucemia`, commit `0860d8e`), con `npx tsx` y scripts desechables fuera del repositorio (carpeta de trabajo de esta sesión). Valores de las 40 filas de los casos 45–60 en «Antes» (el `sinSesion`), «Durante» y «Al terminar», con avisos, notas y zona del mapa. Los números entre paréntesis son valores del modelo (−1 a +1).
- **Variantes:** barrido de la basal de la tipo 1 (30–90 %) con la sesión moderada y vigorosa; intensidades 0,2–1 en la tipo 1 con basal, sedentaria y entrenada; el caso 50a y el 55 con cuatro intensidades; la rejilla de X20 (384 sesiones) con la 473 en 0,68, 0,65 y 0,6; el entrenamiento en 0, 0,5 y 1 sobre 5 pacientes × 8 combinaciones de metformina, GLP-1 e iSGLT2; la 474 en 0,2 y 0,15 y la 474 dentro de la 464.
- **Amortiguación en 0,1 y 0,2:** los valores de la sesión no cambian en el tercer decimal (13 filas probadas).
- **Rótulos:** `calcularDibujo` con los valores del motor, para el hígado y el músculo en 12 situaciones.
- **Tests:** `glucemia-ejercicio` e `instantanea-glucemia-ejercicio` pasan (136). No he pasado la rejilla de convergencia (no propongo cambiar ningún peso).
- **Capturas:** caso 56 (móvil y escritorio), caso 48 durante (escritorio), caso 49 antes (escritorio), pestaña «Ejercicio» (móvil) y ficha de la sesión (móvil).
- **Fuentes:** E-utilities de NCBI con `NODE_USE_ENV_PROXY=1` y la normalización y `cuerpoPmc` de `scripts/cotejo.ts`.

## 1. Calibración

### K1. La G7c aplicó la revisión como se decidió: se aprueba

Comprobado en el código y con los tests: M1 (`sesion.encima`, la regla 3 acotada a los orígenes de `encima`, `Resultado.sinSesion`, los cuatro tests de X2.3), X3 («Antes» con lo de encima), X4 (`sinSesionDe`), X12–X16 (avisos y notas), X17–X22 (casos) y X23 (matrices y márgenes). Sin celdas pendientes. Topes declarados solo en 56 y 60 (el glucógeno del ayuno).

- **Principal:** aprobada.

### K2. La 471 en 3,3: se queda

La ventana que me preocupaba en X6 es ahora más ancha. Barrido de la basal de la tipo 1 con la sesión moderada:

| Basal | Cetonas de reposo | Glucemia antes → durante | Aviso |
| --- | --- | --- | --- |
| 45 % | +0,35 | +0,42 → +0,49 (sube 0,07) | No empezar |
| 48 % (caso 52) | +0,30 | +0,39 → +0,46 (sube 0,07) | No empezar |
| 50 % | +0,26 | +0,36 → +0,39 (sube 0,03) | No empezar |
| 55 % | +0,15 | +0,29 → +0,17 (baja 0,12) | Ninguno (cetonas en 0,150, en el corte) |
| 60 % | +0,11 | +0,22 → +0,05 (baja 0,17) | Ninguno |
| 70 % (caso 48) | +0,04 | +0,06 → −0,18 | Nota e hipoglucemia |

La glucosa sube con las cetonas desde ≈ 0,25 hasta el umbral de la acidosis (0,35): 0,10 de ancho, el doble que con 3. Y la tipo 1 con su basal en ayunas sigue bajando (caso 56, 0,037). Entre 0,15 y 0,25 de cetonas el aviso dice «el ejercicio **puede** subir más la glucosa» y en el simulador baja: el «puede» lo cubre.

- **Principal:** 3,3.
- **Para saberlo:** con la basal al 55 % las cetonas de reposo quedan en 0,150, justo en el corte del aviso. No es un caso; que ninguno nuevo use esa dosis.

### K3. La 472 en 0,8: se queda

Sano en la sesión vigorosa: lactato +0,54 («↑↑», margen 0,036) y bicarbonato −0,27; la tipo 1 con basal, −0,28. El caso 52b (cetoacidosis), −0,41. Las dos reglas de X8 se cumplen.

- **Principal:** 0,8.

### K4. La 473 en 0,68: se queda

| 473 | Sano tras la vigorosa | 48 al terminar (baja desde antes) | 48c al terminar | Mínimo de la rejilla de X20 |
| --- | --- | --- | --- | --- |
| **0,68** | −0,102 | −0,113 (0,169; margen 0,019) | −0,197 (aviso, margen 0,047) | −0,253 |
| 0,65 | −0,098 | −0,106 (0,162; margen 0,012, por debajo de 0,015) | −0,188 | −0,248 |
| 0,6 | −0,091 | −0,094 (0,150; no cabe) | −0,173 (margen 0,023) | −0,240 |

- **Principal:** 0,68.

### K5. X20 (2): el límite en −0,26 se acepta

De las 384 sesiones de la rejilla (tipo 2, tipo 2 leve y déficit 0,3 sin resistencia × 8 combinaciones × sedentario y entrenado × cuatro intensidades × dos momentos), **una** baja de −0,25: déficit 0,3 sin resistencia, con metformina, GLP-1 e iSGLT2, entrenado, tras la sesión vigorosa (−0,253). Lo que hay que saber de ella:

- **No es un paciente corriente:** un déficit leve sin resistencia con tres fármacos y entrenado. Con resistencia (tipo 2 y tipo 2 leve), el mínimo es −0,19.
- **Su reposo ya es −0,156** (K6): la sesión añade 0,10, no 0,25.
- El aviso de hipoglucemia no sale nunca en la rejilla (pide el fármaco), como pedía la regla.
- Bajar la 473 a 0,65 lo deja en −0,248 (margen 0,002) y rompe el margen del caso 48 (K4).

De las 384, 42 bajan de −0,15 (30 del déficit 0,3 sin resistencia, 9 de la tipo 2 leve y 3 de la tipo 2; 29 entrenadas). Es el límite que la ficha ya declara («sin insulina ni sulfonilurea exagera la bajada con varios fármacos y esfuerzos intensos»).

- **Principal:** el test se queda en −0,26 y deja de ser «desviación»: es el límite. Se añade al test que **con resistencia (tipo 2 y tipo 2 leve) el mínimo es ≥ −0,22** (hoy −0,193; margen 0,027).
- **Alternativa:** 473 en 0,65 y el caso 48 al terminar con la comparación en 0,14. No lo recomiendo: cambia una lección por un número sin fuente.

### K6. El entrenamiento rompe la regla de J7 fuera de los pacientes [MODELO]

`calibracion.md` (G7c) dice: «El sano con metformina, iSGLT2 y GLP-1 sigue en −0,148 (el ejercicio no lo toca: sus ruedas valen 0)». Con la rueda del entrenamiento girada, sí lo toca:

| Reposo, estado estable | Sedentario | Entrenado 0,5 | Entrenado 1 |
| --- | --- | --- | --- |
| Sano con metformina y GLP-1 | −0,121 | −0,146 | **−0,168** |
| Sano con metformina, GLP-1 e iSGLT2 | −0,148 | **−0,163** | **−0,178** |
| Déficit 0,3 (sin resistencia) con los tres | −0,120 | −0,138 | **−0,156** |
| Resistencia 0,6 (sin déficit) con los tres | −0,087 | −0,104 | −0,122 |
| Tipo 2 leve y tipo 2, cualquier combinación | | | ≥ −0,10 |

En la interfaz: el mapa dice «Hipoglucemia» sin aviso y, con la sesión puesta, sale **«Glucosa baja: no empezar todavía. Primero 15 g de glucosa…»** en una persona sin insulina ni sulfonilurea. No es un paciente de los casos, pero tampoco es imposible (metformina y un agonista de GLP-1 se usan sin diabetes), y la interfaz deja montarlo.

He probado tres arreglos y ninguno vale:

| Variante | Sano con metformina y GLP-1, entrenado | Sano con los tres, entrenado | Caso 57 (baja la glucemia) | Caso 58 durante |
| --- | --- | --- | --- | --- |
| Hoy (474 en 0,25) | −0,168 | −0,178 | 0,084 | −0,254 |
| 474 dentro de la 464 (se apaga con la glucosa baja) | −0,136 | −0,155 | 0,084 | **−0,186** (pierde 0,07 de la lección) |
| 474 en 0,2 | −0,159 | −0,172 | 0,067 | −0,241 |
| 474 en 0,15 | −0,150 | −0,166 | **0,050** (no cabe la comparación) | −0,227 |

- **Principal:** límite declarado, con tres piezas. (1) **Test acotado:** la tipo 2 y la tipo 2 leve, entrenadas, con cualquier combinación de metformina, GLP-1 e iSGLT2, glucemia de reposo > −0,13 (hoy ≥ −0,10); y el aviso «Glucosa baja: no empezar» no sale en ellas. (2) **Frase en la ficha del entrenamiento** (W16) y en la de la sesión (W14). (3) **Corregir la frase de `calibracion.md`** y anotar el límite en `cambios-contenido.md`. El aviso de «no empezar» por glucosa baja sigue sin condición de fármaco (X12): una glucosa baja se trata venga de donde venga.
- **Alternativa:** que, sin insulina ni sulfonilurea, el aviso «Glucosa baja» lleve otra frase al final («Sin insulina ni sulfonilurea es raro: el simulador exagera esta bajada»). Más código para un montaje que no es un caso.

### K7. La nota de precaución no puede salir con un aviso de «no empezar» [MODELO]

Caso 56 (captura `escritorio-g-c56-ayuno-cetonas-no-empezar.png`): en el panel «Qué mirar», arriba, «Empieza por debajo de lo recomendado […] unos 15 g de hidratos antes y medir durante»; junto al dibujo, «Cetonas altas: no empezar». El alumno lee dos instrucciones opuestas. Pasa en cualquier paciente con insulina o sulfonilurea, cetosis de reposo y la glucosa por debajo de +0,15 (la tipo 1 con su basal en ayunas).

Lo mismo, con menos daño, con la nota tardía: «Al terminar» sale «La glucosa puede volver a bajar…» junto a «no empezar» (casos 52, 56 y 59) y junto a «Cetoacidosis» (52b).

- **Principal:** `notaPrecaucionSesion` y `notaTardiaSesion` no salen si hay aviso de «no empezar» (cualquier motivo) o cetoacidosis en reposo. En los casos: `notaPrecaucion: false` en el 56 y en el 52; `notaTardia: false` al terminar en el 52 y el 59 (filas nuevas o en la matriz de X23). Test en matriz: «no empezar» y nota, nunca a la vez.
- **Alternativa:** solo la nota de precaución (la tardía se deja).

### K8. La nota de precaución en la tipo 2: otro intervalo [MODELO]

La nota sale con insulina o sulfonilurea y la glucemia de «Antes» por debajo de +0,15, y dice «por debajo de lo recomendado (126–180 mg/dL)». Ese intervalo es la pauta general de la guía («for most people intending to complete any type of exercise for around 1 h»), y es el que los consensos dan para la tipo 1. Para la tipo 2, la misma guía da otro (31161377, texto completo, cotejada hoy): «The glucose target for the start of exercise for a person with type 2 diabetes treated with Insulin and/or Sulphonylureas is between 5.5 and 15.0 mmol/L.» (100–270 mg/dL). Y la declaración de la tipo 2 pone los 15 g «for an initial BG level of 100 mg/dl or lower» (21115758).

Con la nota de hoy, una tipo 2 con sulfonilurea y entrenada (+0,14, unos 124 mg/dL) o con insulina basal (+0,15) «empieza por debajo de lo recomendado», y no es verdad.

- **Principal:** dos umbrales y dos textos, según el paciente.
  - **Déficit de insulina ≥ 0,5** (la tipo 1 de los casos): como hoy, hasta +0,15, con el texto de W24 a.
  - **Los demás** (la tipo 2 con insulina o sulfonilurea): hasta **+0,06** (≈ 100 mg/dL), con el texto de W24 b.
  - Casos: 48, 48c, 49, 50a y 58 no cambian (tipo 1). 53b sigue con nota (−0,09, margen 0,15). 53 sigue sin ella (+0,24).
  - **Supuesto nuevo (S-g):** +0,06 ≈ 100 mg/dL, interpolando C15 (0 ≈ 90 y +0,3 ≈ 140). Hasta la G8, como S-b.
- **Alternativa:** un solo umbral (+0,15) y un texto que diga los dos intervalos (W24 c). Más barato, pero la nota sigue saliendo en la tipo 2 que empieza entre 100 y 126 mg/dL, donde la guía no pide nada.

### K9. Con la glucosa muy baja en «Antes», el aviso de «no empezar» tapa lo que hay que hacer [MODELO]

`main.ts` quita el aviso de hipoglucemia en «Antes» cuando sale «no empezar» por glucosa baja o muy baja (para no decirlo dos veces). Con el primer grado no se pierde nada: el texto de «Glucosa baja: no empezar todavía» lleva los 15 g y el volver a medir. Con el segundo, sí: «La glucosa está muy baja antes de empezar. Se trata como una hipoglucemia y hoy no hay sesión» no dice cómo, y el aviso que lo decía («glucosa ya […] nada por boca, de lado, glucagón si lo lleva y 112») está tapado. Montaje: la tipo 1 con su basal y un bolo del 20 % sin comer (−0,32 en «Antes»).

- **Principal:** el texto de «Glucosa muy baja: hoy no hay sesión» lleva lo que hay que hacer (W22). No se toca la lógica.
- **Alternativa:** en el grado «muy baja» no tapar el aviso de «Hipoglucemia importante» (salen los dos).

### K10. Caso 56: «Durante» y «Al terminar» al borde del aviso de hipoglucemia; se acepta

Durante, −0,139; al terminar, **−0,147** (a 0,003 del aviso). No son celdas: el caso solo pide «más baja que antes» (0,037; margen 0,021) y el aviso de «no empezar». Si un retoque lo cruza, saldrá «Hipoglucemia en la sesión» junto a «Cetonas altas: no empezar», y no es falso: una tipo 1 con su insulina que entrena en ayunas puede hacer una hipoglucemia (nadie ha medido que el ayuno proteja, X7).

- **Principal:** se queda, sin celda. **Regla de redacción:** ningún texto del caso 56 dice que «no llega a la hipoglucemia» (hoy se cumple).

### K11. Celdas «= o ↑» y textos que cuelgan de poco

- **Caso 51 durante, +0,143** (a 0,007 de «↑»): la celda «= o ↑» está bien y el texto no nombra la flecha. Al terminar sube a +0,198 (la 473 capta menos que la 470 y la glucosa de los hidratos sigue ahí): tampoco se nombra. Bien.
- **Caso 45, glucagón +0,178** (a 0,028 de «=»): la celda acepta las dos, pero tres textos dicen «el glucagón sube». Por debajo del margen de 0,03: W3.
- **Caso 55b, +0,163:** «casi no cambia nada» vale a los dos lados.
- **Caso 53:** «la glucosa baja más que en el caso 47». Como bajada, 0,165 frente a 0,144 (0,021 de diferencia); como nivel, +0,07 frente a +0,21 (0,14). El test mide el nivel; el texto tiene que decir el nivel: W7.

### K12. Las cetonas del hígado suben durante la sesión del sano; es correcto, pero hay que decirlo

Durante la sesión moderada el sano tiene la cetogénesis en +0,30 y, en la vigorosa, +0,58: el rótulo del hígado dice «cetonas ↑» y «cetonas ↑↑» mientras la cabecera dice «Sangre · cetonas =». Es lo que dicen las fuentes del caso 52 («Despite the increase in ketogenesis during exercise, a rise in arterial ketone acid levels was not observed […] until postexercise recovery», 6715541), y el rótulo «cetonas» del hígado ya está explicado en «Cómo leerla». Pero «cetonas ↑↑» en una persona sana que corre asusta, y la nota bajo el dibujo dice «las cetonas no se mueven».

- **Principal:** ningún cambio de modelo. La nota «Durante» lo explica (W28).
- **Alternativa:** en la sesión, el rótulo del hígado no enseña la cetogénesis. Esconde algo cierto: no.

### K13. Lo que la G7c dejó como límite: de acuerdo

Las cetonas y el glucógeno quietos en la sesión; «Al terminar» son las primeras horas; con comida y bolo la intensidad no cuenta (caso 50a: −0,16, −0,22, −0,23 y −0,22 con la sesión en 0,2, 0,5, 0,8 y 1); «Antes» con algo encima no coincide con «Horas»; las cetonas del ayuno cuentan como las del déficit; la sesión vigorosa con cetonas de reposo entre 0,35 y 0,40 hace «Cetoacidosis» en el mapa por el lactato (comprobado con la basal al 44 y al 42 %: cetonas +0,36 y +0,39, bicarbonato de reposo −0,03 y −0,11, y durante −0,30 y −0,37); la 94 sin explicación propia del tema. Todos están en la ficha (con la redacción de W14). Se añaden K6 y, como dato, que tras la sesión vigorosa la tipo 1 entrenada queda más baja al terminar (−0,33, «importante») que durante (−0,29).

### K14. Instantáneas

**No cambia ninguna.** Esta revisión no toca pesos ni ruedas de casos. `glucemia-ejercicio.json` guarda solo valores (87 entradas), no avisos ni notas: K7, K8 y K9 no la mueven. Las otras seis, tampoco.

## 2. Textos

Tono y extensión, bien: frases cortas, las cifras en mg/dL solo en «En la consulta» y en los avisos de la sesión, cada una con su frase cotejada, y las reglas de la revisión anterior se cumplen (el segundo grado nunca es «grave», «su equipo» para todo ajuste de insulina, las cetonas quietas dichas como límite). Lo que sigue es lo que no cuadra con el simulador, con las fuentes o con la prudencia en una sala. Todo es [TEXTO] salvo que se diga.

### 2.1 Regla general y casos 45–60 («Qué mirar», notas y «En este caso»)

| # | Dónde | Texto actual | Texto propuesto | Motivo |
| --- | --- | --- | --- | --- |
| W1 | **[ERROR]** Regla: «al terminar» en la tipo 1 con basal tras la sesión moderada | «hipoglucemia durante y también al terminar» (ficha, «Qué hace»); «Al terminar sigue baja» (caso 48, tres sitios) | Tras la moderada: «al terminar no ha vuelto a su sitio: sigue más baja que antes, ya sin aviso». La hipoglucemia al terminar, solo «con más intensidad» | Caso 48 al terminar: −0,113, flecha «=», sin aviso. «Sigue baja» se lee «sigue en hipoglucemia». X9 lo decidió así («sin exigir el aviso») y el texto no lo recogió |
| W2 | **[ERROR]** Regla: decir qué rueda se gira (W23 y W1 de la G6d) | 52: «Baja la basal a 0,3 (52b)»; 53: «Gira la enfermedad renal y baja la resistencia a 0,6 (53b)»; 50: «Baja la insulina rápida a la mitad (50b)»; 54: «Con metformina, GLP-1 e iSGLT2 en una tipo 2 leve (54b)»; 55: «En el sano (55b)» | 52: «Baja la insulina basal al 30 % (52b)»; 53: «Sube la enfermedad renal a +1 y baja la resistencia a +0,6 (53b)»; 50: «Baja la insulina rápida al 15 %, la mitad (50b)»; 54: «Baja la resistencia a +0,6 y añade el agonista de GLP-1 y el iSGLT2 al 100 % (54b)»; 55: «Quita el déficit y la resistencia: el sano (55b)» | Las dosis se ven en la rueda como «30 %» y las causas como «+0,6». 54b y 55b no dicen cómo llegar. He comprobado cada instrucción con el motor |
| W3 | [MEJORA] Caso 45, «Qué mirar», nota y «En este caso» de la sesión | «el glucagón sube» · «el glucagón y el hígado suben» | «el glucagón sube algo» · «el glucagón sube algo y el hígado produce más» | Glucagón +0,178, a 0,028 de «=» (K11). «Sube algo» vale a los dos lados |
| W4 | [MEJORA] Caso 48, «Qué mirar» | «…Empieza por debajo de lo recomendado (sale la nota). Durante: la insulina no baja (es inyectada) y la glucosa cae a la hipoglucemia; el glucagón sube por la adrenalina, sin bastar. «Al terminar»: sigue baja. Sube la rueda a intensa (48c): hipoglucemia también al terminar, y la nota de las horas siguientes.» | «La tipo 1 con su basal en la sesión moderada. En «Antes» sale una nota: con insulina, empieza por debajo de lo recomendado. «Durante»: la insulina no baja (es inyectada) y la glucosa cae a la hipoglucemia; el glucagón sube por la adrenalina, sin bastar. «Al terminar»: no ha vuelto a su sitio, y sale la nota de las horas siguientes. Sube la rueda a intensa (48c): hipoglucemia también al terminar. Compáralo con el caso 45.» | W1. La nota tardía sale ya tras la moderada (condición: sesión ≥ 0,35), no solo en el 48c |
| W5 | **[ERROR]** Caso 50, nota | «…con la sesión, la insulina del bolo y la del músculo suman y llega la hipoglucemia…» | «…con la sesión, la insulina del bolo y la contracción del músculo suman y llega la hipoglucemia…» | El músculo no tiene insulina propia: capta por la contracción. La frase de la fuente ya está en los datos: «insulin and exercise act synergistically to enhance glucose disposal in man» (7033285) |
| W6 | **[ERROR]** Caso 48, nota y «En este caso» de la sesión | **Nota:** «…Al terminar sigue baja (el músculo rellena su glucógeno) y, con más intensidad, sigue en hipoglucemia. Empezaba por debajo de lo recomendado.» **En este caso:** «Con su basal, la insulina no baja: hipoglucemia durante. Al terminar sigue baja; con la intensa (48c), en hipoglucemia también al terminar.» | **Nota:** «…Al terminar no ha vuelto a su sitio (el músculo rellena su glucógeno) y, con más intensidad, sigue en hipoglucemia. Empezaba por debajo de lo recomendado.» **En este caso:** «Con su basal, la insulina no baja: hipoglucemia durante. Al terminar sigue más baja que antes, sin aviso; con la intensa (48c), hipoglucemia también al terminar.» | W1 |
| W7 | [MEJORA] Caso 53, «Qué mirar» y nota | «…baja algo, pero se queda alta, y la glucosa baja más que en el caso 47.» | «…baja algo, pero se queda alta, y la glucosa queda más baja que en el caso 47: de alta a normal.» | K11. Antes +0,24 («↑»), durante +0,07 («=»); el caso 47 se queda en +0,21 («↑») |
| W8 | [MEJORA] Caso 49, «Qué mirar» | «Tenía la glucosa alta y se puso una corrección. En «Antes» está normal: la corrección ha hecho su trabajo. Pasa a «Durante»: la insulina de la corrección sigue actuando y llega la hipoglucemia.» | «Tenía la glucosa alta y se puso una corrección. En «Antes» está normal: la corrección ha hecho su trabajo, y sale la nota: con esa insulina todavía actuando, empieza por debajo de lo recomendado. Pasa a «Durante»: llega la hipoglucemia, y sigue al terminar. Con hidratos antes no llega (caso 51).» | La nota de «Antes» es la que da la pista, y es el caso donde más enseña (se ve en la captura `escritorio-g-c49-correccion-antes.png`). «Y sigue al terminar»: −0,20, con aviso |
| — | [MEJORA] Caso 55, «Qué mirar» y nota | «La tipo 2 después de una comida grande, de paseo. Compara «Antes» y «Durante»: el paseo baja el pico, no lo hace desaparecer. En el sano (55b) la sesión casi no cambia nada.» | **W31.** «La tipo 2 después de una comida grande, andando a buen paso. Compara «Antes» y «Durante»: baja el pico, no lo hace desaparecer. Baja la rueda a suave, un paseo tranquilo: baja la mitad. Quita el déficit y la resistencia, el sano (55b): la sesión casi no cambia nada.» **Nota:** «…andar a buen paso baja el pico de la glucosa…» | La rueda del caso es la moderada, que la ficha define como «andar rápido». Con la suave la bajada es la mitad (0,05 frente a 0,10). Y W2 |
| — | [MEJORA] Caso 56, «Qué mirar» | «La tipo 1 con su basal tras un ayuno largo: glucosa normal, cetonas altas. Sale el aviso de no empezar: con cetonas no se entrena, esté como esté la glucosa. Compáralo con el caso 60.» | **W32.** «La tipo 1 con su basal tras días sin comer: glucosa normal, cetonas altas. Sale el aviso de no empezar: con cetonas no se entrena, esté como esté la glucosa. En el paciente las cetonas no se ven: hay que medirlas. Compáralo con el caso 60: las mismas cetonas en una persona sana, sin aviso.» | La rueda del ayuno en +1 son días (el depósito está vacío). «Hay que medirlas» es lo que el fisioterapeuta se lleva. Con K7 ya no sale la nota de los hidratos |
| — | [MEJORA] Caso 60, «Qué mirar» | «El sano en ayunas: cetonas del ayuno, sin aviso (no hay diabetes). Con la sesión la glucosa no se mueve.» | **W33.** «El sano tras días sin comer: cetonas del ayuno, sin aviso (no hay diabetes). Con la sesión la glucosa no baja. Mira el músculo: se contrae, pero casi no capta glucosa; en ayunas tira de la grasa y de las cetonas.» | El dibujo enseña «capta glucosa = · se contrae», lo contrario del caso 45, y nadie lo explica. Fuente ya en el caso: el ejercicio en ayunas «stimulates the capacity of muscle to extract ketones from blood» (2656155). «No baja»: sube de −0,02 a +0,06, dentro de «=» |
| — | [MEJORA] Caso 52, «Qué mirar» | «La tipo 1 con poca insulina: en reposo, glucosa alta y cetonas (sale el aviso de no empezar). Si aun así se mueve, la glucosa no baja: sube un poco, y la grasa se rompe más. Baja la basal a 0,3 (52b): ya es una cetoacidosis.» | **W34.** «La tipo 1 con poca insulina: en reposo, glucosa alta y cetonas (sale el aviso de no empezar). Pasa a «Durante» para ver por qué: la glucosa no baja, sube un poco, y la grasa se rompe más. Mira el músculo: se contrae y no capta más. Baja la insulina basal al 30 % (52b): ya es una cetoacidosis, una urgencia.» | «Si aun así se mueve» suena a que el paciente desobedece; lo que se pide es que el alumno mire. El músculo («capta glucosa = · se contrae») es donde se ve. Y W2 |

**Sin cambios:** casos 46, 47, 51, 54 (salvo W2), 57, 58 y 59. Los he repasado con los valores: lo que dicen es lo que sale (46: lactato +0,54, bicarbonato −0,27, zona del mapa «normal»; 46b: captación +0,26 y lo demás en «=» o al borde; 47: +0,35 → +0,21 → +0,25, insulina de +0,11 a −0,19; 51: +0,35 → +0,14; 54: +0,24 → +0,11 y 54b −0,06 → −0,12; 57: +0,27 frente a +0,35, HbA1c +0,26 frente a +0,34, insulina +0,05 frente a +0,11; 58: −0,09 → −0,25; 59: +0,43 → +0,46).

### 2.2 Ficha de la sesión aeróbica

| # | Dónde | Texto actual | Texto propuesto | Motivo |
| --- | --- | --- | --- | --- |
| W9 | [MEJORA] «En la consulta», «Antes» (cetonas) | «Con cetonas en sangre de 1,5 mmol/L o más no se hace ejercicio, esté como esté la glucosa; por encima de 250–270 mg/dL, pregunta por la insulina olvidada o una infección y, si usa insulina, que mida las cetonas.» | «Con cetonas en sangre de 1,5 mmol/L o más no se hace ejercicio, esté como esté la glucosa. Por encima de 250–270 mg/dL, pregunta por la insulina olvidada o una infección y, si usa insulina, que mida las cetonas. Si no puede medirlas y se encuentra mal (náuseas, mucha sed, respira deprisa), no hay sesión y que lo vea un médico hoy.» | En una sala casi nunca hay tiras de cetonas. La última frase es **consejo propio sin frase** (como S5 de la G6: va en la lista de supuestos); repite lo que ya dice la ficha de la insulina basal (W5 de la G6d) |
| W10 | **[ERROR]** «En la consulta», «Antes» (intervalo) y «La tipo 2» | **Antes:** «Con insulina o sulfonilurea, mide la glucosa antes de empezar; lo recomendado es empezar entre 126 y 180 mg/dL (7–10 mmol/L), y por debajo de 100 mg/dL, hasta 15 g de hidratos antes.» **La tipo 2:** «…Con insulina o sulfonilurea, medir antes y después: el riesgo dura hasta 12 horas.» | **Antes:** «Con insulina o sulfonilurea, mide la glucosa antes de empezar. En la tipo 1 lo recomendado es empezar entre 126 y 180 mg/dL (7–10 mmol/L). Con insulina, por debajo de 100 mg/dL, hasta 15 g de hidratos antes.» **La tipo 2:** «…Con insulina o sulfonilurea, medir antes y después: lo recomendado es empezar entre 100 y 270 mg/dL (5,5–15 mmol/L) y el riesgo dura hasta 12 horas.» | K8. Frase nueva, cotejada (31161377). «Con insulina» para los 15 g: es lo que dice la frase («Insulin users», 21115758) |
| W11 | [ESTILO] «En la consulta», «Durante» | «…Si ha empezado bajo y se ha recuperado, que hoy no entrene solo.» (última frase de «Durante») | Pasa a «Antes», detrás de «…no se empieza hasta pasar de 90 (5,0 mmol/L)»: «…y ese día, que no entrene solo;» | Es una decisión de antes de empezar (la frase de la guía habla de la glucosa de partida) |
| W12 | [ESTILO] Aviso de la ficha | Un solo bloque: siete errores frecuentes y, seguido, «Límites del simulador: …» y «No hay sesión de fuerza…» (unas 170 palabras) | Dos párrafos, con una línea en blanco: los errores frecuentes y «Límites del simulador: …» | Como W19 de la G6d. La ficha ya pinta en dos párrafos un aviso con una línea en blanco. En el móvil es un muro |
| W13 | **[ERROR]** Aviso, error «si al terminar está bien» | «…«Si al terminar está bien, ya no hay riesgo»: la glucosa puede volver a bajar horas después, de noche (caso 48c).» | «…«Si al terminar está bien, ya no hay riesgo»: la glucosa puede volver a bajar horas después, de noche (caso 48: al terminar no hay aviso, y sale la nota).» | En el 48c al terminar hay hipoglucemia con aviso: no «está bien». El caso que enseña el error es el 48 |
| W14 | **[ERROR]** Aviso, límites | «Límites del simulador: la rueda es la intensidad, no la duración; las cetonas y el glucógeno no se mueven en la sesión; «al terminar» son las primeras horas, no la noche; con comida y bolo no distingue la intensidad (la captación ya está al tope); «Antes» con algo encima no es lo mismo que «Horas»; las cetonas del ayuno frenan el músculo como las de la falta de insulina; sin insulina ni sulfonilurea exagera la bajada con varios fármacos y esfuerzos intensos; y entre 0,35 y 0,40 de cetonas una sesión vigorosa puede dar «cetoacidosis» por el lactato. No hay sesión de fuerza ni intervalos, y la defensa no se embota tras una hipoglucemia reciente.» | «Límites del simulador: la rueda es la intensidad, no la duración. Las cetonas de la sangre y el glucógeno no se mueven en la sesión; en las personas con poca insulina las cetonas suben después. «Al terminar» son las primeras horas, no la noche. Con comida y bolo no distingue la intensidad: el músculo ya capta al máximo. «Antes» con una comida o un bolo no da la misma glucosa que «Horas», donde las cetonas y el glucógeno sí se mueven. Las cetonas del ayuno frenan el músculo como las de la falta de insulina. Sin insulina ni sulfonilurea exagera la bajada con varios fármacos a la vez, con esfuerzos intensos y con el entrenamiento: puede salir una glucosa baja que en las personas es rara. Con cetonas muy altas en reposo y la sangre todavía sin acidificar, una sesión vigorosa puede hacer que el mapa diga «Cetoacidosis»: es el lactato del esfuerzo sumado a las cetonas. No hay sesión de fuerza ni intervalos, y una hipoglucemia reciente no embota la defensa, como pasa en las personas.» | «Entre 0,35 y 0,40 de cetonas» no se puede leer en ningún mando ni medidor. «No es lo mismo que «Horas»» no dice en qué. K6 añade el entrenamiento. La última frase se leía como si en las personas tampoco se embotara |
| W15 | [MEJORA] «Qué hace» | «…Con insulina inyectada o sulfonilurea la insulina no baja y la glucosa cae: hipoglucemia durante y también al terminar, porque el músculo sigue captando para rellenar su glucógeno. Con poca insulina al empezar (cetonas altas), el ejercicio no baja la glucosa: la sube y rompe más grasa…» | «…Con insulina inyectada la insulina no baja, y con sulfonilurea se queda alta: la glucosa cae y puede llegar a la hipoglucemia. Al terminar no vuelve a su sitio, porque el músculo sigue captando para rellenar su glucógeno; con más intensidad, hipoglucemia también al terminar. Con poca insulina al empezar (cetonas altas), el ejercicio no baja la glucosa: la sube un poco y rompe más grasa…» | W1. Con la sulfonilurea la insulina sí baja con la sesión (de +0,52 a +0,38; «lowered identically by exercise», 10526729): lo que pasa es que se queda alta (X19). En el caso 53 no hay hipoglucemia: «puede llegar» |

**«En este caso» de la sesión:** los de los casos 45 y 48, en W3 y W6. El del 52 («Sale el aviso de no empezar») y los demás, bien.

### 2.3 Ficha del entrenamiento aeróbico

| # | Dónde | Texto actual | Texto propuesto | Motivo |
| --- | --- | --- | --- | --- |
| W16 | [MEJORA] Aviso, límites (con K6) | «…Límites del simulador: la rueda es «sedentario → entrenado», sin semanas ni minutos a la semana; no baja el lactato del esfuerzo ni cambia la sesión más que por la captación de reposo; y no tiene el entrenamiento de fuerza.» | «…<br><br>Límites del simulador: la rueda va de sedentario a entrenado, sin semanas ni minutos a la semana. No baja el lactato del esfuerzo, y la sesión solo cambia porque el músculo parte captando más. No tiene el entrenamiento de fuerza. Y baja la glucosa de reposo también en quien no tiene diabetes: con dos o tres fármacos de la diabetes a la vez puede dejarla baja, lo que en las personas sin insulina ni sulfonilurea es raro.» | K6. «Ni cambia la sesión más que por la captación de reposo» no se entiende |
| W17 | [MEJORA] «En este caso», caso 58 | «Con la misma insulina basal, la glucosa de reposo queda más baja y la sesión llega antes a la hipoglucemia.» | «Con la misma insulina basal, la glucosa de reposo queda más baja y en la sesión la hipoglucemia es más honda.» | El simulador no tiene tiempo dentro de la sesión: «llega antes» no se ve. Se ve −0,25 frente a −0,18 |
| W18 | [ESTILO] «Qué es» | «…La rueda va de sedentario a entrenado. Solo se ve en estado estable.» | «…La rueda va de sedentario a entrenado. Se ve en estado estable y en la sesión, que parte de él.» | El caso 58 lo usa con «Antes» y «Durante» |
| W19 | [MEJORA] «En la consulta» | «…Quien se pone insulina o sulfonilurea puede necesitar menos: si empieza a tener hipoglucemias al entrenar, que lo sepa su equipo.» | «…Quien se pone insulina o toma sulfonilurea puede necesitar menos dosis al cabo de unas semanas: si empieza a tener hipoglucemias, también de noche o en reposo, que lo sepa su equipo. La dosis no la cambia él solo ni la cambias tú.» | El caso 58 enseña que la glucosa de reposo también baja (−0,09 frente a +0,06), no solo la de la sesión. La última frase es la prudencia que el resto de fichas ya lleva |

### 2.4 Avisos y notas de la sesión

| # | Dónde | Texto actual | Texto propuesto | Motivo |
| --- | --- | --- | --- | --- |
| W20 | [MEJORA] «Glucosa baja: no empezar todavía» | «La glucosa ya está baja antes de empezar. Primero 15 g de glucosa y medir a los 15 minutos. No se empieza hasta que pase de 90 mg/dL (5,0 mmol/L), y hoy no entrena solo.» | «La glucosa ya está baja antes de empezar. Primero 15 g de glucosa y medir a los 15 minutos; si sigue baja, se repite. No se empieza hasta que pase de 90 mg/dL (5,0 mmol/L), y hoy no entrena solo. Si hay síntomas y no se puede medir, se trata igual.» | Falta el «repetir» que sí lleva el aviso de hipoglucemia, y el caso de la sala sin glucómetro (W22 de la G6d, consejo propio ya aceptado como S5) |
| W21 | [MEJORA] «Glucosa alta con cetonas: no empezar» | «Glucosa alta con cetonas: falta insulina. El ejercicio puede subir más la glucosa y las cetonas. Hoy no es día de ejercicio: que lo valore su equipo.» | «Glucosa alta con cetonas: falta insulina. El ejercicio puede subir más la glucosa y las cetonas. Hoy no es día de ejercicio: que lo valore su equipo hoy. Si además tiene náuseas, vómitos, dolor de barriga o respira deprisa, puede ser una cetoacidosis: es una urgencia.» | «Que lo valore su equipo» sin plazo se queda en un consejo (como W11 de la G6d). Los síntomas son los del aviso de cetonas de la G6, con su frase (26078479) |
| W22 | **[ERROR]** «Glucosa muy baja: hoy no hay sesión» (con K9) | «La glucosa está muy baja antes de empezar. Se trata como una hipoglucemia y hoy no hay sesión.» | «La glucosa está muy baja antes de empezar. Si está consciente y traga, glucosa ya, y no se le deja solo. Si está confuso, no puede tragar o pierde el conocimiento: nada por boca, de lado, glucagón si lo lleva y 112. Hoy no hay sesión, aunque se recupere.» | K9: en «Antes» este aviso tapa el de «Hipoglucemia importante», que es el que decía qué hacer. Las frases son las de ese aviso. «Aunque se recupere»: por debajo de 2,9 mmol/L el ejercicio está contraindicado (31161377, ya en los datos) |
| W23 | [MEJORA] «Cetonas altas: no empezar» | «Cetonas altas aunque la glucosa no lo esté (ayuno largo, un iSGLT2, poca insulina sin comer). Con cetonas no se entrena: que lo valore su equipo.» | «Cetonas altas aunque la glucosa no lo esté (días sin comer, un iSGLT2, poca insulina sin comer). En el paciente no se ven: hay que medirlas. Con cetonas no se entrena: que lo valore su equipo hoy.» | Como W40 de la G6d: el simulador las ve y la sala no. Plazo, como en W21 |
| W24 | **[ERROR]** Nota «Empieza por debajo de lo recomendado» (con K8) | «Lleva insulina o sulfonilurea y empieza por debajo de lo recomendado (126–180 mg/dL): unos 15 g de hidratos antes y medir durante.» | **a (déficit ≥ 0,5):** «Lleva insulina y empieza por debajo de lo recomendado en la tipo 1 (126–180 mg/dL): unos 15 g de hidratos antes y medir durante.» **b (los demás):** «Lleva insulina o sulfonilurea y empieza por debajo de 100 mg/dL, lo mínimo recomendado en la tipo 2: unos 15 g de hidratos antes y medir durante.» **c (alternativa de K8, un solo texto):** «Lleva insulina o sulfonilurea y empieza con la glucosa justa. Lo recomendado es empezar entre 126 y 180 mg/dL en la tipo 1 y por encima de 100 en la tipo 2: si está por debajo, unos 15 g de hidratos antes y medir durante.» | K8 |
| W25 | [MEJORA] Nota «La glucosa puede volver a bajar» | «La glucosa puede volver a bajar entre 7 y 11 horas después, a menudo de noche, sobre todo tras un esfuerzo más largo o intenso de lo habitual o por la tarde. El simulador no llega a esas horas. Que mida antes de dormir y, si está por debajo de 126 mg/dL, que tome hidratos.» | «La glucosa puede volver a bajar en las 12 horas siguientes, a menudo de noche; en la tipo 1, sobre todo entre 7 y 11 horas después y tras un esfuerzo más largo o intenso de lo habitual o por la tarde. El simulador no llega a esas horas. Que mida antes de dormir y, si está por debajo de 126 mg/dL, que tome hidratos.» | La nota sale también con sulfonilurea (casos 53 y 53b). «7–11 horas» es de adolescentes con tipo 1 (17118993); para la tipo 2 con insulina o sulfonilurea la frase es «for up to 12 h after exercise» (31161377). Las dos ya están en los datos |
| W26 | [ESTILO] «Hipoglucemia en la sesión» | «…Solo se vuelve a empezar, más suave y acompañado, si pasa de 90 mg/dL y se encuentra bien.» | «…Solo se vuelve a empezar, más suave y acompañado, si pasa de 90 mg/dL (5,0 mmol/L) y se encuentra bien.» | La misma cifra lleva las dos unidades en el aviso de «no empezar» |

**Sin cambios:** «Hipoglucemia importante en la sesión».

### 2.5 Notas bajo el dibujo y textos de la vista

| # | Dónde | Texto actual | Texto propuesto | Motivo |
| --- | --- | --- | --- | --- |
| W27 | [MEJORA] Nota «Antes» | «Antes de empezar: la glucosa de ahora, con la comida, el bolo o los hidratos que ya lleva. Las cetonas y el glucógeno son los de reposo.» | «Antes de empezar: la glucosa de ahora, con la comida, el bolo o los hidratos que ya lleva. Es lo que marcaría el glucómetro al llegar. Las cetonas y el glucógeno son los de reposo.» | Dice para qué sirve este «Antes»: es la medida que el fisioterapeuta pide |
| W28 | [MEJORA] Nota «Durante» (K12) | «Durante la sesión: minutos de esfuerzo sobre el paciente en reposo. Las cetonas, el glucógeno y la HbA1c no se mueven (reloj).» | «Durante la sesión: minutos de esfuerzo sobre el paciente en reposo. El hígado hace más cetonas con la grasa que le llega, pero las de la sangre no suben durante el esfuerzo. El glucógeno y la HbA1c no se mueven (reloj).» | El rótulo del hígado dice «cetonas ↑» (y «↑↑» en la vigorosa) también en el sano, con «Sangre · cetonas =» encima. Fuente ya en los datos (6715541, caso 52) |
| W29 | [ESTILO] Nota «Al terminar» | «Al terminar: las primeras horas. El músculo sigue captando para rellenar su glucógeno; la noche no está en el simulador.» | Sin cambios | Dice lo justo |
| W30 | [MEJORA] «Cómo empezar» (texto de la vista) | No nombra la sesión | Añadir al final: «En la pestaña «Ejercicio», la sesión: antes, durante y al terminar.» | El texto recorre las cuatro escalas y los tratamientos; el ejercicio es la tercera pestaña y no sale |

## 3. Interfaz

| # | Qué | Hoy | Propuesta | Motivo |
| --- | --- | --- | --- | --- |
| D1 | **[ERROR]** Rótulo del músculo «repone glucógeno» | Sale siempre en «Al terminar» con la sesión puesta. Casos 52 («capta glucosa = · repone glucógeno», captación −0,14 frente a −0,15 en reposo), 52b («capta glucosa ↓ · repone glucógeno»), 56 y 60 (captación ≈ 0) | **Principal:** «repone glucógeno» solo si la captación de «Al terminar» supera a la de «Antes» en 0,15 o más (casos 45, 46, 47, 48, 49, 50, 51, 53, 54, 55 y 58: sí; 52, 52b, 56, 59 y 60: no; la sesión suave del sano, +0,105: no). Si no, el tercer renglón de siempre («resiste a la insulina» o nada). Test con los casos. **Alternativa:** dejarlo y decir el límite en la ficha | Con cetonas el músculo no capta más (la 471 modula también la 473): el rótulo dice lo contrario de lo que enseña el medidor |
| D2 | [MEJORA] Rótulo «se contrae» con el músculo que no capta | Casos 52 y 60, durante: «capta glucosa = · se contrae» | **Se aprueba tal cual.** Es la lección del caso 52; los textos lo señalan (W33, W34) | — |
| D3 | [MEJORA] Leyenda del mapa en la sesión | En «Durante», la leyenda del punto dice «Estado estable (la escala elegida)» (captura `movil-g-pestana-ejercicio.png`) | En la sesión: «Antes de empezar», «Durante la sesión» o «Al terminar», en vez de «Estado estable (la escala elegida)» | El punto de la captura está en «Hipoglucemia»: no es el estado estable del paciente |
| D4 | [MEJORA] Dónde salen la nota y el aviso | En el escritorio, la nota de precaución va arriba de «Qué mirar» y el aviso de «no empezar», junto al dibujo (captura del caso 56) | Con K7 ya no coinciden. Comprobar en las capturas nuevas que con «no empezar» no queda ninguna nota en «Qué mirar» | — |
| D5 | Pestaña «Ejercicio» en el móvil | Selector «Antes · Durante · Al terminar», la rueda de la sesión, «Sin ejercicio» y el entrenamiento («meses · en reposo») | **Se aprueba.** Sin cambios | Se lee bien en la captura |
| D6 | [MEJORA] `revision-fichas.md` | El apartado se llama «Ejercicio (fase N7c)» | Que el generador ponga la fase del tema («fase G7c») | Es el rótulo de la natremia; despista al revisar |

## 4. Lo que hay que cambiar, en orden (para la G7e)

1. **Avisos y notas** (`src/motor/avisos.ts`, `src/motor/tipos.ts`, `src/temas/glucemia/index.ts`): K7 (las notas de precaución y tardía no salen con «no empezar» ni con cetoacidosis de reposo); K8 (dos umbrales de la nota de precaución, +0,15 con déficit ≥ 0,5 y +0,06 en los demás, y dos textos); W20–W26 (textos). La lógica de «tapar» de `main.ts` no se toca (K9 se resuelve con W22).
2. **Casos y tests** (`casos-ejercicio.ts`, `tests/glucemia-ejercicio.test.ts`): `notaPrecaucion: false` en 52 y 56 y `notaTardia: false` al terminar en 52 y 59; matriz «no empezar × notas» (nunca a la vez); matriz de K8 (tipo 1 y tipo 2 × glucemia × fármaco), con margen 0,03; X20 (2) en −0,26 como límite, más «con resistencia ≥ −0,22» (K5); el test acotado de K6 (tipo 2 y tipo 2 leve entrenadas, reposo > −0,13 y sin «no empezar»). Ningún peso cambia: la rejilla de convergencia no hace falta repetirla, pero se pasa la batería entera.
3. **Instantáneas:** ninguna se regenera (K14). Comprobar que las siete pasan sin tocar.
4. **Textos:** W1–W19 y W31–W34 en `fichas.ts`, `vista.ts` («Qué mirar») y `casos-ejercicio.ts` (notas); W27, W28 y W30 en `vista.ts`. Las dos frases del apartado 5, a la bibliografía y a `fuentesDeTextos` (`glucemia:sesionAerobica`) y a las `fuentes` de `sesionGlucemia`.
5. **Interfaz:** D1 (`src/app/glucemia/calculo.ts`, con test en `tests/glucemia-vista.test.ts`), D3 (leyenda del mapa en la sesión) y D6 (generador de `revision-fichas`).
6. **Documentos:** `calibracion.md` (sección «G7e»: sin ajustes de pesos; X20 (2) cerrado como límite; la frase del sano con los tres fármacos corregida, K6; K7–K9), `cambios-contenido.md` (límite nuevo de K6, supuesto S-g, consejo sin frase de W9), `revision-fichas.md` y `fuentes.md` regenerados, `NODE_USE_ENV_PROXY=1 npm run cotejar -- glucemia`, capturas de los casos 48, 49, 52 y 56 y de la ficha de la sesión (quitando antes las que sobren: `docs/glucemia/` está en ≈ 23 MB y no debe pasar de 25), `estado.md` y `CLAUDE.md`.

**Sesión y modelo.** Es una sesión corta de avisos, textos y un rótulo, sin calibración: **Opus 5.5 o Sonnet 5.5**. No hace falta otra revisión mía del ejercicio; la siguiente es la de la G8 (uso docente), donde las anclas en mg/dL (S-a, S-b y S-g) se cierran.

## 5. Fuentes

### Frases nuevas (cotejadas el 3 dic 2026 con E-utilities y la normalización de `scripts/cotejo.ts`: 2 de 2 en el texto completo de PubMed Central)

| PMID | Frase literal | Dónde | Para |
| --- | --- | --- | --- |
| 31161377 | «The glucose target for the start of exercise for a person with type 2 diabetes treated with Insulin and/or Sulphonylureas is between 5.5 and 15.0 mmol/L.» | Texto completo | K8, W10, W24 |
| 31161377 | «A glucose level > 15.0 mmol/L is used as a threshold to investigate further.» | Texto completo | Apoyo de W10 (el 270 mg/dL de arriba) |

También cotejada, como apoyo y sin texto que dependa de ella: «Glucose between 4.0 and 5.4 mmol/L may herald impending hypoglycaemia during exercise and warrants one to two serves of fast-acting carbohydrate.» (31161377, texto completo).

### Frases que ya están en los datos y que estos cambios usan

| PMID | Frase | Para |
| --- | --- | --- |
| 7033285 | «insulin and exercise act synergistically to enhance glucose disposal in man» | W5 |
| 6715541 | «Despite the increase in ketogenesis during exercise, a rise in arterial ketone acid levels was not observed in the diabetics until postexercise recovery…» (vuelta a cotejar hoy: resumen) | W14, W28, K12 |
| 2656155 | «…stimulates the capacity of muscle to extract ketones from blood…» | W33 |
| 10526729 | «Plasma insulin concentrations were always increased by glibenclamide, and they were lowered identically by exercise with and without glibenclamide.» | W15 |
| 31161377 | «Hypoglycaemia during exercise, or for up to 12 h after exercise, is the main risk for individuals with type 2 diabetes taking insulin and/or sulfonylurea medication.» · «Exercise is contraindicated if glucose has been < 2.9 mmol/L…» | W25, W22 |
| 21115758 | «Insulin users should likely consume up to 15 g of carbohydrate before exercise for an initial BG level of 100 mg/dl or lower…» | K8, W10 |
| 26078479 | «Patients […] who experience nausea, vomiting, or malaise […] should be promptly evaluated for the presence of urine and/or serum ketones.» | W21 |

### Sin frase (para Edu)

- **W9:** «Si no puede medirlas y se encuentra mal […], no hay sesión y que lo vea un médico hoy.» Consejo propio, de la familia de S5 de la G6. Si no se valida, la frase se quita y W9 queda como está hoy, partido en dos frases.
- **W20:** «Si hay síntomas y no se puede medir, se trata igual.» Ya aceptada en la G6d (W22) para la ficha de la glucosa oral; aquí se repite.
- **S-g (K8):** +0,06 de glucemia ≈ 100 mg/dL. Ancla provisional hasta la G8.

## 6. Decisiones para Edu

| # | Tipo | Qué | Principal | Alternativa |
| --- | --- | --- | --- | --- |
| K1 | — | La G7c aplicó X1–X30 | Aprobada | — |
| K2–K4 | — | 471 en 3,3; 472 en 0,8; 473 en 0,68 | Se quedan | — |
| K5 | — | X20 (2) | −0,26 como límite; «con resistencia ≥ −0,22» | 473 en 0,65 |
| K6 | [MODELO] | El entrenamiento con fármacos sin riesgo deja la glucosa baja fuera de los pacientes | Límite declarado, test acotado, frase en las dos fichas y corregir `calibracion.md` | Otra frase en el aviso sin fármaco |
| K7 | [MODELO] | La nota de los hidratos junto a «no empezar» | Las notas no salen con «no empezar» ni con cetoacidosis | Solo la de precaución |
| K8 | [MODELO] | La nota de precaución en la tipo 2 | Dos umbrales (+0,15 y +0,06) y dos textos; supuesto S-g | Un umbral y un texto con los dos intervalos |
| K9 | [MODELO] | «Glucosa muy baja» tapa lo que hay que hacer | Texto W22 | No tapar el aviso de hipoglucemia importante |
| K10–K13 | — | Caso 56 al borde, celdas «o», cetogénesis del sano, límites | Se quedan; reglas de redacción | — |
| K14 | — | Instantáneas | Ninguna cambia | — |
| W1–W8, W31–W34 | [TEXTO] | Casos 45–60 | Los propuestos | — |
| W9–W15 | [TEXTO] | Ficha de la sesión | Los propuestos; W9 lleva una frase sin fuente | W9 sin esa frase |
| W16–W19 | [TEXTO] | Ficha del entrenamiento | Los propuestos | — |
| W20–W26 | [TEXTO] | Avisos y notas | Los propuestos; W24 a y b | W24 c |
| W27–W30 | [TEXTO] | Notas bajo el dibujo y «Cómo empezar» | Los propuestos | — |
| D1 | — | «repone glucógeno» | Solo si capta más que en reposo | Dejarlo y decirlo en la ficha |
| D2, D5 | — | «se contrae»; pestaña «Ejercicio» | Se aprueban | — |
| D3, D4, D6 | — | Leyenda del mapa, sitio de las notas, rótulo del documento | Los propuestos | — |

**Lo que Edu debe saber**

1. **No cambia ningún peso ni ninguna instantánea.** La calibración de la G7c se aprueba entera.
2. **Cuatro decisiones [MODELO], todas de avisos** (K6–K9). La que más importa en una sala es K7: hoy el caso 56 dice a la vez «15 g de hidratos antes» y «no empezar».
3. **K8 corrige un error mío de la revisión anterior** (X14): el intervalo 126–180 mg/dL es de la tipo 1; para la tipo 2 con insulina o sulfonilurea la guía da 100–270.
4. **Un límite nuevo que conviene conocer** (K6): con el entrenamiento, una persona sin diabetes con metformina y un agonista de GLP-1 queda con la glucosa «baja» en el simulador. En los pacientes de los casos no pasa.
5. **Supuestos para validar:** S-g (+0,06 ≈ 100 mg/dL) y la frase sin fuente de W9. Los de la revisión anterior (S-a a S-f) siguen igual.

## Límites de esta revisión

- **No he recalibrado ni he pasado la rejilla de convergencia**: no propongo cambiar ningún peso. Las variantes de K4 y K6 están medidas sobre copias del modelo en memoria, solo para descartarlas.
- **No he visto la interfaz en un móvil**, solo seis capturas. D3 lo deduzco de una; D1, del código (`calcularDibujo`) con los valores del motor.
- **K7, K8 y K9 no están programados**: he comprobado con el motor qué casos cambian de nota, no el código nuevo.
- **Los «En este caso» de las causas** en los casos 45–60 los he leído sin cotejarlos uno a uno con cada nodo; no he visto ninguno que contradiga al modelo.
- **Las cifras en mg/dL** son las de las fuentes; su sitio en la escala del modelo (S-a, S-b, S-g) es de la fase G8.
