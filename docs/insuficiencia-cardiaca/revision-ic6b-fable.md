# Insuficiencia cardíaca — Revisión de Fable 5.2 de la IC6b (calibración) y de la IC6c (textos)

**Aprobada por Edu el 27 nov 2026 con las opciones principales** (K1–K11 y W1–W48, también los 10 apartados «En la consulta de fisioterapia») y aplicada ese día en la IC6d (`docs/insuficiencia-cardiaca/calibracion.md`, sección IC6d).

27 nov 2026 · revisión de la calibración de los tratamientos (`docs/insuficiencia-cardiaca/calibracion.md`, sección IC6b) y de los textos de la IC6c (`docs/insuficiencia-cardiaca/revision-fichas.md`, «Fase IC6c (SIN REVISAR)»). No se ha tocado código, datos ni otros documentos. **Lo marcado [MODELO] cambia contenido docente** (un peso, una escala o una celda de la tabla). Edu pidió completar el tema siguiendo las recomendaciones: la coordinadora aplica las opciones principales.

## Resumen

- **La calibración se aprueba.** Los 20 ajustes están justificados, los parámetros atados cumplen J24 y los casos 1–15 no cambian. Los dos suelos (eje 0,1 y antagonista 0,1) **no se pueden subir**: lo he probado y rompen la FE conservada (K1, K2).
- **Un cambio de modelo, el potasio (K3 y K4).** La 356 quedó en 0,45 para compensar el suelo del antagonista y sube el potasio de más: el antagonista solo en una persona sana da 0,42, y el aviso «Potasio muy alto» sale en seis situaciones, no en cuatro (también con el antagonista solo en el caso 21). Además el potasio sube en horas (caso 26: de 0,21 a 0,64). Propongo la 356 en 0,30 y solo en estado estable. El aviso queda en el caso 33, que es su lección.
- **J13 se cierra como límite** (K5): no hay peso que lo arregle, y la ficha y el caso 32 ya lo dicen.
- **Los dos márgenes de 0,002 son guardas, no lecciones** (K6, K7): se ajusta la guarda, no el modelo. No toco la 89: la IC7 calibra ahora mismo con ella.
- **El caso 31 a dosis plena remodela un ventrículo con FE conservada** (remodelado 0,17, «↑» por 0,02). Con el asa en 0,8 no (K8).
- **Doce textos no dicen lo que hace el modelo** (W1–W38 los corrigen). Los más serios: «con el ARA-II la angiotensina II sube» (no sube: 0,10 frente a 0,11 sin tratar), «el gasto se mantiene» en el caso 19 (baja 0,12), «el remodelado sigue igual» en el caso 29 (sube de 0,24 a 0,35), «el gasto sube algo» con la nitroglicerina (no sube) y «la contractilidad mejora poco» en el caso 18 (mejora 0,25, lo mismo que en el 16).
- **El test relajado se devuelve a su forma estricta** (K10): solo ahorraba cuatro textos (los pilares en el caso 17) y dejaba pasar textos de relleno («Uno de los pilares.»).
- **Faltan los apartados «En la consulta de fisioterapia»** de los 10 tratamientos, que la hipertensión y la natremia sí tienen (W39–W48).
- **Fuentes nuevas, cotejadas (5 de 5):** apartado 4.

## Cómo lo he comprobado

Motor real y modelo calibrado de la rama (`0d0356e`), con `npx tsx` y scripts desechables fuera del repositorio. Reproduzco la tabla de la IC6b: una sola comparación pendiente (J13) y los mismos márgenes. Cada variante de peso se ha pasado por toda la batería (celdas de los 40 casos, las 51 comparaciones, `sinTope`, `conTope`, perfiles, sano con cada pilar y topes no declarados). Los números entre paréntesis son valores del modelo (−1 a +1).

## 1. Calibración

### K1. Suelo del eje renina-angiotensina (0,1): se queda

| Fracción | Sano con IECA: angiotensina II | Sano con ARA-II | Daño 0,6 con IECA: sodio | Caso 30: gasto (6: −0,19) | Caso 30: natremia (6: −0,03) | Batería |
| --- | --- | --- | --- | --- | --- | --- |
| **0,1** | −0,04 | 0,07 | 0,69 | −0,33 | −0,11 | pasa |
| 0,15 | −0,06 | 0,11 | 0,47 | −0,35 | −0,13 | fallan las dos guardas del caso 30 |
| 0,2 | −0,08 | 0,15 | 0,35 | −0,37 | −0,15 | fallan las dos y el sano con ARNI (volumen −0,16) |

El suelo es correcto: es lo que pide la clínica (el captopril solo no da natriuresis en la insuficiencia grave, PMID 6372563) y más fracción seca a quien no tiene de qué. Pero tiene **dos costes que la IC6c no cuenta**:

1. **La angiotensina II no enseña la diferencia entre el IECA y el ARA-II con flechas.** Caso 21: con el IECA −0,01, con el ARA-II 0,10, sin tratar 0,11. Las tres son «=». Los textos dicen «sube» y «baja»: hay que decir «queda más baja con el IECA que con el ARA-II» (W9, W12, W27).
2. **El IECA, el ARA-II y el ARNI solos hacen poco.** Caso 21, presión de llenado: sin tratar 0,83; IECA o ARA-II 0,79; ARNI 0,75; antagonista o iSGLT2 0,82; **betabloqueante 0,43**. En el simulador, el pilar que más hace solo es el betabloqueante (la 359 en 0,47). Es defendible (es el que más sube la FE), pero el caso 21 tiene que decirlo (W27).

- **Principal:** el suelo se queda en 0,1. Los dos costes, en los textos. Un test nuevo que lo deje escrito: en el caso 21, la angiotensina II con el IECA es al menos 0,08 más baja que con el ARA-II.
- **Alternativa:** 0,15, relajando las guardas del caso 30 (gasto 0,17 y natremia 0,11). Gana poco (la angiotensina II sigue en «=») y seca más al sano con los pilares.

### K2. Suelo del antagonista (0,1): se queda, y la ficha lo dice

Con la 91 en 0,25 fallan el caso 17 y las dos guardas del caso 30 (gasto −0,39, natremia −0,20); con 0,4, además los casos 18 y 19. No cabe más.

Con 0,1, el antagonista **solo se ve en el potasio y en el freno del remodelado**: en el sano no cambia nada más (volumen 0,01); en el caso 21 la actividad mineralocorticoide pasa de 0,11 a 0,09 y el sodio sigue en el tope. La ficha dice «la aldosterona alta deja de retener sodio en el colector» como si se viera.

- **Principal:** la 91 se queda. La ficha lo dice como límite (W14).
- **Alternativa:** ninguna que quepa.

### K3. La 356 en 0,30 [MODELO]

La 356 subió de 0,25 a 0,45 para que el caso 33 diera «↑↑» con margen. Se pasó:

| 356 | Sano con antagonista | Caso 16 | Caso 18 | Caso 19 | Caso 21 (antagonista solo) | Caso 30 | Caso 33 | Caso 33 sin él | Aviso en |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0,45 (ahora) | 0,42 | 0,48 | 0,57 | 0,51 | 0,53 | 0,54 | 0,70 | 0,40 | 18, 19, 21 (antagonista), 26, 30 y 33 |
| 0,35 | 0,34 | 0,40 | 0,50 | 0,43 | 0,46 | 0,47 | 0,65 | 0,40 | 18 (por 0,003), 26 y 33 |
| **0,30** | 0,29 | 0,36 | 0,47 | 0,39 | 0,42 | 0,43 | 0,62 | 0,40 | **33** (y 26, que arregla K4) |
| 0,25 | 0,25 | 0,31 | 0,43 | 0,35 | 0,37 | 0,39 | 0,59 | 0,40 | 33 |

Con 0,45, un fármaco que en RALES dio hiperpotasemia grave en pocos pacientes lleva al tope de la flecha a cualquiera con el riñón algo peor, y `calibracion.md` no cuenta la sexta situación (el antagonista solo en el caso 21: 0,53, con aviso). Un aviso que sale en casi todos los casos con pilares deja de avisar. Con 0,30 el potasio sube a «↑» con el antagonista en todos los casos y solo llega a «↑↑» con el riñón enfermo, que es la lección del caso 33. El aviso sigue saliendo donde debe: caso 33 con media dosis (0,52) y con la enfermedad renal a la mitad (0,54).

Efecto en lo demás: el potasio alimenta la aldosterona (73), así que con menos potasio todo queda un poco más seco. Caso 16: presión de llenado 0,20 → 0,18 y gasto −0,20 → −0,21. Caso 36: volumen −0,16 → −0,17. Caso 30: gasto −0,335 → −0,343 y natremia −0,108 → −0,120: **cruza la guarda del gasto por 0,007** (K7 la ajusta). Ninguna flecha de la tabla cambia.

- **Principal:** 356 = 0,30. `calibracion.md`: fila de la 356 «0,25 → 0,30» y el párrafo del aviso («sale en el caso 33; no en el 16, 18, 19, 21, 26 ni 30»). Tests: el aviso no sale en los casos 18, 19 y 30 ni con el antagonista solo en el caso 21; sale en el 33 con media dosis.
- **Alternativa (sin tocar pesos):** umbral del aviso en 0,6. El aviso queda en el 33 y el 26, pero el potasio sigue «↑↑» sin aviso en cuatro situaciones y en 0,42 en el sano. No lo recomiendo.

### K4. El potasio del antagonista no sube en horas [MODELO]

Caso 26 («Horas», partida crónica): potasio 0,21 → **0,64** en unas horas, y el texto lo cuenta como lección («en horas el potasio ya sube»). Es al revés que el título del caso: el potasio del antagonista tarda días o semanas. La 356 es de «días», y en «Horas» actúan las de minutos y días.

- **Principal:** la 356 con `tiempo: 'estable'` (es un dato del tema, no del motor). En «Horas» queda congelada con las dosis de la partida, como el remodelado (J2). Probado junto con K3: caso 26, potasio 0,32 (sube 0,11 porque el betabloqueante baja la aldosterona; sin aviso); las flechas de estado estable no cambian. Coste: en «Días» el antagonista tampoco sube el potasio (caso 16 en «Días»: 0,00); se dice en la ficha (W14).
- **Alternativa:** dejarla en «días» y quitar del caso 26 la frase del potasio. El aviso seguiría saliendo en «Horas» (0,55 con K3).

### K5. J13 (caso 32, iSGLT2): se cierra como límite

| 355 | Caso 32: presión de llenado (6: 0,539) | Caso 30: gasto | Caso 30: natremia | Batería |
| --- | --- | --- | --- | --- |
| 0,06 | 0,530 | −0,335 | −0,108 | pasa |
| 0,10 | 0,524 | −0,349 | −0,128 | fallan las dos guardas del caso 30 |
| 0,15 | 0,516 | −0,366 | −0,156 | fallan |

Confirmado: ni con 0,15 llega a bajar 0,03, y cada centésima la paga el caso 30. No es cuestión de pesos: el modelo solo tiene una natriuresis para un fármaco cuyo beneficio en la FE conservada no se explica por ella. La ficha y el caso 32 lo dicen bien; basta con dos retoques (W16, W32).

- **Principal:** deja de ser «pendiente de decisión». La comparación de J13 se sustituye por un test de límite: «caso 32: la presión de llenado no es más alta que en el 6 y cambia menos de 0,03». En `calibracion.md`, de «Pendiente» a «Límites conocidos». Sin `pendiente` en `comparaciones`.
- **Alternativa:** quitar el caso 32. No: el límite enseña.

### K6. Caso 23 (margen 0,002): la guarda a 0,07

Gasto −0,633 frente a −0,531: baja 0,102 y la comparación pide 0,1. Subir la 89 lo arreglaría solo a medias (con 0,26, probado junto con K3, el margen queda en 0,011 y fallan las guardas del caso 30), y **la 89 es la que usa la IC7 en la sesión de ejercicio**, que se está calibrando ahora.

- **Principal:** la comparación pasa a «al menos 0,07 más bajo» (margen 0,032). La lección no cambia: el gasto cae más que sin él, y la contractilidad y la frecuencia lo acompañan. La 89 no se toca.
- **Alternativa:** dejar 0,1 con el margen de 0,002 anotado.

### K7. Caso 30 (margen 0,002): guardas a 0,19 y 0,13

Las dos guardas del caso 30 son mías (J14) y eran para evitar el −0,43 y el −0,32 de la primera prueba. El gasto baja por el betabloqueante (−0,08 él solo) y por el ARNI (−0,05); el antagonista y el iSGLT2 no restan. Que el betabloqueante reste gasto a un ventrículo rígido que depende de la frecuencia es fisiología, no un defecto, y el caso dice «a costa del gasto».

- **Principal** (con K3): «gasto no más bajo que en el 6 en más de **0,19**» (−0,343 frente a −0,187: margen 0,034) y «natremia no más baja en más de **0,13**» (−0,120 frente a −0,027: margen 0,037). La natremia sigue en «=».
- **Alternativa:** dejar 0,15 y 0,1 y no aplicar K3 (entonces vale la alternativa de K3).

### K8. Caso 31: el asa en 0,8 [MODELO]

| Asa | Presión de llenado (6: 0,54) | Gasto | Volumen | Precarga | Remodelado |
| --- | --- | --- | --- | --- | --- |
| 1 (ahora) | 0,35 | −0,39 | −0,21 | −0,31 | **0,17 («↑»)** |
| **0,8** | 0,41 | −0,34 | −0,09 | −0,28 | 0,08 |
| 0,5 | 0,47 | −0,28 | 0,04 | −0,22 | 0,00 |

A dosis plena la angiotensina II llega a 0,44, pasa el umbral de la 329 y la pared del ventrículo de FE conservada se dibuja con trama de fibrosis. El paciente está además seco (volumen «↓»): son dos lecciones en un caso que solo quiere una (el ventrículo rígido depende de la precarga).

- **Principal:** dosis del caso 31 en 0,8 (`DOSIS_ASA_FE_CONSERVADA`). Cumple la tabla: presión de llenado de «↑↑» a «↑» y 0,13 más baja que en el 6, gasto «↓», precarga «↓». Añadir a su expectativa remodelado «=» y volumen «=».
- **Alternativa:** dosis plena y contarlo en el texto («el diurético de más despierta la angiotensina II, que también remodela»). Es verdad en el modelo, pero aquí queda a 0,02 del umbral.

### K9. Lo que se queda como está

- **Caso 29, remodelado.** Con el asa de más el remodelado **sube** (0,24 en el caso 4 → 0,35), por la angiotensina II. No es un defecto: es por qué el diurético no mejora el pronóstico. El texto decía lo contrario (W30, W17).
- **Caso 34, gasto.** Con el betabloqueante el gasto pasa de −0,09 a −0,16 y el perfil, de «húmedo y caliente» a «húmedo y frío» por 0,01. La guarda (0,1) se cumple. Se dice en el texto (W33); el mismo límite del corte que en los casos 5 y 6.
- **Caso 36.** El sano con los pilares queda «seco y frío» por 0,02 (volumen y gasto −0,17 con K3). Se dice en el texto (W35).
- **Márgenes de menos de 0,03 que no toco:** caso 21 (antagonista e iSGLT2, remodelado: 0,005), caso 22 (péptidos: 0,017), caso 24 (remodelado: 0,015), casos 26 y 35 (contractilidad como la partida: 0,018 y 0,016). Dependen cada uno de un solo parámetro atado (la suma de 0,6 de la 302, la 353) y no pueden moverse sin romper otra restricción. Se quedan anotados.
- **«Horas» desde la partida crónica** funciona en los corazones que equilibran (caso 4 con asa intravenosa: presión de llenado 0,47 → 0,28; caso 6: 0,54 → 0,44). Solo el tope no se ve, y tampoco con la nitroglicerina (0,90 → 0,89): la nota de tope tiene que nombrarla (W37).

### K10. El test «cada causa tiene texto»: vuelve a ser estricto

El test de `tests/corazon-vista.test.ts` acepta ahora que, en un caso de tratamiento, tenga texto «alguno de sus tratamientos». He contado qué ahorra: **cuatro textos** (ARNI, betabloqueante, antagonista e iSGLT2 en el caso 17). A cambio deja pasar relleno: «Uno de los pilares.» (iSGLT2 en los casos 18, 19 y 30), «Con los otros pilares y el asa.» (betabloqueante, 19), «Con la nitroglicerina.» (asa intravenosa, 28). Quien abre la ficha de un tratamiento girado espera leer qué hace ahí.

- **Principal:** el test vuelve a la regla de la hipertensión: en un caso de tratamiento, **cada** tratamiento del caso tiene su «En este caso» (los de `farmacos`; los de `ajustes`, como ahora). Los cuatro textos que faltan y los de relleno están en W18–W24. Añadir además: cada tratamiento tiene `consulta` (W39–W48).
- **Alternativa:** dejar el test relajado y cambiar solo los de relleno.

### K11. Orden de aplicación

K3, K4, K7 y K8 cambian números de casos con el antagonista o con el asa; **no tocan la 89, la 359 ni ningún caso 1–15** (la instantánea pasa sin regenerar: son relaciones cuyo origen es un tratamiento). La IC7 usa el betabloqueante: no le afecta. Aun así, conviene aplicarlas **después** de que la sesión de la IC7b-c suba sus cambios, o avisarla, por si alguno de sus casos lleva los cuatro pilares.

## 2. Textos

Reglas: las de J23 y las de `docs/natremia/revision-d9-fable.md` (no decir más de lo que el modelo enseña; lo que es límite, se llama límite). Los textos propuestos valen con las opciones principales de K3, K4 y K8. Donde no pongo nada, el texto se aprueba como está.

### 2.1 Fichas de los tratamientos

| # | Dónde | Actual | Propuesto | Motivo |
| --- | --- | --- | --- | --- |
| W1 | ARNI · Qué hace | «…Es uno de los cuatro pilares de la insuficiencia con FE reducida, en lugar del IECA.» | «…Es uno de los cuatro pilares de la insuficiencia con FE reducida y ocupa el lugar del IECA.» | «Pilares, en lugar del IECA» se leía como si los pilares sustituyeran al IECA |
| W2 | ARNI · caso 16 | «Junto a los otros pilares, el sodio sale del tope y los péptidos suben algo más que la congestión: protege el BNP.» | «Junto a los otros pilares, el sodio deja de acumularse. Los péptidos quedan algo más altos de lo que pide la congestión: el fármaco los protege.» | «Suben más que la congestión» compara dos cosas distintas |
| W3 | ARNI · caso 19 | «Con los otros pilares y el asa: la congestión baja a «↑».» | «Con los otros pilares y el asa. Lo que baja aquí la congestión es el asa.» | Dice qué hace cada uno |
| W4 | ARNI · caso 21 | «Solo, frena algo el remodelado y saca al sodio del tope: hace lo que el IECA y algo más.» | «Solo, frena algo el remodelado y saca al sodio del tope, algo más que el IECA: los péptidos que protege eliminan sodio. La congestión sigue «↑↑».» | Sodio 0,44 frente a 0,69; presión de llenado 0,75 |
| W5 | ARNI · caso 30 | «En la FE conservada no hay remodelado que frenar.» | «En la FE conservada no hay remodelado que frenar. Quita algo de volumen: la presión de llenado baja un poco y el gasto también.» | Es lo que hace (0,54 → 0,50; gasto −0,19 → −0,24) |
| W6 | ARNI · aviso | «…es el que se mira. No se da con un IECA (angioedema) ni con otro ARA-II. …» | «…es el que se mira. No se da con un IECA (los dos suben la bradicinina: angioedema) ni con un ARA-II (ya lleva uno). …» | «Otro ARA-II» pide saber que el valsartán lo es |
| W7 | IECA · Qué hace | «Se forma menos angiotensina II: baja la aldosterona, el riñón retiene menos sodio y las arterias se abren algo. Frena el remodelado que sigue al daño. En el simulador corta también el tono normal de la vía: ese corte es su acción natriurética.» | «Se forma menos angiotensina II: baja la aldosterona, el riñón retiene menos sodio y las arterias se abren algo. Frena el remodelado que sigue al daño. En el simulador su efecto es pequeño: quita algo de volumen y casi no mueve la resistencia ni la presión.» | «Corta el tono normal de la vía» es jerga del modelo. Y hay que decir el tamaño (sano con IECA: volumen −0,05, resistencia 0,01) |
| W8 | IECA · caso 21 | «Solo, frena algo el remodelado y saca al sodio del tope. La angiotensina II baja.» | «Solo, frena algo el remodelado y saca al sodio del tope por poco: la congestión sigue «↑↑». La angiotensina II queda más baja que con el ARA-II.» | K1: −0,01 frente a 0,11 sin tratar, las dos «=» |
| W9 | IECA · aviso | «En el simulador el IECA y el ARA-II hacen lo mismo: bloquean el mismo eje con la misma fracción. …» | «En el simulador el IECA y el ARA-II hacen lo mismo; solo cambia la angiotensina II, que queda más baja con el IECA. La diferencia es pequeña: las dos flechas son «=». …» (el resto, igual) | «Con la misma fracción» es jerga; y el límite de K1 |
| W10 | ARA-II · Qué hace | «La angiotensina II se forma y sube, pero no actúa: no cierra las arterias, no estimula la aldosterona y no remodela. Frena el remodelado que sigue al daño.» | «La angiotensina II se sigue formando, pero no actúa: no cierra las arterias ni estimula la aldosterona. Frena el remodelado que sigue al daño.» | En el modelo no sube. «No remodela» y «frena el remodelado» decían lo mismo dos veces |
| W11 | ARA-II · caso 21 | «Hace lo mismo que el IECA, pero la angiotensina II sube: el bloqueo está en el receptor.» | «Hace lo mismo que el IECA, pero la angiotensina II no baja: el bloqueo está en el receptor.» | 0,10 frente a 0,11 sin tratar |
| W12 | ARA-II · aviso | «La angiotensina II sube con el ARA-II, al contrario que con el IECA: el bloqueo está en el receptor. El ARNI ya lleva un ARA-II: juntos doblan el bloqueo.» | «En la clínica la angiotensina II sube con el ARA-II (la renina queda sin freno) y baja con el IECA. En el simulador solo se ve que queda más alta que con el IECA. El ARNI ya lleva un ARA-II: no se dan juntos.» | K1 |
| W13 | Betabloqueante · casos 18, 19 y 22 | 18: «…la contractilidad mejora poco.» · 19: «Con los otros pilares y el asa.» · 22: «Uno de los pilares de las tres situaciones (en el sano, solo el ARNI).» | 18: «Con el daño a tope devuelve parte de la contractilidad, que sigue «↓↓», y el gasto mejora. La congestión sigue.» · 19: «Con los otros pilares y el asa: sostiene el gasto mientras el asa quita líquido.» · 22: «Uno de los pilares en las dos primeras situaciones.» | 18: −0,78 → −0,53, lo mismo que en el 16; gasto −0,61 → −0,27. 22: en la tercera situación no está |
| W14 | Antagonista · Qué hace y aviso | Qué hace: «La aldosterona alta deja de retener sodio en el colector. Fuera del riñón, limita la fibrosis: frena el remodelado que sigue al daño. Retiene potasio.» · Aviso: «Hay que medir el potasio, sobre todo con un IECA, un ARA-II o un ARNI y con el riñón que filtra poco. Límite del simulador: el potasio lo sube una relación directa del fármaco, y el IECA no le suma.» | Qué hace: «La aldosterona deja de retener sodio y de eliminar potasio en el colector. Fuera del riñón, limita la fibrosis: frena el remodelado que sigue al daño.» · Aviso: «Hay que medir el potasio, sobre todo con un IECA, un ARA-II o un ARNI y con el riñón que filtra poco. Límites del simulador: aquí solo se ven el potasio y el freno del remodelado; el sodio casi no cambia. El potasio sube solo en estado estable (en la clínica tarda días o semanas) y el IECA no le suma.» | K2 y K4. «Una relación directa del fármaco» es jerga |
| W15 | Antagonista · casos | 18: «El potasio llega a «↑↑»: sale el aviso.» · 19: «El potasio sigue en «↑↑»: sale el aviso.» · 21: «Solo no saca al sodio del tope; sube el potasio.» · 22: «Uno de los pilares de las dos primeras situaciones.» · 26: «En horas el potasio ya sube.» · 30: «El potasio sube a «↑↑»: sale el aviso.» | 18: «Frena algo el remodelado. El potasio sube más que en el caso 16: el riñón filtra peor.» · 19: «Con el asa el potasio sube menos: el diurético lo elimina.» · 21: «Solo no saca al sodio del tope: sube el potasio y frena algo el remodelado.» · 22: «En las dos primeras situaciones: el potasio es el mismo con el ARNI que con el IECA.» · 26: «En horas no hace nada: su efecto sobre el potasio y el remodelado tarda.» · 30: «No cambia el ventrículo rígido. El potasio sube.» | K3 y K4: potasio 0,47, 0,39, 0,42, 0,32 y 0,43, sin aviso |
| W16 | iSGLT2 · Qué hace y aviso | Qué hace: «Elimina algo de sodio sin activar las neurohormonas y frena el remodelado que sigue al daño. Cómo protege el corazón no está claro.» · Aviso: «En los ensayos reduce los ingresos con la FE reducida y con la conservada. En el simulador hace menos que en la clínica: solo tiene una natriuresis pequeña y el freno del remodelado.» | Qué hace: igual. · Aviso: «En los ensayos reduce los ingresos con la FE reducida y con la conservada, y no se sabe bien por qué. Límite del simulador: solo tiene una natriuresis pequeña y el freno del remodelado, así que hace menos que en la clínica; en la FE conservada, casi nada (caso 32).» | J13 cerrado como límite, con el caso donde se ve |
| W17 | Asa · Qué hace y aviso | Qué hace: «…baja el volumen y, con él, la presión de llenado. No cambia el ventrículo: ni el remodelado ni la contractilidad.» · Aviso: «…Con más de la cuenta seca de más y el gasto cae: cuando entran los pilares, el diurético se baja.» | Qué hace: «…baja el volumen y, con él, la presión de llenado. No mejora el ventrículo: ni frena el remodelado ni devuelve contractilidad.» · Aviso: «…Con más de la cuenta seca de más: el gasto cae y el riñón responde con renina y angiotensina II, que también remodelan (caso 29). Cuando entran los pilares, el diurético se baja.» | K9: en el caso 29 el remodelado sube de 0,24 a 0,35 |

**«En este caso» que faltan o son de relleno (K10):**

| # | Ficha · caso | Actual | Propuesto |
| --- | --- | --- | --- |
| W18 | ARNI · 17 | (no hay) | «Sigue frenando el remodelado; con el asa de más, la renina y la angiotensina II vuelven a subir y él bloquea parte de lo que hacen.» |
| W19 | Betabloqueante · 17 | (no hay) | «La contractilidad es la del caso 16: lo que cambia aquí es el volumen, que el asa deja corto.» |
| W20 | Antagonista · 17 | (no hay) | «El potasio sigue «↑»: el asa elimina algo y el antagonista lo retiene.» |
| W21 | iSGLT2 · 17 | (no hay) | «Su pequeña natriuresis se suma a la del asa.» |
| W22 | iSGLT2 · 16, 18, 19, 30 y 36 | 16: «Junto a los otros pilares. Solo hace poco: elimina algo de sodio y frena algo el remodelado.» · 18, 19 y 30: «Uno de los pilares.» · 36: «En el sano, uno de los pilares.» | 16: «Junto a los otros pilares: elimina algo de sodio y frena algo el remodelado. Solo hace poco (caso 21).» · 18: «Frena algo el remodelado; no basta para quitar la congestión.» · 19: «Su pequeña natriuresis se suma a la del asa.» · 30: «Aquí no hay remodelado que frenar: casi no cambia nada (caso 32).» · 36: «En el sano no cambia casi nada.» |
| W23 | Asa intravenosa · Qué hace, caso 28 | Qué hace: «…Pierde potasio. Solo actúa en «Horas».» · 28: «Con la nitroglicerina.» | Qué hace: «…Se pierde potasio. Solo actúa en «Horas».» · 28: «Quita volumen mientras la nitroglicerina baja la precarga: juntas bajan la presión de llenado mucho más que cada una.» |
| W24 | Asa · 19 y 31 | 19: «Con los pilares, baja la congestión sin que caiga más el gasto.» · 31: «En la FE conservada baja la congestión y el gasto.» | 19: «A media dosis, con los pilares: baja la congestión de «↑↑» a «↑». El gasto baja algo.» · 31: «En la FE conservada baja la congestión, pero también la precarga y el gasto.» |

**Los dos intravenosos:**

| # | Dónde | Actual | Propuesto | Motivo |
| --- | --- | --- | --- | --- |
| W25 | Nitroglicerina · Qué hace | «Dilata sobre todo las venas: el ventrículo se llena menos y baja la presión de llenado, más deprisa que con el diurético. A dosis altas dilata también las arteriolas: con la contractilidad baja, el gasto sube algo. Solo actúa en «Horas».» | «Dilata sobre todo las venas: el ventrículo se llena menos y la presión de llenado baja más que con el diurético en las mismas horas. A dosis altas dilata también las arteriolas: al ventrículo débil le cuesta menos vaciarse y el gasto se mantiene aunque se llene menos. Solo actúa en «Horas».» | En el modelo el gasto no sube (−0,49 con y sin ella); en el sano cae (caso 39). «Más deprisa» no se ve: se ve «más» (0,47 frente a 0,55) |
| W26 | Asa intravenosa · aviso | «Desde el tope de la escala (la partida «Estado estable» de un corazón descompensado) el simulador no distingue cuánto líquido sobra y el diurético no se ve: se enseña desde la descompensación reciente. Límite: en los primeros minutos la furosemida por vena empeora algo la bomba (cierra las arterias); el simulador no lo ve.» | «Límites del simulador. Desde el tope de la escala (la partida «Estado estable» de un corazón descompensado) no distingue cuánto líquido sobra y el diurético no se ve: pruébalo desde la descompensación reciente. Y no ve que, en los primeros minutos, la furosemida por vena cierra las arterias y empeora algo la bomba.» | Orden: los dos son límites |

### 2.2 «Qué mirar» y notas de los casos 16–40

Sin cambios: 22, 24, 25, 27, 35, 37, 38, 39 y 40.

| # | Caso | Actual | Propuesto | Motivo |
| --- | --- | --- | --- | --- |
| W27 | 21 · Qué mirar y nota | Qué mirar: «…Con el IECA, el ARA-II, el ARNI o el betabloqueante el sodio sale del tope; con el antagonista o el iSGLT2 solos, no. El IECA y el ARA-II dan lo mismo; el ARNI algo más (los péptidos que protege eliminan sodio). Con el ARA-II la angiotensina II sube; con el IECA, baja. El remodelado baja poco con cada uno: los pilares se suman (caso 16).» · Nota: «Cada pilar solo frena algo el remodelado; el IECA y el ARA-II hacen lo mismo y el ARNI, al menos lo que ellos. Con el iSGLT2 solo, el sodio sigue en el tope: los pilares se suman.» | Qué mirar: «Cada pilar solo, sobre el corazón del caso 38. Ninguno basta: la presión de llenado sigue «↑↑» con todos menos con el betabloqueante, que la deja en «↑». Con el IECA, el ARA-II o el ARNI el sodio sale del tope por poco; con el antagonista o el iSGLT2 solos, no. El IECA y el ARA-II dan lo mismo, y el ARNI algo más: los péptidos que protege eliminan sodio. La angiotensina II queda más baja con el IECA que con el ARA-II. El remodelado baja poco con cada uno: los pilares se suman (caso 16).» · Nota: «Cada pilar solo frena algo el remodelado y ninguno basta. En el simulador el que más hace solo es el betabloqueante, porque devuelve contractilidad. Los pilares se suman (caso 16).» | K1: es lo que se ve (presión de llenado 0,79, 0,79, 0,75, 0,43, 0,82 y 0,82) |
| W28 | 16 · Qué mirar | «…La trama de fibrosis es más fina (remodelado «=»), la banda ámbar algo más ancha (contractilidad de «↓↓» a «↓») y la aurícula se destensa: presión de llenado y NT-proBNP «↑», no «↑↑». No curan el daño: el perfil sigue húmedo y frío, cerca de los cortes. El potasio sube con el antagonista. Compara con el caso 38.» | «…La trama de fibrosis es más fina (el remodelado baja a menos de la mitad), la banda ámbar algo más ancha (contractilidad de «↓↓» a «↓») y la aurícula se destensa: presión de llenado y NT-proBNP «↑», no «↑↑». No curan el daño: el perfil sigue húmedo y frío, cerca de los cortes. El potasio sube a «↑» con el antagonista. Compara con el caso 38. En «Días» todavía no se ve nada de esto: lo bueno tarda meses.» | El remodelado está a 0,007 del umbral (0,143): mejor no citar la flecha. En «Días» los pilares solo restan (gasto −0,34 frente a −0,22) |
| W29 | 18 y 19 · Qué mirar y notas | 18: «…Sale el aviso de potasio: con el antagonista y el riñón que filtra peor, el potasio llega a «↑↑». Compara con el caso 19.» · 19 Qué mirar: «…la presión de llenado baja a «↑». El gasto se mantiene. La natremia no baja más: con los pilares, el diurético no la empeora.» · 19 nota: «…sale el líquido que sobraba y la presión de llenado baja sin que caiga más el gasto.» | 18: «…El gasto mejora mucho frente al caso 3 (el betabloqueante devuelve contractilidad), pero no basta. El potasio sube más que en el caso 16: el riñón filtra peor. Compara con el caso 19.» · 19 Qué mirar: «…la presión de llenado baja a «↑». El precio es algo de gasto, que baja un poco. La natremia apenas cambia: con los pilares, el diurético no la empeora.» · 19 nota: «…sale el líquido que sobraba y la presión de llenado baja, a costa de algo de gasto.» | K3 (sin aviso). Caso 19: gasto −0,27 → −0,39, no «se mantiene». Caso 18: gasto −0,61 → −0,27 |
| W30 | 29 · Qué mirar | «…La renina y la angiotensina II suben: el riñón defiende el volumen que se le quita. El remodelado sigue igual: el diurético no cambia el ventrículo.» | «…La renina y la angiotensina II suben: el riñón defiende el volumen que se le quita. El remodelado no baja: sube algo, porque la angiotensina II también remodela. El diurético alivia, no protege el ventrículo.» | K9: 0,24 → 0,35 |
| W31 | 20, 23, 26, 28 y 31 · Qué mirar | 20: «…La presión de llenado sigue «↑↑»: el ventrículo es el mismo.» · 23: «…el gasto cae más que sin él (compara con el caso 1). La banda ámbar se estrecha. Cambia a «Estado estable» y mira el caso 24.» · 26: «…El betabloqueante resta algo de gasto y el antagonista sube el potasio. Lo que hacen los pilares es de meses.» · 28: «…la presión de llenado baja mucho más que solo con el asa (caso 27). La presión arterial se sostiene. …» · 31: «La FE conservada con el diurético de asa: la presión de llenado baja de «↑↑» a «↑», pero el ventrículo rígido se llena menos (precarga «↓») y el gasto baja. Con cuidado: este ventrículo depende de la precarga.» | 20: «…La presión de llenado baja, pero sigue «↑↑» aunque el volumen ya esté por debajo de lo normal: el ventrículo dilatado es el mismo.» · 23: «…el gasto cae más que sin él (compara con el caso 1). Después abre el caso 24: el mismo fármaco, mantenido.» · 26: «…El betabloqueante resta algo de gasto. Lo que hacen los pilares es de meses.» · 28: «…la presión de llenado baja mucho más que solo con el asa (caso 27). La presión arterial se sostiene y el gasto no cambia. …» · 31: igual, y al final: «…depende de la precarga. Con la dosis plena queda además seco.» | 20: volumen −0,26 con presión de llenado 0,55. 23: la FEVI cambia 0,02, no se ve; y el caso 24 es otro daño (0,6), no «cambiar de escala». 26: K4. 31: K8 |
| W32 | 30 y 32 · Qué mirar | 30: «…Baja algo la congestión, a costa del gasto, y el potasio sube con el antagonista: sale el aviso.» · 32: «…en el simulador apenas cambia nada: la natriuresis del modelo es pequeña y aquí no hay remodelado que frenar. Es un límite del simulador.» | 30: «…Baja algo la congestión, a costa del gasto: el betabloqueante resta frecuencia a un ventrículo que depende de ella. El potasio sube con el antagonista.» · 32: «…en el simulador apenas cambia nada: solo tiene para él una natriuresis pequeña y el freno del remodelado, y aquí no hay remodelado que frenar. Es un límite del simulador, no una lección sobre el fármaco.» | K3 y K7 (de dónde sale la caída del gasto). 32: que nadie concluya que el iSGLT2 no sirve |
| W33 | 34 · Qué mirar | «…la contractilidad vuelve a «=». La FEVI mejora.» | «…la contractilidad y la FEVI vuelven a «=», por poco. Límite del simulador: el gasto baja algo (el betabloqueante resta frecuencia) y el punto del perfil cruza a «frío» por muy poco.» | K9: gasto −0,09 → −0,16; contractilidad −0,12 |
| W34 | 33 · Qué mirar y nota | Qué mirar: «…La creatinina «↑↑» es del riñón. En el simulador el potasio lo sube el antagonista; el IECA no le suma.» · Nota: «…En el simulador lo sube el antagonista; el IECA no le suma.» | Qué mirar: «…La creatinina «↑↑» es del riñón. Límite del simulador: aquí el potasio lo suben el riñón y el antagonista; en la clínica el IECA también suma.» · Nota: «…Límite del simulador: aquí lo suben el riñón y el antagonista; en la clínica el IECA también suma.» | J8 pedía decir las dos mitades: el riñón pone 0,40 de los 0,62 |
| W35 | 36 · Qué mirar | «Control: los cuatro pilares en una persona sana. Baja algo el volumen y el gasto, y sube el potasio. La contractilidad no mejora: no hay nada que devolver.» | «Control: los cuatro pilares en una persona sana. Bajan algo el volumen y el gasto (el perfil cruza a «seco y frío» por muy poco) y sube el potasio. La contractilidad no mejora: no hay nada que devolver.» | Sujeto plural; y el perfil, que sorprende |
| W36 | 17 · Qué mirar | «…el riñón defiende un volumen que ya falta. Con los pilares, el diurético se baja.» | «…el riñón defiende un volumen que ya falta. Cuando entran los pilares, la dosis del diurético se baja.» | «El diurético se baja» se leía raro |

### 2.3 Textos de «Horas» y avisos

| # | Dónde | Actual | Propuesto | Motivo |
| --- | --- | --- | --- | --- |
| W37 | Nota de tope | «**Desde el tope no se ve.** La partida está en el tope de la escala: el simulador no distingue cuánto líquido sobra y aquí el diurético no se ve. Prueba con la descompensación reciente.» | «**Desde el tope no se ve.** La partida está en el tope de la escala: el simulador no distingue cuánto líquido sobra, y aquí ni el diurético ni la nitroglicerina se ven. Prueba con la descompensación reciente.» | K9: la nitroglicerina tampoco (0,90 → 0,89) y la nota sale con cualquiera de los dos |
| W38 | Aviso de potasio | «El antagonista de mineralocorticoides retiene potasio, y más con un IECA, un ARA-II o un ARNI y si el riñón filtra poco. Hay que medirlo.» | «El antagonista de mineralocorticoides retiene potasio, y más si el riñón filtra poco o se da con un IECA, un ARA-II o un ARNI. Hay que medirlo. En el simulador lo suben el antagonista y el riñón.» | El aviso es lo único que lee quien no abre la ficha: el límite de J8 tiene que estar aquí |

Se aprueban sin cambios: las dos notas de «Horas», el interruptor de la partida y su ayuda, la nota de los intravenosos fuera de «Horas», «Cómo empezar» y los dos avisos de combinación. Un detalle del script: `docs/insuficiencia-cardiaca/revision-fichas.md` titula la sección «Tratamientos (fase N6c)»; en este tema es la IC6c.

### 2.4 «En la consulta de fisioterapia» (campo `consulta`, nuevo en los 10 tratamientos)

La hipertensión y la natremia lo tienen en cada fármaco; aquí falta, y es lo que más usa quien lee desde la fisioterapia. Textos propios, sin cifras salvo una (con su fuente). La sesión de ejercicio es de la IC7: aquí solo lo que el tratamiento cambia en la consulta.

| # | Tratamiento | Texto |
| --- | --- | --- |
| W39 | ARNI | «Puede bajar la presión, sobre todo al empezar o al subir la dosis: mareo al levantarse de la camilla o del suelo. Levantarse despacio y terminar la sesión sin parar de golpe. Hinchazón de labios, lengua o cara: a urgencias. Si el paciente dice que le «ha subido el BNP», no es por fuerza un empeoramiento: mira la ficha.» |
| W40 | IECA | «Mareo al levantarse, sobre todo al empezar o al subir la dosis. Tos seca que no se va: es un efecto conocido y conviene que lo comente con su médico; no es motivo para dejarlo por su cuenta. Hinchazón de labios, lengua o cara: a urgencias.» |
| W41 | ARA-II | «Como el IECA, sin la tos: mareo al levantarse, sobre todo al empezar o al subir la dosis.» |
| W42 | Betabloqueante | «La frecuencia es más baja en reposo y sube menos con el esfuerzo: una frecuencia objetivo calculada con una fórmula queda demasiado alta. Dosificar con la escala de Borg y la frecuencia juntas, no con una sola. Las primeras semanas puede haber más cansancio; después mejora. No se deja de golpe: si el paciente lo ha dejado, que lo consulte.» |
| W43 | Antagonista de mineralocorticoides | «Sube el potasio: debilidad muscular o palpitaciones nuevas son motivo para avisar al médico, sobre todo en días de vómitos, diarrea o poca ingesta. La espironolactona puede dar aumento o dolor de las mamas en los hombres (en un ensayo, a 1 de cada 10); con la eplerenona es mucho menos frecuente.» |
| W44 | iSGLT2 | «Se orina algo más. Son más frecuentes las infecciones genitales y de orina: escozor o picor se consultan. Puede bajar algo la presión: levantarse despacio.» |
| W45 | Diurético de asa | «Pesarse cada día, a la misma hora: el peso empieza a subir días antes de un ingreso, y una subida de varios días se consulta aunque no haya más ahogo. Preguntar por los tobillos y por cuántas almohadas usa. Organizar la sesión contando con las ganas de orinar tras la toma. Mareo al levantarse y calambres: pueden indicar que sobra diurético o falta potasio.» |
| W46 | Tiazida | «Añadida al asa se usa pocos días y con analíticas. Calambres, debilidad, mucha sed o confusión: avisar al médico. Mareo al levantarse.» |
| W47 | Diurético de asa intravenoso | «Es tratamiento de hospital. En la planta, la movilización empieza pronto y con cuidado: el paciente orina mucho, puede marearse al ponerse de pie y lleva vías o sonda. Tomar la presión antes de levantarlo.» |
| W48 | Nitroglicerina intravenosa | «Es tratamiento de hospital. Baja la presión y da dolor de cabeza: mientras está puesta, sentar o levantar al paciente despacio, con la presión tomada y de acuerdo con enfermería.» |

Fuentes de lo que lleva dato (a `fuentesDeTextos`; apartado 4): W42 (24778550), W43 (10471456), W44 (34449189) y W45 (17846286). Añadir un test como el de la hipertensión: cada tratamiento del tema tiene `consulta`.

## 3. Lo que hay que cambiar, en orden

1. **Datos** (`calibracion.ts`, `tratamientos-corazon.ts` o los `cambios` del tema, `casos-tratamiento.ts`): 356 en 0,30 y `tiempo: 'estable'` (K3, K4); dosis del asa del caso 31 en 0,8 con remodelado «=» y volumen «=» (K8); comparaciones del caso 23 (0,07) y del caso 30 (0,19 y 0,13) (K6, K7); J13 de pendiente a test de límite (K5).
2. **Tests:** el aviso de potasio solo en el 33 (y con media dosis); caso 21, angiotensina II con el IECA al menos 0,08 más baja que con el ARA-II (K1); test estricto de «En este caso» y test de `consulta` (K10).
3. **Textos:** W1–W48 en `fichas.ts`, `vista.ts`, `casos-tratamiento.ts` (notas) e `index.ts` (aviso). Las fuentes del apartado 4, a la bibliografía común.
4. **Documentos:** `calibracion.md` (fila de la 356, aviso, J13 a límites, márgenes), `revision-fichas.md` y `fuentes.md` regenerados, `npm run cotejar -- insuficiencia-cardiaca`, capturas del caso 33 y de uno sin aviso (18) y `CLAUDE.md`.
5. Las tres instantáneas (hipertensión, natremia y casos 1–15 de la insuficiencia cardíaca) tienen que pasar **sin regenerar**.

**Sesión y modelo.** Es una sesión corta de datos y textos: **Opus 5.5 o Sonnet 5.5**, después de que la IC7b-c suba sus cambios (K11). No hace falta otra revisión mía de la IC6: los textos de la IC7 y los retos de la IC8 los reviso en su fase.

## 4. Fuentes nuevas (cotejadas el 27 nov 2026 con `scripts/cotejo.ts` y E-utilities: 5 de 5)

| PMID | Frase literal | Para |
| --- | --- | --- |
| 17846286 | «Increases in body weight are associated with hospitalization for heart failure and begin at least 1 week before admission.» | W45 (asa, consulta) |
| 34449189 | «Uncomplicated genital and urinary tract infections and hypotension were reported more frequently with empagliflozin.» | W44 (iSGLT2, consulta). El artículo ya está en la bibliografía; la frase es nueva |
| 10471456 | «Gynecomastia or breast pain was reported in 10 percent of men who were treated with spironolactone, as compared with 1 percent of men in the placebo group (P<0.001).» | W43 (antagonista, consulta). Artículo ya en la bibliografía; frase nueva |
| 24778550 | «Therefore, it is recommended to monitor the HR in combination with RPE when prescribing exercise intensity for CHF patients on beta blocker medication.» | W42 (betabloqueante, consulta). Es la misma fuente de la IC7 |
| 31535829 | «The frequency of adverse events related to volume depletion, renal dysfunction, and hypoglycemia did not differ between treatment groups.» | Reserva para la ficha del iSGLT2 (no da hipoglucemia sin diabetes); no la usa ningún texto de esta revisión |

17846286: Chaudhry et al., *Circulation* 2007. Las demás citas ya están en la bibliografía o en la propuesta de la IC7. La escala de la 356 (K4) es una decisión de escala del tema, como las de la natremia: no lleva frase propia.

## 5. Decisiones

| # | Decisión | Principal | Alternativa |
| --- | --- | --- | --- |
| K1 | Suelo del eje (0,1) | Se queda; el límite, en los textos; test de la angiotensina II (IECA frente a ARA-II) | 0,15 con las guardas del caso 30 más anchas |
| K2 | Suelo del antagonista (0,1) | Se queda; la ficha lo dice como límite | — |
| K3 | **356** [MODELO] | **0,45 → 0,30**: el aviso de potasio, solo con el riñón enfermo (caso 33) | Umbral del aviso en 0,6, sin tocar pesos |
| K4 | **Escala de la 356** [MODELO] | **Solo en estado estable**: el potasio no sube en horas (caso 26) | Dejarla y quitar la frase del caso 26 |
| K5 | J13 (caso 32) | Se cierra como límite, con test de límite; sin pendientes | Quitar el caso 32 |
| K6 | Caso 23, margen 0,002 | Comparación a 0,07; la 89 no se toca (la usa la IC7) | Dejarlo anotado |
| K7 | Caso 30, margen 0,002 | Guardas a 0,19 (gasto) y 0,13 (natremia) | No aplicar K3 |
| K8 | **Caso 31** [MODELO] | Asa en 0,8; remodelado «=» y volumen «=» | Dosis plena y contarlo en el texto |
| K9 | Casos 29, 34 y 36; márgenes cortos atados | Se quedan; se dicen en los textos | — |
| K10 | Test «cada causa tiene texto» | Estricto otra vez; W18–W24; test de `consulta` | Dejarlo relajado y cambiar solo el relleno |
| K11 | Orden | Aplicar después de la IC7b-c o avisándola | — |
| W1–W38 | Textos de fichas, casos, «Horas» y avisos | Los propuestos | — |
| W39–W48 | «En la consulta de fisioterapia» de los 10 tratamientos | Añadirlos, con las cuatro fuentes | Dejarlos para la IC8 |
