# Insuficiencia cardíaca — Fase IC6: tratamientos (propuesta v0.1, borrador)

27 nov 2026 · Borrador de Opus 5.5 para revisarlo con **Fable 5.2 en una sesión aparte**. **No hay código**: es la entrada de la IC6b (programación y calibración) y de la IC6c (interfaz y fichas). Sigue el formato de `docs/natremia/propuesta-n6.md` y parte del alcance aprobado en la IC1 (`docs/insuficiencia-cardiaca/propuesta-modelo.md`, «Alcance», P7, P8, P12 y C44) y de lo que la calibración dejó para esta fase (`docs/insuficiencia-cardiaca/calibracion.md`, «Lo que queda para otras fases»: G3, G7, G8 y G24).

**Cómo se ha comprobado.** Con el motor real (`src/motor/motor.ts`) y el modelo calibrado de la IC3c, en un prototipo desechable que no se sube: los nodos y las relaciones de este documento como datos, añadidos al tema sin tocar nada de lo que ya hay, y una búsqueda de parámetros (estrategia evolutiva 1+1, tres semillas) contra las flechas propuestas. Los números de las tablas son de ese prototipo, sin calibrar: dicen qué cabe y qué no, no cuánto vale cada peso. Las 50 frases nuevas están cotejadas literalmente con E-utilities (`scripts/cotejo.ts`, el mismo criterio que `npm run cotejar`) el 27 nov 2026: **50 de 50**.

## Resumen

La IC6 añade **9 tratamientos** como ruedas (0 = sin, 1 = dosis plena): los **cuatro pilares** de la FE reducida (IECA, ARA-II o ARNI; betabloqueante; antagonista de mineralocorticoides; iSGLT2), el **diurético de asa** (y la tiazida como bloqueo secuencial) y, solo en «Horas», el **asa intravenosa** y la **nitroglicerina intravenosa**. Reutiliza seis de los ocho fármacos de la hipertensión (relaciones 82–85, 87–89 y 91) sin cambiarlos y añade **20 relaciones nuevas**, que llenan el bloque reservado (350–369). Propone **23 casos** (16–38), un **aviso de potasio** y otro de combinación.

Lo que la IC6 quiere enseñar:

1. **Los pilares frenan la compensación que daña.** El remodelado tiene dos orígenes en el modelo: el daño (302) y las neurohormonas por encima de su umbral (329–331). Los cuatro pilares cortan los dos. No curan el daño (la contractilidad que quita la 301 se queda), pero devuelven al corazón al lado compensado del salto de la C9: el caso que sin tratamiento llega al tope del sodio, con ellos equilibra.
2. **El diurético de asa alivia la congestión, no cambia el ventrículo.** Saca sodio y agua, baja la presión de llenado y pasa el perfil de «húmedo» a «seco», pero no toca el remodelado ni la contractilidad. Con más de la cuenta, en un corazón compensado, da el perfil que faltaba: **seco y frío** (G24, C38).
3. **El betabloqueante primero empeora y después mejora.** En «Minutos» resta contractilidad (bloquea la 52); en estado estable frena el remodelado (331 y 302) y la contractilidad se recupera (relación nueva 359). Por eso no se empieza en la descompensación, pero no se retira si ya se tomaba.
4. **En la FE conservada no hay remodelado que frenar.** El ventrículo rígido sale de la sobrecarga de presión y de la edad (304, 306 y 307), no de las neurohormonas: los bloqueantes neurohormonales no lo cambian. Lo que ayuda es quitar volumen (diurético, iSGLT2), con cuidado, porque el ventrículo rígido depende de la precarga.
5. **El ARNI sube el BNP y baja el NT-proBNP.** La neprilisina degrada el BNP, no el NT-proBNP: con el ARNI el péptido activo sube por el fármaco y el NT-proBNP sigue a la congestión. Es la trampa de la analítica de esta fase.
6. **El abandono del tratamiento descompensa.** No es una rueda: es la pareja «con y sin tratamiento» del mismo corazón (P7 de la IC1). El mismo daño que equilibra con los pilares vuelve al tope sin ellos.
7. **En «Horas», la descompensación aguda:** el asa intravenosa y la nitroglicerina bajan la presión de llenado en horas; los pilares no hacen nada en horas (su efecto es de estado estable) y el betabloqueante empezado ahí resta gasto.

Lo que **no** cambia: ningún nodo, relación ni intensidad de la hipertensión ni de la natremia (las dos instantáneas lo vigilan), ninguna lista de bloqueo de la biblioteca (C40 de la revisión de la IC1) y ninguna flecha de los casos 1–15 de este tema (los tratamientos valen 0 en ellos).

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

Fuera (ver P3): ivabradina, digoxina, hidralazina con nitratos, vericiguat, inotrópicos (dobutamina, levosimendán), acetazolamida, ultrafiltración y los dispositivos (resincronización, desfibrilador). Fuera también el **calcioantagonista** y el **alfabloqueante** de la biblioteca: no tienen papel en la FE reducida (P3).

## Cómo actúan

Los fármacos de la biblioteca actúan de dos maneras (`farmacos.ts`): **bloqueando relaciones** (IECA, ARA-II, betabloqueante, antagonista) y **sumando** sobre un nodo (diuréticos). En este tema se usan las dos y se añade el bloqueo del remodelado, que es el que enseña la lección 1:

- **Bloqueo del tono** (lo de siempre). El IECA corta la 26 y la angiotensina II baja; el antagonista corta la 34 y la actividad mineralocorticoide baja. Como el origen tiene tono normal, el bloqueo corta también el tono (`origenBloqueado` con `basal`). Así el IECA y el antagonista frenan la 329 y la 330 **sin tocar nada**: cortan el origen.
- **Bloqueo del remodelado** (nuevo: 350, 351, 357 y 360–364). El ARA-II y el betabloqueante no bajan la angiotensina II ni el simpático (bloquean el receptor), así que necesitan bloquear la 329 y la 331 con números propios (lo previsto en la IC1, punto 8). Y, sobre todo, **todos los pilares bloquean la 302** (daño → remodelado): el remodelado que sigue al infarto lo frenan el IECA, el ARA-II, el ARNI, el betabloqueante, el antagonista y el iSGLT2 aunque las neurohormonas circulantes estén casi en reposo (frases de la 357, la 360–364). Sin esto, en el caso compensado (el 4, simpático +0,10 y angiotensina II +0,03, por debajo del umbral 0,25 de la G6) ningún pilar tendría nada que frenar y el betabloqueante solo restaría gasto.
- **Suma** (iSGLT2, ARNI sobre los péptidos, el antagonista sobre el potasio, el betabloqueante en estado estable, los intravenosos).
- **Control de la frecuencia** (358): el betabloqueante frena la frecuencia de la fibrilación (308) y la taquimiocardiopatía (310).

**Las listas de la 88 y la 89 no se amplían** (C40): `filtrarReferencias` las deja en este tema en [27, 28, 29, 30, 31, 74] y [23, 51, 52] (la 32 y la 79 no están). La 91 queda en [34] (la 35 es del regaliz).

## Relaciones reutilizadas

| # | Relación | En este tema |
| --- | --- | --- |
| 82, 83 | Tiazida → Reabsorción de Na (−), → Potasio (−) | Tal cual; intensidad del tema en la calibración |
| 84, 85 | Asa → Reabsorción de Na (−), → Potasio (−) | La 84 **por debajo de 0,8** (la de la hipertensión; la natremia usa 0,7): con 0,8 el asa seca de más (F6). Prototipo: 0,69 |
| 248 | Asa → Reabsorción de agua (−) | De la natremia: sin el gradiente de la médula el colector no concentra la orina. En este tema sube la natremia de la insuficiencia (la hiponatremia dilucional mejora con el asa) |
| 87 | IECA ⊘ 26 | **Máximo del tema** (campo `maximo`, ya admitido en `cambios`): con el 0,35 de la hipertensión el IECA solo, en el sano, lleva el sodio al tope bajo (F3) |
| 88 | ARA-II ⊘ 27, 28, 29, 30, 31, 74 | Máximo del tema |
| 89 | Betabloqueante ⊘ 23, 51, 52 | Máximo del tema. Es lo que resta gasto en «Minutos» (lección 3) |
| 91 | Antagonista ⊘ 34 | Máximo del tema (F3) |

**No se importan** la 86, la 90, la 92 y la 93 (calcioantagonista y alfabloqueante, P3), ni la 246 (tiazida ⊗ diuresis, de la natremia): sin ella la tiazida del tema no da hiponatremia por sí sola, que no es la lección aquí (P4).

## Relaciones nuevas (350–369)

Pesos del prototipo (sin calibrar; ver «Pesos de partida del prototipo»). **Todas tienen frase literal cotejada** (apartado siguiente); ninguna es un supuesto. «Horas»: `tiempo` y `hasta` en «horas», como los sueros de la natremia (solo actúan ahí).

| # | Relación | Signo | Prototipo | Tiempo | PMID | Por qué |
| --- | --- | --- | --- | --- | --- | --- |
| 350 | ARA-II ⊘ 329 | bloquea | máx. = el de la 88 | — | 13678869 | El ARA-II bloquea el receptor: la angiotensina II está alta, pero no remodela. Pareja de la 88 |
| 351 | Betabloqueante ⊘ 331 | bloquea | máx. 0,73 | — | 7897129, 24623099 | El simpático mantenido es tóxico para el miocardio; bloquear el receptor β frena su remodelado |
| 352 | ARNI ⊘ 27, 28, 29, 30, 31, 74, 329 | bloquea | máx. = el de la 88 | — | 25176015 | El valsartán del ARNI es un ARA-II: la misma lista que la 88 y la 350 juntas |
| 353 | ARNI → Péptidos natriuréticos | + | 0,03 | Minutos | 30846338 | La neprilisina degrada los péptidos natriuréticos: al inhibirla, el BNP sube |
| 354 | ARNI → NT-proBNP | − | = 353 × 336 | Minutos | 30846338, 25403646 | El NT-proBNP no es sustrato de la neprilisina: lo que el ARNI sube de los péptidos no debe subir el NT-proBNP (aritmética, como la 237 de la natremia). Lo que el ARNI baja de la presión de llenado sí lo baja |
| 355 | iSGLT2 → Reabsorción de Na | − | 0,005 (F3) | Minutos | 32410463 | Natriuresis en el túbulo proximal, sin activar las neurohormonas |
| 356 | Antagonista de mineralocorticoides → Potasio | + | 0,25 | Días | 24716680, 15295047 | Retiene potasio, y más con un IECA, un ARA-II o un ARNI. En el modelo la 81 no lo da (F4) |
| 357 | iSGLT2 ⊘ 302 | bloquea | máx. 0,34 | — | 33197559 | Revierte el remodelado de la FE reducida (EMPA-TROPISM). El mecanismo no está claro: la relación dice lo que se ve, no por qué |
| 358 | Betabloqueante ⊘ 308, 310 | bloquea | máx. 0,31 | — | 31456374, 41282304 | Frena el nódulo auriculoventricular: controla la frecuencia de la fibrilación y, con ella, revierte la taquimiocardiopatía. Es la nota del caso 10 («al controlar la frecuencia, se recupera») |
| 359 | Betabloqueante → Contractilidad | + | 0,20 | Estable | 7897129 | La función del ventrículo cae el primer día y mejora desde el primer mes: el efecto tardío que pesa más que la 52 bloqueada |
| 360 | IECA ⊘ 302 | bloquea | máx. 0,31 | — | 2967917 | Tras el infarto el ventrículo se dilata poco a poco; el IECA lo frena |
| 361 | ARA-II ⊘ 302 | bloquea | máx. = 360 | — | 12225725 | El valsartán revierte el remodelado (Val-HeFT) |
| 362 | ARNI ⊘ 302 | bloquea | máx. 0,37 | — | 31475295 | Remodelado inverso con sacubitrilo-valsartán (PROVE-HF) |
| 363 | Antagonista ⊘ 302 | bloquea | máx. 0,11 | — | 11094035 | La espironolactona limita la fibrosis (recambio de la matriz), aparte de su efecto en el riñón |
| 364 | Betabloqueante ⊘ 302 | bloquea | máx. 0,9 (F2) | — | 14707020, 7897129 | El carvedilol frena el remodelado tras el infarto (CAPRICORN); el metoprolol lo revierte a los 18 meses |
| 365 | Asa intravenosa → Reabsorción de Na | − | 2,5 | **Horas** | 2860833, 30600580 | En unas horas, varios litros de orina y la presión de llenado baja. Es la 84 por vena y a dosis de ataque (F1: se probó también sobre el sodio, como los sueros, y se descarta) |
| 366 | Asa intravenosa → Potasio | − | 0,3 | **Horas** | 29540487, 7388366 | Como la 85: llega mucho sodio al colector y se secreta más potasio |
| 367 | Asa intravenosa → Reabsorción de agua | − | 0,6 | **Horas** | 2860833 | Como la 248: sin el gradiente de la médula la orina sale abundante y poco concentrada |
| 368 | Nitroglicerina intravenosa → Precarga | − | 0,4 | **Horas** | 99030 | Los nitratos dilatan sobre todo las venas: baja el llenado del ventrículo y la presión de llenado |
| 369 | Nitroglicerina intravenosa → Resistencia vascular periférica | − | 0,2 | **Horas** | 99030 | A dosis altas dilata también las arteriolas: con la contractilidad baja, el gasto sube algo (la 343, desajuste de poscarga) |

**Cuentas:** 20 nuevas, 350–369: el bloque de los tratamientos queda lleno (lo que llegue después va a la reserva 390–399, P12 de la IC1). Se probó y se quitó una «iSGLT2 → diuresis» por la glucosuria: la búsqueda no le encontró un peso que mejorase nada y no hay frase que diga que la glucosuria aumenta la diuresis en la insuficiencia (32410463 habla de glucosa en la orina y de natriuresis). Su número lo usa la 356 (F4).

**Las 350–369 van en un archivo nuevo de la biblioteca** (`src/fisiologia/tratamientos-corazon.ts`), que solo importa este tema, como `corazon.ts`. Los artículos nuevos entran en la bibliografía común cuando una relación o un caso los usa (C40).

## Frases (cotejadas el 27 nov 2026: 50 de 50)

| PMID | Frase literal | Para |
| --- | --- | --- |
| 13678869 | «Angiotensin II type 1 receptor blockers have favourable effects on haemodynamic measurements, neurohumoral activity, and left-ventricular remodelling when added to angiotensin-converting-enzyme (ACE) inhibitors in patients with chronic heart failure (CHF).» | 350 |
| 7897129 | «Long-term therapy with metoprolol results in a reversal of maladaptive remodeling with reduction in left ventricular volumes, regression of left ventricular mass and improved ventricular geometry by 18 months.» | 351, 364 |
| 7897129 | «Patients with heart failure treated with metoprolol do not demonstrate an improvement in systolic performance until after 1 month of therapy and may have a mild reduction in function initially.» | 359; casos 23–25 |
| 7897129 | «Patients treated with metoprolol had an initial decline (day 1 vs. day 0) in ventricular function (increase in end-systolic volume and decrease in ejection fraction).» | Caso 23 |
| 25176015 | «We compared the angiotensin receptor-neprilysin inhibitor LCZ696 with enalapril in patients who had heart failure with a reduced ejection fraction.» | 352 |
| 25176015 | «LCZ696 was superior to enalapril in reducing the risks of death and of hospitalization for heart failure.» | Caso 16 |
| 25176015 | «The LCZ696 group had higher proportions of patients with hypotension and nonserious angioedema but lower proportions with renal impairment, hyperkalemia, and cough than the enalapril group.» | Caso 22; aviso de combinación |
| 30846338 | «Natriuretic peptides are substrates of neprilysin; hence, B-type natriuretic peptide (BNP) concentrations rise with neprilysin inhibition.» | 353 |
| 30846338 | «In comparison, NT-proBNP is not a substrate of neprilysin inhibition, and thus may lead to less clinical confusion when measured within 8 to 10 weeks of drug initiation.» | 354 |
| 25403646 | «LCZ696 led to an early and sustained reduction in biomarkers of myocardial wall stress and injury (N-terminal pro-B-type natriuretic peptide and troponin) versus enalapril.» | 354; caso 22 |
| 32410463 | «Empagliflozin causes significant natriuresis, particularly when combined with loop diuretics, resulting in an improvement in blood volume.» | 355 |
| 32410463 | «This natriuresis was not, however, associated with evidence of neurohormonal activation because the change in norepinephrine was superior (P=0.02) and all other neurohormones were similar (P<0.34) during the empagliflozin versus placebo period.» | 355 |
| 33197559 | «Empagliflozin administration to nondiabetic HFrEF patients significantly improves LV volumes, LV mass, LV systolic function, functional capacity, and quality of life when compared with placebo.» | 357 |
| 31456374 | «Therapeutic options include rate control, anti-arrhythmic drugs, or catheter ablation.» | 358 |
| 31456374 | «Early recognition of T-CMP with appropriate treatment of the arrhythmia culprit will lead to the recovery of LV function.» | 358; caso 34 |
| 41282304 | «AF management guidelines generally recommend considering the addition of β-blockers when digoxin-like drugs (such as cedilanid) fail to effectively control the ventricular rate.» | 358 |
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

La 366 reutiliza los PMID y la frase de la 85 (29540487 y 7388366, ya en la bibliografía). Candidatos que **no** se usan: 34447992 y 37622666 (guía ESC 2021 y 2023: sin resumen en PubMed; su texto completo no está en PubMed Central), 32865377 (EMPEROR-Reduced: basta DAPA-HF), 4697939 (Dikshit 1973, la venodilatación de la furosemida: sin resumen; y 2860833 dice lo contrario en los primeros minutos, ver Límites).

## Escala «Horas» en la insuficiencia cardíaca

### Qué representa

«Horas» = **las primeras horas de una descompensación aguda en urgencias**, con el patrón de la natremia (`simularHoras`): primero el paciente sin tratamientos (partida), después, encima, lo que se le pone, con lo lento congelado.

| Paso | En este tema |
| --- | --- |
| 1. Partida | Las causas en «Días» (**aguda**: la retención en marcha, el caso 2) o en estado estable (**crónica**: el remodelado hecho, los casos 3, 11 o 12). Por defecto, crónica, como en la natremia |
| 2. Encima | Los tratamientos (y, si se aprueba la P2, los desencadenantes). El asa y la nitroglicerina intravenosas solo actúan aquí (365–369) |
| 3. Lo lento, congelado | Las relaciones de estado estable (el remodelado, 302 y 326–331; la 304, la 306 y la 307 de la rigidez; la 41 y la 66 del riñón; la 359 del betabloqueante) actúan con el valor de partida en la crónica y siguen apagadas en la aguda. **Pero el motor aplica los bloqueos de hoy al origen congelado** (P12): los pilares bajan el remodelado en horas, y no deberían |

**Cómo entra sin cambiar la hipertensión ni la natremia:** basta `parametros.horizonteHoras` en el tema (prototipo: **0,2**, el de la natremia) y los nodos «solo en Horas». El motor ya lo hace todo; la hipertensión no tiene «Horas» y la natremia no tiene estas relaciones. Con la P2 (desencadenantes) hace falta un cambio pequeño de motor (abajo).

**Paso y amortiguación (G3).** Todas las simulaciones del prototipo en «Horas» convergen con la amortiguación del tema (0,15) y el paso 0,005: no hace falta un paso menor.

**Lo que «Horas» enseña solo, sin relaciones nuevas:** los pilares no actúan en horas (su efecto es de estado estable: la 359 está congelada; los bloqueos del remodelado, cuando se resuelva la P12) y el betabloqueante empezado ahí resta gasto (la 52 bloqueada es de minutos). Prototipo, partida aguda del caso 2: gasto −0,49 sin tratar y **−0,62** con el betabloqueante; partida crónica del caso 3: −0,61 y **−0,72**.

### Desencadenantes (C44)

La revisión de la IC1 dejó pendiente que «Horas» pone encima solo los tratamientos y el ejercicio (`encimaDeHoras`): una fibrilación que empieza o una comida salada son ruedas de causa y van en la partida. Tres opciones (P2):

- **A (recomendada): lista de desencadenantes del tema.** `horas.desencadenantes: ['fibrilacionAuricular']`: en «Horas» la partida no la lleva y actúa encima, como un tratamiento; en las otras tres escalas, como siempre. Cambio de motor de pocas líneas en `simularHoras` (`encimaDeHoras` añade la lista del tema); la hipertensión y la natremia no tienen lista y no cambian. **El nodo sigue siendo una causa**: el prototipo lo emuló marcando la fibrilación como fármaco y eso cambia la manera de bloquear sus relaciones (con tono, `basal`), y el betabloqueante de la 358 le recortaba frecuencia que no tiene; el cambio de motor no debe tocar el tipo. Caso 35: fibrilación que empieza sobre el ventrículo rígido del caso 6 (la nota del caso 9 lo anunciaba). La sal no entra en la lista: en horas apenas mueve el sodio (la 204 es de días) y su lección ya es el caso 11.
- B: un mando propio («Desencadenante: ninguno · fibrilación que empieza»), como las ruedas del día de la prueba de la natremia. Más interfaz para lo mismo.
- C: nada. La fibrilación de «Horas» es la que ya estaba: el caso 35 no existe.

### Tratamiento de base (P6)

Hoy la partida de «Horas» no lleva ningún tratamiento, y en la clínica el paciente que se descompensa suele tomar sus pilares. Dos opciones:

- **A (recomendada para la IC6, la probada): como en la natremia.** La partida va sin tratamientos y todo lo que se gira va encima. Enseña bien «los pilares no actúan en horas» y «el betabloqueante no se empieza en la descompensación» (casos 25 y 26). Límite: no hay paciente «con su tratamiento de siempre» en «Horas».
- B: la partida lleva los tratamientos orales y encima van solo los intravenosos y los desencadenantes. Más realista (la historia «toma sus pastillas, empieza una fibrilación y le ponen furosemida»), pero pierde los casos 25 y 26 y **no está probada** en el prototipo. Si se elige, cambio de motor por tema (`horas.partidaConTratamientos`), sin tocar la natremia.

### El abandono del tratamiento (P7 de la IC1)

No es una rueda ni sale en «Horas» («Horas» añade, no quita; y la descompensación por abandono tarda días, no horas). Es la **pareja del caso 16 y el caso 38**: el mismo corazón con y sin los pilares. Sin ellos vuelve el tope del sodio. En la IC8, un reto («este paciente estaba compensado y ha ingresado: ¿qué ha dejado?»).

## Lo que dice el prototipo

Ocho hallazgos que deciden la estructura. Los números son del prototipo (pesos del apartado «Pesos de partida», abajo), con los 15 casos del tema sin cambios.

**F1. Desde el tope, el diurético no se ve en «Horas».** En la partida crónica de un caso que no equilibra (el 3 o el 11), el sodio y el volumen extracelular están en el tope y sus nodos, en la parte plana de la tanh: el asa intravenosa baja el sodio (1,00 → 0,95 en el 11) y la presión de llenado no se mueve (0,78 → 0,78). Es lo que dice el aviso de tope del tema («más allá de aquí el simulador no distingue»). **Desde la partida aguda sí se ve** (el caso 2 en «Días»): presión de llenado 0,68 sin tratar → **0,57** con el asa → **0,23** con el asa y la nitroglicerina. Por eso los casos del asa intravenosa van con la partida aguda, y la nitroglicerina (368) es la que baja deprisa la presión de llenado, como en la clínica. Probé también el asa intravenosa sobre el sodio directamente (como los sueros): baja más la presión de llenado (0,19), pero el sodio urinario deja de subir, porque sale de la reabsorción. Se queda sobre la reabsorción (365) y el agua (367).

**F2. Los pilares necesitan frenar la 302.** Con las neurohormonas casi en reposo en los casos que equilibran (C29), las 329–331 no actúan (umbral 0,25, G6) y el remodelado del caso 4 o del daño 0,6 sale casi todo de la 302. Sin los bloqueos 357 y 360–364, ningún pilar baja el remodelado del caso compensado y el betabloqueante solo resta gasto. La búsqueda los lleva a máximos altos (betabloqueante ⊘ 302 en 0,9): **con todos a la vez la 302 queda bloqueada del todo** y el remodelado del daño a tope pasa de 0,78 a 0,00 (caso 18). Eso es demasiado: los pilares frenan y revierten en parte, no deshacen el infarto. Para la IC6b: la suma de los máximos sobre la 302 no pasa de 0,6 (P8).

**F3. Lo que corta el tono de la retención de sodio vacía al sano.** En este tema el sodio solo deja de cambiar cuando la reabsorción vuelve a 0, y el único freno de la pérdida es el volumen circulante efectivo (224), que cae poco porque sale del gasto. Con los máximos de la hipertensión: sano con IECA, sodio −1 (tope bajo); sano con los cuatro pilares, sodio −0,51 y gasto −0,43. La búsqueda baja todo lo que corta tono en el riñón: IECA 0,44, ARA-II y la parte AT1 del ARNI **0,01**, antagonista **0,01** (lo subí a mano a 0,3, que aún cabe), iSGLT2 sobre la reabsorción 0,005. Consecuencias: (a) el antagonista solo no equilibra al daño 0,6 con 0,01 y sí con 0,3; (b) **el ARA-II y el ARNI quedan más débiles que el IECA**: con el daño 0,6 el IECA saca del tope y el ARA-II y el ARNI no, y el NT-proBNP del caso 22 queda al revés que en PARADIGM-HF. Esto no puede quedarse así (P9).

**F4. El antagonista no sube el potasio por la vía de la aldosterona.** La 81 (actividad mineralocorticoide → potasio) solo actúa por debajo de −0,3, y el antagonista deja la actividad en −0,1 a −0,2. Sin más, el IECA con el antagonista en el cardiorrenal no sube el potasio (0,40 → 0,41). Con una relación propia (**356**, antagonista → potasio, +, 0,25, días), sano 0,24 «↑» y cardiorrenal 0,60 «↑↑». Frases: 24716680 y 15295047. Alternativa: bajar el umbral de la 81 en el tema, que cambia el potasio de los casos 1–15 (el 13 tiene la aldosterona en «↓»): no la recomiendo.

**F5. El betabloqueante necesita la 359.** Sin ella (solo la 351 y la 364), el betabloqueante en estado estable empeora el gasto (−0,16 → −0,23) y no saca del tope; con ella (0,2), contractilidad −0,56 → **−0,41**, remodelado 0,35 → 0,04 y fuera del tope. El precio: en el sano la contractilidad sube 0,14 (a 0,01 de «↑»), porque la 359 es una suma y no sabe si hay daño (P10).

**F6. El asa a dosis plena seca de más.** Con la 84 en 0,69: caso 4, seco y frío (presión de llenado 0,12, gasto −0,25), que es la G24; sano, volumen −0,34. Encima de los pilares (caso 17) también seca: con dosis 1, gasto −0,47; con 0,5, presión de llenado 0,07 y gasto −0,31. El caso 17 va con dosis 0,5.

**F7. El asa sola no saca del tope al caso 3; con la tiazida sí.** Caso 3 con asa: sodio 1,00 (resistencia al diurético). Con asa y tiazida: −0,19, natremia **−0,69** y potasio **−0,44**. Es el bloqueo secuencial con su precio (caso 20). Con los pilares, el asa sola ya basta (caso 19).

**F8. En la FE conservada no hay nada que frenar.** Caso 6 con los cuatro pilares: remodelado 0 (ya lo era), rigidez igual (sale de las causas), presión de llenado 0,54 → 0,45, gasto −0,19 → −0,34 (el betabloqueante y menos precarga en un ventrículo que depende de ella). Con el asa: presión de llenado 0,38 y gasto −0,37. El iSGLT2 no hace nada (su natriuresis quedó en 0,005 por la F3).

### Pesos de partida del prototipo

Sin calibrar: es el punto de partida de la IC6b, no una propuesta de valores.

| Relación | Peso | Relación | Peso |
| --- | --- | --- | --- |
| 84 (asa) | 0,69 | 89 (betabloqueante, máx.) | 0,26 |
| 85 (asa → potasio) | 0,07 | 351 (betabloqueante ⊘ 331) | 0,73 |
| 87 (IECA, máx.) | 0,44 | 358 (betabloqueante ⊘ 308, 310) | 0,31 |
| 88, 350, 352 (ARA-II, ARNI, máx.) | 0,01 (F3) | 359 (betabloqueante → contractilidad) | 0,20 |
| 91 (antagonista, máx.) | 0,3 (a mano; la búsqueda, 0,01) | 360, 361 (IECA, ARA-II ⊘ 302) | 0,31 |
| 356 (antagonista → potasio) | 0,25 (a mano) | 362 (ARNI ⊘ 302) | 0,37 |
| 353 = 354 (ARNI → péptidos) | 0,03 | 363 (antagonista ⊘ 302) | 0,11 |
| 355 (iSGLT2 → reabsorción) | 0,005 | 364 (betabloqueante ⊘ 302) | 0,9 |
| 357 (iSGLT2 ⊘ 302) | 0,34 | 365, 366, 367 (asa intravenosa) | 2,5 · 0,3 · 0,6 |
| `horizonteHoras` | 0,2 | 368, 369 (nitroglicerina) | 0,4 · 0,2 |

## Casos de tratamiento (16–38)

En estado estable salvo que se diga. «Pilares» = ARNI, betabloqueante, antagonista e iSGLT2 a dosis plena. Flechas con los umbrales de siempre; «frente a» = comparación con otro caso (diferencia mínima entre paréntesis), como las parejas de la natremia. **Prototipo**: el valor con los pesos de arriba; ✗ = no cabe todavía (lo resuelve la IC6b o queda pendiente con su motivo, P11).

| N.º | Caso | Ruedas | Esperado | Prototipo |
| --- | --- | --- | --- | --- |
| 16 | Los pilares compensan la FE reducida | Daño 0,6, pilares | Sin tope del sodio (lo tiene sin ellos); remodelado = (de ↑); presión de llenado ↑ (de ↑↑); NT-proBNP ↑ (de ↑↑); contractilidad ↓ (de ↓↓); gasto = o ↓; potasio = o ↑; perfil húmedo | Sodio 0,07; remodelado 0,00; presión de llenado 0,27; NT-proBNP 0,38; contractilidad −0,40; gasto −0,22; potasio 0,33; húmedo y frío ✓ |
| 17 | Pilares y asa | Daño 0,6, pilares, asa 0,5 | Presión de llenado = (perfil seco); gasto ↓ (el asa no toca la bomba) | 0,07; −0,31 ✓ |
| 18 | Con el daño a tope, los pilares no bastan | Daño 1, pilares | Tope del sodio (declarado); remodelado ↑ (de ↑↑); contractilidad ↓↓ o ↓; simpático ↑; perfil húmedo y frío | Tope; remodelado **0,00 ✗** (F2); −0,65; 0,43; húmedo y frío |
| 19 | … y con el asa, sí | Daño 1, pilares, asa | Sin tope; presión de llenado ↑ (de ↑↑); natremia ↓ o ↓↓ | Sodio −0,19; 0,37; −0,51 ✓ |
| 20 | Resistencia al diurético y bloqueo secuencial | Daño 1, asa · Daño 1, asa, tiazida | Con el asa sola, tope; con la tiazida, sin tope, natremia ↓↓ y potasio ↓ | Tope · −0,19, −0,69, −0,44 ✓ |
| 21 | Cada pilar, por separado | Daño 0,6 con cada uno | Remodelado menor que sin tratamiento (0,05); el gasto no baja más de 0,1; el ARNI hace al menos lo que el IECA | Remodelado 0,22–0,31 (sin: 0,35), betabloqueante 0,04 ✓; gasto ✓ (IECA −0,26 frente a −0,16); salen del tope el IECA, el betabloqueante y el antagonista, no el ARA-II, el ARNI ni el iSGLT2 **✗** (F3) |
| 22 | ARNI frente a IECA | Caso 16 · el 16 con IECA en vez de ARNI | Péptidos más altos con el ARNI (0,1); NT-proBNP igual o más bajo con el ARNI | Péptidos 0,28 frente a 0,00 ✓; NT-proBNP 0,38 frente a 0,18 **✗** (F3) |
| 23 | El betabloqueante, en minutos | Daño 1, betabloqueante · Minutos | Gasto más bajo que en el caso 1 (0,1); contractilidad ↓↓; frecuencia = (de ↑) | −0,64 frente a −0,53 ✓ (margen 0,01); −0,74; 0,08 ✓ |
| 24 | … y en estado estable | Daño 0,6, betabloqueante | Contractilidad mejor que sin él (0,1); remodelado = (de ↑); sin tope; gasto no peor (0,02) | −0,41 frente a −0,56; 0,04; sodio 0,17; −0,16 frente a −0,16 ✓ |
| 25 | El betabloqueante empezado en la descompensación | Daño 1, betabloqueante · Horas, partida aguda | Gasto más bajo que las mismas horas sin tratar (0,05) | −0,62 frente a −0,49 ✓ |
| 26 | Los pilares no actúan en horas | Daño 1, pilares · Horas, partida crónica | Remodelado, contractilidad y presión de llenado como la partida (±0,05); gasto más bajo | Remodelado 0,27 (partida 0,78) **✗** (P12); contractilidad −0,82; presión de llenado 0,90; gasto −0,72 frente a −0,61 ✓ |
| 27 | Asa intravenosa | Daño 1, asa intravenosa · Horas, partida aguda | Presión de llenado más baja que sin tratar (0,1); volumen ↓ de lo que había (0,15); diuresis ↑; potasio ↓; perfil sigue húmedo | 0,57 frente a 0,68; 0,29 frente a 0,54; 0,28; −0,35; húmedo y frío ✓ |
| 28 | Asa y nitroglicerina | Daño 1, asa y nitroglicerina intravenosas · Horas, aguda | Presión de llenado ↑ (de ↑↑), más baja que solo con el asa (0,15); PAM = | 0,23; 0,03 ✓ |
| 29 | Asa de más en la compensada (G24) | Daño 0,4, asa | Perfil **seco y frío** | Presión de llenado 0,12, gasto −0,25 ✓ |
| 30 | La FE conservada con los pilares | Edad 1, hipertensión 0,6, pilares | Rigidez igual que el caso 6; remodelado =; presión de llenado ↑ o ↑↑ (sigue húmeda); FEVI = | Igual; 0; 0,45; 0,14 ✓ (margen 0,01) |
| 31 | La FE conservada con asa | Edad 1, hipertensión 0,6, asa | Presión de llenado más baja que en el 6 (0,1); gasto ↓ | 0,38 frente a 0,54; −0,37 ✓ |
| 32 | La FE conservada con iSGLT2 | Edad 1, hipertensión 0,6, iSGLT2 | Presión de llenado algo más baja que en el 6 (0,05) | Sin cambio **✗** (F3) |
| 33 | Hiperpotasemia | Daño 0,4, enfermedad renal 1, IECA, antagonista | Potasio ↑↑ (de ↑); creatinina ↑↑; aviso | 0,60 (con la 356); 0,60 ✓ |
| 34 | Taquimiocardiopatía con betabloqueante | Fibrilación 1, betabloqueante | Contractilidad = (de ↓); FEVI =; frecuencia ↑ (de ↑↑) | 0,02; 0,02; 0,41 ✓ |
| 35 | La fibrilación que empieza (P2, opción A) | Edad 1, hipertensión 0,6; fibrilación encima · Horas, crónica | Presión de llenado ↑↑ y más alta que la partida (0,15); gasto ↓; perfil húmedo | 0,74 frente a 0,54; −0,30 ✓ |
| 36 | Control: sano con los pilares | Pilares | Volumen = o ↓; gasto = o ↓; potasio = o ↑; contractilidad = | −0,20; −0,16; 0,24 ✓; contractilidad 0,16 **✗** (F5) |
| 37 | Control: sano con asa | Asa | Volumen ↓; potasio ↓; renina ↑ | −0,34; −0,31; 0,42 ✓ |
| 38 | El abandono | Daño 0,6 (el 16 sin los pilares) | Vuelve el tope; remodelado ↑; presión de llenado ↑↑; NT-proBNP ↑↑ | Tope; 0,35; 0,83; 0,68 ✓ |

**Las parejas que enseñan:** 16 frente a 38 (el abandono); 16 frente a 18 (cuánto daño compensan los pilares); 18 frente a 19 y 20 (el diurético y su resistencia); 23 frente a 24 y 25 (el betabloqueante, primero peor y después mejor, y por qué no se empieza en la descompensación); 27 frente a 28 (diurético y vasodilatador); 16 frente a 30 (FE reducida frente a conservada); 22 (la trampa del BNP).

**Los casos 1–15 no cambian** (los tratamientos valen 0): se comprueba con el test de siempre, y conviene añadir el caso 16 con la dosis 0 para ver que es el 38.

## Avisos

| Aviso | Cuándo sale | Texto (borrador) | Fuentes |
| --- | --- | --- | --- |
| **Potasio alto** | Potasio ↑↑ (≥ 0,5) con el antagonista y un IECA, un ARA-II o un ARNI | «Potasio muy alto. El antagonista de mineralocorticoides con un IECA, un ARA-II o un ARNI retiene potasio, sobre todo si el riñón filtra poco. Hay que medirlo.» | 15295047, 24716680 |
| **Combinación que no se hace** | IECA y ARNI a la vez (más de 0,15 cada uno) | «El IECA y el ARNI no se dan juntos: los dos suben la bradicinina y el riesgo de angioedema.» | 30283782, 25176015 |

Como en la natremia, el aviso de potasio va en `avisos` del tema con su umbral, su test y sus frases cotejadas (`frasesDeCasosYAvisos`). El de combinación es de interfaz: no mira ningún valor del modelo. **Sin aviso de hipotensión** (P5): la PAM se sostiene en todos los casos del prototipo (la más baja, −0,07) y el medidor ya la enseña. El triple bloqueo (IECA, ARA-II y antagonista) queda dentro del aviso de potasio.

## Interfaz (IC6c, sin diseño nuevo)

- Pestaña «Tratamientos» con las 9 ruedas, en el orden de la clínica: pilares (ARNI, IECA, ARA-II, betabloqueante, antagonista, iSGLT2), diuréticos (asa, tiazida) y, marcados «solo en Horas», los dos intravenosos.
- «Horas» en el selector de escala con el interruptor de la partida (por defecto crónica) y su nota, como en la natremia; los textos, en `vista.textos.horas` del tema.
- La vista «corazón» ya enseña todo lo que se mueve (precarga, presión de llenado, remodelado, edemas, el perfil). Lo que falta, si hace falta, es **una marca de «sin tope»** en el caso 16 frente al 38, que hoy solo enseña el aviso de tope. No pide modo diseño.
- Fichas de los 9 tratamientos (3 nuevas, 4 con texto del tema, 2 intravenosas) y «Qué mirar» de los casos 16–38. Los errores frecuentes nuevos (IC-E15…): «el diurético mejora el pronóstico como los pilares» (22336795: no está claro); «si el BNP sube con el ARNI, la insuficiencia empeora» (30846338); «el betabloqueante está contraindicado en la insuficiencia» (10023943); «en la FE conservada sirven los mismos fármacos» (19001508, 24716680, 34449189). Los textos los revisa Fable 5.2.

## Preguntas para Edu

| # | Pregunta | Recomendación | Alternativa |
| --- | --- | --- | --- |
| P1 | Los 9 tratamientos, con el ARNI y el iSGLT2 como nodos nuevos y los dos intravenosos solo en «Horas» | **Aprobar** | Sin nitroglicerina: «Horas» solo con el asa (la presión de llenado baja poco, F1) |
| P2 | Desencadenantes en «Horas» (C44) | **A**: lista del tema con la fibrilación, cambio pequeño de motor (caso 35) | B (mando propio) o C (nada) |
| P3 | Lo que queda fuera (ivabradina, digoxina, hidralazina con nitratos, vericiguat, inotrópicos, acetazolamida, dispositivos; calcioantagonista y alfabloqueante) | **Aprobar**: ninguno cambia una lección de esta fase. Los inotrópicos serían la salida del «húmedo y frío», pero no tienen beneficio de supervivencia y piden otra fase | Añadir la dobutamina en «Horas» (una relación, → contractilidad) |
| P4 | Tiazida sin la 246 (no da hiponatremia por sí sola en este tema) | **Aprobar**: la hiponatremia del caso 20 sale sola | Importar la 246 |
| P5 | Sin aviso de hipotensión | **Aprobar** | Aviso con la PAM en ↓ y un vasodilatador |
| P6 | Tratamiento de base en la partida de «Horas» | **A**: como la natremia (probada) | B: los orales en la partida (más realista, sin probar) |
| P7 | El abandono como pareja de casos (16 y 38) y reto en la IC8 | **Aprobar** (es la P7 de la IC1) | Un cambio de motor que quite tratamientos en una escala nueva de «días después» |
| P8 | Tope de los bloqueos de la 302 | **Suma de máximos ≤ 0,6** (el remodelado del caso 18 en «↑», no en 0) | Sin tope: los pilares deshacen el remodelado del daño |
| P9 | El ARA-II y el ARNI más débiles que el IECA (F3) | **Que la IC6b los iguale** con la restricción «sano con cada fármaco: volumen = o ↓» y, si no cabe, que el AT1 corte solo el exceso (`soloExceso`, en una relación propia del tema en vez de la 88) | Dejarlo y marcar las celdas del caso 21 y 22 como pendientes |
| P10 | La 359 sube algo la contractilidad del sano (0,14) | **Aceptar** con test (el sano no pasa de 0,15) | Cambio de motor: bloqueos con `tiempo`, y la 359 como «betabloqueante ⊘ 301» solo en estado estable, que no actúa sin daño |
| P11 | Los casos 16–38 como batería de tests, con los ✗ como objetivo de la calibración | **Aprobar tras la revisión de Fable** | — |
| P12 | En «Horas», los bloqueos de la 329–331 cuentan aunque sus relaciones estén congeladas (caso 26: remodelado 0,78 → 0,27 en horas) | **Revisar en la IC6b**: el motor aplica el bloqueo al origen congelado. Lo coherente es que un bloqueo de una relación congelada tampoco cambie en horas | Dejarlo: es poco visible |

**P12 es un hallazgo del prototipo que afecta al motor** (y en teoría a la natremia, que no tiene bloqueos sobre relaciones de estado estable: no cambia). Lo anoto para que Fable lo mire.

## Límites conocidos (previstos)

- **Sin pronóstico.** El modelo no tiene mortalidad ni ingresos: la lección de los pilares se ve en el remodelado, la contractilidad, el NT-proBNP y el tope del sodio, que son su mecanismo, no su resultado. La ficha lo dice.
- **El diurético y la supervivencia.** «El asa no cambia el pronóstico» es la forma corta: lo cierto es que no está claro (22336795), porque no hay ensayos grandes. La ficha usa esa frase.
- **Los primeros minutos del asa intravenosa** empeoran la bomba (vasoconstricción y neurohormonas, 2860833); el modelo no lo ve: en «Horas» solo hay el efecto de las horas siguientes. Tampoco la venodilatación precoz que se le atribuía.
- **La nitroglicerina** se usa mucho en la aguda con poca evidencia (27226353); el modelo la pone porque enseña la precarga y la 343 (G7), no porque sea un pilar.
- **La dosis plena** es una rueda de 0 a 1; no hay titulación ni «empezar bajo y subir despacio», que es como se usa el betabloqueante. Lo dice la ficha.
- **El iSGLT2** hace en el modelo menos de lo que hace en la clínica (F3 y F8): su mecanismo no está claro y el modelo solo tiene la natriuresis y el remodelado.
- **El potasio** del antagonista sale de una relación directa (356), no del receptor del colector.
- **La FE ligeramente reducida y la FE mejorada** siguen sin caso propio.
- **La hiponatremia del caso 19** (pilares y asa en el daño a tope) es más fuerte de lo que se espera: la calibración tiene que vigilarla.
- **F1**: desde el tope el diurético no se ve en la presión de llenado.

## Plan de la IC6

| Paso | Qué | Modelo y sesión |
| --- | --- | --- |
| IC6a | Este borrador | Opus 5.5 (hecho) |
| IC6a' | Revisión fisiológica y de fuentes: estructura (F1–F8), las relaciones 350–369, los casos 16–38, P1–P12 | **Fable 5.2, sesión aparte** |
| IC6a'' | Decisiones de Edu | Edu |
| IC6b | `src/fisiologia/tratamientos-corazon.ts` (350–369 con frases en la bibliografía), nodos nuevos, importación en el tema, `horizonteHoras`, desencadenantes (P2) y P12 en el motor si se aprueban, aviso de potasio, casos 16–38 como tests, calibración con su tabla (relación, antes, después, motivo), cotejo de frases. Las instantáneas de la hipertensión y la natremia sin regenerar; `npm run fuentes` de los otros dos temas sin cambios | **Opus 5.5** (calibración larga: sesión nueva) |
| IC6b' | Revisión de la calibración | Fable 5.2, sesión aparte |
| IC6c | Pestaña «Tratamientos», «Horas» con la partida, fichas de los 9 tratamientos, «Qué mirar» de los casos 16–38, avisos, capturas y `docs/insuficiencia-cardiaca/revision-fichas.md` regenerado | Opus 5.5; los textos los revisa Fable 5.2. Los retoques pequeños de interfaz pueden ir con Sonnet 5.5 |
