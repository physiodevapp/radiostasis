# Revisión de los textos del tema: Glucemia y diabetes

Documento generado con `npm run revision-fichas -- glucemia` a partir de `src/temas/glucemia/fichas.ts`, `src/temas/glucemia/vista.ts` («Qué mirar», textos de la vista y de la interfaz), `src/temas/glucemia/casos.ts` (notas) y `src/app/animaciones.ts` (pasos). No lo edites a mano: corrige los datos y vuelve a generarlo.

## Para la sesión de revisión (Fable 5.2)

**Estado:** textos provisionales, redactados por Opus 5.5 el 28 nov 2026 (fase G5) a partir de `docs/glucemia/propuesta-modelo.md` (notas de los casos y errores frecuentes G-E1–G-E16), de los textos provisionales del diseño (`docs/glucemia/vista-g4.md`) y de la revisión de la calibración (`docs/glucemia/revision-g3-fable.md`: G1, G3, G4, G9, G23 y G25). Sin revisar. La lista de lo nuevo de la G5 está en `docs/glucemia/vista-g4.md`, «Textos de la G5».

Qué revisar:

1. **Exactitud fisiológica** de «Qué es», «Qué hace», «En este caso», los avisos y «Qué mirar», con las flechas del modelo calibrado (`npm run calibrar -- glucemia`). «Qué mirar» describe además lo que se ve en el dibujo (gránulos, grifos, llaves, puertas, rebosadero): que cuadre con la tabla «valor del modelo → propiedad visual» de `vista-g4.md`.
2. **Errores frecuentes G-E**: que salgan donde se ven (avisos «Un error frecuente…»). G-E7 (ejercicio) y G-E10 (hipoglucemia del diabético) esperan a la G6 y la G7.
3. **Textos que pidió la revisión de la calibración**: G1 (aviso del déficit), G3 (aviso propio «Glucógeno vacío», abajo), G4 (la diuresis remite al caso 4) y G9 (glucogenólisis).
4. **Ficha del mapa glucosa–cetonas** (al final de las fichas): que se entienda que los cortes son los de la flecha y que la acidosis la dice el bicarbonato.
5. **Tono y extensión**: español de España, frases cortas; sin cifras en mg/dL ni mmol/L (las trae la G8).

Devuelve las correcciones como una tabla (nodo o caso, apartado, texto actual, propuesta, motivo) para que Edu las valide antes de aplicarlas.

**G5c:** revisados por Fable 5.2 (`docs/glucemia/revision-g5-fable.md`) y aplicados.

### Fase G7c: ejercicio (revisados)

**Estado:** redactados por Opus 5.5 el 3 dic 2026 y revisados por Fable 5.2 en la G7d (`docs/glucemia/revision-g7b-fable.md`: K1–K14, W1–W34, D1–D6); aprobada por Edu el 3 dic 2026 con las opciones principales y aplicada en la G7e. Lo revisado: las fichas de la sesión aeróbica y del entrenamiento aeróbico (con «En la consulta de fisioterapia», en párrafos, con las cifras de X24 y sus fuentes), los «En este caso» de los casos 45–60 en las causas, el «Qué mirar» de los casos 45–60, las notas de la sesión bajo el dibujo, los avisos de «no empezar» (X12, X13), la nota de precaución (X14), la de la hipoglucemia tardía (X16) y los textos de la hipoglucemia en la sesión (X15). Los rótulos del músculo («se contrae», «repone glucógeno») son nuevos.

### Fase G6c: tratamientos (SIN REVISAR)

**Estado:** redactados por Opus 5.5 el 28 nov 2026, pendientes de Fable 5.2: las 9 fichas de los tratamientos (sección «Tratamientos», con «En la consulta de fisioterapia», los textos del apartado 8 de `docs/glucemia/revision-g6-fable.md` sin PMID y con lo que no tiene artículo, el supuesto S5, como consejo prudente), los «En este caso» de los casos 16–44 en las causas y los tratamientos, el «Qué mirar» de los casos 16–44, los textos de «Horas» (notas, interruptor de la partida, «en la partida», «empieza ahora», nota bajo el dibujo y la jeringa de la leyenda) y los avisos de hipoglucemia y de cetonas (abajo). Cambian además la ficha de la comida («en Minutos y en Horas»), la del estrés agudo y la del mapa (la euglucémica).

Qué revisar, además de los puntos 1, 4 y 5:

1. **Las reglas de la revisión de la G6:** el segundo grado de hipoglucemia nunca es «grave» (J15); el glucagón «gasta parte del depósito», nunca «lo vacía», y su techo es un límite (J12); el alcohol, siempre con «quizá» (29393039); las cetonas bajan a la vez que la glucosa en el simulador y en el paciente tardan más (J22, casos 24 y 25); en la tipo 1 el iSGLT2 tapa la glucosa y no sube las cetonas (caso 37).
2. **Los errores frecuentes G-E17–G-E26** en los avisos de las fichas de los tratamientos (J25), con «en la serie clásica» para la sulfonilurea.
3. **El supuesto S1 no aceptado:** la ficha del agonista de GLP-1 dice que en la tipo 1 frena algo el glucagón y no quita la cetoacidosis (20207828).
4. **Los casos 44b y 44c** cambian respecto a la revisión por J1 (la basal va en la partida): «lleva unos días con la mitad» (partida aguda) y «un suplemento de insulina rápida».

## Causas

### C1 · Déficit de insulina (fallo de la célula β)

**Qué es.** La célula β del páncreas fabrica poca insulina o ninguna. En +1 es la diabetes tipo 1 sin tratar: ya no quedan células β. Entre 0,3 y 0,5, la diabetes tipo 2 con una célula β que no alcanza, o la tipo 1 que aún conserva algo.

**Qué hace.** Baja la secreción de insulina. Sin insulina, el músculo no capta glucosa, el hígado la suelta sin freno y la grasa se rompe: llegan ácidos grasos al hígado y salen cetonas. Sin célula β al lado, la célula α no lee la glucosa y el glucagón no se frena.

**En este caso**

- Caso 4 (Diabetes tipo 1 sin insulina: hacia la cetoacidosis): Sin célula β no sale insulina. La glucosa sube mucho, la grasa se rompe sin freno y las cetonas acidifican la sangre: hacia la cetoacidosis.
- Caso 5 (Insulina residual): Queda la mitad de la célula β. La glucosa sube, pero la grasa sigue casi frenada (ácidos grasos «↑» por poco): casi no hay cetonas.
- Caso 7 (Diabetes tipo 2): La célula β ya no alcanza para la resistencia: la insulina está normal o algo alta, pero es poca para lo que hace falta.
- Caso 8 (Diabetes tipo 2 tras una comida): La célula β responde a la comida (la insulina sale «↑↑», como en el sano), pero para esa glucosa es poca: la glucosa sube mucho más que en el sano.
- Caso 10 (Estrés agudo en la tipo 2 (una infección)): La diabetes tipo 2 de base (resistencia y célula β que no alcanza) sobre la que caen las hormonas de estrés.
- Caso 11 (Diabetes tipo 1 con una infección): Queda poca célula β: con la infección, la insulina no puede subir y se suma el estrés. Cetoacidosis.
- Caso 14 (Diabetes tipo 2 con enfermedad renal): La diabetes tipo 2 de base, con el riñón enfermo encima.
- Caso 16 (La tipo 1 con insulina basal): Sin célula β: toda la insulina es la inyectada. El péptido C sigue en el fondo.
- Caso 17 (Comer sin el bolo): Sin célula β la comida no saca insulina propia: la glucosa se queda en la sangre.
- Caso 18 (Comer con el bolo): Sin célula β, la insulina de la comida tiene que ser el bolo.
- Caso 19 (El bolo sin comer: hipoglucemia): Sin célula β no hay insulina propia que baje ni glucagón que suba: falla la defensa contra la hipoglucemia.
- Caso 21 (Glucosa por boca): La tipo 1 del caso 19: sin defensa propia, lo que la saca es la glucosa por boca.
- Caso 22 (Glucagón de rescate): La tipo 1 del caso 19: el glucagón de rescate pone lo que su célula α ya no suelta.
- Caso 23 (Glucagón con el depósito vacío): La tipo 1 con días comiendo poco: el depósito está vacío.
- Caso 24 (Cetoacidosis: la insulina): La cetoacidosis de unos días sin insulina (la partida). Solo la insulina la cierra.
- Caso 25 (… y la glucosa por vena): La cetoacidosis del caso 24.
- Caso 26 (Glucosa sin insulina en la cetoacidosis): La cetoacidosis del caso 24, que sigue sin insulina.
- Caso 27 (Tipo 2 con metformina): La diabetes tipo 2 de base: la célula β que no alcanza.
- Caso 28 (Metformina, riñón y un segundo golpe): La diabetes tipo 2 de base, como en el caso 27.
- Caso 29 (Tipo 2 con sulfonilurea): Queda célula β: la sulfonilurea tiene a quién estimular.
- Caso 30 (Tipo 2 con insulina basal): La célula β que queda sigue igual: la insulina de más es inyectada.
- Caso 31 (La hipoglucemia de la sulfonilurea): Queda célula β: la sulfonilurea la estimula aunque la glucosa baje.
- Caso 32 (Sulfonilurea sin célula β): Sin célula β la sulfonilurea no tiene a quién estimular: como en el caso 4.
- Caso 33 (GLP-1 y la comida): Queda célula β: el agonista de GLP-1 potencia la insulina que pide la comida.
- Caso 34 (Tipo 2 con GLP-1): La diabetes tipo 2 de base.
- Caso 35 (Tipo 2 con iSGLT2): La diabetes tipo 2 de base.
- Caso 36 (iSGLT2 con enfermedad renal): La diabetes tipo 2 de base, con el riñón enfermo.
- Caso 37 (Cetoacidosis euglucémica en la tipo 1): Sin célula β y con poca insulina inyectada: falta insulina y hay cetoacidosis, con el iSGLT2 y sin él.
- Caso 38 (iSGLT2 y unos días sin comer): En 38a, la tipo 2 de siempre; en 38b, con menos reserva (0,5): sin comer, la insulina cae más y aparece la cetoacidosis.
- Caso 43 (Insulina y enfermedad renal): Sin célula β: toda la insulina es la inyectada, y el riñón enfermo la elimina menos.
- Caso 44 (Días de enfermedad con la insulina): La tipo 1 con su insulina: la infección pide más insulina de la que se pone.
- Caso 47 (La tipo 2 en una sesión moderada): La diabetes tipo 2 de base: la célula β que no alcanza.
- Caso 48 (La tipo 1 con su basal: hipoglucemia del ejercicio): Sin célula β: toda la insulina es la basal inyectada, y no baja cuando el músculo empieza a captar.
- Caso 49 (La corrección antes de entrenar): Sin célula β: la corrección es la única insulina de más, y sigue actuando en la sesión.
- Caso 50 (Entrenar después de comer: el bolo de siempre o la mitad): Sin célula β: la insulina de la comida es el bolo, y con la sesión sobra.
- Caso 51 (15 g de hidratos antes de empezar): La tipo 1 del caso 48.
- Caso 52 (Con poca insulina y cetosis, el ejercicio sube la glucosa): Sin célula β y con poca insulina inyectada: cetonas en reposo.
- Caso 53 (La sulfonilurea en la sesión): Queda célula β: la sulfonilurea tiene a quién estimular.
- Caso 54 (La metformina no da hipoglucemia en la sesión): La diabetes tipo 2 de base.
- Caso 55 (Andar después de comer): La diabetes tipo 2 de base.
- Caso 56 (La tipo 1 con su basal en ayunas: cetonas sin glucosa alta): La tipo 1 del caso 48, tras un ayuno largo.
- Caso 57 (El entrenamiento en la tipo 2): La diabetes tipo 2 de base.
- Caso 58 (El entrenamiento en la tipo 1 con la misma insulina): La tipo 1 del caso 48, entrenada.
- Caso 59 (Días de enfermedad: no es día de ejercicio): La tipo 1 del caso 48, con una infección.

> ⚠ Por debajo de 0,2 solo se nota después de comer: gira también la comida. La célula β tiene reserva: una pérdida pequeña no baja la insulina en ayunas, solo la respuesta a la comida. El corte en 0,2 es del simulador.

### C2 · Resistencia a la insulina

**Qué es.** El músculo, el hígado y la grasa responden menos a la insulina. Se asocia a la obesidad visceral, al sedentarismo y a la genética.

**Qué hace.** Resta efecto a la insulina en el músculo, el hígado y la grasa. Al principio el páncreas compensa fabricando más insulina: basta para el hígado y la grasa (ácidos grasos «=»), pero no del todo para el músculo, que capta menos. La glucosa sube poco. En la vista es el rayado sobre las llaves: hay llaves y las puertas no se abren.

**En este caso**

- Caso 6 (Resistencia a la insulina compensada (prediabetes)): El páncreas compensa: la insulina y el péptido C suben y la glucosa sube poco («↑»). Es la prediabetes.
- Caso 7 (Diabetes tipo 2): Con la célula β que no alcanza, la resistencia ya no se compensa: la insulina ya no está alta («=») y la glucosa en ayunas sube algo más que en el caso 6. La flecha de la glucosa es la misma: lo que cambia es la insulina.
- Caso 8 (Diabetes tipo 2 tras una comida): La misma comida sube mucho más la glucosa: el músculo apenas responde a la insulina que llega.
- Caso 10 (Estrés agudo en la tipo 2 (una infección)): La resistencia de base se suma a la que añade el estrés.
- Caso 13 (Corticoides con resistencia (diabetes esteroidea)): Con resistencia, el páncreas fabrica aún más insulina y no alcanza: diabetes esteroidea.
- Caso 14 (Diabetes tipo 2 con enfermedad renal): La resistencia de la diabetes tipo 2, como en el caso 7.
- Caso 27 (Tipo 2 con metformina): La diabetes tipo 2 de base: el músculo responde menos a la insulina. La metformina no lo cambia.
- Caso 28 (Metformina, riñón y un segundo golpe): La diabetes tipo 2 de base.
- Caso 29 (Tipo 2 con sulfonilurea): Con resistencia hace falta más insulina: la sulfonilurea la sube.
- Caso 30 (Tipo 2 con insulina basal): Con resistencia, la insulina inyectada tiene que ser más que la que falta.
- Caso 31 (La hipoglucemia de la sulfonilurea): Algo de resistencia: la diabetes tipo 2 de una persona mayor.
- Caso 33 (GLP-1 y la comida): Con resistencia la comida sube mucho la glucosa; con el GLP-1, menos.
- Caso 34 (Tipo 2 con GLP-1): La diabetes tipo 2 de base.
- Caso 35 (Tipo 2 con iSGLT2): La diabetes tipo 2 de base: el iSGLT2 baja la glucosa sin tocar la resistencia.
- Caso 36 (iSGLT2 con enfermedad renal): La diabetes tipo 2 de base.
- Caso 38 (iSGLT2 y unos días sin comer): La diabetes tipo 2 de base.
- Caso 47 (La tipo 2 en una sesión moderada): La resistencia frena la captación por la insulina, no la de la contracción: la sesión baja la glucosa.
- Caso 53 (La sulfonilurea en la sesión): La tipo 2 de base; en 53b, más leve (0,6).
- Caso 54 (La metformina no da hipoglucemia en la sesión): La tipo 2 de base; en 54b, más leve (0,6).
- Caso 55 (Andar después de comer): La resistencia de la tipo 2: la comida sube mucho la glucosa; el paseo la baja.
- Caso 57 (El entrenamiento en la tipo 2): El entrenamiento compensa parte de la resistencia: el músculo capta más en reposo.

> ⚠ Un error frecuente es pensar que la diabetes tipo 2 es falta de insulina. Son dos defectos: resistencia y una secreción que no alcanza. La insulina suele estar normal o alta, y el péptido C separa los tipos. Compara los casos 6 y 7 con el 4.

### C3 · Comida rica en hidratos

**Qué es.** Una comida con mucho almidón o azúcar. Actúa en «Minutos», la primera hora tras comer, y en «Horas», las horas que siguen: ahí es lo que empieza ahora, sobre el paciente de siempre.

**Qué hace.** Entra glucosa por el intestino y salen incretinas, que avisan al páncreas. Sube la insulina: el hígado casi deja de soltar glucosa, el músculo capta más y la grasa suelta menos ácidos grasos. En el sano la glucosa sube un poco. El glucógeno se llena después: en «Minutos» el depósito lleva el reloj.

**En este caso**

- Caso 2 (Tras una comida rica en hidratos): Sale mucha insulina («↑↑» en el páncreas; a los tejidos llega «↑») y el glucagón baja: el hígado casi cierra los dos grifos y el músculo abre una puerta más. La glucosa sube un poco, sin llegar al umbral del riñón.
- Caso 8 (Diabetes tipo 2 tras una comida): En la diabetes tipo 2, la misma comida sube mucho la glucosa: pasa el umbral del riñón y aparece glucosa en la orina.
- Caso 17 (Comer sin el bolo): En «Horas», las horas que siguen a la comida: sin el bolo, la glucosa pasa la raya del riñón.
- Caso 18 (Comer con el bolo): La misma comida del caso 17, cubierta con el bolo.
- Caso 33 (GLP-1 y la comida): En la tipo 2 la comida sube mucho la glucosa; con el GLP-1, menos.
- Caso 50 (Entrenar después de comer: el bolo de siempre o la mitad): Una comida ligera (media rueda) puesta encima: «Antes» es la glucosa de justo antes de empezar, con la comida y el bolo.
- Caso 55 (Andar después de comer): Una comida grande encima de la sesión: el paseo baja el pico.

> ⚠ En «Días» y en estado estable la comida no hace nada: en el dibujo, los bocados quedan en punteado. En «Horas» se ve lo que deja la comida al final de esas horas: con insulina inyectada, si el bolo la cubre o no (casos 17 y 18).

### C4 · Ayuno

**Qué es.** Días sin comer. Actúa desde «Días» (+1: dos o tres días); en estado estable, semanas.

**Qué hace.** Baja la insulina; el glucagón apenas cambia («=»). El hígado vacía el glucógeno en dos o tres días y sostiene la glucosa con la gluconeogénesis. La grasa se rompe y el hígado hace cuerpos cetónicos, que el cerebro aprovecha. La glucosa casi no baja.

**En este caso**

- Caso 3 (Ayuno (cetosis fisiológica)): El depósito de glucógeno se vacía, la glucosa sale de la gluconeogénesis y aparecen cetonas sin que baje el bicarbonato: es una cetosis fisiológica, sin acidosis.
- Caso 23 (Glucagón con el depósito vacío): Días comiendo poco: el glucógeno está vacío y el glucagón no tiene de dónde sacar glucosa.
- Caso 31 (La hipoglucemia de la sulfonilurea): Aquí, semanas comiendo poco (estado estable): el depósito está vacío.
- Caso 38 (iSGLT2 y unos días sin comer): Unos días sin comer: baja la insulina y la grasa se rompe. Con el iSGLT2, más.
- Caso 56 (La tipo 1 con su basal en ayunas: cetonas sin glucosa alta): Días de ayuno: cetonas altas con la glucosa normal, y el glucógeno vacío.
- Caso 60 (El sano en ayunas): Días de ayuno en el sano: cetonas del ayuno, sin diabetes.

> ⚠ Un error frecuente es pensar que en ayunas la glucosa baja mucho. En el sano casi no baja: la insulina cae y el hígado fabrica glucosa. Quien lleva insulina inyectada no tiene esa defensa.

### C5 · Estrés agudo

**Qué es.** Una enfermedad aguda: infección, cirugía, traumatismo o infarto. En +1, una enfermedad grave, no un susto. En «Horas» es la que empieza ahora, sobre el paciente de siempre (casos 28 y 44).

**Qué hace.** Sube la adrenalina (en minutos) y el cortisol (en horas). Sacan glucosa del hígado, frenan la insulina y rompen grasa, y el músculo responde menos a la insulina. La glucosa sube y el lactato también.

**En este caso**

- Caso 9 (Estrés agudo en una persona sana): En el sano, la glucosa sube sin pasar el umbral del riñón y las cetonas casi no suben: la insulina que queda frena la cetogénesis. Se corrige sola.
- Caso 10 (Estrés agudo en la tipo 2 (una infección)): En la diabetes tipo 2 la glucosa sube mucho más que en el sano, con más orina y, en «Días», algo de cetosis sin acidosis.
- Caso 11 (Diabetes tipo 1 con una infección): En la diabetes tipo 1, las hormonas de estrés se suman a la falta de insulina. La infección es el desencadenante más frecuente de la cetoacidosis.
- Caso 28 (Metformina, riñón y un segundo golpe): En 28b, una infección grave que empieza ahora («Horas»): es el segundo golpe de la acidosis láctica.
- Caso 44 (Días de enfermedad con la insulina): Una infección con fiebre (0,7) que empieza ahora («Horas»): la adrenalina y el cortisol suben la glucosa y abren la grasa.
- Caso 59 (Días de enfermedad: no es día de ejercicio): Una infección con fiebre (0,7), en estado estable: la misma insulina no basta y salen cetonas.

> ⚠ Un error frecuente es pensar que la hiperglucemia de estrés es solo la adrenalina. También cuentan el cortisol y una resistencia a la insulina que desaparece al curar la enfermedad.

### C6 · Corticoides

**Qué es.** Tratamiento con glucocorticoides (o síndrome de Cushing). Su efecto sobre la glucosa tarda horas: no se ve en «Minutos».

**Qué hace.** El músculo responde menos a la insulina y el hígado tiende a fabricar más glucosa. En el sano, el páncreas lo compensa con más insulina, que frena el hígado; si ya había resistencia, no alcanza.

**En este caso**

- Caso 12 (Corticoides en una persona sana): El páncreas compensa con más insulina: el hígado sigue frenado (gluconeogénesis «=»), la glucosa sube poco y el glucógeno se llena.
- Caso 13 (Corticoides con resistencia (diabetes esteroidea)): Con resistencia de base, el páncreas fabrica aún más insulina que en el caso 12 y no alcanza: la glucosa sube mucho y aparece la diabetes esteroidea.

> ⚠ Un error frecuente es pensar que los corticoides solo suben la glucosa del diabético. También pasa en personas sin diabetes previa, y a menudo no se busca.

### C7 · Enfermedad renal

**Qué es.** Enfermedad renal crónica: el riñón filtra menos. Solo actúa en estado estable.

**Qué hace.** El riñón elimina menos insulina y péptido C: suben sin que el páncreas fabrique más. Sola, sube sobre todo el péptido C; la insulina, poco («=»). Con menos filtración pasa menos glucosa a la orina y la creatinina sube.

**En este caso**

- Caso 14 (Diabetes tipo 2 con enfermedad renal): En la diabetes tipo 2, la insulina y el péptido C suben más que en el caso 7 sin que el páncreas fabrique más. La creatinina avisa.
- Caso 15 (Control: enfermedad renal sola): Sola apenas mueve la glucosa, pero sube el péptido C: el riñón lo elimina menos.
- Caso 28 (Metformina, riñón y un segundo golpe): Con el riñón enfermo la metformina se acumula: el lactato sube.
- Caso 31 (La hipoglucemia de la sulfonilurea): El riñón enfermo prepara la hipoglucemia de la sulfonilurea.
- Caso 36 (iSGLT2 con enfermedad renal): Se filtra menos glucosa: el iSGLT2 saca menos.
- Caso 43 (Insulina y enfermedad renal): El riñón enfermo elimina menos insulina: con la misma dosis, hay más.

> ⚠ Un error frecuente es leer la insulina o el péptido C altos como «el páncreas fabrica más». Antes, mira la creatinina: el riñón enfermo los elimina menos. Y la HbA1c puede engañar hacia arriba o hacia abajo.

## Mecanismos

### M1 · Secreción de insulina (célula β)

**Qué es.** La insulina que fabrica y suelta la célula β del páncreas. Es lo que mide el péptido C. En la vista, los hexágonos que salen del islote.

**Qué hace.** Sube con la glucosa y con las incretinas de la comida; la frenan la adrenalina y la falta de célula β. Cerca de la mitad se queda en el hígado al primer paso; el resto pasa a la sangre: es el mecanismo «Insulina».

**En este caso**

- Caso 2 (Tras una comida rica en hidratos): Sube mucho con la comida: la glucosa y las incretinas la estimulan.
- Caso 4 (Diabetes tipo 1 sin insulina: hacia la cetoacidosis): Sin célula β, casi nada: no salen hexágonos del islote.
- Caso 6 (Resistencia a la insulina compensada (prediabetes)): Sube para compensar la resistencia.

### M2 · Insulina (en la sangre y en los tejidos)

**Qué es.** La insulina de la sangre, la que llega a los tejidos después de que el hígado se quede con cerca de la mitad al primer paso. En la vista, las llaves (hexágonos) del hígado, la grasa y el músculo.

**Qué hace.** Abre las puertas de la glucosa en el músculo, frena los dos grifos del hígado y llena el glucógeno, frena la grasa y mete potasio en las células. Muy poca insulina basta para frenar la grasa; para mover la glucosa hace falta más.

**En este caso**

- Caso 3 (Ayuno (cetosis fisiológica)): Baja en el ayuno («↓»). En el dibujo siguen dos llaves: la bajada la dice la flecha del rótulo de la grasa.
- Caso 4 (Diabetes tipo 1 sin insulina: hacia la cetoacidosis): Casi nada: no hay llaves en el hígado, la grasa ni el músculo.
- Caso 14 (Diabetes tipo 2 con enfermedad renal): Sube sin que suba la secreción: el riñón enfermo la elimina menos.

### M3 · Glucagón

**Qué es.** Hormona de la célula α del páncreas. En la vista, los triángulos que salen del islote y llegan al hígado.

**Qué hace.** Abre el grifo del glucógeno y la gluconeogénesis, y abre la cetogénesis cuando falta insulina. Lo frena sobre todo la insulina de la célula β vecina: cuando la glucosa baja, lo que más avisa a la célula α es que cae la insulina del islote.

**En este caso**

- Caso 2 (Tras una comida rica en hidratos): Baja con la comida: la insulina del islote lo frena.
- Caso 4 (Diabetes tipo 1 sin insulina: hacia la cetoacidosis): Sube, sin freno: sin célula β al lado, la célula α no lee la glucosa alta.

> ⚠ Un error frecuente es pensar que en la diabetes tipo 1 el glucagón está bajo. No se frena con la glucosa alta y no responde cuando la glucosa baja: sin célula β al lado, la célula α no lee la glucosa.

### M4 · Adrenalina (simpático)

**Qué es.** La adrenalina y el simpático. Se activan con el estrés y con la glucosa baja. Aquí solo actúan sobre el combustible. En la vista, los rayos de la médula suprarrenal.

**Qué hace.** Saca glucosa del hígado, frena la secreción de insulina, rompe grasa y sube el lactato. Es la defensa rápida contra la hipoglucemia.

**En este caso**

- Caso 9 (Estrés agudo en una persona sana): Sube mucho con el estrés: la glucosa y el lactato suben en minutos.

### M5 · Cortisol (actividad glucocorticoide)

**Qué es.** El cortisol propio y los corticoides que se toman. En la vista, los puntos de la corteza suprarrenal; en «Minutos», con el reloj: tarda horas.

**Qué hace.** Hace que el músculo y el hígado respondan menos a la insulina y que el hígado fabrique más glucosa (gluconeogénesis).

**En este caso**

- Caso 9 (Estrés agudo en una persona sana): En «Días» se suma a la adrenalina: la glucosa sube algo más.
- Caso 12 (Corticoides en una persona sana): Muy alto por los corticoides: el páncreas lo compensa con más insulina.

### M6 · Glucógeno hepático

**Qué es.** El almacén de glucosa del hígado. En la vista, los gránulos del depósito; la línea punteada es lo normal.

**Qué hace.** Se llena con la insulina y se vacía cuando el hígado suelta glucosa. Cuanto más glucógeno hay, más sale por el grifo del depósito. A los dos o tres días de ayuno está casi vacío y la glucosa sale ya de la gluconeogénesis. En «Minutos» no le da tiempo a cambiar (reloj).

**En este caso**

- Caso 3 (Ayuno (cetosis fisiológica)): Se vacía: en estado estable, el depósito está vacío. Es parte de la lección, no un fallo de la escala.
- Caso 4 (Diabetes tipo 1 sin insulina: hacia la cetoacidosis): Sin insulina se vacía, pero no del todo: el hígado de la diabetes tipo 1 mal controlada guarda una parte.

> ⚠ Glucógeno vacío: el hígado ya no tiene reserva; la glucosa sale de la gluconeogénesis. No es un fallo de la escala: un depósito no puede estar más que vacío.

### M7 · Glucogenólisis

**Qué es.** El hígado rompe glucógeno y suelta glucosa. En la vista, el grifo que sale del depósito.

**Qué hace.** La abren el glucagón y la adrenalina y la frena la insulina. Depende de lo que hay en el depósito: con el depósito vacío no sale nada. En «Minutos», sin insulina, el hígado vacía el glucógeno de golpe; en días ese grifo se agota y sigue la gluconeogénesis.

**En este caso**

- Caso 2 (Tras una comida rica en hidratos): Se cierra con la comida: la insulina frena el grifo.
- Caso 3 (Ayuno (cetosis fisiológica)): Casi cerrada: el depósito está vacío.
- Caso 4 (Diabetes tipo 1 sin insulina: hacia la cetoacidosis): En «Minutos» se abre mucho; en «Días» ya no, porque el depósito se ha vaciado.

### M8 · Gluconeogénesis

**Qué es.** El hígado fabrica glucosa nueva con el glicerol de la grasa, el lactato y los aminoácidos. En la vista, el engranaje: gira más deprisa cuanta más glucosa fabrica.

**Qué hace.** La abren el glucagón, el cortisol y los ácidos grasos que llegan; la frena la insulina. Tras la noche ya pone más de la mitad de la glucosa del hígado; en el ayuno largo, casi toda.

**En este caso**

- Caso 3 (Ayuno (cetosis fisiológica)): Es la que sostiene la glucosa con el depósito vacío.
- Caso 7 (Diabetes tipo 2): Sube: la glucosa en ayunas de la diabetes tipo 2 sale sobre todo de aquí.

### M9 · Producción hepática de glucosa

**Qué es.** La glucosa que sale del hígado: la suma de los dos grifos. El simulador los pesa 0,3 (glucógeno) y 0,7 (gluconeogénesis). En la vista no tiene forma propia: es lo que sale de los dos grifos hacia la sangre.

**Qué hace.** Es lo que sube la glucosa en ayunas. La insulina la frena y el glucagón, la adrenalina y el cortisol la suben.

**En este caso**

- Caso 2 (Tras una comida rica en hidratos): Se cierra casi del todo con la comida.
- Caso 4 (Diabetes tipo 1 sin insulina: hacia la cetoacidosis): Sube: «↑↑» en «Minutos», con los dos grifos abiertos, y «↑» después, cuando el depósito se agota y queda la fábrica.

> ⚠ Un error frecuente es pensar que la glucosa en ayunas sale del glucógeno. Tras la noche, más de la mitad viene de la gluconeogénesis; en el ayuno largo, casi toda.

### M10 · Captación de glucosa por el músculo (GLUT4)

**Qué es.** La glucosa que entra en el músculo. En la vista, las puertas GLUT4 abiertas de la membrana.

**Qué hace.** La insulina abre las puertas: el músculo es el mayor destino de la glucosa de una comida. Con resistencia hay llaves, pero las puertas no se abren.

**En este caso**

- Caso 2 (Tras una comida rica en hidratos): Sube con la comida: más puertas abiertas.
- Caso 4 (Diabetes tipo 1 sin insulina: hacia la cetoacidosis): Baja: sin llaves se cierra una puerta. Quedan dos: el músculo sigue captando algo de glucosa sin insulina.
- Caso 6 (Resistencia a la insulina compensada (prediabetes)): Baja aunque la insulina esté alta: es la resistencia.

### M11 · Lipólisis (ácidos grasos libres)

**Qué es.** La grasa se rompe y suelta ácidos grasos a la sangre. En la vista, la gota de los adipocitos encoge y los ácidos grasos suben al hígado por el carril izquierdo del tronco.

**Qué hace.** Muy poca insulina basta para frenarla. Sin insulina, o con adrenalina, se dispara: los ácidos grasos llegan al hígado y, si el glucagón lo abre, salen cetonas.

**En este caso**

- Caso 3 (Ayuno (cetosis fisiológica)): Sube en el ayuno: la grasa es el combustible.
- Caso 4 (Diabetes tipo 1 sin insulina: hacia la cetoacidosis): Sin control: sin insulina, la grasa se rompe sin freno.
- Caso 5 (Insulina residual): Sube poco («↑» por poco): la insulina que queda casi basta para frenarla.

> ⚠ Un error frecuente es pensar que sin cetonas no hay crisis. La crisis de la diabetes tipo 2 es la hiperosmolar, con poca o ninguna cetosis: queda algo de insulina, que frena la grasa. Compara los casos 5 y 7 con el 4.

### M12 · Cetogénesis

**Qué es.** El hígado convierte los ácidos grasos en cuerpos cetónicos. En la vista, el matraz del hígado y los rombos que salen.

**Qué hace.** Necesita dos cosas: ácidos grasos que llegan de la grasa y poca insulina. Entonces el glucagón la abre. Las cetonas tardan horas en acumularse en la sangre: en «Minutos» el matraz ya trabaja y la sangre aún no tiene rombos.

**En este caso**

- Caso 3 (Ayuno (cetosis fisiológica)): Abierta en el ayuno: cetosis fisiológica.
- Caso 4 (Diabetes tipo 1 sin insulina: hacia la cetoacidosis): Muy abierta: en «Minutos» el matraz ya saca rombos y la sangre todavía no tiene cetonas.

### M13 · Tasa de filtración glomerular (TFG)

**Qué es.** Lo que filtra el riñón cada minuto. En la vista, los glomérulos del riñón: se apagan cuando filtra menos.

**Qué hace.** Baja con la enfermedad renal. Con menos filtración pasa menos glucosa a la orina y el riñón elimina menos insulina, péptido C y creatinina.

**En este caso**

- Caso 14 (Diabetes tipo 2 con enfermedad renal): Baja mucho: tres de los cuatro glomérulos, apagados.

### M14 · Diuresis

**Qué es.** El volumen de orina. En la vista, las gotas de orina bajo el riñón; llevan un círculo de glucosa cuando la hay.

**Qué hace.** La sube la glucosa que pasa a la orina, que arrastra agua (diuresis osmótica). La poliuria cede cuando la glucosa baja del umbral del riñón.

**En este caso**

- Caso 4 (Diabetes tipo 1 sin insulina: hacia la cetoacidosis): Sube: mucha orina con glucosa. Es la poliuria del debut, con la sed.
- Caso 8 (Diabetes tipo 2 tras una comida): Sube tras la comida: la glucosa pasa el umbral.

> ⚠ Mira el caso 4: la diuresis osmótica explica la poliuria, la sed y la pérdida de agua del debut.

### M15 · Osmolaridad plasmática

**Qué es.** La concentración de solutos del plasma. La sube la glucosa muy alta.

**Qué hace.** La detectan los osmorreceptores: da sed. Saca agua de las células, que diluye el sodio de la sangre.

**En este caso**

- Caso 4 (Diabetes tipo 1 sin insulina: hacia la cetoacidosis): Sube con la glucosa: sed.

### M16 · Sed

**Qué es.** Las ganas de beber.

**Qué hace.** Sube con la osmolaridad del plasma: con la glucosa muy alta y la orina abundante, mucha sed (polidipsia).

**En este caso**

- Caso 4 (Diabetes tipo 1 sin insulina: hacia la cetoacidosis): Sube: mucha orina y mucha sed.

## Salidas

### S1 · Glucemia

**Qué es.** La glucosa en la sangre. En la vista, los círculos del tronco: más círculos, más glucosa; y el nivel del rebosadero del riñón.

**Qué hace.** Sube con la glucosa que suelta el hígado y la de la comida; baja con la que entra en el músculo y la que se pierde por la orina. La insulina y el glucagón la ajustan: en el sano casi no se mueve.

**En este caso**

- Caso 2 (Tras una comida rica en hidratos): Sube un poco tras comer y vuelve: sin llegar al umbral del riñón.
- Caso 4 (Diabetes tipo 1 sin insulina: hacia la cetoacidosis): Muy alta: pasa el umbral del riñón.
- Caso 9 (Estrés agudo en una persona sana): Sube con el estrés: si la HbA1c es normal, no es diabetes.

> ⚠ Un error frecuente es pensar que glucosa alta es diabetes. Con la HbA1c normal puede ser estrés o corticoides de días: compara el caso 9 en «Días» con el 7.

### S2 · Cuerpos cetónicos (β-hidroxibutirato)

**Qué es.** Cuerpos cetónicos (β-hidroxibutirato) en la sangre: combustible que el hígado fabrica con la grasa. En la vista, los rombos violetas del tronco.

**Qué hace.** Se acumulan en horas. No bajan de lo normal: sin cetosis ya son casi cero. Son ácidos: cuando se acumulan mucho, gastan el bicarbonato y la sangre se acidifica. Eso es la cetoacidosis.

**En este caso**

- Caso 3 (Ayuno (cetosis fisiológica)): Suben en el ayuno, sin acidosis: cetosis fisiológica.
- Caso 4 (Diabetes tipo 1 sin insulina: hacia la cetoacidosis): Muy altas y con el bicarbonato bajo: cetoacidosis.
- Caso 5 (Insulina residual): Casi no suben: la poca insulina que queda frena la grasa.

> ⚠ Un error frecuente es pensar que cetosis es cetoacidosis. La cetosis del ayuno es fisiológica; la cetoacidosis son cetonas muy altas con acidosis (el bicarbonato baja). Compara los casos 3 y 4. Y no son solo de la diabetes: el ayuno también las sube.

### S3 · Lactato

**Qué es.** Lo que queda de la glucosa cuando se gasta deprisa o sin oxígeno. Lo sueltan el músculo y otros tejidos, y el hígado lo usa para fabricar glucosa.

**Qué hace.** Aquí lo sube la adrenalina del estrés, sin que falte oxígeno. En la vista solo sale en el rótulo del músculo.

**En este caso**

- Caso 9 (Estrés agudo en una persona sana): Sube con la adrenalina del estrés.

### S4 · Glucosuria

**Qué es.** Glucosa en la orina. En la vista, lo que sale del rebosadero del riñón por encima de la raya ámbar.

**Qué hace.** Solo aparece cuando la glucemia pasa el umbral del riñón; por debajo, el riñón la recupera toda. Arrastra agua: más orina.

**En este caso**

- Caso 2 (Tras una comida rica en hidratos): No hay: la glucosa de una comida no llega al umbral en el sano.
- Caso 4 (Diabetes tipo 1 sin insulina: hacia la cetoacidosis): Sube: la glucosa pasa el umbral.
- Caso 14 (Diabetes tipo 2 con enfermedad renal): No hay («=»), como en el caso 7: la glucemia no llega al umbral. Con menos filtración, pasaría menos aún.

> ⚠ Un error frecuente es pensar que la glucosa en orina mide la glucemia. Solo aparece por encima del umbral, que cambia entre personas, es más alto en la diabetes tipo 2 y depende de lo que filtra el riñón.

## Analítica

### A1 · HbA1c (hemoglobina glicada)

**Qué es.** La parte de la hemoglobina que lleva glucosa pegada. Refleja la glucemia media de los tres meses anteriores. En la vista, los gránulos de los hematíes del tronco.

**Qué hace.** Sigue a la glucemia mantenida. Solo se mueve en estado estable: en «Minutos» y en «Días» la analítica dice «—» y los hematíes llevan el reloj.

**En este caso**

- Caso 4 (Diabetes tipo 1 sin insulina: hacia la cetoacidosis): Muy alta («↑↑») en estado estable: la glucosa lleva semanas alta.
- Caso 7 (Diabetes tipo 2): Alta («↑») en estado estable, menos que en el caso 4.
- Caso 9 (Estrés agudo en una persona sana): En «Días» no se mueve («—»): la glucosa alta es de la enfermedad aguda. No lo mires en «Estado estable»: un estrés agudo no dura meses, y ahí el simulador le subiría la HbA1c.

> ⚠ Un error frecuente es pensar que la HbA1c dice la glucosa de hoy. Es la media de unos tres meses; con enfermedad renal puede engañar hacia arriba o hacia abajo.

### A2 · Péptido C

**Qué es.** Sale de la célula β a la vez que la insulina, y el hígado no lo retiene: mide la insulina que fabrica el páncreas. Se elimina por el riñón.

**Qué hace.** Sigue a la secreción de insulina. Separa la diabetes tipo 1 (casi nada) de la tipo 2 (normal o alto). Con el riñón enfermo sube sin que el páncreas fabrique más.

**En este caso**

- Caso 4 (Diabetes tipo 1 sin insulina: hacia la cetoacidosis): Casi nada: no queda célula β.
- Caso 6 (Resistencia a la insulina compensada (prediabetes)): Alto: el páncreas compensa la resistencia.
- Caso 15 (Control: enfermedad renal sola): Sube con el riñón enfermo, sin que el páncreas fabrique más.

### A3 · Bicarbonato

**Qué es.** La principal base de la sangre: neutraliza los ácidos. En la vista, cuando baja, el tronco vira a violeta y su rótulo dice «ácida».

**Qué hace.** Baja cuando se acumulan ácidos: aquí, los cetoácidos cuando las cetonas pasan de cierto nivel. Bajo con cetonas altas es cetoacidosis.

**En este caso**

- Caso 3 (Ayuno (cetosis fisiológica)): Normal: el ayuno da cetosis sin acidosis.
- Caso 4 (Diabetes tipo 1 sin insulina: hacia la cetoacidosis): Baja mucho: cetoacidosis.

### A4 · Potasio plasmático

**Qué es.** El potasio de la sangre.

**Qué hace.** La insulina lo mete en las células. Sin insulina, el potasio se queda fuera: en la sangre está normal o alto aunque al cuerpo le falte. Con la insulina alta, baja.

**En este caso**

- Caso 2 (Tras una comida rica en hidratos): Baja algo con la insulina de la comida.
- Caso 4 (Diabetes tipo 1 sin insulina: hacia la cetoacidosis): Alto («↑») en la sangre, aunque el cuerpo pierde potasio por la orina.

### A5 · Natremia

**Qué es.** El sodio de la sangre.

**Qué hace.** La glucosa muy alta saca agua de las células y diluye el sodio. Al bajar la glucosa, el sodio sube solo.

**En este caso**

- Caso 4 (Diabetes tipo 1 sin insulina: hacia la cetoacidosis): Baja poco (la flecha se queda en «=»): la glucosa diluye el sodio. No falta sodio.

> ⚠ Un error frecuente es leer el sodio bajo con la glucosa alta como falta de sodio. La glucosa saca agua de las células y diluye el sodio; al bajar la glucosa, el sodio sube solo.

### A6 · Creatinina plasmática

**Qué es.** Producto del músculo que elimina el riñón: la creatinina alta dice que el riñón filtra menos.

**Qué hace.** Sube cuando baja la filtración. Mírala antes de leer la insulina o el péptido C.

**En este caso**

- Caso 14 (Diabetes tipo 2 con enfermedad renal): Alta: el riñón filtra menos.
- Caso 15 (Control: enfermedad renal sola): Alta, sola: la enfermedad renal.

## Tratamientos (fase G6c)

### G1 · Insulina basal

**Qué es.** Insulina de acción larga (glargina, degludec, detemir): una o dos inyecciones al día que cubren lo que el cuerpo necesita entre comidas. La rueda no tiene «dosis plena»: la insulina se ajusta a cada persona. En este simulador, el 70 % repone lo que falta en la tipo 1; con más, hipoglucemia.

**Qué hace.** Llega a la sangre sin pasar por la célula β: sube la insulina y el péptido C no. Frena el hígado y la grasa, abre las puertas del músculo y frena algo el glucagón. No baja cuando baja la glucosa. En «Horas» va en la partida: el paciente ya la llevaba.

**En este caso**

- Caso 16 (La tipo 1 con insulina basal): Repone la insulina que falta: la glucosa y las cetonas vuelven a lo normal. El péptido C no sube.
- Caso 17 (Comer sin el bolo): Cubre las horas entre comidas, no la comida.
- Caso 18 (Comer con el bolo): La de siempre; la comida la cubre el bolo.
- Caso 19 (El bolo sin comer: hipoglucemia): La de siempre; la hipoglucemia es del bolo sin comer.
- Caso 21 (Glucosa por boca): La de siempre.
- Caso 22 (Glucagón de rescate): La de siempre.
- Caso 23 (Glucagón con el depósito vacío): La de siempre.
- Caso 30 (Tipo 2 con insulina basal): Baja la glucosa como la sulfonilurea del caso 29. La insulina sube en los dos; el péptido C, solo con la sulfonilurea: aquí la insulina de más es inyectada.
- Caso 37 (Cetoacidosis euglucémica en la tipo 1): Poca (20 %): no alcanza y hay cetoacidosis.
- Caso 42 (¿Insulina inyectada o sulfonilurea?): En una persona sin diabetes da una hipoglucemia y el péptido C baja: el páncreas deja de soltar la suya.
- Caso 43 (Insulina y enfermedad renal): La misma dosis que en el caso 16: con el riñón enfermo hay más insulina y la glucosa baja algo más.
- Caso 44 (Días de enfermedad con la insulina): En 44a y 44c, la de siempre. En 44b, menos desde hace unos días (50 %): sola da cetosis; con la infección, cetoacidosis.

**En la consulta de fisioterapia.** También da hipoglucemias: si la dosis es más de la que hace falta, si ha comido menos o con el ejercicio, también horas después y por la noche. Pregunta si le han cambiado la dosis hace poco. En la tipo 1 no se deja nunca, tampoco los días que está enfermo o no come: la cetoacidosis de quien ya está diagnosticado suele venir de dejar la insulina o de ponerse poca durante una enfermedad. Si la ha dejado o se ha puesto menos y tiene náuseas, vómitos, mucha sed o respira deprisa, no hay sesión: puede ser una cetoacidosis, que es una urgencia. Que mida las cetonas si puede y vaya a urgencias.

> ⚠ Un error frecuente: «insulina alta en la analítica, el páncreas fabrica mucha». Con insulina inyectada la insulina sube y el péptido C está bajo (casos 30 y 42). Otro: «si no come, que no se la ponga»; en la tipo 1 la basal no se deja: sin ella, cetoacidosis en días (caso 4); con menos de la que hace falta y una infección, también (caso 44).
>
> Límites del simulador: una curva por insulina, sin pico ni horario; y en «Horas» la basal está en la partida, así que girarla cambia al paciente de siempre, no lo que pasa en esas horas.

### G2 · Insulina rápida

**Qué es.** Insulina de acción corta (lispro, aspart, glulisina; la regular por vena en la cetoacidosis): el bolo de la comida, la corrección o la perfusión. Solo actúa en «Horas».

**Qué hace.** La misma insulina que la basal, en las horas que actúa: sube la insulina sin subir el péptido C, mete la glucosa en el músculo, frena el hígado y la grasa y baja el potasio. No baja cuando baja la glucosa: sin comida que cubrir, da hipoglucemia.

**En este caso**

- Caso 18 (Comer con el bolo): El bolo (60 %) cubre la comida: la glucosa sube como en el sano.
- Caso 19 (El bolo sin comer: hipoglucemia): El bolo sin comer: hipoglucemia importante, sin glucagón que la defienda.
- Caso 20 (El sano con la misma dosis): El mismo bolo en el sano: la glucosa baja menos, porque su páncreas deja de soltar insulina y el glucagón sube.
- Caso 21 (Glucosa por boca): El bolo del caso 19.
- Caso 22 (Glucagón de rescate): En 22a, un bolo menor (25 %); en 22b, el del caso 19: con más insulina actuando, el glucagón se queda corto.
- Caso 23 (Glucagón con el depósito vacío): El bolo menor del caso 22a.
- Caso 24 (Cetoacidosis: la insulina): La insulina de la cetoacidosis: cierra la grasa y las cetonas y baja el potasio.
- Caso 25 (… y la glucosa por vena): Más insulina (100 %), la que hace falta mientras las cetonas del paciente tardan en bajar: es más de la que la glucosa aguanta sola.
- Caso 44 (Días de enfermedad con la insulina): En 44c, un suplemento de rápida (20 %) para los días de enfermedad: bajan la glucosa y las cetonas.

**En la consulta de fisioterapia.** Las horas que siguen al bolo son las de más riesgo, más si ha comido menos de lo previsto o si hace ejercicio con ese bolo todavía actuando: quien entrena después de comer suele tener que bajar el bolo de esa comida, y eso lo pauta su equipo de diabetes. Antes de empezar, tres preguntas: cuándo se puso la última dosis, qué ha comido y cuánto marca ahora. Ten glucosa a mano y que lleve la suya. La hipoglucemia de quien lleva insulina es más honda: la insulina inyectada no baja cuando baja la glucosa y el glucagón no responde. Y puede no avisar: tras hipoglucemias recientes la adrenalina responde menos y faltan el temblor y el sudor. Si en la sesión lo notas torpe, confuso o irritable, para y mide.

> ⚠ Un error frecuente: «en la cetoacidosis, cuando la glucosa baja, se para la insulina». Se sigue con ella hasta que bajan las cetonas y se añade glucosa (caso 25).
>
> Límites del simulador: «Horas» es el final de esas horas, no una película, y el bolo no tiene pico ni cola. Al tratar la cetoacidosis, en el simulador las cetonas y la glucosa bajan a la vez; en el paciente las cetonas tardan horas más.

### G3 · Metformina

**Qué es.** Biguanida: el fármaco de primera línea de la diabetes tipo 2. Frena la producción de glucosa del hígado.

**Qué hace.** Frena la gluconeogénesis: el hígado suelta menos glucosa y bajan la glucemia y la HbA1c. No sube la insulina: sola no da hipoglucemia. A dosis normales el lactato no sube; con el riñón enfermo, la metformina se acumula y sí.

**En este caso**

- Caso 27 (Tipo 2 con metformina): Baja la glucosa y la HbA1c sin subir la insulina. El lactato no sube.
- Caso 28 (Metformina, riñón y un segundo golpe): Con el riñón enfermo, el lactato sube (28a); con una infección grave encima, el bicarbonato baja (28b): acidosis láctica. Sin metformina (28c) o sin enfermedad renal (28d), no.
- Caso 40 (Control: sano con metformina): Sin diabetes apenas baja la glucosa: no hay hipoglucemia.

**En la consulta de fisioterapia.** Sola no da hipoglucemia: no sube la insulina. A dosis normales tampoco sube el lactato. Lo más frecuente son la diarrea y las náuseas; por eso se empieza con poca dosis y se sube despacio. Si llega con ellas, pregúntalo antes de una sesión intensa. La acidosis láctica es rara y pide dos cosas a la vez: riñón enfermo y un segundo golpe, como una infección grave, vómitos o deshidratación. En esos días su médico suele retirarla un tiempo, y no es momento de ejercicio.

> ⚠ Un error frecuente: «la metformina da hipoglucemias». Sola no la da: no sube la insulina (casos 27 y 40). Otro: «con metformina el lactato está alto»; no a dosis normales (caso 27). La acidosis láctica es rara y pide dos cosas a la vez: el riñón enfermo y un segundo golpe (caso 28).

### G9 · iSGLT2

**Qué es.** Inhibidor del cotransportador de sodio y glucosa 2 del túbulo proximal (dapagliflozina, empagliflozina). Aquí interesa por la glucosa que saca por la orina. Es el mismo fármaco que en la insuficiencia cardíaca.

**Qué hace.** Baja el umbral del riñón: sale glucosa por la orina aunque la glucemia sea normal, y la glucemia baja sin subir la insulina. Saca la glucosa que se filtra: menos con el riñón enfermo y casi nada cuando la glucosa baja; por eso, solo, no da hipoglucemia. La insulina baja y el glucagón sube algo: con poca insulina, la grasa se rompe y suben las cetonas.

**En este caso**

- Caso 35 (Tipo 2 con iSGLT2): Baja la glucosa de la tipo 2 sacándola por la orina; el glucagón y la producción del hígado suben algo para compensar.
- Caso 36 (iSGLT2 con enfermedad renal): Con el riñón enfermo se filtra menos glucosa: baja menos la glucemia.
- Caso 37 (Cetoacidosis euglucémica en la tipo 1): Saca glucosa por la orina y la glucosa deja de avisar: la cetoacidosis es la misma con él y sin él.
- Caso 38 (iSGLT2 y unos días sin comer): Sin comer, la insulina cae más: cetosis (38a) y, con poca reserva, cetoacidosis con la glucosa poco alta (38b).
- Caso 39 (Control: sano con iSGLT2): Glucosa en la orina con la glucosa normal, sin hipoglucemia.

**En la consulta de fisioterapia.** Orina glucosa y, con ella, más agua: que beba, y cuidado con el calor y con levantarse deprisa en personas mayores. Lo más frecuente son las infecciones genitales por hongos (picor o escozor se consultan); las de orina son mucho menos frecuentes. Solo no da hipoglucemia; con insulina o sulfonilurea, sí. Lo importante para ti: si está enfermo, vomita, lleva días comiendo muy poco o va a operarse, la glucosa normal no tranquiliza: las cetonas pueden estar altas con la glucosa casi normal. Con náuseas, vómitos, dolor de barriga, cansancio que no es el suyo o respiración rápida, no hay sesión y que le midan las cetonas ese mismo día: puede ser una urgencia. En esos días suele retirarse un tiempo; lo decide su médico.

> ⚠ Un error frecuente: «con la glucosa normal no hay cetoacidosis». Con un iSGLT2 y poca insulina, cetoacidosis euglucémica (casos 37 y 38b).
>
> Límites del simulador: no tiene agua ni volumen, así que la deshidratación no se ve; en la tipo 1 el iSGLT2 tapa la glucosa, pero no sube las cetonas (caso 37); y el sano con iSGLT2 y días de ayuno también hace cetonas: pasa en personas sin diabetes, pero no es lo habitual.

### G4 · Agonista de GLP-1

**Qué es.** Agonista del receptor de GLP-1 (semaglutida, liraglutida, dulaglutida): imita la hormona del intestino que potencia la insulina de la comida. Los agonistas duales (tirzepatida) actúan también sobre el GIP; no están en el simulador.

**Qué hace.** Potencia la insulina cuando la glucosa está alta (el efecto incretina), frena el glucagón con la glucosa alta o normal y vacía el estómago más despacio. Con la glucosa normal o baja no sube la insulina: solo, no da hipoglucemia. Sin célula β no tiene insulina que potenciar. En el simulador solo potencia la insulina de la comida (mira el aviso).

**En este caso**

- Caso 33 (GLP-1 y la comida): Con la comida, casi la misma insulina con mucha menos glucosa: frena el glucagón y el vaciado del estómago.
- Caso 34 (Tipo 2 con GLP-1): En ayunas, en el simulador, solo frena el glucagón: el hígado suelta algo menos glucosa y la HbA1c baja poco. Su efecto mayor está en la comida (caso 33).
- Caso 41 (Control: sano con GLP-1): En el sano en ayunas baja el glucagón y no da hipoglucemia.

**En la consulta de fisioterapia.** Por sí solo no da hipoglucemia; con insulina o sulfonilurea puede haberlas, y a veces hay que bajarles la dosis: eso es cosa de su médico. Lo más frecuente son las náuseas, y quita el hambre: puede llegar a la sesión habiendo comido muy poco; pregúntalo. Si lleva días con vómitos o diarrea y apenas bebe, no es día de sesión y que lo consulte: se deshidrata. Con el peso que se pierde se va también músculo, y el entrenamiento de fuerza ayuda a conservarlo: es el momento de pautarlo.

> ⚠ Un error frecuente: «sube la insulina como una sulfonilurea». La sube solo cuando la glucosa está alta: solo, no da hipoglucemia (caso 41).
>
> Límites del simulador: solo potencia la insulina de la comida; en los pacientes baja también la glucosa de ayunas, y por eso aquí la glucosa de ayunas y la HbA1c bajan menos de lo que bajan de verdad (caso 34). No baja el peso ni la resistencia. Añadido a la insulina o a la sulfonilurea frena de más el glucagón en la hipoglucemia, que en las personas se conserva. Y en la tipo 1 frena algo el glucagón, pero no quita la cetoacidosis: no sustituye a la insulina.

### G5 · Sulfonilurea

**Qué es.** Gliclazida, glimepirida, glibenclamida: hacen que la célula β suelte insulina, aunque la glucosa no lo pida.

**Qué hace.** Cierra el canal de potasio de la célula β: sale insulina propia, con su péptido C, también con la glucosa baja. Por eso da hipoglucemia, como la insulina. Sin célula β no hace nada. Con el riñón enfermo y comiendo poco, la hipoglucemia es más probable; cuánto, depende del fármaco: más con las que se acumulan, como la glibenclamida, y menos con la gliclazida.

**En este caso**

- Caso 29 (Tipo 2 con sulfonilurea): Sube la insulina y el péptido C: baja la glucosa.
- Caso 31 (La hipoglucemia de la sulfonilurea): Sigue soltando insulina aunque la glucosa baje: hipoglucemia con el péptido C alto, y el glucagón no responde.
- Caso 32 (Sulfonilurea sin célula β): Sin célula β no hace nada: la tipo 1 sigue en cetoacidosis.
- Caso 42 (¿Insulina inyectada o sulfonilurea?): En una persona sin diabetes da una hipoglucemia con el péptido C alto.

**En la consulta de fisioterapia.** Da hipoglucemias como la insulina, más en personas mayores, si come poco o tiene enfermedad renal. Pueden durar horas y volver después de corregirlas: tras la glucosa, que coma (su comida o un tentempié con hidratos) y que no se quede solo; si vuelve a bajar o no remonta, a urgencias. Si se repiten, que lo sepa su médico: no todas las sulfonilureas tienen el mismo riesgo.

> ⚠ Un error frecuente: «solo la insulina da hipoglucemias». La sulfonilurea también; en la serie clásica de hipoglucemias por fármacos era la causa más frecuente (casos 31 y 42). El péptido C separa las dos: alto con la sulfonilurea, bajo con la insulina inyectada.

### G6 · Glucagón de rescate

**Qué es.** Glucagón inyectado o nasal para la hipoglucemia grave, cuando la persona no puede tragar, está confusa o ha perdido el conocimiento. Solo actúa en «Horas».

**Qué hace.** Saca glucosa del glucógeno del hígado y la glucosa sube. Resuelve la hipoglucemia por insulina; con mucha insulina actuando se queda corto. Con el depósito vacío, tras días comiendo poco, no saca nada. Gasta parte del depósito y el efecto se agota: después hay que comer.

**En este caso**

- Caso 22 (Glucagón de rescate): Saca glucosa del glucógeno: con poca insulina encima sale de la hipoglucemia (22a); con mucha, sube, pero sigue baja (22b). Gasta parte del depósito.
- Caso 23 (Glucagón con el depósito vacío): Con el depósito vacío no saca nada: la glucosa queda igual que sin él.

**En la consulta de fisioterapia.** Para quien no puede tragar, está confuso o ha perdido el conocimiento: llama al 112 o que llame alguien, nada por boca, de lado, y glucagón (nasal o inyectado) si lo lleva y sabes usarlo. En la hipoglucemia por insulina funciona. Funciona peor si lleva días comiendo muy pocos hidratos y quizá tras beber alcohol, y se queda corto con mucha insulina actuando. Puede dar náuseas y vómitos: por eso, de lado. Cuando despierte y pueda tragar, que coma: el efecto se agota. Ese día no hay sesión.

> ⚠ Un error frecuente: «el glucagón siempre funciona». Funciona en la hipoglucemia por insulina, pero no con el depósito vacío tras días comiendo poco, quizá tampoco tras beber alcohol, y se queda corto con mucha insulina (casos 22 y 23). Otro: «si la glucosa está muy baja, es grave y pide glucagón»; grave es la que necesita ayuda de otra persona: si traga, glucosa por boca (casos 19 y 21).
>
> Límites del simulador: el hígado solo pasa a la sangre una parte de lo que sale del glucógeno, así que el rescate tiene un techo; y una dosis gasta más depósito que en la persona.

### G7 · Glucosa oral

**Qué es.** Glucosa por boca (pastillas de glucosa, un vaso de zumo o de refresco con azúcar) para la hipoglucemia de quien está consciente y puede tragar. Media rueda es una toma de 15 g; la rueda entera, dos. Solo actúa en «Horas».

**Qué hace.** Sube la glucosa enseguida. Con una toma de 15 g a veces no basta: se vuelve a medir a los 15 minutos y se repite.

**En este caso**

- Caso 21 (Glucosa por boca): Una toma (15 g) saca la glucosa del grado importante, pero con el bolo del caso 19 sigue baja; con dos, sale de la hipoglucemia.

**En la consulta de fisioterapia.** La regla de los 15: 15 g de glucosa (pastillas de glucosa, un vaso de zumo o de refresco con azúcar), medir a los 15 minutos y repetir si sigue baja; después, que coma: su comida si le toca o, si falta más de una hora, un tentempié con hidratos de absorción lenta. Si el glucómetro marca una hipoglucemia, no se empieza ni se sigue la sesión: se trata y se espera. Si hay síntomas y no se puede medir, se trata igual. Si ese día ha tenido una hipoglucemia en la que necesitó ayuda de otra persona, lo prudente es no hacer ejercicio.

> ⚠ Límites del simulador: la equivalencia de la rueda en gramos es orientativa. La glucosa por boca no quita la insulina que sigue actuando: después de recuperarse, algo de comer.

### G8 · Glucosa intravenosa

**Qué es.** Suero glucosado por vena: la hipoglucemia grave en el hospital, si hay vía, y la cetoacidosis cuando la glucosa ya ha bajado. Solo actúa en «Horas».

**Qué hace.** Sube la glucosa por la vena. En la cetoacidosis deja seguir con la insulina, que es lo que cierra las cetonas, sin hipoglucemia. Sola, sin insulina, sube la glucosa y no toca las cetonas.

**En este caso**

- Caso 25 (… y la glucosa por vena): Con la insulina plena, la glucosa por vena evita la hipoglucemia y deja seguir con la insulina.
- Caso 26 (Glucosa sin insulina en la cetoacidosis): Sin insulina, sube más la glucosa y las cetonas siguen: es el error.

**En la consulta de fisioterapia.** Es del hospital: la hipoglucemia grave cuando hay una vía y la cetoacidosis cuando la glucosa ya ha bajado, para poder seguir con la insulina. Un paciente con una perfusión de insulina y glucosa está en el tratamiento de una urgencia: no es momento de rehabilitación activa.

> ⚠ Un error frecuente: «la glucosa por vena arregla la cetoacidosis». Sin insulina no cierra las cetonas (caso 26). Límite del simulador: no hay agua ni volumen, y el suero de la cetoacidosis no se ve.

## Ejercicio (fase G7c)

### E1 · Sesión aeróbica

**Qué es.** Una sesión de ejercicio dinámico con grandes grupos musculares: andar rápido, bicicleta o nadar. La rueda es la intensidad: suave, moderada a media rueda, intensa y vigorosa al final. El selector elige el momento: antes de empezar, durante o al terminar.

**Qué hace.** El músculo que se contrae capta glucosa por una vía propia, sin insulina, también en la tipo 2. En el sano la glucosa no se mueve: la adrenalina frena la célula β, la insulina baja y el hígado produce lo que el músculo gasta. Con insulina inyectada la insulina no baja, y con sulfonilurea se queda alta: la glucosa cae y puede llegar a la hipoglucemia. Al terminar no vuelve a su sitio, porque el músculo sigue captando para rellenar su glucógeno; con más intensidad, hipoglucemia también al terminar. Con poca insulina al empezar (cetonas altas), el ejercicio no baja la glucosa: la sube un poco y rompe más grasa. El esfuerzo vigoroso sube el lactato y baja algo el bicarbonato. La comida, el bolo y los hidratos se ponen encima: «Antes» enseña entonces la glucosa de justo antes de empezar.

**En este caso**

- Caso 45 (El sano en una sesión moderada): El sano: el músculo capta «↑↑», la insulina baja, el glucagón sube algo y el hígado produce más, y la glucosa no se mueve. Es la referencia del caso 48.
- Caso 46 (El sano en una sesión vigorosa (y suave)): Vigorosa: el lactato «↑↑» y el bicarbonato «↓», sin cetonas: es la acidez del esfuerzo. Suave (46b): casi nada salvo la captación.
- Caso 47 (La tipo 2 en una sesión moderada): La glucosa de la tipo 2 baja durante la sesión y sigue algo más baja al terminar. Sin aviso.
- Caso 48 (La tipo 1 con su basal: hipoglucemia del ejercicio): Con su basal, la insulina no baja: hipoglucemia durante. Al terminar sigue más baja que antes, sin aviso; con la intensa (48c), hipoglucemia también al terminar.
- Caso 49 (La corrección antes de entrenar): Llega normal tras la corrección y la sesión la lleva a la hipoglucemia: la insulina de la corrección sigue actuando.
- Caso 50 (Entrenar después de comer: el bolo de siempre o la mitad): Tras una comida ligera: con el bolo de siempre (50a), hipoglucemia; con medio bolo (50b), la glucosa queda normal.
- Caso 51 (15 g de hidratos antes de empezar): Con 15 g antes, empieza algo alta y la sesión la deja sin hipoglucemia.
- Caso 52 (Con poca insulina y cetosis, el ejercicio sube la glucosa): Con cetonas en reposo, la glucosa sube con la sesión y la grasa se rompe más. Sale el aviso de no empezar.
- Caso 53 (La sulfonilurea en la sesión): Con sulfonilurea la insulina sigue alta durante la sesión. Con el riñón enfermo (53b), hipoglucemia.
- Caso 54 (La metformina no da hipoglucemia en la sesión): Con metformina baja la glucosa sin hipoglucemia; con tres fármacos (54b), tampoco con la sesión moderada.
- Caso 55 (Andar después de comer): Después de comer, la sesión baja el pico de la glucosa de la tipo 2.
- Caso 56 (La tipo 1 con su basal en ayunas: cetonas sin glucosa alta): En ayuno largo, cetonas altas con la glucosa normal: sale el aviso de no empezar.
- Caso 58 (El entrenamiento en la tipo 1 con la misma insulina): Entrenada, la sesión baja la glucosa más que en el caso 48.
- Caso 59 (Días de enfermedad: no es día de ejercicio): Con una infección, glucosa alta y cetonas: sale el aviso de no empezar. Con la sesión la glucosa no baja.
- Caso 60 (El sano en ayunas): El sano en ayunas: cetonas del ayuno sin aviso (no hay diabetes) y la glucosa igual.

**En la consulta de fisioterapia.** Antes: pregunta qué diabetes tiene y con qué se trata, cuándo se puso la última insulina rápida y dónde, qué ha comido, si ha tenido una hipoglucemia en las últimas 24 horas y si se encuentra bien. Con insulina o sulfonilurea, mide la glucosa antes de empezar. En la tipo 1 lo recomendado es empezar entre 126 y 180 mg/dL (7–10 mmol/L). Con insulina, por debajo de 100 mg/dL, hasta 15 g de hidratos antes. Por debajo de 70 mg/dL (3,9 mmol/L) se trata primero y no se empieza hasta pasar de 90 (5,0 mmol/L), y ese día, que no entrene solo; si ha estado por debajo de 52 (2,9 mmol/L), o si en las últimas 24 horas tuvo una hipoglucemia que necesitó ayuda, hoy no: una hipoglucemia previa apaga la defensa en el ejercicio siguiente. Con cetonas en sangre de 1,5 mmol/L o más no se hace ejercicio, esté como esté la glucosa. Por encima de 250–270 mg/dL, pregunta por la insulina olvidada o una infección y, si usa insulina, que mida las cetonas. Si no puede medirlas y se encuentra mal (náuseas, mucha sed, respira deprisa), no hay sesión y que lo vea un médico hoy; si vomita o respira deprisa, puede ser una cetoacidosis: es una urgencia. Si se ha pinchado insulina rápida, pregunta dónde: desde la pierna que trabaja se absorbe más deprisa.

Durante: ten a mano 15 g de glucosa y su glucómetro. Temblor, sudor, palpitaciones o hambre, o verle confuso o torpe: para y mide. Con un betabloqueante puede faltar la taquicardia de la hipoglucemia; el sudor no falta, y el pulso tampoco sirve para medir el esfuerzo: usa la escala de esfuerzo percibido.

Al terminar: mide antes de que se vaya. La glucosa puede volver a bajar entre 7 y 11 horas después, a menudo de noche: que mida antes de dormir y, si está por debajo de 126 mg/dL, que tome hidratos. Si entrena por la tarde y se pone insulina después, su equipo le dirá cuánto bajarla.

La comida: andar un rato después de cada comida baja más la glucosa de después de comer que el mismo paseo de una vez. Con insulina rápida, quien entrena en las horas que siguen a una comida suele tener que bajar el bolo de esa comida: es un ajuste de su equipo, no del fisioterapeuta.

La tipo 2: sin insulina ni sulfonilurea la hipoglucemia es rara y no hace falta medir antes de cada sesión. Con insulina o sulfonilurea, medir antes y después: lo recomendado es empezar entre 100 y 270 mg/dL (5,5–15 mmol/L) y el riesgo dura hasta 12 horas.

> ⚠ Errores frecuentes. «El ejercicio baja la glucosa igual en todos»: en el sano no la mueve; con insulina inyectada, sí (casos 45 y 48). «Para captar glucosa el músculo necesita insulina»: al contraerse capta por su propia vía (caso 47). «Si al terminar está bien, ya no hay riesgo»: la glucosa puede volver a bajar horas después, de noche (caso 48: al terminar no hay aviso, y sale la nota). «Con la glucosa alta, mejor hacer ejercicio para bajarla»: si faltan insulina y hay cetonas, la sube (caso 52). «Toda persona con diabetes puede hacer una hipoglucemia con el ejercicio»: sin insulina ni sulfonilurea es rara (casos 47 y 54). «Con cetonas, si la glucosa está bien, se puede entrenar»: no (caso 56). «Comer antes siempre protege»: con el bolo entero de esa comida, no (caso 50).
>
> Límites del simulador: la rueda es la intensidad, no la duración. Las cetonas de la sangre y el glucógeno no se mueven en la sesión; en las personas con poca insulina las cetonas suben después. «Al terminar» son las primeras horas, no la noche. Con comida y bolo no distingue la intensidad: el músculo ya capta al máximo. «Antes» con una comida o un bolo no da la misma glucosa que «Horas», donde las cetonas y el glucógeno sí se mueven. Las cetonas del ayuno frenan el músculo como las de la falta de insulina. Sin insulina ni sulfonilurea exagera la bajada con varios fármacos a la vez, con esfuerzos intensos y con el entrenamiento: puede salir una glucosa baja que en las personas es rara. Con cetonas muy altas en reposo y la sangre todavía sin acidificar, una sesión vigorosa puede hacer que el mapa diga «Cetoacidosis»: es el lactato del esfuerzo sumado a las cetonas. No hay sesión de fuerza ni intervalos, y una hipoglucemia reciente no embota la defensa, como pasa en las personas.

### E3 · Entrenamiento aeróbico

**Qué es.** Ejercicio aeróbico regular durante semanas o meses. La rueda va de sedentario a entrenado. Se ve en estado estable y en la sesión, que parte de él.

**Qué hace.** Es el estímulo que más sube los transportadores de glucosa del músculo: el músculo entrenado capta más glucosa en reposo y es más sensible a la insulina. En la tipo 2 baja la glucosa y la HbA1c con algo menos de insulina. Quien se pone insulina puede necesitar menos: con la misma dosis, la glucosa queda más baja y la sesión la baja más.

**En este caso**

- Caso 57 (El entrenamiento en la tipo 2): La glucosa y la HbA1c de la tipo 2 bajan, con algo menos de insulina.
- Caso 58 (El entrenamiento en la tipo 1 con la misma insulina): Con la misma insulina basal, la glucosa de reposo queda más baja y en la sesión la hipoglucemia es más honda.

**En la consulta de fisioterapia.** Con semanas de entrenamiento el músculo responde mejor a la insulina: en la tipo 2 baja la HbA1c, más con más de 150 minutos a la semana. Quien se pone insulina o toma sulfonilurea puede necesitar menos dosis al cabo de unas semanas: si empieza a tener hipoglucemias, también de noche o en reposo, que lo sepa su equipo. La dosis no la cambia él solo ni la cambias tú.

> ⚠ Un error frecuente: «el ejercicio solo cuenta el día que se hace». El entrenamiento sube la sensibilidad a la insulina y baja la HbA1c de la tipo 2 (caso 57). 
>
> Límites del simulador: la rueda va de sedentario a entrenado, sin semanas ni minutos a la semana. No baja el lactato del esfuerzo, y la sesión solo cambia porque el músculo parte captando más. No tiene el entrenamiento de fuerza. Y baja la glucosa de reposo también en quien no tiene diabetes: con dos o tres fármacos de la diabetes a la vez puede dejarla baja, lo que en las personas sin insulina ni sulfonilurea es raro.

## Ficha del indicador principal

### Mapa glucosa–cetonas

*Indicador principal · se lee solo.* La abren el indicador y «mapa glucosa–cetonas», «mapa glucosa-cetonas».

**Qué es.** Dos analíticas en un plano: la glucemia y las cetonas de la sangre. Ordena el combustible con dos preguntas: ¿la glucosa está alta, normal o baja? ¿Hay cetosis? Un tercer dato, el bicarbonato, dice si la cetosis acidifica la sangre.

**Cómo se lee aquí.** El punto va a la derecha cuando sube la glucemia y hacia arriba cuando suben las cetonas. Los cortes son los de la flecha «↑» o «↓» del simulador, no cifras de laboratorio. Por eso «hiperglucemia» aquí es solo «glucosa en ↑»: también sale en el sano después de comer.

En la franja rayada el punto está junto a un corte y la etiqueta añade «cerca de…». Un anillo discontinuo alrededor del punto es la cetoacidosis: cetonas altas y bicarbonato bajo. La muesca ámbar «riñón» es el umbral del riñón: desde ahí la glucosa pasa a la orina. Es la raya del rebosadero del dibujo.

La cruz «+» es lo normal y el punto lleno, la escala elegida. Las letras dicen dónde estaba el punto antes con las mismas causas: «M» en minutos, «D» en días; «M·D» si coinciden. En «Minutos» las cetonas aún no suben: tardan horas.

**En la clínica.** La cetosis del ayuno es fisiológica: lo que la separa de la cetoacidosis es el bicarbonato, no las cetonas solas. La cetoacidosis de la diabetes suele llevar la glucosa muy alta; con un iSGLT2, o con poca insulina y sin comer, puede llevarla poco alta o normal (euglucémica): el mapa la llama «Cetoacidosis con la glucosa poco alta» o «con glucosa normal».

**Se lee con:** Glucemia (El eje horizontal: hipoglucemia, normal o hiperglucemia) · Cuerpos cetónicos (β-hidroxibutirato) (El eje vertical: con cetosis o sin ella) · Bicarbonato (El anillo de la cetoacidosis)

> ⚠ Límite del simulador: los cortes son las flechas, no los de las guías, y el mapa no da cifras. La crisis hiperosmolar de la diabetes tipo 2 (glucosa muy alta sin cetosis) no se distingue de una hiperglucemia sin cetosis.

## Interacciones de los tratamientos (fase G8b)

- **Sulfonilurea con insulina** (precaucion; sulfonilurea + alguno de insulinaBasal o insulinaRapida): Las dos bajan la glucosa sin mirar cuánta hay: juntas dan más hipoglucemias, también de las que acaban en urgencias. Al juntarlas se revisan las dosis.
- **Sulfonilurea y riñón** (precaucion; sulfonilurea + caidaFiltracion + solo en estable o horas): Con el riñón enfermo la sulfonilurea y la insulina duran más: la hipoglucemia es más frecuente y más larga. Algunas no se usan con la filtración baja.
- **Metformina y riñón** (precaucion; metformina + caidaFiltracion + solo en estable o horas): Con la filtración baja la metformina se acumula: se ajusta la dosis y por debajo de 30 mL/min no se usa.
- **GLP-1 con sulfonilurea o insulina** (precaucion; glp1 + alguno de sulfonilurea o insulinaBasal o insulinaRapida): El GLP-1 solo no da hipoglucemia, pero suma a las que sí la dan: a menudo hay que bajar la dosis de la sulfonilurea o de la insulina.
- **Glucagón sin reserva** (precaucion; glucagonRescate + ayuno + solo en horas): El glucagón sube la glucosa vaciando el glucógeno del hígado. Tras días sin comer o con pocos hidratos casi no queda y el glucagón apenas la sube: hace falta glucosa.
- **iSGLT2 sin comer** (precaucion; isglt2 + ayuno + solo en dias o estable o horas): Sin comer, o con muy pocos hidratos, el iSGLT2 favorece las cetonas aunque la glucosa sea normal. En los días de enfermedad o de ayuno se deja hasta recuperarse.
- **Metformina y estrés agudo** (precaucion; metformina + estresAgudo): El estrés agudo sube el lactato y la metformina lo sube algo más. Si es una infección grave (sepsis), la metformina se deja hasta que pase.

## Notas entre causas (fase G8b)

- **Dos defectos** (resistenciaInsulina + deficitInsulina): La resistencia sola la compensa la célula β con más insulina. Si además falta célula β, ya no puede: la glucosa sube más que con cada defecto por separado. Es la diabetes tipo 2.
- **Un estrés agudo con poca insulina** (estresAgudo + deficitInsulina + solo en dias o estable o horas): El estrés agudo (una infección, sobre todo) sube la adrenalina y el cortisol, que piden más insulina. Con poca reserva, la grasa se suelta y suben las cetonas: la infección es el desencadenante más frecuente de la cetoacidosis.
- **Sin comer y con poca insulina** (ayuno + deficitInsulina + solo en dias o estable o horas): Sin comer, la insulina baja y la grasa se suelta. Si además falta célula β, las cetonas pueden subir hasta acidificar la sangre aunque la glucosa no sea muy alta.
- **Corticoides sobre una diabetes** (corticoides + alguno de resistenciaInsulina o deficitInsulina + solo en dias o estable o horas): El corticoide aumenta la resistencia y el hígado fabrica más glucosa. Con resistencia o poca célula β de antes, la glucosa sube mucho más. Si se toma por la mañana, sobre todo por la tarde y después de comer.
- **El riñón y el péptido C** (caidaFiltracion + alguno de resistenciaInsulina o deficitInsulina + solo en estable o horas): El riñón elimina el péptido C y parte de la insulina. Con la filtración baja, el péptido C sale más alto sin que el páncreas fabrique más: hay que leerlo sabiendo cómo filtra el riñón.

## Valores orientativos (fase G8b)

Unidad, rango normal y aclaración de cada valor (salen en la ficha con la opción de Ajustes); en «sin cifra», lo que se dice en lugar de la cifra; en «segunda unidad», la que sale entre paréntesis en la ficha.

- **Glucemia** (mg/dL; normal 70–130): *En estado estable.* La glucosa habitual del paciente, la que resume la HbA1c. En el sano, unos 90–100 de media. Una media de unos 140 corresponde a una HbA1c de 6,5 %, el corte de la diabetes. *Fuera del estado estable.* La glucosa de ese momento. En el sano va de 70 a 130 a lo largo del día. En ayunas, diabetes desde 126; dos horas tras una sobrecarga de glucosa, desde 200. Hipoglucemia por debajo de 70; importante por debajo de 54. Tras una comida el simulador exagera el pico. Segunda unidad: mmol/L.
- **Cuerpos cetónicos (β-hidroxibutirato)** (mmol/L; normal < 0,6): β-hidroxibutirato en sangre. De 0,6 a 1,5, cetosis leve: el simulador la marca «=» y el mapa la pone en la franja «cerca de la cetosis». Desde 1,5 no se hace ejercicio; desde 3,0, con el bicarbonato bajo, cetoacidosis.
- **HbA1c (hemoglobina glicada)** (%; normal < 5,7): La glucosa media de los últimos meses: 6,0 % es una media de unos 126 mg/dL; 6,5 %, de 140; 7,9 %, de 180. Prediabetes de 5,7 a 6,4 % y diabetes desde 6,5 %. Solo en estado estable. Segunda unidad: mmol/mol.
- **Péptido C** (nmol/L; normal 0,17–0,85): Sale del páncreas con la insulina propia: la inyectada no lo lleva. Sirve para clasificar a quien ya tiene diabetes: por debajo de 0,2 sugiere una tipo 1 y por encima de 0,6, una tipo 2. Sin diabetes, 0,6 es lo normal. Con la enfermedad renal sale más alto, porque se elimina por el riñón. Los cortes dependen del laboratorio. Segunda unidad: ng/mL.
- **Bicarbonato** (mEq/L; normal 22–26): Lo bajan las cetonas y el lactato. El mapa dice «cetoacidosis» con las cetonas desde 3,0 mmol/L y el bicarbonato ya en «↓» (unos 21 mEq/L); el criterio clínico es 18 mEq/L o menos (leve de 15 a 18, moderada de 10 a 15, grave por debajo de 10).
- **Lactato** (mmol/L; normal < 2): Por encima de 2, hiperlactatemia (de 2 a 4, leve); la suben el esfuerzo intenso y el estrés. El simulador no llega a la acidosis láctica de la metformina (lactato por encima de 5 con acidosis).
- **Potasio plasmático** (mmol/L; normal 3,5–5,0): Depende del laboratorio.
- **Natremia** (mmol/L; normal 135–145): Hiponatremia por debajo de 135 (profunda por debajo de 125) e hipernatremia por encima de 145 (grave por encima de 160).
- **Creatinina plasmática** (mg/dL; normal 0,6–1,2): Depende del sexo, la masa muscular y el laboratorio.
- **Glucosuria** (en la tira; normal negativa): Aparece por encima del umbral del riñón, unos 180 mg/dL; el simulador no la marca «positiva» hasta unos 250. Con un iSGLT2 la tira sale muy positiva siempre: es el efecto del fármaco, no mal control; el simulador la deja en «positiva».
- **Diuresis** (mL/día; normal 800–2000): Depende sobre todo de lo que se beba.

**Nota fija (Ajustes):** El simulador calcula flechas, no cifras. Con esta opción, cada flecha se traduce a una cifra típica para dar una idea del orden de magnitud. Una flecha sola («↑» o «↓») dice hacia dónde se mueve el valor, y la cifra puede seguir dentro de lo normal. En estado estable, la glucemia es la habitual del paciente; en las demás escalas y en la sesión, la de ese momento. La HbA1c solo tiene cifra en estado estable. Son cifras orientativas: sirven para situar el cuadro, no para decidir sobre un paciente.

## Qué mirar en cada caso

### 1 · Control: sano

**Qué mirar.** Entre comidas todo está en su sitio: el hígado suelta por sus dos grifos la glucosa que gastan el cerebro y los músculos, y la insulina y el glucagón la ajustan. Fíjate en lo normal de cada pieza: once gránulos en el depósito, tres puertas abiertas, dos llaves y dos triángulos. El punto está en la cruz del mapa.

**La fisiología.** Entre comidas, el hígado suelta la glucosa que gastan el cerebro y los músculos; la insulina y el glucagón ajustan la salida para que la glucosa no se mueva.

### 2 · Tras una comida rica en hidratos

**Qué mirar.** La comida entra por el intestino y las incretinas suben al páncreas: sale mucha insulina y baja el glucagón. El hígado casi cierra los dos grifos, el músculo abre una puerta más y la grasa suelta menos ácidos grasos. La glucosa sube un poco, sin llegar a la raya del riñón: no hay glucosa en la orina. El mapa dice «Hiperglucemia sin cetosis»: aquí es la subida normal tras comer. Cambia a «Días»: la comida ya no está.

**La fisiología.** La glucosa de la comida y las hormonas del intestino suben la insulina. El hígado deja de soltar glucosa y guarda glucógeno; el músculo capta más y la grasa deja de soltar ácidos grasos. La glucosa sube un poco, sin llegar al umbral del riñón, y vuelve.

### 3 · Ayuno (cetosis fisiológica)

**Qué mirar.** En días de ayuno el depósito de glucógeno se queda casi vacío (vacío del todo en «Estado estable») y el engranaje sostiene la glucosa: la glucemia no baja. La insulina baja («↓» en el rótulo de la grasa), la grasa suelta ácidos grasos y el matraz saca cetonas. El punto sube a la cetosis, pero el tronco no vira a violeta: el bicarbonato es normal. Es una cetosis fisiológica. Compara con el caso 4.

**La fisiología.** Sin comer, la insulina baja. El hígado vacía el glucógeno en dos o tres días y sostiene la glucosa con la gluconeogénesis. La grasa se rompe y el hígado hace cuerpos cetónicos, que el cerebro aprovecha. La glucosa se mantiene normal o algo baja y la sangre no se acidifica: es una cetosis fisiológica.

### 4 · Diabetes tipo 1 sin insulina: hacia la cetoacidosis

**Qué mirar.** Sin células β no sale insulina: no hay llaves en el hígado, la grasa ni el músculo. El músculo cierra una puerta, el hígado acelera la fábrica y la grasa suelta ácidos grasos que el hígado convierte en cetonas. La glucosa rebosa por el riñón (más gotas de orina, con glucosa) y la sangre se acidifica: cetoacidosis. El glucagón sube: nada lo frena. Cambia a «Minutos»: el matraz ya trabaja («cetonas ↑↑» en el hígado) y la sangre aún no tiene cetonas.

**La fisiología.** Sin insulina, el hígado suelta glucosa sin freno y el músculo no la capta; el glucagón, sin la célula β al lado, no se frena. La grasa se rompe sin control y las cetonas se acumulan y acidifican la sangre. La glucosa pasa a la orina y arrastra agua: mucha orina y mucha sed.

### 5 · Insulina residual

**Qué mirar.** Queda la mitad de las células β. La glucosa sube, pero la grasa sigue casi frenada (ácidos grasos «↑» por poco): para eso basta poca insulina, y casi no hay cetonas. Por eso la diabetes que conserva algo de célula β casi no hace cetosis. Compara con el caso 4.

**La fisiología.** Para frenar la grasa basta mucha menos insulina que para mover la glucosa. Por eso, con algo de célula β, sube la glucosa y no las cetonas.

### 6 · Resistencia a la insulina compensada (prediabetes)

**Qué mirar.** Las llaves están (la insulina sube), pero hay rayado: el músculo abre menos puertas. El páncreas compensa fabricando más: la glucosa sube poco («↑») a costa de una insulina alta. Mira el péptido C: alto. La grasa sigue frenada (ácidos grasos «=»).

**La fisiología.** El músculo, el hígado y la grasa responden menos a la insulina. Mientras la célula β aguanta, la insulina alta compensa el hígado y la grasa, pero no del todo el músculo.

### 7 · Diabetes tipo 2

**Qué mirar.** La resistencia ya no se compensa porque la célula β no alcanza. La insulina sale «=»: parece normal, pero es poca para esta resistencia (en el caso 6 estaba en «↑»). El engranaje del hígado gira de más y la glucosa en ayunas sube. Sin cetonas: la insulina que queda frena la grasa. En «Estado estable» sube la HbA1c. Compara con los casos 6 y 4.

**La fisiología.** La resistencia ya no se compensa porque la célula β no alcanza. La insulina está normal o alta, pero es poca para lo que hace falta; el glucagón no se frena como debería y el hígado suelta glucosa de más. No hay cetosis: la insulina que queda frena la grasa.

### 8 · Diabetes tipo 2 tras una comida

**Qué mirar.** La misma comida del caso 2 en la diabetes tipo 2: sale insulina («↑↑», como en el sano), pero el músculo no abre más puertas. La glucosa sube mucho, pasa la raya del riñón y aparece glucosa en la orina, con más orina. Compara con el caso 2.

**La fisiología.** La misma comida sube mucho más la glucosa: sale insulina, pero es poca para esa glucosa y el músculo responde poco. Al pasar el umbral del riñón, hay glucosa en la orina.

### 9 · Estrés agudo en una persona sana

**Qué mirar.** La adrenalina (rayos de la suprarrenal) saca glucosa del hígado y rompe grasa; el lactato sube. La insulina no sube con la glucosa («=»): la adrenalina la frena. Las cetonas casi no suben: la insulina que queda frena el matraz. En «Minutos» el cortisol aún no actúa (reloj); cambia a «Días»: se suma y la glucosa sube algo más, sin cambiar de flecha. La HbA1c no se mueve: es hiperglucemia de estrés, no diabetes. No mires este caso en «Estado estable»: un estrés agudo no dura meses.

**La fisiología.** La adrenalina saca glucosa del hígado, frena la insulina y rompe grasa; en horas se suma el cortisol. La glucosa sube y el lactato también; las cetonas casi no suben: la insulina que queda frena la cetogénesis. Cuando pasa el estrés, se corrige sola, y la HbA1c no se ha movido.

### 10 · Estrés agudo en la tipo 2 (una infección)

**Qué mirar.** En la diabetes tipo 2, la infección sube la glucosa mucho más que en el sano (caso 9): pasa la raya del riñón y hay más orina. En «Días» aparece algo de cetosis, pero el bicarbonato no baja: hiperglucemia con cetosis, sin acidosis. Lejos de la cetoacidosis de la diabetes tipo 1 (caso 11).

**La fisiología.** En la tipo 2, la adrenalina y el cortisol de una infección suben la glucosa mucho más que en el sano. Puede aparecer algo de cetosis, lejos de la de la tipo 1; lo típico es la glucosa muy alta con mucha orina.

### 11 · Diabetes tipo 1 con una infección

**Qué mirar.** La infección en la diabetes tipo 1: a la falta de insulina se suman la adrenalina y el cortisol. En «Días», la glucosa sube mucho, la grasa se rompe sin freno y las cetonas acidifican la sangre: cetoacidosis. La infección es su desencadenante más frecuente. Compara con el caso 10.

**La fisiología.** Una infección en la diabetes tipo 1 suma las hormonas de estrés a la falta de insulina. Es el desencadenante más frecuente de la cetoacidosis.

### 12 · Corticoides en una persona sana

**Qué mirar.** El cortisol (puntos de la suprarrenal) hace que el músculo responda menos a la insulina y empuja al hígado a fabricar glucosa. En el sano, el páncreas lo compensa con más insulina: el engranaje casi no cambia, la glucosa sube poco y el glucógeno se llena. Se ve desde «Días».

**La fisiología.** El cortisol hace que el músculo responda menos a la insulina y empuja al hígado a fabricar más glucosa. En el sano, el páncreas lo compensa con más insulina, que frena el hígado.

### 13 · Corticoides con resistencia (diabetes esteroidea)

**Qué mirar.** Con resistencia de base, el páncreas fabrica aún más insulina que en el caso 12 y no alcanza: la glucosa sube mucho, el engranaje gira de más y aparece algo de glucosa en la orina. Es la diabetes esteroidea. Compara con el caso 12.

**La fisiología.** Si ya había resistencia, la insulina de más no alcanza para compensar los corticoides y aparece la diabetes esteroidea.

### 14 · Diabetes tipo 2 con enfermedad renal

**Qué mirar.** El riñón enfermo filtra menos (glomérulos apagados) y elimina menos insulina y péptido C: suben sin que el páncreas fabrique más (en el rótulo del páncreas la insulina sigue en «=»). Antes de leerlos, mira la creatinina. Con enfermedad renal la HbA1c puede engañar; el simulador no lo enseña. Compara con el caso 7. Solo en «Estado estable».

**La fisiología.** La insulina y el péptido C se eliminan en parte por el riñón. Con el riñón enfermo duran más en la sangre: suben sin que el páncreas fabrique más.

### 15 · Control: enfermedad renal sola

**Qué mirar.** La enfermedad renal sola apenas mueve la glucosa, pero sube el péptido C sin que el páncreas fabrique más (el riñón lo elimina menos). La creatinina lo delata.

**La fisiología.** El péptido C se elimina por el riñón: con la enfermedad renal sube aunque el páncreas fabrique lo mismo. La glucosa apenas cambia.

### 16 · La tipo 1 con insulina basal

**Qué mirar.** La tipo 1 del caso 4 con su insulina basal. Mira el islote: sigue sin hexágonos y el péptido C, en el fondo. La insulina entra por la jeringa, bajo el páncreas, y vuelven las llaves al hígado, la grasa y el músculo. La glucosa, las cetonas y la HbA1c vuelven a lo normal y el punto vuelve a la cruz del mapa. Compara con el caso 4.

**El tratamiento.** La insulina inyectada repone la que la célula β ya no fabrica: la glucosa, las cetonas y la HbA1c vuelven a lo normal. El péptido C sigue en el fondo: la insulina no es propia.

### 17 · Comer sin el bolo

**Qué mirar.** En «Horas», la tipo 1 del caso 16 come sin ponerse el bolo. El intestino mete glucosa, pero el islote no responde: la insulina y el péptido C se quedan como estaban. La glucosa sube mucho («↑↑»), pasa la raya del riñón y aparece glucosa en la orina. Compara con el caso 18.

**El tratamiento.** Sin célula β, la comida no saca insulina propia: la glucosa de la comida se queda en la sangre y rebosa por el riñón. La basal cubre las horas entre comidas, no la comida.

### 18 · Comer con el bolo

**Qué mirar.** La misma comida con el bolo de insulina rápida. Las llaves aumentan sin que el islote suelte nada (el péptido C sigue en el fondo): el músculo abre puertas, el hígado cierra los grifos y la glucosa sube como en una persona sana tras comer. Compara con el caso 17.

**El tratamiento.** El bolo de insulina rápida pone la insulina que la comida pedía: la glucosa sube como en una persona sana tras comer. El péptido C sigue en el fondo.

### 19 · El bolo sin comer: hipoglucemia

**Qué mirar.** El bolo sin comer. La insulina inyectada sigue actuando aunque la glucosa baje, y sin célula β el glucagón no sube sobre su partida: fallan las dos primeras defensas. Solo sube la adrenalina (rayos de la suprarrenal). Sale el aviso de hipoglucemia importante. Compara con el caso 20, el mismo bolo en una persona sana.

**El tratamiento.** La insulina inyectada no baja cuando baja la glucosa y, sin célula β, el glucagón no sube: la primera y la segunda defensa fallan. Solo queda la adrenalina.

### 20 · El sano con la misma dosis

**Qué mirar.** El mismo bolo en una persona sin diabetes. La glucosa baja menos que en el caso 19: el páncreas deja de soltar insulina (el péptido C baja) y el glucagón sube. Sale el aviso «Hipoglucemia», no «Hipoglucemia importante».

**El tratamiento.** El mismo bolo en una persona sin diabetes: el páncreas deja de soltar insulina (el péptido C baja) y el glucagón sube. La glucosa baja menos que en el caso 19.

### 21 · Glucosa por boca

**Qué mirar.** La hipoglucemia del caso 19 con glucosa por boca. Con una toma de 15 g (media rueda) la glucosa sube y el aviso pasa a «Hipoglucemia»: sigue baja, se vuelve a medir y se repite. Sube la glucosa oral al 100 % (dos tomas): sale de la hipoglucemia. Después, algo de comer.

**El tratamiento.** La regla de los 15: una toma de 15 g saca la glucosa del grado importante, pero con este bolo no basta; se vuelve a medir y se repite. Con dos, sale de la hipoglucemia.

### 22 · Glucagón de rescate

**Qué mirar.** El glucagón de rescate. Mira el hígado: el grifo del glucógeno se abre del todo. Con un bolo menor (22a) la glucosa sale de la hipoglucemia. Sube la insulina rápida al 40 %, el bolo del caso 19 (22b): la glucosa sube, pero sigue baja; con mucha insulina actuando, el glucagón se queda corto. En el simulador una dosis gasta mucho depósito («↓↓»); en la persona, solo una parte. Después, comer.

**El tratamiento.** El glucagón saca glucosa del glucógeno del hígado y resuelve la hipoglucemia. Con mucha insulina actuando se queda corto: sube la glucosa, pero sigue baja. Después, comer: el efecto se agota.

### 23 · Glucagón con el depósito vacío

**Qué mirar.** La tipo 1 que lleva días comiendo poco: el depósito de glucógeno está vacío (aviso «glucógeno vacío»). El glucagón de rescate no tiene de dónde sacar: la glucosa queda igual que sin él y sigue el aviso de hipoglucemia importante. Hace falta glucosa. Compara con el caso 22.

**El tratamiento.** Tras días comiendo poco el glucógeno está vacío: el glucagón no tiene de dónde sacar glucosa y no hace nada. Hace falta glucosa.

### 24 · Cetoacidosis: la insulina

**Qué mirar.** En «Horas», desde la cetoacidosis de unos días (partida aguda), con insulina rápida. Vuelven llaves, aunque todavía menos que en el sano, la grasa se cierra y bajan las cetonas y la glucosa; el bicarbonato vuelve y el tronco deja de ser violeta. El potasio, que estaba alto, baja al entrar en las células. En el simulador las cetonas y la glucosa bajan a la vez; en el paciente las cetonas tardan horas más, y el tratamiento se guía por ellas.

**El tratamiento.** La insulina cierra la grasa y el hígado: bajan las cetonas y la glucosa, y el bicarbonato vuelve. El potasio, que estaba alto, baja al entrar en las células. En el simulador las cetonas y la glucosa bajan a la vez; en el paciente las cetonas tardan horas más.

### 25 · … y la glucosa por vena

**Qué mirar.** La cetoacidosis con más insulina (100 %) y glucosa por vena. En el paciente las cetonas tardan más que la glucosa: la insulina tiene que seguir cuando la glucosa ya es normal, y esa insulina es más de la que la glucosa aguanta sola. Quita la glucosa por vena: hipoglucemia importante. Con ella se sigue con la insulina sin hipoglucemia. El potasio baja: en el hospital se vigila.

**El tratamiento.** En el paciente las cetonas tardan más que la glucosa: la insulina tiene que seguir cuando la glucosa ya es normal. Sin glucosa por vena, hipoglucemia; con ella, se sigue con la insulina.

### 26 · Glucosa sin insulina en la cetoacidosis

**Qué mirar.** El error: glucosa por vena sin insulina. La glucosa sube aún más, y las cetonas, el bicarbonato y el aviso de cetoacidosis siguen como sin tratar: lo que cierra la cetogénesis es la insulina.

**El tratamiento.** El error: glucosa sin insulina. La glucosa sube más y las cetonas y el bicarbonato siguen igual: lo que cierra la cetogénesis es la insulina.

### 27 · Tipo 2 con metformina

**Qué mirar.** La diabetes tipo 2 del caso 7 con metformina. El engranaje del hígado gira menos: la glucosa y la HbA1c bajan sin que suba la insulina, y sin hipoglucemia. A dosis normales el lactato no sube. Compara con el caso 7.

**El tratamiento.** La metformina frena la fábrica de glucosa del hígado: la glucosa y la HbA1c bajan sin subir la insulina. A dosis normales el lactato no sube.

### 28 · Metformina, riñón y un segundo golpe

**Qué mirar.** Metformina con el riñón enfermo (28a): el lactato sube («↑»), pero el bicarbonato no baja. Pasa a «Horas» y sube el estrés agudo a +1, una infección grave que empieza (28b): el lactato sube más y el bicarbonato baja: es la acidosis láctica, rara, que pide el riñón enfermo y un segundo golpe. No es cetoacidosis: el mapa no dibuja el anillo. Quita la metformina (28c) o la enfermedad renal (28d): el bicarbonato no baja. La HbA1c es la del paciente: en «Horas» la infección empieza ahora.

**El tratamiento.** Con el riñón enfermo la metformina se acumula y el lactato sube. La acidosis láctica pide además un segundo golpe, como una infección grave: entonces el bicarbonato baja. Es rara.

### 29 · Tipo 2 con sulfonilurea

**Qué mirar.** La diabetes tipo 2 con sulfonilurea: el islote suelta más insulina («↑↑» en el páncreas) y el péptido C sube con ella. La glucosa baja. Compara con el caso 30.

**El tratamiento.** La sulfonilurea hace que la célula β suelte más insulina: suben la insulina y el péptido C, y la glucosa baja.

### 30 · Tipo 2 con insulina basal

**Qué mirar.** La misma diabetes tipo 2 con insulina basal: la glucosa baja como con la sulfonilurea y la insulina sube también, pero el péptido C no sube («=»): la insulina de más es inyectada. El péptido C separa la insulina propia de la inyectada. Compara con el caso 29.

**El tratamiento.** La glucosa baja como con la sulfonilurea, pero la insulina de más es inyectada: sube la insulina y el péptido C no. Es lo que separa la insulina propia de la inyectada.

### 31 · La hipoglucemia de la sulfonilurea

**Qué mirar.** Una persona mayor con enfermedad renal que lleva semanas comiendo poco, con sulfonilurea. El islote sigue soltando insulina aunque la glucosa baje: hipoglucemia con el péptido C alto. El glucagón no responde: lo frena la insulina del propio islote. El depósito está vacío (aviso «glucógeno vacío»). Compara con el caso 42: la misma sulfonilurea en una persona sana.

**El tratamiento.** Una persona mayor con enfermedad renal que lleva semanas comiendo poco: la sulfonilurea sigue soltando insulina aunque la glucosa baje. El péptido C está alto y el glucagón no responde: lo frena la insulina del propio islote.

### 32 · Sulfonilurea sin célula β

**Qué mirar.** La sulfonilurea en la tipo 1: sin células β no hay a quién estimular. Todo es como en el caso 4: cetoacidosis.

**El tratamiento.** Sin célula β la sulfonilurea no tiene a quién estimular: la tipo 1 sigue en cetoacidosis, como en el caso 4.

### 33 · GLP-1 y la comida

**Qué mirar.** En «Horas», la comida de la tipo 2 con el agonista de GLP-1. La glucosa sube mucho menos que con la misma comida sin él, con casi la misma insulina: frena el glucagón (triángulos del islote) y vacía el estómago más despacio. Pasa menos glucosa a la orina.

**El tratamiento.** El agonista de GLP-1 vacía el estómago más despacio, frena el glucagón y potencia la insulina de la comida: casi la misma insulina con mucha menos glucosa.

### 34 · Tipo 2 con GLP-1

**Qué mirar.** La diabetes tipo 2 con el agonista de GLP-1, en ayunas. Baja el glucagón y el hígado suelta algo menos glucosa; la insulina casi no cambia: lo que potencia es la insulina de la comida (caso 33). La glucosa y la HbA1c bajan algo, sin hipoglucemia. En los pacientes bajan más: el simulador solo cuenta la glucosa de ayunas, y este fármaco actúa sobre todo después de comer. Compara con el caso 7.

**El tratamiento.** En ayunas, en el simulador, el agonista de GLP-1 solo frena el glucagón: el hígado suelta algo menos glucosa. Su efecto mayor está en la comida (caso 33).

### 35 · Tipo 2 con iSGLT2

**Qué mirar.** La diabetes tipo 2 con iSGLT2. Mira el riñón: sale glucosa a la orina. La glucosa y la HbA1c bajan sin subir la insulina; el glucagón y la producción del hígado suben algo para compensar. Compara con el caso 7 y con el 36.

**El tratamiento.** El iSGLT2 saca glucosa por la orina: la glucosa baja sin subir la insulina. El glucagón y la producción del hígado suben algo para compensar.

### 36 · iSGLT2 con enfermedad renal

**Qué mirar.** El iSGLT2 con el riñón enfermo (glomérulos apagados): se filtra menos glucosa, sale menos por la orina y la glucosa baja menos que en el caso 35. Compara con el caso 14.

**El tratamiento.** El iSGLT2 saca la glucosa que se filtra: con el riñón enfermo se filtra menos y baja menos la glucosa.

### 37 · Cetoacidosis euglucémica en la tipo 1

**Qué mirar.** La tipo 1 con poca insulina y un iSGLT2: cetoacidosis (el tronco vira a violeta) con la glucosa poco alta. Sale el aviso de cetoacidosis sin la glucosa muy alta. Quita el iSGLT2: con la misma insulina, las cetonas son las mismas y la glucosa, mucho más alta. En la tipo 1 el iSGLT2 no sube las cetonas: tapa la glucosa, que deja de avisar.

**El tratamiento.** Con poca insulina hay cetoacidosis, con y sin el iSGLT2; lo que el iSGLT2 cambia es la glucosa, que sale por la orina y deja de avisar. Por este riesgo, en Europa se retiró la indicación de la dapagliflozina en la tipo 1.

### 38 · iSGLT2 y unos días sin comer

**Qué mirar.** En «Días», la tipo 2 con un iSGLT2 que deja de comer. La insulina cae, la grasa se rompe y suben las cetonas con la glucosa casi normal: sale el aviso de cetosis con un iSGLT2 (38a). Sube el déficit de insulina a +0,5, menos reserva de célula β (38b): cetoacidosis con la glucosa poco alta. Quita el iSGLT2: con el mismo ayuno hay cetosis, pero la sangre no se acidifica. El depósito está vacío (aviso «glucógeno vacío»).

**El tratamiento.** Sin comer y con el iSGLT2, la glucosa baja, baja la insulina y sube el glucagón: la grasa se rompe y suben las cetonas con la glucosa casi normal. Con poca célula β, cetoacidosis.

### 39 · Control: sano con iSGLT2

**Qué mirar.** Control: el iSGLT2 en una persona sana. Sale glucosa por la orina con la glucosa normal y no hay hipoglucemia: cuando la glucosa baja, se filtra menos y deja de sacarla. Las cetonas apenas se mueven.

**El tratamiento.** Glucosa en la orina con la glucosa normal. Cuando la glucosa baja se filtra menos y el iSGLT2 deja de sacarla: solo no da hipoglucemia.

### 40 · Control: sano con metformina

**Qué mirar.** Control: la metformina en una persona sana. La glucosa apenas baja y no hay hipoglucemia: no sube la insulina. El lactato no sube.

**El tratamiento.** Sin diabetes, la metformina apenas mueve la glucosa: no sube la insulina y no da hipoglucemia.

### 41 · Control: sano con GLP-1

**Qué mirar.** Control: el agonista de GLP-1 en una persona sana en ayunas. Baja el glucagón; la glucosa apenas se mueve: por sí solo no da hipoglucemia.

**El tratamiento.** En ayunas, sin comida que potenciar, el agonista de GLP-1 no da hipoglucemia.

### 42 · ¿Insulina inyectada o sulfonilurea?

**Qué mirar.** Las dos dan una hipoglucemia a una persona sin diabetes. Con la sulfonilurea, el islote suelta insulina y el péptido C sube. Quita la sulfonilurea y pon la insulina basal al 40 %: las llaves suben sin el islote y el péptido C baja; el páncreas deja de soltar la suya. Es la pista de la hipoglucemia «que no cuadra».

**El tratamiento.** Las dos dan hipoglucemia a una persona sin diabetes. El péptido C las separa: alto con la sulfonilurea (insulina propia), bajo con la insulina inyectada.

### 43 · Insulina y enfermedad renal

**Qué mirar.** La tipo 1 del caso 16 con enfermedad renal. La misma dosis de insulina da más insulina en la sangre (el riñón la elimina menos) y la glucosa baja algo más. Con enfermedad renal la dosis se ajusta. Compara con el caso 16.

**El tratamiento.** El riñón enfermo aclara menos la insulina: con la misma dosis hay más insulina y la glucosa baja más. Con enfermedad renal, la dosis se ajusta.

### 44 · Días de enfermedad con la insulina

**Qué mirar.** En «Horas», una infección con fiebre que empieza en la tipo 1 tratada. Con la insulina de siempre (44a), la glucosa y las cetonas suben, sin acidosis todavía: hay que medir las cetonas, y con cetonas altas no se hace ejercicio. Añade insulina rápida al 20 %, un suplemento (44c): la glucosa y las cetonas bajan. Ahora quítalo, elige la partida «Desde hace unos días» y baja la basal al 50 % (44b): lleva días poniéndose menos «porque no come», y con la infección hay cetoacidosis. En los días de enfermedad la insulina no se baja ni se deja.

**El tratamiento.** Una infección en la tipo 1: con la insulina de siempre, la glucosa y las cetonas suben; con un suplemento de insulina rápida, se controla; si llevaba días poniéndose menos, cetoacidosis. En los días de enfermedad la insulina no se baja ni se deja.

### 45 · El sano en una sesión moderada

**Qué mirar.** La sesión moderada en el sano. Mira el músculo: capta mucha más glucosa. Y la glucosa no se mueve: la insulina y el péptido C bajan (la adrenalina frena la célula β), el glucagón sube algo y el hígado produce lo que el músculo gasta. Pasa a «Al terminar»: casi igual. Compáralo con el caso 48.

**La fisiología.** El músculo que trabaja capta mucha más glucosa, pero la glucosa no se mueve: la adrenalina frena la célula β (la insulina baja), el glucagón sube algo y el hígado produce lo que el músculo gasta. Es la primera defensa del sano.

### 46 · El sano en una sesión vigorosa (y suave)

**Qué mirar.** El sano en una sesión vigorosa. El lactato sube mucho y el bicarbonato baja algo: es la acidez del esfuerzo, sin cetonas (el mapa no dice cetoacidosis). Baja la rueda a suave (46b): casi nada salvo la captación.

**La fisiología.** Con el esfuerzo vigoroso el lactato sube deprisa y baja algo el bicarbonato: es la acidez del esfuerzo, no una cetoacidosis (las cetonas no se mueven). La glucosa del sano sigue en su sitio.

### 47 · La tipo 2 en una sesión moderada

**Qué mirar.** La tipo 2 en una sesión moderada. El músculo capta por su propia vía, aunque la insulina le funcione mal: la glucosa baja. Pasa a «Al terminar»: sigue algo más baja. Sin insulina ni sulfonilurea, no hay hipoglucemia.

**La fisiología.** El músculo que se contrae capta glucosa por su propia vía, aunque la insulina le funcione mal: la glucosa de la tipo 2 baja con la sesión y sigue algo más baja al terminar. Sin insulina ni sulfonilurea no llega a la hipoglucemia.

### 48 · La tipo 1 con su basal: hipoglucemia del ejercicio

**Qué mirar.** La tipo 1 con su basal en la sesión moderada. En «Antes» sale una nota: con insulina, empieza por debajo de lo recomendado. «Durante»: la insulina no baja (es inyectada) y la glucosa cae a la hipoglucemia; el glucagón sube por la adrenalina, sin bastar. «Al terminar»: no ha vuelto a su sitio, y sale la nota de las horas siguientes. Sube la rueda a intensa (48c): hipoglucemia también al terminar. Compáralo con el caso 45.

**El tratamiento.** La insulina inyectada no baja cuando el músculo empieza a captar: la glucosa cae y llega a la hipoglucemia. El glucagón sube por la adrenalina, pero no basta. Al terminar no ha vuelto a su sitio (el músculo rellena su glucógeno) y, con más intensidad, sigue en hipoglucemia. Empezaba por debajo de lo recomendado.

### 49 · La corrección antes de entrenar

**Qué mirar.** Tenía la glucosa alta y se puso una corrección. En «Antes» está normal: la corrección ha hecho su trabajo, y sale la nota: con esa insulina todavía actuando, empieza por debajo de lo recomendado. Pasa a «Durante»: llega la hipoglucemia, y sigue al terminar. Con hidratos antes no llega (caso 51).

**El tratamiento.** Tenía la glucosa alta y se puso una corrección: al llegar a la sala ya está normal. Con la sesión, la insulina de la corrección sigue actuando y el músculo capta además por su cuenta: hipoglucemia durante y al terminar.

### 50 · Entrenar después de comer: el bolo de siempre o la mitad

**Qué mirar.** Una comida ligera con su bolo de siempre (50a). En «Antes» la glucosa está bien; en «Durante», hipoglucemia. Baja la insulina rápida al 15 %, la mitad (50b): llega algo alta y la sesión la deja normal. Quien entrena después de comer suele bajar el bolo; cuánto, lo dice su equipo.

**El tratamiento.** Una comida ligera con su bolo de siempre deja la glucosa bien al llegar; con la sesión, la insulina del bolo y la contracción del músculo suman y llega la hipoglucemia. Con medio bolo la glucosa llega algo alta y la sesión la deja normal: quien entrena después de comer suele tener que bajar el bolo de esa comida, y es su equipo quien dice cuánto.

### 51 · 15 g de hidratos antes de empezar

**Qué mirar.** La tipo 1 del caso 48 con 15 g de hidratos antes. En «Antes» la glucosa está algo alta; en «Durante» la sesión la gasta y no llega a la hipoglucemia.

**El tratamiento.** La misma persona del caso 48 con 15 g de hidratos antes: empieza algo alta, la sesión gasta esa glucosa y no llega a la hipoglucemia.

### 52 · Con poca insulina y cetosis, el ejercicio sube la glucosa

**Qué mirar.** La tipo 1 con poca insulina: en reposo, glucosa alta y cetonas (sale el aviso de no empezar). Pasa a «Durante» para ver por qué: la glucosa no baja, sube un poco, y la grasa se rompe más. Mira el músculo: se contrae y no capta más. Baja la insulina basal al 30 % (52b): ya es una cetoacidosis, una urgencia.

**El tratamiento.** Con poca insulina al empezar (las cetonas ya están altas), el ejercicio no baja la glucosa: la sube un poco, y la grasa se rompe más. Es la otra cara del caso 48 y la razón de no empezar con cetonas. En el simulador las cetonas no se mueven durante la sesión; en las personas suben después.

### 53 · La sulfonilurea en la sesión

**Qué mirar.** La tipo 2 con sulfonilurea en la sesión. La célula β sigue soltando insulina: baja algo, pero se queda alta, y la glucosa queda más baja que en el caso 47: de alta a normal. Sube la enfermedad renal a +1 y baja la resistencia a +0,6 (53b): la sulfonilurea se acumula y llega la hipoglucemia.

**El tratamiento.** La sulfonilurea hace que la célula β siga soltando insulina: con la sesión baja algo, pero se queda alta, y la glucosa queda más baja que en el caso 47: de alta a normal. Con el riñón enfermo la sulfonilurea se acumula y la sesión llega a la hipoglucemia.

### 54 · La metformina no da hipoglucemia en la sesión

**Qué mirar.** La tipo 2 con metformina: la glucosa baja con la sesión y no llega a la hipoglucemia. Baja la resistencia a +0,6 y añade el agonista de GLP-1 y el iSGLT2 al 100 % (54b): tampoco con la sesión moderada.

**El tratamiento.** Sin insulina ni sulfonilurea la sesión baja la glucosa y no llega a la hipoglucemia: la célula β frena su insulina como en el sano. Con varios fármacos a la vez y esfuerzos más intensos, el simulador la exagera.

### 55 · Andar después de comer

**Qué mirar.** La tipo 2 después de una comida grande, andando a buen paso. Compara «Antes» y «Durante»: baja el pico, no lo hace desaparecer. Baja la rueda a suave, un paseo tranquilo: baja la mitad. Quita el déficit y la resistencia, el sano (55b): la sesión casi no cambia nada.

**La fisiología.** La tipo 2 después de una comida grande: andar a buen paso baja el pico de la glucosa. No lo hace desaparecer, pero el músculo se lleva una parte de la comida.

### 56 · La tipo 1 con su basal en ayunas: cetonas sin glucosa alta

**Qué mirar.** La tipo 1 con su basal tras días sin comer: glucosa normal, cetonas altas. Sale el aviso de no empezar: con cetonas no se entrena, esté como esté la glucosa. En el paciente las cetonas no se ven: hay que medirlas. Compáralo con el caso 60: las mismas cetonas en una persona sana, sin aviso.

**El tratamiento.** Tras un ayuno largo, la tipo 1 con su insulina tiene cetonas altas aunque la glucosa sea normal: con cetonas no se entrena, esté como esté la glucosa. En el simulador las cetonas del ayuno frenan además la captación del músculo como si faltara insulina: es un límite.

### 57 · El entrenamiento en la tipo 2

**Qué mirar.** La tipo 2 entrenada, en estado estable. Compara con el caso 7: la glucosa y la HbA1c bajan con algo menos de insulina.

**La fisiología.** Tras semanas de entrenamiento el músculo responde mejor a la insulina: la glucosa y la HbA1c de la tipo 2 bajan con algo menos de insulina.

### 58 · El entrenamiento en la tipo 1 con la misma insulina

**Qué mirar.** La tipo 1 con su basal, entrenada. En «Antes» está más baja que en el caso 48 y en «Durante» baja más: con la misma insulina le sobra. Quien entrena suele necesitar menos.

**El tratamiento.** Entrenada, la misma insulina basal le sobra: en reposo está más baja que en el caso 48 y en la sesión baja más. Quien se pone insulina y empieza a entrenar suele necesitar menos.

### 59 · Días de enfermedad: no es día de ejercicio

**Qué mirar.** La tipo 1 con su basal y una infección: glucosa alta y cetonas en reposo. Sale el aviso de no empezar. Con la sesión la glucosa no baja. No es día de ejercicio.

**El tratamiento.** Con una infección, la misma insulina no basta: glucosa alta y cetonas. Con la sesión la glucosa no baja. No es día de ejercicio. El estrés va en estado estable: la HbA1c es la de una infección que durara meses (límite).

### 60 · El sano en ayunas

**Qué mirar.** El sano tras días sin comer: cetonas del ayuno, sin aviso (no hay diabetes). Con la sesión la glucosa no baja. Mira el músculo: se contrae, pero casi no capta glucosa; en ayunas tira de la grasa y de las cetonas.

**La fisiología.** Las cetonas del ayuno no son una cetosis por falta de insulina: sin diabetes no hay aviso, y la glucosa no se mueve con la sesión.

## Textos de la vista y de la interfaz

- **Subtítulo:** Simulador de la glucemia: la insulina, el hígado, la grasa y las cetonas · modelo cualitativo
- **Cómo empezar:** Elige un caso en la cabecera o gira un mando de causa. Después cambia la escala de tiempo. «Minutos» enseña la primera hora: las hormonas y la comida. «Horas», las que siguen a una comida, a un bolo o a una hipoglucemia, con los tratamientos de la pestaña «Tratamientos». «Días», el glucógeno que se vacía y las cetonas que se acumulan. «Estado estable», semanas o meses: la HbA1c y el riñón enfermo. Mira dónde cae el punto en el mapa glucosa–cetonas. En la pestaña «Ejercicio», la sesión: antes, durante y al terminar.
- **Cómo leer la vista:** La sangre es el tronco del centro: los círculos son glucosa y los rombos, cetonas; si se acidifica, vira a violeta. El hígado suelta glucosa por dos grifos: uno sale del depósito de glucógeno y otro de la fábrica (la gluconeogénesis, el engranaje). Con la grasa que le llega hace cetonas (el matraz). El islote del páncreas suelta insulina (hexágonos) y glucagón (triángulos). La insulina es la llave que abre las puertas del músculo; si hay resistencia (rayado), las llaves están y las puertas no se abren. El riñón es un rebosadero: por encima de la raya ámbar, la glucosa pasa a la orina. Los hematíes llevan los gránulos de la HbA1c. El reloj marca lo que en esta escala todavía no se mueve. En los rótulos, «insulina» es la que sale del islote en el páncreas y la que llega a los tejidos en la grasa; «cetonas» es lo que fabrica el hígado en su rótulo y lo que hay en la sangre en el de arriba. Con la pausa, o con las animaciones reducidas, todo se lee igual sin movimiento.
- **Nota bajo la vista:** **Cetosis no es cetoacidosis.** El ayuno también hace cetonas y la sangre no se acidifica: lo que las separa es el bicarbonato. Las flechas son cualitativas: no son cifras de la analítica.
- **Lo que muestra la vista:** Depósito de glucógeno (glucógeno) · Grifos del hígado (producción hepática) · Matraz del hígado (cetogénesis) · Hexágonos del islote (secreción de insulina) · Triángulos del islote (glucagón) · Llaves de los tejidos (insulina) · Puertas del músculo (captación muscular) · Gota y ácidos grasos (lipólisis) · Rebose y orina (glucosuria) · Glomérulos (TFG) · Rayos de la suprarrenal (adrenalina) · Puntos de la suprarrenal (cortisol) · Círculos de la sangre (glucemia) · Rombos de la sangre (cetonas) · Gránulos de los hematíes (HbA1c)
- **Preguntas de la hoja de trabajo:**
  1. ¿Falta insulina, no hace efecto o las dos cosas? ¿En qué se nota en el péptido C y en la insulina?
  2. ¿Hay cetosis? ¿Es fisiológica (ayuno) o una cetoacidosis? ¿Qué te lo dice el bicarbonato?
  3. ¿Qué vigilarías en la consulta de fisioterapia (síntomas de glucosa muy alta: sed y orina abundante) y cuándo avisarías al médico?
- **Nota bajo el dibujo (minutos):** Minutos: la primera hora. Se mueven las hormonas y la glucosa. El glucógeno, el cortisol y la HbA1c todavía no (reloj); las cetonas de la sangre, tampoco.
- **Nota bajo el dibujo (dias):** Días: de uno a tres días. El glucógeno se vacía o se llena y las cetonas se acumulan; la HbA1c todavía no se mueve (reloj).
- **Nota bajo el dibujo (estable):** Estado estable: semanas o meses. Solo aquí se mueve la HbA1c (gránulos en los hematíes) y actúa la enfermedad renal.
- **Nota bajo el dibujo (horas):** Horas: las que siguen a una comida, a un bolo, a una hipoglucemia o al primer tratamiento de una cetoacidosis. El dibujo es el final de esas horas, no una película. La HbA1c no se mueve (reloj).
- **Leyenda de formas:** glucosa · cetonas · insulina · glucagón · ácidos grasos · incretinas · resiste a la insulina · aún no se mueve · se inyecta (sin pasar por el islote)
- **Nota bajo el dibujo en la sesión (antes):** Antes de empezar: la glucosa de ahora, con la comida, el bolo o los hidratos que ya lleva. Es lo que marcaría el glucómetro al llegar. Las cetonas y el glucógeno son los de reposo.
- **Nota bajo el dibujo en la sesión (durante):** Durante la sesión: minutos de esfuerzo sobre el paciente en reposo. El hígado hace más cetonas con la grasa que le llega, pero las de la sangre no suben durante el esfuerzo. El glucógeno y la HbA1c no se mueven (reloj).
- **Nota bajo el dibujo en la sesión (despues):** Al terminar: las primeras horas. El músculo sigue captando para rellenar su glucógeno; la noche no está en el simulador.
- **Leyenda en un reto sin corregir (fase G8b, T1):** Reto sin corregir: el dibujo no enseña el déficit de insulina, la resistencia ni el ayuno.
- **Regla en el panel del reto (fase G8b, T2):** enunciado=>/tipo 2/.test(enunciado)?"El enunciado dice \xABdiabetes tipo 2\xBB: marca tambi\xE9n sus dos causas, resistencia a la insulina y d\xE9ficit de insulina.":/tipo 1/.test(enunciado)?"El enunciado dice \xABdiabetes tipo 1\xBB: marca tambi\xE9n su causa, d\xE9ficit de insulina.":void 0
- **Analítica fuera del estado estable** (hba1c): «—» y «solo en estable»
- **Aviso propio de tope (glucogeno, por abajo):** chip «glucógeno vacío»; texto: Glucógeno vacío: el hígado ya no tiene reserva; la glucosa sale de la gluconeogénesis.
- **Escala «Horas», nota con partida crónica:** Las horas tras una comida, un bolo o una hipoglucemia. La basal y los fármacos de cada día ya van en la partida
- **Escala «Horas», nota con partida aguda:** Desde hace unos días: un debut o una descompensación. La basal y los fármacos de cada día, también desde entonces
- **Interruptor de la partida:** Partida: Desde hace unos días (debut o descompensación) · Su día a día (estado estable). Ayuda: De dónde parte el paciente: su día a día, con sus tratamientos de siempre, o desde hace unos días (la cetoacidosis del debut o una descompensación). La HbA1c y la enfermedad renal no cambian en horas
- **Sueros fuera de «Horas»:** pastilla «solo en Horas»; nota del panel: La insulina rápida, el glucagón de rescate y la glucosa oral e intravenosa solo actúan en «Horas»: son de unas horas. En esta escala no hacen nada.
- **Tratamientos de base en «Horas» (fase G6c, J1):** pastilla «en la partida»
- **La comida y el estrés en «Horas» (fase G6c, J29):** pastilla «empieza ahora»

## Aviso de hipoglucemia (fase G6c)

- **Hipoglucemia importante** (glucemia desde -0,3, con insulinaBasal, insulinaRapida, sulfonilurea desde 0,15): Glucosa muy baja. Si está consciente y traga, glucosa ya, y no se le deja solo. Si está confuso, no puede tragar o pierde el conocimiento, es una hipoglucemia grave: nada por boca, de lado, glucagón si lo lleva y 112. Con una sulfonilurea puede repetirse durante horas.
- **Hipoglucemia** (glucemia desde -0,15, con insulinaBasal, insulinaRapida, sulfonilurea desde 0,15): Glucosa baja con un fármaco que la baja (insulina o sulfonilurea). Si está consciente y puede tragar: 15 g de glucosa, medir a los 15 minutos y repetir si sigue baja; después, algo de comer. No se empieza ni se sigue el ejercicio hasta que se recupere. Con muchos años de diabetes o hipoglucemias repetidas, los síntomas pueden faltar.
- **Hipoglucemia en la sesión** (en la sesión, grado hipoglucemia): Se para. Si está consciente y puede tragar: 15 g de glucosa, medir a los 15 minutos y repetir si sigue baja; después, algo de comer. Solo se vuelve a empezar, más suave y acompañado, si pasa de 90 mg/dL y se encuentra bien.
- **Hipoglucemia importante en la sesión** (en la sesión, grado importante): Se para y hoy no se sigue. Si está consciente y traga, glucosa ya, y no se le deja solo. Si está confuso, no puede tragar o pierde el conocimiento, es una hipoglucemia grave: nada por boca, de lado, glucagón si lo lleva y 112.

## Avisos de cetonas (fase G6c)

- **Cetosis con un iSGLT2** (cetosis-isglt2): Cetonas altas con un iSGLT2 y la glucosa casi normal. En el paciente no se ven: con náuseas, vómitos, dolor de barriga, cansancio que no es el suyo o respiración rápida hay que medirlas aunque la glucosa sea normal. Sin sesión hasta saberlo.
- **Cetoacidosis** (cetoacidosis): Cetoacidosis: cetonas muy altas y la sangre se acidifica. Es una urgencia; no es momento de ejercicio.
- **Cetoacidosis sin la glucosa muy alta** (euglucemica): Cetoacidosis sin la glucosa muy alta. Con un iSGLT2, o con poca insulina y sin comer, la glucosa no avisa: lo que manda son las cetonas. Es una urgencia.

## Avisos y notas de la sesión de ejercicio (fase G7c, revisados en la G7e)

- **Glucosa muy baja: hoy no hay sesión** (no empezar: glucosaMuyBaja): La glucosa está muy baja antes de empezar. Si está consciente y traga, glucosa ya, y no se le deja solo. Si está confuso, no puede tragar o pierde el conocimiento: nada por boca, de lado, glucagón si lo lleva y 112. Hoy no hay sesión, aunque se recupere.
- **Glucosa baja: no empezar todavía** (no empezar: glucosaBaja): La glucosa ya está baja antes de empezar. Primero 15 g de glucosa y medir a los 15 minutos; si sigue baja, se repite. No se empieza hasta que pase de 90 mg/dL (5,0 mmol/L), y hoy no entrena solo. Si hay síntomas y no se puede medir, se trata igual.
- **Glucosa alta con cetonas: no empezar** (no empezar: cetonasGlucosaAlta): Glucosa alta con cetonas: falta insulina. El ejercicio puede subir más la glucosa y las cetonas. Hoy no es día de ejercicio: que lo valore su equipo hoy. Si además tiene náuseas, vómitos, dolor de barriga o respira deprisa, puede ser una cetoacidosis: es una urgencia.
- **Cetonas altas: no empezar** (no empezar: cetonas): Cetonas altas aunque la glucosa no lo esté (días sin comer, un iSGLT2, poca insulina sin comer). En el paciente no se ven: hay que medirlas. Con cetonas no se entrena: que lo valore su equipo hoy.
- **Empieza por debajo de lo recomendado** (nota, «Antes» y «Durante»; deficitInsulina desde 0,5, glucemia de antes hasta 0,15): Lleva insulina y empieza por debajo de lo recomendado en la tipo 1 (126–180 mg/dL): unos 15 g de hidratos antes y medir durante.
- **Empieza por debajo de lo recomendado** (nota, «Antes» y «Durante»; los demás, glucemia de antes hasta 0,06): Lleva insulina o sulfonilurea y empieza por debajo de 100 mg/dL, lo mínimo recomendado en la tipo 2: unos 15 g de hidratos antes y medir durante.
- **La glucosa puede volver a bajar** (nota, «Al terminar»): La glucosa puede volver a bajar en las 12 horas siguientes, a menudo de noche; en la tipo 1, sobre todo entre 7 y 11 horas después y tras un esfuerzo más largo o intenso de lo habitual o por la tarde. El simulador no llega a esas horas. Que mida antes de dormir y, si está por debajo de 126 mg/dL, que tome hidratos.
- Ninguna de las tres notas sale con un aviso de «no empezar» ni con cetoacidosis en reposo (K7).
