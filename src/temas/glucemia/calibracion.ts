import type { Ajuste } from '../../motor/ajustes';

/**
 * Calibración del tema de glucemia (fases G3 y G3c). Cada ajuste cambia una
 * intensidad de partida (la de la propuesta v0.2, en la biblioteca común o en
 * los cambios del tema) para que pasen los casos y las reglas R1–R20, con su
 * motivo. Edu los revisa en la tabla de docs/glucemia/calibracion.md.
 *
 * G3 (28 nov 2026): reglas en el orden de C48 (docs/glucemia/revision-g1-fable.md)
 * con un calibrador propio (estrategia evolutiva 1+1 en escala logarítmica) y
 * poda: se revierte todo ajuste cuya ausencia no añade fallos ni quita margen.
 *
 * G3c (28 nov 2026): la revisión de Fable 5.2 de la calibración
 * (docs/glucemia/revision-g3-fable.md, G1–G26, aprobada con las opciones
 * principales). Se partió de los pesos de su prototipo (apartado 10), con la
 * 499, la 439 en dos tramos, la 442 con umbral 0,35, las cetonas de 0 a 1, la
 * 203* a 1 y la 407 sin ajuste; una búsqueda corta con margen objetivo 0,025 y
 * las reglas nuevas (R4 con la producción hepática en 0,2, R16–R20), y la poda
 * (cada peso vuelve a la partida o al valor de la G3 si así sigue pasando todo
 * con el margen mínimo de 0,015 de G19), sin podar la 416, la 429, la 435, la
 * 425, la 439 ni la 442, que fija la revisión. Salen la 402, la 407, la 428 y
 * la 436 (vuelven a su partida). Además del peso cambian cosas que no son
 * intensidades: el umbral 0,2 de la 401 y el 0,35 de la 442 y la 203* con peso
 * 1 (index.ts), los pesos de la producción hepática, 0,3 y 0,7, y el rango de
 * las cetonas (src/fisiologia/glucosa.ts).
 */
export const ajustes: Ajuste[] = [
  // (1) R1: la tipo 1 «sin insulina» de verdad, sin hundir la insulina residual (C14 a)
  { n: 401, campo: 'intensidad', antes: 1, despues: 1.37, motivo: 'R1: con el umbral 0,2 (la reserva de la célula β, 22286529), la rueda necesita más peso para que la tipo 1 sin insulina deje la secreción en −0,78 y la insulina y el péptido C por debajo de −0,85 (sin él, insulina −0,81). La insulina residual (0,5) se queda en −0,42' },
  { n: 406, campo: 'intensidadNegativa', antes: undefined, despues: 1.76, motivo: 'R1 (C14 a, la opción de Fable; G13: no es más fisiología, es que la escala satura): con 1, la insulina no puede bajar de tanh(1) = −0,76 aunque la célula β no segregue nada. Con 1,76 la insulina del caso 4 llega a −0,89 y la lipólisis, las cetonas y el bicarbonato de la cetoacidosis se separan del ayuno (R2). Por encima de 0, sin cambios' },
  { n: 408, campo: 'intensidadNegativa', antes: undefined, despues: 1.86, motivo: 'R1: el péptido C de la tipo 1 sin insulina por debajo de −0,85 (con 1, −0,66), y el del ayuno en «↓» en estado estable. El péptido C no vuelve al modelo: no cambia nada más' },
  // (2) R2: tipo 1 separada del ayuno en lipólisis, cetonas y bicarbonato (C14 b, c); G6 y G7 de la G3c
  { n: 439, campo: 'intensidad', antes: 0.6, despues: 0.4, motivo: 'G6 (G3c): el tramo de arriba. Con el glucagón por encima de lo normal, el hígado solo abre la cetogénesis si falta insulina (6134753, 7042239): 0,4 y la 499 lo multiplica (× 3 sin insulina, caso 4). Con 1,17 (la G3) la tipo 1 bien tratada salía en cetosis (+0,21)' },
  { n: 439, campo: 'intensidadNegativa', antes: undefined, despues: 1.47, motivo: 'G6 (G3c): el tramo de abajo. Sin glucagón, más ácidos grasos no dan más cetonas (7042239): el glucagón bajo cierra el hígado con el peso de la G3 (la ganancia de la cetogénesis de la insulina alta, casos 2, 12 y 13)' },
  { n: 440, campo: 'intensidad', antes: 0.6, despues: 0.2, motivo: 'R9 (C26, C33): con 0,6 la insulina residual hacía cetosis por la vía directa (cetonas del caso 5 +0,26). La insulina no parece actuar directamente sobre la cetogénesis en el hígado (6134753; matiz de 8896990): el freno es sobre todo la lipólisis (436 y 494)' },
  { n: 442, campo: 'intensidad', antes: 3, despues: 2.65, motivo: 'G7 (G3c): con el umbral 0,35 (≈ 3 mmol/L de β-hidroxibutirato, 18184896) la acidosis es gradual: bicarbonato 0 · −0,22 · −0,44 · −0,56 · −0,63 con el déficit en 0,6 · 0,7 · 0,8 · 0,9 · 1 (R17). Con el umbral 0,5 y 6 (la G3), un interruptor en la última quinta parte de la rueda' },
  { n: 425, campo: 'intensidad', antes: 0.4, despues: 0.32, motivo: 'G15 y G18 (G3c): la cetosis del ayuno se separa de la raya del mapa (cetonas +0,24 en «días», R19) sin acercarse a la cetoacidosis (R2: lipólisis +0,31 frente a +0,71 de la tipo 1). Con 0,19 (la G3), +0,19, a 0,01 de la franja' },
  // (3) R3: la tipo 1 por encima de la tipo 2, con poliuria (C26); G12 de la G3c
  { n: 433, campo: 'intensidad', antes: 1, despues: 1.4, motivo: 'R3: la poliuria del debut tiene que verse. Más glucosuria por encima del umbral del riñón: glucosuria y diuresis «↑» en el caso 4 en «días» y en estado estable, y en el caso 10. Con la 203* a 1 (G12) la diuresis sigue a la glucosuria' },
  { n: 435, campo: 'intensidad', antes: 0.6, despues: 0.3, motivo: 'G12 (G3c): la válvula del riñón vuelve a contar (con 0,15, la G3, casi no bajaba la glucemia de la tipo 1 y la enfermedad renal no la empeoraba). Con 0,6 la orina devolvía la glucemia hacia el umbral y se llevaba la poliuria; con la 203* a 1, 0,3 deja la diuresis del caso 4 en «↑» con holgura' },
  // (4) R4: monotonía de la tipo 1 (C5); G9 de la G3c
  { n: 415, campo: 'intensidad', antes: 1, despues: 0.47, motivo: 'R4 (C5): sin insulina, la glucogenólisis de «minutos» se dispara con el depósito lleno; con R4 en 0,2 para la producción hepática (G9) cabe más pico que en la G3 (0,34). Mantiene además el glucógeno de la resistencia y de la tipo 2 (casos 6, 7, 13 y 14) con la 410' },
  { n: 416, campo: 'intensidad', antes: 1, despues: 0.8, motivo: 'G9 y R18 (G3c): el glucagón abre el grifo del glucógeno; la subida rápida de la producción hepática con el glucagón es toda glucogenólisis y se apaga con el tiempo (21824265). Con 0,25 (la G3) la glucosa subía casi lo mismo con el depósito lleno que vacío y se perdía la lección de la 419. Mínimo de la revisión' },
  { n: 418, campo: 'intensidad', antes: 1.2, despues: 1.07, motivo: 'R4 y casos 4, 7 y 14: con el depósito que regula su salida algo menos, el glucógeno de la tipo 1 en estado estable queda en «↓↓» y el de la tipo 2 en «↓»' },
  { n: 420, campo: 'intensidad', antes: 1.8, despues: 0.32, motivo: 'R4: con la 420 alta, en estado estable la glucogenólisis de la tipo 1 queda en (420/421) × insulina, muy por debajo de la de «días», y la producción hepática se apagaba con el tiempo. Baja: el glucógeno se llena despacio con la insulina y la tipo 1 no pierde glucosa del hígado de «días» a estado estable (G14: son ritmos de un depósito)' },
  { n: 421, campo: 'intensidad', antes: 3, despues: 3.93, motivo: 'C8 y R4 (G14): el depósito del ayuno se vacía casi del todo en «días» (−0,90, sin llegar al tope) y la tipo 1 no pierde producción hepática de «días» a estado estable' },
  { n: 432, campo: 'intensidad', antes: 1.8, despues: 3.62, motivo: 'C8 y R5 (G14): el ayuno vacía el depósito en «días» (glucógeno «↓↓») y la gluconeogénesis toma el relevo («↑»); con la 495 débil, es lo que hace que la glucosa del ayuno no suba. Su cociente con la 421 fija que el ayuno largo lo vacía del todo (tope declarado)' },
  // (5) R5: glucemia del ayuno ≤ 0 con la insulina «↓» (C7)
  { n: 495, campo: 'intensidad', antes: 0.25, despues: 0.08, motivo: 'R5: con 0,25 la insulina del ayuno bajaba tanto que la glucosa subía (+0,07). Con 0,08 la glucemia del ayuno queda por debajo de 0 y la insulina en «↓» en estado estable (−0,18), sumada a la que baja con la glucosa y amplificada por la 406' },
  { n: 492, campo: 'intensidad', antes: 0.4, despues: 0.14, motivo: 'R5 (C7: «bajar la 492 o la 495»): la grasa del ayuno empujaba la gluconeogénesis y subía la glucosa. Con 0,14 la glucemia del ayuno queda en 0 o por debajo y la gluconeogénesis sigue en «↑»' },
  // (6) R6: el sano por debajo del umbral del riñón (C15, C28)
  { n: 431, campo: 'intensidad', antes: 1.6, despues: 1.1, motivo: 'R6: glucemia del sano tras comer en +0,20 (≤ +0,3, sin glucosuria) con la insulina y la producción hepática de este modelo. Con 1,6, más de +0,5. La tipo 2 tras la misma comida sigue en «↑↑» con glucosuria (R11)' },
  { n: 405, campo: 'intensidad', antes: 0.6, despues: 0.44, motivo: 'R6: la adrenalina frena algo menos la insulina del sano con estrés: glucemia del caso 9 en «días» por debajo del umbral del riñón' },
  { n: 426, campo: 'intensidad', antes: 1, despues: 1.2, motivo: 'La producción hepática pesa más en la glucemia (el máximo de C17, que no debe pasarse): con la gluconeogénesis de más peso (0,7), la glucosa en ayunas de la tipo 2 y de la diabetes esteroidea sube por el hígado (casos 7 y 13, «↑↑» en el 13) y la poliuria del caso 4 se ve' },
  // Resistencia, tipo 2 y diabetes esteroidea
  { n: 410, campo: 'maximo', antes: 0.5, despues: 0.57, motivo: 'Diabetes esteroidea (caso 13): con la resistencia algo más honda, la glucemia llega a «↑↑» sin que la resistencia sola deje de compensarse (caso 6, «= o ↑»)' },
  { n: 427, campo: 'intensidad', antes: 1, despues: 0.64, motivo: 'Captación muscular de la tipo 1 en «↓» (con 1, «↓↓»): sin insulina el músculo capta menos, pero también capta por la glucosa alta (428). Baja además la ganancia del lazo glucosa–insulina, que con la 406 más fuerte oscilaba (C17)' },
  { n: 429, campo: 'intensidad', antes: 1, despues: 0.71, motivo: 'G10 y R20 (G3c): el músculo es el mayor destino de la glucosa de una comida (17403369) y es el camino de la hipoglucemia del ejercicio con insulina de la fase G7. Con 0,45 (la G3) pesaba la cuarta parte que el hígado tras comer; con 1, fallan doce celdas y el lazo no converge con amortiguación 0,2 (C17). Mínimo 0,7' },
  { n: 422, campo: 'intensidad', antes: 0.6, despues: 0.59, motivo: 'Ajuste de márgenes de la G3c (con 0,71 en la G3): con 0,6 la HbA1c del caso 6 queda a menos de 0,015 de la regla R10 (G19)' },
  { n: 423, campo: 'intensidad', antes: 1, despues: 0.8, motivo: 'Ajuste de márgenes: el glucagón empuja algo menos la gluconeogénesis (glucemia del caso 13 y del ayuno con algo más de margen). Con la 416 en 0,8, el glucagón saca la glucosa rápida del glucógeno (G9)' },
  // Glucagón
  { n: 411, campo: 'intensidad', antes: 0.6, despues: 0.97, motivo: 'La glucosa frena más el glucagón: el glucagón del sano con estrés no sube (y sus cetonas quedan por debajo de las del ayuno y fuera de la franja, R7 y R19), el de la insulina residual queda «=» (cetonas del caso 5 fuera de la franja) y el de la comida de la tipo 2 baja' },
  { n: 412, campo: 'intensidad', antes: 0.6, despues: 0.38, motivo: 'La insulina del islote frena algo menos la célula α, y la glucosa (411) algo más. Con 0,6 el glucagón de la insulina residual subía y sus cetonas entraban en la franja (R9); el glucagón de la tipo 1 sigue en «↑» (+0,29)' },

  // ─────────── Fase G6c: tratamientos (docs/glucemia/revision-g6-fable.md, J1–J29; calibracion.md, sección «G6c») ───────────
  { n: 414, campo: 'intensidad', antes: 1, despues: 0.55, motivo: 'P19 y J21 (G6c): con 1, el codo del umbral −0,15 hace oscilar el lazo en la zona de hipoglucemia que abren los tratamientos. Con 0,6 (la propuesta) y J6 quedan 2 de 2976 de la rejilla sin converger (sano con basal 0,3 y GLP-1 0,5 en «Días», amortiguación 0,2); con 0,55, ninguna en estado estable, «Días» ni «Horas». La adrenalina del bolo sin comer (caso 19) sigue en «↑» (+0,19); en la diabetes de años responde de menos (23506375). Ningún caso 1–15 la alcanza' },
  { n: 443, campo: 'intensidad', antes: 1, despues: 2, motivo: 'P10 y J8 (G6c): con 1, la metformina con enfermedad renal y estrés (caso 28b) deja el bicarbonato en «=» y la acidosis láctica no se ve; con 2, «↓». Con 1,5 queda al filo. Ningún caso 1–15 llega al umbral 0,4 del lactato' },
  { n: 497, campo: 'intensidad', antes: 1.6, despues: 1.1, motivo: 'J14 (G6c): la comida de «Horas» es la misma que la de «Minutos»: el peso de la 431 calibrada (R6). Un test las ata' },
  { n: 463, campo: 'intensidad', antes: 0.8, despues: 0.9, motivo: 'J11 y J20 (G6c): con 0,8 la tipo 2 con sulfonilurea baja 0,109 frente al caso 7 (el margen mínimo es 0,015 sobre 0,1); con 0,9, 0,119. El precio: el sano con sulfonilurea llega a −0,30, en el borde del segundo grado (el caso 42 no fija el grado del aviso). Es una sobredosis en una persona sin diabetes' },

  // ─────────── Fase G6e: revisión de la calibración de los tratamientos (docs/glucemia/revision-g6b-fable.md, K1–K13) ───────────
  { n: 468, campo: 'intensidad', antes: 0.6, despues: 0.75, motivo: 'K4 (G6e): con 0,6 una toma de glucosa oral (caso 21a) dejaba la glucemia en −0,31, a 0,009 del cambio de grado del aviso. Con 0,75, −0,26: una toma saca del grado importante pero sigue en hipoglucemia, y dos tomas la sacan. Solo la usa la glucosa oral; la equivalencia en gramos ya era un supuesto (S3)' },

  // ─────────── Fase G7c: ejercicio (docs/glucemia/revision-g7-fable.md, X1–X30; calibracion.md, sección «G7c») ───────────
  { n: 471, campo: 'intensidad', antes: 3, despues: 3.3, motivo: 'X6 (G7c): el rango de la revisión es 3–3,5. Con 3 la glucemia del caso 52 sube 0,036 durante la sesión (la regla pide 0,03: margen 0,006); con 3,5 la tipo 1 con su basal en ayunas apenas baja (0,014: la regla pide que no suba, con margen 0,015). Con 3,3, el 52 sube 0,065 y el 56 baja 0,037' },
  { n: 472, campo: 'intensidad', antes: 1, despues: 0.8, motivo: 'X8 (G7c): con 1 el sano en la sesión vigorosa bajaba el bicarbonato a −0,39, tanto como la cetoacidosis del caso 52b (−0,41). Con 0,8, lactato +0,54 («↑↑») y bicarbonato −0,27 (entre −0,15 y −0,30, y 0,15 por encima del 52b)' },
  { n: 473, campo: 'intensidad', antes: 0.8, despues: 0.68, motivo: 'X9 (G7c): con 0,8 el sano bajaba a −0,12 al terminar la sesión vigorosa (en las personas sube, 11815492) y el sano con metformina a −0,17. La revisión propone ≈ 0,65; con 0,65 la tipo 1 con su basal al terminar la moderada baja 0,164 desde antes (la regla pide 0,15: margen 0,014). Con 0,68: el sano vigoroso −0,102, la tipo 1 baja 0,169 y tras la intensa (48c) −0,197, con aviso' },
];
