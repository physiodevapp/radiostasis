# Rediseño gráfico: la vista «el combustible» sobre un fondo anatómico (diseño)

4 dic 2026 · Segunda ronda de diseño del rediseño gráfico (punto 9 del plan), después del corazón (`docs/rediseno/vista-rediseno.md`). Sigue el encargo común (`docs/rediseno/encargo-diseno.md`) y la pauta de la glucemia que dejó el corazón. Usa el sistema de diseño «Radiostasis» y el fondo de prueba `combustible-movil.webp` (`docs/rediseno/fondos-prueba.md`). **No toca el modelo, los casos, las instantáneas, los textos docentes ni `src/`.** Las fórmulas son las de `src/app/glucemia/calculo.ts` (tabla de `docs/glucemia/vista-g4.md`): solo cambian la forma y la colocación.

## Dónde está el diseño

- **Artefacto de diseño:** https://claude.ai/artifact/7YXi2KcpDqoqUaAMzQgTF8 («Radiostasis · el combustible»). Es privado hasta que Edu lo comparta. Tiene siete mesas:
  - **`Main.dc.html`:** escritorio a 1366 × 768, Retro, con el caso 4 en «Días». Las columnas de causas y mecanismos son marcadores: no cambian.
  - **`RedisenoCombustibleMovil.dc.html`:** seis móviles de 412 px, con los casos 1, 3 (Días), 4 (Días), 9 (Minutos) y 13, y la tipo 1 con cetoacidosis (caso 11, Días).
  - **`RedisenoCombustibleMas.dc.html`:** la jeringa (tipo 1 con insulina basal al 70 %), la comida (caso 2) y el reto sin corregir (caso 7 con `causasOcultas`).
  - **`RedisenoCombustibleClasico.dc.html`:** los casos 4 y 13 en Clásico.
  - **`RedisenoCombustibleTabla.dc.html`** y **`RedisenoCombustibleFondos.dc.html`:** la tabla y la lista de exportación de abajo.
  - **`CombustibleVista.dc.html`:** el componente. Sus ajustes eligen el caso, la disposición (móvil o escritorio) y la pausa.
- **Copia en el repo** (`docs/rediseno/prototipo-combustible/`):
  - `combustible-rediseno.js`: la colocación hecha código, sin DOM. `RSG.calcular(dibujo, { disposicion })` devuelve capas, rótulos y el texto para el lector de pantalla; `RSG.svg` lo pinta. Los casos (`RSG.CASOS`) traen el `DibujoGlucemia` de `calcularDibujo` con los valores del motor. Los genera `npx tsx scripts/datos-combustible.ts`, que reescribe el bloque entre `/*CASOS*/` y `/*FIN*/`. El lienzo carga este mismo archivo.
  - `RedisenoCombustible.html`: página autónoma con todos los casos. `?caso=c4&dis=movil|escritorio` enseña uno. Se abre sin servidor y carga `../fondos-prueba/combustible-movil.webp`. Tiene pausa y respeta `prefers-reduced-motion`.
  - `lienzo/`: copia de las mesas (`*.dc.html` y `canvas.json`). El formato `.dc.html` solo funciona en el lienzo.
- **Capturas** (`docs/rediseno/capturas-combustible/`, 412 × 915 y 1366 × 768, a `deviceScaleFactor: 1` y con 256 colores): casos 1, 3, 4, 9, 11, 13, la basal, la comida y el reto en el móvil; casos 4 y 13 en el escritorio. Se hacen con `node scripts/capturas-combustible.mjs`, que comprueba que no hay scroll horizontal, que el fondo se carga y que ningún rótulo se sale ni pisa otro (`getBBox`). Hoy pasan las once. El dibujo del móvil mide 412 × 532 px, lo mismo que la vista de hoy (unos 534).

## Decisiones

1. **El fondo enseña los órganos; la capa enseña lo que cambia** (regla del corazón):
   - **En su sitio** van las piezas que tienen el tamaño de un órgano: el depósito de glucógeno, el engranaje y los grifos sobre el hígado; la sangre sobre la aorta y la cava; el riñón (dibujado) en su lugar del JSON; los rayos y el cortisol sobre la suprarrenal; los bocados en las asas del intestino.
   - **En lupas** van las que son células: el islote (con las células β), los adipocitos y la fibra muscular con sus puertas GLUT4. Son círculos oscuros con un asa punteada hasta su sitio en el render: la cola del páncreas, el flanco y el psoas.
   - Las siluetas de órgano de `piezas.ts` (el hígado, el páncreas, el estómago, el tubo del intestino, la grasa, la fibra suelta y el riñón) sobran, porque las da el fondo. El riñón es la excepción: se dibuja (licencia).
2. **La sangre es una ventana sobre la aorta y la cava**, no un tronco abstracto. Tiene el mismo relleno, que se vuelve violeta con la acidez, los mismos tres hematíes y las mismas ranuras con el mismo reparto (`repartoTronco`). Ahora hay tres columnas en vez de dos, y el recuento se lee como proporción. Los grifos del hígado entran por arriba, como las venas hepáticas en la cava. La arteria renal sale hacia el hilio. La jeringa entra por la izquierda.
3. **El riñón dibujado:** una judía esquemática sobre `lugares.rinon_izquierdo` (girada −15°), con corteza, médula y los cuatro glomérulos. El rebosadero va a su derecha, con la raya ámbar del umbral, y las gotas de orina debajo. El riñón derecho, que en el cuerpo queda en parte bajo el hígado, es solo un **fantasma punteado**: está, pero no enseña nada. Así no hay dos riñones que decir.
4. **Las incretinas van del intestino a la cola del páncreas**, donde nace el asa de la lupa, y no por un carril del tronco. La comida entra en las asas del delgado. El estómago translúcido no se usa.
5. **La jeringa** es la de la G6c, a 2,4 ×. Su punta entra en la sangre junto a la cava, lejos del islote, así que lo que se inyecta «no pasa por el islote». Las formas de lo que lleva van encima del cuerpo.
6. **Rótulos:** los textos de `calculo.ts`, tal cual, sobre una placa del color de la página al 74 %:
   - **móvil:** en las esquinas y los costados, cada uno junto a su órgano (el hígado arriba a la izquierda, el páncreas arriba a la derecha, el riñón y la grasa a la derecha, el intestino y el músculo a la izquierda), y la cabecera de la sangre abajo, en la pelvis difuminada. Miden 29 y 23,5 unidades (unos 15 y 12,7 px, como hoy);
   - **escritorio:** en los márgenes, con una guía punteada hasta la pieza, a 28 y 23 unidades. La cabecera también va abajo.
7. **Un solo fondo** para el móvil y el escritorio, como en el corazón. El escritorio usa `combustible-movil.webp` con el viewBox `-330 210 1484 900` y orillas que lo funden con la página. `combustible-escritorio.webp` sobra.
8. **Paleta:** el render, oscurecido un 22 % (algo más que el 18 % del corazón, porque el hígado es claro y grande). Los colores de las capas son los de `COL` de `calculo.ts`, sin cambios. El ámbar solo marca el umbral del riñón y los rayos de la adrenalina, como hoy. Retro y Clásico usan el mismo dibujo.
9. **Escala:** los grosores de los caudales van × 1,6 (la escala del fondo frente a las cajas de 176 × 120). Las lupas, a 1,6 × la pieza de hoy, y el depósito de glucógeno, a 1,7 ×.

## Valor del modelo → propiedad visual

Coordenadas en píxeles de `combustible-movil.webp` (824 × 1188). Viewbox del móvil: `40 200 744 960`. Viewbox del escritorio: `-330 210 1484 900`, con el mismo fondo. «recorte(x; a a b)» limita x a ese intervalo; `ancho(v)` = 0,8 + 5 · recorte((1 + v) / 2; 0 a 1); `ranuras4(v)` = redondeo(recorte(2 + 2v; 0 a 4)).

| Capa | Valor | Fórmula (`calculo.ts`, sin cambios) | Forma y sitio sobre el fondo |
| --- | --- | --- | --- |
| Fondo | — | `combustible-movil.webp` en (0, 0), 824 × 1188 | Oscurecido `#1C1916` al 22 %; en el escritorio, orillas de 80 a los lados |
| Sangre | `bicarbonato` | relleno = mezcla(`#4A1416`, `#3B2152`, (−bic − 0,1) / 0,6); ácida si bic ≤ −0,15 | Ventana de 66 × 388 en (380, 612), radio 26, sobre la aorta y la cava; borde `#C98C80` |
| Glucosa en sangre | `glucemia` | fracGlucosa = recorte(0,16 · (1 + 1,1 · g); 0,03 a 0,4); reparto de `repartoTronco` | Círculos r 5,2 en ranuras de tres columnas (x 395, 413 y 431, la del centro bajada 6) cada 13, sin pisar los hematíes |
| Cetonas en sangre | `cetonas` | fracCetonas = recorte(0,3 · k; 0 a 0,3) | Rombos r 7 en las ranuras que deja libres la glucosa |
| HbA1c | `hba1c` | glucados = redondeo(recorte(4 · máx(0, hba1c); 0 a 4)), solo en estable; reloj si no | Tres hematíes de 34 × 28 en x 413, a 0,17, 0,5 y 0,83 del alto; gránulos r 4,2 |
| Carril de ácidos grasos | `lipolisis` | carriles.acidos = redondeo(6 · (1 + lip) / 2) | Elipses por dentro del borde derecho de la sangre (x 439), de la grasa (y 890) al hígado |
| Glucógeno | `glucogeno` | llenado en dos tramos; gránulos = redondeo(20 · llenado) (11, lo normal) | Depósito de 90 × 150 en (196, 384), sobre el lóbulo derecho; 4 × 5 gránulos r 7,4; raya de lo normal a 0,55; reloj arriba en «Minutos» |
| Engranaje | `gluconeogenesis` | giro = 6000 / (0,3 + recorte((1 + gng) / 2) · 1,4) ms por vuelta | Centro (340, 470), r 18, ocho dientes de 17 a 25; gira sobre su centro; quieto en pausa |
| Grifos del hígado | `glucogenolisis`, `gluconeogenesis` | ancho(v) · 1,6; periodo(v) | Del depósito y del engranaje a la sangre: entran por arriba en (398, 612) y (414, 612) |
| Cetogénesis | `cetogenesis` | ancho · 1,6; periodo; rombos = redondeo(recorte(4 · cetog; 0 a 4)) | Matraz en (298, 572); caudal violeta hasta (382, 626), con sus rombos encima |
| Ácidos grasos al hígado | `lipolisis` | ancho(lip) · 1,6 | De la sangre (380, 664) al hígado (282, 586) |
| Receptores del hígado | `insulina`, `glucagon`, rueda de resistencia | ranuras4; rayado de opacidad 0,85 · rueda | Llaves en x 216–270 y triángulos en x 296–350, a y 352: el borde de arriba del hígado |
| Células β | rueda `deficitInsulina`; reto | betaVivas = redondeo(8 · (1 − déficit)); `betaNeutras` con `causasOcultas` | Lupa del islote en (690, 300), R 72, con asa hasta la cola del páncreas (575, 540). Siete α en un anillo de 53; ocho β (centro y anillo de 26), r 11; orden de pérdida 0, 4, 1, 6, 3, 7, 2, 5 |
| Secreción del islote | `secrecionInsulina`, `glucagon` | ranuras4 | A la izquierda de la lupa: llaves a y 262 y triángulos a y 286 (x 550–604) |
| Comida | rueda `comida`, `glucosaOral` | bocados = redondeo(10 · comida), llenos solo en «Minutos» y «Horas»; salida = 0,8 + 5 · máx(comida, glucosa oral) | Diez círculos r 6,4 en las asas del delgado, centrados en (530, 848); caudal hasta la sangre (444, 852) |
| Ayuno | rueda `ayuno` | `ayunoActivo` desde «Días» | Óvalo punteado de 116 × 80 sobre las asas |
| Incretinas | rueda `comida` | ancho = 1 + 2,5 · comida; cruces = redondeo(5 · comida) | Línea azul de las asas a la cola del páncreas, con las cruces encima |
| Músculo | `captacionMuscular`, `insulina`, resistencia | abiertas = redondeo(recorte(3 + 3 · capt; 0 a 6)); entrada ancho(capt) · 1,6 | Lupa en (172, 905), R 76, con asa al psoas (318, 985); tres fibras, la membrana en x 228 y seis puertas cada 16,4; caudal desde la sangre a y 905; llaves y rayado fuera de la lupa (x 261) |
| Grasa | `lipolisis`, `insulina`, resistencia | rGota = 15 · (1 − 0,3 · máx(0, lip)); salida ancho(lip) · 1,6; ácidos = mín(3, redondeo(6 · fa)) | Lupa en (684, 935), R 70, con asa al flanco (782, 880); seis adipocitos r 21 y la gota × 1,15; caudal a la sangre (444, 900); llaves arriba a la izquierda (y 846) |
| Riñón | — (forma) | No es de Z-Anatomy: se dibuja | Judía SVG en el lugar del JSON, (560,5, 652,2), 65,3 × 130,7, girada −15°; el derecho, fantasma punteado en (264,6, 670), +15°; arteria renal de la sangre al hilio (489, 628) |
| Glomérulos | `tfg` | apagados = redondeo(recorte(4,6 · máx(0, −tfg); 0 a 4)) | Cuatro en la corteza, a (34 a 46; ±26 y ±78) del centro, girados con el riñón |
| Rebosadero | `glucemia`, `glucosuria` | nivel = recorte((g + 1) / 2); umbral 0,4; rebosa si gu > 0,02; ancho = 0,8 + 4 · gu | Tubo de 36 × 152 en (652, 548), a la derecha del riñón; raya ámbar del umbral a y 594; el rebose baja hasta las gotas |
| Orina | `diuresis`, `glucosuria` | gotas = redondeo(recorte(2 + 4 · diur; 0 a 4)); glucosa si gu > 0,05 | Cuatro gotas × 1,5 a y 712 (x 606–666), bajo el tubo |
| Suprarrenal | `simpatico`, `glucocorticoide` | rayos = redondeo(recorte(4 · máx(0, adr))); cortisol = redondeo(recorte(6 · máx(0, cort))); reloj en «Minutos» | Sobre la suprarrenal maciza del render (522, 510): los rayos encima y los puntos a los lados; reloj en (580, 502) |
| Jeringa | `insulinaBasal`; en «Horas», la rápida, el glucagón y la glucosa IV | visible si alguna > 0,02; una forma por cosa | Punta en la sangre por la izquierda (378, 704), × 2,4; las formas sobre el cuerpo, del color de la primera |
| Rótulos | flechas del modelo | Los de `calculo.ts`, tal cual | Móvil: 29 / 23,5 unidades sobre placa `#1C1916` al 74 %, en las esquinas y los costados; escritorio: 28 / 23 en los márgenes, con guía; cabecera abajo en los dos |

## Reglas para programarlo (`src/app/glucemia/`)

- **Sin tocar el motor, el tema ni los textos.** Cambian `vista.ts` (el SVG) y la geometría de `calculo.ts` (`DISPOSICION`, `cajasRotulos`, `cajasPiezas`, `ranurasTronco` y `cajaInyeccion`). `calcularDibujo` no cambia ni un campo: sus tests (`tests/glucemia-vista.test.ts`) siguen valiendo.
- **`piezas.ts`:** cada pieza pierde su silueta de órgano y conserva lo que se mueve. Las tres piezas de células (islote, grasa y músculo) se dibujan dentro de una lupa: un círculo de `PIEZA` × 1,6 con asa. `combustible-rediseno.js` es la referencia de cada forma y de cada sitio.
- **Fondo:** `public/fondos/combustible.webp` (la exportación definitiva) como `<image href>` en (0, 0) con 824 × 1188, en ruta relativa (`base: './'`), con su `LICENCIA.txt` y su JSON (`combustible.json`) junto a él. El service worker los guarda. **No se calca ningún contorno del render:** los sitios salen del JSON (riñones y, tras la nueva exportación, páncreas, suprarrenal, aorta, psoas y flanco).
- **Orden de dibujo:** fondo → oscurecido (y orillas en el escritorio) → riñón fantasma → arteria renal, riñón y glomérulos → sangre (ventana, ranuras, hematíes y carril) → hígado (depósito, grifos, engranaje, matraz y receptores) → lupas con su asa (islote, músculo y grasa) → intestino, incretinas y comida → rebosadero y orina → suprarrenal → jeringa → rótulos.
- **Animaciones:** las de hoy (Web Animations para los caudales y el engranaje; la pausa común las cancela y con `prefers-reduced-motion` no arrancan). El engranaje gira sobre su centro en coordenadas del viewBox (`transform-box: view-box`). Sin animaciones se lee todo.
- **Móvil (≤ 720 px):** viewBox `40 200 744 960`, el dibujo entero en la pantalla, sin scroll horizontal. Los rótulos, en el SVG, en los sitios de la tabla. El test de rótulos (`cajasRotulos`, 0,5 de la letra por carácter) comprueba que caben y no se pisan. Hace falta además un test nuevo: **ningún rótulo pisa una lupa, la ventana de la sangre ni el riñón**.
- **Escritorio:** viewBox `-330 210 1484 900`, con un ancho máximo de 880 px y los rótulos en los márgenes, con guía.
- **«Qué muestra la vista»** y la leyenda de formas en HTML no cambian. A la leyenda se añade una línea: «Lupa: las células del órgano al que apunta».
- **Crédito:** como en el corazón, una línea bajo el dibujo enlazada a `fondos/LICENCIA.txt`, y en Ajustes, «Acerca de» también en la glucemia.
- **Capturas:** un `scripts/capturas-*.mjs` en la app, con los casos de esta ronda, a 412 y a 1366, con letra grande y con el reto. Después, Fable 5.2 revisa que el dibujo dice lo mismo que antes (casos 1–15 y las parejas de `docs/glucemia/vista-g4.md`).

## Lo que debe seguir funcionando

- **Retos sin corregir (`causasOcultas`, G8b):** el dibujo no enseña el déficit, la resistencia ni el ayuno. Las células β de la lupa salen en contorno (`betaNeutras`), sin rayados ni óvalo de ayuno, y los rótulos son los de `calcularDibujo` (no dicen «faltan células β»). Se ve en la mesa del reto (caso 7).
- **Sesión de ejercicio (G7c–G7e):** «Antes», «Durante» y «Al terminar» siguen cambiando solo valores. Los rótulos del músculo («se contrae», «lactato», «repone glucógeno») van en su sitio. La comida y la insulina rápida «encima» (M1) se dibujan como en «Horas». Las notas de la sesión siguen bajo el dibujo, en HTML.
- **«Horas» (G6):** la jeringa con varias formas (rápida, glucagón y glucosa IV), la glucosa oral por el intestino y las pastillas «en la partida» y «empieza ahora» fuera del dibujo. La nota de la escala, igual.
- **Avisos:** los de tope («glucógeno vacío») y los de hipoglucemia y cetonas siguen junto al dibujo, en HTML, como hoy; el rediseño no los toca.
- **Mapa glucosa–cetonas:** es un indicador y no lleva fondo. No cambia: su zona sigue en la cabecera de «El combustible».
- **Relojes** («aún no se mueve»): el del glucógeno, el del cortisol y el de los hematíes, en sus sitios nuevos.
- **Letra grande del navegador:** lo que hay que leer sí o sí (la zona del mapa, las notas, la leyenda y los avisos) sigue en HTML.

## Fondo: qué habría que exportar de nuevo

El fondo de prueba sirve para programar. Para la exportación definitiva (`combustible-app` en `tools/fondos/exportar.py`):

1. **Un solo fondo** para el móvil y el escritorio: `combustible-escritorio` sobra.
2. **Un encuadre más bajo.** La vista usa de y 200 a 1160 (de 1,29 a 0,89 m). Basta exportar de 0,88 a 1,30 m: quedan menos costillas vacías y pesa menos (unos 60 kB, frente a los 74 de hoy). Si cambia el encuadre, todas las coordenadas de la tabla se trasladan con la fórmula `metros_a_px` del JSON.
3. **Lugares nuevos en el JSON**, para no colocar nada a ojo como en este diseño:
   - la cola y la cabeza del páncreas (el asa de la lupa y la llegada de las incretinas);
   - el centro de la suprarrenal izquierda (los rayos y el cortisol);
   - el eje de la aorta y de la cava entre las renales y la bifurcación (la ventana de la sangre);
   - el eje del psoas y un punto del flanco (las asas de las lupas del músculo y de la grasa).
4. **Sin piezas fantasma nuevas.** El hígado sigue macizo: el depósito va encima y lo que cambia es el glucógeno, no el hígado. La suprarrenal izquierda sigue maciza; la aorta y la cava, también, porque la ventana de la sangre las tapa.
5. **El hígado, un 15 % más apagado** en el render. Es la pieza más clara y el depósito ámbar del glucógeno compite con ella. Si no se exporta de nuevo, se puede subir el oscurecido al 26 %.
6. **Los riñones, como ahora:** no se exportan por la licencia y sus lugares están en el JSON.

## Dudas, con la recomendación

1. **Lupas o piezas en su sitio para las células.** Las lupas separan bien la escala de las células de la de los órganos, pero añaden tres círculos al dibujo. *Recomendación:* lupas para el islote, la grasa y el músculo, como en el diseño. Es la única manera de enseñar células β y puertas GLUT4 sobre un cuerpo entero.
2. **El riñón derecho fantasma.** Sin él, el cuerpo tiene un solo riñón; con él lleno, habría dos riñones que leer. *Recomendación:* fantasma punteado, sin datos. Si Fable lo ve confuso, quitarlo.
3. **La sangre en tres columnas.** Hay menos ranuras que hoy (la ventana es más corta), pero la proporción es la misma. *Recomendación:* aceptarlo. Si en el Pixel 8 la diferencia entre glucosa «=» y «↑» no se ve, ensanchar la ventana a 80 y bajar su borde a 1020.
4. **Rótulos dentro del dibujo en el móvil.** Caben y no se pisan (capturas), pero tapan algo del fondo en las esquinas: hígado y páncreas arriba, músculo y grasa abajo. *Recomendación:* dejarlos así, como en el corazón, y que Edu lo pruebe en el móvil con letra grande.
5. **La cabecera de la sangre, abajo y lejos de la ventana.** Arriba no cabe junto al hígado y el islote. *Recomendación:* abajo, en la pelvis difuminada, centrada bajo la ventana. Fable puede valorar si conviene «Sangre (aorta)».
6. **Coordenadas a ojo** del páncreas, la suprarrenal y el psoas. *Recomendación:* programarlo con estas y añadir esos lugares al JSON en la exportación definitiva (lista de arriba), con un test que compruebe que cada asa acaba dentro de su caja.
7. **Textos nuevos para Fable 5.2:** «Lupa: las células del órgano al que apunta» (leyenda) y las notas de las mesas, que son de diseño y no entran en la app.
