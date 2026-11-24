# Natremia — Revisión de Fable 5.2 de la recalibración D9

24 nov 2026 · revisión corta de la recalibración D9 (`docs/natremia/calibracion.md`, commit `0baa408`) y del modelo calibrado (`src/temas/natremia/`). No se ha tocado código, datos ni tests: este documento es lo único que cambia. **Lo marcado [MODELO] necesita el visto bueno de Edu.**

## Resumen

- **La D9 está bien hecha.** Cumple todas las condiciones. Ningún ajuste está «a corregir».
- **Ninguno de los pesos que preocupaban está pegado a un máximo por falta de sitio.** La 9, la 235, la 210 y el umbral de la 77 están dentro de una ventana: si se mueven hacia cualquiera de los dos lados, se rompe alguna celda.
- **Dos ajustes son dudosos como mensaje, no como número:** la 9 (la sed responde tres veces más que la ADH) y la 31 (la angiotensina II casi no da sed). No pido cambiarlos. Pido una regla para las fichas.
- **De las cinco celdas justas, cuatro se arreglan con cambios muy pequeños:** tres celdas de la tabla y dos pesos (45 y 203). La quinta (osmolaridad urinaria del caso 12) es de estructura y la dejaría.
- **El escalón de las pérdidas digestivas no es un defecto.** Es la saturación del riñón: cuando ya no puede retener más sodio, cada pérdida de más se nota entera. En flechas no se ve como un salto.
- **Propongo 13 decisiones** (apartado 3). Con E8–E11, las celdas sin margen pasan de 5 a 1 y no se rompe nada.

## Cómo lo he comprobado

Prototipo desechable fuera del repositorio, con el motor real (`src/motor/`) y el modelo actual. Parto de 269 de 269 y 5 celdas sin margen, como dice el documento. He movido cada peso solo, sin recalibrar, y he contado celdas rotas y celdas sin margen de 0,03. También he barrido los mandos y he repetido «días» con medio paso. Los números entre paréntesis son valores del modelo (−1 a +1).

## 1. Los ajustes de la D9

| Ajuste | Veredicto | Por qué |
| --- | --- | --- |
| **9 por encima de 0, en 3** | **Aceptable como número. Dudoso como mensaje** | No está pegado al máximo: con 2,5 se rompe una celda y con 3,5, dos. La ventana va de 2,6 a 3,3. Sí: la sed responde unas tres veces más que la ADH (8 en 0,94). Lo obliga la tabla, no la búsqueda: el caso 3 pide ADH «↑» y sed «↑↑» con la misma osmolaridad, y el caso 9 pide ADH «↑» con osmolaridad «↑↑», que limita la 8 a 1 más o menos. **No es una afirmación fisiológica.** En personas sanas la sed y la ADH suben a la vez y de forma lineal, con umbrales parecidos (PMID 3791867). Lo que se ve en el simulador: con una falta de agua pequeña (mando en −0,2, días) la sed ya es «↑» (0,31) y la ADH sigue en «=» (0,10); con la sal alta, sed «↑» (0,19) y ADH «=» (0,08). La diuresis sí baja, así que el riñón responde aunque la flecha de la ADH no cambie |
| **235 en 2,35** | **Aceptable** | Tiene ventana: con 2 la natremia del caso 6 pasa a «↓↓»; con 2,8 la ADH del caso 8 se queda en «=». Respecto a la natremia no ha cambiado nada: 210 × 235 es 2,63 (antes 1,65 × 1,6 = 2,64). Solo se ha movido la ganancia de sitio. El sentido es correcto: la ADH se frena del todo con una bajada pequeña de la osmolaridad |
| **64 por encima de 0, en 0,44** | **Aceptable** | Cumple mi condición y ya no va al revés: la falta de volumen da más sed (0,77) que la que quita el exceso (0,44). Está en el borde de abajo: con 0,3 se rompe la osmolaridad urinaria del caso 12. Hacia arriba no se rompe nada hasta 1, pero la sed del caso 12 baja (0,16 con 0,7; 0,15 con 0,8) y se pierde el «da sed, se bebe». Bien donde está |
| **210 en 1,12** | **Aceptable** | No amplifica: compensa la curva del motor. La osmolaridad es tanh(210 × natremia). Para que la frontera de «↑↑» (0,5) coincida en las dos hace falta 1,10 (atanh 0,5 / 0,5). Con 1 la natremia del caso 6 pasa a «↓↓»; con 1,3 se rompe el caso 12. Entre 1,1 y 1,2 no se rompe nada. El test «misma flecha» pasa en todos los casos |
| **Umbral −0,2 de la 77, solo en la natremia** | **Aceptable** | Es lo que propuse. Tiene ventana: con −0,25 no se rompe nada; con −0,3 y −0,4 la natremia del caso 6 pasa a «↓↓»; con −0,15 se rompen dos celdas. El principio del motor lo permite: el umbral es de cada tema. En la hipertensión la volemia es otro nodo, así que no hay contradicción entre los dos temas. Aviso: el caso 13 se queda a una centésima del umbral (volumen circulante −0,19). No hay precipicio, porque pasado el umbral el efecto empieza en 0 |
| **31 casi anulada (0,07)** | **Aceptable en el modelo. Dudoso como mensaje** | Con 0,15 no se rompe nada, pero aparecen dos celdas más sin margen. Con 0,3 se rompen tres. Tiene respaldo en humanos: al infundir angiotensina II, solo 4 de 10 voluntarios notaron sed, y con concentraciones «well above those measured under physiological conditions» (PMID 2485268). Así que un peso bajo no es un error. La sed del caso 7 sale ahora por el volumen (64), que es más defendible. Corrijo lo que escribí en la revisión de la N3 («la angiotensina II da sed en la insuficiencia cardíaca»): en este tema la sed del caso 7 es por falta de volumen circulante |
| **Horizonte de «días» en 0,45** | **Aceptable, con un aviso** | Con 0,4 y con 0,45 no se rompe nada; con 0,5 se rompe una celda. El aviso: en el caso 10 el agua llega al tope justo después (−0,92 con 0,45; −1,00 con 0,5). «Días» queda en el punto más bajo del sodio urinario de ese caso (ver 2.4). Es coherente con lo que significa «días»: el agua ya se ha ido y el sodio aún no se ha recuperado |

**Regla para las fichas (N5).** No escribir que la sed responde antes o más que la ADH, ni que la angiotensina II da sed. Redacciones seguras: «la sed es la defensa que más pesa: mientras se pueda beber, la natremia apenas sube» y «con poco volumen circulante hay sed».

## 2. Las celdas con poco margen

**Lo que ve el alumno.** Ve la flecha y, si los activa, los valores orientativos. La tabla no la ve: solo decide qué tests pasan. Por eso, cambiar una celda de la tabla no cambia nada en la pantalla. Mover un peso sí, pero aquí muy poco. La natremia aún no tiene valores orientativos (llegan con la vista, N4); donde doy cifras uso las anclas de la hipertensión, solo como referencia.

| Celda | ¿La flecha es la lección? | ¿Se ve la diferencia? | Recomendación |
| --- | --- | --- | --- |
| **Caso 6 · volumen circulante efectivo** (−0,507, «↓↓») | **No.** La lección es que falta volumen y eso libera la ADH. El contraste con la falta de agua lo enseña el volumen extracelular, que tiene margen (−0,73 frente a −0,32 del caso 10 en días) | Solo la flecha: este valor no tiene cifra. Y «↓↓» solo sale con el mando al máximo: con 0,98 ya es «↓» (−0,46) | **Tabla: «↓ o ↓↓»** [MODELO]. Ningún peso lo arregla solo: va atado a la natremia del mismo caso |
| **Caso 9 · osmolaridad** (0,506, «↑↑») | **Sí, a medias.** La lección es «sodio bajo con osmolaridad alta». Con el mando al máximo, «↑↑» es lo propio | Solo la flecha. La cifra no cambia entre 0,49 y 0,51 | **Tabla: ADH del caso 9 «↑ o ↑↑», y la 203 de 2,41 a 2,48** [MODELO]. Ver 2.2 |
| **Caso 13 · creatinina** (0,124, «=») | **Sí.** Es un control: una dieta baja en sal no debe subir la creatinina | Con cifra, ≈ 1,0 mg/dL, dentro de lo normal. Si pasara a 0,15 saldría una flecha «↑» con una cifra normal: confunde | **La 45 de 1,22 a 1,1** [MODELO]. Ver 2.3 |
| **Caso 10, días · sodio urinario** (−0,146, «= o ↑») | **No.** La lección es agua «↓↓», natremia «↑↑» y volumen extracelular solo «↓» | Solo la flecha. Con medio paso sale −0,115: la celda depende más del paso que de la fisiología | **Tabla: «↓ o =»**, como el caso 11 en días [MODELO]. Ver 2.4 |
| **Caso 12 · osmolaridad urinaria** (−0,142, «= o ↑») | **No**, pero «↓» sería un mensaje raro: «con sal, orina diluida» | Solo la flecha | **Dejarla.** Es de estructura. Ver 2.5 |

### 2.1 Caso 6: volumen circulante efectivo

El caso 7 tiene el mismo valor casi exacto (−0,46) y su tabla pide «↓». La diferencia entre los dos no enseña nada. Con «↓ o ↓↓» la celda queda lejos de los dos bordes.

### 2.2 Caso 9: osmolaridad

La celda es justa por construcción. La tabla pide osmolaridad «↑↑» y ADH «↑» a la vez, y la ADH sigue a la osmolaridad (8 en 0,94). Solo cabe una osmolaridad entre 0,50 y 0,52. Subir la 203 un poco da margen a la osmolaridad (0,537), pero la ADH sube a 0,486 y pasa a ser ella la justa.

La salida es aceptar las dos flechas en la ADH. Tiene fuente, la misma que ya se cita en el motivo de la 203: en la diabetes descompensada «Vasopressin levels were markedly elevated in both nonketotic and ketotic patients» (PMID 108167). «↑↑» es defendible.

Con la 203 en 2,48 y la ADH «↑ o ↑↑»: osmolaridad 0,54, ADH 0,49, agua −0,25, natremia −0,25, osmolaridad urinaria 0,46. No se rompe nada. En minutos y en días el caso no cambia.

**Si Edu prefiere no tocar pesos:** tabla de la osmolaridad del caso 9 a «↑ o ↑↑». También vale; se pierde la garantía de «↑↑».

### 2.3 Caso 13: creatinina

La 45 tiene que dar «=» en el control y «↑» en la falta de agua en días. Con 1,22 el control queda a 0,026 del borde y los otros a 0,06. Con 1,1 se reparte: control 0,112 (margen 0,038) y casos 2 sin agua, 10 y 11 en días entre 0,188 y 0,192 (margen 0,038 o más). No se rompe nada y no aparece ninguna celda justa. La 45 es una hoja del modelo: solo mueve la creatinina.

**Para la N4 (no para ahora).** La celda es justa porque la filtración del control baja mucho: en el caso 13 la TFG sale «↓» (−0,40) con un volumen circulante de solo −0,19. La 76 (1,97) y la 40 (1,26) son fuertes para que la creatinina suba en el caso 10 en días. Cuando la vista enseñe los mecanismos, el control mostrará «TFG ↓». Una dieta baja en sal apenas baja la filtración. Conviene mirarlo entonces.

### 2.4 Caso 10, días: sodio urinario

He seguido el caso en el tiempo. El sodio urinario baja poco a poco (−0,06, −0,09, −0,13, −0,15), toca fondo en −0,16 cuando el agua llega al tope y luego sube hasta «↑» en estado estable (0,36). «Días» está en el fondo de esa curva. Es decir: en días el sodio urinario es «= tirando a ↓», no «= tirando a ↑».

Es coherente con el resto de la misma fila: renina «↑», aldosterona «↑» y creatinina «↑». Un riñón que retiene sodio no da un sodio urinario alto. Es el mismo razonamiento que ya aceptaste para el caso 11 en días (D1). El estado estable se queda en «= o ↑».

No he encontrado una frase de PubMed sobre el sodio urinario en la falta de agua en humanos. El argumento es de coherencia interna, no de fuente.

### 2.5 Caso 12: osmolaridad urinaria

Es la causa (a) de la revisión de la N3: se orina lo que se bebe. Si la sal da sed (D14), se bebe más y se orina más. En el modelo la osmolaridad urinaria solo depende del agua que se reabsorbe, así que orinar más es orinar más diluido. La sed «↑» (0,19) y la orina «= o ↑» (−0,14) tiran en sentidos opuestos: no hay margen para las dos. Subir la 64 mejora una y empeora la otra.

El modelo no ve que la sal excretada también concentra la orina. Arreglarlo de verdad sería una relación nueva (sal → osmolaridad urinaria), con su fuente. No merece la pena ahora. Si la celda se rompe más adelante, se decide entonces. Importa más la sed «↑», que es la nota del caso.

### 2.6 El escalón de las pérdidas digestivas

| Mando | Natremia | Sodio corporal | Volumen circulante | Reabsorción de Na | Sodio urinario | ADH |
| --- | --- | --- | --- | --- | --- | --- |
| 0,80 | −0,11 (=) | −0,28 | −0,28 | 0,69 | −0,48 | 0,09 |
| 0,90 | −0,19 (↓) | −0,38 | −0,35 | 0,77 | −0,52 | 0,12 |
| 0,94 | −0,25 (↓) | −0,45 | −0,40 | 0,81 | −0,53 | 0,14 |
| 0,98 | −0,36 (↓) | −0,59 | −0,46 | 0,84 | −0,54 | 0,17 |
| 1,00 | −0,46 (↓) | −0,71 | −0,51 | 0,86 | −0,54 | 0,20 |

- **No es un salto: es una curva que se acelera.** Es continua. Ya no viene del umbral de la 77 (el simpático sube suave desde 0,6).
- **La causa es la saturación del riñón.** El sodio urinario ya está en su mínimo (−0,54) y la reabsorción casi no puede subir más. A partir de ahí, cada pérdida de más sale entera del sodio corporal. Además, con el volumen bajo sube la ADH y el agua que se bebe se queda. Las dos cosas son la lección del caso.
- **En flechas no se ve escalón.** La natremia es «=» hasta 0,86 y «↓» de ahí al final. Con 0,9 y con 1 la flecha es la misma.
- **Con valores orientativos sí se nota:** de ≈ 136 a ≈ 131 mmol/L en el último tramo (con las anclas de la hipertensión). Son cifras creíbles para una hiponatremia por vómitos.
- **Lo que le puede costar al alumno:** casi todo pasa en el último 15 % del mando. Hasta ahí solo ve renina, aldosterona y sodio urinario. Es correcto («solo una pérdida importante baja la natremia»), pero hay que decirlo en la ficha o en la nota del caso.

**Recomendación:** aceptarlo. No cambiar pesos.

## 3. Decisiones para Edu

Responde con una lista (por ejemplo: «E1 sí, E9 tabla…»).

| # | Decisión | Recomendación |
| --- | --- | --- |
| E1 | **La 9 en 3:** aceptarla. En las fichas no se dice que la sed responde antes o más que la ADH | **Sí** |
| E2 | **La 235 en 2,35:** aceptarla | **Sí** |
| E3 | **La 64 por encima de 0 en 0,44:** aceptarla | **Sí** |
| E4 | **La 210 en 1,12:** aceptarla | **Sí** |
| E5 | **Umbral −0,2 de la 77 solo en la natremia:** aceptarlo | **Sí** |
| E6 | **La 31 en 0,07:** aceptarla. En las fichas, la sed del caso 7 es por falta de volumen circulante, no por la angiotensina II. Añadirlo a «Límites conocidos» | **Sí** |
| E7 | **Horizonte de «días» en 0,45:** aceptarlo | **Sí** |
| E8 | **Caso 6, volumen circulante efectivo:** tabla a «↓ o ↓↓» [MODELO] | **Sí** |
| E9 | **Caso 9, osmolaridad:** tabla de la ADH a «↑ o ↑↑» (PMID 108167) y la 203 de 2,41 a 2,48 [MODELO]. Alternativa sin pesos: tabla de la osmolaridad a «↑ o ↑↑» | **Sí, la primera** |
| E10 | **Caso 13, creatinina:** la 45 de 1,22 a 1,1 [MODELO] | **Sí** |
| E11 | **Caso 10 en días, sodio urinario:** tabla a «↓ o =», como el caso 11 en días [MODELO] | **Sí** |
| E12 | **Caso 12, osmolaridad urinaria:** dejarla como está y anotarla en «Límites conocidos» (el modelo no ve que la sal excretada concentra la orina) | **Sí** |
| E13 | **Escalón de las pérdidas digestivas:** aceptarlo. Una frase en la nota o en la ficha del caso 6 (N5). Anotar para la N4 la TFG «↓» del control (2.3) | **Sí** |

**Balance si se acepta todo.** Comprobado en el prototipo con E8–E11 juntas: ninguna celda rota, ningún tope sin declarar, natremia y osmolaridad con la misma flecha en todos los casos sin glucosa, y «días» con medio paso cambia como mucho 0,06 sin romper nada. Las celdas sin margen pasan de 5 a 1 (la del caso 12). La hipertensión no se toca.

**Sesión y modelo.** E8–E11 son tres celdas de la tabla y dos pesos: una sesión corta, con Sonnet 5.5 u Opus 5.5. No hace falta recalibrar ni otra revisión mía. Hay que regenerar `calibracion.md` en lo que toque y comprobar que la instantánea de la hipertensión pasa sin regenerar. Las frases para las fichas (E1, E6 y E13) las reviso en la revisión de fichas de la N5.

## Fuentes

Según PubMed (resúmenes consultados con el conector de PubMed el 24 nov 2026). Las frases están copiadas del resumen.

| PMID | Artículo | Para qué | DOI |
| --- | --- | --- | --- |
| 3791867 | Thompson CJ, Bland J, Burd J, Baylis PH. The osmotic thresholds for thirst and vasopressin release are similar in healthy man. Clin Sci (Lond). 1986;71(6):651-6 | La sed y la ADH suben a la vez, con umbrales parecidos (nuevo) | [10.1042/cs0710651](https://doi.org/10.1042/cs0710651) |
| 2485268 | Phillips PA, Rolls BJ, Ledingham JG, Morton JJ, Forsling ML. Angiotensin II-induced thirst and vasopressin release in man. Clin Sci (Lond). 1985;68(6):669-74 | La angiotensina II da poca sed en humanos (nuevo) | [10.1042/cs0680669](https://doi.org/10.1042/cs0680669) |
| 108167 | Zerbe RL, Vinicor F, Robertson GL. Plasma vasopressin in uncontrolled diabetes mellitus. Diabetes. 1979;28(5):503-8 | ADH «↑ o ↑↑» en la hiperglucemia (citado en el motivo de la 203; no está en la bibliografía común) | [10.2337/diab.28.5.503](https://doi.org/10.2337/diab.28.5.503) |

**Lo que no tiene fuente comprobada:** el sodio urinario en la falta de agua en días (2.4) y que la sal excretada concentra la orina (2.5). No deben pasar a una ficha sin ella. Ninguno de los tres PMID entra en el modelo: solo respaldan los veredictos de este documento. Una celda de la tabla no lleva PMID.
