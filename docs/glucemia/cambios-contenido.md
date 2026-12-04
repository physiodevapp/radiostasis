# Glucemia, diabetes y ejercicio — Cambios de contenido para Edu

Lista viva para el resumen final a Edu: lo que cambia lo que el simulador enseña, los supuestos sin artículo y los límites. Cada fase añade su apartado; no se repite lo que ya dice la propuesta, se resume y se remite a ella.

## G1 y G1b · Modelo (28 nov 2026, rama `glucemia`)

Revisión de Fable 5.2 (`docs/glucemia/revision-g1-fable.md`, C1–C48) aprobada por Edu con las opciones principales y aplicada en la v0.2 de `docs/glucemia/propuesta-modelo.md`.

### Decisiones de Fable que cambian lo esperable

- **Siete ruedas en vez de seis.** «Ingesta» se parte en **«Comida rica en hidratos»** (solo actúa en «Minutos»; desde la G6, en «Horas» con relaciones propias) y **«Ayuno»** (desde «Días»). La interfaz las marcará «solo en Minutos» y «desde Días» (C1, C2).
- **El ayuno baja la insulina** (relación nueva 495): la cetosis del ayuno se ve con la insulina «↓» y el glucagón tendiendo a subir, no con la insulina «=». El glucógeno queda casi vacío ya en «Días» y la gluconeogénesis toma el relevo (C7, C8, C9).
- **La tipo 1 sin insulina:** el glucagón sale alto en todas las escalas y no responde cuando la glucosa baja (la 402 modula también la 411 y la 405); la insulina y el péptido C, casi en el fondo; la hiperglucemia no se apaga con los días (producción hepática 0,3 · glucogenólisis + 0,7 · gluconeogénesis desde la G3; 0,4 y 0,6 en la v0.2; y test de monotonía); cetonas, lipólisis y bicarbonato claramente separados de los del ayuno; poliuria visible (C5, C6, C14, C26).
- **La tipo 2:** el glucagón sale «= o ↑» («inadecuadamente normal»), no bajo, porque la célula α también resiste a la insulina (relación nueva 496); la glucosa en ayunas viene del hígado (gluconeogénesis y producción «↑»); la resistencia sola se compensa algo menos (C12, C27).
- **La insulina alta frena la grasa** (relación nueva 494, bloqueada a medias por la resistencia con la 493): tras una comida la lipólisis baja; en la G6, la tipo 1 bien tratada no saldrá en la zona de «cetosis» del mapa (C10, C11, C24).
- **El sano no pasa el umbral del riñón** ni tras comer ni con estrés (431 a 1,6); la adrenalina salta en −0,15, el mismo corte que la hipoglucemia del mapa. Anclas para la G8: 0 ≈ 90 mg/dL, +0,3 ≈ 140, +0,4 ≈ 180, −0,15 ≈ 70 (C15).
- **Estrés en el sano de días** (fila nueva «9 · Días»): glucosa alta por debajo del umbral, casi sin cetonas y con la HbA1c normal. Es la mejor pareja de la HbA1c: glucosa alta con HbA1c normal no es diabetes de meses (C16, C28; errores nuevos G-E15 y G-E16).
- **La cetogénesis pide grasa y hígado abierto** (438, 439 y 440 moderadas); la 440 se cita solo con el artículo que la apoya (C16, C20).
- **Corticoides con resistencia:** el glucagón ya no sale muy bajo (C30).
- **La batería de tests crece:** 19 filas, reglas con margen R1–R15 y comparaciones entre casos (tipo 1 frente a tipo 2, ayuno frente a cetoacidosis, la misma comida, el mismo estrés…), mapa glucosa–cetonas con franja de límite (C32, C33, C47, C48).
- **Relaciones:** 60 (54 nuevas: 401–449 y 492–496; 6 reutilizadas). Al llenarse un bloque se sigue en 500–519, 520–539 y 540–559; no se renumera (C46).
- **G6:** se añaden la **sulfonilurea** y el **glucagón de rescate** (9 tratamientos); la comida de «Horas», con relaciones propias (C2, C44).

### Supuestos sin artículo (no entran en el modelo; pendientes de validar por Edu)

- ~~**C13 · La 419 modula también la 415**~~ **Retirado en la G3c** (G3 de `revision-g3-fable.md`: el tope del caso 4 ya no hace falta). Era: la 419 modula también la 415 (con el depósito vacío, la falta de insulina tampoco saca glucosa del glucógeno). **Se aplica la alternativa:** la 419 modula solo la 416 y la 417, y el caso 4 en estado estable mantiene el **tope declarado del glucógeno**.
- **C40 · Insulina → Glucagón (−, débil)**, candidata de la G6 sin fuente buscada. **Se aplica la alternativa:** nada en la G1; en la G6, solo con frase cotejada y visto bueno de Edu; si no, la tipo 1 tratada se compara consigo misma con y sin respuesta del glucagón.

### Límites del simulador que conviene saber

- La glucemia no tiene inercia: en «Minutos», con el déficit en +1, sale más alta que en «Días» (una bomba que falla). El paso de «Minutos» a «Días» de la tipo 1 no quedó resuelto en la prueba de Fable: si la G3 no lo consigue, vuelve a Fable.
- La comida no actúa en «Horas» ni en la sesión de ejercicio hasta la G6 y la G7. En la sesión, las cetonas, el cortisol y el glucógeno quedan congelados (el aviso de «no empezar» usará las cetonas de reposo).
- La hiperglucemia y la cetosis «si se empieza el ejercicio con poca insulina» no salen solas de la base: la G7 tiene que construirlas con fuente (C41).
- Sin agua ni sodio corporal: no hay deshidratación ni estado hiperosmolar; la creatinina de la cetoacidosis sale «=».
- La enfermedad renal no mueve el potasio y solo actúa en estado estable. El cortisol no hace al hígado resistente a la insulina.
- Que el sano con estrés no haga cetosis va por regla (R7 y, desde la G3c, R19), con la frase de 7042239 en el caso 9 (G18).
- La tabla de casos de la v0.2 no se ha pasado todavía por el prototipo: lo hace la G2.

## G2 y G3 · Modelo como datos y calibración (28 nov 2026, rama `glucemia`)

El modelo v0.2 como datos (`src/fisiologia/glucosa.ts`, `src/temas/glucemia/`), los casos y las reglas como tests y la calibración (`docs/glucemia/calibracion.md`). Pendiente de la revisión de Fable 5.2.

### Lo que cambia lo esperable

- **La tipo 1 sin insulina es «sin insulina» de verdad:** insulina y péptido C en −0,88 y −0,90 (antes −0,64), con la cetoacidosis claramente separada del ayuno (lipólisis +0,62 frente a +0,19; cetonas +0,60 frente a +0,19; bicarbonato −0,53 frente a 0). Para lograrlo, **la rueda del déficit quita secreción basal solo pasado un quinto de la célula β** (umbral 0,2 de la 401): por debajo, en la tipo 2 (déficit 0,3), lo que se pierde es sobre todo la respuesta a la glucosa y a las incretinas. Revisado por Fable (G1 de la G3c): es la reserva de la célula β (22286529, 2179721).
- **La hiperglucemia de la tipo 1 no se apaga con el tiempo** (C5 resuelto, por poco): glucemia +0,70 → +0,64 → +0,62 de «minutos» a estado estable. El hígado saca menos glucosa del glucógeno en «minutos» y más de la gluconeogénesis (producción hepática 0,3 · glucogenólisis + 0,7 · gluconeogénesis, el extremo que permitía la revisión).
- **El glucógeno de la tipo 1 sin insulina ya no llega al tope** en estado estable (−0,54), sin necesidad del supuesto C13: se quita el tope declarado del caso 4. El del ayuno (caso 3, estable) se mantiene.
- **El ayuno:** glucosa en 0 o algo por debajo, insulina «↓», glucógeno casi vacío en «Días» (−0,90) y cetosis «↑» (+0,19) sin acidosis. Las cetonas del ayuno salen más bajas que en la propuesta (+0,40): siguen siendo cetosis y siguen por encima de las del sano con estrés (+0,13).
- **La poliuria del debut se ve** (diuresis «↑» en el caso 4): la válvula del riñón pesa poco sobre la glucemia (435 en 0,15).
- **El sano tras comer** sube a +0,27 (≈ 135 mg/dL con las anclas de C15), por debajo del umbral del riñón.

### Celda que no cabe (pendiente de decisión)

- **Glucogenólisis del caso 13** (corticoides con resistencia): la tabla pide «↑» y el modelo da +0,05. En estado estable la glucogenólisis solo depende de la insulina y del ritmo del depósito; subirla rompe la monotonía de la tipo 1. Opciones para Fable y Edu en `calibracion.md`.

### Límites del simulador que conviene saber

- La 203\* (glucosuria → diuresis) conserva los PMID de la biblioteca: su frase es la de 32984372, y las de Spira 1997 y de Israel 1989 respaldan el caso 4.
- Con la amortiguación 0,3 el lazo glucosa–insulina no converge en la enfermedad renal sola; el tema usa 0,15 (converge con 0,1 y 0,2).
- Varias relaciones del hígado y del músculo quedan muy por debajo de su peso de partida (415, 416, 420, 429): lo pide la monotonía de la tipo 1 y la convergencia del lazo. La G6 (insulina inyectada, glucagón de rescate) y la G7 (contracción) tienen que contar con ello.
- Márgenes estrechos: la monotonía de la producción hepática (0,003) y la glucemia del caso 14 frente a la del 7 (0,006).

## G3c · Revisión de Fable de la calibración aplicada (28 nov 2026, rama `glucemia`)

`docs/glucemia/revision-g3-fable.md` (G1–G26), aprobada por Edu con las opciones principales y aplicada en la G3c (`docs/glucemia/calibracion.md`, sección «G3c»). Los casos 1–15 cambian de valor: la instantánea de la glucemia se regeneró una vez.

### Lo que cambia lo esperable

- **Tipo 1 bien tratada (fase G6): sin cetosis.** Relación nueva **499 · Insulina ⊗ 439**: el glucagón alto solo abre la cetogénesis cuando falta insulina (6134753, 7042239); la 439 tiene dos tramos (poco por encima de lo normal, fuerte por debajo: el glucagón bajo cierra el hígado). Con una rueda de ensayo de insulina, la tipo 1 con la glucosa normal sale en «Glucosa normal, sin cetosis» (cetonas +0,01; antes +0,21). Las cetonas vuelven si se queda corta de insulina (+0,21 con la glucosa en +0,30). Un fármaco que baja la glucosa sin subir la insulina da menos cetonas en el sano (+0,12 con la metformina de ensayo; antes +0,22).
- **Acidosis graduada (442):** umbral 0,35 (≈ 3 mmol/L de β-hidroxibutirato, 18184896) e intensidad 2,65. Al girar el déficit, el bicarbonato baja desde 0,7 poco a poco (0 · −0,22 · −0,44 · −0,56 · −0,63 con 0,6 · 0,7 · 0,8 · 0,9 · 1); antes era un interruptor en la última quinta parte de la rueda. La tipo 1 sin insulina, algo más ácida (−0,63; antes −0,53).
- **El glucagón abre el grifo del glucógeno (416 a 0,8):** en «minutos», sin insulina, el hígado vacía más glucógeno de golpe (glucogenólisis de la tipo 1 +0,57) y la glucosa baja algo de «minutos» a «días» (+0,72 → +0,63), sin que la tipo 1 «mejore sola». Con el depósito vacío (ayuno de «días») el glucagón ya no saca glucosa de él (419). La regla de monotonía permite a la producción hepática bajar 0,2 de «minutos» a «días» (el pico es real, 21824265).
- **El músculo cuenta más tras comer (429 a 0,71):** la glucosa del sano tras comer sube algo menos (+0,20; antes +0,27) y la hipoglucemia del ejercicio con insulina vuelve a salir en el ensayo (−0,19). El hígado sigue frenando más que el músculo tras comer (−0,65 frente a −0,25): límite.
- **Enfermedad renal (407 a su partida, 0,3):** la insulina sube algo sin que el páncreas fabrique más (caso 15, +0,08) y la glucosa de la tipo 2 con enfermedad renal queda algo más baja que sin ella (+0,33 frente a +0,35). Caso 14: glucógeno «= o ↓».
- **Poliuria y válvula del riñón (203\* a 1 y 435 a 0,3):** la diuresis del debut se ve con holgura (+0,31 en «días»; antes +0,19) y la glucosa que se pierde por la orina vuelve a bajar la glucemia (el iSGLT2 de la fase G6 baja la glucosa por su vía). Caso 13: diuresis «= o ↑».
- **Cetonas de 0 a 1:** no salen «bajas» con la insulina alta (casos 6, 7, 12, 13 y 14: «=» en vez de «↓» o −0,45). La lección «la insulina alta cierra el hígado» la da la cetogénesis.
- **Ayuno:** cetosis más clara (+0,24; antes +0,19) y lipólisis +0,31, lejos de la raya del mapa (R19); sin acidosis y con la glucosa normal.
- **Estrés en el sano:** menos cetonas (+0,07; antes +0,13), fuera de la franja «cerca de la cetosis» (R19).
- **Corticoides:** el depósito de glucógeno se llena más (+0,34). Caso 13: glucogenólisis «= o ↑» (la celda pendiente se cierra sin supuesto) y potasio «= o ↓»; caso 5: potasio «= o ↑».
- **Rueda del déficit por debajo de 0,2:** no mueve nada en ayunas, solo tras comer: es la reserva de la célula β (22286529, 2179721), no una decisión de calibración. La ficha lo dirá (fase G5).
- **Mapa:** nombres nuevos (G23): «Glucosa normal, sin cetosis», «Hipoglucemia con cetosis»…; «Cetoacidosis» (y «con glucosa normal» o «con glucosa baja») pide las cetonas por encima del umbral de la 442 y el bicarbonato bajo (G24); franja «cetosis en el límite», «cerca de la acidosis» y «acidosis en el límite». El caso 10 es «Hiperglucemia con cetosis», «sin acidosis: el bicarbonato no baja».
- **Relaciones:** 61 (55 nuevas: 401–449, 492–496 y 499). **Casos:** los mismos 15 (19 filas), con cinco flechas más anchas y ninguna celda pendiente. **Ajustes:** 28 (31 en la G3).

### Supuestos sin artículo

- **Ninguno nuevo.** **C13 se retira** (G3). Solo queda **C40**, que la fase G6 trae ya con frase (20811038).
- **Dos decisiones de escala sin artículo** que Edu debe conocer (no son fisiología nueva): que las cetonas no bajen de lo normal (G8) y el tramo de abajo de la 406 y la 408 (G13: la escala satura).

### Límites del simulador que conviene saber

- **El reparto hígado–músculo tras comer** sigue descompensado (−0,65 frente a −0,25) con la 429 en 0,71; igualarlo pide bajar la 426 y la 422 y recalibrar la tipo 2.
- **En «minutos» la gluconeogénesis pesa más que la glucogenólisis sobre la glucosa** (el nodo `phg` tiene un solo par de pesos, 0,3 y 0,7, para todas las escalas): la 416 arregla el grifo, no el reparto.
- **La 499 multiplica los dos tramos de la 439:** con poca insulina y el glucagón algo bajo (caso 5) también refuerza el freno (cetonas +0,05). Es pequeño y va a favor de R9.
- **El glucagón del sano con estrés** sale algo bajo (−0,12); en la clínica sube. La tabla lo acepta.
- **«Días» depende de la amortiguación** (hasta 0,04 en el glucógeno entre 0,1 y 0,2): no se cambia sin recalibrar.
- **Fase G7:** la hiperglucemia del ejercicio con poca insulina sigue sin salir sola (C41); la cetoacidosis euglucémica de la tipo 1 tampoco (la fase G6 decide si se construye bajando la dosis de insulina).
- Las frases nuevas son del resumen; 21824265 resume sobre todo trabajo en perros (vale como apoyo del peso de la 416, no como dato cuantitativo en personas).

## G5 · Vista y fichas (28 nov 2026, rama `glucemia`)

La G5 no cambia el modelo ni la instantánea; solo cómo se enseña. Límites visibles en la interfaz:

- **La insulina tiene dos sitios en el dibujo** (secreción en el islote, insulina en la sangre en las llaves) y pueden decir cosas distintas: en el ayuno, la secreción sale «=» y la insulina «↓» (el rótulo de la grasa lo dice; G25 d). Es fisiología (el hígado retiene parte en el primer paso), pero conviene contarlo.
- **Una llave menos no se ve** con cambios pequeños de insulina (ranuras de 0 a 4): el ayuno y la tipo 2 conservan 2 llaves; la flecha del rótulo lo dice (G25 d y e).
- **La HbA1c solo se mueve en estado estable**: fuera de él la analítica dice «—» y «solo en estable», y los hematíes llevan el reloj (G-E6).
- **El aviso de tope del glucógeno** dice «glucógeno vacío» (G3): −1 es un depósito vacío. Fuera de los casos sale a menudo (la tipo 2 con ayuno, ya en «días»).
- **El lactato** solo se ve en el rótulo del músculo y en las salidas; no tiene forma propia en la sangre (duda 7 de `vista-g4.md`).
- **La crisis hiperosmolar** de la tipo 2 no se distingue en el mapa de una hiperglucemia sin cetosis (aviso de la ficha del mapa).
- **Sin «Horas», tratamientos ni ejercicio** hasta la G6 y la G7: el selector de escala solo tiene Minutos, Días y Estado estable.

## G5c · Revisión de los textos de la G5, aplicada (28 nov 2026, rama `glucemia`)

Revisión de Fable 5.2 (`docs/glucemia/revision-g5-fable.md`, F1–F34, V1–V9, T1–T18, M1–M8 y D1–D11) aprobada por Edu con las opciones principales. No cambia el modelo ni las instantáneas: solo lo que dicen los textos y algunos rótulos.

- **Ocho errores corregidos** (el texto decía lo contrario de la flecha o del dibujo): la insulina del caso 8 sale «↑↑», no «tarde y escasa» (F1, T8); la glucosa de la prediabetes sube poco («↑»), no «casi normal», y la grasa sigue frenada (F2, T7, D4); el glucagón del ayuno sale «=» (F3, T4); en el caso 14 no hay glucosuria (F4); las cetonas gastan el bicarbonato, no al revés (F5); «Lo frena» (F6); el rótulo «sin células β» solo cuando el islote no dibuja ninguna viva (V1; el caso 11 dice ahora «faltan células β»); el hígado ya no dice «cetonas ↓↓» tras comer: la cetogénesis solo sale en su rótulo desde «↑» (V2).
- **Límites dichos:** el caso 9 no se mira en «Estado estable» (ahí el simulador subiría la HbA1c: F16, T9); el mapa llama «Hiperglucemia» a la subida normal del sano tras comer (M1, M3, T2); con enfermedad renal la HbA1c puede engañar y el simulador no lo enseña (T14). «Pero no siempre» de la ficha del mapa se retira hasta tener frase (vuelve con la cetoacidosis euglucémica de la G6).
- **Términos:** «cetosis fisiológica» en todo el tema (D5); «elimina menos» en vez de «aclara menos» (F31); «diabetes tipo 1/2» la primera vez de cada texto (F34); «glucosuria» se mantiene en el rótulo del riñón con la TFG baja (D2).
- **Rótulos y lista:** en la grasa, «resiste · insulina ↑» (D1); la fila de la HbA1c de «Qué muestra la vista» dice «—» fuera del estado estable, como la analítica (D3). «Cómo leerla» explica las dos lecturas de «insulina» y de «cetonas» en los rótulos (V6). La ficha del mapa, en tres párrafos.
- **Fuentes de los textos:** 17 frases en `fuentesDeTextos` (las de la propuesta y dos artículos nuevos: 15871546, la infección como desencadenante más frecuente de la cetoacidosis, y 43023699, el hígado retiene cerca de la mitad de la insulina al primer paso). La pregunta 3 de la hoja de trabajo ya no habla de hipoglucemia: vuelve con los tratamientos (T18).
- **D8:** la zona «Hipoglucemia» del mapa sigue vacía con las causas de la G5; si la G5 se publica sin la G6, añadir al aviso de la ficha «Con estas causas el punto no llega a la hipoglucemia». **D9** (la barra «Qué mirar» sobre el nombre de la zona en el móvil): comprobarlo en el Pixel.

### Cuestiones del modelo para Edu (observaciones O1 y O2 de la revisión; no se ha cambiado nada)

- **O1 · Los casos 6 y 7 se parecen mucho en la pantalla.** Glucemia +0,28 y +0,35, HbA1c +0,27 y +0,34: las mismas flechas. Lo que separa la prediabetes de la diabetes tipo 2 es la insulina y el péptido C («↑» y «=»), y los textos lo dicen así (F2c, T7). Si Edu quiere que también lo diga la glucosa, es calibración, para la G6.
- **O2 · El estrés agudo en «Estado estable» sube la HbA1c** (+0,34, como la diabetes tipo 2). El caso 9 solo se comprueba en «Minutos» y «Días», y el límite ya se dice en la ficha de la HbA1c y en «Qué mirar» (F16, T9). La alternativa del modelo sería que la rueda del estrés no actúe sobre la 446.


## G6c · Tratamientos (28 nov 2026, rama `glucemia`)

Propuesta `docs/glucemia/propuesta-g6.md` (v0.2) con la revisión de Fable 5.2 (`docs/glucemia/revision-g6-fable.md`, J1–J29), **aprobada por Edu con las opciones principales y aplicada**; la revisión manda sobre la propuesta. Detalle de pesos, celdas y márgenes en `calibracion.md`, sección «G6c».

### Lo que cambia lo esperable

- **Nueve tratamientos** (pestaña «Tratamientos»): insulina basal, metformina, iSGLT2 (el nodo de la insuficiencia cardíaca, sin duplicar), agonista de GLP-1 y sulfonilurea, en todas las escalas; y, **solo en «Horas»**, insulina rápida, glucagón de rescate y glucosa oral e intravenosa. Las insulinas van de «sin» a «dosis alta» (la insulina se ajusta; 0,7 repone la tipo 1 del simulador) y la glucosa oral, de «sin» a «dos tomas (30 g)».
- **«Horas» en la glucemia**, con la partida por defecto de **su día a día** (estado estable) o **desde hace unos días** (debut o descompensación). **Los tratamientos de cada día van en la partida** (cambio de motor J1, solo de este tema): girar la basal en «Horas» cambia al paciente, no lo que pasa en esas horas; su pastilla dice «en la partida». **La comida y el estrés agudo empiezan ahora** (pastilla «empieza ahora»): el caso 28b y los días de enfermedad salen con la HbA1c del paciente, no la de una infección eterna.
- **Las siete lecciones** de la propuesta, con los cambios de la revisión: el péptido C separa la insulina propia de la inyectada (casos 29, 30 y 42); la hipoglucemia del diabético es la dosis y la defensa que falla (19 frente a 20); cada rescate tiene su condición: la glucosa por boca necesita dos tomas con el bolo del caso 19 (21), **el glucagón sí saca de la hipoglucemia cuando la insulina no es mucha** (22a) y se queda corto con mucha (22b), y no hace nada con el depósito vacío (23); en la cetoacidosis se sigue con la insulina y se añade glucosa (24–26); **la metformina no sube el lactato a dosis normales** y la acidosis láctica pide el riñón enfermo y un segundo golpe (27–28); la glucosa normal no descarta la cetoacidosis (37 y 38b).
- **La tipo 1 no segrega insulina al comer en «Horas»** (la 498 en la lista de la 402): sin el bolo, la comida sube a «↑↑» con glucosa en la orina (17); el bolo que la cubre es mayor (0,6).
- **El agonista de GLP-1 potencia la insulina de la comida, no la de ayunas** (la 460 sobre la 404 y la 498): tras comer, casi la misma insulina con mucha menos glucosa (33); en ayunas no da hipoglucemia (41).
- **El iSGLT2 pierde efecto con la glucosa baja** (relación nueva 464, glucemia ⊗ 457 y 458, con frase): solo no da hipoglucemia, y metformina + iSGLT2 + GLP-1 no la dan en la tipo 2 (regla con test).
- **Avisos:** «Hipoglucemia» (≤ −0,15, con insulina o sulfonilurea) e **«Hipoglucemia importante»** (≤ −0,3; nunca «grave»: grave es la que necesita ayuda de otra persona); «Cetosis con un iSGLT2» (precaución); «Cetoacidosis» y «Cetoacidosis sin la glucosa muy alta» (euglucémica), que leen el mapa: **un solo corte de euglucémica, 0,5**, y el mapa llama «Cetoacidosis con la glucosa poco alta» a la que queda entre 0,15 y 0,5 (caso 37 y 38b). Junto al dibujo y en «Qué mirar»; primero la hipoglucemia.
- **Días de enfermedad en tres filas (44):** con la insulina de siempre, glucosa y cetonas altas sin acidosis; con la mitad desde hace unos días, cetoacidosis; con un suplemento de insulina rápida, se controla. **Cambio respecto a la revisión** (por J1): la revisión subía la basal a 0,9 en 44c y bajaba la basal a la mitad «encima» en 44b. Con la basal en la partida, 44b es «lleva unos días con la mitad» (partida aguda) y 44c, un **suplemento de rápida** (0,2), que además es lo que dicen las reglas de los días de enfermedad.
- **Dibujo:** la insulina inyectada entra por una **jeringa pequeña en el carril derecho del tronco**, bajo el páncreas, sin pasar por el islote (hexágonos; triángulos para el glucagón de rescate y círculos para la glucosa por vena); el rótulo del páncreas dice «insulina inyectada». La glucosa por boca entra por el intestino. La comida ya no dice «solo en Minutos»: «en Minutos y Horas».
- **Errores frecuentes nuevos en las fichas:** G-E17–G-E26 (con los retoques de la revisión), en los avisos de las fichas de los tratamientos.

### Supuesto que NO entra en el modelo (para que Edu decida)

- **S1 · Sin célula β, el agonista de GLP-1 no frena el glucagón** (la 461 dentro de la lista de la 402). Es una modulación sin artículo, con uno en contra (20207828: en la tipo 1 sin péptido C el GLP-1 baja el glucagón en hiperglucemia). **Se aplica la alternativa de la revisión:** la 461 fuera de la 402, en 0,3. Consecuencias: (a) la tipo 1 sin insulina con GLP-1 sigue en cetoacidosis (test de límite; cetonas +0,49, bicarbonato −0,36), que es el mensaje seguro; (b) **el caso 34 baja 0,09 frente al 7, no 0,1** (dos celdas pendientes; con S1, 0,15); (c) el GLP-1 sobre la tipo 1 tratada frena el glucagón y baja la glucemia 0,16, sin hipoglucemia (test de límite). La ficha lo dice: «en la tipo 1 frena algo el glucagón, pero no quita la cetoacidosis: no sustituye a la insulina». Si Edu acepta S1: la 461 a 0,5 dentro de la 402 y el caso 34 cabe.

### Supuestos usados, para validar

- **S2 · La fuerza del freno del iSGLT2 por debajo de lo normal** (la 464 en 5; deja de actuar hacia −0,2). Es de calibración: la fuente dice que deja de actuar cuando lo filtrado cae por debajo de unos 80 g al día.
- **S3 · Glucosa oral: 0,5 ≈ 15 g; 1 ≈ dos tomas.** Equivalencia orientativa (las anclas son de la G8).
- **S4 · 250 mg/dL ≈ +0,5** (corte de la cetoacidosis clásica, `GLUCEMIA_CETOACIDOSIS_CLASICA`). Extrapolación de las anclas de C15.
- **S5 · Frases de «En la consulta de fisioterapia» sin artículo**, redactadas como consejo propio prudente y sin datos: de lado si no está consciente; que no se quede solo y coma algo tras una hipoglucemia por sulfonilurea; que lleve su glucosa; las molestias digestivas de la metformina («puede dar…, pregúntalo»); las náuseas del GLP-1 («puede dar…»); «con insulina o sulfonilurea puede haber hipoglucemias» (GLP-1); «si ese día ha tenido una hipoglucemia en la que necesitó ayuda de otra persona, lo prudente es no hacer ejercicio». La cifra «por debajo de 70 mg/dL» de la revisión no va en la ficha (los textos del tema no llevan cifras de laboratorio hasta la G8): «si el glucómetro marca una hipoglucemia».
- **S6 · Estrés 0,7 = «una infección con fiebre»** (caso 44). El caso 28b usa el estrés en 1 («una infección grave»), como el paquete de la revisión.

### Límites del simulador que conviene saber

- **Las cetonas no tienen inercia:** al tratar la cetoacidosis, en el simulador las cetonas y la glucosa bajan a la vez; en el paciente las cetonas tardan horas más (caso 24, con su texto). El caso 25 enseña la consecuencia por la dosis.
- **El techo del glucagón de rescate es de estructura** (el hígado solo pasa a la sangre una parte de la glucogenólisis), no una lección; y **una dosis gasta más depósito** que en la persona (−0,72): los textos dicen «gasta parte del depósito».
- **GLP-1 con insulina o sulfonilurea:** el simulador frena el glucagón también en la hipoglucemia (en las personas se conserva, 15331551); test de límite (no baja la glucemia más de 0,15).
- **La enfermedad renal no actúa en «Días»:** los casos con riñón enfermo son de estado estable o de «Horas» crónica.
- **En la tipo 1, el iSGLT2 no sube las cetonas en el simulador; tapa la glucosa** (caso 37). En la tipo 2 sí las sube (38).
- **El sano con iSGLT2 y días de ayuno hace cetonas** (pasa sin diabetes, 42882058; no es lo habitual). **El sano con metformina, iSGLT2 y GLP-1 a la vez** queda en −0,15, justo fuera de la hipoglucemia (no es un paciente).
- **Una curva por insulina** y «Horas» es el final de esas horas, no una película. Sin agua ni volumen (la deshidratación del iSGLT2 y de la cetoacidosis, solo en el texto). La hipoglucemia que no avisa no se modela.
- **Al girar un tratamiento de base en «Horas» cambia la partida**: la HbA1c es la de quien lo lleva desde hace meses.
- Casos 21a y 42a: el grado del aviso no se fija (en el borde de −0,3).

## G6e · Revisión de la calibración y los textos de los tratamientos, aplicada (3 dic 2026, rama `glucemia`)

`docs/glucemia/revision-g6b-fable.md` (K1–K13, W1–W40, D1–D7), **aprobada por Edu el 28 nov 2026 con las opciones principales y aplicada**. Detalle en `calibracion.md`, sección «G6e».

### Lo que cambia lo esperable

- **Glucosa oral (468) de 0,6 a 0,75** (K4): con el bolo del caso 19, una toma de 15 g saca la glucosa del grado importante pero sigue en hipoglucemia; dos tomas la sacan (caso 21).
- **Caso 42a con la sulfonilurea al 85 %** (K5): la hipoglucemia del sano con sulfonilurea es «Hipoglucemia», como la de la insulina basal; el péptido C es lo que las separa.
- **Caso 44b con la basal al 50 %** (K6): «lleva días poniéndose menos porque no come». Sola, cetosis sin acidosis; con la infección, cetoacidosis. Con la mitad (35 %) ya había cetoacidosis sin la infección y el caso no enseñaba lo que decía.
- **Caso 34 cerrado como límite** (K7, con S1 fuera del modelo): el agonista de GLP-1 baja la glucosa de ayunas y la HbA1c de la tipo 2 menos de lo que las bajan de verdad, porque en el simulador solo potencia la insulina de la comida y la HbA1c solo ve la glucosa de ayunas. Lo dicen la ficha (aviso), el caso y su nota. **Ya no hay celdas ni comparaciones pendientes en el tema.**
- **Textos:** las dosis en % como la rueda (W1); seis errores corregidos (el GLP-1 potencia la insulina «cuando la glucosa está alta», no «solo con la comida»; el caso 25 dice que lo de las cetonas que tardan es del paciente; el caso 30 ya no se lee al revés; el 44 no atribuye a la infección la cetoacidosis de la mitad de la dosis; la basal manda a urgencias a quien la ha dejado y respira deprisa; las dosis); en los casos con varias situaciones, qué rueda girar para ver la segunda (W23, la interfaz carga la primera); «En la consulta» más claro en ocho de los nueve tratamientos.
- **Dibujo:** jeringa mayor (1,5 veces en el móvil, el doble en el escritorio) con el cuerpo del color de lo que se inyecta; el rótulo del páncreas dice «sin células β · se inyecta» y, con célula β que queda, «pocas células β · inyección» («pocas células β · se inyecta» no cabe en la banda del móvil).

### Supuestos sin artículo, para validar

- **S7 (nuevo) · El suplemento de insulina rápida de los días de enfermedad** (caso 44c). Es práctica habitual, pero no hay frase en un resumen de PubMed: la guía de la ISPAD (25182314) no tiene resumen. El caso se apoya en 34838266 («inadequate insulin administration during illness») y 11149158 («Sick-day management requires increased monitoring of blood glucose and assessment for ketosis»). Los textos dicen «un suplemento de insulina rápida para los días de enfermedad», no «las reglas de los días de enfermedad». **Si Edu no lo acepta:** 44c como «más insulina», sin llamarlo suplemento de los días de enfermedad.
- **S5 se acorta.** Pasan a tener fuente (cotejada): las molestias digestivas de la metformina (27987248), las náuseas del agonista de GLP-1 y «con insulina o sulfonilurea puede haber hipoglucemias» (26177483) y que la hipoglucemia de la sulfonilurea vuelve (2645125). **Siguen como consejo propio, sin artículo:** de lado si no está consciente; que no se quede solo y coma algo; que lleve su glucosa; no hacer ejercicio el día de una hipoglucemia con ayuda (lo revisa la G7, consenso 28126459). **Frases nuevas sin artículo:** «si hay síntomas y no se puede medir, se trata igual» (glucosa oral; lo más cercano es 2645125, sobre el paciente inconsciente), «si en la sesión lo notas torpe, confuso o irritable, para y mide» (insulina rápida), «ese día no hay sesión» tras el glucagón, «a urgencias» si la hipoglucemia de la sulfonilurea vuelve o no remonta, «si lleva días con vómitos o diarrea y apenas bebe, no es día de sesión» (GLP-1; la deshidratación sí tiene frase, 26177483) y «eso lo pauta su equipo de diabetes» (bajar el bolo antes de entrenar).
- **S1 cerrado: fuera del modelo** (K7).

### Límites del simulador que conviene saber

- **La HbA1c del agonista de GLP-1** (nuevo, K7): en el simulador es el fármaco que menos baja la HbA1c (0,08, frente a 0,11 de la metformina y 0,18 del iSGLT2); en los pacientes la baja al menos como los demás (33068776).
- **El sano con metformina, iSGLT2 y GLP-1 a la vez** sigue en −0,148, a 0,002 del test (K8): vigilarlo en la G7; si se rompe, se ajusta la 464 (S2).
- Los casos 21a y 42a ya fijan el grado del aviso (deja de ser límite).

## G7e · Revisión de la calibración y los textos del ejercicio, aplicada (3 dic 2026, rama `glucemia`)

Aplica `docs/glucemia/revision-g7b-fable.md` (K1–K14, W1–W34, D1–D6), aprobada por Edu el 3 dic 2026 con las opciones principales. Ningún peso ni ninguna instantánea cambia. Detalle en `calibracion.md`, sección «G7e».

### Lo que cambia lo esperable

- **Las notas de la sesión no salen con un aviso de «no empezar» ni con cetoacidosis en reposo** (K7). En el caso 56 ya no dice a la vez «15 g de hidratos antes» y «no empezar»; en los casos 52 y 59 no sale la nota de la hipoglucemia tardía al terminar.
- **La nota de precaución tiene dos intervalos** (K8): la tipo 1 (déficit de insulina desde 0,5), por debajo de 126 mg/dL, con el intervalo 126–180 mg/dL; la tipo 2 con insulina o sulfonilurea, por debajo de 100 mg/dL (la guía da 100–270 mg/dL, 5,5–15 mmol/L; 31161377). Corrige un error de X14.
- **«Glucosa muy baja: hoy no hay sesión»** dice ahora qué hacer (glucosa ya si traga; si no, nada por boca, de lado, glucagón y 112; K9, W22).
- **«Repone glucógeno»** solo sale en el músculo cuando al terminar capta más que antes (D1); con cetonas o en ayunas, no.
- **X20 (2)** queda como límite: sin insulina ni sulfonilurea, la sesión de una persona con diabetes no baja de −0,26 (con resistencia, de −0,22).

### Supuestos sin artículo, para validar

- **S-g:** +0,06 de glucemia ≈ 100 mg/dL (interpolando C15: 0 ≈ 90 y +0,3 ≈ 140). Ancla provisional hasta la G8, como S-b.
- **Consejo sin frase (W9, de la familia de S5):** en «En la consulta» de la sesión, «Si no puede medirlas [las cetonas] y se encuentra mal (náuseas, mucha sed, respira deprisa), no hay sesión y que lo vea un médico hoy». Si Edu no lo valida, se quita y el párrafo queda partido en dos frases.
- **W20** repite en el aviso «Glucosa baja: no empezar todavía» la frase ya aceptada en la G6d (W22): «Si hay síntomas y no se puede medir, se trata igual».

### Límites del simulador que conviene saber

- **K6 (nuevo):** con el entrenamiento, una persona **sin diabetes** con metformina y un agonista de GLP-1 queda con la glucosa «baja» en reposo (−0,17) y, con la sesión, sale «Glucosa baja: no empezar» aunque no lleve insulina ni sulfonilurea. En los pacientes de los casos (tipo 2 y tipo 2 leve entrenadas) no pasa (test acotado). Está dicho en las fichas de la sesión y del entrenamiento.
- Durante la sesión el hígado del sano dice «cetonas ↑» (o «↑↑» en la vigorosa) con la sangre en «=»: es correcto (6715541) y la nota bajo el dibujo lo explica (K12, W28).

## G7c · Ejercicio (3 dic 2026, rama `glucemia`)

Aplica `docs/glucemia/propuesta-g7.md` con X1–X30 de `docs/glucemia/revision-g7-fable.md` (opciones principales). Detalle numérico en `calibracion.md`, sección «G7c».

### Lo que cambia lo esperable

- **La sesión de ejercicio** («Antes · Durante · Al terminar») en la glucemia, como en la hipertensión y la insuficiencia cardíaca. El sano no mueve la glucosa; la tipo 2 la baja; la tipo 1 con su basal hace hipoglucemia durante y sigue baja al terminar; con poca insulina y cetonas la glucosa sube.
- **La comida, el bolo y los hidratos se ponen encima de la sesión** (M1): «Antes» enseña la glucosa de justo antes de empezar con ellos (X3).
- **«No empezar»** con la glucosa baja (dos grados, sin condición de fármaco) o con cetonas en una persona con diabetes, **con cualquier glucemia** (X13). Nota de precaución si lleva insulina o sulfonilurea y empieza por debajo de ≈ 126 mg/dL (X14); nota de la hipoglucemia de horas después (X16).
- **Cifras en «En la consulta de fisioterapia»** de la sesión (90, 100, 126–180 y 250–270 mg/dL; 1,5 mmol/L de cetonas; 7–11 horas; betabloqueante), cada una con su frase cotejada. Es la primera vez que una ficha de la glucemia lleva mg/dL: el resto sigue esperando a la G8.

### Supuestos sin artículo, para validar (de la revisión de la G7)

- **S-a:** 0,15 de cetonas ≈ 1,5 mmol/L, y la contraindicación de una guía pediátrica (36537529) aplicada a adultos.
- **S-b:** +0,15 de glucemia ≈ 126 mg/dL (interpolación de C15).
- **S-c:** el efecto de la 471 se pone en el músculo y lo marca la cetosis de reposo (en personas es sobre todo el hígado).
- **S-d:** que no se quede solo tras una hipoglucemia en la sala (sin frase; fuera de los textos).
- **S-e:** la glucosa alta sin cetonas no suspende la sesión de una tipo 2 que se encuentra bien (sin frase; **no** se ha puesto en «En la consulta»).
- **S-f:** comida 0,5 = comida ligera; corrección 0,15 = una corrección (anclas de las ruedas).

### Desviaciones de la revisión (para la G7d)

- **X20 (2):** el límite queda en −0,26 en vez de −0,25 (el extremo de la rejilla llega a −0,253).
- **La 94 no cambia de explicación** en este tema (el motor no deja cambiar la explicación de una relación sin asterisco): lo que hace aquí (la adrenalina frena la célula β) lo cuenta la ficha de la sesión.

### Límites del simulador que conviene saber (X30)

- Las cetonas y el glucógeno no se mueven en la sesión; «Al terminar» son las primeras horas, no la noche.
- Con comida y bolo el simulador no distingue la intensidad (la captación ya está al tope).
- «Antes» con algo encima no coincide con «Horas» (en la sesión las cetonas y el glucógeno están quietos).
- Las cetonas del ayuno frenan la captación del músculo y cuentan para el aviso como las de la falta de insulina.
- Sin insulina ni sulfonilurea el simulador exagera la bajada con varios fármacos y esfuerzos intensos (hasta −0,25).
- Entre 0,35 y 0,40 de cetonas, una sesión vigorosa puede dar «cetoacidosis» en el mapa por el lactato.
- La rueda es la intensidad, no la duración; sin sesión de fuerza ni intervalos; la defensa no se embota tras una hipoglucemia reciente.


## G8b · Uso docente: retos, notas, interacciones y valores orientativos (3 dic 2026, rama `glucemia`)

Revisión de Fable 5.2 `docs/glucemia/revision-g8-fable.md` (T1–T28, U1–U15), aprobada por Edu el 3 dic 2026 con las opciones principales. **El modelo y los avisos no cambian**: ninguna relación, intensidad ni parámetro; las siete instantáneas pasan sin regenerar.

- **13 retos** (`src/temas/glucemia/retos.ts`, `docs/glucemia/retos.md`): cinco de una causa (uno en «Minutos» y dos en «Días»), dos de más de una (la tipo 2; con corticoides), tres con tratamientos («Días»; «Horas» crónica; «Horas» aguda) y tres de ejercicio («Antes», «Durante», «Al terminar»). Con las ruedas nuevas de la revisión, medidas en el repositorio: el reto 8 con déficit 0,55 y ayuno 0,5 (bicarbonato −0,30, ≈ 18 mEq/L; T9), el 9 con la rápida en 0,5 (glucosa −0,56, «↓↓»; T10) y el 13 con comida 0,6 y bolo 0,4 (margen mínimo 0,07; la captación del músculo como clave; T14).
- **La regla del tipo de diabetes** (T2): si el enunciado lo nombra, va en la solución (tipo 1: déficit; tipo 2: resistencia y déficit), y lo dice una línea en el panel del reto.
- **El dibujo de un reto sin corregir** (T1) no enseña el déficit (células β en contorno), la resistencia (sin candados ni «resiste») ni el ayuno; la comida se ve; una línea en la leyenda lo dice.
- **5 notas entre causas y 7 interacciones de los tratamientos** (`docs/glucemia/notas-interaccion.md`), todas de precaución, con `escalas` donde una rueda no actúa siempre (T16).
- **Valores orientativos** en mg/dL (con mmol/L en la ficha), % (con mmol/mol), mmol/L, nmol/L (con ng/mL) y mEq/L; la glucosuria en bandas de la tira.
- **27 artículos nuevos** en la bibliografía común; `npm run cotejar` lee ahora también los capítulos de libro de PubMed (StatPearls, Diabetes in America).

### Decisiones de escala sin artículo, para validar

- **U1:** los puntos de la glucemia de C15 y de S-b, S4 y **S-g** (+0,06 ≈ 100 mg/dL). La tipo 1 con su basal pasa de ≈ 105 a ≈ 100 mg/dL.
- **U4:** un punto más en las cetonas, +0,12 ≈ 0,6 mmol/L (donde empieza la franja del mapa), para que toda flecha «=» de los casos sea una cifra normal.
- **U2:** en estado estable la glucemia es la glucosa **habitual** (la media que resume la HbA1c); la diabetes se dice con la HbA1c (6,5 %, media de ≈ 140), no con «126 en ayunas». El ancla del sano (90) no se mueve, aunque la media real con sensor es 98–104 (31127824): la aclaración dice «unos 90–100».
- **U3:** la HbA1c de la glucosa media con la fórmula del ADAG por encima de lo normal, 5,3 % en 0 y recortada en 14–15 %.

### Observaciones del modelo, sin cambio en la G8 (si Edu las quiere, fase aparte con recalibración e instantáneas)

- **T12 (O2):** la HbA1c sube con una infección de un día en estado estable; el reto 11 lo dice.
- **T24:** el glucagón deja de servir con solo un 15 % de la rueda del ayuno.
- **U5:** el bicarbonato llega a 18 con las cetonas en ≈ 4,4 mmol/L (la frase del repositorio, 18184896, pone 3,0–3,8); en 3,0 el bicarbonato del modelo aún es 24.
- **U9:** tras una comida sin insulina suficiente el pico se pasa (≈ 300–380 mg/dL); la aclaración de la glucemia lo dice.
- **T27:** la tipo 1 con su basal entera y un iSGLT2 sale sin cetonas ni aviso; lo dice la ficha del iSGLT2.

### Desviaciones de la revisión y detalles de la programación

- **Títulos de dos capítulos de libro:** 28613650 es «Hyperglycemia» (StatPearls), no «Prediabetes» como decía el borrador; 33651569 es de Genuth, Palmer y Nathan (capítulo de *Diabetes in America*, editado por Cowie y otros). Las frases son las del borrador y están en el resumen.
- **Fuentes de los retos** (T5): llevan frase el 4 (la tarde y después de comer), el 5 (dos), el 8 (dos), el 9 (el glucagón que no sube), el 10 (dos, el potasio), el 12 (el riñón y la sulfonilurea) y el 13 (medir antes de dormir). El 11 no: «la insulina no se baja aunque coma poco» ya está en la ficha de la insulina basal.
- **La HbA1c fuera del estado estable** no lleva cifra en la celda ni en la ficha (U12): la celda ya decía «—».
- **El péptido C** lleva su segunda unidad (ng/mL, × 3) en la ficha en lugar de en la aclaración.


## G8d · Revisión de los textos del uso docente, aplicada (3 dic 2026, rama `glucemia`)

Revisión de Fable 5.2 `docs/glucemia/revision-g8c-fable.md` (Y1–Y15, Z1–Z12, D1–D5), aprobada por Edu el 3 dic 2026 con las opciones principales y aplicada en su orden (apartado 7). **Ningún peso, ninguna relación, ninguna regla de aviso y ninguna instantánea cambian** (las siete pasan sin regenerar). Las claves de los 13 retos conservan sus flechas.

- **Reto 2 con la resistencia en 0,9** (Y3, [DATOS]): glucemia ≈ 135 mg/dL (0,246) y HbA1c ≈ 6,3 % (0,241), en prediabetes; con 1 salía ≈ 140, la media que la aclaración da para la diabetes. Medido en el repositorio: mismas flechas (insulina y péptido C «↑», 0,237; captación «↓», −0,179; cetonas y lipólisis «=»).
- **La regla del panel** (Y1, [VISTA]): solo en los retos cuyo enunciado nombra el tipo (7, 8 y 12, tipo 2; 11, tipo 1), con el texto de su tipo y los nombres de las placas (`TextosTema.reglaReto` es ahora una función del enunciado). El reto 6 ya no la enseña.
- **Reto 6 sin sed ni nicturia** (Y6): el enunciado cuenta un paciente sin síntomas al que un análisis de rutina le da una HbA1c en rango de diabetes; el simulador enseña sed, diuresis y glucosuria en «=» (test).
- **Reto 10** (Y10): la pista 1 manda a «Días» (así llegó) y de vuelta a «Horas»; «bicarbonato muy bajo» al llegar; el potasio «baja» (test: al menos 0,3 de la partida al final) y «al llegar salía en la parte alta»; el límite de las cetonas que bajan a la vez que la glucosa, dicho, con la frase de 21255074 (la del caso 25) en sus `fuentes`.
- **Aclaraciones de los valores** (Z1 y D1, [VISTA]): la glucemia tiene dos, la de estado estable (la habitual, con el corte de la HbA1c) y la del momento (las demás escalas y la sesión: cortes en ayunas, a las dos horas y de la hipoglucemia), y la ficha enseña la de la escala en la que se está. En los cuatro temas la aclaración va en un párrafo propio bajo la cifra (sin paréntesis, con mayúscula inicial y punto final; `comoFrase`) y, en el `title` de la celda, tras un punto. Sale la intolerancia a las dos horas (140–199) y con ella su frase (33651569, fuera de la bibliografía).
- **Péptido C** (Z3): los cortes son para clasificar a quien ya tiene diabetes; sin diabetes, 0,6 es lo normal. Frase nueva cotejada de 23413806 (Jones y Hattersley, *Diabet Med* 2013).
- **Notas e interacciones** (Z7–Z10): la nota 3 dice que, si además falta célula β, las cetonas pueden acidificar la sangre (antes «suben mucho» con una flecha sola); la 4 y el reto 4, «si se toma por la mañana» (lo que dice 41621661); la I4, que la dosis que se baja es la de la sulfonilurea o la insulina.
- **Leyenda** (Y15): «Reto sin corregir: el dibujo no enseña el déficit de insulina, la resistencia ni el ayuno.»

### Supuesto nuevo, para validar

- **Reto 9, «en la tipo 1 de años esa defensa se pierde» (el glucagón):** se apoya en una frase (12766131) sobre la diabetes con déficit de insulina en general, no sobre los años de evolución.

### Límites del simulador que ahora se dicen

- **Las cetonas y la glucosa bajan a la vez al tratar la cetoacidosis** (reto 10, como en los casos 24 y 25): en el paciente las cetonas tardan más, y por eso la insulina sigue con la glucosa ya normal y se añade glucosa por la vena.
- **La tira de glucosa no sale «positiva» hasta ≈ 250 mg/dL** (Z4): el umbral del riñón es ≈ 180, pero la flecha de la glucosuria no pasa a «↑» hasta ≈ 255 mg/dL de glucemia. Lo dice la aclaración de la glucosuria.

### Observación sin cambio

- En estado estable la tipo 2 «típica» del simulador (≈ 160 mg/dL de media) no tiene sed ni glucosuria; aparecen con el déficit en 0,6–0,7 (≈ 265–295 mg/dL), ya con cetosis. Coherente con U2 (la glucemia es la media); por eso Y6 quita los síntomas del enunciado.

### Lo que queda anotado (D2–D4, sin tocar)

- **D2:** un punto «P» (la partida) en la estela del mapa en «Horas»; sería una fase de vista propia.
- **D3:** «baja ≈ 0,2» entre dos cifras normales en «Horas»; manda la flecha «=».
- **D4:** la nota 5, la I2 y la I3 saltan en «Horas» con la partida aguda, donde el riñón no actúa; que una interacción pida la partida tocaría el motor ([MODELO]).


## Validación de Edu (4 dic 2026)

Edu aprueba con la recomendación de la coordinadora:

- **Supuestos sin artículo, aprobados:**
  - consejos de «En la consulta» (S5, S-d y W9);
  - S7, el suplemento de rápida;
  - S-a, las cetonas ≥ 1,5 mmol/L de la guía pediátrica en adultos;
  - S-c, la 471 en el músculo;
  - la frase del reto 9;
  - S2, el freno de la 464.
- **Equivalencias de escala, aprobadas:**
  - S-g, S-b, S4 y U1–U4;
  - cetonas que no bajan de lo normal y el tramo de abajo de la 406 y la 408;
  - S3, S6 y S-f.
- **Límites, aprobados como límites dichos y sin recalibrar ahora:** O1, O2/T12, K7 (HbA1c del GLP-1), U5, U9, cetonas sin inercia, tira positiva desde ≈ 250 mg/dL y sin estado hiperosmolar. Las instantáneas no cambian.
- **Queda para una fase pequeña más adelante:** K6 (el sano entrenado con metformina y GLP-1 sale con la glucosa «baja» y con el aviso «no empezar»), porque puede confundir.
- **Búsqueda de artículos:** se buscan en PubMed artículos que pudieran sustituir los supuestos por frases cotejadas (ver el apartado siguiente cuando se haga).

## G9a · Búsqueda de artículos para los supuestos (4 dic 2026)

Solo búsqueda y propuesta, en `docs/glucemia/fuentes-supuestos.md`; no cambia el modelo, los textos ni las instantáneas. Con frase cotejada: el reto 9 (22699295, 23992543: la respuesta del glucagón se pierde **pronto**, y se propone cambiar «de años» por «pronto, a menudo en los primeros años»), S7 (16492211, 38907161), S-c como límite dicho (36537529, 1133176), de lado (37628318), que coma algo tras la hipoglucemia (42776707), los síntomas de W9 (38907161) y la forma del freno de S2 (27878313, 25598831). En parte: S-a (43081385; la guía de adultos, 28126459, no está en PMC). Sin frase: que no se quede solo, «que lo vea un médico hoy» y la intensidad de S2. Las anclas de la escala ya tenían frase.

## G9b · Fuentes de los supuestos, aplicadas (4 dic 2026)

Recomendaciones de `docs/glucemia/fuentes-supuestos.md`, aprobadas por Edu el 4 dic 2026 y aplicadas. **Ningún peso, ninguna relación, ninguna regla de aviso y ninguna instantánea cambian** (las siete pasan sin regenerar). Cotejo: 543 de 543 frases encontradas literalmente en PubMed.

- **Bibliografía:** 10 artículos nuevos (22699295, 23992543, 16492211, 38907161, 41438310, 43081385, 37628318, 42776707, 43084303 y 25598831); 27878313 pasa a «texto completo» (su frase nueva está en PMC). No entran 22166985, 36482870, 41364197 ni 22923998: no hacían falta.
- **Reto 9 (único texto que cambia):** «en la tipo 1 de años esa defensa se pierde» pasa a «en la tipo 1 esa defensa se pierde pronto, a menudo en los primeros años», con 22699295 y 23992543 (dos frases, una de adultos) en sus `fuentes`. Pendiente de revisión de Fable 5.2: `docs/glucemia/revision-g9b-pendiente.md`.
- **S7 (caso 44c):** deja de ser supuesto: 16492211 («timely supplemental insulin»), 38907161 y 41438310 en `fuentes` del caso 44.
- **S-a:** 43081385 (tipo 1, sin limitarse a niños) en la ficha de la sesión, el aviso de la sesión y el punto de 1,5 mmol/L de los valores.
- **S-c:** pasa a «límite dicho con fuente»: 1133176 (el músculo que trabaja capta como el del sano) y 36537529 (con poca insulina el hígado suelta más glucosa) en las frases de la 471. El sitio del efecto en el modelo (el músculo) sigue siendo decisión de modelo.
- **Consejos de «En la consulta»:** de lado (37628318, ficha del glucagón y avisos de hipoglucemia y de la sesión); que coma algo tras la hipoglucemia (42776707, ficha de la sulfonilurea y aviso de hipoglucemia); los síntomas de la cetoacidosis del párrafo W9 (38907161, y 43084303 para «hay que medir las cetonas»).
- **S2:** dos frases más en la 464 (27878313 en PMC, 25598831): respaldan la forma del freno (lo que saca el iSGLT2 es proporcional a lo filtrado).

### Supuestos aprobados por Edu que siguen sin frase

- **«Que no se quede solo»** tras una hipoglucemia (ficha de la sulfonilurea y avisos): consejo propio; no hay artículo de adultos cotejable.
- **«No hay sesión y que lo vea un médico hoy»** (párrafo W9 de la ficha de la sesión): consejo propio; los síntomas ya tienen fuente. Lo diría 43084303 en el cuerpo, que no está en PMC.
- **La parte de adultos de S-a:** no hay una guía de adultos cotejable (28126459, Riddell 2017, sin PMC); 43081385 es una revisión narrativa.
- **La intensidad de S2** (la 464 en 5, que apaga el iSGLT2 hacia −0,2 ≈ 65 mg/dL): de calibración. Con un filtrado normal, 80 g al día corresponden a ≈ 44 mg/dL: el simulador lo apaga antes que la fuente, del lado prudente.

## G9c · Revisión de Fable 5.2 de la G9b, aplicada (4 dic 2026)

Revisión `docs/glucemia/revision-g9b-fable.md` (V1–V13), aprobada por Edu el 4 dic 2026 con la opción principal en todas y aplicada. **Ningún peso, ninguna relación, ninguna regla de aviso y ninguna instantánea cambian** (las siete pasan sin regenerar). Cotejo: 550 de 550 frases encontradas literalmente en PubMed. Ningún artículo nuevo en la bibliografía.

### Textos de la interfaz que cambian

| Decisión | Dónde | Antes | Después |
| --- | --- | --- | --- |
| V1 | Reto 9, «Qué lo delata» | «…en la tipo 1 esa defensa se pierde pronto, a menudo en los primeros años.» | «…en la tipo 1 esa defensa empieza a fallar pronto, ya en los primeros años, y se acaba perdiendo.» |
| V6 | Ficha de la glucosa oral, «La regla de los 15» | «…medir a los 15 minutos y repetir si sigue baja; después, algo de comer.» | «…medir a los 15 minutos y repetir si sigue baja; después, que coma: su comida si le toca o, si falta más de una hora, un tentempié con hidratos de absorción lenta.» |
| V6 | Ficha de la sulfonilurea, «En la consulta» | «…tras la glucosa, que coma algo y que no se quede solo…» | «…tras la glucosa, que coma (su comida o un tentempié con hidratos) y que no se quede solo…» |
| V8 | Ficha de la sesión, «En la consulta» (W9) | «…no hay sesión y que lo vea un médico hoy.» | «…no hay sesión y que lo vea un médico hoy; si vomita o respira deprisa, puede ser una cetoacidosis: es una urgencia.» |

V2 («también puede fallar»), los avisos, la nota del caso 21 y el límite de la ficha de la glucosa oral («después, algo de comer») no cambian.

### Frases y fuentes

- **V1:** dos frases nuevas de 23992543 (PMC) en las `fuentes` del reto 9: «relatively early in the course of T1DM» y «…are lost». El comentario del código dice ahora «en adultos empieza a bajar a los dos años».
- **V5:** la frase de 43081385 se cita entera desde «Exercise should be deferred and ketones assessed in the setting of marked hyperglycemia or suspected insulin deficiency; …» en la ficha de la sesión, el aviso de la sesión y los valores; el `para` del punto de 1,5 mmol/L añade «con hiperglucemia o sospecha de falta de insulina».
- **V6:** la segunda frase de 42776707 («If the next meal is more than an hour away…») en las fichas de la sulfonilurea y la glucosa oral; la primera, también en la de la glucosa oral; la de 31161377 («one serve of slow-acting carbohydrate») en la de la glucosa oral. Límite: 42776707 es de adultos mayores y 31161377 de la tipo 2 que va a hacer ejercicio; para el resto, extrapolación razonable.
- **V7:** la frase de la respiración de Kussmaul (38907161) en las `fuentes` del aviso de la sesión.
- **V8:** la frase de 16492211 («a life-threatening acute complication») en la ficha de la sesión. La conducta («es una urgencia») sigue siendo un supuesto: la misma que el aviso que Edu ya aprobó.
- **V9:** la frase de 1133176 sobre la cetosis en reposo («exercise elicited a rise in arterial glucose and FFA») en las frases de la 471.

### Anotaciones (sin cambio de texto)

- **V3 (caso 44c):** «rápida» no está en la frase de 16492211 (dice «supplemental insulin»); 41438310 es apoyo general («ajustar»), no la fuente de «no se baja».
- **V4 (de lado):** la frase de 37628318 habla del inconsciente; los avisos lo extienden al confuso o al que no traga. El propio artículo dice que no es recomendación de guía.
- **V5 y V12:** «esté como esté la glucosa» se apoya solo en la guía pediátrica (36537529); en adultos y fuera de la tipo 1 es un supuesto prudente.
- **V9 (S-c):** 1133176 respalda «no es el músculo»; «sobre todo el hígado» se apoya en 36537529.
- **V10, V11:** sin cambios.
- **V13:** no poner nunca 65 mg/dL en un texto como si fuera un dato del fármaco.
- **Tests:** la lista de PMID de las `fuentes` del reto 9 de `tests/retos-glucemia.test.ts` (T5) suma las dos frases de 23992543.
