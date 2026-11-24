# Encargo para el modo diseño de claude.ai: fase N4 de la natremia

24 nov 2026 · Para pegar en el modo diseño de claude.ai. Todo lo que va a partir de «Encargo» es el texto que hay que pegar. Las notas de este primer apartado son para Edu.

## Notas para Edu

- **Dónde:** claude.ai, modo diseño, en una conversación nueva. Copia el texto desde «Encargo» hasta el final.
- **Qué adjuntar, si puedes:** los cuatro archivos del prototipo de la hipertensión (`docs/prototipo/Main.dc.html`, `Movil.dc.html`, `Ficha.dc.html` y `Avisos.dc.html`) y una captura de la app actual en el móvil y en la pantalla externa. El encargo se sostiene solo, pero con el prototipo el diseño saldrá más parecido.
- **Qué te tiene que devolver:** los archivos `.dc.html` del apartado «Entregables» y la tabla «valor del modelo → propiedad visual».
- **Después:** pásame los archivos (o el enlace al lienzo) al empezar la N5. Se guardan en `docs/natremia/prototipo/` y una sesión con Opus 5.5 los programa. Los textos que salgan del diseño son provisionales: los revisa Fable 5.2 en la N5.

---

## Encargo

### Qué es Radiostasis

Radiostasis es un simulador web docente de fisiología para estudiantes y profesionales sanitarios (sobre todo de fisioterapia). El usuario gira «ruedas» de causa (por ejemplo, «Secreción de ADH autónoma») y ve cómo responden los mecanismos, las salidas y la analítica. Ya existe un primer tema, la hipertensión arterial, con su diseño cerrado. Ahora hay un segundo tema, la **natremia** (el sodio en sangre). Su modelo ya está programado y calibrado. Falta su **vista**: el dibujo central que enseña lo que pasa dentro del cuerpo.

Tu trabajo: **diseñar la pantalla del tema natremia, sobre todo su vista central**. El resto de la interfaz (cabecera, mandos, ventanas de los mecanismos, analítica, fichas, temas visuales) se reutiliza tal cual del tema de hipertensión. Idioma: español de España, frases cortas.

### La idea central que la vista tiene que enseñar

**La natremia es una concentración.** Depende del agua del cuerpo tanto como del sodio. Por eso el modelo separa dos balances, el del **agua** y el del **sodio**, y la natremia sale de los dos. El volumen (los edemas, la falta de volumen) va por otro lado. Las lecciones que el dibujo tiene que hacer visibles:

1. **Concentración no es cantidad.** Se puede tener el sodio bajo en sangre con el sodio del cuerpo normal o incluso alto. Lo que sobra es agua.
2. **Deshidratación no es lo mismo que falta de volumen.** Si falta agua, el sodio sube y el agua sale de las células. Si se pierde sodio con su agua (vómitos, diarrea), se vacía el espacio fuera de las células.
3. **Volumen extracelular no es lo mismo que volumen circulante efectivo.** En la insuficiencia cardíaca o la cirrosis sobra líquido (edemas), pero las arterias están poco llenas y el riñón «cree» que falta volumen.
4. **Las células del cerebro se hinchan con el sodio bajo y se encogen con el sodio alto.** Con el tiempo se adaptan: pierden o ganan unos solutos (osmolitos) y recuperan su volumen. Por eso la hiponatremia que se instaura deprisa es más peligrosa que la crónica.
5. **En la hiperglucemia el sodio baja pero la osmolaridad sube.** La glucosa saca agua de las células y diluye el sodio.
6. **Lo «normal» puede ser anormal.** Con la osmolaridad baja, una ADH o una orina «normales» son inadecuadas: deberían estar muy bajas.

### Sistema visual que hay que respetar

**Principio:** lo que se toca es de metal; lo que se lee está iluminado. Las causas son mandos redondos que gira el usuario. Los mecanismos y las salidas son «ventanas de sintonía» que se leen y se mueven solas.

**Tema Retro (por defecto):**
- Fondo `#1C1916`, superficie `#26221E`, línea `#3A342E`.
- Texto `#EDE6D6`, secundario `#CFC6B6` y `#A89F91`.
- Acento cuando algo sube `#F2B544` (ámbar) y cuando baja `#6FA8DC` (azul).
- Panel de causas de madera de nogal: `repeating-linear-gradient(92deg, #5A3420 0, #6B3F26 7px, #4E2C1A 13px, #633923 21px)`, marco `#3A2114`.
- Mandos de latón: radial `#F6E3A6 → #C9A24A → #7E5E22`. Placa con el nombre en degradado `#F3E7C6 → #DCC99A`, borde `#A88A48`, texto `#2B1E0A`.
- Ventanas de sintonía de cristal ámbar: radial `#FFE7B0 → #E0A63E`, tinta `#3A2410`, aguja `#1C1916`, marco `#2B211B`.

**Tema Clásico:** los mismos colores, sin madera. Mandos de baquelita (`#F7F1E3 → #D9CFBB → #A99D85`) y mecanismos como vúmetros semicirculares (medio anillo azul a la izquierda y ámbar a la derecha). La vista tiene que funcionar en los dos temas.

**Tipografía:** IBM Plex Sans Condensed para el texto e IBM Plex Mono para valores y flechas.

**Componentes que ya existen** (no hay que rediseñarlos, solo colocarlos):
- **Mando de causa:** recorrido de 270°, 11 marcas, extremos rotulados («0 / 1», «− / +», «nulo / libre»), arco de valor ámbar o azul y placa con nombre y valor.
- **Ventana de sintonía:** escala horizontal de −1 a +1, nombre dentro, flecha a la derecha («↓↓ ↓ = ↑ ↑↑») y aguja. Es un botón: abre la ficha del mecanismo.
- **Panel de analítica:** 8 valores en rejilla de 4, estilo informe en papel crema.
- **Ficha:** hoja con «Qué es», «La mueven», «Mueve a» y una animación.

**Accesibilidad:** objetivos táctiles de 44 px como mínimo; contraste de texto 4,5:1. Nunca distinguir subir y bajar solo por color: siempre también la flecha y la posición. Botón de pausa para las animaciones, que además se detienen con `prefers-reduced-motion`.

### Distribución de la pantalla

**Pantalla horizontal** (pantalla externa, página fluida), en tres columnas:

1. **Cabecera:** título «Natremia», selector de caso, interruptor de escala de tiempo (Minutos · Días · Estado estable), «Modo reto» y «Restablecer».
2. **Causas** (columna izquierda): 11 mandos en rejilla de 3:
   - Acceso al agua (nulo → libre)
   - Polidipsia primaria
   - Ingesta de sal (baja → alta)
   - Secreción de ADH autónoma (diabetes insípida central → SIADH)
   - Diabetes insípida nefrogénica
   - Pérdidas digestivas
   - Insuficiencia cardíaca o cirrosis
   - Insuficiencia suprarrenal primaria
   - Hiperglucemia
   - Edad (joven → mayor)
   - Dieta pobre en solutos
3. **Centro:** la **vista nueva** (ver abajo), con su botón de pausa. Debajo, en lugar del dial de presión de la hipertensión, **un indicador principal de la natremia** (propón tú la forma: puede ser un dial con zonas «Hiponatremia · Normal · Hipernatremia») y las salidas como ventanas anchas:
   - Agua corporal total
   - Sodio corporal
   - Volumen extracelular
   - Volumen de las células del cerebro
4. **Mecanismos** (columna derecha): 15 ventanas de sintonía agrupadas. Propuesta de grupos (puedes mejorarla):
   - **Osmorregulación:** osmolaridad plasmática efectiva, ADH, sed, reabsorción de agua, diuresis.
   - **Volumen y hormonas:** volumen circulante efectivo, renina, angiotensina II, aldosterona, actividad mineralocorticoide, actividad simpática.
   - **Riñón:** perfusión renal, filtración glomerular (TFG), reabsorción tubular de Na.
   - **Cerebro:** osmolitos cerebrales.
5. **Pie:** panel de analítica (natremia, osmolaridad plasmática, osmolaridad urinaria, sodio urinario, potasio, creatinina, diuresis, renina; la glucemia la refleja la rueda de hiperglucemia) y la tarjeta «Qué mirar en este caso».

**Móvil (390 px de ancho):** cabecera compacta, selector de caso, interruptor de tiempo, la vista en una franja (con la célula del cerebro visible), el indicador de natremia pequeño con las salidas, y pestañas «Causas · Mecanismos · Analítica» (causas en rejilla de 4 mandos de 72 px). «Qué mirar» como barra fija al pie. En el tema de hipertensión, la vista y el dial quedan fijos arriba al bajar si caben; aquí igual.

### La vista nueva: compartimentos y célula del cerebro

Propuesta de partida. Mejórala si encuentras algo más claro, pero conserva las lecciones de arriba.

- **Tres compartimentos de agua, uno junto a otro:** **célula** (dentro de las células, unos dos tercios del agua del cuerpo), **intersticio** (el líquido entre las células) y **vaso** (el plasma dentro de una arteria). Intersticio y vaso juntos son el volumen extracelular.
- **Sodio como partículas** en el intersticio y el vaso. Lo que el ojo tiene que leer es la **densidad** (la natremia), no el número de partículas (el sodio corporal). Con más agua y el mismo sodio, las partículas se separan.
- **Glucosa** como partículas de otra forma y otro color en el extracelular (solo con hiperglucemia).
- **El vaso se llena según el volumen circulante efectivo**, no según el volumen extracelular. En la insuficiencia cardíaca el intersticio se hincha (edema) y el vaso se ve poco lleno.
- **Una célula del cerebro** (un astrocito o una neurona), aparte y bien visible, que **se hincha o se encoge** con el volumen de las células del cerebro. Dentro, los **osmolitos** como puntos que se van o se acumulan (solo cambian en «estado estable»: es la adaptación).
- **Movimientos de agua:** entrada por la bebida (sed, polidipsia), salida por la orina (diuresis) y por el tubo digestivo (pérdidas). Y paso de agua entre la célula y el extracelular cuando cambia la osmolaridad.
- **Opcional:** una gota o un vaso de orina cuyo color va de diluida a concentrada (osmolaridad urinaria). Valora si suma o si satura.

Cada elemento tiene que poder programarse en SVG a partir de un valor del modelo entre −1 y +1, con 0 = normal. Nada de imágenes de mapa de bits.

### Estados para dibujar

Valores reales del modelo calibrado. «Días» es la fase en que el cambio está recién instaurado (el cerebro aún no se ha adaptado); «estado estable» es la fase crónica (ya adaptado).

| Estado | Agua corporal | Sodio corporal | Vol. extracelular | Vol. circulante efectivo | Natremia | Osmolaridad | Células del cerebro | Osmolitos | ADH | Sed | Diuresis | Osm. urinaria |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Normal | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| SIADH, días | +0,38 | −0,03 | +0,14 | +0,11 | −0,46 | −0,48 | **+0,75** | 0 | +1 | −0,43 | −0,78 | +0,65 |
| SIADH, estable | +0,41 | −0,17 | 0 | 0 | −0,58 | −0,57 | +0,24 | −0,57 | +1 | −0,45 | −0,39 | +0,30 |
| Diabetes insípida sin agua, días | −1 | +0,12 | −0,33 | −0,25 | +0,87 | +0,75 | −0,59 | 0 | −1 | +0,99 | +0,61 | −0,65 |
| Vómitos o diarrea, estable | −0,18 | −0,71 | −0,73 | −0,51 | −0,46 | −0,47 | +0,17 | −0,49 | +0,20 | +0,03 | −0,37 | +0,22 |
| Insuficiencia cardíaca o cirrosis, estable | +1 | +1 | +0,93 | −0,46 | −0,21 | −0,23 | +0,06 | −0,25 | +0,20 | +0,20 | −0,37 | +0,23 |
| Hiperglucemia, minutos | 0 | 0 | 0 | 0 | −0,41 | **+0,40** | −0,35 | 0 | +0,36 | +0,84 | −0,49 | +0,37 |
| Falta de agua, días | −0,92 | +0,09 | −0,32 | −0,24 | +0,83 | +0,73 | −0,58 | 0 | +0,66 | +0,98 | −0,72 | +0,55 |
| Dieta alta en sal, estable | +0,11 | +0,23 | +0,31 | +0,24 | +0,09 | +0,10 | +0,02 | +0,12 | +0,08 | +0,19 | +0,16 | −0,14 |

Parejas que el dibujo tiene que distinguir de un vistazo:
- **SIADH frente a insuficiencia cardíaca:** las dos tienen el sodio bajo y la ADH alta. En una el extracelular es normal; en la otra hay edemas y el vaso está poco lleno.
- **Vómitos frente a falta de agua:** en los vómitos se vacía el extracelular y el sodio baja; en la falta de agua se vacía sobre todo la célula y el sodio sube.
- **SIADH en días frente a estable:** la misma natremia, pero la célula del cerebro hinchada en días y casi normal en estable (sin osmolitos).
- **Hiperglucemia:** sodio bajo con osmolaridad alta y la célula encogida.

### Entregables

1. **`NatremiaMain.dc.html`:** pantalla horizontal completa en tema Retro con el caso «SIADH» en días.
2. **`NatremiaMovil.dc.html`:** la misma pantalla en el móvil (390 px).
3. **`NatremiaVista.dc.html`:** solo la vista, en los nueve estados de la tabla, uno junto a otro, en Retro y en Clásico.
4. **`NatremiaFicha.dc.html`:** la ficha de un mecanismo nuevo («Volumen circulante efectivo» u «Osmolitos cerebrales»), con su animación.
5. **Una tabla «valor del modelo → propiedad visual»:** qué valor mueve cada elemento, con qué fórmula (por ejemplo, «radio de la célula = 30 · (1 + 0,25 · volumen de las células del cerebro)»), qué se anima y con qué periodo. Es lo que se programará después.

### Lo que no hace falta

- No rediseñes los componentes que ya existen (mandos, ventanas, analítica, ficha, avisos), salvo para colocarlos.
- No escribas textos docentes definitivos ni cifras en mmol/L: los textos son provisionales y los revisa otra persona, y el modelo no da mmol/L.
- No añadas fármacos, ejercicio ni modo reto: llegan en fases posteriores.

### Preguntas que quiero que respondas con el diseño

1. ¿Qué forma tiene el indicador principal de la natremia y qué enseña además de la flecha?
2. ¿Cómo se ve a la vez la diferencia entre volumen extracelular y volumen circulante efectivo sin que el dibujo se lea mal?
3. ¿La orina va dentro de la vista o se queda en el panel de analítica?
4. ¿Cómo se nota en la célula del cerebro el paso de «días» a «estado estable» (la adaptación)?
