# Notas de interacción y avisos de los tratamientos de la insuficiencia cardíaca (fases IC8b e IC8d)

27 nov 2026 · rama `insuficiencia-cardiaca`. Datos en `src/temas/insuficiencia-cardiaca/notas.ts` (las dos interacciones de la IC6b, IECA con ARNI y ARA-II con ARNI, siguen en `index.ts`); borrador en `docs/insuficiencia-cardiaca/propuesta-ic8.md` (apartados 3.2 y 3.3) y revisión de Fable 5.2 en `docs/insuficiencia-cardiaca/revision-ic8-fable.md` (T14–T27), aprobada por Edu el 27 nov 2026 con las opciones principales. Textos revisados por Fable 5.2 en la IC8c (`docs/insuficiencia-cardiaca/revision-ic8c-fable.md`, Z1, Z2 y Z5–Z8), aprobada por Edu el 27 nov 2026 con las opciones principales y aplicada en la IC8d: las notas 4–8 dicen en qué escala se ve lo que cuentan, que tarda años (Z1; en «Minutos», «Días» y «Horas» con la partida por defecto la rigidez es 0,00), la 3 dice cómo se lee el NT-proBNP con la creatinina alta (Z2), la I3 dice el riesgo de potasio con el antagonista (Z5), la I4 que en el simulador la creatinina no sube (Z6), la I6 se llama «Betabloqueante recién empezado» (Z7) y la I7 dice su partida y que el gasto puede bajar (Z8). Los textos completos están en `docs/insuficiencia-cardiaca/revision-fichas.md` y las frases literales, cotejadas, en `docs/insuficiencia-cardiaca/fuentes.md` («Fuentes de los casos, de los avisos y de los retos»).

Como en la natremia (`docs/natremia/notas-interaccion.md`), las notas informan («i» en «Qué mirar») y saltan cuando las dos causas están activas (desde 0,15, con el extremo que se indica). Cada nota y cada interacción lleva sus fuentes con la frase literal (`frases`), y `npm run cotejar -- insuficiencia-cardiaca` las coteja. `tests/notas-insuficiencia-cardiaca.test.ts` comprueba que cada una salta con su pareja y no con una causa sola, que caben en 260 caracteres y que el modelo sigue mostrando lo que cuentan (los valores de abajo). Durante un reto sin corregir no sale ninguna (T27).

## Notas entre causas (9)

Valores del modelo en estado estable salvo que se diga otra cosa: la combinación y, entre paréntesis, una causa sola.

| # | Nota | Salta con | Qué muestra el modelo | PMID |
| --- | --- | --- | --- | --- |
| 1 | La sal descompensa | Daño del miocardio + sal alta | «Días», daño 0,4 y sal 1: presión de llenado 0,41 (daño solo 0,23), sodio urinario 0,28 (−0,18) | 19781426 |
| 2 | Muy poca sal (texto de la T14) | Daño del miocardio + sal baja | Daño 0,4 y sal −1: presión de llenado 0,19 (0,47), gasto −0,20 (−0,08), renina 0,34 (0,03). La sal baja sola: gasto −0,17 y renina 0,33 (el efecto es de la sal, no del corazón) | 35381194 (dos frases) |
| 3 | El corazón y el riñón | Daño del miocardio + enfermedad renal | NT-proBNP 0,65, creatinina 0,59, potasio 0,40 | 19215833, 15689309 |
| 4 | La edad y la hipertensión | Edad + hipertensión mantenida | Presión de llenado 0,54, rigidez 0,68, FEVI −0,01 | 28602367 |
| 5 | La fibrilación en el ventrículo rígido | Fibrilación + hipertensión mantenida | Presión de llenado 0,75, gasto −0,23 | 36069129 (T15), 41282304, 12771006 |
| 6 | La fibrilación en el corazón débil (texto de la T16) | Fibrilación + daño del miocardio | Daño 0,4: sodio en el tope (solos, 0,14 y 0,13); FEVI −0,53 (daño solo −0,38) | 36069129 (T15), 12771006 |
| 7 | Dos cargas a la vez | Estenosis aórtica + hipertensión mantenida | Presión de llenado 0,77, rigidez 0,85, presión arterial media 0,41 | 29658439 |
| 8 | La fibrilación en la estenosis aórtica | Estenosis aórtica + fibrilación | «Horas», crónica: presión de llenado 0,60 → 0,74, gasto −0,10 → −0,21 | 32276775, 36069129 (T15) |
| 9 | Dos motivos para un NT-proBNP alto (texto de la T17) | Edad + enfermedad renal | NT-proBNP 0,39 (≈ 520 pg/mL con los valores orientativos), presión de llenado 0,13, FEVI 0,00 | 41143903, 15689309, 12225726 |

Al corregir el reto 4 salta la nota 4, y al corregir el 11, la 4 y la 5.

## Interacciones de los tratamientos (8 entradas)

| # | Aviso | Nivel | Salta con | Qué muestra el modelo | PMID |
| --- | --- | --- | --- | --- | --- |
| I1 (IC6b) | IECA con ARNI | contraindicado | IECA + ARNI | — (de interfaz) | 30283782 |
| I2 (IC6b) | ARA-II con ARNI | contraindicado | ARA-II + ARNI | — | 25176015 |
| I3 | IECA con ARA-II (T19) | precaución | IECA + ARA-II | Daño 0,6: presión de llenado 0,79 → 0,69 al añadir el ARA-II; potasio 0,14 → 0,14. El simulador enseña un beneficio sin coste, lo contrario del ensayo: **el texto lo dice** | 14610160 (dos frases), 16493245 |
| I4 | Asa y tiazida (T20) | precaución | Tiazida + asa oral (todas las escalas), o tiazida + asa intravenosa sin la oral (solo en «Horas»: fuera no actúa) | Estado estable, daño 1 con el asa: presión de llenado 0,90 → 0,55, potasio 0,06 → −0,36. «Horas» con el asa intravenosa: presión de llenado 0,55 con y sin la tiazida, potasio −0,36 → −0,63: **el texto dice que en «Horas» solo se ve el potasio, y que la creatinina no sube (Z6)** | 36423214 (dos frases), 40590131 |
| I5 | Nitroglicerina en la estenosis aórtica (T21) | precaución | Nitroglicerina + estenosis aórtica, solo en «Horas» | «Horas», crónica: gasto −0,10 → −0,31, sistólica −0,09 → −0,24 | 12724481 (dos frases) |
| I6 | Betabloqueante recién empezado (T21; título de la Z7) | precaución | Betabloqueante + daño del miocardio, solo en «Horas» | «Horas», aguda, daño 1: gasto −0,49 → −0,61 | 41282304, 19717851 |
| I7 | Nitroglicerina en la FE conservada (T23) | nota | Nitroglicerina + hipertensión mantenida, sin daño del miocardio, solo en «Horas» | «Horas», crónica, edad 1 e hipertensión 0,6: gasto −0,19 → −0,40, sistólica 0,20 → 0,02; la presión de llenado no baja (0,54 → 0,57): **el texto no habla de la congestión**; dice que se ve con la partida «Estado estable» (con la reciente no hay ventrículo rígido) y que el gasto puede bajar (Z8) | 22281246 (dos frases) |

**El potasio con los tres que lo retienen** (IECA, ARA-II o ARNI con el antagonista y el riñón enfermo) no lleva interacción: lo dice el aviso de potasio alto, que mira el valor (T25; salta en el reto 9).

**Límites del modelo que quedan anotados para una fase aparte** (T22, P10 A; no en la IC8): IECA con ARA-II suman congestión de menos (J6 tal como quedó calibrado); con asa y tiazida la creatinina no sube; la tiazida en «Horas» no suma diuresis al asa intravenosa; el entrenamiento sube la capacidad mucho más que en los ensayos (valores orientativos, U8). La D5 de la IC8c («Sodio urinario ↑» en «Minutos» con la diuresis «↓», reto 1) se añade a esa lista.
