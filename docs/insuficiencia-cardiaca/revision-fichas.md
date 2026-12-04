# Revisión de los textos del tema: Insuficiencia cardíaca

Documento generado con `npm run revision-fichas -- insuficiencia-cardiaca` a partir de `src/temas/insuficiencia-cardiaca/fichas.ts`, `src/temas/insuficiencia-cardiaca/vista.ts` («Qué mirar», textos de la vista y de la interfaz), `src/temas/insuficiencia-cardiaca/casos.ts` (notas) y `src/app/animaciones.ts` (pasos). No lo edites a mano: corrige los datos y vuelve a generarlo.

## Estado

**Revisados por Fable 5.2** (`docs/insuficiencia-cardiaca/revision-ic5-fable.md`): F1–F3, V1–V14 y T1–T52, con la ficha del perfil hemodinámico (apartado 5) y las decisiones P1–P10. Aprobada por Edu el 27 nov 2026 con las opciones principales y aplicada ese día (fase IC5b). Fuentes nuevas: 29206701, 19781426, 28602367, 38704338 y una frase más de 12767667, cotejadas.

### Fase IC6c: tratamientos (revisados)

**Estado:** redactados por Opus 5.5 el 27 nov 2026 (las 10 fichas de los tratamientos, los «En este caso» y el «Qué mirar» de los casos 16–40, los textos de «Horas» y los avisos de potasio y de combinación) y revisados por Fable 5.2 (`docs/insuficiencia-cardiaca/revision-ic6b-fable.md`, W1–W48). Edu la aprobó el 27 nov 2026 con las opciones principales y se aplicó ese día (fase IC6d), copiada tal cual, con los apartados «En la consulta de fisioterapia» de los 10 tratamientos (W39–W48). Fuentes nuevas: 17846286 y frases nuevas de 34449189 y 10471456; la de 24778550 es la de la sesión de ejercicio.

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
- Caso 38 (El abandono): El daño del caso 16 sin los pilares: vuelve el tope del sodio.

> ⚠ Un error frecuente es pensar que la respuesta neurohormonal es el problema. Al principio compensa: sostiene la presión y el gasto. Mantenida, daña. Compara los casos 1, 2 y 3.

### C2 · Hipertensión mantenida

**Qué es.** La presión arterial alta durante años. Aquí es una causa: una resistencia alta mantenida. Por qué sube la presión lo explica el simulador «Tensión arterial».

**Qué hace.** Sube la poscarga: el ventrículo tiene que apretar más para sacar la sangre. Con los años la pared se engrosa y se vuelve rígida. Se contrae bien, pero para llenarse necesita más presión: es la insuficiencia con FE conservada.

**En este caso**

- Caso 5 (Hipertensión mantenida: FE conservada): Pared gruesa y rígida, ventrículo de tamaño normal y FEVI normal. La presión de llenado y el NT-proBNP están muy altos. El gasto baja poco, pero el perfil sale frío.
- Caso 6 (FE conservada en el mayor): Con la edad, la rigidez se suma: la misma lección con menos hipertensión.
- Caso 9 (Fibrilación auricular en un ventrículo rígido): Prepara el ventrículo rígido sobre el que la fibrilación dispara la presión de llenado.
- Caso 35 (La fibrilación que empieza): El ventrículo rígido de la partida (caso 6).

> ⚠ Hipertensión y estenosis aórtica sobrecargan el ventrículo de la misma forma (tiene que apretar más) y las dos lo vuelven rígido. Pero la estenosis no sube la presión arterial: el obstáculo está antes de las arterias. Compara los casos 5 y 7.

### C3 · Estenosis aórtica

**Qué es.** La válvula aórtica se estrecha y no se abre del todo. En la vista, los velos se abren menos y la oleada que sale es estrecha.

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
- Caso 35 (La fibrilación que empieza): En «Horas» es la fibrilación que empieza: sube en horas la presión de llenado del ventrículo rígido.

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
- Caso 35 (La fibrilación que empieza): Suma rigidez a la de la hipertensión (caso 6).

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

### M22 · Músculo periférico

**Qué es.** Lo bien que el músculo esquelético usa el oxígeno: fibras oxidativas, mitocondrias y capilares. Por debajo de lo normal, el músculo de la insuficiencia o del mayor; por encima, el entrenado.

**Qué hace.** Es la otra mitad de la capacidad: el corazón trae el oxígeno y el músculo lo usa. El de la insuficiencia pierde fibras oxidativas por el ambiente hormonal, la edad y el desuso: quien puede menos se mueve menos y pierde más músculo. Durante el esfuerzo, además, el músculo enfermo manda más señal al tronco cerebral (ergorreflejo) y el mismo esfuerzo activa más el simpático. El entrenamiento rompe el círculo y devuelve el reflejo a lo normal.

**En este caso**

- Caso 42 (FE reducida compensada: la reserva): El músculo de este paciente está por debajo de lo normal: en la misma sesión, el simpático queda más alto que en el sano.
- Caso 48 (Rehabilitación en la FE reducida): Entrenado, el músculo pasa a «↑↑»: es lo que más sube la capacidad.
- Caso 49 (Rehabilitación en la FE conservada): En la FE conservada el músculo parte más bajo (la edad y el desuso) y el entrenamiento lo sube.
- Caso 50 (El entrenado en la sesión): El músculo entrenado ya no manda señal de más durante la sesión: el simpático queda algo más bajo que en el caso 42.

> ⚠ Es la «hipótesis del músculo»: la fatiga y la disnea no salen solo del corazón. Límites del simulador: el ergorreflejo solo sube el simpático (el modelo no tiene la ventilación) y solo cuenta el músculo enfermo: el entrenado se comporta como el sano; el músculo es un rasgo de reposo y no cambia durante la sesión. Respaldo débil: que el simpático y la capacidad baja mermen el músculo es una lectura del modelo, no una medida.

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

**Qué es.** La sangre que saca el ventrículo por minuto. En la vista, la oleada que sale por la válvula aórtica y recorre la aorta. En el perfil hemodinámico, la perfusión: «frío» es el gasto bajo.

**Qué hace.** Sale de la frecuencia, la contractilidad y la precarga, y baja con la poscarga. Llena las arterias: si baja, el riñón y los barorreceptores reaccionan como si faltara volumen.

**En este caso**

- Caso 1 (El corazón que falla de golpe): Muy bajo: es el daño.
- Caso 4 (Insuficiencia con FE reducida leve, compensada): Casi normal: el volumen de más lo ha recuperado.
- Caso 5 (Hipertensión mantenida: FE conservada): Baja poco, pero pasa el corte y el perfil sale frío. Es un límite del simulador: en la clínica, en reposo, la FE conservada suele estar «húmeda y caliente».
- Caso 6 (FE conservada en el mayor): Baja poco, pero pasa el corte y el perfil sale frío. Es un límite del simulador: en la clínica, en reposo, la FE conservada suele estar «húmeda y caliente».

> ⚠ Un gasto bajo no se ve en la presión arterial: mira el caso 1.

### S5 · Presión de llenado izquierda (congestión pulmonar)

**Qué es.** La presión en el ventrículo y la aurícula izquierdos al llenarse: la congestión del pulmón. En la vista, la aurícula, que crece y se tensa, y los alvéolos, que se mojan. En el perfil hemodinámico, «húmedo».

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

### S11 · Capacidad funcional (VO₂ pico)

**Qué es.** El esfuerzo máximo que se puede hacer: lo que mide la prueba de esfuerzo con gases (el VO₂ pico) y, de forma indirecta, la marcha de 6 minutos.

**Qué hace.** Sale del corazón, que aporta el oxígeno (la contractilidad), del ventrículo rígido, que no deja subir el gasto, y del músculo, que lo usa. Es un rasgo del paciente en reposo: no cambia durante la sesión, y el entrenamiento la sube.

**En este caso**

- Caso 48 (Rehabilitación en la FE reducida): Sube de «↓» a «↑» con la contractilidad casi igual: la mejora es del músculo.
- Caso 49 (Rehabilitación en la FE conservada): Sube, algo menos que en el caso 48, y sigue por debajo de lo normal («↓»): el ventrículo rígido limita el gasto.
- Caso 51 (Control: el sano entrenado): En el sano entrenado, «↑».

> ⚠ Un error frecuente: «con la FEVI baja, la capacidad es baja». La función del ventrículo en reposo no predice la tolerancia al esfuerzo: la capacidad se mide (prueba de esfuerzo, marcha de 6 minutos), no se adivina con la ecografía (caso 48). Límites del simulador: es una flecha, no mL/kg/min; no cambia con los fármacos salvo por la contractilidad y el remodelado; y no ve la frecuencia: ni su reserva (la incompetencia cronotrópica de la FE conservada) ni la fibrilación rápida, que en el simulador no la baja.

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

## Tratamientos (fase IC6c)

### F9 · ARNI (sacubitrilo-valsartán)

**Qué es.** Sacubitrilo con valsartán. El valsartán bloquea el receptor de la angiotensina II, como un ARA-II. El sacubitrilo inhibe la neprilisina, la enzima que degrada los péptidos natriuréticos.

**Qué hace.** Hace lo que un ARA-II y algo más: con la neprilisina inhibida, los péptidos natriuréticos duran más y eliminan sodio, frenan la renina y dilatan. Frena el remodelado que sigue al daño. Es uno de los cuatro pilares de la insuficiencia con FE reducida y ocupa el lugar del IECA.

**En este caso**

- Caso 16 (Los pilares compensan la FE reducida): Junto a los otros pilares, el sodio deja de acumularse. Los péptidos quedan algo más altos de lo que pide la congestión: el fármaco los protege.
- Caso 17 (Pilares y asa de más): Sigue frenando el remodelado; con el asa de más, la renina y la angiotensina II vuelven a subir y él bloquea parte de lo que hacen.
- Caso 18 (Con el daño a tope, los pilares no bastan): Con el daño a tope, junto a los otros pilares, frena el remodelado, pero la congestión sigue.
- Caso 19 (… y con el asa, sí): Con los otros pilares y el asa. Lo que baja aquí la congestión es el asa.
- Caso 21 (Cada pilar, por separado): Solo, frena algo el remodelado y saca al sodio del tope, algo más que el IECA: los péptidos que protege eliminan sodio. La congestión sigue «↑↑».
- Caso 22 (ARNI frente a IECA: la trampa del BNP): Péptidos más altos que con el IECA y NT-proBNP más bajo: la trampa del BNP.
- Caso 26 (Los pilares no actúan en horas): En horas no cambia nada de lo lento: el remodelado sigue como la partida.
- Caso 30 (La FE conservada con los pilares): En la FE conservada no hay remodelado que frenar. Quita algo de volumen: la presión de llenado baja un poco y el gasto también.
- Caso 36 (Control: sano con los pilares): En el sano: suben algo los péptidos y baja algo el volumen.

**En la consulta de fisioterapia.** Puede bajar la presión, sobre todo al empezar o al subir la dosis: mareo al levantarse de la camilla o del suelo. Levantarse despacio y terminar la sesión sin parar de golpe. Hinchazón de labios, lengua o cara: a urgencias. Si el paciente dice que le «ha subido el BNP», no es por fuerza un empeoramiento: mira la ficha.

> ⚠ Un error frecuente es leer que la insuficiencia empeora porque sube el BNP. La neprilisina degrada el BNP: con el ARNI el BNP sube por el fármaco. El NT-proBNP no es su sustrato y sigue a la congestión: es el que se mira. No se da con un IECA (los dos suben la bradicinina: angioedema) ni con un ARA-II (ya lleva uno). En la clínica la presión baja limita la dosis; en el simulador la presión se sostiene.

### F1 · IECA

**Qué es.** Inhibidor de la enzima convertidora de angiotensina (enalapril, ramipril). En la insuficiencia con FE reducida, si no se da el ARNI.

**Qué hace.** Se forma menos angiotensina II: baja la aldosterona, el riñón retiene menos sodio y las arterias se abren algo. Frena el remodelado que sigue al daño. En el simulador su efecto es pequeño: quita algo de volumen y casi no mueve la resistencia ni la presión.

**En este caso**

- Caso 21 (Cada pilar, por separado): Solo, frena algo el remodelado y saca al sodio del tope por poco: la congestión sigue «↑↑». La angiotensina II queda más baja que con el ARA-II.
- Caso 22 (ARNI frente a IECA: la trampa del BNP): En lugar del ARNI: los péptidos, más bajos; el NT-proBNP, algo más alto.
- Caso 33 (Hiperpotasemia): Junto al antagonista y el riñón enfermo, el potasio llega a «↑↑». En el simulador el IECA no le suma: lo sube el antagonista.

**En la consulta de fisioterapia.** Mareo al levantarse, sobre todo al empezar o al subir la dosis. Tos seca que no se va: es un efecto conocido y conviene que lo comente con su médico; no es motivo para dejarlo por su cuenta. Hinchazón de labios, lengua o cara: a urgencias.

> ⚠ En el simulador el IECA y el ARA-II hacen lo mismo; solo cambia la angiotensina II, que queda más baja con el IECA. La diferencia es pequeña: las dos flechas son «=». En la clínica la presión baja limita la dosis; en el simulador la presión se sostiene. Con el ARNI no se da: los dos suben la bradicinina y el riesgo de angioedema.

### F2 · ARA-II

**Qué es.** Antagonista del receptor AT1 de la angiotensina II (candesartán, valsartán, losartán). Si no se toleran el IECA ni el ARNI.

**Qué hace.** La angiotensina II se sigue formando, pero no actúa: no cierra las arterias ni estimula la aldosterona. Frena el remodelado que sigue al daño.

**En este caso**

- Caso 21 (Cada pilar, por separado): Hace lo mismo que el IECA, pero la angiotensina II no baja: el bloqueo está en el receptor.

**En la consulta de fisioterapia.** Como el IECA, sin la tos: mareo al levantarse, sobre todo al empezar o al subir la dosis.

> ⚠ En la clínica la angiotensina II sube con el ARA-II (la renina queda sin freno) y baja con el IECA. En el simulador solo se ve que queda más alta que con el IECA. El ARNI ya lleva un ARA-II: no se dan juntos.

### F3 · Betabloqueante

**Qué es.** Los de la insuficiencia: bisoprolol, carvedilol, metoprolol de liberación prolongada y nebivolol. Se empiezan a dosis baja y se suben despacio.

**Qué hace.** Bloquea el receptor β del corazón y del riñón: baja la frecuencia, la renina y, de entrada, la contractilidad. Mantenido durante meses, frena el remodelado que daba el simpático y devuelve parte de la contractilidad que el corazón dañado había perdido. En la fibrilación, frena la frecuencia del ventrículo.

**En este caso**

- Caso 16 (Los pilares compensan la FE reducida): Junto a los otros pilares, frena el remodelado y devuelve parte de la contractilidad.
- Caso 17 (Pilares y asa de más): La contractilidad es la del caso 16: lo que cambia aquí es el volumen, que el asa deja corto.
- Caso 18 (Con el daño a tope, los pilares no bastan): Con el daño a tope devuelve parte de la contractilidad, que sigue «↓↓», y el gasto mejora. La congestión sigue.
- Caso 19 (… y con el asa, sí): Con los otros pilares y el asa: sostiene el gasto mientras el asa quita líquido.
- Caso 21 (Cada pilar, por separado): Solo, ya saca al sodio del tope: frena el remodelado y devuelve parte de la contractilidad.
- Caso 22 (ARNI frente a IECA: la trampa del BNP): Uno de los pilares en las dos primeras situaciones.
- Caso 23 (El betabloqueante, en minutos): Recién empezado, en minutos: baja la frecuencia y la contractilidad, y el gasto cae más que sin él.
- Caso 24 (… y en estado estable): Mantenido: la contractilidad pasa de «↓↓» a «↓» y el remodelado baja.
- Caso 25 (El betabloqueante empezado en la descompensación): Empezado en la descompensación: resta gasto frente a las mismas horas sin tratar.
- Caso 26 (Los pilares no actúan en horas): En horas, resta algo de gasto y no cambia el remodelado.
- Caso 30 (La FE conservada con los pilares): En la FE conservada no hay contractilidad que devolver.
- Caso 34 (Taquimiocardiopatía con betabloqueante): Frena la frecuencia de la fibrilación y devuelve contractilidad.
- Caso 36 (Control: sano con los pilares): En el sano, la contractilidad no mejora.

**En la consulta de fisioterapia.** La frecuencia es más baja en reposo y sube menos con el esfuerzo: una frecuencia objetivo calculada con una fórmula queda demasiado alta. Dosificar con la escala de Borg y la frecuencia juntas, no con una sola. Las primeras semanas puede haber más cansancio; después mejora. No se deja de golpe: si el paciente lo ha dejado, que lo consulte.

> ⚠ Un error frecuente es creer que está contraindicado en la insuficiencia cardíaca: con FE reducida es uno de los pilares. Lo que no se hace es empezarlo en plena descompensación; el que ya se tomaba no se retira si el paciente lo tolera. Límite del simulador: la rueda va de 0 a la dosis plena; no hay «empezar bajo y subir despacio».

### F7 · Antagonista de mineralocorticoides

**Qué es.** Antagonista de mineralocorticoides (espironolactona, eplerenona): ocupa el receptor de la aldosterona.

**Qué hace.** La aldosterona deja de retener sodio y de eliminar potasio en el colector. Fuera del riñón, limita la fibrosis: frena el remodelado que sigue al daño.

**En este caso**

- Caso 16 (Los pilares compensan la FE reducida): Junto a los otros pilares, el potasio sube a «↑».
- Caso 17 (Pilares y asa de más): El potasio sigue «↑»: el asa elimina algo y el antagonista lo retiene.
- Caso 18 (Con el daño a tope, los pilares no bastan): Frena algo el remodelado. El potasio sube más que en el caso 16: el riñón filtra peor.
- Caso 19 (… y con el asa, sí): Con el asa el potasio sube menos: el diurético lo elimina.
- Caso 21 (Cada pilar, por separado): Solo no saca al sodio del tope: sube el potasio y frena algo el remodelado.
- Caso 22 (ARNI frente a IECA: la trampa del BNP): En las dos primeras situaciones: el potasio es el mismo con el ARNI que con el IECA.
- Caso 26 (Los pilares no actúan en horas): En horas no hace nada: su efecto sobre el potasio y el remodelado tarda.
- Caso 30 (La FE conservada con los pilares): No cambia el ventrículo rígido. El potasio sube.
- Caso 33 (Hiperpotasemia): Con el riñón enfermo, el potasio llega a «↑↑». Sin él, se queda en «↑».
- Caso 36 (Control: sano con los pilares): En el sano, sube el potasio.

**En la consulta de fisioterapia.** Sube el potasio: debilidad muscular o palpitaciones nuevas son motivo para avisar al médico, sobre todo en días de vómitos, diarrea o poca ingesta. La espironolactona puede dar aumento o dolor de las mamas en los hombres (en un ensayo, a 1 de cada 10); con la eplerenona es mucho menos frecuente.

> ⚠ Hay que medir el potasio, sobre todo con un IECA, un ARA-II o un ARNI y con el riñón que filtra poco. Límites del simulador: aquí solo se ven el potasio y el freno del remodelado; el sodio casi no cambia. El potasio sube solo en estado estable (en la clínica tarda días o semanas) y el IECA no le suma.

### F10 · iSGLT2

**Qué es.** Inhibidor del cotransportador de sodio y glucosa del túbulo proximal (dapagliflozina, empagliflozina). Sirve también sin diabetes.

**Qué hace.** Elimina algo de sodio sin activar las neurohormonas y frena el remodelado que sigue al daño. Cómo protege el corazón no está claro.

**En este caso**

- Caso 16 (Los pilares compensan la FE reducida): Junto a los otros pilares: elimina algo de sodio y frena algo el remodelado. Solo hace poco (caso 21).
- Caso 17 (Pilares y asa de más): Su pequeña natriuresis se suma a la del asa.
- Caso 18 (Con el daño a tope, los pilares no bastan): Frena algo el remodelado; no basta para quitar la congestión.
- Caso 19 (… y con el asa, sí): Su pequeña natriuresis se suma a la del asa.
- Caso 21 (Cada pilar, por separado): Solo no saca al sodio del tope: frena algo el remodelado.
- Caso 22 (ARNI frente a IECA: la trampa del BNP): Uno de los pilares de las dos primeras situaciones.
- Caso 26 (Los pilares no actúan en horas): En horas no cambia nada.
- Caso 30 (La FE conservada con los pilares): Aquí no hay remodelado que frenar: casi no cambia nada (caso 32).
- Caso 32 (La FE conservada con iSGLT2): En la FE conservada apenas cambia la presión de llenado: es un límite del simulador.
- Caso 36 (Control: sano con los pilares): En el sano no cambia casi nada.

**En la consulta de fisioterapia.** Se orina algo más. Son más frecuentes las infecciones genitales y de orina: escozor o picor se consultan. Puede bajar algo la presión: levantarse despacio.

> ⚠ En los ensayos reduce los ingresos con la FE reducida y con la conservada, y no se sabe bien por qué. Límite del simulador: solo tiene una natriuresis pequeña y el freno del remodelado, así que hace menos que en la clínica; en la FE conservada, casi nada (caso 32).

### F6 · Diurético de asa

**Qué es.** Furosemida o torasemida por boca, a diario.

**Qué hace.** Bloquea la reabsorción de sodio en el asa de Henle: sale sodio y agua, baja el volumen y, con él, la presión de llenado. No mejora el ventrículo: ni frena el remodelado ni devuelve contractilidad.

**En este caso**

- Caso 17 (Pilares y asa de más): Con los pilares seca de más: presión de llenado «=» y el gasto cae.
- Caso 19 (… y con el asa, sí): A media dosis, con los pilares: baja la congestión de «↑↑» a «↑». El gasto baja algo.
- Caso 20 (Resistencia al diurético y bloqueo secuencial): Solo no saca al sodio del tope: resistencia al diurético.
- Caso 29 (Asa de más en la compensada): De más en un corazón compensado: seco y frío.
- Caso 31 (La FE conservada con asa): En la FE conservada baja la congestión, pero también la precarga y el gasto.
- Caso 37 (Control: sano con asa): En el sano bajan el volumen y el potasio.

**En la consulta de fisioterapia.** Pesarse cada día, a la misma hora: el peso empieza a subir días antes de un ingreso, y una subida de varios días se consulta aunque no haya más ahogo. Preguntar por los tobillos y por cuántas almohadas usa. Organizar la sesión contando con las ganas de orinar tras la toma. Mareo al levantarse y calambres: pueden indicar que sobra diurético o falta potasio.

> ⚠ Un error frecuente es pensar que el diurético mejora el pronóstico como los pilares. Alivia la congestión; su efecto sobre la supervivencia no está claro. Con más de la cuenta seca de más: el gasto cae y el riñón responde con renina y angiotensina II, que también remodelan (caso 29). Cuando entran los pilares, el diurético se baja.

### F5 · Tiazida

**Qué es.** Diurético tiazídico. En la insuficiencia se añade al asa cuando no basta (bloqueo secuencial de la nefrona).

**Qué hace.** Bloquea la reabsorción de sodio en el túbulo distal, el tramo que recupera lo que el asa deja pasar. Junto al asa, el sodio sale aunque el asa sola no baste. Baja el potasio y la natremia.

**En este caso**

- Caso 20 (Resistencia al diurético y bloqueo secuencial): Añadida al asa, el sodio sale del tope; bajan la natremia y el potasio.

**En la consulta de fisioterapia.** Añadida al asa se usa pocos días y con analíticas. Calambres, debilidad, mucha sed o confusión: avisar al médico. Mareo al levantarse.

> ⚠ Se usa poco tiempo y midiendo el potasio y la natremia.

### T7 · Diurético de asa intravenoso

**Qué es.** Furosemida por vena en la descompensación aguda.

**Qué hace.** En unas horas sale mucha orina, poco concentrada: bajan el volumen extracelular y la presión de llenado. Se pierde potasio. Solo actúa en «Horas».

**En este caso**

- Caso 27 (Asa intravenosa): En horas: mucha orina, baja el volumen y la presión de llenado. Se pierde potasio.
- Caso 28 (Asa y nitroglicerina): Quita volumen mientras la nitroglicerina baja la precarga: juntas bajan la presión de llenado mucho más que cada una.
- Caso 40 (El asa intravenosa desde el tope): Desde el tope: sale sodio, pero la presión de llenado no se mueve.

**En la consulta de fisioterapia.** Es tratamiento de hospital. En la planta, la movilización empieza pronto y con cuidado: el paciente orina mucho, puede marearse al ponerse de pie y lleva vías o sonda. Tomar la presión antes de levantarlo.

> ⚠ Límites del simulador. Desde el tope de la escala (la partida «Estado estable» de un corazón descompensado) no distingue cuánto líquido sobra y el diurético no se ve: pruébalo desde la descompensación reciente. Y no ve que, en los primeros minutos, la furosemida por vena cierra las arterias y empeora algo la bomba.

### T8 · Nitroglicerina intravenosa

**Qué es.** Vasodilatador por vena en la descompensación aguda.

**Qué hace.** Dilata sobre todo las venas: el ventrículo se llena menos y la presión de llenado baja más que con el diurético en las mismas horas. A dosis altas dilata también las arteriolas: al ventrículo débil le cuesta menos vaciarse y el gasto se mantiene aunque se llene menos. Solo actúa en «Horas».

**En este caso**

- Caso 28 (Asa y nitroglicerina): Con el asa, la presión de llenado baja de «↑↑» a «↑»; la presión arterial se sostiene.
- Caso 39 (Control: sano con nitroglicerina): Sin congestión: baja la precarga y el gasto.

**En la consulta de fisioterapia.** Es tratamiento de hospital. Baja la presión y da dolor de cabeza: mientras está puesta, sentar o levantar al paciente despacio, con la presión tomada y de acuerdo con enfermería.

> ⚠ Se usa mucho en la insuficiencia aguda con poca evidencia: está en el simulador porque enseña la precarga y la poscarga, no porque sea un pilar. En la clínica la presión baja limita la dosis; en el simulador la presión se sostiene.

## Ejercicio (fase IC7c)

### E1 · Sesión aeróbica

**Qué es.** Una sesión de ejercicio dinámico con grandes grupos musculares: andar rápido, bicicleta o nadar. La rueda es la intensidad: moderada a media rueda, vigorosa al final. El selector elige el momento: antes, durante o al terminar.

**Qué hace.** Durante el esfuerzo la frecuencia sube, el ventrículo se contrae más y vuelve más sangre al corazón: el gasto sube. El músculo que trabaja se dilata (la resistencia baja) y el riñón recibe menos sangre. En el corazón sano la presión de llenado no se mueve; en el que falla sube, y más en el ventrículo rígido, que se vuelve aún más rígido con el esfuerzo: es la disnea de esfuerzo. Al terminar, la presión queda un rato por debajo de la de reposo.

**En este caso**

- Caso 41 (El corazón sano se mueve): El corazón sano: frecuencia y gasto «↑↑», contractilidad «↑» y la presión de llenado en «=». Es la referencia de los casos 42 a 44.
- Caso 42 (FE reducida compensada: la reserva): La misma sesión que el caso 41: la contractilidad sube la mitad (queda poca reserva) y el gasto sube menos. La presión de llenado, ya alta, pasa a «↑↑».
- Caso 43 (FE conservada: presión sin volumen): El ventrículo rígido no se llena más, pero la presión de llenado sube mucho más que en el sano. El gasto sube, y por eso el perfil pasa a «caliente».
- Caso 44 (La disnea de esfuerzo «inexplicada»): En reposo, la presión de llenado está en «=». Con la sesión sube más que en el sano: la FE conservada que solo se ve al moverse.
- Caso 45 (Sesión en la insuficiencia descompensada): El gasto sigue por debajo del de una persona sana en reposo («↓») y la sistólica casi no sube, mientras el simpático se dispara: salen los dos avisos. Este paciente no debería estar haciendo la sesión.
- Caso 46 (Descompensación por sal): La presión responde y el gasto sube, pero el paciente sigue descompensado por la sal: sale el aviso de sesión no indicada.
- Caso 47 (Al terminar): Al terminar: la sistólica, la media y la resistencia quedan por debajo de las de reposo. Vuelta a la calma.
- Caso 50 (El entrenado en la sesión): Entrenado, la misma sesión le cuesta menos: la frecuencia es mucho más baja que en el caso 42 y el simpático y la presión de llenado, algo más bajos.
- Caso 52 (Con betabloqueante): Con el betabloqueante la frecuencia es más baja durante la sesión, aunque sube lo mismo desde el reposo; la contractilidad sube menos. La sistólica y el gasto sí suben.
- Caso 53 (El sano a tope): El sano a tope: el gasto casi al máximo y la presión de llenado en «=». El corazón sano se llena deprisa sin congestionarse.
- Caso 55 (Estenosis aórtica: no se hace la sesión): La estenosis aórtica grave con síntomas: sale el aviso. Lo que dibuja la sesión (el gasto sube como en un corazón sano) no es fiable: el modelo no tiene el obstáculo fijo de la válvula.

**En la consulta de fisioterapia.** Con betabloqueante, frecuencia y esfuerzo percibido (Borg) juntos: la frecuencia es más baja en reposo y en el esfuerzo, y una frecuencia objetivo sacada de una fórmula queda demasiado alta. El Borg solo tampoco basta: en un estudio pequeño hubo pacientes con caída de la sistólica o cambios del ST con un Borg bajo. La respuesta de la sistólica al esfuerzo tiene valor pronóstico en la insuficiencia, con o sin betabloqueante. Que baje por debajo de la de antes de empezar es un signo de riesgo en cualquier prueba de esfuerzo: se para la sesión y se avisa. Cuándo no: el paciente descompensado y la estenosis aórtica grave con síntomas, en la que la prueba de esfuerzo está contraindicada. En la FE conservada la incompetencia cronotrópica es frecuente y se asocia con peor capacidad; en un ensayo, retirar el betabloqueante a esos pacientes subió el VO₂ pico 2,1 mL/kg/min. Es una decisión del médico, no de la sesión: si la frecuencia apenas sube y el paciente se agota pronto, se le cuenta.

> ⚠ Un error frecuente es pensar que lo importante es que la presión no suba demasiado. En la insuficiencia, la alarma es que la sistólica no suba con el esfuerzo; si baja por debajo de la de reposo, se para. Otro: «al acabar, se para y ya está»; al terminar la presión baja, y con vasodilatadores puede bajar más. Límites del simulador: la sesión no tiene escala (parte del estado estable) y no cambia el sodio ni el agua; las flechas comparan con una persona sana en reposo, así que durante la sesión el gasto sale alto en casi todos: lo que se compara es cuánto, con el caso 41; la sistólica no llega a bajar en ningún caso (enseña «no sube», no «cae»); con betabloqueante baja toda la curva de la frecuencia, cuando en la clínica además se recorta la subida; no ve la isquemia, las arritmias ni la fibrilación rápida sin controlar; y en la estenosis aórtica dibuja una respuesta de corazón sano que no es real.

### E3 · Entrenamiento aeróbico

**Qué es.** Un programa de ejercicio aeróbico regular durante meses, como la rehabilitación cardíaca. La rueda va de sedentario a entrenado. Solo se ve en estado estable.

**Qué hace.** El músculo usa mejor el oxígeno y la capacidad sube. Baja el exceso de simpático, también el que el músculo enfermo provoca al moverse (ergorreflejo): la misma sesión cuesta menos. En reposo el corazón late más despacio y saca más en cada latido: el gasto no cambia. En la FE reducida frena algo el remodelado; en la conservada la mejora es del músculo, no del corazón. No descongestiona.

**En este caso**

- Caso 48 (Rehabilitación en la FE reducida): El músculo pasa de estar por debajo de lo normal a «↑↑» y la capacidad, de «↓» a «↑», con la contractilidad casi igual. El remodelado y el NT-proBNP bajan muy poco, sin cambiar de flecha: el corazón cambia poco.
- Caso 49 (Rehabilitación en la FE conservada): La capacidad sube por el músculo, algo menos que en el caso 48, y sigue por debajo de lo normal («↓»): la rigidez y la presión de llenado no cambian.
- Caso 50 (El entrenado en la sesión): El entrenamiento del caso 48, en la sesión del caso 42: la misma sesión se hace con menos frecuencia y algo menos de simpático.
- Caso 51 (Control: el sano entrenado): En el sano: bradicardia de reposo y más capacidad; el gasto, la presión de llenado y el sodio no cambian.
- Caso 54 (El entrenamiento no compensa la sal): Con la sal, la capacidad sube, pero el sodio y la congestión siguen en «↑↑»: el entrenamiento no compensa la sal. Sale el aviso: a este paciente no se le empieza un programa hasta tratar la congestión.

**En la consulta de fisioterapia.** El candidato es el paciente estable. Tras un programa de entrenamiento, el VO₂ pico sube unos 3 mL/kg/min en la FE reducida y 2,3 en la conservada, y la marcha de 6 minutos, unos 37 y 35 m. Otro metaanálisis de la FE conservada lo cuenta como un 17 % de mejora del VO₂ pico respecto al inicio. La fracción de eyección sube unos 2,6 puntos de media en la FE reducida (puntos de fracción de eyección, no un 2,6 % más); en la conservada mejora la función diastólica, no la FEVI ni el NT-proBNP. Menos ingresos por cualquier causa el primer año: hay que tratar a 14 pacientes para evitar uno; la mortalidad a corto plazo apenas cambia. En HF-ACTION, el mayor ensayo (36 sesiones supervisadas y después ejercicio en casa), el resultado principal no fue significativo; al ajustar por los factores de pronóstico, hubo una reducción modesta de muerte o ingreso. La adherencia cae: de 95 minutos a la semana (meses 4–6) a 74 (meses 10–12); la sesión supervisada es el principio, no el programa. En los ensayos de la FE conservada (174 pacientes entrenados, 3222 horas de entrenamiento) no hubo ninguna muerte atribuible al ejercicio.

> ⚠ Un error frecuente: «si el corazón no mejora, el entrenamiento no sirve». La capacidad sube por el músculo aunque la FEVI apenas cambie (casos 48 y 49). Otro: «la rehabilitación descongestiona»; la congestión se trata con los fármacos y quitando sal (caso 54). Y otro: «el paciente con insuficiencia no debe hacer esfuerzo»; el estable entrena con beneficio. Límites del simulador: la rueda es «sedentario → entrenado», sin semanas, intensidad del programa ni intervalos; solo se ve en estado estable; no tiene el entrenamiento de fuerza; y en el paciente descompensado dibuja una mejora que no vale (sale el aviso).

## Ficha del indicador principal

### Perfil hemodinámico

*Indicador principal · se lee solo.* La abren el indicador y «perfil hemodinámico».

**Qué es.** Una forma de ordenar la insuficiencia cardíaca con dos preguntas. ¿Hay congestión? Húmedo o seco. ¿Llega bastante sangre a los tejidos? Caliente o frío. Salen cuatro perfiles.

**Cómo se lee aquí.** El punto va a la derecha cuando sube la presión de llenado y hacia abajo cuando cae el gasto. «Húmedo» empieza donde la presión de llenado pasa a «↑»; «frío», donde el gasto pasa a «↓». En la franja rayada el punto está junto a un corte y la etiqueta añade «cerca de…». La cruz «+» es lo normal; el punto lleno, el perfil en la escala elegida. Las letras marcan dónde estaba el punto antes, con las mismas causas: «M» en minutos y «D» en días. Si dos marcas coinciden, se funden en una: «M·D» quiere decir que en minutos y en días el punto estaba en el mismo sitio. La leyenda de debajo del plano nombra las marcas que hay en cada momento.

**En la clínica.** No se mide con un catéter: se estima explorando al paciente, buscando signos de congestión y de poca perfusión.

**Se lee con:** Presión de llenado izquierda (congestión pulmonar) (Congestión: el eje horizontal (húmedo o seco)) · Gasto cardíaco (GC) (Perfusión: el eje vertical (caliente o frío))

> ⚠ Límite del simulador: el corte de «frío» es la flecha «↓» del gasto. En la FE conservada (casos 5 y 6) el gasto baja poco y el punto cae en «frío» por poco; en la clínica, en reposo, suele ser «húmedo y caliente». Un perfil «caliente» tampoco es un corazón sano: mira el caso 4.

## Combinaciones de tratamientos (fase IC6c)

- **IECA con ARNI** (contraindicado; ieca + arni): El IECA y el ARNI no se dan juntos: los dos suben la bradicinina y el riesgo de angioedema.
- **ARA-II con ARNI** (contraindicado; ara2 + arni): El ARNI ya lleva un ARA-II (el valsartán): juntos doblan el bloqueo.
- **IECA con ARA-II** (precaucion; ieca + ara2): Juntos no mejoran la supervivencia y dan más efectos adversos (tensión baja, riñón, potasio); con un antagonista de mineralocorticoides, más riesgo de potasio alto. El simulador no lo enseña: con los dos baja algo más la congestión y el potasio no cambia.
- **Asa y tiazida** (precaucion; tiazida + diureticoAsa): Juntas sacan más líquido cuando el asa sola no basta, pero bajan el potasio y pueden empeorar la función del riñón. Hay que vigilar la analítica. En el simulador la creatinina no sube, y en «Horas» solo se ve la bajada del potasio.
- **Asa y tiazida** (precaucion; tiazida + asaIntravenosa + sin diureticoAsa + solo en horas): Juntas sacan más líquido cuando el asa sola no basta, pero bajan el potasio y pueden empeorar la función del riñón. Hay que vigilar la analítica. En el simulador la creatinina no sube, y en «Horas» solo se ve la bajada del potasio.
- **Nitroglicerina en la estenosis aórtica** (precaucion; nitroglicerina + estenosisAortica + solo en horas): El ventrículo de la estenosis depende de su llenado: si la nitroglicerina vacía las venas, el gasto y la tensión pueden caer. Se usa con mucha precaución.
- **Betabloqueante recién empezado** (precaucion; betabloqueante + danoMiocardio + solo en horas): Recién empezado, el betabloqueante resta fuerza al corazón en las primeras horas: en plena descompensación baja más el gasto. Se empieza con el paciente estable. Si ya lo tomaba, en general se mantiene.
- **Nitroglicerina en la FE conservada** (nota; nitroglicerina + hipertensionCronica + sin danoMiocardio + solo en horas): Con años de hipertensión el ventrículo es rígido y depende de su llenado (partida «Estado estable»). Al quitarle precarga, la tensión cae más que en la FE reducida y el gasto puede bajar en vez de mejorar. La nitroglicerina se usa, con la tensión vigilada.

## Notas entre causas (fase N8)

- **La sal descompensa** (danoMiocardio + sal; extremo: sal +): Con el corazón enfermo, la sal de más solo sale cuando ya se ha acumulado mucho volumen. Comer salado es, con dejar el tratamiento, un desencadenante frecuente de ingreso.
- **Muy poca sal** (danoMiocardio + sal; extremo: sal −): Comer muy poca sal quita congestión, pero baja algo el gasto y sube la renina, como en el corazón sano. En pacientes estables que ya comían poca, bajarla aún más no redujo los ingresos ni las muertes.
- **El corazón y el riñón** (danoMiocardio + caidaFiltracion): El riñón enfermo retiene sodio y agua, y la congestión de las venas lo daña más. El NT-proBNP sube por los dos: con la creatinina alta, un NT-proBNP alto dice menos del corazón.
- **La edad y la hipertensión** (edad + hipertensionCronica): Cada una vuelve algo rígido el ventrículo; juntas, lo bastante para que se llene con presión alta aunque se contraiga bien. Es la FE conservada, la más frecuente en los mayores. La rigidez tarda años: se ve en «Estado estable».
- **La fibrilación en el ventrículo rígido** (fibrilacionAuricular + hipertensionCronica): El ventrículo rígido necesita la contracción de la aurícula y una diástole larga. La fibrilación rápida le quita las dos: sube mucho la presión de llenado y baja el gasto. La rigidez tarda años: no se ve en «Minutos» ni en «Días».
- **La fibrilación en el corazón débil** (fibrilacionAuricular + danoMiocardio): En la FE reducida la fibrilación rápida quita parte del gasto que quedaba y, mantenida, debilita más el ventrículo. Cada una sola se equilibra; juntas, en «Estado estable» el simulador no encuentra equilibrio: es una descompensación.
- **Dos cargas a la vez** (estenosisAortica + hipertensionCronica): La estenosis aórtica y la hipertensión obligan al ventrículo a empujar contra dos obstáculos seguidos. Engruesa más y se llena con más presión. La tensión alta no quiere decir que la estenosis sea leve. Tarda años: se ve en «Estado estable».
- **La fibrilación en la estenosis aórtica** (estenosisAortica + fibrilacionAuricular): El ventrículo engrosado de la estenosis depende de la aurícula para llenarse. La fibrilación sube la presión de llenado y baja el gasto, y empeora el pronóstico. El engrosamiento tarda años: no se ve en «Minutos» ni en «Días».
- **Dos motivos para un NT-proBNP alto** (edad + caidaFiltracion): El NT-proBNP sube con la edad y con la enfermedad renal aunque el corazón esté bien. Con las dos, puede pasar de 125 pg/mL sin congestión. Por eso en la urgencia los cortes suben con la edad.

## Valores orientativos (fase IC8b)

Unidad, rango normal y aclaración de cada valor (salen en la ficha con la opción de Ajustes); en «sin cifra», lo que se dice en lugar de la cifra.

- **NT-proBNP** (pg/mL; normal < 125): Fuera de la urgencia, por debajo de 125 la insuficiencia cardíaca es poco probable; en la urgencia, por debajo de 300 prácticamente se descarta, y la apoyan valores por encima de 450, 900 o 1800 según la edad (menos de 50, de 50 a 75 y más de 75 años). Sube con la edad, con la enfermedad renal y con la fibrilación auricular; la obesidad lo baja. Sin cifra: minutos, «tarda horas en subir»; horas, «en el paciente cambia más despacio»; sesion, «no se mide durante la sesión».
- **Fracción de eyección (FEVI)** (%; normal ≥ 50): Reducida hasta 40 %, ligeramente reducida de 41 a 49 % y conservada desde 50 %. «Mejorada»: la que estaba en 40 % o menos, sube al menos 10 puntos y pasa de 40 %.
- **Presión de llenado izquierda (congestión pulmonar)** (mmHg; normal < 15): Como presión capilar pulmonar, en reposo. En el catéter, la congestión se marca por encima de 18; en el esfuerzo, llegar a 25 o más apoya el diagnóstico de FE conservada. En la clínica se estima con la exploración, no con un catéter.
- **Gasto cardíaco (GC)** (L/min/m²; normal ≈ 2,6–4,2): Como índice cardíaco, en reposo. El simulador llama «frío» a cualquier gasto por debajo de lo normal; el corte clásico del catéter, 2,2 L/min/m², es mucho más bajo: aquí es la flecha doble.
- **Natremia** (mmol/L; normal 135–145): En la insuficiencia cardíaca la hiponatremia (por debajo de 135) es frecuente al ingreso y se asocia a peor pronóstico; suele ser por dilución.
- **Potasio plasmático** (mmol/L; normal 3,5–5,0): En la insuficiencia cardíaca, el más seguro está entre 4,2 y 5,0. Con los pilares el simulador lo deja en 5,0–5,4 en todos los pacientes; en un ensayo del antagonista, solo un 12 % pasó de 5,5.
- **Creatinina plasmática** (mg/dL; normal 0,6–1,2): Depende del sexo, la masa muscular y el laboratorio.
- **Sodio urinario** (mmol/L; normal > 30): En una muestra aislada no tiene rango normal: depende de la sal y del diurético. Por debajo de 30 el riñón guarda sodio. A las pocas horas de un diurético de asa por la vena, por debajo de 50–70 mmol/L la respuesta es insuficiente.
- **Diuresis** (mL/día; normal 800–2000): Depende sobre todo de lo que se beba.
- **Capacidad funcional (VO₂ pico)** (mL/kg/min; normal según la edad y el sexo): Como consumo de oxígeno pico (VO₂ pico). Por debajo de 14 es muy baja (el corte clásico para valorar el trasplante). El simulador exagera la subida con el entrenamiento: en el mayor ensayo la mejora fue modesta, de unos 0,4 mL/kg/min de mediana, y aun así se asoció a mejor pronóstico.

**Nota fija (Ajustes):** El simulador calcula flechas, no cifras. Con esta opción, cada flecha se traduce a una cifra típica para dar una idea del orden de magnitud. Una flecha sola («↑» o «↓») dice hacia dónde se mueve el valor, y la cifra puede seguir dentro de lo normal. Son cifras orientativas: sirven para situar el cuadro, no para decidir sobre un paciente. El NT-proBNP no lleva cifra en «Minutos», en «Horas» ni durante la sesión: en el paciente cambia más despacio que en el simulador.

## Qué mirar en cada caso

### 1 · El corazón que falla de golpe

**Qué mirar.** Mira el ventrículo: la banda entre las dos líneas es estrecha (FEVI ↓↓) y cae el gasto. Lo que no sale se queda dentro: la aurícula se tensa y el pulmón empieza a mojarse. El perfil sale húmedo y frío. La presión arterial media no baja: las arterias se cierran (resistencia ↑). El volumen extracelular aún no ha cambiado: la congestión llega sin ganar líquido. Cambia a «Días».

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

**Qué mirar.** La válvula aórtica está estrecha: la oleada es estrecha, pero casi igual de larga (gasto =). La pared se engrosa como en la hipertensión, pero las arterias tienen calibre normal y la presión arterial no sube: el obstáculo está antes de ellas. La presión de llenado y el NT-proBNP están muy altos y la FEVI baja algo. Compara con el caso 5.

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

### 16 · Los pilares compensan la FE reducida

**Qué mirar.** El corazón del caso 38 con los cuatro pilares. Mira el sodio: ya no llega al tope, y el volumen extracelular vuelve a «=». La trama de fibrosis es más fina (el remodelado baja a menos de la mitad), la banda entre las dos líneas, algo más ancha (contractilidad de «↓↓» a «↓») y la aurícula se destensa: presión de llenado y NT-proBNP «↑», no «↑↑». No curan el daño: el perfil sigue húmedo y frío, cerca de los cortes. El potasio sube a «↑» con el antagonista. Compara con el caso 38. En «Días» todavía no se ve nada de esto: lo bueno tarda meses.

**El tratamiento.** El mismo corazón del caso 38, con los cuatro pilares: el sodio deja de acumularse, el remodelado y la congestión bajan y la contractilidad mejora algo. No curan el daño: frenan la compensación que daña.

### 17 · Pilares y asa de más

**Qué mirar.** Los pilares del caso 16 y, encima, el diurético de asa. La presión de llenado baja a «=» y el perfil pasa a seco, pero el gasto cae más y la renina y la angiotensina II vuelven a subir: el riñón defiende un volumen que ya falta. Cuando entran los pilares, la dosis del diurético se baja.

**El tratamiento.** Con los pilares el riñón ya no retiene para compensar: el diurético que hacía falta antes ahora seca de más y baja el gasto. Al entrar los pilares, el diurético se baja.

### 18 · Con el daño a tope, los pilares no bastan

**Qué mirar.** Con el daño a tope, los pilares frenan el remodelado (de «↑↑» a «↑») y el sodio sale del tope, pero la aurícula sigue tensa y el pulmón mojado: presión de llenado y NT-proBNP «↑↑». El gasto mejora mucho frente al caso 3 (el betabloqueante devuelve contractilidad), pero no basta. El potasio sube más que en el caso 16: el riñón filtra peor. Compara con el caso 19.

**El tratamiento.** Con tanto daño, los pilares frenan el remodelado, pero el corazón sigue congestionado: hace falta además quitar líquido (caso 19).

### 19 · … y con el asa, sí

**Qué mirar.** El caso 18 con el diurético de asa: sale el líquido que sobraba, el volumen extracelular vuelve a «=» y la presión de llenado baja a «↑». El precio es algo de gasto, que baja un poco. La natremia apenas cambia: con los pilares, el diurético no la empeora.

**El tratamiento.** El mismo corazón del caso 18 con el diurético de asa: sale el líquido que sobraba y la presión de llenado baja, a costa de algo de gasto.

### 20 · Resistencia al diurético y bloqueo secuencial

**Qué mirar.** Con el asa sola el corazón descompensado sigue en el tope: el sodio que el asa deja pasar lo recupera el túbulo distal. Con la tiazida (segunda situación) el sodio sale del tope, pero la natremia y el potasio bajan. La presión de llenado baja, pero sigue «↑↑» aunque el volumen ya esté por debajo de lo normal: el ventrículo dilatado es el mismo.

**El tratamiento.** Con el daño a tope el asa sola no saca al sodio del tope: el túbulo distal recupera lo que el asa deja pasar. La tiazida bloquea ese tramo (bloqueo secuencial de la nefrona): el sodio sale, a costa de la natremia y del potasio.

### 21 · Cada pilar, por separado

**Qué mirar.** Cada pilar solo, sobre el corazón del caso 38. Ninguno basta: la presión de llenado sigue «↑↑» con todos menos con el betabloqueante, que la deja en «↑». Con el IECA, el ARA-II o el ARNI el sodio sale del tope por poco; con el antagonista o el iSGLT2 solos, no. El IECA y el ARA-II dan lo mismo, y el ARNI algo más: los péptidos que protege eliminan sodio. La angiotensina II queda más baja con el IECA que con el ARA-II. El remodelado baja poco con cada uno: los pilares se suman (caso 16).

**El tratamiento.** Cada pilar solo frena algo el remodelado y ninguno basta. En el simulador el que más hace solo es el betabloqueante, porque devuelve contractilidad. Los pilares se suman (caso 16).

### 22 · ARNI frente a IECA: la trampa del BNP

**Qué mirar.** La trampa del BNP. Con el ARNI los péptidos (el BNP) están más altos que con el IECA en su lugar (segunda situación): la neprilisina los degradaba. El NT-proBNP, que no es su sustrato, está más bajo: sigue a la congestión, que es menor. En una persona sana con el ARNI (tercera situación) suben los péptidos y el NT-proBNP no se mueve.

**El tratamiento.** Con el ARNI el BNP sube por el fármaco (la neprilisina lo degradaba) y el NT-proBNP, que no es su sustrato, sigue a la congestión. Si el BNP sube con el ARNI, no quiere decir que la insuficiencia empeore.

### 23 · El betabloqueante, en minutos

**Qué mirar.** El betabloqueante recién empezado, en minutos, sobre el corazón del caso 1: baja la frecuencia y la contractilidad, y el gasto cae más que sin él (compara con el caso 1). Después abre el caso 24: el mismo fármaco, mantenido.

**El tratamiento.** Recién empezado, el betabloqueante quita al corazón dañado el empuje del simpático: la frecuencia baja y el gasto cae más que sin él.

### 24 · … y en estado estable

**Qué mirar.** El mismo betabloqueante, mantenido. Frena el remodelado que daba el simpático y devuelve parte de la contractilidad perdida (de «↓↓» a «↓»). El sodio sale del tope y el gasto no empeora. Compara con el caso 38 y con el 23.

**El tratamiento.** Mantenido durante meses, el betabloqueante frena el remodelado y devuelve parte de la contractilidad perdida: el corazón sale del tope sin perder gasto.

### 25 · El betabloqueante empezado en la descompensación

**Qué mirar.** En «Horas», desde la descompensación reciente. El betabloqueante empezado aquí resta gasto frente a las mismas horas sin tratar y no tiene tiempo de hacer nada bueno: lo bueno es de meses. Por eso no se empieza en la descompensación.

**El tratamiento.** En las horas de una descompensación, el betabloqueante que se empieza resta gasto y no tiene tiempo de hacer nada bueno: no se empieza ahí. El que ya se tomaba, si el paciente lo tolera, no se retira.

### 26 · Los pilares no actúan en horas

**Qué mirar.** En «Horas» desde el estado estable del caso 3: los pilares recién puestos no cambian el remodelado, la contractilidad ni la congestión, que siguen como la partida. El betabloqueante resta algo de gasto. Lo que hacen los pilares es de meses.

**El tratamiento.** Lo que hacen los pilares es de meses: en horas el remodelado, la contractilidad y la congestión siguen como estaban, y el betabloqueante recién puesto resta gasto.

### 27 · Asa intravenosa

**Qué mirar.** En «Horas», desde la descompensación reciente. Mira el sodio urinario y la diuresis: «↑↑» y «↑». Baja el volumen extracelular y la presión de llenado frente a las mismas horas sin tratar, y se pierde potasio. El ventrículo es el mismo: el perfil sigue húmedo y frío, menos húmedo. Compara con el caso 40, desde el tope.

**El tratamiento.** En la descompensación reciente, la furosemida por vena saca en horas sodio y agua: baja el volumen y la presión de llenado. El ventrículo es el mismo: sigue húmedo, menos.

### 28 · Asa y nitroglicerina

**Qué mirar.** La nitroglicerina dilata las venas: el ventrículo se llena menos (precarga de «↑↑» a «↑») y la presión de llenado baja mucho más que solo con el asa (caso 27). La presión arterial se sostiene y el gasto no cambia. Compara con el caso 39: sin congestión, vaciar el ventrículo solo resta gasto.

**El tratamiento.** La nitroglicerina dilata las venas: baja la precarga y, con ella, la presión de llenado, mucho más deprisa que el diurético. La presión arterial se sostiene.

### 29 · Asa de más en la compensada

**Qué mirar.** Un corazón compensado con el diurético de asa de más. La presión de llenado baja a «=» y el gasto cae: seco y frío, el perfil que faltaba. La renina y la angiotensina II suben: el riñón defiende el volumen que se le quita. El remodelado no baja: sube algo, porque la angiotensina II también remodela. El diurético alivia, no protege el ventrículo.

**El tratamiento.** Un corazón compensado que necesita su precarga: el diurético de más la quita y el gasto cae sin congestión. Es el perfil que faltaba, seco y frío.

### 30 · La FE conservada con los pilares

**Qué mirar.** La FE conservada del caso 6 con los cuatro pilares. La pared sigue igual de gruesa (rigidez como en el caso 6) y la aurícula, tensa: sigue húmeda. No hay remodelado que frenar ni contractilidad que devolver. Baja algo la congestión, a costa del gasto: el betabloqueante resta frecuencia a un ventrículo que depende de ella. El potasio sube con el antagonista.

**El tratamiento.** El ventrículo rígido sale de la sobrecarga de presión y de la edad, no de las neurohormonas: los bloqueantes neurohormonales no lo cambian. Sigue húmedo.

### 31 · La FE conservada con asa

**Qué mirar.** La FE conservada con el diurético de asa: la presión de llenado baja de «↑↑» a «↑», pero el ventrículo rígido se llena menos (precarga «↓») y el gasto baja. Con cuidado: este ventrículo depende de la precarga. Con la dosis plena queda además seco.

**El tratamiento.** Quitar volumen baja la presión de llenado del ventrículo rígido, pero el ventrículo depende de la precarga: el gasto baja. Con cuidado.

### 32 · La FE conservada con iSGLT2

**Qué mirar.** La FE conservada con el iSGLT2. En los ensayos reduce los ingresos; en el simulador apenas cambia nada: solo tiene para él una natriuresis pequeña y el freno del remodelado, y aquí no hay remodelado que frenar. Es un límite del simulador, no una lección sobre el fármaco.

**El tratamiento.** En los ensayos el iSGLT2 reduce los ingresos también en la FE conservada. En el simulador hace poco: solo tiene una natriuresis pequeña y el freno del remodelado, y aquí no hay remodelado que frenar.

### 33 · Hiperpotasemia

**Qué mirar.** Un corazón con daño leve, el riñón enfermo, un IECA y el antagonista. Mira el potasio: «↑↑», y sale el aviso. Quita el antagonista (segunda situación): el potasio baja a «↑». La creatinina «↑↑» es del riñón. Límite del simulador: aquí el potasio lo suben el riñón y el antagonista; en la clínica el IECA también suma.

**El tratamiento.** El antagonista retiene potasio, y más con un riñón que filtra poco y un IECA: hay que medirlo. Límite del simulador: aquí lo suben el riñón y el antagonista; en la clínica el IECA también suma.

### 34 · Taquimiocardiopatía con betabloqueante

**Qué mirar.** La fibrilación mantenida (caso 10) con el betabloqueante. Frena la frecuencia del ventrículo (de «↑↑» a «↑») y, con ella, devuelve al ventrículo parte de lo que la taquicardia le había quitado: la contractilidad y la FEVI vuelven a «=», por poco. Límite del simulador: el gasto baja algo (el betabloqueante resta frecuencia) y el punto del perfil cruza a «frío» por muy poco.

**El tratamiento.** Controlar la frecuencia de la fibrilación devuelve al ventrículo parte de lo que la taquicardia mantenida le había quitado.

### 35 · La fibrilación que empieza

**Qué mirar.** En «Horas», el ventrículo rígido del caso 6 y la fibrilación que empieza. La aurícula deja de contraerse y la diástole se acorta: en horas la presión de llenado sube mucho más que la partida y el gasto baja. El remodelado y la contractilidad no cambian: una fibrilación de horas no ha debilitado el ventrículo.

**La fisiología.** El ventrículo rígido del caso 6 depende de la aurícula y de una diástole larga: la fibrilación rápida que empieza sube en horas la presión de llenado. En «Horas» la fibrilación es siempre la que empieza.

### 36 · Control: sano con los pilares

**Qué mirar.** Control: los cuatro pilares en una persona sana. Bajan algo el volumen y el gasto (el perfil cruza a «seco y frío» por muy poco) y sube el potasio. La contractilidad no mejora: no hay nada que devolver.

**El tratamiento.** Sin insuficiencia, los pilares quitan algo de volumen y suben algo el potasio; no mejoran a un corazón sano.

### 37 · Control: sano con asa

**Qué mirar.** Control: el diurético de asa en una persona sana. Bajan el volumen extracelular y el potasio, y la renina sube para defender el volumen.

**El tratamiento.** El diurético saca sodio y agua también al sano: baja el volumen, se pierde potasio y la renina sube para defender el volumen.

### 38 · El abandono

**Qué mirar.** El abandono: el corazón del caso 16 sin los pilares. Vuelve el tope del sodio, el remodelado sube a «↑» y la congestión a «↑↑». Dejar el tratamiento es una causa frecuente de ingreso. Compara con el caso 16.

**La fisiología.** El corazón del caso 16 sin los pilares: vuelve a acumular sodio, a remodelarse y a congestionarse. Dejar el tratamiento es una causa frecuente de ingreso.

### 39 · Control: sano con nitroglicerina

**Qué mirar.** Control: la nitroglicerina en «Horas» sin congestión. Baja la precarga y, con ella, el gasto; la presión de llenado no tenía de qué bajar. Compara con el caso 28.

**El tratamiento.** Sin congestión, la nitroglicerina vacía un ventrículo que no tenía de más: baja la precarga y, con ella, el gasto.

### 40 · El asa intravenosa desde el tope

**Qué mirar.** El asa intravenosa desde el estado estable del caso 3, en el tope. Sale sodio por la orina (sodio urinario «↑↑»), pero la presión de llenado no se mueve: desde el tope el simulador no distingue cuánto líquido sobra. Por eso «Horas» se abre con la descompensación reciente (caso 27).

**El tratamiento.** Desde el tope de la escala el simulador no distingue cuánto líquido sobra: el diurético saca sodio, pero la presión de llenado no se mueve. Por eso se enseña desde la descompensación reciente (caso 27).

### 41 · El corazón sano se mueve

**Qué mirar.** Un corazón sano en una sesión moderada. Mira la tira de ritmo y la oleada de la aorta: la frecuencia y el gasto suben mucho («↑↑») y la banda entre las dos líneas del ventrículo se ensancha (contractilidad «↑»). La aurícula no se tensa: la presión de llenado sigue en «=», seco y caliente. Las arterias se abren (resistencia «↓») y la sistólica sube. Es la referencia: compara con los casos 42, 43 y 44.

**La fisiología.** Con el esfuerzo vuelve más sangre al corazón, late más deprisa y se contrae más: el gasto sube mucho y la presión de llenado no se mueve. El músculo que trabaja se dilata (la resistencia baja) y el riñón recibe menos sangre.

### 42 · FE reducida compensada: la reserva

**Qué mirar.** El corazón compensado del caso 4 en la misma sesión que el 41. La banda entre las dos líneas se ensancha la mitad: al miocardio dañado le queda poca reserva y el gasto sube menos que en el sano. La presión de llenado, ya alta, pasa a «↑↑»: la aurícula se tensa más y el pulmón se moja. Es la disnea de esfuerzo. El simpático queda más alto que en el sano: parte de más arriba y el músculo de este paciente manda señal de más (ergorreflejo).

**La fisiología.** La misma sesión que el caso 41: el gasto sube menos, porque al miocardio dañado le queda poca reserva para contraerse más y su curva de Frank-Starling es plana. La presión de llenado, ya alta, sube todavía: es la disnea de esfuerzo.

### 43 · FE conservada: presión sin volumen

**Qué mirar.** La FE conservada del caso 6 en la misma sesión. El ventrículo no se agranda (precarga casi igual), pero la presión de llenado sube mucho más que en el sano: el ventrículo rígido se vuelve aún más rígido con el esfuerzo. El gasto sube, y por eso el perfil pasa de «frío» a «caliente»: no es que el ejercicio lo arregle. Las flechas comparan con una persona sana en reposo; lo que hay que mirar es cuánto sube, y sube menos que en el caso 41. No sale ningún aviso: este paciente puede entrenar.

**La fisiología.** El ventrículo rígido no se llena más con el esfuerzo (la precarga casi no cambia), pero se vuelve aún más rígido: la presión de llenado sube mucho más que en el sano. El gasto sube, y por eso el perfil pasa a «caliente»: lo que se compara es cuánto sube, con el caso 41.

### 44 · La disnea de esfuerzo «inexplicada»

**Qué mirar.** La edad sola. En reposo (primera situación) la presión de llenado está en «=»: nada en la exploración. En la sesión (segunda) pasa a «↑», y en el sano sigue en «=»: es la disnea de esfuerzo «inexplicada» de la FE conservada, la que solo se ve al moverse. En un mayor que se ahoga al caminar con una exploración normal en reposo, no la des por falta de forma: cuéntalo.

**La fisiología.** En reposo, nada: la presión de llenado está normal y la ecografía puede no enseñar nada claro. Con el esfuerzo sube más que en el sano: es la FE conservada que solo se ve al moverse.

### 45 · Sesión en la insuficiencia descompensada

**Qué mirar.** El corazón descompensado del caso 3 en la sesión. El gasto sube algo, pero ni con el esfuerzo llega al de una persona sana en reposo («↓»); la sistólica casi no se mueve y el simpático se dispara: salen los dos avisos. Primero, que este paciente no debería entrenar: retiene sodio y agua sin equilibrio. Segundo, que la presión no sube con el esfuerzo: es un signo de alarma. Compara con el caso 42 (cuándo sí) y con el 46.

**La fisiología.** El corazón no responde: el gasto sigue bajo y la sistólica casi no sube, mientras el simpático se dispara. Son las dos señales de alarma juntas. Este paciente no debería estar haciendo la sesión: está descompensado.

### 46 · Descompensación por sal

**Qué mirar.** La descompensación por sal del caso 11 en la sesión. Aquí la presión sí responde y el gasto sube («↑↑»): el aviso de la presión no sale. Pero el sodio sigue en el tope y sale el aviso de sesión no indicada: tampoco se entrena hasta tratar la congestión. Compara con el caso 45.

**La fisiología.** Aquí la presión sí responde y el gasto sube, pero el paciente sigue descompensado por la sal: tampoco se entrena hasta tratar la congestión.

### 47 · Al terminar

**Qué mirar.** Al terminar la sesión del caso 42. La sistólica, la media y la resistencia quedan por debajo de las de reposo («↓»): el músculo ejercitado sigue dilatado y el simpático baja. Por eso la vuelta a la calma importa, y más con vasodilatadores. Cambia a «Antes» y a «Durante» para comparar.

**La fisiología.** Al parar, el músculo ejercitado sigue dilatado y el simpático baja: la presión queda por debajo de la de reposo durante un rato. Por eso la vuelta a la calma importa.

### 48 · Rehabilitación en la FE reducida

**Qué mirar.** El corazón del caso 4 tras meses de rehabilitación. Mira la capacidad: de «↓» a «↑». Sale sobre todo del músculo, que pasa de estar por debajo de lo normal a «↑↑»; la contractilidad casi no cambia. El remodelado y el NT-proBNP bajan muy poco (no cambian de flecha) y la frecuencia de reposo baja («↓»). El corazón cambia poco y la capacidad mucho: no se adivina con la FEVI.

**La fisiología.** Tras meses de entrenamiento el músculo usa mejor el oxígeno y la capacidad sube mucho, con la contractilidad casi igual. El corazón cambia poco: muy poco menos de remodelado y de NT-proBNP. La capacidad no se adivina con la fracción de eyección.

### 49 · Rehabilitación en la FE conservada

**Qué mirar.** La FE conservada del caso 6, entrenada. La capacidad sube, algo menos que en el caso 48, y sigue en «↓»; sube por el músculo: la pared sigue igual de gruesa (rigidez como en el 6) y la aurícula igual de tensa (presión de llenado igual). El entrenamiento no descongestiona. Compara con el caso 43.

**La fisiología.** La capacidad mejora, algo menos que en la FE reducida, y por el músculo, no por el corazón: la rigidez del ventrículo y la presión de llenado no cambian. El entrenamiento no descongestiona.

### 50 · El entrenado en la sesión

**Qué mirar.** El paciente del caso 48 en la sesión del caso 42. La misma sesión le cuesta menos: la frecuencia es mucho más baja (parte de la bradicardia de reposo) y el simpático y la presión de llenado, algo más bajos. El gasto es el mismo. La sistólica sigue subiendo: el aviso de la presión no sale.

**La fisiología.** La misma sesión que el caso 42 le cuesta menos: el músculo entrenado ya no manda señal de más (ergorreflejo) y el corazón parte de una frecuencia más baja: hace el mismo gasto con menos frecuencia y algo menos de simpático.

### 51 · Control: el sano entrenado

**Qué mirar.** Control: el sano entrenado. Bradicardia de reposo («↓») y más capacidad («↑»); el gasto, la presión de llenado y el sodio no cambian: el corazón entrenado saca más en cada latido (se llena más; el simulador no lo dibuja).

**La fisiología.** El corazón entrenado late más despacio en reposo y saca más en cada latido, porque se llena más: el gasto no cambia. Sube la capacidad.

### 52 · Con betabloqueante

**Qué mirar.** El caso 42 con el betabloqueante. La frecuencia es más baja durante la sesión (sigue «↑»), aunque sube lo mismo desde el reposo; la banda entre las dos líneas se ensancha menos (la contractilidad sube menos). El gasto y la sistólica sí suben: el aviso no sale. Con betabloqueante, la frecuencia no sirve sola para dosificar: frecuencia y Borg juntos.

**El tratamiento.** Con el betabloqueante la frecuencia es más baja en reposo y durante la sesión, aunque sube lo mismo: una frecuencia objetivo sacada de una fórmula queda demasiado alta. La contractilidad sube menos. Frecuencia y esfuerzo percibido (Borg), juntos.

### 53 · El sano a tope

**Qué mirar.** El sano a tope (sesión vigorosa). El gasto casi al máximo y la frecuencia «↑↑», pero la aurícula no se tensa: la presión de llenado en «=», seco y caliente. El corazón sano se llena deprisa en el esfuerzo sin que suba la presión.

**La fisiología.** Incluso a tope, el corazón sano se llena deprisa sin que suba la presión de la aurícula: no sale «húmedo».

### 54 · El entrenamiento no compensa la sal

**Qué mirar.** La descompensación por sal del caso 11 con el entrenamiento a tope. La capacidad sube, pero el sodio y la presión de llenado siguen en «↑↑»: el entrenamiento no compensa la sal. Sale el aviso: no se empieza un programa con el paciente descompensado. La congestión se trata con los fármacos y quitando sal.

**La fisiología.** El entrenamiento mejora la capacidad, pero el sodio y la congestión siguen ahí: la congestión se trata con los fármacos y quitando sal, no con el ejercicio.

### 55 · Estenosis aórtica: no se hace la sesión

**Qué mirar.** La estenosis aórtica grave del caso 7 en la sesión. Sale el aviso: con síntomas, el esfuerzo está contraindicado hasta que se trate la válvula. Lo que dibuja el simulador (el gasto y la sistólica suben como en el sano) no es fiable: el modelo no tiene el obstáculo fijo de la válvula.

**La fisiología.** La estenosis aórtica grave con síntomas es una contraindicación del esfuerzo. Lo que dibuja aquí el simulador (el gasto sube como en un corazón sano) no es fiable: el modelo no tiene el obstáculo fijo de la válvula.

## Textos de la vista y de la interfaz

- **Subtítulo:** Simulador de la insuficiencia cardíaca: la bomba, la congestión y el riñón · modelo cualitativo
- **Cómo empezar:** Elige un caso en la cabecera o gira un mando de causa. Después cambia la escala de tiempo. «Minutos» enseña la primera respuesta: el simpático sostiene la presión. «Días», lo que retiene el riñón. «Estado estable», el remodelado del ventrículo. «Horas», las primeras horas de una descompensación en urgencias, con los tratamientos de la pestaña «Tratamientos». Mira dónde cae el punto en el perfil hemodinámico: húmedo o seco, caliente o frío.
- **Cómo leer la vista:** El ventrículo y la aurícula izquierdos, dibujados sobre el corte. En el ventrículo, línea continua: lo lleno que está al empezar el latido (precarga). Línea ámbar discontinua: hasta dónde se vacía (FEVI); la banda entre las dos es lo que sale en cada latido. Punteada: el tamaño normal. La pared se engrosa con la rigidez, y la trama clara es la fibrosis del remodelado. La presión de llenado se ve en la aurícula, que crece y se tensa (borde ámbar), y en el pulmón, cuyos alvéolos se llenan de líquido; no en el tamaño del ventrículo. En la aurícula, el tamaño y el grosor del borde dicen lo mismo, la presión: el modelo no mide su tamaño ni su pared. La oleada ámbar que sale por la válvula aórtica y recorre la aorta: su largo es el gasto, lo que sale por minuto y no en un latido; su ancho, lo que abre la válvula. Alrededor del corazón, cada pieza es una medida: el corte de una arteria (su luz es la resistencia; el halo, la presión), la columna de la yugular (la presión venosa), los tobillos (los edemas) y la tira de ritmo (la frecuencia). En la pantalla ancha, una vena sube de la pierna a la cava inferior. Su calibre es el simpático, que la cierra un poco; no es la sangre que vuelve al corazón ni la presión venosa, que se lee en la yugular. Las líneas punteadas marcan lo normal. El resto del corazón, los pulmones y los grandes vasos son el fondo: no cambian con el modelo. Tampoco es un dato la válvula mitral, entre la aurícula y el ventrículo: se abre cuando el ventrículo se llena y se cierra cuando se vacía, en todos los casos. Con fibrilación auricular la aurícula tiene el borde dentado, tiembla en vez de contraerse y el ritmo es irregular, sin onda P. Con la pausa, o si el dispositivo tiene las animaciones reducidas, el dibujo se queda al empezar a vaciarse (la mitral cerrada, la oleada junto a la válvula aórtica) y todo se lee igual.
- **Nota bajo la vista:** **Grande no es lo mismo que congestionado.** El tamaño del ventrículo es su volumen; la congestión es su presión. Un ventrículo rígido puede tener la presión alta sin ser grande (casos 5 y 6). Las flechas son cualitativas: no son cifras de la ecografía ni de un catéter.
- **Lo que muestra la vista:** Tamaño del ventrículo (precarga) · Cuánto se vacía (entre las dos líneas) (FEVI) · Grosor de la pared (rigidez) · Trama de la pared (remodelado) · Aurícula y líquido en el pulmón (presión de llenado) · Largo de la oleada (gasto cardíaco) · Calibre de las arterias (resistencia) · Halo de la arteria (presión arterial media) · Columna de la yugular (presión venosa) · Edema de los tobillos (vol. extracelular) · Ritmo (frecuencia cardíaca)
- **Preguntas de la hoja de trabajo:**
  1. ¿El problema es que el ventrículo no se vacía, que no se llena o los dos? ¿Qué lo delata en la FEVI y en el tamaño del ventrículo?
  2. ¿En qué cuadrante del perfil está el paciente? ¿Qué signos de congestión y de bajo gasto buscarías en la exploración?
  3. ¿Qué vigilarías en la consulta de fisioterapia (disnea, edemas, peso, tolerancia al esfuerzo) y cuándo avisarías al médico?
- **Escala «Horas», nota con partida crónica:** Las primeras horas en urgencias: los tratamientos empiezan ahora; sin tratamiento no cambia nada. La fibrilación, aquí, es la que empieza
- **Escala «Horas», nota con partida aguda:** Las primeras horas en urgencias: los tratamientos empiezan ahora; sin tratamiento, la descompensación sigue su curso. La fibrilación, aquí, es la que empieza
- **Interruptor de la partida:** Partida: Descompensación reciente (días) · Estado estable. Ayuda: De dónde parte el paciente: la descompensación reciente es la de «Días» (el riñón está reteniendo); el estado estable, la del remodelado hecho. Lo lento, el remodelado, no cambia en horas
- **Sueros fuera de «Horas»:** pastilla «solo en Horas»; nota del panel: El asa y la nitroglicerina intravenosas solo actúan en «Horas»: se ponen unas horas en la descompensación. En esta escala no hacen nada.
- **Nota de tope en «Horas» (fase IC6c):** **Desde el tope no se ve.** La partida está en el tope de la escala: el simulador no distingue cuánto líquido sobra, y aquí ni el diurético ni la nitroglicerina se ven. Prueba con la descompensación reciente.

## Aviso de potasio alto (fase IC6c)

- **Potasio muy alto** (con el potasio desde 0,5 y espironolactona desde 0,15): El antagonista de mineralocorticoides retiene potasio, y más si el riñón filtra poco o se da con un IECA, un ARA-II o un ARNI. Hay que medirlo. En el simulador lo suben el antagonista y el riñón.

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
