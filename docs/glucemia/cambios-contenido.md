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

