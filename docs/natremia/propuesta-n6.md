# Natremia — Fase N6: tratamientos (propuesta v0.1, borrador)

25 nov 2026 · Borrador de Opus 5.5, revisado por Fable 5.2 (`docs/natremia/revision-n6-fable.md`). **Edu aprobó el 25 nov 2026 las recomendaciones de Fable (R1–R20, todas con la opción principal), que prevalecen sobre este borrador donde lo corrigen** (relaciones 237, 238 y 248–250, sueros solo en «Horas», horizonte 0,2, aviso con dos niveles, casos 15–36, sin «Agua libre»). No hay código. Entrada de la fase N6 (`propuesta-modelo.md`, «Alcance» y «Plan de fases»).

> **Depende de la revisión del cerebro en «Días»** (`docs/natremia/revision-cerebro-fable.md`, B1–B8, pendientes de Edu). La lección central de la N6 (corregir deprisa una hiponatremia crónica encoge la célula del cerebro) usa las relaciones 227–229. Esta propuesta da por hecha la opción principal (227 por debajo de 0 en 1,35; 229 en 1). Su B6 (que «Días» tenga adaptación parcial y la célula sin adaptar pase a «Horas») se decide aquí, en la N6: ver P9.

## Resumen

La N6 añade **8 tratamientos** como ruedas (0 = sin, 1 = dosis plena), una **escala nueva, «Horas»**, y un **aviso de corrección rápida**. Lo que la N6 quiere enseñar:

1. **La velocidad importa más que el destino.** La célula del cerebro adaptada a una hiponatremia crónica ha soltado osmolitos y tarda días en recuperarlos. Si la natremia sube en horas, la célula se encoge por debajo de su tamaño: desmielinización osmótica (PMID 3713747, 8096428, 16410747). En una hiponatremia aguda (menos de 48 h) la célula no se ha adaptado y corregir deprisa la devuelve a su tamaño.
2. **Cada tratamiento actúa sobre un balance distinto:** sodio (salino hipertónico), agua que entra (restricción), agua que sale (vaptán, urea), o los dos a la vez (salino 0,9 %).
3. **El mismo tratamiento sirve en una causa y daña en otra:** salino 0,9 % en los vómitos frente al SIADH; desmopresina en la diabetes insípida central frente a la polidipsia.
4. **Tiazida frente a asa:** la tiazida impide diluir la orina y da hiponatremia; el asa impide concentrarla y casi nunca la da.

Lo que **no** cambia: ningún nodo, relación ni intensidad de la hipertensión (la instantánea lo vigila) y ninguna flecha de los 14 casos de la natremia sin tratamiento.

## Escala «Horas»

### Qué representa

«Horas» = **las primeras horas de un tratamiento empezado sobre un paciente que ya tiene su trastorno**. Es la misma idea que la sesión de ejercicio de la fase 5 (`simularSesion` en `src/motor/motor.ts`): primero el paciente sin tratamiento, después el tratamiento encima con lo lento congelado.

| Paso | Qué hace el motor |
| --- | --- |
| 1. Partida | Simula las causas **sin tratamientos** en «Días» (partida **aguda**: célula hinchada, sin osmolitos soltados) o en «Estado estable» (partida **crónica**: célula adaptada). Un interruptor nuevo elige la partida; por defecto, crónica |
| 2. Tratamiento | Desde ese estado, pone las ruedas de tratamiento y integra los acumuladores (agua y sodio) durante un horizonte corto (`horizonteHoras`, a calibrar; del orden de una cuarta parte del de «Días») |
| 3. Lo lento, congelado | Las relaciones de «estado estable» (228 y 229: osmolitos) actúan con su valor de partida: en horas la célula no recupera osmolitos (PMID 8096428, 2056123). Las de minutos y días actúan normal |

Sin ningún tratamiento, «Horas» da lo mismo que la partida (no pasa nada nuevo); la interfaz lo dice («Elige un tratamiento»).

### Cómo entra sin cambiar la hipertensión

- `Escala` gana el valor `'horas'`, pero **solo lo ofrece un tema con `parametros.horizonteHoras`**. La hipertensión no lo tiene: su selector sigue con tres escalas y su motor no pasa nunca por el código nuevo.
- `simular(modelo, causas, 'horas', { partida: 'aguda' | 'cronica' })`; los tratamientos se reconocen como en la fase 4 (nodos `tipo: 'farmaco'`).
- `tests/instantanea.test.ts` sin regenerar: si algo de la hipertensión cambia, falla.
- En «Minutos», «Días» y «Estado estable», los tratamientos actúan como los fármacos de la hipertensión: el tratamiento mantenido (p. ej. SIADH con restricción hídrica en estado estable).

### Aviso de corrección rápida

| Aviso | Cuándo sale | Texto (borrador) | Fuentes |
| --- | --- | --- | --- |
| Riesgo de desmielinización osmótica | En «Horas», partida crónica, si la célula del cerebro se encoge por debajo de su tamaño (`volCerebro` ≤ −0,15, el umbral de «↓») | «Corrección demasiado rápida. La célula del cerebro, adaptada a la hiponatremia crónica, ha perdido osmolitos y no los recupera en horas: se encoge. Riesgo de desmielinización osmótica. La guía europea limita la subida a 10 mmol/L el primer día» | 3713747, 16410747, 24569125 (la cifra, del texto de la guía; ver F1) |

**Por qué un umbral del volumen celular y no de mmol/L:** el modelo solo está calibrado en flechas (`propuesta-modelo.md`, «Límites»). El volumen de la célula es el mecanismo que el aviso quiere enseñar y no depende de traducir unidades. La alternativa (umbral de subida de la natremia entre partida y «Horas») queda como opción para Edu (P3).

**Hipernatremia corregida deprisa (edema cerebral):** se propone **no** dar aviso en adultos. En niños la guía pide bajar despacio, pero en adultos críticos no se encontró daño (PMID 30948456: «We did not find any evidence that rapid correction of hypernatremia is associated with a higher risk for mortality, seizure, alteration of consciousness, and/or cerebral edema in critically ill adult patients»). Decide Edu (P4).

## Nodos: 8 tratamientos

| Código | Rueda | Tipo | Reutiliza |
| --- | --- | --- | --- |
| T1 | Suero salino 0,9 % | Nuevo | — |
| T2 | Salino hipertónico 3 % | Nuevo | — |
| T3 | Restricción hídrica | Nuevo | — |
| T4 | Vaptán (tolvaptán) | Nuevo | — |
| T5 | Desmopresina | Nuevo | — |
| T6 | Urea oral | Nuevo | — |
| F5 | Tiazida | Biblioteca común (fase 4) | 82, 83 |
| F6 | Diurético de asa | Biblioteca común (fase 4) | 84, 85 |

Todos `tipo: 'farmaco'`, rango 0–1, etiquetas «sin · dosis plena», en una pestaña «Tratamientos» (la de «Fármacos» de la hipertensión con el texto del tema). Fuera: tabletas de sal, demeclociclina, glucosado 5 % (ver P5).

## Relaciones (237–250)

Numeración desde la 237. Intensidades de partida; se calibran con los casos de tratamiento. **Frase:** literal del resumen de PubMed (copiada con un script de E-utilities el 25 nov 2026); «pendiente» = no hay todavía frase que respalde la relación tal cual.

| # | Relación | Signo | Intensidad | Tiempo | PMID | Por qué |
| --- | --- | --- | --- | --- | --- | --- |
| 237 | Salino 0,9 % → Agua corporal | + | Moderada | Días | pendiente (F2) | Convención isotónica: entra agua y sodio en la proporción del plasma |
| 238 | Salino 0,9 % → Sodio corporal | + | Moderada (= 237) | Días | pendiente (F2) | Igual que la 237: por sí solo no cambia la natremia |
| 239 | Salino hipertónico → Sodio corporal | + | Fuerte | Días | 39009016 | Mucho sodio en poca agua |
| 240 | Salino hipertónico → Agua corporal | + | Débil (≈ ⅓ de la 239) | Días | 39009016 | 513 mmol/L frente a 154: un tercio del agua por cada sodio |
| 241 | Restricción hídrica ⊘ 13 y 201 (bloquea) | — | Máximo 0,6 | — | 39009016, 31606239 | Se bebe menos, con o sin sed |
| 242 | Vaptán ⊘ 11 (bloquea) | — | Máximo 0,8 | — | 17105757 | Bloquea el receptor V2: el colector deja de reabsorber agua (acuaresis) |
| 243 | Vaptán → Sed | + | Débil | Minutos | 17105757 | Efecto adverso: más sed (opcional, P6: puede salir sola por la osmolaridad) |
| 244 | Desmopresina → Reabsorción de agua | + | Fuerte | Minutos | 38693275, 34718110 | Análogo de la ADH que solo activa el receptor V2 |
| 245 | Urea → Diuresis | + | Moderada | Días | 31851974 | Diurético osmótico: se orina más agua |
| 246 | Tiazida ⊗ 232 (modula, −) | − | 0,5 | — | 22099512, 21468197 | Impide diluir la orina, no concentrarla: como la dieta pobre en solutos (221) |
| 247 | Tiazida → ADH | + | Débil | Días | 22099512 | Estimula la liberación de ADH (opcional, P6) |
| 248 | Asa ⊗ 11 (modula, −) | − | 0,5 | — | pendiente (F3) | Sin gradiente en la médula, el colector no concentra la orina aunque haya ADH |
| 249 | 219 bloquea también la 244 | — | — | — | 39845881 | La desmopresina no actúa en la diabetes insípida nefrogénica (cambio de la lista de la 219, solo en la natremia) |
| 250 | Vaptán ⊘ 244 (bloquea) | — | Máximo 0,8 | — | 17105757 | El vaptán bloquea el mismo receptor que la desmopresina (para que juntos no se sumen; caso de control) |

Reutilizadas de la biblioteca común, sin cambios en el signo ni en el PMID: **82** (tiazida → reabsorción de Na, −), **83** (tiazida → potasio, −), **84** (asa → reabsorción de Na, −), **85** (asa → potasio, −). Sus intensidades en la natremia se calibran aparte (como las de cualquier relación importada) y la hipertensión no cambia.

**Lo que el modelo ya hace solo y no necesita relación nueva** (se comprobará en la calibración):

- Salino 0,9 % en la hipovolemia: llena el volumen circulante, se apaga la ADH no osmótica (63, 235–236) y sale orina diluida: la natremia sube deprisa, a veces de más (PMID 17913972, 42812502).
- Salino 0,9 % en el SIADH: el sodio sale por la orina concentrada (224, 230) y el agua se queda: la natremia no mejora o baja (PMID 20935451, 23229664).
- Tiazida: menos sodio (82 → 205), menos volumen circulante, ADH no osmótica; junto con la 246, hiponatremia, sobre todo en el mayor (220) y si se bebe mucho.
- Asa: más pérdida de sodio y volumen (84) pero orina poco concentrada (248): la natremia apenas cambia (PMID 40328519).

### Frases

| PMID | Frase literal | Para |
| --- | --- | --- |
| 3713747 | «We suggest that the osmotic demyelination syndrome is a preventable complication of overly rapid correction of chronic hyponatremia.» | Aviso |
| 8096428 | «In contrast, organic osmolyte reaccumulation occurs more slowly, requiring 5 or more days for a return to normal control brain contents in most cases.» | «Horas»: 228–229 congeladas |
| 2056123 | «Reaccumulation of most organic osmolytes except glycerophosphorylcholine is delayed during the correction of hyponatremia and is independent of the correction rate of serum sodium.» | «Horas» |
| 16410747 | «When chronic hyponatremia is rapidly corrected, reaccumulation of brain organic osmolytes is delayed and brain cell shrinkage occurs, leading to the osmotic demyelination syndrome (ODS).» | Aviso (la célula se encoge) |
| 19769706 | «Symptomatic acute hyponatraemia (< 48 h) is a medical emergency requiring rapid correction to prevent the worsening of brain oedema.» | Partida aguda (la «<» va como entidad en el XML; el cotejo la normaliza) |
| 39009016 | «The rapid intermittent administration of hypertonic saline is preferred for treatment of symptomatic hyponatraemia.» | 239, 240 |
| 39009016 | «In asymptomatic mild hyponatraemia, an adequate solute intake with an initial fluid restriction (FR) of 500 ml/day adjusted according to the serum sodium (sNa) levels is preferred.» | 241 (el espacio de «500 ml» es duro en el XML) |
| 31606239 | «The cornerstone of therapy is cessation of thiazide use, cation repletion, and oral fluid restriction.» | 241 |
| 17105757 | «We investigated whether tolvaptan, an orally active vasopressin V(2)-receptor antagonist that promotes aquaresis--excretion of electrolyte-free water--might be of benefit in hyponatremia.» | 242, 250 |
| 17105757 | «Side effects associated with tolvaptan included increased thirst, dry mouth, and increased urination.» | 243 |
| 38693275 | «The mainstay of treatment for AVP deficiency is AVP replacement with desmopressin, a synthetic analogue of AVP specific for AVP receptor 2 (AVPR2), which usually leads to rapid improvements in polyuria and polydipsia.» | 244 (espacio duro tras «for») |
| 38693275 | «The main adverse effect of desmopressin is dilutional hyponatraemia, which can be reduced by regularly performing the so-called desmopressin escape method.» | Caso de la polidipsia con desmopresina |
| 31851974 | «Small case series conducted in Europe since the early 1980s suggest that urea, an oral osmotic diuretic that increases urinary water excretion, is safe and effective for the treatment of chronic hyponatremia.» | 245 |
| 38652561 | «After 12 hours, tolvaptan was associated with a significantly higher rate of serum sodium increase compared with urea (5.05 mEq/L vs 1.10 mEq/L; P = .001).» | Vaptán frente a urea en «Horas» |
| 22099512 | «Although thiazides do not inhibit the ability to concentrate the urine, they impair diluting ability in several ways: inhibition of sodium and chloride transport at cortical diluting sites; stimulation of vasopressin release; […]» | 246, 247 |
| 22099512 | «Thiazides should be avoided in frail elderly patients with chronically high water intake or in others who depend on the excretion of maximally dilute urine to maintain fluid balance, such as patients with psychogenic polydipsia or heavy beer drinking.» | Caso tiazida con polidipsia |
| 21468197 | «Thus, they inhibit electrolyte transport in the diluting segment and may impair urinary dilution in some vulnerable groups.» | 246 |
| 40328519 | «Several drugs that promote a negative water balance such as loop diuretics, lithium and of sodium-glucose cotransporter-2 inhibitors appear to decrease the risk for hyponatremia.» | Asa frente a tiazida |
| 17913972 | «Unrecognized hypovolemia and other reversible causes of water retention pose a risk for inadvertent overcorrection.» | Caso vómitos con salino 0,9 % |
| 20935451 | «Effective treatment of SIADH with water restriction, aquaretics, or hypertonic saline + loop diuretics, as opposed to worsening of hyponatremia during parenteral isotonic fluid administration, underscores the importance of an early accurate diagnosis and careful follow-up of these patients.» | Caso SIADH con salino 0,9 % |
| 39009016 | «In order to ensure optimal patient outcome, close monitoring and readiness for administration of either hypotonic fluids or desmopressin may be crucial in the decision-making process for specific treatment and eventual overcorrection consequences.» | Desmopresina para frenar la sobrecorrección |
| 39845881 | «Inability to respond to or produce ADH leads to inability of the kidneys to reabsorb water, resulting in hypotonic polyuria and, if lack of hydration, hypernatremia.» | 249 (débil: no nombra la desmopresina; ver F4) |

### Fuentes pendientes (para Fable 5.2)

| # | Qué falta |
| --- | --- |
| F1 | La cifra del aviso (10 mmol/L en 24 h) está en el texto de la guía 24569125, no en su resumen. Buscar la frase en el texto completo o en otro artículo con resumen (p. ej. 11723783 dice «under 10 mEq/l/24 h», en un resumen en inglés de un artículo en francés) |
| F2 | 237–238: una frase que diga que el salino 0,9 % expande el volumen extracelular (o que repone la hipovolemia) |
| F3 | 248: una frase que diga que el asa impide concentrar la orina (gradiente medular). No la encontré en los resúmenes revisados |
| F4 | 249: una frase que diga que la desmopresina no corrige la poliuria de la diabetes insípida nefrogénica |

## Casos de tratamiento (resultados esperados, a calibrar)

Flechas como siempre, comparadas con la persona sana. «Horas» parte de la escala indicada sin tratamiento. **Aviso** = el de corrección rápida. Se numeran desde el 15 para no chocar con los 14 casos.

| Caso | Ruedas | Escala | Natremia | Vol. células del cerebro | Otros | Aviso |
| --- | --- | --- | --- | --- | --- | --- |
| 15. SIADH con restricción hídrica | ADH autónoma 1, restricción 1 | Estable | ↓ (mejor que ↓↓) | = | Diuresis ↓, osm. urinaria ↑↑ | — |
| 16. SIADH crónico con hipertónico a dosis plena | ADH autónoma 1, hipertónico 1 | Horas (crónica) | ↓ o = (sube desde ↓↓) | **↓** | Osmolitos ↓↓ (congelados) | **Sí** |
| 17. SIADH crónico con hipertónico a dosis baja | ADH autónoma 1, hipertónico 0,3 | Horas (crónica) | ↓ o ↓↓ | = | — | No |
| 18. SIADH agudo con hipertónico a dosis plena | ADH autónoma 1, hipertónico 1 | Horas (aguda) | ↓ o = | = (desde ↑↑) | Osmolitos = | No |
| 19. SIADH con salino 0,9 % | ADH autónoma 1, salino 0,9 % 1 | Estable y horas | ↓↓ (no mejora) | = o ↑ | Na urinario ↑↑, osm. urinaria ↑↑ | No |
| 20. Vómitos con salino 0,9 % | Pérdidas 1, salino 0,9 % 1 | Horas (crónica) | ↑ respecto a la partida, = o ↓ | ↓ | Vol. circulante =, ADH ↓, diuresis ↑↑, osm. urinaria ↓ | **Sí** |
| 21. Vómitos con salino 0,9 % y desmopresina | Pérdidas 1, salino 1, desmopresina 1 | Horas (crónica) | ↓ | = | Diuresis = o ↓ | No |
| 22. SIADH con vaptán | ADH autónoma 1, vaptán 1 | Horas (crónica) y estable | Horas: ↓ o =; estable: = o ↓ | Horas: ↓ | Diuresis ↑↑, osm. urinaria ↓, sed ↑ | Sí en horas a dosis plena |
| 23. SIADH con urea | ADH autónoma 1, urea 1 | Horas (crónica) y estable | Horas: ↓↓ o ↓ (sube menos que con el vaptán); estable: ↓ | Horas: = | Diuresis ↑ | No |
| 24. Diabetes insípida central con desmopresina | ADH autónoma −1, desmopresina 1 | Estable | = | = | Diuresis =, osm. urinaria =, sed =, ADH ↓↓ | — |
| 25. Diabetes insípida nefrogénica con desmopresina | DI nefrogénica 1, desmopresina 1 | Estable | = o ↑ (como sin ella) | = | Diuresis ↑↑ | — |
| 26. Polidipsia con desmopresina | Polidipsia 1, desmopresina 1 | Días y estable | ↓↓ | Días: ↑↑ | Diuresis ↓, osm. urinaria ↑↑ | — |
| 27. Tiazida en el mayor | Tiazida 1, edad 1 | Estable | ↓ | = | Na urinario ↑, potasio ↓, vol. extracelular ↓, osm. urinaria ↑ | — |
| 28. Tiazida con polidipsia | Tiazida 1, polidipsia 0,5 | Estable | ↓↓ | = o ↑ | Diuresis ↑ | — |
| 29. Diurético de asa | Asa 1 | Estable | = | = | Vol. extracelular ↓, potasio ↓, osm. urinaria ↓, renina ↑ | — |
| 30. Insuficiencia cardíaca o cirrosis con asa | IC/cirrosis 1, asa 1 | Estable | = o ↓ | = | Vol. extracelular ↑ (menos que ↑↑) | — |
| 31. Control: salino 0,9 % solo | Salino 0,9 % 1 | Estable | = | = | Vol. extracelular ↑, Na urinario ↑ | — |
| 32. Control: hipertónico solo | Hipertónico 1 | Días | ↑ | ↓ | Sed ↑, ADH ↑ | — |
| 33. Control: vaptán solo | Vaptán 1 | Estable | = o ↑ | = | Sed ↑, diuresis ↑ | — |

**Las parejas que enseñan:** 16 frente a 18 (crónica frente a aguda: lo mismo, distinto riesgo); 16 frente a 17 (la dosis); 19 frente a 20 (el mismo suero, efecto contrario según la causa); 20 frente a 21 (la desmopresina frena la sobrecorrección); 22 frente a 23 (vaptán frente a urea en horas); 24, 25 y 26 (la desmopresina según la causa); 27 frente a 29 (tiazida frente a asa).

## Interfaz (para la fase de programación, sin diseño nuevo)

- Pestaña «Tratamientos» con las 8 ruedas (la de fármacos, con el texto del tema).
- Selector de escala con «Horas» solo en la natremia y, al elegirla, el interruptor «Partida: aguda (menos de 48 h) · crónica».
- La célula del cerebro del dibujo ya tiene los estados «hinchada», «adaptada» y «encogida»; en «Horas» con el aviso, un borde de alarma y el texto del aviso. Si hace falta más, una ronda corta en el modo diseño de claude.ai.
- Fichas de los 8 tratamientos (6 nuevas; tiazida y asa con texto propio del tema) y «Qué mirar» de los casos 15–33. Los textos los revisa Fable 5.2.

## Decisiones para Edu

| # | Pregunta | Propuesta |
| --- | --- | --- |
| P1 | Los 8 tratamientos y lo que queda fuera (tabletas de sal, demeclociclina) | Aprobar |
| P2 | «Horas» como tratamiento sobre un paciente ya enfermo, con partida aguda o crónica | Aprobar; por defecto, crónica |
| P3 | Aviso por el volumen de la célula del cerebro (no por mmol/L) | Aprobar; alternativa: umbral de subida de la natremia |
| P4 | Sin aviso al corregir deprisa una hipernatremia en adultos | Aprobar (PMID 30948456) |
| P5 | ¿Añadir «Agua libre» (glucosado 5 % o agua oral) para tratar la hipernatremia? | Opcional; hoy se puede simular subiendo el acceso al agua |
| P6 | Relaciones opcionales 243 (vaptán → sed) y 247 (tiazida → ADH) | Solo si la calibración no las saca solas |
| P7 | Las 4 relaciones con fuente pendiente (237, 238, 248, 249) | No entran sin frase; si no aparece, supuesto validado por Edu |
| P8 | Casos 15–33 como batería de tests | Aprobar tras la revisión de Fable |
| P9 | B6 de la revisión del cerebro: ¿la partida «aguda» sale de «Días» (como en este borrador) o «Días» pasa a tener adaptación parcial y la partida aguda es «Minutos» con los acumuladores de «Días»? | Pendiente de la revisión de Fable de esta propuesta |

## Límites conocidos (previstos)

- «Horas» no puede **quitar** un tratamiento (p. ej. la subida brusca al retirar la tiazida, PMID 22099512): solo añade. Se podría hacer con una partida que incluya el fármaco.
- La urea protege el cerebro en animales al ayudar a recuperar osmolitos (PMID 17395650, 11723783); el modelo no lo ve.
- El potasio repuesto también sube la natremia (PMID 22099512); el potasio no entra en la natremia del modelo.
- Sin mmol/L: el aviso habla de la célula, no de la cifra. Los valores orientativos quedan para la N8.

## Plan de la N6

| Paso | Qué | Modelo y sesión |
| --- | --- | --- |
| N6a | Esta propuesta | Opus 5.5 (hecho el borrador) |
| N6a' | Revisión fisiológica y de fuentes (F1–F4, intensidades, casos) | **Fable 5.2, sesión aparte** |
| N6a'' | Decisiones de Edu | Edu |
| N6b | Motor («Horas», partida, aviso), relaciones como datos, casos como tests, calibración con su tabla, cotejo de frases | Opus 5.5 |
| N6c | Interfaz y fichas | Opus 5.5; textos revisados por Fable 5.2 |
