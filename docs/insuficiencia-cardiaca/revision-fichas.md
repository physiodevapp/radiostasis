# Revisión de los textos del tema: Insuficiencia cardíaca

Documento generado con `npm run revision-fichas -- insuficiencia-cardiaca` a partir de `src/temas/insuficiencia-cardiaca/fichas.ts`, `src/temas/insuficiencia-cardiaca/vista.ts` («Qué mirar», textos de la vista y de la interfaz), `src/temas/insuficiencia-cardiaca/casos.ts` (notas) y `src/app/animaciones.ts` (pasos). No lo edites a mano: corrige los datos y vuelve a generarlo.

## Estado

**Revisados por Fable 5.2** (`docs/insuficiencia-cardiaca/revision-ic5-fable.md`): F1–F3, V1–V14 y T1–T52, con la ficha del perfil hemodinámico (apartado 5) y las decisiones P1–P10. Aprobada por Edu el 27 nov 2026 con las opciones principales y aplicada ese día (fase IC5b). Fuentes nuevas: 29206701, 19781426, 28602367, 38704338 y una frase más de 12767667, cotejadas.

## Causas

### C1 · Daño del miocardio

**Qué es.** Pérdida de músculo que se contrae. Junta el infarto, que es la causa más frecuente de insuficiencia con la FEVI baja, y la miocardiopatía dilatada: un ventrículo dilatado que se contrae mal sin una válvula ni unas coronarias que lo expliquen.

**Qué hace.** Baja la contractilidad: el ventrículo se vacía peor, cae el gasto y lo que no sale sube la presión de llenado. El simpático lo sostiene en minutos, el riñón retiene en días y, mantenidas, esas mismas hormonas remodelan el ventrículo: se dilata, se vuelve fibroso y se contrae aún peor.

**En este caso**

- Caso 1 (El corazón que falla de golpe): En minutos: cae el gasto, sube la presión de llenado y el simpático cierra las arterias y las venas. La presión arterial media se sostiene («=»). El volumen aún no ha cambiado.
- Caso 2 (La compensación): En días: el riñón ha retenido sodio y agua. El ventrículo se llena más, pero el gasto apenas se recupera: el precio es la congestión.
- Caso 3 (El remodelado (insuficiencia con FE reducida, descompensada)): En estado estable: el remodelado dilata el ventrículo y lo vuelve fibroso. No equilibra: el agua y el sodio llegan al tope del simulador.
- Caso 4 (Insuficiencia con FE reducida leve, compensada): Con menos daño, algo más de volumen basta para recuperar el gasto. Queda congestión (presión de llenado «↑»): compensada, no curada.
- Caso 11 (Descompensación por sal): El mismo daño leve que en el caso 4, pero con la sal alta: para excretarla, el cuerpo acumula sodio hasta el tope del simulador. Se descompensa.
- Caso 12 (Síndrome cardiorrenal): El daño leve del caso 4 junto a la enfermedad renal: se suman la retención del riñón y la del corazón.

> ⚠ Un error frecuente es pensar que la respuesta neurohormonal es el problema. Al principio compensa: sostiene la presión y el gasto. Mantenida, daña. Compara los casos 1, 2 y 3.

### C2 · Hipertensión mantenida

**Qué es.** La presión arterial alta durante años. Aquí es una causa: una resistencia alta mantenida. Por qué sube la presión lo explica el simulador «Tensión arterial».

**Qué hace.** Sube la poscarga: el ventrículo tiene que apretar más para sacar la sangre. Con los años la pared se engrosa y se vuelve rígida. Se contrae bien, pero para llenarse necesita más presión: es la insuficiencia con FE conservada.

**En este caso**

- Caso 5 (Hipertensión mantenida: FE conservada): Pared gruesa y rígida, ventrículo de tamaño normal y FEVI normal. La presión de llenado y el NT-proBNP están muy altos. El gasto baja poco, pero el perfil sale frío.
- Caso 6 (FE conservada en el mayor): Con la edad, la rigidez se suma: la misma lección con menos hipertensión.
- Caso 9 (Fibrilación auricular en un ventrículo rígido): Prepara el ventrículo rígido sobre el que la fibrilación dispara la presión de llenado.

> ⚠ Hipertensión y estenosis aórtica sobrecargan el ventrículo de la misma forma (tiene que apretar más) y las dos lo vuelven rígido. Pero la estenosis no sube la presión arterial: el obstáculo está antes de las arterias. Compara los casos 5 y 7.

### C3 · Estenosis aórtica

**Qué es.** La válvula aórtica se estrecha y no se abre del todo. En la vista, los velos se abren menos y el chorro es estrecho.

**Qué hace.** El ventrículo tiene que apretar mucho más para sacar la sangre por la válvula: sube mucho la poscarga. Se engrosa y se vuelve rígido como en la hipertensión, y sube la presión de llenado. Pero detrás de la válvula la presión de las arterias no sube.

**En este caso**

- Caso 7 (Estenosis aórtica): Poscarga muy alta, pared gruesa y presión de llenado muy alta. La presión arterial y la resistencia quedan normales: compara con el caso 5.

### C4 · Fibrilación auricular rápida

**Qué es.** La aurícula deja de contraerse: tiembla sin orden y el ventrículo late deprisa e irregular. En la vista, la aurícula tiene el borde dentado y la tira de ritmo no tiene onda P.

**Qué hace.** El ventrículo pierde el empujón de la aurícula, que en un corazón sano puede dar hasta un 30 % del gasto, y la frecuencia alta acorta el llenado. La presión de llenado sube. Un corazón sano lo tolera. En un ventrículo rígido, que ya tiene la presión de llenado alta y depende más de la aurícula, se suma y puede descompensarlo. Mantenida semanas, la frecuencia alta debilita el ventrículo.

**En este caso**

- Caso 8 (Fibrilación auricular rápida en un corazón sano): En minutos, en un corazón sano: la presión de llenado sube algo y el gasto apenas baja.
- Caso 9 (Fibrilación auricular en un ventrículo rígido): Se suma a la rigidez: la presión de llenado pasa de «↑» (caso 8) a «↑↑» y el gasto baja. Compara con el caso 8 y con el 6, que es el mismo ventrículo sin fibrilación.
- Caso 10 (Taquimiocardiopatía): Mantenida, baja la contractilidad y la FEVI: es la taquimiocardiopatía. Al controlar la frecuencia o el ritmo, se recupera.

> ⚠ Sube el NT-proBNP aunque el ventrículo esté bien: no todo NT-proBNP alto es insuficiencia cardíaca.
>
> Límite del simulador: no ve el riesgo de embolia ni la dilatación de la taquimiocardiopatía.

### C5 · Ingesta de sal

**Qué es.** Cuánta sal (cloruro sódico) se toma con la dieta. Hacia la izquierda, dieta baja en sal.

**Qué hace.** La sal aumenta el sodio del cuerpo y, con él, el volumen extracelular. Un corazón sano sube el gasto, las arterias se llenan y el riñón la excreta. Un corazón enfermo necesita acumular mucho más sodio y volumen para excretar lo mismo: sube la presión de llenado.

**En este caso**

- Caso 11 (Descompensación por sal): El sodio urinario sale «↑↑», como en el caso 13: en estado estable sale la sal que entra. Pero para lograrlo el sodio del cuerpo llega al tope del simulador: el ventrículo se llena mucho, sube la congestión y aparecen edemas.
- Caso 13 (Control: sal alta en un corazón sano): En el corazón sano, el gasto sube y el riñón excreta la sal: el sodio urinario sube mucho, el sodio del cuerpo sube poco y la presión de llenado casi no cambia.

> ⚠ Gírala hasta «baja» sin otra causa: falta volumen, baja algo el gasto y, en estado estable, el perfil sale «seco y frío» por poco. Es el único perfil de este tema sin caso propio.

### C6 · Edad

**Qué es.** Hacia la derecha, persona mayor.

**Qué hace.** Con los años el ventrículo se vuelve algo más rígido. Sola no da insuficiencia, pero suma su rigidez a la de la hipertensión y hace que la fibrilación auricular se tolere peor.

**En este caso**

- Caso 6 (FE conservada en el mayor): Suma rigidez a la de la hipertensión: la mayoría de los mayores con insuficiencia tienen la FE conservada.
- Caso 9 (Fibrilación auricular en un ventrículo rígido): Junto a la hipertensión, deja el ventrículo rígido sobre el que actúa la fibrilación.
- Caso 15 (Control: edad sola): Sola, la presión de llenado se queda en «=», cerca de «↑»: la edad no es una enfermedad, pero deja menos margen.

> ⚠ En personas sanas los péptidos natriuréticos suben algo con la edad: un NT-proBNP algo alto en un mayor no basta para hablar de insuficiencia.

### C7 · Enfermedad renal

**Qué es.** Enfermedad renal crónica: los riñones filtran menos.

**Qué hace.** Baja la TFG: suben la creatinina y el potasio. Al riñón le cuesta más eliminar sodio y agua: sola apenas se nota, pero se suma a la retención del corazón enfermo. El NT-proBNP se elimina por el riñón: sube aunque el corazón esté bien.

**En este caso**

- Caso 12 (Síndrome cardiorrenal): Junto al daño del corazón, empeora la congestión (presión de llenado de «↑» a «↑↑») y la creatinina sube mucho. Es el síndrome cardiorrenal.
- Caso 14 (Control: enfermedad renal sola): Sola, el NT-proBNP sube sin insuficiencia cardíaca. Mira la creatinina antes de leer el NT-proBNP.

## Mecanismos

### M1 · Contractilidad

**Qué es.** La fuerza con que se contrae el músculo del ventrículo, sin contar lo lleno que está ni la carga que tiene delante.

**Qué hace.** Más contractilidad, más volumen sale en cada latido: sube el gasto y la FEVI. La baja el daño del miocardio y, a la larga, el remodelado; la sube el simpático.

**En este caso**

- Caso 1 (El corazón que falla de golpe): Muy baja: es el daño. El simpático la sostiene un poco.
- Caso 3 (El remodelado (insuficiencia con FE reducida, descompensada)): Sigue en «↓↓»: el remodelado empeora el músculo, aunque la flecha ya no puede bajar más.
- Caso 10 (Taquimiocardiopatía): Baja con la frecuencia alta mantenida.

### M2 · Frecuencia cardíaca

**Qué es.** Los latidos por minuto.

**Qué hace.** Sube el gasto mientras hay tiempo para llenar el ventrículo. Muy alta acorta la diástole: el ventrículo se llena peor y sube la presión de llenado. La sube el simpático y, mucho, la fibrilación auricular.

**En este caso**

- Caso 1 (El corazón que falla de golpe): Sube con el simpático: es la primera compensación.
- Caso 8 (Fibrilación auricular rápida en un corazón sano): Muy alta e irregular: la fibrilación.

### M3 · Precarga (volumen al final de la diástole)

**Qué es.** Lo lleno que está el ventrículo cuando empieza a contraerse (su volumen al final de la diástole). Estira el músculo: más llenado, más fuerza en el latido (Frank-Starling). En la vista, es el tamaño de la cavidad.

**Qué hace.** Con el corazón sano, llenarse más devuelve mucho gasto. Con el dañado la curva es más baja y más plana: se llena mucho para sacar poco, y lo que no sale sube la presión de llenado. La suben el volumen extracelular, el simpático (cierra las venas) y el remodelado; la bajan la rigidez, la frecuencia alta y la fibrilación.

**Animación:** frankStarling

**En este caso**

- Caso 2 (La compensación): Muy alta: el riñón ha retenido volumen. Aun así el gasto apenas sube.
- Caso 3 (El remodelado (insuficiencia con FE reducida, descompensada)): Muy alta: el ventrículo dilatado del remodelado.
- Caso 5 (Hipertensión mantenida: FE conservada): Normal o algo baja: el ventrículo rígido no se dilata, aunque la presión de llenado esté muy alta.
- Caso 13 (Control: sal alta en un corazón sano): Sube algo con la sal, y el corazón sano saca más gasto.

> ⚠ Un error frecuente es pensar que más volumen da siempre más gasto. En el corazón que falla el mecanismo de Frank-Starling se conserva, pero el ventrículo ya trabaja lleno: se agota la reserva de precarga y más volumen da sobre todo congestión.

### M4 · Poscarga

**Qué es.** La tensión que tiene que hacer la pared para sacar la sangre. Depende de la presión arterial y, mucho, de lo que abre la válvula aórtica.

**Qué hace.** Más poscarga, menos sale en cada latido: baja el gasto y algo la FEVI. Mantenida, engrosa y endurece la pared. Con el músculo dañado, aunque suba poco, el ventrículo ya no la puede vencer.

**En este caso**

- Caso 5 (Hipertensión mantenida: FE conservada): Sube poco. Lo que más cambia es la pared, que se vuelve rígida.
- Caso 7 (Estenosis aórtica): Muy alta: la válvula estrecha.

### M5 · Rigidez del ventrículo (función diastólica)

**Qué es.** Lo que cuesta llenar el ventrículo (la función diastólica). En la vista, el grosor de la pared.

**Qué hace.** Un ventrículo rígido necesita más presión para llenarse: sube la presión de llenado sin que crezca. La suben la presión alta mantenida, la estenosis aórtica, la edad y, algo, el remodelado.

**En este caso**

- Caso 5 (Hipertensión mantenida: FE conservada): Muy alta: la hipertensión de años. Es la base de la FE conservada.
- Caso 7 (Estenosis aórtica): Muy alta: la estenosis.
- Caso 9 (Fibrilación auricular en un ventrículo rígido): Muy alta: la edad y la hipertensión. A ella se suma la fibrilación.

> ⚠ En la FE conservada la presión de la aurícula puede ser normal en reposo y subir con el esfuerzo: la disnea al caminar no es solo falta de forma. El ejercicio supervisado mejora la capacidad funcional.

### M6 · Remodelado del ventrículo (dilatación y fibrosis)

**Qué es.** El cambio de forma y estructura del ventrículo: se dilata y se llena de fibrosis. En la vista, la trama clara de la pared.

**Qué hace.** Solo se mueve en estado estable. Lo mueven la angiotensina II, la actividad mineralocorticoide y el simpático mantenidos. Al principio la dilatación devuelve algo de gasto; después baja la contractilidad y la FEVI: es el círculo vicioso de la FE reducida.

**En este caso**

- Caso 3 (El remodelado (insuficiencia con FE reducida, descompensada)): Muy alto: el ventrículo dilatado y fibroso.
- Caso 4 (Insuficiencia con FE reducida leve, compensada): Algo alto, sin el círculo vicioso: las neurohormonas casi están en reposo.

> ⚠ Es lo que frenan varios fármacos de la insuficiencia con FE reducida.

### M7 · Péptidos natriuréticos (BNP y ANP)

**Qué es.** Hormonas que liberan la aurícula (ANP) y el ventrículo (BNP) cuando se estiran.

**Qué hace.** Son el contrapeso propio del cuerpo: dilatan los vasos, hacen eliminar sodio y frenan la renina, la aldosterona y el simpático. En la insuficiencia están altos, pero no bastan.

> ⚠ Límite del simulador: en la insuficiencia descompensada el riñón les responde menos, y el modelo no lo distingue.

### M8 · Actividad simpática

**Qué es.** La actividad del sistema nervioso simpático.

**Qué hace.** Es la primera respuesta a la caída del gasto: sube la frecuencia y la contractilidad, cierra las arterias para sostener la presión y cierra las venas, que mandan más sangre al corazón. También estimula la renina. Mantenido, daña el músculo.

**En este caso**

- Caso 1 (El corazón que falla de golpe): Sube en minutos: sostiene la presión y, al cerrar las venas, llena el ventrículo sin que cambie el volumen.
- Caso 3 (El remodelado (insuficiencia con FE reducida, descompensada)): Muy alto y mantenido: contribuye al remodelado.

> ⚠ Un error frecuente es pensar que, si hay congestión, es que se ha ganado líquido. No siempre: el simpático cierra las venas y pasa sangre al tórax. Más de la mitad de los ingresos por insuficiencia descompensada llegan sin aumento de peso.

### M9 · Renina

**Qué es.** Enzima del riñón que pone en marcha el sistema renina-angiotensina-aldosterona.

**Qué hace.** Se libera cuando las arterias están poco llenas y llega poca sangre al riñón, y con el simpático. Pone en marcha la formación de angiotensina II, que estimula la aldosterona.

**Animación:** renina

**En este caso**

- Caso 2 (La compensación): Muy alta: con el gasto bajo, el riñón «cree» que falta volumen.
- Caso 13 (Control: sal alta en un corazón sano): Baja: con la sal alta, las arterias están bien llenas.

### M10 · Angiotensina II

**Qué es.** Hormona que se forma a partir del angiotensinógeno, por la acción de la renina y de la enzima convertidora.

**Qué hace.** Contrae las arteriolas, estimula la aldosterona y hace reabsorber sodio. Mantenida, favorece el remodelado y la fibrosis del ventrículo.

### M11 · Aldosterona

**Qué es.** Hormona de la corteza suprarrenal. La estimulan la angiotensina II y el potasio alto.

**Qué hace.** Hace reabsorber sodio en el túbulo distal y el colector, y perder potasio. Tarda de horas a días.

**Animación:** aldosterona

**En este caso**

- Caso 2 (La compensación): Muy alta: el riñón retiene sodio.

### M12 · Actividad mineralocorticoide

**Qué es.** Cuánto se activa el receptor de la aldosterona.

**Qué hace.** Más actividad: más sodio reabsorbido y más potasio perdido en el riñón. En el corazón, favorece la fibrosis.

### M13 · ADH (vasopresina)

**Qué es.** Hormona antidiurética (vasopresina). La libera la hipófisis cuando sube la osmolaridad o cuando las arterias están poco llenas.

**Qué hace.** Recupera agua en el colector del riñón: concentra la orina y baja la diuresis. En la insuficiencia sale aunque la natremia sea baja, porque la libera el poco llenado de las arterias: el agua se queda y la natremia baja.

**Animación:** adh

**En este caso**

- Caso 3 (El remodelado (insuficiencia con FE reducida, descompensada)): Alta con la natremia baja: es ADH no osmótica.

### M14 · Sed

**Qué es.** Las ganas de beber.

**Qué hace.** Aparece cuando sube la osmolaridad y cuando las arterias están poco llenas. Lo que se bebe se queda si el riñón retiene agua.

> ⚠ En la insuficiencia cardíaca la sed aumenta con la propia enfermedad, con los fármacos, con la restricción de líquidos y con la ansiedad.

### M15 · Osmolaridad plasmática efectiva (tonicidad)

**Qué es.** La concentración de los solutos que mueven agua entre las células y el plasma (tonicidad). Sobre todo, el sodio.

**Qué hace.** Cuando sube se libera ADH y aparece la sed; cuando baja, se frenan. En la insuficiencia baja con la natremia.

### M16 · Volumen circulante efectivo

**Qué es.** Lo bien llenas que están las arterias: lo que notan los barorreceptores y el riñón. En este tema sale del gasto cardíaco y de la resistencia, no del volumen extracelular.

**Qué hace.** Cuando baja, se activan el simpático, la renina y la aldosterona, sube la ADH y aparece la sed: el riñón retiene sodio y agua. El volumen retenido solo llena las arterias si el corazón lo saca.

**En este caso**

- Caso 2 (La compensación): Bajo aunque el volumen extracelular suba: lo retenido se queda detrás del corazón.
- Caso 13 (Control: sal alta en un corazón sano): Sube: el corazón sano saca el volumen de más y las arterias se llenan.

> ⚠ Un error frecuente: «si sobra líquido, el riñón debería eliminarlo». En la insuficiencia el líquido sobra en las venas, el pulmón y los tejidos, pero las arterias están poco llenas porque el gasto es bajo: el riñón retiene.

### M17 · Perfusión renal

**Qué es.** La sangre que llega al riñón.

**Qué hace.** Baja cuando las arterias están poco llenas: los vasos del riñón se contraen. Entonces sube la renina y baja la filtración.

### M18 · Tasa de filtración glomerular (TFG)

**Qué es.** Tasa de filtración glomerular: cuánto plasma filtran los riñones por minuto.

**Qué hace.** Baja con poca perfusión renal, con la congestión de las venas del riñón y con la enfermedad renal. Si baja bastante, sube la creatinina.

### M19 · Reabsorción tubular de Na

**Qué es.** Sodio que el túbulo devuelve a la sangre.

**Qué hace.** Sube con la aldosterona, la angiotensina II y el simpático; los péptidos natriuréticos la frenan. Más reabsorción, menos sodio en la orina y más volumen.

### M20 · Reabsorción de agua

**Qué es.** Agua que el túbulo colector devuelve a la sangre cuando hay ADH.

**Qué hace.** Recupera agua sin solutos: diluye el plasma, concentra la orina y baja la diuresis.

### M21 · Diuresis

**Qué es.** Cuánta orina se produce.

**Qué hace.** Baja con la ADH y cuando el riñón retiene sodio. En días, en la insuficiencia, se orina menos de lo que se bebe: es la retención.

> ⚠ En estado estable, si el cuerpo equilibra, sale tanta agua como entra: una diuresis «=» no dice que el riñón esté bien. Mira el volumen extracelular y la natremia. En el caso 3 no equilibra y la diuresis sigue en «↓».

## Salidas

### S1 · Agua corporal total

**Qué es.** El agua de todo el cuerpo: dos tercios dentro de las células y un tercio fuera.

**Qué hace.** Sube con lo que se bebe y baja con la orina. Si sube más que el sodio, baja la natremia.

### S2 · Sodio corporal

**Qué es.** La cantidad de sodio del cuerpo. La mayor parte está fuera de las células.

**Qué hace.** Sube con la sal y baja con el sodio de la orina. Decide el volumen extracelular: los edemas.

### S3 · Volumen extracelular

**Qué es.** El líquido fuera de las células: el plasma y el líquido entre las células. En la vista, el edema de los tobillos.

**Qué hace.** Sigue sobre todo al sodio del cuerpo. En la insuficiencia sube con lo que retiene el riñón: llena el ventrículo y, cuando sobra, da edemas.

**En este caso**

- Caso 1 (El corazón que falla de golpe): Aún no cambia: la congestión de minutos no es líquido ganado.
- Caso 3 (El remodelado (insuficiencia con FE reducida, descompensada)): Muy alto: edemas marcados.

### S4 · Gasto cardíaco (GC)

**Qué es.** La sangre que saca el ventrículo por minuto. En la vista, el chorro de la válvula aórtica. En el perfil hemodinámico, la perfusión: «frío» es el gasto bajo.

**Qué hace.** Sale de la frecuencia, la contractilidad y la precarga, y baja con la poscarga. Llena las arterias: si baja, el riñón y los barorreceptores reaccionan como si faltara volumen.

**En este caso**

- Caso 1 (El corazón que falla de golpe): Muy bajo: es el daño.
- Caso 4 (Insuficiencia con FE reducida leve, compensada): Casi normal: el volumen de más lo ha recuperado.
- Caso 5 (Hipertensión mantenida: FE conservada): Baja poco, pero pasa el corte y el perfil sale frío. Es un límite del simulador: en la clínica, en reposo, la FE conservada suele estar «húmeda y caliente».
- Caso 6 (FE conservada en el mayor): Baja poco, pero pasa el corte y el perfil sale frío. Es un límite del simulador: en la clínica, en reposo, la FE conservada suele estar «húmeda y caliente».

> ⚠ Un gasto bajo no se ve en la presión arterial: mira el caso 1.

### S5 · Presión de llenado izquierda (congestión pulmonar)

**Qué es.** La presión en el ventrículo y la aurícula izquierdos al llenarse: la congestión del pulmón. En la vista, la aurícula que se tensa y los alvéolos que se mojan. En el perfil hemodinámico, «húmedo».

**Qué hace.** La sube el ventrículo que se vacía mal (lo que no sale se queda dentro), el que no se deja llenar (la rigidez), la fibrilación y el volumen de más. Pasa hacia atrás al pulmón: falta el aire. Con poco volumen de más casi no sube; desde ahí, mucho.

**En este caso**

- Caso 1 (El corazón que falla de golpe): Sube en minutos sin que cambie el volumen: húmedo y frío.
- Caso 5 (Hipertensión mantenida: FE conservada): Muy alta con el ventrículo de tamaño normal: el problema es que no se deja llenar.
- Caso 9 (Fibrilación auricular en un ventrículo rígido): Muy alta: la fibrilación se suma a la rigidez.
- Caso 15 (Control: edad sola): Se queda en «=», cerca de húmedo.

> ⚠ Un error frecuente es pensar que la congestión empieza con los síntomas. La presión de llenado sube días o semanas antes.

### S6 · Presión venosa (congestión sistémica)

**Qué es.** La presión en las venas grandes: la congestión del resto del cuerpo. En la vista, la columna de la yugular.

**Qué hace.** Sube con la presión de llenado izquierda, que pasa por el pulmón al corazón derecho, y con el volumen extracelular. Congestiona el hígado, el riñón y las piernas.

**En este caso**

- Caso 2 (La compensación): Sube, pero menos que la presión de llenado: en días la congestión del cuerpo aún se está formando.
- Caso 11 (Descompensación por sal): Muy alta: el volumen acumulado con la sal.

### S7 · Resistencia vascular periférica (RVP)

**Qué es.** Lo que cuesta que la sangre pase por las arterias pequeñas. En la vista, el calibre de las arterias.

**Qué hace.** La suben el simpático, la angiotensina II, la ADH y la hipertensión mantenida; la bajan los péptidos. En la insuficiencia sube para sostener la presión con un gasto bajo.

**En este caso**

- Caso 1 (El corazón que falla de golpe): Sube: las arterias se cierran y la presión arterial se sostiene.
- Caso 7 (Estenosis aórtica): Normal: compara con la hipertensión (caso 5).

### S8 · Presión sistólica (PAS)

**Qué es.** La presión máxima en las arterias, en cada latido.

**Qué hace.** Sube con el gasto (lo que sale en cada latido) y con la resistencia.

### S9 · Presión diastólica (PAD)

**Qué es.** La presión mínima en las arterias, entre latido y latido.

**Qué hace.** Sigue sobre todo a la resistencia de las arterias pequeñas.

### S10 · Presión arterial media (PAM)

**Qué es.** La presión media en las arterias: la que mueve la sangre por los órganos.

**Qué hace.** Sale del gasto por la resistencia. En la insuficiencia se sostiene porque la resistencia sube cuando cae el gasto.

**En este caso**

- Caso 1 (El corazón que falla de golpe): Se queda en «=»: la resistencia sube lo que baja el gasto.
- Caso 5 (Hipertensión mantenida: FE conservada): Alta: es la hipertensión.
- Caso 7 (Estenosis aórtica): Normal: el obstáculo está antes de las arterias.

> ⚠ Un error frecuente es pensar que bajo gasto es presión baja. La vasoconstricción sostiene la presión, y la hipotensión es tardía: una presión normal no descarta un gasto bajo.

## Analítica

### A1 · NT-proBNP

**Qué es.** Fragmento sin acción que el ventrículo libera junto con el BNP cuando se estira. Se mide en sangre.

**Qué hace.** Sigue a la presión de llenado y a los péptidos. Se elimina sobre todo por el riñón: sube también cuando baja la filtración.

**En este caso**

- Caso 5 (Hipertensión mantenida: FE conservada): Muy alto con la FEVI normal: insuficiencia con FE conservada.
- Caso 14 (Control: enfermedad renal sola): Sube sin insuficiencia: la enfermedad renal.

> ⚠ Un error frecuente: «NT-proBNP alto es insuficiencia cardíaca». Sube también con la enfermedad renal y con la fibrilación auricular, y algo con la edad. Antes de leerlo, mira la creatinina.

### A2 · Fracción de eyección (FEVI)

**Qué es.** Fracción de eyección del ventrículo izquierdo: la parte de su volumen que saca en cada latido. Se mide con la ecografía. En la vista, la banda entre la línea continua y la ámbar.

**Qué hace.** Sigue a la contractilidad y baja algo con la poscarga. Por convenio, FE reducida hasta el 40 % y conservada desde el 50 %.

**En este caso**

- Caso 3 (El remodelado (insuficiencia con FE reducida, descompensada)): Muy baja: FE reducida.
- Caso 5 (Hipertensión mantenida: FE conservada): Normal, con congestión: FE conservada.

> ⚠ Un error frecuente: «FEVI normal es un corazón sano». La FEVI mide el vaciado, no el llenado: casi la mitad de las personas con insuficiencia cardíaca tienen la FEVI normal, con un ventrículo rígido.

### A3 · Natremia

**Qué es.** La concentración de sodio en el plasma.

**Qué hace.** Baja si el agua sube más que el sodio. En la insuficiencia baja por dilución: la ADH no osmótica retiene agua.

**En este caso**

- Caso 3 (El remodelado (insuficiencia con FE reducida, descompensada)): Baja aunque el sodio del cuerpo esté al tope: sobra sodio y sobra más agua.

> ⚠ Un error frecuente: «hiponatremia en la insuficiencia es falta de sodio». Sobra sodio y sobra más agua: es dilucional, por la ADH no osmótica.

### A4 · Creatinina plasmática

**Qué es.** Producto del músculo que se elimina casi solo por filtración.

**Qué hace.** Sube cuando la filtración baja bastante: con la enfermedad renal y, en la insuficiencia, con el gasto bajo y con la congestión de las venas del riñón.

**En este caso**

- Caso 12 (Síndrome cardiorrenal): Muy alta: sobre todo por el riñón enfermo. Es casi la del caso 14.

> ⚠ Un error frecuente: «la creatinina sube solo por el bajo gasto». En la insuficiencia descompensada pesa más la congestión de las venas del riñón. Límite del simulador: aquí las dos bajan la filtración, pero pesa más la poca perfusión.

### A5 · Potasio plasmático

**Qué es.** El potasio en sangre.

**Qué hace.** Baja con la aldosterona y sube si cae mucho la filtración. Importa con los fármacos de la insuficiencia.

**En este caso**

- Caso 3 (El remodelado (insuficiencia con FE reducida, descompensada)): Sube aunque la aldosterona esté muy alta: la filtración ha caído mucho.
- Caso 14 (Control: enfermedad renal sola): Sube: el riñón filtra menos.

### A6 · Sodio urinario

**Qué es.** La concentración de sodio en la orina.

**Qué hace.** Baja cuando el riñón retiene sodio y sube cuando lo excreta. Sirve para ver si un diurético hace efecto.

**En este caso**

- Caso 2 (La compensación): Baja: el riñón retiene.
- Caso 11 (Descompensación por sal): «↑↑», como en el caso 13: la sal sale. Lo que cambia es el sodio que ha tenido que acumular el cuerpo.
- Caso 13 (Control: sal alta en un corazón sano): Muy alto: el corazón sano excreta la sal.

## Ficha del indicador principal

### Perfil hemodinámico

*Indicador principal · se lee solo.* La abren el indicador y «perfil hemodinámico».

**Qué es.** Una forma de ordenar la insuficiencia cardíaca con dos preguntas. ¿Hay congestión? Húmedo o seco. ¿Llega bastante sangre a los tejidos? Caliente o frío. Salen cuatro perfiles.

**Cómo se lee aquí.** El punto va a la derecha cuando sube la presión de llenado y hacia abajo cuando cae el gasto. «Húmedo» empieza donde la presión de llenado pasa a «↑»; «frío», donde el gasto pasa a «↓». En la franja rayada el punto está junto a un corte y la etiqueta añade «cerca de…». Las letras M y D marcan dónde estaba el punto, con las mismas causas, en minutos y en días.

**En la clínica.** No se mide con un catéter: se estima explorando al paciente, buscando signos de congestión y de poca perfusión.

**Se lee con:** Presión de llenado izquierda (congestión pulmonar) (Congestión: el eje horizontal (húmedo o seco)) · Gasto cardíaco (GC) (Perfusión: el eje vertical (caliente o frío))

> ⚠ Límite del simulador: el corte de «frío» es la flecha «↓» del gasto. En la FE conservada (casos 5 y 6) el gasto baja poco y el punto cae en «frío» por poco; en la clínica, en reposo, suele ser «húmedo y caliente». Un perfil «caliente» tampoco es un corazón sano: mira el caso 4.

## Qué mirar en cada caso

### 1 · El corazón que falla de golpe

**Qué mirar.** Mira el ventrículo: la banda ámbar es estrecha (FEVI ↓↓) y cae el gasto. Lo que no sale se queda dentro: la aurícula se tensa y el pulmón empieza a mojarse. El perfil sale húmedo y frío. La presión arterial media no baja: las arterias se cierran (resistencia ↑). El volumen extracelular aún no ha cambiado: la congestión llega sin ganar líquido. Cambia a «Días».

**La fisiología.** El ventrículo dañado expulsa menos sangre en cada latido: cae el gasto y lo que no sale se queda dentro y sube la presión de llenado. El simpático sube la frecuencia y cierra las arterias y las venas: sostiene la presión y manda más sangre al corazón. Todavía no ha cambiado el volumen.

### 2 · La compensación

**Qué mirar.** Las mismas causas que el caso 1, días después. El riñón recibe menos sangre y retiene: renina y aldosterona ↑↑, sodio urinario ↓, diuresis ↓. El volumen extracelular sube y el ventrículo se llena más (precarga ↑↑), pero se vacía igual de poco: el gasto apenas se recupera. Lo retenido se queda en la aurícula y el pulmón, y la natremia empieza a bajar. Mira la estela del perfil: de minutos (M) a días el punto se va a la derecha, no hacia arriba.

**La fisiología.** El riñón recibe menos sangre y «cree» que falta volumen: retiene sodio y agua. El volumen de más llena el ventrículo (precarga) y, por Frank-Starling, devuelve algo de gasto; con tanto daño, poco. El precio es la congestión.

### 3 · El remodelado (insuficiencia con FE reducida, descompensada)

**Qué mirar.** El estado estable del mismo daño. Las hormonas, mantenidas, remodelan el ventrículo: la trama de fibrosis llena la pared, se dilata aún más y se contrae peor. No equilibra: el agua y el sodio llegan al tope del simulador y la diuresis sigue baja. Es la insuficiencia descompensada: edemas marcados, yugular alta, natremia baja por dilución y creatinina alta. Compara con el caso 4.

**La fisiología.** Las hormonas que sostenían el gasto, mantenidas, dañan el músculo: el ventrículo se dilata, se vuelve fibroso y se contrae aún peor. Es el círculo vicioso de la insuficiencia con FE reducida.

### 4 · Insuficiencia con FE reducida leve, compensada

**Qué mirar.** Con menos daño, algo más de volumen basta: el gasto vuelve casi a lo normal y las neurohormonas quedan casi en reposo. El perfil sale húmedo y caliente: la presión de llenado y el NT-proBNP siguen altos (↑). Compensada no es curada.

**La fisiología.** Con poco daño, un poco más de volumen basta para que el corazón recupere el gasto. La presión de llenado y el NT-proBNP quedan altos: la insuficiencia está compensada, no curada.

### 5 · Hipertensión mantenida: FE conservada

**Qué mirar.** La pared es gruesa y el ventrículo no es mayor de lo normal: se vacía bien (FEVI =), pero para llenarse necesita más presión. La aurícula está tensa y el pulmón, mojado. NT-proBNP ↑↑ con la FEVI normal: es la insuficiencia con FE conservada. El gasto baja poco, pero el perfil sale frío: en la clínica suele ser «húmedo y caliente». Cambia a «Días»: la presión arterial ya está alta y aún no hay rigidez ni congestión; tarda años. Compara con el caso 3: congestión parecida, ventrículo muy distinto.

**La fisiología.** La presión alta mantenida engrosa la pared del ventrículo, que se vuelve rígida. Se contrae bien (FEVI normal), pero para llenarse necesita más presión: es la insuficiencia con FE conservada.

### 6 · FE conservada en el mayor

**Qué mirar.** La edad añade rigidez a la de la hipertensión: con menos hipertensión que en el caso 5, casi la misma congestión (presión de llenado ↑↑). Pared gruesa, ventrículo de tamaño normal y FEVI normal. El perfil sale frío por poco, como en el caso 5.

**La fisiología.** La edad añade rigidez a la de la hipertensión. El ventrículo se contrae bien y no es mayor de lo normal, pero para llenarse necesita más presión: la FEVI es normal y aun así hay congestión. La mayoría de los mayores con insuficiencia cardíaca tienen la FE conservada.

### 7 · Estenosis aórtica

**Qué mirar.** La válvula aórtica está estrecha: el chorro es estrecho, pero casi igual de largo (gasto =). La pared se engrosa como en la hipertensión, pero las arterias tienen calibre normal y la presión arterial no sube: el obstáculo está antes de ellas. La presión de llenado y el NT-proBNP están muy altos y la FEVI baja algo. Compara con el caso 5.

**La fisiología.** La válvula estrecha obliga al ventrículo a apretar más para sacar la sangre. Se engrosa como en la hipertensión y se llena más para compensar, pero la presión de las arterias no sube: el obstáculo está antes de ellas.

### 8 · Fibrilación auricular rápida en un corazón sano

**Qué mirar.** En minutos, un corazón sano con fibrilación. La aurícula tiene el borde dentado y no se contrae; la tira de ritmo es irregular y sin onda P. El ventrículo se llena algo menos, la presión de llenado sube y el gasto apenas baja: el perfil sale húmedo y caliente, cerca de frío. Compara con el caso 9.

**La fisiología.** En la fibrilación la aurícula no se contrae y el ventrículo late deprisa e irregular: se llena menos. Un corazón sano lo tolera; el gasto apenas baja.

### 9 · Fibrilación auricular en un ventrículo rígido

**Qué mirar.** La misma fibrilación del caso 8 en un ventrículo rígido (edad e hipertensión). Ese ventrículo ya necesita mucha presión para llenarse (es el caso 6) y depende más de la aurícula. La fibrilación se suma: la presión de llenado pasa de «↑» en el caso 8 a «↑↑» aquí, el pulmón se moja mucho más y el gasto baja. Mantenida, además, baja algo la FEVI, como en el caso 10. Solo en «Estado estable»: la rigidez tarda años y en «Minutos» y «Días» este caso es igual que el 8.

**La fisiología.** Un ventrículo rígido necesita la contracción de la aurícula y tiempo para llenarse. La fibrilación le quita las dos cosas: el gasto baja y la presión de llenado sube aún más. Una fibrilación puede descompensar a quien estaba estable.

### 10 · Taquimiocardiopatía

**Qué mirar.** La fibrilación mantenida, en estado estable: la frecuencia alta durante semanas baja la contractilidad y la FEVI (taquimiocardiopatía). La presión de llenado sube y el NT-proBNP también. El modelo no ve la dilatación de esta miocardiopatía: el tamaño del ventrículo casi no cambia. El gasto se queda en «=»: húmedo y caliente.

**La fisiología.** Una frecuencia rápida durante semanas debilita el ventrículo (taquimiocardiopatía). Al controlar la frecuencia o el ritmo, se recupera.

### 11 · Descompensación por sal

**Qué mirar.** La insuficiencia compensada del caso 4 con la sal alta. Mira el sodio urinario: ↑↑, como en el control (caso 13). La sal acaba saliendo, pero solo cuando el cuerpo ha acumulado mucho sodio: llega al tope del simulador. Ese volumen llena mucho el ventrículo y sube la presión de llenado y la venosa: edemas marcados. El gasto se mantiene: húmedo y caliente. Compara con el caso 13.

**La fisiología.** Con el corazón enfermo, la sal de más solo se excreta cuando el cuerpo ha acumulado mucho sodio y volumen: sube la presión de llenado y aparece la congestión. Saltarse la dieta o la medicación es un desencadenante frecuente de ingreso.

### 12 · Síndrome cardiorrenal

**Qué mirar.** El riñón enfermo se suma al daño del corazón: la presión de llenado pasa de «↑» (caso 4) a «↑↑». La creatinina y el potasio suben, sobre todo por el riñón: son casi los del caso 14. El NT-proBNP sube por el corazón y por el riñón. Compara con los casos 4 y 14.

**La fisiología.** El riñón enfermo retiene más sodio y agua, y la congestión de las venas lo empeora a su vez. La creatinina sube sobre todo por el riñón enfermo, y el NT-proBNP, por el corazón y por el riñón.

### 13 · Control: sal alta en un corazón sano

**Qué mirar.** Control: la sal alta en un corazón sano. Sube algo el volumen, el ventrículo se llena un poco más y el gasto sube: las arterias se llenan y el riñón excreta la sal (sodio urinario ↑↑). La renina y la aldosterona bajan. El sodio del cuerpo sube poco y la presión de llenado casi no cambia: seco y caliente.

**La fisiología.** En un corazón sano, la sal de más sube un poco el volumen y la precarga; el gasto sube, las arterias se llenan y el riñón la excreta. La presión de llenado apenas cambia.

### 14 · Control: enfermedad renal sola

**Qué mirar.** Control: la enfermedad renal sola. La TFG baja mucho y la creatinina y el potasio suben. El NT-proBNP sube aunque el corazón esté bien: se elimina por el riñón. Antes de leerlo, mira la creatinina.

**La fisiología.** El NT-proBNP se elimina por el riñón: con la filtración baja sube aunque el corazón esté bien. Antes de leerlo, mira la creatinina.

### 15 · Control: edad sola

**Qué mirar.** Control: la edad sola. El ventrículo es algo más rígido, pero la presión de llenado se queda en «=», cerca de húmedo. La edad sola no da insuficiencia cardíaca.

**La fisiología.** Con los años el ventrículo se vuelve algo más rígido, pero la edad sola no da insuficiencia cardíaca.

## Textos de la vista y de la interfaz

- **Subtítulo:** Simulador de la insuficiencia cardíaca: la bomba, la congestión y el riñón · modelo cualitativo
- **Cómo empezar:** Elige un caso en la cabecera o gira un mando de causa. Después cambia la escala de tiempo. «Minutos» enseña la primera respuesta: el simpático sostiene la presión. «Días», lo que retiene el riñón. «Estado estable», el remodelado del ventrículo. Mira dónde cae el punto en el perfil hemodinámico: húmedo o seco, caliente o frío.
- **Cómo leer la vista:** El ventrículo izquierdo, en corte. Línea continua: lo lleno que está al empezar el latido (precarga). Línea ámbar discontinua: hasta dónde se vacía (FEVI); la banda entre las dos es lo que sale en cada latido. Punteada: el tamaño normal. La pared se engrosa con la rigidez, y la trama clara es la fibrosis del remodelado. La presión de llenado se ve en la aurícula, que se tensa (borde ámbar), y en el pulmón, cuyos alvéolos se llenan de líquido; no en el tamaño del ventrículo. El chorro de la válvula aórtica: su largo es el gasto; su ancho, lo que abre la válvula. En la pantalla ancha se ven además las arterias (su calibre es la resistencia), la columna de la yugular (la presión venosa), los tobillos (los edemas) y la tira de ritmo. Con fibrilación auricular la aurícula tiene el borde dentado, no se contrae y el ritmo es irregular, sin onda P. Con la pausa, o si el dispositivo tiene las animaciones reducidas, todo se lee igual sin el latido.
- **Nota bajo la vista:** **Grande no es lo mismo que congestionado.** El tamaño del ventrículo es su volumen; la congestión es su presión. Un ventrículo rígido puede tener la presión alta sin ser grande (casos 5 y 6). Las flechas son cualitativas: no son cifras de la ecografía ni de un catéter.
- **Lo que muestra la vista:** Tamaño del ventrículo (precarga) · Cuánto se vacía (banda ámbar) (FEVI) · Grosor de la pared (rigidez) · Trama de la pared (remodelado) · Aurícula y líquido en el pulmón (presión de llenado) · Largo del chorro (gasto cardíaco) · Calibre de las arterias (resistencia) · Columna de la yugular (presión venosa) · Edema de los tobillos (vol. extracelular) · Ritmo (frecuencia cardíaca)
- **Preguntas de la hoja de trabajo:**
  1. ¿El problema es que el ventrículo no se vacía, que no se llena o los dos? ¿Qué lo delata en la FEVI y en el tamaño del ventrículo?
  2. ¿En qué cuadrante del perfil está el paciente? ¿Qué signos de congestión y de bajo gasto buscarías en la exploración?
  3. ¿Qué vigilarías en la consulta de fisioterapia (disnea, edemas, peso, tolerancia al esfuerzo) y cuándo avisarías al médico?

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

### frankStarling · La curva de Frank-Starling

Descripción para lector de pantalla: Animación en tres pasos: a la izquierda, el ventrículo se llena más; a la derecha, dos curvas de lo que sale por latido según el llenado. En la sana, llenarse más da mucho más; en la del corazón dañado, más baja y plana, da poco y se queda en congestión.

1. Poco llenado: los dos ventrículos sacan algo.
2. Se llena más (precarga ↑): el sano saca mucho más en cada latido.
3. El dañado, en su curva plana, saca poco: lo que no sale sube la presión de llenado.

> Esquema simplificado: las curvas son cualitativas, sin unidades.
