# Revisión de Fable 5.2 de la G9b (glucemia): fuentes de los supuestos y reto 9

> **4 dic 2026.** Revisión de `docs/glucemia/revision-g9b-pendiente.md`, con `docs/glucemia/fuentes-supuestos.md` y el apartado «G9b» de `docs/glucemia/cambios-contenido.md`. **Aprobada por Edu el 4 dic 2026 con la opción principal en todas las decisiones y aplicada en la G9c** (`cambios-contenido.md`, apartado «G9c»). La revisión no tocó `src/`, los tests ni las instantáneas: solo proponía.
>
> Ninguna decisión cambia el modelo (pesos, relaciones, reglas de aviso) ni las instantáneas. Tres decisiones cambian **textos de la interfaz** (V1, V6 y V8) y por eso necesitan el visto bueno de Edu; las demás son bibliografía o anotaciones.

## Cómo se revisó

- Leí cada texto en `src/` (reto 9, caso 44, avisos de `index.ts`, fichas de la sulfonilurea, el glucagón, la glucosa oral y la sesión, relaciones 464 y 471) junto a sus frases.
- Para ver qué dice cada frase **en su contexto**, descargué de PubMed (E-utilities) los resúmenes de 22699295, 23992543, 1133176, 16492211, 41438310, 42776707, 43081385 y 43084303 y el texto completo de PMC de 23992543, 37628318, 38907161, 42776707 y 43081385.
- Las frases nuevas que propongo las cotejé con `esta`, `normalizarXml` y `cuerpoPmc` de `scripts/cotejo.ts` (las de `npm run cotejar`). Van marcadas «cotejada en esta revisión». La fase que las aplique debe pasar `npm run cotejar -- glucemia` de todos modos.

## Resumen

| Decisión | Asunto | Veredicto | ¿Cambia un texto de la interfaz? |
| --- | --- | --- | --- |
| V1 | Reto 9: «se pierde pronto, a menudo en los primeros años» | Respaldado a medias: «pronto», sí; «a menudo» y «se pierde» en adultos, no | **Sí** (una línea del reto 9) |
| V2 | Reto 9: «también puede fallar» (la adrenalina) | Basta | No |
| V3 | Caso 44c: suplemento de rápida; «no se baja ni se deja» | Respaldado; dos matices anotados | No (alternativa: sí) |
| V4 | «De lado» (glucagón y avisos) | Respaldado; la frase habla del inconsciente | No |
| V5 | Cetonas ≥ 1,5 mmol/L (43081385) | **La frase dice menos que el texto**: está recortada | No (cambia la frase y dos anotaciones) |
| V6 | «Que coma algo» tras una hipoglucemia | Respaldado; conviene precisarlo en dos fichas | **Sí** (dos fichas) |
| V7 | Síntomas del párrafo W9 y del aviso | Respaldados; falta una frase en el aviso | No |
| V8 | «Que lo vea un médico hoy» (supuesto) | **El único arriesgado**: más flojo que el aviso | **Sí** (una frase de la ficha de la sesión) |
| V9 | Explicación de la 471 (S-c) | Respaldado a medias: 1133176 solo da la mitad | No (alternativa: sí) |
| V10 | Explicación de la 464 (S2) | Respaldado | No |
| V11 | «Que no se quede solo» (supuesto) | No es arriesgado | No |
| V12 | Parte de adultos de S-a (supuesto) | No es arriesgado; ver V5 | No |
| V13 | Intensidad de S2 (supuesto) | No es arriesgado | No |

Lo más importante, en tres líneas:

1. **V5.** La frase de 43081385 es la segunda mitad de una oración que empieza por «con hiperglucemia marcada o sospecha de falta de insulina». Tal como está recortada parece decir más de lo que dice. No respalda «esté como esté la glucosa».
2. **V8.** Con náuseas y respiración rápida sin poder medir las cetonas, «que lo vea un médico hoy» se queda corto frente al aviso del propio simulador, que dice «es una urgencia».
3. **V1.** «A menudo en los primeros años» no sale de ninguna frase, y en adultos la fuente dice «empezó a bajar», no «se pierde».

---

## 1 · Reto 9

### V1 · «Se pierde pronto, a menudo en los primeros años»

**Texto actual** (`src/temas/glucemia/retos.ts`, reto 9, `delata`, cuarta línea):

> El glucagón no sube: en la tipo 1 esa defensa se pierde pronto, a menudo en los primeros años. Queda la adrenalina, que aquí sube y da los síntomas; también puede fallar.

**Qué dicen las frases.**

| Fuente | Qué dice | Población |
| --- | --- | --- |
| 22699295, resumen | «can be lost early in the course of the disease»; en el mismo resumen, «was lost at a median duration of diabetes of 8 months and as early as 1 month after diagnosis» | Adolescentes (11–19 años) |
| 23992543, resumen | «Even within the first year of T1DM, glucagon responses to hypoglycemia are **blunted**» | Jóvenes de 9–18 años, menos de 1 año de diabetes |
| 23992543, PMC | «the glucagon response to hypoglycemia in adults with T1DM **began to decrease** after about two years of diabetes» | Adultos (cita a Bolli) |

- **«Pronto»: respaldado.** Lo dicen las dos fuentes, y 23992543 lo dice además sin edad: «Loss of the glucagon response to hypoglycemia in patients with T1DM, first reported by Gerich and colleagues in adults in 1973 […] was shown to develop relatively early in the course of T1DM» (PMC, cotejada en esta revisión).
- **«A menudo»: sin frase.** Es una afirmación de frecuencia. Las fuentes dicen «can be lost» (puede) y dan una mediana en 28 adolescentes. Ninguna dice cuántos pacientes la pierden en los primeros años.
- **«Se pierde» en los primeros años: solo en adolescentes.** En jóvenes con menos de un año está «blunted» (atenuada, no perdida). En adultos «began to decrease» hacia los dos años: empieza a bajar. El motivo de `revision-g9b-pendiente.md` («unos dos años en adultos») lo lee como pérdida; la frase no lo dice.
- La paciente del reto lleva 18 años con diabetes. Para ella «no sube» es correcto, con cualquiera de las redacciones.

**Texto propuesto:**

> El glucagón no sube: en la tipo 1 esa defensa empieza a fallar pronto, ya en los primeros años, y se acaba perdiendo. Queda la adrenalina, que aquí sube y da los síntomas; también puede fallar.

Cada trozo tiene su frase: «empieza a fallar pronto, ya en los primeros años» (atenuada el primer año, 23992543; empieza a bajar a los dos años en adultos, 23992543; «relatively early in the course», 23992543); «se acaba perdiendo» (22699295, «can be lost»; y 23992543, PMC, ya cotejada en la G9a: «In diabetic patients with absolute endogenous insulin deficiency (T1DM or advanced T2DM), decrements in insulin and increments in glucagon in response to falling glucose or hypoglycemia are lost»).

**Fuentes del reto** (`Reto.fuentes`): añadir dos frases de 23992543, las dos de PMC: la de «relatively early in the course of T1DM» y la de «are lost». Las cuatro actuales se quedan.

**Motivo.** Quitar «a menudo», que no tiene frase, y no decir «se pierde» de los primeros años de un adulto, que es más de lo que dice la fuente. La idea docente de la G9b se conserva: no hacen falta muchos años.

- **Opción principal:** el texto propuesto, con las dos frases nuevas.
- **Alternativa:** «…esa defensa se pierde pronto, en los primeros años de la enfermedad» (la de `revision-g9b-pendiente.md`). Quita «a menudo», pero sigue diciendo «se pierde» de los adultos. Si Edu prefiere no tocar más el reto, el texto actual es defendible con «can be lost early»; el riesgo es pequeño.

### V2 · «También puede fallar» (la adrenalina)

**Texto actual:** «Queda la adrenalina, que aquí sube y da los síntomas; también puede fallar.»

**Texto propuesto:** el mismo.

**Motivo.** 23992543 dice que el primer año la adrenalina **no** se atenúa, y que los dos fallos tienen mecanismos distintos. El reto no lo contradice: dice que en esta paciente sube (el modelo la sube) y que «puede» fallar, y eso lo respaldan 12766131 («deficient glucagon and epinephrine responses», en las `fuentes` del reto) y, en el aviso de hipoglucemia, 23506375. No dice cuándo, y no hace falta: el cuándo ya está en el aviso («Con muchos años de diabetes o hipoglucemias repetidas, los síntomas pueden faltar»).

- **Opción principal:** sin cambios.
- **Alternativa:** «…también puede fallar, sobre todo tras hipoglucemias repetidas», añadiendo a las `fuentes` del reto la frase de 12766131 que ya está cotejada en el aviso («recent antecedent hypoglycemia causes both defective glucose counterregulation and hypoglycemia unawareness»). Enseña que el fallo de la adrenalina es otro mecanismo, pero alarga una línea que ya es larga.

---

## 2 · Frases nuevas enganchadas a textos que no cambian

### V3 · Caso 44c: el suplemento de rápida y «la insulina no se baja ni se deja»

**Texto actual** (`casos-tratamiento.ts`, caso 44, `nota`): «Una infección en la tipo 1: con la insulina de siempre, la glucosa y las cetonas suben; con un suplemento de insulina rápida, se controla; si llevaba días poniéndose menos, cetoacidosis. En los días de enfermedad la insulina no se baja ni se deja.»

**Qué respalda cada frase.**

| Frase | Respalda | No dice |
| --- | --- | --- |
| 16492211 («timely supplemental insulin») | El suplemento, y que evita la cetoacidosis | Que sea **rápida**; es un ensayo en jóvenes de 3–22 años |
| 38907161 («Omission or insufficient use of insulin…») | «No se baja ni se deja», en adultos | — |
| 38907161 («'sick day advice' must be provided…») | Que hay reglas de los días de enfermedad | Cuáles son |
| 41438310 («…unless mitigated by close monitoring and medication adjustment») | Que en la enfermedad hay que vigilar y ajustar | **No dice «no bajar».** Habla de «ajustar» y nombra también la hipoglucemia grave. Es de toda la diabetes, no de la tipo 1 |

**Veredicto.** El texto queda respaldado por 16492211 y 38907161 (más 34838266, que ya estaba). Dos matices:

1. **«Rápida» no está en ninguna frase.** Es lo que se usa, pero el resumen de 16492211 solo dice «supplemental insulin». Es poca cosa: que quede anotado.
2. **41438310 no sostiene «no se baja».** Es un apoyo general. Si se lee con cuidado va un poco en otra dirección: en la enfermedad también hay hipoglucemias y a veces el ajuste es a la baja (por ejemplo, si vomita y la glucosa está baja). La nota es del caso 44, una infección que **sube** la glucosa en la tipo 1; ahí «no se baja ni se deja» es correcto.

**Texto propuesto:** el mismo.

- **Opción principal:** sin cambios en el texto. Anotar en `cambios-contenido.md` que «rápida» no está en la frase y que 41438310 es apoyo general (no la fuente de «no se baja»).
- **Alternativa:** precisar la última frase para que no se lea como una regla sin excepciones: «En los días de enfermedad la insulina no se deja, y no se baja solo porque coma menos.» Es lo que enseña la fila 44b («porque no come») y lo cubren 34838266 y 38907161. Cambia un texto de la interfaz.

### V4 · «De lado» (ficha del glucagón y avisos)

**Textos actuales:** ficha del glucagón de rescate («…nada por boca, de lado, y glucagón… Puede dar náuseas y vómitos: por eso, de lado.»); avisos de hipoglucemia importante, de la sesión y de «glucosa muy baja» («Si está confuso, no puede tragar o pierde el conocimiento…: nada por boca, de lado, glucagón si lo lleva y 112.»).

**Veredicto.** Las dos frases de 37628318 respaldan el texto, incluido el «por eso». Tres cosas para que consten:

- La frase habla del **inconsciente** («regardless of the cause of unconsciousness»). Los avisos lo aplican también al «confuso» o al que «no puede tragar». Es una extensión prudente y sin riesgo, pero es algo más de lo que dice la frase.
- El estudio es **pediátrico** (padres de niños con tipo 1) y se apoya en el prospecto y en los primeros auxilios.
- El propio artículo dice que la posición lateral «is not part of national or international guidelines on hypoglycemia management» (PMC, cotejada en esta revisión). No contradice el consejo; dice de dónde viene.

**Texto propuesto:** los mismos.

- **Opción principal:** sin cambios. Anotar en `cambios-contenido.md` que la frase cubre al inconsciente y que no es una recomendación de guía.
- **Alternativa:** en los tres avisos, «de lado si no responde». Más exacto, pero alarga avisos que deben ser cortos, y poner de lado a alguien confuso que no traga no hace daño.

### V5 · Cetonas ≥ 1,5 mmol/L: la frase de 43081385 está recortada

**Texto actual** (ficha de la sesión, «En la consulta»): «Con cetonas en sangre de 1,5 mmol/L o más no se hace ejercicio, esté como esté la glucosa.»

**Frase actual** (ficha, aviso de la sesión y `valores.ts`): «blood ketones ≥1.5 mmol/L are a clear reason to avoid exercise until metabolic correction».

**Qué dice la oración entera** (PMC13797639, cotejada en esta revisión):

> Exercise should be deferred and ketones assessed in the setting of marked hyperglycemia or suspected insulin deficiency; blood ketones ≥1.5 mmol/L are a clear reason to avoid exercise until metabolic correction, while intermediate ketone elevations require caution and individualized clinical advice.

Y dos frases después: «Glucose thresholds depend on ketone status, exercise intensity, and treatment context».

**Veredicto.** La frase respalda el corte de 1,5 mmol/L en la tipo 1 sin limitarse a niños. **No respalda «esté como esté la glucosa»**: su contexto es la hiperglucemia marcada o la sospecha de falta de insulina. Recortada después del punto y coma, parece una regla sin condiciones. Además es una revisión narrativa y solo de la tipo 1; el aviso del simulador sale en cualquier persona con diabetes (X13).

«Esté como esté la glucosa» se apoya solo en la guía pediátrica (36537529: «absolute contraindication», y en la bibliografía, «in the presence of blood ketones ≥1.5 mmol/L»). El texto es prudente y clínicamente sensato (la cetoacidosis con la glucosa poco alta es la lección del iSGLT2): no propongo cambiarlo.

**Texto propuesto:** el mismo. Cambia la **frase**:

- En los tres sitios, usar la oración desde el principio: «Exercise should be deferred and ketones assessed in the setting of marked hyperglycemia or suspected insulin deficiency; blood ketones ≥1.5 mmol/L are a clear reason to avoid exercise until metabolic correction».
- En `valores.ts`, el `para` pasa de «el mismo corte en la tipo 1, sin limitarse a niños» a «el mismo corte en la tipo 1, sin limitarse a niños, con hiperglucemia o sospecha de falta de insulina».
- En `cambios-contenido.md` (supuestos sin frase): «esté como esté la glucosa» sigue apoyado solo en la guía pediátrica; en adultos, y fuera de la tipo 1, es un supuesto prudente.

**Motivo.** La regla del proyecto es que la frase respalde lo que dice el texto. Una frase recortada que parece decir más no la cumple, aunque coteje.

- **Opción principal:** la frase completa y las dos anotaciones; el texto de la ficha no cambia.
- **Alternativa:** dejar la frase recortada y anotar solo el límite en `cambios-contenido.md`. Es menos trabajo, pero quien lea `fuentes.md` seguirá creyendo que 43081385 dice «con cualquier glucosa».

### V6 · «Que coma algo» tras una hipoglucemia (punto 3 del encargo)

**Textos actuales.**

- Ficha de la sulfonilurea, «En la consulta»: «…tras la glucosa, que coma algo y que no se quede solo…»
- Ficha de la glucosa oral, «La regla de los 15»: «…medir a los 15 minutos y repetir si sigue baja; después, algo de comer.»
- Avisos de hipoglucemia y de la sesión, nota del caso 21 y límite de la ficha de la glucosa oral: «después, algo de comer».

**Qué dicen las frases.**

- 42776707 (PMC, ya en el repo): «After hypoglycemia is corrected, the individual should consume their usual meal or snack to prevent recurrence.»
- 42776707, la frase siguiente (PMC, cotejada en esta revisión): «If the next meal is more than an hour away, a snack containing 15 g of carbohydrate along with a protein source is recommended.»
- 31161377 (ya cotejada en el aviso de la sesión): «…follow up with one serve of slow-acting carbohydrate.»

**Veredicto.** «Que coma algo» está respaldado. Pero es vago donde importa: el alumno puede entender «más azúcar» (que ya se ha dado) o algo sin hidratos. Las fuentes dicen qué: **la comida que le toque o, si falta más de una hora, un tentempié con hidratos**, y la de ejercicio precisa que de absorción lenta. Conviene decirlo en las dos fichas que explican la regla; los avisos, que son cortos, pueden seguir con «después, algo de comer».

**Texto propuesto.**

- Ficha de la glucosa oral: «…medir a los 15 minutos y repetir si sigue baja; después, que coma: su comida si le toca o, si falta más de una hora, un tentempié con hidratos de absorción lenta.»
- Ficha de la sulfonilurea: «…tras la glucosa, que coma (su comida o un tentempié con hidratos) y que no se quede solo…»
- Avisos, nota del caso 21 y límite de la ficha: sin cambios.

**Fuentes.** Añadir la segunda frase de 42776707 a `fuentesDeTextos` de las dos fichas, y la de 31161377 a la de la glucosa oral. No pongo ejemplos de alimentos ni la «fuente de proteína»: los ejemplos serían un supuesto, y la proteína alarga el texto sin cambiar la conducta.

**Límite que hay que decir.** 42776707 es de adultos mayores y 31161377 de la tipo 2 que quiere hacer ejercicio después. Para el resto es una extrapolación razonable.

- **Opción principal:** precisar las dos fichas y dejar los avisos como están.
- **Alternativa:** no cambiar ningún texto. «Algo de comer» es correcto y está respaldado; solo es menos útil.

### V7 · Síntomas del párrafo W9 y del aviso «Glucosa alta con cetonas»

**Textos actuales.**

- Ficha de la sesión (W9): «Si no puede medirlas y se encuentra mal (náuseas, mucha sed, respira deprisa)…»
- Aviso `cetonasGlucosaAlta`: «Si además tiene náuseas, vómitos, dolor de barriga o respira deprisa, puede ser una cetoacidosis: es una urgencia.»

**Veredicto.** Las tres frases de 38907161 respaldan los síntomas, y son de adultos. La de 43084303 es descriptiva (dice que esas situaciones «are reviewed»), pero su sujeto es claro: «Situations that should prompt ketone monitoring, including… nausea or vomiting». Respalda «hay que medirlas»; no dice qué hacer si no se puede. Bien dicho en la G9b.

Un hueco de bibliografía: en las `fuentes` del aviso de la sesión (`index.ts`) solo está la frase de las náuseas. El aviso dice también «respira deprisa».

**Texto propuesto:** los mismos.

- **Opción principal:** añadir a las `fuentes` del aviso de la sesión la frase de la respiración de Kussmaul de 38907161 (ya cotejada en la ficha). Sin cambios de texto.
- **Alternativa:** dejarlo; «respira deprisa» ya tiene frase en la ficha de la sesión.

### V9 · Explicación de la 471 (S-c): «en las personas es sobre todo el hígado»

**Texto actual** (`ejercicio-glucosa.ts`, 471): «Con poca insulina al empezar (cetonas altas en reposo), el ejercicio no baja la glucosa: el hígado y la grasa responden al esfuerzo sin freno y el músculo no saca de la sangre más glucosa de la que entra. En el simulador se ve como un músculo que no capta más; en las personas es sobre todo el hígado. …»

**Qué dicen las frases.**

- 1133176: «glucose uptake by exercising muscle in hyperglycemic diabetics is no different from that of controls». Respalda la mitad: **no es el músculo**.
- La misma conclusión sigue así (resumen, cotejada en esta revisión): «splanchnic glucose output rises during exercise to a similar extent in diabetics and controls». Es decir, en ese estudio el hígado **no** soltó más glucosa con el ejercicio que el del sano; lo distinto fue de qué la fabricaba (más gluconeogénesis). El mismo resumen sí dice que en los que tenían cetosis la glucosa subió: «In the diabetic subjects with ketosis in the resting state, exercise elicited a rise in arterial glucose and FFA» (cotejada en esta revisión).
- 36537529: «low circulating insulin concentrations in T1D increases the rate of appearance of glucose from the liver […] and ketone production». Respalda la otra mitad: **es el hígado**. Es una frase de mecanismo dentro de una guía pediátrica.

**Veredicto.** El texto queda respaldado entre las dos, y es la fisiología aceptada. Pero la G9b lo anota como «límite dicho con fuente» apoyado en 1133176 **y** 36537529, y 1133176 solo da la mitad del músculo; su otra conclusión matiza la del hígado. «Sobre todo el hígado» descansa en 36537529 (y en 3883072 por el lado contrario).

**Texto propuesto:** el mismo.

- **Opción principal:** sin cambios en el texto. En las frases de la 471, añadir la de 1133176 sobre la cetosis («…exercise elicited a rise in arterial glucose and FFA»), que es la que mejor respalda la relación. En `cambios-contenido.md`, anotar que 1133176 respalda «no es el músculo» y que «es el hígado» se apoya en 36537529.
- **Alternativa:** suavizar: «…en las personas el músculo que trabaja capta como el del sano: la glucosa sube por la que entra en la sangre, sobre todo del hígado.» Es más fiel a 1133176, pero más largo, y cambia un texto de la interfaz.

### V10 · Explicación de la 464 (S2)

**Texto actual:** «Con la glucosa por debajo de lo normal se filtra menos glucosa y el iSGLT2 deja de sacarla: por eso solo no da hipoglucemia».

**Veredicto.** Bien respaldado. 25598831 da la proporcionalidad con lo filtrado y con la glucemia. 27878313 da el suelo: por debajo de unos 80 g al día filtrados «become ineffective at further lowering blood glucose», porque esa carga la recoge el SGLT1. El texto dice «por debajo de lo normal» y no da cifra: no dice más que las fuentes. La fuente añade que con la glucosa **normal** el fármaco sigue sacando 40–80 g al día; el texto no lo niega.

**Texto propuesto:** el mismo.

- **Opción principal:** sin cambios.
- **Alternativa:** ninguna que merezca la pena. Nombrar el SGLT1 sería más exacto, pero no es para este alumno.

---

## 3 · Los cuatro supuestos que siguen sin frase

### V8 · «No hay sesión y que lo vea un médico hoy»: el único arriesgado

**Texto actual** (ficha de la sesión, «En la consulta», W9): «Por encima de 250–270 mg/dL, pregunta por la insulina olvidada o una infección y, si usa insulina, que mida las cetonas. Si no puede medirlas y se encuentra mal (náuseas, mucha sed, respira deprisa), no hay sesión y que lo vea un médico hoy.»

**El problema.** La situación es: usa insulina, glucosa por encima de 250, náuseas, respira deprisa y no se pueden medir las cetonas. Eso es una sospecha de cetoacidosis que no se puede descartar. El aviso del propio simulador, con casi los mismos síntomas, dice «puede ser una cetoacidosis: es una urgencia». La ficha dice «que lo vea un médico hoy», que un alumno puede leer como «que pida cita para hoy». La ficha queda **por debajo** del aviso justo en el caso en que hay menos información.

No es un error de fisiología: es una conducta que se queda corta. Y es el único de los cuatro supuestos en el que quedarse corto tiene coste.

**Texto propuesto:**

> Si no puede medirlas y se encuentra mal (náuseas, mucha sed, respira deprisa), no hay sesión y que lo vea un médico hoy; si vomita o respira deprisa, puede ser una cetoacidosis: es una urgencia.

**En qué se apoya.** Los síntomas, en 38907161 (V7). La gravedad, en 16492211, ya cotejada en el caso 44: «Diabetic ketoacidosis (DKA), a life-threatening acute complication of Type 1 diabetes…». La conducta («urgencia») **sigue siendo un supuesto**: es la misma que Edu ya aprobó en el aviso, y la ficha se limita a no contradecirlo. Para que esas frases valgan en la ficha, añadir la de 16492211 a `fuentesDeTextos` de la sesión.

- **Opción principal:** el texto propuesto, con las mismas palabras del aviso.
- **Alternativa:** más corto y más tajante: «…no hay sesión: puede ser una cetoacidosis, y eso es una urgencia.» Manda a urgencias también al que solo tiene náuseas y sed. Con insulina, más de 250 y sin poder medir, es defendible; la principal distingue mejor.

### V11 · «Que no se quede solo»

**Textos actuales:** ficha de la sulfonilurea («que coma algo y que no se quede solo»); avisos («no se le deja solo»).

**Veredicto: no es arriesgado.** Es prudente, corto y va en la dirección segura. No tiene frase literal, pero sí la razón, ya cotejada: la hipoglucemia de la sulfonilurea vuelve durante horas (2645125), una hipoglucemia grave es la que necesita la ayuda de otra persona (27766794) y la guía de ejercicio dice «exercise should be avoided if alone» tras tratarla (31161377).

**Texto propuesto:** los mismos.

- **Opción principal:** sin cambios; sigue como consejo propio.
- **Alternativa:** ninguna.

### V12 · La parte de adultos de S-a

**Texto actual:** «Con cetonas en sangre de 1,5 mmol/L o más no se hace ejercicio, esté como esté la glucosa.»

**Veredicto: no es arriesgado tal como está redactado.** Si se equivoca, se equivoca hacia no entrenar un día. El corte tiene apoyo en la tipo 1 de cualquier edad (43081385) y es absoluto en la guía pediátrica (36537529). Lo que hay que corregir no es el texto, sino cómo se cita 43081385 (V5), y decir en `cambios-contenido.md` que «esté como esté la glucosa» en adultos y en la tipo 2 es un supuesto prudente.

**Texto propuesto:** el mismo.

- **Opción principal:** sin cambios (con V5).
- **Alternativa:** ninguna. Si Edu consigue el texto de 28126459 (Riddell 2017), se coteja a mano y el supuesto se cierra.

### V13 · La intensidad de S2

**Veredicto: no es arriesgada.** Es calibración y ningún texto de la interfaz da la cifra: la explicación de la 464 dice «por debajo de lo normal», y el modelo lo apaga hacia −0,2 (≈ 65 mg/dL), que está por debajo de lo normal. Lo apaga antes que la fuente (≈ 44 mg/dL con un filtrado normal): del lado prudente. La condición para que siga sin riesgo es **no poner nunca la cifra de 65 mg/dL en un texto** como si fuera un dato del fármaco.

- **Opción principal:** sin cambios.
- **Alternativa:** ninguna.

---

## 4 · Para la fase que lo aplique

**Textos de la interfaz que cambian** (solo con el visto bueno de Edu):

| Decisión | Archivo | Texto |
| --- | --- | --- |
| V1 | `src/temas/glucemia/retos.ts`, reto 9, `delata` | «…esa defensa empieza a fallar pronto, ya en los primeros años, y se acaba perdiendo.» |
| V6 | `src/temas/glucemia/fichas.ts`, glucosa oral y sulfonilurea | «…después, que coma: su comida si le toca o, si falta más de una hora, un tentempié con hidratos de absorción lenta.» · «…que coma (su comida o un tentempié con hidratos) y que no se quede solo…» |
| V8 | `src/temas/glucemia/fichas.ts`, sesión, «En la consulta» | «…no hay sesión y que lo vea un médico hoy; si vomita o respira deprisa, puede ser una cetoacidosis: es una urgencia.» |

**Frases nuevas** (las cinco, cotejadas en esta revisión con `scripts/cotejo.ts`; ningún artículo nuevo en la bibliografía):

| Decisión | PMID | Frase | Dónde |
| --- | --- | --- | --- |
| V1 | 23992543 | «Loss of the glucagon response to hypoglycemia in patients with T1DM, first reported by Gerich and colleagues in adults in 1973 […] was shown to develop relatively early in the course of T1DM.» | PMC |
| V1 | 23992543 | «In diabetic patients with absolute endogenous insulin deficiency (T1DM or advanced T2DM), decrements in insulin and increments in glucagon in response to falling glucose or hypoglycemia are lost» | PMC |
| V5 | 43081385 | «Exercise should be deferred and ketones assessed in the setting of marked hyperglycemia or suspected insulin deficiency; blood ketones ≥1.5 mmol/L are a clear reason to avoid exercise until metabolic correction» (sustituye a la recortada) | PMC |
| V6 | 42776707 | «If the next meal is more than an hour away, a snack containing 15 g of carbohydrate along with a protein source is recommended.» | PMC |
| V9 | 1133176 | «In the diabetic subjects with ketosis in the resting state, exercise elicited a rise in arterial glucose and FFA» | Resumen |

Frases que ya están cotejadas en el repo y se enganchan a un texto más: 31161377 («follow up with one serve of slow-acting carbohydrate», V6), 38907161 (Kussmaul, en el aviso de la sesión, V7) y 16492211 («life-threatening acute complication», en la ficha de la sesión, V8).

**Anotaciones en `cambios-contenido.md`** (sin tocar código): V3 («rápida» no está en la frase; 41438310 es apoyo general), V4 (la frase cubre al inconsciente y no es de guía), V5 y V12 («esté como esté la glucosa» sigue apoyado solo en la guía pediátrica), V9 (1133176 da la mitad del músculo) y V13 (no poner 65 mg/dL en ningún texto).

**Un comentario del código que conviene corregir de paso:** en `retos.ts`, sobre las fuentes del reto 9, «en adultos, a los dos años» debería decir «en adultos empieza a bajar a los dos años».

**Lo que no cambia:** el modelo, los avisos como regla, los valores orientativos y las siete instantáneas. Después de aplicar: `npm run cotejar -- glucemia`, los tests, y regenerar `fuentes.md`, `retos.md` y `revision-fichas.md` de la glucemia.

**Sesión y modelo.** Aplicar esto son cambios pequeños de texto y de bibliografía: no hace falta Fable 5.2; puede hacerlo la sesión de trabajo habitual. Los tres textos nuevos (V1, V6 y V8) ya están redactados aquí y no necesitan otra revisión, salvo que Edu los cambie.
