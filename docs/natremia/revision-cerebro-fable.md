# Natremia — Revisión de Fable 5.2: la célula del cerebro en «Días»

25 nov 2026 · revisión corta de las relaciones 227–229 y de la escala «Días» (`src/temas/natremia/calibracion.ts`, `casos.ts`). Responde a la pregunta de Edu sobre el caso 4 y cierra el punto P4 de `revision-n5-fable.md`. No se ha tocado código, datos ni tests: este documento es lo único que cambia. **Lo marcado [MODELO] necesita el visto bueno de Edu.**

## Resumen

- **No es defendible.** En el caso 4 en «Días», la célula sale «↑↑» con la natremia solo «↓». El cerebro reacciona de más.
- **El fallo está en un solo número:** la 227 por debajo de 0 (`intensidadNegativa` 2,05). Con él, la célula llega a «↑↑» con una osmolaridad de −0,27, a media flecha «↓».
- **Dos motivos.** Uno: ni una célula ideal se hincha 2,25 veces más de lo que se encoge; lo máximo defendible es 1,2–1,5. Dos: el cerebro real se hincha **menos** de lo que tocaría, no más, porque suelta electrolitos en pocas horas.
- **El 2,05 no salió de la fisiología.** Salió de pedir «↑↑» en los casos 1 y 5 en «Días», cuando su natremia en «Días» solo llega a «↓».
- **Propongo** bajar la 227 por debajo de 0 a **1,35** y dejar la 229 por debajo de 0 en **1** (su valor de partida). El SIADH sigue en «↑↑» en «Días». Los casos 4, 5, 7 y 8 pasan a «↑». El lado de la hipernatremia no cambia nada.
- **Cambia una celda de la tabla:** caso 5 en «Días», de «↑↑» a «↑».
- **La escala «horas» de la N6 es el sitio de la célula sin adaptar.** No arregla esto ahora; lo dejo como decisión para la N6 (B6).

## Cómo lo he comprobado

Script desechable fuera del repositorio, con el motor real (`simular()` de `src/motor/motor.ts`) y el modelo actual. Solo he cambiado la 227 y la 229 por debajo de 0. Parto de los valores que da Edu y los reproduzco. Las frases de los artículos nuevos están copiadas del resumen de PubMed o del texto completo de PubMed Central (descargado con E-utilities); no he pasado `npm run cotejar` porque no están en la bibliografía.

## 1. Veredicto

### 1.1 ¿Puede el volumen cambiar más que la osmolaridad?

En una célula ideal (relación de Boyle–van 't Hoff), el volumen de agua va con el inverso de la osmolaridad. El cambio es casi proporcional:

| Osmolaridad | Volumen ideal | Hinchar / encoger |
| --- | --- | --- |
| −10 % / +10 % | +11 % / −9 % | 1,2 |
| −15 % / +15 % | +18 % / −13 % | 1,35 |
| −20 % / +20 % | +25 % / −17 % | 1,5 |

Es aritmética, sin frase de PubMed. De aquí salen dos conclusiones:

- **Proporción.** Una bajada moderada de la osmolaridad da una hinchazón moderada. «↑↑» con «↓» no cabe.
- **Asimetría.** Hincharse pesa algo más que encogerse: de 1,2 a 1,5 veces. No 2,25.

### 1.2 El cerebro real se hincha menos que la célula ideal

El modelo junta en los osmolitos toda la adaptación y la apaga en «Días». En el cerebro real hay una parte rápida, de electrolitos, que empieza en minutos:

- «after 6 hours of hyponatremia, the brain only increases by 40% of what is predicted» (PMID 29340311, texto completo).
- «Net loss of Na and Cl was maximal after 3 h of DH.» · «Electrolyte loss was sufficient to account for observed brain volume regulation after three or more hours of DH.» (PMID 3565577, rata).
- A los dos días ya han bajado los dos: «Brain Na+, K+ and Cl- and multiple organic osmolytes […] decreased markedly by 2 d of hyponatremia» (PMID 1817731, rata).

Así que una célula «sin adaptar» en «Días» ya es una simplificación que **exagera**. Ponerle encima una ganancia de 2,05 exagera dos veces.

Con la hipernatremia pasa lo mismo: el cerebro pierde menos agua de la ideal («only 26-78% of that predicted for ideal osmotic behavior», PMID 3115115, rata). La regulación rápida existe en los dos sentidos: tampoco de aquí sale una asimetría grande.

### 1.3 Lo que sí es asimétrico: el daño

El cráneo no cede. «The brain is constrained inside a nonextensible envelope; thus, brain swelling carries a significant morbidity because of the compression of brain parenchyma over the rigid skull» (PMID 29340311). Hincharse un poco es más grave que encogerse un poco.

Pero el nodo es el **volumen** de la célula, no el peligro. Esa idea va en los textos (ya está: «la que baja deprisa da más síntomas»), no en la ganancia. Acepto una asimetría moderada, hasta 1,5, porque es la de la célula ideal.

### 1.4 Qué quiere enseñar «Días»

«Hiponatremia recién instaurada = peligrosa». Bien. Pero el mensaje depende de **cuánto** baja la natremia:

- Caso 1 (SIADH al máximo): natremia −0,46, casi «↓↓». «↑↑» es defendible: «An acute onset (usually in <24 hours) of hyponatremia causes severe, and sometimes fatal, cerebral edema» (PMID 16843080).
- Caso 4: su nota dice «la natremia apenas baja». Una célula «↑↑» la contradice. Y la polidipsia con riñón sano es el ejemplo de hiponatremia leve y bien tolerada.
- Casos 5, 7 y 8: natremia de −0,26 a −0,30 en «Días». Mismo problema.

**Veredicto: el cerebro reacciona de más en «Días» en los casos 4, 5, 7 y 8.** En el caso 1 se puede mantener.

El lado de la hipernatremia está bien: la célula sigue a la osmolaridad con la misma flecha (caso 9: osmolaridad «↑», célula «↓»; caso 10: «↑↑» y «↓↓»).

## 2. Qué cambiar

### 2.1 Opción principal [MODELO]

| Relación | Campo | Ahora | Propuesta |
| --- | --- | --- | --- |
| 227 | `intensidad` (osmolaridad alta) | 0,91 | **0,91** (no cambia) |
| 227 | `intensidadNegativa` (osmolaridad baja) | 2,05 | **1,35** |
| 229 | `intensidadNegativa` | 1,62 | **1** (igual que `intensidad`: el ajuste desaparece) |
| 228 | `intensidad` | 1,14 | no cambia |

Asimetría de la 227: 1,35 / 0,91 = **1,5**, el máximo de la célula ideal. La célula llega a «↑↑» con la osmolaridad en −0,41 (antes −0,27); al encogerse, «↓↓» con +0,60, como ahora.

La 229 baja porque, con menos hinchazón que deshacer, los osmolitos tienen que devolver menos. Con 1,62 la célula adaptada se pasaría de largo.

Volumen de las células del cerebro, antes → después:

| Caso | «Días» | Estado estable | Tabla |
| --- | --- | --- | --- |
| 1 SIADH | 0,751 «↑↑» → **0,566 «↑↑»** | 0,237 «↑» → 0,195 «↑» | Cumple |
| 4 polidipsia | 0,587 «↑↑» → **0,416 «↑»** | 0,086 «=» → 0,079 «=» | Cumple (sin celda en «Días») |
| 5 solutos + bebida | 0,574 «↑↑» → **0,406 «↑»** | 0,240 «↑» → 0,197 «↑» | **Cambia la celda de «Días»** |
| 6 vómitos o diarrea | 0,127 «=» → 0,084 «=» | 0,168 «↑» → 0,144 «=» | Cumple («= o ↑») |
| 7 IC o cirrosis | 0,537 «↑↑» → **0,376 «↑»** | 0,055 «=» → 0,053 «=» | Cumple |
| 8 suprarrenal | 0,520 «↑↑» → **0,363 «↑»** | 0,232 «↑» → 0,191 «↑» | Cumple |
| 9 (minutos y «Días») | −0,350 «↓» | 0,057 «=» | No cambia |
| 10 y 11 «Días», 2 sin agua | −0,58 a −0,59 «↓↓» | 0,003 «=» | No cambia |

- «Días» sigue por encima del estado estable en el caso 1 (0,566 frente a 0,195): el test pasa.
- Ningún otro nodo cambia: el volumen de estas células no tiene salidas.
- La hipertensión no cambia: no usa las relaciones 227–229 y la calibración es del tema.

**Ventana.** Con la 229 en 0,9–1, la 227 por debajo de 0 admite de 1,2 a 1,45:

| 227 / 229 por debajo de 0 | Caso 1 «Días» | Caso 4 «Días» | Caso 4 estable | Caso 1 estable |
| --- | --- | --- | --- | --- |
| 1,2 / 0,9 | 0,516 (justa) | 0,375 | 0,067 | 0,168 |
| **1,35 / 1** | **0,566** | **0,416** | **0,079** | **0,195** |
| 1,35 / 0,85 | 0,566 | 0,416 | 0,130 (justa) | 0,276 |
| 1,5 / 0,9 | 0,613 | 0,456 (justa) | 0,159 «↑» (rompe) | 0,327 |

Con 1,35 / 1, la celda más justa es el caso 6 en estado estable (0,144), y la tabla admite las dos flechas.

**Celda de la tabla [MODELO]:** caso 5, volumen de las células del cerebro, de «= o ↑ (↑↑ en días)» a «= o ↑ (↑ en días)». Es coherente con su propia fila: en «Días» la natremia del caso 5 es «↓» (−0,30); el «↓↓» llega en estado estable, y entonces la célula ya está adaptada.

**Tests nuevos que propongo** (para que no vuelva a pasar): caso 4 en «Días», célula «↑»; casos 7 y 8 en «Días», célula «↑».

### 2.2 Alternativa: proporción estricta [MODELO]

227 por debajo de 0 en **1,1** y 229 por debajo de 0 en **0,75**. La célula da siempre la misma flecha que la osmolaridad, también al hincharse.

| Caso | «Días» | Estado estable |
| --- | --- | --- |
| 1 | 0,480 «↑» | 0,195 «↑» |
| 4 | 0,346 «↑» | 0,086 «=» |
| 5 | 0,337 «↑» | 0,197 «↑» |
| 6 | 0,068 «=» | 0,148 «=» (justa) |
| 7 / 8 | 0,311 / 0,300 «↑» | 0,060 «=» / 0,192 «↑» |

Es lo más limpio como fisiología, pero **ningún caso enseña ya «↑↑»** en «Días», porque ninguna natremia llega a «↓↓» en esa escala. Cambian dos celdas (casos 1 y 5) y los textos del caso 1 («muy hinchada»). El caso 1 queda a 0,02 de «↑↑»: celda justa. No la recomiendo.

### 2.3 Si no se toca nada

Vale como estaba anotado en «Límites conocidos», pero habría que decirlo en un texto: «En «Días» el simulador exagera la hinchazón». Peor que arreglar un número.

### 2.4 ¿Y el horizonte de «Días»?

No. Alargarlo para que el SIADH llegue a natremia «↓↓» en «Días» ya se probó en la D9: con 0,5 se rompe una celda y el agua del caso 10 toca el tope. Además no arregla el caso 4, cuya natremia en «Días» (−0,31) ya es la del estado estable (−0,29).

### 2.5 ¿Y la escala «horas» de la N6? [MODELO, para la N6]

Es la solución de fondo, pero no para ahora. Lo correcto por tiempos sería:

- **«Horas»:** célula sin adaptar. Aquí va el edema agudo y la corrección rápida.
- **«Días»:** adaptación parcial (los electrolitos ya han salido; los osmolitos orgánicos están a medias).
- **«Estado estable»:** adaptada.

Hoy «Días» hace el papel de «horas». Cuando exista «horas», propongo estudiar que la 228 y la 229 actúen en parte en «Días». Eso cambia textos ya aprobados (T21, T38: «Días enseña el cambio reciente, aún sin adaptar») y necesita su propia revisión. La opción principal de hoy va en la misma dirección y no estorba.

## 3. Fuentes

Ninguna relación nueva: las 227–229 conservan signo, PMID y frase. Solo cambian intensidades del tema, que no llevan PMID. Los artículos de esta revisión respaldan el **motivo** del ajuste. Si se quieren citar en `calibracion.md` o en una ficha, hay que añadirlos a la bibliografía y cotejarlos.

| PMID | Cita | En la bibliografía | Frase literal | De dónde |
| --- | --- | --- | --- | --- |
| [29340311](https://pubmed.ncbi.nlm.nih.gov/29340311/) | Gankam Kengne F, Decaux G. Hyponatremia and the Brain. Kidney Int Rep. 2018;3(1):24-35. [DOI](https://doi.org/10.1016/j.ekir.2017.08.015) | No | «However, studies have shown that after either chronic or acute hyponatremia, the brain water content does not increase as predicted.» · «For instance, after 6 hours of hyponatremia, the brain only increases by 40% of what is predicted, and after 4 days of hyponatremia, there is only a 0.6% of increase in the brain water content.» | Texto completo (PMC5762960) |
| 29340311 | Ídem | No | «The brain is constrained inside a nonextensible envelope; thus, brain swelling carries a significant morbidity because of the compression of brain parenchyma over the rigid skull.» | Resumen |
| [3565577](https://pubmed.ncbi.nlm.nih.gov/3565577/) | Melton JE, Patlak CS, Pettigrew KD, Cserr HF. Volume regulatory loss of Na, Cl, and K from rat brain during acute hyponatremia. Am J Physiol. 1987;252(4 Pt 2):F661-9. [DOI](https://doi.org/10.1152/ajprenal.1987.252.4.F661) | No | «Electrolyte loss was sufficient to account for observed brain volume regulation after three or more hours of DH.» | Resumen |
| [3115115](https://pubmed.ncbi.nlm.nih.gov/3115115/) | Cserr HF, DePasquale M, Patlak CS. Regulation of brain water and electrolytes during acute hyperosmolality in rats. Am J Physiol. 1987;253(3 Pt 2):F522-9. [DOI](https://doi.org/10.1152/ajprenal.1987.253.3.F522) | No | «Osmotically induced water loss from brain tissue for the different protocols was only 26-78% of that predicted for ideal osmotic behavior, revealing a degree of tissue volume regulation» | Resumen |
| [1817731](https://pubmed.ncbi.nlm.nih.gov/1817731/) | Verbalis JG, Gullans SR. Hyponatremia causes large sustained reductions in brain content of multiple organic osmolytes in rats. Brain Res. 1991;567(2):274-82. [DOI](https://doi.org/10.1016/0006-8993(91)90806-7) | No | «the organic osmolyte losses accounted for approximately 35% of the total measured brain solute losses during sustained hyponatremia» | Resumen |
| [16843080](https://pubmed.ncbi.nlm.nih.gov/16843080/) | Sterns RH, Silver SM. Am J Med. 2006;119(7 Suppl 1):S12-6. [DOI](https://doi.org/10.1016/j.amjmed.2006.05.003) | Sí | «An acute onset (usually in <24 hours) of hyponatremia causes severe, and sometimes fatal, cerebral edema.» | Resumen |

**Supuestos, sin frase:** la tabla de Boyle–van 't Hoff del 1.1 es un cálculo propio. Que la asimetría admisible sea «hasta 1,5» sale de ese cálculo, no de un artículo.

**Aviso para los textos:** tres de los artículos son de rata. Sirven para el motivo de un ajuste; en una ficha habría que decirlo.

## 4. Textos que habría que tocar (opción principal)

Solo lista; la redacción, al aplicar.

- `calibracion.ts`: motivo de la 227 `intensidadNegativa` (ya no «casos 1 y 5»; añadir «hasta 1,5 veces, como una célula ideal»). Quitar el ajuste de la 229.
- `casos.ts`: expectativa del caso 5 en «Días» («↑»). Añadir las de los casos 4, 7 y 8 en «Días».
- `propuesta-modelo.md`: celda del caso 5; punto «Célula del cerebro en «días»» de «Límites conocidos» (pasa a resuelto); regenerar `calibracion.md`.
- `vista.ts`, «Qué mirar» 5: «Cambia a «Días» para ver la célula del cerebro hinchada». **Vale tal cual** («hinchada», no «muy hinchada»).
- `vista.ts`, «Qué mirar» 1 y `fichas.ts`, S5 · caso 1 («muy hinchadas»): **valen tal cual**; el caso 1 sigue en «↑↑».
- `fichas.ts`, M15 y S5; «Cómo empezar»; animación de los osmolitos: no cambian.
- **Opcional [CONTENIDO NUEVO]:** una frase en «Qué mirar» 4, del tipo «En «Días» la célula del cerebro se hincha poco: la natremia baja poco». Refuerza el contraste con el caso 1.
- Con la alternativa 2.2, además: «Qué mirar» 1 y S5 · caso 1 («muy hinchada» → «hinchada») y la celda del caso 1.

Regenerar después `revision-fichas.md` si se toca algún texto. La instantánea de la hipertensión no debe cambiar.

## 5. Decisiones para Edu

| # | Decisión | Mi recomendación |
| --- | --- | --- |
| B1 | **Veredicto** [MODELO]: en «Días», la célula del cerebro reacciona de más en los casos 4, 5, 7 y 8. ¿Se corrige o se deja como límite conocido? | **Corregir.** Es un número y no rompe nada |
| B2 | **227 por debajo de 0** [MODELO]: de 2,05 a 1,35 (principal) o a 1,1 (alternativa, proporción estricta) | **1,35.** El SIADH conserva «↑↑» en «Días»; asimetría 1,5 |
| B3 | **229 por debajo de 0** [MODELO]: de 1,62 a 1 (con B2 en 1,35) o a 0,75 (con B2 en 1,1) | **1.** Vuelve al valor de partida: un ajuste menos |
| B4 | **Tabla** [MODELO]: caso 5 en «Días», célula de «↑↑» a «↑». Con la alternativa, también el caso 1 | **Sí, solo el caso 5** |
| B5 | **Tests nuevos:** célula «↑» en «Días» en los casos 4, 7 y 8 | **Sí** |
| B6 | **N6** [MODELO]: con la escala «horas», estudiar que «Días» tenga adaptación parcial y que la célula sin adaptar pase a «horas» | **Sí, decidirlo en la N6**, con revisión propia. No ahora |
| B7 | **Texto opcional** [CONTENIDO NUEVO]: frase en «Qué mirar» 4 sobre la célula en «Días» | **Sí**, una frase |
| B8 | **Fuentes:** añadir 29340311 y 3565577 a la bibliografía para citarlas en el motivo del ajuste | **Opcional.** Solo si se quieren ver en `calibracion.md`; entonces, cotejarlas |

**Sesión y modelo.** Aplicar B2–B5 es cambiar dos números, una celda y tres tests, y regenerar documentos: una sesión corta con Sonnet 5.5. Si se copian los números tal cual, no hace falta otra revisión mía. B6 sí la necesita, en la N6.
