# Vista de la glucemia: «el combustible» y el mapa glucosa–cetonas (fase G4, diseño)

28 nov 2026 · Diseño de la vista central y del indicador principal del tema de glucemia, con el sistema visual «Radiostasis» (colores, tipografía y componentes de la hipertensión, la natremia y la insuficiencia cardíaca). Sigue el modelo de la IC4 (`docs/insuficiencia-cardiaca/vista-ic4.md`) y aprovecha lo que enseñó la IC9: **el móvil enseña la vista entera desde el principio**. Lo programa la G5 en `src/app/glucemia/`. Los textos son provisionales y los revisa Fable 5.2 en la G5.

**Valores del motor (desde la G3c).** El diseño se hizo con valores puestos a mano; desde la G3c, `prototipo/datos.js` son los del motor calibrado (`simular`, tres escalas, 4 decimales) y la tabla lleva las seis correcciones de la revisión de la calibración (sección «Correcciones de la G3b»).

## Dónde está el diseño

- **Sin artefacto publicado** (así lo pidió el encargo): el lienzo son páginas HTML autónomas en `docs/glucemia/prototipo/`, sin dependencias externas (ni fuentes de Google: usan la pila `IBM Plex Sans Condensed, Arial Narrow, sans-serif`, y con la letra de reserva, más ancha que la condensada, todo cabe; en la app cabe con holgura).
  - `Glucemia.html`: la pantalla del tema. **La misma página es el móvil (≤ 720 px) y el escritorio**, como la app. Selector de caso y de escala, pausa, Retro/Clásico. Parámetros: `?caso=sano|comida|ayuno|tipo1|residual|tipo2|tipo2comida|estres|tipo1infeccion|renal&escala=minutos|dias|estable&tema=clasico&letra=1.3` (`letra` simula la letra grande del navegador: el texto HTML crece y el SVG no).
  - `GlucemiaVista.html`: galería de 16 estados en la disposición del escritorio (con su mapa) y 6 en la del móvil.
  - `GlucemiaMapa.html`: el mapa con todos los casos, la tabla de lecturas, dos estelas y el mapa del móvil.
  - `GlucemiaPiezas.html`: catálogo de las seis piezas (normal y un extremo), para el rediseño común.
  - `glucemia.js`: **la tabla de abajo hecha código** (`calcular`, las piezas, el tronco, `svgVista`, `leerMapa`, `svgMapa` y `comprobar`, que mide los rótulos). `comun.js`: mandos, ventanas, salidas y analítica, solo para colocarlos. `datos.js`: los valores del motor (G3c).
  - `capturas/`: móvil 412 × 915 (pantalla, página entera y `-dibujo`; casos 1, 2, 3, 4 en «Días» y estable, 7, 9 en «Minutos» y «Días», y el 4 con letra × 1,3) y escritorio 1366 × 768 (casos 1, 2, 3, 4, 7, 9, el 11 en Clásico y el 15 con letra grande); `galeria-estados.png`, `mapa-casos.png` y `piezas.png`. Las sacó un script de Playwright que además comprueba en cada escena que no hay errores, que ningún rótulo se sale del viewBox ni pisa otro rótulo, una pieza o el tronco (medido con `getBBox`), y que no hay scroll horizontal: **cero fallos**.

## Decisiones de diseño

1. **Seis piezas y un tronco, no cajas sueltas.** La vista es la sangre (un tronco vertical en el centro) y seis órganos que se enchufan a ella: a la izquierda **hígado, grasa y músculo**; a la derecha **páncreas, intestino y riñón con la suprarrenal**. La posición es casi anatómica (el hígado arriba a un lado, el páncreas y el intestino al otro, el riñón y el músculo abajo) y deja juntos a los que se hablan: la grasa debajo del hígado (los ácidos grasos suben al hígado y vuelven como cetonas) y el intestino debajo del páncreas (las incretinas suben al islote).
2. **Cada pieza en su caja de 176 × 120, sin texto dentro y con el puerto a la sangre a la derecha.** En la columna derecha la pieza se dibuja en espejo. La pieza solo recibe los valores del modelo; la disposición decide dónde va y dónde van sus rótulos. Así **el móvil y el escritorio usan las mismas piezas y las mismas fórmulas**, y las piezas sirven tal cual para el rediseño común (punto 9 del plan).
3. **Pensado primero para el móvil (412 × 915).** viewBox 400 × 562 a todo el ancho (unos 380 px, escala 0,95): dos columnas de piezas a los lados del tronco y los rótulos **encima** de cada pieza (17 px y dos líneas de 13,5 px). Se ve **todo el dibujo en una pantalla**, sin recorte ni scroll horizontal, también con la letra × 1,3 (el SVG no crece y las notas en HTML sí). El mapa queda debajo, como el perfil de la IC.
4. **Escritorio (1366 × 768).** viewBox 800 × 424: las mismas dos columnas en el centro y los rótulos **a los lados** (15 px y 13 px), alineados hacia la pieza. El nombre de la zona del mapa sale también en el título de la tarjeta («El combustible · Cetoacidosis»), como la etiqueta de la cabecera de la IC, porque a 768 de alto el mapa queda bajo el pliegue.
5. **Formas, no solo colores.** Cada cosa que circula tiene su forma: glucosa = **círculo** crema; cetonas = **rombo** violeta; insulina = **hexágono** verde (la «llave»); glucagón = **triángulo** coral; ácidos grasos = **gota alargada** amarilla; incretinas = **cruz** azul claro. Lo perdido se dibuja en **punteado** (células β, glomérulos, ranuras vacías); la resistencia, con un **rayado** sobre los receptores. Las flechas «↑↓=» de los rótulos dicen lo mismo que el dibujo. Leyenda en HTML bajo la vista.
6. **La insulina se ve en dos sitios, porque son dos nodos.** En el islote, lo que sale (**secreción**, lo que mide el péptido C); en el hígado, la grasa y el músculo, las **llaves** encajadas en sus receptores (**insulina** en la sangre). Así el riñón enfermo (más llaves sin más secreción, en cuanto la insulina en sangre llega a «↑»: el caso 14 con la tipo 2; en el 15 solo sube el péptido C) y, en la G6, la insulina inyectada (llaves sin islote) se ven sin dibujo nuevo. El glucagón sale del islote y llega solo al hígado (su diana).
7. **Hígado: un depósito y dos grifos.** 20 gránulos de glucógeno que se llenan desde abajo (línea punteada = lo normal); el **grifo 1** sale del depósito (glucogenólisis) y el **grifo 2** de un engranaje (gluconeogénesis), y los dos se juntan en el puerto: la producción hepática es la mezcla (0,3 y 0,7 desde la G3; G25 f), que se lee en el grosor de cada grifo. Entran los ácidos grasos de la grasa y un matraz saca las cetonas (cetogénesis). Con el depósito vacío (ayuno, tipo 1 de semanas) el grifo 1 se queda fino y el engranaje gira deprisa: «la glucosa en ayunas no sale del glucógeno» (G-E12).
8. **Páncreas: el islote con lupa.** Ocho células β en el centro y siete α en la periferia; con el déficit, las β se pierden (punteadas con una cruz) en un orden repartido. Sin células β no salen hexágonos; los triángulos (glucagón) siguen saliendo: es el glucagón sin freno de la tipo 1 (G-E8).
9. **Músculo: seis puertas GLUT4.** Abiertas = 3 + 3 · captación (3 lo normal), con un círculo de glucosa cruzando cada puerta abierta. Junto a la membrana, las llaves de insulina; con resistencia, el rayado encima: **hay llaves y las puertas no se abren** (caso 6 y 7). En la G7 la contracción abrirá puertas sin llave (otro icono en la puerta, misma fórmula de puertas).
10. **Riñón: un rebosadero.** Un depósito cuyo nivel es la glucemia, con la **raya ámbar del umbral** (0,4, unos 180 mg/dL) y la punteada de lo normal: por encima, la glucosa rebosa a la orina (las gotas de orina llevan un círculo de glucosa dentro). Es la misma glucemia del tronco, dicha de otra forma a propósito: enseña la válvula (G-E5) y por qué el sano no la alcanza (regla 7). Los cuatro glomérulos se apagan con la TFG baja (enfermedad renal). Encima, la **suprarrenal**: rayos en zigzag = adrenalina (médula); puntos = cortisol (corteza).
11. **Grasa: adipocitos con su gota.** La gota encoge con la lipólisis y por el puerto salen ácidos grasos, que suben por el **carril izquierdo del tronco** hasta el hígado. Con la insulina alta (tras comer) salen menos.
12. **El tronco (la sangre).** Densidad de círculos = glucemia; de rombos = cetonas; color que vira a violeta y la palabra **«ácida»** en su rótulo = bicarbonato bajo. Tres **hematíes** llevan la HbA1c: gránulos crema pegados, **solo en estado estable**; en «Minutos» y «Días», un reloj dentro. Carril izquierdo: ácidos grasos (grasa → hígado); carril derecho: incretinas (intestino → páncreas), solo con la comida en «Minutos».
13. **El reloj = «en esta escala aún no se mueve».** Un icono, una regla: en «Minutos», el depósito de glucógeno, el cortisol (suprarrenal) y los hematíes; en «Días», los hematíes. El mapa dice además «Cetonas → (quietas en Minutos)» y la etiqueta «En Minutos las cetonas no se mueven: tardan horas». En la tipo 1 en «Minutos» se ve la lección de la regla 3: **el matraz del hígado ya saca rombos (cetogénesis ↑↑) y la sangre todavía no tiene cetonas**.
14. **Ruedas que no actúan en la escala elegida.** La comida fuera de «Minutos» deja los bocados en punteado y el rótulo «comida: solo en Minutos»; el ayuno en «Minutos», «ayuno: desde Días»; en ayuno activo, el estómago vacío y en punteado y «en ayuno: no entra nada». Los mandos llevan la marca («solo en Minutos», «desde Días», «solo en estable»), como «solo en Horas» en la natremia.
15. **Animación mínima y prescindible.** Los caudales (grifos, salidas, rebose) llevan un trazo discontinuo que avanza más deprisa cuanto mayor es el caudal, y el engranaje gira al ritmo de la gluconeogénesis. Todo lo que enseñan está ya en el grosor del trazo y en los recuentos: con la pausa o `prefers-reduced-motion` no se pierde nada. El dibujo es el mismo en Retro y en Clásico.
16. **Sin «Horas» todavía.** El selector tiene Minutos · Días · Estado estable; «Horas» llega con la G6 (ver dudas).

## Distribución

| | Móvil (412 × 915) | Escritorio (1366 × 768) |
| --- | --- | --- |
| Cabecera | Título, Retro/Clásico, selector de caso (todo el ancho), escala (3 botones de 44 px) | Título, tema, selector, escala en una línea |
| Vista | viewBox 400 × 562 a todo el ancho (unos 545 px de alto): se ve entera en una pantalla bajo la cabecera | viewBox 800 × 424 en la columna central (máx. 880 px), con la pausa arriba a la derecha |
| Rótulos | Encima de cada pieza: 17 / 13,5 / 13,5 px en la banda de 50 | A los lados: 15 / 13 / 13 px, hacia la pieza |
| Bajo la vista (HTML) | Nota de la escala y leyenda de formas | Igual |
| Indicador | Mapa a todo el ancho; debajo, la zona (19 px), «cerca de…» y las salidas | Mapa (máx. 340 px) y a su lado la zona (22 px) y las salidas |
| Resto | Pestañas Causas · Mecanismos · Analítica y la barra «Qué mirar» | Causas a la izquierda (7 mandos), mecanismos agrupados por pieza y analítica a la derecha |

Coordenadas (viewBox de la vista): **móvil**: columnas en x 6 e x 218, tronco en x 186–214, filas en y 34 + 176 · fila (rótulos) y pieza en + 50; **escritorio**: columnas en x 206 e x 418, tronco en x 386–414, pieza en y 32 + 132 · fila; rótulos de la izquierda acabando en x 196 y de la derecha empezando en x 604. Cabecera «Sangre» centrada (y 22).

## Valor del modelo → propiedad visual

Valores de −1 a +1, 0 = normal; ruedas de causa de 0 a 1; la glucosuria de 0 a 1. «recorte(x; a a b)» limita x a ese intervalo. Coordenadas locales de cada pieza (176 × 120, puerto en (176, 60)). Funciones comunes:

- **ancho(v)** = 0,8 + 5 · recorte((1 + v)/2; 0 a 1): grosor de un caudal (3,3 lo normal; 0,8 cerrado; 5,8 al máximo).
- **periodo(v)** = 2,4 / (0,3 + 1,4 · recorte((1 + v)/2; 0 a 1)) s: lo que tarda el trazo discontinuo (solo animación).
- **ranuras4(v)** = redondeo(recorte(2 + 2 · v; 0 a 4)): llaves o triángulos de 4 ranuras (2 lo normal; «↑↑» 3; +1 → 4; −0,5 → 1; −1 → 0). Las ranuras vacías, en punteado.
- **flecha** con los umbrales de siempre (0,15 y 0,5).

### Sangre (tronco)

| Elemento | Valor del modelo | Fórmula | Animación |
| --- | --- | --- | --- |
| Glucosa (círculos r 3) | `glucemia` | Fracción de ranuras = recorte(0,16 · (1 + 1,1 · g); 0,03 a 0,4); ranuras al tresbolillo cada 8 en dos columnas, sin pisar los hematíes; reparto parejo (ranura i si ⌊(i + 1) · f⌋ > ⌊i · f⌋) | — |
| Cetonas (rombos) | `cetonas` | Fracción = recorte(0,3 · máx(0; k); 0 a 0,3), con el mismo reparto desplazado media ranura | — |
| Acidez | `bicarbonato` | Relleno de `#4A1416` a `#3B2152` con t = (−bic − 0,1)/0,6; con bic ≤ −0,15, «· ácida» en el rótulo | — |
| Hematíes (HbA1c) | `hba1c`, escala | Tres en 0,17, 0,5 y 0,83 del tronco; gránulos crema = redondeo(recorte(4 · máx(0; hba1c); 0 a 4)) **solo en estado estable**; en otra escala, reloj dentro | — |
| Carril de ácidos grasos | `lipolisis` | Gotas = redondeo(6 · recorte((1 + lip)/2; 0 a 1)) entre el puerto de la grasa (y + 64) y el del hígado (y + 80), con punta hacia arriba | — |
| Carril de incretinas | Rueda `comida` | Cruces = redondeo(5 · comida) solo en «Minutos», del intestino (y + 40) al páncreas (y + 100) | — |
| Rótulo | `glucemia`, `cetonas`, `bicarbonato` | «Sangre · glucosa ↑↑ · cetonas ↑↑ · ácida» | — |

### Hígado

| Elemento | Valor del modelo | Fórmula | Animación |
| --- | --- | --- | --- |
| Depósito de glucógeno | `glucogeno` | llenado = 0,55 · (1 + glucógeno) por debajo de 0 y 0,55 + 0,45 · glucógeno por encima (G25 b; recorte de 0 a 1): vacío = 0 gránulos; gránulos = redondeo(20 · llenado), de abajo arriba (4 × 5); línea de lo normal en 0,55; reloj en «Minutos» | — |
| Grifo 1 (del depósito) | `glucogenolisis` | Grosor = ancho(v) | Trazo, periodo(v) |
| Grifo 2 (del engranaje) | `gluconeogenesis` | Grosor = ancho(v) | Engranaje: una vuelta en 6 / (0,3 + 1,4 · (1 + v)/2) s; trazo, periodo(v) |
| Producción hepática | `phg` | No tiene elemento propio: es la suma de los dos grifos en el puerto (y su flecha en el rótulo) | — |
| Entrada de ácidos grasos | `lipolisis` | Grosor = ancho(lip), del puerto (y 80) al engranaje y al matraz | Trazo |
| Matraz y salida de cetonas | `cetogenesis` | Grosor = ancho(v); rombos = redondeo(recorte(4 · v; 0 a 4)) | Trazo |
| Llaves de insulina | `insulina` | ranuras4(insulina), 4 hexágonos arriba | — |
| Triángulos de glucagón | `glucagon` | ranuras4(glucagón) | — |
| Resistencia | Rueda `resistenciaInsulina` | Rayado sobre las llaves, opacidad 0,85 · rueda | — |
| Rótulo | `phg`, `glucogeno`, `cetogenesis` | «Hígado» · «sale glucosa ↑↑» · «glucógeno ↓↓ · cetonas ↑↑» | — |

### Páncreas (islote)

| Elemento | Valor del modelo | Fórmula | Animación |
| --- | --- | --- | --- |
| Células β | Rueda `deficitInsulina` | Vivas = redondeo(8 · (1 − déficit)), en el orden 0, 4, 1, 6, 3, 7, 2, 5; las perdidas, punteadas con cruz | — |
| Células α | — | Siete fijas en la periferia | — |
| Insulina que sale | `secrecionInsulina` | ranuras4(secreción), hexágonos hacia el puerto | — |
| Glucagón que sale | `glucagon` | ranuras4(glucagón), triángulos | — |
| Incretinas que llegan | Rueda `comida` (solo «Minutos») | Grosor 1 + 2,5 · comida; cruces = máx(1; redondeo(3 · comida)) | Trazo |
| Rótulo | `secrecionInsulina`, `glucagon`, rueda | «Páncreas (islote)» · «insulina ↓↓ · glucagón ↑» · «faltan células β» (déficit ≥ 0,15) o «sin células β» (≥ 0,75) | — |

### Intestino

| Elemento | Valor del modelo | Fórmula | Animación |
| --- | --- | --- | --- |
| Bocados (glucosa) | Rueda `comida` | Redondeo(10 · comida) círculos; llenos en «Minutos», punteados en otra escala | — |
| Salida de glucosa | Rueda `comida` (solo «Minutos») | Grosor 0,8 + 5 · comida | Trazo |
| Incretinas | Ídem | Grosor 1 + 2,5 · comida, con tres cruces | Trazo |
| Ayuno | Rueda `ayuno` (desde «Días») | Con la rueda ≥ 0,15 y fuera de «Minutos»: estómago vacío y en punteado, luz del intestino oscura | — |
| Rótulo | Ruedas y escala | «Intestino» · «entra glucosa ↑↑» e «incretinas al páncreas» / «comida: solo en Minutos» / «en ayuno: no entra nada» / «ayuno: desde Días» / «entre comidas» | — |

### Grasa

| Elemento | Valor del modelo | Fórmula | Animación |
| --- | --- | --- | --- |
| Gota de los adipocitos (6) | `lipolisis` | r = 15 · (1 − 0,3 · máx(0; lip)) | — |
| Salida de ácidos grasos | `lipolisis` | Grosor = ancho(lip); hasta 3 gotas en el puerto (el resto, en el carril del tronco) | Trazo |
| Llaves de insulina y resistencia | `insulina`, rueda | Como en el hígado | — |
| Rótulo | `lipolisis`, rueda | «Grasa» · «ácidos grasos ↑↑» · «resiste a la insulina» | — |

### Músculo

| Elemento | Valor del modelo | Fórmula | Animación |
| --- | --- | --- | --- |
| Puertas GLUT4 (6) | `captacionMuscular` | Abiertas = redondeo(recorte(3 + 3 · capt; 0 a 6)), de arriba abajo; cada una con un círculo de glucosa | — |
| Entrada de glucosa | `captacionMuscular` | Grosor = ancho(capt) | Trazo |
| Llaves de insulina y resistencia | `insulina`, rueda | 4 hexágonos en columna junto a la membrana; rayado encima | — |
| Rótulo | `captacionMuscular`, rueda, `lactato` | «Músculo» · «capta glucosa ↓↓» · «resiste a la insulina» y/o «lactato ↑» (el lactato solo en el rótulo y en las salidas) | — |

### Riñón y suprarrenal

| Elemento | Valor del modelo | Fórmula | Animación |
| --- | --- | --- | --- |
| Nivel del rebosadero | `glucemia` | Depósito y 22–110 (88 de alto); nivel = recorte((g + 1)/2; 0 a 1). Raya ámbar del umbral en g = 0,4 (`CORTE.umbralRinon`); punteada de lo normal en 0 | — |
| Rebose | `glucosuria` | Si > 0,02: trazo crema de grosor 0,8 + 4 · glucosuria del umbral a la orina | Trazo |
| Gotas de orina | `diuresis`, `glucosuria` | Gotas = redondeo(recorte(2 + 4 · diuresis; 0 a 4)) (G25 a); círculo de glucosa dentro si glucosuria > 0,05 | — |
| Glomérulos (4) | `tfg` | Apagados = redondeo(recorte(4,6 · máx(0; −tfg); 0 a 4)) | — |
| Adrenalina (médula) | `simpatico` | Rayos en zigzag = redondeo(recorte(4 · máx(0; v); 0 a 4)) | — |
| Cortisol (corteza) | `glucocorticoide` | Puntos = redondeo(recorte(6 · máx(0; v); 0 a 6)); reloj en «Minutos» | — |
| Rótulo | `glucosuria`, `tfg`, `simpatico`, `glucocorticoide` | «Riñón y suprarrenal» · «glucosa en orina ↑» (con la TFG ≤ −0,15: «filtra ↓↓ · glucosa en orina =») · «adrenalina ↑↑ · cortisol ↑↑» (si alguno ≥ 0,15) | — |

### Indicador principal: mapa glucosa–cetonas

viewBox 320 × 246 (móvil 320 × 252, con letra y trazos mayores). Plano de x 44 a 304 (glucemia de −0,6 a 1) y de y 212 a 18 (cetonas de −0,05 a 0,8; G25 c).

| Elemento | Valor del modelo | Fórmula | Animación |
| --- | --- | --- | --- |
| Punto | `glucemia`, `cetonas` | x = 44 + (recorte(g; −0,6 a 1) + 0,6)/1,6 · 260; y = 212 − (recorte(k; −0,05 a 0,8) + 0,05)/0,85 · 194. Ámbar r 8 con borde de fondo 2,5 (móvil r 12, borde 4) | Desplazamiento 0,45 s, como el perfil |
| Cetoacidosis | `bicarbonato` con cetosis | Con cetonas ≥ `CETONAS_ACIDOSIS` (0,35, el umbral de la 442; G24) y bicarbonato ≤ −0,15: anillo discontinuo alrededor del punto y el nombre de `nombreMapa` («Cetoacidosis», «… con glucosa normal», «… con glucosa baja») | — |
| Cortes | `CORTE_MAPA` (0,15) | Verticales en g = −0,15 y 0,15; horizontal en k = 0,15 desde g = −0,15 hacia la derecha | — |
| Zonas | — | Hipoglucemia (franja izquierda, todo el alto), normal, hiperglucemia, cetosis (con glucosa normal) e hiperglucemia con cetosis; fondos casi iguales y nombres en las esquinas (solo en el escritorio, 9,5 px) | — |
| Franja de límite | `LIMITE_MAPA` (0,03) | Rayado en los tres cortes; la etiqueta añade «cerca de…» o «cetosis en el límite» (`cercaDelLimite`); con las cetonas ≥ 0,35, también «cerca de la acidosis» y «acidosis en el límite» (G24) | — |
| Umbral del riñón | — | Muesca ámbar en g = 0,4 y «riñón»: une el mapa con el rebosadero | — |
| Bandas de la flecha | — | «↓ = ↑ ↑↑» bajo el eje de la glucemia; «= ↑ ↑↑» junto al de las cetonas (no bajan de lo normal) | — |
| Lo normal | — | Cruz en (0, 0) | — |
| Estela | Las mismas causas en las escalas anteriores | Como la IC: M y D huecos, línea discontinua hacia el punto lleno; una marca a menos de r + rh del punto lleno se funde y su letra sale al lado («D·») | Al soltar |
| Muesca de tope | — | «›» si el valor se sale del plano | — |
| «Minutos» | Escala | Eje «Cetonas → (quietas en Minutos)» y nota en HTML | — |
| Etiqueta (HTML) | Lectura del mapa | `nombreMapa` (22 px escritorio, 19 móvil), `subtituloMapa` («sin acidosis: el bicarbonato no baja» / «cetonas altas y bicarbonato bajo: la sangre se acidifica»), «cerca de…» en ámbar, y las salidas: glucemia, cetonas («tardan horas» en «Minutos»), bicarbonato, glucosuria, lactato y **HbA1c, con «—» y «solo en estable» fuera del estado estable** | — |

Lectura del prototipo con los valores del motor de la G3c (`GlucemiaMapa.html`): 1 y 15 glucosa normal, sin cetosis; 2, 5, 7, 8 y 9 hiperglucemia sin cetosis; 3 cetosis con glucosa normal (+0,24, a 20 px de la raya); 4 (días y estable) y 11 cetoacidosis; ninguno en la franja. (Con los valores provisionales de la G4 se leía lo mismo.) La **G2 ya tiene** `src/temas/glucemia/mapa.ts` (`mapaGlucosaCetonas`, `cercaDelLimite`, `CORTE_MAPA`, `LIMITE_MAPA`): la G5 usa esa y borra `leerMapa` del prototipo. Los nombres de las zonas los decidió la revisión de la calibración (G23) y viven en `mapa.ts` (`NOMBRE_ZONA`, `nombreMapa`, `subtituloMapa`, `ESQUINAS_MAPA`); el prototipo ya los usa.

### Reglas comunes

- Animaciones con `animation-play-state` del botón de pausa común y sin animación con `prefers-reduced-motion`. Sin animación se ve todo: grosores, recuentos, rayados, relojes y rótulos.
- Lo que hay que leer sí o sí (zona del mapa, «cerca de…», salidas, nota de la escala, leyenda) va en HTML. Los rótulos del SVG, 13–17 px; el script de capturas los mide.
- En pantallas anchas la vista no pasa de 880 px.

## Escalas

| Escala | Qué cambia en la vista | Qué queda quieto (reloj) |
| --- | --- | --- |
| Minutos | Hormonas, grifos, puertas, lipólisis, glucemia; la comida (bocados, salida e incretinas) | Glucógeno, cortisol, hematíes; cetonas de la sangre (el matraz sí trabaja) |
| Días | Además: el depósito se vacía o se llena, cetonas, cortisol, acidez | Hematíes (HbA1c) |
| Estado estable | Además: los hematíes con gránulos (HbA1c) y los glomérulos (enfermedad renal) | — |
| Horas (G6) | Ver dudas | — |

## Piezas reaprovechables para el rediseño común (punto 9)

| Pieza | Qué enseña aquí | Para qué otro tema sirve |
| --- | --- | --- |
| **Hígado** (depósito con gránulos y grifos; engranaje; matraz) | Glucógeno, glucogenólisis, gluconeogénesis, cetogénesis | Insuficiencia cardíaca (hígado congestivo, en el fondo), fármacos que se metabolizan |
| **Páncreas** (islote con lupa, células que se pierden) | Secreción de insulina y glucagón | Solo glucemia; el patrón «lupa sobre un órgano» sirve para la mácula densa del riñón o el alvéolo |
| **Músculo** (fibras, membrana con puertas, llaves en receptores) | GLUT4, resistencia | Ejercicio de los cuatro temas (G7, IC7: el músculo periférico M22), bomba Na/K de la natremia |
| **Riñón** (con glomérulos que se apagan, rebosadero, gotas de orina) y **suprarrenal** (médula y corteza) | Umbral, TFG, diuresis; adrenalina y cortisol | Hipertensión (estenosis renal, aldosterona en la corteza, catecolaminas en la médula), natremia (diuresis, ADH), IC (riñón que «cree» que falta volumen) |
| **Grasa** (adipocitos) e **intestino** | Lipólisis, comida e incretinas | Obesidad y resistencia en la hipertensión; pérdidas digestivas de la natremia (el intestino) |
| **Tronco** (la sangre con partículas por forma, carriles y hematíes) | Glucemia, cetonas, acidez, HbA1c | Natremia (el plasma con los puntos de sodio), IC (la circulación) |
| **Lenguaje común** | Formas por sustancia, punteado = perdido, rayado = resiste, reloj = no se mueve en esta escala, grosor = caudal, ranuras4 | Los cuatro temas |

Para el punto 9: las piezas ya son capas dinámicas sin fondo propio; el fondo anatómico (Z-Anatomy u otro atlas) iría debajo de cada caja de 176 × 120 o, mejor, debajo de toda la disposición (una silueta del tronco con los órganos en su sitio), y las cajas se colocarían sobre su órgano. Lo único que habría que cambiar es la tabla `SITIO` y la `DISPOSICION`.

## Para programarlo en `src/app/glucemia/` (G5)

- **Tema:** `vista.central: { tipo: 'glucemia' }` y `vista.indicador: 'mapa'` en `Tema.vista`; `VistaCentralTema` y `VistaTema['indicador']` en `src/temas/tema.ts` con el tipo nuevo; `src/app/vistas.ts` elige `crearVistaGlucemia` y `crearIndicadorMapa`. Pasar el tema de `en-construccion.ts` al registro.
- **`src/app/glucemia/calculo.ts` (sin DOM, con tests):** `calcularDibujo(valores, causas, escala)` = `calcular` de `glucemia.js`, con las constantes exportadas (`PIEZA`, `SITIO`, `DISPOSICION`, `PUERTO`, `CORTE`, `QUIETO`, `ancho`, `ranuras4`), las ranuras del tronco y los rótulos (`rotulos`) y el texto del lector de pantalla (`aria`). Las ruedas de causa (déficit, resistencia, comida, ayuno, enfermedad renal) salen de las entradas, como la estenosis y la fibrilación en la IC. El mapa usa `mapaGlucosaCetonas` y `cercaDelLimite` del tema (`src/temas/glucemia/mapa.ts`) y la estela y su fusión como `agruparEstela`/`leyendaPerfil` de la IC (generalizarlas en vez de copiarlas).
- **`src/app/glucemia/piezas.ts`:** una función por pieza que devuelve el `<g>` en coordenadas locales; **sin texto dentro**. Que no importen nada de la disposición: es la condición para reutilizarlas.
- **`src/app/glucemia/vista.ts`:** el SVG se crea una vez y `poner()` cambia atributos (como `natremia/vista.ts`): para los recuentos (gránulos, puertas, llaves, células, glomérulos, rayos, ranuras del tronco) crear todas las formas una vez y cambiar su estado (lleno, punteado o `display`), no recrearlas. El móvil cambia el `viewBox` (400 × 562 frente a 800 × 424) y la posición de piezas y rótulos con `MOVIL` (`hoja.ts`, 720 px), como `corazon/vista.ts:336`. Animación: trazos con `stroke-dashoffset` y el engranaje con Web Animations; la pausa común las para.
- **`src/app/glucemia/mapa.ts` (app):** el plano en SVG y la etiqueta en HTML; tocar el plano abre la ficha del mapa (`fichaIndicador`, como la del perfil). La etiqueta de la zona también en la cabecera de la tarjeta del dibujo en la pantalla ancha (`etiquetaCabecera`).
- **«Qué muestra la vista»** (`deVista`): depósito de glucógeno · grifos del hígado · matraz (cetogénesis) · células β y lo que sale del islote · puertas GLUT4 · llaves de insulina · gota y ácidos grasos · rebosadero y orina · glomérulos · suprarrenal · círculos y rombos de la sangre · hematíes.
- **Tests que conviene añadir** (`tests/glucemia-vista.test.ts`), con los valores calibrados: el caso 2 con más puertas abiertas y más llaves que el 1, y la salida del intestino solo en «Minutos»; el 3 en estado estable con 2 gránulos o menos y el grifo 1 más fino que el 2; el 4 sin hexágonos en el islote, con todas las β perdidas, el tronco «ácida» y rombos, y en «Minutos» rombos en el matraz pero ninguno en la sangre; el 5 con células β a medias y sin rombos en la sangre; el 6 y el 7 con rayado y llaves ≥ 2 pero puertas ≤ 3; el 9 con rayos y, en «Días», puntos de cortisol (y reloj en «Minutos»); el 15 con glomérulos apagados (y, si su insulina calibrada llega a «↑», más llaves que el 1 sin más hexágonos en el islote); hematíes con gránulos solo en estado estable; rebose solo con glucemia > 0,4 y nunca en el 2 (regla 7). Y **el test de rótulos de la IC9** (`cajaRotulo`: que caben en su banda y no se pisan, con 0,55 de la letra por carácter) para las dos disposiciones con el texto más largo de cada rótulo.
- **Capturas:** script como `scripts/capturas-ic9.mjs` (móvil 412 × 915, escritorio 1366 × 768 y letra grande) en `docs/glucemia/capturas-g5/`; la comprobación de rótulos de `capturas` de este prototipo (`comprobar`) se puede copiar.

## Textos nuevos (provisionales, para Fable 5.2)

| Dónde | Texto |
| --- | --- |
| Rótulos de la vista | «Sangre · glucosa ↑↑ · cetonas ↑↑ · ácida» · «Hígado» · «sale glucosa ↑↑» · «glucógeno ↓↓ · cetonas ↑↑» · «Páncreas (islote)» · «insulina ↓↓ · glucagón ↑» · «faltan células β» / «sin células β» · «Intestino» · «entra glucosa ↑↑» · «incretinas al páncreas» · «comida: solo en Minutos» · «en ayuno: no entra nada» · «ayuno: desde Días» · «entre comidas» · «Grasa» · «ácidos grasos ↑↑» · «resiste a la insulina» · «Músculo» · «capta glucosa ↓↓» · «resiste» · «lactato ↑» · «Riñón y suprarrenal» · «glucosa en orina ↑» · «filtra ↓↓ · glucosa en orina =» · «adrenalina ↑↑ · cortisol ↑↑» |
| Leyenda (HTML) | «glucosa» · «cetonas» · «insulina» · «glucagón» · «ácidos grasos» · «resiste a la insulina» · «aún no se mueve» |
| Notas de la escala | «Minutos: la primera hora. Se mueven las hormonas y la glucosa; el glucógeno, el cortisol, las cetonas y la HbA1c todavía no (reloj).» · «Días: de uno a tres días. El glucógeno se vacía o se llena y las cetonas se instauran; la HbA1c todavía no se mueve (reloj).» · «Estado estable: semanas o meses. Solo aquí se mueven la HbA1c (gránulos en los hematíes) y la enfermedad renal.» |
| Mapa | Zonas: «Glucosa normal, sin cetosis» · «Hiperglucemia sin cetosis» · «Cetosis con glucosa normal» · «Cetosis con glucosa baja» · «Hipoglucemia» · «Hiperglucemia con cetosis» · «Cetoacidosis» · «Cetoacidosis con glucosa no alta» (G6, iSGLT2). Subtítulos: «sin acidosis: el bicarbonato no baja» · «cetonas y bicarbonato bajo: la sangre se acidifica». «cerca de hiperglucemia / hipoglucemia / cetosis / acidosis / lo normal / sin cetosis / sin acidosis». Ejes: «Glucemia →», «Cetonas →», «Cetonas → (quietas en Minutos)», «riñón»; esquinas: «HIPOGLUCEMIA», «NORMAL», «HIPERGLUCEMIA», «CETOSIS», «HIPERGLUCEMIA Y CETOSIS». Nota: «En Minutos las cetonas no se mueven: tardan horas.» Salidas: «tardan horas», «solo en estable» |
| «Cómo leerla» (propuesta) | «La sangre baja por el centro: los círculos son glucosa y los rombos, cetonas. El hígado suelta glucosa por dos grifos: uno sale del depósito de glucógeno y otro de la fábrica (gluconeogénesis); con la grasa que le llega hace cetonas. El islote del páncreas suelta insulina (hexágonos) y glucagón (triángulos). La insulina es la llave que abre las puertas del músculo; si hay resistencia (rayado), las llaves están y las puertas no se abren. El riñón es un rebosadero: por encima de la raya ámbar, la glucosa pasa a la orina. El reloj marca lo que en esta escala todavía no se mueve.» |
| «Qué mirar» del caso 4 en «Días» (ejemplo) | «Sin células β no sale insulina: no hay llaves en el hígado, la grasa ni el músculo. El músculo cierra sus puertas, el hígado abre los dos grifos y la grasa suelta ácidos grasos que el hígado convierte en cetonas. La glucosa rebosa por el riñón y la sangre se acidifica: cetoacidosis.» |
| Lector de pantalla | Generado (`aria`): «Sangre · glucosa ↑↑ · cetonas ↑↑ · ácida. Hígado, sale glucosa ↑↑, glucógeno ↓ · cetonas ↑↑. Páncreas (islote), insulina ↓↓ · glucagón ↑, sin células β. …» (la G5 debería cambiar las flechas por palabras: «sube mucho», como el resto de la app) |
| Ficha del mapa (pendiente) | Debe decir que el mapa son dos analíticas (glucemia y cetonas en sangre) más el bicarbonato, que los cortes son los del simulador (la G8 da los mg/dL y mmol/L), y que la cetosis del ayuno es sana: lo que la separa de la cetoacidosis es el bicarbonato |

## Dudas, con la recomendación

1. **«Horas» y la insulina inyectada (G6).** La insulina inyectada llega a «Insulina» sin pasar por el islote. *Recomendación:* una pieza pequeña de **inyección** (aguja y hexágonos) que entra en el tronco por el carril derecho, entre el páncreas y el intestino; las llaves de las dianas ya la enseñan (más llaves con el islote vacío), y el péptido C, que sigue a la secreción, la separa. La glucosa oral o intravenosa, por el intestino o por la misma entrada. Sin rediseño de piezas.
2. **Ejercicio (G7).** *Recomendación:* en el músculo, la contracción abre puertas sin llave (un rayo de contracción en la puerta en vez del hexágono) con la misma fórmula de puertas; las fibras se acortan en «Durante». Hay sitio: la caja del músculo no está llena.
3. **El péptido C no tiene elemento propio.** Es la secreción (los hexágonos que salen del islote) y, con el riñón enfermo, algo más (lo que el riñón no aclara). *Recomendación:* dejarlo en la analítica y en «Qué mirar»; si Fable lo quiere en el dibujo, un rótulo pequeño «péptido C ↑» junto al islote en el caso renal.
4. **El mapa queda bajo el pliegue en el móvil** (unos 600 px de dibujo). *Recomendación:* como en la IC, la etiqueta de la zona en la barra «Qué mirar» del móvil (además de bajo el mapa); no acortar el dibujo, que es lo que se pidió a la IC9.
5. **El nivel del rebosadero repite la glucemia del tronco.** Es a propósito (la válvula del riñón se entiende con un nivel y una raya). *Recomendación:* mantenerlo; la raya ámbar es el mismo 0,4 que la muesca «riñón» del mapa.
6. **La resistencia se dibuja con su rueda, no con un nodo** (rayado con opacidad 0,85 · rueda). Es una causa que corta el tono (`bloquea`, regla 1), así que no hay nodo que dibujar. *Recomendación:* mantenerlo; en la G6 la metformina no la quita del dibujo (no es un bloqueo de la 410).
7. **El lactato solo en el rótulo del músculo** (G1: solo lo sube la adrenalina y no llega al umbral de la 443). *Recomendación:* así en la G5; en la G6 (metformina) y la G7 (esfuerzo) quizá merezca gotas propias en el tronco.
8. **Nombres de las zonas del mapa.** *Resuelto en la G3c* (G23 de `revision-g3-fable.md`): los de `mapa.ts`; la vista lee el nombre del tema.
9. **«Cetoacidosis» en el mapa con la glucosa alta y el bicarbonato bajo.** El mapa es de dos ejes y la acidez es una tercera: se dice con el anillo discontinuo del punto y la etiqueta, y en la vista con «ácida». *Recomendación:* mantenerlo; no añadir un tercer eje.
10. **Fuente de reserva del prototipo.** Sin dependencias externas no hay IBM Plex: los rótulos se midieron con Liberation Sans, más ancha. En la app, con la condensada, sobra sitio; el test de rótulos de la G5 debe usar la estimación de la IC9 (0,55 de la letra por carácter), que es más estricta que lo medido aquí.
11. **Artefacto de diseño.** No se publicó (así lo pedía el encargo). *Recomendación:* si Edu quiere verlo en claude.ai, publicarlo tal cual desde una sesión con permiso; para la G5 bastan estas páginas.

## Correcciones de la G3b

G25 de `docs/glucemia/revision-g3-fable.md` (la «fase G3b» de la revisión es la G3c), aplicadas el 28 nov 2026 en la tabla de arriba y en `prototipo/glucemia.js`, con los valores del motor calibrado en `prototipo/datos.js`:

| # | Elemento | Antes | Ahora | Por qué |
| --- | --- | --- | --- | --- |
| a | Gotas de orina | redondeo(recorte(2 + 2 · diuresis; 0 a 4)) | **redondeo(recorte(2 + 4 · diuresis; 0 a 4))** | La poliuria del caso 4 (+0,31 en «Días») daba 2 gotas, lo normal; ahora 3 (y 4 en el caso 11) |
| b | Depósito de glucógeno | llenado = 0,55 + 0,45 · glucógeno | **0,55 · (1 + glucógeno) por debajo de 0**; 0,55 + 0,45 · glucógeno por encima | Vacío (−1) = 0 gránulos (antes 2); el caso 4 en estado estable (−0,56), 5; el ayuno en «Días» (−0,90), 1. El caso 4 ya no tiene tope (G3) |
| c | Plano del mapa | cetonas de −0,4 a 1 | **cetonas de −0,05 a 0,8**; glucemia de −0,6 a 1, sin cambios | Las cetonas van de 0 a 1 (G8) y los casos llegan a +0,65: la zona que importa (0 a 0,35) ocupa ahora unos 80 px de 194, y el ayuno (+0,24) queda a unos 20 px de la raya. La hipoglucemia de la fase G6 llega a −0,45 y la tipo 1 con comida a +0,96: caben. Bandas del eje de las cetonas: «= ↑ ↑↑» |
| d | Llaves de insulina | ranuras4 | Sin cambios | El ayuno (−0,18) sigue con 2 llaves; la bajada la dice la flecha del rótulo. **Test de la G5:** la flecha «↓» de la insulina en el rótulo del caso 3 en estado estable |
| e | Triángulos de glucagón | ranuras4 | Sin cambios | La tipo 1 (+0,29) da 3 triángulos (el corte de redondeo está en +0,25). **Test de la G5:** 3 triángulos en el caso 4 |
| f | Textos de los grifos | «0,4 y 0,6» | **«0,3 y 0,7»** | Los pesos de `phg` desde la G3 (G2 de la revisión) |

Además, de la misma decisión: el rebosadero y la muesca del riñón, en 0,4, sin cambios; hematíes con 2 gránulos en el caso 4 y 1 en el 7 (bien); el tronco «ácida» desde el bicarbonato ≤ −0,15 (con G7 aparece ya con el déficit en 0,7); en «Minutos», el caso 4 con el matraz lleno y ningún rombo en la sangre (bien: «tardan horas»). **Para la G5:** el aviso del tope del glucógeno lleva texto propio (G3): «Glucógeno vacío: el hígado ya no tiene reserva; la glucosa sale de la gluconeogénesis», en vez del genérico; la ficha de la rueda del déficit dice «Por debajo de 0,2 solo se nota después de comer: gira también la comida» (G1); la de la 203\* remite al caso 4 (G4); y «Escalas»: «en Minutos, sin insulina, el hígado vacía el glucógeno de golpe; en días ese grifo se agota y sigue la gluconeogénesis» (G9). La cetoacidosis del mapa y el nombre de cada zona salen de `mapa.ts` (G23, G24); `leerMapa` del prototipo hace lo mismo hasta que la G5 lo borre.

Capturas: regeneradas con `node scripts/capturas-g4.mjs` (las mismas escenas de la G4; comprueba en cada una que no hay errores, que ningún rótulo se sale del viewBox ni pisa otro rótulo, una pieza o el tronco, y que no hay scroll horizontal).

## Qué hay que actualizar cuando la G3 dé los valores calibrados

**Hecho en la G3c** (sección anterior): `datos.js` regenerado sin `provisional`, capturas, escalas del plano y del depósito, nombres de las zonas. Lo que sigue es la lista de la G4.

1. **`prototipo/datos.js`:** regenerarlo con `simular(glucemia, causas, escala)` en las tres escalas y 4 decimales (como el `datos.js` de la IC4), con los mismos ids de caso; quitar `provisional` y la banda «valores provisionales» de las páginas. Los ids de los nodos del prototipo ya son los de `src/fisiologia/glucosa.ts`.
2. **Volver a sacar las capturas** con el script (el del prototipo comprueba rótulos y scroll) y mirarlas: los recuentos (gránulos, puertas, llaves, ranuras) cambian con los valores.
3. **Mirar en el mapa** la lectura de los casos 1, 3, 4, 5, 7, 9 y 11 (C33) y si alguno cae en la franja: el 5 (R9: fuera de la cetosis con su franja) y el 9 en «Días» (R7) son los candidatos.
4. **Revisar las escalas de la tabla** si la calibración cambia los rangos: `fracGlucosa` (pensada para la glucemia entre −0,1 y +0,85), el plano del mapa (glucemia de −0,6 a 1, cetonas de −0,4 a 1) y el llenado del depósito (el tope del glucógeno del caso 4 en estado estable deja 0 gránulos: está bien, es su lección; si Edu valida C13 y se quita el tope, seguirá casi vacío).
5. **Si la G3 cambia los pesos de `phg`** (0,3 y 0,7), nada que cambiar: los grifos son sus dos vías.
6. **Celdas pendientes de la G3** que toquen lo dibujado (por ejemplo, la natremia o la diuresis de la tipo 1): añadir aquí su efecto en la vista.
7. **Nombres de las zonas** del mapa: los de `mapa.ts`, tras la revisión de Fable.

## Textos de la G5

Programado el 28 nov 2026 en `src/app/glucemia/` (fase G5). Textos provisionales (Opus 5.5) para la revisión de Fable 5.2; todos están en `docs/glucemia/revision-fichas.md` (`npm run revision-fichas -- glucemia`). Cambios frente al diseño de arriba, al programarlo:

| Dónde | Texto o cambio | Por qué |
| --- | --- | --- |
| Rótulo de la grasa, línea 3 | «insulina ↓» (y «insulina ↑↑ · resiste» con resistencia), en vez de «resiste a la insulina» | G25 (d): la flecha de la insulina de la sangre (las llaves) tenía que salir en algún rótulo; el del páncreas es la secreción. Test: «insulina ↓» en el caso 3 en estado estable |
| Rótulo del riñón con la TFG baja | «filtra ↓↓ · glucosuria =» en vez de «filtra ↓↓ · glucosa en orina =» | No cabía en la banda del móvil (30 caracteres) |
| Rótulos del móvil | 17 / 13 / 13 px (antes 17 / 13,5 / 13,5) y la columna izquierda desde x 6 | Para que «adrenalina ↑↑ · cortisol ↑↑» quepa en la banda con la estimación del test (0,5 de la letra por carácter; las capturas lo miden con `getBBox`) |
| Lector de pantalla | Las flechas en palabras («glucosa sube mucho») | Duda de la tabla «Textos nuevos» |
| Título de la tarjeta | «El combustible» y, en la pantalla ancha, la zona del mapa al lado («Cetoacidosis»), que baja hasta el mapa | Decisión 4 |
| Plano del mapa | Glucemia de **−0,7** a 1 (G25 c decía −0,6; las cetonas, de −0,05 a 0,8, sin cambios). Fuera del plano, el punto se queda en el borde con la muesca «›» | Con los tratamientos de la G6 la hipoglucemia llega a −0,62 (caso 23 de la propuesta): así cabe sin rehacer el plano. Test |
| Analítica | HbA1c «—» y «solo en estable» fuera del estado estable | G-E6 |
| Aviso de tope del glucógeno | Chip «glucógeno vacío» en el medidor del glucógeno; título: «Glucógeno vacío: el hígado ya no tiene reserva; la glucosa sale de la gluconeogénesis.» Solo con el tope por abajo | G3 de la revisión de la calibración |
| Bajo el mapa | Nombre (G23), subtítulo, «cerca de…», y en «Minutos» «En «Minutos» las cetonas aún no suben: tardan horas.» (M6 de la G5c); leyenda de la estela como la del perfil («+ normal», «M Minutos», el punto lleno con la escala elegida y «M·D Minutos y Días coinciden»; M8 de la G5c: la estela solo lleva las escalas anteriores a la elegida) | Decisión 13 y la leyenda de la IC9 |
| Ficha del mapa | «Qué es», «Cómo se lee aquí», «En la clínica», «Se lee con» (glucemia, cetonas, bicarbonato) y un límite (los cortes son las flechas; la crisis hiperosmolar no se distingue) | Pendiente de la tabla «Textos nuevos» |
| «Cómo leerla», nota bajo la vista («Cetosis no es cetoacidosis»), «Cómo empezar», notas de las tres escalas, leyenda de formas, «Qué muestra la vista» (15 filas) y «Qué mirar» de los 15 casos | Nuevos o ajustados del diseño | — |
| Fichas de los 33 nodos | Con los errores G-E1–G-E6, G-E8, G-E9 y G-E11–G-E16 en los avisos, G1 (aviso del déficit), G4 (la diuresis remite al caso 4) y G9 (glucogenólisis) | Revisión de la calibración |

Sin más cambios de fórmula: la tabla de arriba (con las correcciones de la G3b) es la de `calculo.ts`. El prototipo (`glucemia.js`, `leerMapa`) queda como referencia; la app lee el mapa de `src/temas/glucemia/mapa.ts`.
