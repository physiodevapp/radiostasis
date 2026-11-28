# Glucemia, diabetes y ejercicio — Cambios de contenido para Edu

Lista viva para el resumen final a Edu: lo que cambia lo que el simulador enseña, los supuestos sin artículo y los límites. Cada fase añade su apartado; no se repite lo que ya dice la propuesta, se resume y se remite a ella.

## G1 y G1b · Modelo (28 nov 2026, rama `glucemia`)

Revisión de Fable 5.2 (`docs/glucemia/revision-g1-fable.md`, C1–C48) aprobada por Edu con las opciones principales y aplicada en la v0.2 de `docs/glucemia/propuesta-modelo.md`.

### Decisiones de Fable que cambian lo esperable

- **Siete ruedas en vez de seis.** «Ingesta» se parte en **«Comida rica en hidratos»** (solo actúa en «Minutos»; desde la G6, en «Horas» con relaciones propias) y **«Ayuno»** (desde «Días»). La interfaz las marcará «solo en Minutos» y «desde Días» (C1, C2).
- **El ayuno baja la insulina** (relación nueva 495): la cetosis del ayuno se ve con la insulina «↓» y el glucagón tendiendo a subir, no con la insulina «=». El glucógeno queda casi vacío ya en «Días» y la gluconeogénesis toma el relevo (C7, C8, C9).
- **La tipo 1 sin insulina:** el glucagón sale alto en todas las escalas y no responde cuando la glucosa baja (la 402 modula también la 411 y la 405); la insulina y el péptido C, casi en el fondo; la hiperglucemia no se apaga con los días (producción hepática 0,4 · glucogenólisis + 0,6 · gluconeogénesis y test de monotonía); cetonas, lipólisis y bicarbonato claramente separados de los del ayuno; poliuria visible (C5, C6, C14, C26).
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

- **C13 · La 419 modula también la 415** (con el depósito vacío, la falta de insulina tampoco saca glucosa del glucógeno). **Se aplica la alternativa:** la 419 modula solo la 416 y la 417, y el caso 4 en estado estable mantiene el **tope declarado del glucógeno**.
- **C40 · Insulina → Glucagón (−, débil)**, candidata de la G6 sin fuente buscada. **Se aplica la alternativa:** nada en la G1; en la G6, solo con frase cotejada y visto bueno de Edu; si no, la tipo 1 tratada se compara consigo misma con y sin respuesta del glucagón.

### Límites del simulador que conviene saber

- La glucemia no tiene inercia: en «Minutos», con el déficit en +1, sale más alta que en «Días» (una bomba que falla). El paso de «Minutos» a «Días» de la tipo 1 no quedó resuelto en la prueba de Fable: si la G3 no lo consigue, vuelve a Fable.
- La comida no actúa en «Horas» ni en la sesión de ejercicio hasta la G6 y la G7. En la sesión, las cetonas, el cortisol y el glucógeno quedan congelados (el aviso de «no empezar» usará las cetonas de reposo).
- La hiperglucemia y la cetosis «si se empieza el ejercicio con poca insulina» no salen solas de la base: la G7 tiene que construirlas con fuente (C41).
- Sin agua ni sodio corporal: no hay deshidratación ni estado hiperosmolar; la creatinina de la cetoacidosis sale «=».
- La enfermedad renal no mueve el potasio y solo actúa en estado estable. El cortisol no hace al hígado resistente a la insulina.
- Que el sano con estrés no haga cetosis va por regla; la frase que lo diga está por buscar en la G2.
- La tabla de casos de la v0.2 no se ha pasado todavía por el prototipo: lo hace la G2.

## G2 y G3 · Modelo como datos y calibración (28 nov 2026, rama `glucemia`)

El modelo v0.2 como datos (`src/fisiologia/glucosa.ts`, `src/temas/glucemia/`), los casos y las reglas como tests y la calibración (`docs/glucemia/calibracion.md`). Pendiente de la revisión de Fable 5.2.

### Lo que cambia lo esperable

- **La tipo 1 sin insulina es «sin insulina» de verdad:** insulina y péptido C en −0,88 y −0,90 (antes −0,64), con la cetoacidosis claramente separada del ayuno (lipólisis +0,62 frente a +0,19; cetonas +0,60 frente a +0,19; bicarbonato −0,53 frente a 0). Para lograrlo, **la rueda del déficit quita secreción basal solo pasado un quinto de la célula β** (umbral 0,2 de la 401): por debajo, en la tipo 2 (déficit 0,3), lo que se pierde es sobre todo la respuesta a la glucosa y a las incretinas. Decisión de calibración, a revisar con Fable.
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
