# Vista de la natremia (fase N4)

24 nov 2026 · Diseño hecho por Edu en el modo diseño de claude.ai, con el sistema de diseño «Radiostasis» y el encargo `docs/natremia/encargo-n4-diseno.md`.

- **Diseño (lienzo, privado de Edu):** https://claude.ai/code/artifact/4bcfbe42-53d2-4443-bb04-3e1a166b3832 («Radiostasis — Natremia»).
- **Sistema de diseño:** https://claude.ai/code/artifact/66ea3313-e7c3-4521-a056-c74ba275394a («Radiostasis»).
- **Pantallas del lienzo:** `NatremiaVista` (la vista en los nueve estados, Retro y Clásico), `NatremiaMain` (pantalla horizontal, SIADH en días), `NatremiaMovil` (móvil), `NatremiaFicha` (ficha de los osmolitos cerebrales) y `NatremiaTabla` (la tabla de abajo).

## Correcciones para la N5 (cotejo con el modelo, 24 nov 2026)

La tabla es del diseño y se copia tal cual más abajo. Al programarla hay que corregir dos cosas:

1. **Bebida.** En el modelo, el acceso al agua va de −1 (nulo) a 0 (libre); no de 0 a 1. Con la fórmula del diseño («ingesta = acceso · …») el acceso libre daría ingesta 0 y saldría siempre «sin agua». Además falta la **polidipsia** (relación 201), que también es bebida. Propuesta: que la ingesta salga de lo que el propio modelo mete en el agua corporal: la suma de los aportes de la 13 (sed, modulada por el acceso), la 201 (polidipsia) y la 67 (falta de acceso), con `aporteRelacion` del motor y normalizada. Así coincide con el modelo en todos los casos.
2. **Nivel de las células.** El diseño lo deriva de la osmolaridad (vIC = −osm). Vale, porque el modelo no tiene un nodo de agua intracelular. Pero en el SIADH en estado estable las células del dibujo siguen hinchadas, mientras que la del cerebro ya se ha adaptado. Es correcto (solo se modela la adaptación del cerebro), pero conviene que la ficha o «Qué mirar» lo diga, para que no parezca una contradicción. Texto para revisar con Fable 5.2 en la N5.

Lo demás encaja con el modelo:
- **Edema:** el volumen extracelular menos el circulante solo es grande en la insuficiencia cardíaca o la cirrosis (1); con la sal, los vómitos, el SIADH y la falta de agua sale 0.
- **Plasma:** sigue al volumen circulante efectivo (lección 3).
- **Sodio:** la densidad sigue a la natremia (lección 1).
- **Agua célula ↔ extracelular:** quieta en estado estable.
- **Astrocito y osmolitos:** responden según la escala de tiempo (lección 4).
- **Dial:** dos agujas, natremia y osmolaridad (lección 5).

---

## Valor del modelo → propiedad visual (tabla del diseño)

Todos los valores van de −1 a +1, con 0 = normal. «recorte(x; a a b)» limita x a ese intervalo (por defecto, de −1 a +1). Coordenadas en el viewBox de la vista (800 × 380).

## Depósitos de agua (alto 180 px, de y = 70 a y = 250; lo normal al 60 %, y = 142)

| Elemento | Valor del modelo | Fórmula | Animación |
| --- | --- | --- | --- |
| Nivel de las células | Osmolaridad efectiva (derivado: vIC = −osm) | y = 250 − 108 · (1 + 0,55 · vIC) | — |
| Nivel del intersticio | Volumen extracelular y edema | vInt = recorte(VEC + 0,5 · edema); y = 250 − 108 · (1 + 0,55 · vInt) | — |
| Edema (ondas y chip «edema») | Vol. extracelular − vol. circulante efectivo | edema = recorte((VEC − VCE − 0,15) / 0,8; 0 a 1); opacidad de las ondas = edema; chip si edema > 0,05 | — |
| Nivel del plasma | Volumen circulante efectivo | y = 250 − 108 · (1 + 0,55 · VCE) | — |
| Fuga del vaso al intersticio | Edema | Visible si edema > 0,05 | Chevrones, 1,6 s |
| Línea discontinua (lo normal) | Ninguno (0) | y = 142 en los tres depósitos; círculo de r = 56 en el astrocito | — |

## Partículas

| Elemento | Valor del modelo | Fórmula | Animación |
| --- | --- | --- | --- |
| Sodio (puntos crema) | Natremia | Paso de la rejilla = 14 / √(1 + 0,8 · natremia) px, con desorden del 55 % del paso. La densidad es proporcional a 1 + 0,8 · natremia | — |
| Solutos de la célula (puntos grises) | Ninguno | 40 puntos fijos repartidos en el líquido de la célula: se apiñan si se encoge y se separan si se hincha | — |
| Glucosa (hexágonos huecos) | Rueda «Hiperglucemia» (0 a 1) | Número = redondeo(14 · g); uno de cada tres en el plasma | — |
| Sodio alrededor del astrocito | Natremia | La misma rejilla, dentro del cráneo y fuera de la célula | — |

## Agua que entra, sale y se mueve

| Elemento | Valor del modelo | Fórmula | Animación |
| --- | --- | --- | --- |
| Paso de agua célula ↔ extracelular | Osmolaridad efectiva y escala de tiempo | Visible si |osm| ≥ 0,15. Hacia fuera de la célula si osm > 0; hacia dentro si osm < 0 | Chevrones, 1,6 s; quietos en «Estado estable» |
| Bebida | Sed × acceso al agua | ingesta = acceso · recorte(0,5 + 0,5 · sed; 0 a 1). Con ingesta < 0,05, sin gotas y rótulo «sin agua» | Tres gotas desfasadas; periodo = 3,2 / (0,3 + 1,4 · ingesta) s |
| Orina: ritmo de las gotas | Diuresis | periodo = recorte(2,4 / (1 + 0,8 · diuresis); 0,9 a 8) s | Dos gotas desfasadas medio periodo |
| Orina: color y escala | Osmolaridad urinaria | t = (osmU + 1) / 2; color = mezcla de #F5EFCF (diluida) a #C47F1E (concentrada) según t; aguja en x = 500 + 88 · t | — |
| Pérdidas digestivas | Rueda «Pérdidas digestivas» | Visible si p > 0,05; las gotas llevan agua y sodio | periodo = 1,8 / (0,4 + p) s |

## Célula del cerebro

| Elemento | Valor del modelo | Fórmula | Animación |
| --- | --- | --- | --- |
| Radio del astrocito | Volumen de las células del cerebro | r = 56 · (1 + 0,3 · vol); brazos hasta r + 16 · r / 56 | — |
| Osmolitos dentro (rombos llenos) | Osmolitos cerebrales | n = redondeo(12 · (1 + o)), en huecos fijos a 0,5 r, 0,78 r y 0,64 r | — |
| Osmolitos soltados (rombos huecos) | Osmolitos cerebrales | n = 12 − dentro, si o < 0; fuera de la célula, abajo a la derecha, con el rótulo «soltados» | — |
| Agua que entra o sale del astrocito | Vol. células del cerebro y escala de tiempo | Visible si |vol| ≥ 0,15 y la escala no es «Estado estable»; hacia dentro si vol > 0 | Chevrones, 1,6 s |
| Chip de adaptación | Osmolitos y escala de tiempo | «adaptada · ha soltado osmolitos» (o «ha ganado») si |o| ≥ 0,15; «aún sin adaptar» (borde discontinuo) si no es estable y |vol| ≥ 0,15 | — |

## Indicador principal

| Elemento | Valor del modelo | Fórmula | Animación |
| --- | --- | --- | --- |
| Aguja de la natremia (gruesa) | Natremia | Giro = natremia · 135°; zona normal de −20° a +20° (|v| < 0,15) | Aguja, 0,45 s, ease-out |
| Aguja de la osmolaridad (fina, con bola) | Osmolaridad efectiva | Giro = osm · 135° | Aguja, 0,45 s, ease-out |
| Centro del dial | Agua corporal total y sodio corporal | «Agua ↑ · Na =» con Radiostasis.flecha(v) | — |

## Reglas comunes

- Todas las animaciones usan `animation-play-state` del botón de pausa común y se detienen con `prefers-reduced-motion`.
- En los dos temas el dibujo es el mismo. Solo cambian la ventana de la escala de la orina (cristal ámbar en Retro, esfera oscura en Clásico) y el borde del chip de adaptación.
- El nivel de las células no es un nodo del modelo: se deriva de la osmolaridad efectiva. Si el modelo puede dar el agua intracelular, conviene usarla.
- La entrada de bebida usa sed × acceso al agua. Si el modelo tiene un nodo de ingesta de agua, conviene usarlo.
