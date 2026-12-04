> Resuelto: revisado en `revision-textos-camaras-fable.md` (C1–C14), aprobado y aplicado el 4 dic 2026.

# Textos pendientes de la vista «corazón» (para Fable 5.2)

4 dic 2026 · Rama `corazon-camaras`. El dibujo cambió en dos rondas (el latido nuevo y las cámaras, `docs/rediseno/vista-rediseno.md`) y algunos textos describen todavía el dibujo de antes. **No se ha tocado ningún texto**: esto es la lista para una pasada de Fable 5.2 en una sesión aparte, con preguntas y una propuesta de partida. El modelo no cambia.

Qué se dibuja ahora, para revisar contra ello:

- **Gasto:** ya no es un chorro (un triángulo que salía de la válvula), sino una **onda**: un trazo ámbar, con la cola tenue y la cabeza clara, que sale de la válvula aórtica y recorre la aorta ascendente y el cayado en cada sístole. Su **largo** es el gasto, su **ancho** lo que abre la válvula y su **intensidad** también sigue al gasto. En pausa se queda junto a la válvula con el mismo largo.
- **Aurícula izquierda:** ya no es un círculo, sino una **cámara** (pared y cavidad) en forma de gota, apoyada en la base del ventrículo por el anillo mitral. Su tamaño y su borde ámbar siguen siendo la presión de llenado («tensa»); con fibrilación, borde dentado y tiembla. En el latido se contrae antes que el ventrículo y se estira cuando baja el anillo.
- **Mitral:** dos valvas claras entre la aurícula y el ventrículo. Cerradas en la contracción y la eyección (mientras la aórtica está abierta); abiertas hacia el ventrículo en el llenado y con la contracción de la aurícula. No depende de ningún nodo del modelo: es solo el latido. En pausa, cerradas.

## 1. «El chorro» y la onda

| Dónde | Texto de hoy | Problema | Propuesta de partida |
| --- | --- | --- | --- |
| Rótulo «Gasto», segunda línea en el móvil (`rotulosVista`, `gasto2`) | «el chorro» | Ya no hay chorro. Hay que caber en el móvil: el texto choca con «Arterias» si pasa de unos 16 caracteres (B2 de la revisión del rediseño). | «la onda» o «la onda aórtica» |
| Rótulo «Gasto», segunda línea en el escritorio | «lo que sale por la válvula» | Sigue siendo cierto. | Sin cambio, o «la onda de la aorta» |
| «Cómo leerla» (`comoLeer`, segundo tramo) | «El chorro de la válvula aórtica: su largo es el gasto; su ancho, lo que abre la válvula.» | Describe el triángulo. Falta decir que la onda recorre la aorta en cada latido y que en pausa se queda junto a la válvula. | «La onda que sale de la válvula aórtica y sube por la aorta en cada latido: su largo es el gasto; su ancho, lo que abre la válvula.» |
| «Qué muestra la vista» (`filas`, `gc`) | «Largo del chorro» | Ídem. | «Largo de la onda aórtica» |
| «Qué mirar», caso 7 | «el chorro es estrecho, pero casi igual de largo (gasto =)» | Ídem. | «la onda es estrecha, pero casi igual de larga (gasto =)» |
| «Qué mirar», caso 41 | «Mira la tira de ritmo y el chorro» | Ídem. | «Mira la tira de ritmo y la onda de la aorta» |
| Ficha de la estenosis aórtica (`fichas.ts`) | «los velos se abren menos y el chorro es estrecho» | Ídem. | «los velos se abren menos y la onda es estrecha» |
| Ficha del gasto (`fichas.ts`, «Qué es») | «En la vista, el chorro de la válvula aórtica.» | Ídem. | «En la vista, la onda que sale por la válvula aórtica.» |
| Lector de pantalla (`descripcion`, reto sin corregir) | «Chorro aórtico fino.» | Ídem (Y1 de la IC8c: no nombra la causa). | «Onda aórtica fina.» |

Pregunta: ¿«onda» se confunde con la onda P de la tira de ritmo o con «ondas» de los tobillos (el edema)? Si es así, ¿«pulso», «oleada» u otro nombre?

## 2. ¿Rótulo o fila para la mitral?

La mitral no lleva hoy rótulo ni fila en «Qué muestra la vista»: no muestra ningún valor del modelo, solo el tiempo del latido (y en pausa está cerrada). Opciones:

1. **Nada** (recomendación): es anatomía y tiempo, como el resto del fondo; los rótulos del móvil ya están justos.
2. **Una frase en «Cómo leerla»**, sin rótulo: «Entre la aurícula y el ventrículo, la mitral: se cierra cuando el ventrículo expulsa y se abre cuando se llena. No depende del modelo.»
3. **Rótulo «mitral» solo en el escritorio**, como «válvula aórtica» (R4), sin flecha.

Pregunta: ¿la frase de la opción 2 hace falta para que no se lea como un dato (por ejemplo, como insuficiencia mitral)?

## 3. La aurícula ya no es un círculo

Ningún texto dice «círculo» (los tres «círculo vicioso» de las fichas y los casos no hablan del dibujo). Pero conviene mirar:

| Dónde | Texto de hoy | Nota |
| --- | --- | --- |
| «Cómo leerla», segundo tramo | «La presión de llenado se ve en la aurícula, que se tensa (borde ámbar)…» | Sigue valiendo. ¿Añadir «y crece»? (el tamaño también es la presión de llenado). |
| «Cómo leerla», primer tramo | «El ventrículo izquierdo, dibujado sobre el corte.» | Ahora también se dibujan la aurícula y la mitral: «El ventrículo y la aurícula izquierdos, dibujados sobre el corte.» |
| «Cómo leerla», tercer tramo | «El resto del corazón, los pulmones y los grandes vasos son el fondo: no cambian con el modelo.» | La mitral se mueve pero no es del modelo (ver el punto 2). |
| «Cómo leerla», tercer tramo | «Con fibrilación auricular la aurícula tiene el borde dentado, no se contrae…» | Sigue valiendo; además «tiembla». |
| Leyenda corta del móvil (`LEYENDA_MOVIL`) | «Línea continua: lleno · ámbar a trazos: hasta dónde se vacía · punteada: lo normal» | La punteada de la aurícula es ahora la gota normal (antes, el círculo normal): sigue valiendo. |

## 4. Otra cosa que vi al revisarlo

Seis «Qué mirar» (casos 1, 16, 41, 42…) y «Cómo leerla» hablan de la **banda ámbar** (lo que sale en cada latido, entre la línea continua y la ámbar a trazos). En el dibujo no hay una banda rellena: son dos contornos. ¿Se entiende «banda» como el espacio entre los dos, o mejor «el espacio entre la línea continua y la ámbar»?
