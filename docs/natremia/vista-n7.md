# Vista de la natremia: salida «sudor» (fase N7c, diseño)

27 nov 2026 · Ronda de diseño hecha con un artefacto de diseño de Claude (el modo diseño ahora vive dentro de Claude), con el sistema de diseño «Radiostasis» y el encargo `docs/natremia/encargo-n7-diseno.md`.

**Programado el 27 nov 2026** (`src/app/natremia/calculo.ts`, `vista.ts` y `estilos.css`), con las tres dudas resueltas con la recomendación: (1) el conducto sale de la pared del plasma y «Cómo leerla» y la ficha del sudor dicen que el sudor se forma del líquido de fuera de las células, dibujado desde el plasma; (2) las gotas de las pérdidas digestivas llevan cuatro puntos de sodio; (3) en el móvil mandan el color y el rótulo, y los puntos se quedan. La fila «Gotas del sudor» de «Qué muestra la vista» solo sale cuando el sudor se dibuja (`valorLista('sudor')` con `oculta`). Tests en `tests/natremia-vista.test.ts`; capturas en `docs/natremia/capturas-n7f/` (`node scripts/capturas-n7-sudor.mjs`). Los textos nuevos están en `docs/natremia/revision-fichas.md` (ficha y «Cómo leerla») y en la tabla «Textos nuevos» de abajo (rótulos y lector de pantalla), pendientes de Fable 5.2.

- **Diseño (lienzo, privado de Edu):** https://claude.ai/artifact/TnyMaqSrpx1nNCarGneMGc («Radiostasis — Natremia · sudor»). Es privado: para enseñarlo a otra persona hay que compartirlo desde su menú «Share».
- **Sistema de diseño:** https://claude.ai/code/artifact/66ea3313-e7c3-4521-a056-c74ba275394a («Radiostasis»). El lienzo de la N4 (https://claude.ai/code/artifact/4bcfbe42-53d2-4443-bb04-3e1a166b3832) no se ha tocado.
- **Pantallas del lienzo** (copia en `docs/natremia/prototipo/`):
  - `NatremiaSudor.dc.html` (`Main` en el lienzo): la vista de escritorio en nueve estados, en Retro y en Clásico: 39 (sin sudor), 38, 47, 46, 40, 41, 37, calor a tope sin prueba y el caso 6 con la maratón (los dos tubos a la vez). Con el botón de pausa común y un ajuste («Tweaks») para ver las pérdidas digestivas con y sin puntos de sodio.
  - `NatremiaSudorMovil.dc.html` (`Movil`): cinco móviles de 412 × 915 con la vista recortada y los rótulos grandes: 38, 40, 6 con maratón, sin agua con maratón (el rótulo de la bebida más largo) y 39.
  - `NatremiaSudorTabla.dc.html` (`Tabla`): las filas nuevas de la tabla «valor del modelo → propiedad visual».
- Los valores de los estados salen del motor de esta rama (`simular(natremia, …, 'horas', { partida: 'cronica' })` y `calcularDibujo`), no de la tabla del encargo: coinciden con ella y añaden la osmolaridad, la diuresis, la osmolaridad urinaria y los osmolitos.

## Decisiones de diseño (respuestas a las preguntas del encargo)

1. **Por dónde sale: a la derecha del plasma.** Una glándula sale de la pared derecha del vaso (x = 490, y = 214, por debajo del nivel más bajo posible del plasma, y = 201), da tres medias vueltas (el ovillo de la glándula), sube por un conducto y atraviesa la piel (una banda vertical en x 550–558). Las gotas caen por fuera de la piel. Ocupa el hueco libre entre el plasma y el cráneo (x 490–585, y 40–220), que está vacío en escritorio y en el móvil. Por arriba no cabía en el móvil (rótulos de la bebida) y por abajo chocaba con los rótulos de los depósitos, la llave del extracelular y el tubo digestivo.
2. **Agua con poco sodio.** Las gotas del sudor son claras (borde claro, relleno casi transparente) y llevan **un** punto de sodio. Como propuesta opcional, las gotas de las pérdidas digestivas pasan a la misma forma con **cuatro** puntos sobre el color del intersticio: «agua con su sodio» frente a «agua con poco sodio», más o menos una cuarta parte. Además lo dice el rótulo: «lleva poco sodio» en escritorio y «poco sodio» en el móvil.
3. **Sin indicador de «el día de la prueba».** Basta la nota bajo la escala de tiempo y el chip de la cabecera; el propio sudor ya dice que hay prueba o calor. Una figura corriendo saturaría el móvil.
4. **El balance de un vistazo, sin elemento nuevo.** En la fila de arriba quedan «Bebida» a la izquierda del grifo y «Sudor» a la derecha: lo que entra y lo que sale, juntos. Las salidas quedan en una columna (sudor arriba, orina abajo, x ≈ 496). El resultado neto ya lo dice el centro del dial («Agua ↑ / ↓»). Se descartó una barra «entra / sale» porque el modelo no tiene un nodo de balance y sería inventar una cantidad.
5. **Intensidad por forma, no solo por color ni solo por ritmo.** El número de poros activos sigue a los umbrales de las flechas (1 con «=», 2 con «↑», 3 con «↑↑»), el conducto crece hasta el poro más alto y las gotas van más deprisa. Y siempre la flecha en el rótulo.
6. **Flecha blanca de las células al intersticio: sin regla nueva.** Ya sale con la osmolaridad: en el caso 40 (osm +0,45), el 46 (+0,21) y con calor sin prueba (+0,22) va hacia fuera de las células; en el 38 y el 47, hacia dentro. En el 41 (osm +0,15, justo por debajo del umbral en el motor) no sale, igual que su natremia «=».
7. **Nada existente se mueve.** Ni rótulos, ni tubos, ni botones. El único cambio a algo que ya existe es opcional (los puntos de sodio en las gotas de las pérdidas digestivas).
8. **Temas:** el sudor es igual en Retro y en Clásico (es fisiología, no un mando).

## Valor del modelo → propiedad visual (filas nuevas)

Coordenadas en el viewBox de la vista (800 × 380); el móvil usa las mismas y solo cambian rótulos y grosores.

| Elemento | Valor del modelo | Fórmula y coordenadas | Animación |
| --- | --- | --- | --- |
| Sudor: cuándo se ve | Sudor y escala | Solo en «Horas» y con sudor > 0,01 (sin prueba ni calor el modelo da 0). En las demás escalas no se dibuja | — |
| Poros activos | Sudor | n = 1 si sudor < 0,15; 2 hasta 0,5; 3 desde 0,5. Poros en y = 168, 140 y 112, en ese orden | — |
| Gotas del sudor | Sudor | Dos gotas por poro en (571, y del poro + 1). Forma `M0 -5q-5 7-5 11a5 5 0 0 0 10 0q0-4-5-11z`. Relleno `#DCEBF2` al 16 %, borde `#DCEBF2` de 1,2 (1,6 en el móvil) | «caer» (28 px); periodo = 1,8 / (0,4 + sudor) s, como las pérdidas digestivas; segunda gota de cada poro con medio periodo de retraso, y 0,37 s más por poro |
| Sodio del sudor | Ninguno (fijo) | Un punto crema (`#EDE6D6`, r 1,5; 1,8 en el móvil) en (0, 6,5) de cada gota | Con la gota |
| Pérdidas digestivas con su sodio (opcional) | Rueda «Pérdidas digestivas» | Las gotas pasan a la forma de las del sudor, en (272, 307) (258 en el móvil), relleno `#24323D` y borde `#8FA9BD`, con cuatro puntos crema r 1,2 en (±2,2, 4,4) y (±2,2, 8,4) | Como hoy |
| Glándula y conducto | Sudor (n) | `M490 214H522c-7 0-7-6 0-6s7-6 0-6s-7-6 0-6V{poro más alto}` más una rama `M522 {y}H561` por poro activo. Tubo claro: trazo `#B9D3E0` de 5 (7 en el móvil) y encima `#2A3A44` de 2,2 (3,2) | — |
| Piel | Ninguno | `rect` x 550, y 96, 8 × 90 (9 de ancho en el móvil), rx 2, relleno `#7A5E48`, borde `#C9A27A` (1; 1,4 en el móvil). Se dibuja antes del conducto | — |
| Rótulos (escritorio) | Sudor | «Sudor ↑» en (496, 60), 13 px, flecha en Plex Mono (`tspan` como `fBebida`) · «lleva poco sodio» en (496, 74), 11 px, tenue · «piel» en (554, 91), 10 px, tenue, centrado. Clase `nv-esc` | — |
| Rótulos (móvil) | Sudor | «Sudor ↑↑» en (494, 46), 21 px (`nv-mov`, como «Bebida») · «poco sodio» en (494, 70), 18 px, tenue (como `nv-sed-movil`). Ocupan x 494–580 | — |
| Agua célula ↔ extracelular | Osmolaridad efectiva | Sin cambios (visible si \|osm\| ≥ 0,15; hacia fuera si osm > 0). Con el sudor aparece sola porque sube la osmolaridad | Chevrones, 1,6 s |
| «Qué muestra la vista» | Sudor | Fila nueva «Gotas del sudor · sudor» con `flecha(sudor)`, entre la bebida y la orina, solo cuando el sudor se dibuja | — |
| Lector de pantalla | Sudor | Tras la bebida: «; sudor ↑, con poco sodio» (solo si se dibuja) | — |

## Para programarlo en `src/app/natremia/` (hecho)

- **`calculo.ts`:** añadir a `Dibujo` `sudor: boolean` (`escala === 'horas' && v('sudor') > 0.01`), `porosSudor: 1 | 2 | 3` y `periodoSudor = f1(1.8 / (0.4 + sudor))`; en `descripcion`, el texto del sudor. Constante `POROS_SUDOR = [168, 140, 112]`. El nodo del modelo es `sudor` (de 0 a +1).
- **`vista.ts`:** un grupo `nv-sudor` dibujado después del riñón y antes del cráneo, con la piel, el conducto (dos `path`: borde y luz, mismo `d`), seis gotas (`g` con `transform` fijo y dentro `g.nv-anim.nv-caer` con la gota y su punto, porque el punto tiene que caer con la gota) y los rótulos (`nv-esc` y `nv-mov`). En `poner()`: `ver(grupo, d.sudor)`, `d` del conducto según `porosSudor`, `ver` de cada pareja de gotas y `ritmo` con el retraso por poro. La flecha del rótulo, en un `tspan.nv-mono`, como `fBebida`.
- **`estilos.css`** («Vista de la natremia»): clases para la piel, el tubo y las gotas, y en `.nv-movil` los grosores mayores (7 y 3,2 en el tubo, 1,6 en el borde de la gota, r 1,8 en el punto, 9 de ancho en la piel). Las gotas usan la animación «caer» de siempre, así que la pausa y `prefers-reduced-motion` ya las paran.
- **Sin choques en el móvil:** los rótulos del sudor (x 494–580, y 28–76) quedan a la derecha del grifo (x 430–454) y de «Bebida»/«sed» (anclados a la derecha en x = 424, crecen hacia la izquierda, también «Bebida · sin agua»), por encima de la piel (y ≥ 96) y lejos del arco del cráneo (a esa altura, x ≥ 650). El conducto pasa 12 px por encima del uréter (y 226). «soltados» (598, 270), «Orina» (498, 314) y el chip de adaptación (y ≥ 317) quedan por debajo de la última gota (y ≈ 197).
- **Tests que conviene añadir** (`tests/natremia-vista.test.ts`): sin sudor en «Minutos», «Días» y «Estado estable» y en el caso 39; poros 2 en el 38 y el 46, 2 en el 47, 3 en el 40 y el 41; periodo más corto en el 40 que en el 38; la flecha célula → intersticio hacia fuera en el 40 y hacia dentro en el 38.
- **Pérdidas digestivas con su sodio:** solo si Edu lo aprueba (ver «Dudas»).

## Textos nuevos (provisionales, para Fable 5.2)

| Dónde | Texto |
| --- | --- |
| Rótulo de escritorio | «Sudor ↑» · «lleva poco sodio» · «piel» |
| Rótulo del móvil | «Sudor ↑» · «poco sodio» |
| «Qué muestra la vista» | «Gotas del sudor · sudor» |
| «Cómo leerla» (añadido) | «Sudor (solo en «Horas», con la prueba o con calor): sale del agua de fuera de las células por la piel. Más poros y gotas más rápidas, más sudor. Lleva poco sodio, un punto por gota: se va sobre todo agua, el sodio que queda se concentra y sale agua de las células.» |
| «Cómo leerla» (si se aprueban los puntos en las pérdidas) | «Las gotas de las pérdidas digestivas llevan agua con su sodio (cuatro puntos); las del sudor, agua con poco sodio (uno).» |
| Lector de pantalla | «…; sudor ↑, con poco sodio; …» |
| Notas de las tarjetas del lienzo | Solo para el diseño (no van a la interfaz); si alguna gusta para «Qué mirar», pasa por Fable con las fichas de la N7c |

## Dudas para Edu

1. **Origen del conducto en el vaso.** El sudor se forma del líquido extracelular; el dibujo lo saca de la pared del plasma, que forma parte del extracelular (la llave lo abarca) y es lo que hay al lado del hueco libre. ¿Te vale, o prefieres que la ficha o «Cómo leerla» lo maticen?
2. **Puntos de sodio en las pérdidas digestivas** (opcional, toca un elemento que ya existe): ¿los añadimos para que la comparación «cuatro frente a uno» se vea en el dibujo, o basta el rótulo?
3. En el móvil, los puntos de sodio de las gotas se ven muy pequeños (unos 2 px). Allí la diferencia se lee por el color (claras frente a oscuras) y por «poco sodio». ¿Te basta?
