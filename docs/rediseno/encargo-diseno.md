# Encargo de diseño: rediseño gráfico común (punto 9 del plan)

4 dic 2026 · Para un artefacto de diseño de Claude con el sistema de diseño «Radiostasis». El texto que hay que pasar a la sesión de diseño empieza en «Encargo». Los dos primeros apartados son para Edu y para la sesión que lo lleve.

## Notas para Edu (y para la sesión de diseño)

- **Dónde:** un artefacto de diseño de Claude, en una sesión nueva, con el sistema de diseño «Radiostasis» (https://claude.ai/code/artifact/66ea3313-e7c3-4521-a056-c74ba275394a).
- **Qué adjuntar:**
  - capturas del móvil de las cuatro vistas actuales: hipertensión, natremia en «Horas» con sudor, insuficiencia cardíaca caso 3 y glucemia caso 9. Están en `docs/*/capturas-*`;
  - los fondos de prueba del paso 0 (`docs/rediseno/fondos-prueba/*.webp`) y sus JSON con los lugares del riñón, del cerebro y de las cámaras.

  El encargo se sostiene solo.
- **Paso 0, antes del modo diseño (recomendado):** una sesión corta de Claude Code (Opus 5.5) exporta de Z-Anatomy cinco o seis fondos de prueba. Lo hace con Blender como módulo de Python en la nube, igual que `tools/modelo-3d/exportar.py` de physiq-assessment. Así el modo diseño trabaja con imágenes reales y no con marcadores. Si prefieres no hacerlo, el modo diseño dibuja marcadores y el paso 0 va antes de la prueba de concepto.
- **Qué tiene que devolver:** las pantallas de «Entregables» y, para cada vista, la tabla «valor del modelo → propiedad visual» con las coordenadas sobre el fondo.
- **Después:** se guarda en `docs/rediseno/vista-rediseno.md`, con el enlace al lienzo, las decisiones y las tablas. La prueba de concepto (la vista «corazón») la programa una sesión con Opus 5.5. Fable 5.2 revisa después que el dibujo dice lo mismo que antes.
- **Lo que no cambia:** el modelo, los casos, las instantáneas y los textos docentes. El rediseño es solo de la vista.
- **Decisiones de Edu (4 dic 2026), ya aplicadas en los fondos de prueba** (`docs/rediseno/fondos-prueba.md`):
  - **estilo:** solo sepia, monocromo cálido sobre oscuro (`#1C1916`). La «lámina» clara se descarta;
  - **corazón:** corte coronal, de frente, como se enseña en clase. Se eligió el coronal inclinado 20° hacia atrás por arriba, el único que abre a la vez las cuatro cámaras, la válvula aórtica y la aorta hasta el cayado, con los pulmones translúcidos a los lados;
  - **riñón y cerebro:** esquemáticos, dibujados en SVG. Ni Z-Anatomy ni BodyParts3D. El fondo deja su lugar y el JSON de cada imagen da sus coordenadas. La corteza de «Brainder» se quitó porque Z-Anatomy no dice su licencia de origen;
  - **silueta:** recortada y difuminada a la altura de la cadera en «los vasos», «el combustible» y «agua y sodio», sin la región genital, para que se pueda proyectar en un aula.

## La licencia (comprobada en physiq-assessment)

PhysiQ ya usa Z-Anatomy en `modelos/rodilla.glb`, con `modelos/LICENCIA.txt` y la sección «Licencias» de `docs/entrena-3d.md`. De ahí:

- **Z-Anatomy es CC BY-SA 4.0** y deriva de **BodyParts3D**, CC BY-SA 2.1 Japón. Atribución a:
  - «Z-Anatomy — The libre 3D atlas of anatomy»: Gauthier Kervyn, Marcin Zielinski y colaboradores, https://github.com/Z-Anatomy/Models-of-human-anatomy;
  - «BodyParts3D — The Database Center for Life Science».
- **Excepción importante para Radiostasis:** dos piezas de Z-Anatomy tienen **licencia no comercial: el oído interno y el riñón**. Radiostasis necesita el riñón en tres temas, así que el de Z-Anatomy no se usa. Hay dos salidas:
  - **(a)** tomar el riñón directamente de BodyParts3D (CC BY-SA 2.1 Japón, sin cláusula no comercial). Hay que comprobarlo con su licencia al exportar;
  - **(b)** dibujarlo nosotros, esquemático, como hizo PhysiQ con la plica y la piel.

  **Decidido (4 dic 2026): (b).** El riñón se dibuja esquemático en SVG, y el cerebro también. Un test sobre los nombres de las piezas exportadas vigila que no entra ninguna pieza no comercial, como en PhysiQ.
- **«Compartir igual» solo afecta a los archivos derivados**, es decir, a los fondos exportados. No afecta al código de Radiostasis. Es la misma lectura que hace PhysiQ: los fondos se publican como CC BY-SA 4.0, en una carpeta con su `LICENCIA.txt`, que dice qué se tomó y qué se cambió.
- **Regla de diseño que sale de la licencia:** el fondo va como **imagen aparte**, por ejemplo `<image href="fondos/corazon.webp">` dentro del SVG. Las capas dinámicas se dibujan encima, con su propia geometría. **No se calcan contornos del render dentro del código SVG.** Si se calcaran, el SVG sería obra derivada y entraría en el «compartir igual».
- **Crédito visible:** una línea bajo el dibujo o en Ajustes («Anatomía: Z-Anatomy y BodyParts3D, CC BY-SA») con un enlace a la `LICENCIA.txt`. El modo diseño decide dónde.
- El repo de Radiostasis no tiene licencia propia. No hace falta para esto, pero conviene decidirlo algún día.

---

## Encargo

### Qué es Radiostasis

Radiostasis es un simulador web docente de fisiología para estudiantes y profesionales sanitarios, sobre todo de fisioterapia. El usuario gira «ruedas» de causa y ve cómo responden los mecanismos, las salidas y la analítica.

Tiene **cuatro temas completos**, cada uno con su dibujo central y su indicador:

| Tema | Dibujo central | Indicador |
| --- | --- | --- |
| Hipertensión arterial | Los vasos | Dial de presión |
| Natremia | Agua y sodio, con la célula del cerebro y el sudor | Dial de natremia |
| Insuficiencia cardíaca | El corazón | Plano del perfil hemodinámico |
| Glucemia, diabetes y ejercicio | El combustible: hígado, páncreas, grasa, intestino, músculo, riñón y suprarrenal | Mapa glucosa–cetonas |

Los dibujos funcionan, pero son **esquemas de cajas y tubos**. En el móvil cuesta leerlos como un cuerpo, y cada tema tiene un estilo algo distinto.

**Tu trabajo:** proponer **un solo lenguaje visual para los cuatro dibujos centrales**, pensado primero para el móvil:

- fondos anatómicos fijos en 2D;
- encima, capas dinámicas en SVG que se mueven con el modelo, como ahora.

Empieza por **la vista «corazón»**, que será la prueba de concepto, y da después las pautas para las otras tres.

Idioma: español de España, frases cortas.

### La idea: fondo fijo + capas que enseñan

- **Fondo:** una imagen anatómica estática y ligera, por ejemplo un render de Z-Anatomy en WebP de menos de 150 kB, con el mismo estilo de luz y de color en los cuatro temas. Da el «esto es un cuerpo». **No se mueve y no depende del modelo.**
- **Capas dinámicas en SVG:** todo lo que enseña. Tamaños, calibres, niveles de líquido, flujos, latidos, gotas, recuentos y rótulos. Cada propiedad sale de un valor del modelo entre −1 y +1, con 0 = normal, mediante una fórmula de la tabla «valor del modelo → propiedad visual». **Esa tabla es lo que enseña y no puede perderse.**
- **Sin 3D en el navegador:** pesa demasiado en el móvil.
- **Tensión que hay que resolver:** el fondo es realista y fijo, pero algunas cosas que cambian tienen forma anatómica, como el ventrículo que se dilata o la pared que engruesa. Propón cómo se combinan. Por ejemplo:
  - el fondo enseña la anatomía que no cambia (el pericardio, los grandes vasos, el tórax);
  - la cámara que cambia se dibuja encima en SVG, con un estilo que case con el render;
  - o el fondo se aclara bajo las capas.

  Lo que no vale es que el fondo enseñe un ventrículo de un tamaño y la capa otro.

### Sistema visual que hay que respetar

Es el sistema de diseño «Radiostasis». Lo esencial, por si no lo tienes a mano:

- **Principio:** lo que se toca es de metal; lo que se lee está iluminado.
- **Tema Retro (por defecto):**
  - fondo `#1C1916`, superficie `#26221E`, línea `#3A342E`;
  - texto `#EDE6D6`, secundario `#CFC6B6` y `#A89F91`;
  - ámbar `#F2B544` cuando algo sube y azul `#6FA8DC` cuando baja;
  - panel de causas de nogal, mandos de latón y ventanas de sintonía de cristal ámbar.
- **Tema Clásico:** los mismos colores, sin madera, con mandos de baquelita y vúmetros.
- **Tipografía:** IBM Plex Sans Condensed, e IBM Plex Mono para los valores.

Los fondos anatómicos tienen que casar con los dos temas. **El estilo de los renders ya está elegido y no hay que proponer otro:** sepia, monocromo cálido sobre `#1C1916`, con lo que enseña macizo y el contexto (piel, pulmones, huesos) translúcido. Los fondos de prueba no tienen ningún píxel cerca del ámbar ni del azul. Propón solo cómo se integran sin competir con el ámbar y el azul, que son los colores del modelo (por ejemplo, cuánto se oscurece o se aclara el fondo bajo las capas).

**Accesibilidad:**

- objetivos táctiles de 44 px como mínimo y contraste 4,5:1;
- subir y bajar nunca se distinguen solo por el color: también con la flecha, la posición o la etiqueta;
- pausa para las animaciones, que se detienen con `prefers-reduced-motion`;
- el usuario principal usa el **escalado de texto del navegador** (Chrome en Android y una pantalla externa) y los rótulos dentro del SVG no crecen con él. Lo que haya que leer sí o sí va fuera del dibujo o con un tamaño holgado.

### Restricciones técnicas

- **Móvil primero:** 390 a 412 px de ancho (Pixel 8). En el móvil, el dibujo entero cabe en la pantalla sin scroll horizontal y queda fijo arriba al bajar, si cabe.
- **Escritorio:** la pantalla externa, en tres columnas (causas, centro y mecanismos). No debe perder nada de lo que hay ahora.
- **Peso:** cada fondo, menos de 150 kB en el móvil (WebP o AVIF), con una versión mayor para el escritorio si hace falta.
- **El fondo va como imagen aparte** dentro del SVG (`<image>`). No se calcan sus contornos en el código, por la licencia. El SVG define su `viewBox` y el fondo se coloca en él con coordenadas fijas.
- **El riñón y el cerebro se dibujan en SVG**, esquemáticos, sobre su lugar en el fondo: el fondo no los tiene. Cada fondo de prueba lleva un JSON con sus coordenadas en el viewBox de la imagen (elipses aproximadas: el riñón, girado 15° con el polo superior hacia dentro, bajo la suprarrenal). El riñón de Z-Anatomy no se usa porque su licencia no es comercial, ni el de BodyParts3D; el cerebro de Z-Anatomy, porque su origen («Brainder») no tiene licencia clara. El oído interno tampoco se usa.
- **Las paredes del render no tienen grosor real.** Las cámaras de Z-Anatomy son superficies; la banda que se ve en el corte es la cara de dentro pintada plana. No vale como medida: el grosor de la pared (rigidez − 0,3 × remodelado) se dibuja en la capa SVG.
- **Crédito visible:** «Anatomía: Z-Anatomy y BodyParts3D, CC BY-SA», con enlace a la licencia. Propón dónde ponerlo.
- **No cambia el resto de la interfaz:** cabecera, mandos, ventanas de los mecanismos, analítica, fichas, avisos, retos, «Qué mirar» y las pestañas «Tratamientos» y «Ejercicio».

### La prueba de concepto: la vista «corazón»

Ahora es un corte esquemático. Lo dibuja `src/app/corazon/` según `docs/insuficiencia-cardiaca/vista-ic4.md`, con viewBox 800 × 380 en el escritorio y, en el móvil, `8 20 452 652` con una segunda franja de circulación.

**Lo que tiene que seguir enseñando** (reglas del modelo que no se tocan):

1. **El tamaño del ventrículo izquierdo es la precarga.** Va de −0,26 a +0,94. En la FE conservada es algo menor de lo normal, no mayor.
2. **Cuánto se vacía en cada latido es la FEVI.** El tamaño y el vaciado se leen a la vez, para distinguir la FE reducida (grande y se vacía poco) de la conservada (pequeña, pared gruesa, se vacía bien).
3. **El grosor de la pared es la rigidez − 0,3 × remodelado**, sin bajar de 0. La **fibrosis** (una trama) es el remodelado.
4. **La presión de llenado vive en la aurícula izquierda y en el pulmón**, no en el tamaño del ventrículo. El caso 5 tiene el ventrículo pequeño y la aurícula tensa; el caso 13, el ventrículo algo lleno y la aurícula normal. El pulmón se moja desde 0,15.
5. **La válvula aórtica** se abre según la rueda de estenosis. **Las arterias** se estrechan con la resistencia y se llenan con la PAM. **El chorro** es el gasto.
6. **Las venas y la yugular** siguen la presión venosa. **Los edemas de los tobillos** siguen el volumen extracelular. El calibre de las venas, si se dibuja, sale del simpático.
7. **El ritmo** es la frecuencia. Con la fibrilación auricular, la aurícula tiembla y el latido es irregular. Tiene que leerse también en pausa.
8. **En un reto sin corregir**, el dibujo no nombra la causa: ni «estrecha» ni «fibrila».

Los valores de los casos están en las tablas de `docs/insuficiencia-cardiaca/encargo-ic4-diseno.md` («Estados para dibujar») y no han cambiado. Úsalos tal cual.

**Lo que propone el fondo:**

- un corazón en corte coronal, visto de frente, con las cuatro cámaras abiertas, la válvula aórtica, la aorta hasta el cayado, las cavas y los pulmones translúcidos a los lados (`fondos-prueba/corazon-*.webp`). La aurícula izquierda y el pulmón tienen sitio para dibujar la presión de llenado; el JSON da la caja de cada cámara;
- en el móvil, además, la silueta con la circulación (yugular, venas, tobillos).

### Las otras tres vistas (pautas, sin pantallas completas)

Para cada una: qué fondo, qué capas encima y qué se pierde o se gana respecto de hoy.

- **Hipertensión, «los vasos»:** silueta con el árbol arterial y venoso, el corazón y el riñón. Encima, el calibre de las arterias (resistencia), el volumen, el latido y la presión.
- **Natremia, «agua y sodio»:**
  - el fondo es la silueta de la cadera a la cabeza, con las suprarrenales y los vasos renales; el riñón y el cerebro van en SVG sobre su lugar;
  - lo central es abstracto: compartimentos, puntos de sodio y la célula del cerebro que se hincha o se arruga. Propón si el fondo es una silueta discreta (riñón, cerebro, piel) y los compartimentos siguen siendo esquemáticos encima;
  - el sudor (desde la N7, solo en «Horas») sale de la piel.
- **Glucemia, «el combustible»:**
  - fondo: tronco con hígado, páncreas, intestino, grasa, músculo, riñón (no de Z-Anatomy) y suprarrenales;
  - encima, los recuentos, los caudales, el engranaje del glucógeno, las células β y la jeringa;
  - las piezas de hoy están en `src/app/glucemia/piezas.ts`, en cajas de 176 × 120 sin texto, y se pensaron para este rediseño.

Los **indicadores** (dial de presión, dial de natremia, plano del perfil y mapa glucosa–cetonas) no llevan fondo anatómico. Pueden cambiar de estilo para casar con lo nuevo, pero sin perder su lectura.

### Entregables

1. **`RedisenoCorazonMovil.dc.html`:** la vista «corazón» en el móvil, tema Retro, con los casos 2, 3, 5, 9 y 11 uno junto a otro y con el fondo de prueba o un marcador.
2. **`RedisenoCorazonMain.dc.html`:** la pantalla horizontal con el caso 3.
3. **`RedisenoCorazonClasico.dc.html`:** dos casos en el tema Clásico.
4. **`RedisenoPautas.dc.html`:** un boceto de móvil de cada una de las otras tres vistas (hipertensión, natremia en «Horas» con sudor y glucemia caso 9), con su fondo y sus capas.
5. **Tabla «valor del modelo → propiedad visual» de la vista «corazón» sobre el fondo:** qué valor mueve cada capa, con qué fórmula, las coordenadas en el viewBox y dónde cae el fondo. Parte de la tabla de `docs/insuficiencia-cardiaca/vista-ic4.md`: las fórmulas pueden mantenerse y solo cambian la forma y la colocación.
6. **Lista de fondos que hay que exportar:** por vista, qué piezas anatómicas, desde qué ángulo, con qué capas (piel, músculo, hueso, vasos), a qué tamaño y con qué estilo de render (luz, paleta, fondo transparente o no). La usará el script de exportación.

### Lo que no hace falta

- No toques el modelo, los textos docentes ni los casos.
- No rediseñes mandos, ventanas, analítica, fichas ni avisos, salvo para colocarlos.
- Nada de 3D en el navegador ni de imágenes que cambien con el modelo: el fondo es uno por vista (como mucho, uno por momento de la sesión de ejercicio, si lo justificas).

### Preguntas que quiero que respondas con el diseño

1. ¿Cómo conviven el fondo realista fijo y las capas que cambian de forma (el ventrículo que se dilata) sin contradecirse?
2. ¿Qué paleta y qué tratamiento del render casan con Retro y con Clásico sin restarle fuerza al ámbar y al azul del modelo?
3. ¿Qué gana y qué pierde el móvil frente a la vista actual del corazón? ¿Hace falta todavía la segunda franja de circulación?
4. ¿Qué parte de la natremia tiene sentido anatómico y cuál debe seguir siendo un esquema?
5. ¿Dónde va el crédito de la licencia sin estorbar?
