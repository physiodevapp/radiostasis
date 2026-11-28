# Vista de la insuficiencia cardíaca: «corazón» y perfil hemodinámico (fase IC4, diseño)

27 nov 2026 · Ronda de diseño del encargo `docs/insuficiencia-cardiaca/encargo-ic4-diseno.md`, con el sistema visual «Radiostasis» (colores, tipografía y componentes copiados del encargo y de los lienzos de la hipertensión y la natremia). **Programada en la IC5** (27 nov 2026) en `src/app/corazon/`, con las recomendaciones de las dudas 2–5. Los textos son provisionales y los revisa Fable 5.2 en la IC5.

## Dónde está el diseño

- **Artefacto de diseño: pendiente.** La sesión no pudo crear el artefacto de diseño de Claude: el permiso para publicarlo se denegó en el entorno (la publicación de un artefacto es una acción hacia fuera y necesita el visto bueno de Edu). En su lugar, el lienzo está en el repo como páginas HTML autónomas que se abren en cualquier navegador, sin el formato `.dc.html`. Si Edu quiere el artefacto, se publica tal cual desde una sesión con permiso (o se pasa a un artefacto «Design» con estas páginas como referencia) y se añade aquí el enlace.
- **Sistema de diseño:** https://claude.ai/code/artifact/66ea3313-e7c3-4521-a056-c74ba275394a («Radiostasis»). Referencias: el lienzo de la natremia (https://claude.ai/code/artifact/4bcfbe42-53d2-4443-bb04-3e1a166b3832) y el del sudor (https://claude.ai/artifact/TnyMaqSrpx1nNCarGneMGc), sin tocar.
- **Pantallas** (en `docs/insuficiencia-cardiaca/prototipo/`; equivalen a los entregables `Corazon*.dc.html` del encargo):
  - `CorazonMain.html`: pantalla horizontal en Retro con el caso 2 («La compensación», días). Probada a 1366 × 768 y a 1920.
  - `CorazonMovil.html`: cuatro móviles de 412 × 915: caso 3, caso 3 con la letra grande simulada (texto HTML × 1,3; el SVG no crece), caso 9 y la sal muy baja («cerca de caliente»).
  - `CorazonVista.html`: la vista y el indicador en doce estados (normal, 1, 2, 3, 4, 5, 7, 8, 9, 11, 13 y la sal muy baja), en Retro y en Clásico, con su botón de pausa.
  - `CorazonPerfil.html`: el perfil con los 15 casos y la sal muy baja como puntos, la franja de «límite», la estela del caso 1 y la versión del móvil.
  - `CorazonFicha.html`: la ficha de la «Precarga» con su animación (Frank-Starling), en escritorio y móvil.
  - `corazon.js`: el dibujo y el perfil como funciones de los valores del modelo (es la tabla de abajo hecha código: la IC5 lo porta a `calculo.ts` sin DOM y `vista.ts`). `comun.js`: mandos, ventanas y analítica solo para colocarlos. `datos.js`: valores del motor (IC3c) de los 15 casos y la sal muy baja en las tres escalas, con `simular(insuficienciaCardiaca, causas, escala)`; coinciden con las tablas del encargo.
- La tabla «valor del modelo → propiedad visual» está aquí, no en una pantalla del lienzo.

## Decisiones de diseño (respuestas a las preguntas del encargo)

1. **Tamaño y vaciado a la vez: dos contornos fijos y el latido encima.** El ventrículo, en corte y con la punta abajo a la izquierda, dibuja siempre tres contornos: la **cavidad llena** (línea crema continua, tamaño = precarga), **hasta dónde se vacía** (línea ámbar discontinua, de la FEVI) y el **tamaño normal** (punteado fino). El latido anima la cavidad de un contorno al otro, pero con la pausa o con `prefers-reduced-motion` los dos contornos siguen diciendo lo mismo. La banda entre la línea crema y la ámbar es lo que sale en cada latido: ancha en la FE conservada (casos 5 y 6), estrecha en la reducida (3). La pared conserva su área, así que en sístole engrosa, como un ventrículo de verdad.
2. **La presión de llenado vive en la aurícula y el pulmón.** La aurícula es un círculo propio, unido al ventrículo por la mitral: su radio, el grosor de su contorno y el color del contorno (ámbar desde 0,15, con el rótulo «tensa») siguen a la presión de llenado; un círculo punteado marca su tamaño normal. A su izquierda, el pulmón con nueve alvéolos que se llenan de líquido desde el corte de 0,15 (el mismo que el perfil). Así el caso 5 enseña un ventrículo algo pequeño de pared gruesa con la aurícula tensa y el pulmón mojado, y el 13 un ventrículo algo lleno con la aurícula normal y el pulmón seco.
3. **El perfil es un plano de cuatro cuadrantes con la etiqueta fuera del dibujo.** Ejes congestión (presión de llenado) → y perfusión (gasto) ↑, con los cortes de `perfil.ts`. La etiqueta del cuadrante, grande y en HTML (crece con la letra del navegador). **Franja de límite de ±0,03**, rayada en el plano: dentro, la etiqueta añade «cerca de frío», «cerca de húmedo», «cerca de caliente» o «cerca de seco». Con 0,03 caen dentro justo los casos dudosos: el 8 (gasto −0,12, «cerca de frío»), el 15 (presión de llenado 0,12, «cerca de húmedo») y la sal muy baja (gasto −0,17, «cerca de caliente»); el 6 (−0,19) queda fuera. **Además del cuadrante enseña**: cuánto húmedo (el eje lleva las bandas de la flecha «=», «↑», «↑↑», con una línea fina en 0,5), la cruz de lo normal en el origen, la **estela** de minutos → días → estado estable con las mismas causas (puntos huecos M y D, punto lleno en la escala elegida) y una muesca «›» si el punto se sale del plano.
4. **Fibrilación auricular: forma, no solo movimiento.** Con la rueda desde 0,15 la aurícula no se contrae: su contorno pasa a ser **dentado** (ondulación fina de amplitud 1,2 + 1,8 · rueda, dibujada en el trazado) y tiembla (desplazamiento de menos de 1 px cada 0,17 s). El rótulo dice «fibrila: no se contrae». El latido del ventrículo se hace **irregular** (seis latidos por ciclo con intervalos 0,7–1,4 veces el periodo). Y una **tira de ritmo** estática, bajo la aorta, enseña el ritmo sin animación: regular y con onda P sin fibrilación; con ella, sin onda P, línea de base temblorosa e intervalos desiguales, y el rótulo «Ritmo ↑↑ · irregular». Con la pausa o con `prefers-reduced-motion` quedan el contorno dentado, la tira y el rótulo. El temblor es pequeño y rápido para no cansar.
5. **Venas y tobillos en el móvil: no caben.** *(Corregida en la IC9: ver «Correcciones de la IC9»; desde entonces el móvil lo enseña todo en una segunda franja.)* En escritorio la vista es un circuito: pulmón → aurícula → ventrículo → válvula → aorta y arterias → tejidos → pierna (edema de los tobillos) → venas → corazón derecho resumido (un bloque sin detalle) con la **columna de la yugular** (presión venosa; la clínica la mira así). En el móvil la vista se recorta (viewBox `8 20 452 352`) a pulmón, aurícula, ventrículo, válvula y el arranque de la aorta, como pide el encargo; las venas y los tobillos se quedan en la lista de salidas que va junto al perfil, y un chip «edemas ↑» en la esquina inferior derecha de la vista sale con el edema (> 0,05).

### Otras decisiones

6. **Sin riñón en la vista.** Saturaría el móvil y ya está en las ventanas de «Riñón y agua» y en la analítica. La lección 6 («el riñón cree que falta volumen») va en «Qué mirar» y en la ficha del volumen circulante efectivo.
7. **Poscarga sin elemento propio (regla 4).** Las arterias se estrechan con la resistencia (casos 1–3: arterias ↑ con la presión «=», que es la lección 5); la válvula se cierra con la rueda de estenosis (caso 7: válvula estrecha, chorro fino, arterias normales); la poscarga solo se nota por la pared gruesa (que viene de la rigidez) y por la PAM.
8. **Grosor de la pared con un adelgazamiento por remodelado.** La regla 3 da grosor = rigidez − 0,3 · remodelado, sin bajar de 0. Para que el caso 3 se lea «pared fina con fibrosis» y no solo «pared normal», el grosor dibujado resta además un 25 % del remodelado (en el 3, la pared queda en 9,7 frente a 12). La trama de fibrosis (pequeños zigzag crema dentro de la pared) es el remodelado.
9. **Edemas desde el volumen extracelular, con el mismo corte que la natremia** (edema = (vec − 0,15) / 0,8). Caso 1, sin edemas (vec 0); 2, algo; 3 y 11, a tope, con la fóvea dibujada (> 0,3). El caso 11 enseña «edemas a tope con el perfil caliente» (regla 10).
10. **Calibre de las venas del simpático (regla 7)**, no del volumen; la yugular, de la presión venosa (regla 8).
11. **Temas:** el dibujo es el mismo en Retro y en Clásico (es fisiología, no un mando); solo cambian el marco de las ventanas y los mandos que lo rodean.
12. **Rendimiento (regla 11):** el latido es CSS (o Web Animations) y no depende del motor; al arrastrar una rueda se simula al soltar (o con un retardo de unos 150 ms) y la vista solo cambia de propiedades. La estela necesita las otras dos escalas: se calculan al soltar, nunca al arrastrar.
13. **«Días» (regla 12):** la estela marca M, D y E sin cifras; nada en la vista distingue diferencias finas entre días y estado estable.

## Valor del modelo → propiedad visual

Valores de −1 a +1, con 0 = normal (rigidez, remodelado y las ruedas de estenosis y fibrilación, de 0 a 1). «recorte(x; a a b)» limita x a ese intervalo (por defecto, de −1 a +1). Coordenadas en el viewBox de la vista, **800 × 380**; el móvil usa las mismas con el viewBox `8 20 452 352` y rótulos mayores. Flechas con los umbrales de siempre (0,15 y 0,5).

### Ventrículo izquierdo

Centro (298, 258), girado 24° (la punta abajo a la izquierda, la base arriba a la derecha). Cavidad normal en diástole: elipse rx 34, ry 56.

| Elemento | Valor del modelo | Fórmula | Animación |
| --- | --- | --- | --- |
| Cavidad llena (tamaño) | `precarga` | k = 1 + 0,35 · precarga; rx = 34 · k, ry = 56 · k. Relleno `#3A1214`, contorno crema `#EDE6D6` 1,4 | Latido: escala de 1 a sSist y vuelta |
| Hasta dónde se vacía | `fevi` | fe = recorte(0,6 · (1 + 0,8 · fevi); 0,1 a 0,75) (fracción del área que sale); sSist = √(1 − fe). Elipse fija rx · sSist, ry · sSist, ámbar `#F2B544` 1,6, discontinua 4 3 | — (fija) |
| Tamaño normal | Ninguno | Elipse rx 34, ry 56, crema, punteada 2 4, opacidad 0,6 | — |
| Grosor de la pared | `rigidezVentricular`, `remodelado` | grosor = máx(0; rigidez − 0,3 · remodelado); g = máx(7; 12 · (1 + 1,2 · grosor − 0,25 · remodelado)). Pared: elipse rx + g, ry + g, `#8E3A34`, borde `#C98C80` | Latido: escala de 1 a sPared = √((rx · ry · sSist² + W) / ((rx + g)(ry + g))), con W = (rx + g)(ry + g) − rx · ry (la pared conserva su área y engrosa) |
| Fibrosis (trama) | `remodelado` | n = redondeo(14 · remodelado) zigzags crema `#E8DCC4` 1,6 en la mitad de la pared, en los ángulos k · 360/14 con el orden 0, 7, 3, 10, 5, 12, 1, 8, 4, 11, 6, 13, 2, 9 (se reparten parejos con pocos) | Con la pared |
| Base: válvulas | `precarga`, grosor | En coordenadas del ventrículo: (±0,4 · (rx + g), −0,917 · (ry + g)), girado 24°: + es la aórtica; −, la mitral. Siguen al tamaño | — |
| Rótulo | `precarga`, `fevi` | «Ventrículo · tamaño ↑↑ · vaciado ↓↓» en (176, 372), 13 px (móvil: «Ventrículo ↑↑ · vacía ↓↓» en (150, 362), 20 px) | — |

### Aurícula izquierda y pulmón

| Elemento | Valor del modelo | Fórmula | Animación |
| --- | --- | --- | --- |
| Aurícula: tamaño | `presionLlenado` | Centro (236, 104); rA = 30 · (1 + 0,3 · presionLlenado). Círculo punteado de r 30 (lo normal) | Sin fibrilación: contracción a 0,88 justo antes de cada latido del ventrículo (0,16 del periodo) |
| Aurícula: tensión | `presionLlenado` | Borde = 2 + 4 · máx(0; presionLlenado). Con presionLlenado ≥ 0,15: borde ámbar `#F2B544`, relleno `#7A2A2A` y rótulo «tensa»; si no, borde `#C98C80`, relleno `#5E2526` y «presión normal» | — |
| Aurícula: fibrilación | Rueda `fibrilacionAuricular` | Con la rueda ≥ 0,15: contorno dentado de 56 puntos, radio rA ± (1,2 + 1,8 · rueda) · (0,6 + 0,4 · sen(2,3 i)), alternando; rótulo «fibrila: no se contrae» (móvil: «fibrila») | Temblor: desplazamiento < 1 px, 0,17 s, lineal; sin contracción |
| Mitral | — | Trazo `#7A2A2A` de 18, de la aurícula a la base izquierda del ventrículo; se dibuja debajo de los dos | — |
| Pulmón | — | Lóbulo en x 22–178, y 34–206, relleno `#2A1F1E`, borde `#B98A80` | — |
| Líquido en los alvéolos | `presionLlenado` | líquido = recorte((presionLlenado − 0,15) / 0,75; 0 a 1). Nueve alvéolos r 15 en (52 + 44c + 8·(f mod 2), 76 + 44f); nivel de alto 30 · líquido desde abajo, `#5B7D96` con superficie `#B9D3E0`. Por debajo de 0,15, seco (mismo corte que el perfil) | — |
| Rótulos | `presionLlenado` | «Pulmón ↑↑» (26, 24) y «líquido en los alvéolos» / «seco» (100, 222); «Aurícula ↑↑» (282, 40) y su estado (282, 54) | — |

### Válvula aórtica, aorta y arterias

| Elemento | Valor del modelo | Fórmula | Animación |
| --- | --- | --- | --- |
| Velos de la válvula | Rueda `estenosisAortica` | En la base derecha del ventrículo, girados 14°: apertura = 22 · (1 − 0,75 · rueda) (de 22 a 5,5). Dos trazos crema de 3,4 | — |
| Chorro | `gc` y apertura | Cuña ámbar: ancho en la válvula = 0,8 · apertura, largo = 70 · (1 + 0,7 · gc), a lo largo del arranque de la aorta | Aparece en la sístole de cada latido (opacidad y escala en x de 0,2 a 1) |
| Aorta | `pam` | `M v.x v.y+6 C v.x+14 v.y−70, v.x+40 64, v.x+112 64 H600` (v = válvula). Luz `#5A1A1C` de 22; pared `#C98C80` de 24 + 2 · (2,5 + 3 · máx(0; pam)) | — |
| Arterias | `rvp` | Dos ramas de (600, 64) a (690, 60) y (690, 110); calibre = 14 · (1 − 0,4 · rvp), pared + 4 | — |
| Tejidos | Ninguno | Caja (690, 44) 76 × 84 con capilares | — |
| Rótulos | `gc`, `rvp`, `pam` | «Gasto ↓↓» (454, 30) y «lo que sale por la válvula» (454, 44); «Arterias ↑» (596, 140) y «presión =» (596, 154); «válvula aórtica» junto a la válvula. En el móvil, ninguno: el gasto va en la lista junto al perfil | — |

### Venas, yugular y tobillos (en el móvil, desde la IC9, en la segunda franja)

| Elemento | Valor del modelo | Fórmula | Animación |
| --- | --- | --- | --- |
| Venas (calibre) | `simpatico` | Luz = 12 · (1 − 0,35 · recorte(simpatico; 0 a 1)) (venoconstricción, regla 7); pared + 6. Bajan de los tejidos (x 728) a la pierna y vuelven por y = 352 hasta el corazón derecho | — |
| Corazón derecho | Ninguno | Bloque (70, 236) 54 × 50 sin detalle, con la arteria pulmonar hacia el pulmón | — |
| Columna de la yugular | `presionVenosa` | Tubo (30, 194) 16 × 92; altura del líquido = recorte(34 · (1 + 1,5 · presionVenosa); 6 a 92), desde y = 286; línea discontinua de lo normal en y = 252 | — |
| Pierna y edema | `vec` | edema = recorte((vec − 0,15) / 0,8; 0 a 1); el tobillo se ensancha 12 · edema px por cada lado; ondas `#8FA9BD` con opacidad 0,4 + 0,6 · edema si edema > 0,05; fóvea (elipse 3,5 × 5) si edema > 0,3 | — |
| Chip del móvil | `vec` | *Quitado en la IC9:* el móvil enseña los tobillos | — |
| Rótulos | `presionVenosa`, `vec` | «Venas ↑» (20, 312) y «yugular» (20, 326); «Tobillos ↑↑» (718, 372) | — |

### Ritmo

| Elemento | Valor del modelo | Fórmula | Animación |
| --- | --- | --- | --- |
| Periodo del latido | `fc` | T = 0,92 / (1 + 0,6 · fc) s (0,92 normal; 0,62 con fc 0,8) | Ciclo de seis latidos de 6 · T s; cada latido: sístole en el 45 % de 0,55 · intervalo y vuelta |
| Irregularidad | Rueda `fibrilacionAuricular` | Con la rueda ≥ 0,15, intervalos 0,7 · 1,3 · 0,85 · 1,15 · 0,6 · 1,4 veces T (suman 6); sin ella, todos 1 | La misma |
| Tira de ritmo | `fc`, rueda | Caja (432, 296) 220 × 40; 3 s en 208 px; complejo en cada intervalo; onda P antes de cada uno sin fibrilación; con ella, sin P y línea de base dentada (±1,5 px cada 4 px). Trazo `#9FD3A8` 1,5 | — (estática) |
| Rótulo | `fc`, rueda | «Ritmo ↑↑ · irregular» (436, 290), 12 px | — |

### Indicador principal: perfil hemodinámico

viewBox 320 × 262 (móvil, 320 × 236). Plano de x 44 a 304 (congestión de −0,4 a 1) y de y 224 a 20 (perfusión de −0,8 a 0,4).

| Elemento | Valor del modelo | Fórmula | Animación |
| --- | --- | --- | --- |
| Punto | `presionLlenado`, `gc` | x = 44 + (recorte(c; −0,4 a 1) + 0,4) / 1,4 · 260; y = 224 − (recorte(g; −0,8 a 0,4) + 0,8) / 1,2 · 204. Ámbar r 8 con borde de fondo 2,5 (móvil: r 15, borde 4) | Desplazamiento 0,45 s, ease-out, como las agujas |
| Muesca de tope | Los mismos | Si el valor se sale del plano, «›» ámbar junto al punto, en el borde | — |
| Cortes | `CORTE_PERFIL` (0,15) | Líneas en x(0,15) e y(−0,15), `#A89F91` 1,5 (móvil 3) | — |
| Franja de límite | Ninguno | Rayado a 45° en x(0,15 ± 0,03) y en y(−0,15 ± 0,03). La etiqueta añade «cerca de…» si |c − 0,15| < 0,03 o |g + 0,15| < 0,03 | — |
| Cuadrantes | Ninguno | Fondos casi iguales (`#2A2620`, `#2E2A22`, `#30262A`, `#262A30`); en escritorio, nombres en las esquinas (10 px, versales); en el móvil, sin texto | — |
| Bandas de la flecha | Ninguno | «=», «↑», «↑↑» bajo el eje de congestión (con línea fina en 0,5) y «=», «↓», «↓↓» junto al de perfusión (en −0,5) | — |
| Lo normal | Ninguno | Cruz de 10 px en (0, 0) y «normal» | — |
| Estela | Las mismas causas en las otras escalas | Puntos huecos con su letra (M, D, E) unidos por una línea ámbar discontinua con punta hacia la escala elegida. Solo las escalas «anteriores» a la elegida (en «Días», M → D; en «Estado estable», M → D → E) | Aparece al soltar la rueda |
| Etiqueta (fuera del SVG) | `perfilHemodinamico` | Nombre del cuadrante (22 px en escritorio, 18 en el móvil) y, en la franja, «cerca de frío» (ámbar, en la línea de abajo). En el móvil, al lado: gasto, presión de llenado, presión venosa, volumen extracelular, PAM y resistencia con su flecha | — |

### Reglas comunes

- Todas las animaciones usan `animation-play-state` del botón de pausa común y se detienen con `prefers-reduced-motion`. Sin animación se ve: los dos contornos de la cavidad, la tira de ritmo, el contorno dentado de la aurícula y todos los rótulos.
- El latido nunca espera al motor.
- En pantallas anchas la vista no pasa de 880 px de ancho (centrada), para que el perfil y las salidas sigan a la vista en 1920 × 1080 sin bajar.
- Lo que hay que leer sí o sí (cuadrante, «cerca de…», salidas) va fuera del SVG; los rótulos del SVG son 13 px en escritorio y 17–20 px en el móvil (como en la natremia). Con `data-letra-grande`, las columnas laterales crecen (ya existe en `estilos.css`).

## Para programarlo en `src/app/` (IC5)

- **Tema:** `vista.central: 'corazon'` e `vista.indicador: 'perfil'` en `Tema.vista` de la insuficiencia cardíaca; `src/app/vistas.ts` elige `crearVistaCorazon` y `crearIndicadorPerfil`. Pasar el tema de `en-construccion.ts` al registro.
- **`src/app/corazon/calculo.ts` (sin DOM):** `calcularDibujo(valores, causas, escala)` con las fórmulas de arriba (está hecho en `prototipo/corazon.js`, `calcular`); las ruedas `estenosisAortica` y `fibrilacionAuricular` salen de las causas (son nodos `causa` con su valor en los valores del resultado). `descripcion` para el lector de pantalla (texto abajo). Exportar las constantes (`VI`, `AI`, `ALVEOLOS`, cortes).
- **`src/app/corazon/vista.ts`:** el SVG se crea una vez y `poner()` cambia atributos (como `natremia/vista.ts`). Orden de dibujo: venas, corazón derecho y yugular → pulmón → mitral y aorta → aurícula → ventrículo (pared, fibrosis, cavidad, contornos fijos) → velos y chorro → arterias, tejidos, pierna → tira de ritmo → rótulos. El latido irregular se programa con Web Animations (`element.animate` con `iterations: Infinity` y las seis fases); la pausa común lo para con `pause()` y `prefers-reduced-motion` no lo arranca. El recorte del móvil cambia el `viewBox` (como `natremia/vista.ts:265`).
- **Indicador `src/app/corazon/perfil.ts` de la app** (el del tema ya existe: `perfilHemodinamico`): el plano en SVG y la etiqueta en HTML. Añadir al tema la función pura de la franja (`cercaDelLimite(punto, 0.03)`) y su test (8, 15 y la sal muy baja dentro; 6 fuera). Al tocar el plano, la ficha del perfil.
- **Estela:** al soltar una rueda, `simular` en las escalas anteriores a la elegida (como mucho dos simulaciones más; con el daño entre 0,5 y 0,6 son lentas, regla 11: hacerlo después de pintar el resultado principal, con `requestIdleCallback` o un `setTimeout`).
- **«Qué muestra la vista»:** filas de `CorazonMain.html` (tamaño del ventrículo, vaciado, grosor de la pared, trama, aurícula y pulmón, chorro, arterias, yugular, tobillos, ritmo) con `deVista` y su flecha.
- **Tests que conviene añadir** (`tests/corazon-vista.test.ts`): el caso 3 con la cavidad mayor que el 2 y el 2 que el 1; el 5 con la cavidad menor que la normal y la pared más gruesa que el 3; sSist del 5 menor que la del 3 (se vacía más); el pulmón seco en el 13 y el 15 y con líquido en el 1; la aurícula tensa en el 5 y normal en el 13; sin edemas en el 1 y a tope en el 3 y el 11; la válvula estrecha solo en el 7; las arterias más estrechas en el 5 que en el 7; ritmo irregular en el 8, el 9 y el 10 (los tres llevan la rueda) y regular en el 1 y el 5; «cerca de…» en el 8, el 15 y la sal muy baja.
- **Capturas:** script como `scripts/capturas-n7-sudor.mjs` (móvil 412 × 915, escritorio 1366 × 768 y letra grande) en `docs/insuficiencia-cardiaca/capturas-ic5/`.

## Textos nuevos (provisionales, para Fable 5.2)

| Dónde | Texto |
| --- | --- |
| Rótulos de la vista (escritorio) | «Pulmón ↑↑» · «líquido en los alvéolos» / «seco» · «Aurícula ↑↑» · «tensa» / «presión normal» / «fibrila: no se contrae» · «Ventrículo · tamaño ↑↑ · vaciado ↓↓» · «válvula aórtica» · «Gasto ↓↓» · «lo que sale por la válvula» · «Arterias ↑» · «presión =» · «tejidos» · «Venas ↑» · «yugular» · «corazón derecho» · «Tobillos ↑↑» · «Ritmo ↑↑ · irregular» |
| Rótulos de la vista (móvil) | «Pulmón ↑↑» · «Aurícula ↑↑» · «tensa» / «normal» / «fibrila» · «Ventrículo ↑↑ · vacía ↓↓» · «edemas ↑↑» |
| Perfil | «Seco y caliente», «Húmedo y caliente», «Húmedo y frío», «Seco y frío» (ya en `perfil.ts`) · «cerca de frío», «cerca de caliente», «cerca de húmedo», «cerca de seco» · «Congestión (presión de llenado) →» · «Perfusión (gasto) →» · «normal» |
| «Qué muestra la vista» | «Tamaño del ventrículo · precarga» · «Cuánto se vacía (banda ámbar) · FEVI» · «Grosor de la pared · rigidez sin remodelado» · «Trama de la pared · remodelado» · «Aurícula y líquido en el pulmón · presión de llenado» · «Chorro de la válvula · gasto cardíaco» · «Calibre de las arterias · resistencia» · «Columna de la yugular · presión venosa» · «Edema de los tobillos · volumen extracelular» · «Ritmo · frecuencia cardíaca» |
| «Cómo leerla» (propuesta) | «El ventrículo, en corte. Línea continua: lo lleno que está al empezar el latido (precarga). Línea ámbar: hasta dónde se vacía (FEVI); la banda entre las dos es lo que sale en cada latido. Punteada: el tamaño normal. La presión de llenado se ve en la aurícula, que se tensa, y en el pulmón, que se moja; no en el tamaño del ventrículo. Con fibrilación auricular, la aurícula tiembla y el ritmo es irregular.» |
| «Qué mirar» del caso 2 (ejemplo) | «El riñón ya ha retenido. El ventrículo se ha llenado más que en minutos, pero se sigue vaciando igual de poco: el gasto apenas se recupera. Lo retenido se queda en la aurícula y el pulmón (húmedo y frío) y empiezan los edemas. La presión arterial se sostiene con las arterias cerradas.» |
| Ficha de la precarga | La de `CorazonFicha.html` («Qué es», texto de la animación, «La mueven», «Mueve a»); la animación: el ventrículo que se llena y dos curvas de Frank-Starling, sana y dañada (plana) |
| Ficha del perfil (pendiente) | Debe decir que en la clínica el perfil se estima con la exploración, no con un catéter, y que el gasto en reposo de la FE conservada baja poco (los casos 5 y 6 salen «fríos» por poco) |
| Lector de pantalla | «Ventrículo grande (precarga ↑↑), se vacía poco (FEVI ↓↓), con fibrosis. Aurícula tensa; pulmón con líquido (presión de llenado ↑↑). Gasto ↓↓, arterias estrechas, presión arterial =. Presión venosa ↑↑, edemas. Ritmo regular.» (generado, ver `calcular().aria`) |

## Dudas, con la recomendación

1. **El artefacto de diseño.** No se pudo publicar desde esta sesión. *Recomendación:* que Edu lo autorice en una sesión (o lo publique la coordinadora) si quiere verlo en claude.ai; para programar la IC5 basta con las páginas del repo, que se pueden abrir con la previsualización si se copian a `public/` temporalmente, o en cualquier navegador.
2. **Adelgazar la pared con el remodelado** (decisión 8) va un poco más allá de la regla 3 del encargo. *Recomendación:* mantenerlo; si Fable o Edu prefieren la regla tal cual, basta quitar el término −0,25 · remodelado.
3. **El corazón derecho y la yugular** en escritorio: el encargo pide no detallar el corazón derecho. Se dibuja un bloque sin detalle solo para cerrar el circuito y apoyar la columna de la yugular. *Recomendación:* mantenerlo; si estorba, quitar el bloque y dejar la yugular sola.
4. **Franja de ±0,03.** Recoge exactamente los tres casos dudosos. *Recomendación:* 0,03, como constante del tema junto a `CORTE_PERFIL`.
5. **Estela.** Cuesta hasta dos simulaciones más al soltar. *Recomendación:* sí, después de pintar el resultado; si en el Pixel 8 se nota, dejarla solo en escritorio.
6. **El caso 10** (taquimiocardiopatía) lleva la rueda de fibrilación: su ritmo es irregular. La tira de ritmo no distingue fibrilación de taquicardia sinusal más que por la onda P y la irregularidad; basta para el tema.

## Correcciones de la IC9 (28 nov 2026): el móvil entero y la leyenda del perfil

Edu probó la vista en su Pixel 8 y vio dos problemas: en el móvil solo se veían el pulmón, la aurícula, el ventrículo y el arranque de la aorta (la lista «Qué muestra la vista» nombraba lo que el alumno no veía), y en el plano del perfil no se entendían «M·D» ni la cruz «+».

### 1. Segunda franja del móvil (corrige la decisión 5)

- **Solución elegida:** el mismo SVG, con el recorte de arriba sin cambios (pulmón, aurícula, ventrículo, válvula, arranque de la aorta, x 8–460 e y 20–372) y, **debajo, una franja solo del móvil** con la circulación. `VIEWBOX_MOVIL` pasa de `8 20 452 352` a `8 20 452 652` (`CAJA_MOVIL`). Se descartaron el viewBox completo (800 de ancho en 412 px deja los rótulos en 10 px) y la disposición en vertical (habría que recolocar el corazón, que ya funcionaba).
- **Recorrido:** la aorta del recorte baja por el borde derecho (x 446) y entra en la franja (y 412); de ahí, las arterias a los tejidos (izquierda), la vena baja a la pierna y vuelve por abajo (y 648) hasta el corazón derecho y la columna de la yugular (derecha). En medio, la tira de ritmo. Coordenadas en `FRANJA_MOVIL` (`src/app/corazon/calculo.ts`).
- **Tabla «valor del modelo → propiedad visual» sin cambios:** los mismos valores y fórmulas que el escritorio (calibre de la aorta y las arterias, luz de las venas, altura de la yugular, edema, ritmo e irregularidad). La pierna, sus ondas y la fóvea son las del escritorio desplazadas (`<use>` con `translate(−650 304)`): cambian a la vez. La tira es la misma función (`tiraRitmo`) en 164 px.
- **Rótulos de la franja** (`ROTULOS_FRANJA`, 13–20 px): «Gasto ↓↓» y «lo que sale por la válvula», «Arterias ↑» y «presión =», «tejidos», «Ritmo ↑↑ · irregular», «Venas ↑» y «yugular», «corazón derecho», «Tobillos ↑↑». Un test comprueba que caben en el viewBox y no se pisan entre sí ni con las cajas (ancho estimado: 0,55 de la letra por carácter). Y1: ninguno nombra una causa («irregular» no es «fibrila»; el reto 5 sin corregir solo enseña la válvula estrecha).
- **El chip «edemas»** del móvil desaparece: ya se ven los tobillos.
- **Escritorio idéntico:** comprobado píxel a píxel con la build anterior, sin animaciones (`REDUCIR=1 node scripts/capturas-ic9.mjs`), en los casos 1, 2, 3, 9 y 13, el reto 5 y la ficha del perfil; la hipertensión y la natremia, también en el móvil.
- **Precio:** el dibujo del móvil pasa de unos 350 a unos 590 px de alto; el perfil queda más abajo (se llega con la etiqueta de la cabecera en la pantalla ancha y con la barra de «Qué mirar»).
- Latido, pausa y `prefers-reduced-motion`, como antes: la franja no tiene animación propia.

### 2. Leyenda del plano del perfil

- Bajo el plano, en HTML (crece con la letra del navegador), una línea con lo que sale: «+ normal», cada marca de la estela con su escala («M Minutos», «D Días»; si dos se funden, solo la marca fundida: «M·D Minutos y Días coinciden») y el punto lleno con la escala elegida («● Estado estable (la escala elegida)»). Función pura `leyendaPerfil` con tests.
- La ficha del perfil («Cómo se lee aquí») explica la cruz, el punto lleno y «M·D»; «Cómo leerla» de la vista ya no dice que la circulación sea solo de la pantalla ancha.

### Textos nuevos de la IC9 (revisados por Fable 5.2 en la IC9b)

Revisión en `revision-ic9-fable.md` (F1–F2, L1–L4, P1–P4, C1–C3 y B1), aplicada el 28 nov 2026. Así quedan:

| Dónde | Texto |
| --- | --- |
| Franja del móvil | «Gasto ↓↓» · «lo que sale por la válvula» · «Arterias ↑» · «presión =» · «tejidos» · «Ritmo ↑↑ · irregular» · «Venas ↑» · «yugular» · «corazón derecho» · «Tobillos ↑↑» (los mismos del escritorio; sin cambios) |
| Leyenda del perfil | «+ normal» · «M Minutos» · «D Días» · «● … (la escala elegida)» · «M·D Minutos y Días coinciden» (las letras fundidas no salen además sueltas; «H» no sale nunca: la estela no pasa por «Horas») |
| Ficha del perfil, «Cómo se lee aquí» (añadido) | «La cruz «+» es lo normal; el punto lleno, el perfil en la escala elegida. Las letras marcan dónde estaba el punto antes, con las mismas causas: «M» en minutos y «D» en días. Si dos marcas coinciden, se funden en una: «M·D» quiere decir que en minutos y en días el punto estaba en el mismo sitio. La leyenda de debajo del plano nombra las marcas que hay en cada momento.» |
| «Cómo leerla» (cambiado) | «Desde la aorta, la sangre va por las arterias (su calibre es la resistencia) a los tejidos y vuelve por las venas. La columna de la yugular es la presión venosa; los tobillos, los edemas; la tira de ritmo, la frecuencia. En el móvil, esta parte va debajo del corazón.» |

La barra de «Qué mirar» no tapa la leyenda en la app (B1): era la captura, y el script centra ya cada elemento antes de capturarlo.

Capturas antes (`capturas-ic9/antes/`) y después (`capturas-ic9/`): móvil 412 × 915, escritorio 1366 × 768 y escritorio con letra grande; casos 1, 2, 3, 9 (fibrilación) y 13, reto 5 sin corregir, ficha del perfil, natremia e hipertensión; por escena, la página, `-dibujo`, `-perfil` y `-ficha` (`node scripts/capturas-ic9.mjs <carpeta>`).

