# Insuficiencia cardíaca — Revisión de Fable 5.2 de los textos de la fase IC5

**Aprobada por Edu el 27 nov 2026 con las opciones principales.** Aplicada ese día (IC5b): F1–F3, V1–V14 y T1–T52 tal cual; P1–P10 con la opción principal (no las alternativas [MODELO] de P5 y P6); la ficha propia del perfil con el texto del apartado 5, que abre el plano; la etiqueta del cuadrante en la cabecera de «Corazón», como botón que baja al plano; los puntos de la estela a menos de un radio fundidos en «M·D»; las cinco fuentes del apartado 4, cotejadas. Las observaciones O1–O5 no cambian nada ahora: están en `calibracion.md` («Observaciones de la revisión de la IC5, para la IC6/IC7»). Ninguna relación, intensidad ni flecha esperada ha cambiado.

27 nov 2026 · revisión fisiológica y docente de `docs/insuficiencia-cardiaca/revision-fichas.md` (fichas de los 46 nodos, «Qué mirar» de los 15 casos, textos de la vista y animaciones), de las notas de `src/temas/insuficiencia-cardiaca/casos.ts`, de `terminos.ts`, de los textos del perfil (`perfil.ts` y `src/app/corazon/perfil.ts`) y de las capturas de `capturas-ic5/`. No se ha tocado código, datos ni tests: este documento es lo único que cambia. **Lo marcado [MODELO] o [DATO] no es un cambio de texto: la opción principal nunca toca el modelo.**

## Resumen

- **Los textos están bien encaminados.** Son cortos, propios, siguen los errores IC-E1–E14 y casi todas las flechas que citan son las del modelo. Las reglas de la D9 se cumplen.
- **Hay 3 errores de fisiología**, de redacción (apartado 1.1): el NT-proBNP no es «un fragmento del BNP»; la renina no «forma» la angiotensina II; el aviso de la diuresis no vale para el caso 3.
- **Hay 14 sitios donde el texto no cuadra con lo que enseña el modelo** (apartado 1.2). Los tres que más importan:
  - **Caso 11, «el corazón no excreta la sal».** El alumno lee eso y ve el sodio urinario en «↑↑», igual que en el control sano (caso 13). Lo que distingue los dos casos no es la orina: es cuánto sodio ha tenido que acumular el cuerpo para excretar lo mismo.
  - **Casos 5 y 6, perfil «húmedo y frío».** El caso 5 sale frío (gasto −0,23) y su «Qué mirar» no lo dice; el 6 dice «frío por poco». En la clínica, la FE conservada en reposo suele ser «húmeda y caliente». Hay que decirlo como límite del simulador.
  - **Creatinina y congestión (IC-E6).** La ficha dice que en la descompensada «pesa más la congestión de las venas». En el modelo pesa más la perfusión (caso 3: −0,82 frente a −0,29). El texto debe separar lo que dice la clínica de lo que hace el simulador.
- **«Tope» se usa con dos sentidos.** «Edemas a tope» y «al máximo» aparecen donde el simulador no marca «tope de escala» (volumen extracelular 0,94 y 0,92; precarga 0,94). Propongo reservar «tope» para lo que lleva la etiqueta.
- **Los nombres de fase («fase IC6», «fase IC7») salen en cuatro avisos.** El alumno no sabe qué son.
- **Fuentes:** cinco afirmaciones no tenían frase. He encontrado y cotejado frase literal en PubMed para las cinco (apartado 4). Queda una sin frase: la lista de signos de la exploración (piel, pulso, yugular…).
- **Propongo cambios en 52 grupos de textos** (T1–T52; algunos llevan varios textos del mismo asunto), **la ficha del perfil** (apartado 5) y **10 decisiones** (apartado 7), cuatro de ellas las dudas de la sesión de programación.

## Cómo lo he comprobado

He simulado con el motor real (`simular`, `aporteRelacion`) y el modelo calibrado los 15 casos en las tres escalas, más nueve variantes: sal a −1 y −0,5; hipertensión a 0,6; estenosis a 0,5; fibrilación a 0,5; daño a 0,7; daño 0,4 con enfermedad renal 0,5; edad a −1 y el caso 9 en «Minutos» y «Días». El script es desechable y está fuera del repositorio. Los números entre paréntesis son valores del modelo (−1 a +1). He leído cada texto contra esas flechas y contra las capturas (móvil 412 × 915 y escritorio 1366 × 768).

## 1. Errores

### 1.1 Errores de fisiología estándar

| # | Dónde | Qué dice | Por qué está mal | Corrección |
| --- | --- | --- | --- | --- |
| F1 | A1 · Qué es | «Un fragmento del BNP que se mide en sangre» | El NT-proBNP no sale del BNP. Los dos salen del mismo precursor (proBNP), que se parte en BNP, la hormona, y NT-proBNP, el fragmento sin acción | T37 |
| F2 | M9 · Qué hace y M10 · Qué es | «Forma angiotensina II»; «Hormona que se forma en la sangre cuando actúa la renina» | La renina no forma la angiotensina II: pone en marcha su formación, que termina la enzima convertidora. Es el mismo error F2 de la natremia | T23 y T24 |
| F3 | M21 · aviso | «En estado estable sale tanta agua como entra. Una diuresis «=» no dice que el riñón esté bien» | Vale para los casos que equilibran. En el caso 3 la diuresis sale «↓» (−0,47) en estado estable, porque no equilibra. El alumno lee «sale tanta como entra» y ve «↓» | T27 |

Dos imprecisiones menores, también en la tabla de cambios:

- **M4 · Qué es:** «Se sigue con la presión arterial» no se entiende (T19).
- **«Cómo leer la vista»:** «El chorro de la válvula aórtica es el gasto». El gasto es el **largo** del chorro; el ancho es lo que abre la válvula. En el caso 7 el chorro es fino con el gasto en «=» (T48 y T50).

### 1.2 Textos que no cuadran con lo que enseña el modelo

| # | Dónde | Qué dice | Qué enseña el modelo | Corrección |
| --- | --- | --- | --- | --- |
| V1 | C1 · caso 11, C5 · Qué hace y caso 11, nota y tope del caso 11, «Qué mirar» 11 | «el corazón no puede excretarla»; «la sal no se excreta»; «El corazón no la excreta» | En el caso 11 el sodio urinario sale «↑↑» (0,66), como en el caso 13 (0,67); la renina y la aldosterona bajan en los dos. La diferencia está en el sodio corporal: «↑» (0,18) en el sano y tope (1,00) en el enfermo; presión de llenado «=» (0,10) frente a «↑↑» (0,78) | Decir que excreta lo mismo, pero solo después de acumular mucho sodio y volumen (T3, T10, T11, T39, T44, T46, T47) |
| V2 | «Qué mirar» 5; C2 · caso 5 | No nombra el perfil | El caso 5 sale «húmedo y frío»: gasto «↓» (−0,23), más bajo que en el caso 6 (−0,19), que sí lo avisa | Decirlo, como límite (T5, T31, T41, decisión P5) |
| V3 | S4 · caso 6 | «Baja poco, pero basta para que el perfil salga frío: en reposo, en la FE conservada el gasto apenas baja» | La frase se contradice: dice que sale frío y que el gasto apenas baja | Separar lo que hace el simulador de lo que pasa en la clínica (T31) |
| V4 | A4 · aviso y caso 12; nota y «Qué mirar» del caso 12 | «pesa más la congestión de las venas»; «el riñón enfermo y la congestión se suman»; «La creatinina sube por las dos cosas» | Caso 3: la filtración baja por la perfusión (−0,82) mucho más que por la presión venosa (−0,29). Caso 12: riñón enfermo −1,27, presión venosa −0,17; la creatinina es casi la del caso 14 (0,59 frente a 0,55) | Dejar la frase clínica y añadir el límite; en el caso 12, «sobre todo por el riñón enfermo» (T38, T39, T45, T46, decisión P6) |
| V5 | C4 · Qué hace y caso 9; S5 · caso 9; nota y «Qué mirar» del caso 9 | «se dispara y el gasto cae»; «Una fibrilación puede descompensar a quien estaba estable» | El mismo ventrículo sin fibrilación es el caso 6: presión de llenado ya «↑↑» (0,54) y gasto «↓» (−0,19). Con la fibrilación: 0,80 y −0,24. Las flechas no cambian respecto al caso 6; sí respecto al 8 («↑», 0,31). En el modelo la fibrilación **suma** lo mismo en el sano y en el rígido (0,21 + 0,11) | «Se suma a la rigidez»; comparar con el 8 y con el 6; «el gasto baja» y no «cae» (T7, T8, T33, T43, T46) |
| V6 | «Qué mirar» 9 | No dice nada de la FEVI ni de la escala | En estado estable la contractilidad y la FEVI salen «↓» (−0,25 y −0,28): se suma la taquimiocardiopatía del caso 10. En «Minutos» y «Días» no hay rigidez (0,00) y el caso 9 es igual que el 8 (presión de llenado 0,31) | Una frase (T43) |
| V7 | «Qué mirar» 3 y 11; S3 · caso 3; M3 · caso 3 | «Edemas a tope»; «Al máximo» | El volumen extracelular (0,94 y 0,92) y la precarga (0,94) no llevan la etiqueta «tope de escala» (umbral 0,95; topes declarados: agua y sodio en el 3, sodio en el 11). El alumno busca la etiqueta y no está | «Muy alto», «muy marcados»; «tope» solo para el agua y el sodio (T18, T30, T40, T44) |
| V8 | M5 · casos 7 y 9; «Qué mirar» 6 | «Alta»; «la presión de llenado alta» | Rigidez «↑↑» en los dos (0,54 y 0,68); presión de llenado «↑↑» en el 6 (0,54) | «Muy alta» (T21, T42) |
| V9 | «Qué mirar» 4 y nota; C1 · caso 4 | «siguen algo altos»; «quedan algo altos»; «una congestión leve» | Presión de llenado 0,47 y NT-proBNP 0,47: «↑» casi en «↑↑» | «siguen altos (↑)» (T2, T41, T46) |
| V10 | C2 · aviso; M4 · caso 5 | «Hipertensión y estenosis aórtica sobrecargan igual el ventrículo»; «Sube con la hipertensión» | La poscarga sale «↑» por poco con la hipertensión (0,16) y «↑↑» con la estenosis (0,90). Lo que sí es igual es la rigidez («↑↑» en los dos) | «de la misma forma», no «igual»; «sube poco» (T4, T20) |
| V11 | M1 · caso 3 | «Aún más baja que en el caso 1» | −0,78 frente a −0,69: las dos «↓↓». El alumno no ve la diferencia | Decir que la flecha no cambia (T17) |
| V12 | C5 · aviso | «el perfil se acerca a «seco y frío»» | En estado estable **sale** «seco y frío, cerca de caliente» (gasto −0,17). En «Días», «seco y caliente, cerca de frío» (−0,13) | T12 |
| V13 | C7 · Qué hace | «el riñón retiene más sodio y agua» | Sola (caso 14), el sodio corporal y el volumen extracelular salen «=» (0,04 y 0,07) | Decir que sola apenas se nota (T13) |
| V14 | C1 · caso 1, «Qué mirar» 1 | «La presión arterial se sostiene»; «no baja» | La media sale «=» (0,10). La sistólica sale «↓» (−0,26) y la diastólica «↑» (0,27); no están en las salidas del tema, pero tienen ficha | «la presión arterial media» (T1, T40) |

**Observaciones del modelo que no son de texto** (para Edu; no piden cambios ahora):

- **O1 · Casos 5 y 6 «húmedos y fríos».** Sale de la 56\* (precarga −0,22) y de la poscarga. Ver decisión P5.
- **O2 · La fibrilación suma, no multiplica.** La lección «el ventrículo rígido depende más de la aurícula» pediría que la 339 pesara más con la rigidez alta. Hoy el texto puede decir «se suma» sin faltar a la verdad.
- **O3 · La congestión venosa pesa poco en la filtración** (325 frente a 40). Ver decisión P6.
- **O4 · El sodio urinario sale «↑» en «Minutos»** en el caso 1 (0,30) y en el 8 (0,22), por los péptidos y porque la aldosterona aún no actúa. Ningún texto lo promete; «Qué mirar» 1 no debe mandar ahí.
- **O5 · El daño leve (0,4) en «Minutos» sale «seco y frío, cerca de caliente»** (gasto −0,18, presión de llenado 0,04). La ficha de la sal dice que «seco y frío» no tiene caso propio: sigue siendo verdad.

## 2. Cumplimiento de las reglas

| Regla | Resultado |
| --- | --- |
| No decir que la sed responde antes o más que la ADH | **Se cumple.** Ningún texto las ordena |
| No decir que la angiotensina II da sed | **Se cumple.** M10 no nombra la sed; M14 dice «cuando sube la osmolaridad y cuando las arterias están poco llenas» |
| Sin cifras que el modelo no da | **Se cumple.** Las cinco cifras («30 %», «40 %» y «50 %», «casi la mitad», «más de la mitad de los ingresos», «dos tercios y un tercio») tienen su frase en `fuentesDeTextos` |
| No atribuir al modelo lo que no hace | **Casi.** Fallan V1, V4 y V5 |
| Frases cortas | **Casi.** «Qué mirar» 1, 2 y 11 tienen siete u ocho frases, y en el escritorio a 1366 × 768 la caja corta «La fisiología» (captura del caso 9). Los acorto en la tabla |
| Textos propios | **Se cumple.** |
| Límites del simulador dichos como límites | **Bien** en C4, M7 y «Qué mirar» 10. Faltan en los casos 5 y 6 (perfil), en A4 (creatinina) y en el caso 9 (escala) |
| No repetir | **Regular.** En los casos 6, 9, 14 y 15 «Qué mirar» y la nota («La fisiología») dicen casi lo mismo, una debajo de la otra. Decisión P10 |
| Palabras del proyecto, no de la obra | **Falla en cuatro avisos:** «fase IC6» y «fase IC7» (M5, M6, A5, A6). Decisión P8 |

## 3. Cambios de texto

Texto actual → propuesto. Lo que no aparece se queda como está.

### 3.1 Causas

| # | Dónde | Actual | Propuesto | Motivo |
| --- | --- | --- | --- | --- |
| T1 | C1 · caso 1 | «…cierra las arterias y las venas. La presión arterial se sostiene. El volumen aún no ha cambiado.» | «…cierra las arterias y las venas. La presión arterial media se sostiene («=»). El volumen aún no ha cambiado.» | V14 |
| T2 | C1 · caso 4 | «Queda una congestión leve: compensada, no curada.» | «Queda congestión (presión de llenado «↑»): compensada, no curada.» | V9 |
| T3 | C1 · caso 11 | «El mismo daño leve que en el caso 4, pero con la sal alta: el corazón no puede excretarla y se descompensa.» | «El mismo daño leve que en el caso 4, pero con la sal alta: para excretarla, el cuerpo acumula sodio hasta el tope del simulador. Se descompensa.» | V1 |
| T4 | C2 · aviso | «Hipertensión y estenosis aórtica sobrecargan igual el ventrículo, pero la estenosis no sube la presión arterial…» | «Hipertensión y estenosis aórtica sobrecargan el ventrículo de la misma forma (tiene que apretar más) y las dos lo vuelven rígido. Pero la estenosis no sube la presión arterial: el obstáculo está antes de las arterias. Compara los casos 5 y 7.» | V10 |
| T5 | C2 · caso 5 | «…La presión de llenado y el NT-proBNP están muy altos.» | Añadir: «El gasto baja poco, pero el perfil sale frío.» | V2 |
| T6 | C2 · Qué es | «La presión arterial alta durante años: aquí es una causa, una resistencia alta mantenida. Por qué sube la presión lo explica el tema de la tensión arterial.» | «La presión arterial alta durante años. Aquí es una causa: una resistencia alta mantenida. Por qué sube la presión lo explica el simulador «Tensión arterial».» | Dos puntos seguidos; el nombre del otro simulador, tal como sale en Ajustes |
| T7 | C4 · Qué hace | «Un corazón sano lo tolera; un ventrículo rígido, que depende mucho de la aurícula, se descompensa.» | «Un corazón sano lo tolera. En un ventrículo rígido, que ya tiene la presión de llenado alta y depende más de la aurícula, se suma y puede descompensarlo.» | V5 |
| T8 | C4 · caso 9 | «En un ventrículo rígido la presión de llenado se dispara y el gasto cae: compara con el caso 8.» | «Se suma a la rigidez: la presión de llenado pasa de «↑» (caso 8) a «↑↑» y el gasto baja. Compara con el caso 8 y con el 6, que es el mismo ventrículo sin fibrilación.» | V5 |
| T9 | C4 · aviso | «…Límite del simulador: no ve el riesgo de embolia ni la dilatación de la taquimiocardiopatía.» | Sin cambios en el texto. Partir el aviso en dos párrafos si la ficha lo permite: el error frecuente y el límite | Dos ideas en un aviso |
| T10 | C5 · Qué hace | «Un corazón enfermo no puede: la sal se queda como volumen y sube la presión de llenado.» | «Un corazón enfermo necesita acumular mucho más sodio y volumen para excretar lo mismo: sube la presión de llenado.» | V1 |
| T11 | C5 · caso 11 y caso 13 | 11: «Con el corazón enfermo la sal no se excreta: el ventrículo se llena mucho, sube la congestión y aparecen edemas. El sodio llega al tope del simulador.» · 13: «…el sodio urinario sube mucho y la presión de llenado casi no cambia.» | 11: «El sodio urinario sale «↑↑», como en el caso 13: en estado estable sale la sal que entra. Pero para lograrlo el sodio del cuerpo llega al tope del simulador: el ventrículo se llena mucho, sube la congestión y aparecen edemas.» · 13: «En el corazón sano, el gasto sube y el riñón excreta la sal: el sodio urinario sube mucho, el sodio del cuerpo sube poco y la presión de llenado casi no cambia.» | V1 |
| T12 | C5 · aviso | «…falta volumen, baja algo el gasto y el perfil se acerca a «seco y frío». Es el único perfil de este tema sin caso propio.» | «…falta volumen, baja algo el gasto y, en estado estable, el perfil sale «seco y frío» por poco. Es el único perfil de este tema sin caso propio.» | V12 |
| T13 | C7 · Qué hace | «Baja la TFG: sube la creatinina y el potasio, y el riñón retiene más sodio y agua. El NT-proBNP se elimina por el riñón: sube aunque el corazón esté bien.» | «Baja la TFG: suben la creatinina y el potasio. Al riñón le cuesta más eliminar sodio y agua: sola apenas se nota, pero se suma a la retención del corazón enfermo. El NT-proBNP se elimina por el riñón: sube aunque el corazón esté bien.» | V13; concordancia («suben») |
| T14 | C7 · caso 12 | «Junto al daño del corazón, empeora la congestión y la creatinina sube mucho. Es el síndrome cardiorrenal.» | «Junto al daño del corazón, empeora la congestión (presión de llenado de «↑» a «↑↑») y la creatinina sube mucho. Es el síndrome cardiorrenal.» | Dice dónde mirar (caso 4: 0,47; caso 12: 0,54) |
| T15 | C6 · caso 15 | «Sola, la presión de llenado se queda en «=»: la edad sola no es una enfermedad.» | «Sola, la presión de llenado se queda en «=», cerca de «↑»: la edad no es una enfermedad, pero deja menos margen.» | Enlaza con «cerca de húmedo» de la etiqueta |
| T16 | C3 · Qué es | «En la vista, los velos se abren menos y el chorro es fino.» | «En la vista, los velos se abren menos y el chorro es estrecho.» | «Fino» se confunde con «corto» (poco gasto); ver T48 |

### 3.2 Mecanismos

| # | Dónde | Actual | Propuesto | Motivo |
| --- | --- | --- | --- | --- |
| T17 | M1 · caso 3 | «Aún más baja que en el caso 1: el remodelado empeora el músculo.» | «Sigue en «↓↓»: el remodelado empeora el músculo, aunque la flecha ya no puede bajar más.» | V11 |
| T18 | M3 · caso 3 | «Al máximo: el ventrículo dilatado del remodelado.» | «Muy alta: el ventrículo dilatado del remodelado.» | V7 |
| T19 | M4 · Qué es | «La tensión que tiene que hacer la pared para sacar la sangre. Se sigue con la presión arterial, y la sube mucho la estenosis aórtica.» | «La tensión que tiene que hacer la pared para sacar la sangre. Depende de la presión arterial y, mucho, de lo que abre la válvula aórtica.» | No se entendía |
| T20 | M4 · caso 5 | «Sube con la hipertensión.» | «Sube poco. Lo que más cambia es la pared, que se vuelve rígida.» | V10 |
| T21 | M5 · casos 7 y 9 | «Alta: la estenosis.» · «Alta: la edad y la hipertensión. Sobre ella actúa la fibrilación.» | «Muy alta: la estenosis.» · «Muy alta: la edad y la hipertensión. A ella se suma la fibrilación.» | V8, V5 |
| T22 | M5 · aviso | «…El ejercicio supervisado mejora la capacidad funcional (se verá en la fase IC7).» | «…El ejercicio supervisado mejora la capacidad funcional.» | P8 |
| T23 | M9 · Qué hace | «Se libera cuando las arterias están poco llenas y llega poca sangre al riñón, y con el simpático. Forma angiotensina II, que estimula la aldosterona.» | «Se libera cuando las arterias están poco llenas y llega poca sangre al riñón, y con el simpático. Pone en marcha la formación de angiotensina II, que estimula la aldosterona.» | F2 |
| T24 | M10 · Qué es | «Hormona que se forma en la sangre cuando actúa la renina.» | «Hormona que se forma a partir del angiotensinógeno, por la acción de la renina y de la enzima convertidora.» | F2; es la frase aprobada en la natremia (T15 de la N5) |
| T25 | M6 · aviso | «Es lo que frenan algunos fármacos de la insuficiencia con FE reducida (se verá en la fase IC6).» | «Es lo que frenan varios fármacos de la insuficiencia con FE reducida.» | P8 |
| T26 | M16 · caso 13 | «Alto: el corazón sano saca el volumen de más y las arterias se llenan.» | «Sube: el corazón sano saca el volumen de más y las arterias se llenan.» | Sale «↑» (0,22), no «↑↑» |
| T27 | M21 · aviso | «En estado estable sale tanta agua como entra. Una diuresis «=» no dice que el riñón esté bien: mira el volumen extracelular y la natremia.» | «En estado estable, si el cuerpo equilibra, sale tanta agua como entra: una diuresis «=» no dice que el riñón esté bien. Mira el volumen extracelular y la natremia. En el caso 3 no equilibra y la diuresis sigue en «↓».» | F3 |
| T28 | M14 · aviso | «En la insuficiencia cardíaca la sed aumenta con la propia enfermedad, con los fármacos, con la restricción de líquidos y con la ansiedad.» | Sin cambios | Tenía la frase en la propuesta (PMID 29206701) pero no en `fuentesDeTextos`: añadirla (apartado 4) |
| T29 | M8 · caso 1 | «Sube en minutos: sostiene la presión y llena el ventrículo sin que cambie el volumen.» | «Sube en minutos: sostiene la presión y, al cerrar las venas, llena el ventrículo sin que cambie el volumen.» | Dice cómo (342: 0,22 de la precarga del caso 1) |

### 3.3 Salidas

| # | Dónde | Actual | Propuesto | Motivo |
| --- | --- | --- | --- | --- |
| T30 | S3 · caso 3 | «Al máximo: edemas.» | «Muy alto: edemas marcados.» | V7 |
| T31 | S4 · caso 6 (y añadir caso 5) | «Baja poco, pero basta para que el perfil salga frío: en reposo, en la FE conservada el gasto apenas baja.» | Casos 5 y 6, el mismo texto: «Baja poco, pero pasa el corte y el perfil sale frío. Es un límite del simulador: en la clínica, en reposo, la FE conservada suele estar «húmeda y caliente».» | V2, V3 (decisión P5) |
| T32 | S4 · aviso | «En la clínica el perfil no se mide con un catéter: se estima explorando. Caliente o frío se mira en la piel, el pulso y la presión; húmedo o seco, en el pulmón, la yugular y los edemas.» | Pasa a la ficha del perfil (apartado 5). Aquí queda: «Un gasto bajo no se ve en la presión arterial: mira el caso 1.» | El aviso habla del perfil, no del gasto |
| T33 | S5 · caso 9 | «Se dispara: la fibrilación en un ventrículo rígido.» | «Muy alta: la fibrilación se suma a la rigidez.» | V5 |
| T34 | S5 · aviso | «Un error frecuente es pensar que la congestión empieza con los síntomas. La presión de llenado sube días o semanas antes. Los perfiles «seco o húmedo» y «caliente o frío» son los que se usan en la clínica para ordenar la insuficiencia.» | «Un error frecuente es pensar que la congestión empieza con los síntomas. La presión de llenado sube días o semanas antes.» | La tercera frase pasa a la ficha del perfil |
| T35 | S10 · En este caso | No hay caso 1 | Añadir caso 1: «Se queda en «=»: la resistencia sube lo que baja el gasto.» | Es el caso al que manda el aviso (IC-E14) |
| T36 | S6 · caso 11 | «Muy alta: la sal retenida.» | «Muy alta: el volumen acumulado con la sal.» | V1 |

### 3.4 Analítica

| # | Dónde | Actual | Propuesto | Motivo |
| --- | --- | --- | --- | --- |
| T37 | A1 · Qué es | «Un fragmento del BNP que se mide en sangre. Sale del ventrículo cuando se estira.» | «Fragmento sin acción que el ventrículo libera junto con el BNP cuando se estira. Se mide en sangre.» | F1 |
| T38 | A4 · aviso | «Un error frecuente: «la creatinina sube por el bajo gasto». En la insuficiencia descompensada pesa más la congestión de las venas.» | «Un error frecuente: «la creatinina sube solo por el bajo gasto». En la insuficiencia descompensada pesa más la congestión de las venas del riñón. Límite del simulador: aquí las dos bajan la filtración, pero pesa más la poca perfusión.» | V4 (decisión P6) |
| T39 | A4 · caso 12; A6 · añadir caso 11; A5 · añadir caso 3 | A4: «Muy alta: el riñón enfermo y la congestión se suman.» | A4: «Muy alta: sobre todo por el riñón enfermo. Es casi la del caso 14.» · A6, caso 11: ««↑↑», como en el caso 13: la sal sale. Lo que cambia es el sodio que ha tenido que acumular el cuerpo.» · A5, caso 3: «Sube aunque la aldosterona esté muy alta: la filtración ha caído mucho.» | V4, V1; en el caso 3 el alumno ve aldosterona «↑↑» y potasio «↑» (0,21) |
| T39b | A5 y A6 · Qué hace | «…Importa con los fármacos de la insuficiencia (fase IC6).» · «…Sirve para ver si un diurético hace efecto (fase IC6).» | «…Importa con los fármacos de la insuficiencia.» · «…Sirve para ver si un diurético hace efecto.» | P8 |

### 3.5 «Qué mirar» de cada caso

| # | Caso | Propuesto (texto completo) | Motivo |
| --- | --- | --- | --- |
| T40 | 1 | «Mira el ventrículo: la banda ámbar es estrecha (FEVI ↓↓) y cae el gasto. Lo que no sale se queda dentro: la aurícula se tensa y el pulmón empieza a mojarse. El perfil sale húmedo y frío. La presión arterial media no baja: las arterias se cierran (resistencia ↑). El volumen extracelular aún no ha cambiado: la congestión llega sin ganar líquido. Cambia a «Días».» | V14; una frase menos |
| — | 2 | Sin cambios, salvo el final: «…Mira la estela del perfil: de minutos (M) a días el punto se va a la derecha, no hacia arriba.» | Nombra la letra que se ve |
| T40b | 3 | «El estado estable del mismo daño. Las hormonas, mantenidas, remodelan el ventrículo: la trama de fibrosis llena la pared, se dilata aún más y se contrae peor. No equilibra: el agua y el sodio llegan al tope del simulador y la diuresis sigue baja. Es la insuficiencia descompensada: edemas marcados, yugular alta, natremia baja por dilución y creatinina alta. Compara con el caso 4.» | V7, F3 |
| T41 | 4 y 5 | 4: «Con menos daño, algo más de volumen basta: el gasto vuelve casi a lo normal y las neurohormonas quedan casi en reposo. El perfil sale húmedo y caliente: la presión de llenado y el NT-proBNP siguen altos (↑). Compensada no es curada.» · 5: «La pared es gruesa y el ventrículo no es mayor de lo normal: se vacía bien (FEVI =), pero para llenarse necesita más presión. La aurícula está tensa y el pulmón, mojado. NT-proBNP ↑↑ con la FEVI normal: es la insuficiencia con FE conservada. El gasto baja poco, pero el perfil sale frío: en la clínica suele ser «húmedo y caliente». Cambia a «Días»: la presión arterial ya está alta y aún no hay rigidez ni congestión; tarda años. Compara con el caso 3: congestión parecida, ventrículo muy distinto.» | V9, V2. La frase de las arterias estrechas se quita: ya está en «Qué muestra la vista» |
| T42 | 6 | «La edad añade rigidez a la de la hipertensión: con menos hipertensión que en el caso 5, casi la misma congestión (presión de llenado ↑↑). Pared gruesa, ventrículo de tamaño normal y FEVI normal. El perfil sale frío por poco, como en el caso 5.» | V8; no repite la nota |
| — | 7 | «La válvula aórtica está estrecha: el chorro es estrecho, pero casi igual de largo (gasto =). La pared se engrosa como en la hipertensión, pero las arterias tienen calibre normal y la presión arterial no sube: el obstáculo está antes de ellas. La presión de llenado y el NT-proBNP están muy altos y la FEVI baja algo. Compara con el caso 5.» | Chorro (T48); FEVI «↓» (−0,23) |
| — | 8 | Sin cambios | |
| T43 | 9 | «La misma fibrilación del caso 8 en un ventrículo rígido (edad e hipertensión). Ese ventrículo ya necesita mucha presión para llenarse (es el caso 6) y depende más de la aurícula. La fibrilación se suma: la presión de llenado pasa de «↑» en el caso 8 a «↑↑» aquí, el pulmón se moja mucho más y el gasto baja. Mantenida, además, baja algo la FEVI, como en el caso 10. Solo en «Estado estable»: la rigidez tarda años y en «Minutos» y «Días» este caso es igual que el 8.» | V5, V6. «Una fibrilación puede descompensar…» se queda solo en la nota |
| — | 10 | Añadir al final: «El gasto se queda en «=»: húmedo y caliente.» | Dice el perfil |
| T44 | 11 | «La insuficiencia compensada del caso 4 con la sal alta. Mira el sodio urinario: ↑↑, como en el control (caso 13). La sal acaba saliendo, pero solo cuando el cuerpo ha acumulado mucho sodio: llega al tope del simulador. Ese volumen llena mucho el ventrículo y sube la presión de llenado y la venosa: edemas marcados. El gasto se mantiene: húmedo y caliente. Compara con el caso 13.» | V1, V7. «Es una causa frecuente de ingreso» queda en la nota (T46) |
| T45 | 12 | «El riñón enfermo se suma al daño del corazón: la presión de llenado pasa de «↑» (caso 4) a «↑↑». La creatinina y el potasio suben, sobre todo por el riñón: son casi los del caso 14. El NT-proBNP sube por el corazón y por el riñón. Compara con los casos 4 y 14.» | V4 |
| — | 13 | «Control: la sal alta en un corazón sano. Sube algo el volumen, el ventrículo se llena un poco más y el gasto sube: las arterias se llenan y el riñón excreta la sal (sodio urinario ↑↑). La renina y la aldosterona bajan. El sodio del cuerpo sube poco y la presión de llenado casi no cambia: seco y caliente.» | V1: da el dato con el que comparar |
| — | 14 y 15 | Sin cambios | |

### 3.6 Notas de los casos (`casos.ts`: «La fisiología»)

| # | Caso | Actual | Propuesto | Motivo |
| --- | --- | --- | --- | --- |
| T46 | 4 | «…La presión de llenado y el NT-proBNP quedan algo altos…» | «…La presión de llenado y el NT-proBNP quedan altos…» | V9 |
| T46 | 6 | «…Es la forma más frecuente en mayores.» | «…La mayoría de los mayores con insuficiencia cardíaca tienen la FE conservada.» | Es lo que dice la fuente nueva (PMID 28602367); mismo cambio en C2 · caso 6 no hace falta, y en C6 · caso 6: «…la mayoría de los mayores con insuficiencia tienen la FE conservada.» |
| T46 | 9 | «…La fibrilación le quita las dos cosas: el gasto cae y la presión de llenado se dispara. Una fibrilación puede descompensar a quien estaba estable.» | «…La fibrilación le quita las dos cosas: el gasto baja y la presión de llenado sube aún más. Una fibrilación puede descompensar a quien estaba estable.» | V5 |
| T46 | 11 | «Con el corazón enfermo, la sal de más no se excreta: se queda como volumen, sube la presión de llenado y aparece la congestión. Es una causa frecuente de ingreso.» | «Con el corazón enfermo, la sal de más solo se excreta cuando el cuerpo ha acumulado mucho sodio y volumen: sube la presión de llenado y aparece la congestión. Saltarse la dieta o la medicación es un desencadenante frecuente de ingreso.» | V1; la fuente nueva (PMID 19781426) habla de la dieta y la medicación juntas |
| T46 | 12 | «…La creatinina sube por las dos cosas, y el NT-proBNP también por el riñón.» | «…La creatinina sube sobre todo por el riñón enfermo, y el NT-proBNP, por el corazón y por el riñón.» | V4 |
| T47 | 11 · `topes.sodio` | «Con el corazón enfermo, la sal de más no se excreta: el sodio sigue subiendo (descompensación)» | «Con el corazón enfermo, la sal de más solo se excreta con mucho sodio acumulado: llega al tope (descompensación)» | V1. En estado estable, lo que entra y lo que sale se igualan (0,38 y −0,38) |

### 3.7 Textos de la vista, del perfil y términos

| # | Dónde | Actual | Propuesto | Motivo |
| --- | --- | --- | --- | --- |
| T48 | «Cómo leer la vista» | «El chorro de la válvula aórtica es el gasto.» | «El chorro de la válvula aórtica: su largo es el gasto; su ancho, lo que abre la válvula.» | Así lo dibuja `calculo.ts` |
| T49 | «Cómo leer la vista» | «Con la pausa, o con la animación reducida del sistema, todo esto se lee igual sin el latido.» | «Con la pausa, o si el dispositivo tiene las animaciones reducidas, todo se lee igual sin el latido.» | Más claro |
| T50 | «Lo que muestra la vista» | «Chorro de la válvula · gasto cardíaco» | «Largo del chorro · gasto cardíaco» | T48 |
| T51 | Etiqueta del perfil en la franja | «cerca de frío», «cerca de húmedo»… | Sin cambios | Se leen bien en las capturas. Los textos dicen «por poco» y cuadran con ellas |
| T52 | `terminos.ts` | `presionLlenado: […, 'perfil hemodinámico', 'congestión']` · `presionVenosa: ['presión venosa', 'yugular']` · `tfg: ['filtración glomerular', 'TFG']` · `osmP: ['osmolaridad']` · `estenosisAortica: […, 'estenosis']` | «perfil hemodinámico» abre la ficha del perfil (apartado 5) y sale de `presionLlenado`. Añadir a `presionVenosa`: «congestión de las venas» y «congestión sistémica». Añadir a `tfg`: «filtración». Añadir a `osmP`: «tonicidad». Comprobar que los pasos de la animación de la renina no se enlazan: dicen «estenosis» por la de la arteria renal y abriría la ficha de la estenosis aórtica | «Congestión de las venas del riñón» (M18, A4) abre hoy la presión de llenado izquierda; «la filtración baja» (A1, A4, M17) no enlaza |

Sin cambios, revisados: subtítulo, «Cómo empezar», nota bajo la vista («Grande no es lo mismo que congestionado»: es la mejor frase del tema), las tres preguntas de la hoja de trabajo, los nombres cortos, los nombres de los cuatro perfiles y las tres animaciones.

## 4. Fuentes nuevas

Todas de PubMed, con la frase literal en el resumen. Cotejadas el 27 nov 2026 con la normalización de `scripts/cotejo.ts` contra E-utilities (`NODE_USE_ENV_PROXY=1`): las seis frases, «OK». Van en `fuentesDeTextos` (y la del caso 11, en `Caso.fuentes`), con su artículo en `articulos`.

| Afirmación | Dónde | PMID | Frase literal |
| --- | --- | --- | --- |
| La sed aumenta con la enfermedad, los fármacos, la restricción de líquidos y la ansiedad | M14 · aviso | 29206701 (Allida et al., Curr Opin Support Palliat Care 2018; [DOI](https://doi.org/10.1097/SPC.0000000000000314)). Ya está en la bibliografía, por la 64\* | «Recent research shows that the heart failure syndrome, medications, self-care practice such as fluid restriction and anxiety contributes greatly to increased thirst in patients with heart failure.» |
| Saltarse la dieta o la medicación es un desencadenante frecuente de ingreso | Nota del caso 11 | 19781426 (Ambardekar et al., Am Heart J 2009; [DOI](https://doi.org/10.1016/j.ahj.2009.07.034)) | «Medication and dietary nonadherence are precipitating factors for heart failure (HF) hospitalization» · «Nonadherence is a common precipitant for HF admission.» |
| La mayoría de los mayores con insuficiencia tienen la FE conservada | Nota del caso 6; C6 · caso 6 | 28602367 (Upadhya y Kitzman, Heart Fail Clin 2017; [DOI](https://doi.org/10.1016/j.hfc.2017.02.005)) | «Most elderly patients, particularly women, who have heart failure, have a preserved ejection fraction.» |
| El perfil se estima con la exploración | Ficha del perfil | 12767667 (Nohria et al., J Am Coll Cardiol 2003; [DOI](https://doi.org/10.1016/s0735-1097(03)00309-7)). Ya está en la bibliografía | «Simple clinical assessment can be used to define profiles in patients admitted with HF.» |
| La enfermedad renal acompaña a menudo a la insuficiencia cardíaca | Pastilla de frecuencia de C7 (decisión P7) | 38704338 (Tuttle et al., Semin Nephrol 2024; [DOI](https://doi.org/10.1016/j.semnephrol.2024.151516)) | «There is significant overlap of this clinical syndrome with chronic kidney disease (CKD), with many shared comorbid conditions.» |

**Sin frase literal (una):** la lista de signos «caliente o frío se mira en la piel, el pulso y la presión; húmedo o seco, en el pulmón, la yugular y los edemas». El resumen de Nohria solo dice «clinical assessment of congestion and perfusion»; la lista está en el texto completo, que no está en PubMed Central. Opción principal: en la ficha del perfil, dejar la frase general y no listar los signos (así está redactada en el apartado 5). Si Edu quiere la lista, es un supuesto que tiene que validar él.

Según PubMed, todas las citas anteriores; los enlaces DOI son los de cada registro.

## 5. Ficha del perfil hemodinámico (duda 1)

**Recomendación: sí, ficha propia.** Hoy, tocar el plano abre la ficha de la presión de llenado, y lo que el alumno necesita saber del perfil está repartido en dos avisos (S4 y S5) que hablan de otra cosa. El perfil es el indicador principal del tema y tiene reglas propias (cortes, franja, estela) que ningún nodo explica.

Cómo: una ficha «de interfaz», no un nodo. Datos en el tema (por ejemplo `vista.textos.fichaIndicador`), sin «La mueven» ni «Mueve a»; en su lugar, dos enlaces a las fichas de la presión de llenado y del gasto. La abren el plano y el término «perfil hemodinámico». Las leyendas «Congestión» y «Perfusión» siguen abriendo sus nodos. No toca el motor ni el modelo.

Texto propuesto:

- **Qué es.** «Una forma de ordenar la insuficiencia cardíaca con dos preguntas. ¿Hay congestión? Húmedo o seco. ¿Llega bastante sangre a los tejidos? Caliente o frío. Salen cuatro perfiles.»
- **Cómo se lee aquí.** «El punto va a la derecha cuando sube la presión de llenado y hacia abajo cuando cae el gasto. «Húmedo» empieza donde la presión de llenado pasa a «↑»; «frío», donde el gasto pasa a «↓». En la franja rayada el punto está junto a un corte y la etiqueta añade «cerca de…». Las letras M y D marcan dónde estaba el punto, con las mismas causas, en minutos y en días.»
- **En la clínica.** «No se mide con un catéter: se estima explorando al paciente, buscando signos de congestión y de poca perfusión.»
- **Aviso.** «Límite del simulador: el corte de «frío» es la flecha «↓» del gasto. En la FE conservada (casos 5 y 6) el gasto baja poco y el punto cae en «frío» por poco; en la clínica, en reposo, suele ser «húmedo y caliente». Un perfil «caliente» tampoco es un corazón sano: mira el caso 4.»

Fuentes: PMID 12767667, con las dos frases (la de los cuatro perfiles, ya en `fuentesDeTextos`, y la nueva del apartado 4).

## 6. Las otras tres dudas de la sesión de programación

**Duda 2 · A 1366 × 768 el perfil queda bajo el pliegue.** Lo confirma la captura del caso 9: se ve el título «Perfil hemodinámico» y nada más. Es el indicador principal y «Cómo empezar» manda mirarlo. *Recomendación:* no rehacer la distribución. Poner la etiqueta del cuadrante («Húmedo y frío», con su «cerca de…») también en la cabecera de la tarjeta «Corazón», junto al título, como botón que baja hasta el plano. Es texto HTML (crece con la letra grande), cuesta una fila que ya existe y deja a la vista lo que hay que leer sí o sí. El plano sigue donde está. En el móvil no hace falta: el perfil va justo debajo del dibujo. *Alternativa:* bajar la altura del dibujo en escritorio hasta que quepa el plano; lo descarto porque encoge los rótulos del SVG.

**Duda 3 · En el caso 9 los puntos M y D casi coinciden.** No es un defecto del dibujo: es el modelo. La rigidez solo se mueve en estado estable, así que en «Minutos» (0,31; −0,20) y en «Días» (0,31; −0,18) el caso 9 es el caso 8 con la resistencia alta. *Recomendación:* cuando dos puntos de la estela queden a menos de un radio, dibujar uno solo con la etiqueta «M·D» (y «M·D·E» si coincidieran los tres). Es de interfaz y vale para cualquier caso (pasa también en el 8 y en el 10, donde la presión de llenado es 0,31 en las tres escalas). El texto del caso ya lo explica con el T43.

**Duda 4 · `docs/revision-fichas-3d.md` sin regenerar.** Lo he regenerado (`npm run revision-fichas`) y sale idéntico: no hay nada que confirmar ni que subir. No lo he tocado.

## 7. Decisiones

La coordinadora aplica la opción principal. Ninguna opción principal cambia el modelo.

| # | Qué | Opción principal | Alternativa |
| --- | --- | --- | --- |
| P1 | Ficha del perfil (duda 1) | Sí, con el texto del apartado 5 | Dejar el plano abriendo la presión de llenado y mover el aviso allí |
| P2 | Perfil bajo el pliegue (duda 2) | Etiqueta del cuadrante en la cabecera de «Corazón», que baja al plano | Encoger el dibujo |
| P3 | Puntos M y D juntos (duda 3) | Fundirlos en uno con «M·D» | Dejarlo |
| P4 | `revision-fichas-3d.md` (duda 4) | Nada: regenerado, sale idéntico | — |
| P5 | Casos 5 y 6 «húmedos y fríos» (V2, V3, O1) | Decirlo como límite del simulador en los textos (T5, T31, T41, T42 y la ficha del perfil) | [MODELO] Recalibrar para que el gasto de los casos 5 y 6 quede en «=» y añadirlos a `perfilesEsperados` como «húmedo y caliente». Es contenido docente: solo si Edu lo pide, en una fase aparte |
| P6 | Creatinina: congestión o perfusión (V4, O3) | Frase clínica más el límite (T38); caso 12, «sobre todo por el riñón» (T39, T45, T46) | [MODELO] Subir la 325 frente a la 40 para que en el caso 3 pese más la presión venosa. Solo si Edu lo pide |
| P7 | [DATO] La pastilla «poco frecuente» de «Enfermedad renal» | Quitarla en este tema. La frecuencia es de cada tema y la heredó de la hipertensión, donde la caída de la filtración sí es una causa poco frecuente. Aquí acompaña a menudo a la insuficiencia (PMID 38704338) | Dejarla |
| P8 | «fase IC6» y «fase IC7» en cuatro avisos | Quitar el paréntesis (T22, T25, T39b). Cuando lleguen los tratamientos y el ejercicio, las fichas enlazarán a ellos | Cambiarlo por «próximamente» |
| P9 | Fuentes nuevas | Añadir las cinco del apartado 4 y no listar los signos de la exploración | Listar los signos como supuesto validado por Edu |
| P10 | «Qué mirar» y «La fisiología» repetidos (casos 6, 9, 14, 15) | Aplicar los «Qué mirar» de 3.5, que ya no repiten la nota en el 6 y el 9. En el 14 y el 15 se quedan: son controles de dos frases | Quitar la nota en los controles |

## 8. Para quien lo aplique

- Los cambios T1–T52 tocan `fichas.ts`, `vista.ts`, `terminos.ts` y los textos de `casos.ts` (notas y `topes` del caso 11). Ninguno toca `esperado`, intensidades ni relaciones: las instantáneas de la hipertensión y de la natremia no cambian.
- Después: `npm run revision-fichas -- insuficiencia-cardiaca`, `npm run fuentes -- insuficiencia-cardiaca` y `NODE_USE_ENV_PROXY=1 npm run cotejar -- insuficiencia-cardiaca`.
- No se añade ninguna cifra a los textos.
- P1–P3 son de interfaz: van mejor con Opus 5.5 o Sonnet 5.5 en la sesión de programación, con capturas nuevas a 1366 × 768 y en el móvil.
- P5 y P6, si Edu elige la alternativa, son recalibración: sesión aparte y revisión de Fable 5.2, como la IC3c.
