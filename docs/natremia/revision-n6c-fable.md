# Natremia — Revisión de Fable 5.2 de los textos de la N6c (tratamientos)

25 nov 2026 · revisión fisiológica y docente de la sección «Fase N6c» de `docs/natremia/revision-fichas.md` (rama `n6-tratamientos`, commit `91c3d7f`): las 8 fichas de los tratamientos, «Qué mirar» de los casos 15–36, los textos de «Horas» y de la partida, el aviso de corrección rápida y las fuentes nuevas. No se ha tocado código, datos ni tests: este documento es lo único que cambia. **Lo marcado [MODELO], [VISTA] o [CONTENIDO NUEVO] necesita el visto bueno de Edu.**

## Aprobación

**Edu aprobó todas las recomendaciones el 26 nov 2026:** U1–U27 tal cual y Q1–Q7 con la opción recomendada. Q1 sí (40272897, con «en algunos hospitales» y la segunda frase); Q2 sí (34235046, con el aviso reescrito U16); Q3 principal («unos 10 mmol/L en las primeras 24 horas, y 8 si el riesgo es alto», con la fuente nueva 41219109); Q4 principal; Q5 opción (a): no rotular «edema» en el dibujo cuando hay un suero puesto; Q6 solo texto; Q7 sí (las dos frases de 38652561). Aplicadas el 26 nov 2026 en la fase N6d (rama `n6-tratamientos`); ver `docs/plan.md`.

## Resumen

- **Los textos están bien.** Son cortos, cuadran casi todos con las flechas y recogen las cinco notas de H10. Las reglas de la D9 se cumplen. Solo el aviso lleva mmol/L.
- **No hay errores graves de fisiología.** Hay cuatro imprecisiones (el salino 0,9 % no tiene «el mismo sodio» que el plasma; el vaptán no hace que el colector «deje de» reabsorber; la restricción no es el tratamiento de la hiponatremia por tiazida; la explicación de por qué el asa no baja la natremia).
- **Seis textos no cuadran del todo con el modelo** (apartado 2). El más visible: el caso 24 dice «todo vuelve a lo normal» y en «Horas» la célula del cerebro sale «↑».
- **Falta un aviso clínico:** el vaptán «sin encoger la célula» se lee como «el vaptán es seguro». En la clínica corrige de más a menudo. Hay frase, en un artículo que ya está en la bibliografía.
- **Las cuatro dudas** (apartado 1): 40272897 **vale**, con un matiz en el texto; 34235046 **vale y hace falta**; el «algunas, a 8» **vale pero hay una fuente y una redacción mejores**; el caso 16 **se arregla con texto**, sin tocar el modelo.
- **Una observación de la vista** que no es de texto: el dibujo pone «edema» en los sueros (casos 16, 19, 31 y 32).
- **Propongo 27 cambios** (U1–U27) y **7 decisiones** para Edu (apartado 5).

## Cómo lo he comprobado

Script desechable fuera del repositorio, con `simular` y `avisoCorreccionRapida` y el modelo de la rama: los casos 15–36 en «Horas» (crónica y aguda), «Días» y estado estable, cada uno con su partida sin tratar, más 20 variantes. Los números entre paréntesis son valores del modelo (−1 a +1). Las frases nuevas están cotejadas con E-utilities contra el resumen de PubMed (25 nov 2026).

## 1. Las cuatro dudas

### 1.1 PMID 40272897 (desmopresina junto al hipertónico): vale

Según PubMed, es una cohorte retrospectiva de cuatro hospitales (184 ingresos; 44 con desmopresina desde el principio), con Sterns entre los autores. La frase guardada es su conclusión y está literalmente en el resumen. Respalda «se usa» y «se asocia a menos sobrecorrección». No respalda «es lo que se hace siempre»: el propio resumen dice que «its effectiveness and safety remain uncertain».

- **Aprobada.** El texto debe decir «en algunos hospitales» (U13).
- Mejor frase para «desde el principio», cotejada: «has been suggested to prevent inadvertent overcorrection of hyponatremia, but its effectiveness and safety remain uncertain». Añadirla junto a la actual.

### 1.2 PMID 34235046 (nefrogénica que responde en parte): vale y hace falta

Es un caso clínico (ifosfamida), así que solo sostiene un «pueden». La frase está en el resumen. **Hace falta por lo que enseña el modelo:** con la rueda de la nefrogénica a 0,5, la desmopresina a dosis plena lo normaliza todo (natremia de +0,15 a 0,00). El alumno que gire la rueda a medias verá que la desmopresina funciona, justo después de leer «no hace nada». El aviso tiene que decirlo (U16).

### 1.3 «Unos 10 mmol/L … algunas, a 8»: vale, pero se puede decir mejor

- «Unos 10» está bien (35852524).
- «Algunas, a 8» es literal de 41589540, pero ese artículo es una cohorte que lo dice de pasada en la introducción y lo simplifica. Lo exacto no es que unas guías digan 10 y otras 8: es **10 en general y 8 si el riesgo es alto**.
- Frase mejor, de una revisión de 2026, cotejada: «Current guidelines recommend limiting sodium correction to ≤ 10-12 mmol/L per 24 h (≤8 mmol/L in high-risk patients).» (PMID 41219109). La misma revisión dice quién tiene riesgo alto: «with highest risk in patients with severe hyponatremia (≤105 mmol/L), alcoholism, malnutrition, liver disease, or hypokalemia».
- **Propuesta** [CONTENIDO NUEVO]: «a unos 10 mmol/L en las primeras 24 horas, y a 8 si el riesgo es alto» (U24), con 41219109. Encaja con los dos niveles del aviso (R12). 41589540 se queda para el caso 20.
- **Si Edu no quiere otra fuente:** el texto actual vale tal cual.

### 1.4 Caso 16: volumen, agua y sodio «↑↑» con natremia «=»

**No es un error de sentido; es la dosis.** Basta con decirlo.

- El hipertónico llena el extracelular: lleva mucho sodio y ese sodio retiene agua. La dirección es correcta.
- La magnitud sale de dos cosas ya aprobadas: la dosis plena es excesiva a propósito (H2) y el horizonte acaba antes de que el riñón saque el sodio (el mismo límite que el caso 19, H10; sodio urinario «↑↑», 0,88).
- Con la dosis habitual no pasa: caso 17, volumen extracelular «↑» (0,31), sodio «=» (0,08), agua «↑» (0,47; partía de 0,41).
- Natremia «=» con agua y sodio «↑↑» es coherente y hasta útil: es la nota bajo la vista, «concentración no es cantidad».
- Bajar la dosis del caso no lo arregla: con 0,7 el volumen sigue «↑↑» (0,64) y la natremia ya no llega a «=».

**Principal:** una frase en «Qué mirar» (U18) y otra en el aviso de la ficha (U6). **Alternativa** [MODELO]: no la recomiendo.

**Lo que sí conviene mirar** [VISTA]: en el caso 16 el dibujo rotula «edema» en el intersticio (captura `movil-n-c16…`). El rótulo sale cuando el extracelular supera al circulante en más de 0,15 (`src/app/natremia/calculo.ts`). Se pensó para la insuficiencia cardíaca, pero también se cumple en los sueros a dosis plena: casos 16, 19, 31 (persona sana con salino) y 32. Decisión Q5.

## 2. Textos que no cuadran con el modelo

| # | Dónde | Qué dice | Qué enseña el modelo | Cambio |
| --- | --- | --- | --- | --- |
| W1 | Caso 24 | «Todo vuelve a lo normal» | Verdad en estado estable. En «Horas», natremia «=» (0,12), pero sed «↑» (0,37) y célula del cerebro «↑» (0,22): estaba adaptada a la natremia alta | U15 |
| W2 | T5 · aviso | «Algunas formas adquiridas responden en parte» | Con la nefrogénica a 0,5, la desmopresina plena lo normaliza todo | U16 |
| W3 | T3, caso 15 | «Beber menos corrige el SIADH» y, después, «no se normaliza» | Natremia de −0,58 a −0,38: mejora, no corrige | U9, U10 |
| W4 | F6 · caso 30 | «Baja el volumen extracelular» | Baja de 0,59 a 0,50 («↑↑» a «↑»): sigue alto. La natremia mejora algo (−0,29 a −0,18) | U21 |
| W5 | F6 · aviso | «Con la polidipsia al máximo, el asa aún baja algo la natremia» | De −0,29 a −0,49: no es «algo» | U22 |
| W6 | Caso 28 | «No deja diluir la orina» | La orina sigue «↓» (−0,32; sin tiazida, −0,36). No se ve. Lo que se ve es la natremia (−0,09 a −0,33) | U19 |

Lo demás cuadra: casos 16–23, 25–27, 29 y 31–36, flecha a flecha.

## 3. Reglas

| Regla | Resultado |
| --- | --- |
| Sed y ADH; angiotensina II y sed (D9) | **Se cumple.** «Suben la sed y la ADH» (caso 32) no las ordena. Mis propuestas tampoco |
| Sin mmol/L salvo el aviso | **Se cumple** |
| Notas de H9 y H10 | **Las cinco están.** Dosis plena excesiva (T2), caso 20 (después), caso 21 (más baja; con hipertónico), caso 19 (no los volúmenes), «riesgo menor», diuréticos «empiezan ahora» |
| Lenguaje de «Horas» y de la partida | **Bien.** Sin cambios |
| Textos propios y frases cortas | **Se cumple** |

## 4. Cambios de texto

### Fichas

| # | Dónde | Texto actual | Propuesta | Motivo |
| --- | --- | --- | --- | --- |
| U1 | T1 · Qué es | «Suero con el mismo sodio que el plasma, por vena.» | «Suero con casi el mismo sodio que el plasma, por vena.» | 154 frente a 140. La 237 ya lo cuenta (R7) |
| U2 | T1 · Qué hace | «En el SIADH no sirve: el riñón saca el sodio por la orina y se queda con el agua.» | Añadir: «En la clínica puede incluso bajarla más.» | Las dos frases del caso 19 dicen «worsening». El modelo no lo enseña (−0,58 a −0,59): por eso «en la clínica» |
| U3 | T1 · aviso | «Mantenido días, el simulador llevaría el sodio al tope.» | «El simulador no sabe mantenerlo días: es un límite suyo.» | «Tope» es lenguaje interno |
| U4 | T2 · Qué es | «Se usa en la hiponatremia con síntomas.» | «Se usa en la hiponatremia con síntomas graves.» | «severely symptomatic» (35852524) |
| U5 | T2 · Qué hace | «Mete mucho sodio con poca agua: la natremia sube deprisa.» | Añadir: «También llena el volumen extracelular.» | Duda 4: que el alumno lo espere |
| U6 | T2 · aviso | «…la dosis habitual está en el primer tercio de la rueda.» | Añadir: «A dosis plena el agua, el sodio y el volumen extracelular salen «↑↑»: es por la dosis.» | Duda 4 |
| U7 | T2 · aviso | «Las guías limitan cuánto puede subir la natremia en las primeras 24 horas, y algunas son más estrictas que otras.» | «Las guías limitan cuánto puede subir la natremia en las primeras 24 horas, y más si el riesgo es alto: natremia muy baja, potasio bajo, alcoholismo o desnutrición.» | Apartado 1.3. Frases de 41219109 y 42946956 [CONTENIDO NUEVO] |
| U8 | T2 · caso 36 | «La natremia de partida era poco baja: la misma subida encoge algo la célula del cerebro, y el aviso es de precaución.» | «A media dosis la natremia se normaliza y la célula, adaptada, se encoge. Como la natremia de partida era poco baja, el aviso es de precaución.» | «La misma subida» no dice igual a cuál. La dosis del caso es 0,5 |
| U9 | T3 · Qué hace | «Es el tratamiento de base de la hiponatremia leve sin síntomas, como la del SIADH o la de la tiazida. Corrige despacio.» | «Es el tratamiento de base de la hiponatremia leve sin síntomas, como la del SIADH. Sube la natremia despacio y no siempre basta.» | En la de la tiazida lo primero es retirarla, y no hay frase. «No siempre basta»: «Almost half of the syndrome of inappropriate antidiuretic hormone (SIADH) patients do not respond to FR as first-line therapy.» (39009016, ya en la bibliografía; cotejada) |
| U10 | T3 · caso 15, «Qué mirar» 15 y nota del caso 15 | «Beber menos corrige el SIADH, pero despacio» | «Beber menos mejora el SIADH, pero despacio y no del todo» | W3. Hay que copiarlo a `casos-tratamiento.ts` y a la propuesta |
| U11 | T4 · Qué hace | «El colector deja de reabsorber agua aunque haya ADH» | «El colector reabsorbe menos agua aunque haya ADH» | El bloqueo es del 60 % (aviso de la misma ficha) |
| U12 | T4 · caso 22 y «Qué mirar» 22 | «…sin encoger la célula del cerebro.» | Añadir: «En la clínica el vaptán también puede subirla de más: se vigila igual.» | [CONTENIDO NUEVO]. La célula queda en −0,09, a 0,06 del aviso. Frases cotejadas de 38652561 (ya en la bibliografía): «the associated risk of serum sodium overcorrection limits its use» y «Overcorrection rates were significantly higher with tolvaptan compared with urea at 43% and 9%, respectively.» |
| U13 | T5 · Qué hace | «También se usa para frenar una corrección demasiado rápida: junto al salino hipertónico desde el principio, o para volver a bajar la natremia si se ha pasado.» | «En algunos hospitales también se usa para que la natremia no suba de más: junto al salino hipertónico desde el principio o, si ya se ha pasado, para parar la orina diluida y volver a bajarla.» | Apartado 1.1. «Parar la orina diluida» es lo que hace y lo que enseña el caso 21 |
| U14 | T5 · Qué es | «Copia sintética de la ADH que solo activa su receptor V2, el del riñón.» | «Fármaco parecido a la ADH que solo activa su receptor V2, el del riñón.» | No es una copia: por eso solo activa el V2 |
| U15 | T5 · caso 24 y «Qué mirar» 24 | «A dosis plena sustituye del todo a la ADH que falta: todo vuelve a lo normal.» | «A dosis plena sustituye del todo a la ADH que falta: en estado estable todo vuelve a lo normal.» Y en «Qué mirar», al final: «En «Horas» la célula del cerebro se hincha un poco: estaba adaptada a la natremia alta.» | W1. Sin aviso, como se aprobó (R14). Decisión Q4 |
| U16 | T5 · aviso | «La diabetes insípida nefrogénica con la rueda a tope es la forma completa. Algunas formas adquiridas responden en parte a dosis altas de desmopresina.» | «Con la rueda de la diabetes insípida nefrogénica a tope, el riñón no responde nada. Con la rueda a medias la forma es parcial y la desmopresina sí hace efecto: pasa en algunas formas adquiridas.» | W2 y apartado 1.2 |
| U17 | T6 · Qué hace | «Es un diurético osmótico: aumenta el agua que sale por la orina y la natremia sube.» | Añadir: «Es lo contrario de la dieta pobre en solutos (caso 5): con más solutos que eliminar, sale más agua.» | Une la ficha con un caso que el alumno ya ha visto. Es el mismo mecanismo de la 245 |
| U19 | F5 · caso 28 y «Qué mirar» 28 | «el riñón no puede eliminar el agua que entra»; «no deja diluir la orina para eliminar el agua que entra» | «el riñón elimina peor el agua que entra»; «el riñón elimina peor el agua que entra» | W6. No mandar a mirar la orina: casi no cambia |
| U20 | F6 · Qué hace | «Se pierde agua además de sodio: por eso no baja la natremia como la tiazida.» | «Con el sodio se va también mucha agua: por eso no baja la natremia como la tiazida.» | Con la tiazida también se pierde agua. La diferencia es cuánta: el asa no deja concentrar |
| U21 | F6 · caso 30 y «Qué mirar» 30 | «baja el volumen extracelular» | «baja algo el volumen extracelular, que sigue alto» | W4 |
| U22 | F6 · aviso | «con la polidipsia al máximo, el asa aún baja algo la natremia» | «con la polidipsia al máximo, el asa sí baja la natremia» | W5 |
| U23 | F6 · caso 29 | «Sola, bajan el volumen extracelular…» | «Solo, bajan el volumen extracelular…» | Concordancia: el diurético |

### «Qué mirar»

| # | Dónde | Texto actual | Propuesta | Motivo |
| --- | --- | --- | --- | --- |
| U18 | Caso 16 | «…y la célula se encoge: sale el aviso. Compara con el caso 17…» | «…y la célula se encoge: sale el aviso. El agua, el sodio y el volumen extracelular salen «↑↑» porque la dosis plena es excesiva a propósito. Compara con el caso 17…» | Duda 4 |
| U25 | Caso 21 | «La desmopresina frena la orina diluida del caso 20: compara la diuresis.» | Delante: «La desmopresina se usa para frenar una subida demasiado rápida.» | Sin esto no se entiende por qué alguien la daría con vómitos |
| U26 | Caso 36 | «…el aviso es de precaución, porque la natremia de partida no era muy baja.» | Añadir: «Es un caso para ver el aviso: una hiponatremia leve sin síntomas no se trata con salino hipertónico.» | Que no se lea como una indicación. Coherente con U4 |

### Aviso de corrección rápida

| # | Dónde | Texto actual | Propuesta | Motivo |
| --- | --- | --- | --- | --- |
| U24 | Los dos niveles | «Las guías limitan la subida de la natremia a unos 10 mmol/L en las primeras 24 horas; algunas, a 8.» | «Las guías limitan la subida de la natremia a unos 10 mmol/L en las primeras 24 horas, y a 8 si el riesgo es alto.» | Apartado 1.3 [CONTENIDO NUEVO] |
| U27 | Nivel «riesgo» | (termina en la frase de las guías) | Añadir: «Se puede frenar: mira la ficha de la desmopresina.» | Opcional. El aviso dice el problema y no la salida |

**Sin cambios.** T1 (casos 19, 20, 21 y 31), T2 (casos 16, 17, 18 y 32), T4 (aviso y caso 33), T5 (casos 21, 25, 26 y 34), T6 (caso 23), F5 (Qué es, Qué hace, caso 27 y aviso); «Qué mirar» 17, 18, 19, 20, 23, 25, 26, 27, 29, 31–35; la nota del caso 26; «Cómo empezar», las dos notas de «Horas», el interruptor de la partida y su ayuda, y la nota de los sueros fuera de «Horas»; el título y la primera parte de los dos niveles del aviso.

## 5. Decisiones para Edu

Responde con una lista (por ejemplo: «U todos sí, Q1 sí…»).

| # | Decisión | Recomendación |
| --- | --- | --- |
| Q1 | **Fuente 40272897** (desmopresina junto al hipertónico), con «en algunos hospitales» (U13) y una segunda frase | **Sí** |
| Q2 | **Fuente 34235046** (nefrogénica parcial), con el aviso reescrito (U16) | **Sí** |
| Q3 | **Límite de las guías** [CONTENIDO NUEVO]: «unos 10, y 8 si el riesgo es alto», con la fuente nueva 41219109 (U7, U24). Alternativa: dejar «algunas, a 8» | **Principal** |
| Q4 | **Caso 24 en «Horas»:** decir que la célula se hincha un poco (U15), sin aviso. Alternativa: solo añadir «en estado estable» | **Principal** |
| Q5 | **Rótulo «edema» en los sueros** [VISTA] (casos 16, 19, 31 y 32). Opciones: (a) no rotular «edema» si hay un suero puesto; (b) dejarlo y que U6 y U18 lo cubran | **(a)**, si es un cambio pequeño. En una persona sana con salino (caso 31) «edema» confunde |
| Q6 | **Caso 16** [MODELO]: no tocar dosis ni modelo; explicarlo con U5, U6 y U18 | **Sí, solo texto** |
| Q7 | **Vaptán y sobrecorrección** [CONTENIDO NUEVO] (U12), con dos frases nuevas de 38652561 | **Sí** |

**Sesión y modelo.** Aplicar U1–U27 es cambiar textos en `fichas.ts`, `vista.ts`, `casos-tratamiento.ts` (nota del caso 15) y `index.ts` (aviso), añadir 41219109 y las frases nuevas a `bibliografia.ts`, y pasar `npm run cotejar -- natremia`, `npm run fuentes -- natremia` y `npm run revision-fichas -- natremia`: una sesión corta con Sonnet 5.5 (u Opus 5.5 si se hace la opción (a) de Q5, que toca la vista). No hace falta otra revisión mía si los textos se copian tal cual.

## Fuentes

Según PubMed (resúmenes consultados con el conector de PubMed y cotejados con E-utilities el 25 nov 2026).

| PMID | Artículo | Para qué | DOI |
| --- | --- | --- | --- |
| 41219109 | Beck J. Treatment of chronic hyponatremia and controversy about osmotic demyelination syndrome. Best Pract Res Clin Endocrinol Metab. 2026;40(1):102067 | **Nueva.** Límite de 10 y de 8 si el riesgo es alto; quién tiene riesgo alto (U7, U24) | [10.1016/j.beem.2025.102067](https://doi.org/10.1016/j.beem.2025.102067) |
| 40272897 | AlShanableh Z, et al. Plasma Sodium Correction Rates in Patients with Severe Hyponatremia Treated with Hypertonic Saline with and without Proactive Desmopressin. Kidney360. 2025;6(9):1462-1471 | Confirmada (Q1). Cohorte retrospectiva | [10.34067/KID.0000000830](https://doi.org/10.34067/KID.0000000830) |
| 34235046 | Sohail MA, Hassanein M, Rincon-Choles H. Ifosfamide-induced nephrogenic diabetes insipidus responsive to supraphysiologic doses of intravenous desmopressin. Clin Nephrol Case Stud. 2021;9:87-92 | Confirmada (Q2). Caso clínico | [10.5414/CNCS110589](https://doi.org/10.5414/CNCS110589) |
| 41589540 | Reis LAC, et al. Overcorrection of severe hyponatremia, osmotic demyelination syndrome, and mortality: insights from two Brazilian centers. J Bras Nefrol. 2026;48(1):e20250161 | Caso 20. Para el «8», mejor 41219109 | [10.1590/2175-8239-JBN-2025-0161en](https://doi.org/10.1590/2175-8239-JBN-2025-0161en) |
| 38652561 | Scalla PA, et al. Comparative Safety and Effectiveness of Urea and Tolvaptan for the Management of Hyponatremia. J Pharm Pract. 2024;37(6):1252-1257 | Ya en la bibliografía. Dos frases nuevas: sobrecorrección con vaptán (U12) | [10.1177/08971900241247617](https://doi.org/10.1177/08971900241247617) |
| 39009016 | Spasovski G. Hyponatraemia-treatment standard 2024. Nephrol Dial Transplant. 2024;39(10):1583-1592 | Ya en la bibliografía. Frase nueva: la restricción no siempre basta (U9) | [10.1093/ndt/gfae162](https://doi.org/10.1093/ndt/gfae162) |

Los PMID 35852524, 42946956, 23229664 y 20935451 se citan tal como están en `docs/natremia/fuentes.md`; no los he vuelto a abrir.

**Sin fuente comprobada:** que en la hiponatremia por tiazida lo primero es retirarla (por eso U9 quita la mención en vez de corregirla) y que una hiponatremia leve sin síntomas no se trata con hipertónico (U26 lo apoya en «severely symptomatic», 35852524).
