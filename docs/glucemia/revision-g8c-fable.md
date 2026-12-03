# Glucemia — Revisión de Fable 5.2 de los textos de la G8b (uso docente)

**Aprobada por Edu el 3 dic 2026 con las opciones principales** (Y1–Y15, Z1–Z12 y D1–D5; D2 y D4, solo anotados). Aplicada en la G8d (`docs/glucemia/cambios-contenido.md`, apartado «G8d»).

3 dic 2026 · Fable 5.2 · rama `glucemia`, commit `4a38edf` · revisión fisiológica y docente de los textos de la G8b tal como quedan en la interfaz: los 13 retos y los textos del modo reto (la regla del panel y la línea de la leyenda), las 5 notas entre causas, las 7 interacciones, los valores orientativos con sus aclaraciones y la nota de Ajustes. **Solo este documento:** no se ha tocado código, datos, tests ni otros documentos. **Pendiente de aprobar por Edu.**

Los cambios van numerados: **Y1–Y15** (retos y modo reto), **Z1–Z12** (notas, interacciones, avisos y valores) y **D1–D5** (dudas de interfaz). Cada uno lleva texto actual → propuesto y motivo, con opción principal y alternativa donde la hay. **[VISTA]** marca lo que cambia la interfaz y no solo un texto; **[DATOS]** lo que cambia un dato de un reto o de los valores; **[MODELO]** lo que tocaría el modelo o la regla de un aviso. **Ninguna opción principal es [MODELO]:** las relaciones, las reglas de los avisos, las claves de los retos y las instantáneas no cambian. Hay un [MODELO] solo como alternativa (D4), que no recomiendo.

## Resumen

- **Los textos se pueden aprobar con retoques.** Las 52 claves de los 13 retos coinciden con el motor en su escala, su partida y su momento, con su mapa y sus avisos.
- **El dibujo de un reto sin corregir no da la respuesta.** He leído los rótulos del dibujo en los 13 retos: no sale «faltan células β», «sin células β», «resiste» ni «en ayuno»; el intestino dice «entre comidas» (o enseña la comida en el 13, que el enunciado ya dice). Lo que queda son valores (insulina del islote, cortisol, «filtra ↓↓»), que son la exploración. Tampoco sale ningún aviso, nota ni interacción hasta corregir (lo he comprobado en el código y en la pantalla).
- **Reto 6: el enunciado cuenta síntomas que la pantalla desmiente (Y6).** «Tiene más sed y se levanta por la noche a orinar», y el simulador enseña sed «=», diuresis «=» y glucosuria «=» (con valores, tira «negativa» y ≈ 160 mg/dL, por debajo del umbral del riñón).
- **Reto 10: tres cosas (Y10).** La pista 1 manda comparar con la partida y en «Horas» la partida no está en pantalla sin los valores. «Bicarbonato bajo» al llegar es «↓↓» (el reto 1, el mismo paciente, dice «muy bajo»). Y todo vuelve a lo normal en unas horas sin que el texto diga que es un límite del simulador (los casos 24 y 25 sí lo dicen).
- **La regla del panel sale en los 13 retos y solo hace falta en cuatro (Y1, [VISTA]).** En el reto 6 escribe la lección («tipo 2, resistencia y déficit») antes de que el estudiante la busque. «Márcalo» no tiene placa («tipo 2» no es una causa) y «resistencia y déficit» abrevia los nombres de las placas.
- **Retos 4 y 7:** la pista dice «actividad glucocorticoide» y en la pantalla el medidor y el rótulo se llaman «Cortisol» (Y4).
- **Reto 2:** con valores la glucemia sale ≈ 140 mg/dL, justo la cifra que la aclaración llama diabetes; con la rueda en 0,9 sale ≈ 135 y 6,3 % (Y3, [DATOS]). Y «la insulina alta frena la grasa» junto a una lipólisis «=».
- **Puntos nuevos de la revisión anterior:** T9 (péptido C del reto 8), bien, con un retoque y con la aclaración del péptido C arreglada (Z3); T10 (glucagón del reto 9), bien, y el modelo lo enseña (en el sano con la misma rápida sube); T11 (potasio del reto 10), bien de fondo, con el verbo en lugar de «alto» junto a ≈ 4,9 mmol/L; T12 (HbA1c del reto 11), bien y necesario. Los retocados por T5 y T8, bien, salvo la pista del cortisol.
- **Valores:** las cifras de la aplicación coinciden con el motor. La aclaración de la glucemia es un paréntesis de siete líneas con dos paréntesis dentro, y enseña a la vez lo de estado estable y lo del momento (Z1, [VISTA]). **Falta «Días»** en esa aclaración y en la nota de Ajustes: cuatro retos están en «Días» (Z2). El péptido C del sano sale en ≈ 0,60 nmol/L, justo el corte que «sugiere una tipo 2» (Z3). La tira de glucosa sale «negativa» con ≈ 200–250 mg/dL junto a «aparece por encima de unos 180» (Z4).
- **Notas e interacciones:** dicen lo que el modelo muestra en las escalas donde saltan. Cinco retoques de redacción («cada una», «suben mucho» con flecha sola, «su dosis», «no se lee igual», «funciona peor»).
- **Fuentes nuevas: 1 frase de 1 artículo, cotejada** (apartado 5). Además he vuelto a cotejar la frase de la I4 en la que apoyo un cambio. Ninguna otra propuesta añade un dato que no esté ya en el modelo, en una ficha o en un caso.

## Cómo lo he comprobado

- **Motor:** `simular` sobre el modelo completo (`glucemia`) con `npx tsx`, con la misma función `situacion` del test de los retos (escala, partida, momento y, en «Antes» con algo encima, `sinSesion`): todos los nodos de los 13 retos con su flecha, su valor y su cifra (`traducir`, `textoSegunda`), la partida o el reposo, el «antes», el mapa (`nombreMapa`, `subtituloMapa`), los avisos (`avisoHipoglucemia`, `avisoCetonas`, `avisoNoEmpezar`, las dos notas de la sesión) y las notas e interacciones activas. Además, 63 variantes: el 9 en el sano y con comida; el 13 en los tres momentos, con medio bolo y sin comida ni bolo; el 2 con la resistencia de 0,6 a 1; el 6 con el déficit de 0,3 a 0,8 (para el umbral de la glucosuria y de la sed); el 10 sin glucosa, con media dosis y en «Días»; el 12 en los tres momentos, sin el riñón y sin la sulfonilurea; el 8 sin el iSGLT2, sin el ayuno, con déficit 0,3 y en las otras escalas; el 1, el 3, el 4, el 5, el 7 y el 11 en las otras escalas y momentos. Y 55 de las notas y las interacciones (cada pareja y cada elemento solo en «Minutos», «Días», estado estable y «Horas» con las dos partidas). Scripts fuera del repositorio.
- **Interfaz:** `npm run build`, `npx vite preview` y Playwright a 1366×768. He leído el texto de los rótulos del dibujo en los 13 retos sin corregir y, en el 8, la página entera (panel del reto, analítica, cabecera del mapa y notas). En `src/app/main.ts` he comprobado que en un reto sin corregir no se calculan avisos, notas ni interacciones.
- **Capturas de `capturas-g8/`:** vistas las del reto 8 sin corregir (página y dibujo), el reto 6 «A medias», el reto 9 corregido en «Horas», el reto 11 corregido con valores, el reto 13 sin corregir en el móvil, la nota del reto 1 en el móvil (con la regla), la ficha de la glucemia con valores y los valores en «Horas» con el bolo.
- **Frases:** E-utilities (`efetch`, `NODE_USE_ENV_PROXY=1`) con `normalizarXml` y `esta` de `scripts/cotejo.ts`. He leído entero el resumen del artículo nuevo.
- **Lo que no he hecho:** no he pasado `npm test` (no cambio nada que vigile), no he abierto la aplicación en el móvil y no he vuelto a revisar los textos de los avisos (hipoglucemia, cetonas, sesión), que son de la G6e y la G7e y solo salen al corregir. Busqué en PubMed una frase sobre la poca reserva de célula β como factor de riesgo de la cetoacidosis con un iSGLT2 y otra sobre la HbA1c en el debut de la tipo 1: no encontré ninguna que cotejar, y por eso Y2 y Y8 no añaden ningún dato.

## 1. Textos que no cuadran con lo que se ve

Valores del modelo entre paréntesis (−1 a +1). Las cifras son las que enseña la aplicación con «Valores orientativos».

| # | Dónde | Qué dice | Qué se ve | Cambio |
| --- | --- | --- | --- | --- |
| 1 | Reto 6, enunciado | «Tiene más sed y se levanta por la noche a orinar» | Sed «=» (0,00), diuresis «=» (0,00), glucosuria «=» (0,00; tira «negativa»); glucemia ≈ 160 mg/dL | Y6 |
| 2 | Reto 10, pista 1 | «Compara las cetonas y la glucosa con las de la partida (al llegar)» | En «Horas» el mapa solo enseña el punto de «Horas»; la partida solo sale con los valores («≈ 330 → ≈ 95 mg/dL»). En «Días» sí se ve cómo llegó | Y10 |
| 3 | Reto 10, «Lo que lo delataba» | «Al llegar: … bicarbonato bajo» | Partida: bicarbonato «↓↓» (−0,63; ≈ 12 mEq/L). El reto 1, con el mismo paciente, dice «muy bajo» | Y10 |
| 4 | Reto 10, «Lo que lo delataba» | «Bajan las cetonas y la glucosa, y vuelve el bicarbonato» | En unas horas, todo normal: ≈ 330 → ≈ 95 mg/dL, ≈ 6,3 → ≈ 0,1 mmol/L, ≈ 12 → ≈ 24 mEq/L. Los casos 24 y 25 dicen que es un límite; el reto, no | Y10 |
| 5 | Reto 10, «Lo que lo delataba» | «El potasio, que estaba alto» | Partida «↑» (0,26) con ≈ 4,9 mmol/L (normal 3,5–5,0); final «↓» por 0,008 (−0,158; ≈ 3,8) | Y10 |
| 6 | Retos 4 y 7, pista 1 | «Mira la adrenalina y la actividad glucocorticoide» | El medidor se llama «Cortisol» y el rótulo del dibujo, «cortisol ↑↑» | Y4 |
| 7 | Reto 2, enunciado y valores | «Sin llegar a diabetes» | Glucemia ≈ 140 mg/dL (0,28), y la aclaración dice «diabetes es una HbA1c de 6,5 % o más (media de unos 140 mg/dL)». HbA1c ≈ 6,4 % | Y3 |
| 8 | Reto 2, «Lo que lo delataba» | «La insulina alta frena la grasa» | Lipólisis «=» (0,00); en el dibujo, «ácidos grasos =» | Y3 |
| 9 | Reto 9, «Lo que lo delataba» | «El intestino está vacío» | El rótulo dice «entre comidas» (el mismo de todos los retos sin comida) | Y9 |
| 10 | Reto 11, «Lo que lo delataba» | «Adrenalina y cortisol altos» | Adrenalina «↑↑» (0,60), clave; cortisol «↑» (0,40) | Y11 |
| 11 | Reto 7, «Lo que lo delataba» | Clave «Péptido C ↑» | Ningún texto lo nombra («la insulina sube algo») | Y7 |
| 12 | Reto 5, enunciado | «La glucosa está alta» | «↑» (0,25), ≈ 135 mg/dL; los retos 2 y 4, con 0,28 y 0,23, dicen «algo alta» | Y5 |
| 13 | Reto 13 | (no lo dice) | En «Antes», ≈ 75 mg/dL una hora después de comer con el bolo entero: por debajo de lo recomendado para empezar (la nota de precaución sale en «Antes» y «Durante», no en «Al terminar») | Y13 |
| 14 | Reto 12 | (no lo dice) | HbA1c «=» ≈ 5,0 % y glucosa de reposo ≈ 80 mg/dL en un «tipo 2 de muchos años»; sin el riñón, ≈ 5,4 % | Y12 |
| 15 | Regla del panel | «Si el enunciado dice el tipo de diabetes…» | Sale en los 13 retos; el tipo solo se dice en el 7, el 8, el 11 y el 12 | Y1 |
| 16 | Ficha y celda de la glucemia, estado estable | La aclaración entera, entre paréntesis | Siete líneas con «(media de unos 140 mg/dL)» y «(por debajo de 54, importante)» dentro del paréntesis; en estado estable se lee también lo de «Minutos» | Z1 |
| 17 | Aclaración de la glucemia y nota de Ajustes | «En «Minutos», «Horas» y la sesión, la del momento» | En «Días» (retos 1, 3, 7 y 8) no dice qué es la cifra | Z2 |
| 18 | Aclaración del péptido C | «Por encima de 0,6, una tipo 2» | El sano sale en ≈ 0,60 nmol/L; el reto 2 (sin diabetes), ≈ 0,98; el reto 8 (tipo 2), ≈ 0,12, por debajo del corte «de tipo 1» | Z3 |
| 19 | Aclaración de la glucosuria | «Aparece por encima del umbral del riñón, unos 180 mg/dL» | Reto 11: ≈ 200 mg/dL y tira «negativa» (0,04). La tira no sale «positiva» hasta ≈ 255 mg/dL (0,51) | Z4 |
| 20 | Aclaración del bicarbonato | «El mapa dice «cetoacidosis» desde que el bicarbonato empieza a bajar» | El mapa lo dice con el bicarbonato en «↓» (≈ 21 mEq/L) **y** las cetonas en ≈ 3,0 mmol/L o más | Z5 |
| 21 | Nota 3 | «Las cetonas suben mucho» | Con déficit 0,5 y ayuno 1, cetonas «↑» (0,41), flecha sola; lo que cambia es el bicarbonato («↓») y el mapa («Cetoacidosis con la glucosa poco alta») | Z7 |

Lo demás cuadra. En concreto: reto 1, glucosuria, diuresis y sed «↑» («de ahí la sed»); reto 3, insulina «↓» (−0,17), gluconeogénesis «↑» y glucemia ≈ 90 mg/dL; reto 4, captación «↓» y glucógeno «↑»; reto 5, cortisol «=» en «Minutos» y «↑↑» en «Días»; reto 7, la tipo 2 sola en «Días» ≈ 165 mg/dL y con el corticoide ≈ 305; reto 8, sin el iSGLT2 ≈ 225 mg/dL con las cetonas en ≈ 3,0 y sin acidosis, y sin el ayuno cetosis sin acidosis (hacen falta los dos); reto 9, glucagón 0,01 (en el sano con la misma rápida, «↑», 0,22) y adrenalina «↑»; reto 10, sin la glucosa por la vena ≈ 40 mg/dL; reto 11, en «Durante» la glucosa sube más (≈ 200 → ≈ 220 mg/dL) y en «Días» sale lo mismo sin la HbA1c; reto 12, sin el riñón no hay hipoglucemia (≈ 80 mg/dL en «Durante»); reto 13, «Antes» ≈ 75, «Durante» y «Al terminar» ≈ 60, y con medio bolo ≈ 95 en los dos.

## 2. Retos y modo reto (Y1–Y15)

### 2.1 La regla del panel y la leyenda

**Y1 · [VISTA] La regla del tipo de diabetes, solo donde el enunciado lo dice, y con los nombres de las placas.**
- Actual (en los 13 retos): «Si el enunciado dice el tipo de diabetes, márcalo también: tipo 1, déficit de insulina; tipo 2, resistencia y déficit.»
- **Principal:** la línea sale solo en los retos cuyo enunciado nombra el tipo (hoy el 7, el 8, el 11 y el 12; la misma expresión del test, `/tipo [12]/`), con el texto del tipo que toca:
  - tipo 2 (retos 7, 8 y 12): «El enunciado dice «diabetes tipo 2»: marca también sus dos causas, resistencia a la insulina y déficit de insulina.»
  - tipo 1 (reto 11): «El enunciado dice «diabetes tipo 1»: marca también su causa, déficit de insulina.»
- Motivos:
  - En nueve retos la regla no se aplica y ocupa una línea del panel (en el móvil, de la nota del reto).
  - En el reto 6 da la lección antes de tiempo. La T2 de la revisión anterior contaba con que quien marque solo la resistencia reciba «Te falta: déficit de insulina»; con «tipo 2, resistencia y déficit» escrito en el panel, quien reconozca una tipo 2 marca las dos sin mirar el péptido C.
  - «Márcalo» pide marcar el tipo, y no hay placa «tipo 2». «Resistencia y déficit» no son los nombres de las placas («Resistencia a la insulina», «Déficit de insulina»).
- Alternativa (solo texto, en los 13): «Si el enunciado dice el tipo de diabetes, marca también sus causas: tipo 1, déficit de insulina; tipo 2, resistencia a la insulina y déficit de insulina.»
- Dónde: `vista.textos.reglaReto` pasa a dos textos (o a una función del enunciado) y `main.ts` la pinta solo si el enunciado nombra el tipo; el test de la T2 comprueba los dos textos y en qué retos salen.

**Y15 · La línea de la leyenda.**
- Actual: «En un reto el dibujo no enseña las causas.»
- **Propuesto:** «Reto sin corregir: el dibujo no enseña el déficit de insulina, la resistencia ni el ayuno.»
- Motivo: «las causas» no es exacto. La comida se ve (reto 13), y el estrés, los corticoides y el riñón se leen en sus valores (rayos y puntos de la suprarrenal, «filtra ↓↓»). Lo que el dibujo calla son tres cosas, y decir cuáles no regala nada: las tres son placas de «Respuesta». «Sin corregir» avisa de que al corregir vuelven.
- Alternativa: como está.

**Y14 · Texto del panel.** «¿Qué causa o causas explican lo que ves? Mira el mapa glucosa–cetonas, los mecanismos y la analítica, y elige una, dos o tres en «Respuesta».» Sin cambios. «(una, dos o tres)» en la pestaña, bien.

### 2.2 Reto a reto

**Y2 · Reto 1, «Lo que lo delataba», punto 4.**
- Actual: «En «Días» el simulador no enseña la HbA1c. En una paciente así, con semanas de síntomas, ya saldría alta.»
- **Propuesto:** «La HbA1c tarda semanas en moverse y en «Días» el simulador no la enseña. Esta paciente lleva semanas con la glucosa alta: la suya ya habría subido.»
- Motivo: «ya saldría alta» es un dato sin frase. Lo que se puede sostener sale de la ficha de la HbA1c (la media de las últimas semanas): si lleva semanas con la glucosa alta, ha subido; cuánto, no lo decimos.
- Alternativa: como está. El resto del reto, sin cambios.

**Y3 · Reto 2.**
- **[DATOS] Principal:** `causas: { resistenciaInsulina: 0.9 }`. Mismas claves y mismos textos.

| | Con 1 (ahora) | Con 0,9 |
| --- | --- | --- |
| glucemia «↑» | 0,280 · ≈ 140 mg/dL | 0,246 · ≈ 135 mg/dL |
| HbA1c «↑» | 0,273 · ≈ 6,4 % | 0,241 · ≈ 6,3 % |
| insulina y péptido C «↑» | 0,267 · ≈ 0,98 nmol/L | 0,237 · ≈ 0,93 nmol/L |
| captación del músculo «↓» (texto) | −0,204 | −0,179 |
| cetonas «=» | 0,00 | 0,00 |

  - Motivo: fila 7 de la tabla. La cifra de la glucemia se redondea de 5 en 5 y 138 sale «≈ 140», la misma que la aclaración da como media de la diabetes, al lado de «sin llegar a diabetes». Con 0,9 todo queda en prediabetes sin tocar una palabra. Los márgenes siguen por encima de 0,015 (el menor, la captación: 0,029). El test de la T7 (HbA1c por debajo de 0,30) pasa igual.
  - Alternativa: dejar 1 y fiarlo al «≈».
- **Punto 3.** Actual: «Sin cetonas: la insulina alta frena la grasa.» → **«Sin cetonas: hay insulina de sobra para que la grasa no se suelte (lipólisis «=») y el hígado no haga cetonas.»**
  - Motivo: fila 8. La lipólisis no baja: se queda en lo normal, que es lo que hay que ver (con resistencia también en la grasa, la insulina alta solo la sujeta).

**Y4 · Retos 4, 5, 7 y 11: «cortisol» en las pistas, «actividad glucocorticoide» en la solución.**
- Pista 1 de los retos 4 y 7, actual: «Mira la adrenalina y la actividad glucocorticoide.» → **«Mira la adrenalina y el cortisol.»** (como ya dicen el 5 y el 11).
- Reto 4, punto 1, actual: «Actividad glucocorticoide muy alta con la adrenalina normal: no es un estrés agudo; el corticoide viene de fuera (por boca, para el asma).» → **«Actividad glucocorticoide muy alta (el medidor «Cortisol», que cuenta también el corticoide que se toma) con la adrenalina normal: no es un estrés agudo; el corticoide viene de fuera (por boca, para el asma).»**
- Reto 7, punto 1, actual: «Actividad glucocorticoide muy alta con la adrenalina normal: un corticoide, no una infección.» → **«Actividad glucocorticoide muy alta (el medidor «Cortisol») con la adrenalina normal: un corticoide, no una infección.»**
- Motivo: fila 6. La pista tiene que nombrar lo que hay en pantalla, y en pantalla pone «Cortisol» (medidor, lista y rótulo «cortisol ↑↑»). Con la misma pista en los cuatro retos, la pista no distingue el corticoide del estrés: lo distingue la adrenalina. La regla de la T5 se mantiene donde importa: la solución no dice «cortisol muy alto», y ahora explica por qué el medidor sí lo dice.
- **Reto 4, punto 4.** Actual: «Los corticoides suben sobre todo la glucosa de la tarde y la de después de comer.» → **«Tomado por la mañana, el corticoide sube sobre todo la glucosa de la tarde y la de después de comer.»**
  - Motivo: la frase guardada (41621661) lo dice de la dosis única de la mañana («once-daily morning glucocorticoids»). Sin esa condición el texto dice más que su fuente.

**Y5 · Reto 5.**
- Enunciado: «La glucosa está alta.» → **«La glucosa está algo alta.»** (fila 12).
- Punto 3, actual: «Una glucosa alta por el estrés no es una diabetes: se repite pasado el cuadro. La HbA1c, que en «Minutos» no se mueve, descubre la diabetes que no se conocía.»
- **Propuesto:** «Una glucosa alta por el estrés no es una diabetes: el análisis se repite cuando pase el cuadro. La HbA1c, que un estrés de horas no mueve, sirve para descubrir una diabetes que no se conocía.»
- Motivos: «se repite pasado el cuadro» se lee como que la glucosa alta vuelve. En «Minutos» la HbA1c no «no se mueve»: sale «—» y «solo en estable»; lo que importa es por qué sirve (unas horas no la cambian). «La diabetes que no se conocía» da por hecho que la hay.
- El lactato «↑» (≈ 2,4 mmol/L) y «cetonas ↑» en el rótulo del hígado se ven y no se explican: no son claves y las fichas lo cuentan. Sin cambios.

**Y6 · Reto 6, enunciado.**
- Actual: «Varón de 58 años con sobrepeso. Desde hace meses tiene más sed y se levanta por la noche a orinar. En el análisis la HbA1c está alta.»
- **Propuesto:** «Varón de 58 años con sobrepeso. No nota nada especial; si acaso, algo más de cansancio. En un análisis de rutina la HbA1c sale alta, ya en rango de diabetes.»
- Motivo: fila 1. En el simulador la glucemia de estado estable es la media (≈ 160 mg/dL), por debajo del umbral del riñón: no hay glucosa en la orina, ni más orina, ni sed. Un enunciado con sed y nicturia manda al estudiante a mirar la sed y la diuresis, que están en «=». El paciente sin síntomas, descubierto en un análisis, es además el habitual, y «ya en rango de diabetes» lo separa del reto 2 («sin llegar a diabetes») sin nombrar el tipo (la regla de la T2 se cumple: no dice «tipo 2»).
- Alternativa: dejar los síntomas y añadir un punto: «La sed y la orina no salen en el simulador: aquí la glucosa es la media del día y no llega al umbral del riñón.» Explica el desajuste en lugar de quitarlo.
- **Punto 2,** retoque: «Péptido C normal: el páncreas fabrica lo de siempre, pero con resistencia haría falta mucho más (en el reto 2 sube); la insulina no basta.» El paréntesis manda a la comparación que hace la lección. Opcional.

**Y7 · Reto 7, «Lo que lo delataba», punto 3.**
- Actual: «La insulina sube algo, pero no basta.»
- **Propuesto:** «La insulina y el péptido C suben algo: el páncreas aún responde, pero no basta.»
- Motivo: fila 11; el péptido C es clave y nadie lo nombra. Pista 1 y punto 1, en Y4.

**Y8 · Reto 8.**
- Punto 1, actual: «Cetonas altas y bicarbonato bajo con la glucosa poco alta: cetoacidosis sin la glucosa muy alta.» → **«Cetonas altas y bicarbonato bajo con la glucosa poco alta: es una cetoacidosis, aunque la glucosa no lo parezca.»** (la frase decía lo mismo dos veces).
- Punto 3 (T9), actual: «…Por eso una tipo 2 puede hacer cetonas.» → **«Péptido C muy bajo: después de veinte años le queda poca célula β, y sin comer fabrica aún menos insulina. Por eso esta paciente, con una tipo 2, puede hacer cetonas.»**
  - Motivo: «una tipo 2 puede hacer cetonas» generaliza; lo que el reto enseña es esta paciente (poca reserva y sin comer). El punto en sí está bien y hace falta: con valores sale ≈ 0,12 nmol/L, por debajo del corte que «sugiere una tipo 1» (ver Z3).
- Punto 4, actual: «El iSGLT2 saca glucosa por la orina: la glucosa no avisa y el hígado sigue haciendo cetonas.»
- **Propuesto:** «El iSGLT2 saca glucosa por la orina. Sin él la glucosa estaría bastante más alta y avisaría; con él parece poca cosa, y las cetonas suben más.»
  - Motivo: es lo que el modelo enseña al quitar la pastilla (≈ 225 mg/dL frente a ≈ 140, y las cetonas en el borde, sin acidosis), y es por qué «la glucosa no avisa». «El hígado sigue haciendo cetonas» no decía qué pone el fármaco.
- Punto 5, enunciado y pistas: sin cambios. Las dos frases del reto respaldan lo que dicen.

**Y9 · Reto 9.**
- Punto 2, actual: «El intestino está vacío: se puso la rápida y no llegó a comer.» → **«El intestino no trae glucosa (dice «entre comidas»): se puso la rápida y no llegó a comer.»** (fila 9).
- Punto 4 (T10), actual: «El glucagón no sube: en la tipo 1 esa defensa falla.»
- **Propuesto:** «El glucagón no sube: en la tipo 1 de años esa defensa se pierde. Queda la adrenalina, que aquí sube y da los síntomas; también puede fallar.»
  - Motivo: el punto es correcto y el modelo lo enseña (0,01; en el sano con la misma rápida, 0,22). La frase guardada (12766131) habla de las dos respuestas, glucagón y adrenalina: el texto puede decir que la segunda es la que queda y que tampoco es segura, que es la lección para quien atiende a la paciente. «De años» porque no es del primer día (ella lleva dieciocho).
- Lo demás, sin cambios. «Confusa» con ≈ 40 mg/dL y «Hipoglucemia importante» cuadran.

**Y10 · Reto 10.**
- Enunciado: «Le ponen insulina por la vena…» → **«Le ponen insulina rápida por la vena…»** (en la pestaña es «Insulina rápida»).
- Pista 1, actual: «Compara las cetonas y la glucosa con las de la partida (al llegar).»
- **Propuesto:** «Cambia a «Días»: así llegó. Vuelve a «Horas» y compara las cetonas y la glucosa.»
  - Motivo: fila 2. Comprobado: en «Días» las ruedas del reto dan el paciente al llegar (≈ 330 mg/dL, cetonas «↑↑», bicarbonato «↓↓»), porque la rápida y la glucosa por la vena solo actúan en «Horas»; la línea «no es la escala del reto» y su botón devuelven a «Horas». Es la misma solución que la Y14 de la insuficiencia cardíaca. Ver D2.
- Punto 1: «…y bicarbonato bajo, una cetoacidosis.» → **«…y bicarbonato muy bajo: una cetoacidosis.»** (fila 3).
- Punto 2, actual: «En horas la insulina frena la grasa: bajan las cetonas y la glucosa, y vuelve el bicarbonato; la glucosa por la vena evita que la glucosa caiga demasiado.»
- **Propuesto:** «En horas la insulina frena la grasa: bajan las cetonas y la glucosa, y vuelve el bicarbonato. En el simulador lo hacen a la vez; en el paciente las cetonas tardan más, y por eso la insulina sigue con la glucosa ya normal y se añade glucosa por la vena para que no caiga.»
  - Motivo: fila 4. Es el límite que ya dicen los casos 24 y 25 y la ficha de la insulina rápida, y aquí explica para qué es la glucosa (sin ella, ≈ 40 mg/dL en el simulador). La revisión anterior dio el límite por dicho en el reto; no lo estaba.
  - Fuente: se añade a `Reto.fuentes` del 10 la frase del caso 25, ya en el repositorio y cotejada (21255074): «When the blood glucose falls below 14 mmol/l, 10% glucose should be added to allow the fixed-rate insulin to be continued.»
- Punto 3 (T11), actual: «El potasio, que estaba alto, baja: la insulina lo mete en las células. En la cetoacidosis falta potasio en el cuerpo aunque el análisis salga normal: se vigila y se repone.»
- **Propuesto:** «El potasio baja: la insulina lo mete en las células. Al llegar salía en la parte alta, pero en la cetoacidosis falta potasio en el cuerpo aunque el primer análisis sea normal: se vigila y se repone.»
  - Motivo: fila 5. «Estaba alto» junto a ≈ 4,9 mmol/L choca (es la regla de «el verbo en lugar del adjetivo» de los otros temas). «El primer análisis» es lo que dice la frase («an initially normal serum potassium level»).
- **[DATOS] Test:** el potasio final está en «↓» por 0,008. El texto dice «baja» (de la partida al final: 0,26 → −0,16), no «está bajo». Que el test de «lo que cuentan los retos» fije la bajada (al menos 0,3 entre la partida y el final) y no la flecha.

**Y11 · Reto 11.**
- Enunciado: «Dice que hoy no se encuentra muy allá…» → **«Dice que hoy no se encuentra bien…»** (registro; «muy allá» no lo entiende todo el mundo).
- Punto 2: «Adrenalina y cortisol altos: está enferma…» → **«Adrenalina muy alta y cortisol alto: está enferma…»** (fila 10).
- Punto 5 (T12): sin cambios. Es exacto (HbA1c «↑», ≈ 8,0 %) y hace falta.
- Puntos 1, 3 y 4: sin cambios. El día de enfermedad está en el caso 44 con sus frases.

**Y12 · Reto 12, punto nuevo (el quinto).**
- **Propuesto:** «La glucosa de reposo y la HbA1c salen normales, tirando a bajas: con el riñón así, la misma pastilla baja la glucosa más de la cuenta, también fuera de la sesión.»
- Motivo: fila 14. Está en pantalla (HbA1c ≈ 5,0 %; sin el riñón, ≈ 5,4 %) y sorprende en un «tipo 2 de muchos años»; es lo que dice la I2, que salta al corregir. Sale del modelo: no añade dato.
- Alternativa: sin el punto. El resto del reto, sin cambios.

**Y13 · Reto 13, punto nuevo (entre el 2 y el 3).**
- **Propuesto:** «Ya antes de empezar iba justa: una hora después de comer con el bolo entero, la glucosa estaba por debajo de lo recomendado para entrenar con insulina (mira «Antes»).»
- Motivo: fila 13. En «Antes» sale ≈ 75 mg/dL con la nota «Empieza por debajo de lo recomendado» (126–180 mg/dL en la tipo 1); el reto está en «Al terminar» y esa nota no se ve. Es la decisión que le toca al fisioterapeuta: medir antes. La pista 2 ya manda comparar los tres momentos.
- «Con la mitad del bolo no habría bajado»: comprobado (≈ 95 mg/dL en «Durante» y «Al terminar»). Sin cambios en lo demás.

**Retos 3 y 4 (resto).** Sin cambios. En el 3, «cetonas en la orina» en el enunciado y β-hidroxibutirato en sangre en la analítica: vale (la tira de orina es cómo se encuentran en una revisión).

## 3. Notas, interacciones, avisos y valores (Z1–Z12)

### 3.1 Valores orientativos

**Z1 · [VISTA] La aclaración de la glucemia, por escala y fuera del paréntesis.**
- Actual (una sola, entre paréntesis tras «normal 70–130 mg/dL»): «en estado estable, la glucosa habitual del paciente, la que resume la HbA1c: en el sano, unos 90–100 de media; diabetes es una HbA1c de 6,5 % o más (media de unos 140 mg/dL). En «Minutos», «Horas» y la sesión, la del momento: en el sano va de 70 a 130 a lo largo del día; en ayunas, diabetes desde 126; dos horas tras una sobrecarga, intolerancia de 140 a 199 y diabetes desde 200. Tras una comida el simulador exagera el pico. Hipoglucemia por debajo de 70 (por debajo de 54, importante)»
- **Principal:** dos aclaraciones y la aplicación enseña la de la escala en la que se está, en una línea propia bajo la cifra (sin paréntesis):
  - estado estable: «La glucosa habitual del paciente, la que resume la HbA1c. En el sano, unos 90–100 de media. Una media de unos 140 corresponde a una HbA1c de 6,5 %, el corte de la diabetes.»
  - las demás escalas y la sesión: «La glucosa de ese momento. En el sano va de 70 a 130 a lo largo del día. En ayunas, diabetes desde 126; dos horas tras una sobrecarga de glucosa, desde 200. Hipoglucemia por debajo de 70; importante por debajo de 54. Tras una comida el simulador exagera el pico.»
- Motivos: fila 16. En estado estable el lector no necesita los cortes en ayunas (la U2 ya los sacó de ahí por eso) y en «Horas» no necesita la HbA1c. Partida en dos, cada mitad cabe en tres líneas y no lleva paréntesis dentro. La intolerancia a las dos horas (140–199) se cae: es el dato que menos se usa en el simulador y el que más alarga; su frase (33651569) deja de hacer falta en `fuentesValores`.
- Alternativa (solo texto, una aclaración): «en estado estable, la glucosa habitual del paciente, la que resume la HbA1c: unos 90–100 en el sano y unos 140 con una HbA1c de 6,5 %, el corte de la diabetes. En las demás escalas y en la sesión, la de ese momento: de 70 a 130 en el sano; en ayunas, diabetes desde 126. Hipoglucemia por debajo de 70; importante por debajo de 54. Tras una comida el simulador exagera el pico». Más corta y sin paréntesis dentro, pero sigue enseñando las dos mitades a la vez.
- Dónde: `ValorOrientativo` con una aclaración opcional para fuera del estado estable (por ejemplo `aclaracionMomento`), que usan la ficha y el `title` de la celda. Ver D1.

**Z2 · «Días» en la aclaración de la glucemia y en la nota de Ajustes.**
- Nota de Ajustes, actual: «…En estado estable, la glucemia es la habitual del paciente; en «Minutos», «Horas» y la sesión, la del momento…»
- **Propuesto:** «…En estado estable, la glucemia es la habitual del paciente; en las demás escalas y en la sesión, la de ese momento…»
- Motivo: fila 17. En «Días» (uno a tres días) la HbA1c no se mueve y la glucemia es la de esos días: va con «el momento», no con «la habitual». Los retos 1, 3, 7 y 8 están en «Días». En Z1 ya está escrito así.
- El resto de la nota, sin cambios: la frase de la flecha sola hace falta (potasio «↑» con ≈ 4,9, creatinina, péptido C «↓» con ≈ 0,40 en el ayuno).

**Z3 · Péptido C: los cortes son para quien ya tiene diabetes.**
- Actual: «sale del páncreas con la insulina propia: la inyectada no lo lleva. Por debajo de 0,2 sugiere una diabetes tipo 1 y por encima de 0,6, una tipo 2. Con la enfermedad renal sale más alto (se elimina por el riñón). Los cortes dependen del laboratorio»
- **Propuesto:** «sale del páncreas con la insulina propia: la inyectada no lo lleva. Sirve para clasificar a quien ya tiene diabetes: por debajo de 0,2 sugiere una tipo 1 y por encima de 0,6, una tipo 2. Sin diabetes, 0,6 es lo normal. Con la enfermedad renal sale más alto, porque se elimina por el riñón. Los cortes dependen del laboratorio»
- Motivo: fila 18. El ancla del sano es 0,60 nmol/L: leído tal cual, cualquier persona sana «sugiere una tipo 2». Los cortes del artículo (40781799) son para distinguir un tipo de otro.
- Frase nueva, cotejada (23413806): «The key current clinical role of C-peptide is to assist classification and management of insulin-treated patients.»
- El reto 8 (≈ 0,12 en una tipo 2) queda explicado en su punto 3; «sugiere» ya deja sitio a la excepción.
- Alternativa: solo añadir «en quien ya tiene diabetes» y dejar lo demás.

**Z4 · Glucosuria: el simulador la marca más tarde.**
- Actual: «aparece por encima del umbral del riñón, unos 180 mg/dL. Con un iSGLT2 la tira sale muy positiva siempre: es el efecto del fármaco, no mal control (el simulador la deja en «positiva»)»
- **Principal (texto):** «aparece por encima del umbral del riñón, unos 180 mg/dL; el simulador no la marca «positiva» hasta unos 250. Con un iSGLT2 la tira sale muy positiva siempre: es el efecto del fármaco, no mal control; el simulador la deja en «positiva»»
- Motivo: fila 19. El umbral de la relación está en 0,4 (≈ 180), pero la flecha no pasa a «↑» hasta 0,15 de glucosuria, que es una glucemia de ≈ 0,51 (≈ 255 mg/dL). Entre 180 y 250 la pantalla dice «negativa» (reto 11; la tipo 2 con déficit 0,5, ≈ 225).
- Alternativa **[DATOS]:** una banda más, «indicios», entre 0,03 y 0,15 (reto 11, 0,04; la tipo 2 con ≈ 225 mg/dL, 0,09; con ≈ 185, 0,01 y «negativa»). La flecha seguiría en «=», como las cetonas entre 0,6 y 1,5. Cuadra mejor con una tira real, pero cambia la tabla caso a caso del test.

**Z5 · Bicarbonato: cuándo dice el mapa «cetoacidosis».**
- Actual: «…El mapa dice «cetoacidosis» desde que el bicarbonato empieza a bajar; el criterio clínico es 18 mEq/L o menos…»
- **Propuesto:** «…El mapa dice «cetoacidosis» con las cetonas desde 3,0 mmol/L y el bicarbonato ya en «↓» (unos 21 mEq/L); el criterio clínico es 18 mEq/L o menos…»
- Motivo: fila 20. Es la regla de `mapaGlucosaCetonas` dicha con las cifras que se ven. «Empieza a bajar» no dice desde dónde, y calla la condición de las cetonas.

**Z6 · Cetonas, HbA1c, lactato, potasio, natremia, creatinina y diuresis.** Sin cambios. Comprobado: «=» de las cetonas llega a ≈ 1,5 mmol/L y la franja «cerca de la cetosis» es 0,6–1,5; HbA1c «—» fuera del estado estable; el lactato no pasa de ≈ 3,0 en los retos ni en las interacciones.

### 3.2 Notas entre causas

**Z7 · Nota 3, «Sin comer y con poca insulina».**
- Actual: «Sin comer, la insulina baja y la grasa se suelta; si además hay poca insulina, las cetonas suben mucho aunque la glucosa no sea muy alta.»
- **Propuesto:** «Sin comer, la insulina baja y la grasa se suelta. Si además falta célula β, las cetonas pueden subir hasta acidificar la sangre aunque la glucosa no sea muy alta.» (162 caracteres)
- Motivos: fila 21; «suben mucho» con una flecha sola incumple la regla de «muy». Lo que el modelo enseña con la pareja es la acidosis (bicarbonato «↓», «Cetoacidosis con la glucosa poco alta»), que ninguna da sola. «La insulina baja… si además hay poca insulina» repite la palabra con dos sentidos: el segundo es la causa (falta célula β). «Pueden», porque con las ruedas bajas la nota salta y no hay acidosis.

**Z8 · Notas 1, 4 y 5: retoques.**
- Nota 1: «…la glucosa sube más que con cada una. Es la diabetes tipo 2.» → **«…la glucosa sube más que con cada defecto por separado. Es la diabetes tipo 2.»** («cada una» no tiene a qué referirse: el título habla de defectos). 178 caracteres.
- Nota 4: «…la glucosa sube mucho más; sobre todo por la tarde y después de comer.» → **«…la glucosa sube mucho más. Si se toma por la mañana, sobre todo por la tarde y después de comer.»** (lo mismo que Y4: la frase es de la dosis de la mañana). 208 caracteres. «Mucho más» cuadra: ≈ 265 mg/dL con la pareja frente a ≈ 135–140 con cada una.
- Nota 5: «…el péptido C sale más alto sin que el páncreas fabrique más: no se lee igual.» → **«…el péptido C sale más alto sin que el páncreas fabrique más: hay que leerlo sabiendo cómo filtra el riñón.»** («no se lee igual» no dice qué hacer). 184 caracteres.
- Nota 2: sin cambios. Comprobado en «Días», estado estable y «Horas» (cetonas «↑» y, con la rueda del estrés en 1, cetoacidosis en el mapa); en «Minutos» no salta y no hay cetonas.

### 3.3 Interacciones de los tratamientos

**Z9 · I4, «GLP-1 con sulfonilurea o insulina».**
- Actual: «El GLP-1 solo no da hipoglucemia, pero suma a las que sí la dan: a menudo hay que bajar su dosis.»
- **Propuesto:** «El GLP-1 solo no da hipoglucemia, pero suma a las que sí la dan: a menudo hay que bajar la dosis de la sulfonilurea o de la insulina.» (133 caracteres)
- Motivo: «su dosis» se lee como la del GLP-1, y es al revés. La frase guardada lo dice (26177483, vuelta a cotejar): «…but the dose of concomitant sulphonylurea or insulin may have to be decreased to reduce the risk of hypoglycemic episodes.»

**Z10 · I5, «Glucagón sin reserva».**
- Actual: «…Tras días sin comer o con pocos hidratos casi no queda: funciona peor; hace falta glucosa.»
- **Propuesto:** «…Tras días sin comer o con pocos hidratos casi no queda y el glucagón apenas la sube: hace falta glucosa.» (166 caracteres)
- Motivo: «funciona peor» se queda corto para lo que el modelo enseña (en el caso 23 no la sube nada) y deja suelto «hace falta glucosa».

**Z11 · I1, I2, I3, I6 e I7.** Sin cambios. Comprobado: I7 en las cinco situaciones (lactato ≈ 2,4 con el estrés y ≈ 3,0 con la metformina encima, también en «Minutos»); I3, lactato ≈ 1,7 → ≈ 3,0 con el riñón; I6, cetonas «↑» con la glucosa «=» en «Días». Ver D4 para «Horas» con la partida aguda.

### 3.4 Avisos

**Z12 · Durante el reto no sale ninguno; al corregir, los que tocan.** Comprobado en el código (`enReto()` anula avisos, notas, interacciones y la nota de tope) y en la pantalla del reto 8. Bien así: el aviso «Cetoacidosis sin la glucosa muy alta» dice «con un iSGLT2, o con poca insulina y sin comer», que en el reto 8 sería la respuesta. El nombre de la zona del mapa («Cetoacidosis con la glucosa poco alta») sí se ve: es un valor. Sin cambios.

## 4. Dudas de interfaz (D1–D5)

**D1 · [VISTA] La aclaración, fuera del paréntesis.** En la ficha, la cifra, el rango y la aclaración van seguidos: «≈ 160 mg/dL (9,0 mmol/L) · normal 70–130 mg/dL (aclaración)». Con una aclaración de más de una frase, el paréntesis no se sostiene, y la segunda unidad ya gasta uno. **Principal:** en la ficha, la aclaración en un párrafo propio debajo, sin paréntesis y con mayúscula inicial; en el `title` de la celda, tras un punto. Vale para los cuatro temas (en los otros las aclaraciones son cortas y no cambia nada más que el signo). Alternativa: solo en la glucemia, con Z1.

**D2 · [VISTA] La partida de «Horas» en el mapa.** En «Horas» la estela del mapa solo lleva el punto de «Horas»; en las otras escalas lleva las anteriores («M», «D·E»). La partida es lo que más ayuda a leer «Horas» (el reto 10, los casos 24–26 y 44) y hoy solo se ve con los valores activados. **Principal:** no tocarlo en la G8d; la pista del reto 10 se arregla con Y10. **Alternativa:** un punto «P» (la partida) en la estela de «Horas», con su entrada en la leyenda («P la partida»). Es un cambio de la vista del mapa que merece su propia fase y capturas; lo dejo anotado para Edu.

**D3 · «Baja ≈ 0,2» dentro de lo normal.** En «Horas» con valores, las cetonas del reto 9 salen «≈ 0,3 → ≈ 0,1 mmol/L · baja ≈ 0,2 · normal < 0,6»: una diferencia entre dos cifras normales se lee como un hallazgo. **Principal:** dejarlo; la flecha «=» manda y la nota de Ajustes lo cubre. Alternativa [VISTA]: si la partida y el final están los dos en «=», decir «sin cambios» en lugar de la diferencia.

**D4 · Notas e interacciones del riñón en «Horas» con la partida aguda.** La nota 5, la I2 y la I3 saltan en «Horas» con cualquier partida, y en la aguda el riñón no actúa (creatinina «=»; con metformina y riñón, lactato ≈ 1,7 como sin él). La T16 lo aceptó porque `escalas` no distingue la partida. **Principal:** seguir aceptándolo: la partida aguda con enfermedad renal y metformina o sulfonilurea es una combinación rara de montar, y el texto no es falso para el paciente. **Alternativa [MODELO]:** que una interacción pueda pedir la partida (`partidas: ['cronica']`). Toca la regla de los avisos y el motor por tres textos; no lo recomiendo en la G8d.

**D5 · La línea de la leyenda en las capturas del móvil.** En `movil-g-reto-13-al-terminar-sin-corregir.png` (página entera) la barra fija del reto tapa el final de la leyenda y la línea «En un reto…» no se ve. Es de la captura, como la B1 de la IC9 y la D6 de la G6e. Que la G8d lo confirme en `-dibujo` al rehacer las capturas, sobre todo si Y15 alarga la línea a dos renglones en el móvil.

## 5. Fuentes nuevas

Una frase de un artículo, cotejada con E-utilities y la normalización de `scripts/cotejo.ts`:

| PMID | Para | Frase | Cita |
| --- | --- | --- | --- |
| 23413806 | Z3, aclaración del péptido C (`fuentesValores`) | «The key current clinical role of C-peptide is to assist classification and management of insulin-treated patients.» | Jones AG, Hattersley AT. The clinical utility of C-peptide measurement in the care of patients with diabetes. *Diabet Med.* 2013;30:803-17 |

No está en `src/fisiologia/bibliografia.ts`: hay que añadirlo (que la G8d compruebe los autores y la cita al hacerlo).

Vueltas a cotejar, ya en el repositorio: 26177483 (Z9, la I4) y 23413806, segunda frase del mismo resumen, por si se prefiere: «C-peptide is produced in equal amounts to insulin and is the best measure of endogenous insulin secretion in patients with diabetes.»

Frase que cambia de sitio, sin cotejo nuevo: 21255074 («When the blood glucose falls below 14 mmol/l, 10% glucose should be added to allow the fixed-rate insulin to be continued.»), del caso 25 a `Reto.fuentes` del reto 10 (Y10). Frase que deja de hacer falta si se aprueba Z1: 33651569 (intolerancia a las dos horas).

Lo que no lleva fuente nueva y por qué: Y2 (sale de la ficha de la HbA1c), Y6 (un enunciado, no un dato), Y8, Y12 e Y13 (lo que el modelo enseña), Y9 (frase ya guardada, 12766131), Y4 y Z8 (frase ya guardada, 41621661), Z4 y Z5 (reglas del simulador).

## 6. Lo que decide Edu

Con la opción principal en todo, la G8d es de textos, con cuatro cambios de vista pequeños y dos de datos:

| Qué | Principal | Alternativa |
| --- | --- | --- |
| Y1 [VISTA] regla del panel | Solo en los retos 7, 8, 11 y 12, con el texto de su tipo | Un texto en los 13, con los nombres de las placas |
| Y3 [DATOS] reto 2 | Resistencia 0,9 (≈ 135 mg/dL, ≈ 6,3 %) | Dejar 1 |
| Y6 reto 6 | Enunciado sin sed ni nicturia | Dejarlos y explicarlo en la solución |
| Y10 reto 10 | Pista por «Días», límite de las cetonas dicho, potasio con el verbo | — |
| Y12, Y13 | Un punto nuevo en cada reto | Sin ellos |
| Y15 leyenda | Decir qué tres cosas no enseña | Como está |
| Z1 [VISTA] glucemia | Dos aclaraciones, por escala | Una, más corta |
| Z3 péptido C | Texto nuevo con la frase de 23413806 | Solo «en quien ya tiene diabetes» |
| Z4 glucosuria | Decirlo en la aclaración | [DATOS] banda «indicios» |
| D1 [VISTA] | Aclaración en párrafo propio, los cuatro temas | Solo la glucemia |
| D2, D3, D4 | No tocar | Punto «P» en el mapa · «sin cambios» · [MODELO] `partidas` |

Para el resumen de contenido de Edu (`cambios-contenido.md`, apartado nuevo «G8d»):

- Ningún peso, ninguna relación, ninguna regla de aviso y ninguna instantánea cambian. Las claves de los 13 retos conservan sus flechas (el reto 2 cambia de valores con Y3, no de flechas).
- Un supuesto que conviene que valide: en el reto 9, «en la tipo 1 de años esa defensa se pierde» (el glucagón) se apoya en una frase sobre la diabetes con déficit de insulina en general.
- Dos límites del simulador que ahora se dicen en un reto: las cetonas y la glucosa bajan a la vez al tratar (reto 10) y la tira de glucosa no sale «positiva» hasta ≈ 250 mg/dL (Z4).
- Una observación sin cambio: en estado estable la tipo 2 «típica» del simulador (≈ 160 mg/dL de media) no tiene sed ni glucosuria; aparecen con el déficit en 0,6–0,7 (≈ 265–295 mg/dL), ya con cetosis. Es coherente con U2 (la glucemia es la media) y por eso Y6 quita los síntomas del enunciado.

## 7. Orden de aplicación para la G8d

1. **Datos de los retos** (`src/temas/glucemia/retos.ts`): Y3 (resistencia 0,9 y punto 3), Y2, Y4 (pistas de los retos 4 y 7; punto 1 del 4 y del 7; punto 4 del 4), Y5, Y6, Y7, Y8, Y9, Y10 (enunciado, pista 1, puntos 1–3 y la frase de 21255074 en `fuentes`), Y11, Y12 e Y13. Actualizar el comentario de cabecera (ya no «textos provisionales»).
2. **Regla del panel** (Y1): los dos textos en `vista.textos` y la condición en `main.ts` (el enunciado nombra el tipo). **Leyenda** (Y15) en `vista.ts`.
3. **Notas e interacciones** (`notas.ts`): Z7, Z8, Z9 y Z10. Todas caben en 260 caracteres (longitudes arriba).
4. **Valores** (`valores.ts` y `src/motor/valores.ts`): Z1 (segunda aclaración de la glucemia y quitar 33651569 si nada más la usa), Z2 (nota de Ajustes), Z3 (texto y frase nueva en `fuentesValores`; 23413806 en `bibliografia.ts`), Z4 y Z5. **D1** en `ficha.ts` y en el `title` de la celda (`main.ts`), para los cuatro temas.
5. **Tests:**
   - `retos-glucemia.test.ts`: la regla solo en los retos que nombran el tipo y con su texto (Y1); `fuentes` del reto 10 con 21255074; el potasio del reto 10 baja al menos 0,3 de la partida al final (Y10); en el reto 6, sed, diuresis y glucosuria en «=» (lo que ahora cuenta el enunciado, Y6); en el reto 13, la glucemia de «Antes» por debajo de 0,15 con la nota de precaución (Y13); en el reto 12, HbA1c «=» (Y12); en el reto 8, sin el iSGLT2 la glucemia al menos 0,1 más alta y sin cetoacidosis (Y8); en el 9, el glucagón del sano con la misma rápida en «↑» (Y9). Las pistas de los retos 4, 5, 7 y 11 dicen «cortisol» (Y4).
   - `valores-glucemia.test.ts`: la aclaración de cada escala (Z1); la tabla caso a caso solo cambia si se elige la alternativa de Z4.
   - `notas-glucemia.test.ts`: sigue valiendo (260 caracteres, parejas y escalas).
6. **Cotejo:** `NODE_USE_ENV_PROXY=1 npm run cotejar -- glucemia` (una frase más, o la misma cuenta si se quita la de 33651569).
7. **Documentos generados:** `npm run revision-retos -- glucemia`, `npm run revision-fichas -- glucemia` y `npm run fuentes -- glucemia`; `notas-interaccion.md` (quitar «textos provisionales»), `cambios-contenido.md` (apartado «G8d», con lo del apartado 6), `estado.md`, la fila de este documento en `CLAUDE.md` y este documento con «Aprobada… y aplicada en la G8d».
8. **Capturas** (`node scripts/capturas-g8.mjs`, sustituyendo, no sumando: el límite de tamaño de `docs/glucemia/` sigue en 30 MB): la nota del reto 1 en el móvil sin la regla y la del 8 con ella (Y1), el reto 2 corregido con valores (≈ 135 mg/dL, Y3), el reto 10 sin corregir en «Horas» y en «Días» (Y10), la ficha de la glucemia en estado estable y en «Horas» (Z1, D1), la nota de Ajustes (Z2) y la leyenda en `-dibujo` en el móvil (Y15, D5). Los otros tres temas, una ficha con valores cada uno para ver D1.
9. **Verificación:** `npm run typecheck`, `npx vitest run` y `npm run build`; las siete instantáneas, sin regenerar (ninguna debe cambiar: los retos de la glucemia no están en ellas y no se toca ningún peso).

**¿Hace falta otra revisión de Fable?** No, si se aplican las opciones principales tal como están escritas: los textos nuevos van literales en este documento. Sí conviene una mirada corta (no una fase) si Edu elige la banda «indicios» de Z4, el punto «P» de D2 o cambia el enunciado del reto 6 por otro distinto del propuesto.
