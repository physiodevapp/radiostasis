# Revisión pendiente para Fable 5.2: textos de la G9b (glucemia)

> **Resuelto.** Revisado por Fable 5.2 en `docs/glucemia/revision-g9b-fable.md` (V1–V13), aprobado por Edu el 4 dic 2026 y aplicado en la G9c (`cambios-contenido.md`, apartado «G9c»).

> **4 dic 2026.** La G9b aplicó las recomendaciones de `docs/glucemia/fuentes-supuestos.md` (aprobadas por Edu). Casi todo es bibliografía; **solo cambia un texto de la interfaz: el reto 9**. Este documento es para que Fable 5.2 lo revise en una sesión aparte. Ningún peso, relación, aviso ni instantánea cambia.

## Qué se pide

1. Revisar la frase nueva del reto 9: que sea fiel a las fuentes, clara para un alumno de fisioterapia, en español de España y con frases cortas.
2. Confirmar que las frases nuevas respaldan los textos a los que se enganchan (apartado 2). Esos textos **no cambian**.
3. Decir si alguno de los cuatro supuestos que siguen sin frase (apartado 3) debería decirse de otra manera.

## 1 · Reto 9 (`src/temas/glucemia/retos.ts`, `delata`, cuarta línea)

Enunciado (sin cambios): «Mujer de 30 años con diabetes desde los 12. Se pone una insulina lenta cada día y una rápida antes de comer (pestaña «Tratamientos»). Hoy, una hora después de la rápida, está sudorosa, temblorosa y confusa.»

| | Texto |
| --- | --- |
| **Antes** | El glucagón no sube: en la tipo 1 de años esa defensa se pierde. Queda la adrenalina, que aquí sube y da los síntomas; también puede fallar. |
| **Después** | El glucagón no sube: en la tipo 1 esa defensa se pierde pronto, a menudo en los primeros años. Queda la adrenalina, que aquí sube y da los síntomas; también puede fallar. |

**Motivo.** «De años» sugiere que hace falta mucho tiempo; las fuentes dicen que la respuesta del glucagón se pierde pronto (meses en adolescentes, unos dos años en adultos). La paciente lleva 18 años: el reto ya acertaba con ella.

**Fuentes del reto 9** (`fuentes`, cotejadas):

| PMID | Frase | Dónde |
| --- | --- | --- |
| 12766131 (ya estaba) | «In insulin-deficient diabetes (exogenous) insulin levels do not decrease as glucose levels fall, and the combination of deficient glucagon and epinephrine responses causes defective glucose counterregulation.» | Resumen |
| 22699295 (nueva) | «The glucagon response to hypoglycemia in adolescents with type 1 diabetes is influenced by the duration of diabetes and can be lost early in the course of the disease.» | Resumen |
| 23992543 (nueva) | «Even within the first year of T1DM, glucagon responses to hypoglycemia are blunted but epinephrine responses are not» | Resumen |
| 23992543 (nueva) | «In the study of Bolli et al the glucagon response to hypoglycemia in adults with T1DM began to decrease after about two years of diabetes.» | PMC |

**Preguntas para Fable.**
- ¿«A menudo en los primeros años» está bien apoyado? Las dos primeras fuentes son de adolescentes (pérdida en meses); la de adultos («began to decrease after about two years») es una cita de Bolli dentro de 23992543. Alternativa más prudente: «esa defensa se pierde pronto, en los primeros años de la enfermedad».
- 23992543 dice además que la adrenalina **no** se embota el primer año. El reto ya dice «también puede fallar» (más adelante): ¿basta?

## 2 · Frases nuevas enganchadas a textos que no cambian

| Texto (dónde) | Texto actual | PMID | Frase nueva |
| --- | --- | --- | --- |
| Caso 44c, `fuentes` (S7) | «Con un suplemento de insulina rápida… En los días de enfermedad la insulina no se baja ni se deja.» | 16492211 | «Diabetic ketoacidosis (DKA), a life-threatening acute complication of Type 1 diabetes, may be preventable with frequent monitoring of glycaemia and ketosis along with timely supplemental insulin.» |
| | | 38907161 | «Omission or insufficient use of insulin therapy is a major cause of DKA admissions and readmissions.» |
| | | 38907161 | «Thus, education on insulin administration and 'sick day advice' must be provided or reinforced.» (PMC) |
| | | 41438310 | «People with diabetes may be at risk for severe hypoglycemia and hyperglycemic crisis during illness unless mitigated by close monitoring and medication adjustment.» |
| Ficha del glucagón de rescate, «En la consulta»; avisos de hipoglucemia importante y de glucosa muy baja de la sesión | «… nada por boca, de lado, y glucagón … Puede dar náuseas y vómitos: por eso, de lado.» | 37628318 | «Although generally underutilized, the recovery position is always indicated regardless of the cause of unconsciousness and is specifically recommended by the package leaflet of GlucaGen® HypoKit.» (PMC) |
| | | 37628318 | «After glucagon administration, the recovery position is even more important as vomiting is a possible adverse drug reaction and can lead to suffocation.» (PMC; solo en la ficha) |
| Ficha de la sulfonilurea, «En la consulta»; aviso de hipoglucemia | «tras la glucosa, que coma algo y que no se quede solo» / «después, algo de comer» | 42776707 | «After hypoglycemia is corrected, the individual should consume their usual meal or snack to prevent recurrence.» (PMC; adultos mayores) |
| Ficha de la sesión, «En la consulta»; aviso de la sesión; valores (cetonas 1,5 mmol/L) | «Con cetonas en sangre de 1,5 mmol/L o más no se hace ejercicio, esté como esté la glucosa.» | 43081385 | «blood ketones ≥1.5 mmol/L are a clear reason to avoid exercise until metabolic correction» (PMC; tipo 1, sin limitarse a niños) |
| Ficha de la sesión, «En la consulta» (W9); aviso de la sesión (la primera) | «Si no puede medirlas y se encuentra mal (náuseas, mucha sed, respira deprisa), no hay sesión y que lo vea un médico hoy.» | 38907161 | «Nausea, vomiting and abdominal pain are common in DKA (>50%) but are uncommon in HHS.» (PMC) |
| | | 38907161 | «Both conditions may present with polyuria, polydipsia, weight loss, vomiting, dehydration and change in cognitive state.» (PMC) |
| | | 38907161 | «a compensatory respiratory alkalosis caused by hyperventilation due to rapid and/or deep breathing (Kussmaul breathing)» (PMC) |
| | | 43084303 | «Situations that should prompt ketone monitoring, including prolonged hyperglycemia, dehydration, or nausea or vomiting, are reviewed» |
| Explicación de la 471 (S-c) | «… En el simulador se ve como un músculo que no capta más; en las personas es sobre todo el hígado. …» | 1133176 | «glucose uptake by exercising muscle in hyperglycemic diabetics is no different from that of controls» |
| | | 36537529 | «However, low circulating insulin concentrations in T1D increases the rate of appearance of glucose from the liver […] and ketone production» (PMC) |
| Explicación de la 464 (S2) | El freno del iSGLT2 con la glucosa baja | 27878313 | «Since the glucosuric effect of SGLT2 inhibitors is tied to the filtered load of glucose, they become ineffective at further lowering blood glucose once the filtered load reaches ≤ 80 g/day (a load which can be handled by SGLT1).» (PMC) |
| | | 25598831 | «SGLT2 inhibitor-induced glucose excretion is proportional to the amount of glucose filtered by the kidneys, which is a function of the glomerular filtration rate (GFR) and plasma glucose concentration.» (PMC) |

**Pregunta para Fable.** 42776707 dice «their usual meal or snack»; la ficha dice «que coma algo». ¿Conviene precisarlo («que coma lo que le toque, o algo con hidratos»)? Si cambia, cambia un texto de la interfaz y vuelve a Edu.

## 3 · Supuestos que siguen sin frase (aprobados por Edu)

- «Que no se quede solo» tras una hipoglucemia (ficha de la sulfonilurea y avisos).
- «No hay sesión y que lo vea un médico hoy» (W9).
- La parte de adultos de S-a (no hay guía de adultos cotejable; 28126459 no está en PMC).
- La intensidad de S2 (la 464 en 5; apaga el iSGLT2 hacia ≈ 65 mg/dL, antes que los ≈ 44 mg/dL que salen de la fuente).

Están anotados en `docs/glucemia/cambios-contenido.md`, apartado «G9b».
