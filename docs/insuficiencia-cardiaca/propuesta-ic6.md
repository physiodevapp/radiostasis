# Insuficiencia cardíaca — Fase IC6: tratamientos (propuesta v0.2)

**v0.2 · Aprobada por Edu el 27 nov 2026 con las opciones principales de la revisión de Fable (J1–J24).**

27 nov 2026 · v0.1: borrador de Opus 5.5 · 27 nov 2026 · **v0.2**: integra la revisión de Fable 5.2 (`docs/insuficiencia-cardiaca/revision-ic6-fable.md`). Edu pidió completar el tema siguiendo las recomendaciones sin consultarle cada paso: se aplican las opciones principales de J1–J24 (ver «Decisiones de Edu», al final). **No hay código**: es la entrada de la IC6b (programación y calibración) y de la IC6c (interfaz y fichas). Sigue el formato de `docs/natremia/propuesta-n6.md` y parte del alcance aprobado en la IC1 (`docs/insuficiencia-cardiaca/propuesta-modelo.md`, «Alcance», P7, P8, P12 y C44) y de lo que la calibración dejó para esta fase (`docs/insuficiencia-cardiaca/calibracion.md`, «Lo que queda para otras fases»: G3, G7, G8 y G24).

**Cómo se ha comprobado.** Dos veces, con el motor real (`src/motor/motor.ts`) y el modelo calibrado de la IC3c, en prototipos desechables que no se suben. El del borrador: los nodos y las relaciones como datos y una búsqueda de parámetros contra las flechas propuestas. El de la revisión: lo mismo con los pesos del borrador (reproduce sus números; los casos 1–15, diferencia 0), más una copia del motor con los tres cambios de J2, J3 y J9, que pasa los 617 tests del repositorio con las dos instantáneas sin regenerar. Los números de este documento son de esos prototipos, **sin calibrar**: dicen qué cabe y qué no, no cuánto vale cada peso. Las 54 frases están cotejadas literalmente con E-utilities (`scripts/cotejo.ts`, el mismo criterio que `npm run cotejar`) el 27 nov 2026: **54 de 54**.

## Resumen

La IC6 añade **9 tratamientos** como ruedas (0 = sin, 1 = dosis plena): los **cuatro pilares** de la FE reducida (IECA, ARA-II o ARNI; betabloqueante; antagonista de mineralocorticoides; iSGLT2), el **diurético de asa** (y la tiazida como bloqueo secuencial) y, solo en «Horas», el **asa intravenosa** y la **nitroglicerina intravenosa**. Reutiliza seis de los ocho fármacos de la hipertensión (relaciones 82–85, 87–89 y 91) sin cambiarlos y añade **20 relaciones nuevas**, que llenan el bloque reservado (350–369). Propone **25 casos** (16–40), un **aviso de potasio** y otro de combinación, y **tres cambios pequeños de motor** que no cambian los otros dos temas.

Lo que la IC6 quiere enseñar:

1. **Los pilares frenan la compensación que daña.** El remodelado tiene dos orígenes en el modelo: el daño (302) y las neurohormonas por encima de su umbral (329–331). Los cuatro pilares frenan los dos. No curan el daño, pero devuelven al corazón al lado compensado del salto de la C9: el caso que sin tratamiento llega al tope del sodio, con ellos equilibra.
2. **El diurético de asa alivia la congestión, no cambia el ventrículo.** Saca sodio y agua y baja la presión de llenado, pero no toca el remodelado ni la contractilidad. Con más de la cuenta da el perfil que faltaba: **seco y frío** (G24, C38). Y **cuando entran los pilares, el diurético se baja**: el riñón ya no retiene para compensar (caso 17).
3. **El betabloqueante primero empeora y después mejora.** En «Minutos» resta contractilidad (bloquea la 52); mantenido, frena el remodelado (331 y 302) y devuelve parte de la contractilidad perdida (359, que solo actúa desde el estado estable y solo donde hay daño). Por eso no se empieza en la descompensación, pero no se retira si ya se tomaba.
4. **En la FE conservada no hay remodelado que frenar.** El ventrículo rígido sale de la sobrecarga de presión y de la edad (304, 306 y 307), no de las neurohormonas: los bloqueantes neurohormonales no lo cambian. Lo que ayuda es quitar volumen (diurético, iSGLT2), con cuidado, porque el ventrículo rígido depende de la precarga.
5. **El ARNI sube el BNP y baja el NT-proBNP.** La neprilisina degrada el BNP, no el NT-proBNP: con el ARNI el péptido activo sube por el fármaco y el NT-proBNP sigue a la congestión. Es la trampa de la analítica de esta fase, y es también su beneficio: los péptidos que protege eliminan sodio, frenan la renina y dilatan.
6. **El abandono del tratamiento descompensa.** No es una rueda: es la pareja «con y sin tratamiento» del mismo corazón (P7 de la IC1).
7. **En «Horas», la descompensación aguda:** el asa intravenosa y la nitroglicerina bajan la presión de llenado en horas; los pilares no hacen nada en horas (su efecto es de estado estable) y el betabloqueante empezado ahí resta gasto. **Desde el tope de la escala el diurético no se ve** (caso 40): se enseña desde la descompensación reciente.

Lo que **no** cambia: ningún nodo, relación ni intensidad de la hipertensión ni de la natremia (las dos instantáneas lo vigilan), ninguna lista de bloqueo de la biblioteca (C40 de la revisión de la IC1) y ninguna flecha de los casos 1–15 de este tema (los tratamientos valen 0 en ellos). La 27 y la 53 entran en la calibración (G8, J14) con los casos 1–15 como límite.

## Nodos: 9 tratamientos

| Código | Rueda | Tipo | Reutiliza | Nombre y explicación en el tema |
| --- | --- | --- | --- | --- |
| F1 | IECA | Biblioteca (fase 4) | 87 | Igual |
| F2 | ARA-II | Biblioteca (fase 4) | 88 | Igual (en la insuficiencia, candesartán, valsartán, losartán) |
| F9 | **ARNI** (sacubitrilo-valsartán) | **Nuevo** (`arni`) | — | Valsartán, que bloquea el receptor AT1, más sacubitrilo, que inhibe la neprilisina |
| F3 | Betabloqueante | Biblioteca (fase 4) | 89 | **Propia del tema**: los de la insuficiencia (bisoprolol, carvedilol, metoprolol de liberación prolongada, nebivolol), que se empiezan a dosis baja y se suben despacio |
| F7 | Antagonista de mineralocorticoides | Biblioteca (fase 4, `espironolactona`) | 91 | **Nombre del tema**: «Antagonista de mineralocorticoides» (espironolactona, eplerenona) |
| F10 | **iSGLT2** | **Nuevo** (`isglt2`) | — | Inhibidor del cotransportador de sodio y glucosa 2 del túbulo proximal (dapagliflozina, empagliflozina) |
| F6 | Diurético de asa | Biblioteca (fase 4) | 84, 85 (y 248, de la natremia) | Por boca, a diario |
| F5 | Tiazida | Biblioteca (fase 4) | 82, 83 | **Explicación del tema**: en la insuficiencia, añadida al asa cuando no basta (bloqueo secuencial de la nefrona) |
| T7 | **Asa intravenosa** | **Nuevo** (`asaIntravenosa`), solo en «Horas» | — | Furosemida por vena en la descompensación aguda |
| T8 | **Nitroglicerina intravenosa** | **Nuevo** (`nitroglicerina`), solo en «Horas» | — | Vasodilatador venoso (y arterial a dosis altas) en la descompensación aguda |

Todos `tipo: 'farmaco'`, rango 0–1, etiquetas «sin · dosis plena», en la pestaña «Tratamientos» (como en la natremia). Los dos intravenosos salen marcados «solo en Horas» y girarlos pasa a «Horas», como los sueros (ya lo hace la interfaz: un tratamiento cuyas relaciones acaban todas en «horas»).

Fuera (J17): ivabradina, digoxina, hidralazina con nitratos, vericiguat, inotrópicos (dobutamina, levosimendán), acetazolamida, ultrafiltración y los dispositivos (resincronización, desfibrilador). Fuera también el **calcioantagonista** y el **alfabloqueante** de la biblioteca: no tienen papel en la FE reducida. Los inotrópicos piden su propia lección (suben el gasto y empeoran el pronóstico) y anularían la 343 con la contractilidad alta (G7).

## Cómo actúan

Los fármacos de la biblioteca actúan de dos maneras (`farmacos.ts`): **bloqueando relaciones** (IECA, ARA-II, betabloqueante, antagonista) y **sumando** sobre un nodo (diuréticos). En este tema se usan las dos y se añade el freno del remodelado, que es el que enseña la lección 1:

- **Bloqueo del tono** (lo de siempre). El IECA corta la 26 y la angiotensina II baja; el ARA-II y el ARNI cortan lo que la angiotensina II hace (y la angiotensina II sube: se ve y enseña); el antagonista corta la 34. Como el origen tiene tono normal, el bloqueo corta también el tono (`origenBloqueado` con `basal`). **En este tema ese corte del tono es la acción natriurética de estos fármacos**: desplazan el equilibrio del riñón hacia menos volumen. Por eso `soloExceso` no sirve aquí (J6): en los casos casi equilibrados la angiotensina II apenas pasa de 0 (C29) y no hay exceso que cortar.
- **Un eje, una fracción (J6).** El máximo de la 87 (IECA), el de la 88 (ARA-II), el de la 350 y la parte AT1 de la 352 (ARNI) **son el mismo número**, atado con un test. Con la misma fracción, el IECA y el ARA-II dan lo mismo en el modelo (daño 0,6: sodio 0,31 y 0,31), y el ARNI hace al menos lo que ellos, porque es un ARA-II con algo más (353 y 362). Lo que seca al sano no es cada fármaco (el IECA con el 0,35 de la hipertensión, sodio −0,14) sino la suma de los cuatro pilares (−0,79): la fracción se calibra baja, con el sano en la función objetivo.
- **Freno del remodelado** (350, 351, 357 y 360–364). El ARA-II y el betabloqueante no bajan la angiotensina II ni el simpático (bloquean el receptor), así que bloquean la 329 y la 331 con números propios. Y **todos los pilares frenan la 302** (daño → remodelado): el remodelado que sigue al infarto lo frenan aunque las neurohormonas circulantes estén casi en reposo (frases de la 357 y la 360–364). Sin esto, en el caso compensado ningún pilar tendría nada que frenar. **Los que van juntos suman como mucho 0,6** (J5): frenan y revierten en parte, no deshacen el infarto. La relación dice lo que se ve, no por qué; los textos dicen «frena el remodelado que sigue al daño», nunca «bloquea el daño» (J23).
- **Contractilidad recuperada (359, J9).** «Betabloqueante ⊘ 301», **solo desde el estado estable** (`desde: 'estable'`, nuevo en el motor): mantenido durante meses, devuelve parte de la contractilidad que el corazón dañado había perdido. No actúa sin daño (sano y FE conservada), ni en «Minutos», «Días» u «Horas».
- **Suma** (iSGLT2, ARNI sobre los péptidos, el antagonista sobre el potasio, los intravenosos).
- **Control de la frecuencia** (358): el betabloqueante frena la frecuencia de la fibrilación (308) y la taquimiocardiopatía (310).

**Las listas de la 88 y la 89 no se amplían** (C40): `filtrarReferencias` las deja en este tema en [27, 28, 29, 30, 31, 74] y [23, 51, 52] (la 32 y la 79 no están). La 91 queda en [34] (la 35 es del regaliz).

## Relaciones reutilizadas

| # | Relación | En este tema |
| --- | --- | --- |
| 82, 83 | Tiazida → Reabsorción de Na (−), → Potasio (−) | Tal cual; intensidad del tema en la calibración |
| 84, 85 | Asa → Reabsorción de Na (−), → Potasio (−) | La 84 **por debajo de 0,8** (la de la hipertensión; la natremia usa 0,7): con 0,8 el asa seca de más (F6). Partida: 0,69 |
| 248 | Asa → Reabsorción de agua (−) | De la natremia: sin el gradiente de la médula el colector no concentra la orina. En este tema sube la natremia de la insuficiencia (la hiponatremia dilucional mejora con el asa) |
| 87 | IECA ⊘ 26 | **Máximo del tema** (campo `maximo`, ya admitido en `cambios`): la fracción única del eje (J6). Partida: 0,2 |
| 88 | ARA-II ⊘ 27, 28, 29, 30, 31, 74 | **El mismo máximo que la 87** (test) |
| 89 | Betabloqueante ⊘ 23, 51, 52 | Máximo del tema. Es lo que resta gasto en «Minutos» (lección 3). Partida: 0,26 |
| 91 | Antagonista ⊘ 34 | Máximo del tema. Partida: 0,25 |

**No se importan** la 86, la 90, la 92 y la 93 (calcioantagonista y alfabloqueante), ni la 246 (tiazida ⊗ diuresis, de la natremia): sin ella la tiazida del tema no da hiponatremia por sí sola, que no es la lección aquí (J12).

## Relaciones nuevas (350–369)

Pesos de partida (sin calibrar; ver «Pesos de partida para la IC6b»). **Todas tienen frase literal cotejada** (apartado siguiente); ninguna es un supuesto. La 354 y la igualdad de las fracciones del eje son reglas del modelo, como la 237 de la natremia. «Horas»: `tiempo` y `hasta` en «horas», como los sueros de la natremia (solo actúan ahí).

| # | Relación | Signo | Partida | Tiempo | PMID | Por qué |
| --- | --- | --- | --- | --- | --- | --- |
| 350 | ARA-II ⊘ 329 | bloquea | máx. = el de la 87 y la 88 | — | 13678869 | El ARA-II bloquea el receptor: la angiotensina II está alta, pero no remodela. Pareja de la 88 |
| 351 | Betabloqueante ⊘ 331 | bloquea | máx. 0,73 | — | 7897129, 24623099 | El simpático mantenido es tóxico para el miocardio; bloquear el receptor β frena su remodelado |
| 352 | ARNI ⊘ 27, 28, 29, 30, 31, 74, 329 | bloquea | máx. = el de la 87 y la 88 | — | 25176015 | El valsartán del ARNI es un ARA-II: la misma lista que la 88 y la 350 juntas, con la misma fracción |
| 353 | ARNI → Péptidos natriuréticos | + | 0,15 | Minutos | 30846338 | La neprilisina degrada los péptidos natriuréticos: al inhibirla, el BNP sube. Con 0,03 no se veía (J7); los péptidos de más dan natriuresis (333), frenan la renina (334) y dilatan (335): es lo que el ARNI hace de más que un ARA-II |
| 354 | ARNI → NT-proBNP | − | = 353 × 336 (test) | Minutos | 30846338, 25403646 | El NT-proBNP no es sustrato de la neprilisina: el modelo le descuenta lo que el fármaco sube del BNP. Compensa bien lejos de la saturación; cerca del tope descuenta hasta 0,06 de más (test: ≤ 0,08) |
| 355 | iSGLT2 → Reabsorción de Na | − | 0,06 | Minutos | 32410463 | Natriuresis en el túbulo proximal, sin activar las neurohormonas. La calibración la sube hasta donde quepa con el sano en «=» (J13) |
| 356 | Antagonista de mineralocorticoides → Potasio | + | 0,25 | Días | 24716680, 15295047 | Retiene potasio. En el modelo la 81 no lo da (F4) y el IECA no le suma (J8): lo dice «Qué mirar» del caso 33 |
| 357 | iSGLT2 ⊘ 302 | bloquea | máx. 0,1 | — | 33197559 | Revierte el remodelado de la FE reducida (EMPA-TROPISM). El mecanismo no está claro: la relación dice lo que se ve, no por qué |
| 358 | Betabloqueante ⊘ 308, 310 | bloquea | máx. 0,6 (0,6–0,8) | — | 11975840, 31456374 | Frena el nódulo auriculoventricular: controla la frecuencia de la fibrilación y, con ella, revierte la taquimiocardiopatía. La fibrilación es una causa: el bloqueo actúa sobre la desviación (J10) |
| 359 | **Betabloqueante ⊘ 301, `desde: 'estable'`** | bloquea | máx. 0,3 | **Estable** | 7897129 | La función del ventrículo cae el primer día y mejora desde el primer mes: mantenido, devuelve parte de la contractilidad perdida. Solo donde hay daño (J9) |
| 360 | IECA ⊘ 302 | bloquea | máx. 0,15 | — | 2967917 | Tras el infarto el ventrículo se dilata poco a poco; el IECA lo frena |
| 361 | ARA-II ⊘ 302 | bloquea | máx. = 360 | — | 12225725 | El valsartán revierte el remodelado (Val-HeFT) |
| 362 | ARNI ⊘ 302 | bloquea | máx. 0,2 | — | 31475295 | Remodelado inverso con sacubitrilo-valsartán (PROVE-HF) |
| 363 | Antagonista ⊘ 302 | bloquea | máx. 0,1 | — | 11094035 | La espironolactona limita la fibrosis (recambio de la matriz), aparte de su efecto en el riñón |
| 364 | Betabloqueante ⊘ 302 | bloquea | máx. 0,2 | — | 14707020, 7897129 | El carvedilol frena el remodelado tras el infarto (CAPRICORN); el metoprolol lo revierte a los 18 meses |
| 365 | Asa intravenosa → Reabsorción de Na | − | 2,5 | **Horas** | 2860833, 30600580 | En unas horas, varios litros de orina y la presión de llenado baja. Es la 84 por vena y a dosis de ataque |
| 366 | Asa intravenosa → Potasio | − | 0,3 | **Horas** | 29540487, 7388366 | Como la 85: llega mucho sodio al colector y se secreta más potasio |
| 367 | Asa intravenosa → Reabsorción de agua | − | 0,6 | **Horas** | 2860833 | Como la 248: sin el gradiente de la médula la orina sale abundante y poco concentrada |
| 368 | Nitroglicerina intravenosa → Precarga | − | 0,4 | **Horas** | 99030 | Los nitratos dilatan sobre todo las venas: baja el llenado del ventrículo y la presión de llenado |
| 369 | Nitroglicerina intravenosa → Resistencia vascular periférica | − | 0,2 | **Horas** | 99030 | A dosis altas dilata también las arteriolas: con la contractilidad baja, el gasto sube algo (la 343, desajuste de poscarga) |

**Bloqueos de la 302 (J5).** Los que van juntos —el mayor de IECA, ARA-II y ARNI, más betabloqueante, antagonista e iSGLT2— suman como mucho **0,6**, con este orden: 364 ≥ 362 ≥ 360 = 361 > 363 y 357. Un test lo vigila. Con la partida de la tabla: caso 16, remodelado 0,35 → 0,14; caso 18, 0,78 → 0,24.

**Cuentas:** 20 nuevas, 350–369: el bloque de los tratamientos queda lleno (lo que llegue después va a la reserva 390–399, P12 de la IC1). Se probó y se quitó una «iSGLT2 → diuresis» por la glucosuria: no hay frase que diga que la glucosuria aumenta la diuresis en la insuficiencia.

**Las 350–369 van en un archivo nuevo de la biblioteca** (`src/fisiologia/tratamientos-corazon.ts`), que solo importa este tema, como `corazon.ts`. Los artículos nuevos entran en la bibliografía común cuando una relación o un caso los usa (C40).

## Frases (cotejadas el 27 nov 2026: 54 de 54)

| PMID | Frase literal | Para |
| --- | --- | --- |
| 13678869 | «Angiotensin II type 1 receptor blockers have favourable effects on haemodynamic measurements, neurohumoral activity, and left-ventricular remodelling when added to angiotensin-converting-enzyme (ACE) inhibitors in patients with chronic heart failure (CHF).» | 350 (el remodelado; no respalda dar los dos juntos, J22) |
| 7897129 | «Long-term therapy with metoprolol results in a reversal of maladaptive remodeling with reduction in left ventricular volumes, regression of left ventricular mass and improved ventricular geometry by 18 months.» | 351, 364 |
| 7897129 | «Patients with heart failure treated with metoprolol do not demonstrate an improvement in systolic performance until after 1 month of therapy and may have a mild reduction in function initially.» | 359 (bloqueo de la 301 desde el estado estable); casos 23–25 |
| 7897129 | «Patients treated with metoprolol had an initial decline (day 1 vs. day 0) in ventricular function (increase in end-systolic volume and decrease in ejection fraction).» | Caso 23 |
| 25176015 | «We compared the angiotensin receptor-neprilysin inhibitor LCZ696 with enalapril in patients who had heart failure with a reduced ejection fraction.» | 352 |
| 25176015 | «LCZ696 was superior to enalapril in reducing the risks of death and of hospitalization for heart failure.» | Caso 16 |
| 25176015 | «The LCZ696 group had higher proportions of patients with hypotension and nonserious angioedema but lower proportions with renal impairment, hyperkalemia, and cough than the enalapril group.» | Caso 22; avisos |
| 30846338 | «Natriuretic peptides are substrates of neprilysin; hence, B-type natriuretic peptide (BNP) concentrations rise with neprilysin inhibition.» | 353 |
| 30846338 | «In comparison, NT-proBNP is not a substrate of neprilysin inhibition, and thus may lead to less clinical confusion when measured within 8 to 10 weeks of drug initiation.» | 354 |
| 25403646 | «LCZ696 led to an early and sustained reduction in biomarkers of myocardial wall stress and injury (N-terminal pro-B-type natriuretic peptide and troponin) versus enalapril.» | 354; caso 22 |
| 32410463 | «Empagliflozin causes significant natriuresis, particularly when combined with loop diuretics, resulting in an improvement in blood volume.» | 355 |
| 32410463 | «This natriuresis was not, however, associated with evidence of neurohormonal activation because the change in norepinephrine was superior (P=0.02) and all other neurohormones were similar (P<0.34) during the empagliflozin versus placebo period.» | 355 |
| 33197559 | «Empagliflozin administration to nondiabetic HFrEF patients significantly improves LV volumes, LV mass, LV systolic function, functional capacity, and quality of life when compared with placebo.» | 357 |
| 31456374 | «Therapeutic options include rate control, anti-arrhythmic drugs, or catheter ablation.» | 358 |
| 31456374 | «Early recognition of T-CMP with appropriate treatment of the arrhythmia culprit will lead to the recovery of LV function.» | 358; caso 34 |
| 11975840 | «Intravenous beta-blockers, verapamil, or diltiazem may be used to immediately slow a fast ventricular rate associated with atrial fibrillation.» | 358 (J10, J22) |
| 11975840 | «A fast ventricular rate associated with atrial fibrillation may cause tachycardia-related cardiomyopathy.» | 358; caso 34 |
| 41282304 | «Nevertheless, HF guidelines clearly state that β-blockers should be used with caution during the acute decompensation phase to avoid the negative inotropic effect that may exacerbate the condition.» | Caso 25 |
| 41282304 | «Rapid atrial fibrillation (rapid AF) often induces or exacerbates acute heart failure (HF).» | Caso 35 (desencadenante) |
| 2967917 | «This preliminary study indicates that after anterior myocardial infarction, ventricular enlargement is progressive and that captopril may attenuate this process, reduce filling pressures, and improve exercise tolerance.» | 360 |
| 12225725 | «The Val-HeFT echocardiographic substudy of 5,010 patients with moderate heart failure demonstrated that valsartan therapy taken with either ACEI or BB reversed LV remodeling.» | 361 |
| 31475295 | «The observed reverse cardiac remodeling may provide a mechanistic explanation for the effects of sacubitril-valsartan in patients with HFrEF.» | 362 |
| 11094035 | «In congestive heart failure (CHF), extracellular matrix turnover is a major determinant of cardiac remodeling.» | 363 |
| 11094035 | «These results suggest that limitation of the excessive extracellular matrix turnover may be one of the various extrarenal mechanisms contributing to the beneficial effect of spironolactone in patients with CHF.» | 363 |
| 14707020 | «In patients with left ventricular dysfunction after acute myocardial infarction treated with ACE inhibitors, carvedilol had a beneficial effect on ventricular remodeling, which may, in part, mediate the substantial clinical beneficial effects of carvedilol in this patient population.» | 364 |
| 2860833 | «During the next 3.5 hours the patients had diuresis (2085 +/- 1035 mL) and the expected fall in filling pressure (28 +/- 7 to 22 +/- 10 mm Hg, p less than 0.01).» | 365, 367; caso 27 |
| 2860833 | «Intravenous furosemide, in patients with severe chronic heart failure, is associated with acute pump dysfunction temporally related to activation of the neurohumoral axis.» | Límites (el empeoramiento de los primeros 20 minutos no se modela) |
| 30600580 | «The goal of therapy in those patients is the relief of congestion through achieving a state of euvolaemia, mainly through the use of diuretic therapy.» | 365; casos 17 y 27 |
| 99030 | «Thus, vasodilators increase cardiac output (CO) by diminishing peripheral vascular resistance (PVR) and/or decrease increased left ventricular end-diastolic pressure (LVEDP) (ventricular preload) by diminishing venous tone.» | 368, 369 (la candidata de la G7) |
| 99030 | «nitrates principally cause venodilation (decrease LVEDP)» | 368 (trozo de una frase más larga; el cotejo lo admite) |
| 99030 | «With depressed CO plus highly increased LVEDP and increased PVR, nitrates also induce some increase of CO by reducing PVR.» | 369 |
| 27226353 | «Intravenous nitrates are widely used in the management of acute heart failure syndrome (AHFS) yet with lack of robust evidence to support their use.» | Ficha de la nitroglicerina; límites |
| 13678871 | «Candesartan has a moderate impact in preventing admissions for CHF among patients who have heart failure and LVEF higher than 40%.» | Caso 30 |
| 19001508 | «Irbesartan did not improve the outcomes of patients with heart failure and a preserved left ventricular ejection fraction.» | Caso 30 |
| 24716680 | «In patients with heart failure and a preserved ejection fraction, treatment with spironolactone did not significantly reduce the incidence of the primary composite outcome of death from cardiovascular causes, aborted cardiac arrest, or hospitalization for the management of heart failure.» | Caso 30 |
| 31475794 | «Sacubitril-valsartan did not result in a significantly lower rate of total hospitalizations for heart failure and death from cardiovascular causes among patients with heart failure and an ejection fraction of 45% or higher.» | Caso 30 (J22) |
| 24716680 | «Treatment with spironolactone was associated with increased serum creatinine levels and a doubling of the rate of hyperkalemia (18.7%, vs. 9.1% in the placebo group) but reduced hypokalemia.» | 356; aviso de potasio |
| 34449189 | «Empagliflozin reduced the combined risk of cardiovascular death or hospitalization for heart failure in patients with heart failure and a preserved ejection fraction, regardless of the presence or absence of diabetes.» | Caso 32 |
| 36027570 | «Dapagliflozin reduced the combined risk of worsening heart failure or cardiovascular death among patients with heart failure and a mildly reduced or preserved ejection fraction.» | Caso 32 |
| 15295047 | «However, life-threatening hyperkalemia can occur when these drugs are used together.» | 356; aviso de potasio; caso 33 |
| 18443260 | «Identifiable factors contributing to HF hospitalization were captured at admission and included ischemia, arrhythmia, nonadherence to diet or medications, pneumonia/respiratory process, hypertension, and worsening renal function.» | Caso 38 (abandono) |
| 26251094 | «These data suggest beta-blockers should be continued in ADHF patients if their clinical picture allows.» | Caso 25 |
| 10471456 | «Blockade of aldosterone receptors by spironolactone, in addition to standard therapy, substantially reduces the risk of both morbidity and death among patients with severe heart failure.» | Caso 16 |
| 10023943 | «Beta-blocker therapy had benefits for survival in stable heart-failure patients.» | Caso 24 |
| 10023943 | «Results should not, however, be extrapolated to patients with severe class IV symptoms and recent instability because safety and efficacy has not been established in these patients.» | Caso 25 |
| 10376614 | «Metoprolol CR/XL once daily in addition to optimum standard therapy improved survival.» | Caso 24 |
| 31535829 | «Among patients with heart failure and a reduced ejection fraction, the risk of worsening heart failure or death from cardiovascular causes was lower among those who received dapagliflozin than among those who received placebo, regardless of the presence or absence of diabetes.» | Caso 16 |
| 22336795 | «Diuretics are regarded as the first-line treatment for patients with congestive heart failure since they provide symptomatic relief.» | Casos 17 y 29 |
| 22336795 | «The effects of diuretics on disease progression and survival remain unclear.» | Lección 2 (matiz: ver P5) |
| 38934966 | «Adding HCTZ to intravenous furosemide seems to be effective strategy for improving diuretic response in AHF without treatment effect modification according to baseline LVEF.» | Caso 20 (bloqueo secuencial) |
| 29500794 | «You need to treat patients, who are truly resistant to the loop diuretics, by administering the diuretics as intravenous bolus injection followed by continuous infusion, and/or by sequential nephron blockade by adding the thiazide diuretics.» | Caso 20 |
| 30283782 | «Peptidase inhibitor therapies such as angiotensin converting enzyme (ACE) and neprilysin inhibitors increase bradykinin levels, and the challenge for such therapies is to achieve the beneficial cardiovascular and renal effects without the adverse consequences such as angioedema that may result from increased bradykinin levels.» | Aviso de combinación (IECA con ARNI) |
| 6326629 | «These findings support experimental evidence that the renin-angiotensin system is important in the pathogenesis of hyponatremia in patients with severe heart failure treated with diuretics.» | Casos 16, 18 y 19: la natremia con los pilares (J14) |
| 6372563 | «Treatment with furosemide is necessary to promote natriuresis and correction of hyponatremia in patients with severe heart failure treated with captopril; the renal vascular action of captopril enhances the effectiveness of furosemide.» | Casos 18 y 19 (J6, J14) |

La 366 reutiliza los PMID y la frase de la 85 (29540487 y 7388366, ya en la bibliografía). 41282304 ya no respalda la 358 (su frase era floja, J22): se queda para los casos 25 y 35. Candidatos que **no** se usan: 34447992 y 37622666 (guía ESC 2021 y 2023: sin resumen en PubMed; su texto completo no está en PubMed Central), 32865377 (EMPEROR-Reduced: basta DAPA-HF), 4697939 (Dikshit 1973, la venodilatación de la furosemida: sin resumen; y 2860833 dice lo contrario en los primeros minutos, ver Límites) y 3037893 (el IECA y el potasio: solo haría falta con la alternativa de J8).

## Escala «Horas» en la insuficiencia cardíaca

### Qué representa

«Horas» = **las primeras horas de una descompensación aguda en urgencias**, con el patrón de la natremia (`simularHoras`): primero el paciente sin tratamientos (partida), después, encima, lo que se le pone, con lo lento congelado.

| Paso | En este tema |
| --- | --- |
| 1. Partida | Las causas en «Días» (**aguda**, «descompensación reciente»: la retención en marcha, el caso 2) o en estado estable (**crónica**, «estado estable»: el remodelado hecho). **En este tema la partida por defecto es la aguda** (J1); en la natremia sigue siendo la crónica |
| 2. Encima | Los tratamientos y el desencadenante (la fibrilación, J3). El asa y la nitroglicerina intravenosas solo actúan aquí (365–369) |
| 3. Lo lento, congelado | Las relaciones de estado estable (el remodelado, 302 y 326–331; la 304, la 306 y la 307 de la rigidez; la 310; la 41 y la 66 del riñón) actúan con el valor de partida en la crónica y siguen apagadas en la aguda. **Y con las dosis de la partida** (J2): un bloqueo sobre una relación congelada tampoco cambia en horas. Los bloqueos `desde: 'estable'` (359) no actúan |

**Paso y amortiguación (G3, J11).** «Horas» converge con la amortiguación del tema (0,15) y el paso 0,005, que se queda. Como «Días», depende algo de los dos (caso 28, presión de llenado: 0,226 con el paso 0,005; 0,266 con 0,001): test de banda también en «Horas» y ningún umbral de sus casos con menos de 0,05 de margen.

**Lo que «Horas» enseña solo, sin relaciones nuevas:** los pilares no actúan en horas y el betabloqueante empezado ahí resta gasto (la 52 bloqueada es de minutos). Partida aguda del caso 2: gasto −0,49 sin tratar y **−0,62** con el betabloqueante; partida crónica del caso 3: −0,61 y **−0,72**, con el remodelado igual que la partida (0,78).

### Desde el tope no se ve (F1, J1)

En este tema «descompensado» quiere decir «no equilibra», y lo que no equilibra acaba en el tope del acumulador. La partida crónica de un caso descompensado es siempre el tope, y ahí los nodos están en la parte plana de la curva: ni el asa intravenosa (presión de llenado 0,90 → 0,90) ni la nitroglicerina (0,89) se ven, con ningún peso. Desde la partida aguda sí (0,68 → 0,57 con el asa → 0,23 con las dos), y desde una crónica que equilibra, también (daño 0,4: 0,47 → 0,29).

Por eso:

- Los casos del asa intravenosa y de la nitroglicerina van con la **partida aguda**, y es la que sale por defecto.
- El interruptor lleva nombres del tema: «Descompensación reciente (días)» y «Estado estable» (`vista.textos.horas`).
- **Nota de tope en «Horas»** (interfaz, IC6c): si la partida tiene el sodio o el volumen extracelular en el tope y hay un tratamiento intravenoso girado: «La partida está en el tope de la escala: el simulador no distingue cuánto líquido sobra y aquí el diurético no se ve. Prueba con la descompensación reciente.»
- El caso 40 lo deja escrito como límite.

Se probó una tercera partida («crónica reagudizada»: remodelado hecho y retención de unos días). Con el daño a tope mejora poco (0,87 → 0,83) y no compensa el cambio de motor.

### Desencadenantes (C44, J3): lista del tema

`horas.desencadenantes: ['fibrilacionAuricular']`: en «Horas» la partida no la lleva y actúa encima, como un tratamiento; en las otras tres escalas, como siempre. Cambio de motor de pocas líneas (`encimaDeHoras` añade la lista del tema); la hipertensión y la natremia no tienen lista y no cambian. **El nodo sigue siendo una causa**: su bloqueo actúa sobre la desviación, no sobre un tono que no tiene.

- **En «Horas», la fibrilación es siempre «la que empieza».** No se puede poner en esa escala un paciente con la fibrilación de siempre (casos 9 y 10): la nota de «Horas» lo dice. La 310 (taquimiocardiopatía, de estado estable) se queda congelada en 0: una fibrilación de horas no ha debilitado el ventrículo.
- La sal no entra en la lista: en horas apenas mueve el sodio (la 204 es de días) y su lección ya es el caso 11.
- Caso 35: fibrilación que empieza sobre el ventrículo rígido del caso 6.

### Tratamiento de base (J4)

La partida va sin tratamientos y todo lo que se gira va encima, como en la natremia. Enseña «los pilares no actúan en horas» y «el betabloqueante no se empieza en la descompensación» (casos 25 y 26). Límite: no hay paciente «con su tratamiento de siempre» en «Horas».

### El abandono del tratamiento (P7 de la IC1, J19)

No es una rueda ni sale en «Horas». Es la **pareja del caso 16 y el caso 38**: el mismo corazón con y sin los pilares. En la IC8, un reto («este paciente estaba compensado y ha ingresado: ¿qué ha dejado?»).

## Cambios de motor (IC6b)

Tres, pequeños, probados juntos en la revisión: **los 617 tests pasan con las dos instantáneas sin regenerar.**

| # | Cambio | Por qué no cambia los otros temas |
| --- | --- | --- |
| J2 | En «Horas», una relación congelada ve su origen **con las dosis de la partida**, no con las de hoy (`sumaEntradas`). `bloqueosActivos` y `aporteRelacion` siguen la misma regla, para que la ficha no diga otra cosa | La hipertensión no tiene «Horas» (y la regla no se extiende a la sesión de ejercicio, donde sí tiene bloqueos sobre relaciones lentas). En la natremia ningún bloqueo apunta a una relación de estado estable |
| J3 | `encimaDeHoras` añade los desencadenantes del tema | Ni la hipertensión ni la natremia tienen lista |
| J9 | Un bloqueo puede llevar `desde` (escala mínima). En «Horas», `desde: 'estable'` no actúa; en la sesión de ejercicio (IC7), sí | Ningún bloqueo de los otros temas lleva `desde` |

## Lo que dijo el prototipo del borrador, y lo que añade la revisión

**F1. Desde el tope, el diurético no se ve en «Horas».** Confirmado y no depende de los pesos (ver arriba). → J1.

**F2. Los pilares necesitan frenar la 302.** Confirmado. El 0,9 del betabloqueante era la búsqueda compensando que la 359 fuese una suma. → J5, suma ≤ 0,6.

**F3. «Lo que corta el tono de la retención de sodio vacía al sano».** **Corregido por la revisión.** Cada fármaco solo no vacía al sano con los máximos de la hipertensión (IECA, sodio −0,14; ARA-II, −0,14; betabloqueante, −0,09; antagonista, −0,17); lo que lo seca es la suma de los cuatro (−0,79, gasto −0,48). El ARA-II y el ARNI quedaron en 0,01 porque la búsqueda los apagó para salvar al sano con los pilares (el ARNI va en «los pilares» y el IECA no), no porque sean más débiles: con la misma fracción dan lo mismo que el IECA. Y `soloExceso` deja al ARA-II y al ARNI sin efecto en el daño 0,6 (sodio 1,00 y 0,94). → J6, una sola fracción.

**F4. El antagonista no sube el potasio por la vía de la aldosterona.** Confirmado: la actividad mineralocorticoide queda entre −0,10 y −0,17, donde ni la 37 ni la 81 actúan. La revisión añade que **el IECA no suma nada** (cardiorrenal con antagonista 0,59; con antagonista e IECA, 0,59). → J8.

**F5. El betabloqueante necesita la 359.** Confirmado, pero como suma sube la contractilidad del sano (+0,15) y la del ventrículo rígido (+0,17, «↑»). → J9, bloqueo de la 301 desde el estado estable (sano −0,05; caso 6 −0,03; daño 0,6, −0,56 → −0,43 y fuera del tope).

**F6. El asa a dosis plena seca de más.** Confirmado, y con los pilares más: daño 1 con pilares y asa plena, volumen −0,77 y gasto −0,66; con media dosis, presión de llenado 0,34 y gasto −0,52. Es una lección (caso 17).

**F7. El asa sola no saca del tope al caso 3; con la tiazida sí.** Confirmado (caso 20).

**F8. En la FE conservada no hay nada que frenar.** Confirmado. El iSGLT2 no hace nada con la 355 en 0,005; es un objetivo de la calibración (J13).

**Añadido por la revisión (J14). Los pilares bajan la natremia y el gasto** más de lo que deben: caso 18, natremia −0,69 (sin tratar, −0,21); caso 16, gasto −0,31 (sin tratar, −0,16); caso 30, gasto −0,43 (caso 6, −0,19). En la clínica el IECA corrige la hiponatremia dilucional (6326629). El motivo es que la descarga de la poscarga no compensa la precarga que se pierde: la PAM casi no baja (la 27 quedó en 0,25, G8).

**Añadido por la revisión (J10). El caso 34 pasaba por un artefacto:** la frecuencia 0,41 del borrador salía de marcar la fibrilación como fármaco en el prototipo. Con el nodo como causa y la 358 en 0,31, 0,56 («↑↑»).

### Pesos de partida para la IC6b

Sin calibrar: es el punto de partida, no una propuesta de valores. Son los de la «configuración de prueba» de la revisión.

| Relación | Peso | Relación | Peso |
| --- | --- | --- | --- |
| 84 (asa) | 0,69 | 89 (betabloqueante, máx.) | 0,26 |
| 85 (asa → potasio) | 0,07 | 351 (betabloqueante ⊘ 331) | 0,73 |
| 87 = 88 = 350 = AT1 de la 352 | **0,2** (atadas) | 358 (betabloqueante ⊘ 308, 310) | **0,6** |
| 91 (antagonista, máx.) | 0,25 | 359 (betabloqueante ⊘ 301, estable) | **0,3** |
| 356 (antagonista → potasio) | 0,25 | 360 = 361 (IECA, ARA-II ⊘ 302) | **0,15** |
| 353 (ARNI → péptidos); 354 = 353 × 336 | **0,15** | 362 (ARNI ⊘ 302) | **0,2** |
| 355 (iSGLT2 → reabsorción) | 0,06 | 363 (antagonista ⊘ 302) | **0,1** |
| 357 (iSGLT2 ⊘ 302) | **0,1** | 364 (betabloqueante ⊘ 302) | **0,2** |
| `horizonteHoras` | 0,2 | 365, 366, 367 (asa intravenosa) | 2,5 · 0,3 · 0,6 |
| 27 y 53 | en la búsqueda (G8) | 368, 369 (nitroglicerina) | 0,4 · 0,2 |

### Cómo se calibra (J24)

1. **Parámetros atados**, con test: 87 = 88 = 350 = AT1 de la 352; 354 = 353 × 336; los bloqueos de la 302 que van juntos, ≤ 0,6 y en su orden.
2. **La búsqueda no puede apagar un fármaco**: suelo de 0,1 en la acción principal de cada pilar.
3. **El sano en la función objetivo desde el principio**: con cada pilar, volumen «=» (≥ −0,15); con los cuatro, volumen y gasto «= o ↓».
4. **La 27 y la 53 entran en la búsqueda** (G8), con las flechas de los casos 1–15 como límite.
5. **Restricciones de J14**: natremia con los pilares no más baja que sin tratar en más de 0,1 (casos 16, 18 y 30); gasto del 16 no más bajo que el del 38 en más de 0,1; PAM del 16 «= o ↓».
6. **El prototipo, con los nodos del tipo que tendrán** (la fibrilación, causa).
7. Lo que no quepa va como `pendientes` con su motivo, hasta que Edu decida. No se fuerza.

## Casos de tratamiento (16–40)

En estado estable salvo que se diga. «Pilares» = ARNI, betabloqueante, antagonista e iSGLT2 a dosis plena. Flechas con los umbrales de siempre; «frente a» = comparación con otro caso (diferencia mínima entre paréntesis), como las parejas de la natremia. **Prueba**: el valor con los pesos de partida de arriba y los tres cambios de motor, sin calibrar; ✗ = no cabe todavía (lo resuelve la IC6b o queda pendiente con su motivo).

| N.º | Caso | Ruedas | Esperado | Prueba |
| --- | --- | --- | --- | --- |
| 16 | Los pilares compensan la FE reducida | Daño 0,6, pilares | Sin tope del sodio (lo tiene sin ellos); remodelado «= o ↑» y al menos 0,15 menor que en el 38; presión de llenado «= o ↑» (de ↑↑); NT-proBNP ↑ (de ↑↑); contractilidad ↓ (de ↓↓); potasio = o ↑; PAM = o ↓. Frente al 38: natremia no más baja (0,1); gasto no más bajo (0,1) | Sodio −0,10; remodelado 0,14 (38: 0,35) ✓; presión de llenado 0,19; NT-proBNP 0,33; contractilidad −0,43; potasio 0,38; PAM −0,02 ✓. Natremia −0,19 frente a −0,06 **✗**; gasto −0,31 frente a −0,16 **✗** (J14) |
| 17 | Pilares y asa de más | Daño 0,6, pilares, asa 0,5 | Presión de llenado «=» y más baja que en el 16 (0,1); gasto más bajo que en el 16 (0,05). Al entrar los pilares, el diurético se baja | 0,02 frente a 0,19; −0,44 frente a −0,31 ✓ |
| 18 | Con el daño a tope, los pilares no bastan | Daño 1, pilares | Sigue congestionado: presión de llenado ↑↑ y NT-proBNP ↑↑ (el tope del sodio, si lo hay, declarado; no se exige); remodelado ↑ (de ↑↑); contractilidad ↓↓; natremia no más baja que la del 3 (0,1) | 0,76; 0,66; sodio 0,19 (sin tope); remodelado 0,24; −0,63 ✓. Natremia −0,69 frente a −0,21 **✗** (J14) |
| 19 | … y con el asa, sí | Daño 1, pilares, asa a la dosis que fije la calibración (0,5 de partida) | Sin tope; presión de llenado ↑ (de ↑↑) y al menos 0,15 más baja que en el 18; gasto no más bajo que en el 18 (0,15); natremia = o ↓ | Sodio −0,20; 0,34 frente a 0,76; −0,52 frente a −0,41 ✓; natremia −0,38 ✓. A dosis plena seca de más (volumen −0,77) |
| 20 | Resistencia al diurético y bloqueo secuencial | Daño 1, asa · Daño 1, asa, tiazida | Con el asa sola, tope; con la tiazida, sin tope, natremia ↓ o ↓↓ y potasio ↓ | Tope · sodio 0,32, natremia −0,23, potasio −0,23 ✓ (con los pesos de la tiazida de la biblioteca) |
| 21 | Cada pilar, por separado | Daño 0,6 con cada uno | Remodelado menor que sin tratamiento (0,03); el gasto no baja más de 0,1; el IECA y el ARA-II dan lo mismo (±0,03 en sodio, presión de llenado y gasto); con el ARNI, presión de llenado y NT-proBNP no más altos que con el IECA; salen del tope el IECA, el ARA-II, el ARNI y el betabloqueante | Remodelado 0,28–0,31 (sin: 0,35) ✓; gasto −0,17 a −0,20 ✓; IECA y ARA-II, sodio 0,35 y 0,35 ✓; ARNI 0,67 y 0,59 frente a 0,73 y 0,65 ✓; fuera del tope los cuatro (y el antagonista, 0,62); el iSGLT2, no |
| 22 | ARNI frente a IECA | Caso 16 · el 16 con IECA en vez de ARNI · sano con ARNI | Péptidos más altos con el ARNI (0,08); NT-proBNP igual o más bajo con el ARNI; en el sano con ARNI, NT-proBNP = | Péptidos 0,32 frente a 0,25 **✗** (por 0,01: la 353 sube algo); NT-proBNP 0,33 frente a 0,40 ✓; sano 0,06 ✓ |
| 23 | El betabloqueante, en minutos | Daño 1, betabloqueante · Minutos | Gasto más bajo que en el caso 1 (0,1); contractilidad ↓↓; frecuencia = (de ↑) | −0,64 frente a −0,53 ✓ (margen 0,01: que la calibración deje 0,03); −0,74; 0,08 ✓ |
| 24 | … y en estado estable | Daño 0,6, betabloqueante | Contractilidad mejor que sin él (0,1); remodelado menor que sin él (0,05); sin tope; gasto no peor (0,05) | −0,48 frente a −0,56 **✗** (por 0,02: la 359 sube algo); 0,28 frente a 0,35 ✓; sodio 0,19 ✓; −0,19 frente a −0,16 ✓ |
| 25 | El betabloqueante empezado en la descompensación | Daño 1, betabloqueante · Horas, partida aguda | Gasto más bajo que las mismas horas sin tratar (0,05) | −0,62 frente a −0,49 ✓ |
| 26 | Los pilares no actúan en horas | Daño 1, pilares · Horas, partida crónica | Remodelado, contractilidad y presión de llenado como la partida (±0,05); gasto más bajo | Remodelado 0,78 (partida 0,78) ✓ con J2; contractilidad −0,82 frente a −0,78; 0,90 y 0,90; gasto −0,71 frente a −0,61 ✓ |
| 27 | Asa intravenosa | Daño 1, asa intravenosa · Horas, partida aguda | Frente a las mismas horas sin tratar: presión de llenado más baja (0,1); volumen más bajo (0,15); natremia no más baja (0,1). Diuresis ↑; potasio ↓; perfil sigue húmedo | 0,57 frente a 0,68 (margen 0,01); 0,29 frente a 0,54; −0,30 frente a −0,27; 0,28; −0,35; húmedo y frío ✓ |
| 28 | Asa y nitroglicerina | Daño 1, asa y nitroglicerina intravenosas · Horas, aguda | Presión de llenado ↑ (de ↑↑), más baja que solo con el asa (0,15); PAM = | 0,23; 0,03 ✓ |
| 29 | Asa de más en la compensada (G24) | Daño 0,4, asa (la dosis la fija la calibración) | Perfil **seco y frío** | Presión de llenado 0,14, gasto −0,24 ✓ (margen 0,01) |
| 30 | La FE conservada con los pilares | Edad 1, hipertensión 0,6, pilares | Rigidez igual que en el caso 6; remodelado =; presión de llenado ↑ o ↑↑ (sigue húmeda); contractilidad = y FEVI =. Frente al 6: gasto no más bajo (0,15); natremia no más baja (0,1) | Igual; 0; 0,40; 0,00 y −0,03 ✓. Gasto −0,43 frente a −0,19 **✗**; natremia −0,32 frente a −0,03 **✗** (J14) |
| 31 | La FE conservada con asa | Edad 1, hipertensión 0,6, asa | Presión de llenado más baja que en el 6 (0,1); gasto ↓ | 0,39 frente a 0,54; −0,36 ✓ |
| 32 | La FE conservada con iSGLT2 | Edad 1, hipertensión 0,6, iSGLT2 | Presión de llenado algo más baja que en el 6 (0,03), o pendiente con su motivo | 0,53 frente a 0,54 **✗** (J13) |
| 33 | Hiperpotasemia | Daño 0,4, enfermedad renal 1, IECA, antagonista | Potasio ↑↑; creatinina ↑↑; aviso. Sin el antagonista, potasio ↑ (no ↑↑) | 0,59; 0,59; sin el antagonista 0,40 ✓ |
| 34 | Taquimiocardiopatía con betabloqueante | Fibrilación 1, betabloqueante | Frecuencia ↑ (de ↑↑); contractilidad mejor que sin él (0,1); FEVI = o ↓; gasto no más bajo que sin él (0,1) | 0,33 (de 0,78); −0,15 frente a −0,26 ✓ (margen 0,01); −0,15; −0,17 frente a −0,09 ✓ |
| 35 | La fibrilación que empieza | Edad 1, hipertensión 0,6; fibrilación encima · Horas, crónica | Presión de llenado ↑↑ y más alta que la partida (0,15); gasto ↓; perfil húmedo; remodelado y contractilidad como la partida (±0,05) | 0,74 frente a 0,54; −0,30; 0 y 0,06 frente a 0,03 ✓ |
| 36 | Control: sano con los pilares | Pilares | Volumen = o ↓; gasto = o ↓; potasio = o ↑; contractilidad = o ↓ | −0,29; −0,27; 0,32; −0,01 ✓ |
| 37 | Control: sano con asa | Asa | Volumen ↓; potasio ↓; renina ↑ | −0,31; −0,10 **✗** (la 85 en 0,07 se queda corta); 0,39 |
| 38 | El abandono | Daño 0,6 (el 16 sin los pilares) | Vuelve el tope; remodelado ↑; presión de llenado ↑↑; NT-proBNP ↑↑ | Tope; 0,35; 0,83; 0,68 ✓ |
| 39 | Control: sano con nitroglicerina | Nitroglicerina · Horas | Precarga ↓; gasto ↓; presión de llenado =; PAM = o ↓ | −0,23; −0,22; 0,00; −0,04 ✓ |
| 40 | El asa intravenosa desde el tope | Daño 1, asa intravenosa · Horas, partida crónica | Presión de llenado como la partida (±0,05); sodio urinario ↑↑; tope declarado («desde el tope el simulador no distingue cuánto líquido sobra») | 0,90 y 0,90; 0,82 ✓ |

**Las parejas que enseñan:** 16 frente a 38 (el abandono); 16 frente a 17 (al entrar los pilares, el diurético se baja); 16 frente a 18 (cuánto daño compensan los pilares); 18 frente a 19 y 20 (el diurético y su resistencia); 23 frente a 24 y 25 (el betabloqueante, primero peor y después mejor, y por qué no se empieza en la descompensación); 27 frente a 28 (diurético y vasodilatador); 27 frente a 40 (por qué se enseña desde la descompensación reciente); 28 frente a 39 (el vasodilatador, con y sin congestión); 16 frente a 30 (FE reducida frente a conservada); 22 (la trampa del BNP).

**Los casos 1–15 no cambian** (los tratamientos valen 0): se comprueba con el test de siempre, y conviene añadir el caso 16 con la dosis 0 para ver que es el 38.

## Avisos

| Aviso | Cuándo sale | Texto (borrador) | Fuentes |
| --- | --- | --- | --- |
| **Potasio alto** | Potasio ↑↑ (≥ 0,5) con el antagonista (≥ 0,15) | «Potasio muy alto. El antagonista de mineralocorticoides retiene potasio, y más con un IECA, un ARA-II o un ARNI y si el riñón filtra poco. Hay que medirlo.» | 15295047, 24716680 |
| **Combinación que no se hace** | ARNI con IECA, o ARNI con ARA-II (más de 0,15 cada uno) | Con IECA: «El IECA y el ARNI no se dan juntos: los dos suben la bradicinina y el riesgo de angioedema.» Con ARA-II: «El ARNI ya lleva un ARA-II: juntos doblan el bloqueo.» | 30283782, 25176015 |

El aviso de potasio **mira el potasio y el antagonista, no la combinación** (J8): en el modelo el IECA no suma al potasio, y un aviso que exigiera la combinación desaparecería al quitar el IECA con el potasio igual de alto. El texto cuenta la combinación como hecho clínico, con su frase. Va en `avisos` del tema con su umbral, su test y sus frases cotejadas (`frasesDeCasosYAvisos`). El de combinación es de interfaz: no mira ningún valor del modelo. IECA con ARA-II no lleva aviso propio (su precio es el potasio). **Sin aviso de hipotensión** (J18): la PAM se sostiene en todos los casos; el límite va escrito en las fichas del IECA, el ARNI y la nitroglicerina («en la clínica la presión baja limita la dosis; en el simulador la presión se sostiene»).

## Interfaz (IC6c, sin diseño nuevo)

- Pestaña «Tratamientos» con las 9 ruedas, en el orden de la clínica: pilares (ARNI, IECA, ARA-II, betabloqueante, antagonista, iSGLT2), diuréticos (asa, tiazida) y, marcados «solo en Horas», los dos intravenosos.
- «Horas» en el selector de escala con el interruptor de la partida —**por defecto, «Descompensación reciente (días)»**; la otra, «Estado estable»— y su nota, que dice también que en «Horas» la fibrilación es la que empieza; los textos, en `vista.textos.horas` del tema. La nota de tope (J1).
- La vista «corazón» ya enseña todo lo que se mueve (precarga, presión de llenado, remodelado, edemas, el perfil). Lo que falta, si hace falta, es **una marca de «sin tope»** en el caso 16 frente al 38. No pide modo diseño.
- La ficha de una relación bloqueada en «Horas» sigue la regla de J2 (no dice «bloqueada» si el motor no la bloquea).
- Fichas de los 9 tratamientos (3 nuevas, 4 con texto del tema, 2 intravenosas) y «Qué mirar» de los casos 16–40. Los errores frecuentes nuevos (IC-E15…): «el diurético mejora el pronóstico como los pilares» (22336795: no está claro); «si el BNP sube con el ARNI, la insuficiencia empeora» (30846338); «el betabloqueante está contraindicado en la insuficiencia» (10023943); «en la FE conservada sirven los mismos fármacos» (19001508, 24716680, 31475794, 34449189). Reglas de redacción de J23: «frena el remodelado que sigue al daño», «devuelve parte de la contractilidad perdida»; nunca «bloquea el daño». Los textos los revisa Fable 5.2.

## Límites conocidos (previstos)

- **Sin pronóstico.** El modelo no tiene mortalidad ni ingresos: la lección de los pilares se ve en el remodelado, la contractilidad, el NT-proBNP y el tope del sodio, que son su mecanismo, no su resultado. La ficha lo dice.
- **El diurético y la supervivencia.** «El asa no cambia el pronóstico» es la forma corta: lo cierto es que no está claro (22336795), porque no hay ensayos grandes. La ficha usa esa frase.
- **Los primeros minutos del asa intravenosa** empeoran la bomba (vasoconstricción y neurohormonas, 2860833); el modelo no lo ve: en «Horas» solo hay el efecto de las horas siguientes. Tampoco la venodilatación precoz que se le atribuía.
- **La nitroglicerina** se usa mucho en la aguda con poca evidencia (27226353); el modelo la pone porque enseña la precarga y la 343 (G7), no porque sea un pilar.
- **La dosis plena** es una rueda de 0 a 1; no hay titulación ni «empezar bajo y subir despacio», que es como se usa el betabloqueante. Lo dice la ficha.
- **La presión arterial** se sostiene con los pilares; en la clínica la hipotensión limita la dosis.
- **El iSGLT2** hace en el modelo menos de lo que hace en la clínica (J13): su mecanismo no está claro y el modelo solo tiene una natriuresis pequeña y el freno del remodelado.
- **El potasio** del antagonista sale de una relación directa (356), no del receptor del colector, y **el IECA no le suma** (J8).
- **La 354** descuenta algo de más cerca del tope (hasta 0,06).
- **En «Horas», la fibrilación es siempre la que empieza**; y no hay paciente con su tratamiento de base.
- **La FE ligeramente reducida y la FE mejorada** siguen sin caso propio.
- **La natremia y el gasto con los pilares** (J14): lo que la calibración no consiga queda pendiente con su motivo.
- **F1**: desde el tope el diurético no se ve en la presión de llenado (caso 40).

## Plan de la IC6

| Paso | Qué | Modelo y sesión |
| --- | --- | --- |
| IC6a | Borrador (v0.1) | Opus 5.5 (hecho) |
| IC6a' | Revisión fisiológica y de fuentes (`revision-ic6-fable.md`, J1–J24) y esta v0.2 | Fable 5.2, sesión aparte (hecho) |
| IC6b | Los tres cambios de motor con sus tests (J2, J3, J9); `src/fisiologia/tratamientos-corazon.ts` (350–369 con frases en la bibliografía), nodos nuevos, importación en el tema, `horizonteHoras`, lista de desencadenantes, aviso de potasio, casos 16–40 como tests, calibración según «Cómo se calibra» con su tabla (relación, antes, después, motivo), cotejo de frases. Las instantáneas de la hipertensión y la natremia sin regenerar; `npm run fuentes` de los otros dos temas sin cambios | **Opus 5.5** (calibración larga: sesión nueva) |
| IC6b' | Revisión de la calibración: la fracción del eje, los pendientes de J13 y J14 y «Horas» | **Fable 5.2, sesión aparte** |
| IC6c | Pestaña «Tratamientos», «Horas» con la partida y sus notas, fichas de los 9 tratamientos, «Qué mirar» de los casos 16–40, avisos, capturas y `docs/insuficiencia-cardiaca/revision-fichas.md` regenerado | Opus 5.5; los textos los revisa Fable 5.2. Los retoques pequeños de interfaz pueden ir con Sonnet 5.5 |

## Decisiones de Edu

Edu aprobó el 27 nov 2026 las opciones principales de la revisión de Fable 5.2 (`docs/insuficiencia-cardiaca/revision-ic6-fable.md`). Las alternativas quedan descritas allí.

| # | Decisión | Dónde queda en este documento |
| --- | --- | --- |
| J1 | «Horas» desde el tope: casos 27 y 28 en la partida aguda, que es la partida por defecto del tema; nombres propios; nota de tope; caso 40 | «Desde el tope no se ve», casos, interfaz |
| J2 | [MOTOR] En «Horas», lo congelado usa las dosis de la partida (P12) | «Cambios de motor», caso 26 |
| J3 | [MOTOR] Desencadenantes: lista del tema con la fibrilación; el nodo sigue siendo causa (C44, P2) | «Desencadenantes», caso 35 |
| J4 | La partida de «Horas», sin tratamientos (P6) | «Tratamiento de base» |
| J5 | Bloqueos de la 302: los que van juntos suman ≤ 0,6, con orden y test (P8) | «Relaciones nuevas» |
| J6 | Una sola fracción para el eje renina-angiotensina (87 = 88 = 350 = AT1 de la 352); sin `soloExceso` (P9) | «Cómo actúan», F3 |
| J7 | 353 de partida 0,15; 354 = 353 × 336 con test y error acotado | 353, 354, caso 22 |
| J8 | 356 directa; el aviso mira el potasio y el antagonista; el límite, en el caso 33 | 356, «Avisos», caso 33 |
| J9 | [MOTOR] 359 = «betabloqueante ⊘ 301», `desde: 'estable'` (P10) | «Cómo actúan», 359, casos 24, 30 y 36 |
| J10 | 358 de partida 0,6; fuente 11975840; caso 34 con el gasto | 358, caso 34 |
| J11 | Paso 0,005 en «Horas»; test de banda; márgenes ≥ 0,05 | «Paso y amortiguación» |
| J12 | Asa (84 por debajo de 0,8, 248) y tiazida sin la 246 (P4) | «Relaciones reutilizadas» |
| J13 | iSGLT2: objetivo 0,03 en el caso 32; si no cabe, pendiente y límite en la ficha | 355, caso 32, «Límites» |
| J14 | Natremia, gasto y PAM con los pilares: tres restricciones; la 27 y la 53 en la búsqueda (G8) | «Cómo se calibra», casos 16, 18 y 30 |
| J15 | Nitroglicerina como en el borrador; caso 39 de control | 368, 369, caso 39 |
| J16 | Los nueve tratamientos (P1) | «Nodos» |
| J17 | Lo que queda fuera, sin dobutamina (P3) | «Nodos» |
| J18 | Sin aviso de hipotensión, con el límite en tres fichas (P5) | «Avisos», «Límites» |
| J19 | El abandono: pareja 16 y 38; reto en la IC8 (P7) | «El abandono» |
| J20 | Cambios de los casos; casos 39 y 40; batería 16–40; lo que no quepa, pendiente (P11) | «Casos de tratamiento» |
| J21 | Aviso de combinación: IECA con ARNI y ARA-II con ARNI | «Avisos» |
| J22 | Fuentes: 11975840, 31475794, 6326629 y 6372563; 41282304 fuera de la 358 | «Frases» |
| J23 | Reglas de redacción de las fichas | «Interfaz» |
| J24 | Cómo se calibra: parámetros atados, suelos, el sano en el objetivo, tipos reales | «Cómo se calibra» |

Las preguntas P1–P12 del borrador quedan resueltas así: P1 → J16 · P2 → J3 · P3 → J17 · P4 → J12 · P5 → J18 · P6 → J4 · P7 → J19 · P8 → J5 · P9 → J6 (cambiada) · P10 → J9 (cambiada: la alternativa del borrador pasa a principal) · P11 → J20 · P12 → J2.
