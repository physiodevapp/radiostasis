# Modo reto: Glucemia y diabetes

13 pacientes con las causas ocultas. Son datos del tema (`src/temas/glucemia/retos.ts`). Este documento se genera a partir de ellos (`npm run revision-retos -- glucemia`); si se cambia un reto, hay que regenerarlo.

Fase G8b. Borrador en `docs/glucemia/propuesta-g8.md` y revisión de Fable 5.2 en `docs/glucemia/revision-g8-fable.md` (T1–T15), aprobada por Edu el 3 dic 2026 con las opciones principales: los 13 retos, con el 8 en déficit 0,55 y ayuno 0,5 (T9), el 9 con la rápida en 0,5 (T10) y el 13 con comida 0,6, bolo 0,4 y la captación del músculo como clave (T14). Textos provisionales hasta la G8c.

**Reglas** (vigiladas por `tests/retos-glucemia.test.ts`): ningún reto es una «Combinación hipotética»; las claves son flechas del modelo en la escala, la partida y el momento del reto (en «Antes» con algo encima, el paciente justo antes de empezar), con 0,015 de margen como mínimo, y ningún valor vigilado está en el tope de escala (tampoco en la partida, el reposo ni el «antes»); el mapa de cada reto; los avisos: cetoacidosis en el 1, la euglucémica en el 8, hipoglucemia importante en el 9, «no empezar» solo en el 11, hipoglucemia en la sesión en el 12 y el 13, la nota de precaución en el 12 y la de la hipoglucemia tardía en el 13; y lo que cuentan los textos (T15).

**Reglas de redacción:** si el enunciado nombra el tipo de diabetes, sus ruedas van en la solución (tipo 1: déficit de insulina; tipo 2: resistencia y déficit), y la regla sale escrita en el panel solo en esos retos, con el texto de su tipo (T2, Y1); si dice que ha comido, la comida va en la solución (el 13); si dice que toma un tratamiento, está en la pestaña «Tratamientos», y si hace ejercicio, en «Ejercicio»; «Lo que lo delataba» no cita números de caso ni valores del modelo; «muy» solo con flecha doble; con corticoides, «actividad glucocorticoide» y no «cortisol muy alto» (T5); un dato que no sale del modelo ni de las fichas lleva su frase en `fuentes`.

**Reto 6:** marcar solo la resistencia da «A medias», con «Te falta: déficit de insulina»: es la lección. **Reto 9:** marcar también la comida da «A medias», con «Sobra» (P4). **Retos 7, 8 y 12:** tres causas, dos dichas (la tipo 2, P3).

**Corrección:** acierto si la respuesta coincide con las causas; a medias si acierta alguna (aunque falte o sobre otra); fallo si no acierta ninguna. Se eligen hasta tres causas (los retos 7, 8 y 12 tienen tres).

## Reto 1 · una causa

**Solución:** Déficit de insulina (fallo de la célula β) (1)

**Escala:** Días

**Enunciado:** Chica de 19 años. Desde hace unas semanas bebe mucho, orina mucho y ha perdido peso sin hacer dieta. Esta mañana vomita, le duele la tripa y respira rápido y hondo.

**Pistas:**

1. Mira el mapa: ¿dónde está el punto? ¿De dónde salen las cetonas?
2. Mira el péptido C: ¿fabrica insulina su páncreas?

**Lo que lo delataba:**

- Péptido C muy bajo: el páncreas casi no fabrica insulina.
- Sin insulina la grasa se suelta y el hígado hace cetonas: cetonas muy altas y bicarbonato muy bajo, la sangre se acidifica. Es una cetoacidosis.
- Glucosa muy alta, con glucosa en la orina y mucha orina: de ahí la sed.
- La HbA1c tarda semanas en moverse y en «Días» el simulador no la enseña. Esta paciente lleva semanas con la glucosa alta: la suya ya habría subido.

**Claves (se marcan al corregir):** Péptido C ↓↓ (−0,90) · Cuerpos cetónicos (β-hidroxibutirato) ↑↑ (0,63) · Bicarbonato ↓↓ (−0,63) · Glucemia ↑↑ (0,63)

## Reto 2 · una causa

**Solución:** Resistencia a la insulina (0.9)

**Escala:** Estado estable

**Enunciado:** Varón de 45 años, con tripa y sin síntomas. En un análisis de la empresa la glucosa y la HbA1c salen algo altas, sin llegar a diabetes. Su padre tiene diabetes.

**Pistas:**

1. Mira la insulina y el péptido C: ¿fabrica poca o mucha?
2. Mira el músculo: ¿capta la glucosa como debería?

**Lo que lo delataba:**

- Insulina y péptido C altos: el páncreas fabrica más de lo normal.
- Aun así la glucosa sube algo y el músculo capta menos: los tejidos responden mal a la insulina (resistencia).
- Sin cetonas: hay insulina de sobra para que la grasa no se suelte (lipólisis «=») y el hígado no haga cetonas.
- La célula β compensa; cuando ya no puede, aparece la diabetes tipo 2.

**Claves (se marcan al corregir):** Insulina (en la sangre y en los tejidos) ↑ (0,24) · Péptido C ↑ (0,24) · Glucemia ↑ (0,25) · Cuerpos cetónicos (β-hidroxibutirato) = (0,00)

## Reto 3 · una causa

**Solución:** Ayuno (1)

**Escala:** Días

**Enunciado:** Mujer de 30 años, sana, sin medicación. En una revisión le salen cetonas en la orina. Se encuentra bien y la glucosa es normal.

**Pistas:**

1. Mira el glucógeno del hígado.
2. Mira el bicarbonato: ¿se acidifica la sangre?

**Lo que lo delataba:**

- Glucógeno muy bajo: el depósito del hígado se ha vaciado; lleva días sin comer o casi sin hidratos.
- La insulina baja: la grasa se suelta y el hígado hace cetonas.
- Bicarbonato normal: cetosis sin acidosis. Es la cetosis del ayuno, no una cetoacidosis.
- La glucosa sigue normal: la gluconeogénesis la sostiene.

**Claves (se marcan al corregir):** Cuerpos cetónicos (β-hidroxibutirato) ↑ (0,24) · Glucemia = (−0,02) · Bicarbonato = (0,00) · Glucógeno hepático ↓↓ (−0,90)

## Reto 4 · una causa

**Solución:** Corticoides (1)

**Escala:** Estado estable

**Enunciado:** Mujer de 48 años con asma grave. En los últimos meses ha ganado peso, sobre todo en la cara y en la tripa, y le salen moratones con facilidad. La glucosa sale algo alta.

**Pistas:**

1. Mira la adrenalina y el cortisol.
2. Mira el glucógeno del hígado: ¿se vacía o se llena?

**Lo que lo delataba:**

- Actividad glucocorticoide muy alta (el medidor «Cortisol», que cuenta también el corticoide que se toma) con la adrenalina normal: no es un estrés agudo; el corticoide viene de fuera (por boca, para el asma).
- El glucógeno sube: el corticoide llena el hígado y frena la captación del músculo.
- La insulina sube algo y compensa a medias: glucosa algo alta.
- Tomado por la mañana, el corticoide sube sobre todo la glucosa de la tarde y la de después de comer.

**Claves (se marcan al corregir):** Cortisol (actividad glucocorticoide) ↑↑ (0,76) · Glucógeno hepático ↑ (0,34) · Adrenalina (simpático) = (0,00) · Glucemia ↑ (0,23)

**Fuentes:**

- PMID [41621661](https://pubmed.ncbi.nlm.nih.gov/41621661/): «Afternoon and postprandial hyperglycemia are typical due to the pharmacodynamics of once-daily morning glucocorticoids.»

## Reto 5 · una causa

**Solución:** Estrés agudo (1)

**Escala:** Minutos

**Enunciado:** Varón de 40 años, sano. Le traen a urgencias tras un accidente de moto, con dolor y muy nervioso. La glucosa está algo alta. Nunca le han dicho que tenga diabetes.

**Pistas:**

1. Mira la adrenalina y el cortisol.
2. Mira el hígado: ¿de dónde sale tanta glucosa sin haber comido?

**Lo que lo delataba:**

- Adrenalina muy alta con el cortisol todavía normal: es cosa de minutos.
- El hígado suelta su glucógeno: la glucosa sube sin comer.
- Una glucosa alta por el estrés no es una diabetes: el análisis se repite cuando pase el cuadro. La HbA1c, que un estrés de horas no mueve, sirve para descubrir una diabetes que no se conocía.

**Claves (se marcan al corregir):** Adrenalina (simpático) ↑↑ (0,76) · Glucogenólisis ↑ (0,30) · Glucemia ↑ (0,25) · Cortisol (actividad glucocorticoide) = (0,00)

**Fuentes:**

- PMID [19465235](https://pubmed.ncbi.nlm.nih.gov/19465235/): «So-called stress hyperglycaemia is usually defined as hyperglycaemia resolving spontaneously after dissipation of acute illness.»
- PMID [40252625](https://pubmed.ncbi.nlm.nih.gov/40252625/): «Additionally, HbA1c is a feasible tool to screen for occult DM in trauma patients.»

## Reto 6 · dos causas

**Solución:** Resistencia a la insulina (1) + Déficit de insulina (fallo de la célula β) (0.3)

**Escala:** Estado estable

**Enunciado:** Varón de 58 años con sobrepeso. No nota nada especial; si acaso, algo más de cansancio. En un análisis de rutina la HbA1c sale alta, ya en rango de diabetes.

**Pistas:**

1. Mira el péptido C: ¿fabrica más insulina, como haría si solo hubiera resistencia?
2. ¿Hay cetonas?

**Lo que lo delataba:**

- Glucosa y HbA1c altas: diabetes.
- Péptido C normal: el páncreas fabrica lo de siempre, pero con resistencia haría falta mucho más (en el reto 2 sube); la insulina no basta.
- Sin cetonas: con algo de insulina la grasa no se suelta.
- Son dos defectos a la vez: los tejidos responden mal a la insulina y la célula β ya no da para compensar. Es la diabetes tipo 2.

**Claves (se marcan al corregir):** Glucemia ↑ (0,35) · HbA1c (hemoglobina glicada) ↑ (0,34) · Péptido C = (0,11) · Cuerpos cetónicos (β-hidroxibutirato) = (0,00)

## Reto 7 · dos causas

**Solución:** Resistencia a la insulina (1) + Déficit de insulina (fallo de la célula β) (0.3) + Corticoides (1)

**Escala:** Días

**Enunciado:** Mujer de 70 años con diabetes tipo 2 que lleva con dieta. Por una artritis le han empezado hace unos días un tratamiento para la inflamación. Ahora tiene mucha sed y orina mucho.

**Pistas:**

1. Mira la adrenalina y el cortisol.
2. ¿Cuánto sube la glucosa? Mira la glucosa en la orina.

**Lo que lo delataba:**

- Actividad glucocorticoide muy alta (el medidor «Cortisol») con la adrenalina normal: un corticoide, no una infección.
- La glucosa sube mucho y pasa a la orina: el corticoide suma su resistencia a la de la tipo 2, y el páncreas no da para tanto.
- La insulina y el péptido C suben algo: el páncreas aún responde, pero no basta.
- La HbA1c no se ve en «Días»: tarda semanas.

**Claves (se marcan al corregir):** Cortisol (actividad glucocorticoide) ↑↑ (0,76) · Glucemia ↑↑ (0,59) · Glucosuria ↑ (0,26) · Péptido C ↑ (0,27)

## Reto 8 · con fármaco

**Solución:** Resistencia a la insulina (1) + Déficit de insulina (fallo de la célula β) (0.55) + Ayuno (0.5) · tratamiento: iSGLT2

**Escala:** Días

**Enunciado:** Mujer de 66 años con diabetes tipo 2 desde hace veinte años. Toma un iSGLT2 (pestaña «Tratamientos»). Hace unos días empezó por su cuenta una dieta para adelgazar. Hoy tiene náuseas, está muy cansada y respira rápido. En casa, la glucosa no le pareció muy alta.

**Pistas:**

1. Mira el mapa: ¿cuánto suben la glucosa y las cetonas?
2. Mira el glucógeno del hígado y la glucosa de la orina.

**Lo que lo delataba:**

- Cetonas altas y bicarbonato bajo con la glucosa poco alta: es una cetoacidosis, aunque la glucosa no lo parezca.
- Glucógeno muy bajo: come muy poco, o casi sin hidratos.
- Péptido C muy bajo: después de veinte años le queda poca célula β, y sin comer fabrica aún menos insulina. Por eso esta paciente, con una tipo 2, puede hacer cetonas.
- El iSGLT2 saca glucosa por la orina. Sin él la glucosa estaría bastante más alta y avisaría; con él parece poca cosa, y las cetonas suben más.
- Con náuseas o cansancio y un iSGLT2, se miden las cetonas aunque la glucosa sea normal; si no come o está enferma, se deja el iSGLT2 hasta que se recupere.

**Claves (se marcan al corregir):** Cuerpos cetónicos (β-hidroxibutirato) ↑ (0,47) · Bicarbonato ↓ (−0,30) · Glucemia ↑ (0,28) · Glucosuria ↑ (0,38)

**Fuentes:**

- PMID [33244632](https://pubmed.ncbi.nlm.nih.gov/33244632/): «Patients should be advised on "sick day rules," and if a patient becomes unwell while on an SGLT2i, they should be advised to withhold the medication for the duration of the intercurrent illness.»
- PMID [42352947](https://pubmed.ncbi.nlm.nih.gov/42352947/): «These drugs can cause this disorder through several mechanisms, including reduced insulin secretion and increased glucagon levels, leading to free fatty acid production, which generally occurs in the presence of some risk factors such as reduced dietary carbohydrates, intercurrent illnesses, surgical stress and alcohol consumption.»

## Reto 9 · con fármaco

**Solución:** Déficit de insulina (fallo de la célula β) (1) · tratamiento: Insulina basal, Insulina rápida

**Escala:** Horas, partida crónica

**Enunciado:** Mujer de 30 años con diabetes desde los 12. Se pone una insulina lenta cada día y una rápida antes de comer (pestaña «Tratamientos»). Hoy, una hora después de la rápida, está sudorosa, temblorosa y confusa.

**Pistas:**

1. Mira la insulina y el péptido C: ¿de dónde sale tanta insulina?
2. ¿Ha comido? Mira el intestino.

**Lo que lo delataba:**

- Insulina muy alta con el péptido C muy bajo: la insulina es inyectada; su páncreas no fabrica (tipo 1).
- El intestino no trae glucosa (dice «entre comidas»): se puso la rápida y no llegó a comer.
- Glucosa muy baja y la adrenalina que sube: hipoglucemia importante.
- El glucagón no sube: en la tipo 1 esa defensa empieza a fallar pronto, ya en los primeros años, y se acaba perdiendo. Queda la adrenalina, que aquí sube y da los síntomas; también puede fallar.
- La grasa se frena: con insulina de sobra no hay cetonas.

**Claves (se marcan al corregir):** Glucemia ↓↓ (−0,56) · Insulina (en la sangre y en los tejidos) ↑↑ (0,76) · Péptido C ↓↓ (−0,90) · Lipólisis (ácidos grasos libres) ↓ (−0,31)

**Fuentes:**

- PMID [12766131](https://pubmed.ncbi.nlm.nih.gov/12766131/): «In insulin-deficient diabetes (exogenous) insulin levels do not decrease as glucose levels fall, and the combination of deficient glucagon and epinephrine responses causes defective glucose counterregulation.»
- PMID [22699295](https://pubmed.ncbi.nlm.nih.gov/22699295/): «The glucagon response to hypoglycemia in adolescents with type 1 diabetes is influenced by the duration of diabetes and can be lost early in the course of the disease.»
- PMID [23992543](https://pubmed.ncbi.nlm.nih.gov/23992543/): «Even within the first year of T1DM, glucagon responses to hypoglycemia are blunted but epinephrine responses are not»
- PMID [23992543](https://pubmed.ncbi.nlm.nih.gov/23992543/): «In the study of Bolli et al the glucagon response to hypoglycemia in adults with T1DM began to decrease after about two years of diabetes.»
- PMID [23992543](https://pubmed.ncbi.nlm.nih.gov/23992543/): «Loss of the glucagon response to hypoglycemia in patients with T1DM, first reported by Gerich and colleagues in adults in 1973 […] was shown to develop relatively early in the course of T1DM.»
- PMID [23992543](https://pubmed.ncbi.nlm.nih.gov/23992543/): «In diabetic patients with absolute endogenous insulin deficiency (T1DM or advanced T2DM), decrements in insulin and increments in glucagon in response to falling glucose or hypoglycemia are lost»

## Reto 10 · con fármaco

**Solución:** Déficit de insulina (fallo de la célula β) (1) · tratamiento: Insulina rápida, Glucosa intravenosa

**Escala:** Horas, partida aguda

**Enunciado:** Chico de 17 años. Lleva unos días con mucha sed y vómitos y llega a urgencias respirando rápido. Le ponen insulina rápida por la vena y, cuando la glucosa baja, suero con glucosa (pestaña «Tratamientos»). Han pasado unas horas.

**Pistas:**

1. Cambia a «Días»: así llegó. Vuelve a «Horas» y compara las cetonas y la glucosa.
2. Mira el péptido C: ¿se ha curado el páncreas?

**Lo que lo delataba:**

- Al llegar: glucosa muy alta, cetonas muy altas y bicarbonato muy bajo: una cetoacidosis.
- En horas la insulina frena la grasa: bajan las cetonas y la glucosa, y vuelve el bicarbonato. En el simulador lo hacen a la vez; en el paciente las cetonas tardan más, y por eso la insulina sigue con la glucosa ya normal y se añade glucosa por la vena para que no caiga.
- El potasio baja: la insulina lo mete en las células. Al llegar salía en la parte alta, pero en la cetoacidosis falta potasio en el cuerpo aunque el primer análisis sea normal: se vigila y se repone.
- El péptido C sigue muy bajo: la insulina viene de fuera; el páncreas no ha cambiado.

**Claves (se marcan al corregir):** Péptido C ↓↓ (−0,90) · Cuerpos cetónicos (β-hidroxibutirato) = (0,00) · Lipólisis (ácidos grasos libres) ↓ (−0,31) · Glucemia = (0,03)

**Fuentes:**

- PMID [21255074](https://pubmed.ncbi.nlm.nih.gov/21255074/): «When the blood glucose falls below 14 mmol/l, 10% glucose should be added to allow the fixed-rate insulin to be continued.»
- PMID [2509198](https://pubmed.ncbi.nlm.nih.gov/2509198/): «Failure to recognize the magnitude of total-body potassium depletion and to begin replacement despite an initially normal serum potassium level may lead to fatal cardiac arrhythmia.»
- PMID [33706189](https://pubmed.ncbi.nlm.nih.gov/33706189/): «Diabetic ketoacidosis (DKA) treatment guidelines recommend to initiate potassium-replacement when serum potassium (SK) drops within normal range, and to withhold insulin if SK is below normal.»

## Reto 11 · ejercicio

**Solución:** Déficit de insulina (fallo de la célula β) (1) + Estrés agudo (0.7) · tratamiento: Insulina basal · a la vista: Sesión aeróbica (0.5)

**Escala:** Estado estable

**Enunciado:** Chica de 16 años con diabetes tipo 1 y su insulina de cada día (pestaña «Tratamientos»). Viene a su sesión de ejercicio (pestaña «Ejercicio»). Dice que hoy no se encuentra bien, pero que se ha puesto su insulina de siempre.

**Pistas:**

1. Antes de empezar: mira la glucosa y las cetonas en el mapa.
2. Mira la adrenalina y el cortisol: ¿qué le pasa?

**Lo que lo delataba:**

- Glucosa alta con cetonas: con esto no se empieza la sesión.
- Adrenalina muy alta y cortisol alto: está enferma (una infección); con la insulina de siempre, ahora le falta.
- Es un día de enfermedad: la insulina no se baja aunque coma poco; se miden las cetonas y se ajusta con su equipo.
- Con cetonas, el ejercicio puede subir más la glucosa y las cetonas.
- La HbA1c sale alta porque el simulador, en estado estable, trata la infección como si durara meses. En un día de enfermedad no cambia.

**Claves (se marcan al corregir):** Cuerpos cetónicos (β-hidroxibutirato) ↑ (0,30) · Glucemia ↑ (0,43) · Adrenalina (simpático) ↑↑ (0,60) · Cortisol (actividad glucocorticoide) ↑ (0,40)

## Reto 12 · ejercicio

**Solución:** Resistencia a la insulina (0.6) + Déficit de insulina (fallo de la célula β) (0.3) + Enfermedad renal (1) · tratamiento: Sulfonilurea · a la vista: Sesión aeróbica (0.5)

**Momento:** Durante la sesión (desde el estado estable)

**Enunciado:** Varón de 72 años con diabetes tipo 2 de muchos años; toma una pastilla para la diabetes (pestaña «Tratamientos»). Es su primera sesión de bici a ritmo moderado (pestaña «Ejercicio»). A los veinte minutos suda, tiembla y dice que se nota raro.

**Pistas:**

1. Mira la insulina y el péptido C: ¿la insulina es suya o inyectada?
2. Mira la creatinina.

**Lo que lo delataba:**

- Glucosa baja durante la sesión: hipoglucemia; se para y se trata.
- Péptido C muy alto: la insulina es suya, forzada por la sulfonilurea, que sigue actuando aunque el músculo gaste más.
- Creatinina alta: el riñón filtra poco y la sulfonilurea y la insulina duran más.
- Con una sulfonilurea se mide la glucosa antes de empezar; ya empezaba por debajo de lo recomendado.
- La glucosa de reposo y la HbA1c salen normales, tirando a bajas: con el riñón así, la misma pastilla baja la glucosa más de la cuenta, también fuera de la sesión.

**Claves (se marcan al corregir):** Glucemia ↓ (−0,22) · Péptido C ↑↑ (0,71) · Creatinina plasmática ↑ (0,43) · Captación de glucosa por el músculo (GLUT4) ↑↑ (0,68)

**Fuentes:**

- PMID [25722307](https://pubmed.ncbi.nlm.nih.gov/25722307/): «The risk for hypoglycemia is particularly high for the sulfonylureas glibenclamide and glimepiride and they are contraindicated once the GFR is < 60 ml/min/1.73 m2.»

## Reto 13 · ejercicio

**Solución:** Déficit de insulina (fallo de la célula β) (1) + Comida rica en hidratos (0.6) · tratamiento: Insulina basal, Insulina rápida · a la vista: Sesión aeróbica (0.5)

**Momento:** Al terminar la sesión (desde el estado estable)

**Enunciado:** Mujer de 25 años con diabetes desde niña. Ha comido y se ha puesto su rápida de siempre (pestaña «Tratamientos»). Una hora después hace su sesión moderada (pestaña «Ejercicio»). Al terminar se nota floja y con hambre.

**Pistas:**

1. Mira la insulina y el péptido C.
2. Compara «Antes», «Durante» y «Al terminar»: ¿cuándo baja la glucosa?

**Lo que lo delataba:**

- Insulina muy alta con el péptido C muy bajo: insulina inyectada; su páncreas no fabrica (tipo 1).
- El músculo capta mucha más glucosa con el ejercicio, y la insulina inyectada no baja como la propia: con el bolo entero, la glucosa cae y sigue baja al terminar.
- Ya antes de empezar iba justa: una hora después de comer con el bolo entero, la glucosa estaba por debajo de lo recomendado para entrenar con insulina (mira «Antes»).
- Con la mitad del bolo no habría bajado.
- La glucosa puede volver a bajar horas después: que mida antes de dormir.

**Claves (se marcan al corregir):** Glucemia ↓ (−0,23) · Insulina (en la sangre y en los tejidos) ↑↑ (0,66) · Péptido C ↓↓ (−0,90) · Captación de glucosa por el músculo (GLUT4) ↑↑ (0,57)

**Fuentes:**

- PMID [31161377](https://pubmed.ncbi.nlm.nih.gov/31161377/): «If the glucose level is < 7 mmol/L before bed, additional carbohydrates should be consumed.»

## Qué se oculta durante el reto

- Los mandos de las causas, su valor y la pastilla de frecuencia: el panel de causas pasa a «Respuesta» y sus placas se eligen.
- Se puede cambiar la escala y la partida (T3) y el momento de la sesión: si no son las del reto, una línea lo dice y un botón vuelve a ellas.
- En el dibujo, el déficit de insulina (las células β salen en contorno, ni vivas ni perdidas, y el rótulo no dice cuántas quedan), la resistencia (sin candados ni «resiste») y el ayuno (el intestino sin «en ayuno»). La comida se ve. La leyenda lo dice: «Reto sin corregir: el dibujo no enseña el déficit de insulina, la resistencia ni el ayuno.» Lo que sale de los valores (llaves, caudales, glucógeno, riñón y suprarrenal) se queda.
- El selector de casos, «Compartir», la «Combinación hipotética», los avisos de interacción y las notas entre causas (nombrarían la causa).
- En las fichas, el valor de todas las causas (activas o no, para que no se adivinen por eliminación), su peso en «La mueven» y «Mueve a», y su nombre en «En este caso» («una causa oculta»).
- Al corregir aparece todo, y las claves se marcan en violeta en la analítica, los mecanismos y la leyenda del dial.

