# Rediseño gráfico: la vista «corazón» sobre un fondo anatómico (diseño)

4 dic 2026 · Ronda de diseño del encargo `docs/rediseno/encargo-diseno.md` (punto 9 del plan), con el sistema de diseño «Radiostasis» y los fondos de prueba del paso 0 (`docs/rediseno/fondos-prueba.md`). Prueba de concepto: la vista «corazón» de la insuficiencia cardíaca; pautas para las otras tres. **No toca el modelo, los casos, las instantáneas ni los textos docentes.** Los rótulos y notas del lienzo son provisionales: los revisa Fable 5.2.

## Decisiones de Edu (4 dic 2026) y prueba de concepto en la app

Edu aprobó las seis dudas del final con la recomendación:

1. **Piezas «fantasma» en vez del velo.** Hecho: el fondo definitivo trae el ventrículo izquierdo, la aurícula izquierda y los velos aórticos translúcidos, y los velos SVG sobran.
2. **El azul del agua se queda** (`#5B7D96`).
3. **Sin venas en el móvil.**
4. **Un solo fondo del corazón** para el móvil y el escritorio.
5. **Comprobar en el Pixel 8 que se ve la estenosis del reto 5.** Pendiente de Edu; en las capturas ya se ve (ver «Qué cambió al programarlo», punto 4).
6. **Una ronda de diseño propia para cada una de las otras tres vistas**, más adelante.

La prueba de concepto está programada en `src/app/corazon/` (rama `rediseno`). Capturas en `docs/rediseno/capturas-poc/` (`node scripts/capturas-poc.mjs <carpeta>`; el latido, en pausa), rehechas tras la revisión de Fable y el latido nuevo (abajo).

### Qué cambió al programarlo

1. **Fondo definitivo** (`public/fondos/corazon.webp`, 824 × 1188, 30 kB, 0 píxeles cerca del ámbar y del azul; desde la R19, 27 kB y con el corazón derecho también fantasma). Lo hace `tools/fondos/exportar.py` con el fondo `corazon-app`: las mismas 29 piezas, el mismo corte y el mismo encuadre que `corazon-movil`, con el ventrículo izquierdo, la aurícula izquierda y los tres velos aórticos cortados pero fantasma (`fantasma_cortado`). **Además, la valva posterior de la mitral y el músculo papilar del ventrículo izquierdo**, también fantasma: macizos, se veían dentro de la cavidad SVG. Al lado, `corazon.json` (escala y cajas) y `LICENCIA.txt`. El service worker guarda el fondo y la licencia para usarlos sin conexión.
2. **Sin velos ni coordenadas calcadas.** El orden de dibujo es fondo → oscurecido del 18 % (y orillas solo en el escritorio) → alvéolos → aurícula → ventrículo → mitral, velos aórticos y chorro → yugular, arteria, vena, tobillo y ritmo → rótulos.
3. **Coordenadas que se movieron** para que los rótulos no se pisen (test con 0,53 de la letra por carácter y comprobación con `getBBox` en las capturas): móvil, gasto en (474, 330), ventrículo en (470, 868) y ritmo en (474, 946) con 296 de ancho.
4. **Estenosis (duda 5):** con la apertura sola (34 → 8,5 unidades) no se veía en el móvil. Los velos aórticos se engruesan con la rueda (8 + 8 · rueda) y sus puntas dejan entre sí justo la apertura: en el reto 5 se ve la válvula gruesa y casi cerrada, sin rótulo. Fuera de los retos, «válvula estrecha» en ámbar a su izquierda.
5. **Letra del escritorio:** a 1366 px el dibujo mide unos 600 px de ancho (no 880): con el factor 0,72 los rótulos salían a 9 px. Pasa a **0,92** (rótulos de unos 12 px; los de segunda línea, de unos 9,5).
6. **El pulmón y los tobillos dicen «=»** si no se dibuja líquido ni edema (como en la IC5), aunque la flecha de su nodo sea «↑».
7. **La tira de ritmo** es la de la IC5 con un factor de forma (`tiraRitmo(…, k)`, 1,5 sobre el fondo); el tiempo no cambia.
8. **Crédito:** `figcaption` bajo el dibujo, a la derecha, enlazado a `fondos/LICENCIA.txt`. En Ajustes, «Acerca de» con la atribución completa, solo en el tema de insuficiencia cardíaca (el único que usa el fondo).
9. **Tests** (`tests/corazon-vista.test.ts`): los de la IC5 siguen (la apertura normal pasa de 22 a 34); los de la franja del móvil se sustituyen por los del rediseño: el fondo existe, pesa menos de 150 kB y tiene su licencia; los dos viewBox caben en el fondo; la base y las válvulas no se mueven; sin venas en el móvil; piezas y rótulos caben, no se pisan y se leen (casos 1–55 y extremos, con y sin reto); los mismos rótulos en las dos disposiciones; Y1 en los rótulos. Ningún test del modelo ni ninguna instantánea cambia.
10. **Sin cambios visuales** en la hipertensión, la natremia y la glucemia (no se tocó su código; las clases CSS quitadas eran solo del corazón).

### Revisión de Fable 5.2 aplicada (R1–R22, B1–B3)

`docs/rediseno/revision-rotulos-fable.md`, aprobada por Edu el 4 dic 2026 con la opción principal y aplicada ese día: su apartado «Cómo se aplicó» dice dónde quedó cada decisión. Lo que cambia respecto de lo de arriba: la punteada de lo normal es concéntrica con la cavidad (R1); la presión arterial es un halo ámbar por fuera del corte de la arteria, con pared fija (R3); el fondo lleva también fantasma el corazón derecho (R19, nueva exportación de `corazon-app`, 27 kB); los rótulos, el crédito, la leyenda corta del móvil y el tercer tramo de «Cómo leerla» son los de la revisión, tal cual. **La flecha de un rótulo es siempre la de su nodo del modelo** (la de la ficha y la ventana), nunca la de la forma dibujada; donde la forma va al revés que la flecha (las arterias), lo arregla la segunda línea.

### Latido nuevo (4 dic 2026)

Edu encontraba pobre el latido de la prueba de concepto (un escalado). El nuevo sigue siendo de Web Animations (la pausa lo cancela, con `prefers-reduced-motion` no arranca y solo se rehace si cambia su forma), sin filtros SVG para no cargar el Pixel 8, y **no cambia ninguna fórmula**: el tamaño es la precarga, el vaciado la FEVI, el grosor la rigidez − 0,3 · remodelado, el periodo la frecuencia y, con fibrilación, los intervalos son irregulares.

- **Volumen:** la pared lleva un degradado radial con la luz arriba a la izquierda (en el eje del ventrículo, hacia la base) y el borde oscuro; la cavidad, uno más claro en el centro; la aurícula, uno distinto si está tensa. Los tonos son los del corte del fondo.
- **Contracción con fases** (`FASES` y `fasesLatido` en `calculo.ts`): la cavidad y la pared se contraen sobre un punto del eje a 0,4 · ry hacia la punta (`ORIGEN_CONTRACCION`), así que **la base baja hacia la punta**; la pared encoge menos que la cavidad (conserva su área: **engrosa**) y **gira** 3,5° en la eyección. El contorno ámbar «hasta dónde se vacía» se dibuja donde acaba la cavidad en sístole (`centroSistole`), dentro de la línea continua.
- **La aurícula se contrae antes que el ventrículo**, al final de cada intervalo, y completa el llenado; se estira un poco mientras el ventrículo expulsa. Con fibrilación no se contrae: tiembla, y el llenado acaba sin ella.
- **Los velos aórticos se abren y se cierran**: cada uno gira sobre su bisagra (`giroCierre`); abiertos dejan entre sí la apertura de la rueda (en pausa se quedan abiertos, para que la estenosis se lea en estático); cerrados, se tocan. Con la estenosis giran menos.
- **La onda del gasto** sustituye al triángulo del chorro: un trazo ámbar con la cola tenue y la cabeza clara que recorre la aorta ascendente y el cayado en cada sístole (`AORTA`, una línea por dentro del vaso, no su contorno; `LARGO_AORTA`). Su largo es el gasto (130 · (1 + 0,7 · gc), la fórmula del chorro), su ancho lo que abre la válvula (0,8 · apertura) y su intensidad sigue también al gasto. En pausa o sin animaciones se queda junto a la válvula con el mismo largo: se lee igual. El rótulo «Gasto» no cambia.

Fases de un latido, en fracciones de su intervalo (s = mín(intervalo, 1), para que la sístole no se alargue en un intervalo largo de la fibrilación):

| Fase | Desde → hasta | Cavidad | Pared | Aurícula | Velos aórticos | Onda |
| --- | --- | --- | --- | --- | --- | --- |
| Contracción isovolumétrica | 0 → 0,06 s | 1 (lleno) | empieza a engrosar | se relaja (0,92 → 1) | cerrados | — |
| Eyección | 0,06 s → 0,32 s | 1 → «hasta dónde se vacía» (`sSist`), hacia la punta, con giro | engrosa hasta `sPared` y gira −3,5° | se estira (1,05) | se abren (0,06 s → 0,10 s) | sale de la válvula y sube por la ascendente |
| Cierre y relajación isovolumétrica | 0,32 s → 0,42 s | `sSist`; deshace el giro | deshace el giro | — | se cierran a 0,36 s | llega al cayado y se apaga (0,46 s) |
| Llenado rápido | 0,42 s → 0,60 s | → 75 % del camino hasta el llenado previo a la aurícula | adelgaza | se vacía (1) | cerrados | — |
| Diástasis | 0,60 s → intervalo − 0,16 | → 90 % del camino (sin fibrilación) o → 1 (con ella) | adelgaza | 1 | cerrados | — |
| Contracción auricular | intervalo − 0,16 → intervalo | → 1 (lleno) | 1 | 1 → 0,84 (−0,04) → 0,92 | cerrados | — |

Sin fibrilación los seis intervalos del ciclo valen 1 (periodo T = 0,92 / (1 + 0,6 · fc)); con ella, 0,7 · 1,3 · 0,85 · 1,15 · 0,6 · 1,4, la aurícula no tiene la última fila (tiembla) y la diástasis llega a 1. Cada tramo entre fotogramas va con `ease-in-out` (la onda, con una curva que frena al final); el ciclo entero, lineal.

Fotogramas en `docs/rediseno/capturas-poc/latido-*.png` (caso 1 en «Minutos», lo normal y el caso 9 con fibrilación): `node scripts/latido-poc.mjs <carpeta>` para el latido en unos instantes del ciclo y `python -I tools/fondos/tira.py <carpeta> <salida>` para juntarlos.

### Cámaras: aurícula, mitral e indicadores (4 dic 2026, rama `corazon-camaras`)

Edu, viendo el móvil: la aurícula izquierda era un círculo flotante y la mitral un solo trazo blanco; se notaba que estaban pegados encima del fondo y no se entendía qué eran. **No cambia ninguna fórmula del modelo** (la tabla de abajo sigue igual: tamaño de la aurícula `rA`, borde `bordeA`, «tensa» y temblor con la fibrilación), ni los rótulos, la pausa, `prefers-reduced-motion` o los retos sin corregir.

- **Aurícula como cámara** (`geometriaCamaras` y `contornoAuricula` en `calculo.ts`): una gota con el cuello en el anillo mitral, la panza a los lados y el techo redondo, con pared (el degradado de la pared del ventrículo, `GROSOR_AURICULA` = 6,5) y cavidad (el degradado de siempre, otro si está tensa). Crece desde el anillo por la recta que va del origen de la contracción del ventrículo (`ORIGEN_CONTRACCION`) hacia su sitio en el fondo (`EJE_AURICULA`, (502, 528): algo a la derecha de `AI`, para dejar libre la válvula aórtica). Su tamaño es `rA` (anchura 2,8 · rA y alto 2,1 · rA, antes un círculo de radio rA); borde ámbar y grosor `bordeA` si está tensa; con fibrilación, borde dentado y temblor, como antes. Lo normal, punteado, es la misma gota con `rA` = 34. Ningún contorno del render se calca.
- **Unida al ventrículo:** la mitral está donde esa recta corta la mitad de la pared, en el hombro de la base. Una **boca** del color de la cavidad abre la pared entre la aurícula y el ventrículo (va en el grupo de la pared, por debajo de la cavidad).
- **Mitral con dos valvas:** bisagras en la mitad de la pared a ±0,24 rad (`MITRAL`); la anterior (la del lado de la aorta) cubre el 58 % del anillo. Cerradas se tocan un poco abombadas hacia la aurícula; abiertas, apuntan al ventrículo separadas 14° de la dirección del llenado. En pausa o sin animaciones, cerradas (como al principio de la sístole, con la aórtica abierta: así se lee la estenosis).
- **Latido:** la mitral va en un grupo que se mueve como la pared (`f.pared`) y cada valva gira sobre su bisagra (`f.valvas`). La aurícula sigue al anillo: como su techo, el anillo y el origen de la contracción están en la misma recta, basta el giro de la pared sobre el origen y una escala k = 1 + m · (1 − s) / h sobre el techo (s, la escala de la pared; m, del origen al anillo; h, del anillo al techo), y encima su propia contracción sobre el anillo. Con fibrilación la aurícula sigue al anillo sin contraerse. Clase CSS nueva `cz-local` (`transform-box: view-box; transform-origin: 0 0`): estas animaciones se hacen en coordenadas del grupo.
- **Fases nuevas de la tabla:** la mitral, cerrada de 0 a la relajación isovolumétrica (0,42 s); abierta del todo a 0,46 s (`FASES.abreMitral`); a 0,75 al final del llenado rápido; a medias (0,5, `FASES.mitralDiastasis`) en la diástasis; abierta otra vez con la contracción auricular (hasta intervalo − 0,04) y cerrada al empezar el latido siguiente. Con fibrilación, a 0,6 en la diástasis y sin la apertura de la aurícula. La aurícula ya no tiene el 1,05 de la eyección: se estira lo que baja el anillo. La pared tiene dos fotogramas más (a 0,46 s y en intervalo − 0,04), interpolados, para que la aurícula y la mitral la sigan con los mismos instantes.
- **Indicadores de alrededor:** siguen siendo símbolos, con el sombreado y el trazo del corazón: alvéolos con degradado y un brillo arriba a la izquierda, agua con degradado vertical y borde `#D9A08F` (el de la pared); yugular como tubo con brillo central; el corte de la arteria con la pared rellena del degradado de la pared y la luz con el de la cavidad (los radios no cambian); tobillo con degradado lateral; tira de ritmo en una pantalla con degradado y esquinas redondeadas. Sin filtros.
- **Tests** (`tests/corazon-vista.test.ts`): la mitral se abre en el llenado rápido (con la aórtica cerrada) y se cierra en la contracción isovolumétrica y la eyección (con la aórtica abierta), y las valvas giran hacia lados opuestos; la aurícula sigue al anillo (la escala k de cada fotograma es la de la pared) y es mayor con más presión de llenado; con fibrilación, la aurícula sigue al anillo pero no se contrae. Ningún test del modelo ni instantánea cambia.
- **Capturas** rehechas (`docs/rediseno/capturas-poc/`, también las tiras `latido-*.png`): sin scroll horizontal y sin rótulos que se pisen.
- Textos para Fable 5.2: `docs/rediseno/textos-pendientes-fable.md`.

### Conexiones: válvula aórtica en la base y alvéolos dentro del pulmón (4 dic 2026, rama `corazon-conexiones`)

Edu, viendo el móvil con «Sin causas»: la válvula aórtica flotaba a la izquierda del ventrículo, sin conexión con él, y los dos racimos de alvéolos se salían de la silueta de su pulmón. **No cambia ninguna fórmula del modelo** (apertura, grosor de los velos, largo y ancho de la oleada, líquido: la tabla de abajo sigue igual), ni los textos, la pausa, `prefers-reduced-motion`, `causasOcultas` o los otros tres temas.

- **Válvula aórtica en el tracto de salida** (`geometriaCamaras`, `Camaras.aortica`): ya no está en el sitio fijo del fondo (`VALVULA` era el centro (398, 571)), sino en la base del ventrículo, vecina de la mitral (comparten el anillo: la continuidad mitroaórtica). Por la mitad de la pared, desde la bisagra anterior de la mitral y alejándose de ella, un hueco de 3 unidades y una cuerda de 50 (`VALVULA.semi` = 25): las bisagras de los dos velos. La salida es la normal de la pared ladeada hacia la entrada de la aorta del fondo (`VALVULA.inclina` = 0,6). Los velos (`caminoVelo`: de la bisagra (±25, 0) a la punta (±ab, −28), con ab = apertura / 2 + grosor / 2) giran sobre su bisagra como antes (`giroCierre`, con las medidas nuevas). Como la mitral, la válvula va en un grupo que se mueve como la pared (`f.pared`): se queda en la base en todas las fases. Una **boca** del color de la cavidad abre la pared bajo ella.
- **Raíz aórtica** (`raizAortica`): un tramo corto de vaso (pared, borde y luz, rellenos, de media luz 25 en la válvula a 31 en la aorta, `RAIZ`) que sale de la boca por la salida de la válvula y entra en la aorta ascendente del fondo en `AORTA[0]` (398, 556) con la dirección del vaso (una cúbica). Va detrás del ventrículo y se funde con la aorta del fondo con un degradado por su eje (sin máscara: con el latido animado, Chrome la descoloca). En el latido la base baja y la raíz la sigue: giro y estiramiento por su eje sobre la entrada de la aorta, que no se mueve (`f.raiz`), así su luz no cambia de ancho y su punta queda en la válvula.
- **La oleada sale de la válvula:** su trayecto (`aorta.camino`) empieza donde queda la válvula al final de la eyección, pasa por la válvula en diástole, la raíz y la aorta del fondo (`AORTA`, como antes); `aorta.largo` es el largo entero y `aorta.previo` lo que baja la válvula. En pausa, la cola de la oleada está junto a la válvula. `LARGO_AORTA` es ahora solo el tramo del fondo.
- **Ventrículo y aurícula, un poco a la izquierda:** la base del ventrículo pasa de (446, 604) a (424, 600) (`VI.base`) y el eje de la aurícula de (502, 528) a (480, 524) (`EJE_AURICULA`; `AI`, igual), para que la válvula caiga dentro de la caja de la válvula aórtica del fondo y la raíz sea corta y sin codo. Solo con las cajas de `corazon.json`; ningún contorno del render se calca.
- **Alvéolos dentro del pulmón:** siete por racimo en hexágono, de radio 15 (antes diez de radio 17, `ALVEOLOS`, `R_ALVEOLO`); el racimo del pulmón izquierdo baja a (688, 640), entre el ventrículo (también el más grande, el de todo al máximo) y el borde del pulmón; el del derecho se queda en (150, 690). Los rótulos «Pulmón» se acercan al racimo (−60 y +74). El rótulo de la válvula (escritorio, y «válvula estrecha» en el móvil) va a (364, 588), junto a la válvula nueva.
- **Siluetas de los pulmones** en `public/fondos/corazon.json` (`lugares.siluetas`): las cajas de los pulmones envuelven todo el pulmón y pisan el corazón, así que no servían. `tools/fondos/exportar.py` proyecta de frente los triángulos de cada pulmón (`silueta`) y guarda el borde como polígono, fila a fila; con `SOLO_LUGARES=1` no renderiza ni toca el WebP, solo reescribe el JSON (las cajas salen iguales). Solo las usan los tests: no se dibujan.
- **Vena de la pierna a la cava (escritorio)**: Edu la veía «corta y pega»: arrancaba en el aire sobre la pierna, hacía un arco de manguera y cruzaba la cava de lado cortándose en seco. Ahora (`caminoVena`, `CAVA`) sale de dentro de la pierna (que va encima) por el centro de su borde de arriba, sube, gira una sola vez y entra de lado en la cava inferior del fondo, en horizontal y a media altura (300, 808), como entran las venas renales; se funde con la cava con un degradado por el trazo. Lleva borde, pared, luz y brillo, como la yugular; el calibre de la luz sigue siendo la venoconstricción del simpático (sin cambios en la fórmula). El eje de la cava sale de `corazon.json` (`lugares.eje_cava_inferior` y su caja `cava_inferior`, nuevos en `exportar.py`). El móvil sigue sin venas.
- **Tests** (`tests/corazon-vista.test.ts`, bloque «conexiones»): las bisagras de la válvula están en la mitad de la pared, en la base, junto a la bisagra anterior de la mitral; en cada fotograma del latido de todos los casos y de los extremos la válvula sigue a la pared, a pocas unidades del anillo, y la raíz llega a ella (menos de 1,5 unidades) y a la aorta; la oleada empieza en la válvula; la estenosis se ve en la válvula de la base también en el reto sin corregir; las siluetas están en el JSON; los alvéolos, enteros (con 4 unidades de margen) dentro de la silueta de su pulmón y del viewBox, en el móvil y en el escritorio, sin tocar el ventrículo; y ningún rótulo pisa un racimo; la vena empieza dentro de la pierna, acaba en el eje de la cava llegando en horizontal, hace un solo arco y no pisa rótulos ni alvéolos. Ningún test del modelo ni instantánea cambia.
- **Capturas** rehechas (`docs/rediseno/capturas-poc/`, también las tiras `latido-*.png`, cuyo recorte se corre a la izquierda para que salga la raíz): sin scroll horizontal y sin rótulos que se pisen.

### Retoques tras la K (4 dic 2026, rama `corazon-revision-k`)

Edu, mirando la previsualización en el Pixel 8, pidió dos retoques de dibujo. **No cambia ninguna fórmula del modelo, ningún test del modelo ni ninguna instantánea.**

- **La vena también en el móvil.** `DISPOSICION.movil.vena` ya no es vacía: sale de dentro de la pierna de «Tobillos» (el mismo `caminoVena`, con la pierna del móvil en (70, 846)) y se funde con la cava inferior del fondo en `CAVA` (300, 808). Mismo calibre y mismo significado (el simpático, como en el escritorio). La segunda franja sigue sin salir en el móvil. El test del arco, de la entrada en la cava y de que no pisa rótulos ni alvéolos corre ahora en las dos disposiciones. La frase de «Cómo leerla» decía «En la pantalla ancha, una vena sube…»: ahora dice «Una vena sube…», con el mismo sentido.
- **El final de la oleada.** El último punto de `AORTA` era (452, 322), 13 unidades fuera del borde derecho del cayado del fondo (a esa altura, x ≈ 439): en el móvil el frente amarillo se asomaba por fuera. Ahora es (430, 330), unas 16 unidades dentro (el borde, a y = 330, está en x ≈ 446). Se ha mantenido la longitud de la oleada (K5: el largo visible es `chorro` mientras quepa). **Al final del recorrido, el frente se corta en el borde del trazo y la oleada se acorta un poco al entrar en el último tramo:** el recorrido es ahora unas 21 unidades más corto (el tramo del fondo pasa de 282 a 261), así que con un gasto alto (`chorro` hasta 221) la cabeza llega antes al final y la cola se acorta antes que con el recorrido anterior. Lo hace el propio trazo con extremos planos, sin tocar `chorro`. Comprobado con capturas en el móvil y en el escritorio (tiras `latido-*.png`, con el fotograma nuevo «final oleada» a 0,4 del latido).
- **Medida del cayado** (`tools/fondos/medir_cayado.py`): guarda en `corazon.json` (`lugares.borde_cayado`) el borde derecho del cayado, fila a fila, medido en la imagen. Solo lo usan los tests (no se dibuja y no se calca ningún contorno).
- **Tests nuevos** (`tests/corazon-vista.test.ts`): el último punto de `AORTA` queda al menos `MARGEN_CAYADO` (10) dentro de ese borde; el recorrido de cada caso acaba en ese punto; en ningún fotograma visible la cola de la oleada ha salido del recorrido, y el frente (cola + `chorro`) no pasa de su largo.
- **Capturas** de `capturas-poc/` rehechas (todas las del móvil por la vena; las del escritorio, por el texto y la paleta) y las tiras del latido, con un fotograma más.

## Dónde está el diseño

- **Artefacto de diseño:** https://claude.ai/artifact/2oHqYGTWcMYJmyWXHBUZ91 («Radiostasis · rediseño gráfico»), privado hasta que Edu lo comparta. Siete mesas de trabajo:
  - **`Main.dc.html`** (entregable 2, «RedisenoCorazonMain»): escritorio 1366 × 768, tema Retro, caso 3. Las columnas de causas y mecanismos son marcadores: no cambian.
  - **`RedisenoCorazonMovil.dc.html`** (entregable 1): cinco móviles de 412 px con los casos 2, 3, 5, 9 y 11.
  - **`RedisenoCorazonClasico.dc.html`** (entregable 3): casos 5 y 9 en Clásico.
  - **`RedisenoPautas.dc.html`** (entregable 4): bocetos de móvil de la hipertensión, la natremia en «Horas» con sudor y la glucemia caso 9, cada uno con su fondo.
  - **`RedisenoTabla.dc.html`** (entregable 5) y **`RedisenoFondos.dc.html`** (entregable 6): la tabla y la lista de fondos de abajo.
  - **`CorazonVista.dc.html`**: el componente de la vista, con ajustes para elegir el caso (normal, 2, 3, 5, 7, 9, 11, 13), la disposición (móvil o escritorio) y el reto sin corregir.
- **Sistema de diseño:** https://claude.ai/artifact/Di5wCsVeT9ftzuDq6LzfpM («Radiostasis»), instalado en el lienzo (`tokens.json`).
- **Copia en el repo** (`docs/rediseno/prototipo/`):
  - `corazon-rediseno.js`: la tabla de abajo hecha código, sin DOM (`RSC.calcular(valores, { disposicion, ocultas })` devuelve capas, rótulos y la descripción para el lector de pantalla; `RSC.svg` lo pinta). El lienzo carga este mismo archivo.
  - `RedisenoCorazon.html`: página autónoma con los casos 2, 3, 5, 9 y 11 en el móvil, el 3 en el escritorio y el 7, el 13 y lo normal. `?caso=3&dis=movil|escritorio` enseña uno; `&reto`, el reto sin corregir. Se abre en cualquier navegador desde la carpeta (carga `../fondos-prueba/corazon-movil.webp`).
  - `lienzo/`: copia de las mesas (`*.dc.html` y `canvas.json`), como `docs/natremia/prototipo/`. El formato `.dc.html` solo funciona en el lienzo.
- **Capturas** (`docs/rediseno/capturas/`, móvil 412 × 915 y escritorio 1366 × 768 a `deviceScaleFactor: 1`): casos 2, 3, 5, 7, 9, 11, 13, normal, el reto 9 sin corregir y el escritorio con el caso 3 (`node scripts/capturas-rediseno.mjs`). Sin scroll horizontal; el dibujo del móvil mide 412 × 421 px.
- Valores: los del motor (IC3c) de las tablas de `docs/insuficiencia-cardiaca/encargo-ic4-diseno.md`, tal cual (`RSC.CASOS`).

## Decisiones (respuestas a las cinco preguntas)

1. **Fondo fijo y capas que cambian de forma: el fondo enseña lo que no cambia y la capa, lo que cambia; nunca los dos lo mismo.**
   - El ventrículo izquierdo, la aurícula izquierda y la válvula aórtica los dibuja la capa SVG. Sobre el fondo de prueba, un **velo** (degradado radial del color de la página) apaga el ventrículo, la aurícula y la válvula del render bajo la capa; en la exportación definitiva esas tres piezas van **fantasma** (translúcidas, como los pulmones), y el velo sobra.
   - El ventrículo **crece hacia la punta desde la base**, que se queda en el plano de las válvulas del render. Así la válvula, la aorta, el tabique y el ventrículo derecho del fondo siguen en su sitio con cualquier precarga, y no hace falta mover nada del fondo.
   - El tamaño normal sigue siendo el contorno punteado, no el render: el render no dice ningún tamaño.
   - La capa copia el estilo del render (relleno de pared en el tono de corte `#A8664F` con luz arriba a la izquierda, cavidad oscura, valvas crema), para que se lea como la misma pieza.
   - El grosor de la pared, la fibrosis, la tensión de la aurícula y el chorro, igual que ahora: son capa.
2. **Paleta: el fondo, sepia y apagado; el ámbar y el azul, solo del modelo.**
   - Fondo sepia tal cual sale del render, con un oscurecido del 18 % del color de la página; el ámbar y el azul no aparecen en el render (0 píxeles cerca, comprobado en el paso 0).
   - En las capas, el ámbar solo marca lo que dice «sube» o lo que el alumno debe mirar (el vaciado, la aurícula tensa, el chorro, el halo de la presión); los contornos neutros son crema. El agua sigue en el azul apagado de hoy (`#5B7D96`), más oscuro que el azul «baja» (`#6FA8DC`).
   - Rótulos sobre una placa del color de la página al 72 %: se leen encima del render sin taparlo.
   - Retro y Clásico usan **el mismo dibujo** (decisión 11 de la IC4): el fondo es oscuro en los dos y solo cambian mandos y ventanas alrededor.
3. **El móvil gana un cuerpo y pierde la segunda franja.**
   - Gana: el corazón se lee como un corazón (cuatro cámaras, aorta, cavas, pulmones), y el dibujo es más bajo que hoy (412 × 421 px frente a unos 590): cabe con la cabecera y el perfil asoma debajo.
   - **La segunda franja de circulación ya no hace falta.** Sus piezas se reparten por los huecos del fondo, cada una junto al vaso del render del que sale: la yugular sobre la cava superior (arriba a la izquierda), el corte de una arteria junto a la subclavia (arriba a la derecha), el tobillo abajo a la izquierda, la tira de ritmo abajo a la derecha y los alvéolos sobre los dos pulmones.
   - Pierde: el recorrido arterias → tejidos → venas → corazón derecho como circuito; queda en el escritorio (márgenes a los lados) y, en el móvil, cada pieza suelta. Las venas (simpático) solo se dibujan en el escritorio: en el móvil no hay sitio limpio y la ventana del simpático ya lo dice. El «corazón derecho» de la IC4 sobra: está en el fondo.
4. **Natremia: anatómico lo que está en el cuerpo; esquema lo que es abstracto.**
   - Anatómico: el cerebro y los riñones (en SVG sobre su lugar del JSON), la piel de la silueta y el sudor que sale del costado (solo en «Horas»), la bebida junto a la boca.
   - Esquema: los compartimentos, el agua y los puntos de sodio, en un panel encima del tronco; la célula del cerebro, dentro del cerebro, que se hincha o se arruga como ahora (contorno ámbar si se hincha).
   - El fondo de la natremia es una silueta discreta: en la exportación, la piel con menos opacidad.
5. **Crédito: una línea pequeña bajo el dibujo, a la derecha**, «Anatomía: Z-Anatomy y BodyParts3D · CC BY-SA», enlazada a `LICENCIA.txt` (en el móvil, «Anatomía: Z-Anatomy · CC BY-SA» si no cabe). Texto `tenue` (contraste 6,7:1), 12 px, fuera del SVG para que crezca con la letra del navegador. En «Ajustes», «Acerca de», la atribución completa.

### Otras decisiones

6. **Un solo fondo del corazón para el móvil y el escritorio.** El escritorio usa `corazon-movil.webp` con un viewBox más ancho que la imagen (`-290 236 1404 760`) y orillas que la funden con la página; la circulación va en los márgenes. Las capas del corazón no cambian de sitio: una sola tabla de coordenadas. `corazon-escritorio.webp` no hace falta.
7. **Rótulos cortos dentro del dibujo** (nombre y flecha, y una segunda línea con el estado): 30 unidades de viewBox, unos 16,6 px en el móvil y 14 px en el escritorio. Lo que hay que leer sí o sí (perfil, «cerca de…», salidas) sigue fuera, en HTML.
8. **Reto sin corregir (regla 8):** el dibujo no nombra la causa: «no se contrae» en lugar de «fibrila»; la válvula estrecha no lleva rótulo.
9. **Las fórmulas no cambian.** Son las de `calculo.ts`, multiplicadas por la escala del fondo (× 2,05 en el ventrículo: 70 × 115 frente a 34 × 56). Cambian la forma y la colocación, y dos detalles: la base fija (decisión 1) y la yugular y el tobillo con su propio tamaño.

## Valor del modelo → propiedad visual

> **Aviso (K16 de `revision-conexiones-fable.md`).** Las fórmulas de esta tabla son las vigentes. Las formas y las coordenadas de la válvula aórtica, la oleada, la mitral, la aurícula, los alvéolos y las venas son las del diseño: las de hoy están en «Cámaras» y «Conexiones» y en `calculo.ts`.

Coordenadas en píxeles del fondo del móvil (`corazon-movil.webp`, 824 × 1188). Vista del móvil: viewBox `40 236 744 760`. Escritorio: el mismo fondo, viewBox `-290 236 1404 760`. Valores de −1 a +1 (rigidez, remodelado y ruedas, de 0 a 1). «recorte(x; a a b)» limita x a ese intervalo.

| Capa | Valor | Fórmula y estilo | Dónde cae sobre el fondo |
| --- | --- | --- | --- |
| Oscurecido | — | `#1C1916` al 18 % sobre todo el fondo; en el escritorio, orillas de 70 px | Toda la imagen |
| Velos | — | Degradado radial de `#1C1916` (0,92 → 0) | VI: elipse 118 × 182, centro (446, 754), girada −37° sobre (446, 604). AI: círculo (476, 537) r 58. Válvula: elipse (398, 571) 54 × 36 |
| Ventrículo: lleno | `precarga` | k = 1 + 0,35 · precarga; rx = 70 k, ry = 115 k; relleno `#2E1716`, borde crema `#EDE6D6` 2,4 | Base fija en (446, 604); centro a 0,86 · (ry + g) por el eje, girado 37° (punta abajo a la derecha) |
| Hasta dónde se vacía | `fevi` | fe = recorte(0,6 · (1 + 0,8 · fevi); 0,1 a 0,75); s = √(1 − fe); elipse rx · s, ry · s, ámbar 3, discontinua 8 6 | Mismo centro y giro |
| Tamaño normal | — | Elipse 70 × 115, crema punteada 3 7, opacidad 0,6 | Centro (446, 724), mismo giro |
| Pared | `rigidezVentricular`, `remodelado` | grosor = máx(0; rigidez − 0,3 · remodelado); g = máx(14; 25 · (1 + 1,2 · grosor − 0,25 · remodelado)); degradado `#C47A62` → `#8E4A3C`, borde `#D9A08F` | Elipse rx + g, ry + g |
| Fibrosis | `remodelado` | n = redondeo(14 · remodelado) zigzags crema `#E8DCC4` 2,6 en la mitad de la pared, orden de la IC4 | En la pared |
| Aurícula: tamaño | `presionLlenado` | rA = 34 · (1 + 0,3 · pll); círculo punteado r 34 (lo normal) | (476, 537): la cavidad abierta de la aurícula izquierda del render |
| Aurícula: tensión | `presionLlenado` | Borde 3 + 7 · máx(0; pll); desde 0,15, borde ámbar, relleno `#7A2A2A` y «tensa»; si no, `#C98C80`, `#4E2324` y «normal» | Ídem |
| Fibrilación | rueda `fibrilacionAuricular` | Desde 0,15: contorno dentado de 60 puntos, amplitud 2 + 3 · rueda; tiembla; sin contracción; «fibrila» (reto: «no se contrae») | Ídem |
| Mitral | — | Trazo crema de la aurícula a la base | — |
| Válvula aórtica | rueda `estenosisAortica` | apertura = 34 · (1 − 0,75 · rueda); dos velos crema de 8 | (398, 571), girada −8°: la válvula del render |
| Chorro | `gc`, apertura | Cuña ámbar degradada; ancho = 0,8 · apertura; largo = 130 · (1 + 0,7 · gc); sale en cada sístole | De la válvula hacia arriba, por la aorta ascendente del render |
| Alvéolos | `presionLlenado` | líquido = recorte((pll − 0,15) / 0,75; 0 a 1); diez alvéolos r 17 por racimo; nivel `#5B7D96`, superficie `#B9D3E0` | Sobre los pulmones: (150, 690) y (702, 604) |
| Yugular | `presionVenosa` | Tubo 24 × 152; alto = recorte(152 · 0,37 · (1 + 1,5 · pv); 8 a 152); línea de lo normal a 0,63 del alto | (266, 272), encima de la cava superior del render |
| Arterias | `rvp`, `pam` | Corte de una arteria: luz r = 24 · (1 − 0,4 · rvp); pared = 7 + 9 · máx(0; pam); anillo punteado r 31 (lo normal) | Móvil (712, 298), junto a la subclavia; escritorio (930, 330) |
| Tobillo | `vec` | edema = recorte((vec − 0,15) / 0,8; 0 a 1); se ensancha 14 · edema por lado; ondas `#8FA9BD` desde 0,05; fóvea desde 0,3 | Móvil (70, 846); escritorio (−230, 824) |
| Venas | `simpatico` | Luz = 14 · (1 − 0,35 · recorte(simp; 0 a 1)); pared + 6 | Solo escritorio: del tobillo a la cava inferior |
| Ritmo | `fc`, rueda | T = 0,92 / (1 + 0,6 · fc); con fibrilación, intervalos 0,7 · 1,3 · 0,85 · 1,15 · 0,6 · 1,4; 3 s; sin onda P y línea temblorosa; trazo `#9FD3A8` | Móvil (482, 942) 290 × 48; escritorio (820, 914) 270 × 56 |
| Rótulos | las flechas | Nombre + flecha sobre placa `#1C1916` al 72 %; 30 unidades (móvil) o 21,6 (escritorio) | Gasto (474, 336), aurícula (582, 470), ventrículo (470, 872 en el móvil; 560, 880 en el escritorio), los demás junto a su pieza |

## Reglas para programarlo (prueba de concepto, `src/app/corazon/`)

- **Sin tocar el motor, el tema ni los textos.** Lo que cambia es `calculo.ts` (coordenadas y las dos disposiciones) y `vista.ts` (el SVG). `perfil.ts`, la estela, la ficha y los avisos, igual.
- **`calculo.ts`:** mantener `calcularDibujo` con sus campos (los tests de `corazon-vista.test.ts` comparan tamaños, vaciado, líquido, edema, ritmo y apertura, y siguen valiendo) y añadir las coordenadas nuevas como constantes (`VI` con `base` y `giro`, `AI`, `VALVULA`, `DISPOSICION.movil` y `.escritorio`). `corazon-rediseno.js` es la referencia: sus fórmulas son las de hoy con la escala del fondo.
- **Fondo:** `public/fondos/corazon.webp` (el de la exportación definitiva) como `<image href>` dentro del SVG, en (0, 0) con 824 × 1188; `base: './'` exige ruta relativa. `LICENCIA.txt` junto a él. **No se calca ningún contorno del render en el código.**
- **Orden de dibujo:** fondo → oscurecido (y orillas en el escritorio) → velos (mientras el fondo no traiga las piezas fantasma) → pulmones → aurícula → pared, fibrosis, cavidad y contornos del ventrículo → mitral, velos aórticos y chorro → yugular, arterias, venas, tobillo y ritmo → rótulos.
- **Latido:** el de hoy (`fasesLatido`, Web Animations, pausa común, `prefers-reduced-motion`). El origen de la escala es el centro de la cavidad (`transform-origin` en coordenadas del viewBox) para que la base apenas se mueva.
- **Móvil:** viewBox `40 236 744 760` (≤ 720 px). Sin segunda franja: se quitan `FRANJA_MOVIL` y `ROTULOS_FRANJA`, y su test pasa a comprobar los rótulos de la disposición (que caben y no se pisan, con 0,53 de la letra por carácter). Rótulos en el SVG, como ahora; con `data-letra-grande`, sin cambios (lo que hay que leer va fuera).
- **Escritorio:** viewBox `-290 236 1404 760`, ancho máximo 880 px, como ahora.
- **«Qué muestra la vista»:** las mismas filas; la del corazón derecho se quita.
- **Crédito:** línea bajo el dibujo (HTML), enlace a `fondos/LICENCIA.txt`; en Ajustes, «Acerca de».
- **Capturas:** `scripts/capturas-poc.mjs` (casos 2, 3, 5, 7, 9, 11, 13, lo normal y el reto 5, móvil y escritorio, y letra grande); comprueba el scroll horizontal, el fondo y los rótulos con `getBBox`.
- Después, Fable 5.2 revisa que el dibujo dice lo mismo que antes (casos 1–15 y las parejas del encargo de la IC4).

## Textos nuevos (provisionales, para Fable 5.2)

| Dónde | Texto |
| --- | --- |
| Rótulos de la vista | «Ventrículo ↑↑» · «vacía ↓↓ · fibrosis» / «· pared gruesa» · «Aurícula ↑↑» · «tensa» / «normal» / «fibrila» / «no se contrae» (reto) · «Gasto ↓↓» · «el chorro» · «Pulmón ↑↑» · «líquido» / «seco» · «Yugular ↑» · «presión venosa» · «Arterias ↑↑» · «presión =» · «Tobillos ↑↑» · «edemas» / «sin edemas» · «Ritmo ↑↑ · irregular» |
| Crédito | «Anatomía: Z-Anatomy y BodyParts3D · CC BY-SA» |
| Leyenda corta del móvil | «Crema: lleno · ámbar: se vacía hasta ahí» |
| Notas de los casos del lienzo | Son notas de diseño, no textos docentes: no entran en la app |

## Dudas, con la recomendación (aprobadas por Edu el 4 dic 2026; ver arriba)

1. **Velo o piezas fantasma.** Con el fondo de prueba, el velo apaga el ventrículo del render pero se nota un poco el tabique bajo la capa. *Recomendación:* exportar el ventrículo izquierdo, la aurícula izquierda y los velos aórticos como fantasma (lista de fondos) y quitar los velos; hasta entonces, la prueba de concepto puede programarse con los velos.
2. **El agua en azul.** El azul apagado del agua (`#5B7D96`) se parece al azul «baja». Es el de hoy en la natremia y en el corazón. *Recomendación:* mantenerlo (es más oscuro y no lleva flecha); si Fable o Edu lo ven ambiguo, pasar el agua a un gris azulado más neutro en los cuatro temas a la vez.
3. **Las venas en el móvil.** Se quitan del móvil (la ventana del simpático lo dice). *Recomendación:* aceptarlo; si se echan de menos, un tramo corto que sube del tobillo, sin rótulo.
4. **Escritorio con el fondo del móvil.** Ahorra un fondo y una tabla de coordenadas, pero el corazón del escritorio sale algo menor que en la versión de 1600 × 760. *Recomendación:* un solo fondo, a 1,5 × para el escritorio y las pantallas densas.
5. **El reto 5 (estenosis):** sin rótulo en la válvula, la apertura estrecha se ve solo en los velos y en el chorro fino, que en el móvil son pequeños. *Recomendación:* probarlo en el Pixel 8 al programarlo; si no se ve, agrandar los velos (no nombrar la causa).
6. **Las pautas de las otras tres vistas** son bocetos sin valores del motor. *Recomendación:* encargar cada una como su propia ronda de diseño, con su tabla, después de programar el corazón y de que Edu lo pruebe.
