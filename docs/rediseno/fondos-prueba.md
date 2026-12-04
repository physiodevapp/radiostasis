# Fondos de prueba del rediseño (paso 0)

Fondos anatómicos **de prueba** sacados de Z-Anatomy para adjuntarlos al modo diseño de claude.ai
(`docs/rediseno/encargo-diseno.md`). Sirven para elegir estilo y encuadre. No son la exportación
definitiva y la app no los carga.

- Imágenes y licencia: `docs/rediseno/fondos-prueba/` (`*.webp` y `LICENCIA.txt`).
- Script: `tools/fondos/exportar.py`, con la lista cerrada de piezas de cada fondo.
- Hecho el 4 dic 2026, rama `rediseno`.

## Cómo se repite

```
GIT_LFS_SKIP_SMUDGE=1 git clone --depth 1 https://github.com/Z-Anatomy/Models-of-human-anatomy
unzip Models-of-human-anatomy/Z-Anatomy.zip -d za      # da za/Z-Anatomy/Startup.blend (307 MB)
python -m venv venv && venv/bin/pip install bpy==5.2.5 pillow
venv/bin/python -I tools/fondos/exportar.py za/Z-Anatomy/Startup.blend docs/rediseno/fondos-prueba [fondo ...]
```

- Blender como módulo de Python, sin pantalla. Render con Cycles en CPU, 32 muestras con
  eliminación de ruido. Los 9 archivos tardan unos 3 minutos con 4 núcleos.
- `BORRADOR=1` renderiza a media resolución y con 16 muestras, para encuadrar.
- Sin nombres de fondo, los hace todos: `corazon`, `corazon-lamina`, `vasos`, `combustible` y `agua-sodio`.
- El zip y el `.blend` no se suben al repo. En esta sesión se borraron al acabar.

## Estilo común

- **Retro, «sepia»:** monocromo cálido sobre el fondo `#1C1916`. Colores apagados: tierra para el
  miocardio y las arterias, malva grisáceo para las venas, hueso y crema para las válvulas y el
  cerebro.
- **Dos tratamientos en la misma imagen:**
  - lo que enseña el fondo va **macizo**, con luz;
  - el contexto va **translúcido**, con el borde marcado por efecto Fresnel. Es lo que se llama
    «fantasma» en el script: piel, pulmones, esqueleto, vísceras huecas y epiplón.
- **Cámara ortográfica de frente**, salvo el corazón. Luz principal arriba a la izquierda, relleno
  y contraluz.
- **Colores reservados:** el script cuenta en cada imagen los píxeles a menos de 60 (distancia RGB)
  del ámbar `#F2B544` y del azul `#6FA8DC` del modelo. En las 9 imágenes finales salen **0 y 0**.
  En una prueba intermedia, las suprarrenales color naranja daban 5–8 píxeles cerca del ámbar, así
  que se apagó su color.
- **Tamaños:** móvil 824 × 1188 px (412 de ancho lógico a 2×, proporción del viewBox `452 × 652`);
  escritorio 1600 × 760 px (`800 × 380` a 2×). WebP con calidad 90.

## Los fondos

| Archivo | Píxeles | Peso |
| --- | --- | --- |
| `corazon-movil.webp` | 824 × 1188 | 37 kB |
| `corazon-escritorio.webp` | 1600 × 760 | 39 kB |
| `corazon-lamina-movil.webp` | 824 × 1188 | 101 kB |
| `vasos-movil.webp` | 824 × 1188 | 53 kB |
| `vasos-escritorio.webp` | 1600 × 760 | 42 kB |
| `combustible-movil.webp` | 824 × 1188 | 82 kB |
| `combustible-escritorio.webp` | 1600 × 760 | 59 kB |
| `agua-sodio-movil.webp` | 824 × 1188 | 29 kB |
| `agua-sodio-escritorio.webp` | 1600 × 760 | 24 kB |
| **Total de la carpeta** (con `LICENCIA.txt`) | | **unos 470 kB** |

Todas quedan por debajo de 150 kB y la carpeta, muy por debajo de 3 MB.

### 1. Corazón (`corazon-movil`, `corazon-escritorio`): prueba de concepto

- **Piezas (25):**
  - las cuatro cámaras, con las valvas y los músculos papilares;
  - aorta ascendente, cayado y aorta torácica, tronco braquiocefálico, carótida común y subclavia
    izquierdas;
  - tronco pulmonar y arterias pulmonares, las cuatro venas pulmonares, cava superior, cava
    inferior torácica y troncos braquiocefálicos venosos;
  - los cinco lóbulos pulmonares, la tráquea y los bronquios principales, translúcidos.
- **Corte de cuatro cámaras:**
  - el plano es el que pasa más cerca de los centros de las cuatro cámaras, por mínimos cuadrados;
  - en este modelo pasa por (0,019; −0,024; 1,29) m, con normal (0,26; −0,41; 0,88);
  - se quita todo lo macizo que queda delante del plano; los pulmones y la vía aérea no se cortan,
    porque son translúcidos.
- **Cámara:**
  - mira perpendicular al plano de corte. La vista es oblicua desde arriba y delante, como un corte
    de ecocardiografía apical, pero con la punta abajo;
  - «arriba» en la imagen es el eje largo, de la punta del ventrículo izquierdo al centro de las
    aurículas;
  - el script comprueba que el ventrículo izquierdo cae a la derecha de la imagen, como en una vista
    anterior. Sale bien.
- **Pared cortada:**
  - las cámaras de Z-Anatomy son superficies sin tapa, así que el corte no tendría «carne»;
  - la cara de dentro de cada superficie se pinta plana y sin luz, en un tono de sección (`#A8664F`);
  - así la pared y el tabique se leen como una banda maciza, sin geometría añadida.
- **Encuadre:** el móvil abarca unos 30 cm de alto y el escritorio, unos 36 cm de ancho.

### 2. Corazón, segundo estilo (`corazon-lamina-movil`)

- El mismo corte y el mismo encuadre, como «lámina de atlas»: tonos de grabado sobre papel claro
  `#ECE4D6`, con los pulmones en gris pardo translúcido.
- Solo hay versión de móvil, para comparar estilos.
- **Ojo:** Clásico usa el mismo fondo oscuro que Retro (`docs/diseno.md`), así que esta lámina no es
  el fondo de Clásico. Es solo la alternativa de estilo que pedía el encargo.
- Es la imagen que más pesa (101 kB): el papel claro con translúcidos tiene más grano.

### 3. Hipertensión, «los vasos» (`vasos-movil`, `vasos-escritorio`)

- **Piezas (311):**
  - la piel, translúcida: las 240 regiones del cuerpo de Z-Anatomy, sin pelo ni uñas;
  - el corazón entero, sin cortar;
  - el árbol arterial: aorta en sus cuatro tramos, troncos supraaórticos, tronco celíaco, renales,
    y en los miembros las axilares, humerales, radiales, cubitales, ilíacas, femorales, poplíteas y
    tibiales;
  - el árbol venoso: cavas, braquiocefálicas, subclavias, yugulares internas, renales, y en los
    miembros las axilares, humerales, basílicas, cefálicas, ilíacas, femorales, poplíteas y safenas.
- **Riñón:** no está. Su lugar lo marcan las arterias y venas renales, que acaban en el hilio, a
  los dos lados de la aorta.
- **Cámara:** de frente.
  - Móvil: de 0,70 a 1,80 m de altura, de la mitad del muslo a la cabeza.
  - Escritorio: de 0,86 a 1,52 m, del pubis al cuello, con los brazos.

### 4. Glucemia, «el combustible» (`combustible-movil`, `combustible-escritorio`)

- **Macizo:**
  - el hígado;
  - el páncreas y las dos suprarrenales, en tono de glándula;
  - psoas mayor, ilíaco y cuadrado lumbar (el músculo);
  - aorta abdominal, cava inferior y arterias y venas renales (el lugar del riñón).
- **Translúcido:**
  - la piel;
  - el esqueleto del tronco: costillas, esternón, vértebras T1–L5, sacro y coxales;
  - estómago, duodeno, yeyuno, colon, vesícula y bazo;
  - el epiplón mayor, como grasa.
- **Riñón:** ni de Z-Anatomy ni de BodyParts3D (ver «Qué salió mal»). Queda el hueco entre el
  hilio de los vasos renales, la suprarrenal y el psoas.
- **Cámara:** de frente.
  - Móvil: de 0,80 a 1,36 m de altura.
  - Escritorio: de 0,90 a 1,28 m.

### 5. Natremia, «agua y sodio» (`agua-sodio-movil`, `agua-sodio-escritorio`)

- **Piezas (374):**
  - la piel, translúcida y discreta;
  - la corteza cerebral, maciza: las 126 circunvoluciones y surcos de «Neo-cortex»;
  - el lugar de los riñones: las dos suprarrenales, la aorta abdominal, la cava inferior y los vasos
    renales.
- **Cámara:** de frente.
  - Móvil: el cuerpo entero, de 0 a 1,80 m.
  - Escritorio: de 0,80 a 1,80 m.
- Los compartimentos, el sodio, la célula del cerebro y el sudor seguirían siendo capas SVG
  esquemáticas encima.

## Qué salió mal o no se pudo hacer

1. **El riñón de BodyParts3D no se pudo descargar.** La red de este entorno en la nube rechaza
   `dbarchive.biosciencedbc.jp` (el proxy responde 403 a la conexión), y tampoco se pudo leer su
   página de licencia. Queda el hueco en los tres fondos que lo necesitan.
   - Para traerlo hay que añadir ese dominio a los dominios permitidos del entorno, o bajarlo por
     otra vía.
   - Antes de usarlo hay que confirmar la licencia en su página. Z-Anatomy y PhysiQ la dan como
     CC BY-SA 2.1 Japón, sin cláusula no comercial.
   - Si no, se dibuja esquemático (salida (b) del encargo).
2. **El corte del corazón es oblicuo.** El plano de cuatro cámaras de este modelo mira sobre todo
   hacia arriba (componente vertical 0,88). Para ver el corte de frente, la cámara mira desde arriba
   y delante:
   - el tórax de alrededor no se lee como un tórax de frente;
   - las costillas, translúcidas, hacían un remolino que distraía y se quitaron;
   - el diafragma tapaba y también se quitó;
   - quedan los pulmones translúcidos como contexto.
   Si el modo diseño prefiere el tórax de frente, hay dos salidas:
   - un corte coronal (frontal), que enseña bien el ventrículo y la aurícula derechos y el
     ventrículo izquierdo, pero la aurícula izquierda casi no;
   - la vista anterior con las cámaras por transparencia, que proponía el encargo como plan B.
   Las dos son un cambio de una línea en el script.
3. **Las cámaras no tienen grosor real de pared.** La «banda» del corte es un recurso de
   sombreado: la cara de dentro de la superficie, pintada plana. Sirve para el fondo, pero el
   grosor que se ve no es medida de nada. El grosor de la pared tiene que seguir dibujándose en la
   capa SVG, como pide el encargo (rigidez − 0,3 × remodelado).
4. **Piezas derechas al revés.** En Z-Anatomy muchas piezas derechas son el espejo de las
   izquierdas, con escala negativa, y salían con las normales invertidas: medio cerebro y el
   pulmón derecho negros. El script les da la vuelta.
5. **Costuras en la piel.** La piel son 240 regiones sueltas, y sus bordes se ven como líneas
   finas, como un mapa de regiones de superficie. Sin pelo ni uñas, pero con pezones, ombligo y
   genitales esbozados.
6. **Glucemia.** El hígado macizo tapa la suprarrenal derecha y parte del páncreas, y el psoas
   pesa mucho en la imagen. Para la definitiva:
   - el hígado algo translúcido, o la vista un poco desde abajo;
   - el músculo más apagado.
7. **Natremia, escritorio.** Un cuerpo vertical en un marco apaisado deja mucho vacío a los lados.
   El modo diseño puede preferir solo cabeza y tronco, o el cuerpo desplazado a un lado.

## Licencia (confirmada)

- Se releyó el `License.txt` de Z-Anatomy (commit `eb671c8`): todo es **CC BY-SA 4.0**, con
  atribución a Z-Anatomy y a **BodyParts3D (CC BY-SA 2.1 Japón)**.
- En su apartado «ATTRIBUTIONS» hay dos modelos de terceros con licencia **no comercial**:
  - «Anatomy of the Inner Ear» (University of Dundee, CC BY-NC-SA 4.0);
  - «Kidney» de Lissie Cowley (CC BY-NC 4.0).
- **Ninguno entra.** El script toma solo nombres exactos de una lista cerrada y, antes de
  renderizar, se para si alguna pieza encaja con el riñón, la pelvis renal, los vasos
  intrarrenales, el uréter o cualquier parte del oído interno, por nombre o por colección.
- Los vasos renales principales sí entran. Están en las colecciones del árbol aórtico y de las
  venas sistémicas, no en la del riñón, y no son vasos intrarrenales. Es una lectura razonable,
  pero Z-Anatomy no dice pieza a pieza de qué modelo sale cada una.
- **Pendiente de decidir:**
  - la corteza cerebral (fondo `agua-sodio`) viene, según el mismo archivo, de «Brainder», y la
    sustancia blanca, de la Universidad de Washington;
  - Z-Anatomy las distribuye dentro de su CC BY-SA 4.0 y no les pone ninguna restricción, pero no
    dice qué licencia tenían de origen;
  - para la exportación definitiva conviene comprobarlo, o usar un cerebro esquemático.
- Los fondos se publican como **CC BY-SA 4.0**. `fondos-prueba/LICENCIA.txt` recoge la atribución
  y qué se cambió. El «compartir igual» afecta solo a las imágenes, no al código.

## Recomendaciones para la exportación definitiva

1. **Elegir el estilo con el modo diseño:**
   - sepia sobre oscuro: casa con Retro y deja sitio al ámbar y al azul;
   - o lámina clara.
   Después, fijar una sola paleta y una sola luz para los cuatro fondos.
2. **Ajustar los encuadres al viewBox que salga del diseño**, no al de hoy. El script recibe por
   formato la franja de alturas del cuerpo (`{'z': (desde, hasta)}`) o la escala en metros. Mejor
   guardar junto a cada fondo, en un JSON, la transformación «metros del modelo → coordenadas del
   viewBox». Así las capas SVG se colocan con números y no a ojo, sin calcar nada del render.
3. **Corazón:** decidir entre el corte oblicuo (el que más se parece a un cuatro cámaras) y uno
   coronal con el tórax de frente. En los dos casos, el ventrículo que cambia de tamaño se dibuja
   en SVG:
   - el fondo debería enseñar las cámaras con el tamaño «normal» (lo que hay ahora);
   - o aclararse bajo la capa, para que no haya dos ventrículos de distinto tamaño.
4. **Riñón:** abrir el dominio de BodyParts3D en el entorno y probar la descarga (salida (a)) antes
   de decidir dibujarlo. El script ya deja su hueco.
5. **Pesos:** con calidad 90 sobran márgenes. La definitiva puede ir a 2× y 3× para pantallas
   densas, o con calidad 80, sin pasar de 150 kB.
6. **Test sobre los nombres:** como en PhysiQ, convendría un test que lea la lista de piezas del
   script y falle si entra alguna prohibida. Ahora la comprobación está dentro del script: si
   encuentra una, para con un error.
7. **Revisión anatómica** de los encuadres finales, como hizo PhysiQ con la rodilla, antes de
   publicarlos.
