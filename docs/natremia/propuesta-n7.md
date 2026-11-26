# Natremia — Fase N7: ejercicio (propuesta v0.1, borrador)

26 nov 2026 · Borrador de Opus 5.5, revisado por Fable 5.2 (`docs/natremia/revision-n7-fable.md`). **Edu aprobó el 26 nov 2026 las decisiones S1–S24 de Fable, todas con la opción principal, que prevalecen sobre este borrador donde lo corrigen** (relaciones 251–260, umbral de la 257, sudor al 27 %, casos y aviso). No hay código, datos ni tests: este documento es lo único que cambia. Entrada de la fase N7 (`propuesta-modelo.md`, «Alcance» y «Plan de fases»).

> **Depende de la N6**, que está completa en la rama `n6-tratamientos` y todavía no está en `main` (la rama `n7-ejercicio` ya la incluye). Todo lo que se cita de la N6 (escala «Horas», `simularHoras`, `src/fisiologia/tratamientos.ts`, `casos-tratamiento.ts`, relaciones 237–250, casos 15–36) está en esa rama. La N7b tendrá que construirse sobre la N6 fusionada.

## Resumen

La N7 añade **tres ruedas de ejercicio** (prueba de resistencia, bebida durante la prueba y calor), **un mecanismo nuevo** (sudor), **8 relaciones** (251–258), **9 casos** (37–45, más 2 opcionales) y **un aviso** (hiponatremia del ejercicio). Lo que quiere enseñar:

1. **La hiponatremia del ejercicio es sobre todo beber de más.** Se bebe por encima de lo que se pierde (sudor y orina) y el agua sobrante diluye el sodio. Un litro de agua de más baja la natremia lo mismo que perder 159 mmol de sodio y potasio (PMID 16180947); ganar peso durante la prueba es uno de los factores más ligados a ella (PMID 15829535).
2. **El riñón no puede eliminar el exceso durante el esfuerzo.** La ADH se libera por estímulos no osmóticos y no se frena aunque la osmolaridad baje; además llega menos sangre al riñón. Bebiendo lo mismo en reposo, el riñón lo elimina (PMID 32097926, 34867470, 11560078).
3. **El sudor es hipotónico: pierde más agua que sodio.** Sin beber, la natremia sube (hipernatremia leve, con más volumen perdido que sodio). Beber según la sed evita los dos extremos (PMID 31608304, 32097177, 32097926).
4. **El sodio del sudor pesa menos que el agua, pero cuenta.** Con mucho sudor y reponiendo solo con agua, el sodio perdido contribuye a la hiponatremia (PMID 32097926, 16180947); sigue mandando el agua.
5. **El tratamiento depende del mecanismo:** el salino 0,9 % no corrige la hiponatremia por sobrecarga de agua (como en el SIADH, caso 19); el hipertónico sí. Es una hiponatremia aguda: la célula del cerebro no está adaptada y no hay riesgo de desmielinización al corregirla (PMID 32097926, 16180947).

Lo que **no** cambia (requisito duro): ningún nodo, relación, intensidad ni valor de la hipertensión (`tests/instantanea.test.ts`, sin regenerar) y **ningún valor numérico de los casos 1–36 de la natremia**. Comprobado en un prototipo (apartado «Cómo lo he comprobado»): diferencia 0 en los 36 casos, en las cuatro escalas y con las dos partidas.

## Cómo lo he comprobado

Prototipo desechable fuera del repositorio (en el directorio temporal de la sesión), con el motor y el modelo de la rama `n6-tratamientos`. Dos cambios en una copia de `src/motor/motor.ts` (los del apartado «Motor»): «Horas» pone encima también los nodos de ejercicio, y un `modula` puede actuar solo por debajo de 0. Encima, los nodos y las relaciones 251–258 de este borrador. Los números entre paréntesis de los casos son valores del modelo (−1 a +1) con las intensidades de partida de la tabla de relaciones. **No es una calibración**: sirve para ver qué sale solo, qué no y dónde están los márgenes estrechos.

Las 37 frases de este documento se han cotejado con E-utilities de NCBI con la misma normalización que `scripts/cotejar.ts`: **37 de 37 están literalmente** en el resumen de PubMed (31) o en el texto completo de PubMed Central (6).

## Cómo encaja la sesión de ejercicio

### El problema

La sesión de la fase 5 (`simularSesion`) calcula el estado estable del paciente y, encima, la respuesta de minutos con los acumuladores congelados: la volemia no cambia en una sesión. Para la presión vale. Para la natremia no: la hiponatremia del ejercicio **es** agua que se acumula durante horas (beber más de lo que se pierde). Con los acumuladores congelados, beber de más no cambiaría nada.

### Tres opciones

| | A. Reutilizar «Horas» (recomendada) | B. Momento propio «Durante · Al terminar» | C. Las dos |
| --- | --- | --- | --- |
| Qué es | La prueba, la bebida y el calor son ruedas que «Horas» pone encima de la partida, como los tratamientos. La partida es el estado estable de la persona (crónica). Lo que se ve es el final de la prueba y las horas siguientes | Una sesión como la de la fase 5, pero integrando el agua y el sodio durante la prueba: «Durante» a mitad del horizonte y «Al terminar» al final. Un horizonte propio (`horizontePrueba`), que podría depender de la duración | B para la prueba y «Horas» para el tratamiento **después**: la partida del tratamiento es «Al terminar la prueba» |
| Motor | Mínimo: lo que «Horas» pone encima incluye los nodos de ejercicio (hoy solo `tipo: 'farmaco'`). Opcional: `modula` solo por debajo de 0 (relación 252) | Un segundo camino para `momento`: en un tema con `horizontePrueba`, la sesión integra los acumuladores (como `simularHoras`); sin él, la de siempre (la hipertensión) | B y una partida nueva para «Horas» que encadena prueba y tratamiento |
| Datos | Relaciones 251–258 con `tiempo` y `hasta` en «horas» (solo actúan en «Horas», como los sueros, R5 de la N6) | Las mismas, con `momento`; un parámetro más | Los de B |
| Interfaz | Pestaña «Ejercicio» con tres mandos «solo en Horas» (el mismo patrón que los sueros); sin selector de momento | Pestaña «Ejercicio» con el selector «Antes · Durante · Al terminar» de la fase 5 | La de B y una partida más en «Horas» |
| A favor | Reutiliza lo que ya existe y está probado (partida, horizonte, aviso, «solo en Horas», enlaces `t=horas`). La hipertensión no pasa nunca por «Horas» (no tiene `horizonteHoras`) | Se parece a lo que Edu ya conoce de la fase 5. La duración de la prueba podría alargar el horizonte: «más de 4 horas» es un factor de riesgo (PMID 15829535) | Es lo que pasa de verdad: primero la carrera, después el tratamiento en la carpa |
| En contra | El horizonte es fijo (las 24 horas de «Horas»): la duración de la prueba no alarga el tiempo de beber de más, solo pesa como intensidad. La prueba y un tratamiento se ponen a la vez (no se encadenan) | `momento` significaría cosas distintas en cada tema; un horizonte más que calibrar; la prueba y un tratamiento no pueden ir juntos | El motor más complejo de las tres; más casos que calibrar; otra opción en la cabecera |

**Recomendación: A** para la N7. Da las cinco lecciones con un cambio de motor de una línea y sin interfaz nueva salvo la pestaña. Si Edu quiere que la duración pese (lección «cuanto más larga, más riesgo») o encadenar prueba y tratamiento, B o C quedan para una subfase posterior (P2).

### Requisito: la hipertensión y los casos 1–36, idénticos

- **Hipertensión:** no tiene `horizonteHoras`, así que nunca entra en `simularHoras`; sus relaciones de ejercicio llevan `momento` y siguen en `simularSesion`, que no cambia. Las relaciones nuevas solo las importa la natremia. `tests/instantanea.test.ts` lo vigila sin regenerar.
- **Natremia, casos 1–36:** las ruedas nuevas valen 0 en ellos y sus relaciones (salvo la 252) son sumas desde una entrada a 0. La 252 multiplica la 13 por `1 + min(0, bebida)`, que con la bebida a 0 es 1. Prototipo: diferencia máxima 0 en los 36 casos, en minutos, horas, días y estado estable, con partida aguda y crónica.
- **Test nuevo** (N7b): con todas las ruedas de ejercicio a 0, cada caso 1–36 da exactamente lo mismo con y sin las relaciones 251–258 (como hizo Fable con la N6, «Cómo lo he comprobado»).

### Qué cambia (opción A)

| Dónde | Cambio |
| --- | --- |
| Motor (`src/motor/motor.ts`) | `tratamientos(modelo)` pasa a ser «lo que "Horas" pone encima»: nodos `farmaco` y `ejercicio`. Hoy la natremia no tiene nodos de ejercicio, así que nada cambia. Opcional: `modula` con `soloNegativo` (relación 252, P4) |
| Tipos (`src/motor/tipos.ts`) | `soloNegativo?: boolean` en `RelacionModula` (solo si se aprueba la 252 así) |
| Biblioteca común | 3 nodos de ejercicio y el mecanismo «sudor» en `src/fisiologia/ejercicio.ts` (o un archivo nuevo, `ejercicio-agua.ts`), relaciones 251–258 y 11 artículos nuevos en `bibliografia.ts` |
| Tema (`src/temas/natremia/`) | Importar los nodos y las relaciones; casos 37–45 en `casos-ejercicio.ts`; el aviso nuevo en `index.ts`; ajustes de calibración en `calibracion.ts` con su tabla en `docs/natremia/calibracion.md` |
| Interfaz | Pestaña «Ejercicio» (sale sola si el tema tiene mandos de ejercicio, `src/app/main.ts`), con mandos de cobre; hoy la natremia tiene `mandos.sesion` y `mandos.entrenamiento` vacíos. Hace falta una lista nueva (`mandos.prueba`) o una marca para que la placa y el chip no digan «Sesión» ni «Entreno» y no salga el selector de momento. Los tres mandos «solo en Horas» como los sueros (pastilla, mando apagado y nota fuera de «Horas»; girarlos pasa a «Horas» con partida crónica). Casos 37–45 como grupo «Ejercicio» en el selector |
| Vista | El dibujo de agua y sodio tiene el tubo de las pérdidas digestivas; hace falta una salida «sudor» (P10). Si no cabe sin rediseño, una ronda corta en el modo diseño de claude.ai |
| Fichas | 4 fichas nuevas (prueba, bebida, calor, sudor), con «En la consulta de fisioterapia», y «Qué mirar» de los casos 37–45. Textos revisados por Fable 5.2 |

## Nodos

| Código | Rueda o nodo | Tipo | Rango y etiquetas | Reutiliza |
| --- | --- | --- | --- | --- |
| E6 | Prueba de resistencia | `ejercicio`, entrada | 0–1: reposo · ultrarresistencia. Niveles (borrador): corta (10 km), media maratón, maratón, ultra o ironman. La rueda es la carga: duración por intensidad | Nuevo (P1: no reutiliza `sesionAerobica`) |
| E7 | Bebida durante la prueba | `ejercicio`, entrada | −1 a 1: nada · según la sed · mucho más de lo que pide la sed | Nuevo |
| E8 | Calor | `ejercicio`, entrada | 0–1: fresco · calor húmedo | Nuevo |
| M16 | Sudor | `mecanismo`, suma | −1 a 1 (0 = el sudor de reposo) | Nuevo |

**Por qué no se reutiliza la sesión aeróbica (E1) de la fase 5:** en la biblioteca común se comparte el nodo (qué es). E1 es la intensidad de una sesión de minutos con su momento; aquí la rueda es una prueba de horas, donde pesa más la duración que la intensidad (PMID 15829535). Sus relaciones (94–99) llevan `momento` y la natremia no las importaría. La alternativa (E1 con otro nombre en la natremia) está en P1.

**Nodos que ya existen y se usan:** `adh`, `sed`, `perfRenal` (con la 40 a la TFG y la 42 a la diuresis), `agua`, `sodio`, la relación 13 (sed → agua), la `edad` (233: el mayor nota menos la sed) y los tratamientos de la N6 (salino 0,9 % e hipertónico) para los casos 44 y 45.

## Relaciones (251–258)

Numeración desde la 251. Todas con `tiempo` y `hasta` en «horas» (solo actúan en «Horas», R5 de la N6). Intensidad = la de partida del prototipo; están en la escala de los sueros (calibradas para el horizonte de «Horas», no comparables con las demás). **Frase:** literal, cotejada el 26 nov 2026 (R = resumen de PubMed; TC = texto completo de PubMed Central).

| # | Relación | Signo | Intensidad de partida | PMID | Por qué |
| --- | --- | --- | --- | --- | --- |
| 251 | Bebida → Agua corporal | + | 0,8, solo por encima de 0 (`intensidadNegativa: 0`) | 16180947, 15829535, 28781178 | Lo que se bebe por encima de la sed entra como agua |
| 252 | Bebida ⊗ 13 (modula, solo por debajo de 0) | + | 1 | 29955376 | Sin beber, la sed no se traduce en agua (como el acceso al agua, 15). Necesita `soloNegativo` (P4) |
| 253 | Prueba → Sudor | + | 0,4 | 31608304, 28332116 | Más intensidad, más sudor |
| 254 | Calor → Sudor | + | 0,8 | 31608304, 32097177 | Más temperatura, más sudor |
| 255 | Sudor → Agua corporal | − | 3,5 | 28332116, 31608304 | El sudor pierde agua; la glándula no la ahorra aunque haya ADH |
| 256 | Sudor → Sodio corporal | − | 255 × 1,21 × 0,35 ≈ 1,48 | 31608304, 28332116, 16180947, 23099986 | Sudor hipotónico: unos 20–60 mmol/L frente a 140 del plasma. Con la convención isotónica (237 = 238 / 1,21), el sudor lleva un 35 % del sodio de una pérdida igual al plasma (P5) |
| 257 | Prueba → ADH | + | 2 (umbral a calibrar, P6) | 32097926, 34867470, 23099986 | ADH no osmótica durante el esfuerzo: no se frena aunque baje la osmolaridad |
| 258 | Prueba → Perfusión renal | − | 0,6 | 11560078, 29525855 | Durante el esfuerzo llega menos sangre al riñón y baja la diuresis (sigue por la 40 y la 42) |

**Supuestos para Edu: ninguno.** Las 8 relaciones tienen frase literal. Dos son débiles y lo digo para Fable:

- **252:** la frase (29955376) asocia la hipernatremia a beber menos durante la carrera; no dice que la sed «deje de traducirse» en agua. Es la misma idea que la 15 (acceso al agua), ya en el modelo.
- **256 (proporción):** la cifra 19–59 mmol/L (31608304) es de sudor de antebrazo a distintas intensidades, no de cuerpo entero. El 35 % es mío (≈ 50/140); va como parámetro a calibrar, igual que la 240 de la N6.

**Matiz de la 258 para Fable:** en 11560078 el aclaramiento de agua libre **sube** durante el ejercicio aunque la ADH esté alta: la antidiuresis del esfuerzo viene del simpático y la menor filtración, no de concentrar más la orina. Por eso la 258 va a la perfusión renal y no a la reabsorción de agua.

### Frases

| PMID | Frase literal | Dónde | Para |
| --- | --- | --- | --- |
| 32097926 | «Non-osmotic arginine vasopressin (AVP) remains the unifying pathogenic stimulus to abnormal renal water retention in acute symptomatic EAH.» | R | 257 |
| 34867470 | «Overdrinking and non-osmotic arginine vasopressin release are the main risk factors for exercise-associated hyponatremia (EAH) in ultra-marathon events.» | R | 251, 257 |
| 23099986 | «In the genesis of EAH seems to have a decisive role the inadequate secretion of AVP by non osmotic stimuli, including IL-6.» | R | 257 (inglés del resumen tal cual) |
| 23099986 | «The pathophysiological mechanisms include increased loss of sodium through sweating and excessive intake of hypotonic fluids during and after the sporting event.» | R | 251, 256 |
| 16180947 | «[Na+]p is very sensitive to DeltaTBW and moderately sensitive to DeltaE, and is modulated by TBW.» | R | 251 |
| 16180947 | «In each case, a loss of 159 mEq of sodium plus potassium (roughly equivalent to 1.5 teaspoons of table salt) would be required to produce the same effect as the net increase of 1 L water.» | R | Lección 1 |
| 16180947 | «Sports drinks will, if overconsumed, result in hyponatraemia.» | R | 251 |
| 16180947 | «The present review demonstrates why fluid overload predominates over electrolyte loss in the aetiology of exercise-associated hyponatraemia (EAH), and why the excretion of electrolyte-dilute urine is highly effective in correcting EAH (nonetheless, loss of sodium and potassium is significant in long events in warm weather).» | R | 256, lección 4 |
| 16180947 | «Administration of either a sports drink or normal (0.9%) saline increases fluid overload.» | R | Caso 44, aviso |
| 15829535 | «Considerable weight gain while running, a long racing time, and body-mass-index extremes were associated with hyponatremia, whereas female sex, composition of fluids ingested, and use of nonsteroidal antiinflammatory drugs were not.» | R | 251, ficha de la bebida |
| 15829535 | «Thirteen percent had hyponatremia (a serum sodium concentration of 135 mmol per liter or less); 0.6 percent had critical hyponatremia (120 mmol per liter or less).» | R | Ficha de la prueba (frecuencia) |
| 28781178 | «EAH was associated with increased weight gain (overhydration) in early stage nonfinishers and postrace finishers.» | R | 251 |
| 28781178 | «The incidence of EAH in multistage ultramarathons was similar to marathons and single-stage ultramarathons, but the cumulative incidence of hypernatremia was 3 times greater than that of EAH.» | R | Caso 40, ficha del calor |
| 29955376 | «This hypernatremia had a statistically significant association with lower frequency (p=0.01) and volume of fluid intake during the race (water: p=0.02, Gatorade: p=0.04).» | R | 252, caso 40 |
| 31608304 | «The result is a hypotonic final sweat excreted onto the skin surface» | TC | 255, 256 |
| 31608304 | «any factors stimulating acute increases in sweating rate (e.g. increases in air temperature or exercise intensity) within an individual would result in higher sweat [Na] and [Cl]» | TC | 253, 254 |
| 31608304 | «sweat [Na] increased from 19 ± 5 to 59 ± 10 mmol/L» | TC | 256 (proporción) |
| 31608304 | «Furthermore, unlike the renal system, it seems that sweat glands do not conserve water loss or concentrate sweat fluid through vasopressin-mediated water reabsorption.» | R | 255 |
| 31608304 | «plasma [Na] is most sensitive to changes in total body water and thus the primary cause of hyponatremia is an increase in body mass due to overdrinking (of water or other hypotonic fluid) relative to body water losses» | TC | Lección 1 |
| 28332116 | «In some situations, especially when exercise is prolonged, high-intensity, and/or in a hot environment, sweat losses can be sufficient to cause excessive water/electrolyte imbalances and impair performance» | TC | 253, 255 |
| 28332116 | «The result is a hypotonic (with respect to Na+ and Cl−) final sweat excreted onto the skin surface» | TC | 256 |
| 32097177 | «This was the first study to show that hot race climates are an independent risk factor for EAH and hypernatremia.» | R | 254 |
| 32097177 | «Longer training distances, lower body mass, and avoidance of overhydration were shown to be the most important factors to prevent EAH and avoidance of dehydration to prevent hypernatremia.» | R | Casos 38 y 40 |
| 11560078 | «During the two dehydration procedures, the decreases in urine flow and sodium excretion were more marked during exercise (P < 0.05).» | R | 258 |
| 11560078 | «These results suggest that sympathoadrenal activation during exercise plays a major role in the more marked reduction in diuresis and natriuresis than during passive heat exposure.» | R | 258 |
| 11560078 | «Although plasma vasopressin was elevated during the two dehydration procedures, urine osmolality did not change and, moreover, free water clearance increased during exercise (P < 0.05).» | R | Matiz de la 258 |
| 29525855 | «In Study 2, RBF showed no significant decrease until 80% LaBP, and showed a significant decrease (31%) at 100% LaBP compared with at rest (p < 0.01).» | R | 258 (ya en la biblioteca, relación 98) |
| 32097926 | «The pathogenesis of EAH is best described as a spectrum ranging between profound polydipsia to modest sweat sodium losses with hypovolemia and relative dilution.» | R | Lecciones 1 y 4 |
| 32097926 | «Drinking according to the dictates of thirst is the most individualized strategy to prevent life-threatening dysnatremia during exercise, regardless of sport.» | R | Casos 37 y 41 |
| 34867470 | «Drinking to the dictate of thirst seems an adequate approach to achieve this goal.» | R | Casos 37 y 41 |
| 32097926 | «The prevention of EAH is evolutionarily rooted in preventing overdrinking during exercise.» | R | Ficha de la bebida |
| 32097926 | «The signs and symptoms of EAH are vague, and include bloating, vomiting, headache, and altered mental status.» | R | Aviso |
| 32097926 | «Mild-to-moderate EAH (without encephalopathy) can be treated with either fluid restriction or an oral bolus of a hypertonic saline solution.» | R | Aviso, caso 45 |
| 32097926 | «Severe EAH (with encephalopathy) is a life-threatening emergency and should be urgently treated with intravenous 100 mL boluses of 3% saline until the resolution of encephalopathy symptoms.» | R | Aviso, caso 45 |
| 32097926 | «Cases of hyponatremia are mostly reported after endurance sports, but are also observed after shorter duration events and in team sport athletes.» | R | Ficha de la prueba |
| 17277604 | «Because there is considerable variability in sweating rates and sweat electrolyte content between individuals, customized fluid replacement programs are recommended.» | R | Ficha del sudor (fisioterapia) |
| 17277604 | «Individual sweat rates can be estimated by measuring body weight before and after exercise.» | R | Ficha del sudor (fisioterapia) |

### Artículos

En la bibliografía común ya están **16180947** (relación 207) y **29525855** (relación 98); el resto son nuevos.

| PMID | Cita | Comprobado |
| --- | --- | --- |
| 32097926 | Hew-Butler T. Exercise-Associated Hyponatremia. Front Horm Res. 2019;52:178-89. | Resumen |
| 34867470 | Schenk K, Rauch S, Procter E, et al. Changes in Factors Regulating Serum Sodium Homeostasis During Two Ultra-Endurance Mountain Races of Different Distances: 69km vs. 121km. Front Physiol. 2021;12:764694. | Resumen |
| 23099986 | Urso C, Brucculeri S, Caimi G. [Hyponatremia and physical exercise]. Clin Ter. 2012;163(5):e349-56. | Resumen (en inglés; artículo en italiano) |
| 15829535 | Almond CS, Shin AY, Fortescue EB, et al. Hyponatremia among runners in the Boston Marathon. N Engl J Med. 2005;352(15):1550-6. | Resumen |
| 28781178 | Krabak BJ, Lipman GS, Waite BL, et al. Exercise-Associated Hyponatremia, Hypernatremia, and Hydration Status in Multistage Ultramarathons. Wilderness Environ Med. 2017;28(4):291-8. | Resumen |
| 29955376 | Martinez-Cano JP, Cortes-Castillo V, Martinez-Villa J, et al. Dysnatremia among runners in a half marathon performed under warm and humid conditions. BMJ Open Sport Exerc Med. 2018;4(1):e000351. | Resumen |
| 31608304 | Baker LB. Physiology of sweat gland function: The roles of sweating and sweat composition in human health. Temperature (Austin). 2019;6(3):211-59. | Texto completo |
| 28332116 | Baker LB. Sweating Rate and Sweat Sodium Concentration in Athletes: A Review of Methodology and Intra/Interindividual Variability. Sports Med. 2017;47(Suppl 1):111-28. | Texto completo |
| 32097177 | Lipman GS, Burns P, Phillips C, et al. Effect of Sodium Supplements and Climate on Dysnatremia During Ultramarathon Running. Clin J Sport Med. 2021;31(6):e327-34. | Resumen |
| 11560078 | Melin B, Koulmann N, Jimenez C, et al. Comparison of passive heat or exercise-induced dehydration on renal water and electrolyte excretion: the hormonal involvement. Eur J Appl Physiol. 2001;85(3-4):250-8. | Resumen |
| 17277604 | American College of Sports Medicine, Sawka MN, Burke LM, et al. American College of Sports Medicine position stand. Exercise and fluid replacement. Med Sci Sports Exerc. 2007;39(2):377-90. | Resumen |

**Fuera: 26102445** (declaración del tercer consenso, Clin J Sport Med 2015). No tiene resumen en PubMed ni texto completo en PubMed Central, así que ninguna frase se puede cotejar. La sustituye 32097926, una revisión de la primera autora del consenso, con las mismas ideas (ADH no osmótica, beber según la sed, bolos de salino al 3 %).

## Casos (37–45)

Flechas comparadas con la persona sana, como siempre. Todos en **«Horas», partida crónica** (la persona en su estado habitual). Columnas: lo que tiene que salir; entre paréntesis, el valor del prototipo. «Comparación» = test que compara dos casos, no una flecha. **EAH** = el aviso nuevo.

| Caso | Ruedas | Natremia | Agua | Célula del cerebro | Otros | Aviso |
| --- | --- | --- | --- | --- | --- | --- |
| 37. Maratón bebiendo según la sed | Prueba 0,6, calor 0,4 | = (0,02) | = o ↓ (−0,12) | = (−0,02) | ADH ↑ o ↑↑ (0,85), sed ↑ (0,21), diuresis ↓↓ (−0,78), osm. urinaria ↑↑ (0,62), sudor ↑↑ | — |
| 38. Maratón en fresco bebiendo de más | Prueba 0,6, bebida 1 | ↓ (−0,26) | ↑ (0,17) | ↑ (0,36) | ADH ↑ (0,49) aunque la osmolaridad baje, sed ↓ (−0,24), diuresis ↓↓ (−0,62), osm. urinaria ↑ (0,47) | **EAH** |
| 39. Control: la misma bebida en reposo | Bebida 1 | = o ↓ (−0,14) | = o ↑ (0,11) | = o ↑ (0,21) | ADH ↓ (−0,37), diuresis ↑ (0,37), osm. urinaria ↓ (−0,38). **Comparación:** natremia más alta que en el 38; diuresis y ADH al revés | — |
| 40. Calor sin beber | Prueba 0,6, calor 1, bebida −1 | ↑ (0,20) | ↓ (−0,32) | ↓ (−0,20) | Sodio ↓ (−0,19), vol. extracelular ↓ (−0,36), vol. circulante ↓ (−0,27), ADH ↑↑ (0,91), sed ↑↑ (0,72), diuresis ↓↓ (−0,80), osm. urinaria ↑↑ (0,64) | — |
| 41. Calor bebiendo según la sed | Prueba 0,6, calor 1 | = o ↑ (0,13) | ↓ (−0,26) | = (−0,13) | Sed ↑↑ (0,57), sodio ↓ (−0,19). **Comparación:** natremia más baja que en el 40 | — |
| 42. Mayor en calor bebiendo según la sed | Prueba 0,6, calor 1, edad 1 | ↑ (0,17) | ↓ (−0,29) | ↓ (−0,17) | **Comparación:** natremia más alta que en el 41 (233: el mayor nota menos la sed) | — |
| 43. Control: prueba corta en fresco según la sed | Prueba 0,3 | = (−0,11) | = (0,07) | = (0,16 ✗) | ADH = o ↑ (0,32), diuresis = o ↓ (−0,45). **No sale aún:** la célula ↑ por la ADH de una prueba corta (P6) | — |
| 44. Hiponatremia del ejercicio con salino 0,9 % | Como el 38 y salino 0,9 % 1 | ↓ (−0,26) | ↑↑ (0,64) | ↑ (0,36) | Vol. extracelular ↑↑ (0,72). **Comparación:** la natremia no mejora respecto al 38 (diferencia < 0,05) | EAH |
| 45. Hiponatremia del ejercicio con salino hipertónico a dosis baja | Como el 38 e hipertónico 0,3 | = (−0,10) | ↑ (0,24) | = o ↑ (0,15) | **Comparación:** natremia más alta que en el 38. Sin aviso de corrección rápida (la partida no es una hiponatremia) | — |

**Opcionales (P8 y P9):**

| Caso | Ruedas | Natremia | Célula | Por qué es opcional |
| --- | --- | --- | --- | --- |
| 46. Hipertónico a dosis plena | Como el 38 e hipertónico 1 | ↑ (0,22) | ↓ (−0,21) | Sobrecorrige hasta la hipernatremia. Es un artefacto de poner prueba y suero a la vez durante 24 horas: el consenso usa bolos de 100 mL. Puede enseñar «en la EAH basta poco hipertónico» o confundir |
| 47. Sudor salado en calor bebiendo de más | Prueba 0,6, calor 1, bebida 1, variante «sudor salado» (la 256 al 60 %) | ↓ (−0,15, en el borde) | ↑ (0,22) | Enseña la lección 4 de forma limpia, pero necesita una variante del calor (como la lateralidad de la fase 7). Con el sudor normal sale = (0,00) |

**Las parejas que enseñan:** 38 frente a 39 (la ADH del esfuerzo: la misma bebida, distinto riñón); 37, 38 y 40 (según la sed, de más y nada); 40, 41 y 42 (sin beber, según la sed y la sed del mayor); 38, 44 y 45 (el mismo trastorno con dos sueros, como el SIADH en los casos 16 y 19).

## Avisos

| Aviso | Cuándo sale | Texto (borrador) | Fuentes |
| --- | --- | --- | --- |
| Hiponatremia del ejercicio | En «Horas», con la prueba por encima de 0, si la natremia sale «↓» o menos | «Hiponatremia del ejercicio. Se ha bebido más de lo que se pierde y, con la ADH del esfuerzo, el riñón no elimina el exceso. Los síntomas son vagos (hinchazón, vómitos, dolor de cabeza, confusión) y solo un análisis la confirma. Con síntomas del cerebro es una urgencia: salino al 3 % en bolos, nunca bebidas ni suero 0,9 %.» | 32097926, 16180947 |
| (Opcional, P7) Dos niveles | «Precaución» con la célula «=»; «urgencia» con la célula «↑» o más (encefalopatía) | Como el de corrección rápida de la N6 | 32097926 (leve frente a grave) |

**Relación con el aviso de corrección rápida de la N6:** no salta en los casos 44–45 porque la partida tiene la natremia normal. Es lo correcto: la hiponatremia del ejercicio es aguda y la célula no ha soltado osmolitos (prototipo: osmolitos 0,00). No se propone un aviso de hipernatremia (sin respaldo para un umbral; el caso 40 se enseña con la ficha).

**En la consulta de fisioterapia** (fichas, no avisos): pesar antes y después de la prueba para estimar el sudor (17277604); ganar peso durante la prueba indica que se ha bebido de más y se asocia a la hiponatremia (15829535); beber según la sed (32097926, 34867470).

## Riesgos de calibración (vistos en el prototipo)

1. **Márgenes estrechos.** El caso 39 queda en −0,14 (a 0,01 del «↓») y el 41 en 0,13 (a 0,02 del «↑»). La diferencia entre beber de más con y sin ejercicio (38 frente a 39) depende de que la bebida no supere lo que el riñón puede eliminar en reposo: con la 251 por encima de 1, el caso 39 también sale «↓» (prototipo: −0,18 con 1; −0,36 con 2).
2. **El sodio del sudor tira en dos sentidos.** Con un sudor más salado (256 al 60 %), el caso 40 deja de dar hipernatremia (0,05) y el 47 da hiponatremia; con el 35 %, al revés. Es fisiología real (depende de cuánto sodio lleva el sudor de cada uno), pero obliga a elegir: P5.
3. **La sed compensa la bebida en el calor.** Con mucho sudor, la bebida extra apaga la sed y la persona bebe menos por sed: «de más» (rueda a 1) en el calor no supera lo sudado (caso 41 con bebida 1: natremia 0,00). La rueda es «por encima de la sed», no «por encima de lo que se pierde»; los textos lo tienen que decir.
4. **La ADH de una prueba corta** (caso 43) hincha algo la célula. Propuesta: un umbral en la 257 (solo esfuerzos largos, P6).
5. **Creatinina ↑** en los casos de calor (0,3–0,4), por la 258 y el volumen circulante. Tiene sentido (sube tras las ultras), pero no hay frase: propongo no comprobar la creatinina en los casos 37–45.
6. **El horizonte es fijo.** En la opción A, la ultra (prueba 1) suda más y no bebe más tiempo: bebiendo de más en fresco, la natremia baja menos que en la maratón (−0,20 frente a −0,26). Por eso no hay caso «ultra frente a maratón» (ver «Límites»).

## Retos y valores orientativos

`propuesta-modelo.md` los pone en la N8 en la tabla de «Alcance» y en la N7 en el «Plan de fases». Propongo **dejarlos en la N8** (P11), como subfase aparte y sin desarrollar aquí: los retos necesitan todos los casos (14 + 22 + 9) ya calibrados, y los valores orientativos (mmol/L) piden una búsqueda propia en una sesión aparte, como en la fase 6 de la hipertensión. La N7 sí deja una frase útil para los valores: la incidencia del maratón de Boston (13 % por debajo de 135 mmol/L y 0,6 % por debajo de 120; 15829535).

## Decisiones para Edu

| # | Pregunta | Propuesta |
| --- | --- | --- |
| P1 | ¿Rueda nueva «Prueba de resistencia» (E6) o la sesión aeróbica (E1) de la fase 5 con otro nombre? | **Nueva**: es otro «qué es» (horas, no minutos) y sus relaciones no tienen `momento` |
| P2 | ¿Cómo encaja la sesión: A (reutilizar «Horas»), B (momento propio) o C (las dos)? | **A**; B o C en una subfase posterior si se quiere que la duración pese o encadenar prueba y tratamiento |
| P3 | ¿Las ruedas de ejercicio solo actúan en «Horas» (como los sueros)? | **Sí**: mantenidas en estado estable no tienen sentido |
| P4 | Bebida con un lado negativo («nada»): `modula` solo por debajo de 0 (cambio pequeño de motor) o dos ruedas («Bebe de más» y «No bebe») sin cambiar el motor | **`soloNegativo`**: una rueda se entiende mejor que dos |
| P5 | Sodio del sudor: ¿35 % del de una pérdida igual al plasma (sudor de unos 50 mmol/L)? | **35 %**: da la hipernatremia sin beber (lección 3) y deja la lección 4 al caso 47 o a la ficha |
| P6 | ¿Umbral en la 257 para que una prueba corta apenas suba la ADH? | **Sí**, a calibrar (en torno a 0,3) |
| P7 | Aviso de hiponatremia del ejercicio: ¿uno o dos niveles? | **Uno**; dos si Fable lo ve necesario |
| P8 | ¿Caso 46 (hipertónico a dosis plena, sobrecorrige)? | **No** como caso; una frase en la ficha del hipertónico |
| P9 | ¿Caso 47 con la variante «sudor salado»? | **Sí, si** la calibración lo saca sin tocar el caso 40; si no, la lección 4 queda en la ficha del sudor |
| P10 | Vista: ¿salida «sudor» en el dibujo de agua y sodio? | **Sí**; si no cabe, ronda corta en el modo diseño de claude.ai |
| P11 | ¿Retos y valores orientativos en la N8? | **Sí** |
| P12 | Casos 37–45 como batería de tests (sin la creatinina) | Aprobar tras la revisión de Fable |

## Límites

- **El horizonte de «Horas» es fijo** (opción A): la duración de la prueba no alarga el tiempo de beber de más, solo pesa como intensidad (sudor, ADH, riñón). «Más de 4 horas» es un factor de riesgo (15829535) que el modelo no ve. Se arreglaría con la opción B (horizonte según la duración).
- **La prueba y un tratamiento se ponen a la vez.** No se puede enseñar «hiponatremia del ejercicio y, después, tratamiento en la carpa»: se enseña con los dos a la vez durante el horizonte (casos 44 y 45). Se arreglaría con la opción C.
- **En «Horas» los fármacos empiezan ahora** (H9 de la N6): una persona que ya toma una tiazida y corre una maratón no se puede simular (la tiazida empezaría con la prueba).
- **Sin agua que se absorbe después:** el líquido que queda en el intestino y se absorbe al terminar no está en el modelo.
- **Factores de riesgo fuera:** sexo, índice de masa corporal y antiinflamatorios (en 15829535, el sexo y los antiinflamatorios no salieron en el análisis multivariante). El modelo no tiene esos nodos.
- **Sin golpe de calor ni temperatura central:** «calor» solo mueve el sudor.
- **El sodio del sudor es una media:** hay «sudores salados» con mucho más sodio (17277604: mucha variabilidad); sin la variante del caso 47 el modelo no los distingue.
- **Sin mmol/L:** el aviso habla de la natremia en flechas y de la célula, no de la cifra (los valores orientativos, en la N8).
- Las intensidades del prototipo son de partida: se calibran con los casos 37–45 en la N7b.

## Plan de la N7

| Paso | Qué | Modelo y sesión |
| --- | --- | --- |
| N7a | Esta propuesta | Opus 5.5 (hecho el borrador) |
| N7a' | Revisión fisiológica y de fuentes (las 8 relaciones, la proporción del sudor, los casos y P1–P12) | **Fable 5.2, sesión aparte** |
| N7a'' | Decisiones de Edu | Edu |
| N7b | Motor (lo que «Horas» pone encima y, si se aprueba, `soloNegativo`), relaciones como datos, casos como tests, calibración con su tabla, cotejo de frases. Antes, fusionar la N6 en `main` o construir sobre `n6-tratamientos` | Opus 5.5 |
| N7c | Interfaz (pestaña «Ejercicio», mandos «solo en Horas», salida del sudor) y fichas | Opus 5.5; textos revisados por Fable 5.2; si la vista necesita rediseño, ronda corta en el modo diseño de claude.ai |
