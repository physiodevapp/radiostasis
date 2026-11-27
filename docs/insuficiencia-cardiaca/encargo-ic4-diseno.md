# Encargo de diseño: fase IC4 de la insuficiencia cardíaca

27 nov 2026 · Para un artefacto de diseño de Claude con el sistema de diseño «Radiostasis». Todo lo que va a partir de «Encargo» es el texto que hay que pasar a la sesión de diseño. Las notas de este primer apartado son para Edu y para la sesión que lo lleve.

## Notas para Edu (y para la sesión de diseño)

- **Dónde:** un artefacto de diseño de Claude (el modo diseño vive ahora dentro de Claude), en una sesión nueva, con el sistema de diseño «Radiostasis» (https://claude.ai/code/artifact/66ea3313-e7c3-4521-a056-c74ba275394a). Como referencia visual, los lienzos de la natremia: el de la N4 («Radiostasis — Natremia», https://claude.ai/code/artifact/4bcfbe42-53d2-4443-bb04-3e1a166b3832) y la ronda del sudor (`docs/natremia/vista-n7.md`). No hay que tocarlos.
- **Qué adjuntar, si se puede:** los cuatro archivos del prototipo de la hipertensión (`docs/prototipo/Main.dc.html`, `Movil.dc.html`, `Ficha.dc.html` y `Avisos.dc.html`), las cinco pantallas de la natremia (`docs/natremia/prototipo/*.dc.html`) y una captura de la app actual en el móvil y en la pantalla externa. El encargo se sostiene solo.
- **Qué tiene que devolver:** las pantallas del apartado «Entregables» y la tabla «valor del modelo → propiedad visual».
- **Después:** se guarda en `docs/insuficiencia-cardiaca/vista-ic4.md` (enlace al lienzo, decisiones, tabla y correcciones al cotejarla con el modelo) y la copia del lienzo en `docs/insuficiencia-cardiaca/prototipo/`. La programa una sesión con Opus 5.5 en la IC5. Los textos que salgan del diseño son provisionales: los revisa Fable 5.2 en la IC5.
- **Valores:** son los del modelo recalibrado en la IC3c (`docs/insuficiencia-cardiaca/calibracion.md`), no los de la IC3. Los doce puntos del apartado «Lo que el modelo obliga a dibujar» salen del apartado 8 de `docs/insuficiencia-cardiaca/revision-ic3-fable.md`, al día con esos valores.

---

## Encargo

### Qué es Radiostasis

Radiostasis es un simulador web docente de fisiología para estudiantes y profesionales sanitarios (sobre todo de fisioterapia). El usuario gira «ruedas» de causa y ve cómo responden los mecanismos, las salidas y la analítica. Hay dos temas con su diseño cerrado: la **hipertensión arterial** (dibujo central de los vasos) y la **natremia** (dibujo de agua y sodio, con la célula del cerebro). Ahora hay un tercero, la **insuficiencia cardíaca**. Su modelo ya está programado y calibrado. Falta su **vista**: el dibujo central y el indicador principal.

Tu trabajo: **diseñar la pantalla del tema de insuficiencia cardíaca, sobre todo su vista central (el corazón) y su indicador principal (el perfil hemodinámico)**. El resto de la interfaz (cabecera, mandos, ventanas de los mecanismos, analítica, fichas, avisos, temas visuales) se reutiliza tal cual. Idioma: español de España, frases cortas.

### Lo que la vista tiene que enseñar

El tema enseña **por qué falla el corazón como bomba y por qué el cuerpo, al intentar compensarlo, acaba empeorándolo**. Las lecciones que el dibujo tiene que hacer visibles:

1. **Compensa y después daña.** Con el mismo daño del músculo: en minutos cae el gasto y el simpático sostiene la presión; en días el riñón retiene sodio y agua, el ventrículo se llena más y devuelve algo de gasto (con mucho daño, poco), a costa de congestión; en estado estable el ventrículo se dilata y se vuelve fibroso (remodelado) y se contrae aún peor.
2. **Congestión no es lo mismo que bajo gasto.** Se puede estar congestionado con buen gasto («húmedo y caliente») o con mal gasto («húmedo y frío»). Es el indicador principal.
3. **FE reducida frente a FE conservada.** Las dos tienen la presión de llenado y el NT-proBNP altos. La reducida tiene el ventrículo grande y se vacía poco (FEVI baja). La conservada tiene un ventrículo rígido, de pared gruesa, que no es mayor de lo normal y se vacía bien.
4. **La presión de llenado vive en la aurícula izquierda y en el pulmón**, no en el tamaño del ventrículo. Un ventrículo pequeño y rígido puede tener la aurícula tensa, y uno algo lleno puede tenerla normal.
5. **La presión arterial se sostiene.** En la insuficiencia la vasoconstricción mantiene la presión: las arterias se cierran sin que la presión suba. La hipotensión es tardía.
6. **El riñón «cree» que falta volumen** aunque sobre (edemas): lo que nota es el llenado de las arterias, que depende del gasto.
7. **La fibrilación auricular rápida** quita el empuje de la aurícula y acorta el llenado: el gasto cae y la presión de llenado sube, mucho más en un ventrículo rígido.

### Sistema visual que hay que respetar

Es el sistema de diseño «Radiostasis». Lo esencial, por si no lo tienes a mano:

**Principio:** lo que se toca es de metal; lo que se lee está iluminado. Las causas son mandos redondos que gira el usuario. Los mecanismos y las salidas son «ventanas de sintonía» que se leen y se mueven solas.

**Tema Retro (por defecto):**
- Fondo `#1C1916`, superficie `#26221E`, línea `#3A342E`.
- Texto `#EDE6D6`, secundario `#CFC6B6` y `#A89F91`.
- Acento cuando algo sube `#F2B544` (ámbar) y cuando baja `#6FA8DC` (azul).
- Panel de causas de madera de nogal: `repeating-linear-gradient(92deg, #5A3420 0, #6B3F26 7px, #4E2C1A 13px, #633923 21px)`, marco `#3A2114`.
- Mandos de latón: radial `#F6E3A6 → #C9A24A → #7E5E22`. Placa con el nombre en degradado `#F3E7C6 → #DCC99A`, borde `#A88A48`, texto `#2B1E0A`.
- Ventanas de sintonía de cristal ámbar: radial `#FFE7B0 → #E0A63E`, tinta `#3A2410`, aguja `#1C1916`, marco `#2B211B`.

**Tema Clásico:** los mismos colores, sin madera. Mandos de baquelita (`#F7F1E3 → #D9CFBB → #A99D85`) y mecanismos como vúmetros semicirculares (medio anillo azul a la izquierda y ámbar a la derecha). La vista y el indicador tienen que funcionar en los dos temas.

**Tipografía:** IBM Plex Sans Condensed para el texto e IBM Plex Mono para valores y flechas.

**Componentes que ya existen** (no hay que rediseñarlos, solo colocarlos):
- **Mando de causa:** recorrido de 270°, 11 marcas, extremos rotulados («0 / 1», «− / +», «joven / mayor»), arco de valor ámbar o azul y placa con nombre y valor.
- **Ventana de sintonía:** escala horizontal de −1 a +1, nombre dentro, flecha a la derecha («↓↓ ↓ = ↑ ↑↑») y aguja. Es un botón: abre la ficha del mecanismo.
- **Panel de analítica:** valores en rejilla de 4, estilo informe en papel crema.
- **Ficha:** hoja con «Qué es», «La mueven», «Mueve a» y una animación.
- **Avisos:** «tope de escala» (un valor llega al límite del simulador) y «combinación hipotética».

**Accesibilidad:** objetivos táctiles de 44 px como mínimo; contraste de texto 4,5:1. Nunca distinguir subir y bajar, ni un cuadrante de otro, solo por color: siempre también la flecha, la posición o la etiqueta. Botón de pausa para las animaciones, que además se detienen con `prefers-reduced-motion`. El usuario principal usa el escalado de texto del navegador (Chrome en Android, también en una pantalla externa): los rótulos dentro del SVG no crecen con él, así que lo que haya que leer sí o sí va fuera del dibujo o con un tamaño holgado.

### Distribución de la pantalla

**Pantalla horizontal** (pantalla externa, página fluida), en tres columnas, como los otros dos temas:

1. **Cabecera:** título «Insuficiencia cardíaca», selector de caso (los 15 de abajo), interruptor de escala de tiempo (Minutos · Días · Estado estable) y «Restablecer». Sin modo reto ni pestañas de fármacos ni de ejercicio todavía: llegan en fases posteriores (deja sitio en la cabecera y en las pestañas, pero no los dibujes).
2. **Causas** (columna izquierda): 7 mandos:
   - Daño del miocardio (0 → 1)
   - Hipertensión mantenida (0 → 1)
   - Estenosis aórtica (0 → 1)
   - Fibrilación auricular rápida (0 → 1)
   - Ingesta de sal (baja → alta, de −1 a +1)
   - Edad (joven → mayor)
   - Enfermedad renal (0 → 1)
3. **Centro:** la **vista nueva** (el corazón, ver abajo), con su botón de pausa. Debajo, en lugar del dial de presión o del de natremia, **el indicador principal: el perfil hemodinámico** (ver abajo). Y las salidas como ventanas anchas:
   - Gasto cardíaco
   - Presión de llenado izquierda (congestión pulmonar)
   - Presión venosa (congestión sistémica)
   - Volumen extracelular
   - Presión arterial media (con la sistólica y la diastólica, como en la hipertensión)
   - Resistencia vascular periférica
   - Agua corporal total y sodio corporal (más pequeñas, o plegadas)
4. **Mecanismos** (columna derecha): 21 ventanas de sintonía agrupadas. Propuesta de grupos (puedes mejorarla):
   - **La bomba:** contractilidad, frecuencia cardíaca, precarga, poscarga, rigidez del ventrículo, remodelado.
   - **Neurohormonas:** actividad simpática, renina, angiotensina II, aldosterona, actividad mineralocorticoide, ADH, péptidos natriuréticos.
   - **Riñón y agua:** volumen circulante efectivo, perfusión renal, filtración glomerular (TFG), reabsorción tubular de sodio, reabsorción de agua, diuresis, sed, osmolaridad plasmática.
5. **Pie:** panel de analítica (NT-proBNP, FEVI, natremia, creatinina, potasio, sodio urinario, diuresis) y la tarjeta «Qué mirar en este caso».

**Móvil (390 a 412 px de ancho):** cabecera compacta, selector de caso, interruptor de tiempo, la vista en una franja (el ventrículo, la aurícula y el pulmón siempre visibles), el indicador pequeño junto a las salidas principales, y pestañas «Causas · Mecanismos · Analítica» (causas en rejilla de 4 mandos de 72 px). «Qué mirar» como barra fija al pie. Como en los otros temas, la vista y el indicador quedan fijos arriba al bajar si caben.

### La vista nueva: el corazón

Propuesta de partida. Mejórala si encuentras algo más claro, pero conserva las lecciones de arriba y las reglas del apartado siguiente.

- **El ventrículo izquierdo**, en corte, con su **cavidad** y su **pared**. El tamaño de la cavidad sigue a la **precarga**. El grosor de la pared sigue a la rigidez que no viene del remodelado; la **fibrosis** (una trama dentro de la pared) sigue al remodelado. **Cuánto se vacía en cada latido** sigue a la **FEVI**: la cavidad late de su tamaño de llenado a su tamaño de vaciado. Tamaño y vaciado tienen que leerse a la vez (lección 3).
- **La aurícula izquierda**, con dibujo propio: su tensión (tamaño, color o el grosor de su contorno) sigue a la **presión de llenado**. Con la fibrilación auricular, la aurícula no se contrae: tiembla (ondulación fina e irregular de su contorno) en lugar de latir.
- **El pulmón** junto a la aurícula: el líquido en el pulmón (un nivel o unas gotas en los alvéolos) sigue a la presión de llenado, con el mismo corte de 0,15 que el indicador (por debajo, seco).
- **La válvula aórtica** a la salida del ventrículo: su apertura sigue a la rueda de estenosis aórtica (estrecha con la rueda alta).
- **La aorta y las arterias**: su calibre sigue a la **resistencia vascular periférica** (más resistencia, más estrechas); su llenado o su presión, a la PAM. El chorro que sale por la válvula en cada latido sigue al **gasto cardíaco** (lo que sale por latido por la frecuencia).
- **Las venas y los tobillos** (o las piernas): la ingurgitación de las venas sigue a la **presión venosa** y el edema de los tobillos al **volumen extracelular**. El calibre de las venas, si se dibuja, sale del simpático (venoconstricción), no del volumen (punto 7).
- **El ritmo**: el periodo del latido sigue a la frecuencia cardíaca. Con la fibrilación auricular rápida, el latido del ventrículo es rápido **e irregular**.
- **Opcional**: el riñón con una flecha de lo que retiene (reabsorción de sodio) o la gota de orina (diuresis). Valora si suma o si satura: el riñón ya está en las ventanas y en la analítica.

Cada elemento tiene que poder programarse en SVG a partir de un valor del modelo entre −1 y +1, con 0 = normal (la rigidez y el remodelado van de 0 a 1). Nada de imágenes de mapa de bits.

### El indicador principal: el perfil hemodinámico

Un **plano** con la **congestión** (la presión de llenado izquierda) en el eje horizontal y la **perfusión** (el gasto cardíaco) en el vertical, y un **punto** que se mueve con el modelo. Los cuatro cuadrantes son los perfiles de Nohria y Stevenson:

- **Seco y caliente**: presión de llenado por debajo de 0,15 y gasto por encima de −0,15.
- **Húmedo y caliente**: presión de llenado de 0,15 o más y gasto por encima de −0,15.
- **Húmedo y frío**: presión de llenado de 0,15 o más y gasto de −0,15 o menos.
- **Seco y frío**: presión de llenado por debajo de 0,15 y gasto de −0,15 o menos.

Ya está programado como función pura (`src/temas/insuficiencia-cardiaca/perfil.ts`): el diseño decide la forma, no los cortes. Lo que tiene que resolver:

- **La etiqueta del cuadrante** («Húmedo y frío») bien visible y fuera del SVG o con tamaño holgado; nunca solo el color del cuadrante.
- **Una franja de «límite»** alrededor de los cortes (por ejemplo ±0,03), para que la etiqueta no parezca saltar por una centésima: cuando el punto está en la franja, la etiqueta lo dice («cerca del límite») o los dos cuadrantes se leen a la vez.
- **La escala del eje de congestión** tiene que separar bien 0,3, 0,5 y 0,8: casi todos los casos caen en «húmedo» y la lección está en cuánto (punto 5 de abajo).
- **Qué enseña además del cuadrante:** propón tú (por ejemplo, la estela del punto al cambiar de escala de tiempo de minutos a días y a estado estable, o la marca del punto «normal» en el origen).
- En el móvil, una versión pequeña que siga leyéndose.

En la clínica el perfil se estima con la exploración, no con un catéter: lo dirá la ficha del indicador.

### Estados para dibujar

Valores reales del modelo recalibrado (IC3c). «Minutos»: lo inmediato, sin cambio de volumen. «Días»: el riñón ya ha retenido. «Estable»: la fase crónica, con el remodelado. El grosor de la pared es la regla del punto 3 de abajo (rigidez − 0,3 × remodelado, sin bajar de 0).

**La bomba y la congestión**

| Estado | Precarga (tamaño) | FEVI (vaciado) | Grosor de la pared | Remodelado (fibrosis) | Rigidez | Presión de llenado | Gasto | Frecuencia | Perfil |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Normal | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | seco y caliente |
| 1. Falla de golpe, minutos (daño 1) | +0,40 | −0,61 | 0 | 0 | 0 | +0,34 | −0,53 | +0,25 | húmedo y frío |
| 2. Compensación, días (daño 1) | +0,66 | −0,61 | 0 | 0 | 0 | +0,61 | −0,50 | +0,23 | húmedo y frío |
| 3. Remodelado, estable (daño 1) | +0,94 | −0,66 | 0 | +0,78 | +0,23 | +0,90 | −0,61 | +0,27 | húmedo y frío |
| 4. FE reducida compensada (daño 0,4) | +0,46 | −0,38 | 0 | +0,24 | +0,07 | +0,47 | −0,08 | +0,05 | húmedo y caliente |
| 5. Hipertensión mantenida (1) | −0,15 | −0,01 | +0,80 | 0 | +0,80 | +0,63 | −0,23 | +0,06 | húmedo y frío |
| 6. FE conservada del mayor (edad 1, hipertensión 0,6) | −0,12 | −0,01 | +0,68 | 0 | +0,68 | +0,54 | −0,19 | +0,06 | húmedo y frío |
| 7. Estenosis aórtica (1) | +0,20 | −0,23 | +0,54 | 0 | +0,54 | +0,60 | −0,10 | +0,06 | húmedo y caliente |
| 8. Fibrilación en un corazón sano, minutos | −0,17 | +0,04 | 0 | 0 | 0 | +0,31 | −0,12 | +0,79 | húmedo y caliente |
| 9. Fibrilación en un ventrículo rígido | +0,03 | −0,28 | +0,68 | 0 | +0,68 | +0,80 | −0,24 | +0,80 | húmedo y frío |
| 10. Taquimiocardiopatía (fibrilación, estable) | +0,11 | −0,26 | 0 | 0 | 0 | +0,31 | −0,09 | +0,78 | húmedo y caliente |
| 11. Descompensación por sal (daño 0,4, sal 1) | +0,82 | −0,40 | 0 | +0,24 | +0,07 | +0,78 | +0,09 | −0,02 | húmedo y caliente |
| 12. Cardiorrenal (daño 0,4, renal 1) | +0,53 | −0,39 | 0 | +0,24 | +0,07 | +0,54 | −0,05 | +0,04 | húmedo y caliente |
| 13. Control: sal alta en un corazón sano | +0,22 | −0,03 | 0 | 0 | 0 | +0,10 | +0,25 | −0,06 | seco y caliente |
| 14. Control: enfermedad renal sola (1) | +0,06 | −0,01 | 0 | 0 | 0 | 0,00 | +0,06 | −0,02 | seco y caliente |
| 15. Control: edad sola | −0,03 | +0,01 | +0,16 | 0 | +0,16 | +0,12 | −0,02 | +0,01 | seco y caliente |
| Sal muy baja en un corazón sano (−1) | −0,16 | +0,03 | 0 | +0,04 | +0,01 | +0,01 | −0,17 | +0,09 | seco y frío |

**Vasos, venas, volumen y analítica**

| Estado | Poscarga | Resistencia | PAM | Presión venosa | Vol. extracelular | Simpático | NT-proBNP | TFG | Creatinina | Natremia |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Normal | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 1. Falla de golpe, minutos | +0,03 | +0,44 | +0,10 | +0,18 | 0 | +0,48 | +0,30 | +0,04 | 0 | 0 |
| 2. Compensación, días | +0,04 | +0,45 | +0,12 | +0,38 | +0,38 | +0,46 | +0,64 | −0,69 | +0,41 | −0,19 |
| 3. Remodelado, estable | +0,03 | +0,50 | +0,10 | +0,58 | +0,94 | +0,53 | +0,74 | −0,78 | +0,48 | −0,21 |
| 4. FE reducida compensada | −0,01 | +0,02 | −0,03 | +0,28 | +0,23 | +0,10 | +0,47 | −0,29 | 0,00 | −0,02 |
| 5. Hipertensión mantenida | +0,16 | +0,85 | +0,53 | +0,36 | +0,21 | +0,12 | +0,58 | −0,37 | +0,07 | −0,03 |
| 6. FE conservada del mayor | +0,13 | +0,65 | +0,42 | +0,31 | +0,17 | +0,11 | +0,52 | −0,32 | +0,03 | −0,03 |
| 7. Estenosis aórtica | +0,90 | +0,02 | −0,04 | +0,38 | +0,43 | +0,12 | +0,56 | −0,37 | +0,07 | −0,03 |
| 8. Fibrilación en un corazón sano, minutos | −0,01 | +0,03 | −0,04 | +0,16 | 0 | +0,14 | +0,42 | −0,01 | 0 | 0 |
| 9. Fibrilación en un ventrículo rígido | +0,12 | +0,65 | +0,40 | +0,47 | +0,45 | +0,17 | +0,72 | −0,47 | +0,19 | −0,05 |
| 10. Taquimiocardiopatía | −0,01 | +0,02 | −0,03 | +0,20 | +0,21 | +0,11 | +0,49 | −0,27 | 0 | −0,03 |
| 11. Descompensación por sal | −0,03 | −0,19 | −0,12 | +0,53 | +0,92 | −0,03 | +0,62 | −0,30 | 0 | +0,02 |
| 12. Cardiorrenal | −0,01 | −0,02 | −0,05 | +0,34 | +0,33 | +0,07 | +0,65 | −0,91 | +0,59 | −0,02 |
| 13. Control: sal alta | −0,01 | −0,18 | −0,02 | +0,10 | +0,26 | −0,11 | +0,12 | −0,09 | 0 | +0,04 |
| 14. Control: renal | 0 | −0,03 | +0,01 | +0,01 | +0,07 | −0,03 | +0,28 | −0,86 | +0,55 | 0 |
| 15. Control: edad | 0 | 0 | −0,01 | +0,07 | +0,04 | +0,03 | +0,14 | −0,08 | 0 | −0,01 |
| Sal muy baja (−1) | +0,02 | +0,18 | +0,07 | −0,04 | −0,25 | +0,17 | +0,08 | −0,22 | 0 | −0,07 |

Topes de escala (el aviso «tope de escala» sale desde 0,95): en el caso 3 el agua y el sodio corporales llegan a 1 (insuficiencia descompensada) y en el caso 11, el sodio. Son parte de la lección. Los demás casos equilibran.

**Parejas que el dibujo tiene que distinguir de un vistazo:**
- **1, 2 y 3 (la misma rueda en minutos, días y estable):** el ventrículo cada vez más grande (0,40 → 0,66 → 0,94) y vaciándose igual de poco; el pulmón cada vez más mojado; en el 3, la fibrosis y los edemas. El gasto baja poco más.
- **3 frente a 5 y 6 (FE reducida frente a conservada):** las dos con la aurícula tensa y el pulmón mojado. La reducida, ventrículo grande, pared fina con fibrosis y poco vaciado; la conservada, ventrículo algo pequeño, pared gruesa y buen vaciado.
- **4 frente a 3 (compensada frente a descompensada):** el 4 algo lleno y algo mojado, con buen gasto («caliente»); el 3, muy lleno, muy mojado y frío, con edemas a tope.
- **5 frente a 7 (hipertensión frente a estenosis):** las dos con pared gruesa. En la hipertensión las arterias están estrechas y la PAM alta; en la estenosis la válvula está estrecha y la PAM normal.
- **8 frente a 9 (la misma fibrilación en un corazón sano y en uno rígido):** en el sano, la aurícula tiembla y el pulmón apenas se moja; en el rígido, la presión de llenado se dispara (0,31 frente a 0,80).
- **13 frente a 11 (la misma sal en un corazón sano y en uno enfermo):** en el sano, algo de volumen y el pulmón seco; en el enfermo, edemas a tope y el pulmón muy mojado, con el gasto conservado.

### Lo que el modelo obliga a dibujar (doce reglas)

1. **El tamaño del ventrículo es la precarga**, y va de −0,26 (FE conservada con la sal muy baja) y −0,17 (fibrilación en un corazón sano) a +0,94 (caso 3). En la FE conservada es algo menor de lo normal (−0,12 a −0,15), no mayor: el dibujo no debe agrandarlo. La dilatación crónica entra también por la precarga: no hace falta otra propiedad para el tamaño.
2. **La presión de llenado vive en la aurícula izquierda** y no sigue al tamaño del ventrículo: 0,63 con el ventrículo pequeño del caso 5 y 0,10 con el ventrículo algo lleno del caso 13 (por debajo de 0,15 de precarga, el volumen casi no sube la presión). El dibujo tiene que poder enseñar «ventrículo normal o pequeño, aurícula tensa» y «ventrículo algo grande, aurícula normal».
3. **El grosor de la pared no es la rigidez sin más.** El caso 3 tiene rigidez 0,23 con la pared adelgazada, porque le llega del remodelado. Regla: **grosor = rigidez − 0,3 × remodelado, sin bajar de 0**; **fibrosis (trama) = remodelado**.
4. **La poscarga no se dibuja como vasoconstricción.** En los casos 1–3 la resistencia sube (0,44–0,50) y la poscarga se queda en 0,03, porque sigue a la PAM. Las arterias se dibujan con la resistencia; la válvula, con la rueda de estenosis; la poscarga solo se nota en la estenosis (0,90) y en la hipertensión (0,16).
5. **Perfil hemodinámico** (presión de llenado, gasto) de los 15 casos: 1 (0,34, −0,53), 2 (0,61, −0,50), 3 (0,90, −0,61), 4 (0,47, −0,08), 5 (0,63, −0,23), 6 (0,54, −0,19), 7 (0,60, −0,10), 8 (0,31, −0,12), 9 (0,80, −0,24), 10 (0,31, −0,09), 11 (0,78, +0,09), 12 (0,54, −0,05), 13 (0,10, +0,25), 14 (0,00, +0,06), 15 (0,12, −0,02). Tres avisos: (a) casi todo cae en «húmedo»: el eje de congestión tiene que separar bien 0,3, 0,5 y 0,8, porque la lección está en cuánto; (b) los casos 5 y 6 salen «fríos» por poco (−0,23 y −0,19) y el 8 queda «caliente» a 0,03 del corte (−0,12): el modelo no consigue el caso 6 «caliente» sin perder el gasto «↓↓» del caso 1, y la ficha dirá que el gasto en reposo de la FE conservada baja poco; (c) el punto cruza los cortes de forma continua: la etiqueta no debería saltar con una centésima (la franja de «límite»).
6. **«Seco y frío» existe**: con la sal muy baja en un corazón sano (presión de llenado 0,01, gasto −0,17: falta de volumen) y, cuando lleguen los fármacos, con el diurético de más. El plano necesita los cuatro cuadrantes desde la primera versión.
7. **Venas y congestión sin líquido.** En minutos el volumen extracelular es 0 y aun así la precarga del caso 1 es 0,40 y la presión de llenado 0,34: viene del ventrículo que se vacía peor y de la venoconstricción (simpático 0,48). Si la vista dibuja el calibre de las venas, sale del simpático, no del volumen; los edemas, del volumen extracelular.
8. **La presión venosa casi repite a la presión de llenado**, más baja: 0,58 frente a 0,90 en el caso 3, 0,10 frente a 0,10 en el 13. Los edemas se enseñan con el volumen extracelular, no con ella (en el caso 1 la presión venosa es 0,18 y no hay edemas).
9. **La filtración (TFG) baja en casi todos los casos y la creatinina no**: caso 4, TFG −0,29 y creatinina 0,00; caso 5, −0,37 y 0,07. Si la vista o la lista enseñan la TFG, hay que explicar que la creatinina tarda en subir.
10. **Avisos de tope.** Solo los declaran los casos 3 (agua y sodio) y 11 (sodio). Con el daño entre 0,55 y 0,6 el sodio llega al tope con las neurohormonas casi en reposo; con el daño en 0,4 y la estenosis en 0,5, también. La vista tiene que poder enseñar «edemas a tope» con el perfil «caliente» (caso 11: volumen extracelular 0,92, gasto +0,09).
11. **Rendimiento.** Cerca del salto entre compensada y descompensada el motor tarda más: unas 8 700 iteraciones con el daño en 0,55 y 8 000 en el caso 11 (los demás casos, menos de 2 200). Al arrastrar una rueda en el móvil, simular al soltar o con un retardo, no en cada movimiento; la animación no debe esperar al resultado para seguir latiendo.
12. **«Días» es la escala peor resuelta**: sus valores dependen algo de parámetros numéricos del motor. No enseñar en la vista diferencias finas entre «días» y «estado estable».

### Entregables

1. **`CorazonMain.dc.html`:** pantalla horizontal completa en tema Retro con el caso 2 («La compensación», días).
2. **`CorazonMovil.dc.html`:** la misma pantalla en el móvil (390 a 412 px), con el caso 3.
3. **`CorazonVista.dc.html`:** solo la vista y el indicador, en los estados de la tabla (al menos: normal, 1, 2, 3, 4, 5, 7, 8, 9, 11, 13 y la sal muy baja), uno junto a otro, en Retro y en Clásico.
4. **`CorazonPerfil.dc.html`:** el indicador del perfil hemodinámico solo, con los 15 casos y la sal muy baja como puntos, la franja de «límite» y la versión del móvil.
5. **`CorazonFicha.dc.html`:** la ficha de un mecanismo nuevo («Precarga» o «Remodelado del ventrículo»), con su animación.
6. **Una tabla «valor del modelo → propiedad visual»:** qué valor mueve cada elemento, con qué fórmula (por ejemplo, «radio de la cavidad = 40 · (1 + 0,35 · precarga)»), qué se anima y con qué periodo, y las coordenadas del viewBox. Es lo que se programará después. Ids del modelo, por si sirven: `precarga`, `fevi`, `rigidezVentricular`, `remodelado`, `presionLlenado`, `presionVenosa`, `gc`, `fc`, `poscarga`, `rvp`, `pam`, `vec`, `simpatico`, `estenosisAortica` y `fibrilacionAuricular` (ruedas).

### Lo que no hace falta

- No rediseñes los componentes que ya existen (mandos, ventanas, analítica, ficha, avisos), salvo para colocarlos.
- No escribas textos docentes definitivos ni cifras en mmHg o mL: los textos son provisionales y los revisa otra persona, y el modelo no da unidades.
- No añadas fármacos, ejercicio, escala «Horas» ni modo reto: llegan en fases posteriores (deja sitio en la cabecera).
- No dibujes el corazón derecho con detalle: el modelo no lo separa (la presión venosa resume la congestión sistémica).

### Preguntas que quiero que respondas con el diseño

1. ¿Cómo se leen a la vez el tamaño del ventrículo (precarga) y su vaciado (FEVI), para que la FE reducida y la conservada se distingan sin leer números?
2. ¿Cómo se ve que la presión de llenado vive en la aurícula y el pulmón y no en el tamaño del ventrículo (casos 5 y 13)?
3. ¿Qué forma tiene el indicador del perfil, cómo se resuelve la franja de «límite» y qué enseña además del cuadrante?
4. ¿Cómo se distingue la fibrilación auricular (la aurícula que tiembla y el latido irregular) sin que la animación canse ni dependa solo del movimiento (con la pausa o con `prefers-reduced-motion`)?
5. ¿Las venas y los tobillos caben en la vista del móvil, o se quedan en las ventanas de salida?
