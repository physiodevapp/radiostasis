# Fuentes para los supuestos de la glucemia (fase G9a)

> **Aplicada en la G9b (4 dic 2026)** con las recomendaciones: ver el apartado «G9b» de `cambios-contenido.md`.
>
> **Fase G9a, 4 dic 2026. Solo búsqueda y propuesta:** no cambia el modelo, los textos ni las instantáneas. Edu aprobó como supuestos sin artículo los de «Validación de Edu» de `cambios-contenido.md`; aquí se buscan en PubMed artículos con una frase literal que los respalde. Lo que se aplique será otra fase, cuando Edu lo apruebe.

**Cómo se cotejó.** Cada frase se buscó en el resumen de PubMed y, si el artículo está en PubMed Central y el editor deja descargar el XML, en el cuerpo del texto completo (E-utilities, `efetch`), con la normalización de `scripts/cotejo.ts` (`normalizarXml`, `normalizarFrase` y `esta`, las de `npm run cotejar`). «Cotejada: sí» quiere decir que `esta(frase, texto)` da verdadero; se dice si en el resumen o en PMC. Las frases van tal cual, en inglés; donde el texto completo trae el número de una cita en medio de la frase, se corta con «[…]», que `esta` admite.

**Resumen.**

| Supuesto | ¿Hay frase cotejada? | Recomendación |
| --- | --- | --- |
| 1 · Reto 9 (el glucagón se pierde) | Sí: 22699295 y 23992543 (resumen y PMC) | Cambiar «de años» por «pronto» y añadir las dos frases a `fuentes` del reto |
| 2 · S7 (suplemento de rápida en los días de enfermedad) | Sí: 16492211 (resumen) y 38907161 (PMC, adultos) | Pasa de supuesto a fuente; el texto no cambia |
| 3 · S-a (cetonas ≥ 1,5 mmol/L, adultos) | Parcial: 43081385 (PMC, tipo 1 sin restringir a niños) y dos ensayos en adultos con ese corte | Añadir 43081385 a la frase de 36537529; sigue en parte como supuesto (la guía de adultos, 28126459, no está en PMC) |
| 4 · S-c (la cetosis actúa sobre todo en el hígado) | Sí, el «dónde» en personas: 36537529 (PMC) y 1133176 (resumen) | Sirve para el texto del límite; el sitio del modelo (el músculo) sigue siendo decisión de modelo |
| 5a · De lado si no está consciente | Sí: 37628318 (PMC) | Pasa a tener fuente |
| 5b · Que coma algo tras una hipoglucemia | Sí: 42776707 (PMC) | Pasa a tener fuente |
| 5b · Que no se quede solo | No | Sigue como consejo propio |
| 5c · Sin medir cetonas y mal: sin sesión y médico hoy | Los síntomas, sí: 38907161 (PMC); «médico hoy», no | Síntomas con fuente; la conducta sigue como consejo propio |
| 6 · S2 (el iSGLT2 pierde efecto con la glucosa baja) | Sí, más frases (27878313 PMC, 25598831, 22923998) | Añadir; la intensidad (deja de actuar hacia −0,2) sigue siendo de calibración |
| 7 · Equivalencias de escala | Todas las anclas pedidas tienen frase ya en `valores.ts` | Nada que hacer |

---

## 1 · Reto 9: «en la tipo 1 de años esa defensa se pierde»

Texto actual (`src/temas/glucemia/retos.ts`, reto 9, `delata`): «El glucagón no sube: en la tipo 1 de años esa defensa se pierde. Queda la adrenalina…». Fuente actual: 12766131 (Cryer 2003, sin PMC), que habla de la diabetes con déficit de insulina en general, no del tiempo de evolución.

### Candidatos

| PMID | Cita | PMC | Frase | Cotejada |
| --- | --- | --- | --- | --- |
| 22699295 | Siafarikas A, Johnston RJ, Bulsara MK, et al. Early loss of the glucagon response to hypoglycemia in adolescents with type 1 diabetes. *Diabetes Care*. 2012;35(8):1757-62. | PMC3402257 | «The glucagon response to hypoglycemia in adolescents with type 1 diabetes is influenced by the duration of diabetes and can be lost early in the course of the disease.» | Sí, resumen |
| 22699295 | (la misma) | PMC3402257 | «this, to our knowledge, is the first study to show that the glucagon response to hypoglycemia was lost as early as 1 month after diagnosis and at a median duration of diabetes of 8 months.» | Sí, PMC |
| 23992543 | Arbelaez AM, Xing D, Cryer PE, et al. Blunted glucagon but not epinephrine responses to hypoglycemia occurs in youth with less than 1 yr duration of type 1 diabetes mellitus. *Pediatr Diabetes*. 2014;15(2):127-34. | PMC3858506 | «Even within the first year of T1DM, glucagon responses to hypoglycemia are blunted but epinephrine responses are not» | Sí, resumen |
| 23992543 | (la misma) | PMC3858506 | «In the study of Bolli et al the glucagon response to hypoglycemia in adults with T1DM began to decrease after about two years of diabetes.» | Sí, PMC |
| 23992543 | (la misma) | PMC3858506 | «In diabetic patients with absolute endogenous insulin deficiency (T1DM or advanced T2DM), decrements in insulin and increments in glucagon in response to falling glucose or hypoglycemia are lost» | Sí, PMC |
| 22166985 | Cryer PE. Minireview: Glucagon in the pathogenesis of hypoglycemia and hyperglycemia in diabetes. *Endocrinology*. 2012;153(3):1039-48. | PMC3281526 | «In type 1 diabetes and advanced type 2 diabetes, the absence of an increment in glucagon secretion, in the setting of an absent decrement in insulin secretion and an attenuated increment in sympathoadrenal activity, in response to falling plasma glucose concentrations plays a key role in the pathogenesis of iatrogenic hypoglycemia.» | Sí, resumen |

### Qué cambiaría

- Las frases dicen que la respuesta del glucagón se pierde **pronto** (meses o pocos años), no «al cabo de años». La paciente del reto lleva 18 años con diabetes, así que el reto no se equivoca con ella, pero «de años» sugiere que hace falta mucho tiempo, y eso es lo que el artículo desmiente.
- Texto propuesto: «El glucagón no sube: en la tipo 1 esa defensa se pierde pronto, a menudo en los primeros años. Queda la adrenalina, que aquí sube y da los síntomas; también puede fallar.»
- `fuentes` del reto 9: añadir la frase del resumen de 22699295 y la de 23992543 (las dos de adolescentes); para el adulto, la de Bolli citada en 23992543 («began to decrease after about two years»). 12766131 se queda para el resto de la frase. 22699295, 23992543 y 22166985 tendrían que entrar en `src/fisiologia/bibliografia.ts`.

### Recomendación

Cambiar «de años» por «pronto, a menudo en los primeros años» y añadir 22699295 y 23992543. Es un cambio de texto, sin tocar el modelo; conviene que lo lea Fable 5.2 con los demás textos de la fase que lo aplique.

---

## 2 · S7: el suplemento de insulina rápida en los días de enfermedad (caso 44c)

Hoy el caso 44c se apoya en 34838266 («inadequate insulin administration during illness», resumen, sin PMC) y 11149158; la guía de la ISPAD (25182314, y la de 2022, 36093857) no tiene resumen ni está en PMC.

### Candidatos

| PMID | Cita | PMC | Frase | Cotejada |
| --- | --- | --- | --- | --- |
| 16492211 | Laffel LM, Wentzell K, Loughlin C, et al. Sick day management using blood 3-hydroxybutyrate (3-OHB) compared with urine ketone monitoring reduces hospital visits in young people with T1DM: a randomized clinical trial. *Diabet Med*. 2006;23(3):278-84. | No | «Diabetic ketoacidosis (DKA), a life-threatening acute complication of Type 1 diabetes, may be preventable with frequent monitoring of glycaemia and ketosis along with timely supplemental insulin.» | Sí, resumen |
| 38907161 | Umpierrez GE, Davis GM, ElSayed NA, et al. Hyperglycaemic crises in adults with diabetes: a consensus report. *Diabetologia*. 2024;67(8):1455-1479. | PMC11343900 | «Omission or insufficient use of insulin therapy is a major cause of DKA admissions and readmissions.» | Sí, PMC |
| 38907161 | (la misma) | PMC11343900 | «Thus, education on insulin administration and 'sick day advice' must be provided or reinforced.» | Sí, PMC |
| 41438310 | Yuang K, Espinoza AL, McCoy RG. Glycemic Management in Adults With Diabetes During Illness. *Clin Diabetes*. 2025;43(5):735-745. | PMC12719323 (XML no descargable) | «People with diabetes may be at risk for severe hypoglycemia and hyperglycemic crisis during illness unless mitigated by close monitoring and medication adjustment.» | Sí, resumen |

### Qué cambiaría

- Nada en el texto: «un suplemento de insulina rápida para los días de enfermedad» es lo que dice 16492211 («timely supplemental insulin»). Se añaden las frases a `Caso.fuentes` del caso 44 y a la bibliografía.
- 16492211 es un ensayo en jóvenes con tipo 1; 38907161 (consenso de adultos) da la parte de adultos («sick day advice», la insulina insuficiente como causa), pero no dice «suplemento». 41438310 es de adultos y habla de ajustar la medicación en la enfermedad; su texto completo, que daría el detalle, no se puede descargar por E-utilities.

### Recomendación

Sustituir el supuesto por 16492211 + 38907161 (y 41438310 como apoyo). S7 deja de ser supuesto.

---

## 3 · S-a: no hacer ejercicio con cetonas en sangre ≥ 1,5 mmol/L, en adultos

Hoy la frase es de la guía pediátrica de la ISPAD (36537529: «Ketonemia ≥1.5 mmol/L is an absolute contraindication to initiation and continuation of physical exercise.»).

### Los dos artículos pedidos

- **28126459** (Riddell MC, Gallen IW, Smart CE, et al. Exercise management in type 1 diabetes: a consensus statement. *Lancet Diabetes Endocrinol*. 2017;5(5):377-390): **sin PMC**, y el resumen no habla de cetonas. Es el que lo respaldaría para adultos si Edu consigue el texto completo (la recomendación de cetonas está en el cuerpo y en su figura de objetivos de glucosa).
- **33047169** (Moser O, Riddell MC, Eckstein ML, et al., *Diabetologia*. 2020;63(12):2501-2520): **sin PMC**. Se publicó a la vez en *Pediatr Diabetes* (**33047481**, 2020;21(8):1375-1393, **PMC7702152**), cuyo texto sí se descarga. Allí hay dos frases que cotejan, pero **las dos están en el apartado de niños y adolescentes**; el apartado de adultos no habla de cetonas:
  - «At an upper limit of >15.0 mmoL/L (>270 mg/dL) and blood ketone levels >1.5 mmoL/L, exercise is contraindicated» (sí, PMC);
  - «If blood ketones are >1.5 mmoL/L, exercise should be stopped, the source of hyperglycaemia should be assessed» (sí, PMC).

### Otros candidatos

| PMID | Cita | PMC | Frase | Cotejada |
| --- | --- | --- | --- | --- |
| 43081385 | Strollo F, Bongiovanni M, Visalli N, et al. Aerobic Exercise-Based Metabolic Rehabilitation in Type 1 Diabetes: Physiology, Prevention, and Personalized Management in the Era of Automated Insulin Delivery. *J Funct Morphol Kinesiol*. 2026;11(4). | PMC13797639 | «blood ketones ≥1.5 mmol/L are a clear reason to avoid exercise until metabolic correction» | Sí, PMC |
| 36482870 | McCarthy OM, Kristensen KB, Christensen MB, et al. Metabolic and physiological responses to graded exercise testing in individuals with type 1 diabetes using insulin pump therapy. *Diabetes Obes Metab*. 2023;25(3):878-888. | PMC10107979 | «If ketone levels were above 1.5 mmol/L, the visit was cancelled and rescheduled.» | Sí, PMC |
| 41364197 | McCarthy OM, Brødsgaard RB, Tawfik S, et al. Impact of cardiovascular autonomic neuropathy on cardiopulmonary, sympathoadrenal and metabolic responses to physical exercise in adults with type 1 diabetes. *Diabetologia*. 2026;69(3):618-630. | PMC12881125 | «If ketone levels were ≥1.5 mmol/l, the visit was cancelled and rescheduled.» | Sí, PMC |

### Qué cambiaría

- 43081385 es una revisión narrativa de la tipo 1 que no se limita a niños: con ella el corte deja de apoyarse solo en una guía pediátrica. Los dos ensayos en adultos (36482870, 41364197) enseñan que es el corte que se usa en la práctica para no hacer ejercicio, pero son criterios de un protocolo, no una recomendación.
- En el texto («Con cetonas en sangre de 1,5 mmol/L o más no se hace ejercicio, esté como esté la glucosa») no cambia nada; se añade 43081385 a las fuentes de la ficha de la sesión y del punto de las cetonas en `valores.ts`.
- La equivalencia 0,15 del modelo ≈ 1,5 mmol/L sigue siendo un ancla del simulador (apartado 7).

### Recomendación

Añadir 43081385 (y, si Edu quiere, los dos ensayos como apoyo). S-a queda **en parte** como supuesto: no hay una guía de adultos cotejable. El artículo que lo cerraría es **28126459** (Riddell 2017), sin PMC; si Edu consigue el texto, se coteja a mano como `comprobado: 'texto'`. La ADA (Colberg 2016, 27926890) está en PMC (PMC6908414), pero el editor no deja descargar el XML; no se ha podido comprobar si dice el corte.

---

## 4 · S-c: el efecto de la cetosis sobre la glucosa en el ejercicio está sobre todo en el hígado

En el modelo, la 471 (cetonas de reposo ⊗ 470 y 473) pone el efecto en el músculo; el texto dice que en las personas es sobre todo el hígado. Ese «en las personas» no tenía frase.

### Candidatos

| PMID | Cita | PMC | Frase | Cotejada |
| --- | --- | --- | --- | --- |
| 36537529 | Adolfsson P, Taplin CE, Zaharieva DP, et al. ISPAD Clinical Practice Consensus Guidelines 2022: Exercise in children and adolescents with diabetes. *Pediatr Diabetes*. 2022;23(8):1341-1372. (Ya en la bibliografía.) | PMC10107219 | «However, low circulating insulin concentrations in T1D increases the rate of appearance of glucose from the liver […] and ketone production» | Sí, PMC (el «[…]» salta el número de la cita) |
| 1133176 | Wahren J, Hagenfeldt L, Felig P. Splanchnic and leg exchange of glucose, amino acids, and free fatty acids during exercise in diabetes mellitus. *J Clin Invest*. 1975;55(6):1303-14. (Ya en la 471.) | PMC301886 (XML no descargable) | «glucose uptake by exercising muscle in hyperglycemic diabetics is no different from that of controls» | Sí, resumen |
| 3883072 | Zinman B. Diabetes and exercise. *Med Clin North Am*. 1985. (Ya en la 471.) | No | «Exercise during insulin excess results in inhibition of hepatic glucose production and accelerated muscle glucose utilization and results in hypoglycemia.» | Sí, resumen |

### Qué cambiaría

- Con 36537529 (el hígado suelta más glucosa con poca insulina) y 1133176 (el músculo que trabaja capta como el del sano) la frase del límite («en las personas es sobre todo el hígado») tiene fuente. 3883072 da la cara contraria (con insulina de sobra el hígado se frena).
- El modelo no cambia: poner el efecto en el músculo sigue siendo una decisión de modelo (la alternativa de un brazo del hígado se probó en la G7 y no cabía, P4 de `revision-g7-fable.md`). Lo que deja de ser supuesto es la frase del límite, no el sitio.

### Recomendación

Añadir la frase de 36537529 y la de 1133176 a las fuentes del texto del límite de la 471 (ficha de la sesión o de la captación). S-c pasa a «límite dicho con fuente».

---

## 5 · Consejos de «En la consulta» (S5, S-d y W9)

### 5a · De lado si no está consciente (ficha del glucagón de rescate)

Texto: «llama al 112 […], nada por boca, de lado, y glucagón […]. Puede dar náuseas y vómitos: por eso, de lado.»

| PMID | Cita | PMC | Frase | Cotejada |
| --- | --- | --- | --- | --- |
| 37628318 | Eisenhofer S, Neininger MP, Bertsche A, et al. Assessing Parental Competence and Self-Ratings in Management of Pediatric Type 1 Diabetes and Emergency Glucagon Administration—An Exploratory Observational Study. *Children (Basel)*. 2023;10(8). | PMC10453678 | «Although generally underutilized, the recovery position is always indicated regardless of the cause of unconsciousness and is specifically recommended by the package leaflet of GlucaGen® HypoKit.» | Sí, PMC |
| 37628318 | (la misma) | PMC10453678 | «After glucagon administration, the recovery position is even more important as vomiting is a possible adverse drug reaction and can lead to suffocation.» | Sí, PMC |

El mismo artículo dice que la posición lateral «is not part of national or international guidelines on hypoglycemia management» (cotejada): es un estudio pediátrico que lo justifica por el prospecto y por los primeros auxilios. Respalda el texto tal como está, incluido el «por eso, de lado».

**Recomendación:** añadir las dos frases a `fuentesDeTextos` (ficha del glucagón y, donde salga, la del aviso de «no empezar»). Pasa a tener fuente.

### 5b · Que no se quede solo y que coma algo tras una hipoglucemia (sulfonilurea, S-d)

| PMID | Cita | PMC | Frase | Cotejada |
| --- | --- | --- | --- | --- |
| 42776707 | Alagiakrishnan K, Mereu L, Rahim G, et al. A Patient- and Function-Centric Model/Approach for Hypoglycemia Management in Older Adults. *Geriatrics (Basel)*. 2026;11(5). | PMC13600094 | «After hypoglycemia is corrected, the individual should consume their usual meal or snack to prevent recurrence.» | Sí, PMC |

- **Que coma algo:** pasa a tener fuente (en adultos mayores, el grupo en el que la ficha de la sulfonilurea pone el riesgo).
- **Que no se quede solo:** no he encontrado frase cotejable. Las guías de la escuela (25722642, Lawrence 2015, *Paediatr Child Health*, PMC4333753) lo dirían para niños, pero el editor no deja descargar el texto. Lo más cercano ya está en la ficha: la hipoglucemia de la sulfonilurea vuelve (2645125), que es la razón del consejo. **Sigue como consejo propio**; no hay un artículo concreto de adultos que lo diga.

### 5c · Sin medir las cetonas y encontrándose mal: no hay sesión y que lo vea un médico hoy (W9)

| PMID | Cita | PMC | Frase | Cotejada |
| --- | --- | --- | --- | --- |
| 38907161 | Umpierrez GE, et al. Hyperglycaemic crises in adults with diabetes: a consensus report. *Diabetologia*. 2024. | PMC11343900 | «Nausea, vomiting and abdominal pain are common in DKA (>50%) but are uncommon in HHS.» | Sí, PMC |
| 38907161 | (la misma) | PMC11343900 | «Both conditions may present with polyuria, polydipsia, weight loss, vomiting, dehydration and change in cognitive state.» | Sí, PMC |
| 38907161 | (la misma) | PMC11343900 | «a compensatory respiratory alkalosis caused by hyperventilation due to rapid and/or deep breathing (Kussmaul breathing)» | Sí, PMC |
| 43084303 | Shah VN, Bannuru RR, Durnwald C, et al. Identification, Monitoring, and Management of Elevated Ketones in Ambulatory Settings: A Consensus Statement. *JAMA Netw Open*. 2026;9(11):e2644508. | No | «Situations that should prompt ketone monitoring, including prolonged hyperglycemia, dehydration, or nausea or vomiting, are reviewed» | Sí, resumen |

- Los **síntomas** del texto (náuseas, mucha sed, respira deprisa) pasan a tener fuente en adultos (38907161), y 43084303 respalda que esos síntomas piden medir las cetonas.
- **«No hay sesión y que lo vea un médico hoy»**: no hay frase literal. Es la consecuencia prudente de no poder descartar la cetoacidosis; el artículo que lo diría con detalle es **43084303** (Shah 2026, consenso de cetonas ambulatorias), sin PMC; si Edu consigue el texto, se coteja a mano.

**Recomendación:** añadir las frases de 38907161 a las fuentes del párrafo; la conducta sigue como consejo propio, ya con los síntomas respaldados.

---

## 6 · S2: el iSGLT2 pierde efecto con la glucosa baja o normal

La 464 (glucemia ⊗ 457 y 458) ya tiene frase: 27878313 («they naturally stop working when the filtered glucose load falls below ∼80 g/day»). El supuesto es la **fuerza** del freno (464 en 5: deja de actuar hacia −0,2 de la escala).

### Candidatos nuevos

| PMID | Cita | PMC | Frase | Cotejada |
| --- | --- | --- | --- | --- |
| 27878313 | Vallon V, Thomson SC. Targeting renal glucose reabsorption to treat hyperglycaemia: the pleiotropic effects of SGLT2 inhibition. *Diabetologia*. 2017;60(2):215-225. (Ya en la 464.) | PMC5884445 | «Since the glucosuric effect of SGLT2 inhibitors is tied to the filtered load of glucose, they become ineffective at further lowering blood glucose once the filtered load reaches ≤ 80 g/day (a load which can be handled by SGLT1).» | Sí, PMC |
| 27878313 | (la misma) | PMC5884445 | «Potent SGLT2 inhibitors induce a similar sustained urinary glucose loss of 40-80 g/day under conditions of normal blood glucose» | Sí, PMC |
| 25598831 | Vivian EM. Sodium-glucose co-transporter 2 (SGLT2) inhibitors: a growing class of antidiabetic agents. *Drugs Context*. 2014;3:212264. | PMC4295914 | «SGLT2 inhibitor-induced glucose excretion is proportional to the amount of glucose filtered by the kidneys, which is a function of the glomerular filtration rate (GFR) and plasma glucose concentration.» | Sí, PMC |
| 22923998 | Whaley JM, Tirmenstein M, Reilly TP, et al. Targeting the kidney and glucose excretion with dapagliflozin. *Diabetes Metab Syndr Obes*. 2012;5:135-48. | PMC3422910 | «Dapagliflozin-induced urinary glucose excretion is proportional to the amount of glucose that is filtered through the glomeruli» | Sí, PMC |

### Qué cambiaría

- Las frases respaldan la **forma** del freno: lo que saca el iSGLT2 es proporcional a lo filtrado, que baja con la glucosa, y deja de bajar la glucosa con lo filtrado por debajo de unos 80 g al día.
- **Dónde deja de actuar.** Con un filtrado normal (≈ 180 L al día), 80 g al día corresponden a ≈ 44 mg/dL de glucemia; el modelo lo apaga hacia −0,2 (≈ 65 mg/dL con las anclas de `valores.ts`). El simulador apaga el fármaco **antes** que la fuente, del lado prudente (el iSGLT2 solo no da hipoglucemia). La segunda frase recuerda que con la glucosa normal todavía saca 40–80 g al día. Ninguna de las dos cosas se puede fijar con una frase: **la intensidad sigue siendo de calibración**.

### Recomendación

Añadir la frase de PMC de 27878313 y la de 25598831 a la 464 (respaldan la forma). La intensidad 5 sigue como supuesto de calibración, ahora con el cálculo de los 44 mg/dL anotado como motivo del lado prudente.

---

## 7 · Equivalencias de escala

Comprobado con la misma normalización: todas las anclas pedidas tienen ya frase cotejada en `src/temas/glucemia/valores.ts`.

| Ancla | PMID | Frase (resumida) | Cotejada |
| --- | --- | --- | --- |
| 100 mg/dL (+0,06) | 28613650 | «Prediabetes is defined as fasting plasma glucose 100 to 125 mg/dL, 2-hour plasma glucose 140 to 199 mg/dL…» | Sí, resumen |
| 126 mg/dL, 7,0 mmol/L (+0,15) | 28613650 | «Diabetes mellitus is diagnosed by a fasting plasma glucose of 126 mg/dL (7.0 mmol/L) or higher» | Sí, resumen |
| 140 mg/dL (+0,3) | 28613650 | La misma frase de la prediabetes («2-hour plasma glucose 140 to 199 mg/dL») | Sí, resumen |
| 180 mg/dL (+0,4) | 31770476 | «The renal threshold for glucose (RTg) corresponds to a blood glucose level of ~180 mg/dL» | Sí, resumen |
| 250 mg/dL (+0,5) | 15887449 | «…plasma glucose concentration to be above 250 mg per dL…» | Sí, resumen |
| Cetonas 0,6 mmol/L (+0,12) | 28685968 | «242 (19.6%) had DK (blood ketone levels ≥0.6 mmol/L)» | Sí, resumen |
| Cetonas 1,5 mmol/L (+0,15) | 36537529 | «Ketonemia ≥1.5 mmol/L is an absolute contraindication…» (y 43081385, apartado 3) | Sí, PMC |

Lo que no tiene ni puede tener frase es **qué valor del modelo** corresponde a cada cifra (S4, S-b, S-g, U1–U4): eso es la escala del simulador, ya aprobada por Edu. La conversión entre mg/dL y mmol/L es aritmética (÷ 18) y la de 126 ↔ 7,0 viene en la propia frase.

---

## Para la fase que lo aplique

- Entradas nuevas de la bibliografía: 22699295, 23992543, 22166985, 16492211, 38907161, 41438310, 43081385, 36482870 y 41364197 (si se usan), 37628318, 42776707, 43084303, 25598831 y 22923998.
- Cambios de texto: solo el reto 9 («de años» → «pronto, a menudo en los primeros años»), para revisar con Fable 5.2.
- Ningún cambio de modelo ni de instantáneas.
- Siguen sin frase: que no se quede solo (5b), «que lo vea un médico hoy» (5c), S-a en una guía de adultos (28126459, sin PMC) y la intensidad de S2.
