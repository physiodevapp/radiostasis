# Fase G8 de la glucemia: uso docente (borrador)

3 dic 2026 · rama `glucemia` · **borrador para Edu y para la revisión de Fable 5.2** (G8a). Solo documentos: no se ha tocado código, modelo ni tests.

La G8 es la fila del plan de `docs/glucemia/propuesta-modelo.md` y el punto 3 de «Qué queda» en `docs/glucemia/estado.md`: retos, notas de interacción (también de los tratamientos) y valores orientativos (glucemia en mg/dL y mmol/L con las anclas de C15, cetonas, HbA1c en % y mmol/mol). Sigue el camino de la IC8 (`docs/insuficiencia-cardiaca/propuesta-ic8.md`, revisada en `revision-ic8-fable.md` y `revision-ic8c-fable.md`), que dejó en el motor los retos con escala, partida, momento y fuentes, la partida del tema por defecto, el nivel `'ejercicio'` y el dibujo que no nombra la causa en un reto sin corregir (`ContextoVista.causasOcultas`). Los valores orientativos van aparte, en `docs/glucemia/valores-orientativos.md`.

## Resumen

- **13 retos**: 5 de una causa (uno en «Minutos» y dos en «Días»), 2 de más de una causa (la tipo 2; la tipo 2 con corticoides en «Días»), 3 con tratamientos (la cetoacidosis con la glucosa poco alta con un iSGLT2 en «Días», el bolo sin comer en «Horas» con la partida crónica y la cetoacidosis tratada en «Horas» con la partida aguda) y 3 de ejercicio («Antes» con el aviso de no empezar, «Durante» con la sulfonilurea y el riñón, «Al terminar» tras comer con el bolo entero y la nota de la hipoglucemia tardía). Más 5 de reserva. Las 52 claves de los 13 retos y las 20 de las reservas son las que da el motor (comprobado con `npx tsx`, script fuera del repositorio): ninguna en el tope de escala (tampoco en la partida, el reposo ni el «antes» de la sesión), ningún reto es una «Combinación hipotética» y los avisos salen donde el reto los busca. El margen más estrecho es 0,03 (reto 13, insulina; es la del caso 50a).
- **Todo el mapa glucosa–cetonas**: cetoacidosis (1), cetoacidosis con la glucosa poco alta (8), cetosis con glucosa normal (3), hiperglucemia con cetosis (11), hiperglucemia sin cetosis (2, 4, 5, 6, 7), hipoglucemia (9, 12, 13) y vuelta a lo normal desde la cetoacidosis (10).
- **Todos los avisos del tema**: cetoacidosis (1), cetoacidosis con la glucosa poco alta (8), hipoglucemia importante (9), «no empezar» con glucosa alta y cetonas (11), hipoglucemia en la sesión con la nota de precaución (12) y con la de la hipoglucemia tardía (13).
- **5 notas de interacción entre causas** y **7 interacciones de tratamientos** (la glucemia no tiene ninguna todavía). 19 frases de PubMed en las notas y las interacciones, más 19 en los valores orientativos: 37 cotejadas literalmente contra el resumen con la normalización de `scripts/cotejo.ts` (37 de 37); la 38.ª (36537529, ya en el repositorio) está en el texto completo y `npm run cotejar -- glucemia` ya la coteja. 19 de los artículos no están en la bibliografía común.
- **Lo que hay que programar** (G8b): que el dibujo de la glucemia no enseñe las ruedas en un reto sin corregir (`causasOcultas`, hoy solo lo usa el corazón); anclas en puntos cualquiera de la escala para los valores (`ValorOrientativo.puntos`); los retos, las notas y las interacciones como datos; los tests; los documentos generados. **Requisito duro:** la hipertensión, la natremia, la insuficiencia cardíaca y los casos 1–60 de este tema salen idénticos; ninguna instantánea se regenera.
- **Dos hallazgos de paso** (apartado 4.3): el dibujo de la glucemia da la respuesta en un reto (las células β, los candados de la resistencia y «en ayuno» salen de las ruedas, no de los valores); y la resistencia sola tras una comida llega en «Minutos» a +0,62 (≈ 300 mg/dL), muy por encima de la intolerancia a la glucosa (140–199 a las 2 h), por eso esa nota se queda fuera (apartado 3.4).
- **12 preguntas para Edu** (P1–P12), con la opción que recomiendo. Las que más pesan son la P1 (qué esconde el dibujo), la P2 (la regla del tipo de diabetes en el enunciado) y la P10 (las anclas en puntos).

## Cómo lo he comprobado

- Todos los valores son del modelo completo (`glucemia`, con tratamientos y ejercicio), con `simular` y las mismas escalas, partidas y momentos que usa la interfaz: en «Horas», la partida que dice el reto con `tratamientosEnPartida`; en «Antes» con algo encima de la sesión, el estado `sinSesion` (como `antesConEncima` de `main.ts`). Los avisos (tope de escala, «Combinación hipotética», hipoglucemia, cetonas, «no empezar», notas de precaución y de la hipoglucemia tardía) con las funciones de `src/motor/avisos.ts`, y el mapa con `mapaGlucosaCetonas` y `nombreMapa`. Los scripts están en el directorio temporal de la sesión; no entran en el repositorio.
- Las flechas, con los umbrales de siempre (= por debajo de 0,15; ↑/↓ hasta 0,5; ↑↑/↓↓ desde 0,5). En la tabla 2.2 va el margen de cada clave hasta el umbral más cercano.
- Las frases, con E-utilities de NCBI (`esearch` y `efetch`, `NODE_USE_ENV_PROXY=1`), cotejadas con `normalizarXml` y `esta` de `scripts/cotejo.ts`. `npm run cotejar -- glucemia` no las ve todavía porque no están en los datos: en la G8b entran con las notas, las interacciones y los valores (`frases`) y el script las vuelve a cotejar.

## 1. Qué enseña el modo reto en la glucemia y cómo encaja

### 1.1 Qué quiere enseñar

En la hipertensión el reto enseña a llegar a la causa por la analítica y los mecanismos; en la natremia, a leer el panel de la hiponatremia con el volumen; en la insuficiencia cardíaca, a leer por capas con el perfil. Aquí el reto entrena **la lectura de la glucemia por pares**: cuánta insulina hay y de dónde sale (insulina y péptido C), qué hace la grasa (cetonas y bicarbonato, el mapa), qué la mueve además (cortisol, adrenalina, comida, ayuno, riñón) y qué pasa con lo que se le pone (tratamientos, la sesión). El **mapa glucosa–cetonas** está siempre a la vista y entra en «Lo que lo delataba».

Cada reto apunta a uno de los errores frecuentes (G-E1–E16 de `propuesta-modelo.md`) o a una lección de la G6 y la G7:

| Error frecuente o lección | Retos |
| --- | --- |
| Cetonas = cetoacidosis; la cetosis del ayuno es fisiológica | 3 (frente al 1) |
| Glucosa normal = metabolismo sano; la resistencia se compensa con más insulina | 2 (frente al 6) |
| La tipo 2 es solo resistencia; con algo de insulina no hay cetonas | 6 |
| Glucosa alta en urgencias = diabetes | 5 |
| Los corticoides suben la glucosa; con resistencia, mucho | 4, 7 |
| El péptido C distingue la insulina inyectada de la propia (y la sulfonilurea) | 9, 12, 13 |
| Cetoacidosis sin la glucosa muy alta con un iSGLT2 (la glucosa no avisa) | 8 |
| «Horas»: el bolo sin comer; la cetoacidosis tratada con insulina y glucosa | 9, 10 |
| Con cetonas no se empieza la sesión; días de enfermedad | 11 |
| Hipoglucemia en la sesión con sulfonilurea y riñón; tras comer con el bolo entero; la tardía | 12, 13 |

Y lo que solo tiene este tema: el **mapa** como parte de la lectura, la **escala «Minutos»** (reto 5), las **dos partidas de «Horas»** (crónica en el 9, aguda en el 10) y los **tres momentos de la sesión** (11 «Antes», 12 «Durante», 13 «Al terminar»).

### 1.2 Cómo encaja

El modo reto ya funciona en cualquier tema: el botón sale si `tema.retos` no está vacío, y desde la IC8 un reto lleva `escala`, `partida`, `momento`, `ejercicio`, `ocultas` y `fuentes`, la respuesta distingue el extremo de la rueda (`claveRespuesta`), las claves se calculan en la escala del reto y la partida por defecto es la del tema (aquí, la crónica). Este tema tiene hoy `retos: []` y `textos.dondeMirar` ya dice «el mapa glucosa–cetonas, los mecanismos y la analítica». Lo que falta (detalle en el apartado 4):

1. **El dibujo da la respuesta.** `calcularDibujo` (`src/app/glucemia/calculo.ts`) dibuja las células β con la rueda del déficit, los candados con la de la resistencia y escribe «sin células β», «resiste», «en ayuno: no entra nada» o «comida: en Minutos y Horas». La vista de la glucemia no lee `ContextoVista.causasOcultas`, que `main.ts` ya pasa (P1).
2. **El tipo de diabetes en el enunciado.** En este tema la tipo 1 y la tipo 2 son ruedas (déficit; resistencia y déficit). Hace falta una regla como la de la edad (P2).
3. **Tres causas, dos dichas.** Los retos 7, 8 y 12 tienen tres: la tipo 2 (dos ruedas, dicha en el enunciado) y otra que hay que encontrar (P3).
4. **El reto del bolo sin comer.** Lo que delata el reto 9 es lo que falta (la comida), como el abandono de la IC8 (P4).
5. **Anclas de los valores.** Las de C15 (0 · +0,15 · +0,3 · +0,4 · +0,5 · −0,15) no caben en las cinco anclas fijas de `ValorOrientativo` (−1, −0,5, 0, +0,5, +1) (P10).

## 2. Los retos

### 2.1 Los trece retos

Mismo formato que los de los otros temas: enunciado, dos pistas, «Lo que lo delataba» y cuatro claves. Los textos son **provisionales** (los revisa Fable 5.2). Reglas de redacción, las de la IC8 y dos nuevas:

- si el enunciado dice que toma un tratamiento, está en la pestaña «Tratamientos»; si hace ejercicio, en la pestaña «Ejercicio»; si no lo dice, la pestaña está vacía;
- «Lo que lo delataba» no cita números de caso ni valores del modelo (T4 de la IC8);
- **nueva (P2):** si el enunciado nombra el tipo de diabetes, sus ruedas van en la solución (tipo 1: déficit; tipo 2: resistencia y déficit), como la edad en los otros temas. Si no lo nombra, es lo que hay que encontrar (con el péptido C);
- **nueva:** si el enunciado dice que ha comido o que no come, la rueda va en la solución (la comida del 13). Si solo lo insinúa («empezó una dieta», reto 8), es lo que hay que encontrar.

Los ids de las ruedas son los del tema (`src/temas/glucemia/index.ts`). `T2` = `{ resistenciaInsulina: 1, deficitInsulina: 0.3 }` y `T2_LEVE` = `{ resistenciaInsulina: 0.6, deficitInsulina: 0.3 }`, como en `casos-ejercicio.ts`.

#### Una causa

**Reto 1 · Sed, orina y pierde peso** — `causas: { deficitInsulina: 1 }` · **«Días»**
- **Enunciado:** Chica de 19 años. Desde hace unas semanas bebe mucho, orina mucho y ha perdido peso sin hacer dieta. Esta mañana vomita, le duele la tripa y respira rápido y hondo.
- **Pistas:** 1) Mira el mapa: ¿dónde está el punto? ¿De dónde salen las cetonas? 2) Mira el péptido C: ¿fabrica insulina su páncreas?
- **Lo que lo delataba:** Péptido C muy bajo: el páncreas casi no fabrica insulina. · Sin insulina la grasa se suelta y el hígado hace cetonas: cetonas muy altas y bicarbonato muy bajo, la sangre se acidifica. Es una cetoacidosis. · Glucosa muy alta, con glucosa en la orina y mucha orina: de ahí la sed. · La HbA1c no se ve en «Días»: tarda semanas.
- **Claves:** peptidoC ↓↓, cetonas ↑↑, bicarbonato ↓↓, glucemia ↑↑.
- **Por qué en «Días»:** es el debut que llega a urgencias; en estado estable es el caso 4 (las mismas flechas, más la HbA1c).

**Reto 2 · La glucosa algo alta y la insulina más** — `causas: { resistenciaInsulina: 1 }` · estado estable
- **Enunciado:** Varón de 45 años, con tripa y sin síntomas. En un análisis de la empresa la glucosa sale algo alta. Su padre tiene diabetes.
- **Pistas:** 1) Mira la insulina y el péptido C: ¿fabrica poca o mucha? 2) Mira el músculo: ¿capta la glucosa como debería?
- **Lo que lo delataba:** Insulina y péptido C altos: el páncreas fabrica más de lo normal. · Aun así la glucosa sube algo y el músculo capta menos: los tejidos responden mal a la insulina (resistencia). · Sin cetonas: la insulina alta frena la grasa. · La célula β compensa; cuando ya no puede, aparece la diabetes tipo 2.
- **Claves:** insulina ↑, peptidoC ↑, glucemia ↑, cetonas =.

**Reto 3 · Cetonas en la tira** — `causas: { ayuno: 1 }` · **«Días»**
- **Enunciado:** Mujer de 30 años, sana, sin medicación. En una revisión le salen cetonas en la orina. Se encuentra bien y la glucosa es normal.
- **Pistas:** 1) Mira el glucógeno del hígado. 2) Mira el bicarbonato: ¿se acidifica la sangre?
- **Lo que lo delataba:** Glucógeno muy bajo: el depósito del hígado se ha vaciado; lleva días sin comer o casi sin hidratos. · La insulina baja algo: la grasa se suelta y el hígado hace cetonas. · Bicarbonato normal: cetosis sin acidosis. Es la cetosis del ayuno, no una cetoacidosis. · La glucosa sigue normal: la gluconeogénesis la sostiene.
- **Claves:** cetonas ↑, glucemia =, bicarbonato =, glucogeno ↓↓.
- **Por qué en «Días»:** en estado estable el glucógeno llega al suelo (caso 3, tope declarado como «glucógeno vacío»); en «Días», sin topes.

**Reto 4 · La cara más redonda** — `causas: { corticoides: 1 }` · estado estable
- **Enunciado:** Mujer de 48 años con asma grave. En los últimos meses ha ganado peso, sobre todo en la cara y en la tripa, y le salen moratones con facilidad. La glucosa sale algo alta.
- **Pistas:** 1) Mira la adrenalina y el cortisol. 2) Mira el glucógeno del hígado: ¿se vacía o se llena?
- **Lo que lo delataba:** Cortisol muy alto con la adrenalina normal: no es un estrés agudo; el cortisol viene de fuera (corticoides por boca para el asma). · El glucógeno sube: el cortisol llena el hígado y frena la captación del músculo. · La insulina sube algo y compensa a medias: glucosa algo alta. · Los corticoides suben sobre todo la glucosa de la tarde y después de comer.
- **Claves:** glucocorticoide ↑↑, glucogeno ↑, simpatico =, glucemia ↑.
- **Nota:** el enunciado no dice que tome corticoides (es la respuesta); el asma es la pista. Fuente del dato de la tarde (41621661), ya en la bibliografía.

**Reto 5 · Glucosa alta en urgencias** — `causas: { estresAgudo: 1 }` · **«Minutos»**
- **Enunciado:** Varón de 40 años, sano. Le traen a urgencias tras un accidente de moto, con dolor y muy nervioso. La glucosa está alta. Nunca le han dicho que tenga diabetes.
- **Pistas:** 1) Mira la adrenalina y el cortisol. 2) Mira el hígado: ¿de dónde sale tanta glucosa sin haber comido?
- **Lo que lo delataba:** Adrenalina muy alta con el cortisol todavía normal: es cosa de minutos. · El hígado suelta su glucógeno: la glucosa sube sin comer. · Una glucosa alta por el estrés no es una diabetes: la HbA1c (que en «Minutos» no se mueve) o una glucosa repetida pasado el susto lo aclaran.
- **Claves:** simpatico ↑↑, glucogenolisis ↑, glucemia ↑, glucocorticoide =.
- **Fuente pendiente (P12):** «la glucosa alta por el estrés no es una diabetes; se aclara con la HbA1c» necesita frase en `Reto.fuentes`; no la he buscado todavía.

**Reservas de una causa:** R4 (tipo 1 con una infección) y R5 (la tipo 2 entrenada), en el apartado 2.3.

#### Más de una causa

**Reto 6 · Dos defectos** — `causas: T2` · estado estable
- **Enunciado:** Varón de 58 años con sobrepeso. Desde hace meses tiene más sed y se levanta por la noche a orinar. En el análisis la HbA1c está alta.
- **Pistas:** 1) Mira el péptido C: ¿fabrica más insulina, como haría si solo hubiera resistencia? 2) ¿Hay cetonas?
- **Lo que lo delataba:** Glucosa y HbA1c altas: diabetes. · Péptido C normal: el páncreas fabrica lo de siempre, pero con resistencia haría falta mucho más; la insulina no basta. · Sin cetonas: con algo de insulina la grasa no se suelta. · Son dos defectos a la vez: los tejidos responden mal a la insulina y la célula β ya no da para compensar. Es la diabetes tipo 2.
- **Claves:** glucemia ↑, hba1c ↑, peptidoC =, cetonas =.
- **Respuesta:** resistencia y déficit de insulina. Quien marque solo la resistencia recibe «A medias»: es la lección.

**Reto 7 · La artritis y la sed** — `causas: { ...T2, corticoides: 1 }` · **«Días»**
- **Enunciado:** Mujer de 70 años con diabetes tipo 2 que lleva con dieta. Por una artritis le han empezado hace unos días un tratamiento para la inflamación. Ahora tiene mucha sed y orina mucho.
- **Pistas:** 1) Mira la adrenalina y el cortisol. 2) ¿Cuánto sube la glucosa? Mira la glucosa en la orina.
- **Lo que lo delataba:** Cortisol muy alto con la adrenalina normal: corticoides, no una infección. · La glucosa sube mucho y pasa a la orina: el cortisol suma su resistencia a la de la tipo 2, y el páncreas no da para tanto. · La insulina sube algo, pero no basta. · La HbA1c no se ve en «Días»: tarda semanas.
- **Claves:** glucocorticoide ↑↑, glucemia ↑↑, glucosuria ↑, peptidoC ↑.
- **Respuesta:** corticoides, resistencia y déficit de insulina; las dos últimas las da el enunciado («tipo 2», P2). Ver P3.

#### Con tratamientos

**Reto 8 · La glucosa no estaba tan alta** — `causas: { resistenciaInsulina: 1, deficitInsulina: 0.5, ayuno: 0.6 }, farmacos: { isglt2: 1 }` · **«Días»** · aviso «Cetoacidosis con la glucosa poco alta»
- **Enunciado:** Mujer de 66 años con diabetes tipo 2 desde hace veinte años. Toma un iSGLT2 (pestaña «Tratamientos»). Hace unos días empezó por su cuenta una dieta para adelgazar. Hoy tiene náuseas, está muy cansada y respira rápido. En casa, la glucosa no le pareció muy alta.
- **Pistas:** 1) Mira el mapa: ¿cuánto suben la glucosa y las cetonas? 2) Mira el glucógeno del hígado y la glucosa de la orina.
- **Lo que lo delataba:** Cetonas altas y bicarbonato bajo con la glucosa poco alta: cetoacidosis sin la glucosa muy alta. · Glucógeno muy bajo: come muy poco, o casi sin hidratos. · El iSGLT2 saca glucosa por la orina: la glucosa no avisa y el hígado sigue haciendo cetonas. · Con náuseas o cansancio y un iSGLT2, se miden las cetonas aunque la glucosa sea normal; si no come o está enferma, se deja el iSGLT2 hasta que se recupere.
- **Claves:** cetonas ↑, bicarbonato ↓, glucemia ↑, glucosuria ↑.
- **Respuesta:** resistencia y déficit (tipo 2, dicha) y ayuno (hay que encontrarlo).
- **Por qué déficit 0,5 y ayuno 0,6:** con la tipo 2 de siempre (0,3) y el ayuno entero es el caso 38a (cetosis sin acidosis, glucógeno en el suelo); con déficit 0,5 y el ayuno entero, el 38b (con el glucógeno en el tope). Con la reserva baja de muchos años de diabetes y un ayuno a medias hay cetoacidosis sin topes. Fuentes de los datos sin ficha: 33244632 y 42352947 (`Reto.fuentes`).

**Reto 9 · Se puso el bolo** — `causas: { deficitInsulina: 1 }, farmacos: { insulinaBasal: 0.7, insulinaRapida: 0.35 }` · **«Horas», partida crónica** · aviso «Hipoglucemia importante»
- **Enunciado:** Mujer de 30 años con diabetes desde los 12. Se pone una insulina lenta cada día y una rápida antes de comer (pestaña «Tratamientos»). Hoy, una hora después de la rápida, está sudorosa, temblorosa y confusa.
- **Pistas:** 1) Mira la insulina y el péptido C: ¿de dónde sale tanta insulina? 2) ¿Ha comido? Mira el intestino.
- **Lo que lo delataba:** Insulina muy alta con el péptido C muy bajo: la insulina es inyectada; su páncreas no fabrica (tipo 1). · El intestino está vacío: se puso la rápida y no llegó a comer. · Glucosa muy baja y la adrenalina que sube: hipoglucemia importante. · La grasa se frena: con insulina de sobra no hay cetonas.
- **Claves:** glucemia ↓, insulina ↑↑, peptidoC ↓↓, lipolisis ↓.
- **Respuesta:** el déficit de insulina. Quien marque también la comida recibe «A medias» (P4).
- **Por qué la rápida en 0,35:** con la del caso 19 (0,4) la glucemia queda en −0,50, justo en el corte de «↓↓»: la flecha no se podría usar de clave.

**Reto 10 · En urgencias** — `causas: { deficitInsulina: 1 }, farmacos: { insulinaRapida: 1, glucosaIV: 0.7 }` · **«Horas», partida aguda**
- **Enunciado:** Chico de 17 años. Lleva unos días con mucha sed y vómitos y llega a urgencias respirando rápido. Le ponen insulina por la vena y, cuando la glucosa baja, suero con glucosa (pestaña «Tratamientos»). Han pasado unas horas.
- **Pistas:** 1) Compara las cetonas y la glucosa con las de la partida (al llegar). 2) Mira el péptido C: ¿se ha curado el páncreas?
- **Lo que lo delataba:** Al llegar: glucosa muy alta, cetonas muy altas y bicarbonato bajo, una cetoacidosis. · En horas la insulina frena la grasa: bajan las cetonas y la glucosa, y vuelve el bicarbonato; la glucosa por la vena evita que la glucosa caiga demasiado. · El péptido C sigue muy bajo: la insulina viene de fuera; el páncreas no ha cambiado.
- **Claves:** peptidoC ↓↓, cetonas =, lipolisis ↓, glucemia =.
- **Por qué la partida aguda:** es la del caso 25 («desde hace unos días»); desde la crónica el paciente no tendría cetoacidosis. El reto la declara (la del tema es la crónica).
- **Límite que dice la ficha:** en el paciente las cetonas tardan más que la glucosa en bajar; en el simulador bajan a la vez.

#### Ejercicio

**Reto 11 · Viene a la sesión con mal cuerpo** — `causas: { deficitInsulina: 1, estresAgudo: 0.7 }, farmacos: { insulinaBasal: 0.7 }, ejercicio: { sesionAerobica: 0.5 }` · estado estable, **«Antes»** · aviso «Glucosa alta con cetonas: no empezar»
- **Enunciado:** Chica de 16 años con diabetes tipo 1 y su insulina de cada día (pestaña «Tratamientos»). Viene a su sesión de ejercicio (pestaña «Ejercicio»). Dice que hoy no se encuentra muy allá, pero que se ha puesto su insulina de siempre.
- **Pistas:** 1) Antes de empezar: mira la glucosa y las cetonas en el mapa. 2) Mira la adrenalina y el cortisol: ¿qué le pasa?
- **Lo que lo delataba:** Glucosa alta con cetonas: con esto no se empieza la sesión. · Adrenalina y cortisol altos: está enferma (una infección); con la insulina de siempre, ahora le falta. · Es un día de enfermedad: la insulina no se baja aunque coma poco; se miden las cetonas y se ajusta con su equipo. · Con cetonas, el ejercicio puede subir más la glucosa y las cetonas.
- **Claves:** cetonas ↑, glucemia ↑, simpatico ↑↑, glucocorticoide ↑.
- **Respuesta:** déficit (tipo 1, dicha) y estrés agudo (hay que encontrarlo). Es el caso 59.

**Reto 12 · Tiembla en la bici** — `causas: { ...T2_LEVE, caidaFiltracion: 1 }, farmacos: { sulfonilurea: 1 }, ejercicio: { sesionAerobica: 0.5 }` · estado estable, **«Durante»** · avisos «Hipoglucemia en la sesión» y nota «Empieza por debajo de lo recomendado»
- **Enunciado:** Varón de 72 años con diabetes tipo 2 de muchos años; toma una pastilla para la diabetes (pestaña «Tratamientos»). Es su primera sesión de bici a ritmo moderado (pestaña «Ejercicio»). A los veinte minutos suda, tiembla y dice que se nota raro.
- **Pistas:** 1) Mira la insulina y el péptido C: ¿la insulina es suya o inyectada? 2) Mira la creatinina.
- **Lo que lo delataba:** Glucosa baja durante la sesión: hipoglucemia; se para y se trata. · Péptido C muy alto: la insulina es suya, forzada por la sulfonilurea, que sigue actuando aunque el músculo gaste más. · Creatinina alta: el riñón filtra poco y la insulina dura más. · Con una sulfonilurea se mide la glucosa antes de empezar; ya empezaba por debajo de lo recomendado.
- **Claves:** glucemia ↓, peptidoC ↑↑, creatinina ↑, captacionMuscular ↑↑.
- **Respuesta:** resistencia y déficit (tipo 2, dicha) y enfermedad renal (hay que encontrarla). Es el caso 53b. Fuente del dato de la sulfonilurea con el riñón: 25722307 (`Reto.fuentes`, si la ficha no lo dice).

**Reto 13 · Después de comer, a la cinta** — `causas: { deficitInsulina: 1, comida: 0.5 }, farmacos: { insulinaBasal: 0.7, insulinaRapida: 0.3 }, ejercicio: { sesionAerobica: 0.5 }` · estado estable, **«Al terminar»** · avisos «Hipoglucemia en la sesión» y nota «La glucosa puede volver a bajar»
- **Enunciado:** Mujer de 25 años con diabetes desde niña. Ha comido algo ligero y se ha puesto su rápida de siempre (pestaña «Tratamientos»). Una hora después hace su sesión moderada (pestaña «Ejercicio»). Al terminar se nota floja y con hambre.
- **Pistas:** 1) Mira la insulina y el péptido C. 2) Compara «Antes», «Durante» y «Al terminar»: ¿cuándo baja la glucosa?
- **Lo que lo delataba:** Insulina alta con el péptido C muy bajo: insulina inyectada; su páncreas no fabrica (tipo 1). · En el ejercicio la insulina inyectada no baja como la propia: con el bolo entero y el músculo trabajando, la glucosa cae y sigue baja al terminar. · Con la mitad del bolo no habría bajado. · La glucosa puede volver a bajar horas después: que mida antes de dormir.
- **Claves:** glucemia ↓, insulina ↑↑, peptidoC ↓↓, lipolisis ↓.
- **Respuesta:** déficit (hay que encontrarlo) y comida (dicha). Es el caso 50a.

### 2.2 Comprobación con el motor

Valores del modelo completo (`glucemia`). «Margen» es la distancia al umbral más cercano (0,15 o 0,5). En «Horas» y en la sesión, entre corchetes, el valor de la partida o del reposo. Las cifras orientativas, con las anclas del documento de valores.

| Reto | Claves (valor · margen) | Mapa | Topes | Avisos | Cifras orientativas |
| --- | --- | --- | --- | --- | --- |
| 1 («Días») | peptidoC ↓↓ −0,90 (0,40) · cetonas ↑↑ 0,63 (0,13) · bicarbonato ↓↓ −0,63 (0,13) · glucemia ↑↑ 0,63 (0,13) | Cetoacidosis | — | cetoacidosis | glucosa ≈ 330 mg/dL; cetonas ≈ 6,3; HCO₃ ≈ 12; péptido C ≈ 0,03 nmol/L |
| 2 | insulina ↑ 0,27 (0,12) · peptidoC ↑ 0,27 (0,12) · glucemia ↑ 0,28 (0,13) · cetonas = 0,00 (0,15) | Hiperglucemia sin cetosis | — | — | ≈ 140 mg/dL; HbA1c ≈ 6,4 %; péptido C ≈ 0,98 |
| 3 («Días») | cetonas ↑ 0,24 (0,09) · glucemia = −0,02 (0,13) · bicarbonato = 0,00 (0,15) · glucogeno ↓↓ −0,90 (0,40) | Cetosis con glucosa normal | — | — | ≈ 90 mg/dL; cetonas ≈ 2,2; HCO₃ 24 |
| 4 | glucocorticoide ↑↑ 0,76 (0,26) · glucogeno ↑ 0,34 (0,16) · simpatico = 0,00 (0,15) · glucemia ↑ 0,23 (0,08) | Hiperglucemia sin cetosis | — | — | ≈ 135 mg/dL; HbA1c ≈ 6,3 % |
| 5 («Minutos») | simpatico ↑↑ 0,76 (0,26) · glucogenolisis ↑ 0,30 (0,15) · glucemia ↑ 0,25 (0,10) · glucocorticoide = 0,00 (0,15) | Hiperglucemia sin cetosis | — | — | ≈ 135 mg/dL; lactato ≈ 2,4 |
| 6 | glucemia ↑ 0,35 (0,15) · hba1c ↑ 0,34 (0,16) · peptidoC = 0,11 (**0,04**) · cetonas = 0,00 (0,15) | Hiperglucemia sin cetosis | — | — | ≈ 160 mg/dL; HbA1c ≈ 7,1 % (54 mmol/mol) |
| 7 («Días») | glucocorticoide ↑↑ 0,76 (0,26) · glucemia ↑↑ 0,59 (0,09) · glucosuria ↑ 0,26 (0,11) · peptidoC ↑ 0,27 (0,12) | Hiperglucemia sin cetosis | — | — | ≈ 305 mg/dL |
| 8 («Días») | cetonas ↑ 0,44 (0,06) · bicarbonato ↓ −0,23 (0,08) · glucemia ↑ 0,24 (0,09) · glucosuria ↑ 0,38 (0,12) | Cetoacidosis con la glucosa poco alta | — | cetoacidosis con la glucosa poco alta | ≈ 135 mg/dL; cetonas ≈ 4,1; HCO₃ ≈ 19 |
| 9 («Horas», crónica) | glucemia ↓ −0,46 (**0,04**) [0,06] · insulina ↑↑ 0,60 (0,10) [−0,01] · peptidoC ↓↓ −0,90 (0,40) [−0,90] · lipolisis ↓ −0,25 (0,10) [0,00] | Hipoglucemia | — | hipoglucemia importante | ≈ 105 → 45 mg/dL |
| 10 («Horas», aguda) | peptidoC ↓↓ −0,90 (0,40) [−0,90] · cetonas = 0,00 (0,15) [0,63] · lipolisis ↓ −0,31 (0,16) [0,71] · glucemia = 0,03 (0,12) [0,63] | Glucosa normal, sin cetosis (desde la cetoacidosis) | — | — | ≈ 330 → 100 mg/dL; cetonas ≈ 6,3 → 0,1 |
| 11 («Antes») | cetonas ↑ 0,30 (0,15) · glucemia ↑ 0,43 (0,07) · simpatico ↑↑ 0,60 (0,10) · glucocorticoide ↑ 0,40 (0,10) | Hiperglucemia con cetosis | — | no empezar (glucosa alta con cetonas) | ≈ 200 mg/dL; cetonas ≈ 2,6 |
| 12 («Durante») | glucemia ↓ −0,22 (0,07) [−0,09] · peptidoC ↑↑ 0,71 (0,21) [0,76] · creatinina ↑ 0,43 (0,07) [0,43] · captacionMuscular ↑↑ 0,68 (0,18) [0,05] | Hipoglucemia | — | hipoglucemia en la sesión; nota de precaución | ≈ 65 mg/dL (3,5 mmol/L); péptido C ≈ 2,0 |
| 13 («Al terminar») | glucemia ↓ −0,20 (0,05) [0,06] · insulina ↑↑ 0,53 (**0,03**) [−0,01] · peptidoC ↓↓ −0,90 (0,40) [−0,90] · lipolisis ↓ −0,29 (0,14) [0,00] | Hipoglucemia | — | hipoglucemia en la sesión; nota de la tardía | ≈ 65 mg/dL |

Ningún reto es una «Combinación hipotética» (todas las causas del tema son comunes). Los avisos de tratamientos (interacciones del apartado 3.3) que saltarían: I6 en el 8 (iSGLT2 y ayuno), I2 en el 12 (sulfonilurea y riñón); ninguno sale durante el reto (como en la natremia y la IC).

**Comparaciones que usan los textos:** cetonas con el bicarbonato normal en el 3 y bajo en el 1; resistencia sola, péptido C 0,27, frente a la tipo 2, 0,11 (retos 2 y 6); corticoides solos, glucemia 0,23, frente a 0,59 con la tipo 2 en «Días» (retos 4 y 7); el 8 sin el iSGLT2 (misma dieta): glucemia 0,43, cetonas 0,28 y bicarbonato 0,00, hiperglucemia con cetosis sin acidosis (el iSGLT2 baja la glucosa y la convierte en cetoacidosis); el 9 con la comida y su bolo (caso 18): glucemia 0,17; el 10 sin la glucosa por la vena (caso 25b): glucemia −0,47; el 11 sin la infección (caso 48a): glucemia 0,06 y cetonas 0,04, sin aviso; el 12 sin la enfermedad renal (con la misma sulfonilurea y la tipo 2 leve): glucemia 0,03 en reposo (caso 53, con la tipo 2 de siempre, 0,07 durante); el 13 con la mitad del bolo (caso 50b): glucemia 0,04 al terminar.

### 2.3 Reservas

| Reto | Ruedas | Claves (valor) | Para qué |
| --- | --- | --- | --- |
| R1 · La euglucémica en la tipo 1 | `deficitInsulina: 1`, `insulinaBasal: 0.2, isglt2: 1` · estable | cetonas ↑↑ 0,57 · glucemia ↑ 0,37 · glucosuria ↑ 0,38 · peptidoC ↓↓ −0,90 (márgenes 0,07–0,40) | El caso 37. Fuera porque el 8 enseña lo mismo en la tipo 2, que es donde se usa el iSGLT2 |
| R2 · El péptido C alto por el riñón | `T2, caidaFiltracion: 1` · estable | peptidoC ↑ 0,36 · creatinina ↑ 0,43 · glucemia ↑ 0,33 · hba1c ↑ 0,32 (márgenes 0,07–0,17) | El caso 14 (nota 5). Fuera porque el 12 ya pide la creatinina |
| R3 · El partido intenso | `deficitInsulina: 1`, `insulinaBasal: 0.7`, `sesionAerobica: 0.8` · «Al terminar» | glucemia ↓ −0,20 · peptidoC ↓↓ −0,90 · insulina = −0,01 · captacionMuscular ↑ 0,39 (márgenes 0,05–0,40) | El caso 48c: la insulina inyectada no baja. Fuera porque el 13 lo enseña con la comida encima |
| R4 · La tipo 1 con una infección | `deficitInsulina: 0.8, estresAgudo: 1` · «Días» | cetonas ↑↑ 0,65 · simpatico ↑↑ 0,76 · glucocorticoide ↑↑ 0,54 · peptidoC ↓↓ −0,82 (márgenes 0,04–0,32) | El caso 11 (nota 2). Fuera porque el 1 ya es una cetoacidosis y el 11 un día de enfermedad |
| R5 · La tipo 2 que entrena | `T2`, `entrenoAerobico: 1` · estable | glucemia ↑ 0,27 · hba1c ↑ 0,26 · glucogeno ↓ −0,24 · peptidoC = 0,05 (márgenes 0,09–0,12) | El caso 57: el entrenamiento baja la glucosa sin curar. Las flechas no lo distinguen de la tipo 2 sin entrenar; hace falta comparar (no es un buen reto de flechas) |

## 3. Notas de interacción e interacciones de los tratamientos

### 3.1 Cómo funcionan

Como en la natremia y la IC: datos del tema (`avisos.notas`, con `nivel: 'nota'`), que saltan cuando las causas están activas (desde 0,15) y salen en «Qué mirar» con el icono «i». Cada una lleva sus fuentes como `frases: { pmid, frase }[]`, que `npm run cotejar` vigila. Máximo 260 caracteres. Las interacciones van en `avisos.interacciones` (no miran valores del modelo), también con `frases`; `escalas` limita una a «Horas». La glucemia hoy no tiene ni notas ni interacciones.

### 3.2 Las cinco notas entre causas

Valores del modelo: la combinación y, entre paréntesis, cada causa sola. Textos provisionales.

| # | Nota (título y texto) | Salta con | Qué muestra el modelo | ¿Lo reproduce? | Fuentes (frase cotejada) |
| --- | --- | --- | --- | --- | --- |
| 1 | **Dos defectos.** La resistencia sola la compensa la célula β con más insulina. Si además falta célula β, ya no puede: la glucosa sube más que con cada una. Es la diabetes tipo 2. | Resistencia + déficit de insulina | Estado estable, déficit 0,5 y resistencia 1: glucemia 0,46 (0,30; 0,28), péptido C −0,32 (−0,44; 0,27). Con el déficit de la tipo 2 (0,3), caso 7 | Sí | 32872570: «is caused by a combination of two primary factors: defective insulin secretion by pancreatic β-cells and the inability of insulin-sensitive tissues to respond appropriately to insulin» (ya en la bibliografía) |
| 2 | **Una infección con poca insulina.** La infección sube la adrenalina y el cortisol, que piden más insulina. Con poca reserva, la grasa se suelta y suben las cetonas: es el desencadenante más frecuente de la cetoacidosis. | Estrés agudo + déficit de insulina | «Días», déficit 0,5 y estrés 1: cetonas 0,41 (0,04; 0,07) y bicarbonato −0,16 (0,00; 0,00): cetoacidosis que ninguna da sola. Glucemia 0,61 (0,30; 0,35). Tipo 2 con estrés (caso 10): cetosis 0,21 sin acidosis. Tipo 1 (caso 11): la cetoacidosis llega antes | Sí | 18939392: «Diabetic ketoacidosis can be the initial presentation of diabetes mellitus or precipitated in known patients with diabetes mellitus by many factors, most commonly infection.» |
| 3 | **Sin comer y con poca insulina.** Sin comer, la insulina baja y la grasa se suelta; si además hay poca insulina, las cetonas suben mucho aunque la glucosa no sea muy alta. | Ayuno + déficit de insulina | «Días», déficit 0,5 y ayuno 1: cetonas 0,41 (0,04; 0,24), bicarbonato −0,16, glucemia 0,26 (0,30; −0,02): «Cetoacidosis con la glucosa poco alta». El glucógeno llega al suelo (también con el ayuno solo en estado estable) | Sí | 42669023: «In type 1 diabetes mellitus, where patients remain dependent on exogenous insulin to suppress ketogenesis, gastrointestinal illness may rapidly precipitate ketosis when insulin is omitted and oral intake is reduced.» |
| 4 | **Corticoides sobre una diabetes.** El cortisol aumenta la resistencia y el hígado fabrica más glucosa. Con resistencia o poca célula β de antes, la glucosa sube mucho más; sobre todo por la tarde y después de comer. | Corticoides + resistencia o déficit | Estado estable, corticoides 1 y resistencia 1: glucemia 0,53 (0,23; 0,28), péptido C 0,45; con déficit 0,5: 0,53 (0,23; 0,30). Tipo 2 con corticoides, «Días»: 0,59 (reto 7) | Sí | 41621661: «Key mechanisms include enhanced insulin resistance, increased hepatic gluconeogenesis, and β-cell dysfunction.» · 41621661: «Afternoon and postprandial hyperglycemia are typical due to the pharmacodynamics of once-daily morning glucocorticoids.» · 37353344: «Individuals with increased genetic risk of T2D have a higher risk of glucocorticoid-induced hyperglycemia.» |
| 5 | **El riñón y el péptido C.** El riñón elimina el péptido C y parte de la insulina. Con la filtración baja, el péptido C sale más alto sin que el páncreas fabrique más: no se lee igual. | Enfermedad renal + resistencia o déficit | Resistencia 1 y riñón: péptido C 0,49 (0,27; 0,21), insulina 0,37 (0,27; 0,08). Tipo 2 con riñón (caso 14): 0,36 frente a 0,11. Tipo 1 con riñón: −0,84 (sigue indetectable) | Sí | 477046: «We have demonstrated persistently elevated serum C-peptide concentrations in patients with chronic renal failure on chronic hemodialysis.» · 477046: «These observations suggest the existence of a defect in the renal clearance of C-peptide although an abnormality in C-peptide secretion cannot be excluded.» |

La 2 usa `alguna: ['deficitInsulina']` con `todas: ['estresAgudo']`; la 4, `todas: ['corticoides'], alguna: ['resistenciaInsulina', 'deficitInsulina']`; la 5, `todas: ['caidaFiltracion'], alguna: ['resistenciaInsulina', 'deficitInsulina']`. Ninguna depende de la escala: la 4 y la 5 tardan (corticoides y riñón son de estado estable en este tema) y lo dicen si Fable lo pide, como Z1 de la IC8c.

### 3.3 Interacciones de los tratamientos

| # | Aviso | Nivel | Salta con | Qué muestra el modelo | Fuentes |
| --- | --- | --- | --- | --- | --- |
| I1 | **Sulfonilurea con insulina.** Las dos bajan la glucosa sin mirar cuánta hay: juntas, más riesgo de hipoglucemia. Al añadir la insulina se baja o se deja la sulfonilurea. | precaución | Sulfonilurea + insulina basal o rápida | Tipo 2: glucemia 0,24 con la sulfonilurea y 0,20 con la basal (0,4); juntas, 0,12. Tipo 2 leve: −0,15 juntas (0,03 con la sulfonilurea sola) | 40813122: «Sulfonylureas, insulin, and dipeptidyl peptidase-4 inhibitors probably increase the risk of severe hypoglycaemia.» |
| I2 | **Sulfonilurea y riñón.** Con el riñón enfermo la sulfonilurea y la insulina duran más: la hipoglucemia es más frecuente y más larga. Algunas no se usan con la filtración baja. | precaución | Sulfonilurea + enfermedad renal | Tipo 2 leve con sulfonilurea: glucemia 0,03 → −0,09 con el riñón, péptido C 0,44 → 0,76; con medio ayuno, −0,16 (hipoglucemia). En la sesión, reto 12 | 25722307: «The risk for hypoglycemia is particularly high for the sulfonylureas glibenclamide and glimepiride and they are contraindicated once the GFR is < 60 ml/min/1.73 m2.» · 33354145: «Females, patients who had diabetes mellitus of long duration, and those on antidiabetic drugs such as insulin and sulfonylureas were at risk of developing hypoglycemia in CKD as per narrative review.» |
| I3 | **Metformina y riñón.** Con la filtración baja la metformina se acumula: se ajusta la dosis y por debajo de 30 mL/min no se usa. | precaución (P8) | Metformina + enfermedad renal | Tipo 2 con metformina: lactato 0,10 → 0,32 con el riñón (caso 28a, ≈ 1,7 → 3,0 mmol/L) | 32097995: «Metformin is contraindicated when the eGFR is <30 mL/min/1.73 m².» · 38987983: «When eGFR is 30-60 mL/min/1.73m2, the dose should be reconsidered, and sick-days education provided.» |
| I4 | **GLP-1 con sulfonilurea o insulina.** El GLP-1 solo no da hipoglucemia, pero suma a las que sí la dan: a menudo hay que bajar su dosis. | precaución | GLP-1 + sulfonilurea, insulina basal o rápida | Tipo 2 con sulfonilurea: glucemia 0,24 → 0,13 con el GLP-1; tipo 2 leve: 0,03 → −0,06. Con la basal: 0,20 → 0,10 | 26177483: «One benefit of GLP-1 receptor agonists is that they do not cause hypoglycemia when combined with metformin or thiazolidinediones, but the dose of concomitant sulphonylurea or insulin may have to be decreased to reduce the risk of hypoglycemic episodes.» (ya en la bibliografía) |
| I5 | **Glucagón sin reserva.** El glucagón sube la glucosa vaciando el glucógeno del hígado. Tras días sin comer o con pocos hidratos casi no queda: funciona peor; hace falta glucosa. | precaución | Glucagón de rescate + ayuno (`escalas: ['horas']`, donde está el glucagón) | Caso 22a frente al 23: glucemia −0,11 → −0,48; en el 23 el glucagón no cambia nada (−0,48 con y sin él) | 27797928: «The LCD reduces the treatment effect of glucagon on mild hypoglycemia.» · 29393039: «We showed that the glucose response to low-dose glucagon was dose-dependent but was impaired during high blood levels of insulin, after one week of low carbohydrate diet and perhaps 8-9 hours after ethanol intake.» (las dos ya en la bibliografía) |
| I6 | **iSGLT2 sin comer.** Sin comer, o con muy pocos hidratos, el iSGLT2 favorece las cetonas aunque la glucosa sea normal. En los días de enfermedad o de ayuno se deja hasta recuperarse. | precaución | iSGLT2 + ayuno | Tipo 2 con ayuno 0,6, «Días»: cetonas 0,08 → 0,21 y glucemia 0,30 → 0,12 con el iSGLT2; con poca reserva, cetoacidosis (reto 8) | 33244632: «The review has revealed that predisposing factors include (excess) alcohol consumption, female gender, starvation due to illness or fasting, withholding the use of SGLT2i for less than 48 h peri-operatively, and the existence of a variations in the expression of SGLT2 receptors.» · 33244632: «Patients should be advised on "sick day rules," and if a patient becomes unwell while on an SGLT2i, they should be advised to withhold the medication for the duration of the intercurrent illness.» |
| I7 | **Metformina en una infección grave.** Con una infección grave sube el lactato; la metformina lo sube más. En ese caso se deja hasta que pase. | precaución | Metformina + estrés agudo | Tipo 2, «Horas»: lactato 0,22 → 0,32 con la metformina; con el riñón, 0,51 y bicarbonato −0,21 (caso 28b) | 38987983: «Metformin accumulation may increase the risk for lactic acidosis if concomitant risk factors for hyperlactataemia (liver or respiratory insufficiency, sepsis, acute heart failure) are present; in these conditions, metformin is contraindicated, even although the available evidence is reassuring.» |

**La cetoacidosis con un iSGLT2** no lleva interacción: ya la dice el aviso de cetonas (J16), que mira el valor. **La glucosa por la vena sin insulina** en la cetoacidosis (caso 26) tampoco: una interacción no puede decir «sin insulina»; lo cuenta el caso.

**Las interacciones, durante un reto:** como en la natremia y la IC, no salen hasta corregir.

### 3.4 Parejas que se quedan fuera

| Pareja | Motivo |
| --- | --- |
| Resistencia + comida («los picos después de comer») | El modelo lo enseña de más: en «Minutos», 0,62 (0,29; 0,20) con glucosuria 0,30, que con las anclas es ≈ 300 mg/dL. La intolerancia a la glucosa son 140–199 a las 2 h (33651569). Es un límite del modelo (apartado 3.5) |
| Resistencia + estrés agudo | Suma casi sin interacción (0,57 frente a 0,28 y 0,35) y sin cetonas; la nota 2 ya cuenta la infección en la diabetes |
| Ayuno + corticoides | El cortisol frena la cetosis del ayuno (cetonas 0,00 frente a 0,25). No he encontrado una frase que lo diga en personas |
| Ayuno + resistencia | La resistencia apenas deja cetosis en ayunas (0,12 frente a 0,25): su insulina alta frena la grasa. Interesante para Fable, sin frase todavía |
| Comida + cualquier otra en estado estable | La comida no actúa en estado estable (solo en «Minutos», «Horas» y la sesión) |

### 3.5 Lo que las notas cuentan y el modelo no (decide Edu)

No he cambiado nada del modelo. Tres límites, ya anotados en las notas o en los valores orientativos:

| Límite | Posible cambio | Efecto y riesgo |
| --- | --- | --- |
| La resistencia sola tras una comida llega a ≈ 300 mg/dL en «Minutos» | Una regla como la C15 («el sano nunca pasa el umbral»): la resistencia sola tras comer por debajo de +0,4 | Cambia la calibración del lazo glucosa–insulina (casos 2, 6 y 8): para una revisión del modelo, no en la G8 |
| La glucemia del modelo no tiene inercia: la tipo 2 tras comer (0,70) pasa de la cetoacidosis del debut (0,63) | Ninguno en la G8 | Las cifras orientativas en «Minutos» y «Horas» lo hacen visible (≈ 370 mg/dL); V9 del documento de valores |
| Las cetonas bajan a la vez que la glucosa al tratar | Ninguno (límite ya declarado) | Lo dicen el reto 10 y la ficha |

## 4. Qué cambia en el motor, los datos y la interfaz

### 4.1 Requisito duro

- `tests/instantanea.test.ts` (hipertensión), `tests/instantanea-natremia.test.ts`, las tres de la insuficiencia cardíaca y las tres de la glucemia (`glucemia`, `glucemia-tratamientos`, `glucemia-ejercicio`) pasan sin regenerar. Ninguna relación, intensidad ni parámetro cambia: los retos, las notas y los valores solo leen el modelo.
- Los retos, notas, interacciones y valores de los otros temas y su interfaz quedan como están.

### 4.2 Motor y tipos (`src/motor/`)

| Qué | Cambio | Otros temas |
| --- | --- | --- |
| `ValorOrientativo.puntos` (`valores.ts`) | Campo opcional (P10): pares `[v, valor]` en cualquier punto de la escala, con interpolación lineal (o logarítmica, `interpolacion: 'log'`) entre ellos. Sin él, las cinco `anclas` de siempre | Sin el campo, igual |
| Avisos | Ninguno nuevo: las notas y las interacciones usan `Interaccion` como está (`todas`, `alguna`, `escalas`) | — |
| Retos | Nada nuevo: `escala`, `partida`, `momento`, `ejercicio` y `fuentes` ya existen; `nivel: 'ejercicio'` también | — |
| Bibliografía común | 19 artículos nuevos (9 del apartado 8 y 10 del documento de valores), con su cita y `comprobado: 'resumen'` | — |

### 4.3 Interfaz

- **Hallazgo 1 · el dibujo da la respuesta (P1).** En `src/app/glucemia/calculo.ts`, `calcularDibujo` lee las ruedas: `betaVivas = 8 · (1 − déficit)` y el rótulo «sin células β» o «faltan células β»; los candados (`resistencia`) del hígado, la grasa y el músculo y «resiste» en sus rótulos; en el intestino, `bocados`, `comidaFantasma`, «en ayuno: no entra nada», «ayuno: desde Días» y «comida: en Minutos y Horas». En un reto sin corregir eso nombra la causa. Propuesta: `calcularDibujo(valores, entradas, escala, sesion, causasOcultas)` y, con `causasOcultas`, las ruedas de causa a 0 para el dibujo (ocho células β, sin candados, intestino «entre comidas»); los valores (llaves de insulina, caudales, glucógeno) siguen saliendo del modelo. La jeringa (tratamientos) se queda: la pestaña «Tratamientos» se ve. `main.ts` ya pasa `causasOcultas: enReto()`. Test como Y1 de la IC8c: con `causasOcultas`, ni «células β» ni «resiste» ni «ayuno» en los rótulos ni en el `aria`.
- **Comida dicha en el enunciado (reto 13):** con la opción A de P1 el intestino tampoco la enseña; los caudales de insulina y la glucosa lo dicen igual.
- **Avisos durante el reto:** como hoy, ninguno hasta corregir; al corregir, los de la tabla 2.2, las notas y las interacciones. El nombre de la zona del mapa sí se ve (es la lectura, no la causa).
- **«Estás mirando otro momento de la sesión»** (IC8): ya funciona; los retos 11, 12 y 13 lo usan.
- **Ficha de estudio:** ya existe para el tema; en la G8b, comprobar que lleva las notas, las interacciones y el reto corregido.
- **Valores orientativos:** la opción de Ajustes y la cifra en la analítica ya funcionan en cualquier tema con `Tema.valores`; la HbA1c sigue con «—» fuera del estado estable (`analiticaSoloEstable`), también con la cifra.

### 4.4 Datos del tema

- `src/temas/glucemia/retos.ts`, nuevo (los 13 retos), y `retos` en `tema.ts`.
- `avisos.notas` (5) y `avisos.interacciones` (7) en `src/temas/glucemia/index.ts` (o en `notas.ts`, como la IC).
- `valores` en `tema.ts` (`valores.ts`, nuevo, con `docs/glucemia/valores-orientativos.md`).

### 4.5 Tests y documentos

- `tests/retos-glucemia.test.ts`, como el de la IC: trece retos con su nivel; claves en la escala, la partida y el momento del reto (en «Antes» con algo encima, `sinSesion`); ningún valor vigilado en el tope (también la partida, el reposo y el «antes»); ninguna «Combinación hipotética»; regla del tipo de diabetes (P2: «tipo 1» → déficit en la solución; «tipo 2» → resistencia y déficit); regla de las pestañas («Tratamientos» y «Ejercicio» si y solo si hay `farmacos` o `ejercicio`); en «Horas», el reto declara su partida; avisos (cetoacidosis en el 1, la euglucémica en el 8, hipoglucemia importante en el 9, «no empezar» solo en el 11, hipoglucemia en la sesión en el 12 y el 13, nota de la tardía solo en el 13, nota de precaución en el 12); el mapa de cada reto (tabla 2.2). Y lo que cuentan: el 2 frente al 6 (péptido C «↑» frente a «=»); el 3 frente al 1 (cetonas con bicarbonato normal frente a bajo); el 8 sin el iSGLT2 no es cetoacidosis; el 9 con la comida del caso 18 no es hipoglucemia; el 10 baja las cetonas desde la partida; el 13 con la mitad del bolo no es hipoglucemia; marcar la comida en el 9 da «A medias».
- `tests/notas-glucemia.test.ts`: cada nota salta con su pareja y no con una causa sola; cabe en 260 caracteres; el modelo sigue mostrando lo que cuenta (tabla 3.2). Las interacciones, en el test de avisos (I5 solo en «Horas»).
- `tests/valores-glucemia.test.ts`: las anclas en sus puntos (0,15 ≈ 126 mg/dL, −0,3 ≈ 54, 0,35 de cetonas ≈ 3,0 mmol/L…), la tabla caso a caso del documento de valores y la HbA1c con «—» fuera del estado estable.
- `tests/glucemia-vista.test.ts`: los rótulos con `causasOcultas` (P1).
- `npm run revision-retos -- glucemia` genera `docs/glucemia/retos.md`; `docs/glucemia/notas-interaccion.md`, como los de los otros temas; `npm run cotejar -- glucemia` y `npm run fuentes -- glucemia` con las frases nuevas.
- Capturas de la G8b (móvil 412×915, escritorio 1366×768 y letra grande): un reto de cada tipo sin corregir y corregido (uno en «Minutos», uno en «Horas» aguda, uno de la sesión), el dibujo de un reto sin corregir con la tipo 1 y la resistencia (P1), una nota, una interacción, los valores orientativos y los otros temas sin cambios. Antes, mirar el tamaño de `docs/glucemia/` (≈ 23 MB; por encima de 25 no): quitar capturas antiguas si hace falta.

## 5. Valores orientativos

En `docs/glucemia/valores-orientativos.md`, con su comprobación caso a caso de los 60 casos y sus preguntas V1–V12. Lo que tocan los retos:

- Los enunciados no dan cifras («la glucosa sale algo alta», «no le pareció muy alta»), como en los otros temas. Con los valores aprobados, el 2 (≈ 140 mg/dL de media, HbA1c ≈ 6,4 %) y el 6 (HbA1c ≈ 7,1 %) pueden llevar cifra.
- El reto 9 en «Horas»: ≈ 105 → 45 mg/dL. El 12: ≈ 65 mg/dL (3,5 mmol/L) durante la sesión, por debajo de 70 (nivel 1).

## 6. Preguntas para Edu

| # | Pregunta | Opciones | Recomiendo |
| --- | --- | --- | --- |
| P1 | ¿Qué esconde el dibujo en un reto sin corregir? | **A.** Las cuatro ruedas que dibuja (déficit, resistencia, comida, ayuno). **B.** Solo el déficit y la resistencia; la comida y el ayuno se ven. **C.** Nada (el reto se resuelve mirando el dibujo) | **A.** El 3 y el 8 tienen el ayuno como respuesta y el intestino lo escribe; los valores bastan para deducirlo |
| P2 | ¿El tipo de diabetes dicho en el enunciado va en la solución? | **A.** Sí, como la edad: «tipo 1» → déficit; «tipo 2» → resistencia y déficit (test). **B.** No se nombra nunca el tipo | **A.** Sin nombrarlo, los retos de tratamientos no se entienden; con la regla, el alumno sabe qué marcar |
| P3 | ¿Retos de tres causas con dos dichas (7, 8 y 12)? | **A.** Sí, en el nivel «dos» (más de una) o en el de su tratamiento o ejercicio. **B.** Con la resistencia sola en lugar de la tipo 2 | **A.** Como el reto 11 de la IC (P4 de la IC8); la tipo 2 son dos ruedas |
| P4 | ¿Cómo se responde el reto del bolo sin comer (9)? | **A.** La causa es el déficit; el intestino vacío es la pista; marcar la comida da «A medias». **B.** Sin reto del bolo | **A.** Como el abandono de la IC8 |
| P5 | ¿Un reto en «Antes» con la sesión puesta (11)? | **A.** Sí: el aviso «no empezar» sale al corregir. **B.** Abrirlo «Durante» | **A.** El aviso es de «Antes»: la lección es no empezar |
| P6 | ¿Los 13 retos o con cambios? | Quitar, cambiar o añadir de las reservas (R1–R5) | Los 13. Si sobra uno, quitaría el 5 (el estrés en «Minutos» espera su fuente, P12) y pondría R2 |
| P7 | ¿Las 5 notas? | Todas, algunas o ninguna | Todas |
| P8 | ¿Nivel de la metformina con el riñón (I3)? | **A.** Precaución. **B.** Contraindicado | **A.** La enfermedad renal del tema (filtración −0,76, creatinina ≈ 1,4) no llega a 30 mL/min |
| P9 | ¿Entran I1–I7? | Todas, algunas o ninguna (I5 solo en «Horas») | Todas |
| P10 | ¿Anclas en puntos cualquiera (`ValorOrientativo.puntos`)? | **A.** Sí: las de C15 tal cual. **B.** Cinco anclas fijas con interpolación logarítmica (0,15 ≈ 122; 0,3 ≈ 166: no respeta C15) | **A.** Un campo opcional; los otros temas no cambian |
| P11 | ¿Se cambia el modelo por los límites del apartado 3.5? | **A.** No en la G8: quedan anotados. **B.** Sí, en una fase aparte con su recalibración | **A.** Romperían las instantáneas de los casos 1–15 |
| P12 | ¿El reto 5 espera su frase («la glucosa alta por el estrés no es una diabetes»)? | **A.** Sí: se busca en la G8b; sin frase, R2 en su sitio. **B.** El texto sin ese dato | **A** |

## 7. Límites

- **«Lo que más se mueve» no es siempre lo que distingue:** vale también para los retos del profesor. La glucemia, la insulina y el glucagón se mueven en casi todos los cuadros: la pista automática puede nombrarlos.
- **Los retos van por pares a propósito** (2 y 6; 1 y 3; 4 y 7; 9 y 13). Si se juegan seguidos, el segundo es más fácil.
- **Reto 3:** «Días» es la cetosis de unos días de ayuno; en estado estable el glucógeno llega al suelo.
- **Reto 8:** el modelo no distingue «dieta sin hidratos» de «no comer»: la rueda es la misma (ayuno).
- **Reto 9:** su glucemia tiene poco margen (0,04); con la rápida del caso 19 estaría en el corte.
- **Reto 13:** la insulina tiene 0,03 de margen, el del caso 50a, que ya vigila su test.
- **Reto 10:** las cetonas bajan a la vez que la glucosa (límite del tema).
- **Las notas cuentan lo que el modelo muestra;** la 2 y la 4 añaden lo que dice la fuente (el desencadenante más frecuente; la tarde y después de comer), que el modelo no tiene.

## 8. Fuentes nuevas

Cotejadas el 3 dic 2026 contra el resumen de PubMed. Las de los valores orientativos, en su documento.

| PMID | Cita | Para |
| --- | --- | --- |
| 18939392 | Fasanmade OA, Odeniyi IA, Ogbera AO. Diabetic ketoacidosis: diagnosis and management. Afr J Med Med Sci. 2008;37(2):99-105. | Nota 2 |
| 42669023 | Branine N. Online-Sourced Retatrutide Complicating Impending Diabetic Ketoacidosis in a Patient With Type 1 Diabetes and Concurrent Shigella Gastroenteritis. Cureus. 2026;18(8):e115260. | Nota 3 (es un caso clínico; P7) |
| 37353344 | Deutsch AJ, Schroeder PH, Mandla R, et al. Type 2 Diabetes Polygenic Score Predicts the Risk of Glucocorticoid-Induced Hyperglycemia in Patients Without Diabetes. Diabetes Care. 2023;46(8):1541-1545. | Nota 4 |
| 40813122 | Nong K, Jeppesen BT, Shi Q, et al. Medications for adults with type 2 diabetes: a living systematic review and network meta-analysis. BMJ. 2025;390:e083039. | I1 |
| 25722307 | Winzeler B, Dickenmann M, Jehle AW. [Título en alemán]. Ther Umsch. 2015;72(3):149-55. | I2, reto 12 |
| 33354145 | ALEissa MS, AlGhofaili IA, Alotaibe HF, et al. Incidence and risk factors associated with hypoglycemia among patients with chronic kidney disease: A systematic review. J Family Community Med. 2020;27(3):157-162. | I2 |
| 32097995 | Hur KY, Kim MK, Ko SH, et al. Metformin Treatment for Patients with Diabetes and Chronic Kidney Disease: A Korean Diabetes Association and Korean Society of Nephrology Consensus Statement. Diabetes Metab J. 2020;44(1):3-10. | I3 |
| 38987983 | Silverii GA. Optimizing metformin therapy in practice: Tailoring therapy in specific patient groups to improve tolerability, efficacy and outcomes. Diabetes Obes Metab. 2024;26 Suppl 3:42-54. | I3, I7 |
| 33244632 | Bamgboye AO, Oni IO, Collier A. Predisposing factors for the development of diabetic ketoacidosis with lower than anticipated glucose levels in type 2 diabetes patients on SGLT2-inhibitors: a review. Eur J Clin Pharmacol. 2021;77(5):651-657. | I6, reto 8 |

Ya en la bibliografía común: 32872570, 41621661, 477046, 26177483, 27797928, 29393039, 42352947. Al pasar a la bibliografía, el título de 25722307 (en alemán, «[Not Available]» en PubMed) se copia del artículo; la frase es la del resumen en inglés.

## 9. Plan

| Paso | Qué | Modelo y sesión |
| --- | --- | --- |
| G8a | Este borrador y los valores orientativos | Opus 5.5 (hecho) |
| Revisión | Revisión de Fable 5.2 de los dos documentos (retos, notas, interacciones, valores y preguntas), **en una sesión aparte**; resultado en `docs/glucemia/revision-g8-fable.md` | Fable 5.2 |
| Decisión | Edu responde P1–P12 y V1–V12 a la vista de la revisión | Edu |
| G8b | Programación: `causasOcultas` en el dibujo, `ValorOrientativo.puntos`, retos, notas, interacciones, valores, tests, documentos generados, cotejo y capturas. Instantáneas sin regenerar | **Opus 5.5** (sesión nueva, con estos documentos y la revisión) |
| G8c | Revisión de Fable 5.2 de los textos tal como quedan en la interfaz; aplicarla (G8d) | Fable 5.2 y después Opus 5.5 (o Sonnet 5.5 para los retoques pequeños) |

Al terminar la G8b: previsualización en `https://glucemia-radiostasis.edu-gamboa-rodriguez.workers.dev`.
