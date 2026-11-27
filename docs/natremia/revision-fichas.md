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

### Fase N6c: tratamientos (revisados)

**Estado:** redactados por Opus 5.5 el 25 nov 2026 (las 8 fichas de la sección «Tratamientos», el «Qué mirar» de los casos 15 a 36, los textos de la escala «Horas» y de la partida, y el aviso de corrección rápida con sus dos niveles) y revisados por Fable 5.2 (`docs/natremia/revision-n6c-fable.md`). Edu aprobó U1–U27 y Q1–Q7 el 26 nov 2026 y se aplicaron ese día, copiados tal cual. Fuentes nuevas: 41219109 (límite de 10, y de 8 si el riesgo es alto; sustituye a 41589540 en el aviso) y frases nuevas de 40272897, 39009016 y 38652561.

### Fase N7c: ejercicio (SIN REVISAR)

**Estado:** redactados por Opus 5.5 el 26 nov 2026, pendientes de Fable 5.2: las 4 fichas nuevas (E6 «Prueba de resistencia», E7 «Bebida el día de la prueba», E8 «Calor» y M16 «Sudor», sección «Ejercicio»), los «En este caso» de los casos 37–48 en otras fichas (ADH, volumen de las células del cerebro, osmolaridad urinaria, creatinina, salino 0,9 %, salino hipertónico y restricción hídrica), el «Qué mirar» de los casos 37–48, los textos de la interfaz del día de la prueba y el aviso de hiponatremia del ejercicio (con una frase nueva: «pueden empezar horas después de la meta», PMID 17465635). Sin fuentes nuevas: las frases ya están cotejadas en las relaciones 251–260, en los casos 37–48 y en el aviso.

Qué revisar, además de los puntos 1, 2 y 4:

1. **Los 10 errores frecuentes** del apartado 6 de `docs/natremia/revision-n7-fable.md`: 1, 2, 4 y 6 en la ficha de la bebida (aviso y consulta); 3 en el sudor; 5 en el aviso y en la consulta de la prueba; 7 y 10 en la prueba; 8 en el calor; 9 en la osmolaridad urinaria (casos 37 y 38). La cuenta de la lección 4 (sudor) va sin cifras en mmol/L.
2. **K2:** el caso 39 es «el mismo hábito de bebida, un día sin prueba»: no es la misma agua que el 38 (ficha de la bebida, «Qué mirar» del 39 y límite del simulador).
3. **K6:** la creatinina no se mueve en la maratón en fresco (caso 37), aunque en corredores reales sube en la mayoría (aviso de la prueba y ficha de la creatinina).
4. **K7:** la ADH del caso 38 es «ni alta ni frenada: tendría que estar frenada»; nunca «ADH alta» ni su signo. La ADH alta se enseña con la ultra (caso 47).
5. **K11:** el calor no depende de la prueba (aviso del calor).
6. **Aviso de hiponatremia del ejercicio** (S15–S17) y su sitio en la interfaz: junto a la célula del cerebro y, en el móvil, en «Qué mirar».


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
- Caso 37 (Maratón en fresco bebiendo según la sed): Sube con el esfuerzo aunque la osmolaridad no cambie: es un estímulo no osmótico. Se orina poco.
- Caso 38 (Maratón en fresco bebiendo de más): Ni alta ni frenada: con la osmolaridad baja tendría que estar frenada, como en el caso 39. Por eso el riñón no elimina el agua de más.
- Caso 39 (Control: el mismo hábito de bebida, un día sin prueba): Sin prueba, con el agua de más la ADH se frena y se orina más y diluido: es la respuesta adecuada.
- Caso 47 (Ultra en fresco bebiendo de más): En una ultra la ADH del esfuerzo sí sale alta aunque la natremia esté baja, y se orina muy poco.

> ⚠ Un error frecuente es pensar que solo responde a la osmolaridad. Una pérdida importante de volumen la libera aunque la osmolaridad sea baja, y un esfuerzo largo también. En la clínica se mide la copeptina, que sale con ella.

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

### M16 · Sudor

**Qué es.** El agua que sale por la piel para perder calor. Se forma del líquido de fuera de las células: en el dibujo sale del plasma, que es parte de ese líquido. Lleva sodio, pero mucho menos que el plasma.

**Qué hace.** Sube con la prueba y con el calor. Con el sudor se pierde, en proporción, más agua que sodio: si no se repone, la natremia sube y sale agua de las células. El sodio que se va con el sudor es poco, pero en pruebas largas con calor cuenta: si varios litros de sudor se reponen solo con agua, el sodio que falta baja la natremia más o menos como retener algo más de un litro de agua.

**En este caso**

- Caso 38 (Maratón en fresco bebiendo de más): Se suda, pero menos de lo que se bebe: sobra agua, la natremia baja y entra agua en las células.
- Caso 40 (Calor sin beber): Muy alto con calor: sin beber, la natremia sube y el volumen baja.

> ⚠ Error frecuente: «La hiponatremia del ejercicio es por perder sal con el sudor». Sobre todo es agua de más. El sodio del sudor cuenta en pruebas largas con calor, pero menos que el agua.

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
- Caso 38 (Maratón en fresco bebiendo de más): Se hincha: la hiponatremia del ejercicio es aguda y la célula no ha tenido tiempo de soltar osmolitos. Es el riesgo de esta hiponatremia.
- Caso 40 (Calor sin beber): Se encoge: con calor y sin beber, la natremia sube.

> ⚠ Límite del simulador, no una lección: en el dibujo, las células del cuerpo siguen a la osmolaridad y no se adaptan. En el cuerpo real también regulan su tamaño. El simulador solo lo calcula en el cerebro, porque la hiponatremia da sobre todo síntomas del cerebro.

## Analítica

### S4 · Natremia

**Qué es.** La concentración de sodio en el plasma. Es una concentración, no una cantidad.

**Qué hace.** Sube con el sodio del cuerpo y baja con el agua del cuerpo (y con la glucosa alta). Casi siempre se mueve porque cambia el agua.

> ⚠ Importa la velocidad: la que baja deprisa da más síntomas que la que lleva días, porque el cerebro aún no se ha adaptado. La leve y crónica tampoco es inocua: se asocia a caídas, marcha inestable y peor atención.

### A3 · Osmolaridad urinaria

**Qué es.** La concentración de la orina.

**Qué hace.** Sube con la reabsorción de agua (la ADH). Con la osmolaridad del plasma baja debería estar muy baja.

**En este caso**

- Caso 37 (Maratón en fresco bebiendo según la sed): Concentrada sin que falte agua: la da la ADH del esfuerzo. Una orina concentrada tras la carrera no prueba que haya deshidratación.
- Caso 38 (Maratón en fresco bebiendo de más): Con la natremia baja debería salir muy diluida, y sale «=»: es «inadecuadamente normal». Como en el SIADH, el riñón no diluye lo que debería.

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

**En este caso**

- Caso 37 (Maratón en fresco bebiendo según la sed): No se mueve: en el simulador la filtración baja algo en una maratón en fresco, pero no lo bastante para subir la creatinina.
- Caso 40 (Calor sin beber): Sube: con calor y sin beber baja mucho la filtración.

## Tratamientos (fase N6c)

### T1 · Suero salino 0,9 %

**Qué es.** Suero con casi el mismo sodio que el plasma, por vena. Es el suero de la falta de volumen.

**Qué hace.** Entra sodio con su agua, en la proporción del plasma: por sí solo no cambia la natremia, pero llena el volumen extracelular. Cuando falta volumen, al llenarlo se apaga la ADH y el riñón elimina el agua que sobraba. En el SIADH no sirve: el riñón saca el sodio por la orina y se queda con el agua. En la clínica puede incluso bajarla más.

**En este caso**

- Caso 19 (SIADH con salino 0,9 %): La natremia no mejora: la ADH sigue alta, la orina concentrada y el sodio sale por la orina. El agua se queda.
- Caso 20 (Vómitos con salino 0,9 %): Llena el volumen que faltaba: la ADH se apaga y sale mucha orina diluida. En estas 24 horas la natremia sube poco. La subida fuerte llega después, si la orina diluida sigue saliendo: es una causa frecuente de sobrecorrección, más cuanto más salino se pone.
- Caso 21 (Vómitos con salino 0,9 % y desmopresina): Con la desmopresina la orina no se puede diluir: el salino se comporta como en el SIADH y la natremia acaba más baja que al empezar.
- Caso 31 (Control: salino 0,9 % solo): En una persona sana no cambia la natremia: sube el volumen extracelular y el sodio sale por la orina.
- Caso 44 (Hiponatremia del ejercicio con salino 0,9 %): En la hiponatremia del ejercicio no corrige la natremia a tiempo: llena el volumen extracelular y el sodio sale por la orina. La ADH se frena y sale más orina, diluida, pero en estas horas no basta. No se aconseja: aumenta la sobrecarga.

> ⚠ Solo actúa en «Horas»: un suero se pone unas horas. El simulador no sabe mantenerlo días: es un límite suyo. A dosis plena repone en 24 horas una pérdida de volumen grande.

### T2 · Salino hipertónico 3 %

**Qué es.** Suero con más del triple de sodio que el plasma, por vena. Se usa en la hiponatremia con síntomas graves.

**Qué hace.** Mete mucho sodio con poca agua: la natremia sube deprisa. También llena el volumen extracelular. Si la hiponatremia es crónica, el cerebro había soltado osmolitos y no los recupera en horas: si la natremia sube de más, sus células se encogen por debajo de su tamaño. Es el riesgo de desmielinización osmótica.

**En este caso**

- Caso 16 (SIADH crónico con salino hipertónico a dosis plena): A dosis plena la natremia vuelve a lo normal en 24 horas. La célula del cerebro, adaptada, se encoge: salta el aviso de corrección demasiado rápida.
- Caso 17 (SIADH crónico con salino hipertónico a dosis baja): A dosis baja la natremia sube poco a poco y la célula del cerebro mantiene su tamaño. Es la corrección que se busca.
- Caso 18 (SIADH agudo con salino hipertónico a dosis plena): La misma dosis que en el caso 16, pero en una hiponatremia de menos de 48 horas: la célula aún no ha soltado osmolitos y vuelve a su tamaño sin encogerse. Aquí corregir deprisa es lo indicado.
- Caso 32 (Control: salino hipertónico solo): En una persona sana sube la natremia y la célula del cerebro se encoge. Suben la sed y la ADH.
- Caso 36 (Polidipsia crónica con salino hipertónico): A media dosis la natremia se normaliza y la célula, adaptada, se encoge. Como la natremia de partida era poco baja, el aviso es de precaución.
- Caso 45 (Hiponatremia del ejercicio con salino hipertónico a dosis baja): En la hiponatremia del ejercicio, a dosis baja, la natremia mejora. Sin aviso: la hiponatremia era aguda y la célula no se había adaptado. Con síntomas del cerebro es el tratamiento urgente, en bolos.

> ⚠ La dosis plena de la rueda es deliberadamente excesiva, para ver la sobrecorrección: la dosis habitual está en el primer tercio de la rueda. A dosis plena el agua, el sodio y el volumen extracelular salen «↑↑»: es por la dosis. Las guías limitan cuánto puede subir la natremia en las primeras 24 horas, y más si el riesgo es alto: natremia muy baja, potasio bajo, alcoholismo o desnutrición. Solo actúa en «Horas».

### T3 · Restricción hídrica

**Qué es.** Beber menos de lo que pide la sed, por indicación médica.

**Qué hace.** Entra menos agua, también la que se bebe sin sed. Es el tratamiento de base de la hiponatremia leve sin síntomas, como la del SIADH. Sube la natremia despacio y no siempre basta.

**En este caso**

- Caso 15 (SIADH con restricción hídrica): En estado estable la natremia sube de muy baja a baja, pero no se normaliza: la ADH sigue alta y la orina, concentrada. En «Horas» apenas se mueve.
- Caso 48 (Hiponatremia del ejercicio con restricción hídrica): En la hiponatremia del ejercicio, sin el agua de más la natremia vuelve a lo normal: el agua sobrante era la causa. Dejar de beber es el tratamiento de la forma leve.

### T4 · Vaptán (tolvaptán)

**Qué es.** Fármaco que bloquea el receptor V2 de la ADH en el riñón (tolvaptán).

**Qué hace.** El colector reabsorbe menos agua aunque haya ADH: sale agua sin sodio (acuaresis) y la natremia sube. Da sed, boca seca y orina abundante.

**En este caso**

- Caso 22 (SIADH con vaptán): En 24 horas la natremia sube más que con la urea, sin encoger la célula del cerebro. En la clínica el vaptán también puede subirla de más: se vigila igual. En estado estable se normaliza, con sed y más orina, aunque la ADH sigue alta.
- Caso 33 (Control: vaptán solo): En una persona sana sube algo la natremia: se orina más agua y la sed la repone en parte.

> ⚠ En el simulador bloquea como mucho el 60 % de la acción de la ADH. A la desmopresina le bloquea lo mismo: comparten el receptor.

### T5 · Desmopresina

**Qué es.** Fármaco parecido a la ADH que solo activa su receptor V2, el del riñón.

**Qué hace.** Hace en el colector lo mismo que la ADH: el riñón reabsorbe agua y la orina se concentra. Es el tratamiento de la diabetes insípida central. Su efecto adverso principal es la hiponatremia por dilución. En algunos hospitales también se usa para que la natremia no suba de más: junto al salino hipertónico desde el principio o, si ya se ha pasado, para parar la orina diluida y volver a bajarla.

**En este caso**

- Caso 21 (Vómitos con salino 0,9 % y desmopresina): Frena la orina diluida que dejaba el salino y, con ella, la subida de la natremia. Aquí la natremia acaba más baja que al empezar: con la orina fija, el salino 0,9 % se comporta como en el SIADH. Para subirla sin pasarse, la desmopresina se combina con salino hipertónico.
- Caso 24 (Diabetes insípida central con desmopresina): A dosis plena sustituye del todo a la ADH que falta: en estado estable todo vuelve a lo normal. La ADH propia sigue al mínimo.
- Caso 25 (Diabetes insípida nefrogénica con desmopresina): No hace nada: el riñón no responde ni a la ADH ni a la desmopresina. Así se distingue de la diabetes insípida central.
- Caso 26 (Polidipsia con desmopresina): Con polidipsia, la orina ya no puede diluirse: el agua que se bebe se queda y la natremia baja mucho.
- Caso 34 (Control: desmopresina sola): En una persona sana baja la natremia, y la ADH propia y la sed se frenan.

> ⚠ Con la rueda de la diabetes insípida nefrogénica a tope, el riñón no responde nada. Con la rueda a medias la forma es parcial y la desmopresina sí hace efecto: pasa en algunas formas adquiridas.

### T6 · Urea oral

**Qué es.** Soluto que se toma por boca y sale por la orina arrastrando agua.

**Qué hace.** Es un diurético osmótico: aumenta el agua que sale por la orina y la natremia sube. Es lo contrario de la dieta pobre en solutos (caso 5): con más solutos que eliminar, sale más agua. Se usa en la hiponatremia crónica.

**En este caso**

- Caso 23 (SIADH con urea): En 24 horas sube la natremia menos que el vaptán. En estado estable la deja baja, pero menos que sin tratamiento.

### F5 · Tiazida

**Qué es.** Diurético tiazídico o similar (hidroclorotiazida, clortalidona, indapamida). Se usa en la hipertensión y en los edemas.

**Qué hace.** Bloquea la reabsorción de sodio en el túbulo distal, el segmento que diluye la orina. Cuando sobra agua, la orina no sale tan abundante ni tan diluida; concentrarla, sí puede. Se pierden sodio y potasio.

**En este caso**

- Caso 27 (Tiazida en el mayor): En el mayor, sola, la natremia apenas baja: bajan el volumen extracelular y el potasio, y sube la renina.
- Caso 28 (Tiazida con polidipsia): Con polidipsia, el riñón elimina peor el agua que entra: la natremia baja más que con la polidipsia sola. Es una de las situaciones en que se desaconseja.

> ⚠ Límite del simulador: en «Horas» la tiazida empieza ahora, como cualquier tratamiento, y no forma parte del paciente de partida. La hiponatremia por tiazida se ve en estado estable.

### F6 · Diurético de asa

**Qué es.** Diurético que actúa en el asa de Henle (furosemida, torasemida).

**Qué hace.** Bloquea la reabsorción de sodio en el asa de Henle. Además deshace el gradiente de la médula del riñón: la orina no se puede concentrar del todo, aunque haya ADH. Con el sodio se va también mucha agua: por eso no baja la natremia como la tiazida.

**En este caso**

- Caso 29 (Diurético de asa): Solo, bajan el volumen extracelular y el potasio, y sube la renina. La natremia no cambia y la orina sale menos concentrada.
- Caso 30 (Insuficiencia cardíaca o cirrosis con diurético de asa): En las primeras horas baja algo el volumen extracelular, que sigue alto. La natremia sigue baja: el volumen circulante sigue bajo y la renina, muy alta.
- Caso 35 (Diurético de asa con polidipsia): Con la misma polidipsia que el caso 28, la natremia apenas cambia, al contrario que con la tiazida.

> ⚠ Límite del simulador: con la polidipsia al máximo, el asa sí baja la natremia, por el sodio que pierde. En «Horas» empieza ahora, como cualquier tratamiento.

## Ejercicio (fase N7c)

### E6 · Prueba de resistencia

**Qué es.** Una prueba larga de resistencia: carrera, triatlón, marcha. La rueda es la carga del día: cuánto dura y lo intensa que es, de una carrera corta a una ultra. Solo actúa en «Horas», que con ella es el día de la prueba.

**Qué hace.** El músculo produce calor y se suda: se pierde agua con algo de sodio. En las pruebas largas el esfuerzo libera ADH aunque la osmolaridad no suba, y el riñón ahorra orina. También llega menos sangre al riñón: baja la filtración. Si además se bebe más de lo que se pierde, el agua sobrante se queda y la natremia baja: es la hiponatremia del ejercicio. Hacen falta las dos llaves: beber de más y un riñón que no elimina el exceso.

**En este caso**

- Caso 37 (Maratón en fresco bebiendo según la sed): Una maratón en fresco bebiendo según la sed: la ADH sube y se orina poco, pero lo que se bebe cubre lo que se suda. La natremia y la célula del cerebro quedan normales. La filtración baja algo y la creatinina no se mueve: en el simulador, solo sube con calor o con una prueba más larga.
- Caso 38 (Maratón en fresco bebiendo de más): Con la misma maratón, bebiendo de más: el agua sobrante se queda, la natremia baja y la célula del cerebro se hincha. La ADH no está alta, pero tampoco frenada, como debería estar con la osmolaridad baja.
- Caso 40 (Calor sin beber): Una maratón con calor y sin beber: se suda mucho y no se repone: falta agua, la natremia sube y la célula del cerebro se encoge. Baja el volumen y sube la renina. Es el extremo contrario de la hiponatremia del ejercicio.
- Caso 41 (Calor bebiendo según la sed): Con calor, bebiendo según la sed, se pierde agua y la natremia apenas sube: la sed repone casi todo lo que se suda, no todo.
- Caso 42 (Mayor en calor bebiendo según la sed): La misma prueba con calor en una persona mayor: nota menos la sed, bebe menos y la natremia sube más que en el joven.
- Caso 43 (Control: prueba corta en fresco bebiendo según la sed): Control: una prueba corta en fresco bebiendo según la sed apenas mueve nada. La ADH del esfuerzo aparece en las pruebas más largas.
- Caso 44 (Hiponatremia del ejercicio con salino 0,9 %): La misma hiponatremia del ejercicio que el caso 38, tratada con salino 0,9 %: llena el volumen y no la corrige a tiempo.
- Caso 45 (Hiponatremia del ejercicio con salino hipertónico a dosis baja): La misma hiponatremia del ejercicio, tratada con salino hipertónico a dosis baja: la natremia mejora.
- Caso 46 (Maratón en fresco sin beber): Una maratón en fresco sin beber: se pierde agua por el sudor y la natremia sube algo. La sed y la ADH están muy altas.
- Caso 47 (Ultra en fresco bebiendo de más): Una ultra bebiendo de más: la natremia baja más que en la maratón. Aquí la ADH sí sale alta y se orina muy poco.
- Caso 48 (Hiponatremia del ejercicio con restricción hídrica): La misma hiponatremia del ejercicio con restricción hídrica: sin el agua de más, la natremia vuelve a lo normal.

**En la consulta de fisioterapia.** Pesar antes y después de la prueba: lo normal y lo deseable es terminar con algo menos de peso, no con el mismo. Ganar peso durante la prueba es lo que avisa. Un corredor confuso, con vómitos o con dolor de cabeza se deriva a urgencias, también si empieza horas después de la meta. Si ha ganado peso, que no beba más. Solo un análisis distingue la hiponatremia de la deshidratación.

> ⚠ No es solo cosa de ultras ni de élite: se ve sobre todo en corredores lentos, que pasan más horas bebiendo, y también en pruebas más cortas y en deportes de equipo. Es una hiponatremia aguda: el peligro es el edema del cerebro, no la corrección rápida. Límites del simulador: en una maratón en fresco la creatinina no se mueve, aunque en un estudio subió en la mayoría de los corredores. Y la prueba y el tratamiento cuentan a la vez, todo el día: no hay «primero la carrera y después el suero».

### E7 · Bebida el día de la prueba

**Qué es.** Lo que se bebe el día de la prueba, frente a lo que pide la sed: desde nada hasta mucho más de lo que pide la sed. En el centro, según la sed. Es el total del día, no un ritmo por hora. Solo actúa en «Horas».

**Qué hace.** Beber de más mete agua que el riñón, con la ADH del esfuerzo, no llega a eliminar: la natremia baja. No beber deja sin reponer el agua del sudor: la natremia sube. En el simulador, el mismo hábito de bebida suma más agua cuanto más larga es la prueba, porque dura más horas.

**En este caso**

- Caso 38 (Maratón en fresco bebiendo de más): Bebiendo de más entra más agua de la que se suda y se orina: la natremia baja y la célula del cerebro se hincha. Sale el aviso de hiponatremia del ejercicio.
- Caso 39 (Control: el mismo hábito de bebida, un día sin prueba): Control: el mismo hábito de bebida un día sin prueba. El riñón elimina el agua de más con más orina, y diluida, y la natremia apenas se mueve. En el caso 38 cambian dos cosas: entra más agua, porque con ese hábito se bebe de más durante todas las horas de la prueba, y la ADH del esfuerzo no deja eliminarla.
- Caso 40 (Calor sin beber): Sin beber y con calor, el agua del sudor no se repone: la natremia sube.
- Caso 46 (Maratón en fresco sin beber): Sin beber, el agua del sudor no se repone y la natremia sube. La sed está muy alta.
- Caso 47 (Ultra en fresco bebiendo de más): Bebiendo de más en una ultra, la natremia baja más que en la maratón: son más horas bebiendo.

**En la consulta de fisioterapia.** El consejo es beber según la sed, también en pruebas largas. Perder algo de peso en la carrera es lo normal; lo que avisa es ganarlo.

> ⚠ Errores frecuentes. «Hay que beber antes de tener sed, todo lo que se pueda»: no, beber más que la sed no da ventaja y puede dar hiponatremia. «Las bebidas con sales o las pastillas de sal la previenen»: una bebida deportiva tiene mucho menos sodio que el plasma y, si se bebe de más, diluye igual; las pastillas tampoco la han prevenido. «Si bebes de más, la tendrás»: no siempre; de quienes ganan peso en la carrera, la mayoría no la tiene. Hace falta también un riñón que no elimine el agua. Límite del simulador: sin prueba, la rueda a tope mete menos agua que en una maratón. Con toda el agua del caso 38, la natremia bajaría también en reposo, aunque menos.

### E8 · Calor

**Qué es.** El calor y la humedad del día de la prueba, de fresco a calor húmedo. Solo actúa en «Horas».

**Qué hace.** Con calor se suda mucho más para perder el calor que produce el músculo. Se pierde sobre todo agua: si no se repone, la natremia sube y el volumen baja. Con calor, aunque se beba de más, es más difícil que sobre agua: se pierde mucha.

**En este caso**

- Caso 40 (Calor sin beber): Una maratón con calor y sin beber: se suda mucho, el volumen baja, suben la renina y la creatinina, y la natremia sube.
- Caso 41 (Calor bebiendo según la sed): Calor bebiendo según la sed: la natremia apenas sube (sale «=») y la creatinina sube. La sed está muy alta.
- Caso 42 (Mayor en calor bebiendo según la sed): En la persona mayor, con el mismo calor, la natremia sube más que en el joven: nota menos la sed.

**En la consulta de fisioterapia.** Con calor, beber según la sed y vigilar a la persona mayor, que nota menos la sed. Un corredor confuso tras una prueba con calor puede tener la natremia alta o baja, o un golpe de calor: es una urgencia y se deriva. La hiponatremia se confunde con el golpe de calor y solo un análisis la distingue.

> ⚠ La hipernatremia no es rara: en ultras por etapas se ha visto tres veces más que la hiponatremia. No está claro si el calor da más o menos hiponatremia: en el simulador da menos, pero en un estudio de ultras fue un factor de riesgo. Límite del simulador: el calor suma el mismo sudor sea cual sea la prueba, y también sin prueba. Por eso, con calor y según la sed, una prueba corta sube la natremia más que una maratón: en la maratón aparece la ADH del esfuerzo, que ahorra agua.

## Interacciones de los tratamientos (fase N8)

- **Tiazida y mucha bebida** (precaucion; tiazida + polidipsia): La tiazida no deja diluir la orina. Quien bebe mucho (polidipsia, mucha cerveza) depende de diluirla para eliminar el agua: con la tiazida el agua se queda y la natremia baja. Mejor evitarla.
- **Tiazida en la persona mayor** (precaucion; tiazida + edad): La edad es un factor de riesgo de la hiponatremia por tiazida: conviene vigilar el sodio. En el simulador la natremia apenas baja más con la edad.
- **Tiazida con el sodio bajo en la insuficiencia cardíaca** (precaucion; tiazida + icCirrosis): Con una hiponatremia por agua retenida, la tiazida no deja diluir la orina y se retiene más agua; el diurético de asa no. En el simulador la natremia apenas baja más con la tiazida; con el diurético de asa mejora.
- **Desmopresina con mucha bebida** (contraindicado; desmopresina + polidipsia): La desmopresina retiene agua; si se sigue bebiendo mucho, el agua no sale: intoxicación por agua. Antes de darla hay que descartar la polidipsia primaria.
- **Suero fisiológico en el SIADH** (precaucion; salinoIsotonico + adhAutonoma + solo en horas): En el SIADH la orina está más concentrada que el suero: su sodio sale por la orina y su agua se queda. La natremia no mejora y puede bajar más.

## Notas entre causas (fase N8)

- **Pocos solutos, poca orina** (polidipsia + dietaSolutos): Cada litro de orina necesita un mínimo de solutos. Quien bebe mucho y come muy poco (mucha cerveza, «té con tostadas») no puede orinar todo lo que bebe, aunque su orina sea la más diluida posible: el agua de más se queda y la natremia baja.
- **La persona mayor diluye peor** (edad + polidipsia): Con los años el riñón diluye y concentra peor la orina. Si una persona mayor bebe mucho, elimina peor el agua de más y la natremia baja más que en una joven.
- **Menos sed con la edad** (edad + accesoAgua): La persona mayor nota menos la sed y bebe menos de lo que pierde: con la misma falta de agua, la natremia sube más. Límite del simulador: no le baja la sed, que sale muy alta; solo hace que la natremia suba más.
- **La sed compensa la diabetes insípida** (accesoAgua + alguno de adhAutonoma o diNefrogenica; extremo: adhAutonoma −): Mientras pueda beber, la sed repone el agua que se orina y la natremia apenas sube. Si no puede beber (inconsciente, sin acceso al agua), la natremia sube deprisa. Vale para la central y para la nefrogénica.
- **Sin agua, la diarrea sube el sodio** (perdidasDigestivas + accesoAgua): Lo que se pierde por el intestino lleva menos sodio que el plasma. Si se bebe agua, la natremia baja; si no se puede beber, se pierde más agua que sodio y la natremia sube.
- **Hiperglucemia sin beber** (hiperglucemia + accesoAgua): La glucosa arrastra agua por la orina. Si no se repone, se pierde más agua que sodio: la natremia pasa de baja a alta y la osmolaridad sube mucho. Es el estado hiperosmolar, sobre todo en personas mayores con diabetes tipo 2.
- **Poca sal empeora el SIADH** (adhAutonoma + sal; extremo: adhAutonoma +, sal −): Con la ADH alta, el agua que sale depende de los solutos que se eliminan: con poca sal se orina menos y se retiene más agua. Además, el riñón sigue perdiendo algo de sodio que la dieta no repone. La natremia baja más y el sodio urinario deja de estar alto.
- **La sal ayuda en el SIADH** (adhAutonoma + sal; extremo: adhAutonoma +, sal +): Más sal es más soluto que eliminar: el riñón lo saca con agua y la natremia sube. Por eso los comprimidos de sal son uno de los tratamientos del SIADH.
- **Pocos solutos también cuentan en el SIADH** (adhAutonoma + dietaSolutos; extremo: adhAutonoma +): En el SIADH la orina no se diluye: cuantos menos solutos se eliminan, menos agua sale, y la natremia baja más. Por eso se trata con urea. El simulador no lo recoge: la dieta pobre en solutos solo actúa cuando la orina está diluida.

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

### 15 · SIADH con restricción hídrica

**Qué mirar.** Beber menos mejora el SIADH, pero despacio y no del todo. En estado estable la natremia sube de muy baja a baja; la ADH sigue alta y la orina, concentrada. Cambia a «Horas»: en 24 horas apenas se mueve.

**El tratamiento.** Beber menos mejora el SIADH, pero despacio y no del todo: la natremia sube de «↓↓» a «↓» en estado estable y apenas se mueve en horas.

### 16 · SIADH crónico con salino hipertónico a dosis plena

**Qué mirar.** Mira la célula del cerebro. Estaba adaptada: había soltado osmolitos. A dosis plena el salino hipertónico sube la natremia a lo normal en 24 horas, los osmolitos no vuelven a tiempo y la célula se encoge: sale el aviso. El agua, el sodio y el volumen extracelular salen «↑↑» porque la dosis plena es excesiva a propósito. Compara con el caso 17 (dosis baja) y con el 18 (partida aguda).

### 17 · SIADH crónico con salino hipertónico a dosis baja

**Qué mirar.** La misma enfermedad con un tercio de la dosis del caso 16: la natremia sube poco a poco y la célula del cerebro mantiene su tamaño. Sin aviso.

### 18 · SIADH agudo con salino hipertónico a dosis plena

**Qué mirar.** Partida aguda: la célula del cerebro está hinchada y aún no ha soltado osmolitos. La misma dosis que en el caso 16 la devuelve a su tamaño sin encogerla. Cambia la partida a «Crónica» y compara.

### 19 · SIADH con salino 0,9 %

**Qué mirar.** El mismo suero que en los vómitos (caso 20) no mejora el SIADH: la ADH sigue alta, la orina concentrada y el sodio sale por la orina. El agua se queda y la natremia no sube. Fíjate en la ADH y en la orina, no en los volúmenes: aquí el simulador llena de más el extracelular.

### 20 · Vómitos con salino 0,9 %

**Qué mirar.** Faltaba volumen y la ADH estaba alta. El salino llena el volumen, la ADH se apaga y sale mucha orina diluida. En estas 24 horas la natremia sube poco: la subida fuerte llega después, con la orina diluida. Es el riesgo de sobrecorrección.

### 21 · Vómitos con salino 0,9 % y desmopresina

**Qué mirar.** La desmopresina se usa para frenar una subida demasiado rápida: corta la orina diluida del caso 20 (compara la diuresis). Con la orina fija, el salino 0,9 % se comporta como en el SIADH y la natremia acaba más baja que al empezar.

### 22 · SIADH con vaptán

**Qué mirar.** En «Horas» el vaptán sube la natremia sin encoger la célula del cerebro. En la clínica el vaptán también puede subirla de más: se vigila igual. Cambia a estado estable: la natremia se normaliza, con sed y más orina, aunque la ADH sigue alta.

### 23 · SIADH con urea

**Qué mirar.** En «Horas» la urea sube la natremia menos que el vaptán (caso 22) y la orina aumenta. En estado estable la natremia queda baja, pero menos que sin tratamiento.

### 24 · Diabetes insípida central con desmopresina

**Qué mirar.** La desmopresina a dosis plena sustituye a la ADH que falta: en estado estable todo vuelve a lo normal. Solo la ADH propia queda al mínimo. En «Horas» la célula del cerebro se hincha un poco: estaba adaptada a la natremia alta.

### 25 · Diabetes insípida nefrogénica con desmopresina

**Qué mirar.** Todo igual que sin desmopresina (caso 3): el riñón no responde. Así se distingue de la diabetes insípida central (caso 24).

### 26 · Polidipsia con desmopresina

**Qué mirar.** Míralo en «Días». Con desmopresina la orina no puede diluirse: el agua que se bebe se queda, la natremia baja mucho y la célula del cerebro se hincha.

**El tratamiento.** La diuresis y la osmolaridad urinaria salen «=», pero no son normales: con la natremia tan baja la orina debería salir abundante y muy diluida (caso 4). Son inadecuadamente normales.

### 27 · Tiazida en el mayor

**Qué mirar.** En el mayor, la tiazida sola apenas baja la natremia. Bajan el volumen extracelular y el potasio, y sube la renina. En «Días» el sodio urinario sube: se pierde sodio.

### 28 · Tiazida con polidipsia

**Qué mirar.** Con polidipsia, la tiazida baja la natremia bastante más que la polidipsia sola: el riñón elimina peor el agua que entra. Compara con el caso 35 (asa).

### 29 · Diurético de asa

**Qué mirar.** El asa saca sodio y agua: bajan el volumen extracelular y el potasio, y sube la renina. La natremia no cambia y la orina sale menos concentrada.

### 30 · Insuficiencia cardíaca o cirrosis con diurético de asa

**Qué mirar.** Partida aguda, en «Horas». El asa baja algo el volumen extracelular, que sigue alto, pero la natremia sigue baja: el volumen circulante sigue bajo y la renina, muy alta.

### 31 · Control: salino 0,9 % solo

**Qué mirar.** Control: en una persona sana el salino 0,9 % no cambia la natremia. Sube el volumen extracelular y el sodio sale por la orina.

### 32 · Control: salino hipertónico solo

**Qué mirar.** Control: el salino hipertónico sube la natremia de una persona sana y encoge la célula del cerebro. Suben la sed y la ADH. Sin aviso: la natremia no estaba baja.

### 33 · Control: vaptán solo

**Qué mirar.** Control: el vaptán sube algo la natremia de una persona sana; da sed y más orina.

### 34 · Control: desmopresina sola

**Qué mirar.** Control: la desmopresina baja la natremia de una persona sana. La ADH propia y la sed se frenan.

### 35 · Diurético de asa con polidipsia

**Qué mirar.** Con la misma polidipsia que el caso 28, el asa apenas mueve la natremia, al contrario que la tiazida. Baja el volumen extracelular y la orina sale abundante.

### 36 · Polidipsia crónica con salino hipertónico

**Qué mirar.** La polidipsia crónica deja la natremia poco baja y el cerebro adaptado. El salino hipertónico la normaliza en 24 horas y la célula se encoge: el aviso es de precaución, porque la natremia de partida no era muy baja. Es un caso para ver el aviso: una hiponatremia leve sin síntomas no se trata con salino hipertónico.

### 37 · Maratón en fresco bebiendo según la sed

**Qué mirar.** El día de una maratón en fresco, bebiendo según la sed. La ADH sube con el esfuerzo y se orina poco, pero lo que se bebe cubre el sudor: la natremia y la célula del cerebro quedan normales. Es una de las dos llaves de la hiponatremia del ejercicio, el riñón que ahorra orina, sin la otra: beber de más. Gira la bebida hacia «de más» (caso 38).

### 38 · Maratón en fresco bebiendo de más

**Qué mirar.** La misma maratón bebiendo de más. Sobra agua: la natremia baja y la célula del cerebro se hincha. Sale el aviso. Mira la ADH: no está alta, pero tampoco frenada, como tendría que estar con la osmolaridad baja; por eso la orina no sale diluida. Compara con el caso 39, sin prueba.

### 39 · Control: el mismo hábito de bebida, un día sin prueba

**Qué mirar.** Control: el mismo hábito de bebida un día sin prueba. La ADH se frena y sale más orina, y diluida: la natremia apenas se mueve. En el caso 38 cambian dos cosas: entra más agua, porque con ese hábito se bebe de más durante todas las horas de la prueba, y la ADH del esfuerzo no deja eliminarla.

### 40 · Calor sin beber

**Qué mirar.** Una maratón con calor y sin beber: el otro extremo. Se suda mucho y no se repone: la natremia sube, la célula del cerebro se encoge y baja el volumen. La sed y la ADH están muy altas, la orina sale escasa y concentrada, y suben la renina y la creatinina.

### 41 · Calor bebiendo según la sed

**Qué mirar.** Con el mismo calor, bebiendo según la sed, la natremia apenas sube (sale «=»), mucho menos que sin beber (caso 40): la sed repone casi todo el sudor. El agua del cuerpo baja y la creatinina sube.

### 42 · Mayor en calor bebiendo según la sed

**Qué mirar.** El mismo día de calor en una persona mayor: nota menos la sed y la natremia sube más que en el joven (caso 41): aquí ya sale «↑». La célula del cerebro se encoge.

### 43 · Control: prueba corta en fresco bebiendo según la sed

**Qué mirar.** Control: una prueba corta en fresco, bebiendo según la sed, apenas mueve nada: solo sube un poco la sed, porque algo se suda. La ADH del esfuerzo aparece en las pruebas largas.

### 44 · Hiponatremia del ejercicio con salino 0,9 %

**Qué mirar.** La hiponatremia del caso 38 con salino 0,9 %: llena el volumen, la ADH se frena y sale orina diluida y con sodio, pero la natremia no mejora en estas horas. No se aconseja: aumenta la sobrecarga. Compara con el hipertónico (caso 45).

### 45 · Hiponatremia del ejercicio con salino hipertónico a dosis baja

**Qué mirar.** La misma hiponatremia con salino hipertónico a dosis baja: la natremia mejora y la célula del cerebro se hincha menos. Sin aviso de corrección rápida: es aguda, el cerebro no se había adaptado.

### 46 · Maratón en fresco sin beber

**Qué mirar.** Una maratón en fresco sin beber: se pierde agua por el sudor y la natremia sube algo. La sed y la ADH están muy altas. Compara las tres bebidas en la misma maratón: nada (este caso), según la sed (caso 37) y de más (caso 38).

### 47 · Ultra en fresco bebiendo de más

**Qué mirar.** Una ultra bebiendo de más: la natremia baja más que en la maratón (caso 38), con aviso. Aquí la ADH sí está alta y la orina es escasa.

### 48 · Hiponatremia del ejercicio con restricción hídrica

**Qué mirar.** La misma hiponatremia del caso 38 con restricción hídrica: sin el agua de más, la natremia vuelve a lo normal y no hay aviso. El agua sobrante era la causa. La sed y la ADH salen altas: la restricción a tope corta también lo que se bebe por sed.

## Textos de la vista y de la interfaz

- **Subtítulo:** Simulador del sodio en sangre: agua, sodio y volumen · modelo cualitativo
- **Cómo empezar:** Elige un caso en la cabecera o gira un mando de causa. Después cambia la escala de tiempo. «Días» enseña el cambio reciente: el cerebro aún no se ha adaptado. «Estado estable» enseña el equilibrio nuevo, cuando ya nada cambia: el cerebro se ha adaptado. «Horas» enseña las primeras 24 horas de un tratamiento (pestaña «Tratamientos») o el día de una prueba de resistencia (pestaña «Ejercicio»).
- **Cómo leer la vista:** La densidad de los puntos es la natremia; la altura del líquido, el volumen; la línea discontinua, lo normal. El plasma se llena según el volumen circulante efectivo, no según el extracelular. Las flechas blancas son agua que pasa de un sitio a otro. El sudor solo sale en «Horas», con la prueba o con calor. Se forma del líquido de fuera de las células: en el dibujo sale del plasma, que es parte de ese líquido, y cruza la piel (la barra marrón). Más poros y gotas más rápidas, más sudor. Cada gota de sudor lleva un punto de sodio; cada gota de las pérdidas digestivas, cuatro. Con el sudor se va sobre todo agua: si no se repone, la natremia sube y sale agua de las células (caso 40); si se bebe más de lo que se suda, la natremia baja y entra agua en las células (caso 38).
- **Nota bajo la vista:** **Concentración no es cantidad.** La natremia es sodio por litro, no el sodio del cuerpo. Las células del cuerpo del dibujo no se adaptan con el tiempo; la del cerebro, sí. Es un límite del simulador.
- **Lo que muestra la vista:** Densidad del sodio (natremia) · Intersticio y plasma (vol. extracelular) · Llenado del plasma (vol. circulante) · Célula del cerebro (volumen) · Gotas de la bebida (lo que se bebe) · Poros y gotas del sudor (sudor) · Gotas y color de la orina (diuresis)
- **Preguntas de la hoja de trabajo:**
  1. ¿Qué mueve la natremia en este caso: el agua, el sodio o los dos? Sigue el camino desde la causa.
  2. ¿Cómo está el volumen extracelular? ¿Y el volumen circulante efectivo? ¿Qué valores de la analítica lo delatan?
  3. ¿Qué vigilarías en la consulta de fisioterapia y cuándo avisarías al médico?
- **Escala «Horas», nota con partida crónica:** Los tratamientos empiezan ahora; sin tratamiento no cambia nada
- **Escala «Horas», nota con partida aguda:** Los tratamientos empiezan ahora; sin tratamiento, la enfermedad sigue su curso
- **Interruptor de la partida:** Partida: Aguda (menos de 48 h) · Crónica. Ayuda: De dónde parte el paciente: aguda, la de «Días» (el cerebro aún no se ha adaptado); crónica, la del estado estable (ya se ha adaptado)
- **Sueros fuera de «Horas»:** pastilla «solo en Horas»; nota del panel: Los sueros solo actúan en «Horas»: un suero se pone unas horas. En esta escala no hacen nada.
- **Pestaña «Ejercicio» (fase N7c):** rótulo «El día de la prueba» · solo en «Horas»; ayuda: «Gira una rueda · toca la placa para ver la ficha»
- **«Horas» el día de la prueba:** escala «Horas · el día de la prueba»; nota: El día de la prueba: la prueba y las horas siguientes. La persona parte de su estado habitual
- **Ruedas de la prueba fuera de «Horas»:** La prueba, la bebida y el calor solo actúan en «Horas»: el día de la prueba. En esta escala no hacen nada.
- **Niveles de las ruedas:** Prueba de resistencia: sin prueba, corta, media maratón, maratón, ultra · Bebida el día de la prueba: nada, poco, según la sed, algo de más, de más · Calor: fresco, templado, calor, calor húmedo

## Aviso de corrección rápida (fase N6c)

- **Corrección demasiado rápida** (riesgo; natremia de partida ↓↓ y subida de 0,4 o más): En 24 horas la natremia ha subido el equivalente a unos 8 mmol/L o más desde una hiponatremia crónica con la natremia muy baja. La célula del cerebro había soltado osmolitos y no los recupera en horas: se encoge por debajo de su tamaño normal. Riesgo de desmielinización osmótica. Las guías ponen el límite en unos 10 mmol/L en las primeras 24 horas, y en 8 si el riesgo es alto; el objetivo es quedarse por debajo. Si se ha pasado, la natremia se puede volver a bajar: mira la ficha de la desmopresina.
- **La célula del cerebro se encoge** (precaucion; natremia de partida ↓ o ↓↓): La célula del cerebro, adaptada a la hiponatremia crónica, se encoge por debajo de su tamaño normal al subir la natremia: es lo que hace daño cuando se corrige demasiado deprisa. Si la subida no llega al límite o la natremia de partida era poco baja, el riesgo de desmielinización es menor. Las guías ponen el límite en unos 10 mmol/L en las primeras 24 horas, y en 8 si el riesgo es alto.

## Aviso de hiponatremia del ejercicio (fase N7c)

- **Hiponatremia del ejercicio** (en «Horas», con la prueba y la natremia de partida «=», si la natremia sale «↓» o menos): Ha entrado más agua de la que se pierde y el riñón no elimina el exceso, porque la ADH del esfuerzo no se frena del todo: las células del cerebro se hinchan. Los síntomas son vagos (sensación de hinchazón, vómitos, dolor de cabeza, confusión), pueden empezar horas después de la meta y se confunden con los del golpe de calor: solo un análisis la confirma. No se trata bebiendo: el agua, las bebidas deportivas y el suero salino 0,9 % aumentan la sobrecarga. Si es leve, se trata dejando de beber. Con confusión u otros síntomas del cerebro es una urgencia: salino al 3 % en bolos.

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
