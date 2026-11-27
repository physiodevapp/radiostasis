# Insuficiencia cardíaca — Revisión de Fable 5.2 de los textos de la IC8b (uso docente)

**Aprobada por Edu el 27 nov 2026 con las opciones principales** (Y1–Y27, Z1–Z19, D1–D6 y las fuentes del reto 5 en `Reto.fuentes`, apartado 5). **Aplicada en la IC8d** (27 nov 2026, rama `insuficiencia-cardiaca`): sin tocar el modelo, las claves de los 13 retos ni las instantáneas.

27 nov 2026 · Fable 5.2 · rama `insuficiencia-cardiaca`, commit `2811368` · revisión fisiológica y docente de los textos de la IC8b tal como quedan en la interfaz: los 13 retos y los textos del modo reto, las 9 notas entre causas, las interacciones I3–I7, los valores orientativos con sus aclaraciones y su nota fija, y la línea de la ficha del perfil. **Solo este documento:** no se ha tocado código, datos, tests ni otros documentos. **Pendiente de aprobar por Edu.**

Los cambios van numerados: **Y1–Y27** (retos y modo reto), **Z1–Z19** (notas, interacciones, avisos y valores) y **D1–D6** (dudas de interfaz). Cada uno lleva texto actual → propuesto y motivo, con opción principal y alternativa donde la hay. **[VISTA]** marca lo que cambia la interfaz y no solo un texto; **[DATOS]** lo que cambia un dato de los valores o de un reto; **[MODELO]** lo que tocaría el modelo o la regla de un aviso. **Ninguna opción principal es [MODELO]:** las claves de los retos, las relaciones y las reglas de los avisos no cambian.

## Resumen

- **Los textos se pueden aprobar con retoques, y hay un problema de vista que hay que arreglar antes.** Las 52 claves de los 13 retos coinciden con el motor, con sus perfiles y avisos.
- **El dibujo da la respuesta en tres retos (Y1, [VISTA]).** En el reto 5 sin corregir el dibujo rotula «válvula aórtica estrecha»; en los retos 2 y 11, «Aurícula · fibrila: no se contrae». Es el mismo fallo que la Y18 de la natremia. Recomiendo quitar esas palabras mientras el reto no esté corregido y dejar el dibujo (la válvula dibujada estrecha, la tira irregular), que es la exploración.
- **Reto 5 (escrito sin borrador): el enunciado regala la respuesta y una frase de la solución contradice la pantalla.** «Una válvula del corazón distinta» más el soplo no dejan nada por leer (Y2). «En la hipertensión la poscarga sube con la tensión (reto 4)» es falso en el simulador: en el reto 4 la poscarga sale «=» (0,13) (Y5). Y «a esta edad, a menudo de una válvula bicúspide» no tenía fuente: traigo dos frases cotejadas (Y4).
- **Reto 11:** «ni ha dejado las pastillas» con la pestaña vacía, y «sin ganar líquido» con el volumen extracelular en «↑» (Y16, Y18).
- **Retos 6 y 7:** la FEVI es clave en los dos y ningún texto la nombra (Y9, Y10).
- **Retos 3 y 9:** «creatinina muy alta» junto a ≈ 1,6 y ≈ 1,8 mg/dL → «la creatinina sube mucho» (Y7, Y12). El 9 pasa a «con insuficiencia cardíaca» (T3 lo incluye: Y11).
- **Retos 12 y 13:** los dos límites del simulador están bien dichos; retoques de registro, la pista 2 del 13 y «menos ingresos» → «mejor pronóstico», que es lo que dice la fuente (Y19–Y22).
- **Notas:** cinco de las nueve cuentan algo que tarda años (la rigidez, el engrosamiento, el tope) y saltan también en «Minutos», en «Días» y en «Horas» con la partida por defecto, donde la pantalla no lo enseña (Z1). Se arregla con una frase en cada una.
- **Interacciones:** la I7 salta con la partida por defecto, donde no hay ventrículo rígido, y dice «el gasto mejora menos» cuando en el simulador baja (Z8). El título de la I6 llama «plena descompensación» a cualquier paciente (Z7). «Menos aún» en la I3 no se entiende (Z5).
- **Valores:** las cifras de la aplicación coinciden con el motor. Cinco retoques de aclaraciones para que digan lo que dicen sus frases («descarta», «confirman», «la mayoría», «1 de cada 9», «menos ingresos») (Z10–Z15); la nota fija necesita la frase de la natremia sobre la flecha sola (Z16); «en horas apenas cambia» sale junto a una flecha que sí ha cambiado (Z11); y «normal ≈ 2,5–4» del índice cardíaco no tiene frase (Z13, con una encontrada).
- **Fuentes nuevas: 4 frases de 4 artículos, cotejadas** (apartado 6). Además he vuelto a cotejar 6 frases ya guardadas en las que apoyo cambios de texto.

## Cómo lo he comprobado

- **Motor:** `simular` sobre el modelo completo (`insuficienciaCardiaca`) con `npx tsx`, en la escala, la partida y el momento de cada reto, con todos los nodos, la partida o el reposo, el perfil, los avisos (`avisoPotasioAlto`, `avisoPresionNoSube`, `avisoSesionNoIndicada`), las notas y las interacciones activas, y la traducción a valores (`traducir`, `traducirConPartida`). Además, 24 variantes de los retos (el 2 con betabloqueante, el 6 con los pilares, el 8 sin el asa, el 9 con el riñón sano, el 11 en un corazón sano y con la otra partida, el 12 en «Antes» y «Después» y en tres pacientes de comparación, el 13 sin entrenar, el 5 en las otras escalas y con sesión) y 34 de las notas y las interacciones (cada pareja, cada causa sola, las otras escalas y las dos partidas). Scripts fuera del repositorio.
- **Interfaz:** servidor local (`npx vite`) y Playwright a 1366×768 con los valores activados. He leído el texto de la pantalla (dibujo, lista, perfil, analítica, mecanismos y panel del reto) de los 13 retos sin corregir.
- **Capturas de `capturas-ic8/`:** vistas las del reto 5 (sin corregir y corregido), el reto 10 sin corregir, el reto 12 en «Antes» y la ficha del perfil con valores.
- **Frases:** E-utilities (`efetch`, `NODE_USE_ENV_PROXY=1`) con `normalizarXml` y `esta` de `scripts/cotejo.ts`. He leído los resúmenes enteros de los artículos nuevos.
- **Lo que no he hecho:** no he pasado `npm test` (no cambio nada que vigile) ni he abierto la aplicación en el móvil.

## 1. Textos que no cuadran con lo que se ve

Valores del modelo entre paréntesis (−1 a +1). Las cifras son las que enseña la aplicación con «Valores orientativos».

| # | Dónde | Qué dice | Qué se ve | Cambio |
| --- | --- | --- | --- | --- |
| 1 | Reto 5, dibujo sin corregir | — | Rótulo «válvula aórtica estrecha» | Y1 |
| 2 | Retos 2 y 11, dibujo sin corregir | — | «Aurícula ↑ · fibrila: no se contrae» | Y1 |
| 3 | Reto 5, «Lo que lo delataba» | «En la hipertensión la poscarga sube con la tensión (reto 4)» | Reto 4: poscarga «=» (0,13). Con la hipertensión en 1, «↑» por poco (0,16) | Y5 |
| 4 | Reto 11, enunciado | «Ni ha dejado las pastillas» | Pestaña «Tratamientos» vacía | Y16 |
| 5 | Reto 11, «Lo que lo delataba» | «Sin ganar líquido» | Volumen extracelular «↑» (0,21; en la partida, 0,17) y «Tobillos ↑» | Y18 |
| 6 | Reto 11, pista 2 | «La presión de llenado sube» | «↑↑» en la partida y «↑↑» ahora (0,54 → 0,74); solo con valores se ve «≈ 23 → ≈ 28 mmHg» | Y17 |
| 7 | Retos 3 y 9 | «Creatinina muy alta» | ≈ 1,6 y ≈ 1,8 mg/dL (normal 0,6–1,2) | Y7, Y12 |
| 8 | Reto 4, «Lo que lo delataba» | «Presión de llenado alta» | «↑↑» (0,54), ≈ 23 mmHg. El reto 5, con 0,60, dice «muy alta» | Y8 |
| 9 | Reto 4 | (no lo dice) | Perfil «Húmedo y frío», con ≈ 2,7 L/min/m² | Y8 |
| 10 | Retos 6 y 7 | Clave «FEVI ↓» | Ningún texto la nombra | Y9, Y10 |
| 11 | Reto 6 y reto 7 | «Si hubiera dejado el tratamiento (reto 7)»; «la pestaña está vacía: ha dejado los pilares» | La pestaña está vacía en los dos | D1 |
| 12 | Reto 10, pista 1 | «Compara con la de la partida» | Sin valores, la partida no está en pantalla; sí en «Días» | Y14 |
| 13 | Retos 10 y 11, analítica | NT-proBNP «en horas apenas cambia» | La flecha ha pasado de «↑↑» a «↑» (reto 10: 0,64 → 0,48) | Z11 |
| 14 | Retos 8, 11 y 12, analítica | — | Creatinina «↑» ≈ 1,1 y ≈ 1,2; potasio «↑» ≈ 5,0; natremia «↓» ≈ 135: flecha con la cifra dentro de lo normal | Z16 |
| 15 | Notas 4, 5, 7 y 8, en «Minutos», «Días» y «Horas» con la partida por defecto | «Ventrículo rígido», «engrosado», «sube mucho la presión de llenado» | Rigidez «=» (0,00); presión de llenado «↑» (0,31), como en el corazón sano | Z1 |
| 16 | Nota 6, fuera de «Estado estable» | «El simulador no encuentra equilibrio» | En «Minutos» no hay tope: sodio «=» | Z1 |
| 17 | I7, partida por defecto | «El ventrículo rígido…»; «el gasto mejora menos» | Hipertensión sola con la partida «Descompensación reciente»: rigidez 0,00. Y el gasto baja (−0,19 → −0,40 en la crónica) | Z8 |
| 18 | I6, título | «En plena descompensación» | Salta con cualquier grado de daño, también en el paciente estable | Z7 |
| 19 | Ficha del perfil | «Los cortes del catéter son 18 mmHg y 2,2» | El «húmedo» del simulador empieza en ≈ 15 mmHg, no en 18; solo se explica el «frío» | Z17 |

Lo demás cuadra. En concreto: reto 1, «la tensión, algo baja» (sistólica «↓», media «=») y NT-proBNP «tarda horas en subir»; reto 2, con el betabloqueante la FEVI pasa a «=» (−0,12); reto 3, NT-proBNP ≈ 270 pg/mL con ≈ 12 mmHg y FEVI ≈ 59 %; reto 8, sin el asa el gasto mejora (−0,33 → −0,21) y no falta volumen (−0,01); reto 9, potasio ≈ 5,7 con el aviso, y ≈ 5,0 («↑») con el riñón sano; reto 10, «≈ 25 → ≈ 18 mmHg, baja ≈ 7» y potasio «≈ 4,0 → ≈ 3,3»; reto 12, sistólica −0,30 → −0,24 con el aviso, y en el paciente compensado (daño 0,4) −0,07 → +0,35; reto 13, capacidad de «baja» a «alta», frecuencia «↓», presión de llenado 0,47 → 0,41.

## 2. Retos y modo reto (Y1–Y27)

### 2.1 El dibujo durante los retos

**Y1 · [VISTA] Rótulos del dibujo que nombran la causa (retos 2, 5 y 11).**
- **Principal:** mientras el reto no esté corregido,
  - «válvula aórtica estrecha» → «válvula aórtica» (el rótulo de siempre);
  - «fibrila: no se contrae» → «no se contrae».
  La válvula se sigue dibujando estrecha, el chorro estrecho, la aurícula con el borde dentado y la tira del ritmo irregular («Ritmo ↑↑ · irregular» se queda). Al corregir, los rótulos vuelven.
- Motivo: «estrecha» y «fibrila» son el diagnóstico escrito. El dibujo es la exploración: leerlo es el reto. Un ritmo irregular sin onda P y una aurícula que no se contrae son signos; el estudiante tiene que ponerles nombre.
- Alternativa: neutralizar también el dibujo (válvula normal, aurícula lisa). No lo recomiendo: el dibujo mentiría y cambiaría de forma al corregir.
- Dónde: el dibujo de `src/app/` del tema (rótulos de la válvula y de la aurícula), con el mismo dato que ya usa el modo reto para ocultar el valor de las causas. Sin datos ni modelo.
- Lo demás del dibujo no delata: lo he leído en los 13 retos. «Arterias ↑↑ · presión ↑» en los retos 4 y 11 es un efecto, y es clave.

### 2.2 Reto 5 (estenosis aórtica)

**Y2 · Enunciado.**
- Actual: «Varón de 48 años. Desde hace unos meses se ahoga al subir escaleras y una vez estuvo a punto de desmayarse. Le oyen un soplo fuerte en el pecho. De joven le dijeron que tenía «una válvula del corazón distinta».»
- **Propuesto:** «Varón de 48 años. Desde hace unos meses se ahoga al subir escaleras, y hace poco estuvo a punto de desmayarse subiendo una cuesta. No es hipertenso ni ha tenido un infarto. Al auscultarle le oyen un soplo.»
- Motivos:
  - «Una válvula del corazón distinta» es la respuesta (solo hay una causa de válvula). Es lo que la T6 quitó del reto 4. La válvula bicúspide pasa a la solución (Y4).
  - El casi desmayo de la estenosis es el **de esfuerzo**: es el síntoma de alarma, y es por lo que el simulador marca «Sesión no indicada» (Y6). Frase nueva cotejada (24104373): «Angina, exertional syncope, and heart failure are key symptoms indicating a need for intervention.»
  - «No es hipertenso ni ha tenido un infarto» cuadra con la pantalla (presión arterial «=», contractilidad «=») y es el mismo recurso del reto 2.
  - «Soplo fuerte»: la intensidad no mide la gravedad. «Un soplo» basta.
- Alternativa: dejar la válvula y aceptar un reto de lectura. Entonces, al menos, «subiendo una cuesta».
- La condición de la T2 se cumple: el enunciado no habla de sesión ni de rehabilitación. La regla de la edad, también.

**Y3 · Pista 2.**
- Actual: «La poscarga está muy alta. Mira la presión arterial media: ¿la sube la tensión?»
- **Propuesto:** «La poscarga está muy alta y la presión arterial es normal. Si no son las arterias, ¿qué se opone a la salida de la sangre?»
- Motivo: «¿la sube la tensión?» se lee dos veces (¿quién sube a quién?). La pista 1, bien.

**Y4 · «Lo que lo delataba», puntos 1 y 2.**
- Punto 1, actual: «…Es una estenosis aórtica; a esta edad, a menudo de una válvula bicúspide.»
- **Propuesto:** «Poscarga muy alta con la presión arterial media y la resistencia de las arterias normales: el obstáculo no está en las arterias, sino antes, en la válvula aórtica. Es una estenosis aórtica. Más de la mitad de las que se operan asientan en una válvula con dos velos en vez de tres (bicúspide), que se estropea antes.»
- Punto 2, actual: «Presión de llenado muy alta: el ventrículo engrosado se llena con presión alta. FEVI algo baja: empuja contra mucha carga.» → **«Rigidez y presión de llenado muy altas: la pared engrosada se llena con más presión. FEVI algo baja: empuja contra mucha carga.»** (la rigidez «↑↑» está en pantalla y es el eslabón).
- Motivo: «a esta edad, a menudo» es un dato sin fuente. Las dos frases nuevas dicen lo que se puede sostener: 15710758, «A total of 504 (54%) had congenitally malformed valves (unicuspid in 46 [unicommissural in 42; acommissural in 4] and bicuspid in 458)» (932 válvulas operadas, 26 a 91 años); 40002354, «The bicuspid aortic valve (BAV) is commonly associated with the early degeneration of the aortic valve.»
- Alternativa: quitar la bicúspide del todo (sin fuentes nuevas).

**Y5 · «Lo que lo delataba», punto 3.**
- Actual: «En la hipertensión la poscarga sube con la tensión (reto 4); en la estenosis, con la tensión normal. Perfil húmedo y caliente.»
- **Propuesto:** «Compáralo con el reto 4: allí el ventrículo también es rígido, pero con la presión arterial alta. Aquí la presión arterial es normal y toda la carga está en la válvula. Perfil húmedo y caliente.»
- Motivo: fila 3 de la tabla. En el simulador la hipertensión apenas mueve el mecanismo «Poscarga» (0,13 con 0,6; 0,16 con 1): lo que el estudiante ve en el reto 4 es la rigidez «↑↑» con la presión «↑». La comparación que la pantalla sostiene es esa. (La T2 de la IC8 decía «poscarga alta con la tensión alta»: era un error mío.)

**Y6 · «Lo que lo delataba», punto nuevo (el cuarto).**
- **Propuesto:** «El casi desmayo con el esfuerzo es un signo de alarma. Con una estenosis así y síntomas, el simulador marca «Sesión no indicada»: no se entrena hasta que se trate la válvula.»
- Motivo: es la lección de fisioterapia del reto y hoy no está. Comprobado: con la sesión moderada salta «Sesión no indicada: estenosis aórtica grave». Fuente ya guardada en el aviso (24524744, vuelta a cotejar).
- Alternativa: sin este punto.

### 2.3 Los demás retos

**Y7 · Reto 3, «Lo que lo delataba», punto 2.**
- Actual: «Creatinina muy alta y potasio alto: el riñón filtra poco.»
- **Propuesto:** «La creatinina sube mucho y el potasio sube: el riñón filtra poco (filtración «↓↓»).»
- Motivo: fila 7. «Muy alta» junto a ≈ 1,6 mg/dL chirría (lo anunciaba la T5). El verbo vale con y sin cifras (es la solución de la Y2 y la Y9 de la natremia), y «sube mucho» es cierto: casi el doble de la normal. La filtración «↓↓» (−0,86) está en los mecanismos (TFG) y es lo que de verdad dice «filtra poco».
- Alternativa: «Creatinina alta (flecha doble) y potasio alto».
- Regla para todo el tema, como en la natremia: si la palabra de la flecha («muy alta», «baja») choca con la cifra de al lado, se dice con el verbo («sube mucho», «baja»).

**Y8 · Reto 4, «Lo que lo delataba».**
- Punto 1: «FEVI normal con la presión de llenado alta…» → **«FEVI normal con la presión de llenado muy alta…»** (fila 8).
- Punto 3, actual: «Capacidad muy baja.» → **«Capacidad muy baja. El perfil sale frío por poco: en la clínica la FE conservada suele ser «húmeda y caliente».»**
- Motivo del segundo: fila 9. El estudiante ve «Húmedo y frío» en una paciente de FE conservada, y con valores ≈ 2,7 L/min/m². Es la frase que ya llevan los casos 5 y 6. No fija el perfil en el test (T13).

**Y9 · Reto 6, «Lo que lo delataba», punto 1.**
- Actual: «Presión de llenado muy alta: congestión.»
- **Propuesto:** «FEVI baja: el corazón enfermo de siempre. Presión de llenado muy alta: congestión nueva.»
- Motivo: fila 10. La FEVI es clave y es la que señala la primera causa (el enunciado ya no dice «FE reducida», T3).

**Y10 · Reto 7, «Lo que lo delataba», punto 1.**
- Actual: «Sodio urinario bajo y renina alta: el riñón retiene. No sobra sal de fuera: el riñón la guarda porque «cree» que falta volumen.»
- **Propuesto:** «FEVI baja y presión de llenado alta: el corazón es el de siempre y ahora está congestionado. Sodio urinario bajo y renina alta: el riñón retiene. No sobra sal de fuera: el riñón la guarda porque «cree» que falta volumen.»
- Motivo: fila 10; dos claves (FEVI y presión de llenado) sin explicar. Los puntos 2 y 3 y las pistas, sin cambios. Ver D1.

**Y11 · Reto 9, enunciado: T3 lo incluye.**
- Actual: «Mujer de 63 años con FE reducida, tratada con un IECA y un antagonista de mineralocorticoides (pestaña «Tratamientos»)…»
- **Propuesto:** «Mujer de 63 años con insuficiencia cardíaca, tratada con un IECA y un antagonista de mineralocorticoides (pestaña «Tratamientos»)…»
- Motivo: el daño del miocardio es media solución y «FE reducida» la da. La FEVI «↓» es clave: leerla es parte del reto, como en el 6. La regla T3 pasa a ser «retos 6, 7, 8, 9, 11, 12 y 13» (comentario de `retos.ts`, `retos.md` y el test, que hoy no mira el 9).
- Alternativa: dejarlo como el reto fácil del nivel (la respuesta difícil es el riñón).

**Y12 · Reto 9, «Lo que lo delataba».**
- Punto 2, actual: «Creatinina muy alta: además de la FE reducida, tiene una enfermedad renal.» → **«La creatinina sube mucho: además del corazón (FEVI baja), tiene una enfermedad renal.»** (Y7).
- Punto 4, actual: «Con el mismo tratamiento y el riñón sano, el potasio se queda en «↑». Aparece el aviso «Potasio muy alto».» → **«Aparece el aviso «Potasio muy alto». Con el mismo tratamiento y el riñón sano, el potasio se queda en «↑».»**
- Motivo del segundo: en el orden actual parece que el aviso sale con el riñón sano. «Potasio muy alto» en el punto 1 se queda: es el título del aviso y la cifra (≈ 5,7) pasa del 5,5.

**Y13 · Reto 2, «Lo que lo delataba», punto 2.**
- Actual: «Contractilidad y FEVI bajas sin daño del músculo…» → **«La contractilidad y la FEVI bajan sin daño del músculo…»**
- Motivo: FEVI ≈ 45 % («ligeramente reducida» en la aclaración de al lado). Menor.

**Y14 · Reto 10, pista 1.**
- Actual: «Compara la presión de llenado con la de la partida, el paciente al llegar.»
- **Propuesto:** «Cambia a «Días»: es el paciente al llegar, antes del tratamiento. Compara su presión de llenado con la de «Horas».»
- Motivo: fila 12. Sin valores, la partida no se ve en «Horas». En «Días» los dos tratamientos no actúan (son «solo en Horas») y la pantalla es la partida: presión de llenado «↑↑» (0,61), sodio urinario «↓». La línea «Estás mirando otra escala…» y su botón llevan de vuelta.

**Y15 · Reto 10, «Lo que lo delataba», puntos 2 y 3.**
- Punto 2: «…y la nitroglicerina abre las venas y vacía el ventrículo.» → **«…y la nitroglicerina abre las venas: al ventrículo le llega menos sangre (precarga de «↑↑» a «↑»).»** («Vacía el ventrículo» no es lo que hace; el vaciado es la FEVI, que no cambia.)
- Punto 3: «…sigue húmedo y frío, menos.» → **«…sigue húmedo y frío, aunque menos húmedo.»**

**Y16 · Reto 11, enunciado.**
- Actual: «…Esta mañana ha empezado a ahogarse. No ha comido salado ni ha dejado las pastillas, y no ha ganado peso.»
- **Propuesto:** «…Esta mañana ha empezado a ahogarse. No ha comido salado y no ha ganado peso.»
- Motivo: fila 4. La regla de redacción dice que si el enunciado habla de un tratamiento, está en la pestaña. «No ha comido salado» y «no ha ganado peso» bastan para descartar los retos 6 y 7.
- Alternativa [DATOS]: ponerle un tratamiento. Cambia las claves; no lo recomiendo.
- «Hipertensa» se queda: ver D2.

**Y17 · Reto 11, pista 2.**
- Actual: «La presión de llenado sube y la precarga baja: ¿por qué un ventrículo rígido se llena peor de repente?»
- **Propuesto:** «La presión de llenado está muy alta y la precarga, baja: ¿por qué un ventrículo rígido se llena peor de repente?»
- Motivo: fila 6. La flecha es «↑↑» antes y después; «sube» solo se ve con los valores.

**Y18 · Reto 11, «Lo que lo delataba», punto 3.**
- Actual: «Sin ganar líquido: la congestión no siempre es volumen.»
- **Propuesto:** «Sin ganar líquido desde ayer: el volumen extracelular es el de su estado habitual. La congestión no siempre es volumen de más.»
- Motivo: fila 5. La pantalla enseña «↑» y los tobillos hinchados: son los de siempre (0,17 en la partida, 0,21 ahora).

**Y19 · Reto 12, «Lo que lo delataba».**
- Punto 2: «El simpático y la frecuencia se disparan para intentarlo.» → **«El simpático y la frecuencia suben mucho para intentarlo.»** (registro; «mucho» es la palabra de las dos flechas, como la Z9 de la natremia).
- Punto 4, actual: «Ya en reposo el gasto está muy bajo y la tensión baja: es un paciente para hablar con su cardiólogo antes de seguir, no para subir la carga.» → **«Ya en reposo («Antes») el gasto está muy bajo y la tensión, baja. Antes de seguir con el programa hay que hablar con su cardiólogo: no es un paciente para subir la carga.»**
- Motivo del segundo: dice dónde mirarlo y pone primero lo que hay que hacer. El límite queda dicho (T11).
- El enunciado, las pistas y los puntos 1, 3 y 5, sin cambios. Comprobado el punto 5: al corregir salta la interacción «Asa y tiazida» (potasio ≈ 3,3).

**Y20 · Reto 13, pista 2.**
- Actual: «Mira la presión de llenado: ¿ha quitado la congestión el programa?»
- **Propuesto:** «Mira la FEVI y la contractilidad: ¿qué le pasa al corazón? Y la presión de llenado: ¿ha quitado la congestión el programa?»
- Motivo: las dos pistas hablan de la lección y ninguna lleva a la respuesta (el daño del miocardio), que el enunciado ya no nombra (T3). La pregunta de la congestión se puede contestar con lo que hay en pantalla (presión de llenado «↑»: no la ha quitado).

**Y21 · Reto 13, «Lo que lo delataba», punto 1.**
- Actual: «…El simulador exagera cuánto sube la capacidad: en los ensayos la mejora es modesta, y aun así se asocia a menos ingresos.»
- **Propuesto:** «…El simulador exagera cuánto sube la capacidad: en el mayor ensayo la mejora fue modesta, y aun así se asoció a mejor pronóstico.»
- Motivo: la frase guardada (22773109, vuelta a cotejar) dice «a more favorable outcome», y el resumen mide muerte o ingreso por cualquier causa: «menos ingresos» es más estrecho que la fuente. Y es un ensayo (HF-ACTION), no «los ensayos».
- Con los valores la capacidad sale «alta» junto a una FEVI ≈ 38 %: el texto lo cubre.

**Y22 · Reto 13, punto 2.** «FEVI igual que sin entrenar: el corazón no ha cambiado.» → **«FEVI baja, igual que sin entrenar: el corazón no ha cambiado.»** Motivo: es la clave que da la respuesta.

**Retos 1 y 8:** sin cambios.

### 2.4 Textos del modo reto

**Y23 · «Una, dos o tres».** «…y elige una, dos o tres en «Respuesta».» y «Toca las causas que creas que explican el caso (una, dos o tres)».
- **Principal: dejarlo.** Se lee bien y no adelanta cuántas hay.
- Alternativa: «hasta tres», como en el reto del profesor (un texto menos que mantener).

**Y24 · Nota del momento.** «Estás mirando otro momento de la sesión: las claves son las de «Durante».» y «Volver al momento del reto».
- **Principal: dejar los dos.** Son paralelos a los de la escala y dicen lo necesario.
- Retoque opcional: nombrar dónde se está, «Estás mirando «Antes»: las claves son las de «Durante».» Es más concreto, pero rompe el paralelo con «otra escala».
- Comprobado en el código: la línea sale si el momento no es el del reto, sea cual sea la escala. Para un reto «Antes» mirado en la sesión diría «otra escala»; hoy no puede pasar (ningún reto «Antes» tiene la sesión girada).

**Y25 · Reto 7, línea bajo el enunciado.** El enunciado acaba en «Mira la pestaña «Tratamientos».» y la línea fija empieza «¿Qué causa o causas explican lo que ves? Mira el perfil hemodinámico…». Dos «Mira» seguidos. **Propuesto:** en el enunciado, «…Asegura que come igual que siempre. ¿Qué toma? Está en la pestaña «Tratamientos».» y la pista 2 pasa a **«La pestaña «Tratamientos» está vacía. ¿Qué hace el riñón cuando faltan los pilares?»** (hoy repite el enunciado). El test de la T13 sigue pasando (el enunciado nombra «Tratamientos»).

**Y26 · `retos.md`, «Qué se oculta durante el reto».** Si se aprueba la Y1, añadir: «En el dibujo, las palabras que nombran la causa («estrecha» en la válvula aórtica, «fibrila» en la aurícula). El dibujo no cambia.» Es un documento generado: el texto va en `scripts/revision-retos.ts`.

**Y27 · `retos.md`, reglas.** Añadir a «Reglas de redacción»: «si la palabra de la flecha choca con la cifra orientativa, se dice con el verbo («sube mucho»)» (Y7) y la lista nueva de la T3 (Y11).

Bien como están: «Todavía no has elegido ninguna causa.»; «A medias» con «Sobra: sal alta» en el reto 7 (es la lección); el texto final de la solución.

## 3. Notas, interacciones, avisos y valores (Z1–Z19)

### 3.1 Notas entre causas

Las nueve dicen lo que enseña el modelo **en estado estable**. El problema es dónde saltan.

**Z1 · Notas 4, 5, 6, 7 y 8: lo que cuentan tarda años.**
- Qué pasa: las notas saltan en cualquier escala. En «Minutos», en «Días» y en «Horas» con la partida por defecto («Descompensación reciente»), la rigidez es 0,00 y no hay tope. Medido: edad, hipertensión y fibrilación en «Horas» con esa partida, presión de llenado «↑» (0,31), igual que en el corazón sano; la nota dice «sube mucho». La fibrilación con el daño en «Minutos»: sodio «=»; la nota dice «el simulador no encuentra equilibrio».
- **Principal: una frase en cada texto** (todos caben en 260 caracteres):
  - **Nota 4** (227): «Cada una vuelve algo rígido el ventrículo; juntas, lo bastante para que se llene con presión alta aunque se contraiga bien. Es la FE conservada, la más frecuente en los mayores. La rigidez tarda años: se ve en «Estado estable».»
  - **Nota 5** (230): «El ventrículo rígido necesita la contracción de la aurícula y una diástole larga. La fibrilación rápida le quita las dos: sube mucho la presión de llenado y baja el gasto. La rigidez tarda años: no se ve en «Minutos» ni en «Días».»
  - **Nota 6** (233): «En la FE reducida la fibrilación rápida quita parte del gasto que quedaba y, mantenida, debilita más el ventrículo. Cada una sola se equilibra; juntas, en «Estado estable» el simulador no encuentra equilibrio: es una descompensación.»
  - **Nota 7** (241): «La estenosis aórtica y la hipertensión obligan al ventrículo a empujar contra dos obstáculos seguidos. Engruesa más y se llena con más presión. La tensión alta no quiere decir que la estenosis sea leve. Tarda años: se ve en «Estado estable».»
  - **Nota 8** (226): «El ventrículo engrosado de la estenosis depende de la aurícula para llenarse. La fibrilación sube la presión de llenado y baja el gasto, y empeora el pronóstico. El engrosamiento tarda años: no se ve en «Minutos» ni en «Días».»
- Por qué una frase y no una regla: la nota en «Minutos» con «mírala en «Estado estable»» manda al estudiante a donde está la lección, como hace el «Qué mirar» del caso 9. Y en «Horas» no hay regla que valga: `escalas` no distingue la partida.
- Alternativa [MODELO, regla de avisos]: `escalas: ['estable', 'horas']` en las cinco. Quita la nota de «Minutos» y «Días», pero no arregla «Horas» con la partida por defecto, así que la frase haría falta igual.
- Las notas 5 y 8 dicen «no se ve en «Minutos» ni en «Días»» y no «se ve en «Estado estable»» porque su mejor escala es «Horas» con la partida «Estado estable» (el reto 11).

**Z2 · Nota 3, «El corazón y el riñón».** «…El NT-proBNP sube por los dos: con la creatinina alta, no se lee igual.» → **«…El NT-proBNP sube por los dos: con la creatinina alta, un NT-proBNP alto dice menos del corazón.»** Motivo: «no se lee igual» no dice en qué sentido.

**Z3 · Notas 1, 2 y 9.** Sin cambios. Comprobadas: la 2 (presión de llenado 0,47 → 0,19, gasto −0,20, renina 0,34; la sal baja sola, −0,17 y 0,33); la 9 (≈ 520 pg/mL con ≈ 14 mmHg y perfil seco).

### 3.2 Interacciones de los tratamientos

**Z4 · I1 e I2.** No son de la IC8b; sin cambios.

**Z5 · I3, «IECA con ARA-II».**
- Actual: «…dan más efectos adversos (tensión baja, riñón, potasio). Con un antagonista de mineralocorticoides, menos aún. El simulador no lo enseña…»
- **Propuesto** (255): «Juntos no mejoran la supervivencia y dan más efectos adversos (tensión baja, riñón, potasio); con un antagonista de mineralocorticoides, más riesgo de potasio alto. El simulador no lo enseña: con los dos baja algo más la congestión y el potasio no cambia.»
- Motivo: «menos aún» no tiene a qué agarrarse (¿mejoran menos?, ¿se combinan menos?). Lo que la frase guardada sostiene (16493245) es el potasio. En el simulador, con los tres, el potasio sí sube («↑», 0,41), pero por el antagonista: «el potasio no cambia» sigue siendo cierto de añadir el ARA-II.
- El límite está bien dicho. Comprobado: presión de llenado 0,79 → 0,69 (las dos «↑↑»: «algo más» es lo justo).

**Z6 · I4, «Asa y tiazida».**
- Actual: «…pero bajan el potasio y pueden empeorar el riñón. Hay que vigilar la analítica. En «Horas» el simulador solo enseña la bajada del potasio.»
- **Propuesto** (231): «Juntas sacan más líquido cuando el asa sola no basta, pero bajan el potasio y pueden empeorar la función del riñón. Hay que vigilar la analítica. En el simulador la creatinina no sube, y en «Horas» solo se ve la bajada del potasio.»
- Motivo: el límite de la creatinina está anotado (T22) y el texto no lo decía: en estado estable, con las dos, la creatinina baja de 0,48 a 0,42. Quien mire «la analítica» verá lo contrario de «pueden empeorar el riñón».
- Comprobado en «Horas» con el asa oral y con la intravenosa: la presión de llenado no cambia y el potasio pasa a «↓↓».

**Z7 · I6, título y texto.**
- Título: «El betabloqueante, en plena descompensación» → **«Betabloqueante recién empezado»**.
- Texto, actual: «Recién empezado resta fuerza al corazón en horas. Los pilares se empiezan con el paciente estable. Si ya lo tomaba, en general se mantiene.»
- **Propuesto** (202): «Recién empezado, el betabloqueante resta fuerza al corazón en las primeras horas: en plena descompensación baja más el gasto. Se empieza con el paciente estable. Si ya lo tomaba, en general se mantiene.»
- Motivo: fila 18. Salta en «Horas» con cualquier grado de daño; en el paciente estable empezar el betabloqueante es lo correcto, y el título lo llamaba «descompensación». El texto nuevo dice las dos cosas. Comprobado: daño 1, partida reciente, gasto −0,49 → −0,61.
- Nadie cita ese título en fichas, casos ni retos (buscado).

**Z8 · I7, «Nitroglicerina en la FE conservada».**
- Actual: «El ventrículo rígido depende de su llenado. Al quitarle precarga, la tensión cae más y el gasto mejora menos que en la FE reducida. La nitroglicerina se usa, pero con la tensión vigilada.»
- **Propuesto** (256): «Con años de hipertensión el ventrículo es rígido y depende de su llenado (partida «Estado estable»). Al quitarle precarga, la tensión cae más que en la FE reducida y el gasto puede bajar en vez de mejorar. La nitroglicerina se usa, con la tensión vigilada.»
- Motivos: fila 17.
  - Con la partida por defecto no hay ventrículo rígido (rigidez 0,00, presión de llenado 0,00): el texto tiene que decir con qué partida se ve.
  - En el simulador el gasto baja (−0,19 → −0,40), no «mejora menos». La segunda frase guardada lo sostiene (22281246, vuelta a cotejar): «HFpEF patients were fourfold more likely than HFrEF to experience a reduction in stroke volume with nitroprusside».
- Sigue sin hablar de la congestión (T23). En la FE reducida, comprobado: gasto −0,50 → −0,49 y presión de llenado 0,61 → 0,47.

**Z9 · I5.** Sin cambios. Comprobado: gasto −0,10 → −0,31, sistólica −0,09 → −0,24.

### 3.3 Valores orientativos

Las cifras de la aplicación coinciden con el motor en los 13 retos (apartado 1).

**Z10 · NT-proBNP, aclaración.**
- Actual: «fuera de la urgencia, por debajo de 125 descarta la insuficiencia cardíaca; en la urgencia, por debajo de 300 la descarta y la confirman 450, 900 o 1800 según la edad (menos de 50, de 50 a 75 y más de 75 años). Sube con la edad…»
- **Propuesto:** «fuera de la urgencia, por debajo de 125 la insuficiencia cardíaca es poco probable; en la urgencia, por debajo de 300 prácticamente se descarta, y la apoyan valores por encima de 450, 900 o 1800 según la edad (menos de 50, de 50 a 75 y más de 75 años). Sube con la edad…» (el resto, igual).
- Motivo: las frases guardadas dan una sensibilidad del 94,6 % para el 125, un valor predictivo negativo del 98 % para el 300 y una especificidad del 84 % para los cortes por edad. «Descarta» y «confirman» dicen más que eso. El reto 3 y la nota 9 enseñan justo que un valor alto no confirma.

**Z11 · NT-proBNP, texto sin cifra en «Horas».**
- Actual: «en horas apenas cambia».
- **Propuesto:** «en el paciente cambia más despacio».
- Motivo: fila 13. En el reto 10 la flecha pasa de «↑↑» a «↑» y debajo pone «apenas cambia». La frase nueva dice lo mismo que la nota fija, vale si sube (reto 11) y si baja, y no afirma un dato sin frase («apenas»).
- «tarda horas en subir» (Minutos) y «no se mide durante la sesión»: bien.

**Z12 · Presión de llenado, aclaración.** «…en el esfuerzo, 25 o más es la de la FE conservada.» → **«…en el esfuerzo, llegar a 25 o más apoya el diagnóstico de FE conservada.»** Motivo: «es la de» no se entiende. Frase guardada (20543134, vuelta a cotejar).

**Z13 · [DATOS] Índice cardíaco, rango normal.**
- Qué pasa: «normal ≈ 2,5–4» no tiene frase entre las fuentes de los valores (las tres del índice son del corte 2,2).
- **Principal:** «normal ≈ 2,6–4,2», con la frase cotejada de 33690260: «The cardiac index was calculated to be 0.8 L/min/m² (normal range 2.6-4.2 L/min/m²), which confirmed cardiogenic shock due to myxedema coma.»
- Calidad: es un caso clínico que cita el rango de referencia de su laboratorio de hemodinámica. Vale para un rango orientativo, dicho así en `fuentes.md` («lo cita»). No he encontrado un resumen mejor con el intervalo escrito.
- Alternativa: dejar «≈ 2,5–4» como supuesto validado por Edu.
- Con el rango nuevo, el paciente «frío» por poco (≈ 2,7) sigue dentro de lo normal: lo cubre la Z17.

**Z14 · Natremia, aclaración.**
- Actual: «en la insuficiencia cardíaca la hiponatremia (por debajo de 135) es frecuente al ingreso y empeora el pronóstico; suele ser por dilución y leve».
- **Propuesto:** «en la insuficiencia cardíaca la hiponatremia (por debajo de 135) es frecuente al ingreso y se asocia a peor pronóstico; suele ser por dilución».
- Motivo: la frase guardada dice «is associated with»; y «leve» no tiene frase.

**Z15 · Potasio y capacidad, aclaraciones.**
- Potasio, actual: «…Con los pilares el simulador lo deja en 5,0–5,4; en los ensayos del antagonista, la mayoría de los pacientes queda por debajo de 5,0 y solo 1 de cada 9 pasa de 5,5».
- **Propuesto:** «…Con los pilares el simulador lo deja en 5,0–5,4 en todos los pacientes; en un ensayo del antagonista, solo un 12 % pasó de 5,5».
- Motivo: ninguna frase guardada dice que la mayoría quede por debajo de 5,0; y 11,8 % (21073363, vuelta a cotejar) está tan cerca de 1 de cada 8 como de 1 de cada 9.
- Capacidad, actual: «como consumo de oxígeno pico (VO2 pico). Por debajo de 14 es muy baja (el corte del trasplante). El simulador exagera la subida con el entrenamiento: en los ensayos la mejora es modesta, de unos 0,4 mL/kg/min de mediana, y aun así se asocia a menos ingresos».
- **Propuesto:** «como consumo de oxígeno pico (VO₂ pico). Por debajo de 14 es muy baja (el corte clásico para valorar el trasplante). El simulador exagera la subida con el entrenamiento: en el mayor ensayo la mejora fue modesta, de unos 0,4 mL/kg/min de mediana, y aun así se asoció a mejor pronóstico».
- Motivo: Y21; «VO₂» como en el nombre del valor.
- Sodio urinario: «Tras el diurético, por debajo de 50–70…» → **«A las pocas horas de un diurético de asa por la vena, por debajo de 50–70…»** (es lo que midieron los dos ensayos, y no vale para la pastilla de cada día).

**Z16 · Nota fija de Ajustes.**
- Actual: «El simulador calcula flechas, no cifras. Con esta opción, cada flecha se traduce a una cifra típica para dar una idea del orden de magnitud. Cifras orientativas: sirven para situar el cuadro, no para decidir sobre un paciente. El NT-proBNP no lleva cifra en «Minutos», en «Horas» ni durante la sesión: en el paciente cambia más despacio que en el simulador.»
- **Propuesto:** «El simulador calcula flechas, no cifras. Con esta opción, cada flecha se traduce a una cifra típica para dar una idea del orden de magnitud. Una flecha sola («↑» o «↓») dice hacia dónde se mueve el valor, y la cifra puede seguir dentro de lo normal. Son cifras orientativas: sirven para situar el cuadro, no para decidir sobre un paciente. El NT-proBNP no lleva cifra en «Minutos», en «Horas» ni durante la sesión: en el paciente cambia más despacio que en el simulador.»
- Motivo: fila 14. Es la frase de la Z4 de la natremia, y aquí pasa en cuatro valores (creatinina, potasio, natremia e índice cardíaco).

**Z17 · Línea de la ficha del perfil (`orientativoPerfil`).**
- Actual: «presión capilar ≈ 23 mmHg · índice cardíaco ≈ 2,7 L/min/m². Los cortes del catéter son 18 mmHg y 2,2 L/min/m². El simulador llama «frío» a cualquier gasto por debajo de lo normal: el 2,2 es aquí la flecha doble.»
- **Propuesto:** «presión capilar ≈ 23 mmHg · índice cardíaco ≈ 2,7 L/min/m². En el simulador, «húmedo» empieza en ≈ 15 mmHg y «frío», por debajo de ≈ 2,8 L/min/m². Los cortes clásicos del catéter son más exigentes: 18 mmHg y 2,2 L/min/m².»
- Motivos: fila 19.
  - Faltaba la mitad: el «húmedo» del simulador tampoco es el 18 (un paciente con ≈ 16 mmHg sale húmedo).
  - «El 2,2 es aquí la flecha doble» es críptico, y la ficha ya lo explica más abajo («Límite del simulador: el corte de «frío» es la flecha «↓»…»).
  - Las dos cifras salen de las anclas: v = 0,15 → 15 mmHg; v = −0,15 → 2,76.
- Alternativa: dejar la frase actual y añadir solo que «húmedo» empieza en ≈ 15 mmHg.
- La aclaración del gasto en su ficha (U4) se queda: allí «la flecha doble» se lee junto a la flecha.

**Z18 · Durante la sesión.** La línea gris enseña «normal ≈ 2,5–4» y «normal < 15» junto a cifras de esfuerzo (sano «Durante»: ≈ 6,2 L/min/m²; reto 12: ≈ 2,5 y ≈ 27 mmHg). Las aclaraciones ya dicen «en reposo». **Principal: dejarlo**; ver D4.

**Z19 · Coincidencia con `valores-orientativos.md` y capturas.** Sin diferencias en lo que he mirado (retos y variantes). Para la IC8d: capturas nuevas de los retos 2, 5 y 11 sin corregir (Y1), de una nota en «Minutos» (Z1) y de la ficha del perfil (Z17).

## 4. Dudas (D1–D6)

**D1 · Los retos 6 y 7 tienen los dos la pestaña «Tratamientos» vacía.**
- El 7 dice «la pestaña está vacía: ha dejado los pilares»; el 6 dice «si hubiera dejado el tratamiento (reto 7)…» de un paciente que tampoco toma nada. Es el límite ya anotado (el modelo no tiene «dejar»), pero un estudiante que compare las dos pestañas lo ve.
- **Principal:** dejar los datos y decirlo en el reto 6, punto 4: «Si la causa fuera el tratamiento (reto 7), el sodio urinario estaría bajo y la renina alta. El simulador no distingue «dejarlo» de «no tomarlo»: aquí la pestaña también está vacía.»
- Alternativa [DATOS]: el reto 6 con los cuatro pilares y el daño en 0,6. Medido: sodio urinario «↑↑» (0,55, margen 0,05), renina «↓» (−0,27), FEVI «↓» (−0,35), pero la presión de llenado pasa a «↑» (0,47): cambia una clave, el margen del sodio es estrecho y el potasio sale «↑». La pareja 6–7 quedaría limpia (pestaña llena frente a vacía). Si Edu la prefiere, necesita su test y una lectura.

**D2 · «Hipertensa» en el enunciado del reto 11.** Da una de las tres causas, y la edad da otra; quien marque solo la fibrilación recibe «A medias». **Principal: dejarlo.** El reto es encontrar el desencadenante; las otras dos son lo que ya tenía y la línea fija pide «causa o causas». Alternativa: quitar «hipertensa» (la presión arterial «↑» y la rigidez «↑↑» están en pantalla, como en el reto 4): más difícil y más coherente con la T6.

**D3 · El perfil «frío» de los retos 4, 7 y 11** (gasto −0,19, −0,22 y −0,30; ≈ 2,5–2,7 L/min/m²). Con la Y8 lo dice el reto 4. **Principal:** no añadirlo en el 7 ni en el 11, donde nadie espera «caliente».

**D4 · Rango «normal» durante la sesión.** Ocultar la línea «normal …» de la presión de llenado y del gasto en «Durante» y «Después» sería lo más limpio. **Principal: no tocarlo en la IC8d** (es un cambio de vista para un detalle que la aclaración cubre). Alternativa [VISTA]: ocultarla, como ya se hace con los valores sin cifra.

**D5 · «Sodio urinario ↑ · alto» en «Minutos» (reto 1)** con la diuresis «↓». No lo usa ningún texto del reto. Lo anoto por si conviene mirarlo en la fase aparte de los límites del modelo (T22); no es de la IC8.

**D6 · La nota 6 en «Días».** No he medido si el tope llega en «Días»; el texto nuevo dice «en «Estado estable»», que es cierto en cualquier caso.

## 5. Fuentes nuevas

Cotejadas el 27 nov 2026 con E-utilities y la normalización de `scripts/cotejo.ts`: la frase está literalmente en el resumen.

| PMID | Artículo | Frase literal | Para qué |
| --- | --- | --- | --- |
| [15710758](https://pubmed.ncbi.nlm.nih.gov/15710758/) | Frequency by decades of unicuspid, bicuspid, and tricuspid aortic valves in adults having isolated aortic valve replacement for aortic stenosis, with or without associated aortic regurgitation. Circulation. 2005 | «A total of 504 (54%) had congenitally malformed valves (unicuspid in 46 [unicommissural in 42; acommissural in 4] and bicuspid in 458)» | Y4 |
| [40002354](https://pubmed.ncbi.nlm.nih.gov/40002354/) | The Role of Paraoxonase-1 Activity, Apolipoprotein B Levels, and Apolipoprotein B/Apolipoprotein A-I Ratio as Risk Markers for Aortic Stenosis in Patients with a Bicuspid Aortic Valve. Antioxidants (Basel). 2025 | «The bicuspid aortic valve (BAV) is commonly associated with the early degeneration of the aortic valve.» | Y4 (frase de la introducción del resumen: de apoyo) |
| [24104373](https://pubmed.ncbi.nlm.nih.gov/24104373/) | Asymptomatic aortic stenosis in the elderly: a clinical review. JAMA. 2013 | «Angina, exertional syncope, and heart failure are key symptoms indicating a need for intervention.» | Y2, Y6 |
| [33690260](https://pubmed.ncbi.nlm.nih.gov/33690260/) | An Unusual Presentation of ST Elevation Myocardial Infarction Complicated with Cardiogenic Shock Due to Myxedema Coma: A Case Report. Am J Case Rep. 2021 | «The cardiac index was calculated to be 0.8 L/min/m² (normal range 2.6-4.2 L/min/m²), which confirmed cardiogenic shock due to myxedema coma.» | Z13 (caso clínico: cita el rango) |

Solo he copiado título, revista y año: la cita completa se toma de PubMed al añadirlas a la bibliografía, y manda `npm run cotejar -- insuficiencia-cardiaca`.

Vueltas a cotejar, ya guardadas: 22773109 (Y21, Z15), 24524744 (Y6), 22281246 (Z8), 21073363 (Z15), 16293638 (Z10) y 20543134 (Z12).

**Dónde van.** Los retos no llevan fuentes en los datos (`Reto` no tiene `frases`). Las tres del reto 5 necesitan un sitio que se coteje: **principal**, un campo `fuentes` en el reto, con el mismo trato que `Caso.fuentes` (es un cambio pequeño de tipos y del script de cotejo, sin motor); alternativa, guardarlas en la ficha de la causa «Estenosis aórtica», que ya se coteja, y que el reto no añada dato que la ficha no tenga.

## 6. Lo que decide Edu

| # | Decisión | Principal |
| --- | --- | --- |
| **Y1** | **[VISTA] Rótulos del dibujo en los retos 2, 5 y 11** | Sin «estrecha» ni «fibrila» hasta corregir; el dibujo no cambia |
| Y2–Y6 | Reto 5: enunciado, pista 2 y solución | Sin «válvula distinta»; casi desmayo de esfuerzo; comparación con el reto 4 por la presión arterial; bicúspide con fuente; «Sesión no indicada» |
| Y7, Y12, Y27 | «Creatinina muy alta» junto a la cifra | «La creatinina sube mucho», y la regla del verbo |
| Y8–Y10, Y13 | Retos 2, 4, 6 y 7 | Claves sin explicar y «frío por poco» |
| Y11 | Reto 9: «con FE reducida» | «Con insuficiencia cardíaca» (T3 lo incluye) |
| Y14, Y15 | Reto 10 | La pista manda a «Días»; «le llega menos sangre» |
| Y16–Y18 | Reto 11 | Sin «las pastillas»; «muy alta»; «sin ganar líquido desde ayer» |
| Y19 | Reto 12 | Registro y orden del punto del cardiólogo |
| Y20–Y22 | Reto 13 | Pista 2 con la FEVI; «mejor pronóstico» |
| Y23, Y24 | «Una, dos o tres» y la nota del momento | Se quedan |
| Y25, Y26 | Reto 7 (enunciado y pista 2) y `retos.md` | Los del 2.4 |
| Z1 | Notas 4–8: tardan años | Una frase en cada una |
| Z2, Z3 | Notas 1, 2, 3 y 9 | Retoque en la 3 |
| Z5–Z8 | I3, I4, I6 e I7 | Los del 3.2 (título nuevo de la I6; la I7 dice su partida y que el gasto puede bajar) |
| Z10–Z12, Z14, Z15 | Aclaraciones de los valores | Lo que dicen las frases, ni más |
| **Z13** | **[DATOS] Rango normal del índice cardíaco** | «≈ 2,6–4,2», con frase |
| Z16 | Nota fija de Ajustes | Con la frase de la flecha sola |
| Z17 | Línea de la ficha del perfil | Los dos cortes del simulador y los dos del catéter |
| D1–D6 | Dudas | Las opciones principales |
| Apartado 5 | Dónde se guardan las fuentes del reto 5 | `fuentes` en el reto, cotejadas |

## 7. Orden de aplicación para la IC8d

Requisito: las instantáneas pasan sin regenerar y ninguna clave, regla de aviso ni relación cambia. Los tests de retos, notas y valores siguen pasando, con dos ajustes que se dicen abajo.

1. **Bibliografía y fuentes** (`src/fisiologia/bibliografia.ts`; `valores.ts` del tema): los 4 artículos del apartado 5. `fuentes` del reto 5 (o la alternativa). `npm run cotejar -- insuficiencia-cardiaca`.
2. **Retos** (`retos.ts`): Y2–Y22 e Y25, y la D1. Test: añadir el 9 a la lista de la T3 (Y11); nada más cambia (las claves, los perfiles y los avisos son los mismos).
3. **Notas e interacciones** (`notas.ts`): Z1, Z2 y Z5–Z8. El test de los 260 caracteres pasa con las longitudes dadas (la más larga, 256). Si algún test cita el título de la I6, actualizarlo.
4. **Valores** (`valores.ts`): Z10–Z16. El test de valores no mira las aclaraciones; sí puede mirar `normal` del gasto (Z13) y los textos sin cifra (Z11).
5. **Interfaz** (`src/app/main.ts` y el dibujo del tema): Z17 (`orientativoPerfil`) y la **Y1** (rótulos del dibujo en un reto sin corregir).
6. **Documentos generados y capturas:** `retos.md` (con Y26 e Y27 en `scripts/revision-retos.ts`), `revision-fichas.md`, `fuentes.md`, `notas-interaccion.md` (título de la I6); capturas de la Z19. Poner al principio de este documento la línea de aprobación y aplicación, y `CLAUDE.md` con su fila.

**Sesiones:**
- **Textos y datos (pasos 1–4 y 6): una sesión con Sonnet 5.5 basta.** Son sustituciones de texto con sus tests.
- **La Y1 y la Z17 (paso 5): mejor con Opus 5.5**, en la misma sesión o en otra, con capturas del reto 2, el 5 y el 11 sin corregir y corregidos, en móvil y escritorio. La Y1 es lo primero que convendría ver en el móvil.
- **No hace falta otra revisión de Fable** si Edu aprueba las opciones principales. Sí una lectura corta si elige la alternativa de la D1 (el reto 6 con los pilares cambia una clave) o la de la Y1 (dibujo neutralizado).
- Lo que queda para la fase aparte de los límites del modelo (T22) no cambia; añado la D5 a esa lista.
