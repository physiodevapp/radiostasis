# Revisión de la vista «corazón» tras las conexiones: válvula en la base, oleada, vena y alvéolos (Fable 5.2, 4 dic 2026)

Rama `revision-conexiones`, sobre `main` en el commit 7696017. Qué se revisa: si el dibujo de la rama `corazon-conexiones` (apartado «Conexiones» de `vista-rediseno.md`) sigue diciendo lo mismo que los textos de la vista y que el modelo.

**Estado: aprobada por Edu el 4 dic 2026 con la opción principal y aplicada ese día (rama `corazon-revision-k`; «Cómo se aplicó», al final).** Ninguna propuesta toca el modelo, los casos ni las instantáneas: son una frase de «Cómo leerla», dos retoques de dibujo de la oleada y una nota en un documento.

Cómo se comprobó:

- Los textos, leídos en `src/temas/insuficiencia-cardiaca/vista.ts` y `fichas.ts`, y en `rotulosVista` y `descripcion` de `src/app/corazon/calculo.ts`.
- El modelo, en `calculo.ts` (tabla «valor → propiedad visual») y en las relaciones 342 y 368 de `src/fisiologia/`.
- El dibujo, en las capturas de `docs/rediseno/capturas-poc/` y sus tiras `latido-*.png`, y en capturas propias a doble resolución de la build de este commit (Chromium, móvil 412 × 915 y escritorio 1366 × 768; no se guardan en el repositorio): lo normal, los casos 1, 2, 3, 5, 7, 9, 11 y 13, el reto 5 sin corregir y la estenosis con la rueda a 0,3 y a 0,5, en pausa, y seis fotogramas del latido de lo normal, el caso 1 y el caso 7.
- Los números del dibujo (largo y ancho de la oleada, calibre de la vena), leídos de los atributos del SVG en cada caso.

## Resumen

| Bloque | Decisiones | Resultado |
| --- | --- | --- |
| La válvula aórtica | K1–K3 | Se lee como la salida del ventrículo y la estenosis se ve en el caso 7 y en el reto 5. El caso 9 no lleva estenosis: ahí hay que ver una válvula normal, y se ve. Sin cambios |
| La oleada | K4–K7 | Los textos siguen valiendo. Dos defectos de dibujo: un punto en la cola, que en pausa queda dentro de la válvula (K4), y un largo que a la vista depende del ancho (K5) |
| La vena del escritorio | K8–K11 | La mueve solo el simpático y el cambio no llega a 1 px. Es la pieza más grande del escritorio y ningún texto la nombra. Invita a leer el retorno venoso y la presión venosa: una frase nueva en «Cómo leerla» (K9) |
| Los alvéolos | K12–K14 | El líquido se lee y «seco», «líquido» y las flechas casan con el dibujo. Sin cambios |
| Textos y documentos desfasados | K15–K17 | Ningún texto de la interfaz ha quedado falso. La tabla de `vista-rediseno.md` conserva coordenadas viejas (K16) |
| Para quien lo aplique | A1–A4 | Tests, anchos y lo que hay que mirar en el Pixel 8 |

Por orden de importancia: **K9** (la vena), **K4** (el punto en la válvula) y **K5** (la oleada estrecha parece más corta de lo que dice el modelo).

## 1. La válvula aórtica

### K1. ¿Se lee como la salida del ventrículo?

- **Lo que se ve:** la válvula está en la base, pegada a la valva anterior de la mitral, con una boca oscura en la pared. De ella sale un tramo corto de vaso que se funde con la aorta del fondo, sin escalón visible en pausa ni en los seis fotogramas del latido. En pausa la aórtica está abierta y la mitral, cerrada.
- **Lo que dice el texto:** «La oleada ámbar que sale por la válvula aórtica y recorre la aorta»; en pausa, «la mitral cerrada, la oleada junto a la válvula aórtica».
- **Propuesta:** sin cambios.
- **Motivo:** el dibujo dice ahora mejor lo que el texto ya decía. Antes la válvula estaba suelta a la izquierda y «sale por la válvula» había que creérselo. Las dos válvulas en el mismo anillo son anatomía correcta (la continuidad mitroaórtica) y dejan ver una entrada y una salida. La pausa sigue siendo un instante coherente (principio del vaciado), como dice la frase de C13.
- **Opción principal:** sin cambios.
- **Alternativa:** ninguna.

### K2. La estenosis en el caso 7 y en el reto 5 sin corregir

- **Lo que se ve:**

| | Lo normal | Caso 7 y reto 5 (rueda 1) |
| --- | --- | --- |
| Hueco entre los velos | 34 unidades (unos 18 px en el móvil) | 8,5 (unos 4 px) |
| Grosor de los velos | 8 | 16 |
| Ancho de la oleada | 27,2 | 6,8 |
| Rótulo en el móvil | ninguno | caso 7: «válvula estrecha» (ámbar); reto 5: ninguno |
| Rótulo en el escritorio | «válvula aórtica» | caso 7: «válvula aórtica estrecha»; reto 5: «válvula aórtica» |
| Lector de pantalla | — | caso 7: «Válvula aórtica estrecha.»; reto 5: «Oleada aórtica fina.» |

- **Propuesta:** sin cambios.
- **Motivo:** la estenosis se ve con tres señales a la vez (velos gruesos, hueco pequeño y oleada fina) y en el reto la forma es la misma sin que nada nombre la causa (Y1 de la IC8c). En la base se ve mejor que antes: la boca oscura de la pared da fondo a los velos claros. Con la rueda a 0,3 el cambio es pequeño (hueco 26, oleada 21), pero fuera de los retos lo dice el rótulo, y los retos solo usan la rueda a 1.
- **Opción principal:** sin cambios.
- **Alternativa:** ninguna.

### K3. El caso 9 no lleva estenosis

- **Lo que se ve:** el encargo de esta revisión pide comprobar la estenosis «en los casos 7 y 9». El caso 9 es fibrilación auricular, edad e hipertensión (`casos.ts`): no tiene la rueda de estenosis. Los únicos con ella son el caso 7, el 55 (el 7 en la sesión) y el reto 5.
- **Lo que hay que ver en el 9:** una válvula **normal** junto a una pared gruesa. Se ve: hueco de 34, velos de 8 y oleada ancha, iguales que en lo normal. La pareja 7 frente a 5 y 9 (pared gruesa con válvula estrecha o sin ella) se distingue de un vistazo por los velos y por el ancho de la oleada.
- **Propuesta:** sin cambios en la app.
- **Motivo:** la pared gruesa del 5 y del 9 alarga el paso por la pared hasta la válvula, pero no lo estrecha: no se lee como obstáculo.
- **Opción principal:** sin cambios.
- **Alternativa:** si se quería decir el caso 55, no está en las capturas; lleva la misma rueda que el 7 y la válvula sale igual. Si Edu quiere verlo, basta añadirlo a `scripts/capturas-poc.mjs`.

## 2. La oleada

### K4. Un punto en la cola, que en pausa queda dentro de la válvula

- **Lo que se ve:** la oleada lleva en la cola un punto redondo y brillante, separado del cuerpo. En pausa cae justo entre los dos velos. En lo normal parece una bolita en la boca de la válvula; en el caso 7 y en el reto 5, un punto claro en el hueco estrecho. Durante la eyección viaja detrás de la oleada (fotogramas a 0,12, 0,2 y 0,32 del latido).
- **De dónde sale:** en `vista.ts`, el cuerpo y la cabeza de la oleada empiezan con un tramo de longitud 0 (`stroke-dasharray: 0 …`) y el trazo tiene los extremos redondos: un tramo de longitud 0 con extremo redondo se pinta como un círculo. No parece buscado: el comentario del código habla de «cola tenue, cuerpo y cabeza brillante».
- **Propuesta:** quitar el punto. La cola es el halo tenue, que ya llega hasta la válvula.
- **Motivo:** en la válvula, un punto se lee como una cosa: una bola, un trombo o una vegetación. En el reto 5 es justo el sitio donde el alumno mira para decidir. Ningún texto habla de él.
- **Opción principal:** quitarlo.
- **Alternativa:** dejarlo si a Edu, viéndolo en movimiento, le parece el arranque de la oleada. No lo recomiendo: en pausa no se entiende.

### K5. A la vista, la oleada estrecha es más corta de lo que dice el modelo

- **Lo que se ve:** el largo del trazo es el gasto, pero los extremos redondos añaden a cada lado medio ancho. El ancho depende de la válvula, así que el largo que se ve depende también de ella.

| | Largo del modelo | Largo que se ve (con extremos y halo) | Frente a lo normal |
| --- | --- | --- | --- |
| Lo normal | 130 | 169 | — |
| Caso 7 y reto 5 | 120,9 (93 %) | 140 | 83 % |

- **Texto actual (caso 7):** «la oleada es estrecha, pero casi igual de larga (gasto =)».
- **Propuesta:** que el largo visible no dependa del ancho (extremos planos, o descontar el ancho del trazo). El texto del caso 7 no cambia.
- **Motivo:** el caso 7 enseña precisamente que el ancho y el largo son cosas distintas (la válvula y el gasto). Con un 17 % menos a la vista, y además más fina y más tenue, «casi igual de larga» cuesta verlo; con el 7 % del modelo, se ve.
- **Opción principal:** corregir el dibujo.
- **Alternativa:** dejar el dibujo y cambiar el texto del caso 7 a «la oleada es estrecha, pero poco más corta (gasto =)». Es peor: el texto se adapta a un efecto del trazo y no al modelo.

### K6. ¿Sigue diciendo «gasto por minuto»?

- **Lo que se ve:** la oleada sale ahora de dentro del ventrículo (empieza donde queda la válvula al final de la eyección), una vez por latido. El ventrículo, al lado, enseña lo que sale en cada latido (la banda entre las dos líneas). El dibujo solo empuja más que antes a leer el largo como «lo que sale en este latido».
- **Texto actual:** «su largo es el gasto, lo que sale por minuto y no en un latido» («Cómo leerla»); fila «Largo de la oleada · gasto cardíaco»; ficha del gasto, «La sangre que saca el ventrículo por minuto». Rótulo «Gasto»: en el móvil, «la oleada»; en el escritorio, «lo que sale por la válvula».
- **Propuesta:** sin cambios.
- **Motivo:** el texto ya lo dice donde hace falta (C3), y con la fibrilación el dibujo lo respalda: los latidos son desiguales y todas las oleadas miden lo mismo. La fórmula no ha cambiado (130 · (1 + 0,7 · gasto)); el trayecto es más largo (unas 360–377 unidades, antes solo el tramo del fondo), y la oleada ocupa entre el 20 % y el 41 % de él: sigue cabiendo entera en todos los casos mirados.
- **Opción principal:** sin cambios.
- **Alternativa:** en el escritorio, la segunda línea del rótulo «Gasto» pasa de «lo que sale por la válvula» a «lo que sale por minuto» (4 caracteres menos). Tiene más sentido que cuando se decidió C2: la válvula ya tiene su propio rótulo al lado y la aclaración que falta en el dibujo es la del minuto. Si se hace, cambia un test de rótulos.

### K7. ¿Algún texto describe el recorrido de otra forma?

- **Lo revisado:** los nueve sitios de «la oleada» (rótulo del móvil, «Cómo leerla» en dos frases, la fila, los casos 7 y 41, las fichas de la estenosis aórtica y del gasto, y el lector de pantalla).
- **Propuesta:** sin cambios.
- **Motivo:** todos dicen «sale por la válvula aórtica» y «recorre la aorta» o «de la aorta». Ninguno dice de dónde arranca en el dibujo ni nombra la aorta ascendente o el cayado, así que la raíz nueva no desmiente ninguno. La frase de la pausa («la oleada junto a la válvula aórtica») es exacta: la cola queda en la válvula.
- **Opción principal:** sin cambios.
- **Alternativa:** ninguna. No recomiendo nombrar la raíz en los textos: no es un dato y sería una palabra nueva sin ficha.

## 3. La vena del escritorio

### K8. Qué valor del modelo la mueve

- **Lo que dice el modelo:** solo el **simpático**. Luz = 14 · (1 − 0,35 · simpático), con el simpático recortado de 0 a 1: la vena solo se estrecha, nunca se ensancha. No la mueven la presión venosa, el volumen extracelular, la precarga ni ningún tratamiento.
- **Lo que se ve:**

| Caso | Luz (unidades) | En la pantalla (escritorio 1366 × 768) |
| --- | --- | --- |
| Lo normal, 11 y 13 | 14 | unos 6 px |
| 5 y 7 | 13,4 | — |
| 9 | 13,2 | — |
| 1 («Minutos») | 11,6 | unos 5 px |
| 3 | 11,4 | unos 5 px |
| Simpático al máximo | 9,1 | unos 4 px |

- **Conclusión:** entre lo normal y el caso 3 la vena cambia 1 px, y no tiene línea de lo normal con la que compararla (la yugular, la arteria, el ventrículo y la aurícula la tienen). En la práctica no se ve que cambie. Tampoco tiene rótulo, fila en «Qué muestra la vista» ni mención en «Cómo leerla».
- **Propuesta:** la de K9.

### K9. Lo que el dibujo invita a leer y el modelo no dice

- **Lo que se ve:** un tubo lila, el más largo del escritorio, que sale de la pierna de los edemas y entra en la cava inferior camino del corazón derecho. Invita a cuatro lecturas:
  1. **El retorno venoso.** Un tubo que lleva sangre al corazón se lee como caudal: más fino, menos retorno. El modelo dice lo contrario. La relación 342 es venoconstricción que **sube** el llenado («el simpático pasa sangre del territorio esplácnico al tórax»), y la ficha del simpático dice «cierra las venas, que mandan más sangre al corazón».
  2. **La presión venosa.** La vena tiene el lila de la columna de la yugular, que es la presión venosa. En el caso 3 la yugular está en «↑↑» y la vena es la más fina de todos los casos: quien espere una vena hinchada por la congestión verá lo contrario (si llega a verlo).
  3. **Los edemas.** Sale de la pierna hinchada. Se puede leer que el edema es sangre que no vuelve. En el modelo los edemas son el volumen extracelular, y la vena no depende de él.
  4. **La precarga del corazón derecho.** Entra en la cava, hacia un corazón derecho que el modelo no tiene (R19). La precarga del modelo es la del ventrículo izquierdo.
- **Además:** el «Qué mirar» del caso 28 dice «La nitroglicerina dilata las venas». En el dibujo la vena no se ensancha: la nitroglicerina baja la precarga directamente (relación 368) y la vena solo conoce el simpático.
- **Texto actual («Cómo leerla», tercer tramo):** «Alrededor del corazón, cada pieza es una medida: el corte de una arteria (su luz es la resistencia; el halo, la presión), la columna de la yugular (la presión venosa), los tobillos (los edemas) y la tira de ritmo (la frecuencia).»
- **Texto propuesto:** detrás de esa frase, «En la pantalla ancha, una vena sube de la pierna a la cava inferior. Su calibre es el simpático, que la cierra un poco; no es la sangre que vuelve al corazón ni la presión venosa, que se lee en la yugular.»
- **Motivo:** hoy es la única pieza de la capa que no es fondo ni está explicada. La frase dice qué es y descarta las dos lecturas más probables. No añade fisiología nueva: la venoconstricción está en la ficha del simpático.
- **Opción principal:** la frase, sin tocar el dibujo.
- **Alternativa 1 (dibujo):** la vena con calibre fijo, como parte del fondo, y la frase «… una vena sube de la pierna a la cava inferior: es parte del fondo y no cambia». Es lo más limpio de leer: un cambio de 1 px no enseña nada y el simpático ya tiene su ventana. Cambia la tabla «valor → propiedad visual» (se pierde la regla 7 de la IC4), así que lo decide Edu.
- **Alternativa 2 (dibujo):** hacer que se lea: una línea punteada de lo normal a los lados de la vena y otro color que no sea el lila de la yugular. Más piezas en una zona que ahora está despejada; solo merece la pena si Edu quiere que la venoconstricción se vea.

### K10. Sin fila en «Qué muestra la vista»

- **Texto actual:** no hay fila de la vena.
- **Propuesta:** sin fila.
- **Motivo:** las filas son las mismas en el móvil, que no tiene vena. Y una fila promete una propiedad que se ve cambiar; esta no se ve (K8).
- **Opción principal:** sin fila.
- **Alternativa:** si se aprueba la alternativa 2 de K9, una fila solo en la pantalla ancha: «Calibre de la vena · simpático».

### K11. La entrada de lado en la cava

- **Lo que se ve:** la vena entra en horizontal, a media altura de la cava inferior, «como entran las venas renales» (lo dice el diseño). Las venas de la pierna llegan a la cava por abajo, por las ilíacas.
- **Propuesta:** aceptarlo.
- **Motivo:** la pierna es un símbolo fuera del cuerpo y la vena también; nadie va a medir la anatomía ahí, y a Edu la versión anterior le parecía un «corta y pega». El único riesgo es leerla como una vena renal, en un tema cuyas fichas hablan de «la congestión de las venas del riñón»; se ve que viene de la pierna y la frase de K9 lo dice.
- **Opción principal:** aceptarlo, con la frase de K9.
- **Alternativa:** que entre por el extremo de abajo de la cava. Más fiel, pero la vena tendría que bajar hasta el borde del dibujo y cruzar la zona de «Tobillos».

## 4. Los alvéolos

### K12. ¿El líquido se sigue leyendo con siete alvéolos de radio 15?

- **Lo que se ve:** en el móvil cada alvéolo mide unos 16 px de diámetro (antes, 18). El nivel se lee en los cuatro estados mirados: vacío (lo normal y el 13), una franja de 2–3 px con su superficie clara (caso 1 en «Minutos»), medio lleno (casos 5 y 7) y lleno (casos 3 y 9). Los dos racimos tienen siempre el mismo nivel y ninguno toca el ventrículo, tampoco en el caso 3.
- **Propuesta:** sin cambios.
- **Motivo:** se pierde un 12 % de tamaño y se gana que el racimo está dentro de su pulmón: el rótulo «Pulmón» y lo que señala ya coinciden.
- **Opción principal:** sin cambios.
- **Alternativa:** un nivel mínimo visible. Con la presión de llenado justo por encima del corte (0,15), el rótulo ya dice «líquido» y el nivel mide menos de 1 px en el móvil. Si en el Pixel 8 se nota, que el primer líquido se dibuje con una altura mínima (por ejemplo, 3 unidades). Es dibujo, no modelo; hoy pasa lo mismo que antes del cambio, con 1 px menos.

### K13. «Seco», «líquido» y las flechas

- **Lo que dice el código:** con líquido (presión de llenado por encima de 0,15), «Pulmón» lleva la flecha de la presión de llenado y debajo «líquido»; sin él, «Pulmón =» y «seco». El corte es el mismo que el del perfil («húmedo»).
- **Lo que se ve:** en todos los casos mirados, el rótulo, el dibujo y el perfil dicen lo mismo: «seco» con los alvéolos vacíos y el perfil seco; «líquido» con agua en los alvéolos y el perfil húmedo; «↑» con poca agua y «↑↑» con media o toda.
- **Propuesta:** sin cambios.
- **Motivo:** el número de alvéolos no entra en ningún texto. «Cuyos alvéolos se llenan de líquido» («Cómo leerla»), «los alvéolos, que se mojan» (ficha) y «el pulmón empieza a mojarse» (caso 1) siguen describiendo lo que se ve.
- **Opción principal:** sin cambios.
- **Alternativa:** ninguna.

### K14. El racimo de la derecha, junto al corazón

- **Lo que se ve:** el racimo del pulmón izquierdo (a la derecha del dibujo) ha bajado y queda entre el ventrículo y el borde del pulmón, sin rótulo propio y bajo el de «Aurícula».
- **Propuesta:** sin cambios.
- **Motivo:** es igual que el otro racimo, que sí tiene rótulo, y cambia a la vez. Queda a más de 100 px del rótulo «Aurícula» en el móvil a doble resolución: no se lee como suyo.
- **Opción principal:** sin cambios.
- **Alternativa:** ninguna.

## 5. Textos y documentos desfasados

### K15. «Cómo leerla»

- **Lo revisado:** los tres tramos, frase a frase, contra el dibujo nuevo.
- **Resultado:** ninguna frase ha quedado falsa. «El resto del corazón, los pulmones y los grandes vasos son el fondo: no cambian con el modelo» sigue siendo cierto: la raíz aórtica la dibuja la capa, pero no cambia con el modelo. Solo falta la vena (K9).
- **Opción principal:** añadir la frase de K9 y nada más.
- **Alternativa:** ninguna.

### K16. La tabla «Valor del modelo → propiedad visual» de `vista-rediseno.md`

- **Lo que se ve:** la tabla es la del diseño y conserva lo que «Cámaras» y «Conexiones» cambiaron: la válvula en (398, 571) «la válvula del render», el «chorro» como cuña, «diez alvéolos r 17» en (702, 604), la mitral como «trazo crema», la aurícula como círculo y las venas «del tobillo a la cava inferior». Las fórmulas sí son las de hoy.
- **Propuesta:** una línea encima de la tabla: «Las fórmulas son las vigentes. Las formas y las coordenadas de la válvula aórtica, la oleada, la mitral, la aurícula, los alvéolos y las venas son las del diseño: las de hoy están en "Cámaras" y "Conexiones" y en `calculo.ts`.»
- **Motivo:** el documento es el que se manda leer antes de tocar la vista. Quien busque la válvula en (398, 571) no la encuentra.
- **Opción principal:** la línea de aviso.
- **Alternativa:** rehacer las seis filas con los valores de hoy. Más trabajo, y se vuelve a desfasar con el siguiente retoque.

### K17. Lo que se revisó y se queda como está

- **Rótulos:** «válvula aórtica», «válvula aórtica estrecha» y «válvula estrecha» quedan junto a la válvula nueva y terminan en ella. «Gasto · la oleada» y «lo que sale por la válvula» valen (K6).
- **Filas de «Qué muestra la vista»:** las once valen. «Aurícula y líquido en el pulmón» y «Largo de la oleada» describen lo que se ve.
- **Fichas:** estenosis aórtica («los velos se abren menos y la oleada que sale es estrecha»), gasto, presión de llenado, presión venosa («la columna de la yugular»), volumen extracelular («el edema de los tobillos») y simpático (no dice «En la vista», y con la opción principal de K9 no hace falta).
- **«Qué mirar»:** casos 1, 7 (con K5), 41, 42 y 55.
- **Lector de pantalla:** no nombra la vena ni la raíz, y no hace falta.

## Para quien lo aplique

- **A1.** K9 añade unas 40 palabras al tercer tramo de «Cómo leerla». Conviene mirarla abierta en el móvil (donde la frase habla de algo que no está: por eso empieza por «En la pantalla ancha») y con la letra grande. Si un test compara ese texto, cambia.
- **A2.** K4 y K5 son de `src/app/corazon/vista.ts` (los tres trazos de la oleada y su `stroke-dasharray`), no de `calculo.ts`: las fórmulas y los tests del modelo no cambian. Si se quitan los extremos redondos, hay que revisar el desplazamiento de la pausa (`stroke-dashoffset`, que hoy descuenta medio ancho) para que la cola siga en la válvula. Después, rehacer las capturas y las tiras `latido-*.png`.
- **A3.** La alternativa de K6 cambia el test de rótulos del escritorio; la alternativa 1 de K9 cambia la tabla «valor → propiedad visual» y los tests de la vena, y necesita el visto bueno expreso de Edu.
- **A4.** Para mirar en el Pixel 8, sin decisión: la unión de la raíz con la aorta del fondo mientras late (en los fotogramas no se ve escalón, pero son seis instantes), el punto de K4 en movimiento y el nivel mínimo de K12.
- Los campos internos (`chorro`, `anchoOnda`, `cz-onda`, `luzVena`) no son texto de la interfaz: pueden quedarse.

## Cómo se aplicó

Con la opción principal de cada decisión (K1–K3, K6–K8, K10–K14 y K17, sin cambios):

- **K4:** la oleada ya no lleva el punto en la cola. Sus tres trazos tienen los extremos planos (`stroke-linecap: butt`): el tramo de largo 0 con que empiezan el cuerpo y la cabeza ya no se pinta.
- **K5:** con extremos planos, el largo que se ve es el del modelo (`chorro`) con cualquier ancho de válvula. Los trazos salen de `trazosOnda` (`calculo.ts`) y el desplazamiento de reposo pierde el medio ancho que descontaba (A2): la cola sigue en la válvula. Test en `tests/corazon-vista.test.ts` («K5…», «K4…»).
- **K9 y K15 (y K11):** frase nueva tras la de las piezas de alrededor, en «Cómo leerla» de `src/temas/insuficiencia-cardiaca/vista.ts`: «En la pantalla ancha, una vena sube de la pierna a la cava inferior. Su calibre es el simpático, que la cierra un poco; no es la sangre que vuelve al corazón ni la presión venosa, que se lee en la yugular.» El dibujo de la vena no cambia; sigue sin fila (K10). `docs/insuficiencia-cardiaca/revision-fichas.md` regenerado.
- **K16:** aviso encima de la tabla «Valor del modelo → propiedad visual» de `vista-rediseno.md`.
- Capturas de `capturas-poc/` rehechas. Las fórmulas del modelo, sus tests y las instantáneas no cambian.
- Sin decisión, para mirar en el Pixel 8 (A4): la unión de la raíz con la aorta mientras late, la oleada sin punto en movimiento y el nivel mínimo del líquido (K12).

## Límites de esta revisión

- **Fotogramas, no movimiento.** El latido se ha visto en seis instantes de tres casos, parados a mano. No he visto la fluidez, si la raíz tiembla al estirarse ni cómo se percibe el punto de K4 a velocidad real.
- **Chromium en la nube, no el Pixel 8.** Los tamaños en píxeles son de un móvil de 412 px de ancho a doble resolución y de un escritorio de 1366 × 768; en la pantalla externa de Edu cambian. No he probado la letra grande más allá de las capturas del repositorio.
- **Casos mirados.** Los ocho de la lista, lo normal y el reto 5. No he visto los casos de tratamientos (el 28, de la nitroglicerina, lo cito por su texto y por la fórmula), los de ejercicio ni «Horas».
- **La vena.** Los calibres son los que da la fórmula en cada caso; «no se ve» es mi juicio sobre 1 px de diferencia, no una prueba con alumnos.
- **Anatomía del fondo.** No he comprobado contra un atlas dónde cae la raíz respecto del render: solo que el dibujo se lee como una salida continua.
- **Sin fuentes nuevas.** La frase de K9 describe el dibujo y un límite del modelo; lo que afirma de fisiología ya está en la ficha del simpático.
