# Natremia — Revisión de Fable 5.2 de la calibración de la N7b (ejercicio)

**Aprobada por Edu el 26 nov 2026: K1–K11 con la opción principal** (también K6: el umbral 0,3 de la 258 se queda). Aplicada en la N7b' (`docs/natremia/calibracion.md`) y, lo que toca a los textos, en la N7c.

26 nov 2026 · revisión de la sección «Fase N7b» de `docs/natremia/calibracion.md`, de `src/fisiologia/ejercicio-agua.ts`, `src/temas/natremia/casos-ejercicio.ts`, `src/temas/natremia/calibracion.ts` y `tests/natremia-ejercicio.test.ts`. No se ha tocado código, datos, tests ni otros documentos: este archivo es lo único que cambia. **Lo marcado [MODELO] necesita el visto bueno de Edu.** No cito fuentes nuevas: todas las frases que uso ya están cotejadas en la bibliografía común.

## Resumen

**La calibración se puede aprobar.** Los valores de la tabla salen como dice el documento, las dos llaves se cumplen y las cuatro intensidades cambiadas son defendibles. Pido tres cambios de celdas, cuatro tests más y varias precisiones para los textos de la N7c. Ninguna decisión principal cambia una intensidad.

Lo que hay que saber antes de decidir:

1. **La 259 en 2 es aceptable, pero cambia lo que significa el control.** El caso 39 ya no es «la misma bebida en reposo»: bebe el 45 % del agua del caso 38. Con la misma agua total en reposo, el modelo también da natremia «↓» (−0,19). El nombre del caso y la ficha no pueden decir «la misma bebida» (K1 y K2).
2. **Los resultados de «Horas» dependen del paso de integración más de lo que dice la tabla.** Con pasos más pequeños, el agua del caso 38 pasa de +0,18 a +0,14 («=») y el agua del caso 46, de −0,18 a −0,15. Son las dos celdas que justificaron subir la 259 a 2. No propongo recalibrar, pero sí dejarlo escrito y vigilarlo con un test (K9).
3. **La creatinina del caso 37 es 0,000 exacto** y no hay forma barata de que suba «↑». Propongo dejarla y decirlo en la ficha (K6).

## Cómo lo he comprobado

Con el motor (`npx tsx`, scripts temporales que no se guardan), sobre el modelo calibrado de la rama `n7-ejercicio` (commit `6a40cc7`). Todos los valores son de «Horas» con partida crónica.

- Repetí los casos 37–48: coinciden con la tabla de `calibracion.md` en todas las celdas.
- Barrí la 259 (0, 1, 1,5 y 2), las ruedas de la prueba, la bebida y el calor, y el umbral de la 258 (0,3, 0,15 y sin umbral).
- Repetí los casos con el paso dividido por 2, 4, 8 y 16 (y las iteraciones multiplicadas por lo mismo).
- No he ejecutado `npm test` ni el cotejo: no he cambiado nada que los afecte.

## 1. La 259 en 2

### Qué hace

Con la prueba de maratón (0,6), lo bebido de más se multiplica por 2,2; en la ultra, por 3. También multiplica el lado de «nada» de la 251.

| 259 | Caso 38: natremia | Caso 38: agua | Caso 46: agua | Caso 47: natremia | 38 sin la 257 |
| --- | --- | --- | --- | --- | --- |
| 0 | −0,15 | +0,09 «=» | −0,07 «=» | −0,13 «=» | +0,01 |
| 1 | −0,20 | +0,14 «=» | −0,13 «=» | −0,23 | −0,04 |
| 1,5 | −0,23 | +0,16 «↑» | −0,16 «↓» | −0,28 | −0,07 |
| 2 | −0,25 | +0,18 «↑» | −0,18 «↓» | −0,33 | −0,09 |

Con 1 fallan dos celdas por 0,01 y 0,02. Con 1,5 pasan sin margen. El 2 compra margen en el agua de los casos 38 y 46, no en la natremia.

### ¿Es demasiado para un supuesto?

**En cantidad, no.** Comparado con el sudor del propio modelo (253 × 255), lo bebido de más es 1,45 veces el sudor en la maratón y 1,22 veces en la ultra. Beber algo más de lo que se suda durante horas es justo lo que describen las fuentes de la hiponatremia del ejercicio («drink to excess during exercise», PMID 16344476). Y la ultra baja más que la maratón, que era el objetivo de S9.

**En lo que enseña, tiene un coste.** Probé el reposo con la misma agua total que la maratón:

| Situación | Agua que entra por la 251 | Natremia | Célula |
| --- | --- | --- | --- |
| Caso 39 (reposo, bebida a tope) | 0,48 | −0,08 «=» | +0,13 «=» |
| Reposo con el agua del caso 38 (× 2,2) | 1,06 | −0,19 «↓» | +0,27 «↑» |
| Reposo con el agua de la ultra (× 3) | 1,44 | −0,26 «↓» | +0,36 «↑» |
| Caso 38 sin la 257 | 1,06 | −0,09 «=» | +0,14 «=» |
| Caso 38 | 1,06 | −0,25 «↓» | +0,36 «↑» |

Es decir:

- Entre el caso 39 y el 38 cambian dos cosas: la prueba y el agua total (× 2,2). La pareja ya no aísla la ADH del esfuerzo.
- La llave de la ADH sigue siendo real: con la misma agua y el mismo sudor, quitar la 257 lleva la natremia de −0,25 a −0,09. La ADH aporta 0,16 y la bebida de más, 0,19 (del caso 37, −0,06, al 38). Las dos pesan parecido.
- En reposo, el riñón del modelo no elimina en «Horas» el agua de una maratón bebida de más. En la interfaz no se ve, porque la rueda en reposo solo llega a 0,48. Es un límite de las relaciones 1–36, que no se tocan.

### El lado de «nada»

La 259 también multiplica lo que se deja de beber: × 1,6 en una prueba corta y × 2,2 en la maratón. Es lo que hace pasar el caso 46. Efecto secundario: una prueba corta (rueda en 0,3) sin beber da natremia +0,22 «↑», y el reposo sin beber, +0,10 «=». Se sostiene si la rueda es «lo que se bebe el día de la prueba» (S3: cada rueda es el total del día), no «durante la prueba». El nombre actual de la rueda dice «durante la prueba» y su explicación dice «el día de la prueba».

### Decisiones

**K1. 259 en 2.**
- **Principal:** aprobarla en 2, como supuesto validado por Edu, con dos condiciones: K2 (nombre y texto del control) y un test que proteja el reparto entre las dos llaves (K8).
- **Alternativa [MODELO]:** 1,5. Reduce el agua a × 1,9, pero deja el agua de los casos 38 y 46 a 0,01 de la frontera. No la recomiendo.

**K2. El caso 39 no es «la misma bebida».**
- **Principal:** renombrarlo «Control: el mismo hábito de bebida, un día sin prueba» y corregir el comentario del test «38 frente a 39: la misma bebida». La ficha de la N7c dirá que en la prueba ese hábito suma más agua porque dura horas (el supuesto de la 259), y que la ADH del esfuerzo es lo que impide eliminarla. Añadir en «Límites»: el reposo del modelo aguanta la rueda a tope, no el agua total de una maratón.
- **Alternativa:** dejar el nombre y explicarlo solo en la nota del caso. Peor: el nombre es lo que se lee.

**K3. Nombre de la rueda E7.**
- **Principal:** «Bebida el día de la prueba» (N7c), para que «nada» sea todo el día y concuerde con S3 y con el lado negativo de la 251.
- **Alternativa [MODELO]:** que la 259 solo multiplique la bebida de más y no el lado de «nada». Pide partir la 251 en dos relaciones y recalibrar el caso 46. No compensa.

## 2. Los otros ajustes

**K4. 254 (0,8 → 0,57), 253 (0,4 → 0,35) y 251 (0,5 → 0,48 y 0,47).**
- **Principal:** aprobar los cuatro.
  - **254.** Con 0,57, el calor a tope multiplica por 3,7 el sudor de la maratón en fresco (0,78 frente a 0,21); con 0,8 lo multiplicaba por 4,8. El valor nuevo es más creíble. Es mi criterio, sin frase cotejada: no entra como fuente.
  - **253.** Cambio pequeño y con motivo (cuánto se suda en fresco).
  - **251.** Los dos ajustes finos compran muy poco: con 0,5 y 0,5, la célula del caso 39 sale +0,131 en vez de +0,126, y la renina del caso 40, +0,494 en vez de +0,484. Son más pequeños que el efecto del paso de integración (apartado 5). Se pueden dejar, pero no cuentan como margen conseguido.
- **Alternativa:** si se aprueba K5 (renina del 40 «↑ o ↑↑»), devolver la 251 a 0,5 y 0,5. No lo recomiendo: el agua del caso 40 quedaría a 0,014 de «↓↓».

**El umbral de la 258 en la biblioteca.** Está bien que vaya con la relación, como el de la 257. Pero en mi revisión era «un detalle para la calibración» («puede llevar el mismo umbral»), no una de las decisiones S1–S24. Lo trato en K6 para que Edu lo valide.

## 3. Las dudas de la sesión de programación

### (2) ADH y diuresis del caso 38

**La lección es correcta.** La ADH del 38 sale −0,07 «=» con la natremia en −0,25; en el control (caso 39) sale −0,22 «↓» con la natremia en −0,08. Con la osmolaridad más baja, la ADH está menos frenada: eso es «inadecuadamente normal». La diuresis lo confirma: el 38 bebe 2,2 veces más que el 39 y orina menos (+0,07 «=» frente a +0,24 «↑»), con la orina menos diluida (−0,08 frente a −0,25). Los tests de comparación ya lo vigilan.

Con pasos más pequeños la ADH del 38 va de −0,07 a +0,05 y la diuresis de +0,07 a −0,09: siempre «=». El signo no es fiable; la flecha, sí.

Sale además un gradiente que conviene usar en la ficha: en la maratón bebiendo de más la ADH está «=» (ni alta ni frenada); en la ultra (caso 47), «↑↑» (+0,51) con diuresis «↓↓».

**K7. Redacción de la ADH del caso 38 (N7c).**
- **Principal:** la ficha dice «ni alta ni frenada: tendría que estar frenada» y nunca «ADH alta» para el caso 38. No citar el signo de la ADH ni el de la diuresis. Usar la ultra como ejemplo de ADH alta.
- **Alternativa:** estrechar la celda a «=». No: «= o ↑» es lo que dicen los datos (ADH medible en el 43 % de los casos, PMID 17466660).

### (3) Creatinina del caso 37

Sale 0,000 exacto. La 258 baja la perfusión renal (−0,23 «↓») y la filtración (−0,27 «↓»), pero la creatinina tiene su propio umbral en la relación 45 (−0,3: «no se mueve con pequeñas variaciones») y la filtración se queda a 0,03 de pasarlo.

| Umbral de la 258 | Caso 37: creatinina | Caso 43: perfusión renal y filtración | Caso 40: renina |
| --- | --- | --- | --- |
| 0,3 (actual) | 0,000 «=» | −0,07 y −0,08 «=» | +0,484 «↑» |
| 0,15 | +0,06 «=» | −0,15 y −0,18 «↓» | +0,491 «↑» |
| Sin umbral | +0,14 «=» | −0,23 y −0,27 «↓» | +0,496 «↑» |

Ninguna variante da «↑» en el caso 37. Bajar el umbral ensucia el control (caso 43) y aprieta más la renina del 40. Con el umbral actual, la 258 sí se nota en fresco con la prueba más larga: ultra según la sed, creatinina +0,25 «↑»; sin la 258, 0,00.

Queda una tensión con una de las frases de la propia 258: «82% of runners developed an increase in creatinine level» (PMID 28363731) es de maratón, y el modelo en la maratón en fresco no mueve la creatinina.

**K6. Umbral de la 258 y creatinina del caso 37 [MODELO].**
- **Principal:** dejar el umbral en 0,3 y la celda en «= o ↑». Edu valida el umbral como decisión de modelo. La ficha dice que en el modelo la filtración baja y la creatinina no llega a moverse en fresco; que sube con calor (caso 41, +0,24) o con una prueba más larga; y que en corredores reales sube en la mayoría (28363731). Añadir un test: ultra en fresco según la sed, creatinina «↑», y «=» sin la 258.
- **Alternativa [MODELO]:** quitar el umbral de la 258. La creatinina del 37 se ve (+0,14), pero la prueba corta baja la perfusión renal «↓», contra la frase de 29525855, y la renina del 40 queda a 0,004 de «↑↑».

### (1) Célula del caso 41

La natremia del 41 sale +0,13 con celda «= o ↑»; la célula, −0,13 con celda «=», a 0,016 de «↓». La célula sigue a la natremia, así que las dos celdas tienen que tolerar lo mismo. Además, el mayor (caso 42) solo sube 0,05 más que el joven: para tener a la vez el 42 en «↑» y el 41 en «=», los dos con margen de 0,03, haría falta una diferencia de 0,06. No cabe.

**K10. Célula del caso 41.**
- **Principal:** «= o ↓», como su natremia («= o ↑»). La diferencia entre el joven y el mayor ya la vigila la comparación 42 > 41 + 0,03.
- **Alternativa:** dejar «=» y aceptar el margen de 0,016 como excepción escrita.

### (5) Tolerancia del test del paso

El caso 44 mueve la reabsorción de agua 0,146 y la ADH 0,135 con medio paso. Ninguna de sus celdas comprobadas cambia de flecha. Pero subir la tolerancia a 0,15 para todo «Horas» afloja también la vigilancia de los casos 15–36.

**K9. Test del paso en «Horas».**
- **Principal:** volver a 0,1 para «Horas» y declarar la excepción con nombre (caso 44: ADH, reabsorción de agua, diuresis y osmolaridad urinaria, hasta 0,15). Añadir un test más útil que la tolerancia: con medio paso, ninguna celda comprobada de los casos 37–48 cambia de flecha. Hoy pasa. Y escribir en `calibracion.md` la tabla del apartado 5 como límite conocido.
- **Alternativa:** dejar 0,15 general y añadir solo el test de las flechas.

**Para la ficha del caso 44 (N7c):** con el salino 0,9 % el modelo deja la ADH «↓» (−0,38) y la orina diluida y abundante, y aun así la natremia no mejora en «Horas» (−0,24 frente a −0,25). No se puede explicar como «la ADH sigue alta y la orina sale concentrada»: eso es el caso 19. Aquí la lección es «añade volumen y no corrige a tiempo». La ADH de este caso es además el valor que más depende del paso (de −0,38 a −0,15).

## 4. Márgenes estrechos

| Celda | Valor | Margen | Qué propongo |
| --- | --- | --- | --- |
| Renina del 40 | +0,484 | 0,016 de «↑↑» | **K5** |
| Célula del 41 | −0,134 | 0,016 de «↓» | K10 |
| Célula del 39 | +0,126 | 0,024 de «↑» | Aceptar. Con pasos más pequeños se aleja (+0,10) |
| Agua del 40 | −0,473 | 0,027 de «↓↓» | Aceptar |
| Célula del 42 | −0,180 | 0,030 de «=» | Aceptar. Con pasos más pequeños se acerca a «=» (−0,157) |

**K5. Renina del caso 40.**
- **Principal:** celda «↑ o ↑↑». Maratón con calor a tope y sin beber es el extremo del modelo, y la fuente habla de aumentos de renina «more marked» con el ejercicio (PMID 11560078). «↑↑» no sería un error. No cambia ninguna intensidad.
- **Alternativa:** dejar «↑» y aceptar el margen de 0,016.

Otras celdas justas que la tabla no lista, por si sirven en la N7c:

- **Sed del caso 43:** +0,159 «↑», sin comprobar. Es el control «todo =» y la interfaz enseñará la sed subida por 0,009. Propongo añadirla a las celdas como «= o ↑».
- **Bebida en 0,5 en la maratón:** natremia −0,159 «↓», con aviso. El aviso empieza justo donde el nivel pasa de «algo más que la sed» a «mucho más que la sed» (0,5). Coincide bien, pero por 0,009: al cerrar los niveles en la N7c, comprobarlo.

## 5. El paso de integración en «Horas»

«Horas» son 40 pasos. Con pasos más pequeños los valores se mueven siempre en el mismo sentido y se estabilizan:

| Celda | Paso actual | ÷ 2 | ÷ 4 | ÷ 16 |
| --- | --- | --- | --- | --- |
| Caso 38, natremia | −0,253 | −0,229 | −0,218 | −0,211 «↓» |
| Caso 38, agua | +0,181 | +0,160 | +0,149 | +0,143 «=» |
| Caso 38 sin la 257, natremia | −0,094 | −0,079 | −0,073 | −0,069 «=» |
| Caso 39, célula | +0,126 | +0,108 | +0,102 | +0,097 «=» |
| Caso 41, célula | −0,134 | −0,121 | −0,116 | −0,112 «=» |
| Caso 41, sed | +0,540 | +0,501 | +0,484 | +0,471 «↑» |
| Caso 42, natremia | +0,181 | +0,167 | +0,161 | +0,157 «↑» |
| Caso 44, natremia | −0,243 | −0,206 | −0,191 | −0,183 «↓» |
| Caso 46, agua | −0,184 | −0,166 | −0,157 | −0,150 (frontera) |
| Caso 47, natremia | −0,326 | −0,326 | −0,324 | −0,322 «↓» |

- Las lecciones principales aguantan: natremia del 38 «↓», las dos llaves, el control, la ultra.
- Tres celdas dependen del paso: agua del 38, agua del 46 y sed del 41 (celda «↑↑»). La natremia del 42 se queda a 0,007 de «=».
- La interfaz usa siempre el mismo paso, así que quien usa el simulador ve siempre los mismos valores. El riesgo es para quien cambie el paso más adelante.

Esto ya pasaba en la N6 (el test admitía 0,1) y no es un defecto nuevo de la N7b. Por eso la decisión principal de K9 es vigilarlo y escribirlo, no recalibrar.

**Alternativa a K9 [MODELO]:** recalibrar pidiendo que las celdas aguanten con un cuarto de paso. Empujaría la 259 por encima de 2. No la recomiendo.

## 6. Dos observaciones del barrido para la N7c

No son decisiones nuevas; ya estaban aceptadas en el apartado 2.7 de mi revisión. Las fichas tienen que contarlas.

- **Con calor y según la sed, la prueba corta sube más la natremia que la maratón:** rueda de la prueba en 0,3, +0,23 «↑»; en 0,6 (caso 41), +0,13 «=». El calor suda lo mismo sea cual sea la prueba (la 254 no depende de la 253) y la ADH del esfuerzo, que ahorra agua, solo aparece pasado el umbral. Quien gire la rueda de la prueba con calor verá bajar la natremia al alargar la carrera.
- **Sin beber, lo mismo en fresco:** rueda en 0,3, +0,22; en 0,45, +0,18; en 0,6, +0,19. A partir de ahí vuelve a subir (ultra, +0,32).

**K11. El calor no depende de la prueba.**
- **Principal:** dejarlo y decirlo en la ficha del calor y en «Límites», como ya estaba previsto.
- **Alternativa [MODELO], para la N8:** que el calor multiplique el sudor de la prueba en vez de sumarse. Cambia los casos 40–42 y pide recalibrar.

## 7. Tests que propongo añadir

**K8. Cuatro tests.**
- **Principal:** añadir los cuatro.
  1. La llave de la ADH con margen: el caso 38 sin la 257, natremia por encima de −0,12 (hoy −0,09).
  2. El reparto: la 257 aporta al menos 0,10 de natremia al caso 38 (hoy 0,16). Protege que la 259 no acabe haciendo sola la hiponatremia.
  3. La 258 se nota: ultra en fresco según la sed, creatinina «↑»; sin la 258, «=» (K6).
  4. Con medio paso, ninguna celda comprobada de los casos 37–48 cambia de flecha (K9).
- **Alternativa:** solo el 1 y el 4.

## 8. Decisiones para Edu

| # | Decisión | Mi recomendación |
| --- | --- | --- |
| K1 | **259 en 2** (lo bebido de más × 2,2 en la maratón y × 3 en la ultra) | **Aprobar**, con K2 y K8. Alternativa [MODELO]: 1,5 |
| K2 | **Caso 39:** no es «la misma bebida» (bebe el 45 % del agua del 38) | **Renombrar** «el mismo hábito de bebida, un día sin prueba»; límite en la ficha |
| K3 | **Rueda E7** | **«Bebida el día de la prueba»** (N7c). Alternativa [MODELO]: la 259 solo por encima de 0 |
| K4 | **254, 253 y 251** | **Aprobar** los cuatro ajustes |
| K5 | **Renina del caso 40** (a 0,016 de «↑↑») | **Celda «↑ o ↑↑»** |
| K6 | **Umbral de la 258 y creatinina del 37** (0,000) [MODELO] | **Dejar** el umbral en 0,3 y la celda «= o ↑»; validar el umbral; decirlo en la ficha; un test |
| K7 | **ADH del caso 38** (−0,07 «=») | **Correcta.** «Ni alta ni frenada»; no citar el signo |
| K8 | **Cuatro tests nuevos** | **Sí** a los cuatro |
| K9 | **Tolerancia del paso en «Horas»** (0,1 → 0,15) | **Volver a 0,1** con la excepción del caso 44 por nombre; test de flechas; tabla del paso en `calibracion.md` |
| K10 | **Célula del caso 41** (a 0,016 de «↓») | **Celda «= o ↓»**, como su natremia |
| K11 | **El calor no depende de la prueba** | **Dejarlo** y contarlo en la ficha. Alternativa [MODELO] para la N8 |

**Sesión y modelo.** Si Edu aprueba las opciones principales, aplicarlas es poco trabajo (tres celdas, un nombre, cuatro tests, la tolerancia y un párrafo en `calibracion.md`) y puede hacerlo Opus 5.5 al empezar la N7c, o Sonnet 5.5 en una sesión corta. Ninguna toca la instantánea de los casos 1–36 ni la hipertensión. Si se elige alguna alternativa [MODELO] (K1, K3, K6 o K11), hay que recalibrar: Opus 5.5, y me gustaría ver la tabla otra vez. Los textos de las fichas y del aviso de la N7c, conmigo en una sesión aparte, con K2, K6, K7 y el apartado 6 delante.
