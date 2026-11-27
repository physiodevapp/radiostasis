# Insuficiencia cardíaca — Fase IC7: ejercicio y rehabilitación cardíaca (propuesta v0.1, borrador)

27 nov 2026 · Borrador de Opus 5.5 para revisarlo con **Fable 5.2 en una sesión aparte**. **No hay código**: es la entrada de la IC7b (programación y calibración) y de la IC7c (interfaz, fichas y «En la consulta de fisioterapia»). Sigue el formato de `docs/natremia/propuesta-n7.md` y de `docs/insuficiencia-cardiaca/propuesta-ic6.md`, y parte del alcance aprobado en la IC1 (`propuesta-modelo.md`, «Qué queda para fases posteriores», fila IC7; P12: ejercicio en 370–389) y de lo que la calibración dejó para esta fase (`calibracion.md`: G9, la 343 y O1–O5).

**Público.** Estudiantes y profesionales de fisioterapia. Es la fase que más les toca: la rehabilitación cardíaca la prescriben y la supervisan ellos. Por eso la sesión enseña qué mirar mientras el paciente se mueve (frecuencia, presión, disnea) y cuándo parar, y el entrenamiento enseña por qué mejora la capacidad aunque el corazón cambie poco.

**Cómo se ha comprobado.** Con el motor real (`src/motor/motor.ts`, `simularSesion` de la fase 5) y el modelo calibrado de la IC3c, en un prototipo desechable que no se sube: los nodos y las relaciones de este documento como datos, añadidos al tema sin tocar nada de lo que ya hay. Los pesos se ajustaron a mano (sin búsqueda automática). Los números de las tablas son de ese prototipo, sin calibrar: dicen qué cabe y qué no, no cuánto vale cada peso. Tres comprobaciones:

- **Los casos 1–15 no cambian**: diferencia máxima **0** en los 15 casos y las tres escalas, con todas las ruedas de ejercicio en 0 (las relaciones nuevas salen de la sesión o del entrenamiento, o llegan a nodos nuevos que no vuelven al resto del modelo fuera de la sesión).
- **Convergen** todas las sesiones y entrenamientos del prototipo (7 pacientes × 2 niveles de entrenamiento × 2 intensidades × «Durante» y «Al terminar») con la amortiguación del tema (0,15) y también con 0,1 y 0,3.
- **Frases**: las 46 frases nuevas están cotejadas literalmente con E-utilities (`scripts/cotejo.ts`, la normalización de `npm run cotejar`) el 27 nov 2026: **46 de 46** (43 en el resumen de PubMed y 3 en el texto completo de PubMed Central). Ninguna relación nueva es un supuesto; una tiene respaldo débil (379, ver «Respaldo débil»).

## Resumen

La IC7 reutiliza **dos ruedas** de la fase 5 (sesión aeróbica, E1, con el selector «Antes · Durante · Al terminar», y entrenamiento aeróbico, E3), **ocho relaciones** de la biblioteca (94, 95, 97, 98, 104, 105, 108 y 109) y añade **dos nodos** (músculo periférico y capacidad funcional), **17 relaciones** (370–386, quedan libres 387–389), **12 casos** (39–50) y **dos avisos** (sesión no indicada y presión que no sube con el esfuerzo). Lo que quiere enseñar:

1. **La disnea de esfuerzo es presión de llenado que sube con el esfuerzo.** Al moverse vuelve más sangre al corazón y late más deprisa; en el corazón que falla, la presión de la aurícula y de los capilares del pulmón sube más que en el sano. En la FE conservada puede estar normal en reposo y subir solo con el esfuerzo: la disnea «inexplicada» (PMID 36917048).
2. **En la FE conservada sube la presión y no el volumen.** El ventrículo rígido no se llena más: el volumen sistólico apenas crece y la presión de llenado sí (PMID 2007704). En la FE reducida sí se llena más, pero la curva de Frank-Starling es plana (321) y más volumen da poco gasto.
3. **La reserva del corazón: cronotrópica e inotrópica.** El gasto del sano sube con la frecuencia y la contractilidad; en la FE reducida la contractilidad sube poco (reserva contráctil perdida, PMID 37348013) y en la FE conservada fallan la frecuencia, la contractilidad y la vasodilatación (PMID 24975908, 35775383). Con betabloqueante, la frecuencia sube menos (IC6): no sirve sola para dosificar el esfuerzo (PMID 24778550).
4. **El músculo también limita.** El músculo de la insuficiencia tiene menos fibras oxidativas (PMID 30178183) y su ergorreflejo está exagerado: más simpático y más ventilación con el mismo esfuerzo (PMID 8890800). Es la «hipótesis del músculo»: la fatiga y la disnea no salen solo del corazón.
5. **El entrenamiento aeróbico mejora la capacidad y baja el simpático.** Sube el VO₂ pico en la FE reducida y en la conservada (PMID 35674912), baja el simpático de reposo y el del ergorreflejo (PMID 28733092, 31365304) y, en la FE reducida, revierte algo el remodelado (PMID 17572248). En la FE conservada la mejora es sobre todo periférica, del músculo, no del corazón (PMID 24975908, 35353269).
6. **Seguridad: cuándo no entrenar y cuándo parar.** El entrenamiento es para el paciente estable (PMID 19351941): con la insuficiencia descompensada (en el tope del sodio, o húmedo y frío) la sesión no está indicada. Durante la sesión, que la presión sistólica no suba (o baje) es un signo de alarma (PMID 24778550, 20379044, 29470280).
7. **Al terminar, la presión baja** (hipotensión postejercicio, relaciones 104 y 105, como en la hipertensión): la vuelta a la calma importa.

Lo que **no** cambia (requisito duro): ningún nodo, relación ni intensidad de la hipertensión ni de la natremia (`tests/instantanea.test.ts` y `tests/instantanea-natremia.test.ts`, sin regenerar), ninguna relación de la biblioteca (las reutilizadas entran tal cual o con `cambios` del tema) y ninguna flecha de los casos 1–15 de este tema (las ruedas de ejercicio valen 0 en ellos). **El único cambio de motor** que pide la IC7 lo pide en realidad la IC6 al dar «Horas» al tema (D1, abajo); es de pocas líneas y deja la natremia igual.

## Dependencias con la IC6

La IC6 (`propuesta-ic6.md`, borrador en paralelo) cambia tres cosas que la IC7 necesita. Se construye **después** de la IC6b.

| # | Qué | Por qué importa a la IC7 | Propuesta |
| --- | --- | --- | --- |
| **D1** | La IC6 da «Horas» al tema (`parametros.horizonteHoras`) | Hoy, en un tema con «Horas», el motor **quita todas las ruedas de ejercicio fuera de «Horas»** (`sinEjercicio` en `simular`, S4 de la natremia) y las pone encima de la partida en «Horas» (`encimaDeHoras`). Con la IC6, la sesión dejaría de partir de un paciente entrenado (`simularSesion` calcula el reposo con `simular(…, 'estable')`, que pasa por `sinEjercicio`) y el entrenamiento no haría nada en estado estable | **Cambio de motor (P2):** que «solo en Horas» salga del dato, como los sueros: una rueda de ejercicio solo actúa en «Horas» si **todas** sus relaciones de suma acaban en «horas» (`hasta: 'horas'`). Las tres de la natremia lo cumplen (E6–E8, `ejercicio-agua.ts`, `HORAS`): no cambia nada (lo vigila su instantánea). La sesión y el entrenamiento de la fase 5 no lo cumplen y actúan como en la hipertensión |
| **D2** | El betabloqueante de la IC6 (89 con su máximo del tema; 359; bloqueos del remodelado) | Es lo que más cambia la sesión que ve un fisioterapeuta: la frecuencia sube menos con el esfuerzo. En el prototipo, con el 89 del prototipo de la IC6 (máximo 0,26), la frecuencia de la sesión moderada del caso 4 pasa de **0,55 a 0,43**; con 0,6, a **0,24**. La 95 (retirada vagal) no se bloquea y la frecuencia sigue subiendo, como dice su frase (PMID 14555886) | Caso 50, que se calibra con el 89 definitivo de la IC6b. El texto «con betabloqueante, Borg y frecuencia juntos» (PMID 24778550) va en la ficha de la sesión y en «En la consulta» |
| **D3** | La IC6 usa los casos 16–38 y los errores IC-E15–E18 | Numeración | La IC7 usa los casos **39–50** y los errores **IC-E19–E23** |
| D4 | P5 de la IC6: sin aviso de hipotensión con los fármacos | El aviso de la IC7 es otro: la presión sistólica que no sube **durante la sesión** (no la PAM en reposo) | Compatibles; si la IC6 cambia de idea, que los dos textos no se pisen |
| D5 | La 343 en 1,2 (G7) y la contractilidad que sube en la sesión | La calibración avisó de que con la contractilidad en +0,42 la 343 se anulaba (inotrópicos y ejercicio). En el prototipo la contractilidad de la sesión llega a +0,53 en el sano a tope (factor de la 343 = 0) y la 312 deja de restar gasto | Aceptable: el corazón sano en esfuerzo vigoroso apenas nota la poscarga. Se vigila en la IC7b (gasto del sano a tope ≤ 0,99, sin oscilar) |

**Lo de la IC6 que no toca la IC7:** «Horas» (la sesión es su propia escala, `momento`, y `simular` la atiende antes que «Horas»), los desencadenantes (P2 de la IC6) y P12 de la IC6.

## Cómo encaja la sesión de ejercicio

### Tres opciones

| | **A. La sesión de la fase 5 (recomendada)** | B. «Horas», como la natremia | C. Las dos |
| --- | --- | --- | --- |
| Qué es | Selector «Antes · Durante · Al terminar» sobre el estado estable del paciente: `simularSesion` calcula el reposo (causas, fármacos y entrenamiento) y, encima, la respuesta de minutos; los acumuladores no cambian y las relaciones lentas quedan con el valor de reposo de su origen | La sesión como rueda «solo en Horas», encima de una partida | A para la sesión y B para una «descompensación por esfuerzo» en horas |
| Por qué | Lo que enseña la IC7 es de minutos: la presión de llenado, la frecuencia, el gasto y la presión arterial **mientras** el paciente se mueve. Es exactamente lo que hace la sesión de la fase 5, probada en la hipertensión | La natremia la necesitaba porque su lección **es** el agua que se acumula durante horas. Aquí no: una sesión no cambia el sodio | La descompensación por esfuerzo no es una lección de esta fase |
| Motor | Ninguno (con D1 resuelto) | Ninguno, pero pierde «Durante» y «Al terminar» | Los dos |
| Interfaz | La de la hipertensión: `mandos.sesion` y `mandos.entrenamiento` del tema (hoy vacíos) | La de la natremia: `mandos.prueba` | Las dos |

### Lo que se reutiliza y lo que no

| Relación | Qué hace | En la IC7 | Motivo |
| --- | --- | --- | --- |
| 94 | Sesión → simpático (orden central, metaborreflejo) | **Tal cual** | La 378 la modula (ergorreflejo) |
| 95 | Sesión → frecuencia (retirada vagal) | **Tal cual** | Sigue con betabloqueante (D2) |
| 96 | Sesión → gasto (+0,5, directo) | **No** (F1) | Sube el gasto igual en el corazón sano y en el que falla: rompe la lección 3. La sustituye la 373 (sesión → precarga), y el gasto sale de la bomba (54, 55, 56\* modulada por la 321) |
| 97 | Sesión → RVP (vasodilatación metabólica) | **Tal cual** | |
| 98 | Sesión → perfusión renal | **Tal cual** | |
| 99 y 106 | Bloquean la 65 (barorreflejo) | **No entran** | La 65 no está en el tema (C1): el barorreflejo es la 77\*. La 377 bloquea la 77\* durante la sesión, con la frase de la 99 (PMID 22002871) |
| 104 y 105 | Al terminar: vasodilatación y simpático a la baja | **Tal cual** | Hipotensión postejercicio |
| 100–103, 118 | Sesión de fuerza | **No en la IC7** (P5) | |
| 107 | Entrenamiento ⊘ simpático (de los hipertensos) | **No** | Su frase es de la hipertensión (PMID 17438307) y bloquea la 79, que no está. La sustituye la 385, con frases de la insuficiencia |
| 108 | Entrenamiento → frecuencia de reposo (−0,3) | **Tal cual** | Bradicardia de reposo |
| 109 | Entrenamiento → gasto (+0,3) | **Tal cual, siempre con la 108** (F4, P6) | Sin ella, la 108 baja el gasto de reposo y el entrenamiento **congestiona** |
| 110, 111, 116, 117 | Rigidez arterial, endotelio, riñón, sal | **No entran** | Sus destinos o sus relaciones bloqueadas no están en el tema (110, 111, 117); la 116 no hace falta (la natriuresis del entrenado ya sale de la 109) |
| 112–115 | Entrenamiento de fuerza e isométrico | **No en la IC7** (P5) | |

## Nodos nuevos

| Id | Nodo | Tipo | Rango | Qué es | Entradas |
| --- | --- | --- | --- | --- | --- |
| M22 | **Músculo periférico** (`musculo`) | Mecanismo | −1 a +1 | Lo bien que el músculo esquelético usa el oxígeno (fibras oxidativas, mitocondrias, capilares). Negativo: el músculo de la insuficiencia o del mayor; positivo: el músculo entrenado | Simpático (379), edad (380) y entrenamiento (381), las tres de estado estable |
| S11 | **Capacidad funcional (VO₂ pico)** (`capacidad`) | Salida | −1 a +1 | El esfuerzo máximo que se puede hacer: lo que miden la prueba de esfuerzo con gases y, de forma indirecta, la marcha de 6 minutos. Por Fick, gasto por extracción de oxígeno (PMID 24975908) | Contractilidad (383), rigidez del ventrículo (384) y músculo (382), las tres de estado estable |

**La capacidad es un rasgo del paciente, no un valor de la sesión.** Se calcula en reposo, en estado estable; en la sesión se queda con su valor de reposo (sus relaciones son de estado estable, «congeladas»). Así responde a la pregunta del fisioterapeuta («¿cuánto puede hacer este paciente?») y el entrenamiento la mueve. El modelo no tiene un «esfuerzo máximo» que se alcance girando la rueda: la sesión vigorosa es intensa, no un VO₂ pico.

Ninguno de los dos vuelve al resto del modelo fuera de la sesión: el músculo solo modula la 94 (que solo actúa «durante») y la capacidad no es origen de nada. Por eso los casos 1–15 no cambian.

## Relaciones nuevas (370–386)

Pesos del prototipo (sin calibrar). **Todas tienen frase literal cotejada** (apartado siguiente). «Durante»: `momento: 'durante'`. Los `modula` de las relaciones de «Durante» solo hacen algo en la sesión (modulan relaciones que solo actúan ahí); la 376 y la 374 se pueden marcar además con `momento` si Fable lo prefiere.

### La sesión: reserva del corazón y presión de llenado

| N.º | Relación | Tipo | Peso | Tiempo | PMID | Explicación |
| --- | --- | --- | --- | --- | --- | --- |
| 370 | Sesión aeróbica → Contractilidad | + | 0,4 | Durante | 1975152 | Reserva inotrópica: con el esfuerzo el volumen sistólico sube porque el ventrículo se contrae más y se llena más. Es la respuesta que la calibración echaba en falta en el sano (G9): la 52 del tema es débil (0,28) |
| 371 | Daño del miocardio ⊗ 370 | modula (−) | 0,8 | — | 37348013 | Reserva contráctil perdida: el miocardio dañado apenas puede contraerse más con el esfuerzo |
| 372 | Remodelado ⊗ 370 | modula (−) | 0,8 | — | 37348013 | El ventrículo dilatado y fibroso tampoco tiene reserva |
| 373 | Sesión aeróbica → Precarga | + | 0,35 | Durante | 35290092, 1975152 | Más retorno venoso: la bomba muscular y la venoconstricción pasan sangre al tórax. En el corazón sano da gasto; en el que falla, con la presión de llenado ya alta, **congestiona** (la segunda frase de 35290092). Sustituye a la 96 (F1) |
| 374 | Rigidez del ventrículo ⊗ 373 | modula (−) | 1 | — | 2007704 | El ventrículo rígido no admite más volumen con el esfuerzo: el volumen al final de la diástole no sube |
| 375 | Sesión aeróbica → Presión de llenado | + | 0,05 | Durante | 2007704, 36917048 | La presión de la aurícula sube con el esfuerzo; en el sano, casi nada |
| 376 | Rigidez del ventrículo ⊗ 375 | modula (+) | 6 | — | 36917048, 35775383 | En el ventrículo rígido la presión sube mucho con el esfuerzo, aunque en reposo sea normal. Es la disnea «inexplicada» de la FE conservada. Es una ganancia de bucle (con la rigidez en 0,16, la del caso 15, factor 2): Fable puede preferir un peso base mayor y un modulador menor |
| 377 | Sesión aeróbica ⊘ 77\* | bloquea | máx. 0,4 | Durante | 22002871 | El barorreflejo se reajusta al alza durante el esfuerzo y deja subir el simpático, pero sigue regulando. Es la 99 de la hipertensión sobre el sensor de este tema (la 77\*). Sin ella el simpático del sano en la sesión moderada se queda en 0,13 (con ella, 0,26) |

### El músculo y el ergorreflejo

| N.º | Relación | Tipo | Peso | Tiempo | PMID | Explicación |
| --- | --- | --- | --- | --- | --- | --- |
| 378 | Músculo periférico ⊗ 94 | modula (−) | 1 | — | 8890800, 31365304 | Ergorreflejo: el músculo que usa mal el oxígeno manda más señal al tronco y el mismo esfuerzo sube más el simpático (y la ventilación, que el modelo no tiene). El entrenado, menos |
| 379 | Actividad simpática → Músculo periférico | − | 0,5 | Estable | 32743732 | La miopatía de la insuficiencia no es solo desuso: el ambiente hormonal favorece el catabolismo. **Respaldo débil** (ver abajo) |
| 380 | Edad → Músculo periférico | − | 0,2 | Estable | 18347663 | Con los años baja la capacidad oxidativa del músculo, en parte por las mitocondrias |
| 381 | Entrenamiento aeróbico → Músculo periférico | + | 0,6 | Estable | 9352972, 32743732, 30178183 | El entrenamiento mejora la capacidad oxidativa del músculo y revierte sus alteraciones en la insuficiencia |

### La capacidad funcional

| N.º | Relación | Tipo | Peso | Tiempo | PMID | Explicación |
| --- | --- | --- | --- | --- | --- | --- |
| 382 | Músculo periférico → Capacidad funcional | + | 0,6 | Estable | 30178183, 35353269 | Las alteraciones del músculo se asocian con fuerza a la intolerancia al esfuerzo, y la mejora tras entrenar es sobre todo periférica |
| 383 | Contractilidad → Capacidad funcional | + | 0,6 | Estable | 28870770, 24975908 | Se llega menos lejos si el corazón no aporta el oxígeno (la mitad de Fick) |
| 384 | Rigidez del ventrículo → Capacidad funcional | − | 0,6 | Estable | 2007704 | En la FE conservada el VO₂ pico baja casi a la mitad, sobre todo porque el gasto máximo no sube |

### El entrenamiento

| N.º | Relación | Tipo | Peso | Tiempo | PMID | Explicación |
| --- | --- | --- | --- | --- | --- | --- |
| 385 | Entrenamiento aeróbico ⊘ 23, 53, 331, 342 | bloquea, solo el exceso | máx. 0,4 | — | 28733092, 31365304 | Baja el exceso de actividad simpática de la insuficiencia: menos renina, menos vasoconstricción, menos venoconstricción y menos daño simpático al miocardio. Como la 107 de la hipertensión, pero con frases de la insuficiencia y sin la 51 ni la 52: la bradicardia la da la 108 y la reserva inotrópica de la sesión no se recorta |
| 386 | Entrenamiento aeróbico ⊘ 302 | bloquea | máx. 0,3 | — | 17572248, 30227187 | El entrenamiento aeróbico revierte algo el remodelado en la FE reducida estable (la FEVI sube un 2,6 %). Si la IC6 limita la suma de los bloqueos de la 302 (P8 de la IC6: ≤ 0,6), esta cuenta en la suma |

**Libres: 387–389.** Candidatas, si Edu las quiere (P4, P5): incompetencia cronotrópica (rigidez ⊗ 95) y la sesión de fuerza.

## Frases (cotejadas el 27 nov 2026: 46 de 46)

| PMID | Artículo | Frase | Usa |
| --- | --- | --- | --- |
| 1975152 | Doppler del ejercicio con betabloqueo en sanos (Am Heart J 1990) | «Our results suggest that during low levels of exercise stroke volume is increased as a consequence of both increased contractility and augmented left ventricular filling.» | 370, 373 |
| 37348013 | Metaborreflejo y función sistólica en la FE reducida (J Appl Physiol 2023) | «These findings suggest an impaired contractility reserve in response to increased TPR during MMA in HFrEF.» | 371, 372 |
| 24975908 | Fisiología del ejercicio en la FE conservada (texto completo, PMC4134949) | «was associated with reduced peak cardiac output which was due primarily to blunted heart rate response, myocardial contractility, and peripheral vascular vasodilator reserve.» | 383, lección 3 |
| 35290092 | Fudim et al., precarga en la insuficiencia (ya en la bibliografía, 342) | «Under normal conditions, sympathetic stimulation of these primary venous vessels promotes the shift of blood from the splanchnic to the thoracic compartment and elevates preload and cardiac output.» · «However, in heart failure, since filling pressures may be elevated at rest due to decreased venous capacitance, incremental recruitment of preload to enhance cardiac output may exacerbate congestion and limit exercise capacity.» | 373 |
| 2007704 | Kitzman et al. 1991 (ya en la bibliografía, 317 y 318) | «Increases in left ventricular filling pressure during exercise were not accompanied by increases in end-diastolic volume, indicating a limitation to left ventricular filling.» · «Pulmonary wedge pressure was markedly increased at peak exercise in patients compared with normal subjects» · «Compared with the normal subjects, patients demonstrates severe exercise intolerance with a 48% reduction in peak oxygen consumption» | 374, 375, 384 |
| 36917048 | Redfield y Borlaug 2023 (ya en la bibliografía) | «Approximately 35% of patients with HFpEF present with "unexplained" dyspnea on exertion, meaning they do not have clear physical, radiographic, or echocardiographic signs of HF. These patients have elevated atrial pressures with exercise as measured with invasive hemodynamic stress testing or estimated with Doppler echocardiography stress testing.» | 375, 376, caso 42 |
| 35775383 | Consenso HFA y EAPC, prueba de esfuerzo en la FE conservada (texto completo, PMC9542249) | «The exercise-induced failure in LV reserve is typically driven by a progressive elevation in pulmonary capillary wedge pressure (PCWP) and CO reduction» · «Patients with HFpEF exhibit a limited cardiac reserve on exercise […] due to a multitude of factors including chronotropic incompetence» | 376, P4 |
| 22002871 | Fadel y Raven 2012 (ya en la bibliografía, 99) | «the arterial baroreflex resets during exercise in an intensity-dependent manner to continue to regulate blood pressure as effectively as at rest.» | 377 |
| 8890800 | Piepoli et al., la periferia en la limitación al esfuerzo (J Am Coll Cardiol 1996) | «The ergoreflex appears to be greatly enhanced in CHF.» · «Impaired skeletal muscle function results in ergoreflex activation. In turn, this causes increased ventilation, thus linking the symptoms of breathlessness and fatigue.» | 378 |
| 31365304 | Entrenamiento y simpático durante el esfuerzo en la FE reducida (2019) | «In HFrEF patients, exercise training lowers MSNA at rest, desensitizes the sympathoexcitatory metaboreflex, and diminishes MSNA elicited by mild but not moderate cycling.» · «Training improved V̇o2peak (+3.0 ± 1.0 mL·kg-1·min-1; P < 0.001)» | 378, 385, consulta |
| 32743732 | Pérdida de músculo en la insuficiencia (Curr Heart Fail Rep 2020) | «may be a result not only of reduced physical activity, but also of metabolic or hormonal derangements that favour catabolism over anabolism.» · «Skeletal muscle alterations and exercise intolerance observed in HF are reversible by exercise training» | 379, 381 |
| 18347663 | Por qué baja el VO₂ máximo con la edad (2008) | «there is a decline in skeletal muscle oxidative capacity with aging, due in part to mitochondrial dysfunction» | 380 |
| 9352972 | Entrenamiento del cuádriceps en mujeres con insuficiencia (Am J Cardiol 1997) | «Because the skeletal muscle endurance training improved peripheral oxidative capacity, exercise tolerance, and the health-related quality of life without any adverse events» | 381 |
| 30178183 | El músculo en la intolerancia al esfuerzo (Curr Heart Fail Rep 2018) | «Both HFrEF and HFpEF patients exhibit a reduction in percent of type I (oxidative) muscle fibers and oxidative enzymes coupled with abnormal mitochondrial respiration.» · «These skeletal muscle abnormalities contribute to impaired oxidative metabolism with an earlier shift towards glycolytic metabolism during exercise that is strongly associated with exercise intolerance.» | 381, 382 |
| 35353269 | El músculo en la FE conservada (Heart Fail Rev 2023) | «Improvements in exercise tolerance following aerobic ET are largely mediated through peripheral SM adaptations with minimal change in central hemodynamics» | 382, lección 5 |
| 28870770 | Entrenamiento y VO₂ pico según el fenotipo (2017) | «A hallmark of both HF phenotypes is dyspnoea upon exertion and severe exercise intolerance secondary to impaired oxygen delivery and/or use by exercising skeletal muscle.» | 383 |
| 28733092 | Metaanálisis, entrenamiento y simpático en la insuficiencia (Braz J Phys Ther 2018) | «Exercise training could be effective in reducing sympathetic nerve activity in patients with heart failure.» | 385 |
| 17572248 | Metaanálisis, entrenamiento y remodelado (J Am Coll Cardiol 2007) | «Aerobic training reverses LV remodeling in clinically stable individuals with HF.» · «Aerobic training significantly improved EF (9 trials, 538 patients, WMD = 2.59%; 95% confidence interval [CI] 1.44% to 3.74%)» | 386, consulta |
| 30227187 | Metaanálisis, 10 años después (Prog Cardiovasc Dis 2019) | «In clinically stable HFrEF patients, MICT is an effective therapy to attenuate LV remodeling with the greatest benefits occurring with long-term (≥6 months) training.» | 386 |
| 19351941 | HF-ACTION (JAMA 2009) | «Guidelines recommend that exercise training be considered for medically stable outpatients with heart failure.» · «Exercise adherence decreased from a median of 95 minutes per week during months 4 through 6 of follow-up to 74 minutes per week during months 10 through 12.» · «After adjustment for highly prognostic predictors of the primary end point, exercise training was associated with modest significant reductions for both all-cause mortality or hospitalization and cardiovascular mortality or heart failure hospitalization.» | Aviso 1, consulta |
| 30695817 | Cochrane, rehabilitación basada en ejercicio (2019) | «CR probably reduces overall hospital admissions in the short term (up to one year of follow-up)» · «number needed to treat: 14» | Consulta |
| 35674912 | Metaanálisis, FE conservada y reducida (Sports Med Open 2022) | «HFpEF analysis demonstrated significant improvements in peak VO2 (weighted mean difference: 2.333 ml·min-1·kg-1, Pfixed < 0.001), 6MWD (WMD: 35.396 m, Pfixed < 0.001)» · «HFrEF analysis demonstrated significant improvements in peak VO2 (WMD: 3.050 ml·min-1·kg-1, Prandom < 0.001), 6MWD (WMD: 37.299 m, Prandom < 0.001)» · «In HFpEF patients, ET significantly improved an important index of diastolic function, with significant improvements in LVEF and NTproBNP/BNP seen in HFrEF patients only.» | Casos 46 y 47, consulta |
| 27748473 | Metaanálisis, FE conservada (2016) | «in exercise training versus sedentary control, equating to a 17% improvement from baseline.» · «In 3222 patient-hours of training, not a single death was directly attributable to exercise.» | Consulta |
| 24778550 | Borg con betabloqueante (J Sports Sci Med 2004) | «Some subjects exhibited clinical symptoms (e.g. fall of systolic blood pressure, ST depression/elevation) despite relatively low RPE.» · «Therefore, it is recommended to monitor the HR in combination with RPE when prescribing exercise intensity for CHF patients on beta blocker medication.» | Aviso 2, caso 50, consulta |
| 20379044 | Respuesta de la sistólica al esfuerzo y mortalidad (Int Heart J 2010) | «SBP response to exercise, HR recovery after exercise, and METs obtained from the routine exercise test predicted mortality in patients with CHF irrespective of the use of beta-adrenergic blocking agents.» | Aviso 2 |
| 29470280 | Presión en la prueba de esfuerzo con gases (Med Sci Sports Exerc 2018) | «changes in SBP during CPX testing provide additional prognostic information above standard clinical variables.» | Aviso 2 |
| 32164435 | Incompetencia cronotrópica en la FE conservada (Circ Heart Fail 2020) | «Chronotropic incompetence is common in heart failure with preserved ejection fraction (HFpEF) and is associated with impaired aerobic capacity.» | P4, consulta |
| 34794685 | PRESERVE-HR (J Am Coll Cardiol 2021) | «β-blocker withdrawal improved maximal functional capacity in patients with HFpEF and chronotropic incompetence.» · «Peak Vo2 and peak Vo2% increased significantly after β-blocker withdrawal (14.3 vs 12.2 mL/kg/min [Δ +2.1 mL/kg/min]; P < 0.001» | D2, P4, consulta |
| 37139124 | Simpático y hemodinámica en el esfuerzo en la FE conservada (2023) | «Excessive sympathetic activity during exercise causes heightened peripheral vasoconstriction, which can reduce oxygen delivery to active muscles, resulting in exercise intolerance.» | 378, ficha del ergorreflejo |

Artículos nuevos para la bibliografía común (`bibliografia.ts`): 1975152, 37348013, 24975908 (ya candidato en la IC1), 35775383, 8890800, 31365304, 32743732, 18347663, 9352972, 30178183, 35353269, 28870770 (ya candidato), 28733092, 17572248, 30227187, 19351941 (ya candidato), 30695817 (ya candidato), 35674912, 27748473, 24778550, 20379044, 29470280, 32164435, 34794685 y 37139124. Los textos completos (24975908 y 35775383) se marcan `comprobado: 'texto completo'`.

### Respaldo débil (para Edu)

- **379 (simpático → músculo).** La frase dice que la miopatía de la insuficiencia no es solo desuso, que hay un ambiente hormonal catabólico; no dice que sea el simpático. Se elige el simpático porque es el nodo del modelo que mejor resume «la insuficiencia activa». Alternativas en P3.
- **376 (peso 6).** Es una ganancia, no una magnitud: la frase respalda el sentido (la presión sube con el esfuerzo en la FE conservada), no el tamaño.
- **109 reutilizada.** Su frase es de deportistas (PMID 2000315); en la insuficiencia el volumen sistólico de reposo del entrenado sube poco (la FEVI, un 2,6 %). Se usa porque sin ella la 108 congestiona (F4).

## Lo que dice el prototipo

**F1. La 96 rompe la lección.** Importada tal cual, el gasto de la sesión moderada sube lo mismo en el sano (0,58) que en la FE reducida compensada (0,49 desde −0,08), y en el caso 3 pasa de −0,61 a +0,34 a tope. El corazón que falla no se nota. Con la 373 (a la precarga) el gasto sale de la bomba y la 321 lo aplana: sano 0,75, caso 4 0,59, caso 6 0,47, caso 3 −0,26.

**F2. El sensor del barorreflejo es otro.** La 99 y la 106 bloquean la 65, que no está (C1). Sin un bloqueo de la 77\* (377), el volumen circulante efectivo que sube con el gasto frena el simpático de la sesión (0,13 en el sano).

**F3. La FE conservada: presión sin volumen.** Con la 374, la precarga del caso 6 apenas se mueve en la sesión moderada (−0,12 → −0,08) mientras la presión de llenado sube (0,54 → 0,66), como en Kitzman (2007704). Sin la 374 la precarga subía como en el sano (+0,22).

**F4. La 108 sola congestiona.** Sin la 109, el entrenamiento baja la frecuencia de reposo y el gasto, y el riñón retiene: caso 4 entrenado, presión de llenado 0,47 → **0,62**, NT-proBNP 0,47 → 0,58, sodio 0,14 → 0,34. Con la 108 y la 109: presión de llenado **0,30**, NT-proBNP **0,33**, sodio 0,08. El NT-proBNP que baja con el entrenamiento en la FE reducida tiene frase (35674912).

**F5. El entrenamiento saca del tope la descompensación por sal.** Caso 11 con el entrenamiento a tope: sodio 1,00 → 0,46. Es la 109 (más gasto, más llenado arterial, menos retención). HF-ACTION encontró efectos modestos (19351941): puede ser demasiado (P6).

**F6. La tanh aplana el gasto.** En la sesión moderada el gasto llega a «↑↑» en casi todos los pacientes que equilibran (0,47–0,75) y la frecuencia también (0,52–0,57). Las lecciones de la reserva van como **comparaciones** entre casos (diferencia mínima), como las parejas de la natremia y de la IC6, no como flechas.

**F7. El músculo en la FE reducida compensada apenas cambia.** Sale del simpático (379), que en los casos que equilibran está casi en reposo (C29): músculo −0,05 en el caso 4, −0,26 en el 3, −0,25 en el 6 (edad y simpático). La parte periférica del paciente de rehabilitación típico (FE reducida estable) queda corta (P3).

**F8. La sesión del descompensado da las señales de alarma solas.** Caso 3 en la sesión moderada: gasto −0,61 → −0,26 (sigue «↓»), PAS −0,30 → −0,23 (sube 0,07), PAM 0,10 → −0,11, simpático 0,53 → 0,75, perfusión renal −0,83. Nada de eso se calibró: sale de la bomba plana y de la vasodilatación del músculo (97) sin gasto que la compense.

**F9. Al terminar, la presión baja.** Caso 4: PAS −0,07 → −0,20, PAM −0,03 → −0,20. En la insuficiencia no hay barorreflejo que lo frene (la 106 no entra): la hipotensión postejercicio es algo mayor que en el sano (PAM −0,18).

**F10. El entrenado hace la misma sesión con menos.** Caso 4 entrenado, sesión moderada: simpático 0,12 (sin entrenar, 0,32), frecuencia 0,21 (0,55), presión de llenado 0,47 (0,64). La PAM de la sesión baja algo (−0,17), pero la PAS sube (+0,29): el aviso 2 mira la PAS.

**F11. Betabloqueante (con el 89 del prototipo de la IC6).** Caso 4, sesión moderada: frecuencia 0,55 → 0,43, gasto 0,59 → 0,47, PAS 0,35 → 0,21. La frecuencia sigue subiendo (la 95 no se bloquea). Con un 89 más fuerte (0,6), 0,24. El modelo **no** enseña PRESERVE-HR (quitar el betabloqueante en la FE conservada sube el VO₂ pico, 34794685): la capacidad es de reposo y no ve la reserva cronotrópica (P4).

**F12. Margen estrecho.** La PAS del sano en la sesión moderada vale 0,50, justo en el corte de «↑↑»; el caso 39 la acepta en «↑ o ↑↑».

### Pesos de partida del prototipo

| Relación | Peso | Relación | Peso |
| --- | --- | --- | --- |
| 370 (sesión → contractilidad) | 0,4 | 379 (simpático → músculo) | −0,5 |
| 371, 372 (daño, remodelado ⊗ 370) | −0,8 · −0,8 | 380 (edad → músculo) | −0,2 |
| 373 (sesión → precarga) | 0,35 | 381 (entrenamiento → músculo) | 0,6 |
| 374 (rigidez ⊗ 373) | −1 | 382, 383, 384 (→ capacidad) | 0,6 · 0,6 · −0,6 |
| 375 (sesión → presión de llenado) | 0,05 | 385 (entrenamiento ⊘ simpático) | máx. 0,4 |
| 376 (rigidez ⊗ 375) | +6 | 386 (entrenamiento ⊘ 302) | máx. 0,3 |
| 377 (sesión ⊘ 77\*) | máx. 0,4 | 378 (músculo ⊗ 94) | −1 |
| 94, 95, 97, 98, 104, 105, 108, 109 | los de la biblioteca | 89 (betabloqueante, de la IC6) | máx. 0,26 (prototipo de la IC6) |

## Casos de ejercicio (39–50)

En estado estable para el reposo; la sesión, con `momento`. «Moderada» = rueda 0,5; «entrenado» = rueda 1. Flechas con los umbrales de siempre; «frente a» = comparación con otro caso (diferencia mínima entre paréntesis). **Prototipo**: el valor con los pesos de arriba. Todos los casos que equilibran sin sesión equilibran con ella (la sesión no mueve los acumuladores).

| N.º | Caso | Ruedas | Esperado | Prototipo |
| --- | --- | --- | --- | --- |
| 39 | El corazón sano se mueve | Sesión moderada · Durante | Frecuencia ↑↑; contractilidad ↑; gasto ↑↑; presión de llenado =; PAS ↑ o ↑↑; RVP ↓; perfusión renal ↓; simpático ↑; perfil seco y caliente | 0,52; 0,27; 0,75; 0,09; 0,50 (F12); −0,32; −0,38; 0,26 ✓ |
| 40 | FE reducida compensada: la reserva | Caso 4 + sesión moderada · Durante | Gasto menor que en el 39 (0,1); la contractilidad sube menos que en el 39 (0,1); presión de llenado ↑↑ y sube desde el reposo (0,1); PAS ↑; perfil húmedo y caliente | 0,59 frente a 0,75; +0,15 frente a +0,27; 0,47 → 0,64; 0,35 ✓ |
| 41 | FE conservada: presión sin volumen | Caso 6 + sesión moderada · Durante | Precarga = (no sube más de 0,1); presión de llenado ↑↑ y sube desde el reposo (0,1); gasto menor que en el 39 (0,1); PAS ↑↑ | −0,12 → −0,08; 0,54 → 0,66; 0,47 frente a 0,75; 0,61 ✓ |
| 42 | La disnea de esfuerzo «inexplicada» | Caso 15 (edad) + sesión moderada · Durante | En reposo, presión de llenado =; en la sesión, ↑ y mayor que en el 39 (0,1) | 0,12; 0,22 frente a 0,09 ✓ |
| 43 | Sesión en la insuficiencia descompensada | Caso 3 + sesión moderada · Durante | Gasto ↓; la PAS sube menos de 0,1; simpático ↑↑; **aviso de sesión no indicada** y **aviso de presión que no sube** | −0,26; +0,07; 0,75 ✓; avisos: falta programarlos |
| 44 | Descompensación por sal | Caso 11 + sesión moderada · Durante | **Aviso de sesión no indicada** (tope del sodio) | Sodio 1,00 (tope declarado del caso 11) |
| 45 | Al terminar | Caso 4 + sesión moderada · Al terminar | PAS ↓; PAM ↓; RVP ↓ | −0,20; −0,20; −0,18 ✓ |
| 46 | Rehabilitación en la FE reducida | Caso 4 + entrenado | Frecuencia ↓; capacidad mayor que en el 4 (0,2); presión de llenado y NT-proBNP más bajos que en el 4 (0,1); remodelado menor que en el 4 (0,05); contractilidad = (de ↓, no cambia más de 0,05) | −0,26; 0,04 frente a −0,31; 0,30 y 0,33 frente a 0,47 y 0,47; 0,17 frente a 0,24; −0,40 frente a −0,41 ✓ |
| 47 | Rehabilitación en la FE conservada | Caso 6 + entrenado | Capacidad mayor que en el 6 (0,2); rigidez igual (0,02); contractilidad = | −0,19 frente a −0,49; 0,68 y 0,68; 0,03 ✓ |
| 48 | El entrenado en la sesión | Caso 4 + entrenado + sesión moderada · Durante | Simpático, frecuencia y presión de llenado más bajos que en el 40 (0,1) | 0,12, 0,21 y 0,47 frente a 0,32, 0,55 y 0,64 ✓ |
| 49 | Control: el sano entrenado | Entrenado | Frecuencia ↓; capacidad ↑; gasto =; presión de llenado = | −0,29; 0,31; 0,00; 0,00 ✓ |
| 50 | Con betabloqueante (depende de la IC6) | Caso 4 + betabloqueante + sesión moderada · Durante | La frecuencia sube menos que en el 40 (0,1) y sigue subiendo (↑ o ↑↑) | 0,43 frente a 0,55 ✓ (con el 89 del prototipo de la IC6; se recalcula en la IC7b) |

**Las parejas que mejor enseñan:** 39 frente a 40 y 41 (la reserva: el sano, la FE reducida y la conservada con la misma sesión); 42 frente a 39 (la FE conservada que solo se ve con el esfuerzo); 46 frente a 47 (el entrenamiento mejora a los dos, al primero también por el corazón y al segundo por el músculo); 40 frente a 48 (la misma sesión cuesta menos al entrenado); 40 frente a 43 (cuándo sí y cuándo no).

## Avisos

| Aviso | Cuándo sale | Texto (borrador) | Fuentes |
| --- | --- | --- | --- |
| **1. Sesión no indicada** | Con la sesión «Durante» o «Al terminar», si el paciente de reposo no equilibra (algún tope declarado de agua o sodio) o es «húmedo y frío» | «Este paciente no está estable: la insuficiencia está descompensada. El entrenamiento es para el paciente estable; primero hay que tratar la congestión.» | 19351941 |
| **2. La presión no sube con el esfuerzo** | «Durante», si la PAS sube menos de 0,1 respecto al reposo (o baja) | «La presión sistólica no sube con el esfuerzo. Es un signo de alarma: hay que parar la sesión y avisar. Con betabloqueante la frecuencia sube menos, pero la presión tiene que subir.» | 24778550, 20379044, 29470280 |

Como el aviso de hiponatremia del ejercicio de la natremia, van en `avisos` del tema con su umbral, su test (`Expectativa`) y sus frases cotejadas (`frasesDeCasosYAvisos`), y la interfaz los pone junto al perfil (`VistaCentral.ponerAviso`). **Piden código de motor**: una función por aviso que mire el resultado de la sesión y su `base` (P7). En el prototipo saltarían en los casos 43 (los dos) y 44 (el 1) y en ningún otro de la tabla; el caso 50 queda lejos del aviso 2 (PAS +0,36).

**Sin aviso de disnea**: la presión de llenado que sube con el esfuerzo es la lección, no una alarma; «Qué mirar» la señala con el Borg (abajo).

## En la consulta de fisioterapia

Recuadro de la ficha de la sesión y del entrenamiento (como «Valores orientativos», pero sin pasar por el modelo). **Solo cifras con frase cotejada**; los textos son propios y los revisa Fable 5.2.

- **Cuánto mejora la capacidad.** Tras un programa de entrenamiento, el VO₂ pico sube unos **3 mL/kg/min en la FE reducida** y **2,3 en la conservada**, y la marcha de 6 minutos, unos **37 y 35 m** (35674912). En la conservada, un **17 %** respecto al inicio (27748473). En un programa de 6 meses de FE reducida, **+3,0 mL/kg/min** (31365304).
- **El corazón cambia poco.** La FEVI sube un **2,6 %** de media con el entrenamiento aeróbico en la FE reducida (17572248); en la conservada mejora la función diastólica, no la FEVI ni el NT-proBNP (35674912).
- **Lo que gana el paciente.** Menos ingresos el primer año: hay que tratar a **14** pacientes para evitar uno (30695817). En HF-ACTION, una reducción modesta de muerte o ingreso al ajustar por los factores de pronóstico (19351941).
- **La adherencia cae.** En HF-ACTION, de **95 minutos a la semana** (meses 4–6) a **74** (meses 10–12) (19351941): la sesión supervisada es el principio, no el programa.
- **Es seguro en el paciente estable.** En **3222 horas-paciente** de entrenamiento en la FE conservada, ninguna muerte atribuible al ejercicio (27748473). El paciente estable es el candidato (19351941; aviso 1).
- **Con betabloqueante, frecuencia y Borg juntos.** La frecuencia sube menos y el Borg solo no basta: hay pacientes con caída de la sistólica o cambios del ST con un Borg bajo (24778550). La respuesta de la sistólica al esfuerzo tiene valor pronóstico, con o sin betabloqueante (20379044).
- **La frecuencia en la FE conservada.** La incompetencia cronotrópica es frecuente y se asocia con peor capacidad (32164435); en pacientes con ella, retirar el betabloqueante subió el VO₂ pico **2,1 mL/kg/min** (34794685). Es una decisión del médico, no de la sesión.

## Errores frecuentes nuevos (IC-E19…E23)

| N.º | Error | Lo que enseña el modelo | Fuente |
| --- | --- | --- | --- |
| IC-E19 | «La disnea de esfuerzo es falta de forma» (sale ya en la IC1 como IC-E11) | La presión de llenado sube con el esfuerzo, más en la FE conservada (casos 41 y 42) | 36917048, 2007704 |
| IC-E20 | «Si el corazón no mejora, el entrenamiento no sirve» | La capacidad sube por el músculo aunque la FEVI apenas cambie (caso 47) | 35353269, 35674912 |
| IC-E21 | «Con betabloqueante, la frecuencia sirve para dosificar como en cualquiera» | Sube menos (caso 50): frecuencia y Borg juntos | 24778550 |
| IC-E22 | «Lo importante es que no suba demasiado la presión» | En la insuficiencia, la alarma es que **no suba** (caso 43) | 20379044, 29470280 |
| IC-E23 | «El paciente con insuficiencia no debe hacer esfuerzo» | El estable entrena con beneficio y seguridad; el descompensado, no (casos 43, 44 y 46) | 19351941, 27748473, 30695817 |

IC-E19 repite la IC-E11 de la IC1 («Fase IC7»): en la IC7c se queda la IC-E11 y la IC-E19 desaparece si Fable lo prefiere.

## Interfaz (IC7c)

- **Pestaña «Ejercicio»** con los mandos de la hipertensión: `mandos.sesion: ['sesionAerobica']` y `mandos.entrenamiento: ['entrenoAerobico']` en `tema.ts` (hoy vacíos), con el selector «Antes · Durante · Al terminar». Ya funciona en la hipertensión: no pide diseño nuevo.
- **El perfil se mueve con la sesión.** El indicador «perfil» de la IC4 enseña ya el punto del caso 40 (húmedo y caliente) y del 43 (húmedo y frío). Es la vista que mejor cuenta la sesión: en «Durante» el punto sube (congestión) y se desplaza (gasto).
- **Lo que falta en la vista «corazón»: el músculo y la capacidad.** No hay dónde enseñarlos. Dos opciones (P8): un medidor de la capacidad y una fila del músculo en el grupo «bomba» (sin diseño, recomendada para la IC7c), o un dibujo del músculo con su ergorreflejo (encargo al **modo diseño de claude.ai**, como la N4 y la N7c).
- **Fichas** de las dos ruedas con texto del tema, de los dos nodos nuevos y de las relaciones 370–386, «Qué mirar» de los casos 39–50, los dos avisos y «En la consulta de fisioterapia». Los textos los revisa **Fable 5.2 en una sesión aparte**.

## Preguntas para Edu

| # | Pregunta | Recomendación | Alternativa |
| --- | --- | --- | --- |
| P1 | Cómo encaja la sesión | **A**: la sesión de la fase 5 (`momento`), con el entrenamiento como rueda de estado estable | B: «Horas», como la natremia (pierde «Durante» y «Al terminar») |
| P2 | El cambio de motor de D1 | **Aprobar**: «solo en Horas» sale de las relaciones de la rueda (todas acaban en «horas»), como los sueros; la natremia no cambia | Una lista del tema (`ejercicioSoloEnHoras`) |
| P3 | De dónde sale el músculo de la insuficiencia (F7) | **A**: del simpático y la edad (379, 380), con el límite de que en la FE reducida compensada apenas se ve | B: del gasto de reposo (no respaldado: 32743732 dice que no es el flujo); C: solo del entrenamiento (el músculo de la insuficiencia no existiría, solo el entrenado) |
| P4 | Incompetencia cronotrópica en la FE conservada | **No ahora**: la frecuencia limitada la enseña el betabloqueante (D2) y el texto de la consulta | Rigidez ⊗ 95 (relación 387, frases 32164435 y 35775383); PRESERVE-HR pediría además una capacidad que dependa de la frecuencia |
| P5 | La sesión de fuerza y el entrenamiento de fuerza | **No en la IC7**: el aeróbico es el de las lecciones (17572248: el combinado no revierte el remodelado) | Importar la 100–103 y la 118 y añadir 388–389; sin una relación de la fuerza sobre el músculo no enseñaría nada propio |
| P6 | La 109 reutilizada saca del tope el caso 11 (F5) | **Revisar en la IC7b** con Fable: un peso del tema menor que 0,3 (`cambios`) con la 108 también menor, sin que vuelva la congestión de F4 | Aceptarlo: el entrenamiento compensa la sal |
| P7 | Los dos avisos | **Aprobar**, con código de motor propio | Solo el texto en «Qué mirar» de los casos 43 y 44 |
| P8 | Dónde se ven el músculo y la capacidad | **Medidor y fila, sin diseño** (IC7c) | Encargo al modo diseño de claude.ai |
| P9 | Los casos 39–50 como batería de tests | **Aprobar tras la revisión de Fable**, con las comparaciones («frente a») como en la IC6 | — |
| P10 | La capacidad como rasgo de reposo (no un valor de la sesión) | **Aprobar** | Calcularla en la sesión vigorosa (otro `momento` o una escala nueva; más motor) |

## Límites conocidos (previstos)

- **Sin ventilación ni gases.** El modelo no tiene la ventilación, el VE/VCO₂ ni la saturación: la disnea se lee en la presión de llenado y en el simpático, y el ergorreflejo solo sube el simpático.
- **La capacidad es una flecha, no mL/kg/min.** Las cifras de la consulta son de los artículos, no del modelo.
- **Sin titulación ni progresión.** La rueda de entrenamiento es «sedentario → entrenado», sin semanas, ni intensidad del programa, ni intervalos (HIIT), ni desentrenamiento.
- **Sin isquemia de esfuerzo, arritmias ni angina.** Son motivos para parar que el modelo no ve; la ficha del aviso 2 los nombra sin simularlos.
- **La sesión no cambia el sodio ni el agua**: una descompensación por esfuerzo, o la retención de los días siguientes, no se ven.
- **La FE reducida compensada tiene poco músculo enfermo** (F7, P3).
- **Las neurohormonas del paciente compensado están casi en reposo** (C29): el entrenamiento les quita poco exceso que quitar; el beneficio del caso 46 sale sobre todo de la 109 y del músculo.
- **El betabloqueante no baja la capacidad** (F11): PRESERVE-HR no se puede enseñar con este modelo.

## Plan de la IC7

| Paso | Qué | Modelo y sesión |
| --- | --- | --- |
| IC7a | Este borrador | Opus 5.5 (hecho) |
| IC7a' | Revisión fisiológica y de fuentes: la estructura (F1–F12), las relaciones 370–386, los casos 39–50, los avisos, P1–P10 | **Fable 5.2, sesión aparte** |
| IC7a'' | Decisiones de Edu | Edu |
| IC7b | Después de la IC6b: `src/fisiologia/ejercicio-corazon.ts` (370–386 con frases en la bibliografía), los dos nodos nuevos, importación en el tema (94, 95, 97, 98, 104, 105, 108, 109), el cambio de motor de D1 (P2), los dos avisos (P7), casos 39–50 como tests, calibración con su tabla (relación, antes, después, motivo), cotejo de frases. Las instantáneas de la hipertensión y la natremia sin regenerar; `npm run fuentes` de los otros dos temas sin cambios | **Opus 5.5** (calibración: sesión nueva) |
| IC7b' | Revisión de la calibración | Fable 5.2, sesión aparte |
| IC7c | Pestaña «Ejercicio», medidor de la capacidad y fila del músculo (P8), fichas, «Qué mirar» de los casos 39–50, avisos, «En la consulta de fisioterapia», capturas y `docs/insuficiencia-cardiaca/revision-fichas.md` regenerado | Opus 5.5; los textos los revisa Fable 5.2. Si P8 va al dibujo, encargo al modo diseño de claude.ai antes. Los retoques pequeños de interfaz pueden ir con Sonnet 5.5 |
