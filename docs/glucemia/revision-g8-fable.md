# Revisión de la fase G8 de la glucemia (uso docente)

**Aprobada por Edu el 3 dic 2026 con las opciones principales** (T1–T28, U1–U15 y las respuestas a P1–P12 y V1–V12). Aplicada en la G8b (`docs/glucemia/cambios-contenido.md`, apartado «G8b»).

3 dic 2026 · sesión de revisión (la que el plan de la G8 asigna a Fable 5.2) · rama `glucemia`, commit `98c2fbd` · revisión fisiológica, docente y de fuentes de `docs/glucemia/propuesta-g8.md` (retos, notas de interacción, interacciones de tratamientos, P1–P12) y de `docs/glucemia/valores-orientativos.md` (puntos, bandas, V1–V12). **Solo este documento:** no se ha tocado código, datos, tests ni los dos borradores. Pendiente de la decisión de Edu; se aplica en la G8b.

Las decisiones van numeradas: **T1–T28** (retos, notas e interacciones) y **U1–U15** (valores orientativos). Cada una lleva opción principal y alternativa. **[MODELO]** marca lo que tocaría el modelo o un aviso que ya existe: ninguna opción principal lo hace; son cinco observaciones o alternativas (T12, T24, T27, U5 y U9).

## Resumen

- **Los dos borradores son sólidos.** Las 52 claves de los 13 retos y las 20 de las reservas coinciden con el motor, con sus márgenes, sus zonas del mapa y sus avisos; ningún tope (tampoco en la partida, el reposo ni el «antes»), ninguna «Combinación hipotética», todas las simulaciones convergen. Los valores de las 5 notas y las 7 interacciones coinciden. La tabla caso a caso de los valores coincide entera, cifra a cifra (son 98 filas, no 99: U14).
- **Fuentes: 37 de 37 en el resumen**, con la normalización de `scripts/cotejo.ts`; la 38.ª (36537529) no tiene resumen y está en el texto completo, como dice el borrador. Autores, revista y año coinciden. Tres frases no respaldan lo que su texto afirma (I1, nota 3 y el lactato normal) y el reto 5 esperaba la suya: las cuatro quedan resueltas con **12 frases cotejadas de 12 artículos** (2 ya en el repositorio).
- **El hallazgo principal del borrador es cierto y hay que afinarlo (P1).** El dibujo da la respuesta: células β, candados y «en ayuno» salen de las ruedas (`calcularDibujo`, líneas 175–176 y 214–248). Pero esconder también la comida rompe dos retos: en el 13 el enunciado dice que ha comido y el intestino diría «entre comidas», y en el 9 la pista «mira el intestino» no vale nada si el intestino sale vacío en todos los retos. Propongo esconder el déficit, la resistencia y el ayuno, y dejar ver la comida (T1).
- **Retos: ninguno es injusto. Un problema de conjunto y cinco retoques.**
  - De conjunto: los retos 9 y 13 tienen **las mismas cuatro claves**, y 9 de 13 tienen el déficit de insulina en la solución (T4, T10, T14).
  - Reto 9: el texto dice «glucosa muy baja» y sale el aviso «importante», pero la clave es «↓» con 0,04 de margen. Con la rápida en 0,5 todo dice lo mismo («↓↓», margen 0,06) y la adrenalina deja de estar en el borde (T10).
  - Reto 13: con comida 0,6 y bolo 0,4 el margen mínimo pasa de 0,03 a 0,07 y entra la captación del músculo como clave, que es lo propio del ejercicio (T14).
  - Reto 8: con las anclas, su bicarbonato es ≈ 19 mEq/L bajo un rótulo de «cetoacidosis», y el criterio que cita el propio aviso es 18 o menos. Con déficit 0,55 y ayuno 0,5 queda en ≈ 18 (T9).
  - Reto 10: el potasio pasa de alto a bajo-normal al tratar y el texto no lo dice; es la lección de la cetoacidosis que más importa en la práctica y tiene frase en el repositorio (T11).
  - Retos 1, 4, 7 y 11: frases que la pantalla o la clínica contradicen («cortisol muy alto» con corticoides por boca; la HbA1c) (T5, T6, T12).
- **Notas e interacciones:** las doce dicen lo que muestra el modelo. Lo que cambia:
  - casi todas necesitan `escalas`: el ayuno no actúa en «Minutos», los corticoides tampoco, y la enfermedad renal solo actúa en estado estable; sin `escalas` saltan con la rueda girada y sin efecto (T16);
  - la I1 afirma «al añadir la insulina se baja o se deja la sulfonilurea» y su frase solo dice que cada fármaco por separado da hipoglucemia (T20); la nota 3 se apoya en un caso clínico con otra historia (T17);
  - la I7 salta con cualquier estrés agudo, también el accidente del reto 5, y habla de «infección grave» (T26).
- **Valores: de acuerdo con casi todo.** Cuatro cambios:
  - falta un punto: S-g (+0,06 ≈ 100 mg/dL). Sin él, la nota «empieza por debajo de 100 mg/dL» sale con «≈ 105 mg/dL» en la analítica (U1);
  - **la cifra de 126 tiene dos sentidos** (corte de la diabetes en ayunas y glucosa media con HbA1c 6,0 %): en estado estable la aclaración solo puede usar el segundo, o la prediabetes del caso 6 (≈ 140 de media) se lee como diabetes (U2);
  - cetonas: un punto más (+0,12 → 0,6 mmol/L) para que toda flecha «=» tenga una cifra normal; hoy el sano con metformina sale con 0,7 (U4);
  - falta en «lo que necesita el motor» la **segunda unidad** (mmol/L, mmol/mol): `ValorOrientativo` solo tiene una (U11).
- **Tres observaciones del modelo, sin cambio en la G8:** el glucagón deja de hacer efecto con solo un 15 % de la rueda del ayuno (T24); el bicarbonato del modelo llega a 18 con las cetonas en ≈ 4,4 mmol/L, y la frase del repositorio dice 3,0–3,8 (U5); la HbA1c sube con una infección de un día en estado estable (O2, visible en el reto 11: T12).

## Cómo lo he comprobado

- Motor: `simular` sobre el modelo completo (`glucemia`), con `npx tsx`, en la escala, la partida y el momento de cada reto, nota e interacción; «Antes» con algo encima, con el estado `sinSesion`, como `antesConEncima` de `main.ts`. Avisos con `avisoHipoglucemia`, `avisoCetonas`, `avisoNoEmpezar`, `notaPrecaucionSesion`, `notaTardiaSesion`, `enTope` (valores, partida, reposo y «sin la sesión») y `combinacionHipotetica`; el mapa con `mapaGlucosaCetonas` y `nombreMapa`. Los scripts quedan fuera del repositorio.
- Barridos: 9 dosis de rápida en el reto 9; 9 parejas comida–bolo en los tres momentos para el 13; unas 40 combinaciones de déficit, ayuno y resistencia para el 8; 7 de insulina y glucosa para el 10; 5 grados de estrés para el 11; el 12 sin el riñón, sin la sulfonilurea y con la tipo 2 entera; las cinco notas en las cuatro escalas; el glucagón con seis grados de ayuno.
- Valores: las 98 expectativas de los 60 casos, traducidas con los puntos del borrador y comparadas con su tabla celda a celda (glucemia en las dos unidades, cetonas, bicarbonato, HbA1c, lactato, péptido C, potasio, creatinina y natremia): ninguna diferencia.
- Frases: las 19 de la propuesta y las 19 de los valores, con E-utilities (`efetch`, `NODE_USE_ENV_PROXY=1`) y `normalizarXml` y `esta` de `scripts/cotejo.ts`. Las nuevas, igual. He leído enteros los resúmenes de los artículos que sostienen una afirmación clínica (I1, I2, nota 3, cetonas, péptido C) para ver si la respaldan.
- El dibujo (P1): leído en `src/app/glucemia/calculo.ts`, `piezas.ts` y `vista.ts`; `main.ts` ya pasa `causasOcultas: enReto()` y la vista de la glucemia no lo lee.
- Lo que no he hecho: no he abierto la aplicación en un navegador ni he pasado `npm test`.

## 1. Retos

### 1.1 Comprobación con el motor

La tabla 2.2 del borrador es exacta. Lo que añade esta revisión son valores que los textos usan o que la pantalla enseña y no son clave:

| Reto | Lo que dice el texto o lo que se ve | Valor del modelo | Veredicto |
| --- | --- | --- | --- |
| 1 | «La HbA1c no se ve en «Días»: tarda semanas», con un enunciado de «unas semanas» | En estado estable, HbA1c 0,55 (≈ 11 %) | Decirlo de otro modo (T6) |
| 2 | «La glucosa sale algo alta» en un análisis | Glucemia 0,28 (≈ 140 mg/dL **de media**), HbA1c 0,27 (≈ 6,4 %; diabetes desde 0,30) | Enunciado (T7) |
| 3 | «La insulina baja algo» | −0,17 («↓» por 0,02) | Vale; que el texto no dependa de la flecha (T8) |
| 4 | «Cortisol muy alto… viene de fuera» | El nodo es «Cortisol (actividad glucocorticoide)»: 0,76 | En la paciente el cortisol sale bajo (T5) |
| 5 | «Con el cortisol todavía normal» | 0,00 en «Minutos»; lactato 0,23 («↑») | Vale |
| 6 | «Péptido C normal» | 0,11 (margen 0,04); con las anclas ≈ 0,7 nmol/L | Vale; vigilado por el test |
| 7 | «La glucosa sube mucho y pasa a la orina» | 0,59 y 0,27; sin la tipo 2, 0,22 | Vale |
| 8 | (no lo dice) péptido C | −0,54 («↓↓», ≈ 0,16 nmol/L) en una «tipo 2» | Explicarlo (T9) |
| 8 | «Cetoacidosis» | Bicarbonato −0,23: ≈ 19 mEq/L con las anclas | T9 |
| 9 | «Glucosa muy baja y la adrenalina que sube» | Glucemia −0,46 («↓»); adrenalina 0,17 («↑» por 0,02) | T10 |
| 9 | (no lo dice) el glucagón | 0,04; en el sano con la misma rápida, 0,22 | Lección que se puede añadir (T10) |
| 10 | (no lo dice) el potasio | 0,26 → −0,16 (≈ 4,9 → 3,8 mmol/L) | Añadirlo (T11) |
| 11 | «Glucosa alta con cetonas» | 0,43 y 0,30; «Durante», 0,46: sube, como dice el aviso | Vale |
| 11 | (se ve) HbA1c | 0,41 (≈ 8,0 %) con una infección de hoy; sin ella, 0,06 (≈ 5,6 %) | Decir el límite (T12) |
| 12 | «Ya empezaba por debajo de lo recomendado» | Reposo −0,09 (≈ 78 mg/dL); sin el riñón, 0,03 y sin hipoglucemia «Durante» (−0,08) | Vale |
| 13 | «Con la mitad del bolo no habría bajado» | 0,04 al terminar | Vale |
| 13 | (se ve en «Antes») | −0,07, con la nota «empieza por debajo de lo recomendado» | Vale: es parte de la lección |

Las «comparaciones que usan los textos» del borrador coinciden todas.

### 1.2 Las preguntas P1–P6

**T1 · P1: qué esconde el dibujo.**
- **Principal: el déficit, la resistencia y el ayuno; la comida se ve.** Con `causasOcultas`:
  - el islote no dice cuántas células β hay: las ocho en un estado neutro (contorno, ni vivas ni perdidas) y el rótulo sin «sin células β» ni «faltan células β». Con insulina inyectada, «insulina: se inyecta», que ya existe;
  - sin candados y sin «resiste» en el hígado, la grasa y el músculo;
  - el intestino sin «en ayuno: no entra nada» ni «ayuno: desde Días» («entre comidas»);
  - la comida, como siempre: bocados, «entra glucosa» y «comida: en Minutos y Horas»;
  - una línea fija en la leyenda mientras el reto está sin corregir: «En un reto el dibujo no enseña las causas».
- Motivos:
  - la comida no es respuesta oculta en ninguno de los 13 retos. En el 13 la dice el enunciado: con la opción A del borrador el intestino diría «entre comidas» y contradiría al enunciado. En el 9 la pista 2 («¿Ha comido? Mira el intestino») solo vale si el intestino enseña la comida cuando la hay;
  - ocho células β sanas dibujadas con el péptido C en «↓↓» son un dibujo falso, no un dibujo callado. En el corazón (Y1 de la IC8c) se quitó el nombre y se dejó la forma; en la natremia, «Bebida ?». Aquí lo equivalente es el estado neutro;
  - lo demás del dibujo sale de valores y se queda: llaves de insulina, caudales, glucógeno, «filtra ↓↓» del riñón (es el nodo `tfg`), «adrenalina · cortisol».
- Límite: en un reto de profesor con la comida como causa oculta, el intestino la enseña. Es aceptable (es un flujo que entra, como un caudal); si Edu no lo quiere, la alternativa.
- Alternativa: A del borrador (las cuatro ruedas a 0 para el dibujo). Entonces el reto 13 necesita que el dibujo enseñe lo que el enunciado dice (`Reto.visibles`) y la pista 2 del reto 9 cambia a «Mira la glucosa que entra».
- Test, como Y1: con `causasOcultas`, ni «células β», ni «resiste», ni «ayuno» en los rótulos ni en el `aria`; con comida, «entra glucosa» sigue.

**T2 · P2: el tipo de diabetes dicho en el enunciado va en la solución.**
- **Principal: A, con la regla a la vista.** Una línea en el panel del reto de este tema: «Si el enunciado dice el tipo de diabetes, márcalo también: tipo 1, déficit de insulina; tipo 2, resistencia y déficit».
- Motivo: sin la línea, quien encuentre los corticoides del reto 7 y no marque lo que ya le han dicho recibe «A medias» sin saber por qué. La regla de la edad funciona porque la rueda se llama «edad»; aquí «tipo 2» no es el nombre de ninguna rueda.
- Un efecto bueno: quien marque solo la resistencia en una «tipo 2» recibe «Falta: déficit de insulina», que es la lección del reto 6.
- Alternativa: B (no nombrar nunca el tipo). Los retos 7, 8, 11 y 12 no se entienden sin él.

**T3 · P3, P4 y P5.** **Principal: A en las tres.**
- P3: retos de tres causas con dos dichas (7, 8 y 12), como el 11 de la IC. La respuesta admite tres.
- P4: el reto 9 se responde con el déficit; el intestino vacío es la pista. Con T1 la pista funciona.
- P5: el reto 11 en «Antes». Comprobado: «Durante» la glucosa sube (0,43 → 0,46) y el aviso sigue; la nota «otro momento» ya existe.
- Alternativas: las B del borrador; no las recomiendo.

**T4 · P6, la lista.**
- **Principal: los 13**, con los cambios de 1.3. El 5 se queda: su frase está encontrada (T8). Las reservas, de reserva.
- Del conjunto:
  - el déficit está en la solución de 9 retos (1, 6–13) y la tipo 1 con insulina es el paciente de cuatro (9, 10, 11 y 13). Es el peso real del tema y cada uno enseña otra cosa; no propongo quitar ninguno;
  - los retos 9 y 13 comparten las cuatro claves (glucemia «↓», insulina «↑↑», péptido C «↓↓», lipólisis «↓»). Con T10 y T14 dejan de compartirlas;
  - la enfermedad renal sola y la comida sola no tienen reto: bien, no son cuadros que haya que reconocer.
- Alternativa: R2 por el 5 (propuesta del borrador si faltaba la frase); ya no hace falta.

**T5 · Reglas de redacción que añado a las del borrador.**
- **Principal:**
  - «muy» solo con flecha doble. Lo incumple el reto 9 («glucosa muy baja» con «↓»);
  - con corticoides de fuera no se dice «cortisol muy alto»: se dice «actividad glucocorticoide muy alta», el nombre del nodo. En la paciente que toma prednisona el cortisol propio sale bajo; un estudiante que lo recuerde verá un error. Retos 4 y 7 y nota 4;
  - cada dato de «Lo que lo delataba» que no salga del modelo está en una ficha o lleva frase en `Reto.fuentes` (regla de la IC8d). En la G8b hay que mirarlo en: la tarde y después de comer (reto 4, 41621661), «se deja el iSGLT2 hasta que se recupere» (8, 33244632), «la insulina no se baja aunque coma poco» (11; es S7, sin frase en un resumen), el riñón y la sulfonilurea (12, 25722307), «que mida antes de dormir» (13, 31161377 ya en el repositorio).
- Sin alternativa.

### 1.3 Cambios reto a reto

**T6 · Reto 1.**
- **Principal:** último punto: «En «Días» el simulador no enseña la HbA1c. En una paciente así, con semanas de síntomas, ya saldría alta.»
- Motivo: el enunciado dice «desde hace unas semanas» y el texto, «tarda semanas»: se contradicen. En estado estable el mismo cuadro da ≈ 11 %.
- Alternativa: «desde hace unos días» en el enunciado. El debut suele ser de semanas; prefiero la principal.

**T7 · Reto 2, enunciado.**
- **Principal:** «…En un análisis de la empresa la glucosa y la HbA1c salen algo altas, sin llegar a diabetes. Su padre tiene diabetes.»
- Motivo: con los valores a la vista la glucemia es ≈ 140 mg/dL, que en un análisis en ayunas sería diabetes. En el simulador es la media del día y la HbA1c es ≈ 6,4 % (U2). La respuesta es la resistencia, no «prediabetes»: decirlo no la regala.
- Que el test fije lo que el texto cuenta: HbA1c del reto 2 por debajo de 0,30 (está a 0,027) y la del 6 por encima.
- Alternativa: el enunciado del borrador y que lo aclare la nota de los valores.

**T8 · Retos 3, 4, 5, 6 y 7.**
- Reto 3: sin cambios. La insulina está en «↓» por 0,02: que el punto 2 diga «la insulina baja» sin «algo» y no dependa de la flecha.
- Reto 4: T5 (el nombre del nodo). Punto 1: «Actividad glucocorticoide muy alta con la adrenalina normal: no es un estrés agudo; el corticoide viene de fuera (por boca, para el asma).»
- Reto 5: **P12 resuelta.** Dos frases cotejadas para `Reto.fuentes`:
  - 19465235 (ya en el repositorio, caso 9): «So-called stress hyperglycaemia is usually defined as hyperglycaemia resolving spontaneously after dissipation of acute illness.»
  - 40252625 (traumatismos, que es el enunciado): «Additionally, HbA1c is a feasible tool to screen for occult DM in trauma patients.»
  - El texto dice lo que respaldan: se repite la glucosa pasado el cuadro, y la HbA1c descubre la diabetes que no se conocía.
- Reto 6: sin cambios. Con los valores, el péptido C ≈ 0,7 nmol/L queda por encima del 0,6 que «sugiere tipo 2»: cuadra.
- Reto 7: T5. Con los valores, ≈ 305 mg/dL: plausible en una tipo 2 con corticoides.

**T9 · Reto 8: que la cetoacidosis lo sea también en la cifra.**
- **Principal:** `causas: { resistenciaInsulina: 1, deficitInsulina: 0.55, ayuno: 0.5 }`, mismas claves, y un punto nuevo.

| Clave | Borrador (0,5 · 0,6) | Con 0,55 · 0,5 |
| --- | --- | --- |
| cetonas ↑ | 0,44 (0,06) · ≈ 4,1 mmol/L | 0,47 (**0,03**) · ≈ 4,4 |
| bicarbonato ↓ | −0,23 (0,08) · **≈ 19 mEq/L** | −0,30 (0,15) · **≈ 18** |
| glucemia ↑ | 0,24 (0,09) · ≈ 135 mg/dL | 0,28 (0,13) · ≈ 140 |
| glucosuria ↑ | 0,38 (0,12) | 0,38 (0,12) |
| glucógeno (pista 2) | −0,83 | −0,77; lejos del tope |

  - «Cetoacidosis con la glucosa poco alta», con su aviso, sin topes. Sin el iSGLT2: glucemia 0,46, cetonas 0,35 y bicarbonato 0,00 (sin acidosis). Sin el ayuno: cetosis con un iSGLT2, sin acidosis. El ayuno y el iSGLT2 hacen falta los dos.
  - Punto nuevo: «Péptido C muy bajo: después de veinte años le queda poca célula β, y sin comer fabrica aún menos insulina. Por eso una tipo 2 puede hacer cetonas.»
- Motivos: el aviso de cetonas cita el criterio de 18 mEq/L o menos (15887449). Con ≈ 19 a la vista, el rótulo y la cifra no cuadran. Y el péptido C en «↓↓» en una «tipo 2» pide explicación: es justo el paciente en el que pasa.
- Coste: el margen de las cetonas baja de 0,06 a 0,03 (por encima del mínimo de J20, 0,015). El bicarbonato se enseña como «≈ 18» mientras esté entre −0,27 y −0,33.
- Alternativa: las ruedas del borrador y que lo explique la aclaración del bicarbonato (U5).

**T10 · Reto 9: rápida en 0,5.**
- **Principal:** `farmacos: { insulinaBasal: 0.7, insulinaRapida: 0.5 }` y claves `glucemia ↓↓, insulina ↑↑, peptidoC ↓↓, lipolisis ↓`.

| | Borrador (0,35) | Con 0,5 |
| --- | --- | --- |
| glucemia | −0,46 «↓» (**0,04**) · ≈ 45 mg/dL | −0,56 «↓↓» (0,06) · ≈ 40 |
| insulina | 0,60 (0,10) | 0,76 (0,26) |
| lipólisis | −0,25 (0,10) | −0,31 (0,16) |
| adrenalina (texto) | 0,17 (0,02) | 0,22 (0,07) |
| aviso | Hipoglucemia importante | Hipoglucemia importante |

  - Sin topes; converge. Con la comida entera y la misma rápida, 0,24: sin hipoglucemia.
  - Un punto que se puede añadir: «El glucagón no sube: en la tipo 1 esa defensa falla.» En el modelo, 0,01; en el sano con la misma rápida, 0,22. Frase ya en el repositorio (12766131).
- Motivo: «glucosa muy baja», «confusa» y «hipoglucemia importante» piden la flecha doble; el borrador la evitó con 0,35 porque 0,4 cae en el corte, pero se puede ir al otro lado.
- Alternativa: 0,35 y el texto «glucosa baja».

**T11 · Reto 10: el potasio.**
- **Principal:** un punto más: «El potasio, que estaba alto, baja: la insulina lo mete en las células. En la cetoacidosis falta potasio en el cuerpo aunque el análisis salga normal: se vigila y se repone.» No entra como clave (−0,16, a 0,01 del corte).
- Frases cotejadas: 2509198 (ya en el repositorio, caso 25): «Failure to recognize the magnitude of total-body potassium depletion and to begin replacement despite an initially normal serum potassium level may lead to fatal cardiac arrhythmia.» · 33706189: «Diabetic ketoacidosis (DKA) treatment guidelines recommend to initiate potassium-replacement when serum potassium (SK) drops within normal range, and to withhold insulin if SK is below normal.»
- El resto, como está. El límite de las cetonas (bajan a la vez que la glucosa) está bien dicho.
- Alternativa: sin el punto.

**T12 · [MODELO] Reto 11: la HbA1c.**
- **Principal:** se queda como está, con un punto más: «La HbA1c sale alta porque el simulador, en estado estable, trata la infección como si durara meses. En un día de enfermedad no cambia.»
- Motivo: la analítica enseña HbA1c «↑» (≈ 8 %) en una chica que «hoy no se encuentra bien» y cuyo control habitual es ≈ 5,6 %. Es la observación O2 del modelo; aquí está a la vista y sugiere mal control de meses, lo contrario de la lección.
- Alternativa [MODELO, no en la G8]: que el estrés agudo no llegue a la HbA1c en estado estable. Cambiaría casos e instantáneas.

**T13 · Reto 12.** Sin cambios, salvo T5. Es el mejor reto de fisioterapia de la lista: el paciente es habitual, los dos avisos salen solos y sin el riñón no hay hipoglucemia. Al corregir salta la I2, que lo explica.

**T14 · Reto 13: otra comida, otro bolo y una clave propia.**
- **Principal:** `causas: { deficitInsulina: 1, comida: 0.6 }, farmacos: { insulinaBasal: 0.7, insulinaRapida: 0.4 }` y claves `glucemia ↓, insulina ↑↑, peptidoC ↓↓, captacionMuscular ↑↑`.

| «Al terminar» | Borrador (0,5 · 0,3) | Con 0,6 · 0,4 |
| --- | --- | --- |
| glucemia ↓ | −0,20 (0,05) | −0,23 (0,07) |
| insulina ↑↑ | 0,53 (**0,03**) | 0,66 (0,16) |
| captación del músculo | 0,52 (0,02) | 0,57 «↑↑» (0,07) |
| lipólisis ↓ | −0,29 (0,14) | −0,36 (0,14) |
| «Antes» | −0,07 | −0,11 (a 0,045 de «no empezar») |
| «Durante» | −0,22 | −0,24 |
| Con la mitad del bolo, al terminar | 0,04 | 0,04 |

  - Los mismos avisos: hipoglucemia en la sesión y la nota de la tardía; en «Antes», la nota de precaución.
- Motivos: deja de repetir las claves del reto 9; la captación del músculo es lo que el ejercicio añade; el margen mínimo sube de 0,03 a 0,07.
- Coste: ya no es el caso 50a (su test no lo vigila; lo vigila el del reto). El margen del «antes» frente a «no empezar» es 0,045 (por encima del 0,03 de J20).
- Alternativa: el del borrador (el caso 50a), con sus claves.

**T15 · Test de los retos (4.5 del borrador).** De acuerdo, con cinco ajustes:
- los retos 8, 9 y 13 con las ruedas de T9, T10 y T14, si se aprueban;
- lo que cuentan, con número: el 8 sin el iSGLT2 y sin el ayuno no es cetoacidosis; el 9 con la comida entera no es hipoglucemia y su glucagón queda en «=»; el 12 sin el riñón no tiene hipoglucemia «Durante»; el 11 «Durante» no baja la glucosa;
- los márgenes de J20: 0,015 en las claves y 0,03 en lo que decide un aviso;
- el reto 2 y el 6 a cada lado de 0,30 de HbA1c (T7);
- la regla de T5: ningún «muy» sin flecha doble en la clave que nombra.

## 2. Notas de interacción (P7)

He simulado las cinco parejas, cada causa sola y las cuatro escalas: los valores de la tabla 3.2 coinciden. Los cinco textos caben en 260 caracteres.

| Nota | Veredicto | Observación |
| --- | --- | --- |
| 1 | Bien | La frase lo dice entero |
| 2 | **Retoque y escalas** | T16, T18 |
| 3 | **Otra frase y escalas** | T16, T17 |
| 4 | **Retoque y escalas** | T5, T16 |
| 5 | **Escalas** | T16 |

**T16 · Las notas y las interacciones dicen en qué escalas saltan.**
- **Principal:** `escalas` en todas las que tienen una rueda que no actúa siempre:

| Rueda | Dónde actúa (comprobado) | Notas e interacciones |
| --- | --- | --- |
| Ayuno | Desde «Días»; en «Minutos», nada | Nota 3, I5 (ya en «Horas»), I6: sin «Minutos» |
| Corticoides | Desde «Días»; en «Minutos» el nodo vale 0,00 | Nota 4: sin «Minutos» |
| Enfermedad renal | Solo en estado estable (y en «Horas» con la partida crónica); en «Días», creatinina 0,00 | Nota 5, I2, I3: estado estable y «Horas» |
| Estrés agudo | Cetonas desde «Días»; en «Minutos», 0,00 | Nota 2: sin «Minutos» |

- Motivo: sin `escalas`, la nota 5 sale en «Días» con el péptido C igual que sin riñón, y la nota 2 en «Minutos» sin una sola cetona. Es Z1 de la IC8c.
- Corrección al borrador (3.2): «corticoides y riñón son de estado estable» no es exacto. Los corticoides actúan desde «Días» (el reto 7 está en «Días»); el riñón, solo en estado estable.
- En «Horas» con la partida aguda el riñón no actúa y `escalas` no distingue la partida: se acepta.
- Alternativa: sin `escalas` y una frase en cada texto («se ve desde Días»). Gasta caracteres.

**T17 · Nota 3: la frase.**
- **Principal:** fuera 42669023 y dentro dos revisiones, cotejadas:
  - 33995841: «The pathophysiology of euglycemic DKA involves a relative or absolute carbohydrate deficit, milder degree of insulin deficiency or resistance and increased glucagon/insulin ratio.»
  - 27097605: «The possible etiology of euglycemic DKA includes the recent use of insulin, decreased caloric intake, heavy alcohol consumption, chronic liver disease and glycogen storage disorders.»
- Motivo: 42669023 es un caso clínico de un fármaco comprado por internet con una gastroenteritis, y su frase habla de omitir la insulina. La primera frase nueva dice justo lo que dice la nota: poca insulina, pocos hidratos, glucosa poco alta.
- El texto de la nota, como está.
- Alternativa: la del borrador.

**T18 · Nota 2, texto.**
- **Principal:** «El estrés agudo (una infección, sobre todo) sube la adrenalina y el cortisol, que piden más insulina. Con poca reserva, la grasa se suelta y suben las cetonas: la infección es el desencadenante más frecuente de la cetoacidosis.» (233 caracteres)
- Motivo: la rueda es «estrés agudo» y la nota salta también con el accidente del reto 5.
- Alternativa: el del borrador.

**T19 · P7.** **Principal: las cinco**, con T16–T18 y T5 en la 4 («el corticoide aumenta la resistencia…»). Alternativa: sin la 5, que no es de mecanismos sino de lectura del análisis; no lo recomiendo: es la que explica el reto 12.

Parejas fuera (3.4): de acuerdo con las cinco. La resistencia con la comida es un límite real del modelo (≈ 300 mg/dL en «Minutos»; con la tipo 2, ≈ 370): ver U9.

## 3. Interacciones de los tratamientos (P8, P9 y P11)

Valores comprobados: coinciden todos.

**T20 · I1, sulfonilurea con insulina: frases que hablen de la pareja.**
- **Principal:** texto «Las dos bajan la glucosa sin mirar cuánta hay: juntas dan más hipoglucemias, también de las que acaban en urgencias. Al juntarlas se revisan las dosis.» y dos frases nuevas, cotejadas:
  - 29939502: «Use of combination therapy with insulin and sulfonylurea was highly associated with severe hypoglycemia (aOR, 15.09; 95% CI, 13.60-16.74).»
  - 28156156: «Risk of hypoglycemia was highest with concomitant sulfonylurea and prandial or sliding-scale insulin.»
- Motivo: la frase del borrador (40813122) dice que cada clase por separado «probablemente» aumenta la hipoglucemia grave. No habla de juntarlas ni de bajar o dejar la sulfonilurea al añadir la insulina, que es lo que el texto afirma. Puede quedarse como tercera.
- Para el test: la tipo 2 leve con las dos da −0,151, a 0,001 del aviso. Que compare («al menos 0,1 más baja que con cada una») y no fije el aviso.
- Alternativa: el texto del borrador si se encuentra en la G8b una frase que diga «se baja o se retira».

**T21 · I2, sulfonilurea y riñón.** **Principal:** entra como está, con `escalas` (T16). Las dos frases respaldan el texto. La primera es de una revisión suiza que contraindica glibenclamida y glimepirida por debajo de 60 mL/min; «algunas no se usan con la filtración baja» lo dice sin comprometerse con el corte. Bien. Alternativa: ninguna.

**T22 · P8, I3, metformina y riñón.** **Principal: A (precaución)**, con `escalas`. De acuerdo con el motivo. Una frase del repositorio dice otro corte (25722307: se suspende por debajo de 45); la nota usa el de 30 con su frase. Vale. Alternativa: B; no.

**T23 · I4, GLP-1 con sulfonilurea o insulina.** **Principal:** como está. La frase es la mejor de las siete. Se puede añadir 38835925, cotejada: «Glucagon-like peptide-1 (GLP-1) agonist monotherapy has a low incidence of hypoglycemia, but when combined with insulin or sulfonylureas, patients have higher rates of hypoglycemia.» En el modelo el GLP-1 con ellas baja la glucosa ≈ 0,10 y no llega a la hipoglucemia: el texto no promete más.

**T24 · [MODELO] I5, glucagón sin reserva.**
- **Principal:** entra como está, en «Horas».
- Observación para Edu, sin cambio en la G8: en el modelo el glucagón deja de servir muy pronto. Con la tipo 1, basal 0,7 y rápida 0,25:

| Ayuno | Glucemia sin glucagón | Con glucagón | Sube |
| --- | --- | --- | --- |
| 0 | −0,35 | −0,11 | 0,25 |
| 0,05 | −0,36 | −0,18 | 0,18 |
| 0,10 | −0,37 | −0,29 | 0,08 |
| 0,15 | −0,38 | −0,37 | 0,00 |
| 0,30 | −0,40 | −0,45 | −0,05 |

  Con el 15 % de la rueda el glucógeno de partida es casi normal (−0,07) y aun así el glucagón no sube nada: lo vacía antes de que acabe el horizonte de «Horas», y al final no queda de dónde sacar. La interacción salta justo desde 0,15, así que el texto y el modelo dicen lo mismo, pero el modelo exagera: los estudios son de una semana con pocos hidratos, no de un ayuno ligero.
- Para el test: la I5 con el caso 22a frente al 23, como dice el borrador, sin grados intermedios.
- Alternativa [MODELO, no en la G8]: revisar la 458 y el vaciado del glucógeno en «Horas».

**T25 · I6, iSGLT2 sin comer.** **Principal:** como está, sin «Minutos» (T16). Cuando hay cetosis sale además el aviso «Cetosis con un iSGLT2», que mira el valor: los dos textos se complementan (uno avisa antes, el otro cuando ya pasa). Las dos frases lo respaldan entero.

**T26 · I7, metformina y estrés agudo.**
- **Principal:** texto «El estrés agudo sube el lactato y la metformina lo sube algo más. Si es una infección grave (sepsis), la metformina se deja hasta que pase.»
- Motivo: la interacción salta con cualquier estrés desde 0,15, también un accidente o una infección leve. La frase habla de sepsis; el texto tiene que poner la condición.
- Modelo: lactato 0,22 → 0,32 (≈ 2,4 → 3,0 mmol/L); con el riñón, 0,51 y bicarbonato −0,21. Coincide.
- Alternativa: fuera, y que lo cuente el caso 28.

**T27 · [MODELO] P9 y P11.**
- **P9, principal: las siete**, con T16 y T20–T26.
- **P11, principal: A**, no en la G8. A los tres límites del borrador añado dos:
  - el glucagón con poco ayuno (T24);
  - la tipo 1 con su basal entera y un iSGLT2 sale con la glucosa normal y sin cetonas (−0,10 y 0,04), sin ningún aviso; el riesgo solo aparece al bajar la basal (0,5: cetosis; 0,4: cetoacidosis). Una interacción «iSGLT2 con poca insulina propia» no se puede escribir: saltaría en toda tipo 2 (déficit 0,3 ≥ 0,15). Queda para la ficha del iSGLT2, que ya lo dice con el caso 37.
- Lo que el borrador deja fuera (cetoacidosis con iSGLT2, glucosa sin insulina): de acuerdo.

**T28 · Avisos durante el reto.** De acuerdo: nada hasta corregir, tampoco las notas ni las interacciones. El nombre de la zona del mapa sí se ve.

## 4. Valores orientativos

### 4.1 Puntos y aclaraciones

**U1 · V1 y P10, puntos de la glucemia: falta S-g.**
- **Principal: A (`puntos`, las anclas de C15 tal cual) con un punto más: +0,06 → 100 mg/dL.**
- Motivo: la nota de la sesión dice «empieza por debajo de 100 mg/dL» cuando la glucemia es menor de 0,06 (S-g, `PRECAUCION_TIPO2`). Con los puntos del borrador, 0,06 son 104: un paciente en 0,055 leería «≈ 105 mg/dL» en la analítica y «por debajo de 100» en la nota.
- Lo que cambia: todas las cifras entre 0 y 0,15. La tipo 1 con su basal (0,056) pasa de ≈ 105 a ≈ 100 mg/dL; el reto 9, «≈ 100 → 40».
- El tramo plano de +0,15 a +0,3 (126 → 140) se queda. Tiene una lectura buena: son las HbA1c de 6,0 a 6,5 %.
- Alternativa: B o C del borrador; ninguna respeta lo aprobado.

**U2 · V12, qué es la glucemia en estado estable.**
- **Principal: A (la glucosa media), con tres cuidados en la aclaración.**
  - En estado estable no se cita «126 en ayunas» como corte: ahí 126 es una media, y corresponde a una HbA1c de 6,0 %. La diabetes se dice con la HbA1c: 6,5 % o más, que es una media de ≈ 140. Texto: «en estado estable, la glucosa habitual del paciente, la que resume la HbA1c; diabetes es una HbA1c de 6,5 % o más (media de unos 140 mg/dL)».
  - Los cortes en ayunas y a las dos horas van en la aclaración de «Minutos», «Horas» y la sesión, donde la cifra es la del momento.
  - El sano: 90 mg/dL es una glucosa en ayunas. La media real de un sano con sensor es mayor. Frase cotejada (31127824): «Mean average glucose was 98 to 99 mg/dL (5.4 to 5.5 mmol/L) for all age groups except those over 60 years, in whom mean average glucose was 104 mg/dL (5.8 mmol/L).» No propongo mover el ancla (C15 está aprobada y S-g la usa); sí decir «≈ 90–100» en el rango normal de estado estable.
- Motivo: la tabla del borrador pone «≥ 126 en ayunas, diabetes (corte de «↑»)» y a la vez llama prediabetes al caso 6 con 140. Las dos cosas solo caben si la cifra es la media.
- Alternativa: B (en ayunas). Entonces el caso 6 y el reto 2 serían diabetes por la glucosa y prediabetes por la HbA1c.

**U3 · V2 y V3, HbA1c.** **Principal: A en las dos.** La fórmula comprobada: 126 → 6,0 %; 140 → 6,5 %; 180 → 7,9 %; 250 → 10,3 %. Un detalle: «=» llega hasta 6,0 % y la referencia es < 5,7; entre 0,09 y 0,15 la flecha dice «=» con una cifra de prediabetes. Solo pasa en pacientes tratados; basta la referencia en la celda. Alternativa: B; no.

**U4 · V4, cetonas: un punto para que «=» sea una cifra normal.**
- **Principal: los puntos del borrador y uno más: +0,12 → 0,6 mmol/L.** Quedan 0 → 0,1 · 0,12 → 0,6 · 0,15 → 1,5 · 0,35 → 3,0 · 0,6 → 6,0 · 1 → 10.

| Situación | Modelo | Borrador | Con el punto |
| --- | --- | --- | --- |
| Tipo 1 con su basal (16, 48, 50, 58) | 0,04 | 0,5 | 0,3 |
| Sano con iSGLT2 o con metformina (39, 40) | 0,07 | **0,7** | 0,4 |
| Suplemento de rápida (44c) | 0,09 | 1,0 | 0,5 |
| Cetoacidosis tratada solo con insulina (24), corrección (49) | 0,11 | 1,1 | 0,6 |
| Desde 0,15 | — | igual | igual |

- Motivo: la referencia es < 0,6 y la flecha «=» llega a 0,15. Con una recta de 0,1 a 1,5, un sano con metformina sale con 0,7 mmol/L y «=». El punto está en 0,12 porque ahí empieza la franja del mapa («cerca de la cetosis», `LIMITE_MAPA`): la cetosis leve de 0,6 a 1,5 cae en la franja.
- Frase para la referencia, cotejada (40786996; es un caso clínico, pero da el rango del laboratorio): «a β-hydroxybutyrate level of 1.0 mmol/L (reference: <0.6 mmol/L), and a hemoglobin A1C level of 8% (64 mmol/mol) (reference: <5.7% [<39 mmol/mol])». Sirve también para la referencia de la HbA1c en las dos unidades.
- Alternativa: A del borrador con su aclaración.

**U5 · [MODELO] V5, bicarbonato.**
- **Principal: A** (−0,15 ≈ 21 y −0,3 ≈ 18) y la aclaración: «el mapa dice «cetoacidosis» desde que el bicarbonato empieza a bajar; el criterio clínico es 18 mEq/L o menos».
- Comprobado: las diez situaciones con cetoacidosis de los 60 casos tienen 17,3 mEq/L o menos. Por encima de 18 solo quedan el reto 8 (T9 lo arregla) y lo que el usuario monte a mano cerca del umbral.
- Observación para Edu, sin cambio: en el modelo el bicarbonato llega a 18 (−0,3) con las cetonas en 0,47, que son ≈ 4,4 mmol/L. La frase del repositorio (18184896) pone el 18 en 3,0–3,8. Y en 3,0 (0,35) el bicarbonato del modelo aún es 24. Es un desajuste de 3 a 4 mEq/L en una banda estrecha, la del umbral de la 442.
- Alternativa [MODELO, no en la G8]: que el bicarbonato empiece a bajar antes de 0,35.

**U6 · V6, lactato.** **Principal: A con otra frase** (la B del borrador, hecha). Cotejada (34224051): «Three subgroups were defined based on the initial lactate levels: (i) normal group (< 2 mmol/L), (ii) mild group (2-4 mmol/L), and (iii) severe group (> 4 mmol/L).» Sustituye a la de 23649098, que define un tipo de shock. La aclaración dice que el simulador no llega a la acidosis láctica (máximo ≈ 4,3 en el esfuerzo vigoroso y 4,0 en el caso 28b). Alternativa: la del borrador.

**U7 · V7, péptido C.** **Principal: A.** Comprobado: tipo 1, ≈ 0,03; insulina residual, 0,23; tipo 2, 0,73; sulfonilurea con riñón, ≈ 2,0. Los dos cortes de las guías caen en −0,5 y 0. El resumen de 40781799 dice además que los cortes dependen del método: que la aclaración lo diga en cuatro palabras («depende del laboratorio»).

**U8 · V8, glucosuria.** **Principal: A**, banda de la tira. He probado otros cortes para que el iSGLT2 salga «muy positiva»: no hay ninguno limpio (entre 0,20 y 0,32 hay once situaciones). Que la aclaración enseñe lo que importa: «con un iSGLT2 la tira sale muy positiva siempre: es el efecto del fármaco, no mal control».

**U9 · [MODELO] V9, el pico tras la comida.** **Principal: A**, dicho en la aclaración de «Minutos» y «Horas». Comprobado: resistencia sola tras comer, ≈ 300 mg/dL; tipo 2, ≈ 370; comer sin el bolo, ≈ 380. Bajar el punto de +0,75 no lo arregla: son valores entre 0,6 y 0,7 y hay que mantener el debut por encima de 250. Alternativa [MODELO, no en la G8]: el primer límite del apartado 3.5 del borrador.

**U10 · V10 y V11.** **Principal: A en las dos.**
- V10: comprobado en la tabla (debut: potasio ≈ 4,9 y natremia ≈ 138; enfermedad renal: creatinina ≈ 1,4).
- V11: sin cifras en los enunciados, y tampoco después: al corregir, la analítica ya las enseña. «HbA1c ≈ 7,1 %» en el enunciado del reto 6 quita la pregunta (U10 de la IC8). Con T7, el reto 2 dice «sin llegar a diabetes» sin dar la cifra.

**U11 · La segunda unidad.**
- **Principal:** la celda de la analítica enseña mg/dL y %, y la ficha, las dos (mmol/L = mg/dL ÷ 18; mmol/mol = (% − 2,15) × 10,929). Hace falta un campo nuevo, que el borrador no lista: `ValorOrientativo.segunda` (unidad y conversión).
- Motivo: `unidad` es una sola cadena. «≈ 140 mg/dL (7,8 mmol/L)» no cabe en la celda del móvil junto a la flecha.
- Alternativa: las dos en la celda, si las capturas de la G8b dicen que caben.

**U12 · «Horas» y la sesión.** De acuerdo con `conPartida` en la glucemia, las cetonas, el bicarbonato y el potasio. Diuresis, solo la palabra, como en los otros temas. HbA1c con «—» fuera del estado estable y en la sesión, como ya hace.

### 4.2 Fuentes de los valores

Las 18 frases con resumen están en PubMed y dicen lo que se les atribuye.

**U13 · Calidad de cinco fuentes.**
- 28613650 (StatPearls) y 33651569 (Diabetes in America): capítulos de libro con resumen en PubMed. **Principal:** valen; son los únicos que dan los cortes con cifra en el resumen.
- 42383405 (niveles de hipoglucemia): un metanálisis de otra cosa que cita la clasificación. Ya está en el repositorio. Vale, dicho así («los cita»).
- 28685968 (cetosis desde 0,6): define la cetosis en pacientes con más de 250 mg/dL. De apoyo; para la referencia, 40786996 (U4).
- 30027696 (rango del péptido C): es la validación de un analizador. Vale como «rango de un laboratorio»; la aclaración ya dirá que depende del método (U7).
- 23649098 (lactato): sale, por 34224051 (U6).

**U14 · La tabla caso a caso como test.** De acuerdo. Tres precisiones:
- son 98 filas (las 98 expectativas de los 60 casos); el borrador dice 99;
- con U1 y U4 cambian las columnas de la glucemia (entre 0 y 0,15) y las cetonas (por debajo de 0,15): hay que regenerarla;
- cortes que el test debe fijar: 0,06 ↔ 100 mg/dL, 0,15 ↔ 126, 0,30 ↔ 140 y HbA1c 6,5 %, −0,15 ↔ 70, −0,3 ↔ 54; cetonas 0,12 ↔ 0,6, 0,15 ↔ 1,5 y 0,35 ↔ 3,0; bicarbonato −0,3 ↔ 18; péptido C −0,5 ↔ 0,2 y 0 ↔ 0,6; y que ningún caso con cetoacidosis pase de 18 mEq/L.

**U15 · Nota fija de los valores.** Como en los otros temas («Cifras orientativas: sirven para situar el cuadro, no para decidir sobre un paciente»), con la frase propia que propone el borrador, afinada con U2: «En estado estable, la glucemia es la habitual del paciente; en «Minutos», «Horas» y la sesión, la del momento».

## 5. Los hallazgos del borrador (4.3) y dos más

- **El dibujo da la respuesta: confirmado.** `calcularDibujo` toma `deficit`, `resist`, `comida` y `ayuno` de las entradas; de ahí salen `betaVivas`, los candados (`resistencia`), `bocados`, `comidaFantasma`, `ayunoActivo` y los rótulos «sin células β», «faltan células β», «resiste», «en ayuno: no entra nada» y «ayuno: desde Días». `vista.ts` llama a `calcularDibujo` sin `ctx.causasOcultas`. Arreglo: T1.
- **La resistencia tras una comida se pasa: confirmado** (0,62 en «Minutos»; con la tipo 2, 0,70). La nota se queda fuera con razón.
- **Nuevo: las escalas.** Tres ruedas no actúan en todas las escalas y ni las notas ni las interacciones lo saben (T16).
- **Nuevo: la segunda unidad** no está en `ValorOrientativo` (U11).

## 6. Fuentes nuevas

Cotejadas el 3 dic 2026 con E-utilities y la normalización de `scripts/cotejo.ts`: la frase está literalmente en el resumen.

| PMID | Artículo | Frase literal | Para qué |
| --- | --- | --- | --- |
| 19465235 (ya en la bibliografía) | Dungan KM, et al. Stress hyperglycaemia. Lancet. 2009 | «So-called stress hyperglycaemia is usually defined as hyperglycaemia resolving spontaneously after dissipation of acute illness.» | T8, reto 5 |
| [40252625](https://pubmed.ncbi.nlm.nih.gov/40252625/) | Parmer HW, et al. Stress Hyperglycemia Is Associated With Similar Mortality and Complication Rates Compared to Trauma Patients With Diabetes. J Surg Res. 2025 | «Additionally, HbA1c is a feasible tool to screen for occult DM in trauma patients.» | T8, reto 5 |
| 2509198 (ya en la bibliografía) | Israel RS. Diabetic ketoacidosis. Emerg Med Clin North Am. 1989 | La de T11 | T11, reto 10 |
| [33706189](https://pubmed.ncbi.nlm.nih.gov/33706189/) | Usman A, et al. Re-visiting pH-adjusted potassium to avoid hypokalemic crisis during management of diabetic ketoacidosis. Diabetes Metab Syndr. 2021 | La de T11 | T11, reto 10 |
| [33995841](https://pubmed.ncbi.nlm.nih.gov/33995841/) | Nasa P, et al. Euglycemic diabetic ketoacidosis: A missed diagnosis. World J Diabetes. 2021 | La primera de T17 | T17, nota 3 |
| [27097605](https://pubmed.ncbi.nlm.nih.gov/27097605/) | Modi A, et al. Euglycemic Diabetic Ketoacidosis: A Review. Curr Diabetes Rev. 2017 | La segunda de T17 | T17, nota 3 |
| [29939502](https://pubmed.ncbi.nlm.nih.gov/29939502/) | Park SY, et al. Prevalence and predictors of hypoglycemia in South Korea. Am J Manag Care. 2018 | La primera de T20 | T20, I1 |
| [28156156](https://pubmed.ncbi.nlm.nih.gov/28156156/) | Patell R, et al. Hyperglycemia and hypoglycemia in patients with diabetes in skilled nursing facilities. Endocr Pract. 2017 | La segunda de T20 | T20, I1 |
| [38835925](https://pubmed.ncbi.nlm.nih.gov/38835925/) | Herron, et al. Reducing or Discontinuing Insulin or Sulfonylurea When Initiating a Glucagon-like Peptide-1 Agonist. Fed Pract. 2024 | La de T23 | T23, I4 (opcional) |
| [40786996](https://pubmed.ncbi.nlm.nih.gov/40786996/) | Velásquez-Hernandez, et al. Maturity-Onset Diabetes of the Young Associated With a Pathogenic ABCC8 Variant. AACE Endocrinol Diabetes. 2025 | La de U4 | U4, referencia de las cetonas y de la HbA1c |
| [34224051](https://pubmed.ncbi.nlm.nih.gov/34224051/) | Mamandipoor B, et al. Prediction of blood lactate values in critically ill patients. J Clin Monit Comput. 2022 | La de U6 | U6, lactato |
| [31127824](https://pubmed.ncbi.nlm.nih.gov/31127824/) | Shah VN, et al. Continuous Glucose Monitoring Profiles in Healthy Nondiabetic Participants. J Clin Endocrinol Metab. 2019 | La de U2 | U2, glucosa media del sano |

Solo he copiado título, revista y año (y el primer autor que da PubMed). La cita completa se toma de PubMed al añadirlas a la bibliografía, y manda `npm run cotejar -- glucemia`.

Los 9 artículos nuevos de la propuesta y los 10 de los valores existen y son los que se citan. De ellos salen dos si se aprueban T17 y U6: 42669023 y 23649098.

## 7. Lo que decide Edu

| # | Decisión | Principal |
| --- | --- | --- |
| **T1** | P1: qué esconde el dibujo | **Déficit, resistencia y ayuno; la comida se ve.** Células β en estado neutro y una línea en la leyenda |
| T2 | P2: el tipo de diabetes dicho va en la solución | Sí, con la regla escrita en el panel del reto |
| T3 | P3, P4, P5 | Tres causas con dos dichas; el bolo sin comer se responde con el déficit; el 11 en «Antes» |
| T4 | P6: la lista | Los 13; el 5 se queda |
| T5 | Reglas de redacción | «Muy» solo con flecha doble; «actividad glucocorticoide», no «cortisol», con corticoides de fuera; cada dato con ficha o con frase |
| T6–T8 | Retos 1 a 7 | HbA1c del 1; enunciado del 2 («sin llegar a diabetes»); frases del 5 |
| **T9** | Reto 8 | Déficit 0,55 y ayuno 0,5 (bicarbonato ≈ 18) y el punto del péptido C |
| **T10** | Reto 9 | Rápida 0,5: glucemia «↓↓»; el glucagón que no sube |
| T11 | Reto 10 | El punto del potasio, con dos frases |
| T12 | Reto 11 | El punto de la HbA1c (límite O2) |
| T13 | Reto 12 | Sin cambios |
| **T14** | Reto 13 | Comida 0,6 y bolo 0,4; la captación del músculo como clave |
| T15 | Test de los retos | El del borrador con cinco ajustes |
| **T16** | Escalas de notas e interacciones | `escalas` en las notas 2–5 y en I2, I3 e I6 |
| T17–T19 | P7: notas | Las cinco; frases nuevas en la 3; texto de la 2 |
| T20 | I1 | Texto sin «se baja o se deja» y dos frases de la pareja |
| T21–T23 | I2, I3 (P8) e I4 | Como están; I3 precaución |
| T24 | I5 | Como está; el glucagón con poco ayuno, anotado |
| T25, T26 | I6 e I7 | I6 como está; I7 con la condición «si es una infección grave» |
| T27 | P9 y P11 | Las siete; el modelo no se toca en la G8 |
| T28 | Avisos en el reto | Nada antes de corregir |
| **U1** | V1, P10: puntos | `puntos`, con +0,06 → 100 mg/dL |
| **U2** | V12: glucemia en estado estable | La media; la diabetes se dice con la HbA1c, no con «126 en ayunas» |
| U3 | V2, V3: HbA1c | La fórmula y el recorte |
| **U4** | V4: cetonas | Un punto más: +0,12 → 0,6 mmol/L |
| U5 | V5: bicarbonato | Anclas del borrador y la aclaración |
| U6 | V6: lactato | Anclas del borrador con otra frase |
| U7, U8 | V7, V8 | nmol/L; banda de la tira |
| U9 | V9: pico tras comer | Dejarlo y decirlo |
| U10 | V10, V11 | Anclas compartidas; sin cifras en los enunciados |
| **U11** | Segunda unidad | mg/dL y % en la celda; las dos en la ficha (campo nuevo) |
| U12–U15 | «Horas», fuentes, test y nota fija | Los de 4.1 y 4.2 |

Respuesta corta a las preguntas: **P1 entre A y B (T1) · P2 A, con la regla a la vista · P3 A · P4 A (con T10) · P5 A · P6 los trece (con T9, T10 y T14) · P7 las cinco (con T16–T18) · P8 A · P9 las siete (con T16, T20 y T26) · P10 A, con un punto más · P11 A · P12 resuelta: la frase está.** **V1 A con el punto de S-g · V2 A · V3 A · V4 A con un punto en 0,12 · V5 A · V6 A con otra frase · V7 A · V8 A · V9 A · V10 A · V11 A, tampoco después · V12 A, con U2.**

Para el resumen de cambios de contenido (`cambios-contenido.md`), lo que Edu debe validar de esta fase: los puntos nuevos de U1 y U4 (son decisiones de escala sin artículo, como S-a y S-g); la lectura «media» de la glucemia (U2); y las tres observaciones del modelo (T12, T24, U5).

## 8. Orden de aplicación para la G8b y lo que necesita el motor y la interfaz

Requisito duro, como en el borrador: las siete instantáneas pasan sin regenerar y los tests de los casos 1–60 no cambian. Nada de esta revisión toca relaciones, intensidades, parámetros ni los avisos que ya existen.

1. **Motor y tipos, primero y solos, con sus tests** (`src/motor/`):
   - `ValorOrientativo.puntos` (`[v, valor][]` ordenados; manda sobre `anclas`; con `interpolacion: 'log'`, sobre el logaritmo). `traducir` y `traducirConPartida` lo usan; en el tope de escala, el valor del punto extremo. Las cetonas, de 0 a 1: el primer punto es 0.
   - `ValorOrientativo.segunda` (unidad y conversión lineal: factor y desplazamiento), para la ficha (U11).
   - Nada nuevo en los retos (`escala`, `partida`, `momento`, `ejercicio`, `fuentes` y el nivel `'ejercicio'` ya existen) ni en las interacciones (`escalas` existe y `notasActivas` ya recibe la escala).
   - Comprobar que la hipertensión, la natremia y la insuficiencia cardíaca salen idénticas (sus tests de retos, notas y valores).
2. **Vista de la glucemia** (`src/app/glucemia/`): `calcularDibujo(valores, entradas, escala, sesion, causasOcultas)` con T1 (déficit, resistencia y ayuno fuera del dibujo y de los rótulos; la comida se queda), el estado neutro de las células β en `piezas.ts`, la línea de la leyenda y `vista.ts` leyendo `ctx.causasOcultas`. Test en `tests/glucemia-vista.test.ts`, también el `aria`. Fuera del modo reto, el dibujo idéntico (comparación con `REDUCIR=1`).
3. **Bibliografía común:** los 9 artículos de la propuesta (8 sin 42669023), los 10 de los valores (9 sin 23649098) y los 10 de esta revisión que no están (40252625, 33706189, 33995841, 27097605, 29939502, 28156156, 38835925, 40786996, 34224051, 31127824). `npm run cotejar -- glucemia`.
4. **Valores** (`valores.ts` del tema, `Tema.valores`): con U1, U4 y las aclaraciones de U2, U5, U6, U7, U8 y U9; la nota fija (U15). Test con los cortes de U14 y la tabla regenerada.
5. **Notas e interacciones** (`notas.ts` del tema): con los textos de T17–T26 y las `escalas` de T16. Tests: cada nota con su pareja y no con una causa sola, en una escala donde actúa y callada donde no; 260 caracteres; los valores de las tablas 3.2 y 3.3; la I1 por comparación (T20); la I5 con los casos 22a y 23.
6. **Retos** (`retos.ts` del tema): los 13 con T5–T14. La regla del tipo de diabetes (T2) como texto del tema para el panel del reto. Test con T15.
7. **Interfaz** (`src/app/main.ts`): la línea de la regla (T2); la segunda unidad en la ficha (U11); `conPartida` en «Horas» (U12). Ningún aviso, nota ni interacción antes de corregir.
8. **Documentos generados y capturas:** `retos.md`, `notas-interaccion.md`, `fuentes.md`, `revision-fichas.md`, la tabla de `valores-orientativos.md` y el apartado de la G8 en `cambios-contenido.md`. Capturas como pide el borrador, y además: un reto sin corregir con la tipo 1 (células β neutras), el reto 13 sin corregir (el intestino con la comida), el reto 8 corregido con los valores (bicarbonato ≈ 18), el reto 11 con la HbA1c y la celda de la glucemia en el móvil con su unidad. Antes, mirar el tamaño de `docs/glucemia/`.

**Sesiones:**
- **G8b (programación): sesión nueva con Opus 5.5**, con los dos borradores y esta revisión. Los pasos 1 y 2 conviene hacerlos y subirlos antes que los datos. Las ruedas nuevas de los retos 8, 9 y 13 se vuelven a medir en el repositorio: las cifras de aquí salen de scripts que no se guardan.
- **G8c (textos tal como quedan en la interfaz): otra sesión con Fable 5.2.** Todos los textos de aquí (retos, notas, I1–I7, aclaraciones de los valores) son provisionales hasta entonces; en particular los de T11 y T12, que meten un dato clínico o un límite del simulador dentro de un reto.
- Los retoques pequeños de interfaz que salgan de las capturas pueden ir con Sonnet 5.5.
- Las observaciones [MODELO] (T12, T24, T27, U5 y U9) no son de la G8: si Edu las quiere, una fase aparte con su recalibración, sus instantáneas y su revisión.
