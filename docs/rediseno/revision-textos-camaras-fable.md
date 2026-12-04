# Revisión de los textos de la vista «corazón» tras el latido nuevo y las cámaras (Fable 5.2, 4 dic 2026)

Rama `corazon-camaras`. Qué se revisa: la lista de `docs/rediseno/textos-pendientes-fable.md` (el chorro que ya es una onda, la mitral con dos valvas, la aurícula como cámara y la «banda ámbar») y lo que el dibujo nuevo invita a leer mal.

**Estado: aprobada por Edu el 4 dic 2026 con la opción principal y aplicada ese día** (apartado «Cómo se aplicó», al final). Ninguna decisión toca el modelo, los casos ni las instantáneas: son textos de la vista, dos fichas y un rótulo.

Cómo se comprobó: los textos, leídos en `src/temas/insuficiencia-cardiaca/vista.ts` y `fichas.ts` y en `rotulosVista` y `descripcion` de `src/app/corazon/calculo.ts`; el dibujo, en las capturas de `docs/rediseno/capturas-poc/` (móvil y escritorio, casos 3, 5 y lo normal) y en las tiras `latido-normal.png` y `latido-caso-9.png`. No se ha abierto la app ni se ha visto el latido en movimiento: las tiras son fotogramas sueltos.

## Resumen

| Bloque | Decisiones | Resultado |
| --- | --- | --- |
| El chorro | C1–C6 | Un nombre nuevo, «la oleada» (no «la onda»), en los 9 sitios, y una aclaración: su largo es el gasto por minuto, no lo que sale en un latido |
| La mitral | C7–C8 | Una frase en «Cómo leerla»; sin rótulo y sin fila |
| La aurícula | C9–C11 | Tres retoques de «Cómo leerla» y uno de la ficha de la presión de llenado; el tamaño de la aurícula es presión, y hay que decirlo |
| La «banda ámbar» | C12 | Pierde el color en 8 sitios: lo único que hoy es una banda ámbar en el dibujo es el borde de la aurícula tensa |
| La pausa | C13 | La última frase de «Cómo leerla» dice en qué instante se queda el dibujo |
| Sin cambios | C14 | Leyenda del móvil, rótulos de la aurícula, fila de la aurícula y descripción del lector de pantalla (salvo C6) |
| Para quien lo aplique | A1–A4 | Un test que cambia, anchos y una duda de dibujo |

«Cómo leerla» entera, con todas las opciones principales, está al final.

## 1. El chorro

### C1. El nombre: «la oleada», no «la onda» ni «el chorro»

- **Texto actual:** «el chorro» (9 sitios). **Propuesta de partida de quien lo programó:** «la onda».
- **Texto propuesto:** «la oleada» (la primera vez en cada texto, «la oleada ámbar» o «la oleada de la aorta»).
- **Motivo:**
  - «Chorro» ya no describe lo que se ve. En las tiras del latido el trazo ámbar se suelta de la válvula y llega al cayado; un chorro no se separa de donde sale.
  - «Onda» choca con dos cosas. La primera está en la misma vista: la **onda P** de la tira de ritmo, que «Cómo leerla», el caso 8 y la ficha de la fibrilación nombran. La segunda es peor: una «onda» que recorre la aorta se lee como la **onda del pulso**, que es presión y no caudal. El alumno puede acabar leyendo el gasto como presión, y la vista ya tiene la presión en otro sitio (el halo de la arteria, R3).
  - «Oleada» dice lo que es (sangre que avanza de golpe), no existe como término de ninguna otra pieza de la vista y cabe en el móvil (9 caracteres; el límite de B2 es 16).
- **Opción principal:** «la oleada».
- **Alternativa:** dejar «el chorro» en los 9 sitios. No confunde con nada y no cuesta nada; solo describe peor el movimiento. La prefiero a «la onda». No recomiendo «el pulso» (es presión) ni «el trazo ámbar» (en el móvil, la leyenda ya llama «ámbar a trazos» a la línea del vaciado).

### C2. Rótulo «Gasto», segunda línea

- **Texto actual:** móvil, «el chorro»; escritorio, «lo que sale por la válvula».
- **Texto propuesto:** móvil, «la oleada»; escritorio, sin cambio.
- **Motivo:** el del escritorio sigue siendo cierto y no depende del nombre. El del móvil solo tiene que señalar la pieza.
- **Opción principal:** la propuesta.
- **Alternativa:** en el móvil, «en la aorta» (11 caracteres): dice dónde mirar sin darle nombre a la pieza. Vale si Edu no quiere un nombre nuevo en el dibujo.

### C3. «Cómo leerla», la frase del gasto

- **Texto actual:** «El chorro de la válvula aórtica: su largo es el gasto; su ancho, lo que abre la válvula.»
- **Texto propuesto:** «La oleada ámbar que sale por la válvula aórtica y recorre la aorta: su largo es el gasto, lo que sale por minuto y no en un latido; su ancho, lo que abre la válvula.»
- **Motivo:** además del nombre, una lectura que el dibujo nuevo empeora. La oleada sale una vez por latido, así que su largo se lee como «lo que sale en este latido». Pero el largo es el gasto (por minuto), y lo que sale en cada latido ya lo dice el ventrículo, en la misma «Cómo leerla» («la banda entre las dos es lo que sale en cada latido»). En el caso 41 (frecuencia «↑↑») y en el 8 (fibrilación rápida, gasto casi igual) las dos lecturas se separan. Con el triángulo fijo pasaba menos: no se movía con cada latido.
- **Opción principal:** la propuesta.
- **Alternativa:** sin el inciso («su largo es el gasto; su ancho, lo que abre la válvula») y dejar la aclaración solo en la ficha del gasto, que ya dice «por minuto».

### C4. Fila de «Qué muestra la vista»

- **Texto actual:** «Largo del chorro» · gasto cardíaco.
- **Texto propuesto:** «Largo de la oleada» · gasto cardíaco.
- **Motivo:** C1.
- **Opción principal:** la propuesta.
- **Alternativa:** «Oleada de la aorta (largo)», si en la celda se quiere decir dónde está.

### C5. «Qué mirar» de los casos 7 y 41 y las dos fichas

| Dónde | Texto actual | Texto propuesto |
| --- | --- | --- |
| Caso 7 | «el chorro es estrecho, pero casi igual de largo (gasto =)» | «la oleada es estrecha, pero casi igual de larga (gasto =)» |
| Caso 41 | «Mira la tira de ritmo y el chorro» | «Mira la tira de ritmo y la oleada de la aorta» |
| Ficha de la estenosis aórtica, «Qué es» | «En la vista, los velos se abren menos y el chorro es estrecho.» | «En la vista, los velos se abren menos y la oleada que sale es estrecha.» |
| Ficha del gasto, «Qué es» | «En la vista, el chorro de la válvula aórtica.» | «En la vista, la oleada que sale por la válvula aórtica y recorre la aorta.» |

- **Motivo:** C1. El resto de cada frase no cambia.
- **Opción principal:** la tabla.
- **Alternativa:** con «el chorro» de la alternativa de C1, ninguno cambia.

### C6. Lector de pantalla, reto sin corregir

- **Texto actual:** «Chorro aórtico fino.»
- **Texto propuesto:** «Oleada aórtica fina.»
- **Motivo:** C1. Sigue sin nombrar la causa (Y1 de la IC8c).
- **Opción principal:** la propuesta.
- **Alternativa:** «Sale poca anchura de sangre por la válvula aórtica.» No la recomiendo: es más larga y casi nombra la estenosis.

## 2. La mitral

### C7. Una frase en «Cómo leerla»

- **Texto actual:** nada. El tercer tramo dice «El resto del corazón, los pulmones y los grandes vasos son el fondo: no cambian con el modelo.»
- **Texto propuesto:** detrás de esa frase, «Tampoco es un dato la válvula mitral, entre la aurícula y el ventrículo: se abre cuando el ventrículo se llena y se cierra cuando se vacía, en todos los casos.»
- **Motivo:** hace falta, por tres lecturas que el dibujo invita a hacer.
  - Todo lo demás que dibuja la capa en crema claro es un dato, y la válvula de al lado (la aórtica) lo es: se estrecha con su rueda. Lo natural es suponer que las valvas de la mitral también dicen algo.
  - En pausa la mitral está cerrada. En los casos 5 y 6 se ve una mitral cerrada, una aurícula tensa y un ventrículo de tamaño normal: es el dibujo de una estenosis mitral, que el modelo no tiene.
  - Con el ventrículo dilatado (caso 3) y con la fibrilación (casos 8 y 9), quien sepa algo de válvulas buscará en la mitral una fuga o una lesión. La frase le dice que no hay nada que buscar.
- **Opción principal:** la frase, en «Cómo leerla».
- **Alternativa:** la frase de la propuesta de partida («… No depende del modelo.»). Dice lo mismo; la mía la une a la del fondo y evita «depende del modelo», que no se usa en el resto de la vista.

### C8. Sin rótulo y sin fila

- **Texto actual:** nada.
- **Texto propuesto:** nada.
- **Motivo:** una fila de «Qué muestra la vista» es «propiedad · nodo», y la mitral no tiene nodo. Un rótulo en el dibujo, aunque vaya sin flecha, la pone a la altura de las piezas que sí son datos, que es justo lo que C7 quiere evitar; y en el móvil no cabe entre «Aurícula» y el ventrículo.
- **Opción principal:** nada.
- **Alternativa:** rótulo «válvula mitral» solo en el escritorio, sin flecha y con el estilo tenue de «válvula aórtica» (R4). Tiene sentido si Edu, al probarlo, sigue sin reconocer qué son las dos valvas: entonces el nombre ayuda más de lo que confunde. Habría que comprobar que no pisa «Aurícula» ni «válvula aórtica» (test de rótulos).

## 3. La aurícula

### C9. Primer tramo: lo que se dibuja sobre el corte

- **Texto actual:** «El ventrículo izquierdo, dibujado sobre el corte. Línea continua: lo lleno que está al empezar el latido (precarga).»
- **Texto propuesto:** «El ventrículo y la aurícula izquierdos, dibujados sobre el corte. En el ventrículo, línea continua: lo lleno que está al empezar el latido (precarga).»
- **Motivo:** la aurícula ya es una cámara con pared y cavidad, tan dibujada como el ventrículo. «En el ventrículo» hace falta porque las líneas que siguen (continua, ámbar discontinua) son solo suyas.
- **Opción principal:** la propuesta.
- **Alternativa:** la de la propuesta de partida, sin «En el ventrículo». La aurícula también tiene una línea continua y una punteada, y la frase quedaría ambigua.

### C10. Segundo tramo: la aurícula crece y se tensa, y las dos cosas son presión

- **Texto actual:** «La presión de llenado se ve en la aurícula, que se tensa (borde ámbar), y en el pulmón, cuyos alvéolos se llenan de líquido; no en el tamaño del ventrículo.»
- **Texto propuesto:** «La presión de llenado se ve en la aurícula, que crece y se tensa (borde ámbar), y en el pulmón, cuyos alvéolos se llenan de líquido; no en el tamaño del ventrículo. En la aurícula, el tamaño y el grosor del borde dicen lo mismo, la presión: el modelo no mide su tamaño ni su pared.»
- **Motivo:** es la lectura más fácil de torcer del dibujo nuevo.
  - En el ventrículo, el tamaño es volumen y **no** presión: lo dice esta misma frase y la nota «Grande no es lo mismo que congestionado». En la aurícula, el tamaño **sí** es presión (`rA` sale de la presión de llenado). Las dos cámaras están ahora pegadas y dibujadas igual, y siguen reglas contrarias. Con el círculo suelto se notaba menos.
  - En el ventrículo, la pared gruesa es rigidez. La aurícula tiene ahora pared, y cuando se tensa su borde ámbar engorda: se lee como «pared gruesa».
  - En el caso 1 en «Minutos» la aurícula ya sale más grande. Quien lo lea como «aurícula dilatada» lee algo que el modelo no tiene: no hay ningún nodo del tamaño de la aurícula.
- **Opción principal:** la propuesta, con la segunda frase.
- **Alternativa:** solo «que crece y se tensa (borde ámbar)», sin la segunda frase, si «Cómo leerla» queda demasiado larga. Se pierde el aviso.
- **Ficha de la presión de llenado** («Qué es»), por coherencia: de «En la vista, la aurícula que se tensa y los alvéolos que se mojan.» a «En la vista, la aurícula, que crece y se tensa, y los alvéolos, que se mojan.»

### C11. Tercer tramo: la fibrilación

- **Texto actual:** «Con fibrilación auricular la aurícula tiene el borde dentado, no se contrae y el ritmo es irregular, sin onda P.»
- **Texto propuesto:** «Con fibrilación auricular la aurícula tiene el borde dentado, tiembla en vez de contraerse y el ritmo es irregular, sin onda P.»
- **Motivo:** ahora la aurícula sana se contrae a la vista antes que el ventrículo, y la que fibrila tiembla. «Tiembla» es además la palabra de la ficha («tiembla sin orden»).
- **Opción principal:** la propuesta.
- **Alternativa:** sin cambio. Sigue siendo cierto.

## 4. La «banda ámbar»

### C12. La banda pierde el color

- **Motivo:** entre la línea continua y la ámbar a trazos no hay una banda ámbar: hay un anillo del color de la cavidad con dos contornos. Y desde las cámaras hay en el dibujo una banda que sí es ámbar y gruesa: el borde de la aurícula tensa (casos 3 y 5 en las capturas). El «Qué mirar» del caso 1 dice «la banda ámbar es estrecha» y, en ese caso, la banda ámbar que se ve es la de la aurícula, y es ancha. «Banda» se entiende bien si se dice entre qué está; lo que sobra es «ámbar».

| Dónde | Texto actual | Texto propuesto |
| --- | --- | --- |
| «Cómo leerla» | «la banda entre las dos es lo que sale en cada latido» | Sin cambio |
| Fila de «Qué muestra la vista» | «Cuánto se vacía (banda ámbar)» | «Cuánto se vacía (entre las dos líneas)» |
| Caso 1 | «la banda ámbar es estrecha (FEVI ↓↓)» | «la banda entre las dos líneas es estrecha (FEVI ↓↓)» |
| Caso 16 | «la banda ámbar algo más ancha» | «la banda entre las dos líneas, algo más ancha» |
| Caso 41 | «la banda ámbar se ensancha» | «la banda entre las dos líneas del ventrículo se ensancha» |
| Caso 42 | «La banda ámbar se ensancha la mitad» | «La banda entre las dos líneas se ensancha la mitad» |
| Caso 52 | «la banda ámbar se ensancha menos» | «la banda entre las dos líneas se ensancha menos» |
| Ficha de la FEVI, «Qué es» | «En la vista, la banda entre la línea continua y la ámbar.» | Sin cambio |

- **Opción principal:** la tabla.
- **Alternativa:** hablar de la línea y no de la banda («la línea ámbar queda pegada a la continua: se vacía poco»; «la línea ámbar se mete más adentro»). Es más exacto con lo que se ve, pero obliga a rehacer cinco frases y a explicar el sentido cada vez.

## 5. La pausa

### C13. En qué instante se queda el dibujo

- **Texto actual:** «Con la pausa, o si el dispositivo tiene las animaciones reducidas, todo se lee igual sin el latido.»
- **Texto propuesto:** «Con la pausa, o si el dispositivo tiene las animaciones reducidas, el dibujo se queda al empezar a vaciarse (la mitral cerrada, la oleada junto a la válvula aórtica) y todo se lee igual.»
- **Motivo:** antes la pausa no enseñaba nada que dependiera del instante. Ahora enseña una mitral cerrada y una oleada corta pegada a la válvula. Sin la frase, la primera se lee como un dato (C7) y la segunda como «sale poco y no llega al cayado».
- **Opción principal:** la propuesta.
- **Alternativa:** sin cambio, si C7 se aprueba y se considera suficiente.

## 6. Sin cambios

### C14. Lo que se revisó y se queda como está

- **Leyenda corta del móvil** («Línea continua: lleno · ámbar a trazos: hasta dónde se vacía · punteada: lo normal»): la punteada de la aurícula es ahora la gota normal y la frase sigue valiendo.
- **Rótulos de la aurícula** («Aurícula ↑↑» y «tensa», «normal», «fibrila», «no se contrae»): la flecha es la de la presión de llenado (regla de R9: la flecha de un rótulo es la de su nodo) y la segunda línea lo aclara. Con la aurícula más grande, «Aurícula ↑↑» podría leerse como tamaño, pero aquí tamaño y presión dicen lo mismo (C10).
- **Fila «Aurícula y líquido en el pulmón» · presión de llenado:** vale.
- **Descripción del lector de pantalla** (salvo C6): no nombra la mitral y no hace falta.
- **«válvula aórtica» y «válvula aórtica estrecha»:** valen.

## Para quien lo aplique

- **A1.** `tests/corazon-vista.test.ts` tiene un test de R8 que espera «el chorro» en el móvil: cambia con C2.
- **A2.** La fila de C12, «Cuánto se vacía (entre las dos líneas)», tiene 9 caracteres más que la de hoy: conviene mirarla en el móvil y con la letra grande. Si parte mal, «Cuánto se vacía (entre líneas)».
- **A3.** «Cómo leerla» crece unas 60 palabras (C3, C7, C10 y C13). Es un párrafo que se abre a demanda; si en el móvil ocupa demasiado, lo primero que se puede quitar es el inciso de C13.
- **A4.** Una duda de dibujo, no de texto, que no he podido comprobar sin ver el latido en movimiento: durante el latido la aurícula cambia de tamaño (se estira cuando baja el anillo y se contrae al final). Si el contorno punteado de lo normal no la acompaña, a mitad de latido una aurícula normal puede verse mayor que su punteada. Conviene mirarlo en el Pixel 8.
- Los campos internos (`chorro` en `DibujoCorazon`, `anchoOnda`, la clase `cz-onda`) no son texto de la interfaz: pueden quedarse como están.

## «Cómo leerla» entera, con las opciones principales

> El ventrículo y la aurícula izquierdos, dibujados sobre el corte. En el ventrículo, línea continua: lo lleno que está al empezar el latido (precarga). Línea ámbar discontinua: hasta dónde se vacía (FEVI); la banda entre las dos es lo que sale en cada latido. Punteada: el tamaño normal. La pared se engrosa con la rigidez, y la trama clara es la fibrosis del remodelado.
>
> La presión de llenado se ve en la aurícula, que crece y se tensa (borde ámbar), y en el pulmón, cuyos alvéolos se llenan de líquido; no en el tamaño del ventrículo. En la aurícula, el tamaño y el grosor del borde dicen lo mismo, la presión: el modelo no mide su tamaño ni su pared. La oleada ámbar que sale por la válvula aórtica y recorre la aorta: su largo es el gasto, lo que sale por minuto y no en un latido; su ancho, lo que abre la válvula.
>
> Alrededor del corazón, cada pieza es una medida: el corte de una arteria (su luz es la resistencia; el halo, la presión), la columna de la yugular (la presión venosa), los tobillos (los edemas) y la tira de ritmo (la frecuencia). Las líneas punteadas marcan lo normal. El resto del corazón, los pulmones y los grandes vasos son el fondo: no cambian con el modelo. Tampoco es un dato la válvula mitral, entre la aurícula y el ventrículo: se abre cuando el ventrículo se llena y se cierra cuando se vacía, en todos los casos. Con fibrilación auricular la aurícula tiene el borde dentado, tiembla en vez de contraerse y el ritmo es irregular, sin onda P. Con la pausa, o si el dispositivo tiene las animaciones reducidas, el dibujo se queda al empezar a vaciarse (la mitral cerrada, la oleada junto a la válvula aórtica) y todo se lee igual.

Ninguna frase nueva añade un dato fisiológico que no esté ya en las fichas: son descripciones del dibujo y límites del modelo, así que no hacen falta fuentes nuevas.


## Cómo se aplicó (4 dic 2026, rama `corazon-camaras`)

- **C1–C6:** «la oleada» en los 9 sitios con su inciso (rótulo del móvil, «Cómo leerla», fila «Largo de la oleada», casos 7 y 41, fichas de la estenosis aórtica y del gasto, lector de pantalla «Oleada aórtica fina»). Los campos internos (`chorro`, `anchoOnda`, `cz-onda`) no cambian.
- **C7–C8:** la frase de la mitral, en «Cómo leerla»; sin rótulo ni fila.
- **C9–C11:** los tres retoques de «Cómo leerla» (el ventrículo y la aurícula izquierdos; «crece y se tensa» con el aviso de que el tamaño y el borde son presión; «tiembla en vez de contraerse») y la ficha de la presión de llenado.
- **C12:** «la banda entre las dos líneas» en la fila y en los casos 1, 16, 41, 42 y 52.
- **C13:** la frase de la pausa con el instante.
- **A1:** el test de R8 espera «la oleada».
- **A2 y A3:** comprobados con las capturas (móvil 412 × 915, escritorio 1366 × 768 y con letra grande: sin scroll horizontal, rótulos dentro del viewBox y sin pisarse) y con «Cómo leerla» abierta: en el móvil sale entera en la hoja inferior y la fila «Cuánto se vacía (entre las dos líneas)» cabe en una línea.
- **A4:** la punteada de la aurícula estaba fuera del grupo animado y se quedaba quieta mientras la aurícula se estiraba con el anillo; ahora va en el mismo grupo (`auriculaDeshacer`) y la sigue en todo el latido (no tiembla con la fibrilación). Fórmulas del modelo sin cambios. Las tiras `latido-*.png` están rehechas.
