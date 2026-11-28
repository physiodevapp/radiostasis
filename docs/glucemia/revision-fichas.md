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

> ⚠ Un error frecuente es pensar que la diabetes tipo 2 es falta de insulina. Son dos defectos: resistencia y una secreción que no alcanza. La insulina suele estar normal o alta, y el péptido C separa los tipos. Compara los casos 6 y 7 con el 4.

### C3 · Comida rica en hidratos

**Qué es.** Una comida con mucho almidón o azúcar. Solo actúa en «Minutos»: la primera hora tras comer.

**Qué hace.** Entra glucosa por el intestino y salen incretinas, que avisan al páncreas. Sube la insulina: el hígado casi deja de soltar glucosa, el músculo capta más y la grasa suelta menos ácidos grasos. En el sano la glucosa sube un poco. El glucógeno se llena después: en «Minutos» el depósito lleva el reloj.

**En este caso**

- Caso 2 (Tras una comida rica en hidratos): Sale mucha insulina («↑↑» en el páncreas; a los tejidos llega «↑») y el glucagón baja: el hígado casi cierra los dos grifos y el músculo abre una puerta más. La glucosa sube un poco, sin llegar al umbral del riñón.
- Caso 8 (Diabetes tipo 2 tras una comida): En la diabetes tipo 2, la misma comida sube mucho la glucosa: pasa el umbral del riñón y aparece glucosa en la orina.

> ⚠ Fuera de «Minutos» la comida no hace nada: en el dibujo, los bocados quedan en punteado. Las horas siguientes a la comida no están en el simulador.

### C4 · Ayuno

**Qué es.** Días sin comer. Actúa desde «Días» (+1: dos o tres días); en estado estable, semanas.

**Qué hace.** Baja la insulina; el glucagón apenas cambia («=»). El hígado vacía el glucógeno en dos o tres días y sostiene la glucosa con la gluconeogénesis. La grasa se rompe y el hígado hace cuerpos cetónicos, que el cerebro aprovecha. La glucosa casi no baja.

**En este caso**

- Caso 3 (Ayuno (cetosis fisiológica)): El depósito de glucógeno se vacía, la glucosa sale de la gluconeogénesis y aparecen cetonas sin que baje el bicarbonato: es una cetosis fisiológica, sin acidosis.

> ⚠ Un error frecuente es pensar que en ayunas la glucosa baja mucho. En el sano casi no baja: la insulina cae y el hígado fabrica glucosa. Quien lleva insulina inyectada no tiene esa defensa.

### C5 · Estrés agudo

**Qué es.** Una enfermedad aguda: infección, cirugía, traumatismo o infarto. En +1, una enfermedad grave, no un susto.

**Qué hace.** Sube la adrenalina (en minutos) y el cortisol (en horas). Sacan glucosa del hígado, frenan la insulina y rompen grasa, y el músculo responde menos a la insulina. La glucosa sube y el lactato también.

**En este caso**

- Caso 9 (Estrés agudo en una persona sana): En el sano, la glucosa sube sin pasar el umbral del riñón y las cetonas casi no suben: la insulina que queda frena la cetogénesis. Se corrige sola.
- Caso 10 (Estrés agudo en la tipo 2 (una infección)): En la diabetes tipo 2 la glucosa sube mucho más que en el sano, con más orina y, en «Días», algo de cetosis sin acidosis.
- Caso 11 (Diabetes tipo 1 con una infección): En la diabetes tipo 1, las hormonas de estrés se suman a la falta de insulina. La infección es el desencadenante más frecuente de la cetoacidosis.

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

## Ficha del indicador principal

### Mapa glucosa–cetonas

*Indicador principal · se lee solo.* La abren el indicador y «mapa glucosa–cetonas», «mapa glucosa-cetonas».

**Qué es.** Dos analíticas en un plano: la glucemia y las cetonas de la sangre. Ordena el combustible con dos preguntas: ¿la glucosa está alta, normal o baja? ¿Hay cetosis? Un tercer dato, el bicarbonato, dice si la cetosis acidifica la sangre.

**Cómo se lee aquí.** El punto va a la derecha cuando sube la glucemia y hacia arriba cuando suben las cetonas. Los cortes son los de la flecha «↑» o «↓» del simulador, no cifras de laboratorio. Por eso «hiperglucemia» aquí es solo «glucosa en ↑»: también sale en el sano después de comer.

En la franja rayada el punto está junto a un corte y la etiqueta añade «cerca de…». Un anillo discontinuo alrededor del punto es la cetoacidosis: cetonas altas y bicarbonato bajo. La muesca ámbar «riñón» es el umbral del riñón: desde ahí la glucosa pasa a la orina. Es la raya del rebosadero del dibujo.

La cruz «+» es lo normal y el punto lleno, la escala elegida. Las letras dicen dónde estaba el punto antes con las mismas causas: «M» en minutos, «D» en días; «M·D» si coinciden. En «Minutos» las cetonas aún no suben: tardan horas.

**En la clínica.** La cetosis del ayuno es fisiológica: lo que la separa de la cetoacidosis es el bicarbonato, no las cetonas solas. La cetoacidosis de la diabetes suele llevar la glucosa muy alta.

**Se lee con:** Glucemia (El eje horizontal: hipoglucemia, normal o hiperglucemia) · Cuerpos cetónicos (β-hidroxibutirato) (El eje vertical: con cetosis o sin ella) · Bicarbonato (El anillo de la cetoacidosis)

> ⚠ Límite del simulador: los cortes son las flechas, no los de las guías, y el mapa no da cifras. La crisis hiperosmolar de la diabetes tipo 2 (glucosa muy alta sin cetosis) no se distingue de una hiperglucemia sin cetosis.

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

## Textos de la vista y de la interfaz

- **Subtítulo:** Simulador de la glucemia: la insulina, el hígado, la grasa y las cetonas · modelo cualitativo
- **Cómo empezar:** Elige un caso en la cabecera o gira un mando de causa. Después cambia la escala de tiempo. «Minutos» enseña la primera hora: las hormonas y la comida. «Días», el glucógeno que se vacía y las cetonas que se acumulan. «Estado estable», semanas o meses: la HbA1c y el riñón enfermo. Mira dónde cae el punto en el mapa glucosa–cetonas.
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
- **Leyenda de formas:** glucosa · cetonas · insulina · glucagón · ácidos grasos · incretinas · resiste a la insulina · aún no se mueve
- **Analítica fuera del estado estable** (hba1c): «—» y «solo en estable»
- **Aviso propio de tope (glucogeno, por abajo):** chip «glucógeno vacío»; texto: Glucógeno vacío: el hígado ya no tiene reserva; la glucosa sale de la gluconeogénesis.
