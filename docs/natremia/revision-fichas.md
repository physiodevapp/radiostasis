# Revisión de los textos del tema: Natremia

Documento generado con `npm run revision-fichas -- natremia` a partir de `src/temas/natremia/fichas.ts`, `src/temas/natremia/vista.ts` («Qué mirar», textos de la vista y de la interfaz), `src/temas/natremia/casos.ts` (notas) y `src/app/animaciones.ts` (pasos). No lo edites a mano: corrige los datos y vuelve a generarlo.

## Para la sesión de revisión (Fable 5.2)

**Estado:** textos provisionales, redactados por Opus 5.5 el 24 nov 2026 (fase N5) a partir de `docs/natremia/propuesta-modelo.md` (notas de los casos y «Errores frecuentes y matices» N1–N8), de la revisión de la D9 y de lo que muestra el modelo calibrado. Sin revisar.

Qué revisar:

1. **Exactitud fisiológica** de «Qué es», «Qué hace», «En este caso», los avisos y «Qué mirar». «En este caso» y «Qué mirar» deben cuadrar con las flechas del modelo calibrado (tabla de casos de la propuesta y `npm run calibrar -- natremia`).
2. **Reglas de la revisión de la D9** (`docs/natremia/revision-d9-fable.md`, apartado 1): no decir que la sed responde antes o más que la ADH, ni que la angiotensina II da sed. Un test lo vigila con una expresión regular; conviene leerlo igualmente.
3. **Corrección 2 de la vista** (`docs/natremia/vista-n4.md`): que se entienda que las células del cuerpo del dibujo no se adaptan porque solo se modela la adaptación de la célula del cerebro (nota bajo la vista, «Qué mirar» del caso 1 y ficha del volumen de las células del cerebro).
4. **Tono y extensión**: español de España, frases cortas, para estudiantes de grado; sin cifras en mmol/L (el modelo no las da).
5. **Escalón de las pérdidas digestivas** (E13): la frase del aviso de su ficha.

Devuelve las correcciones como una tabla (nodo o caso, apartado, texto actual, propuesta, motivo) para que Edu las valide antes de aplicarlas.

## Causas

### C1 · Acceso al agua

**Qué es.** Si la persona puede beber cuando tiene sed. Hacia la izquierda, cada vez menos agua a su alcance: una persona encamada, un lactante, alguien que no puede tragar o que está perdido sin agua.

**Qué hace.** Sin beber se sigue perdiendo agua por la piel, la respiración y la orina. Falta agua, no sodio: la natremia sube y el agua sale de las células. El volumen extracelular baja poco, porque solo un tercio del agua perdida era suya.

**En este caso**

- Caso 10 (Falta de agua): Sin agua, la natremia y la osmolaridad suben mucho. La ADH y la sed están muy altas y la orina sale escasa y muy concentrada. Míralo en «Días»: la célula del cerebro está encogida y el volumen extracelular baja poco.
- Caso 11 (Falta de agua en el mayor): Con la mitad de acceso al agua, la persona mayor bebe menos de lo que necesita. Para la misma osmolaridad nota menos sed. La natremia sube mucho.

> ⚠ Deshidratación es falta de agua. No es lo mismo que la falta de volumen de los vómitos o la diarrea, donde se pierde sodio con su agua.

### C2 · Polidipsia primaria

**Qué es.** Beber mucho más de lo que pide la sed. Se ve en algunos trastornos psiquiátricos y en quien se obliga a beber mucho.

**Qué hace.** Entra más agua de la normal. Un riñón sano la elimina con una orina muy diluida y abundante, así que la natremia baja poco. Solo baja mucho si además se comen muy pocos solutos o si algo impide eliminar el agua.

**En este caso**

- Caso 4 (Polidipsia primaria): Entra mucha agua y sale una orina abundante y muy diluida. La ADH y la sed están frenadas. La natremia baja poco.
- Caso 5 (Dieta pobre en solutos con mucha bebida): Con muy pocos solutos en la dieta, el riñón no puede eliminar toda el agua que entra: la natremia baja mucho.

### C3 · Ingesta de sal

**Qué es.** Cuánta sal (cloruro sódico) se toma con la dieta. Hacia la izquierda, dieta baja en sal.

**Qué hace.** La sal aumenta el sodio del cuerpo. Al concentrar el plasma da sed y se bebe: el agua acompaña al sodio y lo que crece es el volumen extracelular, no la natremia. Al revés, con poca sal el riñón conserva el sodio: suben la renina y la aldosterona.

**En este caso**

- Caso 12 (Dieta alta en sal): Suben el sodio del cuerpo y el volumen extracelular. El sodio urinario sube mucho: en estado estable se orina el sodio que se come. La natremia queda casi igual.
- Caso 13 (Control: dieta baja en sal): Con poca sal suben la renina y la aldosterona y baja el sodio urinario. La natremia no cambia.

### C4 · Secreción de ADH autónoma

**Qué es.** ADH que se segrega sin relación con la osmolaridad. Hacia la derecha, de más: síndrome de secreción inadecuada de ADH o SIADH (por fármacos, tumores, enfermedades del pulmón o del cerebro). Hacia la izquierda, de menos: diabetes insípida central.

**Qué hace.** Con SIADH el riñón retiene agua, no sodio: la natremia baja y la orina sale concentrada cuando debería salir diluida. Con diabetes insípida central se orina mucho y muy diluido; mientras haya agua a mano, la sed compensa.

**En este caso**

- Caso 1 (SIADH): La ADH está al máximo aunque la osmolaridad sea baja. Sobra agua: la natremia baja mucho aunque el sodio del cuerpo baje poco, y no hay edemas.
- Caso 2 (Diabetes insípida central): Sin ADH se orina mucho y muy diluido. La sed compensa: la natremia sube poco mientras se pueda beber.

> ⚠ En el SIADH la ADH no tiene por qué estar muy alta: lo anormal es que no se frene con la osmolaridad baja. Una ADH «normal» con la natremia baja ya es inadecuada.

### C5 · Diabetes insípida nefrogénica

**Qué es.** El riñón no responde a la ADH. Puede deberse al litio, al calcio alto en sangre o a una causa genética.

**Qué hace.** Aunque la ADH esté alta, el colector no recupera agua: se orina mucho y muy diluido. La sed compensa mientras haya agua a mano. Sin agua, la natremia sube igual que en la diabetes insípida central.

**En este caso**

- Caso 3 (Diabetes insípida nefrogénica): Mucha orina muy diluida y mucha sed, como en la central. La diferencia es la ADH, que aquí sube: el riñón no le responde.

> ⚠ La frecuencia depende de la causa: la genética es rara; con litio no es rara.

### C6 · Pérdidas digestivas

**Qué es.** Vómitos o diarrea que duran. Las dos pierden agua y sodio a la vez.

**Qué hace.** Se pierde sodio con su agua: se vacía el extracelular y falta volumen. El líquido perdido lleva menos sodio que el plasma, así que por sí solo no baja la natremia. La baja el agua que se bebe y que la ADH retiene, porque con poco volumen la ADH sube aunque la osmolaridad sea baja.

**En este caso**

- Caso 6 (Vómitos o diarrea): Bajan el sodio del cuerpo y el volumen extracelular. El riñón retiene sodio: renina y aldosterona altas, sodio urinario muy bajo. La natremia baja porque se bebe y la ADH retiene el agua.

> ⚠ La natremia solo baja con pérdidas grandes. Hasta cerca del máximo del mando verás solo al riñón reteniendo sodio: renina y aldosterona altas y sodio urinario bajo. Al final, el riñón ya no puede retener más y cada pérdida de más baja el sodio del cuerpo. Vómitos y diarrea difieren en lo que el modelo no ve: el equilibrio ácido-base y, con vómitos, un sodio urinario que puede salir alto.

### C7 · Insuficiencia cardíaca o cirrosis

**Qué es.** Dos enfermedades con el mismo efecto sobre el riñón. En la insuficiencia cardíaca el gasto del corazón es bajo. En la cirrosis las arterias se dilatan. En las dos, las arterias quedan poco llenas.

**Qué hace.** Baja el volumen circulante efectivo aunque sobre líquido. El riñón «cree» que falta volumen: retiene sodio y, más aún, agua. Hay edemas y, a la vez, la natremia baja.

**En este caso**

- Caso 7 (Insuficiencia cardíaca o cirrosis): Sobran agua y sodio, pero el volumen circulante efectivo baja. Renina y aldosterona muy altas, sodio urinario muy bajo y ADH alta. Es un paciente descompensado: el agua y el sodio siguen subiendo hasta el tope.

> ⚠ Un error frecuente es pensar que, si sobra líquido, el riñón debería eliminarlo. Lo que el riñón mide es lo llenas que están las arterias, no el líquido total.

### C8 · Insuficiencia suprarrenal primaria

**Qué es.** La corteza suprarrenal no fabrica aldosterona ni cortisol (enfermedad de Addison).

**Qué hace.** Sin aldosterona el riñón pierde sodio aunque falte volumen, y retiene potasio. Sin cortisol, además, la ADH sube. Falta volumen y la natremia baja.

**En este caso**

- Caso 8 (Insuficiencia suprarrenal primaria): La renina sube mucho y la aldosterona baja mucho: el fallo está en la suprarrenal. El sodio urinario no baja como debería y el potasio sube.

> ⚠ Es típico el apetito por la sal. La sed, en cambio, no destaca.

### C9 · Hiperglucemia

**Qué es.** Glucosa alta en sangre, como en la diabetes descompensada.

**Qué hace.** Sin insulina la glucosa se queda fuera de las células y saca agua de ellas: la natremia se diluye y baja, pero la osmolaridad sube. Si se mantiene, la orina arrastra glucosa y mucha agua, y el cuerpo pierde agua.

**En este caso**

- Caso 9 (Hiperglucemia): Sodio bajo con osmolaridad alta. La orina arrastra agua y el agua del cuerpo baja. En «Minutos» la célula del cerebro está encogida.

> ⚠ No lo confundas con la pseudohiponatremia: un sodio bajo falso, por muchos lípidos o proteínas en sangre. Ahí la osmolaridad medida es normal. Sin insulina el potasio sale de las células: en sangre puede estar normal o alto aunque falte en el cuerpo. El modelo no lo ve.

### C10 · Edad

**Qué es.** Los años que tiene la persona.

**Qué hace.** Con los años se nota menos la sed y el riñón concentra peor la orina. Sola no mueve la natremia, pero agrava la falta de agua.

**En este caso**

- Caso 11 (Falta de agua en el mayor): Con la misma falta de agua, la natremia sube más que en una persona joven: bebe menos y concentra peor la orina.
- Caso 14 (Control: edad sola): Sola no mueve nada: es un control.

### C11 · Dieta pobre en solutos

**Qué es.** Comer muy poco, sobre todo pocas proteínas. Por ejemplo, vivir de té con tostadas o de cerveza.

**Qué hace.** El riñón no elimina agua pura: cada litro de orina necesita un mínimo de solutos. Con pocos solutos al día solo puede eliminar unos pocos litros, aunque la orina esté muy diluida. Si se bebe más, el agua se queda y la natremia baja. Sola no mueve nada: gira también la polidipsia.

**En este caso**

- Caso 5 (Dieta pobre en solutos con mucha bebida): Con mucha bebida, la orina es muy diluida pero no aumenta: falta soluto para eliminar el agua. La natremia baja mucho.

## Mecanismos

### M1 · Osmolaridad plasmática efectiva (tonicidad)

**Qué es.** La concentración de los solutos que mueven agua entre las células y el plasma (tonicidad). Sobre todo el sodio y, si está alta, la glucosa. La leen unos sensores del hipotálamo.

**Qué hace.** Cuando sube, el agua sale de las células, se libera ADH y aparece la sed. Cuando baja, el agua entra en las células y se frena la ADH.

**En este caso**

- Caso 9 (Hiperglucemia): Sube aunque el sodio baje: la glucosa también cuenta.

> ⚠ La urea cuenta en la osmolaridad que mide el laboratorio, pero no mueve agua entre compartimentos: no es tonicidad.

### M2 · ADH (vasopresina)

**Qué es.** Hormona antidiurética (vasopresina). La libera la hipófisis cuando sube la osmolaridad o cuando falta mucho volumen.

**Qué hace.** Pone acuaporinas en el colector del riñón: se recupera agua, la orina se concentra y baja la diuresis. Con la osmolaridad baja debería estar frenada.

**Animación:** adh

**En este caso**

- Caso 1 (SIADH): Al máximo con la osmolaridad baja: es inadecuada. Esa es la idea central del SIADH.
- Caso 6 (Vómitos o diarrea): Sube aunque la osmolaridad sea baja: con poco volumen manda el volumen.
- Caso 7 (Insuficiencia cardíaca o cirrosis): Sube por el poco volumen circulante efectivo, aunque la osmolaridad sea baja.

> ⚠ Un error frecuente es pensar que solo responde a la osmolaridad. Una pérdida importante de volumen la libera aunque la osmolaridad sea baja. En la clínica se mide la copeptina, que sale con ella.

### M3 · Sed

**Qué es.** Las ganas de beber. Nace en el hipotálamo.

**Qué hace.** Aparece cuando sube la osmolaridad y cuando falta volumen circulante. Es la defensa que más pesa contra la subida de la natremia: mientras se pueda beber, apenas sube. Con la osmolaridad baja se frena.

**En este caso**

- Caso 2 (Diabetes insípida central): Muy alta: compensa la orina abundante. Mientras haya agua, la natremia sube poco.
- Caso 7 (Insuficiencia cardíaca o cirrosis): Sube porque falta volumen circulante.

> ⚠ En la persona mayor, la misma osmolaridad da menos sed: bebe menos de lo que necesita. Su flecha de la sed puede salir alta igualmente, porque su osmolaridad sube más.

### M4 · Renina

**Qué es.** Enzima del riñón que pone en marcha el sistema renina-angiotensina-aldosterona.

**Qué hace.** Se libera cuando baja el volumen circulante efectivo o pasa poca sal por el final del túbulo (mácula densa). Pone en marcha la formación de angiotensina II, que estimula la aldosterona.

**Animación:** renina

**En este caso**

- Caso 8 (Insuficiencia suprarrenal primaria): Muy alta porque falta volumen. Con la aldosterona muy baja, delata que el fallo está en la suprarrenal.

### M5 · Angiotensina II

**Qué es.** Hormona que se forma en la sangre cuando actúa la renina. Sale del angiotensinógeno, una proteína del hígado.

**Qué hace.** Contrae las arteriolas, estimula la aldosterona y hace reabsorber más sodio en el túbulo proximal. En animales estimula también la sed; en personas, poco.

### M6 · Aldosterona

**Qué es.** Hormona de la corteza suprarrenal. La estimulan la angiotensina II y el potasio alto.

**Qué hace.** Hace reabsorber sodio en el túbulo distal y el colector, y perder potasio. Tarda de horas a días.

**Animación:** aldosterona

**En este caso**

- Caso 8 (Insuficiencia suprarrenal primaria): Muy baja: la suprarrenal no la fabrica aunque la renina esté muy alta. Por eso se pierde sodio y sube el potasio.

### M7 · Actividad mineralocorticoide

**Qué es.** Cuánto se activa el receptor de la aldosterona en el riñón.

**Qué hace.** Más actividad: más sodio reabsorbido y más potasio perdido. Sin aldosterona, baja.

### M8 · Actividad simpática

**Qué es.** La actividad del sistema nervioso simpático. Aquí interesa porque sube cuando falta volumen.

**Qué hace.** Con una falta de volumen moderada o mayor, contrae los vasos del riñón y estimula la renina.

### M9 · Perfusión renal

**Qué es.** La sangre que llega al riñón.

**Qué hace.** Baja con poco volumen circulante efectivo, porque los vasos del riñón se contraen. Entonces sube la renina y baja la filtración.

### M10 · Tasa de filtración glomerular (TFG)

**Qué es.** Tasa de filtración glomerular: cuánto plasma filtran los riñones por minuto.

**Qué hace.** Baja con poca perfusión renal. Si baja bastante, sube la creatinina. El riñón está sano: le llega poca sangre.

### M11 · Reabsorción tubular de Na

**Qué es.** Sodio que el túbulo devuelve a la sangre.

**Qué hace.** Sube con la aldosterona, la angiotensina II y el simpático, y cuando falta volumen. Más reabsorción, menos sodio en la orina.

### M12 · Reabsorción de agua

**Qué es.** Agua que el túbulo colector devuelve a la sangre cuando hay ADH. Es la parte que el cuerpo regula.

**Qué hace.** Recupera agua sin solutos: diluye el plasma, concentra la orina y baja la diuresis. Si el agua retenida se acumula, el colector «escapa»: recupera menos aunque la ADH siga alta.

### M13 · Diuresis

**Qué es.** Cuánta orina se produce.

**Qué hace.** Saca agua del cuerpo. Baja con la ADH y sube con lo que se bebe, con la glucosa en la orina y con la diabetes insípida.

> ⚠ En estado estable sale tanta agua como entra. Si no hay otras pérdidas, se orina lo que se bebe. Por eso la cantidad de orina no dice si el riñón maneja bien el agua: hay que mirar su concentración.

### M14 · Volumen circulante efectivo

**Qué es.** Lo llenas que están las arterias. Es lo que «ven» los barorreceptores y el riñón.

**Qué hace.** Cuando baja, se activan la renina, la aldosterona y el simpático, sube la ADH y aparece la sed: el riñón retiene sodio y agua. Normalmente sigue al volumen extracelular, pero no siempre.

**En este caso**

- Caso 6 (Vómitos o diarrea): Baja porque se vacía el extracelular.
- Caso 7 (Insuficiencia cardíaca o cirrosis): Baja aunque sobre líquido: el líquido se acumula fuera de las arterias (venas, edemas, ascitis) y las arterias están poco llenas.

> ⚠ Volumen extracelular y volumen circulante efectivo no son lo mismo. En la insuficiencia cardíaca y en la cirrosis el primero sobra y el segundo falta.

### M15 · Osmolitos cerebrales

**Qué es.** Moléculas pequeñas que guardan las células del cerebro, como la taurina o el mioinositol.

**Qué hace.** La célula los suelta o los acumula para recuperar su tamaño. Si la sangre se diluye, entra agua y la célula se hincha. En unos dos días suelta osmolitos, el agua sale con ellos y la célula vuelve casi a su tamaño. Con la sangre concentrada pasa lo contrario: los acumula. «Días» enseña el cambio reciente, aún sin adaptar. «Estado estable» enseña el crónico, ya adaptado.

**Animación:** osmolitos

**En este caso**

- Caso 1 (SIADH): En estado estable ha soltado muchos: la célula del cerebro casi ha recuperado su tamaño. En «Días» aún no ha dado tiempo.
- Caso 9 (Hiperglucemia): En estado estable los ha acumulado: la célula del cerebro recupera su tamaño aunque la osmolaridad siga alta.

> ⚠ Una célula adaptada tiene menos osmolitos. Si la natremia se corrige deprisa, el agua sale de golpe y la célula se encoge: puede dañarse la mielina. Por eso la hiponatremia crónica se corrige despacio.

## Salidas

### S1 · Agua corporal total

**Qué es.** El agua de todo el cuerpo: dos tercios dentro de las células y un tercio fuera.

**Qué hace.** Sube con lo que se bebe y baja con la orina y las pérdidas. Más agua con el mismo sodio baja la natremia.

### S2 · Sodio corporal

**Qué es.** La cantidad de sodio del cuerpo. La mayor parte está fuera de las células.

**Qué hace.** Sube con la sal y baja con el sodio de la orina y de las pérdidas digestivas. Decide el volumen extracelular, no la natremia por sí solo.

> ⚠ Un error frecuente es pensar que la hiponatremia es falta de sodio. Casi siempre sobra agua respecto al sodio: el sodio del cuerpo puede estar bajo, normal o incluso alto.

### S3 · Volumen extracelular

**Qué es.** El líquido fuera de las células: el plasma y el líquido entre las células (intersticio).

**Qué hace.** Sigue sobre todo al sodio del cuerpo, y algo al agua. Si sobra, hay edemas; si falta, las arterias se llenan mal.

> ⚠ La natremia no indica el volumen: una natremia baja puede ir con el volumen bajo, normal o alto.

### S5 · Volumen de las células del cerebro

**Qué es.** El tamaño de las células del cerebro.

**Qué hace.** Se hinchan cuando baja la osmolaridad y se encogen cuando sube. Con los días se adaptan con los osmolitos y recuperan su tamaño.

**En este caso**

- Caso 1 (SIADH): En «Días» están muy hinchadas: la hiponatremia es reciente. En estado estable casi han recuperado su tamaño.

> ⚠ Límite del simulador, no una lección: en el dibujo, las células del cuerpo siguen a la osmolaridad y no se adaptan. En el cuerpo real también regulan su tamaño. El simulador solo lo calcula en el cerebro, porque la hiponatremia da sobre todo síntomas del cerebro.

## Analítica

### S4 · Natremia

**Qué es.** La concentración de sodio en el plasma. Es una concentración, no una cantidad.

**Qué hace.** Sube con el sodio del cuerpo y baja con el agua del cuerpo (y con la glucosa alta). Casi siempre se mueve porque cambia el agua.

> ⚠ Importa la velocidad: la que baja deprisa da más síntomas que la que lleva días, porque el cerebro aún no se ha adaptado. La leve y crónica tampoco es inocua: se asocia a caídas, marcha inestable y peor atención.

### A3 · Osmolaridad urinaria

**Qué es.** La concentración de la orina.

**Qué hace.** Sube con la reabsorción de agua (la ADH). Con la osmolaridad del plasma baja debería estar muy baja.

> ⚠ En la hiponatremia, una orina «=» no es normal: con la osmolaridad baja debería salir muy diluida. A eso se le llama «inadecuadamente normal»: sale «=», pero en esa situación debería estar alto o bajo. Las flechas comparan con una persona sana.

### A4 · Sodio urinario

**Qué es.** La concentración de sodio en la orina.

**Qué hace.** Baja cuando el riñón retiene sodio y sube cuando la orina se concentra. Ayuda a saber si falta volumen.

**En este caso**

- Caso 1 (SIADH): Alto: se excreta el sodio que se come en poca orina concentrada.
- Caso 6 (Vómitos o diarrea): Muy bajo: el riñón retiene sodio porque falta volumen.

> ⚠ Es una concentración: depende también del agua de la orina. En el SIADH está alto aunque se excrete solo el sodio que se come.

### A5 · Potasio plasmático

**Qué es.** El potasio en sangre.

**Qué hace.** Baja con la aldosterona y con las pérdidas digestivas, y sube sin aldosterona o si cae mucho la filtración.

### A6 · Creatinina plasmática

**Qué es.** Producto del músculo que se elimina casi solo por filtración.

**Qué hace.** Sube cuando la filtración glomerular baja bastante, por ejemplo con mucha falta de volumen.

## Fármacos (fase 4)

## Ejercicio (fase 5)

## Qué mirar en cada caso

### 1 · SIADH

**Qué mirar.** La natremia está muy baja, pero el sodio del cuerpo baja poco: lo que sobra es agua. Los volúmenes casi no se mueven y no hay edemas. La ADH está alta con la osmolaridad baja, cuando debería estar frenada, y la orina sale concentrada. Cambia a «Días»: la célula del cerebro está muy hinchada y aún no se ha adaptado. En estado estable ha soltado osmolitos y casi recupera su tamaño. Las células del cuerpo del dibujo no se adaptan: es un límite del simulador (mira la nota bajo la vista).

**La fisiología.** En el SIADH el riñón retiene agua, no sodio. Dos tercios de esa agua entran en las células y, además, el riñón «escapa»: elimina algo de sodio y responde menos a la ADH. Por eso la natremia baja mucho y no hay edemas.

### 2 · Diabetes insípida central

**Qué mirar.** Mucha orina y muy diluida, con la ADH muy baja. La sed compensa: el agua y la natremia cambian algo, pero poco. Gira el acceso al agua hasta «nulo» y cambia a «Días»: falta agua, la natremia sube mucho y la célula del cerebro se encoge.

**La fisiología.** Sin ADH se orina mucho, pero la sed lo compensa: mientras haya agua, la natremia apenas sube. El problema empieza cuando no se puede beber.

### 3 · Diabetes insípida nefrogénica

**Qué mirar.** Se parece a la diabetes insípida central: mucha orina muy diluida y mucha sed. La diferencia está en la ADH, que aquí sube: el riñón no le responde.

**La fisiología.** La diabetes insípida nefrogénica se parece a la central en todo menos en la ADH, que está alta: el riñón no responde a ella. Con agua a su alcance, la sed compensa.

### 4 · Polidipsia primaria

**Qué mirar.** Entra mucha agua (mira la bebida) y el riñón la elimina con una orina abundante y muy diluida. La natremia baja poco. La ADH y la sed están frenadas: es la respuesta adecuada. En «Días» la célula del cerebro se hincha poco, porque la natremia baja poco: compara con el caso 1.

**La fisiología.** Se bebe sin sed. El riñón sano elimina el exceso con una orina muy diluida y la natremia apenas baja; por eso la sed y la ADH están frenadas.

### 5 · Dieta pobre en solutos con mucha bebida

**Qué mirar.** Se bebe menos que en el caso 4, y aun así la natremia baja mucho. La orina es muy diluida y no aumenta: sin solutos, el riñón no puede eliminar más agua. Quita la dieta pobre en solutos: con la misma bebida, la natremia apenas se mueve. Cambia a «Días» para ver la célula del cerebro hinchada.

**La fisiología.** El riñón no elimina agua pura: cada litro de orina necesita un mínimo de solutos. Quien come muy poco excreta pocos solutos al día. Aunque su orina sea lo más diluida posible, solo puede eliminar unos pocos litros. Si bebe más que eso, el agua se queda.

### 6 · Vómitos o diarrea

**Qué mirar.** Se vacía el extracelular: bajan el intersticio y el plasma. El sodio del cuerpo cae mucho y el agua poco: por eso baja la natremia. La renina y la aldosterona suben y el sodio urinario baja: el riñón retiene sodio. La ADH sube aunque la osmolaridad sea baja: manda el volumen. Gira el acceso al agua hasta «nulo» y cambia a «Días»: con la misma pérdida, sin beber, la natremia sube.

**La fisiología.** El líquido que se pierde lleva menos sodio que el plasma: por sí sola, la pérdida no baja la natremia. Baja porque, con poco volumen, la ADH se libera aunque la natremia sea baja y el agua que se bebe se queda. La ADH sube poco, pero aquí debería estar frenada: compárala con la polidipsia (caso 4), con la misma osmolaridad baja. Las flechas comparan con una persona sana, no con lo esperable en cada situación.

### 7 · Insuficiencia cardíaca o cirrosis

**Qué mirar.** Sobran agua y sodio: el intersticio rebosa (edema). Pero el plasma queda bajo su línea: el depósito enseña lo llenas que están las arterias, no la cantidad de plasma. El riñón responde como si faltara volumen: renina y aldosterona muy altas, sodio urinario muy bajo y ADH alta. Por eso la natremia baja aunque sobre sodio. Compáralo con el SIADH.

**La fisiología.** Hay sodio y agua de sobra, pero no llenan las arterias: el riñón «cree» que falta volumen y retiene más agua que sodio. Por eso hay edemas y, a la vez, sodio bajo.

### 8 · Insuficiencia suprarrenal primaria

**Qué mirar.** Falta volumen y la natremia baja mucho, pero el sodio urinario no baja como en los vómitos: sin aldosterona, el riñón no puede retener sodio. La renina sube mucho, la aldosterona baja mucho y el potasio sube.

**La fisiología.** Sin aldosterona el riñón pierde sodio aunque falte volumen: el sodio urinario no baja y el potasio sube. Sin cortisol, además, la ADH sube. El sodio y la osmolaridad de la orina salen «=», pero no son normales. Con poco volumen, el sodio urinario debería estar bajo (caso 6). Con la osmolaridad baja, la orina debería salir muy diluida (caso 4). Son inadecuadamente normales. Es típico el apetito por la sal.

### 9 · Hiperglucemia

**Qué mirar.** Natremia baja con osmolaridad alta: la glucosa saca agua de las células y diluye el sodio. La orina arrastra agua y el cuerpo la pierde. Cambia a «Minutos» y mira solo la célula del cerebro: se encoge antes de adaptarse. En estado estable ha ganado osmolitos y recupera su tamaño.

**La fisiología.** La glucosa saca agua de las células y diluye el sodio: sodio bajo con osmolaridad alta. Si la hiperglucemia se mantiene, la orina arrastra más agua que sodio y la natremia vuelve a subir: puede acabar normal o alta con mucha agua perdida.

### 10 · Falta de agua

**Qué mirar.** Míralo en «Días»: nadie vive en estado estable sin agua. Falta agua, no sodio: la natremia y la osmolaridad suben mucho. La ADH y la sed están muy altas y la orina sale escasa y muy concentrada. Baja sobre todo el agua de las células, el extracelular baja poco y la célula del cerebro se encoge.

**La fisiología.** Falta agua, no sodio: la natremia sube y el agua sale de las células. El volumen extracelular baja poco, porque solo un tercio del agua perdida era suya.

### 11 · Falta de agua en el mayor

**Qué mirar.** La misma falta de agua da más hipernatremia en la persona mayor: bebe menos de lo que necesita y concentra peor la orina. Gira la edad hasta «joven» y compara la natremia.

**La fisiología.** La persona mayor nota menos la sed y concentra peor la orina: con la misma falta de agua, la natremia sube más.

### 12 · Dieta alta en sal

**Qué mirar.** La sal cambia el volumen, no la natremia: suben el sodio del cuerpo y el extracelular, y el sodio urinario sube mucho. Da sed, se bebe y se orina más: la natremia queda casi igual. La renina y la aldosterona bajan.

**La fisiología.** La sal cambia el volumen, no la natremia: da sed, se bebe, y el sodio queda casi igual en más líquido.

### 13 · Control: dieta baja en sal

**Qué mirar.** Con poca sal el riñón la conserva: suben la renina y la aldosterona y baja el sodio urinario. El volumen extracelular baja algo, pero la natremia no cambia.

### 14 · Control: edad sola

**Qué mirar.** La edad sola no mueve nada. Hace falta otra causa, como la falta de agua: compara con el caso 11.

## Textos de la vista y de la interfaz

- **Subtítulo:** Simulador del sodio en sangre: agua, sodio y volumen · modelo cualitativo
- **Cómo empezar:** Elige un caso en la cabecera o gira un mando de causa. Después cambia la escala de tiempo. «Días» enseña el cambio reciente: el cerebro aún no se ha adaptado. «Estado estable» enseña el equilibrio nuevo, cuando ya nada cambia: el cerebro se ha adaptado.
- **Cómo leer la vista:** La densidad de los puntos es la natremia; la altura del líquido, el volumen; la línea discontinua, lo normal. El plasma se llena según el volumen circulante efectivo, no según el extracelular. Las flechas blancas son agua que pasa de un sitio a otro.
- **Nota bajo la vista:** **Concentración no es cantidad.** La natremia es sodio por litro, no el sodio del cuerpo. Las células del cuerpo del dibujo no se adaptan con el tiempo; la del cerebro, sí. Es un límite del simulador.
- **Lo que muestra la vista:** Densidad del sodio (natremia) · Intersticio y plasma (vol. extracelular) · Llenado del plasma (vol. circulante) · Célula del cerebro (volumen) · Gotas de la bebida (lo que se bebe) · Gotas y color de la orina (diuresis)
- **Preguntas de la hoja de trabajo:**
  1. ¿Qué mueve la natremia en este caso: el agua, el sodio o los dos? Sigue el camino desde la causa.
  2. ¿Cómo está el volumen extracelular? ¿Y el volumen circulante efectivo? ¿Qué valores de la analítica lo delatan?
  3. ¿Qué vigilarías en la consulta de fisioterapia y cuándo avisarías al médico?

## Animaciones

### adh · En la célula del túbulo colector

Descripción para lector de pantalla: Animación: la ADH llega por la sangre y se une a su receptor; las vesículas con acuaporinas se funden con la membrana del lado de la orina y el agua pasa de la orina a la sangre.

1. La ADH llega por la sangre y se une a su receptor V2.
2. Las vesículas con acuaporina 2 se funden con la membrana del lado de la orina.
3. El agua pasa de la orina a la célula por las acuaporinas y sale a la sangre: la orina se concentra.

> Esquema simplificado: muestra los pasos principales del mecanismo celular, no todos.

### aldosterona · En la célula principal del túbulo colector

Descripción para lector de pantalla: Animación: la aldosterona entra en la célula y en el núcleo; aparecen canales de sodio y bombas sodio-potasio nuevos; el sodio pasa de la orina a la sangre y el potasio de la sangre a la orina.

1. La aldosterona llega por la sangre y atraviesa la membrana.
2. Se une a su receptor, dentro de la célula, y los dos entran juntos en el núcleo.
3. La célula fabrica canales de Na⁺ y bombas Na⁺/K⁺ nuevos, que van a las membranas.
4. El Na⁺ entra desde la orina y la bomba lo saca a la sangre; el K⁺ que mete la bomba sale a la orina.

> Esquema simplificado: muestra los pasos principales del mecanismo celular, no todos.

### renina · En el aparato yuxtaglomerular

Descripción para lector de pantalla: Animación: la sangre llega al glomérulo por la arteriola aferente y el túbulo de la misma nefrona pasa junto a ella. Cuando baja la presión en la aferente o llega poco NaCl a la mácula densa, las células granulares liberan renina a la sangre.

1. La sangre llega al glomérulo por la arteriola aferente. El túbulo de la misma nefrona vuelve a pasar junto a ella: ahí está la mácula densa, que mide el NaCl que pasa.
2. Baja la presión en la aferente (estenosis, poco volumen) o llega poco NaCl a la mácula densa.
3. Las células granulares de la pared de la aferente liberan renina a la sangre. El simpático (receptores β1) también las estimula.

> Esquema simplificado: muestra los pasos principales del mecanismo celular, no todos.

### osmolitos · En una célula del cerebro

Descripción para lector de pantalla: Animación en tres pasos: con el sodio normal la célula del cerebro tiene su tamaño; al bajar el sodio fuera entra agua y se hincha; en unos dos días suelta osmolitos, sale agua y recupera casi su tamaño.

1. Sodio normal fuera: la célula tiene su tamaño.
2. Baja el sodio fuera: entra agua y la célula se hincha (minutos u horas).
3. Suelta osmolitos, sale agua con ellos y recupera casi su tamaño (unos dos días).

> Esquema simplificado. Los osmolitos son, por ejemplo, la taurina y el mioinositol.
