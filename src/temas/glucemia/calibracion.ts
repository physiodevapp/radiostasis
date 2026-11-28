import type { Ajuste } from '../../motor/ajustes';

/**
 * Calibración del tema de glucemia (fase G3). Cada ajuste cambia una
 * intensidad de partida (la de la propuesta v0.2, en la biblioteca común o en
 * los cambios del tema) para que pasen los casos y las reglas R1–R15, con su
 * motivo. Edu los revisa en la tabla de docs/glucemia/calibracion.md.
 *
 * 28 nov 2026. Se empezó por las reglas en el orden de C48
 * (docs/glucemia/revision-g1-fable.md) y se buscaron con un calibrador propio
 * (estrategia evolutiva 1+1 en escala logarítmica, con las celdas de los
 * casos, las reglas y comparaciones, la monotonía de la tipo 1, la
 * convergencia, los topes y un margen objetivo de 0,03), con las relaciones
 * nuevas entre ×0,25 y ×4 de la partida, la 403, la 426 y la 429 hasta 1,2
 * (C17), la 442 hasta 6, la 402 entre 0,9 y 1 (C6) y la 496 entre 0,3 y 0,5
 * (C12). Después se podaron: se revierte todo ajuste cuya ausencia no añade
 * fallos ni quita margen apreciable. Además del peso cambian dos cosas que no
 * son intensidades: el umbral 0,2 de la 401 (index.ts) y los pesos de la
 * producción hepática, 0,3 y 0,7 (src/fisiologia/glucosa.ts).
 */
export const ajustes: Ajuste[] = [
  // (1) R1: la tipo 1 «sin insulina» de verdad, sin hundir la insulina residual (C14 a)
  { n: 401, campo: 'intensidad', antes: 1, despues: 1.37, motivo: 'R1: con el umbral 0,2, la rueda necesita más peso para que la tipo 1 sin insulina deje la secreción en −0,78 y la insulina y el péptido C por debajo de −0,85 (sin él, insulina −0,81 y bicarbonato del caso 4 en −0,34). La insulina residual (0,5) se queda en −0,42' },
  { n: 406, campo: 'intensidadNegativa', antes: undefined, despues: 1.76, motivo: 'R1 (C14 a, la opción de Fable): con 1, la insulina no puede bajar de tanh(1) = −0,76 aunque la célula β no segregue nada. Con 1,76 la insulina del caso 4 llega a −0,88 y la lipólisis, las cetonas y el bicarbonato de la cetoacidosis se separan del ayuno (R2). Por encima de 0, sin cambios' },
  { n: 408, campo: 'intensidadNegativa', antes: undefined, despues: 1.86, motivo: 'R1: el péptido C de la tipo 1 sin insulina por debajo de −0,85 (con 1, −0,66), y el del ayuno en «↓» en estado estable. El péptido C no vuelve al modelo: no cambia nada más' },
  // (2) R2: tipo 1 separada del ayuno en lipólisis, cetonas y bicarbonato (C14 b, c)
  { n: 436, campo: 'intensidad', antes: 1.5, despues: 1.25, motivo: 'R2 y R9: con la insulina de la tipo 1 más baja (406), 1,25 basta para la lipólisis «↑↑» del caso 4 (+0,62, frente a +0,19 del ayuno) y deja al caso 5 por debajo de la franja de cetosis' },
  { n: 439, campo: 'intensidad', antes: 0.6, despues: 1.17, motivo: 'R2: el glucagón es la hormona que abre la cetogénesis en el hígado (6122545, 42340294). Con 0,6 las cetonas de la tipo 1 se quedaban en +0,5 y el bicarbonato del caso 4 en −0,24. La 440 baja a la vez: lo que manda es la relación insulina/glucagón' },
  { n: 440, campo: 'intensidad', antes: 0.6, despues: 0.2, motivo: 'R9 (C26, C33): con 0,6 la insulina residual hacía cetosis por la vía directa (cetonas del caso 5 +0,26). En personas una subida corta de insulina apenas frena la cetogénesis directamente (matiz de 8896990): el freno es sobre todo la lipólisis (436 y 494). Con 0,2 el caso 5 queda en +0,11, fuera de la franja' },
  { n: 442, campo: 'intensidad', antes: 3, despues: 6, motivo: 'R2: bicarbonato de la tipo 1 por debajo de −0,5 en las dos escalas (con 3, −0,29) con el umbral 0,5 por encima de las cetonas del ayuno, que no lo mueven. Es una ganancia: el bicarbonato cae deprisa en cuanto las cetonas pasan la capacidad del tampón. Tope de búsqueda' },
  { n: 425, campo: 'intensidad', antes: 0.4, despues: 0.19, motivo: 'R2: con 0,4 la lipólisis del ayuno (+0,38) quedaba a 0,24 de la de la tipo 1; con 0,19, +0,19. El ayuno sigue rompiendo grasa por la insulina que baja (495) y por esto que añade' },
  // (3) R3: la tipo 1 por encima de la tipo 2, con poliuria (C26)
  { n: 433, campo: 'intensidad', antes: 1, despues: 1.4, motivo: 'R3: la poliuria del debut tiene que verse. Más glucosuria por encima del umbral del riñón: glucosuria y diuresis «↑» en el caso 4 en «días» y en estado estable, y en el caso 10' },
  { n: 435, campo: 'intensidad', antes: 0.6, despues: 0.15, motivo: 'R3: con 0,6 la glucosa que se pierde por la orina devolvía la glucemia hacia el umbral y se llevaba la poliuria (diuresis del caso 4 en +0,13). La válvula sigue, más suave: la tipo 1 no se corrige sola por la orina' },
  // (4) R4: monotonía de la tipo 1 (C5)
  { n: 415, campo: 'intensidad', antes: 1, despues: 0.34, motivo: 'R4 (C5: «el pico de glucogenólisis de minutos, 415 y 416»): sin insulina, la glucogenólisis de «minutos» se disparaba con el depósito lleno y la producción hepática caía mucho al vaciarse en «días». Con 0,34 el pico es menor; además el glucógeno de la resistencia y de la tipo 2 no se vacía (casos 6, 7, 13 y 14)' },
  { n: 416, campo: 'intensidad', antes: 1, despues: 0.25, motivo: 'R4, como la 415: el glucagón saca menos glucosa del glucógeno en «minutos» y la producción hepática de la tipo 1 baja menos al vaciarse el depósito. El glucagón sigue empujando la gluconeogénesis (423) y la cetogénesis (439). Tope de búsqueda' },
  { n: 418, campo: 'intensidad', antes: 1.2, despues: 0.8, motivo: 'R4 y casos 4, 7 y 14: con el depósito que regula su salida algo menos, el glucógeno de la tipo 1 en estado estable queda en «↓↓» y el de la tipo 2 en «↓»' },
  { n: 420, campo: 'intensidad', antes: 1.8, despues: 0.45, motivo: 'R4: con la 420 alta, en estado estable la glucogenólisis de la tipo 1 queda en (420/421) × insulina, muy por debajo de la de «días», y la producción hepática se apagaba con el tiempo. Con 0,45 el glucógeno se llena despacio con la insulina y la tipo 1 no pierde glucosa del hígado de «días» a estado estable. Tope de búsqueda (×0,25 del ritmo × 3 de C8)' },
  { n: 421, campo: 'intensidad', antes: 3, despues: 3.74, motivo: 'C8 y R4: el depósito del ayuno se vacía casi del todo en «días» (−0,90, sin llegar al tope) y la tipo 1 no pierde producción hepática de «días» a estado estable' },
  { n: 432, campo: 'intensidad', antes: 1.8, despues: 3.14, motivo: 'C8 y R5: el ayuno vacía el depósito en «días» (glucógeno «↓↓») y la gluconeogénesis toma el relevo («↑»); con la 495 más débil, es lo que hace que la glucosa del ayuno no suba' },
  // (5) R5: glucemia del ayuno ≤ 0 con la insulina «↓» (C7)
  { n: 495, campo: 'intensidad', antes: 0.25, despues: 0.08, motivo: 'R5: con 0,25 la insulina del ayuno bajaba tanto que la glucosa subía (+0,07). Con 0,08 la glucemia del ayuno queda en −0,01 y la insulina en «↓» en estado estable (−0,17), sumada a la que baja con la glucosa' },
  { n: 492, campo: 'intensidad', antes: 0.4, despues: 0.14, motivo: 'R5 (C7: «bajar la 492 o la 495»): la grasa del ayuno empujaba la gluconeogénesis y subía la glucosa. Con 0,14 la glucemia del ayuno queda en 0 o por debajo y la gluconeogénesis sigue en «↑»' },
  // (6) R6: el sano por debajo del umbral del riñón (C15, C28)
  { n: 431, campo: 'intensidad', antes: 1.6, despues: 1.1, motivo: 'R6: glucemia del sano tras comer en +0,27 (≤ +0,3, sin glucosuria) con la insulina y la producción hepática de este modelo. Con 1,6, +0,53. La tipo 2 tras la misma comida sigue en «↑↑» con glucosuria (R11)' },
  { n: 405, campo: 'intensidad', antes: 0.6, despues: 0.44, motivo: 'R6: la adrenalina frena algo menos la insulina del sano con estrés: glucemia del caso 9 en «días» por debajo del umbral del riñón (+0,40 → +0,34)' },
  { n: 426, campo: 'intensidad', antes: 1, despues: 1.2, motivo: 'La producción hepática pesa más en la glucemia (el máximo de C17): con la gluconeogénesis de más peso (0,7), la glucosa en ayunas de la tipo 2 y de la diabetes esteroidea sube por el hígado (casos 7 y 13, «↑↑» en el 13) y la poliuria del caso 4 se ve' },
  // Resistencia, tipo 2 y diabetes esteroidea
  { n: 410, campo: 'maximo', antes: 0.5, despues: 0.57, motivo: 'Diabetes esteroidea (caso 13): con la resistencia algo más honda, la glucemia llega a «↑↑» (+0,51) sin que la resistencia sola deje de compensarse (caso 6, «= o ↑»)' },
  { n: 427, campo: 'intensidad', antes: 1, despues: 0.64, motivo: 'Captación muscular de la tipo 1 en «↓» (−0,42; con 1, −0,64, «↓↓»): sin insulina el músculo capta menos, pero también capta por la glucosa alta (428). Baja además la ganancia del lazo glucosa–insulina, que con la 406 más fuerte oscilaba (C17)' },
  { n: 429, campo: 'intensidad', antes: 1, despues: 0.45, motivo: 'Lazo glucosa–insulina (C17): con la 406 a 1,76 por debajo de 0, el lazo no convergía en el ayuno y la enfermedad renal. Con 0,45 converge en las tres escalas y en la banda (0,1 y 0,2), y la glucosa de la resistencia y de la tipo 2 sube lo que pide la tabla (con 1, cetonas «↓» de más en los casos 7 y 14 y diuresis baja en el 13)' },
  { n: 428, campo: 'intensidad', antes: 0.3, despues: 0.18, motivo: 'Ajuste de márgenes con la 429 más baja: la captación por la propia glucosa compensa algo menos la resistencia (glucemia del caso 13 en «↑↑» y cetonas del caso 5 fuera de la franja). Sin él no falla ninguna celda' },
  { n: 422, campo: 'intensidad', antes: 0.6, despues: 0.71, motivo: 'La insulina frena algo más la gluconeogénesis: con poca insulina (caso 5) el hígado fabrica más glucosa y menos con la insulina alta (casos 2 y 13). Sin él, las cetonas del caso 5 entran en la franja y la glucemia del caso 13 queda en el borde de «↑↑»' },
  { n: 423, campo: 'intensidad', antes: 1, despues: 0.84, motivo: 'Ajuste de márgenes: el glucagón empuja algo menos la gluconeogénesis (glucemia del caso 13 y del ayuno con algo más de margen). Sin él, la glucemia del caso 13 se queda en +0,495' },
  // Glucagón
  { n: 402, campo: 'intensidad', antes: 1, despues: 0.94, motivo: 'C6 y R9: sin célula β queda un 6 % de respuesta a la glucosa (con 1, ninguna). Es ajuste de márgenes: con 1 las cetonas del caso 5 se quedan en el borde de la franja (+0,119)' },
  { n: 411, campo: 'intensidad', antes: 0.6, despues: 0.97, motivo: 'La glucosa frena más el glucagón: el glucagón del sano con estrés no sube (y sus cetonas quedan por debajo de las del ayuno, R7), el de la insulina residual queda «=» (cetonas del caso 5 fuera de la franja) y el de la comida de la tipo 2 baja' },
  { n: 412, campo: 'intensidad', antes: 0.6, despues: 0.38, motivo: 'La insulina del islote frena algo menos la célula α, y la glucosa (411) algo más. Con 0,6 el glucagón de la insulina residual subía y sus cetonas entraban en la franja (R9); además ayuda a la monotonía de la tipo 1 (R4)' },
  // Riñón
  { n: 407, campo: 'intensidad', antes: 0.3, despues: 0.08, motivo: 'Caso 14: con 0,3 la insulina que el riñón enfermo no aclara bajaba la glucosa de la tipo 2 hasta vaciar menos el glucógeno («=» en vez de «↓»). Con 0,08 la glucemia del caso 14 sigue igual o por debajo de la del caso 7 (R13), por poco (0,006)' },
];
