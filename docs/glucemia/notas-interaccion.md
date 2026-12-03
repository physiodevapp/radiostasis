# Notas de interacción y avisos de los tratamientos de la glucemia (fase G8b)

3 dic 2026 · rama `glucemia`. Datos en `src/temas/glucemia/notas.ts`; borrador en `docs/glucemia/propuesta-g8.md` (apartados 3.2 y 3.3) y revisión de Fable 5.2 en `docs/glucemia/revision-g8-fable.md` (T16–T27), aprobada por Edu el 3 dic 2026 con las opciones principales: las cinco notas y las siete interacciones, con `escalas` (T16), las frases nuevas de la nota 3 (T17), el texto de la nota 2 (T18), «el corticoide» en la 4 (T5), el texto y las frases de la I1 (T20), la frase de más de la I4 (T23) y la condición de la I7 (T26). Textos revisados por Fable 5.2 en `docs/glucemia/revision-g8c-fable.md` (Z7–Z10: la nota 3 dice que las cetonas pueden acidificar la sangre si además falta célula β; la 1, «cada defecto por separado»; la 4, «si se toma por la mañana»; la 5, «hay que leerlo sabiendo cómo filtra el riñón»; la I4, la dosis de la sulfonilurea o de la insulina; la I5, «el glucagón apenas la sube»), aprobada por Edu el 3 dic 2026 con las opciones principales y aplicada en la G8d. Las notas 5, I2 e I3 siguen saltando en «Horas» con la partida aguda (D4 de la G8c: se acepta). Los textos completos están en `docs/glucemia/revision-fichas.md` y las frases literales, cotejadas, en `docs/glucemia/fuentes.md` («Fuentes de los casos, de los avisos y de los retos»).

Como en los otros temas, las notas informan («i» en «Qué mirar») y saltan cuando las dos causas están activas (desde 0,15). Cada nota y cada interacción lleva sus fuentes con la frase literal (`frases`), y `npm run cotejar -- glucemia` las coteja. `tests/notas-glucemia.test.ts` comprueba que cada una salta con su pareja y no con un elemento solo, que calla en las escalas donde una de sus ruedas no actúa (T16), que caben en 260 caracteres y que el modelo sigue mostrando lo que cuentan (los valores de abajo). Durante un reto sin corregir no sale ninguna (T28).

**Escalas (T16, comprobado en el modelo):** el ayuno, los corticoides y las cetonas del estrés agudo actúan desde «Días» (en «Minutos», nada); la enfermedad renal, solo en estado estable (y en «Horas» con la partida crónica; en «Días» la creatinina es 0,00). Una nota o una interacción con una de esas ruedas no salta donde no actúa. En «Horas» con la partida aguda el riñón no actúa y `escalas` no distingue la partida: se acepta.

## Notas entre causas (5)

Valores del modelo en estado estable salvo que se diga otra cosa: la combinación y, entre paréntesis, cada causa sola.

| # | Nota | Salta con | Escalas | Qué muestra el modelo | PMID |
| --- | --- | --- | --- | --- | --- |
| 1 | Dos defectos | Resistencia + déficit de insulina | Todas | Déficit 0,5 y resistencia 1: glucemia 0,46 (0,30; 0,28) | 32872570 |
| 2 | Un estrés agudo con poca insulina (texto de la T18) | Estrés agudo + déficit de insulina | Días, estado estable, Horas | «Días», déficit 0,5 y estrés 1: cetonas 0,41 (0,04; 0,07) y bicarbonato −0,16: cetoacidosis que ninguna da sola. En «Minutos», cetonas 0,00 | 18939392 |
| 3 | Sin comer y con poca insulina (frases de la T17) | Ayuno + déficit de insulina | Días, estado estable, Horas | «Días», déficit 0,5 y ayuno 1: cetonas 0,41 (ayuno solo 0,24), bicarbonato −0,16, glucemia 0,26 (déficit solo 0,30): «Cetoacidosis con la glucosa poco alta» | 33995841, 27097605 |
| 4 | Corticoides sobre una diabetes («el corticoide», T5) | Corticoides + resistencia o déficit | Días, estado estable, Horas | Corticoides 1 y resistencia 1: glucemia 0,53 (0,23; 0,28); con déficit 0,5: 0,53 (0,23; 0,30). En «Minutos», la actividad glucocorticoide es 0,00 | 41621661 (dos frases), 37353344 |
| 5 | El riñón y el péptido C | Enfermedad renal + resistencia o déficit | Estado estable, Horas | Resistencia 1 y riñón: péptido C 0,49 (resistencia sola 0,27). En «Días», creatinina 0,00 y péptido C 0,27, como sin riñón | 477046 (dos frases) |

Al corregir, la nota 1 salta en los retos 6, 7, 8 y 12 (la tipo 2: resistencia y déficit); la 4, en el 7; la 3, en el 8; la 5, en el 12; y la 2, en el 11.

## Interacciones de los tratamientos (7)

Todas son de precaución (P8: la metformina con el riñón también: la enfermedad renal del tema, filtración −0,76 y creatinina ≈ 1,4 mg/dL, no llega a 30 mL/min).

| # | Aviso | Salta con | Escalas | Qué muestra el modelo | PMID |
| --- | --- | --- | --- | --- | --- |
| I1 | Sulfonilurea con insulina (texto y frases de la T20) | Sulfonilurea + insulina basal o rápida | Todas | Tipo 2: glucemia 0,24 con la sulfonilurea, 0,20 con la basal (0,4) y 0,12 juntas. Tipo 2 leve: 0,03, 0,02 y −0,15 juntas (a 0,001 del aviso: el test compara, «al menos 0,1 más baja que con cada una», y no fija el aviso) | 29939502, 28156156, 40813122 |
| I2 | Sulfonilurea y riñón | Sulfonilurea + enfermedad renal | Estado estable, Horas | Tipo 2 leve con sulfonilurea: glucemia 0,03 → −0,09 con el riñón, péptido C 0,44 → 0,76. En la sesión, el reto 12 | 25722307, 33354145 |
| I3 | Metformina y riñón | Metformina + enfermedad renal | Estado estable, Horas | Tipo 2 con metformina: lactato 0,10 → 0,32 con el riñón (≈ 1,7 → 3,0 mmol/L) | 32097995, 38987983 |
| I4 | GLP-1 con sulfonilurea o insulina (frase de más de la T23) | GLP-1 + sulfonilurea, insulina basal o rápida | Todas | Tipo 2 con sulfonilurea: glucemia 0,24 → 0,13 con el GLP-1; con la basal (0,4): 0,20 → 0,10. Sin hipoglucemia: el texto no promete más | 26177483, 38835925 |
| I5 | Glucagón sin reserva | Glucagón de rescate + ayuno | Horas | Caso 22a frente al 23: en el 23 el glucagón no cambia la glucosa (con y sin él, lo mismo); en el 22a la sube | 27797928, 29393039 |
| I6 | iSGLT2 sin comer | iSGLT2 + ayuno | Días, estado estable, Horas | Tipo 2 con ayuno 0,6, «Días»: cetonas 0,08 → 0,21 y glucemia 0,30 → 0,12 con el iSGLT2; con poca reserva, cetoacidosis (reto 8) | 33244632 (dos frases) |
| I7 | Metformina y estrés agudo (condición de la T26) | Metformina + estrés agudo | Todas | Tipo 2, «Horas» crónica, estrés 1: lactato 0,22 → 0,32 con la metformina (≈ 2,4 → 3,0 mmol/L); con el riñón, caso 28b | 38987983 |

Al corregir el reto 8 salta la I6, y al corregir el 12, la I2 (test de los retos).

**La cetoacidosis con un iSGLT2** no lleva interacción: la dice el aviso de cetonas, que mira el valor. **La glucosa por la vena sin insulina** en la cetoacidosis (caso 26) tampoco: una interacción no puede decir «sin insulina»; lo cuenta el caso.

## Parejas que se quedan fuera

| Pareja | Motivo |
| --- | --- |
| Resistencia + comida («los picos después de comer») | El modelo lo enseña de más: en «Minutos», 0,62 (≈ 300 mg/dL). Límite del modelo (U9 de la revisión) |
| Resistencia + estrés agudo | Suma casi sin interacción y sin cetonas; la nota 2 ya cuenta la infección en la diabetes |
| Ayuno + corticoides | El cortisol frena la cetosis del ayuno; sin una frase que lo diga en personas |
| Ayuno + resistencia | La resistencia apenas deja cetosis en ayunas; sin frase todavía |
| Comida + cualquier otra en estado estable | La comida no actúa en estado estable |

## Observaciones del modelo, sin cambio en la G8 (para Edu)

- **T24, el glucagón con poco ayuno:** en el modelo deja de servir con solo un 15 % de la rueda del ayuno (lo vacía antes de que acabe «Horas»). La I5 salta justo desde 0,15, así que el texto y el modelo dicen lo mismo, pero el modelo exagera.
- **T27:** la tipo 1 con su basal entera y un iSGLT2 sale con la glucosa normal y sin cetonas, sin aviso; el riesgo aparece al bajar la basal. No se puede escribir como interacción (saltaría en toda tipo 2); lo dice la ficha del iSGLT2 con el caso 37.
- **T12 (O2):** la HbA1c sube con una infección en estado estable; el reto 11 lo dice en «Lo que lo delataba».
