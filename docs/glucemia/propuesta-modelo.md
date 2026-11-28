# Glucemia, diabetes y ejercicio — Fase G1: alcance y modelo fisiológico (v0.1)

28 nov 2026 · **v0.1**: propuesta de Opus 5.5 para la revisión de Fable 5.2 y la decisión de Edu. **No hay código**: este documento es la entrada de las fases G2 y G3. Sigue la estructura de `docs/insuficiencia-cardiaca/propuesta-modelo.md` (v0.2) y aprovecha lo que enseñó su revisión (`docs/insuficiencia-cardiaca/revision-ic1-fable.md`): antes de entregar la propuesta se ha montado en un prototipo desechable con el motor real (apartado «Comprobación con un prototipo»).

## Resumen

El cuarto tema del motor enseña **cómo se mantiene la glucosa en la sangre entre comidas, en el ayuno y en el esfuerzo, y qué pasa cuando falta la insulina o deja de funcionar**. Lo que los otros tres temas no podían enseñar es el **reparto del combustible**: el páncreas como sensor (insulina y glucagón), el hígado como almacén y fábrica (glucógeno y gluconeogénesis), el músculo como consumidor (GLUT4) y la grasa como reserva que, cuando falta insulina, acaba en **cuerpos cetónicos**. Encima van las hormonas de estrés (adrenalina y cortisol) y el riñón, que pierde glucosa por la orina cuando se supera su umbral.

Las tres lecciones centrales:

- **Tipo 1 frente a tipo 2.** Sin insulina (tipo 1) la glucosa sube y además se dispara la cetosis; con resistencia a la insulina (tipo 2) la insulina suele estar normal o alta y la glucosa sube porque la acción falla y la secreción ya no alcanza. Un poco de insulina basta para frenar la grasa: por eso la tipo 2 casi no hace cetosis.
- **Cetosis no es cetoacidosis.** El ayuno da cetonas con glucosa normal o algo baja y sin apenas acidosis; la cetoacidosis diabética junta glucosa muy alta, cetonas muy altas y bicarbonato bajo.
- **Cada escala, una parte de la historia.** En minutos, las hormonas; en días, el glucógeno que se vacía y la cetosis que se instaura; en estado estable, la HbA1c, que solo existe ahí.

Modelo: **6 ruedas de causa, 16 mecanismos, 4 salidas y 6 valores de analítica** (3 nuevos: HbA1c, péptido C y bicarbonato; con la diuresis y la sed, 8 en el panel), unidos por **55 relaciones** (6 reutilizadas de la biblioteca común y **49 nuevas, 401–449**), y **15 casos** (18 filas de tabla, porque tres casos se miran en dos escalas) con sus resultados esperados, que serán la batería de tests.

Todo lo que entra viene de PubMed. Las reutilizadas conservan sus PMID y frases ya cotejadas (`docs/fuentes.md`, `docs/natremia/fuentes.md`); las 3 con asterisco llevan frase propia del tema. Las nuevas llevan PMID comprobados y frases literales del resumen, **cotejadas con un script contra E-utilities el 28 nov 2026** con la normalización de `scripts/cotejo.ts` (método en «Frases de los artículos nuevos»). **No hay ninguna relación nueva sin artículo**; quedan tres con respaldo débil o en parte en animales (413, 419 y 440): ver «Respaldo débil».

**Requisito duro para todas las fases:** la hipertensión, la natremia y la insuficiencia cardíaca no cambian. Todo lo nuevo va en archivos nuevos de la biblioteca (`src/fisiologia/glucosa.ts`) y no se toca ninguna relación existente: las instantáneas de los tres temas tienen que seguir pasando sin regenerarse.

## Alcance

### Qué entra en la primera versión

| Bloque | Contenido |
| --- | --- |
| Páncreas | Secreción de insulina por la glucosa y por las incretinas de la comida; la adrenalina la frena. Glucagón: lo frenan la glucosa y la insulina del propio islote, lo sube la adrenalina. **Péptido C** en la analítica: separa la insulina que fabrica el páncreas de la que se mide en sangre (y, desde la G6, de la inyectada) |
| Hígado | **Glucógeno** como depósito que se llena con la comida y la insulina y se vacía en el ayuno (acumulador); glucogenólisis y gluconeogénesis; producción hepática de glucosa como suma de las dos |
| Músculo | Captación de glucosa por GLUT4 dependiente de la insulina, y la que depende de la propia glucosa. La que depende de la contracción entra en la G7 (ejercicio) sobre el mismo nodo |
| Grasa y cetonas | Lipólisis (la frena la insulina, y muy poca basta), cetogénesis en el hígado (la impulsa el glucagón) y cuerpos cetónicos; bicarbonato como medida de la acidosis |
| Estrés | Adrenalina (reutiliza el nodo simpático) y cortisol: suben la producción de glucosa, frenan la insulina y su acción, y la adrenalina sube el lactato |
| Riñón | Umbral de reabsorción de la glucosa y glucosuria (válvula de seguridad que depende de la filtración), diuresis osmótica, enfermedad renal que aclara menos insulina y péptido C |
| Analítica | Glucemia, cetonas, lactato, glucosuria, HbA1c (solo en estado estable), péptido C, bicarbonato, potasio (la insulina lo mete en las células), natremia (la glucosa alta la diluye) y creatinina |
| Causas | Déficit de insulina (fallo de la célula β), resistencia a la insulina, ingesta (ayuno ↔ comida), estrés agudo, corticoides y enfermedad renal |

### Qué queda para fases posteriores (se tiene en cuenta ya en el modelo)

| Fase | Contenido | Qué se deja preparado en G1 |
| --- | --- | --- |
| G6 · Tratamientos | Insulina rápida y basal, metformina, iSGLT2, agonista de GLP-1, glucosa oral e intravenosa. Escala **«Horas»** como en la natremia y la IC (partida + tratamientos encima), con la comida como desencadenante (`Modelo.horas.desencadenantes`, J3 de la IC6). Avisos de **hipoglucemia** y de **cetoacidosis** | La insulina inyectada entra en el nodo «Insulina» y **no** en «Secreción de insulina» ni en el péptido C (lección: el péptido C separa la propia de la inyectada; 27196896). El glucagón cuelga de la secreción, no de la insulina en sangre (412): con insulina inyectada el glucagón no responde a la hipoglucemia (16876586, 12766131). El iSGLT2 reutiliza el nodo `isglt2` (F10) de la IC6 con relaciones nuevas sobre la glucosuria (450–469); su cetoacidosis «euglucémica» sale sola: baja la glucosa, baja la insulina, sube el glucagón. Relaciones 450–469. Candidatos comprobados: 33190567 y 27878313 (umbral y válvula con el iSGLT2), 26773926 (metformina y lactato), 12766131 y 23506375 (contrarregulación fallida), 32455432 (enfermedad renal: aclaramiento de la insulina y HbA1c), 27042263 y 28099783 (cetoacidosis con iSGLT2), 32897388 (metformina), 33068776 (agonistas de GLP-1), 39052901 (consenso de crisis hiperglucémicas, 2024) |
| G7 · Ejercicio | Sesión aeróbica y de fuerza («Antes · Durante · Al terminar»), entrenamiento. Captación muscular por contracción, sin insulina; hipoglucemia durante y después con insulina inyectada; hiperglucemia y cetosis si se empieza con poca insulina; cuándo no empezar según glucemia y cetonas; «En la consulta de fisioterapia» | Reutilizables: `sesionAerobica` (E1), `sesionFuerza` (E2), `entrenoAerobico` (E3) y la 94 (sesión → simpático, «durante»). Nodo «Captación muscular» ya separado de la insulina (427) y de la glucosa (428): la contracción será una entrada más. La 405 (adrenalina ⊣ secreción) baja la insulina propia en el esfuerzo, y la inyectada no puede bajar: es la hipoglucemia del ejercicio. Relaciones 470–489. Candidatos comprobados: 28126459 (consenso de ejercicio en la tipo 1, 2017), 27926890 (posición de la ADA, 2016), 10683091 (captación por contracción y sensibilidad 16 h después, frases cotejadas), 9781319 (producción hepática en el ejercicio, frases cotejadas), 24703052 y 9659671 (lactato), 33012641 y 20650471 (hipoglucemia nocturna tras el ejercicio) |
| G8 · Uso docente | Retos, notas de interacción, valores orientativos en mg/dL y mmol/L (glucemia, cetonas, HbA1c, bicarbonato, péptido C) | Candidatos con frase cotejada: 3524617 (70–130 mg/dL en el sano), 15887449 (criterios de cetoacidosis), 18540046 (HbA1c y glucosa media: AG = 28,7 × A1C − 46,7) |
| Fuera | Estado hiperglucémico hiperosmolar con su deshidratación (no hay agua ni sodio corporal en el tema; ver P9), hormona de crecimiento y fenómeno del alba, glucógeno muscular como depósito propio, gluconeogénesis renal, aminoácidos y proteólisis, tejido adiposo como nodo propio, complicaciones crónicas (retinopatía, nefropatía, neuropatía), diabetes gestacional, MODY, insuficiencia suprarrenal | Ver «Límites conocidos» |

## Esquema: qué cambia respecto a los otros temas

| Concepto | Hipertensión | Natremia | Insuficiencia cardíaca | Glucemia |
| --- | --- | --- | --- | --- |
| Lo que se mueve | Presión | Agua y sodio | Bomba y congestión | **Combustible**: glucosa, glucógeno, grasa y cetonas |
| Acumuladores | Volemia | Agua y sodio | Agua y sodio | **Glucógeno hepático** (uno) |
| Sensor principal | Barorreceptores y riñón | Osmorreceptores y volumen circulante | Volumen circulante efectivo | **El islote**: la célula β ve la glucosa; la α, la glucosa y la insulina de al lado |
| Hiperglucemia | — | Causa (rueda C9, `hiperglucemia`) | — | **Salida** calculada (`glucemia`); las relaciones de la natremia que salían de la rueda se reutilizan con asterisco (203\*, 209\*, 211\*) |
| Lo lento | Rigidez y placa | Osmolitos | Remodelado | **HbA1c** (solo estado estable) y el glucógeno vacío del ayuno largo |

### El combustible, en el modelo

- **Glucemia** (salida, suma): sube con la producción hepática (426) y con la comida (431); baja con la captación del músculo (429) y con la glucosuria (435). Es una suma con tanh como en los otros temas: no es un balance de masas (ver P2).
- **Producción hepática de glucosa** (`phg`): nodo **derivado** (como la PAM), la mitad de la glucogenólisis y la mitad de la gluconeogénesis. Tras el ayuno de la noche las dos aportan a partes parecidas (11237214: «about 50 percent»; 10070020: 40 % y 60 %); en el ayuno largo manda la gluconeogénesis (24692138). Al ser derivado, el peso de cada vía se ve sin relaciones nuevas y sale de la frase.
- **Glucógeno hepático** (mecanismo, **acumulador**): entra con la insulina (420) y con la comida (432); sale con la glucogenólisis (421). La glucogenólisis depende de lo que queda (418) y, con el depósito vacío, ni el glucagón ni la adrenalina sacan glucosa de él (419). En «minutos» no se mueve; en «días» se vacía con el ayuno; en estado estable llega a su equilibrio.
- **Insulina**: «Secreción de insulina» (la célula β, lo que mide el péptido C) es distinta de «Insulina» (lo que llega a los tejidos). Las separa el hígado, que retiene casi el 80 % en el primer paso (15919785), y el riñón, que aclara la insulina y el péptido C (407, 409). La separación prepara la G6: la insulina inyectada llega a «Insulina» sin pasar por la célula β.

### Cinco reglas del modelo

**1. La resistencia corta el tono, no solo el exceso (`bloquea`, no `modula`).** En el motor, 0 es lo normal y una relación lleva la desviación de su origen. Si la resistencia a la insulina fuera un `modula` de las acciones de la insulina, con la insulina en su tono normal no haría nada: el prototipo lo confirmó (resistencia sola: todo «=»). Por eso la 410 es un **bloqueo** con origen en una causa, como la 219 de la natremia (la diabetes insípida nefrogénica bloquea la 11): corta también el tono normal de las acciones de la insulina sobre el hígado y el músculo (415, 422 y 427). La compensación sale sola: la glucosa sube un poco, la célula β segrega más y la hiperinsulinemia recupera casi toda la acción (12663459, 22474039). Con el bloqueo a 0,5, compensarla del todo pediría una insulina de +1 (el tope): la compensación es casi completa y la glucosa queda algo alta, como en la «alostasis» de 12663459. Con un bloqueo mayor ya no cabría; la tipo 2 necesita además el déficit.

**2. Poca insulina basta para frenar la grasa.** La lipólisis es muy sensible a la insulina: se frena casi del todo con concentraciones bajas, mientras que la captación muscular necesita concentraciones altas (22474039, 8741810, 17161228). En el modelo, la 436 (insulina ⊣ lipólisis) actúa **solo por debajo de −0,3** (umbral negativo) y fuerte (1,5): la lipólisis y las cetonas solo se disparan cuando la insulina casi falta. Es lo que separa la tipo 1 (cetosis) de la tipo 2 (casi sin cetosis, 15887451) y el caso 5 (insulina residual). El precio: con la insulina alta (comida, hiperinsulinemia) la lipólisis no baja de lo normal en el modelo (ver «Límites»).

**3. Las cetonas tardan horas.** La 441 (cetogénesis → cetonas) es de «Horas» (en un tema sin «Horas» actúa desde «días»; en la G6, también en «Horas»). La adrenalina del estrés sube la lipólisis en minutos, pero las cetonas no suben hasta horas después; y el ayuno de un día no da cetosis «en minutos». Lo mismo el cortisol (448 y 449): su acción tarda horas (41621661: la hiperglucemia de los corticoides de la mañana es de la tarde).

**4. El ayuno quema grasa aunque la glucosa no baje.** En el ayuno la lipólisis sube aunque se mantenga la glucosa (2405701). La 425 (ingesta → lipólisis, solo con la rueda por debajo de 0 y desde «días») lo dice como camino. Sin ella el prototipo daba un ayuno sin cetosis (la glucosa apenas bajaba y la insulina tampoco). La alternativa probada, que el ayuno bajara la secreción de insulina, subía la glucosa en ayunas: se descartó.

**5. HbA1c solo en estado estable, y los topes declarados.** La 446 (glucemia → HbA1c) es de estado estable: en minutos y en días la HbA1c es «=», y esa es la lección (18540046: refleja los 3 meses anteriores). Se usa `fueraDeRango.casos: 'declarados'` como en la natremia y la IC: el glucógeno en −1 es aceptable en el ayuno largo (caso 3) y en la tipo 1 sin insulina en estado estable (caso 4, que no es un estado real: sin insulina no se llega a un equilibrio), y en ningún otro.

## Nodos

### Causas: 6 ruedas

| Id | Rueda | Rango y extremos | Frecuencia | Reutilizada |
| --- | --- | --- | --- | --- |
| C1 | Déficit de insulina (fallo de la célula β) | 0 → +1 | Común | Nueva (`deficitInsulina`). +1: tipo 1 sin insulina; 0,3–0,5: la célula β que ya no alcanza de la tipo 2 |
| C2 | Resistencia a la insulina | 0 → +1 | Común | Nueva (`resistenciaInsulina`): obesidad visceral, sedentarismo, genética |
| C3 | Ingesta | −1 ayuno prolongado → +1 comida rica en hidratos | Común | Nueva (`ingesta`). 0: come con normalidad (en «minutos», antes de comer) |
| C4 | Estrés agudo | 0 → +1 | Común | Nueva (`estresAgudo`): infección, cirugía, traumatismo, infarto |
| C5 | Corticoides | 0 → +1 | Común | Nueva (`corticoides`): tratamiento con glucocorticoides (o síndrome de Cushing) |
| C6 | Enfermedad renal | 0 → +1 | Común | Sí (`caidaFiltracion`, con nombre y explicación del tema, como en la IC) |

**Por qué estas seis.** Las dos primeras son los dos defectos de la diabetes (32872570, 27189025): separadas, una rueda por defecto, para que la tipo 2 sea **la suma de las dos** (resistencia +1 con déficit +0,3) y se vea por qué la resistencia sola no basta (caso 6). La ingesta es lo que más mueve la glucosa en el día. El estrés agudo y los corticoides son las dos causas de hiperglucemia sin diabetes previa que más se ven (40317019, 41621661) y van por separado porque actúan por caminos y escalas distintos: el estrés por la adrenalina en minutos (y el cortisol en horas), los corticoides solo por el cortisol y en horas. La enfermedad renal se reutiliza porque enseña tres trampas (la insulina y el péptido C que suben sin más secreción, la glucosuria que engaña y la HbA1c que engaña) y prepara la G6 (más riesgo de hipoglucemia con insulina, menos efecto del iSGLT2, metformina y lactato).

**Rueda de la ingesta.** Un solo mando con dos lados que actúan en escalas distintas: la **comida** (por encima de 0) actúa en «minutos» y, desde la G6, en «Horas» (`tiempo: 'minutos'`, `hasta: 'horas'`; la glucosa de una comida se absorbe en un par de horas); el **ayuno** (por debajo de 0) actúa desde «días» (vacía el glucógeno, sube la lipólisis). Se hace con `intensidad` e `intensidadNegativa` de cada relación, sin cambiar el motor. Ver P3.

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
| M9 | Producción hepática de glucosa | **Nuevo** (`phg`), **derivado**: ½ glucogenólisis + ½ gluconeogénesis |
| M10 | Captación de glucosa por el músculo (GLUT4) | **Nuevo** (`captacionMuscular`). No es el «Músculo periférico» (M22) de la IC, que es la capacidad oxidativa |
| M11 | Lipólisis (ácidos grasos libres) | **Nuevo** (`lipolisis`) |
| M12 | Cetogénesis | **Nuevo** (`cetogenesis`) |
| M13 | TFG | Sí (`tfg`) |
| M14 | Diuresis | Sí (`diuresis`; también en la analítica) |
| M15 | Osmolaridad plasmática | Sí (`osmP`) |
| M16 | Sed | Sí (`sed`) |

La vista los agrupa en cinco piezas (páncreas, hígado, músculo, grasa y riñón; ver G4).

### Salidas: 4 indicadores

| Id | Indicador | Cálculo | Qué lo determina | Reutilizado |
| --- | --- | --- | --- | --- |
| S1 | Glucemia | Suma | Producción hepática y comida (+); captación muscular y glucosuria (−) | **Nueva** (`glucemia`) |
| S2 | Cuerpos cetónicos (β-hidroxibutirato) | Suma | Cetogénesis (441, de «Horas») | **Nueva** (`cetonas`) |
| S3 | Lactato | Suma | Adrenalina (444); en la G6, metformina; en la G7, el esfuerzo | **Nueva** (`lactato`) |
| S4 | Glucosuria | Suma, de 0 a 1 | Glucemia por encima del umbral (433), modulada por la TFG (434) | **Nueva** (`glucosuria`) |

**Indicador principal (P5).** Se propone un **mapa glucosa–cetonas**: un plano con la glucemia en el eje horizontal (a la izquierda, hipoglucemia) y las cetonas en el vertical, con cuatro zonas: normal; hiperglucemia sin cetosis (tipo 2, corticoides, estrés); cetosis con glucosa normal o baja (ayuno; en la G6, el iSGLT2); y hiperglucemia con cetosis (cetoacidosis si además el bicarbonato baja). Es el equivalente del perfil hemodinámico de la IC: una función pura del tema, sin tocar el motor, con test. Cortes de partida: hiperglucemia con la glucemia ≥ 0,15; hipoglucemia ≤ −0,15; cetosis con las cetonas ≥ 0,15; «cetoacidosis» con cetosis y bicarbonato ≤ −0,15. La alternativa es un medidor de glucemia con bandas, como el de la natremia.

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

Escalas, intensidades y umbrales como en los otros temas: débil 0,3 · moderada 0,6 · fuerte 1,0; minutos · días · estado estable (y «Horas» en la G6). **Las nuevas se numeran desde la 401** (P4: 401–449 modelo, 450–469 tratamientos, 470–489 ejercicio, 490–499 reserva). El bloque del modelo queda **lleno** en la v0.1: lo que añadan la revisión de Fable o la calibración (G3) va a la reserva, empezando por las cuatro candidatas de «Relaciones de reserva». Las reutilizadas conservan número, signo, PMID y frase; las marcadas con \* cambian de origen o de destino respecto al primer tema que las usó y llevan explicación y frase propias (`Modelo.frases`). Las intensidades son de partida: se ajustan en la calibración (G3) y se informa a Edu en una tabla. «Horas» en la columna de tiempo: actúa en «Horas» (desde la G6) y desde «días»; no en «minutos».

### Páncreas e insulina

| # | Relación | Signo | Intensidad | Tiempo | PMID | Por qué |
| --- | --- | --- | --- | --- | --- | --- |
| 401 | Déficit de insulina → Secreción de insulina | − | Fuerte | Minutos | 40734585, 32872570, 27189025 | Tipo 1: destrucción autoinmune de las células β, déficit absoluto. Tipo 2: la secreción no alcanza |
| 402 | Déficit de insulina ⊗ 403 y 404 | modula (−1) | — | — | 33398164, 26876794 | La célula β perdida tampoco responde a la glucosa ni a las incretinas: se pierde la respuesta, no solo el tono |
| 403 | Glucemia → Secreción de insulina | + | Fuerte | Minutos | 33398164 | La glucosa es el estímulo principal de la célula β |
| 404 | Ingesta → Secreción de insulina | + (solo comida) | Débil-moderada (0,4) | Minutos, hasta «Horas» | 29364588, 26876794 | Efecto incretina: la glucosa por boca da dos o tres veces más insulina que la misma glucosa por vena (GIP y GLP-1) |
| 405 | Adrenalina → Secreción de insulina | − | Moderada | Minutos | 36387857, 28028077 (en ratones), 10855527 | Receptores α2 de la célula β: en el estrés y el esfuerzo, menos insulina para liberar reservas |
| 406 | Secreción de insulina → Insulina | + | Fuerte | Minutos | 15919785, 29752425 | Lo que sale del páncreas pasa por el hígado, que retiene la mayor parte en el primer paso |
| 407 | TFG → Insulina | − (solo por debajo de −0,3) | Débil | Minutos | 6389240, 1101090, 32455432 | El riñón aclara y degrada la insulina: con la TFG baja dura más (y el diabético necesita menos insulina) |
| 408 | Secreción de insulina → Péptido C | + | Fuerte | Minutos | 27196896, 26615015 | Se segrega a la vez que la insulina y el hígado no lo retiene: mide la secreción propia y separa la tipo 1 de la tipo 2 |
| 409 | TFG → Péptido C | − (solo por debajo de −0,3) | Moderada | Minutos | 477046 | El péptido C se elimina por el riñón: en la insuficiencia renal está alto sin más secreción |
| 410 | Resistencia a la insulina ⊘ 415, 422 y 427 | bloquea (0,5), corta el tono | — | — | 37248992, 12643178, 32872570, 27189025 | La insulina actúa menos en el músculo (GLUT4) y en el hígado (frena menos la producción). Bloqueo con origen en una causa, como la 219 (regla 1) |

### Glucagón y contrarregulación

| # | Relación | Signo | Intensidad | Tiempo | PMID | Por qué |
| --- | --- | --- | --- | --- | --- | --- |
| 411 | Glucemia → Glucagón | − | Moderada | Minutos | 24367972, 12766131 | La glucosa baja sube el glucagón, primera hormona que corrige la hipoglucemia; la alta lo frena |
| 412 | Secreción de insulina → Glucagón | − | Moderada | Minutos | 24367972, 16876586, 29412832 | La insulina del propio islote frena la célula α. Sin célula β (tipo 1), glucagón alto «paradójico» y sin respuesta a la hipoglucemia. Sale de la secreción, no de la insulina en sangre: la inyectada no hace de señal (G6) |
| 413 | Adrenalina → Glucagón | + | Débil | Minutos | 29563152 (células α de ratón y humanas) | La adrenalina es un estímulo potente del glucagón |
| 414 | Glucemia → Adrenalina | − (solo por debajo de −0,2) | Fuerte | Minutos | 23506375, 12766131, 2767340 | Tercera defensa contra la hipoglucemia; se vuelve crítica cuando falta el glucagón. Da los síntomas adrenérgicos que avisan (G6) |

### Hígado

| # | Relación | Signo | Intensidad | Tiempo | PMID | Por qué |
| --- | --- | --- | --- | --- | --- | --- |
| 415 | Insulina → Glucogenólisis | − | Fuerte | Minutos | 9502760, 8550823 | La insulina frena la salida neta de glucosa del glucógeno; tras una comida la producción hepática se suprime en media hora |
| 416 | Glucagón → Glucogenólisis | + | Fuerte | Minutos | 12626323 | El glucagón saca glucosa del glucógeno y frena su síntesis |
| 417 | Adrenalina → Glucogenólisis | + | Débil | Minutos | 10855527, 9781319 | La adrenalina sube la producción hepática; en las personas, su efecto directo es pequeño (sobre todo a través del glucagón y de la insulina que frena) |
| 418 | Glucógeno → Glucogenólisis | + | Fuerte (1,2) | Minutos | 8203517 | El glucógeno regula su propia salida: cuanto más hay, más se rompe. Cierra el acumulador (sin ella no hay equilibrio) |
| 419 | Glucógeno ⊗ 416 y 417 | modula (+1, solo por debajo de 0) | — | — | 404888 (en babuinos), 8203517 | Con el glucógeno vacío, ni el glucagón ni la adrenalina sacan glucosa de él |
| 420 | Insulina → Glucógeno | + | Moderada | Días | 11237214 | La insulina llena el depósito: con la tipo 1 mal controlada el hígado guarda un 30 % de lo normal |
| 421 | Glucogenólisis → Glucógeno | − | Fuerte | Días | 11237214, 32157774 | Lo que sale vacía el depósito: en el ayuno el glucógeno baja de forma lineal y tras la noche está bajo |
| 422 | Insulina → Gluconeogénesis | − | Moderada | Minutos | 24692138 | La insulina frena la gluconeogénesis; el glucagón la contrarresta |
| 423 | Glucagón → Gluconeogénesis | + | Fuerte | Minutos | 12626323 | El glucagón sube la gluconeogénesis |
| 424 | Cortisol → Gluconeogénesis | + | Moderada | Minutos (el cortisol ya llega en «Horas») | 26215992, 41621661 | Los glucocorticoides inducen las enzimas de la gluconeogénesis |
| 426 | Producción hepática → Glucemia | + | Fuerte | Minutos | 26549348 | La glucemia es el equilibrio entre la producción endógena y la captación; el exceso de producción es la mayor causa de la glucosa alta en ayunas de la tipo 2 |

### Músculo

| # | Relación | Signo | Intensidad | Tiempo | PMID | Por qué |
| --- | --- | --- | --- | --- | --- | --- |
| 427 | Insulina → Captación muscular | + | Fuerte | Minutos | 37248992 | La insulina lleva el GLUT4 a la membrana |
| 428 | Glucemia → Captación muscular | + | Débil | Minutos | 12643178 | Captación por la propia glucosa: si falla la de la insulina, la glucosa sube hasta que la compensa |
| 429 | Captación muscular → Glucemia | − | Fuerte | Minutos | 17403369 | La entrada en el músculo es lo que más baja la glucosa tras una comida |
| 430 | Cortisol → Captación muscular | − | Moderada | Minutos (el cortisol ya llega en «Horas») | 26215992 | Los glucocorticoides antagonizan la insulina en el músculo y la grasa: resistencia e hiperglucemia |

### Comida, ayuno y riñón

| # | Relación | Signo | Intensidad | Tiempo | PMID | Por qué |
| --- | --- | --- | --- | --- | --- | --- |
| 425 | Ingesta → Lipólisis | − (solo ayuno) | Moderada | Días | 2405701, 24692138 | En el ayuno sube la lipólisis aunque la glucosa no baje (regla 4) |
| 431 | Ingesta → Glucemia | + (solo comida) | **2** | Minutos, hasta «Horas» | 3524617 | La glucosa absorbida de la comida; el sano la mantiene entre 70 y 130 mg/dL. Fuerte doble: es la mayor entrada de glucosa del día y con 1 la glucemia del sano apenas subía (prototipo) |
| 432 | Ingesta → Glucógeno | + | Moderada | Días | 8550823, 32157774 | La comida llena el glucógeno; el ayuno deja de llenarlo |
| 433 | Glucemia → Glucosuria | + (solo por encima de 0,4) | Fuerte | Minutos | 27878313, 33190567, 31197753 | Por encima del umbral de reabsorción (unos 180 mg/dL en el sano; más alto en la tipo 2), lo filtrado de más sale por la orina |
| 434 | TFG ⊗ 433 | modula (+0,6) | — | — | 27878313, 26511213 | La glucosuria depende de lo filtrado: la válvula funciona mientras se mantenga la filtración |
| 435 | Glucosuria → Glucemia | − | Moderada | Minutos | 27878313, 33190567 | La glucosa que se pierde por la orina baja la glucemia: válvula de seguridad contra la hiperglucemia extrema |

### Grasa, cetonas y ácido-base

| # | Relación | Signo | Intensidad | Tiempo | PMID | Por qué |
| --- | --- | --- | --- | --- | --- | --- |
| 436 | Insulina → Lipólisis | − (solo por debajo de −0,3) | Fuerte (1,5) | Minutos | 22474039, 8741810, 17161228, 6122545 | Sin insulina, el tejido adiposo suelta ácidos grasos; la lipólisis se frena con muy poca insulina (regla 2) |
| 437 | Adrenalina → Lipólisis | + | Moderada | Minutos | 10855527, 8896990 | Las catecolaminas activan la lipólisis; su efecto cetogénico es solo a través de ella |
| 438 | Lipólisis → Cetogénesis | + | Fuerte | Minutos | 24692138, 8896990 | Más ácidos grasos en el hígado, más cuerpos cetónicos: por masa y porque se desvían hacia la cetogénesis |
| 439 | Glucagón → Cetogénesis | + | Moderada | Minutos | 6122545, 8896990, 42340294 | El glucagón activa la oxidación de los ácidos grasos en el hígado; lo que manda es la relación insulina/glucagón |
| 440 | Insulina → Cetogénesis | − | Débil | Minutos | 6122545, 8896990 | La insulina revierte la cetogénesis sobre todo porque baja los ácidos grasos (436); su efecto directo en el hígado es pequeño (respaldo débil) |
| 441 | Cetogénesis → Cetonas | + | Fuerte | **«Horas»** | 42340294, 6122545 | Acetoacetato, β-hidroxibutirato y acetona se acumulan en horas (regla 3) |
| 442 | Cetonas → Bicarbonato | − (solo por encima de 0,4) | Fuerte | Minutos | 42340294, 20308999 | Los cetoácidos consumen bicarbonato: la cetosis leve del ayuno apenas acidifica; la de la cetoacidosis, mucho |
| 443 | Lactato → Bicarbonato | − (solo por encima de 0,4) | Fuerte | Minutos | 20308999 | Acidosis láctica (G6 con metformina, G7 con el esfuerzo intenso) |
| 444 | Adrenalina → Lactato | + | Débil | Minutos | 24703052 | El lactato del estrés es sobre todo producción aeróbica por estímulo adrenérgico, no falta de oxígeno |
| 445 | Insulina → Potasio | − | Débil | Minutos | 6111930, 2509198 | La insulina mete el potasio en el hígado y el músculo: sin insulina el potasio de la sangre es normal o alto aunque falte en el cuerpo (G6: al tratar, baja) |
| 446 | Glucemia → HbA1c | + | Fuerte | **Estable** | 18540046 | La HbA1c mide la glucemia crónica: la media de los 3 meses anteriores |

### Estrés y corticoides

| # | Relación | Signo | Intensidad | Tiempo | PMID | Por qué |
| --- | --- | --- | --- | --- | --- | --- |
| 447 | Estrés agudo → Adrenalina | + | Fuerte | Minutos | 40757696, 40317019, 19465235 | La respuesta al estrés es neuroendocrina y simpática; la hiperglucemia de estrés cede cuando pasa la enfermedad |
| 448 | Estrés agudo → Cortisol | + | Moderada | **«Horas»** | 20053534, 40317019 | Sube el cortisol (con la ACTH, la adrenalina y la noradrenalina); su efecto sobre la glucosa tarda horas |
| 449 | Corticoides → Cortisol | + | Fuerte | **«Horas»** | 41621661, 26215992 | La hiperglucemia de los corticoides es frecuente aun sin diabetes previa; sus mecanismos: resistencia, gluconeogénesis y célula β |

### Reutilizadas

| # | Relación | Signo | Intensidad | Tiempo | PMID | Por qué (en este tema) |
| --- | --- | --- | --- | --- | --- | --- |
| 41 | Enfermedad renal → TFG | − | Fuerte | Estable | (los de la 41) | Reutilizada tal cual, como en la IC |
| 45 | TFG → Creatinina | − (umbral −0,3) | Fuerte | Días | (los de la 45) | Igual |
| 203\* | Glucosuria → Diuresis | + | Moderada (sin umbral: la glucosuria ya lo lleva) | Minutos | 9398128, 2509198 | **Con asterisco**: en la natremia sale de la rueda «Hiperglucemia»; aquí, de la glucosuria. La glucosa en la orina arrastra agua (diuresis osmótica) y la poliuria cede al bajar la glucosa hacia el umbral |
| 209\* | Glucemia → Natremia | − (solo por encima de 0,4) | 0,45 | Minutos | 10225241 (la frase de la 209) | **Con asterisco**: de la rueda «Hiperglucemia» a la salida «Glucemia». La glucosa saca agua de las células y diluye el sodio; con el umbral, la glucemia de una comida no la mueve |
| 211\* | Glucemia → Osmolaridad plasmática | + (solo por encima de 0,4) | Fuerte | Minutos | 32984372 (la frase de la 211) | **Con asterisco**: ídem. La glucosa alta sube la tonicidad |
| 9 | Osmolaridad → Sed | + | Fuerte | Minutos | (los de la 9); en la ficha, 35254878 | Polidipsia: con la poliuria y la pérdida de peso, los síntomas de la tipo 1 al debut |

**Cuentas:** 49 nuevas (401–449: 45 de suma, 3 `modula` y 1 `bloquea`; tabla de abajo) y 6 reutilizadas (9, 41, 45, 203\*, 209\*, 211\*). Las 3 con asterisco cambian el origen de la rueda «Hiperglucemia» de la natremia por un nodo calculado de este tema. La 425 va fuera de su bloque (en «Comida, ayuno y riñón»): entró con el prototipo.

| Tipo | Relaciones nuevas | Cuántas |
| --- | --- | --- |
| Suma | 401, 403–409, 411–418, 420–433, 435–449 | 45 |
| Modula | 402, 419, 434 | 3 |
| Bloquea | 410 | 1 |

### Relaciones de reserva (490–499, candidatas con frase cotejada)

No entran en la v0.1. Quedan anotadas por si la revisión o la calibración las piden:

| # propuesto | Relación | PMID | Para qué |
| --- | --- | --- | --- |
| 490 | Glucemia → Glucogenólisis (−): autorregulación hepática | 9502760, 9781319 | Si la producción hepática no se frena bastante con la glucosa alta (caso 2) |
| 491 | Adrenalina → Potasio (−) | 6111930 | Hipopotasemia del estrés (20053534) y, en la G6–G7, del salbutamol o el esfuerzo |
| 492 | Lipólisis → Gluconeogénesis (+): «puerta única» de la insulina | 9399959 | Si la gluconeogénesis del ayuno y de la tipo 1 se queda corta |
| 493 | Resistencia a la insulina ⊘ 436 (resistencia del tejido adiposo) | 22474039, 8741810 | Si la revisión pide más ácidos grasos en la tipo 2 (la hiperinsulinemia la compensa, 22474039) |

### Relaciones que no pasan a este tema

| # | Relación | Por qué no |
| --- | --- | --- |
| 51, 52, 53, 23, 79 | Simpático → frecuencia, contractilidad, resistencia, renina, β2 | El tema no tiene corazón ni vasos: la adrenalina solo actúa sobre el combustible |
| 94 | Sesión aeróbica → Simpático | Entra en la G7, con el ejercicio |
| 355 | iSGLT2 → Reabsorción de Na | Entra o no en la G6; este tema no tiene sodio corporal |
| 203, 209, 211 sin asterisco, 231, 234 | Hiperglucemia → diuresis, natremia, osmolaridad, reabsorción de Na, sodio urinario | La hiperglucemia es aquí una salida; las tres primeras pasan con asterisco; la 231 y la 234 piden el sodio corporal, que no está (P9) |
| 8, 11, 16 y el resto del agua | ADH, acuaporinas | Sin balance de agua en la v0.1 (P9) |

## Respaldo débil (para Edu)

No hay supuestos sin frase. Quedan tres relaciones con respaldo más flojo:

| # | Respaldo | Qué se hace |
| --- | --- | --- |
| 419 | Glucógeno ⊗ glucagón y adrenalina: la frase directa es en babuinos (404888); en personas, que el glucógeno regula su propia salida (8203517) | Entra; la G2 puede buscar una frase en personas (glucógeno vacío y respuesta al glucagón) |
| 413 | Adrenalina → Glucagón: estudio en células α de ratón y de islotes humanos (29563152) | Entra débil |
| 440 | Insulina → Cetogénesis: una revisión dice que la insulina revierte la cetogénesis (6122545) y otra que una subida corta de insulina no la frena directamente (8896990) | Entra débil: lo que manda es la 436 (la insulina frena los ácidos grasos) |

La 405 se apoya en estudios en ratones (36387857, 28028077), pero tiene una revisión en personas (10855527).

## Frases de los artículos nuevos

**Método de cotejo (28 nov 2026).** Cada frase se buscó con E-utilities (`efetch` de PubMed; si no estaba en el resumen, `elink` a PubMed Central y `efetch` del texto completo, con el cuerpo de `cuerpoPmc`) y se comparó con `esta` después de normalizar el XML con `normalizarXml` y la frase con `normalizarFrase`, las tres funciones de `scripts/cotejo.ts`, igual que `npm run cotejar`. El script desechable (`/tmp/claude-0/g1s/cotejar-g1.mts`, fuera del repositorio) leyó las frases de esta tabla y de la de candidatos de la G6–G8: **todas literales en el resumen** (resultado al final del apartado). Al construir (G2) pasan a la bibliografía común con su cita Vancouver y `npm run cotejar -- glucemia` las repite.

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
| 22474039 | Conte et al., Multiorgan insulin sensitivity (Diabetes Care 2012) | «Endogenous glucose production and adipose tissue lipolytic rate are both very sensitive to small increases in circulating insulin, whereas stimulation of muscle glucose uptake is minimal until high physiological plasma insulin concentrations are reached.» · «Hyperinsulinemia within the normal physiological range can compensate for both liver and adipose tissue insulin resistance, but not skeletal muscle insulin resistance, in obese people who have normal glucose tolerance.» | 436, 410, caso 6, 493 |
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
| 2405701 | Klein et al., Glucose and lipolysis during fasting (Am J Physiol 1990) | «These studies demonstrate that the decline in plasma glucose contributes to, but is not required for, the increase in lipolysis during fasting.» | 425 |
| 27878313 | Vallon y Thomson, Renal glucose reabsorption and SGLT2 (Diabetologia 2017) | «When blood glucose levels increase to the point that the filtered load exceeds this limit, the surplus is excreted in the urine.» · «Thus, the kidney provides a safety valve that can prevent extreme hyperglycaemia as long as glomerular filtration is maintained.» | 433, 434, 435 |
| 33190567 | Gronda et al., Glucose metabolism in the kidney (J Am Heart Assoc 2020) | «In patients with diabetes mellitus, the renal maximum glucose reabsorptive capacity, and the threshold for glucose passage into the urine, are higher and contribute to the hyperglycemic state.» · «The net effects of SGLT2 inhibition are to drive a reduction in plasma glucose levels, improving insulin secretion and sensitivity.» | 433, 435, G-E5 |
| 31197753 | Osaki et al., Renal threshold for glucose in T1DM (Diabetes Ther 2019) | «The renal threshold for glucose reabsorption in patients with T1DM was near the normal range and significantly lower than that in patients with T2DM.» | 433, G-E5 |
| 26511213 | Mondick et al., Empagliflozin and renal glucose reabsorption (Diabetes Obes Metab 2016) | «Urinary glucose excretion (UGE) was described as dependent on renal glucose filtration and reabsorption; splay of the glucose reabsorption/excretion curves was considered.» | 434 |
| 9398128 | Spira et al., Polyuria in poorly controlled diabetes (Am J Kidney Dis 1997) | «Polyuria due to a glucose-induced osmotic diuresis is common in patients with hyperglycemia.» · «This diuresis usually abates when the plasma glucose level approaches its renal threshold; the usual time course is less than 8 hours after commencing therapy.» | 203\* |
| 2509198 | Israel, Diabetic ketoacidosis (Emerg Med Clin North Am 1989) | «Treatment includes replacement of fluid and electrolytes lost through osmotic diuresis.» · «Failure to recognize the magnitude of total-body potassium depletion and to begin replacement despite an initially normal serum potassium level may lead to fatal cardiac arrhythmia.» | 203\*, 445, G6 |
| 35254878 | Syed, Type 1 diabetes mellitus (Ann Intern Med 2022) | «This results in hyperglycemia and ketosis; thus, insulin replacement is vital to management.» · «Symptoms include polyuria, polydipsia, and weight loss.» | Caso 4, 9 (ficha) |
| 6122545 | Foster y McGarry, The regulation of ketogenesis (Ciba Found Symp 1982) | «Ketone bodies accumulate in the plasma in conditions of fasting and uncontrolled diabetes.» · «Insulin deficiency triggers the lipolytic process in adipose tissue with the result that free fatty acids pass into the plasma for uptake by liver and other tissues.» · «Glucagon appears to be the primary hormone involved in the induction of fatty acid oxidation and ketogenesis in the liver.» · «Administration of food after a fast, or of insulin to the diabetic subject, reduces plasma free fatty acid concentrations, increases the liver concentration of malonyl-CoA, inhibits carnitine acyltransferase I and reverses the ketogenic process.» | Caso 3, 436, 439, 440, 441, G-E2 |
| 8896990 | Beylot, Regulation of in vivo ketogenesis (Diabetes Metab 1996) | «An increase in FFA availability augmented KB production not only by a mass effect but also by a diversion of hepatic fatty acid metabolism towards ketogenesis.» · «Glucagon stimulated hepatic ketogenesis, whereas a short-term increase in insulinemia within the physiological range appeared to have no restrictive action.» · «The ketogenic effect of epinephrine and thyroid hormones depended only on their stimulatory action on lipolysis and FFA availability.» | 438, 439, 440, 437 |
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
| 9399959 | Mittelman et al., Indirect effect of insulin on EGP (J Clin Invest 1997) | «We have suggested that this mechanism involves insulin suppression of adipocyte lipolysis, leading to lowered FFA and reduced EGP ("Single Gateway Hypothesis").» | 492 |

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

**Resultado del cotejo (28 nov 2026):** ver el final del documento («Comprobación de las frases»).

## Comprobación con un prototipo

Antes de entregar la propuesta se montó tal cual (49 relaciones nuevas, 6 reutilizadas, intensidades de partida de este documento) en un prototipo desechable fuera del repositorio, con el motor real (`simular` de `src/motor/motor.ts`) y los parámetros de partida de la IC (amortiguación 0,15, paso 0,005, horizonte de «días» 0,45). No es una calibración: sirve para separar lo que se arregla con intensidades de lo que no. Converge en todos los casos.

**Lo que cambió el prototipo (ya incorporado):**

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

**Resultado con estas intensidades:** 18 de las 372 celdas comprobadas de la tabla de casos quedan fuera de su flecha. Son el trabajo de la G3:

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

Valores del prototipo de los casos que más enseñan (para la revisión):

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

Las flechas de la tabla salen de la fisiología y se contrastaron después con el prototipo: donde no coinciden se ha dejado la fisiológica y se anota arriba como trabajo de calibración.

## Casos y resultados esperados (batería de tests)

Flechas con los umbrales de siempre (= por debajo de 0,15 · ↑/↓ hasta 0,5 · ↑↑/↓↓ desde 0,5). «—»: no se comprueba en ese caso. Son flechas de partida: la calibración (G3) dirá cuáles no caben y quedarán como `pendientes` con su motivo.

| N.º | Caso | Ruedas | Escala |
| --- | --- | --- | --- |
| 1 | Control: sano | Ninguna | Minutos y estable: todo «=» |
| 2 | Tras una comida rica en hidratos | Ingesta +1 | Minutos |
| 3 | Ayuno (cetosis fisiológica) | Ingesta −1 | Días y estable (tope del glucógeno aceptado en estable si llega) |
| 4 | Diabetes tipo 1 sin insulina: hacia la cetoacidosis | Déficit +1 | Días y estable (tope del glucógeno declarado) |
| 5 | Insulina residual | Déficit +0,5 | Estable |
| 6 | Resistencia a la insulina compensada (prediabetes) | Resistencia +1 | Estable |
| 7 | Diabetes tipo 2 | Resistencia +1, déficit +0,3 | Estable |
| 8 | Diabetes tipo 2 tras una comida | Resistencia +1, déficit +0,3, ingesta +1 | Minutos |
| 9 | Estrés agudo en una persona sana | Estrés +1 | Minutos |
| 10 | Estrés agudo en la tipo 2 (una infección) | Estrés +1, resistencia +1, déficit +0,3 | Días |
| 11 | Diabetes tipo 1 con una infección | Déficit +0,8, estrés +1 | Días |
| 12 | Corticoides en una persona sana | Corticoides +1 | Estable |
| 13 | Corticoides con resistencia (diabetes esteroidea) | Corticoides +1, resistencia +1 | Estable |
| 14 | Diabetes tipo 2 con enfermedad renal | Resistencia +1, déficit +0,3, enfermedad renal +1 | Estable |
| 15 | Control: enfermedad renal sola | Enfermedad renal +1 | Estable |

El caso 4 en «minutos» no se comprueba: la glucemia es una suma sin inercia y en «minutos» ya saldría alta, cuando de verdad tarda horas (P2). La escala de la tipo 1 sin insulina es «días» (y «Horas» desde la G6).

### Páncreas, hormonas y grasa

| Caso | Insulina | Péptido C | Glucagón | Adrenalina | Cortisol | Lipólisis |
| --- | --- | --- | --- | --- | --- | --- |
| 2. Tras una comida rica en hidratos · minutos | ↑ o ↑↑ | ↑ o ↑↑ | ↓ o ↓↓ | = | = | = o ↓ |
| 3. Ayuno · días | = o ↓ | = o ↓ | = o ↑ | = | = | ↑ o ↑↑ |
| 3. Ayuno · estable | = o ↓ | = o ↓ | = o ↑ | = | = | ↑↑ |
| 4. Tipo 1 sin insulina · días | ↓↓ | ↓↓ | = o ↑ | = | = | ↑↑ |
| 4. Tipo 1 sin insulina · estable | ↓↓ | ↓↓ | ↑ | = | = | ↑↑ |
| 5. Insulina residual · estable | ↓ | ↓ | = o ↑ | = | = | = o ↑ |
| 6. Resistencia compensada · estable | ↑ o ↑↑ | ↑ o ↑↑ | = o ↓ | = | = | = o ↓ |
| 7. Tipo 2 · estable | = o ↑ | = o ↑ | = o ↑ | = | = | = |
| 8. Tipo 2 tras una comida · minutos | ↑ | ↑ | = o ↓ | = | = | = |
| 9. Estrés agudo · minutos | = o ↓ | = o ↓ | = o ↑ | ↑↑ | = | ↑ |
| 10. Estrés agudo en la tipo 2 · días | ↓ | ↓ | = o ↑ | ↑↑ | ↑↑ | ↑ o ↑↑ |
| 11. Tipo 1 con una infección · días | ↓↓ | ↓↓ | ↑ | ↑↑ | ↑↑ | ↑↑ |
| 12. Corticoides · estable | ↑ | ↑ | = o ↓ | = | ↑↑ | = |
| 13. Corticoides con resistencia · estable | ↑ | ↑ | ↓ o ↓↓ | = | ↑↑ | = |
| 14. Tipo 2 con enfermedad renal · estable | = o ↑ | ↑ | = o ↑ | = | = | = |
| 15. Control: enfermedad renal sola · estable | = o ↑ | ↑ | = | = | = | = |

### Hígado y músculo

| Caso | Glucógeno | Glucogenólisis | Gluconeogénesis | Producción hepática | Captación muscular |
| --- | --- | --- | --- | --- | --- |
| 2. Tras una comida rica en hidratos · minutos | = | ↓ o ↓↓ | ↓ o ↓↓ | ↓↓ | ↑ o ↑↑ |
| 3. Ayuno · días | ↓ | ↓ | = o ↑ | = o ↓ | = o ↓ |
| 3. Ayuno · estable | ↓↓ | ↓ o ↓↓ | ↑ | = o ↓ | = o ↓ |
| 4. Tipo 1 sin insulina · días | ↓ | ↑ | ↑ o ↑↑ | ↑ o ↑↑ | ↓ |
| 4. Tipo 1 sin insulina · estable | ↓↓ | — | ↑↑ | ↑ o ↑↑ | ↓ |
| 5. Insulina residual · estable | ↓ | — | ↑ | = o ↑ | ↓ |
| 6. Resistencia compensada · estable | = | = o ↑ | = | = | = o ↓ |
| 7. Tipo 2 · estable | ↓ | — | = o ↑ | = o ↑ | ↓ |
| 8. Tipo 2 tras una comida · minutos | = | — | — | = o ↓ | = o ↓ |
| 9. Estrés agudo · minutos | = | ↑ | = o ↑ | ↑ | = o ↓ |
| 10. Estrés agudo en la tipo 2 · días | ↓ | ↑ | ↑↑ | ↑↑ | ↓ o ↓↓ |
| 11. Tipo 1 con una infección · días | ↓ | ↑ | ↑↑ | ↑↑ | ↓↓ |
| 12. Corticoides · estable | ↑ o ↑↑ | = o ↑ | = o ↑ | = o ↑ | ↓ |
| 13. Corticoides con resistencia · estable | ↑ | ↑ | = o ↑ | ↑ | ↓ o ↓↓ |
| 14. Tipo 2 con enfermedad renal · estable | ↓ | — | = o ↑ | = o ↑ | ↓ |
| 15. Control: enfermedad renal sola · estable | = | = | = | = | = |

### Sangre, orina y analítica

| Caso | Glucemia | Glucosuria | Cetonas | Bicarbonato | Lactato | HbA1c | Potasio | Natremia | Diuresis | Creatinina |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2. Tras una comida rica en hidratos · minutos | ↑ | = | = | = | = | = | = o ↓ | = | = | = |
| 3. Ayuno · días | = o ↓ | = | ↑ | = | = | = | = | = | = | = |
| 3. Ayuno · estable | = o ↓ | = | ↑↑ | = o ↓ | = | = o ↓ | = | = | = | = |
| 4. Tipo 1 sin insulina · días | ↑↑ | ↑ o ↑↑ | ↑↑ | ↓ o ↓↓ | = | = | ↑ | ↓ | ↑ | = |
| 4. Tipo 1 sin insulina · estable | ↑↑ | ↑ o ↑↑ | ↑↑ | ↓↓ | = | ↑↑ | ↑ | ↓ | ↑ | = |
| 5. Insulina residual · estable | ↑ | = o ↑ | = o ↑ | = | = | ↑ | = | = | = | = |
| 6. Resistencia compensada · estable | = o ↑ | = | = o ↓ | = | = | = o ↑ | = | = | = | = |
| 7. Tipo 2 · estable | ↑ o ↑↑ | = o ↑ | = | = | = | ↑ o ↑↑ | = | = o ↓ | = | = |
| 8. Tipo 2 tras una comida · minutos | ↑↑ | ↑ | = | = | = | = | = | ↓ | = o ↑ | = |
| 9. Estrés agudo · minutos | ↑ | = | = | = | ↑ | = | = | = o ↓ | = | = |
| 10. Estrés agudo en la tipo 2 · días | ↑↑ | ↑ | = o ↑ | = o ↓ | ↑ | = | = o ↑ | ↓ | ↑ | = |
| 11. Tipo 1 con una infección · días | ↑↑ | ↑ o ↑↑ | ↑↑ | ↓↓ | ↑ | = | ↑ | ↓ | ↑ | = |
| 12. Corticoides · estable | = o ↑ | = | = o ↓ | = | = | = o ↑ | = | = | = | = |
| 13. Corticoides con resistencia · estable | ↑↑ | = o ↑ | ↓ | = | = | ↑ o ↑↑ | = | = o ↓ | = | = |
| 14. Tipo 2 con enfermedad renal · estable | ↑ | = | = | = | = | ↑ | = o ↑ | = o ↓ | = | ↑ o ↑↑ |
| 15. Control: enfermedad renal sola · estable | = | = | = | = | = | = | = | = | = | ↑ o ↑↑ |

**Lo que no se comprueba («—»):** la glucogenólisis de los casos 4 (estable), 5, 7 y 14 (con el glucógeno bajo, la insulina que falta la sube y el depósito vacío la baja: depende de la calibración) y la gluconeogénesis del caso 8 (en minutos, tras la comida, se cruzan la insulina que sube poco y el glucagón que baja).

**Topes declarados:** glucógeno en los casos 3 (estable) y 4 (estable). En ningún otro.

**El mapa glucosa–cetonas esperado** (si se aprueba P5): 1 normal; 2 hiperglucemia leve sin cetosis; 3 cetosis con glucosa normal; 4 y 11 hiperglucemia con cetosis y bicarbonato bajo («cetoacidosis»); 5 hiperglucemia leve, al borde de la cetosis; 6, 7, 12 y 13 hiperglucemia sin cetosis; 9 hiperglucemia sin cetosis (en minutos las cetonas todavía no suben).

**Las parejas que mejor enseñan a diferenciar:**

- **Tipo 1 frente a tipo 2** (4 frente a 7): las dos con la glucosa alta. La 1 con la insulina y el péptido C muy bajos, el glucagón alto y cetonas; la 2 con la insulina y el péptido C normales o altos y sin cetonas.
- **Cetosis de ayuno frente a cetoacidosis** (3 frente a 4): cetonas altas en las dos; en el ayuno la glucosa es normal o algo baja y el bicarbonato casi no se mueve; en la cetoacidosis la glucosa está muy alta y el bicarbonato cae.
- **Poca insulina frente a nada de insulina** (5 frente a 4): con la mitad de la célula β, la glucosa ya sube pero las cetonas casi no. Hace falta muy poca insulina para frenar la grasa.
- **Resistencia frente a diabetes** (6 frente a 7): la resistencia sola se compensa con más insulina; la diabetes llega cuando además la célula β no alcanza.
- **La misma comida** (2 frente a 8): en el sano la glucosa sube poco y la insulina mucho; en la tipo 2 la glucosa sube mucho y aparece glucosuria.
- **El mismo estrés** (9, 10 y 11): en el sano, una subida de la glucosa que se corrige sola; en la tipo 2, hiperglucemia marcada; en la tipo 1, la cetoacidosis.
- **Corticoides** (12 frente a 13): en el sano la insulina lo compensa; con resistencia previa aparece la diabetes esteroidea.
- **El riñón engaña** (14 y 15 frente a 7): la insulina y el péptido C suben sin más secreción; la creatinina avisa.
- **La HbA1c solo en estado estable** (4 en «días» frente a «estable»): la glucosa ya está alta y la HbA1c todavía no se ha movido.

### Notas «La fisiología» (borrador para Fable 5.2)

| Caso | Nota |
| --- | --- |
| 1 | Entre comidas, el hígado suelta la glucosa que gastan el cerebro y los músculos; la insulina y el glucagón ajustan la salida para que la glucosa no se mueva |
| 2 | La glucosa de la comida y las hormonas del intestino suben la insulina. El hígado deja de soltar glucosa y guarda glucógeno; el músculo capta más. La glucosa sube un poco y vuelve |
| 3 | Sin comer, el hígado vacía el glucógeno en uno o dos días y después fabrica la glucosa (gluconeogénesis). La grasa se rompe y el hígado hace cuerpos cetónicos, que el cerebro aprovecha. La glucosa se mantiene normal o algo baja: es una cetosis sana |
| 4 | Sin insulina, el hígado suelta glucosa sin freno y el músculo no la capta. La grasa se rompe sin control y las cetonas se acumulan y acidifican la sangre. La glucosa pasa a la orina y arrastra agua: mucha orina y mucha sed |
| 5 | Con algo de insulina, la glucosa sube, pero la grasa sigue frenada: poca insulina basta para eso. Por eso la diabetes que conserva algo de célula β casi no hace cetosis |
| 6 | El músculo y el hígado responden menos a la insulina. El páncreas compensa fabricando más: la glucosa se queda casi normal a costa de una insulina alta |
| 7 | La resistencia ya no se compensa porque la célula β no alcanza. La insulina está normal o alta, pero es poca para lo que hace falta; el hígado suelta glucosa de más. No hay cetosis: la insulina que queda frena la grasa |
| 8 | La misma comida sube mucho más la glucosa: la insulina llega tarde y escasa, y el músculo responde poco. Si se pasa el umbral del riñón, hay glucosa en la orina |
| 9 | La adrenalina saca glucosa del hígado, frena la insulina y rompe grasa. La glucosa sube y el lactato también; las cetonas tardan horas en notarse. Cuando pasa el estrés, se corrige sola |
| 10 | En la tipo 2, la adrenalina y el cortisol de una infección suben la glucosa mucho más que en el sano. Puede aparecer algo de cetosis, pero lo típico es la glucosa muy alta con mucha orina |
| 11 | Una infección en la tipo 1 suma las hormonas de estrés a la falta de insulina: es la forma más frecuente de empezar una cetoacidosis |
| 12 | El cortisol hace que el músculo responda menos a la insulina y que el hígado fabrique más glucosa. En el sano, el páncreas lo compensa con más insulina |
| 13 | Si ya había resistencia, el páncreas no compensa los corticoides y aparece la diabetes esteroidea, sobre todo por la tarde con la dosis de la mañana |
| 14 | El riñón enfermo aclara menos insulina y péptido C: suben sin que el páncreas fabrique más. Antes de leerlos, mira la creatinina |
| 15 | La enfermedad renal sola apenas mueve la glucosa, pero sube el péptido C: es una trampa de la analítica |

## Errores frecuentes y matices (G-E1…G-E14)

Mismo criterio que en los otros temas: el motor sigue la fisiología estándar y la nota explica el matiz.

| # | Planteamiento simplificado | Fisiología estándar | En el simulador |
| --- | --- | --- | --- |
| G-E1 | La diabetes tipo 2 es falta de insulina | Son dos defectos: resistencia y una secreción que no alcanza. La insulina suele estar normal o alta; el péptido C separa los tipos (32872570, 15561905, 26615015) | Casos 6 y 7 frente al 4 |
| G-E2 | Las cetonas solo aparecen en la diabetes | Se acumulan en el ayuno y en la diabetes descontrolada (6122545, 182420) | Caso 3 |
| G-E3 | Cetosis es cetoacidosis | La cetosis del ayuno es benigna; la cetoacidosis junta cetonas, glucosa alta y pH bajo (42340294, 15887449) | Casos 3 y 4: bicarbonato |
| G-E4 | Sin cetonas no hay crisis | La crisis de la tipo 2 es la hiperosmolar, con poca o ninguna cetosis: queda algo de insulina (15887451, 28372715, 22474039) | Casos 5 y 7; la deshidratación queda fuera (P9) |
| G-E5 | La glucosa en orina mide la glucemia | Solo aparece por encima del umbral, que cambia entre personas y es más alto en la tipo 2, y depende de la filtración (27878313, 33190567, 31197753) | 433, 434; caso 14 |
| G-E6 | La HbA1c dice la glucosa de hoy | Es la media de 3 meses (18540046); con enfermedad renal puede engañar hacia arriba o hacia abajo (32455432) | HbA1c solo en estado estable; caso 4 en «días» |
| G-E7 | El ejercicio siempre baja la glucosa | Con insulina inyectada, que no puede bajar, baja mucho (hipoglucemia); con poca insulina, el esfuerzo intenso puede subirla y subir las cetonas (9781319, 12766131) | Fase G7 |
| G-E8 | En la tipo 1 el glucagón está bajo | Está alto (paradójico) y no responde a la hipoglucemia: falta la señal de la insulina del islote (29412832, 16876586) | 412; caso 4 |
| G-E9 | Insulina o péptido C altos = el páncreas fabrica más | El riñón enfermo los aclara menos (6389240, 477046) | 407, 409; casos 14 y 15 |
| G-E10 | La hipoglucemia del diabético es solo un exceso de insulina | Es el exceso más la contrarregulación que falla: la insulina inyectada no baja, el glucagón no sube y la adrenalina se embota (12766131, 23506375) | 412, 414; fase G6 |
| G-E11 | Los corticoides solo suben la glucosa del diabético | Es frecuente también sin diabetes previa (41621661) | Casos 12 y 13 |
| G-E12 | La glucosa en ayunas sale del glucógeno | Tras la noche, la mitad viene de la gluconeogénesis; en el ayuno largo, casi toda (11237214, 10070020, 24692138) | Nodo `phg`; caso 3 |
| G-E13 | El sodio bajo con la glucosa alta es falta de sodio | La glucosa saca agua de las células y diluye el sodio (10225241) | 209\*; casos 4 y 11 |
| G-E14 | La hiperglucemia de estrés es solo la adrenalina | También el cortisol, las citoquinas y una resistencia a la insulina reversible (40317019, 8287639) | Casos 9 y 10 |

## Escalas: qué significa cada una aquí

| Escala | En este tema | Qué se mueve | Qué no |
| --- | --- | --- | --- |
| Minutos | La primera hora: una comida, un susto, una sesión de ejercicio (G7) | Secreción de insulina, glucagón, adrenalina, glucogenólisis, captación, glucemia, lipólisis, lactato, potasio | El glucógeno (acumulador quieto), el cortisol, las cetonas y la HbA1c |
| Horas (desde la G6) | Como en la natremia y la IC: una partida (el paciente en «días» o en estado estable) y encima, durante unas horas, los tratamientos (insulina, glucosa) y la comida como desencadenante. Es la escala de la hipoglucemia y del tratamiento de la cetoacidosis | Además: cetonas y cortisol | La HbA1c; lo de estado estable, congelado en la partida crónica |
| Días | Uno a tres días: el glucógeno que se vacía con el ayuno o sin insulina, la cetosis que se instaura, la cetoacidosis que se forma, el cortisol actuando | Todo lo anterior y el glucógeno, con un horizonte finito | La HbA1c |
| Estado estable | Semanas o meses: el equilibrio del paciente. Es la escala de la tipo 2, de la resistencia, de los corticoides mantenidos y de la HbA1c | Todo, también la HbA1c | — |

Antes de la G6 el tema no tiene `horizonteHoras`: las relaciones marcadas «Horas» (441, 448, 449) actúan desde «días», que es lo que ya hace `relacionActiva` sin cambios.

## Qué se reutiliza

| Qué | Cuánto | Cómo |
| --- | --- | --- |
| Causas | 1 de 6 (enfermedad renal) | Mismo id; nombre y explicación del tema |
| Mecanismos | 5 de 16 (simpático, TFG, diuresis, osmolaridad, sed) | Mismo id; el simpático con el nombre «Adrenalina (simpático)» |
| Analítica | 3 de 6 (potasio, natremia, creatinina) | Igual |
| Relaciones | 6 de 55 (9, 41, 45, 203\*, 209\*, 211\*) | Mismo número, signo y PMID; 3 con asterisco y frase propia |
| Tratamientos y ejercicio (G6 y G7) | `isglt2` (F10); `sesionAerobica`, `sesionFuerza`, `entrenoAerobico`; la 94 | Nodos tal cual; relaciones nuevas en 450–469 y 470–489 |
| Motor | Todo: suma, acumulador (uno, como mecanismo), derivado como origen (como la PAM), `modula` con `soloNegativo` (419), `bloquea` con origen causa que corta el tono (410, como la 219), umbrales negativos y positivos, `intensidadNegativa` a 0 para un solo lado de la rueda (404, 425, 431, 414), tiempo «horas» con su significado actual | **Sin cambios de cálculo** en la G2 y la G3 |
| Interfaz | Registro de temas, mandos, fichas, analítica, casos, retos, avisos de tope declarados, letra grande, PWA | Solo lo de «Qué necesita el motor» |

## Qué necesita el motor y la interfaz

1. **Archivo nuevo de la biblioteca** `src/fisiologia/glucosa.ts` con los nodos nuevos y las relaciones 401–449, y sus frases en `bibliografia.ts`. No se cambia ninguna relación existente. Los artículos de la G6–G8 esperan a su fase («no hay citas sin usar»).
2. **Tema en construcción** (`src/temas/en-construccion.ts`) durante la G2 y la G3, con id `glucemia` (P10).
3. **Reasignaciones con asterisco** 203\*, 209\* y 211\* (origen `hiperglucemia` → `glucosuria` o `glucemia`), con frase propia en `Modelo.frases` y umbral del tema en `cambios` (0 en la 203\*; 0,4 en la 209\* y la 211\*). La rueda `hiperglucemia` de la natremia no cambia.
4. **Un acumulador que es mecanismo** (el glucógeno). El motor no distingue por tipo; hay que comprobar en la G2 que la vista, las fichas y los tests no den por hecho que los acumuladores son salidas.
5. **`bloquea` con origen causa** (410): ya existe con la 219. Comprobar que la ficha y los textos de «bloquea» no hablen de «fármaco» cuando el origen es una causa.
6. **Avisos de tope declarados** (`fueraDeRango.casos: 'declarados'`): glucógeno en los casos 3 y 4 (estable).
7. **Indicador principal nuevo** (`vista.indicador`): el mapa glucosa–cetonas (P5), función pura del tema con test, como el perfil de la IC.
8. **Vista central nueva** (`vista.central`, G4): ver el plan de fases.
9. **Avisos nuevos en la G6 y la G7** (cambio de motor en su fase, no en la G1): hipoglucemia (glucemia ≤ un umbral con insulina inyectada; con la contrarregulación que falla si el déficit es alto), cetoacidosis (cetonas y bicarbonato, con la glucosa alta o, con el iSGLT2, normal), y «no empezar el ejercicio» (glucosa muy alta con cetonas, o glucosa baja; G7). Con su frase cotejada, como los de la IC.
10. **Los otros tres temas, idénticos.** Las instantáneas de la hipertensión, la natremia y la IC (con las de tratamientos) se pasan en cada fase sin regenerarlas; `npm run fuentes` de los tres no debe cambiar sus documentos.
11. **Parámetros propios:** de partida los de la IC (amortiguación 0,15, paso 0,005, horizonte de «días» 0,45). El prototipo converge con ellos en todos los casos. El horizonte de «días» decide cuánto se vacía el glucógeno en el caso 3 (−0,23 en el prototipo): se calibra en la G3.

**Combinar temas** no se hace: la hipertensión o la insuficiencia cardíaca de un diabético se ven en su tema.

## Plan de fases

| Fase | Contenido | Modelo recomendado |
| --- | --- | --- |
| G1 · Modelo (este documento) | Propuesta con relaciones, frases cotejadas, prototipo, casos y preguntas | Opus 5.5 (hecho) |
| G1b · Revisión | Revisión fisiológica de la propuesta y v0.2 de este documento | **Fable 5.2 en una sesión aparte** |
| G2 · Modelo como datos | `glucosa.ts` (401–449), frases en la bibliografía, tema en construcción, 15 casos como tests (con `convergido` y el mapa glucosa–cetonas), cotejo con `npm run cotejar -- glucemia` | Opus 5.5 |
| G3 · Calibración | Intensidades hasta que pasen los casos (empezando por las 18 celdas del prototipo); tabla de ajustes (relación, antes, después, motivo) y celdas pendientes para Edu | Opus 5.5; revisión de la calibración con Fable 5.2 |
| G4 · Diseño de la vista | Encargo para el modo diseño de claude.ai con el sistema de diseño «Radiostasis». **Pensado primero para el móvil** y en **piezas reaprovechables** para el rediseño común del punto 9 del plan: **páncreas** (islote con células β y α; tamaño de las gotas = secreción), **hígado** (depósito de glucógeno que se llena y se vacía; dos grifos: glucogenólisis y gluconeogénesis), **músculo** (puertas GLUT4 que se abren con la insulina y, en la G7, con la contracción), **grasa** (gotas de ácidos grasos que van al hígado y vuelven como cetonas) y **riñón** (umbral como un rebosadero; glucosa en la orina). La sangre como canal que une las piezas, con la glucosa y las cetonas como puntos. Entregable: la tabla «valor del modelo → propiedad visual» y el mapa glucosa–cetonas | **Modo diseño de claude.ai** (encargo redactado con Opus 5.5) |
| G5 · Pantalla y fichas | Registro del tema, vista, indicador, fichas y «Qué mirar»; textos provisionales | Opus 5.5; textos con Fable 5.2; retoques pequeños de interfaz con Sonnet 5.5 |
| G6 · Tratamientos | Insulina rápida y basal, metformina, iSGLT2, agonista de GLP-1, glucosa oral e intravenosa. «Horas» con la comida como desencadenante. Avisos de **hipoglucemia** y de **cetoacidosis** (también euglucémica con el iSGLT2). Relaciones 450–469 | Opus 5.5; borrador revisado por Fable 5.2 |
| G7 · Ejercicio | Sesión aeróbica y de fuerza («Antes · Durante · Al terminar») y entrenamiento: captación por contracción, más sensibilidad después (hasta 16 h o más, 10683091), **hipoglucemia durante y después con insulina inyectada**, **hiperglucemia y cetosis si se empieza con poca insulina**, avisos de **cuándo no empezar** según glucemia y cetonas (con frases del consenso de 2017 y la posición de la ADA, en PMC) y «En la consulta de fisioterapia». Relaciones 470–489 | Opus 5.5; búsqueda de fuentes en una sesión aparte; revisión con Fable 5.2 |
| G8 · Uso docente | Retos, notas de interacción (también de los tratamientos y del ejercicio), valores orientativos en **mg/dL y mmol/L** (glucemia, cetonas, bicarbonato, HbA1c en % y mmol/mol con la glucosa media estimada, péptido C) | Opus 5.5; textos con Fable 5.2 |

## Preguntas para Fable y Edu

| # | Pregunta | Opción recomendada | Alternativas |
| --- | --- | --- | --- |
| P1 | ¿Las 6 causas? (déficit de insulina, resistencia, ingesta, estrés agudo, corticoides, enfermedad renal) | **Sí**, con la tipo 2 como suma de resistencia y déficit | Una rueda «Tipo 1» y otra «Tipo 2» (no deja ver por qué la resistencia sola no basta); juntar estrés y corticoides (mezcla minutos y horas); añadir edad u obesidad |
| P2 | ¿Glucemia como suma (sin inercia) y no como acumulador? | **Suma**, como el resto del motor: converge y basta para las flechas; la tipo 1 sin insulina se mira en «días» y no en «minutos» | Acumulador (balance producción − captación − glucosuria): más fiel en el tiempo, pero obliga a un equilibrio exacto (riesgo de topes) y a recalibrar todo |
| P3 | ¿Una rueda de ingesta con dos lados en escalas distintas (comida en minutos y «Horas»; ayuno desde «días»)? | **Sí**, con `intensidadNegativa` y `hasta`, sin tocar el motor | Dos ruedas («Comida» y «Ayuno»); o la comida solo como desencadenante de «Horas» desde la G6 |
| P4 | Numeración | **401–449 modelo** (lleno en la v0.1), **450–469 tratamientos**, **470–489 ejercicio**, **490–499 reserva** (las de la revisión y la calibración, empezando por las candidatas 490–493) | 401–459 modelo y bloques más cortos para tratamientos y ejercicio |
| P5 | ¿Indicador principal? | **Mapa glucosa–cetonas** (cuatro zonas, con la hipoglucemia a la izquierda y la cetoacidosis marcada por el bicarbonato) | Medidor de glucemia con bandas, como la natremia |
| P6 | Glucagón de la tipo 2: el modelo lo frena con la glucosa alta (↓) y la fisiología dice «inadecuadamente normal o alto» | **Aceptar «= o ↓» en la v0.1 y anotarlo en «Límites»**; revisarlo en la G3 | Relación nueva «resistencia ⊘ 411» (la célula α también se vuelve resistente) en la reserva, si hay frase |
| P7 | Resistencia por cortisol: suma sobre la captación (430) y no bloqueo | **Suma**, sin usar `bloquea` con origen mecanismo | `bloquea` 415, 422 y 427 con origen el cortisol (más fiel, uso nuevo del motor) |
| P8 | Caso 4 en estado estable (tipo 1 sin insulina) | **Mantenerlo** con el glucógeno como tope declarado: enseña la HbA1c y que sin insulina no hay equilibrio | Comprobar solo «días» |
| P9 | ¿Agua y sodio corporal (deshidratación de la cetoacidosis y del estado hiperosmolar)? | **No en la v0.1**: diuresis, sed y natremia como reflejo bastan para las flechas; el tema crece mucho con los acumuladores de la natremia | Importar el agua y el sodio de la natremia (231, 234, 13\*, 19\*…) para el estado hiperosmolar |
| P10 | Id del tema | **`#tema=glucemia`**, nombre corto «Glucemia y diabetes» | `#tema=diabetes` |
| P11 | ¿Respaldo débil (413, 419 en babuinos, 440)? | **Aceptarlo**, buscando en la G2 frases en personas para la 419 | Quitar la 419 (el glucógeno vacío seguiría frenando la glucogenólisis por la 418) |
| P12 | ¿La 436 solo por debajo de −0,3 (la lipólisis no baja de lo normal con la insulina alta)? | **Sí**: lo importante es que poca insulina basta para frenar la grasa | Lineal, sin umbral (la insulina residual da cetosis, contra la fisiología) |
| P13 | ¿Lactato en la G1, con una sola entrada (adrenalina)? | **Sí**: deja la salida lista para la metformina (G6) y el esfuerzo (G7) | Sacarlo hasta la G6 |

## Límites conocidos

- El modelo no está calibrado: las intensidades son de partida; el prototipo dejó 18 celdas fuera (apartado «Comprobación con un prototipo»).
- **La glucemia no tiene inercia** (P2): en «minutos» responde ya del todo. La tipo 1 sin insulina se mira en «días».
- **La lipólisis no baja de lo normal** con la insulina alta (regla 2, P12): las cetonas de la comida y de la hiperinsulinemia bajan por el glucagón (439) y la 440.
- **El glucagón de la tipo 2** sale frenado, no «inadecuadamente normal» (P6).
- **Sin agua ni sodio corporal** (P9): la diuresis, la sed y la natremia son reflejos; no hay deshidratación, ni estado hiperosmolar como tal.
- **Glucógeno muscular** no es un nodo: el del hígado es el único depósito. La gluconeogénesis renal, los aminoácidos y la proteólisis tampoco.
- **Hormona de crecimiento** fuera: sin fenómeno del alba.
- **La adrenalina** no baja el potasio en la v0.1 (candidata 491).
- **Enfermedad renal y HbA1c:** el modelo no ve la anemia ni los eritropoyetínicos que la falsean (32455432); se dice en la ficha.
- **Umbral renal de la glucosa** fijo (0,4, unos 180 mg/dL): no sube en la tipo 2 como en la realidad (33190567, 31197753).
- **El cortisol** de la rueda «Corticoides» es la actividad glucocorticoide: no distingue la dosis de la mañana de la de la tarde.
- La glucemia, las cetonas y la HbA1c salen de sumas: valen para las flechas, no para mg/dL o mmol/L (los valores orientativos llegan en la G8).
- Las frases son del resumen. Los artículos con texto completo en PubMed Central se leerán enteros al construir; ninguna cifra entra en las fichas sin frase cotejada.

## Comprobación de las frases

Cotejo hecho el 28 nov 2026 con el método descrito en «Frases de los artículos nuevos» sobre todas las frases entre comillas de las dos tablas de frases de este documento (relaciones nuevas, casos, errores frecuentes, reserva y candidatos de la G6–G8). Resultado: **126 frases de 75 artículos, las 126 literales en el resumen de PubMed; ninguna sin encontrar** (no hizo falta el texto completo de PubMed Central). Las frases de las reutilizadas (9, 41, 45 y las de la natremia que se copian para la 209\* y la 211\*) ya estaban cotejadas en sus temas.
