# Encargo para el modo diseño de claude.ai: salida «sudor» de la natremia (fase N7c)

26 nov 2026 · Ronda corta para el modo diseño de claude.ai. Todo lo que va a partir de «Encargo» es el texto que hay que pegar. Las notas de este primer apartado son para Edu.

Corregido el 26 nov 2026 con E1–E6 de la revisión de Fable 5.2 (`docs/natremia/revision-n7c-fable.md`, apartado 6; D8, aprobada por Edu): el sudor también sale con calor sin prueba, con el sudor las células también pierden agua, el sudor lleva algo de sodio, el caso 41 en la tabla, «con mucho sudor» y el balance entre lo que entra y lo que sale.

## Notas para Edu

- **Dónde:** claude.ai, modo diseño, en el lienzo de la N4 («Radiostasis — Natremia», https://claude.ai/code/artifact/4bcfbe42-53d2-4443-bb04-3e1a166b3832) o en una conversación nueva con el sistema de diseño «Radiostasis» (https://claude.ai/code/artifact/66ea3313-e7c3-4521-a056-c74ba275394a). Copia el texto desde «Encargo» hasta el final.
- **Qué adjuntar, si puedes:** `docs/natremia/prototipo/NatremiaVista.dc.html` y `NatremiaMovil.dc.html`, y las capturas de la N7c (`docs/natremia/capturas-n7c/`): `movil-n-c38-maraton-bebiendo-de-mas-horas.png`, `movil-n-c40-calor-sin-beber.png`, `escritorio-n-c38-maraton-bebiendo-de-mas-horas.png` y `movil-n-c6-perdidas-digestivas.png`. Las capturas enseñan la vista tal como está programada, que es lo que hay que retocar.
- **Qué te tiene que devolver:** los archivos del apartado «Entregables» y las filas nuevas de la tabla «valor del modelo → propiedad visual».
- **Después:** pásame los archivos (o el enlace al lienzo). Se guardan en `docs/natremia/prototipo/` y una sesión con Opus 5.5 (o Sonnet 5.5, si es solo colocar un elemento) los programa en `src/app/natremia/vista.ts`. Los textos que salgan del diseño son provisionales: los revisa Fable 5.2 con las fichas de la N7c.

---

## Encargo

### Qué es Radiostasis y qué falta

Radiostasis es un simulador web docente de fisiología para estudiantes y profesionales sanitarios (sobre todo de fisioterapia). El usuario gira «ruedas» y ve cómo responden los mecanismos, las salidas y la analítica. El tema de la **natremia** (el sodio en sangre) ya tiene su vista central, diseñada en este lienzo en la fase N4: el agua del cuerpo en tres depósitos (dentro de las células, intersticio y plasma), una célula del cerebro, la bebida (grifo con gotas), la orina (riñón, gotas y escala de concentración) y las pérdidas digestivas (tubo bajo el intersticio).

Ahora el tema tiene **ejercicio**: una pestaña con tres ruedas para el día de una prueba de resistencia (la prueba, de corta a ultra; lo que se bebe, de nada a mucho más de lo que pide la sed; y el calor). Con ellas aparece un mecanismo nuevo, el **sudor**, y la lección central: **la hiponatremia del ejercicio es sobre todo beber de más** cuando el riñón, con la ADH del esfuerzo, no elimina el exceso; y, al revés, **sudar sin beber sube la natremia**, porque el sudor pierde mucha más agua que sodio.

Tu trabajo: **colocar en la vista una salida «sudor»** que se lea en el móvil y en la pantalla externa sin romper lo que ya está. Idioma: español de España, frases cortas.

### Qué hay que colocar

1. **Salida «sudor»**: agua que sale del cuerpo por la piel, con algo de sodio (mucho menos que el plasma: unas cuatro veces menos). Sale del **volumen extracelular** (como las pérdidas digestivas), no de las células. Pero como lleva poco sodio, lo que queda fuera de las células se concentra y las células también pierden agua: la flecha blanca de las células al intersticio tiene que verse con el sudor (caso 40: natremia ↑, células ↓). Es la diferencia con las pérdidas digestivas, que solo vacían el extracelular.
   - Solo existe en «Horas», cuando el sudor del modelo es mayor que 0: con la prueba, con el calor o con los dos (con calor a tope y sin prueba también se suda mucho y la natremia sube). En las demás escalas no se dibuja.
   - Lo mueve el mecanismo «sudor» del modelo (de 0 a +1; sin prueba ni calor, 0). Tiene que leerse su intensidad (más o menos gotas, ritmo, grosor…) y, como siempre, una flecha («sudor ↑», «sudor ↑↑»): subir o bajar nunca solo por color.
   - Distinguirlo de las pérdidas digestivas, que llevan agua y sodio a partes iguales: el sudor «lleva poco sodio». Valora si se dice con el dibujo (gotas claras, con muy pocas partículas de sodio: más o menos una por cada cuatro del plasma, no sin ninguna) o con el rótulo.
2. **Opcional: un indicador de «el día de la prueba»** dentro de la vista (por ejemplo, una pequeña figura corriendo o un rótulo). Hoy lo dicen la nota bajo la escala de tiempo («El día de la prueba: la prueba y las horas siguientes») y el chip de ejercicio de la cabecera. Solo si no satura.

### Lo que no se puede mover (y los conflictos que he encontrado)

Coordenadas en el `viewBox` de la vista: 800 × 380 en escritorio. En el móvil la vista se recorta a `14 14 782 340` y los rótulos cambian a una versión grande (21–23 px en unidades del dibujo, que se ven a unos 11 px en un móvil de 412 px).

| Elemento | Dónde está | Conflicto |
| --- | --- | --- |
| Rótulo de la bebida en el móvil: «Bebida ↑», «Bebida ↓» o «Bebida · sin agua», y debajo «sed ↑↑» | Anclados a la derecha en x = 424, y = 32 y 54 (a la izquierda del grifo, x 430–454) | Ocupa la franja de encima del intersticio: «Bebida ↓» llega a x ≈ 330 y «Bebida · sin agua» (sin acceso al agua) a x ≈ 200. Es el sitio natural para un sudor que sale «hacia fuera» por arriba |
| Rótulos de los depósitos en el móvil: «Intersticio» y su flecha («↓↓») | Centrados en x = 322, y = 275 y 299 | Ocupan el hueco bajo el intersticio, donde iría un segundo tubo |
| Llave del volumen extracelular y su rótulo (escritorio) | Llave de x 264 a 488 en y 293–299; rótulo centrado en x = 376, y = 315 | Atraviesa todo el ancho bajo el intersticio y el plasma |
| Tubo de las pérdidas digestivas | x = 272 (en el móvil, 258), de y 250 a 300, con gotas hasta y ≈ 315; rótulo «pérdidas digestivas» en el móvil en (266, 330) y en escritorio en (282, 342) | Un caso puede tener a la vez pérdidas digestivas y prueba: los dos tubos no se pueden pisar |
| Flechas de agua laterales | Entre las células y el intersticio (x = 256, y 120–210) y entre el intersticio y el plasma («fuga» del edema, x = 388, y 200–232) | Los huecos de 12 px a cada lado del intersticio están ocupados |
| Botones de la vista en el móvil («Cómo leerla» y pausa) | Fila propia encima del dibujo | No tocar |

En escritorio sí hay sitio encima del intersticio (x 262–382, y 30–68), porque allí el rótulo de la bebida es pequeño (anclado en x = 424). Pero no quiero dos dibujos distintos para el sudor sin diseño.

### Casos que lo enseñan

Todos en «Horas», el día de la prueba, con la persona en su estado habitual. Valores del modelo (−1 a +1, 0 = normal). «Ingesta» es lo que se bebe, de 0 (nada) a 1 (mucho), con lo normal en 0,5: lo que hoy mueve las gotas del grifo.

| Caso | Sudor | Ingesta | Agua corporal | Sodio corporal | Vol. extracelular | Vol. circulante | Natremia | Célula del cerebro | ADH | Sed | Diuresis | Osm. urinaria |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 37 · Maratón en fresco, según la sed | +0,21 | 0,49 | +0,02 | −0,04 | −0,03 | −0,02 | −0,06 | +0,09 | +0,43 | −0,03 | −0,56 | +0,43 |
| 38 · Maratón en fresco, bebiendo de más | +0,21 | 0,64 | +0,18 | −0,04 | +0,04 | +0,03 | **−0,25** | **+0,36** | −0,07 | −0,24 | +0,07 | −0,08 |
| 40 · Maratón con calor, sin beber | **+0,65** | 0,31 | −0,47 | −0,12 | −0,35 | −0,26 | **+0,43** | **−0,38** | +0,82 | +0,92 | −0,77 | +0,61 |
| 41 · Maratón con calor, bebiendo según la sed | **+0,65** | 0,63 | −0,21 | −0,12 | −0,24 | −0,18 | +0,13 | −0,13 | +0,64 | +0,54 | −0,71 | +0,55 |
| 46 · Maratón en fresco, sin beber | +0,21 | 0,31 | −0,18 | −0,03 | −0,12 | −0,09 | +0,19 | −0,19 | +0,67 | +0,61 | −0,71 | +0,56 |
| 47 · Ultra en fresco, bebiendo de más | +0,34 | 0,70 | +0,23 | −0,06 | +0,04 | +0,03 | **−0,33** | **+0,44** | +0,51 | −0,30 | −0,62 | +0,48 |

En el caso 39 (el mismo hábito de bebida sin prueba ni calor) no hay sudor: sudor 0.

Lo que el dibujo tiene que dejar ver de un vistazo:
- **El balance:** el dibujo tiene que dejar comparar de un vistazo lo que entra (bebida) con lo que sale (sudor y orina): la natremia depende de ese balance, no del sudor solo.
- **38 frente a 40:** en el 38 entra más agua (bebida) de la que sale (sudor y orina): la natremia baja y la célula del cerebro se hincha. En el 40 sale mucho sudor y apenas se bebe: la natremia sube y la célula se encoge.
- **41:** el mismo sudor que el 40 con la bebida repuesta casi del todo: mucho sudor y natremia «=».
- **46:** el mismo sudor que el 38 sin beber: la natremia sube algo.
- **47:** más sudor que la maratón y aun así la natremia baja más: manda lo que se bebe.
- Con mucho sudor (caso 40) el sodio corporal apenas baja (−0,12): se va sobre todo agua.

### Dispositivos

- **Móvil 412 × 915** (Pixel 8 de Edu, vertical): la vista ocupa todo el ancho de la tarjeta; rótulos grandes.
- **Escritorio** (pantalla externa, 1366 × 768 y 1920 × 1080): tablero de tres columnas; la vista en la columna central. También con la letra del navegador grande: el texto de dentro del SVG no crece con ella.
- Los dos temas (Retro y Clásico) y `prefers-reduced-motion` (las gotas se paran con el botón de pausa).

### Entregables

1. **`NatremiaVista.dc.html` actualizado** (o un archivo nuevo, `NatremiaSudor.dc.html`): la vista con el sudor en los casos 38, 40, 41, 46 y 47, y el caso 6 (pérdidas digestivas) con la prueba puesta a la vez, para ver los dos tubos juntos. En Retro y en Clásico.
2. **`NatremiaMovil.dc.html` actualizado:** el móvil con el caso 38 y con el 40.
3. **Filas nuevas de la tabla «valor del modelo → propiedad visual»:** qué mueve el sudor (por ejemplo, «periodo de las gotas = 1,8 / (0,4 + sudor)», como las pérdidas digestivas), dónde va, cuándo se ve y qué rótulo lleva en escritorio y en el móvil. Si se mueve algún elemento existente, sus coordenadas nuevas.

### Lo que no hace falta

- No rediseñes la vista ni los componentes que ya existen; solo coloca el sudor y, si hace falta, desplaza lo mínimo.
- No escribas textos docentes definitivos ni cifras en mmol/L.
- Nada de imágenes de mapa de bits: todo SVG programable.

### Preguntas que quiero que respondas con el diseño

1. ¿Por dónde sale el sudor: arriba (como si saliera por la piel hacia fuera), por un lado o abajo junto a las pérdidas digestivas?
2. ¿Cómo se distingue a simple vista «agua con poco sodio» (sudor) de «agua con su sodio» (pérdidas digestivas)?
3. ¿Hace falta un indicador de «el día de la prueba» dentro de la vista o basta con la nota bajo la escala de tiempo?
