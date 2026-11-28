# Revisión de los textos de la IC9 (IC9b, Fable 5.2, 28 nov 2026)

Qué se revisa: los textos provisionales de la IC9 (tabla «Textos nuevos de la IC9» de `vista-ic4.md`), tal como quedan en las capturas de `capturas-ic9/`: los rótulos de la segunda franja del móvil, la leyenda del plano del perfil (`leyendaPerfil`), el apartado «Cómo se lee aquí» de la ficha del perfil y el cambio de «Cómo leerla».

**Estado: aplicada el mismo día con la opción principal** (autorización general de Edu; son solo textos). No cambian el modelo, la tabla «valor del modelo → propiedad visual» ni las instantáneas. Lo único que no es una frase es L2 (qué entradas saca la leyenda cuando dos marcas se funden): va en la función pura `leyendaPerfil`, con sus tests.

## Resumen

| Bloque | Decisiones | Resultado |
| --- | --- | --- |
| Franja del móvil | F1–F2 | Sin cambios |
| Leyenda del perfil | L1–L4 | Dos cambios (L2, L3), dos sin cambios |
| Ficha del perfil, «Cómo se lee aquí» | P1–P4 | Cuatro retoques en el añadido |
| «Cómo leerla» | C1–C3 | Tres retoques |
| Barra de «Qué mirar» sobre la leyenda | B1 | No la tapa en la app: era la captura. Corregido el script |

## Franja del móvil

| N.º | Actual | Propuesto | Motivo |
| --- | --- | --- | --- |
| F1 | «Gasto ↓↓» · «lo que sale por la válvula» · «Arterias ↑» · «presión =» · «tejidos» · «Ritmo ↑» · «Venas ↑» · «yugular» · «corazón derecho» · «Tobillos ↑» | Sin cambios | Son los rótulos del escritorio, ya revisados en la IC5 y la IC8c. Que el móvil diga otra cosa que la pantalla ancha sería peor que cualquier matiz. Se leen bien en la captura (`movil-ic-caso-2-dias-dibujo.png`): ninguno se pisa ni toca un vaso. |
| F2 | «Ritmo ↑↑ · irregular» (caso 9) | Sin cambios | Cumple Y1: «irregular» describe la tira y no nombra la causa. En el reto 5 sin corregir la franja no añade ninguna pista que el escritorio no dé. |

## Leyenda del perfil

| N.º | Actual | Propuesto | Motivo |
| --- | --- | --- | --- |
| L1 | «+ normal» · «M Minutos» · «D Días» · «● Días (la escala elegida)» | Sin cambios | Cortos, con la misma palabra que el selector de escala y la ficha («la escala elegida»). Caben en una o dos líneas a 412 px. |
| L2 | Con dos marcas fundidas: «+ normal» · «M Minutos» · «D Días» · «● Estado estable (la escala elegida)» · «M·D minutos y días en el mismo sitio» | «+ normal» · «M·D Minutos y Días coinciden» · «● Estado estable (la escala elegida)» | La leyenda enseñaba dos marcas («M» y «D» sueltas, con su aro) que en ese momento no están en el plano: allí solo hay «M·D». Una leyenda nombra lo que se ve. La entrada fundida ya dice qué es cada letra, en el mismo orden. Con «M·D·E» sobre el punto lleno pasaba de cinco entradas a tres. |
| L3 | «… minutos y días en el mismo sitio» | «… Minutos y Días coinciden» | Más corto (no parte la línea en el móvil), con mayúscula como el resto de la leyenda y con el verbo de la ficha («si dos marcas coinciden, se funden»). |
| L4 | «H Horas» (tabla de `vista-ic4.md`) | Quitarlo de la tabla | No sale nunca: la estela no pasa por «Horas» (`pintarEstela` la excluye, y en «Horas» no hay estela). La función lo sabría escribir, pero no es un texto de la interfaz. |

Orden de las entradas (L2): la cruz, las marcas de la estela en su orden, el punto lleno y, si hay letras escritas sobre el punto lleno («D·E», «M·D·E»), su entrada al final.

## Ficha del perfil, «Cómo se lee aquí» (el añadido de la IC9)

**Actual:** «La cruz «+» es lo normal. Las letras M y D marcan dónde estaba el punto, con las mismas causas, en minutos y en días; el punto lleno es la escala elegida. Si dos coinciden, se funden en una sola marca: «M·D» quiere decir que en minutos y en días el punto estaba en el mismo sitio. La leyenda bajo el plano dice qué letras salen.»

**Propuesto:** «La cruz «+» es lo normal; el punto lleno, el perfil en la escala elegida. Las letras marcan dónde estaba el punto antes, con las mismas causas: «M» en minutos y «D» en días. Si dos marcas coinciden, se funden en una: «M·D» quiere decir que en minutos y en días el punto estaba en el mismo sitio. La leyenda de debajo del plano nombra las marcas que hay en cada momento.»

| N.º | Cambio | Motivo |
| --- | --- | --- |
| P1 | «el punto lleno es la escala elegida» → «el punto lleno, el perfil en la escala elegida», junto a la cruz | El punto no es una escala: es dónde está el perfil. Y las dos marcas fijas (cruz y punto lleno) van primero; las letras, que dependen de la escala, después. |
| P2 | «Las letras M y D marcan dónde estaba el punto … en minutos y en días» → «Las letras marcan dónde estaba el punto antes …: «M» en minutos y «D» en días» | Empareja cada letra con su escala (antes había que deducirlo del orden) y dice «antes»: son las escalas anteriores a la elegida. |
| P3 | «Si dos coinciden, se funden en una sola marca» → «Si dos marcas coinciden, se funden en una» | «dos» no tenía sustantivo cerca. |
| P4 | «La leyenda bajo el plano dice qué letras salen» → «La leyenda de debajo del plano nombra las marcas que hay en cada momento» | La leyenda nombra también la cruz y el punto, no solo letras, y cambia con la escala. |

El test de la ficha (la cruz y «M·D») sigue pasando sin tocarlo.

## «Cómo leerla» (la frase cambiada en la IC9)

**Actual:** «Desde la aorta, el gasto llega a las arterias (su calibre es la resistencia) y a los tejidos; la sangre vuelve por las venas, con la columna de la yugular (la presión venosa) y los tobillos (los edemas), y la tira de ritmo enseña la frecuencia. En el móvil, todo esto va en una segunda franja, debajo del corazón.»

**Propuesto:** «Desde la aorta, la sangre va por las arterias (su calibre es la resistencia) a los tejidos y vuelve por las venas. La columna de la yugular es la presión venosa; los tobillos, los edemas; la tira de ritmo, la frecuencia. En el móvil, esta parte va debajo del corazón.»

| N.º | Cambio | Motivo |
| --- | --- | --- |
| C1 | «el gasto llega a las arterias … y a los tejidos; la sangre vuelve» → «la sangre va por las arterias … a los tejidos y vuelve por las venas» | El gasto es un caudal, no algo que viaje; dos frases antes el mismo texto dice que el gasto es el largo del chorro. Un solo sujeto (la sangre) para todo el recorrido. |
| C2 | «con la columna de la yugular (la presión venosa) y los tobillos (los edemas), y la tira de ritmo enseña la frecuencia» → frase aparte: «La columna de la yugular es la presión venosa; los tobillos, los edemas; la tira de ritmo, la frecuencia.» | Una frase de 45 palabras con tres paréntesis, partida en dos: el recorrido y la clave de lectura. |
| C3 | «todo esto va en una segunda franja, debajo del corazón» → «esta parte va debajo del corazón» | «Segunda franja» es el nombre de trabajo del diseño; el alumno ve el dibujo de la circulación debajo del corazón. |

El resto de «Cómo leerla» (fibrilación, pausa y animaciones reducidas) no cambia.

## La barra de «Qué mirar» y la leyenda (B1)

En `movil-ic-caso-2-dias-perfil.png` de la IC9 la barra «Qué mirar en este caso» tapaba la leyenda. **Es cosa de la captura, no de la app:** la barra va fija al pie de la pantalla y el script dejaba el plano justo al borde inferior antes de capturarlo. En la app:

- La página sigue más abajo (salidas y mandos), así que la leyenda se ve con un desplazamiento mínimo; en la página entera (`movil-ic-caso-2-dias.png`) está completa.
- El botón de la cabecera («Húmedo y frío») baja al plano centrándolo (`scrollIntoView({ block: 'center' })`): el plano con su leyenda mide unos 380 px y la pantalla 915, así que queda entero por encima de la barra.

**Hecho (no es de la app):** `scripts/capturas-ic9.mjs` centra cada elemento antes de capturarlo; las capturas `-perfil` nuevas enseñan la leyenda entera.

**Opción principal: no tocar la app.** Opción secundaria, si Edu nota en el Pixel 8 que al abrir la escena el pie del plano queda bajo la barra: `scroll-padding-bottom` en `html` con el alto de la barra (solo en el móvil), o plegar la barra a una línea mientras el plano del perfil está en pantalla. Es un cambio de estilos, no de texto: no se ha programado.

## Comprobaciones

`npm run typecheck`, `npx vitest run` (893 tests) y `npm run build`, en verde. `npm run revision-fichas -- insuficiencia-cardiaca` y `node scripts/capturas-ic9.mjs docs/insuficiencia-cardiaca/capturas-ic9`, regenerados. Las instantáneas no cambian.
