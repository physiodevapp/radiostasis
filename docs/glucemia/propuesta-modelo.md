# Glucemia, diabetes y ejercicio — Fase G1: alcance y modelo fisiológico (v0.2)

**v0.2 · Revisión de Fable 5.2 (C1–C48) aprobada por Edu con las opciones principales (28 nov 2026).** Integra `docs/glucemia/revision-g1-fable.md`; lo único que no entra es lo que no tiene artículo (C13 y la candidata «Insulina → Glucagón» de C40), que queda como **supuesto pendiente de validar por Edu** (ver «Decisiones de Edu»). **G3c (28 nov 2026):** la revisión de la calibración (`docs/glucemia/revision-g3-fable.md`, G1–G26, aprobada con las opciones principales) **retira C13** (G3: el tope del caso 4 ya no hace falta) y añade la **499** (insulina ⊗ 439, G6); lo que cambia de este documento está en `docs/glucemia/calibracion.md` (sección «G3c») y en `cambios-contenido.md`.

28 nov 2026 · v0.1: propuesta de Opus 5.5 · 28 nov 2026 · **v0.2**: integra la revisión de Fable 5.2. **No hay código**: este documento es la entrada de las fases G2 y G3. Sigue la estructura de `docs/insuficiencia-cardiaca/propuesta-modelo.md` (v0.2) y aprovecha lo que enseñó su revisión (`docs/insuficiencia-cardiaca/revision-ic1-fable.md`). La v0.1 se montó en un prototipo desechable con el motor real; la revisión de Fable lo reprodujo y probó encima cada corrección (apartado «Comprobación con un prototipo»). **La tabla de casos de la v0.2 no se ha pasado por el prototipo**: lo hace la G2 al escribir los tests.

## Resumen

El cuarto tema del motor enseña **cómo se mantiene la glucosa en la sangre entre comidas, en el ayuno y en el esfuerzo, y qué pasa cuando falta la insulina o deja de funcionar**. Lo que los otros tres temas no podían enseñar es el **reparto del combustible**: el páncreas como sensor (insulina y glucagón), el hígado como almacén y fábrica (glucógeno y gluconeogénesis), el músculo como consumidor (GLUT4) y la grasa como reserva que, cuando falta insulina, acaba en **cuerpos cetónicos**. Encima van las hormonas de estrés (adrenalina y cortisol) y el riñón, que pierde glucosa por la orina cuando se supera su umbral.

Las tres lecciones centrales:

- **Tipo 1 frente a tipo 2.** Sin insulina (tipo 1) la glucosa sube, el glucagón queda sin freno y se dispara la cetosis; con resistencia a la insulina (tipo 2) la insulina suele estar normal o alta, el glucagón no se frena como debería y la glucosa sube porque la acción falla y la secreción ya no alcanza. Un poco de insulina basta para frenar la grasa: por eso la tipo 2 casi no hace cetosis.
- **Cetosis no es cetoacidosis.** El ayuno baja la insulina y da cetonas con glucosa normal o algo baja y sin acidosis; la cetoacidosis diabética junta cetonas muy altas y bicarbonato bajo, casi siempre con la glucosa muy alta.
- **Cada escala, una parte de la historia.** En minutos, las hormonas; en días, el glucógeno que se vacía y la cetosis que se instaura; en estado estable, la HbA1c, que solo existe ahí (y separa la glucosa alta de unos días, como la del estrés, de la diabetes de meses).

Modelo: **7 ruedas de causa, 16 mecanismos, 4 salidas y 6 valores de analítica** (3 nuevos: HbA1c, péptido C y bicarbonato; con la diuresis y la sed, 8 en el panel), unidos por **60 relaciones** (6 reutilizadas de la biblioteca común y **54 nuevas: 401–449 y 492–496**), y **15 casos** (19 filas de tabla, porque cuatro casos se miran en dos escalas) con sus resultados esperados y sus **comparaciones**, que serán la batería de tests.

Todo lo que entra viene de PubMed. Las reutilizadas conservan sus PMID y frases ya cotejadas (`docs/fuentes.md`, `docs/natremia/fuentes.md`); las 3 con asterisco llevan frase propia del tema. Las nuevas llevan PMID comprobados y frases literales del resumen, **cotejadas con un script contra E-utilities el 28 nov 2026** con la normalización de `scripts/cotejo.ts` (método en «Frases de los artículos nuevos»; la v0.2 se volvió a cotejar entera: «Comprobación de las frases»). **No hay ninguna relación nueva sin artículo.** Queda un **supuesto sin artículo** que no entra en el modelo (C13) y una candidata de la G6 sin fuente (C40): ver «Decisiones de Edu». Respaldo débil: la 419 (en personas, indirecto) y la 405 (ratones y una revisión en personas): ver «Respaldo débil».

**Requisito duro para todas las fases:** la hipertensión, la natremia y la insuficiencia cardíaca no cambian. Todo lo nuevo va en archivos nuevos de la biblioteca (`src/fisiologia/glucosa.ts`) y no se toca ninguna relación existente: las instantáneas de los tres temas tienen que seguir pasando sin regenerarse.

### Cambios de la v0.2

| Cambio | Qué | Motivo (revisión de Fable 5.2) |
| --- | --- | --- |
| Dos ruedas en vez de «Ingesta» | «Comida rica en hidratos» (0 → +1, solo en «minutos»; desde la G6, desencadenante de «Horas») y «Ayuno» (0 → +1, desde «días», en la partida). Siete causas | Medio mando muerto en cada escala; en la G6 la comida va encima de la partida y el ayuno dentro (C1, C3) |
| 404 y 431 con `hasta: 'minutos'` | La comida en «Horas» se hará en la G6 con relaciones propias de «horas» | `hasta: 'horas'` no actúa en «Horas» con el motor de hoy (C2) |
| Producción hepática 0,4 · glucogenólisis + 0,6 · gluconeogénesis | La G3 puede llegar a 0,3 y 0,7. Test de monotonía de la tipo 1 | La hiperglucemia de la tipo 1 se apagaba con los días (C5) |
| La 402 modula también la 405 y la 411 | Sin célula β, la célula α no lee la glucosa y la adrenalina no tiene secreción que frenar | El glucagón de la tipo 1 respondía a la hipoglucemia y no salía alto (C6) |
| Nueva 495 · Ayuno → Secreción de insulina; la 425 a 0,4 | La cetosis del ayuno pasa por la insulina | El ayuno hacía cetosis con la insulina «=» (C7) |
| Ritmo del glucógeno × 3 (420, 421, 432) | Casi vacío en «días» de ayuno | El depósito del ayuno solo bajaba a −0,23 en «días» (C8) |
| La 492 entra (Lipólisis → Gluconeogénesis) | La grasa alimenta el relevo del glucógeno | Gluconeogénesis corta en el ayuno y en la tipo 1 (C9) |
| Nueva 494 · Insulina → Lipólisis por encima de lo normal; la 493 la bloquea en la resistencia | La insulina alta frena la grasa; la tipo 1 tratada no sale en «cetosis» | La lipólisis no bajaba nunca de lo normal (C10, C11, P12) |
| Nueva 496 · Resistencia ⊘ 412 | La célula α también resiste a la insulina del islote | Glucagón de la tipo 2 frenado en vez de «inadecuadamente normal» (C12, P6) |
| 438, 439 y 440 moderadas (0,6) | La cetogénesis pide grasa **y** hígado abierto; la 440 solo con 6122545 | El sano con estrés de días daba cetonas casi como el ayuno (C16, C20) |
| 431 a 1,6 y 414 con el umbral en −0,15 | El sano no pasa el umbral del riñón; la adrenalina salta donde el mapa cambia de zona | Escala de la glucemia coherente (C15) |
| 442 con umbral 0,5 e intensidad 3 | El bicarbonato del ayuno no se mueve; el de la tipo 1, sí | Cetosis frente a cetoacidosis con margen (C14) |
| Casos | Fila nueva «9 · días»; flechas de los casos 2–14; tope del caso 4 se mantiene (C13 no entra) | C24–C31, C13 |
| Tests nuevos | Comparaciones entre casos, monotonía, reglas con margen, convergencia y banda de amortiguación, mapa con franja | C5, C14, C17, C32, C33, C47 |
| Fuentes | 413 con Beard 1983; 419 con Ranjan 2017; 440 solo con 6122545; 447 con 40317019 y 19465235 primero; cinco artículos nuevos y diez frases | C18–C22 |
| Textos | G-E3, G-E4, G-E7, G-E8, G-E10, G-E11, G-E13, G-E14; errores nuevos G-E15 y G-E16; notas de los casos 2, 3, 9, 13 y 15; escalas | C4, C21, C34–C39, C45 |
| G6 y G7 | Sulfonilurea y glucagón de rescate (9 tratamientos); lo que la base no da sola (hiperglucemia con poca insulina, cetonas en la sesión, comida en la sesión y en «Horas») | C40–C44 |
| Numeración | Lo de la revisión en 492–496; al llenarse un bloque, se sigue en 500–519, 520–539 y 540–559; no se renumera | C46 |

## Alcance

### Qué entra en la primera versión

| Bloque | Contenido |
| --- | --- |
| Páncreas | Secreción de insulina por la glucosa y por las incretinas de la comida; la adrenalina la frena y el ayuno la baja. Glucagón: lo frena la insulina del propio islote (y, a través de la célula β, la glucosa), lo sube la adrenalina; sin célula β no lee la glucosa y en la resistencia la célula α también resiste. **Péptido C** en la analítica: separa la insulina que fabrica el páncreas de la que se mide en sangre (y, desde la G6, de la inyectada) |
| Hígado | **Glucógeno** como depósito que se llena con la insulina y se vacía en el ayuno (acumulador, casi vacío en «días» de ayuno); glucogenólisis y gluconeogénesis (que alimenta también la grasa que se rompe); producción hepática de glucosa como mezcla de las dos (0,4 y 0,6) |
| Músculo | Captación de glucosa por GLUT4 dependiente de la insulina, y la que depende de la propia glucosa. La que depende de la contracción entra en la G7 (ejercicio) sobre el mismo nodo |
| Grasa y cetonas | Lipólisis (la frena la insulina: muy poca basta para cerrarla y la insulina alta la baja por debajo de lo normal; el ayuno la sube), cetogénesis en el hígado (pide ácidos grasos y el hígado abierto por el glucagón) y cuerpos cetónicos; bicarbonato como medida de la acidosis |
| Estrés | Adrenalina (reutiliza el nodo simpático) y cortisol: suben la producción de glucosa, frenan la insulina y su acción, y la adrenalina sube el lactato |
| Riñón | Umbral de reabsorción de la glucosa y glucosuria (válvula de seguridad que depende de la filtración; el sano no la alcanza tras comer), diuresis osmótica, enfermedad renal que aclara menos insulina y péptido C (solo en estado estable) |
| Analítica | Glucemia, cetonas, lactato, glucosuria, HbA1c (solo en estado estable), péptido C, bicarbonato, potasio (la insulina lo mete en las células), natremia (la glucosa alta la diluye) y creatinina |
| Causas | Déficit de insulina (fallo de la célula β), resistencia a la insulina, comida rica en hidratos, ayuno, estrés agudo, corticoides y enfermedad renal |

### Qué queda para fases posteriores (se tiene en cuenta ya en el modelo)

| Fase | Contenido | Qué se deja preparado en G1 |
| --- | --- | --- |
| G6 · Tratamientos | Insulina rápida y basal, metformina, iSGLT2, agonista de GLP-1, **sulfonilurea**, **glucagón de rescate**, glucosa oral e intravenosa (9; si hay que quitar uno, la glucosa intravenosa, C44). Escala **«Horas»** como en la natremia y la IC (partida + tratamientos encima), con la **comida como desencadenante** (`Modelo.horas.desencadenantes`, J3 de la IC6) y el **ayuno dentro de la partida**. Avisos de **hipoglucemia** y de **cetoacidosis** | La insulina inyectada entra en el nodo «Insulina» y **no** en «Secreción de insulina» ni en el péptido C (lección: el péptido C separa la propia de la inyectada; 27196896); la sulfonilurea, al revés: empuja la secreción aunque la glucosa baje (péptido C alto). El glucagón cuelga de la secreción, no de la insulina en sangre (412), y **sin célula β no lee la glucosa** (402 sobre la 411, C6): con insulina inyectada el glucagón no responde a la hipoglucemia (16876586, 12766131). **La comida en «Horas» no sale de la 404 ni de la 431** (C2): pide relaciones propias con `tiempo` y `hasta` en «horas», como los sueros. El glucagón de rescate enseña la 419: falla con el depósito vacío (27797928). Candidata de la G6 **sin fuente todavía** (C40): «Insulina → Glucagón (−, débil)», la insulina de la sangre también frena la célula α; mientras no tenga frase cotejada no entra (supuesto pendiente de validar por Edu), y la tipo 1 tratada se compara consigo misma con y sin respuesta del glucagón, no con el sano. El iSGLT2 reutiliza el nodo `isglt2` (F10) de la IC6 con relaciones nuevas sobre la glucosuria; su cetoacidosis «euglucémica» sale sola: baja la glucosa, baja la insulina, sube el glucagón. Relaciones 450–469 (al llenarse, 520–539). Candidatos comprobados: 33190567 y 27878313 (umbral y válvula con el iSGLT2), 26773926 (metformina y lactato), 12766131 y 23506375 (contrarregulación fallida), 32455432 (enfermedad renal: aclaramiento de la insulina y HbA1c), 27042263 y 28099783 (cetoacidosis con iSGLT2), 32897388 (metformina), 33068776 (agonistas de GLP-1), 39052901 (consenso de crisis hiperglucémicas, 2024), 27797928 (glucagón con el depósito vacío), 8447379 (umbrales de la contrarregulación) |
| G7 · Ejercicio | Sesión aeróbica y de fuerza («Antes · Durante · Al terminar»), entrenamiento. Captación muscular por contracción, sin insulina; hipoglucemia durante y después con insulina inyectada; hiperglucemia y cetosis si se empieza con poca insulina; cuándo no empezar según glucemia y cetonas; «En la consulta de fisioterapia» | Reutilizables: `sesionAerobica` (E1), `sesionFuerza` (E2), `entrenoAerobico` (E3) y la 94 (sesión → simpático, «durante»). Nodo «Captación muscular» ya separado de la insulina (427) y de la glucosa (428). La 405 (adrenalina ⊣ secreción) baja la insulina propia en el esfuerzo, y la inyectada no puede bajar: la hipoglucemia del ejercicio **sale sola** (ensayo de Fable). **No salen solas** y hay que construirlas: (a) la hiperglucemia y la cetosis si se empieza con poca insulina (con la contracción como suma, la sesión baja la glucosa también sin insulina): relación propia con fuente (consenso 28126459, en PMC) y un caso que lo vigile desde el principio (C41); (b) las cetonas en la sesión: la 441 es de «horas» y queda congelada; el aviso de «no empezar» usa las cetonas **de reposo**, como en la consulta, y si se quiere enseñar que suben después, relación propia con `momento: 'despues'` (C42); (c) la comida en la sesión (una relación con `hasta` solo actúa sobre el cambio respecto al reposo: relación con `momento`) y la hipoglucemia tardía (la sensibilidad que sube después, `modula` de la 427 con `momento: 'despues'`; la nocturna, en «En la consulta de fisioterapia» con 33012641 y 20650471, o decisión de motor) (C43). Relaciones 470–489 (al llenarse, 540–559). Candidatos comprobados: 28126459 (consenso de ejercicio en la tipo 1, 2017), 27926890 (posición de la ADA, 2016), 10683091 (captación por contracción y sensibilidad 16 h después, frases cotejadas), 9781319 (producción hepática en el ejercicio, frases cotejadas), 24703052 y 9659671 (lactato), 33012641 y 20650471 (hipoglucemia nocturna tras el ejercicio) |
| G8 · Uso docente | Retos, notas de interacción, valores orientativos en mg/dL y mmol/L (glucemia, cetonas, HbA1c, bicarbonato, péptido C) | Anclas de la glucemia coherentes con la escala del modelo (C15): 0 ≈ 90 mg/dL; +0,3 ≈ 140; +0,4 ≈ 180 (umbral del riñón); −0,15 ≈ 70 (3,9 mmol/L, aviso de hipoglucemia); el grado serio de hipoglucemia se ancla aquí. Candidatos con frase cotejada: 3524617 (70–130 mg/dL en el sano), 15887449 (criterios de cetoacidosis), 18540046 (HbA1c y glucosa media: AG = 28,7 × A1C − 46,7), 8447379 (umbrales de 4,6, 3,8 y 3,0 mmol/L) |
| Fuera | Estado hiperglucémico hiperosmolar con su deshidratación (no hay agua ni sodio corporal en el tema; ver P9), comida con proteína (solo si la G5 trae fuente), hormona de crecimiento y fenómeno del alba, glucógeno muscular como depósito propio, gluconeogénesis renal, aminoácidos y proteólisis, tejido adiposo como nodo propio, complicaciones crónicas (retinopatía, nefropatía, neuropatía), diabetes gestacional, MODY, insuficiencia suprarrenal | Ver «Límites conocidos» |

## Esquema: qué cambia respecto a los otros temas

| Concepto | Hipertensión | Natremia | Insuficiencia cardíaca | Glucemia |
| --- | --- | --- | --- | --- |
| Lo que se mueve | Presión | Agua y sodio | Bomba y congestión | **Combustible**: glucosa, glucógeno, grasa y cetonas |
| Acumuladores | Volemia | Agua y sodio | Agua y sodio | **Glucógeno hepático** (uno) |
| Sensor principal | Barorreceptores y riñón | Osmorreceptores y volumen circulante | Volumen circulante efectivo | **El islote**: la célula β ve la glucosa; la α la lee sobre todo a través de la insulina de al lado |
| Hiperglucemia | — | Causa (rueda C9, `hiperglucemia`) | — | **Salida** calculada (`glucemia`); las relaciones de la natremia que salían de la rueda se reutilizan con asterisco (203\*, 209\*, 211\*) |
| Lo lento | Rigidez y placa | Osmolitos | Remodelado | **HbA1c** (solo estado estable) y el glucógeno vacío del ayuno largo |

### El combustible, en el modelo

- **Glucemia** (salida, suma): sube con la producción hepática (426) y con la comida (431); baja con la captación del músculo (429) y con la glucosuria (435). Es una suma con tanh como en los otros temas: no es un balance de masas (ver P2). Su escala es coherente consigo misma (regla 7).
- **Producción hepática de glucosa** (`phg`): nodo **derivado** (como la PAM), **0,4 · glucogenólisis + 0,6 · gluconeogénesis** (C5; la G3 puede llegar a 0,3 y 0,7). Tras la noche, la gluconeogénesis ya pone más de la mitad (10070020: 40 % y 60 %; 1948033: 64 % en las primeras 22 h) y en el ayuno largo casi toda (1948033: 82 % y 96 %; 24692138). Con la mitad cada una, la hiperglucemia de la tipo 1 se apagaba al vaciarse el glucógeno: en la diabetes sin insulina el hígado tiene poco glucógeno y **aun así** produce de más, por gluconeogénesis (11237214). Al ser derivado, el peso de cada vía se ve sin relaciones nuevas.
- **Glucógeno hepático** (mecanismo, **acumulador**): entra con la insulina (420); sale con la glucogenólisis (421); el ayuno deja de llenarlo (432). La glucogenólisis depende de lo que queda (418) y, con el depósito vacío, ni el glucagón ni la adrenalina sacan glucosa de él (419). En «minutos» no se mueve; en «días» de ayuno queda casi vacío (ritmo × 3, C8); en estado estable llega a su equilibrio.
- **Insulina**: «Secreción de insulina» (la célula β, lo que mide el péptido C) es distinta de «Insulina» (lo que llega a los tejidos). Las separa el hígado, que retiene casi el 80 % en el primer paso (15919785), y el riñón, que aclara la insulina y el péptido C (407, 409). La separación prepara la G6: la insulina inyectada llega a «Insulina» sin pasar por la célula β, y el glucagón, que cuelga de la secreción (412), no la ve.

### Siete reglas del modelo

**1. La resistencia corta el tono, no solo el exceso (`bloquea`, no `modula`).** En el motor, 0 es lo normal y una relación lleva la desviación de su origen. Si la resistencia a la insulina fuera un `modula` de las acciones de la insulina, con la insulina en su tono normal no haría nada: el prototipo lo confirmó (resistencia sola: todo «=»). Por eso la 410 es un **bloqueo** con origen en una causa, como la 219 de la natremia (la diabetes insípida nefrogénica bloquea la 11): corta también el tono normal de las acciones de la insulina sobre el hígado y el músculo (415, 422 y 427). Igual, y con su propio máximo, la grasa (493 sobre la 494) y la célula α (496 sobre la 412): la frase de 22474039 dice que hígado, grasa y músculo no resisten igual. La compensación sale sola: la glucosa sube un poco, la célula β segrega más y la hiperinsulinemia recupera casi toda la acción (12663459, 22474039). Con el bloqueo a 0,5, compensarla del todo pediría una insulina de +1 (el tope): la compensación es casi completa y la glucosa queda algo alta, como en la «alostasis» de 12663459. Con la 496 la resistencia sola se compensa algo menos (la G3 ajusta su máximo entre 0,3 y 0,5). La tipo 2 necesita además el déficit.

**2. Poca insulina basta para frenar la grasa, y la insulina alta la frena más.** La lipólisis es muy sensible a la insulina: se frena casi del todo con concentraciones bajas, mientras que la captación muscular necesita concentraciones altas (22474039, 8741810, 17161228). Dos relaciones sobre el mismo par: la 436 (insulina ⊣ lipólisis) actúa **solo por debajo de −0,3** y fuerte (1,5): la lipólisis y las cetonas solo se disparan cuando la insulina casi falta, y eso separa la tipo 1 (cetosis) de la tipo 2 (casi sin cetosis, 15887451) y del caso 5 (insulina residual). La **494** (C10) es el lado de arriba: **solo por encima de 0**, moderada (0,6): tras comer los ácidos grasos caen (6122545), y la tipo 1 bien tratada (G6) no sale en «cetosis». En la resistencia, la 493 bloquea la 494 a medias: la grasa también resiste, y la insulina alta lo compensa justo (22474039). La 493 no bloquea la 436: cortar su tono daría cetosis en la resistencia sola.

**3. Las cetonas tardan horas.** La 441 (cetogénesis → cetonas) es de «Horas» (en un tema sin «Horas» actúa desde «días»; en la G6, también en «Horas»). La adrenalina del estrés sube la lipólisis en minutos, pero las cetonas no suben hasta horas después; y el ayuno no da cetosis «en minutos». Lo mismo el cortisol (448 y 449): su acción tarda horas (41621661: la hiperglucemia de los corticoides de la mañana es de la tarde). Consecuencia para la G7: en la sesión de ejercicio las relaciones que no son de «minutos» actúan con el valor de reposo (modo `congelada`), así que **las cetonas, el cortisol y el glucógeno no se mueven en la sesión**; el aviso de «no empezar» usará las cetonas de reposo, que es como se miden en la consulta (C42).

**4. El ayuno pasa por la insulina.** Sin nutrientes ni incretinas la célula β segrega menos aunque la glucosa apenas baje: **495 · Ayuno → Secreción de insulina** (débil, 0,25, «días»; 2405701: con la glucosa mantenida durante el ayuno, la insulina bajó igualmente y la lipólisis subió). La 425 (ayuno → lipólisis, 0,4, «días») se queda como lo que el ayuno añade además de la insulina (la lipólisis responde más a la adrenalina tras 84 h de ayuno). Así el alumno ve la cetosis del ayuno con la insulina «↓» y el glucagón tendiendo a subir: lo que manda es la relación insulina/glucagón (42340294). La v0.1 descartó bajar la secreción porque subía la glucosa en ayunas; con el depósito vaciándose al ritmo real (C8) y la 492 ya no ocurre. **Regla para la G3:** la glucemia del ayuno queda en 0 o por debajo (C7).

**5. HbA1c solo en estado estable, y los topes declarados.** La 446 (glucemia → HbA1c) es de estado estable: en minutos y en días la HbA1c es «=», y esa es la lección (18540046: refleja los 3 meses anteriores). Su mejor pareja es el estrés de días (caso 9 en «días»): glucosa alta con HbA1c normal no es diabetes de meses (19465235). Se usa `fueraDeRango.casos: 'declarados'` como en la natremia y la IC: el glucógeno en −1 es aceptable en el ayuno (caso 3, estable) y en la tipo 1 sin insulina en estado estable (caso 4, un **debut de semanas**), y en ningún otro. El tope del caso 4 se quitaría si Edu valida el supuesto de C13 (ver «Decisiones de Edu»).

**6. Sin célula β, la célula α no lee la glucosa.** La glucosa frena la célula α sobre todo a través de la célula β vecina, y lo que le avisa de que la glucosa baja es que la insulina del islote cae (16876586, 24367972, 12766131). Por eso la **402** (déficit de insulina) modula, además de la 403 y la 404, la **411** (glucemia ⊣ glucagón) y la **405** (adrenalina ⊣ secreción: sin célula β no hay secreción que frenar) (C6). En la tipo 1 el glucagón queda sin freno y no responde cuando la glucosa baja (G-E8); en la G6, con insulina inyectada, no sube en la hipoglucemia. En la tipo 2 (déficit 0,3) la 411 pierde un 30 % y la 496 hace a la célula α resistente: glucagón «inadecuadamente normal» (25177371).

**7. Una escala de la glucemia coherente.** El sano no pasa el umbral del riñón (0,4, unos 180 mg/dL) ni tras comer ni con estrés: la 431 baja a 1,6 y la regla es glucemia del caso 2 ≤ +0,3 (3524617: el sano se mantiene entre 70 y 130 mg/dL). La adrenalina salta (414) en −0,15, el mismo número que el corte de hipoglucemia del mapa: en las personas la insulina deja de segregarse ya dentro del rango normal (4,6 mmol/L) y el glucagón y la adrenalina saltan hacia 3,8 mmol/L, antes que los síntomas (8447379) (C15). Anclas para la G8 en «Qué queda para fases posteriores».

## Nodos

### Causas: 7 ruedas

| Id | Rueda | Rango y extremos | Escalas | Frecuencia | Reutilizada |
| --- | --- | --- | --- | --- | --- |
| C1 | Déficit de insulina (fallo de la célula β) | 0 → +1 | Todas | Común | Nueva (`deficitInsulina`). +1: tipo 1 sin insulina; 0,3–0,5: la célula β que ya no alcanza de la tipo 2 |
| C2 | Resistencia a la insulina | 0 → +1 | Todas | Común | Nueva (`resistenciaInsulina`): obesidad visceral, sedentarismo (el reposo en cama, si la G5 trae fuente), genética |
| C3 | Comida rica en hidratos | 0 → +1 | **Solo en «Minutos»** (desde la G6, también en «Horas», como desencadenante y con relaciones propias) | Común | Nueva (`comida`). 0: antes de comer |
| C4 | Ayuno | 0 → +1 (+1: dos o tres días sin comer en «días»; semanas en estado estable) | **Desde «Días»** (en la G6, en la partida de «Horas») | Común | Nueva (`ayuno`) |
| C5 | Estrés agudo | 0 → +1 | Todas (el cortisol, desde «días») | Común | Nueva (`estresAgudo`): infección, cirugía, traumatismo, infarto. **+1 es una enfermedad grave** (sepsis, cirugía mayor), no un susto; en estado estable, una que dura semanas |
| C6 | Corticoides | 0 → +1 | Desde «Días» | Común | Nueva (`corticoides`): tratamiento con glucocorticoides (o síndrome de Cushing) |
| C7 | Enfermedad renal | 0 → +1 | **Solo en estado estable** (la 41 es de estado estable, como en la IC) | Común | Sí (`caidaFiltracion`, con nombre y explicación del tema, como en la IC) |

Los códigos C1–C7 de esta tabla son las ruedas; las decisiones de la revisión de Fable (C1–C48) se citan siempre como «C*n* de la revisión» o por su contenido.

**Por qué estas siete.** Las dos primeras son los dos defectos de la diabetes (32872570, 27189025): separadas, una rueda por defecto, para que la tipo 2 sea **la suma de las dos** (resistencia +1 con déficit +0,3) y se vea por qué la resistencia sola no basta (caso 6). La comida y el ayuno son lo que más mueve la glucosa en el día y en la semana. El estrés agudo y los corticoides son las dos causas de hiperglucemia sin diabetes previa que más se ven (40317019, 41621661) y van por separado porque actúan por caminos y escalas distintos: el estrés por la adrenalina en minutos (y el cortisol en horas), los corticoides solo por el cortisol y en horas. La enfermedad renal se reutiliza porque enseña tres trampas (la insulina y el péptido C que suben sin más secreción, la glucosuria que engaña y la HbA1c que engaña) y prepara la G6 (más riesgo de hipoglucemia con insulina, menos efecto del iSGLT2, metformina y lactato).

**Comida y ayuno, dos ruedas** (C1 de la revisión; P3). La v0.1 tenía una sola rueda «Ingesta» de −1 (ayuno) a +1 (comida). Se separa por cuatro motivos: (a) medio mando estaba muerto en cada escala (el ayuno no hace nada en «minutos»; la comida, en «días» y en estado estable, solo llenaba el glucógeno); (b) una «comida mantenida» en estado estable no significa nada claro y llevaba el glucógeno casi al tope; (c) en la G6 la comida va **encima** de la partida (desencadenante, J3 de la IC6) y el ayuno **dentro** de ella (el paciente con insulina que lleva un día sin comer), y los desencadenantes son nodos enteros; (d) en la sesión de ejercicio (G7) la comida necesitará su propia relación de todos modos (C43). La **comida** actúa solo en «minutos» (404 y 431 con `tiempo` y `hasta` en «minutos», C2): con el motor de hoy, `hasta: 'horas'` no la haría actuar en «Horas». El **ayuno** actúa desde «días» (425, 432 y 495). La interfaz las marca «solo en Minutos» y «desde Días», como ya hace con «solo en Horas».

Fuera: edad, obesidad como rueda propia (va dentro de la resistencia), embarazo, alcohol, insuficiencia suprarrenal (P1).

### Mecanismos: 16 ruedas que se mueven solas

| Id | Rueda | Reutilizado |
| --- | --- | --- |
| M1 | Secreción de insulina (célula β) | **Nuevo** (`secrecionInsulina`) |
| M2 | Insulina (en la sangre y en los tejidos) | **Nuevo** (`insulina`) |
| M3 | Glucagón | **Nuevo** (`glucagon`) |
| M4 | Adrenalina (simpático) | Sí (`simpatico`, «Tónica simpática y catecolaminas circulantes»), con nombre del tema |
| M5 | Cortisol (actividad glucocorticoide) | **Nuevo** (`glucocorticoide`) |
| M6 | Glucógeno hepático | **Nuevo** (`glucogeno`), **acumulador** |
| M7 | Glucogenólisis | **Nuevo** (`glucogenolisis`) |
| M8 | Gluconeogénesis | **Nuevo** (`gluconeogenesis`) |
| M9 | Producción hepática de glucosa | **Nuevo** (`phg`), **derivado**: 0,4 · glucogenólisis + 0,6 · gluconeogénesis |
| M10 | Captación de glucosa por el músculo (GLUT4) | **Nuevo** (`captacionMuscular`). No es el «Músculo periférico» (M22) de la IC, que es la capacidad oxidativa |
| M11 | Lipólisis (ácidos grasos libres) | **Nuevo** (`lipolisis`) |
| M12 | Cetogénesis | **Nuevo** (`cetogenesis`) |
| M13 | TFG | Sí (`tfg`) |
| M14 | Diuresis | Sí (`diuresis`; también en la analítica) |
| M15 | Osmolaridad plasmática | Sí (`osmP`) |
| M16 | Sed | Sí (`sed`) |

La vista los agrupa en cinco piezas (páncreas, hígado, músculo, grasa y riñón; ver G4). `phg` es derivado: 0,4 · glucogenólisis + 0,6 · gluconeogénesis (C5).

### Salidas: 4 indicadores

| Id | Indicador | Cálculo | Qué lo determina | Reutilizado |
| --- | --- | --- | --- | --- |
| S1 | Glucemia | Suma | Producción hepática y comida (+); captación muscular y glucosuria (−) | **Nueva** (`glucemia`) |
| S2 | Cuerpos cetónicos (β-hidroxibutirato) | Suma | Cetogénesis (441, de «Horas») | **Nueva** (`cetonas`) |
| S3 | Lactato | Suma | Adrenalina (444); en la G6, metformina; en la G7, el esfuerzo | **Nueva** (`lactato`) |
| S4 | Glucosuria | Suma, de 0 a 1 | Glucemia por encima del umbral (433), modulada por la TFG (434) | **Nueva** (`glucosuria`) |

**Indicador principal (P5, aprobado).** Un **mapa glucosa–cetonas**: un plano con la glucemia en el eje horizontal (a la izquierda, hipoglucemia) y las cetonas en el vertical, con cuatro zonas: normal; hiperglucemia sin cetosis (tipo 2, corticoides, estrés); cetosis con glucosa normal o baja (ayuno; en la G6, el iSGLT2); y hiperglucemia con cetosis (cetoacidosis si además el bicarbonato baja). Es el equivalente del perfil hemodinámico de la IC: una función pura del tema, sin tocar el motor, con test en los casos 1, 3, 4, 5, 7, 9 y 11 (C33). Cortes de partida: hiperglucemia con la glucemia ≥ 0,15; hipoglucemia ≤ −0,15 (el mismo umbral que la 414); cetosis con las cetonas ≥ 0,15; «cetoacidosis» con cetosis y bicarbonato ≤ −0,15. Como el perfil de la IC, con una **franja de «cerca del límite»** (`cercaDelLimite`) para que un caso no cambie de zona por centésimas (el caso 5 y la tipo 1 tratada). En «minutos» el eje de las cetonas no se mueve nunca (441): el mapa lleva una nota fija, «las cetonas tardan horas». Se deja sitio a dos grados de hipoglucemia para la G6 (−0,15 es el aviso; el grado serio se ancla en la G8).

### Analítica: 6 valores propios (y 3 que son mecanismos)

| Id | Valor | Qué lo mueve | Propio o reflejo |
| --- | --- | --- | --- |
| A1 | HbA1c | Glucemia (446), solo en estado estable | **Nodo nuevo** (`hba1c`) |
| A2 | Péptido C | Secreción de insulina (408) y, en contra, la TFG (409) | **Nodo nuevo** (`peptidoC`) |
| A3 | Bicarbonato | Cetonas (442) y lactato (443), por encima de un umbral | **Nodo nuevo** (`bicarbonato`) |
| A4 | Potasio | Insulina (445): la insulina mete el potasio en las células | Reutilizado (`potasio`); importa en la G6 (insulina en la cetoacidosis) |
| A5 | Natremia | Glucemia (209\*): la glucosa saca agua de las células y diluye el sodio | Reutilizado (`natremia`) |
| A6 | Creatinina | TFG (45) | Reutilizado |
| A7–A9 | Glucemia, glucosuria y diuresis; sed en la ficha | | Salidas y mecanismos |

## Relaciones

Escalas, intensidades y umbrales como en los otros temas: débil 0,3 · moderada 0,6 · fuerte 1,0; minutos · días · estado estable (y «Horas» en la G6). **Las nuevas se numeran desde la 401** (P4 y C46: 401–449 modelo, 450–469 tratamientos, 470–489 ejercicio, 490–499 reserva; **cuando un bloque se llena se sigue en 500–519 (modelo), 520–539 (tratamientos) y 540–559 (ejercicio), y no se renumera nunca**). El bloque del modelo quedó lleno en la v0.1; lo que añadió la revisión de Fable está en la reserva (492–496). Las reutilizadas conservan número, signo, PMID y frase; las marcadas con \* cambian de origen o de destino respecto al primer tema que las usó y llevan explicación y frase propias (`Modelo.frases`). Las intensidades son de partida: se ajustan en la calibración (G3) y se informa a Edu en una tabla. «Horas» en la columna de tiempo: actúa en «Horas» (desde la G6) y desde «días»; no en «minutos». **En negrita**, lo que cambia en la v0.2.

### Páncreas e insulina

| # | Relación | Signo | Intensidad | Tiempo | PMID | Por qué |
| --- | --- | --- | --- | --- | --- | --- |
| 401 | Déficit de insulina → Secreción de insulina | − | Fuerte | Minutos | 40734585, 32872570, 27189025 | Tipo 1: destrucción autoinmune de las células β, déficit absoluto. Tipo 2: la secreción no alcanza. Regla de la G3: con el déficit en +1, insulina y péptido C ≤ −0,85 (C14) |
| 402 | Déficit de insulina ⊗ 403, 404, **405 y 411** | modula (−1) | — | — | 33398164, 26876794, **16876586, 24367972, 12766131** | La célula β perdida tampoco responde a la glucosa ni a las incretinas: se pierde la respuesta, no solo el tono. **Sin célula β, la célula α no lee la glucosa (411) y la adrenalina no tiene secreción que frenar (405)** (regla 6, C6) |
| 403 | Glucemia → Secreción de insulina | + | Fuerte | Minutos | 33398164 | La glucosa es el estímulo principal de la célula β. No subir por encima de 1,2 sin los tests de convergencia y de banda (C17) |
| 404 | **Comida rica en hidratos** → Secreción de insulina | + | Débil-moderada (0,4) | Minutos, **`hasta: 'minutos'`** | 29364588, 26876794 | Efecto incretina: la glucosa por boca da dos o tres veces más insulina que la misma glucosa por vena (GIP y GLP-1). La comida de «Horas» será otra relación (G6, C2) |
| 405 | Adrenalina → Secreción de insulina | − | Moderada | Minutos | 36387857, 28028077 (en ratones), 10855527 | Receptores α2 de la célula β: en el estrés y el esfuerzo, menos insulina para liberar reservas. **La modula la 402** |
| 406 | Secreción de insulina → Insulina | + | Fuerte | Minutos | 15919785, 29752425 | Lo que sale del páncreas pasa por el hígado, que retiene la mayor parte en el primer paso |
| 407 | TFG → Insulina | − (solo por debajo de −0,3) | Débil | Minutos | 6389240, 1101090, 32455432 | El riñón aclara y degrada la insulina: con la TFG baja dura más (y el diabético necesita menos insulina) |
| 408 | Secreción de insulina → Péptido C | + | Fuerte | Minutos | 27196896, 26615015 | Se segrega a la vez que la insulina y el hígado no lo retiene: mide la secreción propia y separa la tipo 1 de la tipo 2 |
| 409 | TFG → Péptido C | − (solo por debajo de −0,3) | Moderada | Minutos | 477046 | El péptido C se elimina por el riñón: en la insuficiencia renal está alto sin más secreción |
| 410 | Resistencia a la insulina ⊘ 415, 422 y 427 | bloquea (0,5), corta el tono | — | — | 37248992, 12643178, 32872570, 27189025 | La insulina actúa menos en el músculo (GLUT4) y en el hígado (frena menos la producción). Bloqueo con origen en una causa, como la 219 (regla 1) |
| **495** | **Ayuno → Secreción de insulina** | **−** | **Débil (0,25)** | **Días** | **2405701** | **Sin nutrientes ni incretinas la célula β segrega menos, aunque la glucosa apenas baje: con la glucosa mantenida, la insulina bajó igual (regla 4, C7)** |

### Glucagón y contrarregulación

| # | Relación | Signo | Intensidad | Tiempo | PMID | Por qué |
| --- | --- | --- | --- | --- | --- | --- |
| 411 | Glucemia → Glucagón | − | Moderada | Minutos | 24367972, 12766131 | La glucosa baja sube el glucagón, primera hormona que corrige la hipoglucemia; la alta lo frena. **La modula la 402: sin célula β, ni una cosa ni otra** (regla 6) |
| 412 | Secreción de insulina → Glucagón | − | Moderada | Minutos | 24367972, 16876586, 29412832, **25177371** | La insulina del propio islote frena la célula α. Sin célula β (tipo 1), glucagón sin freno y sin respuesta a la hipoglucemia. Sale de la secreción, no de la insulina en sangre: la inyectada no hace de señal (G6) |
| **496** | **Resistencia a la insulina ⊘ 412** | **bloquea (0,5), corta el tono** | — | — | **25177371** | **La célula α también resiste a la insulina del islote: glucagón «inadecuadamente normal» en la tipo 2 (regla 6, C12, P6). La G3 ajusta el máximo entre 0,3 y 0,5** |
| 413 | Adrenalina → Glucagón | + | Débil | Minutos | **6841561**, 29563152 (células α de ratón y humanas) | La adrenalina amplifica la secreción de glucagón (en personas, Beard 1983); la glucosa alta tapa ese efecto, que es lo que el modelo hace con la 411. Débil: la frase habla de amplificar, no de disparar (C18) |
| 414 | Glucemia → Adrenalina | − (solo por debajo de **−0,15**) | Fuerte | Minutos | 23506375, 12766131, 2767340, **8447379** | Tercera defensa contra la hipoglucemia; se vuelve crítica cuando falta el glucagón. Da los síntomas adrenérgicos que avisan (G6). **Umbral en −0,15, el corte de hipoglucemia del mapa** (regla 7, C15) |

### Hígado

| # | Relación | Signo | Intensidad | Tiempo | PMID | Por qué |
| --- | --- | --- | --- | --- | --- | --- |
| 415 | Insulina → Glucogenólisis | − | Fuerte | Minutos | 9502760, 8550823 | La insulina frena la salida neta de glucosa del glucógeno; tras una comida la producción hepática se suprime en media hora |
| 416 | Glucagón → Glucogenólisis | + | Fuerte | Minutos | 12626323 | El glucagón saca glucosa del glucógeno y frena su síntesis |
| 417 | Adrenalina → Glucogenólisis | + | Débil | Minutos | 10855527, 9781319 | La adrenalina sube la producción hepática; en las personas, su efecto directo es pequeño (sobre todo a través del glucagón y de la insulina que frena) |
| 418 | Glucógeno → Glucogenólisis | + | Fuerte (1,2) | Minutos | 8203517 | El glucógeno regula su propia salida: cuanto más hay, más se rompe. Cierra el acumulador (sin ella no hay equilibrio) |
| 419 | Glucógeno ⊗ 416 y 417 | modula (+1, solo por debajo de 0) | — | — | 404888 (en babuinos), 8203517, **27797928** | Con el glucógeno vacío, ni el glucagón ni la adrenalina sacan glucosa de él. **En personas, indirecto: tras una dieta con pocos hidratos el glucagón sube la glucosa la mitad (C19)**. Que module también la 415 es un **supuesto sin artículo pendiente de Edu (C13): no entra** |
| 420 | Insulina → Glucógeno | + | **1,8 (moderada × 3)** | Días | 11237214 | La insulina llena el depósito: con la tipo 1 mal controlada el hígado guarda un 30 % de lo normal. **Ritmo × 3 (C8)** |
| 421 | Glucogenólisis → Glucógeno | − | **3 (fuerte × 3)** | Días | 11237214, 32157774, **1948033** | Lo que sale vacía el depósito: en el ayuno el glucógeno baja de forma lineal y a los dos o tres días está casi vacío (la gluconeogénesis pone el 64 %, el 82 % y el 96 % de la glucosa). **Ritmo × 3 (C8)** |
| 422 | Insulina → Gluconeogénesis | − | Moderada | Minutos | 24692138 | La insulina frena la gluconeogénesis; el glucagón la contrarresta |
| 423 | Glucagón → Gluconeogénesis | + | Fuerte | Minutos | 12626323 | El glucagón sube la gluconeogénesis |
| 424 | Cortisol → Gluconeogénesis | + | Moderada | Minutos (el cortisol ya llega en «Horas») | 26215992, 41621661 | Los glucocorticoides inducen las enzimas de la gluconeogénesis |
| 426 | Producción hepática → Glucemia | + | Fuerte | Minutos | 26549348 | La glucemia es el equilibrio entre la producción endógena y la captación; el exceso de producción es la mayor causa de la glucosa alta en ayunas de la tipo 2. No subir por encima de 1,2 sin los tests de convergencia y de banda (C17) |
| **492** | **Lipólisis → Gluconeogénesis** | **+** | **Débil-moderada (0,4)** | **Minutos** | **9399959** | **La grasa que se rompe alimenta la gluconeogénesis (glicerol, y los ácidos grasos como energía); es la «puerta única» por la que la insulina frena al hígado desde fuera. Sostiene el relevo del glucógeno en el ayuno y en la tipo 1 (C9)** |

### Músculo

| # | Relación | Signo | Intensidad | Tiempo | PMID | Por qué |
| --- | --- | --- | --- | --- | --- | --- |
| 427 | Insulina → Captación muscular | + | Fuerte | Minutos | 37248992 | La insulina lleva el GLUT4 a la membrana |
| 428 | Glucemia → Captación muscular | + | Débil | Minutos | 12643178 | Captación por la propia glucosa: si falla la de la insulina, la glucosa sube hasta que la compensa |
| 429 | Captación muscular → Glucemia | − | Fuerte | Minutos | 17403369 | La entrada en el músculo es lo que más baja la glucosa tras una comida. No subir por encima de 1,2 sin los tests de convergencia y de banda (C17) |
| 430 | Cortisol → Captación muscular | − | Moderada | Minutos (el cortisol ya llega en «Horas») | 26215992 | Los glucocorticoides antagonizan la insulina en el músculo y la grasa: resistencia e hiperglucemia. Suma, no bloqueo (P7): el cortisol no hace al hígado resistente, solo empuja la gluconeogénesis |

### Comida, ayuno y riñón

| # | Relación | Signo | Intensidad | Tiempo | PMID | Por qué |
| --- | --- | --- | --- | --- | --- | --- |
| 425 | **Ayuno** → Lipólisis | **+** | **Débil-moderada (0,4)** | Días | 2405701, 24692138 | En el ayuno sube la lipólisis aunque la glucosa no baje: lo que el ayuno añade además de bajar la insulina (495) (regla 4) |
| 431 | **Comida rica en hidratos** → Glucemia | + | **1,6** | Minutos, **`hasta: 'minutos'`** | 3524617 | La glucosa absorbida de la comida; el sano la mantiene entre 70 y 130 mg/dL. **Regla: glucemia del sano tras comer ≤ +0,3, por debajo del umbral del riñón** (regla 7, C15) |
| 432 | **Ayuno** → Glucógeno | **−** | **1,8 (moderada × 3)** | Días | 8550823, 32157774 | El ayuno deja de llenar el glucógeno. **Pierde el lado de la comida** (C1): en «minutos» el acumulador no se mueve, y lo que llena el depósito tras comer ya lo hace la insulina (420) |
| 433 | Glucemia → Glucosuria | + (solo por encima de 0,4) | Fuerte | Minutos | 27878313, 33190567, 31197753 | Por encima del umbral de reabsorción (unos 180 mg/dL en el sano; más alto en la tipo 2), lo filtrado de más sale por la orina |
| 434 | TFG ⊗ 433 | modula (+0,6) | — | — | 27878313, 26511213 | La glucosuria depende de lo filtrado: la válvula funciona mientras se mantenga la filtración |
| 435 | Glucosuria → Glucemia | − | Moderada | Minutos | 27878313, 33190567 | La glucosa que se pierde por la orina baja la glucemia: válvula de seguridad contra la hiperglucemia extrema |

### Grasa, cetonas y ácido-base

| # | Relación | Signo | Intensidad | Tiempo | PMID | Por qué |
| --- | --- | --- | --- | --- | --- | --- |
| 436 | Insulina → Lipólisis | − (solo por debajo de −0,3) | Fuerte (1,5) | Minutos | 22474039, 8741810, 17161228, 6122545 | Sin insulina, el tejido adiposo suelta ácidos grasos; la lipólisis se frena con muy poca insulina (regla 2). Regla de la G3: lipólisis del caso 4 ≥ la del caso 3 + 0,25 (C14) |
| **494** | **Insulina → Lipólisis (lado de arriba)** | **− (solo por encima de 0; `intensidadNegativa: 0`)** | **Moderada (0,6)** | **Minutos** | **22474039, 6122545** | **La lipólisis es muy sensible a pequeñas subidas de insulina: tras comer, o con la insulina del tratamiento, los ácidos grasos caen. Dos relaciones sobre el mismo par (436 y 494) porque una sola no puede tener umbral negativo y lado positivo; la G2 comprueba que las fichas y `npm run fuentes` lo llevan bien (C10)** |
| **493** | **Resistencia a la insulina ⊘ 494** | **bloquea (0,5), corta el tono** | — | — | **22474039** | **En la resistencia la grasa también responde menos, y la hiperinsulinemia lo compensa justo. No bloquea la 436: daría cetosis en la resistencia sola (C11)** |
| 437 | Adrenalina → Lipólisis | + | Moderada | Minutos | 10855527, 8896990 | Las catecolaminas activan la lipólisis; su efecto cetogénico es solo a través de ella |
| 438 | Lipólisis → Cetogénesis | + | **Moderada (0,6)** | Minutos | 24692138, 8896990 | Más ácidos grasos en el hígado, más cuerpos cetónicos: por masa y porque se desvían hacia la cetogénesis. **Baja de fuerte a moderada: la cetogénesis pide grasa y hígado abierto (C16)** |
| 439 | Glucagón → Cetogénesis | + | Moderada (0,6) | Minutos | 6122545, 8896990, 42340294 | El glucagón es la hormona principal que abre la oxidación de los ácidos grasos en el hígado; lo que manda es la relación insulina/glucagón |
| 440 | Insulina → Cetogénesis | − | **Moderada (0,6)** | Minutos | **6122545** | La insulina sube el malonil-CoA, frena la carnitina aciltransferasa I y revierte la cetogénesis. **Matiz (8896990, ya no como fuente):** en las personas, una subida corta de insulina no la frena directamente; el efecto es sobre todo por los ácidos grasos (436 y 494). **Sale de «Respaldo débil» (C16, C20)** |
| 441 | Cetogénesis → Cetonas | + | Fuerte | **«Horas»** | 42340294, 6122545 | Acetoacetato, β-hidroxibutirato y acetona se acumulan en horas (regla 3). En la sesión de ejercicio, congelada (C42) |
| 442 | Cetonas → Bicarbonato | − (solo por encima de **0,5**) | **3** | Minutos | 42340294, 20308999 | Los cetoácidos consumen bicarbonato: la cetosis del ayuno no acidifica; la de la cetoacidosis, mucho. **Umbral por encima de las cetonas del ayuno e intensidad alta: bicarbonato del ayuno «=» en «días», el de la tipo 1 ≤ −0,5 (C14)** |
| 443 | Lactato → Bicarbonato | − (solo por encima de 0,4) | Fuerte | Minutos | 20308999 | Acidosis láctica (G6 con metformina, G7 con el esfuerzo intenso). **No se alcanza en la G1** (lactato del estrés ≈ +0,22): un test lo dice, para que la G3 no lo cambie sin querer (P13) |
| 444 | Adrenalina → Lactato | + | Débil | Minutos | 24703052 | El lactato del estrés es sobre todo producción aeróbica por estímulo adrenérgico, no falta de oxígeno |
| 445 | Insulina → Potasio | − | Débil | Minutos | 6111930, 2509198 | La insulina mete el potasio en el hígado y el músculo: sin insulina el potasio de la sangre es normal o alto aunque falte en el cuerpo (G6: al tratar, baja) |
| 446 | Glucemia → HbA1c | + | Fuerte | **Estable** | 18540046 | La HbA1c mide la glucemia crónica: la media de los 3 meses anteriores |

### Estrés y corticoides

| # | Relación | Signo | Intensidad | Tiempo | PMID | Por qué |
| --- | --- | --- | --- | --- | --- | --- |
| 447 | Estrés agudo → Adrenalina | + | Fuerte | Minutos | **40317019, 19465235, 40757696** | La respuesta al estrés es neuroendocrina y simpática; la hiperglucemia de estrés cede cuando pasa la enfermedad (C21: la revisión de anestesia, la última) |
| 448 | Estrés agudo → Cortisol | + | Moderada | **«Horas»** | 20053534, 40317019 | Sube el cortisol (con la ACTH, la adrenalina y la noradrenalina); su efecto sobre la glucosa tarda horas |
| 449 | Corticoides → Cortisol | + | Fuerte | **«Horas»** | 41621661, 26215992 | La hiperglucemia de los corticoides es frecuente también en personas sin diabetes previa (dato en pacientes con cáncer, C21); sus mecanismos: resistencia, gluconeogénesis y célula β |

### Reutilizadas

| # | Relación | Signo | Intensidad | Tiempo | PMID | Por qué (en este tema) |
| --- | --- | --- | --- | --- | --- | --- |
| 41 | Enfermedad renal → TFG | − | Fuerte | Estable | (los de la 41) | Reutilizada tal cual, como en la IC |
| 45 | TFG → Creatinina | − (umbral −0,3) | Fuerte | Días | (los de la 45) | Igual |
| 203\* | Glucosuria → Diuresis | + | Moderada (sin umbral: la glucosuria ya lo lleva) | Minutos | 9398128, 2509198 | **Con asterisco**: en la natremia sale de la rueda «Hiperglucemia»; aquí, de la glucosuria. La glucosa en la orina arrastra agua (diuresis osmótica) y la poliuria cede al bajar la glucosa hacia el umbral |
| 209\* | Glucemia → Natremia | − (solo por encima de 0,4) | 0,45 | Minutos | 10225241 (la frase de la 209) | **Con asterisco**: de la rueda «Hiperglucemia» a la salida «Glucemia». La glucosa saca agua de las células y diluye el sodio; con el umbral, la glucemia de una comida no la mueve |
| 211\* | Glucemia → Osmolaridad plasmática | + (solo por encima de 0,4) | Fuerte | Minutos | 32984372 (la frase de la 211) | **Con asterisco**: ídem. La glucosa alta sube la tonicidad |
| 9 | Osmolaridad → Sed | + | Fuerte | Minutos | (los de la 9); en la ficha, 35254878 | Polidipsia: con la poliuria y la pérdida de peso, los síntomas de la tipo 1 al debut |

**Cuentas:** 54 nuevas (401–449 y 492–496: 48 de suma, 3 `modula` y 3 `bloquea`; tabla de abajo) y 6 reutilizadas (9, 41, 45, 203\*, 209\*, 211\*): **60 relaciones**. Las 3 con asterisco cambian el origen de la rueda «Hiperglucemia» de la natremia por un nodo calculado de este tema. La 425 va fuera de su bloque (en «Comida, ayuno y riñón»): entró con el prototipo; la 492 y la 495, en el bloque de su órgano.

| Tipo | Relaciones nuevas | Cuántas |
| --- | --- | --- |
| Suma | 401, 403–409, 411–418, 420–433, 435–449, 492, 494, 495 | 48 |
| Modula | 402 (sobre 403, 404, 405 y 411), 419 (sobre 416 y 417), 434 | 3 |
| Bloquea | 410 (415, 422, 427), 493 (494), 496 (412) | 3 |

### Relaciones de reserva (490–499)

| # | Estado | Relación | PMID | Para qué |
| --- | --- | --- | --- | --- |
| 490 | Candidata (no entra) | Glucemia → Glucogenólisis (−): autorregulación hepática | 9502760, 9781319 | Si la producción hepática no se frena bastante con la glucosa alta (caso 2) |
| 491 | Candidata (no entra) | Adrenalina → Potasio (−) | 6111930 | Hipopotasemia del estrés (20053534) y, en la G6–G7, del salbutamol o el esfuerzo |
| 492 | **Entra** (C9) | Lipólisis → Gluconeogénesis (+) | 9399959 | Ver «Hígado» |
| 493 | **Entra con otro destino** (C11) | Resistencia a la insulina ⊘ 494 (antes, ⊘ 436) | 22474039 | Ver «Grasa, cetonas y ácido-base» |
| 494 | **Entra** (C10) | Insulina → Lipólisis, lado de arriba | 22474039, 6122545 | Ver «Grasa, cetonas y ácido-base» |
| 495 | **Entra** (C7) | Ayuno → Secreción de insulina (−) | 2405701 | Ver «Páncreas e insulina» |
| 496 | **Entra** (C12) | Resistencia a la insulina ⊘ 412 | 25177371 | Ver «Glucagón y contrarregulación» |
| 497–499 | Libres | — | — | Para la G3. Después, 500–519 |

### Relaciones que no pasan a este tema

| # | Relación | Por qué no |
| --- | --- | --- |
| 51, 52, 53, 23, 79 | Simpático → frecuencia, contractilidad, resistencia, renina, β2 | El tema no tiene corazón ni vasos: la adrenalina solo actúa sobre el combustible |
| 94 | Sesión aeróbica → Simpático | Entra en la G7, con el ejercicio |
| 355 | iSGLT2 → Reabsorción de Na | Entra o no en la G6; este tema no tiene sodio corporal |
| 203, 209, 211 sin asterisco, 231, 234 | Hiperglucemia → diuresis, natremia, osmolaridad, reabsorción de Na, sodio urinario | La hiperglucemia es aquí una salida; las tres primeras pasan con asterisco; la 231 y la 234 piden el sodio corporal, que no está (P9) |
| 8, 11, 16 y el resto del agua | ADH, acuaporinas | Sin balance de agua en la G1 (P9) |

## Respaldo débil (para Edu)

No hay relaciones nuevas sin frase. Quedan dos con respaldo más flojo (C23):

| # | Respaldo | Qué se hace |
| --- | --- | --- |
| 419 | Glucógeno ⊗ glucagón y adrenalina: la frase directa es en babuinos (404888); en personas, que el glucógeno regula su propia salida (8203517) y, **indirecto**, que tras una semana con pocos hidratos el glucagón sube la glucosa la mitad en la tipo 1 (27797928: el resumen no mide el glucógeno) | Entra (P11: no se quita; sin ella el glucagón sacaría glucosa de un depósito vacío) |
| 405 | Adrenalina ⊣ secreción: estudios en ratones (36387857, 28028077) y una revisión en personas (10855527) | Entra moderada |

Salen de esta lista la **413**, que gana una fuente en personas (6841561, C18), y la **440**, que se cita solo con el artículo que la apoya (6122545) y pasa a moderada (C16, C20).

## Supuestos pendientes de validar por Edu (sin artículo propio)

No entran en el modelo. Mientras Edu no decida, se aplica la alternativa.

| # | Supuesto | Por qué se propuso | Qué se aplica mientras tanto |
| --- | --- | --- | --- |
| ~~C13~~ | **Retirado en la G3c** (G3 de `revision-g3-fable.md`): el glucógeno del caso 4 en estado estable queda en −0,56 sin él y su tope se quitó en la G3. **La 419 modula también la 415**: con el depósito vacío, la falta de insulina tampoco saca glucosa del glucógeno | Sin ella, en el caso 4 en estado estable la glucogenólisis se sostiene por una insulina que falta sobre un depósito que no existe (glucógeno −0,89). En la prueba de Fable, con ella el glucógeno quedaba en −0,65 y el tope del caso 4 dejaba de hacer falta. Es la misma idea de la 419, con sus mismas frases (8203517, 404888), aplicada a una relación más, sin frase propia | La 419 modula solo la 416 y la 417, y el **caso 4 en estado estable mantiene el tope declarado del glucógeno** (alternativa de C13) |
| C40 | **Insulina → Glucagón (−, débil)**: la insulina que llega por la sangre también frena la célula α, menos que la del islote | En la G6 la tipo 1 tratada queda con el glucagón fijo, haga lo que haga la insulina inyectada, y la hipoglucemia no sale más honda que en el sano a igualdad de insulina. **No tiene fuente buscada** | Nada en la G1 (es de la G6). En la G6 solo entra si se encuentra una frase cotejada y Edu la valida; si no, se acepta como límite y la tipo 1 tratada se compara consigo misma con y sin respuesta del glucagón, no con el sano |

## Frases de los artículos nuevos

**Método de cotejo (28 nov 2026).** Cada frase se buscó con E-utilities (`efetch` de PubMed; si no estaba en el resumen, `elink` a PubMed Central y `efetch` del texto completo, con el cuerpo de `cuerpoPmc`) y se comparó con `esta` después de normalizar el XML con `normalizarXml` y la frase con `normalizarFrase`, las tres funciones de `scripts/cotejo.ts`, igual que `npm run cotejar`. El script desechable (`/tmp/claude-0/g1s/cotejar-g1.mts`, fuera del repositorio) leyó las frases de esta tabla, la de las añadidas por la revisión de Fable y la de candidatos de la G6–G8 (resultado de la v0.2 en «Comprobación de las frases», al final del documento). Al construir (G2) pasan a la bibliografía común con su cita Vancouver y `npm run cotejar -- glucemia` las repite.

| PMID | Artículo | Frase | Relaciones |
| --- | --- | --- | --- |
| 40734585 | Aamodt y Powers, Type 1 diabetes (Diabetes Obes Metab 2025) | «Type 1 diabetes is characterised by the autoimmune destruction of pancreatic β-cells, leading to an absolute or near-absolute insulin deficiency.» | 401 |
| 32872570 | Galicia-Garcia et al., Pathophysiology of T2DM (Int J Mol Sci 2020) | «is caused by a combination of two primary factors: defective insulin secretion by pancreatic β-cells and the inability of insulin-sensitive tissues to respond appropriately to insulin.» | 401, 410 |
| 27189025 | DeFronzo et al., Type 2 diabetes mellitus (Nat Rev Dis Primers 2015) | «Insulin resistance and impaired insulin secretion remain the core defects in T2DM» | 401, 410, caso 7 |
| 33398164 | Campbell y Newgard, Islet cell function (Nat Rev Mol Cell Biol 2021) | «Glucose stimulates insulin secretion from β-cells in a bi-modal fashion» · «which is driven by the combined lesions of impaired insulin action and a loss of the normal insulin secretion response to glucose.» | 403, 402 |
| 29364588 | Nauck y Meier, Incretin hormones (Diabetes Obes Metab 2018) | «Incretin hormones are gut peptides that are secreted after nutrient intake and stimulate insulin secretion together with hyperglycaemia.» · «Together, they are responsible for the incretin effect: a two- to three-fold higher insulin secretory response to oral as compared to intravenous glucose administration.» | 404 |
| 26876794 | Nauck y Meier, The incretin effect (Lancet Diabetes Endocrinol 2016) | «The incretin effect describes the phenomenon whereby oral glucose elicits higher insulin secretory responses than does intravenous glucose, despite inducing similar levels of glycaemia, in healthy individuals.» · «This effect, which is uniformly defective in patients with type 2 diabetes, is mediated by the gut-derived incretin hormones glucose-dependent insulinotropic polypeptide (GIP) and glucagon-like peptide-1 (GLP-1).» | 404, 402 |
| 36387857 | Sluga et al., Adrenaline and beta cells (Front Endocrinol 2022; en ratones) | «Adrenaline inhibits insulin secretion from pancreatic beta cells to allow an organism to cover immediate energy needs by unlocking internal nutrient reserves.» | 405 |
| 28028077 | Ito et al., α2A-adrenoceptor tones (Diabetes 2017; en ratones) | «physiological concentrations of adrenaline strongly suppressed glucose-induced and incretin-potentiated cAMP production and insulin secretion» | 405 |
| 10855527 | Nonogaki, Sympathetic regulation of glucose and fat (Diabetologia 2000) | «Epinephrine increases hepatic glucose production and inhibits insulin secretion and the glucose uptake by tissues that is induced by insulin.» · «Additionally, catecholamines can increase thermogenesis and lipolysis, leading to increased energy expenditure and decreased fat stores.» | 405, 417, 437 |
| 15919785 | Meier et al., Hepatic insulin extraction (Diabetes 2005) | «In conclusion, in humans, approximately 80% of insulin is extracted during the first liver passage.» | 406 |
| 29752425 | Asare-Bediako et al., First-pass hepatic insulin extraction (Diabetes 2018) | «Although the β-cells secrete insulin, the liver, with its first-pass insulin extraction (FPE), regulates the amount of insulin allowed into circulation for action on target tissues.» | 406 |
| 6389240 | Rabkin et al., Renal metabolism of insulin (Diabetologia 1984) | «Impairment of the renal clearance of insulin prolongs the half-life of circulating insulin by a number of mechanisms and often results in a decrease in the insulin requirement of diabetic patients.» | 407 |
| 1101090 | Rubenstein et al., Insulin and the kidney (Nephron 1975) | «In diabetic patients, progressive renal disease is accompanied by decreasing insulin requirements.» | 407 |
| 32455432 | Galindo et al., Glycemic management in advanced CKD (Endocr Rev 2020) | «Risk of hypoglycemia is increased by failure of kidney gluconeogenesis, impaired insulin clearance by the kidney, defective insulin degradation due to uremia» · «Assessment of glycemia by glycated hemoglobin (HbA1c) is hampered by a variety of CKD-associated conditions that can bias the measure either to the low or high range.» | 407, caso 14, G-E6, G6 |
| 27196896 | Saisho, C-peptide as a marker of β cell function (Int J Mol Sci 2016) | «C-peptide is secreted from pancreatic β cells at an equimolar ratio to insulin.» · «Since, in contrast to insulin, C-peptide is not extracted by the liver and other organs, C-peptide reflects endogenous insulin secretion more accurately than insulin.» | 408, G6 |
| 26615015 | Otto-Buczkowska, Clinical utility of C-peptide (Pediatr Endocrinol Diabetes Metab 2015) | «An important clinical role of C-peptide is differentiating between type 1 and type 2 diabetes.» | 408, G-E1 |
| 477046 | Ramirez et al., C-peptide in renal failure (Clin Nephrol 1979) | «We have demonstrated persistently elevated serum C-peptide concentrations in patients with chronic renal failure on chronic hemodialysis.» · «These observations suggest the existence of a defect in the renal clearance of C-peptide although an abnormality in C-peptide secretion cannot be excluded.» | 409, G-E9 |
| 37248992 | van Gerwen et al., Insulin signalling and GLUT4 (Biochem Soc Trans 2023) | «Insulin promotes glucose uptake into these tissues by triggering a protein phosphorylation signalling cascade, which converges on multiple trafficking processes to deliver the glucose transporter GLUT4 to the cell surface.» · «Impaired insulin-stimulated GLUT4 translocation in these tissues underlies insulin resistance, which is a major risk factor for type 2 diabetes and other metabolic diseases.» | 427, 410 |
| 12643178 | Beck-Nielsen et al., Hepatic glucose production in T2DM (Curr Diab Rep 2002) | «Suppression of HGP by insulin shows a rightward shift of the dose response curve (reduced insulin sensitivity) but normal maximal suppression (no maximum velocity defect).» · «Plasma glucose continues to rise until glucose-mediated glucose uptake compensates completely for the reduction in insulin-mediated glucose uptake.» | 410, 428 |
| 22474039 | Conte et al., Multiorgan insulin sensitivity (Diabetes Care 2012) | «Endogenous glucose production and adipose tissue lipolytic rate are both very sensitive to small increases in circulating insulin, whereas stimulation of muscle glucose uptake is minimal until high physiological plasma insulin concentrations are reached.» · «Hyperinsulinemia within the normal physiological range can compensate for both liver and adipose tissue insulin resistance, but not skeletal muscle insulin resistance, in obese people who have normal glucose tolerance.» | 436, 494, 493, 410, caso 6 |
| 8741810 | Krentz y Nattrass, Low-dose insulin infusion (Diabet Med 1996) | «adipocyte lipolysis which are maximally inhibited by insulin concentrations within the low-physiological range.» | 436 |
| 17161228 | Jensen y Nielsen, Insulin and FFA kinetics (Metabolism 2007) | «FFA release is exquisitely sensitive to insulin» | 436 |
| 24367972 | Gylfe y Gilon, Glucose regulation of glucagon (Diabetes Res Clin Pract 2014) | «Glucagon secreted by pancreatic α-cells is the major hyperglycemic hormone correcting acute hypoglycaemia (glucose counterregulation).» · «During hyperglycaemia, when secretion from β- and δ-cells is stimulated, paracrine inhibitory factors generate pulsatile glucagon release in opposite phase to pulsatile release of insulin and somatostatin.» | 411, 412 |
| 12766131 | Cryer et al., Hypoglycemia in diabetes (Diabetes Care 2003) | «Decrements in insulin, increments in glucagon, and, absent the latter, increments in epinephrine stand high in the hierarchy of redundant glucose counterregulatory factors that normally prevent or rapidly correct hypoglycemia.» · «In insulin-deficient diabetes (exogenous) insulin levels do not decrease as glucose levels fall, and the combination of deficient glucagon and epinephrine responses causes defective glucose counterregulation.» | 411, 414, G-E10, G6 |
| 16876586 | Cryer, Hypoglycemia: pathophysiological mechanisms (Prog Brain Res 2006) | «Loss of the glucagon response, a key feature of defective glucose counterregulation, is plausibly attributed to insulin deficiency, specifically loss of the decrement in intraislet insulin that normally signals glucagon secretion as glucose levels fall.» | 412, G-E8 |
| 29412832 | Yosten, Alpha cell dysfunction in T1D (Peptides 2018) | «this progressive disease is also associated with dysfunction of the alpha cell component of the islet, which can exacerbate hyperglycemia due to paradoxical hyperglucagonemia or lead to severe hypoglycemia as a result of failed counterregulation.» | 412, caso 4, G-E8 |
| 29563152 | Hamilton et al., Adrenaline stimulates glucagon (Diabetes 2018) | «Adrenaline is a powerful stimulus of glucagon secretion.» | 413 |
| 23506375 | Oyer, The science of hypoglycemia (Curr Diabetes Rev 2013) | «In T1DM and advanced T2DM, the third defense against hypoglycemia is increase in adrenomedullary sympathoadrenal epinephrine secretion, which is also compromised, causing the syndrome of defective glucose counterregulation.» | 414, G6 |
| 2767340 | Cryer et al., Hypoglycemia in IDDM (Diabetes 1989) | «Among the latter, glucagon plays a primary role initially, whereas epinephrine is not critical, although it becomes critical when glucagon is deficient.» | 414 |
| 9502760 | Petersen et al., Glucose and insulin inhibit hepatic glycogenolysis (J Clin Invest 1998) | «(b) hyperinsulinemia, per se, inhibits net hepatic glycogenolysis primarily through stimulation of glycogen synthase flux;» · «(a) hyperglycemia, per se, inhibits net hepatic glycogenolysis primarily through inhibition of glycogen phosphorylase flux;» | 415, 490 |
| 8550823 | Taylor et al., Liver glycogen after a mixed meal (J Clin Invest 1996) | «Hepatic glucose output was completely suppressed within 30 min of the meal.» · «This pattern of change mirrored precisely the plasma glucagon/insulin ratio.» · «After the liquid mixed meal, liver glycogen concentration rose from 207 +/- 22 to 316 +/- 19 mmol/liter at an average rate of 0.34 mmol/liter per min and peaked at 318 +/- 31 min, falling rapidly thereafter (0.26 mmol/liter per min).» | 415, 432, caso 2 |
| 12626323 | Jiang y Zhang, Glucagon and glucose metabolism (Am J Physiol Endocrinol Metab 2003) | «To increase blood glucose, glucagon promotes hepatic glucose output by increasing glycogenolysis and gluconeogenesis and by decreasing glycogenesis and glycolysis in a concerted fashion via multiple mechanisms.» | 416, 423 |
| 9781319 | Kjaer, Hepatic glucose production during exercise (Adv Exp Med Biol 1998) | «Hepatic glucose production increases during exercise as a sum of liver glycogenolysis and gluconeogenesis.» · «epinephrine has a minor stimulating effect on hepatic glucose mobilization during intense exercise.» · «A rise in blood glucose directly inhibits hepatic glucose production, whereas a decline in blood glucose enhances liver glucose production via release of glucoregulatory hormones.» · «A decline in plasma insulin is important for the rise in glucose production during exercise in a variety of species» | Nodo `phg`, 417, 490, G7 |
| 8203517 | Magnusson et al., Liver glycogen turnover (Am J Physiol 1994) | «The results indicate that glycogen may regulate its rate of breakdown and that liver glycogen turnover may be an important factor in limiting the accumulation of liver glycogen in humans.» | 418, 419 |
| 404888 | Chideckel et al., Glucagon and epinephrine (Am J Physiol 1977; en babuinos) | «In the glycogen-depleted 65-h fasted animals, there was attenuation of the early glucose rise, with glucose reaching a maximum level at 100-120 min.» | 419 |
| 11237214 | Roden et al., NMR studies of hepatic glucose metabolism (Recent Prog Horm Res 2001) | «Monitoring of liver glycogen in real-time mode has demonstrated that glycogen concentrations decrease linearly and that net hepatic glycogenolysis contributes only about 50 percent to glucose production during the early period of a fast.» · «During mixed-meal ingestion, poorly controlled type 1 diabetic patients synthesize only about 30 percent of the glycogen stored in livers of nondiabetic humans studied under similar conditions.» · «In patients with poorly controlled type 2 diabetes, fasting hyperglycemia can be attributed mainly to increased rates of endogenous glucose production, which was found by 13C NMR to be due to increased rates of gluconeogenesis.» | 421, nodo `phg`, 420, caso 7 |
| 32157774 | Iwayama et al., Diurnal variation of liver glycogen (NMR Biomed 2020) | «glycogen in the liver serves as a glucose reserve to maintain normal blood glucose levels in the body, even during the sleep state.» | 421, 432 |
| 10070020 | Petersen et al., Glycogenolysis and gluconeogenesis in cirrhosis (Am J Physiol 1999) | «Net hepatic glycogenolysis was 3.5-fold lower in the cirrhotic subjects (P = 0.01) and accounted for only 13 +/- 6% of glucose production compared with 40 +/- 10% (P = 0.03) in the control subjects.» | Nodo `phg`, G-E12 |
| 24692138 | Rui, Energy metabolism in the liver (Compr Physiol 2014) | «In the fasted state, the liver secretes glucose through both glycogenolysis and gluconeogenesis.» · «During pronged fasting, hepatic gluconeogenesis is the primary source for endogenous glucose production.» · «Fasting also promotes lipolysis in adipose tissue, resulting in release of nonesterified fatty acids which are converted into ketone bodies in hepatic mitochondria though β-oxidation and ketogenesis.» · «Insulin stimulates glycolysis and lipogenesis but suppresses gluconeogenesis, and glucagon counteracts insulin action.» | Nodo `phg`, caso 3, 425, 438, 422, G-E12 |
| 26215992 | Kuo et al., Glucose homeostasis and glucocorticoids (Adv Exp Med Biol 2015) | «Glucocorticoids promote gluconeogenesis in liver, whereas in skeletal muscle and white adipose tissue they decrease glucose uptake and utilization by antagonizing insulin response.» · «Therefore, excess glucocorticoid exposure causes hyperglycemia and insulin resistance.» | 424, 430, 449 |
| 41621661 | Morikawa et al., Glucocorticoid-induced hyperglycemia (Endocr Pract 2026) | «GCIH is a frequent and often underrecognized complication, even in individuals without preexisting diabetes.» · «Key mechanisms include enhanced insulin resistance, increased hepatic gluconeogenesis, and β-cell dysfunction.» | 449, 424, G-E11 |
| 26549348 | Sharabi et al., Hepatic glucose production (Mol Aspects Med 2015) | «This is achieved through an intricate balance between glucose uptake and endogenous glucose production to maintain constant glucose concentrations.» · «excessive HGP is a major contributor to the hyperglycemia observed in Type 2 diabetes mellitus (T2DM).» | 426, caso 7 |
| 17403369 | Huang y Czech, The GLUT4 glucose transporter (Cell Metab 2007) | «The major cellular mechanism that diminishes blood glucose when carbohydrates are ingested is insulin-stimulated glucose transport into skeletal muscle.» | 429 |
| 3524617 | Levine, Monosaccharides in health and disease (Annu Rev Nutr 1986) | «In healthy persons, glucose homeostasis maintains blood glucose levels between 70 and 130 mg/dl despite perturbations by meals, fasting, and exercise.» · «Dietary complex carbohydrates of various type, including those rich in dietary fiber, which are the cell walls of fruits, vegetables, and cereals, may slow the rate of absorption of glucose from those diets and contribute to a lowering of the postprandial glucose peak.» | 431, G8 |
| 2405701 | Klein et al., Glucose and lipolysis during fasting (Am J Physiol 1990) | «These studies demonstrate that the decline in plasma glucose contributes to, but is not required for, the increase in lipolysis during fasting.» | 425, 495 |
| 27878313 | Vallon y Thomson, Renal glucose reabsorption and SGLT2 (Diabetologia 2017) | «When blood glucose levels increase to the point that the filtered load exceeds this limit, the surplus is excreted in the urine.» · «Thus, the kidney provides a safety valve that can prevent extreme hyperglycaemia as long as glomerular filtration is maintained.» | 433, 434, 435 |
| 33190567 | Gronda et al., Glucose metabolism in the kidney (J Am Heart Assoc 2020) | «In patients with diabetes mellitus, the renal maximum glucose reabsorptive capacity, and the threshold for glucose passage into the urine, are higher and contribute to the hyperglycemic state.» · «The net effects of SGLT2 inhibition are to drive a reduction in plasma glucose levels, improving insulin secretion and sensitivity.» | 433, 435, G-E5 |
| 31197753 | Osaki et al., Renal threshold for glucose in T1DM (Diabetes Ther 2019) | «The renal threshold for glucose reabsorption in patients with T1DM was near the normal range and significantly lower than that in patients with T2DM.» | 433, G-E5 |
| 26511213 | Mondick et al., Empagliflozin and renal glucose reabsorption (Diabetes Obes Metab 2016) | «Urinary glucose excretion (UGE) was described as dependent on renal glucose filtration and reabsorption; splay of the glucose reabsorption/excretion curves was considered.» | 434 |
| 9398128 | Spira et al., Polyuria in poorly controlled diabetes (Am J Kidney Dis 1997) | «Polyuria due to a glucose-induced osmotic diuresis is common in patients with hyperglycemia.» · «This diuresis usually abates when the plasma glucose level approaches its renal threshold; the usual time course is less than 8 hours after commencing therapy.» | 203\* |
| 2509198 | Israel, Diabetic ketoacidosis (Emerg Med Clin North Am 1989) | «Treatment includes replacement of fluid and electrolytes lost through osmotic diuresis.» · «Failure to recognize the magnitude of total-body potassium depletion and to begin replacement despite an initially normal serum potassium level may lead to fatal cardiac arrhythmia.» | 203\*, 445, G6 |
| 35254878 | Syed, Type 1 diabetes mellitus (Ann Intern Med 2022) | «This results in hyperglycemia and ketosis; thus, insulin replacement is vital to management.» · «Symptoms include polyuria, polydipsia, and weight loss.» | Caso 4, 9 (ficha) |
| 6122545 | Foster y McGarry, The regulation of ketogenesis (Ciba Found Symp 1982) | «Ketone bodies accumulate in the plasma in conditions of fasting and uncontrolled diabetes.» · «Insulin deficiency triggers the lipolytic process in adipose tissue with the result that free fatty acids pass into the plasma for uptake by liver and other tissues.» · «Glucagon appears to be the primary hormone involved in the induction of fatty acid oxidation and ketogenesis in the liver.» · «Administration of food after a fast, or of insulin to the diabetic subject, reduces plasma free fatty acid concentrations, increases the liver concentration of malonyl-CoA, inhibits carnitine acyltransferase I and reverses the ketogenic process.» | Caso 3, 436, 494, 439, 440, 441, G-E2 |
| 8896990 | Beylot, Regulation of in vivo ketogenesis (Diabetes Metab 1996) | «An increase in FFA availability augmented KB production not only by a mass effect but also by a diversion of hepatic fatty acid metabolism towards ketogenesis.» · «Glucagon stimulated hepatic ketogenesis, whereas a short-term increase in insulinemia within the physiological range appeared to have no restrictive action.» · «The ketogenic effect of epinephrine and thyroid hormones depended only on their stimulatory action on lipolysis and FFA availability.» | 438, 439, 437; matiz de la 440 (no es su fuente, C20) |
| 42340294 | Palmer y Clegg, Pathophysiology of ketoacidosis (Am J Kidney Dis 2026) | «Common to these disorders is a reduction in the insulin-glucagon ratio signaling a lack of available cellular fuel.» · «This change promotes lipolysis and subsequent hepatic β-oxidation of fatty acids, yielding acetyl-CoA that is converted into ketone bodies (acetoacetate, β-hydroxybutyrate, and acetone).» · «Ketoacidosis is a metabolic state characterized by overproduction and accumulation of ketone bodies (ketoacids), leading to potentially life-threatening drops in blood pH.» · «beginning with the benign state of starvation ketosis.» · «Diabetic ketoacidosis is a severe complication of diabetes mellitus resulting from profound absolute or relative insulin deficiency and counterregulatory hormone excess.» | 439, 441, 442, G-E3, casos 4 y 11 |
| 20308999 | Kraut y Madias, Metabolic acidosis (Nat Rev Nephrol 2010) | «Acute forms of metabolic acidosis most frequently result from the overproduction of organic acids such as ketoacids or lactic acid; by contrast, chronic metabolic acidosis often reflects bicarbonate wasting and/or impaired renal acidification.» | 442, 443 |
| 24703052 | Garcia-Alvarez et al., Stress hyperlactataemia (Lancet Diabetes Endocrinol 2014) | «However, in the past two decades, much evidence has shown that stress hyperlactataemia is actually due to increased aerobic lactate production, with or without decreased lactate clearance.» · «Moreover, this lactate production is associated with and is probably secondary to adrenergic stimulation.» · «An increased blood lactate concentration is common during physiological (exercise) and pathophysiological stress (stress hyperlactataemia).» | 444, G7 |
| 6111930 | Bia y DeFronzo, Extrarenal potassium homeostasis (Am J Physiol 1981) | «Several hormones, including insulin and epinephrine, have been shown to play an important role in the maintenance of normal extrarenal potassium metabolism.» · «These hormones function by enhancing potassium uptake by liver and muscle.» | 445, 491 |
| 18540046 | Nathan et al., A1C and estimated average glucose (Diabetes Care 2008) | «The A1C assay, expressed as the percent of hemoglobin that is glycated, measures chronic glycemia and is widely used to judge the adequacy of diabetes treatment and adjust therapy.» · «A1C levels obtained at the end of 3 months and measured in a central laboratory were compared with the AG levels during the previous 3 months.» | 446, G-E6, G8 |
| 40757696 | Reysner et al., Regional anesthesia and the stress response (Reports 2024) | «The systemic stress response to surgery is a complex physiological process characterized by neuroendocrine, sympathetic, and inflammatory activation.» | 447 |
| 40317019 | Song et al., Stress hyperglycaemic ratio (Cardiovasc Diabetol 2025) | «The development of SIH is characterized by complex interactions among catecholamines, cortisol, and inflammatory mediators such as cytokines, resulting in increased hepatic glucose production and insulin resistance.» | 447, 448, G-E14 |
| 19465235 | Dungan et al., Stress hyperglycaemia (Lancet 2009) | «So-called stress hyperglycaemia is usually defined as hyperglycaemia resolving spontaneously after dissipation of acute illness.» | 447, caso 9 |
| 20053534 | Jakob y Stanga, Perioperative metabolic changes (Nutrition 2010) | «The pathophysiologic changes include increased oxygen consumption and energy expenditure; increased secretion of adrenocorticotrophic hormone, cortisol, epinephrine, norepinephrine, insulin, and growth hormone; and decreased total tri-iodothyronine levels.» · «Easily measurable metabolic consequences of these changes include hyperglycemia, hyperlactatemia, increased aspartate, glutamate and free fatty acid concentrations, hypokalemia, increased production of inflammatory cytokines, and increased consumption of complement and adhesion molecules.» | 448, caso 9, 491 |
| 8287639 | Brandi et al., Insulin resistance of stress (Clin Sci 1993) | «Stress is associated with a severe, yet reversible, form of insulin resistance.» | Caso 10, G-E14 |
| 15561905 | Weir y Bonner-Weir, Five stages of beta-cell dysfunction (Diabetes 2004) | «Stage 1 is compensation: insulin secretion increases to maintain normoglycemia in the face of insulin resistance and/or decreasing beta-cell mass.» · «Finally, stage 5 is characterized by severe decompensation representing a profound reduction in beta-cell mass with progression to ketosis.» | Casos 6 y 4, G-E1 |
| 12663459 | Stumvoll et al., Glucose allostasis (Diabetes 2003) | «fasting and postprandial glucose concentrations increase with decreasing M despite normal compensation of AIR.» | Caso 6 |
| 182420 | Cahill, Starvation in man (Clin Endocrinol Metab 1976) | «Ketoacid levels in blood become elevated over the first week, and the brain preferentially uses these instead of glucose.» | Caso 3 |
| 12813917 | Cahill y Veech, Ketoacids? Good medicine? (Trans Am Clin Climatol Assoc 2003) | «D-beta-hydroxybutyrate, the principal "ketone" body in starving man, displaces glucose as the predominating fuel for brain, decreasing the need for glucose synthesis in liver (and kidney) and accordingly spares its precursor, muscle-derived amino acids.» | Caso 3 |
| 15887451 | Stoner, Hyperosmolar hyperglycemic state (Am Fam Physician 2005) | «Hyperosmolar hyperglycemic state is a life-threatening emergency manifested by marked elevation of blood glucose, hyperosmolarity, and little or no ketosis.» | Caso 7, G-E4 |
| 28372715 | Fayfman et al., Hyperglycemic crises (Med Clin North Am 2017) | «DKA is more common in young people with type 1 diabetes and HHS in adult and elderly patients with type 2 diabetes.» | Caso 7, G-E4 |
| 9399959 | Mittelman et al., Indirect effect of insulin on EGP (J Clin Invest 1997) | «We have suggested that this mechanism involves insulin suppression of adipocyte lipolysis, leading to lowered FFA and reduced EGP ("Single Gateway Hypothesis").» | 492 (entra en la v0.2) |

### Añadidas por la revisión de Fable 5.2

Cinco artículos nuevos y dos frases nuevas de uno que ya estaba (2405701): diez frases, cotejadas por Fable y otra vez en la v0.2. Pasan a la bibliografía común en la G2.

| PMID | Artículo | Frase | Relaciones |
| --- | --- | --- | --- |
| 2405701 | Klein et al., Glucose and lipolysis during fasting (Am J Physiol 1990); ya en la tabla de arriba | «When euglycemia was maintained throughout fasting, plasma insulin still declined (P less than 0.05) and lipolytic rates still increased (P less than 0.05).» · «Glucose infusion after 84 h of fasting restored glucose and insulin concentrations and lipolytic rates toward 12-h fasting values.» | 495, 425, caso 3 |
| 25177371 | Godoy-Matos, The role of glucagon on type 2 diabetes at a glance (Diabetol Metab Syndr 2014) | «Inappropriately increased alpha-cell function importantly contributes to hyperglycemia and reflects the loss of tonic restraint normally exerted by high local concentrations of insulin on alpha-cells, possibly as a result of beta-cell failure and alpha-cell insulin resistance» | 496, 412, caso 7 |
| 1948033 | Rothman et al., Hepatic glycogenolysis and gluconeogenesis in fasting humans with 13C NMR (Science 1991) | «Gluconeogenesis accounted for 64 +/- 5% (mean +/- standard error of the mean) of total glucose production during the first 22 hours of fasting.» · «In the subsequent 14-hour and 18-hour periods of the fast, gluconeogenesis accounted for 82 +/- 5% and 96 +/- 1% of total glucose production, respectively.» | Nodo `phg`, 421 (ritmo del glucógeno), G-E12 |
| 6841561 | Beard et al., Modulation of arginine-induced glucagon release by epinephrine and glucose levels in man (J Clin Endocrinol Metab 1983) | «EPI is a dose-dependent amplifier of arginine-induced glucagon secretion in man» · «hyperglycemia suppresses arginine-induced glucagon secretion, potentially masking the stimulation caused by EPI» | 413 |
| 27797928 | Ranjan et al., Low-carbohydrate diet impairs the effect of glucagon (Diabetes Care 2017) | «The LCD reduces the treatment effect of glucagon on mild hypoglycemia.» | 419, G6 (glucagón de rescate) |
| 8447379 | Cryer, Glucose counterregulation: prevention and correction of hypoglycemia in humans (Am J Physiol 1993) | «The first defense against a decrement in plasma glucose is decreased insulin secretion; this occurs with glucose decrements within the physiological range at a glycemic threshold of 4.6 +/- 0.2 mmol/l.» · «Critical glucose counterregulatory systems are activated at glycemic thresholds of approximately 3.8 mmol/l (the level at which brain glucose uptake is first measurably reduced), well above the thresholds for symptoms of hypoglycemia (approximately 3.0 mmol/l)» | 403, 414, cortes del mapa, G6, G8 |

Frases ya cotejadas que sirven para lo nuevo: 22474039 (494 y 493), 6122545 (494 y 440), 9399959 (492), 16876586, 12766131 y 24367972 (402 sobre la 411).

### Candidatos de la G6–G8 con frase ya cotejada

| PMID | Artículo | Frase | Fase |
| --- | --- | --- | --- |
| 27878313 | Vallon y Thomson 2017 | «Through glucosuria, SGLT2 inhibitors reduce body weight and body fat, and shift substrate utilisation from carbohydrates to lipids and, possibly, ketone bodies.» · «their risk of causing hypoglycaemia is low because they naturally stop working when the filtered glucose load falls below» | G6 (iSGLT2) |
| 33190567 | Gronda et al. 2020 | «The administration of SGLT2 inhibitors to patients with diabetes mellitus enhances sodium and glucose excretion, leading to a reduction of the glycosuria threshold and tubular maximal transport of glucose.» | G6 (iSGLT2) |
| 26773926 | DeFronzo et al., Metformin-associated lactic acidosis (Metabolism 2016) | «Metformin, along with other drugs in the biguanide class, increases plasma lactate levels in a plasma concentration-dependent manner by inhibiting mitochondrial respiration predominantly in the liver.» | G6 (metformina) |
| 10683091 | Borghouts y Keizer, Exercise and insulin sensitivity (Int J Sports Med 2000) | «Up to two hours after exercise, glucose uptake is in part elevated due to insulin independent mechanisms, probably involving a contraction-induced increase in the amount of GLUT4 associated with the plasma membrane and T-tubules.» · «However, a single bout of exercise can increase insulin sensitivity for at least 16 h post exercise in healthy as well as NIDDM subjects.» | G7 |
| 9659671 | Stallknecht et al., Lactate in exercise (Scand J Med Sci Sports 1998) | «During exercise lactate is eliminated in liver, heart, and resting and working muscle.» | G7 |
| 15887449 | Trachtenbarg, Diabetic ketoacidosis (Am Fam Physician 2005) | «A diagnosis of diabetic ketoacidosis requires the patient's plasma glucose concentration to be above 250 mg per dL (although it usually is much higher), the pH level to be less than 7.30, and the bicarbonate level to be 18 mEq per L or less.» | G6 (aviso), G8 |

Sin frase todavía (título y año comprobados): 28126459 (Riddell et al., Exercise management in type 1 diabetes: a consensus statement, 2017), 27926890 (Colberg et al., Physical Activity/Exercise and Diabetes, ADA 2016; sin resumen: la G7 lo leerá en PMC), 27042263 y 28099783 (cetoacidosis con iSGLT2), 32897388 (metformina), 33068776 (agonistas de GLP-1), 39052901 (consenso de crisis hiperglucémicas, 2024), 33012641 y 20650471 (hipoglucemia tras el ejercicio).

**Resultado del cotejo de la v0.2:** ver el final del documento («Comprobación de las frases»).

## Comprobación con un prototipo

Antes de entregar la v0.1 se montó tal cual (49 relaciones nuevas, 6 reutilizadas, intensidades de partida de este documento) en un prototipo desechable fuera del repositorio, con el motor real (`simular` de `src/motor/motor.ts`) y los parámetros de partida de la IC (amortiguación 0,15, paso 0,005, horizonte de «días» 0,45). No es una calibración: sirve para separar lo que se arregla con intensidades de lo que no. Converge en todos los casos.

**Lo que cambió el prototipo (ya incorporado en la v0.1):**

| Hallazgo | Antes | Ahora |
| --- | --- | --- |
| La resistencia sola no hacía nada | `modula` de las acciones de la insulina: con la insulina en su tono, todo «=» | `bloquea` que corta el tono (410, regla 1). Resistencia sola: insulina ↑ y glucemia algo ↑, compensada |
| El ayuno no daba cetosis | Glucemia e insulina casi quietas, cetonas «=» | 425, ingesta → lipólisis solo en el ayuno (regla 4). Ayuno en «días»: cetonas +0,47 con glucemia −0,03 |
| La insulina residual daba cetosis | Déficit 0,5: cetonas +0,47 | 436 solo por debajo de −0,3 y fuerte (regla 2): cetonas +0,18, con la glucemia +0,27 |
| Las cetonas subían en minutos (estrés, tipo 1) | 441 de minutos | 441 de «Horas» (regla 3) |
| La glucemia de una comida no subía | 431 a 1: glucemia +0,06 | 431 a 2: glucemia +0,48 (y la tipo 2 tras la misma comida, +0,86) |
| El glucógeno se iba al tope en la tipo 2 | 418 moderada | 418 a 1,2 |
| La natremia bajaba con la glucemia de una comida | 209\* y 211\* sin umbral | Con umbral 0,4 |
| Cortisol | `bloquea` con origen en un mecanismo (no hay precedente) | Suma, cortisol → captación (430): mismo efecto sin uso nuevo del motor (P7) |

**Resultado de la v0.1 con sus intensidades:** 18 de las 372 celdas comprobadas de la tabla de casos de la v0.1 quedan fuera de su flecha. La revisión de Fable reprodujo las mismas 18; varias se resuelven con la estructura de la v0.2 (glucagón de la tipo 2 con la 496; producción hepática de la tipo 1 con el reparto 0,4 y 0,6 y la 492; bicarbonato con la 442 a 3) y otras cambian de flecha:

| Caso | Celda | Espera | Da | Lectura |
| --- | --- | --- | --- | --- |
| 4 (días y estable) | Lipólisis | ↑↑ | ↑ (0,47) | Calibración (436) |
| 4 (días y estable), 11 | Bicarbonato | ↓ o ↓↓ / ↓↓ | = o ↓ (−0,15 a −0,26) | Calibración (442): la cetoacidosis tiene que verse |
| 4 (días y estable), 10 | Natremia | ↓ | = (−0,03 a −0,14) | El umbral 0,4 de la 209\* la quita; calibrar umbral e intensidad |
| 4 (días y estable) | Diuresis | ↑ | = (0,03–0,12) | Calibración (203\*), sigue a la glucosuria |
| 4 (estable) | Glucemia, producción hepática, glucosuria, HbA1c | ↑↑ / ↑ / ↑ / ↑↑ | ↑ / = / = / ↑ | **Margen estrecho**: con el glucógeno vacío baja la glucogenólisis y la gluconeogénesis no lo compensa. Calibrar 423 y el peso de la gluconeogénesis en `phg`, o aceptar que el estado estable de la tipo 1 sin insulina no es real y comprobar solo «días» (P8) |
| 10 | Producción hepática | ↑↑ | ↑ (0,47) | Calibración |
| 7, 14 | Glucagón | = o ↑ | ↓ (−0,20) | **Estructura**: en la tipo 2 el glucagón está inadecuadamente alto; en el modelo la glucosa alta lo frena (411) y la secreción casi normal también (412). Ver P6 |
| 8 | Glucagón | = o ↓ | ↓↓ (−0,68) | Ídem: tras la comida, en la tipo 2, no se frena bien |

Valores del prototipo de la v0.1 en los casos que más enseñan:

| Caso | Glucemia | Insulina | Péptido C | Glucagón | Glucógeno | Cetonas | Bicarbonato | HbA1c |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2. Comida · minutos | +0,48 | +0,61 | +0,61 | −0,61 | 0 | 0 | 0 | 0 |
| 3. Ayuno · días | −0,03 | −0,03 | −0,03 | +0,04 | −0,23 | +0,47 | −0,07 | 0 |
| 3. Ayuno · estable | −0,10 | −0,10 | −0,10 | +0,12 | −0,77 | +0,51 | −0,11 | −0,10 |
| 4. Tipo 1 · días | +0,60 | −0,64 | −0,64 | +0,10 | −0,33 | +0,55 | −0,15 | 0 |
| 5. Insulina residual · estable | +0,27 | −0,34 | −0,34 | +0,05 | −0,47 | +0,18 | 0 | +0,26 |
| 6. Resistencia · estable | +0,29 | +0,27 | +0,27 | −0,33 | +0,11 | −0,27 | 0 | +0,28 |
| 7. Tipo 2 · estable | +0,39 | −0,03 | −0,03 | −0,22 | −0,32 | −0,12 | 0 | +0,37 |
| 9. Estrés · minutos | +0,33 | −0,13 | −0,13 | +0,11 | 0 | 0 | 0 | 0 |
| 11. Tipo 1 con infección · días | +0,77 | −0,67 | −0,67 | +0,24 | −0,41 | +0,67 | −0,26 | 0 |
| 12. Corticoides · estable | +0,24 | +0,23 | +0,23 | −0,28 | +0,54 | −0,23 | 0 | +0,23 |
| 15. Control renal · estable | −0,05 | +0,09 | +0,23 | +0,06 | +0,07 | +0,01 | 0 | −0,05 |

### La prueba de la revisión de Fable

Fable puso a mano encima de la v0.1 las correcciones de su revisión, con intensidades redondas y sin calibrar (402 sobre la 411; 419 sobre la 415; 492 a 0,4; 494 a 0,6; 495 a 0,25 con la 425 a 0,4; 493 y 496 a 0,5; ritmos del glucógeno × 3; 431 a 1,6; producción hepática 0,4 y 0,6). Ojo: esa prueba **incluye C13** (419 sobre la 415), que en la v0.2 no entra. Dio 26 celdas fuera de la tabla de la v0.1, casi todas flechas que la v0.2 cambia. Valores que la v0.2 usa como referencia:

| Situación | Tal cual (v0.1) | Prueba (v0.2 + C13) |
| --- | --- | --- |
| Glucagón del caso 4 | +0,06 · +0,10 · +0,18 (minutos · días · estable) | +0,43 en las tres |
| Glucemia del caso 4 | +0,65 · +0,60 · +0,46 | +0,75 · +0,58 · +0,57 (0,3 y 0,7: +0,62 · +0,62) |
| Ayuno en «días»: insulina · gluconeogénesis · cetonas · glucemia | −0,03 · +0,06 · +0,47 · −0,03 | −0,16 · +0,28 · +0,40 · +0,09 (signo de la glucemia: G3) |
| Glucógeno del ayuno en «días» | −0,23 | −0,55 |
| Lipólisis tras comer · tipo 1 tratada, cetonas | 0,00 · +0,18 | −0,31 · +0,01 |
| Glucagón de los casos 7 · 8 · 6 · 13 | −0,22 · −0,68 · −0,33 · −0,55 | +0,09 · −0,22 · −0,03 · −0,22 |
| Glucemia del caso 2 · del caso 8 | +0,48 · +0,86 | +0,29 · +0,87 |
| Caso 9 en «días»: glucemia · cetonas | +0,42 · +0,39 | +0,43 · +0,38 (G3: C16) |

Lo que queda para la calibración, según Fable: glucemia y poliuria de la tipo 1, cetonas del sano con estrés y de la tipo 2 con estrés, signo de la glucemia del ayuno y el paso de «minutos» a «días» en la tipo 1 (C5: si la G3 no lo consigue, vuelve a Fable antes de aceptar el límite). Sin C13, el glucógeno del caso 4 en estado estable vuelve a acercarse al tope (−0,89 tal cual), que sigue declarado.

Las flechas de la tabla salen de la fisiología y de la revisión de Fable; **la tabla de la v0.2 no se ha pasado por el prototipo**: donde no coincida, se deja la fisiológica y se anota en la calibración (G3).

## Casos y resultados esperados (batería de tests)

Flechas con los umbrales de siempre (= por debajo de 0,15 · ↑/↓ hasta 0,5 · ↑↑/↓↓ desde 0,5). «—»: no se comprueba en ese caso. Son flechas de partida, ya con la revisión de Fable (C24–C31): la calibración (G3) dirá cuáles no caben y quedarán como `pendientes` con su motivo. Además de las flechas, la batería lleva **reglas con margen** y **comparaciones entre casos** (más abajo).

| N.º | Caso | Ruedas | Escala |
| --- | --- | --- | --- |
| 1 | Control: sano | Ninguna | Minutos y estable: todo «=» |
| 2 | Tras una comida rica en hidratos | Comida +1 | Minutos |
| 3 | Ayuno (cetosis fisiológica) | Ayuno +1 | Días y estable (tope del glucógeno declarado en estable) |
| 4 | Diabetes tipo 1 sin insulina: hacia la cetoacidosis | Déficit +1 | Días y estable (un **debut de semanas**; tope del glucógeno declarado en estable mientras no se valide C13) |
| 5 | Insulina residual | Déficit +0,5 | Estable |
| 6 | Resistencia a la insulina compensada (prediabetes) | Resistencia +1 | Estable |
| 7 | Diabetes tipo 2 | Resistencia +1, déficit +0,3 | Estable |
| 8 | Diabetes tipo 2 tras una comida | Resistencia +1, déficit +0,3, comida +1 | Minutos |
| 9 | Estrés agudo en una persona sana | Estrés +1 | Minutos y **días** (fila nueva, C28) |
| 10 | Estrés agudo en la tipo 2 (una infección) | Estrés +1, resistencia +1, déficit +0,3 | Días |
| 11 | Diabetes tipo 1 con una infección | Déficit +0,8, estrés +1 | Días |
| 12 | Corticoides en una persona sana | Corticoides +1 | Estable |
| 13 | Corticoides con resistencia (diabetes esteroidea) | Corticoides +1, resistencia +1 | Estable |
| 14 | Diabetes tipo 2 con enfermedad renal | Resistencia +1, déficit +0,3, enfermedad renal +1 | Estable |
| 15 | Control: enfermedad renal sola | Enfermedad renal +1 | Estable |

El caso 4 en «minutos» no se comprueba: la glucemia es una suma sin inercia y en «minutos» ya saldría alta, cuando de verdad tarda horas (P2); en «minutos» es lo que pasaría si la insulina desapareciera de golpe (una bomba que falla, C45). La escala de la tipo 1 sin insulina es «días» (y «Horas» desde la G6); el estado estable es el debut de semanas, con poliuria, polidipsia y pérdida de peso (35254878), y es lo que deja enseñar la HbA1c.

**En negrita**, las celdas que cambian respecto a la v0.1.

### Páncreas, hormonas y grasa

| Caso | Insulina | Péptido C | Glucagón | Adrenalina | Cortisol | Lipólisis |
| --- | --- | --- | --- | --- | --- | --- |
| 2. Tras una comida rica en hidratos · minutos | ↑ o ↑↑ | ↑ o ↑↑ | ↓ o ↓↓ | = | = | **↓** |
| 3. Ayuno · días | = o ↓ | = o ↓ | = o ↑ | = | = | **↑** |
| 3. Ayuno · estable | **↓** | **↓** | = o ↑ | = | = | **↑ o ↑↑** |
| 4. Tipo 1 sin insulina · días | ↓↓ | ↓↓ | **↑** | = | = | ↑↑ |
| 4. Tipo 1 sin insulina · estable | ↓↓ | ↓↓ | ↑ | = | = | ↑↑ |
| 5. Insulina residual · estable | ↓ | ↓ | = o ↑ | = | = | = o ↑ |
| 6. Resistencia compensada · estable | ↑ o ↑↑ | ↑ o ↑↑ | = o ↓ | = | = | = o ↓ |
| 7. Tipo 2 · estable | = o ↑ | = o ↑ | = o ↑ | = | = | = |
| 8. Tipo 2 tras una comida · minutos | **↑ o ↑↑** | **↑ o ↑↑** | = o ↓ | = | = | **= o ↓** |
| 9. Estrés agudo · minutos | = o ↓ | = o ↓ | = o ↑ | ↑↑ | = | ↑ |
| **9. Estrés agudo · días** | **= o ↑** | **= o ↑** | **= o ↑** | **↑↑** | **↑↑** | **↑** |
| 10. Estrés agudo en la tipo 2 · días | **= o ↓** | **= o ↓** | = o ↑ | ↑↑ | ↑↑ | ↑ o ↑↑ |
| 11. Tipo 1 con una infección · días | ↓↓ | ↓↓ | **↑ o ↑↑** | ↑↑ | ↑↑ | ↑↑ |
| 12. Corticoides · estable | ↑ | ↑ | = o ↓ | = | ↑↑ | **= o ↓** |
| 13. Corticoides con resistencia · estable | **↑ o ↑↑** | **↑ o ↑↑** | **= o ↓** | = | ↑↑ | **= o ↓** |
| 14. Tipo 2 con enfermedad renal · estable | = o ↑ | ↑ | = o ↑ | = | = | = |
| 15. Control: enfermedad renal sola · estable | = o ↑ | ↑ | = | = | = | = |

La lipólisis de los casos 8 y 13 pasa a «= o ↓» por la 494 (la insulina alta la baja) frenada a medias por la 493; la revisión no da su flecha y aquí se deja abierta hacia abajo. El péptido C del caso 10 sigue a la insulina (C29 solo cambia la insulina).

### Hígado y músculo

| Caso | Glucógeno | Glucogenólisis | Gluconeogénesis | Producción hepática | Captación muscular |
| --- | --- | --- | --- | --- | --- |
| 2. Tras una comida rica en hidratos · minutos | = | ↓ o ↓↓ | ↓ o ↓↓ | ↓↓ | ↑ o ↑↑ |
| 3. Ayuno · días | **↓↓** | **↓ o ↓↓** | **↑** | = o ↓ | = o ↓ |
| 3. Ayuno · estable | ↓↓ | ↓ o ↓↓ | ↑ | = o ↓ | = o ↓ |
| 4. Tipo 1 sin insulina · días | **↓ o ↓↓** | **—** | ↑ o ↑↑ | ↑ o ↑↑ | ↓ |
| 4. Tipo 1 sin insulina · estable | ↓↓ | — | ↑↑ | ↑ o ↑↑ | ↓ |
| 5. Insulina residual · estable | ↓ | — | ↑ | = o ↑ | ↓ |
| 6. Resistencia compensada · estable | = | = o ↑ | **= o ↑** | **= o ↑** | = o ↓ |
| 7. Tipo 2 · estable | ↓ | — | **↑** | **↑** | ↓ |
| 8. Tipo 2 tras una comida · minutos | = | — | — | = o ↓ | = o ↓ |
| 9. Estrés agudo · minutos | = | ↑ | = o ↑ | ↑ | = o ↓ |
| **9. Estrés agudo · días** | **—** | **—** | **↑** | **↑** | **↓** |
| 10. Estrés agudo en la tipo 2 · días | **↓ o ↓↓** | **—** | ↑↑ | **↑ o ↑↑** | ↓ o ↓↓ |
| 11. Tipo 1 con una infección · días | **↓ o ↓↓** | **—** | ↑↑ | **↑ o ↑↑** | ↓↓ |
| 12. Corticoides · estable | ↑ o ↑↑ | = o ↑ | = o ↑ | = o ↑ | ↓ |
| 13. Corticoides con resistencia · estable | **= o ↑** | ↑ | = o ↑ | ↑ | ↓ o ↓↓ |
| 14. Tipo 2 con enfermedad renal · estable | ↓ | — | = o ↑ | = o ↑ | ↓ |
| 15. Control: enfermedad renal sola · estable | = | = | = | = | = |

### Sangre, orina y analítica

| Caso | Glucemia | Glucosuria | Cetonas | Bicarbonato | Lactato | HbA1c | Potasio | Natremia | Diuresis | Creatinina |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2. Tras una comida rica en hidratos · minutos | ↑ (≤ +0,3) | = | = | = | = | = | = o ↓ | = | = | = |
| 3. Ayuno · días | = o ↓ | = | ↑ | = | = | = | = | = | = | = |
| 3. Ayuno · estable | = o ↓ | = | **↑ o ↑↑** | = o ↓ | = | = o ↓ | = | = | = | = |
| 4. Tipo 1 sin insulina · días | ↑↑ | ↑ o ↑↑ | ↑↑ | ↓ o ↓↓ | = | = | ↑ | **= o ↓** | ↑ | = |
| 4. Tipo 1 sin insulina · estable | ↑↑ | ↑ o ↑↑ | ↑↑ | ↓↓ | = | ↑↑ | ↑ | **= o ↓** | ↑ | = |
| 5. Insulina residual · estable | ↑ | = o ↑ | = o ↑ (≤ +0,2) | = | = | ↑ | = | = | = | = |
| 6. Resistencia compensada · estable | = o ↑ | = | = o ↓ | = | = | = o ↑ | = | = | = | = |
| 7. Tipo 2 · estable | ↑ o ↑↑ | = o ↑ | = | = | = | ↑ o ↑↑ | = | = o ↓ | = | = |
| 8. Tipo 2 tras una comida · minutos | ↑↑ | ↑ | = | = | = | = | **= o ↓** | **= o ↓** | = o ↑ | = |
| 9. Estrés agudo · minutos | ↑ | = | = | = | ↑ | = | = | = o ↓ | = | = |
| **9. Estrés agudo · días** | **↑ (< 0,4)** | **=** | **= o ↑ (≤ +0,3)** | **=** | **↑** | **=** | **—** | **=** | **=** | **=** |
| 10. Estrés agudo en la tipo 2 · días | ↑↑ | ↑ | = o ↑ | **=** | ↑ | = | = o ↑ | **= o ↓** | ↑ | = |
| 11. Tipo 1 con una infección · días | ↑↑ | ↑ o ↑↑ | ↑↑ | ↓↓ | ↑ | = | ↑ | **= o ↓** | ↑ | = |
| 12. Corticoides · estable | = o ↑ | = | = o ↓ | = | = | = o ↑ | = | = | = | = |
| 13. Corticoides con resistencia · estable | ↑↑ | = o ↑ | **= o ↓** | = | = | ↑ o ↑↑ | = | = o ↓ | = | = |
| 14. Tipo 2 con enfermedad renal · estable | ↑ | = | = | = | = | ↑ | **=** | = o ↓ | = | ↑ o ↑↑ |
| 15. Control: enfermedad renal sola · estable | = | = | = | = | = | = | = | = | = | ↑ o ↑↑ |

En la fila «9 · días», la revisión (C28) da las celdas de las hormonas, el hígado, la glucemia, la glucosuria, las cetonas, el bicarbonato, el lactato y la HbA1c; las demás se deducen de la estructura (con la glucemia por debajo del umbral, la natremia, la diuresis y la osmolaridad no se mueven; el riñón está sano) y el potasio no se comprueba.

**Lo que no se comprueba («—»):** la glucogenólisis de los casos 4, 5, 7, 10, 11 y 14 (con el glucógeno bajo, la insulina que falta o el estrés la suben y el depósito vacío la baja: depende de la calibración), la gluconeogénesis del caso 8 (en minutos, tras la comida, se cruzan la insulina que sube poco y el glucagón que baja), el glucógeno y la glucogenólisis del caso 9 en «días» y su potasio.

**Topes declarados:** glucógeno en los casos 3 (estable) y 4 (estable). En ningún otro. El del caso 4 se quitaría si Edu valida C13.

### Reglas con margen (tests)

Las flechas no bastan: dos casos pueden pasar con la misma flecha y quedar pegados. Estas reglas son tests de la G2 y el punto de partida de la G3 (C48, en este orden):

| # | Regla | De dónde |
| --- | --- | --- |
| R1 | Caso 4: insulina y péptido C ≤ −0,85, sin que la insulina del caso 5 baje de −0,45 | C14 (a) |
| R2 | Lipólisis del caso 4 ≥ la del caso 3 + 0,25; cetonas del caso 4 ≥ las del caso 3 en «días» + 0,2; bicarbonato del caso 4 ≤ −0,5 y el del ayuno «=» en «días» | C14 (b, c) |
| R3 | Glucemia del caso 4 ≥ la del caso 7 + 0,2; glucosuria «↑» y diuresis «↑» del caso 4 en «días» (la poliuria del debut tiene que verse) | C26 |
| R4 | **Monotonía de la tipo 1**: con el déficit ≥ 0,8, la glucemia y la producción hepática no bajan más de 0,05 de «días» a estado estable ni más de 0,1 de «minutos» a «días» | C5 |
| R5 | Glucemia del ayuno ≤ 0 (casos 3, las dos escalas), con la insulina «↓» en estado estable | C7, C25 |
| R6 | El sano no pasa el umbral del riñón: glucemia del caso 2 ≤ +0,3 y la del caso 9 en «días» < 0,4 | C15, C28 |
| R7 | Cetonas del sano con estrés (caso 9 en «días») ≤ +0,3 y **menores que las del ayuno** (caso 3 en «días») | C16 |
| R8 | Convergencia (`convergido`) en todos los casos y **banda de amortiguación** (0,1 y 0,2) | C17 |
| R9 | Caso 5: cetonas ≤ +0,2 y fuera de la zona de cetosis del mapa con su franja | C26, C33 |
| R10 | HbA1c del caso 6 < la del caso 7 − 0,05 | C27 |
| R11 | Glucemia del caso 8 ≥ la del caso 2 + 0,3 | C27 |
| R12 | Cetonas del caso 10 ≤ las del caso 11 − 0,15, con su bicarbonato «=» | C29 |
| R13 | Glucemia del caso 14 ≤ la del caso 7 (con el mismo páncreas, el riñón enfermo deja más insulina) | C31 |
| R14 | La 443 no se alcanza en la G1 (lactato del estrés por debajo de 0,4) | P13 |
| R15 | Dos relaciones sobre el mismo par (436 y 494): las fichas y `npm run fuentes` las llevan bien | C10, C47 |

### Comparaciones entre casos (tests)

Las parejas son la lección: pasan a ser **tests de comparación** con margen, como las `comparaciones` de la IC6 (C32).

| Pareja | Qué se compara | Lección |
| --- | --- | --- |
| **Tipo 1 frente a tipo 2** (4 frente a 7) | Glucemia (4 ≥ 7 + 0,2), péptido C (4 mucho más bajo), cetonas (4 mucho más altas), glucagón | Las dos con la glucosa alta. La 1 con la insulina y el péptido C muy bajos, el glucagón sin freno y cetonas; la 2 con la insulina y el péptido C normales o altos, el glucagón «inadecuadamente normal» y sin cetonas |
| **Cetosis de ayuno frente a cetoacidosis** (3 frente a 4) | Lipólisis, cetonas y bicarbonato (R2); glucemia | Cetonas en las dos, más en la 4; en el ayuno la insulina baja, la glucosa es normal o algo baja y el bicarbonato no se mueve; en la cetoacidosis la glucosa está muy alta y el bicarbonato cae |
| **Poca insulina frente a nada de insulina** (5 frente a 4) | Cetonas | Con la mitad de la célula β, la glucosa ya sube pero las cetonas casi no. Hace falta muy poca insulina para frenar la grasa |
| **Resistencia frente a diabetes** (6 frente a 7) | HbA1c (R10) | La resistencia sola se compensa con más insulina; la diabetes llega cuando además la célula β no alcanza |
| **La misma comida** (2 frente a 8) | Glucemia (R11) | En el sano la glucosa sube poco y la insulina mucho; en la tipo 2 la glucosa sube mucho y aparece glucosuria |
| **El mismo estrés** (9, 10 y 11, en «días») | Glucemia y cetonas en orden: 9 < 10 < 11 (R12) | En el sano, una glucosa algo alta sin cetosis que se corrige sola; en la tipo 2, hiperglucemia marcada; en la tipo 1, la cetoacidosis |
| **Corticoides** (12 frente a 13) | Glucemia y HbA1c | En el sano la insulina lo compensa; con resistencia previa aparece la diabetes esteroidea |
| **El riñón engaña** (14 frente a 7; 15) | Péptido C más alto en el 14 con la glucemia igual o menor (R13) | La insulina y el péptido C suben sin más secreción; la creatinina avisa |
| **La HbA1c solo en estado estable** (4 en «días» frente a «estable»; 9 en «días» frente a 7) | HbA1c | La glucosa ya está alta y la HbA1c todavía no se ha movido. Glucosa alta con HbA1c normal es estrés (o diabetes de días), no diabetes de meses (19465235) |
| **Monotonía** (4 en minutos, días y estable) | Glucemia y producción hepática (R4) | La hiperglucemia sin insulina no se apaga con el tiempo |

**El mapa glucosa–cetonas esperado** (P5, con franja de límite; test en los casos 1, 3, 4, 5, 7, 9 y 11, C33): 1 normal; 2 hiperglucemia leve sin cetosis; 3 cetosis con glucosa normal; 4 y 11 hiperglucemia con cetosis y bicarbonato bajo («cetoacidosis»); 5 hiperglucemia leve **sin cetosis** (fuera de la franja); 6, 7, 12 y 13 hiperglucemia sin cetosis; 9 hiperglucemia sin cetosis (en «minutos» con la nota «las cetonas tardan horas»; en «días», sin cetosis por la regla R7).

### Notas «La fisiología» (borrador para Fable 5.2)

| Caso | Nota |
| --- | --- |
| 1 | Entre comidas, el hígado suelta la glucosa que gastan el cerebro y los músculos; la insulina y el glucagón ajustan la salida para que la glucosa no se mueva |
| 2 | La glucosa de la comida y las hormonas del intestino suben la insulina. El hígado deja de soltar glucosa y guarda glucógeno; el músculo capta más y la grasa deja de soltar ácidos grasos. La glucosa sube un poco, sin llegar al umbral del riñón, y vuelve |
| 3 | Sin comer, la insulina baja y el glucagón sube. El hígado vacía el glucógeno en uno o dos días y después fabrica la glucosa (gluconeogénesis). La grasa se rompe y el hígado hace cuerpos cetónicos, que el cerebro aprovecha. La glucosa se mantiene normal o algo baja y la sangre no se acidifica: es una cetosis sana |
| 4 | Sin insulina, el hígado suelta glucosa sin freno y el músculo no la capta; el glucagón, sin la célula β al lado, no se frena. La grasa se rompe sin control y las cetonas se acumulan y acidifican la sangre. La glucosa pasa a la orina y arrastra agua: mucha orina y mucha sed |
| 5 | Con algo de insulina, la glucosa sube, pero la grasa sigue frenada: poca insulina basta para eso. Por eso la diabetes que conserva algo de célula β casi no hace cetosis |
| 6 | El músculo, el hígado y la grasa responden menos a la insulina. El páncreas compensa fabricando más: la glucosa se queda casi normal a costa de una insulina alta |
| 7 | La resistencia ya no se compensa porque la célula β no alcanza. La insulina está normal o alta, pero es poca para lo que hace falta; el glucagón no se frena como debería y el hígado suelta glucosa de más. No hay cetosis: la insulina que queda frena la grasa |
| 8 | La misma comida sube mucho más la glucosa: la insulina llega tarde y escasa, y el músculo responde poco. Si se pasa el umbral del riñón, hay glucosa en la orina |
| 9 | La adrenalina saca glucosa del hígado, frena la insulina y rompe grasa; en horas se suma el cortisol. La glucosa sube y el lactato también; las cetonas casi no suben: la insulina que queda mantiene cerrado el hígado. Cuando pasa el estrés, se corrige sola, y la HbA1c no se ha movido |
| 10 | En la tipo 2, la adrenalina y el cortisol de una infección suben la glucosa mucho más que en el sano. Puede aparecer algo de cetosis, lejos de la de la tipo 1; lo típico es la glucosa muy alta con mucha orina |
| 11 | Una infección en la tipo 1 suma las hormonas de estrés a la falta de insulina: es la forma más frecuente de empezar una cetoacidosis |
| 12 | El cortisol hace que el músculo responda menos a la insulina y que el hígado fabrique más glucosa. En el sano, el páncreas lo compensa con más insulina |
| 13 | Si ya había resistencia, el páncreas no compensa los corticoides y aparece la diabetes esteroidea |
| 14 | El riñón enfermo aclara menos insulina y péptido C: suben sin que el páncreas fabrique más. Antes de leerlos, mira la creatinina |
| 15 | La enfermedad renal sola apenas mueve la glucosa, pero sube el péptido C sin que el páncreas fabrique más |

## Errores frecuentes y matices (G-E1…G-E16)

Mismo criterio que en los otros temas: el motor sigue la fisiología estándar y la nota explica el matiz.

| # | Planteamiento simplificado | Fisiología estándar | En el simulador |
| --- | --- | --- | --- |
| G-E1 | La diabetes tipo 2 es falta de insulina | Son dos defectos: resistencia y una secreción que no alcanza. La insulina suele estar normal o alta; el péptido C separa los tipos (32872570, 15561905, 26615015) | Casos 6 y 7 frente al 4 |
| G-E2 | Las cetonas solo aparecen en la diabetes | Se acumulan en el ayuno y en la diabetes descontrolada (6122545, 182420) | Caso 3 |
| G-E3 | Cetosis es cetoacidosis | La cetosis del ayuno es benigna. La cetoacidosis son cetonas muy altas **con** acidosis; casi siempre con la glucosa muy alta, pero no siempre (42340294, 15887449; el «no siempre», con el iSGLT2, se cierra en la G6 con su fuente) | Casos 3 y 4: bicarbonato |
| G-E4 | Sin cetonas no hay crisis | La crisis de la tipo 2 es la hiperosmolar, con poca o ninguna cetosis: queda algo de insulina (15887451, 28372715, 22474039) | Por qué la tipo 2 no hace cetosis (casos 5 y 7); la crisis hiperosmolar queda fuera (P9) |
| G-E5 | La glucosa en orina mide la glucemia | Solo aparece por encima del umbral, que cambia entre personas y es más alto en la tipo 2, y depende de la filtración (27878313, 33190567, 31197753) | 433, 434; caso 14 |
| G-E6 | La HbA1c dice la glucosa de hoy | Es la media de 3 meses (18540046); con enfermedad renal puede engañar hacia arriba o hacia abajo (32455432) | HbA1c solo en estado estable; caso 4 en «días» y caso 9 en «días» |
| G-E7 | El ejercicio siempre baja la glucosa | Con insulina inyectada, que no puede bajar, baja mucho: hipoglucemia (9781319, 12766131). Que con poca insulina el esfuerzo intenso pueda subir la glucosa y las cetonas es de la G7, con el consenso de 2017 (28126459), **todavía sin frase** | Fase G7 |
| G-E8 | En la tipo 1 el glucagón está bajo | No se frena con la glucosa alta y no responde cuando baja: sin célula β al lado, la célula α no lee la glucosa (29412832, 16876586) | 402 sobre la 411, 412; casos 4 y 11 |
| G-E9 | Insulina o péptido C altos = el páncreas fabrica más | El riñón enfermo los aclara menos (6389240, 477046) | 407, 409; casos 14 y 15 |
| G-E10 | La hipoglucemia del diabético es solo un exceso de insulina | Es el exceso más la contrarregulación que falla: la insulina inyectada no baja y el glucagón no sube (12766131). Que la adrenalina se embote tras hipoglucemias repetidas (23506375) queda para la G6 | 412, 402 sobre la 411; fase G6 |
| G-E11 | Los corticoides solo suben la glucosa del diabético | Es frecuente también en personas sin diabetes previa (41621661; dato en pacientes con cáncer) | Casos 12 y 13 |
| G-E12 | La glucosa en ayunas sale del glucógeno | Tras la noche, más de la mitad viene de la gluconeogénesis; en el ayuno largo, casi toda (11237214, 10070020, 1948033, 24692138) | Nodo `phg` (0,4 y 0,6); caso 3 |
| G-E13 | El sodio bajo con la glucosa alta es falta de sodio | La glucosa saca agua de las células y diluye el sodio; al bajar la glucosa, el sodio sube solo (10225241) | 209\*; casos 4 y 11 |
| G-E14 | La hiperglucemia de estrés es solo la adrenalina | También el cortisol y una resistencia a la insulina reversible (40317019, 8287639) | Casos 9 y 10 |
| G-E15 | En ayunas la glucosa baja mucho | En el sano casi no baja, porque la insulina cae y el hígado fabrica glucosa (2405701, 1948033); quien lleva insulina inyectada no tiene esa defensa (8447379) | Caso 3; G6 |
| G-E16 | Glucosa alta es diabetes | Con la HbA1c normal puede ser estrés o corticoides de días (19465235, 18540046) | Caso 9 en «días» |

## Escalas: qué significa cada una aquí

| Escala | En este tema | Qué se mueve | Qué no |
| --- | --- | --- | --- |
| Minutos | La primera hora: una comida, un susto. Con el déficit de insulina en +1, lo que pasaría si la insulina desapareciera de golpe (una bomba que falla): la glucemia sale ya alta, más que en «días», porque la suma no tiene inercia (C45). La sesión de ejercicio no es «minutos»: parte del estado estable con «Antes · Durante · Al terminar» (G7) | Secreción de insulina, glucagón, adrenalina, glucogenólisis, gluconeogénesis, captación, glucemia, lipólisis, lactato, potasio. La rueda «Comida» solo actúa aquí | El glucógeno (acumulador quieto), el cortisol, las cetonas y la HbA1c; las ruedas «Ayuno», «Corticoides» (su cortisol tarda horas) y «Enfermedad renal» |
| Horas (desde la G6) | Como en la natremia y la IC: una partida (el paciente en «días» o en estado estable, con el ayuno dentro) y encima, durante unas horas, los tratamientos (insulina, glucosa) y la comida como desencadenante, **con relaciones propias de «horas»** (la 404 y la 431 no actúan aquí, C2). Es la escala de la hipoglucemia y del tratamiento de la cetoacidosis | Además: cetonas y cortisol | La HbA1c; lo de estado estable, congelado en la partida crónica |
| Días | Uno a tres días: el glucógeno que se vacía con el ayuno (casi vacío) o sin insulina, la insulina que baja con el ayuno, la cetosis que se instaura, la cetoacidosis que se forma, el cortisol actuando | Todo lo anterior (salvo la comida) y el glucógeno, con un horizonte finito | La HbA1c; la enfermedad renal |
| Estado estable | Semanas o meses: el equilibrio del paciente. Es la escala de la tipo 2, de la resistencia, de los corticoides mantenidos, del debut de semanas de la tipo 1 y de la HbA1c | Todo, también la HbA1c y la enfermedad renal (**solo aquí**, C4) | La comida |

Antes de la G6 el tema no tiene `horizonteHoras`: las relaciones marcadas «Horas» (441, 448, 449) actúan desde «días», que es lo que ya hace `relacionActiva` sin cambios. En la sesión de ejercicio (G7), lo que no es de «minutos» queda congelado en su valor de reposo: las cetonas, el cortisol y el glucógeno no se mueven en la sesión (C42).

## Qué se reutiliza

| Qué | Cuánto | Cómo |
| --- | --- | --- |
| Causas | 1 de 7 (enfermedad renal) | Mismo id; nombre y explicación del tema |
| Mecanismos | 5 de 16 (simpático, TFG, diuresis, osmolaridad, sed) | Mismo id; el simpático con el nombre «Adrenalina (simpático)» |
| Analítica | 3 de 6 (potasio, natremia, creatinina) | Igual |
| Relaciones | 6 de 60 (9, 41, 45, 203\*, 209\*, 211\*) | Mismo número, signo y PMID; 3 con asterisco y frase propia |
| Tratamientos y ejercicio (G6 y G7) | `isglt2` (F10); `sesionAerobica`, `sesionFuerza`, `entrenoAerobico`; la 94 | Nodos tal cual; relaciones nuevas en 450–469 y 470–489 (al llenarse, 520–539 y 540–559) |
| Motor | Todo: suma, acumulador (uno, como mecanismo), derivado como origen con pesos (como la PAM), `modula` con `soloNegativo` (419) y sobre varias relaciones (402), `bloquea` con origen causa que corta el tono (410, 493 y 496, como la 219), umbrales negativos y positivos, `intensidadNegativa` a 0 para un solo lado (494, 414), dos relaciones de suma sobre el mismo par (436 y 494), `tiempo` y `hasta` en «minutos» (404, 431), tiempo «horas» con su significado actual | **Sin cambios de cálculo** en la G2 y la G3 |
| Interfaz | Registro de temas, mandos (con las marcas «solo en Minutos» y «desde Días»), fichas, analítica, casos, comparaciones, retos, avisos de tope declarados, letra grande, PWA | Solo lo de «Qué necesita el motor» |

## Qué necesita el motor y la interfaz

1. **Archivo nuevo de la biblioteca** `src/fisiologia/glucosa.ts` con los nodos nuevos (también las causas `comida` y `ayuno`) y las relaciones 401–449 y 492–496, y sus frases en `bibliografia.ts` (con los cinco artículos nuevos de la revisión). No se cambia ninguna relación existente. Los artículos de la G6–G8 esperan a su fase («no hay citas sin usar»).
2. **Tema en construcción** (`src/temas/en-construccion.ts`) durante la G2 y la G3, con id `glucemia` (P10).
3. **Reasignaciones con asterisco** 203\*, 209\* y 211\* (origen `hiperglucemia` → `glucosuria` o `glucemia`), con frase propia en `Modelo.frases` y umbral del tema en `cambios` (0 en la 203\*; 0,4 en la 209\* y la 211\*). La rueda `hiperglucemia` de la natremia no cambia.
4. **Un acumulador que es mecanismo** (el glucógeno). El motor no distingue por tipo; hay que comprobar en la G2 que la vista, las fichas y los tests no den por hecho que los acumuladores son salidas.
5. **`bloquea` con origen causa** (410, 493, 496): ya existe con la 219. Comprobar que la ficha y los textos de «bloquea» no hablen de «fármaco» cuando el origen es una causa.
6. **Dos relaciones de suma sobre el mismo par** (436 y 494, insulina → lipólisis): comprobar en la G2 que `tests/temas.test.ts`, las fichas (peso de cada relación en el caso) y `npm run fuentes` las aceptan y las distinguen (C10, C47).
7. **Ruedas de una sola escala**: «Comida» solo actúa en «minutos» y «Ayuno» desde «días»; la interfaz lo marca como ya hace con «solo en Horas» (C1). Ver si la marca sale sola de las relaciones o hay que declararla en el tema.
8. **Avisos de tope declarados** (`fueraDeRango.casos: 'declarados'`): glucógeno en los casos 3 y 4 (estable). El del caso 4 se quita si Edu valida C13.
9. **Indicador principal nuevo** (`vista.indicador`): el mapa glucosa–cetonas (P5), función pura del tema con test y **franja de límite** (`cercaDelLimite`), nota fija en «minutos» y sitio para dos grados de hipoglucemia (C33).
10. **Tests nuevos de la G2** (C47): reglas R1–R15 y comparaciones (con `comparaciones` como en la IC6), monotonía del caso 4, banda de amortiguación (0,1 y 0,2), la fila «9 · días» y el mapa con franja.
11. **Vista central nueva** (`vista.central`, G4): ver el plan de fases.
12. **Decisiones de motor que esperan a su fase** (no en la G1): (a) la comida en «Horas» (G6): relaciones propias con `tiempo` y `hasta` en «horas», como los sueros (recomendado), o un cambio de `relacionActiva` que obligaría a pasar las instantáneas de los tres temas (C2); (b) la comida en la sesión (G7): relación con `momento` (C43); (c) la sensibilidad que sube después de la sesión: `modula` de la 427 con `momento: 'despues'`; la hipoglucemia nocturna, en «En la consulta» o decisión de motor (C43); (d) las cetonas de la sesión: el aviso usa las de reposo (C42); (e) la hiperglucemia con poca insulina en la sesión: relación propia con fuente y caso vigía (C41).
13. **Avisos nuevos en la G6 y la G7** (cambio de motor en su fase, no en la G1): hipoglucemia (glucemia ≤ −0,15 con insulina inyectada o sulfonilurea; con la contrarregulación que falla si el déficit es alto), cetoacidosis (cetonas y bicarbonato, con la glucosa alta o, con el iSGLT2, normal), y «no empezar el ejercicio» (glucosa muy alta con cetonas de reposo, o glucosa baja; G7). Con su frase cotejada, como los de la IC.
14. **Los otros tres temas, idénticos.** Las instantáneas de la hipertensión, la natremia y la IC (con las de tratamientos) se pasan en cada fase sin regenerarlas; `npm run fuentes` de los tres no debe cambiar sus documentos.
15. **Parámetros propios:** de partida los de la IC (amortiguación 0,15, paso 0,005, horizonte de «días» 0,45). El lazo glucosa–insulina tiene poca holgura (C17): no subir la 403, la 426 ni la 429 por encima de 1,2 sin pasar los tests de convergencia y de banda; si hace falta, bajar la amortiguación del tema. El vaciado del glucógeno en «días» se ajusta con los ritmos (× 3 de partida) o con el horizonte (C8).

**Combinar temas** no se hace: la hipertensión o la insuficiencia cardíaca de un diabético se ven en su tema.

## Plan de fases

| Fase | Contenido | Modelo recomendado |
| --- | --- | --- |
| G1 · Modelo | Propuesta con relaciones, frases cotejadas, prototipo, casos y preguntas (v0.1) | Opus 5.5 (hecho, 28 nov 2026) |
| G1b · Revisión | Revisión fisiológica de la propuesta (`docs/glucemia/revision-g1-fable.md`, C1–C48), aprobada por Edu con las opciones principales; v0.2 de este documento | Fable 5.2 (hecho); v0.2 con Opus 5.5 (hecho, 28 nov 2026) |
| G2 · Modelo como datos | `glucosa.ts` (401–449 y 492–496), frases en la bibliografía, tema en construcción, los 15 casos (19 filas) como tests (con `convergido` y el mapa glucosa–cetonas con franja), **reglas R1–R15, comparaciones, monotonía, banda de amortiguación y la comprobación de la 436 y la 494 sobre el mismo par** (C47), cotejo con `npm run cotejar -- glucemia` | Opus 5.5 |
| G3 · Calibración | Intensidades hasta que pasen los casos, **empezando por las reglas en este orden** (C48): (1) insulina del caso 4 ≤ −0,85 sin hundir el caso 5; (2) tipo 1 separada del ayuno en lipólisis, cetonas y bicarbonato; (3) glucemia del caso 4 ≥ la del 7 + 0,2, con poliuria; (4) monotonía; (5) glucemia del ayuno ≤ 0 con la insulina «↓»; (6) el sano por debajo del umbral, tras comer y con estrés; (7) cetonas del sano con estrés por debajo de las del ayuno; (8) convergencia y banda. Pesos de `phg` entre 0,4/0,6 y 0,3/0,7; máximo de la 496 entre 0,3 y 0,5. Tabla de ajustes (relación, antes, después, motivo) y celdas pendientes para Edu | Opus 5.5; revisión de la calibración con Fable 5.2 en una sesión aparte |
| G4 · Diseño de la vista | Encargo para el modo diseño de claude.ai con el sistema de diseño «Radiostasis». **Pensado primero para el móvil** y en **piezas reaprovechables** para el rediseño común del punto 9 del plan: **páncreas** (islote con células β y α; tamaño de las gotas = secreción), **hígado** (depósito de glucógeno que se llena y se vacía; dos grifos: glucogenólisis y gluconeogénesis), **músculo** (puertas GLUT4 que se abren con la insulina y, en la G7, con la contracción), **grasa** (gotas de ácidos grasos que van al hígado y vuelven como cetonas) y **riñón** (umbral como un rebosadero; glucosa en la orina). La sangre como canal que une las piezas, con la glucosa y las cetonas como puntos. Entregable: la tabla «valor del modelo → propiedad visual» y el mapa glucosa–cetonas con su franja | **Modo diseño de claude.ai** (encargo redactado con Opus 5.5) |
| G5 · Pantalla y fichas | Registro del tema, vista, indicador, fichas (con C3: «+1 es una enfermedad grave»; la resistencia con la obesidad visceral y el sedentarismo; la enfermedad renal «solo en estado estable»; la tarde de los corticoides, en su ficha) y «Qué mirar»; textos provisionales | Opus 5.5; textos con Fable 5.2; retoques pequeños de interfaz con Sonnet 5.5 |
| G6 · Tratamientos | Insulina rápida y basal, metformina, iSGLT2, agonista de GLP-1, **sulfonilurea**, **glucagón de rescate**, glucosa oral e intravenosa (C44). «Horas» con la comida como desencadenante y relaciones propias (C2). Avisos de **hipoglucemia** y de **cetoacidosis** (también euglucémica con el iSGLT2). Candidata «Insulina → Glucagón» solo con frase y con el visto bueno de Edu (C40). Relaciones 450–469 (después, 520–539) | Opus 5.5; borrador revisado por Fable 5.2 |
| G7 · Ejercicio | Sesión aeróbica y de fuerza («Antes · Durante · Al terminar») y entrenamiento: captación por contracción, más sensibilidad después (hasta 16 h o más, 10683091), **hipoglucemia durante y después con insulina inyectada** (sale sola), **hiperglucemia y cetosis si se empieza con poca insulina** (hay que construirla, C41), avisos de **cuándo no empezar** según glucemia y cetonas de reposo (C42; con frases del consenso de 2017 y la posición de la ADA, en PMC), la comida en la sesión y la hipoglucemia tardía (C43) y «En la consulta de fisioterapia». Relaciones 470–489 (después, 540–559) | Opus 5.5; búsqueda de fuentes en una sesión aparte; revisión con Fable 5.2 |
| G8 · Uso docente | Retos, notas de interacción (también de los tratamientos y del ejercicio), valores orientativos en **mg/dL y mmol/L** (glucemia con las anclas de C15, cetonas, bicarbonato, HbA1c en % y mmol/mol con la glucosa media estimada, péptido C) | Opus 5.5; textos con Fable 5.2 |

## Preguntas resueltas

Las preguntas de la v0.1 con la recomendación de Fable 5.2 (apartado 8 de la revisión), aprobada por Edu.

| # | Pregunta | Decisión |
| --- | --- | --- |
| P1 | ¿Las 6 causas? | **Sí**, con la tipo 2 como suma de resistencia y déficit; **siete** al separar comida y ayuno (C1, C3) |
| P2 | ¿Glucemia como suma (sin inercia)? | **Suma**, con el test de monotonía del caso 4 (C5), el de convergencia y el de la banda de amortiguación (C17) |
| P3 | ¿Una rueda de ingesta con dos lados? | **No: dos ruedas**, «Comida rica en hidratos» y «Ayuno» (C1); y `hasta: 'horas'` no hace lo que decía la v0.1 (C2) |
| P4 | Numeración | **401–449 modelo, 450–469 tratamientos, 470–489 ejercicio, 490–499 reserva**; lo de la revisión en 492–496; al llenarse un bloque, 500–519, 520–539 y 540–559; no se renumera (C46) |
| P5 | ¿Indicador principal? | **Mapa glucosa–cetonas**, con franja de límite, nota en «minutos» y sitio para la hipoglucemia (C33) |
| P6 | Glucagón de la tipo 2 | **Relación nueva 496** (resistencia de la célula α, 25177371) más la 402 sobre la 411 (C6, C12). Ya no es un límite |
| P7 | Cortisol: suma sobre la captación | **Suma.** Límite anotado: el cortisol no hace al hígado resistente, solo empuja la gluconeogénesis |
| P8 | Caso 4 en estado estable | **Se mantiene**, como «debut de semanas» y con el test de monotonía. Con el tope declarado del glucógeno mientras C13 siga pendiente |
| P9 | ¿Agua y sodio corporal? | **No en la G1.** Límites anotados: la creatinina de la cetoacidosis sale «=» y la válvula del riñón no puede fallar por falta de filtración |
| P10 | Id del tema | **`glucemia`** (`#tema=glucemia`), nombre corto «Glucemia y diabetes» |
| P11 | ¿Respaldo débil? | **Aceptado con las fuentes nuevas**: 413 con Beard 1983, 419 con Ranjan 2017, 440 solo con 6122545. La 419 no se quita (C18–C20) |
| P12 | ¿La 436 solo por debajo de −0,3? | **Sí para el lado de abajo, y además el lado de arriba** con la 494 y su bloqueo, la 493 (C10, C11) |
| P13 | ¿Lactato en la G1? | **Sí**, con un test de que la 443 no se alcanza (R14) |

## Decisiones de Edu

**Revisión de Fable 5.2 (C1–C48) aprobada por Edu con las opciones principales (28 nov 2026).** Edu dio autorización general para el tema: se aplica la opción principal de cada decisión, también las [MODELO]. La excepción es lo que no tiene artículo, que no entra en el modelo y queda como supuesto pendiente.

| Bloque | Decisiones | Dónde está en la v0.2 |
| --- | --- | --- |
| Causas | C1 (dos ruedas), C2 (404 y 431 con `hasta: 'minutos'`), C3 y C4 (textos de las ruedas y de las escalas) | «Causas: 7 ruedas», «Escalas» |
| Estructura | C5 (`phg` 0,4 y 0,6, monotonía), C6 (402 sobre la 405 y la 411), C7 (495; 425 a 0,4), C8 (ritmo del glucógeno × 3), C9 (492), C10 (494), C11 (493 sobre la 494), C12 (496), C14 (reglas de la tipo 1), C15 (431 a 1,6; 414 en −0,15; anclas), C16 (438–440 a 0,6), C17 (convergencia y banda) | «Siete reglas», «Relaciones», «Reglas con margen» |
| Relaciones y fuentes | C18 (413 con 6841561), C19 (419 con 27797928), C20 (440 solo con 6122545), C21 (447 y 449), C22 (frases nuevas), C23 (supuestos aparte) | «Relaciones», «Respaldo débil», «Añadidas por la revisión de Fable 5.2» |
| Casos | C24–C31 (flechas y fila «9 · días»), C32 (comparaciones), C33 (mapa con franja) | «Casos y resultados esperados» |
| Textos | C34–C39 (G-E3, G-E4, G-E7, G-E8, G-E10, G-E11, G-E13, G-E14, G-E15, G-E16; notas de los casos) | «Errores frecuentes», «Notas» |
| G6 y G7 | C40 (solo la anotación), C41–C44, C45 (escalas) | Alcance, «Qué necesita el motor», plan |
| Plan | C46 (numeración), C47 (tests de la G2), C48 (reglas de la G3) | «Relaciones», plan |

### Supuestos pendientes de validar por Edu

- ~~**C13 · La 419 modula también la 415.**~~ **Retirado en la G3c** (G3 de `revision-g3-fable.md`): ya no hace falta. Supuesto de coherencia sin frase propia. **Mientras tanto:** la 419 modula solo la 416 y la 417 y el caso 4 en estado estable mantiene el **tope declarado del glucógeno**. Si Edu lo valida, se añade la 415 a la lista de la 419 y se quita ese tope.
- **C40 · Insulina → Glucagón (−, débil)**, candidata de la G6 sin fuente buscada. **Mientras tanto:** nada en la G1; en la G6, solo con frase cotejada y el visto bueno de Edu, y si no, la tipo 1 tratada se compara consigo misma con y sin respuesta del glucagón.

Ningún otro: las relaciones 492–496 y los cambios de la 402 llevan frase literal cotejada.

## Límites conocidos

- El modelo no está calibrado: las intensidades son de partida; la tabla de la v0.2 no se ha pasado por el prototipo.
- **La glucemia no tiene inercia** (P2): en «minutos» responde ya del todo. La tipo 1 sin insulina se mira en «días»; en «minutos» es una bomba que falla (C45). El paso de «minutos» a «días» en la tipo 1 no quedó resuelto en la prueba de Fable (C5): si la G3 no lo consigue, vuelve a Fable antes de aceptarlo como límite.
- **La lipólisis tiene dos relaciones** sobre el mismo par (436 abajo, 494 arriba): es una forma de dar a una curva dos tramos, no dos mecanismos.
- **La comida** solo actúa en «minutos» hasta la G6; en «Horas» y en la sesión de ejercicio pide relaciones propias (C2, C43). Una comida con proteína no está (el glucagón «↓» es de la comida rica en hidratos).
- **El cortisol** no hace al hígado resistente a la insulina: solo empuja la gluconeogénesis y frena la captación (P7). No distingue la dosis de la mañana de la de la tarde.
- **Sin agua ni sodio corporal** (P9): la diuresis, la sed y la natremia son reflejos; no hay deshidratación, ni estado hiperosmolar como tal. La creatinina de la cetoacidosis sale «=» (en la realidad sube por deshidratación) y la «válvula» del riñón no puede fallar por falta de filtración.
- **La enfermedad renal no mueve el potasio** en este tema (C31) y solo actúa en estado estable.
- **Las cetonas del sano con estrés** se mantienen bajas por regla (C16); la frase que diga que en el no diabético con una enfermedad aguda no hay cetosis está por buscar en la G2 (si no la hay, la regla se queda en «menores que las del ayuno»).
- **El tope del glucógeno del caso 4** (estado estable) sigue declarado mientras C13 esté pendiente. *(G3: el tope se quitó; G3c: C13 se retira.)*
- **El glucagón de la tipo 1 tratada** (G6) queda fijo, haga lo que haga la insulina inyectada, mientras no haya fuente para «Insulina → Glucagón» (C40).
- **Glucógeno muscular** no es un nodo: el del hígado es el único depósito. La gluconeogénesis renal, los aminoácidos y la proteólisis tampoco.
- **Hormona de crecimiento** fuera: sin fenómeno del alba.
- **La adrenalina** no baja el potasio (candidata 491).
- **El lactato** solo tiene la adrenalina como entrada en la G1 y no llega al umbral de la 443 (R14).
- **Enfermedad renal y HbA1c:** el modelo no ve la anemia ni los eritropoyetínicos que la falsean (32455432); se dice en la ficha.
- **Umbral renal de la glucosa** fijo (0,4, unos 180 mg/dL): no sube en la tipo 2 como en la realidad (33190567, 31197753).
- La glucemia, las cetonas y la HbA1c salen de sumas: valen para las flechas, no para mg/dL o mmol/L (los valores orientativos llegan en la G8, con las anclas de C15).
- Las frases son del resumen. Los artículos con texto completo en PubMed Central se leerán enteros al construir; ninguna cifra entra en las fichas sin frase cotejada.

## Comprobación de las frases

**v0.2 (28 nov 2026).** Cotejo repetido sobre la v0.2 con el método de «Frases de los artículos nuevos» (`efetch` de PubMed, y `elink` y `efetch` de PubMed Central si no estaba en el resumen; normalización de `scripts/cotejo.ts`; script `/tmp/claude-0/g1s/cotejar-g1.mts` con `NODE_USE_ENV_PROXY=1`). Se cotejaron **todas las frases entre comillas de las tres tablas de frases** (artículos nuevos, añadidas por la revisión de Fable 5.2 y candidatos de la G6–G8), que son todas las frases en inglés del documento. Resultado: **136 frases de 80 artículos, las 136 literales en el resumen de PubMed; ninguna sin encontrar** (no hizo falta el texto completo de PubMed Central). Los títulos de los 80 artículos se leyeron con el mismo `efetch` y corresponden a los citados. Las frases de las reutilizadas (9, 41, 45 y las de la natremia que se copian para la 209\* y la 211\*) ya estaban cotejadas en sus temas.

**v0.1 (28 nov 2026).** 126 frases de 75 artículos, las 126 literales en el resumen. La revisión de Fable lo repitió con el mismo resultado y cotejó sus 10 frases nuevas (6 artículos, uno ya presente), también literales.
