# Fondos de prueba del rediseño (paso 0)

Fondos anatómicos **de prueba** sacados de Z-Anatomy para adjuntarlos al modo diseño de claude.ai
(`docs/rediseno/encargo-diseno.md`). La app no los carga.

- Imágenes, lugares y licencia: `docs/rediseno/fondos-prueba/` (`*.webp`, un `*.json` por imagen
  y `LICENCIA.txt`).
- Script: `tools/fondos/exportar.py`, con la lista cerrada de piezas de cada fondo.
- Primera versión el 4 dic 2026 (rama `rediseno`). **Rehecha el mismo día con las decisiones de
  Edu**: solo sepia, corazón en corte coronal, riñón y cerebro fuera del fondo (van en SVG) y
  silueta recortada a la cadera.

**Fondo definitivo del corazón (4 dic 2026):** el fondo `corazon-app` del mismo script da
`public/fondos/corazon.webp` (lo carga la app), con el ventrículo izquierdo, la aurícula izquierda,
los velos aórticos, la valva posterior de la mitral y el papilar izquierdo «fantasma». Ver
`docs/rediseno/vista-rediseno.md`, «Qué cambió al programarlo». Se repite igual que los de prueba,
con `corazon-app` como nombre de fondo y la carpeta `public/fondos` de salida.

## Cómo se repite

```
GIT_LFS_SKIP_SMUDGE=1 git clone --depth 1 https://github.com/Z-Anatomy/Models-of-human-anatomy
unzip Models-of-human-anatomy/Z-Anatomy.zip -d za      # da za/Z-Anatomy/Startup.blend (307 MB)
python -m venv venv && venv/bin/pip install bpy==5.2.5 pillow numpy
venv/bin/python -I tools/fondos/exportar.py za/Z-Anatomy/Startup.blend docs/rediseno/fondos-prueba [fondo ...]
```

- Blender como módulo de Python, sin pantalla. Render con Cycles en CPU, 32 muestras con
  eliminación de ruido. Los 8 archivos tardan unos 2 minutos con 4 núcleos.
- `BORRADOR=1` renderiza a media resolución y con 16 muestras, para encuadrar.
- Sin nombres de fondo, los hace todos: `corazon`, `vasos`, `combustible` y `agua-sodio`.
- `CORTE_Y` (metros) y `CORTE_T` (grados) prueban otro plano del corazón.
- El zip y el `.blend` no se suben al repo. En esta sesión se borraron al acabar.

## Estilo (decidido: sepia sobre oscuro)

- **Un solo estilo:** monocromo cálido sobre `#1C1916`. La variante «lámina» clara se quitó del
  script y su imagen se borró.
- Colores apagados: tierra para el miocardio y las arterias, malva grisáceo para las venas, hueso
  y crema para las válvulas.
- **Dos tratamientos en la misma imagen:** lo que enseña el fondo va **macizo**, con luz; el
  contexto va **translúcido**, con el borde marcado por efecto Fresnel («fantasma» en el script):
  piel, pulmones, esqueleto, vísceras huecas y epiplón.
- **Cámara ortográfica de frente en los cuatro fondos**, con el lado izquierdo del cuerpo a la
  derecha de la imagen. Luz principal arriba a la izquierda, relleno y contraluz.
- **Colores reservados:** el script cuenta, a tamaño completo, los píxeles a menos de 60
  (distancia RGB) del ámbar `#F2B544` y del azul `#6FA8DC`. En las 8 imágenes salen **0 y 0**.
- **Tamaños:** móvil 824 × 1188 px; escritorio 1600 × 760 px. WebP con calidad 90.

## Los fondos

| Archivo | Píxeles | Peso | Lugares en el JSON |
| --- | --- | --- | --- |
| `corazon-movil.webp` | 824 × 1188 | 32 kB | cámaras, válvula aórtica, aorta, pulmones |
| `corazon-escritorio.webp` | 1600 × 760 | 34 kB | ídem |
| `vasos-movil.webp` | 824 × 1188 | 48 kB | riñones |
| `vasos-escritorio.webp` | 1600 × 760 | 36 kB | riñones |
| `combustible-movil.webp` | 824 × 1188 | 74 kB | riñones |
| `combustible-escritorio.webp` | 1600 × 760 | 56 kB | riñones |
| `agua-sodio-movil.webp` | 824 × 1188 | 36 kB | riñones y cerebro |
| `agua-sodio-escritorio.webp` | 1600 × 760 | 20 kB | riñones y cerebro |
| **Total de la carpeta** (con los JSON y `LICENCIA.txt`) | | **unos 385 kB** | |

Todas quedan por debajo de 150 kB.

### Los JSON: coordenadas para las capas SVG

Junto a cada imagen hay un JSON con:

- `viewBox`: el de la imagen, en píxeles (`0 0 824 1188` o `0 0 1600 760`). Todas las
  coordenadas están en él;
- `metros_a_px`: la transformación «metros del modelo → píxeles» (escala y centro), para colocar
  cualquier otra cosa con números y no a ojo;
- `lugares`: dónde van las capas que no están en el fondo;
- `difuminado_px`: entre qué filas se desvanece la silueta.

Los lugares del riñón y del cerebro son **aproximados**: sirven para colocar un dibujo
esquemático, no son medidas.

| Fondo | Riñón izquierdo (cx, cy, rx, ry) | Riñón derecho | Cerebro (cx, cy, rx, ry) |
| --- | --- | --- | --- |
| `vasos-movil` | 493, 897, 36, 71 | 332, 907, 36, 71 | — |
| `vasos-escritorio` | 872, 500, 32, 63 | 729, 509, 32, 63 | — |
| `combustible-movil` | 561, 652, 65, 131 | 265, 670, 65, 131 | — |
| `combustible-escritorio` | 925, 389, 55, 110 | 676, 404, 55, 110 | — |
| `agua-sodio-movil` | 493, 897, 36, 71 | 332, 907, 36, 71 | 412, 194, 86, 61 |
| `agua-sodio-escritorio` | 852, 574, 23, 45 | 749, 580, 23, 45 | 800, 124, 55, 39 |

- **Riñón:** elipse girada 15° con el polo superior hacia dentro (`giro` en grados, como el
  `rotate` de SVG: −15 el izquierdo, +15 el derecho). Se deduce de piezas que sí están: el hilio
  es el extremo de fuera de la arteria renal (también en el JSON), el centro está 3 cm más afuera
  y 1 cm más abajo, y mide 11 × 5,5 cm. Queda bajo la suprarrenal, como debe.
- **Cerebro:** elipse dentro de la bóveda del cráneo (frontal, parietales y occipital, que se
  miden pero no se renderizan), 8 mm hacia dentro, hasta 1 cm por encima de la raíz de la nariz.
- **Corazón:** cajas (`x`, `y`, `ancho`, `alto`) de cada pieza ya cortada. La de la aurícula
  izquierda es ancha porque incluye la orejuela y el arranque de las venas pulmonares: la
  cavidad que se ve abierta está arriba a la derecha del ventrículo izquierdo.

### 1. Corazón (`corazon-movil`, `corazon-escritorio`): prueba de concepto

- **Piezas (29):**
  - las cuatro cámaras, con las valvas y los músculos papilares;
  - aorta ascendente, cayado, tronco braquiocefálico, carótida común y subclavia izquierdas;
  - las cuatro venas pulmonares, cava superior, cava inferior torácica y troncos
    braquiocefálicos venosos;
  - los cinco lóbulos pulmonares, translúcidos.
- **Quitado respecto a la primera versión:** la tráquea y los bronquios (los anillos), la aorta
  torácica descendente (el trozo de vaso suelto a la derecha) y el tronco y las arterias
  pulmonares (van por delante y el corte los dejaba en trozos sueltos).
- **Corte elegido: coronal, inclinado 20° hacia atrás por arriba.** El plano pasa 3,5 cm por
  delante del centro de las cámaras (y = −0,035 m) y se quita lo que queda delante. La cámara
  mira de frente, como en clase. La aorta ascendente tiene su propio plano, coronal y por su
  eje, para que se vea abierta desde la válvula hasta el cayado; el cayado y los troncos
  supraaórticos no se cortan.
- **Por qué este y no los otros** (se probaron coronales puros a −4, −3, −2 y −1 cm y coronales
  inclinados 20°, 35° y 45°):
  - el **coronal puro** abre bien los ventrículos y la válvula aórtica, pero la aurícula
    izquierda, que está detrás y encima, queda tapada (a −4 y −3 cm) o, si el plano va más
    atrás, se pierden el ventrículo derecho y la válvula (a −1 cm);
  - **inclinado 35° y 45°** abre las cuatro cámaras como un cuatro cámaras de libro, pero el
    plano pasa por encima de la válvula aórtica y la aorta sale en trozos;
  - **inclinado 20°** es el único que abre a la vez las cuatro cámaras, la válvula aórtica (las
    tres valvas) y la aorta en continuidad con el cayado. Se lee como un corte frontal de libro y
    deja sitio a la aurícula izquierda y a los pulmones a los lados, donde se dibuja la presión
    de llenado;
  - el plano de cuatro cámaras de la primera versión, visto de frente, queda muy escorzado (su
    normal es casi vertical), y las cámaras por transparencia no se leen en el móvil.
- **Pared cortada:** las cámaras de Z-Anatomy son superficies sin tapa. La cara de dentro se pinta
  plana y sin luz, en un tono de sección (`#A8664F`), y se lee como una banda maciza. **Ese grosor
  no es real** (ver «Qué salió mal»).
- **Encuadre:** el móvil abarca 36 cm de alto y el escritorio, 42 cm de ancho, centrados 2 cm por
  encima del centro de las cámaras.

### 2. Hipertensión, «los vasos» (`vasos-movil`, `vasos-escritorio`)

- **Piezas (297):** la piel translúcida (236 regiones, sin pelo, uñas, región urogenital ni
  región anal), el corazón entero y el árbol arterial y venoso de cabeza, tronco, brazos e
  ingles: aorta en sus cuatro tramos, troncos supraaórticos, tronco celíaco, renales, axilares,
  humerales, radiales, cubitales, ilíacas y el arranque de las femorales; cavas,
  braquiocefálicas, subclavias, yugulares internas, renales, venas del brazo, ilíacas, femorales y
  safena mayor.
- **Silueta:** de la cadera a la cabeza (de 0,88 a 1,80 m en el móvil; de 0,88 a 1,54 en el
  escritorio). Se difumina hasta desaparecer entre 0,99 y 0,90 m. Las piernas no hacían falta:
  esta vista no tiene tobillos (los edemas están en la vista «corazón»).
- **Riñón:** no está; su lugar, en el JSON.

### 3. Glucemia, «el combustible» (`combustible-movil`, `combustible-escritorio`)

- **Macizo:** el hígado; el páncreas y las dos suprarrenales, en tono de glándula; psoas mayor,
  ilíaco y cuadrado lumbar, algo más apagados que antes; aorta abdominal, cava inferior y vasos
  renales.
- **Translúcido:** la piel (sin la región urogenital ni la anal), el esqueleto del tronco,
  estómago, duodeno, yeyuno, colon, vesícula, bazo y el epiplón mayor.
- **Encuadre:** de 0,88 a 1,38 m en el móvil y de 0,92 a 1,30 en el escritorio, con el mismo
  difuminado en la cadera.
- **Riñón:** no está; su lugar, en el JSON. El derecho queda en parte bajo el hígado, como en el
  cuerpo: la capa SVG va encima.

### 4. Natremia, «agua y sodio» (`agua-sodio-movil`, `agua-sodio-escritorio`)

- **Piezas (244):** la piel translúcida (sin la región urogenital ni la anal), las suprarrenales,
  la aorta abdominal, la cava inferior y los vasos renales.
- **Sin cerebro:** la corteza de «Brainder» se quitó (ver «Licencia»). Su lugar, en el JSON.
- **Silueta:** de la cadera a la cabeza (de 0,88 a 1,80 m), difuminada en la cadera.
- Los compartimentos, el sodio, la célula del cerebro y el sudor siguen siendo capas SVG
  esquemáticas encima.

## Qué salió mal o queda por hacer

1. **Las cámaras no tienen grosor real de pared.** La «banda» del corte es un recurso de
   sombreado: la cara de dentro de la superficie, pintada plana. El grosor que se ve no es medida
   de nada. El grosor de la pared se dibuja en la capa SVG (rigidez − 0,3 × remodelado).
2. **Restos pequeños en el corazón:** la vena pulmonar superior derecha asoma como un tubo corto a
   la izquierda de la aurícula derecha, y la cava superior se ve a través de la aurícula derecha.
   No estorban; si molestan en el diseño, se quitan de la lista.
3. **Piezas derechas al revés.** En Z-Anatomy muchas piezas derechas son el espejo de las
   izquierdas (escala negativa) y salían con las normales invertidas. El script les da la vuelta.
4. **Costuras en la piel.** La piel son regiones sueltas y sus bordes se ven como líneas finas.
5. **Escritorio de la natremia y de los vasos.** Un cuerpo vertical en un marco apaisado deja
   mucho vacío a los lados. El modo diseño puede preferir el cuerpo desplazado a un lado (el
   script admite `x` en el encuadre).
6. **El lugar del riñón y del cerebro es aproximado.** Para la exportación definitiva conviene
   una revisión anatómica de esas elipses.

## Licencia

- `License.txt` de Z-Anatomy (releído el 4 dic 2026): todo es **CC BY-SA 4.0**, con atribución a
  Z-Anatomy y a **BodyParts3D (CC BY-SA 2.1 Japón)**. En «ATTRIBUTIONS» nombra cinco modelos de
  terceros «usados como referencia o incluidos y adaptados»:

  | Modelo | Licencia de origen | Qué piezas | En los fondos |
  | --- | --- | --- | --- |
  | «Brainder» (University of Washington) | no la dice | corteza cerebral | **no** (estaba en `agua-sodio`; quitada) |
  | «White matter» (University of Washington) | no la dice | sustancia blanca | no |
  | «Cranial Nerves and Foramina» (Dundee) | CC BY 4.0 | nervios craneales | no |
  | «Anatomy of the Inner Ear» (Dundee) | CC BY-NC-SA 4.0 | oído interno | no |
  | «Kidney» (Lissie Cowley) | CC BY-NC 4.0 | riñón | no |

- **Qué pieza sale de dónde:** Z-Anatomy no lo dice pieza a pieza. Lo que usan los fondos (corazón,
  vasos, pulmones, hígado, páncreas, suprarrenales, tubo digestivo, bazo, músculos, huesos y las
  regiones de la piel) no es de ninguna de esas cinco zonas, así que sale de Z-Anatomy a partir de
  BodyParts3D. `LICENCIA.txt` lo lista por fondo, con las colecciones de Z-Anatomy.
- **El script se para** si alguna pieza es del riñón, del oído interno, del encéfalo o de los
  nervios craneales, por nombre o por colección («7: Nervous system & Sense organs», «Kidney»…).
  Las regiones de la piel con nombres parecidos («Nasolabial sulcus») se miran solo por colección.
- Los vasos renales principales sí entran: están en las colecciones del sistema cardiovascular,
  no en la del riñón, y no son vasos intrarrenales.
- Los fondos se publican como **CC BY-SA 4.0**. El «compartir igual» afecta solo a las imágenes.

## Para la exportación definitiva

1. Ajustar los encuadres al viewBox que salga del modo diseño (el script recibe la franja de
   alturas o la escala). Los JSON dan la transformación para colocar las capas con números.
2. Si el ventrículo que cambia de tamaño se dibuja en SVG, el fondo debería aclararse bajo la
   capa, para que no haya dos ventrículos de distinto tamaño.
3. Pesos: con calidad 90 sobran márgenes; la definitiva puede ir a 3× o con calidad 80.
4. Test sobre los nombres de las piezas, como en PhysiQ (ahora la comprobación está en el
   script).
5. Revisión anatómica de los encuadres y de los lugares del riñón y del cerebro.
