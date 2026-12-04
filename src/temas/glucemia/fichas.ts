import type { Fichas } from '../fichas';

/**
 * Fichas del tema de glucemia, diabetes y ejercicio (fase G5).
 *
 * Textos redactados por Opus 5.5 el 28 nov 2026 a partir de
 * docs/glucemia/propuesta-modelo.md (notas de los casos y «Errores frecuentes y
 * matices» G-E1–G-E16), de la revisión de la calibración
 * (docs/glucemia/revision-g3-fable.md: G1, G3, G4, G9 y G25) y de lo que
 * muestra el modelo calibrado (G3c). Reglas de redacción de los otros temas:
 * frases cortas, sin cifras de laboratorio que el modelo no da (las da la G8).
 * Revisados por Fable 5.2 (docs/glucemia/revision-g5-fable.md, F1–F34 y D4–D6,
 * aprobada por Edu con las opciones principales) y aplicados en la G5c. Las
 * fuentes de los datos, en `fuentesDeTextos` (src/fisiologia/bibliografia.ts).
 */
export const fichas: Fichas = {
  // ─────────────────────────── Causas ───────────────────────────

  deficitInsulina: {
    queEs: 'La célula β del páncreas fabrica poca insulina o ninguna. En +1 es la diabetes tipo 1 sin tratar: ya no quedan células β. Entre 0,3 y 0,5, la diabetes tipo 2 con una célula β que no alcanza, o la tipo 1 que aún conserva algo.',
    queHace:
      'Baja la secreción de insulina. Sin insulina, el músculo no capta glucosa, el hígado la suelta sin freno y la grasa se rompe: llegan ácidos grasos al hígado y salen cetonas. Sin célula β al lado, la célula α no lee la glucosa y el glucagón no se frena.',
    enCaso: {
      4: 'Sin célula β no sale insulina. La glucosa sube mucho, la grasa se rompe sin freno y las cetonas acidifican la sangre: hacia la cetoacidosis.',
      5: 'Queda la mitad de la célula β. La glucosa sube, pero la grasa sigue casi frenada (ácidos grasos «↑» por poco): casi no hay cetonas.',
      7: 'La célula β ya no alcanza para la resistencia: la insulina está normal o algo alta, pero es poca para lo que hace falta.',
      8: 'La célula β responde a la comida (la insulina sale «↑↑», como en el sano), pero para esa glucosa es poca: la glucosa sube mucho más que en el sano.',
      10: 'La diabetes tipo 2 de base (resistencia y célula β que no alcanza) sobre la que caen las hormonas de estrés.',
      11: 'Queda poca célula β: con la infección, la insulina no puede subir y se suma el estrés. Cetoacidosis.',
      14: 'La diabetes tipo 2 de base, con el riñón enfermo encima.',
      16: 'Sin célula β: toda la insulina es la inyectada. El péptido C sigue en el fondo.',
      17: 'Sin célula β la comida no saca insulina propia: la glucosa se queda en la sangre.',
      18: 'Sin célula β, la insulina de la comida tiene que ser el bolo.',
      19: 'Sin célula β no hay insulina propia que baje ni glucagón que suba: falla la defensa contra la hipoglucemia.',
      21: 'La tipo 1 del caso 19: sin defensa propia, lo que la saca es la glucosa por boca.',
      22: 'La tipo 1 del caso 19: el glucagón de rescate pone lo que su célula α ya no suelta.',
      23: 'La tipo 1 con días comiendo poco: el depósito está vacío.',
      24: 'La cetoacidosis de unos días sin insulina (la partida). Solo la insulina la cierra.',
      25: 'La cetoacidosis del caso 24.',
      26: 'La cetoacidosis del caso 24, que sigue sin insulina.',
      27: 'La diabetes tipo 2 de base: la célula β que no alcanza.',
      28: 'La diabetes tipo 2 de base, como en el caso 27.',
      29: 'Queda célula β: la sulfonilurea tiene a quién estimular.',
      30: 'La célula β que queda sigue igual: la insulina de más es inyectada.',
      31: 'Queda célula β: la sulfonilurea la estimula aunque la glucosa baje.',
      32: 'Sin célula β la sulfonilurea no tiene a quién estimular: como en el caso 4.',
      33: 'Queda célula β: el agonista de GLP-1 potencia la insulina que pide la comida.',
      34: 'La diabetes tipo 2 de base.',
      35: 'La diabetes tipo 2 de base.',
      36: 'La diabetes tipo 2 de base, con el riñón enfermo.',
      37: 'Sin célula β y con poca insulina inyectada: falta insulina y hay cetoacidosis, con el iSGLT2 y sin él.',
      38: 'En 38a, la tipo 2 de siempre; en 38b, con menos reserva (0,5): sin comer, la insulina cae más y aparece la cetoacidosis.',
      43: 'Sin célula β: toda la insulina es la inyectada, y el riñón enfermo la elimina menos.',
      44: 'La tipo 1 con su insulina: la infección pide más insulina de la que se pone.',
      47: 'La diabetes tipo 2 de base: la célula β que no alcanza.',
      48: 'Sin célula β: toda la insulina es la basal inyectada, y no baja cuando el músculo empieza a captar.',
      49: 'Sin célula β: la corrección es la única insulina de más, y sigue actuando en la sesión.',
      50: 'Sin célula β: la insulina de la comida es el bolo, y con la sesión sobra.',
      51: 'La tipo 1 del caso 48.',
      52: 'Sin célula β y con poca insulina inyectada: cetonas en reposo.',
      53: 'Queda célula β: la sulfonilurea tiene a quién estimular.',
      54: 'La diabetes tipo 2 de base.',
      55: 'La diabetes tipo 2 de base.',
      56: 'La tipo 1 del caso 48, tras un ayuno largo.',
      57: 'La diabetes tipo 2 de base.',
      58: 'La tipo 1 del caso 48, entrenada.',
      59: 'La tipo 1 del caso 48, con una infección.',
    },
    aviso: 'Por debajo de 0,2 solo se nota después de comer: gira también la comida. La célula β tiene reserva: una pérdida pequeña no baja la insulina en ayunas, solo la respuesta a la comida. El corte en 0,2 es del simulador.',
  },

  resistenciaInsulina: {
    queEs: 'El músculo, el hígado y la grasa responden menos a la insulina. Se asocia a la obesidad visceral, al sedentarismo y a la genética.',
    queHace:
      'Resta efecto a la insulina en el músculo, el hígado y la grasa. Al principio el páncreas compensa fabricando más insulina: basta para el hígado y la grasa (ácidos grasos «=»), pero no del todo para el músculo, que capta menos. La glucosa sube poco. En la vista es el rayado sobre las llaves: hay llaves y las puertas no se abren.',
    enCaso: {
      6: 'El páncreas compensa: la insulina y el péptido C suben y la glucosa sube poco («↑»). Es la prediabetes.',
      7: 'Con la célula β que no alcanza, la resistencia ya no se compensa: la insulina ya no está alta («=») y la glucosa en ayunas sube algo más que en el caso 6. La flecha de la glucosa es la misma: lo que cambia es la insulina.',
      8: 'La misma comida sube mucho más la glucosa: el músculo apenas responde a la insulina que llega.',
      10: 'La resistencia de base se suma a la que añade el estrés.',
      13: 'Con resistencia, el páncreas fabrica aún más insulina y no alcanza: diabetes esteroidea.',
      14: 'La resistencia de la diabetes tipo 2, como en el caso 7.',
      27: 'La diabetes tipo 2 de base: el músculo responde menos a la insulina. La metformina no lo cambia.',
      28: 'La diabetes tipo 2 de base.',
      29: 'Con resistencia hace falta más insulina: la sulfonilurea la sube.',
      30: 'Con resistencia, la insulina inyectada tiene que ser más que la que falta.',
      31: 'Algo de resistencia: la diabetes tipo 2 de una persona mayor.',
      33: 'Con resistencia la comida sube mucho la glucosa; con el GLP-1, menos.',
      34: 'La diabetes tipo 2 de base.',
      35: 'La diabetes tipo 2 de base: el iSGLT2 baja la glucosa sin tocar la resistencia.',
      36: 'La diabetes tipo 2 de base.',
      38: 'La diabetes tipo 2 de base.',
      47: 'La resistencia frena la captación por la insulina, no la de la contracción: la sesión baja la glucosa.',
      53: 'La tipo 2 de base; en 53b, más leve (0,6).',
      54: 'La tipo 2 de base; en 54b, más leve (0,6).',
      55: 'La resistencia de la tipo 2: la comida sube mucho la glucosa; el paseo la baja.',
      57: 'El entrenamiento compensa parte de la resistencia: el músculo capta más en reposo.',
    },
    aviso: 'Un error frecuente es pensar que la diabetes tipo 2 es falta de insulina. Son dos defectos: resistencia y una secreción que no alcanza. La insulina suele estar normal o alta, y el péptido C separa los tipos. Compara los casos 6 y 7 con el 4.',
  },

  comida: {
    queEs: 'Una comida con mucho almidón o azúcar. Actúa en «Minutos», la primera hora tras comer, y en «Horas», las horas que siguen: ahí es lo que empieza ahora, sobre el paciente de siempre.',
    queHace:
      'Entra glucosa por el intestino y salen incretinas, que avisan al páncreas. Sube la insulina: el hígado casi deja de soltar glucosa, el músculo capta más y la grasa suelta menos ácidos grasos. En el sano la glucosa sube un poco. El glucógeno se llena después: en «Minutos» el depósito lleva el reloj.',
    enCaso: {
      2: 'Sale mucha insulina («↑↑» en el páncreas; a los tejidos llega «↑») y el glucagón baja: el hígado casi cierra los dos grifos y el músculo abre una puerta más. La glucosa sube un poco, sin llegar al umbral del riñón.',
      8: 'En la diabetes tipo 2, la misma comida sube mucho la glucosa: pasa el umbral del riñón y aparece glucosa en la orina.',
      17: 'En «Horas», las horas que siguen a la comida: sin el bolo, la glucosa pasa la raya del riñón.',
      18: 'La misma comida del caso 17, cubierta con el bolo.',
      33: 'En la tipo 2 la comida sube mucho la glucosa; con el GLP-1, menos.',
      50: 'Una comida ligera (media rueda) puesta encima: «Antes» es la glucosa de justo antes de empezar, con la comida y el bolo.',
      55: 'Una comida grande encima de la sesión: el paseo baja el pico.',
    },
    aviso: 'En «Días» y en estado estable la comida no hace nada: en el dibujo, los bocados quedan en punteado. En «Horas» se ve lo que deja la comida al final de esas horas: con insulina inyectada, si el bolo la cubre o no (casos 17 y 18).',
  },

  ayuno: {
    queEs: 'Días sin comer. Actúa desde «Días» (+1: dos o tres días); en estado estable, semanas.',
    queHace:
      'Baja la insulina; el glucagón apenas cambia («=»). El hígado vacía el glucógeno en dos o tres días y sostiene la glucosa con la gluconeogénesis. La grasa se rompe y el hígado hace cuerpos cetónicos, que el cerebro aprovecha. La glucosa casi no baja.',
    enCaso: {
      3: 'El depósito de glucógeno se vacía, la glucosa sale de la gluconeogénesis y aparecen cetonas sin que baje el bicarbonato: es una cetosis fisiológica, sin acidosis.',
      23: 'Días comiendo poco: el glucógeno está vacío y el glucagón no tiene de dónde sacar glucosa.',
      31: 'Aquí, semanas comiendo poco (estado estable): el depósito está vacío.',
      38: 'Unos días sin comer: baja la insulina y la grasa se rompe. Con el iSGLT2, más.',
      56: 'Días de ayuno: cetonas altas con la glucosa normal, y el glucógeno vacío.',
      60: 'Días de ayuno en el sano: cetonas del ayuno, sin diabetes.',
    },
    aviso: 'Un error frecuente es pensar que en ayunas la glucosa baja mucho. En el sano casi no baja: la insulina cae y el hígado fabrica glucosa. Quien lleva insulina inyectada no tiene esa defensa.',
  },

  estresAgudo: {
    queEs: 'Una enfermedad aguda: infección, cirugía, traumatismo o infarto. En +1, una enfermedad grave, no un susto. En «Horas» es la que empieza ahora, sobre el paciente de siempre (casos 28 y 44).',
    queHace:
      'Sube la adrenalina (en minutos) y el cortisol (en horas). Sacan glucosa del hígado, frenan la insulina y rompen grasa, y el músculo responde menos a la insulina. La glucosa sube y el lactato también.',
    enCaso: {
      9: 'En el sano, la glucosa sube sin pasar el umbral del riñón y las cetonas casi no suben: la insulina que queda frena la cetogénesis. Se corrige sola.',
      10: 'En la diabetes tipo 2 la glucosa sube mucho más que en el sano, con más orina y, en «Días», algo de cetosis sin acidosis.',
      11: 'En la diabetes tipo 1, las hormonas de estrés se suman a la falta de insulina. La infección es el desencadenante más frecuente de la cetoacidosis.',
      28: 'En 28b, una infección grave que empieza ahora («Horas»): es el segundo golpe de la acidosis láctica.',
      44: 'Una infección con fiebre (0,7) que empieza ahora («Horas»): la adrenalina y el cortisol suben la glucosa y abren la grasa.',
      59: 'Una infección con fiebre (0,7), en estado estable: la misma insulina no basta y salen cetonas.',
    },
    aviso: 'Un error frecuente es pensar que la hiperglucemia de estrés es solo la adrenalina. También cuentan el cortisol y una resistencia a la insulina que desaparece al curar la enfermedad.',
  },

  corticoides: {
    queEs: 'Tratamiento con glucocorticoides (o síndrome de Cushing). Su efecto sobre la glucosa tarda horas: no se ve en «Minutos».',
    queHace:
      'El músculo responde menos a la insulina y el hígado tiende a fabricar más glucosa. En el sano, el páncreas lo compensa con más insulina, que frena el hígado; si ya había resistencia, no alcanza.',
    enCaso: {
      12: 'El páncreas compensa con más insulina: el hígado sigue frenado (gluconeogénesis «=»), la glucosa sube poco y el glucógeno se llena.',
      13: 'Con resistencia de base, el páncreas fabrica aún más insulina que en el caso 12 y no alcanza: la glucosa sube mucho y aparece la diabetes esteroidea.',
    },
    aviso: 'Un error frecuente es pensar que los corticoides solo suben la glucosa del diabético. También pasa en personas sin diabetes previa, y a menudo no se busca.',
  },

  caidaFiltracion: {
    queEs: 'Enfermedad renal crónica: el riñón filtra menos. Solo actúa en estado estable.',
    queHace:
      'El riñón elimina menos insulina y péptido C: suben sin que el páncreas fabrique más. Sola, sube sobre todo el péptido C; la insulina, poco («=»). Con menos filtración pasa menos glucosa a la orina y la creatinina sube.',
    enCaso: {
      14: 'En la diabetes tipo 2, la insulina y el péptido C suben más que en el caso 7 sin que el páncreas fabrique más. La creatinina avisa.',
      15: 'Sola apenas mueve la glucosa, pero sube el péptido C: el riñón lo elimina menos.',
      28: 'Con el riñón enfermo la metformina se acumula: el lactato sube.',
      31: 'El riñón enfermo prepara la hipoglucemia de la sulfonilurea.',
      36: 'Se filtra menos glucosa: el iSGLT2 saca menos.',
      43: 'El riñón enfermo elimina menos insulina: con la misma dosis, hay más.',
    },
    aviso: 'Un error frecuente es leer la insulina o el péptido C altos como «el páncreas fabrica más». Antes, mira la creatinina: el riñón enfermo los elimina menos. Y la HbA1c puede engañar hacia arriba o hacia abajo.',
  },

  // ─────────────────────────── Mecanismos ───────────────────────────

  secrecionInsulina: {
    queEs: 'La insulina que fabrica y suelta la célula β del páncreas. Es lo que mide el péptido C. En la vista, los hexágonos que salen del islote.',
    queHace:
      'Sube con la glucosa y con las incretinas de la comida; la frenan la adrenalina y la falta de célula β. Cerca de la mitad se queda en el hígado al primer paso; el resto pasa a la sangre: es el mecanismo «Insulina».',
    enCaso: {
      2: 'Sube mucho con la comida: la glucosa y las incretinas la estimulan.',
      4: 'Sin célula β, casi nada: no salen hexágonos del islote.',
      6: 'Sube para compensar la resistencia.',
    },
  },

  insulina: {
    queEs: 'La insulina de la sangre, la que llega a los tejidos después de que el hígado se quede con cerca de la mitad al primer paso. En la vista, las llaves (hexágonos) del hígado, la grasa y el músculo.',
    queHace:
      'Abre las puertas de la glucosa en el músculo, frena los dos grifos del hígado y llena el glucógeno, frena la grasa y mete potasio en las células. Muy poca insulina basta para frenar la grasa; para mover la glucosa hace falta más.',
    enCaso: {
      3: 'Baja en el ayuno («↓»). En el dibujo siguen dos llaves: la bajada la dice la flecha del rótulo de la grasa.',
      4: 'Casi nada: no hay llaves en el hígado, la grasa ni el músculo.',
      14: 'Sube sin que suba la secreción: el riñón enfermo la elimina menos.',
    },
  },

  glucagon: {
    queEs: 'Hormona de la célula α del páncreas. En la vista, los triángulos que salen del islote y llegan al hígado.',
    queHace:
      'Abre el grifo del glucógeno y la gluconeogénesis, y abre la cetogénesis cuando falta insulina. Lo frena sobre todo la insulina de la célula β vecina: cuando la glucosa baja, lo que más avisa a la célula α es que cae la insulina del islote.',
    enCaso: {
      2: 'Baja con la comida: la insulina del islote lo frena.',
      4: 'Sube, sin freno: sin célula β al lado, la célula α no lee la glucosa alta.',
    },
    aviso: 'Un error frecuente es pensar que en la diabetes tipo 1 el glucagón está bajo. No se frena con la glucosa alta y no responde cuando la glucosa baja: sin célula β al lado, la célula α no lee la glucosa.',
  },

  simpatico: {
    queEs: 'La adrenalina y el simpático. Se activan con el estrés y con la glucosa baja. Aquí solo actúan sobre el combustible. En la vista, los rayos de la médula suprarrenal.',
    queHace:
      'Saca glucosa del hígado, frena la secreción de insulina, rompe grasa y sube el lactato. Es la defensa rápida contra la hipoglucemia.',
    enCaso: {
      9: 'Sube mucho con el estrés: la glucosa y el lactato suben en minutos.',
    },
  },

  glucocorticoide: {
    queEs: 'El cortisol propio y los corticoides que se toman. En la vista, los puntos de la corteza suprarrenal; en «Minutos», con el reloj: tarda horas.',
    queHace:
      'Hace que el músculo y el hígado respondan menos a la insulina y que el hígado fabrique más glucosa (gluconeogénesis).',
    enCaso: {
      9: 'En «Días» se suma a la adrenalina: la glucosa sube algo más.',
      12: 'Muy alto por los corticoides: el páncreas lo compensa con más insulina.',
    },
  },

  glucogeno: {
    queEs: 'El almacén de glucosa del hígado. En la vista, los gránulos del depósito; la línea punteada es lo normal.',
    queHace:
      'Se llena con la insulina y se vacía cuando el hígado suelta glucosa. Cuanto más glucógeno hay, más sale por el grifo del depósito. A los dos o tres días de ayuno está casi vacío y la glucosa sale ya de la gluconeogénesis. En «Minutos» no le da tiempo a cambiar (reloj).',
    enCaso: {
      3: 'Se vacía: en estado estable, el depósito está vacío. Es parte de la lección, no un fallo de la escala.',
      4: 'Sin insulina se vacía, pero no del todo: el hígado de la diabetes tipo 1 mal controlada guarda una parte.',
    },
    aviso: 'Glucógeno vacío: el hígado ya no tiene reserva; la glucosa sale de la gluconeogénesis. No es un fallo de la escala: un depósito no puede estar más que vacío.',
  },

  glucogenolisis: {
    queEs: 'El hígado rompe glucógeno y suelta glucosa. En la vista, el grifo que sale del depósito.',
    queHace:
      'La abren el glucagón y la adrenalina y la frena la insulina. Depende de lo que hay en el depósito: con el depósito vacío no sale nada. En «Minutos», sin insulina, el hígado vacía el glucógeno de golpe; en días ese grifo se agota y sigue la gluconeogénesis.',
    enCaso: {
      2: 'Se cierra con la comida: la insulina frena el grifo.',
      3: 'Casi cerrada: el depósito está vacío.',
      4: 'En «Minutos» se abre mucho; en «Días» ya no, porque el depósito se ha vaciado.',
    },
  },

  gluconeogenesis: {
    queEs: 'El hígado fabrica glucosa nueva con el glicerol de la grasa, el lactato y los aminoácidos. En la vista, el engranaje: gira más deprisa cuanta más glucosa fabrica.',
    queHace:
      'La abren el glucagón, el cortisol y los ácidos grasos que llegan; la frena la insulina. Tras la noche ya pone más de la mitad de la glucosa del hígado; en el ayuno largo, casi toda.',
    enCaso: {
      3: 'Es la que sostiene la glucosa con el depósito vacío.',
      7: 'Sube: la glucosa en ayunas de la diabetes tipo 2 sale sobre todo de aquí.',
    },
  },

  phg: {
    queEs: 'La glucosa que sale del hígado: la suma de los dos grifos. El simulador los pesa 0,3 (glucógeno) y 0,7 (gluconeogénesis). En la vista no tiene forma propia: es lo que sale de los dos grifos hacia la sangre.',
    queHace:
      'Es lo que sube la glucosa en ayunas. La insulina la frena y el glucagón, la adrenalina y el cortisol la suben.',
    enCaso: {
      2: 'Se cierra casi del todo con la comida.',
      4: 'Sube: «↑↑» en «Minutos», con los dos grifos abiertos, y «↑» después, cuando el depósito se agota y queda la fábrica.',
    },
    aviso: 'Un error frecuente es pensar que la glucosa en ayunas sale del glucógeno. Tras la noche, más de la mitad viene de la gluconeogénesis; en el ayuno largo, casi toda.',
  },

  captacionMuscular: {
    queEs: 'La glucosa que entra en el músculo. En la vista, las puertas GLUT4 abiertas de la membrana.',
    queHace:
      'La insulina abre las puertas: el músculo es el mayor destino de la glucosa de una comida. Con resistencia hay llaves, pero las puertas no se abren.',
    enCaso: {
      2: 'Sube con la comida: más puertas abiertas.',
      4: 'Baja: sin llaves se cierra una puerta. Quedan dos: el músculo sigue captando algo de glucosa sin insulina.',
      6: 'Baja aunque la insulina esté alta: es la resistencia.',
    },
  },

  lipolisis: {
    queEs: 'La grasa se rompe y suelta ácidos grasos a la sangre. En la vista, la gota de los adipocitos encoge y los ácidos grasos suben al hígado por el carril izquierdo del tronco.',
    queHace:
      'Muy poca insulina basta para frenarla. Sin insulina, o con adrenalina, se dispara: los ácidos grasos llegan al hígado y, si el glucagón lo abre, salen cetonas.',
    enCaso: {
      3: 'Sube en el ayuno: la grasa es el combustible.',
      4: 'Sin control: sin insulina, la grasa se rompe sin freno.',
      5: 'Sube poco («↑» por poco): la insulina que queda casi basta para frenarla.',
    },
    aviso: 'Un error frecuente es pensar que sin cetonas no hay crisis. La crisis de la diabetes tipo 2 es la hiperosmolar, con poca o ninguna cetosis: queda algo de insulina, que frena la grasa. Compara los casos 5 y 7 con el 4.',
  },

  cetogenesis: {
    queEs: 'El hígado convierte los ácidos grasos en cuerpos cetónicos. En la vista, el matraz del hígado y los rombos que salen.',
    queHace:
      'Necesita dos cosas: ácidos grasos que llegan de la grasa y poca insulina. Entonces el glucagón la abre. Las cetonas tardan horas en acumularse en la sangre: en «Minutos» el matraz ya trabaja y la sangre aún no tiene rombos.',
    enCaso: {
      3: 'Abierta en el ayuno: cetosis fisiológica.',
      4: 'Muy abierta: en «Minutos» el matraz ya saca rombos y la sangre todavía no tiene cetonas.',
    },
  },

  tfg: {
    queEs: 'Lo que filtra el riñón cada minuto. En la vista, los glomérulos del riñón: se apagan cuando filtra menos.',
    queHace:
      'Baja con la enfermedad renal. Con menos filtración pasa menos glucosa a la orina y el riñón elimina menos insulina, péptido C y creatinina.',
    enCaso: {
      14: 'Baja mucho: tres de los cuatro glomérulos, apagados.',
    },
  },

  diuresis: {
    queEs: 'El volumen de orina. En la vista, las gotas de orina bajo el riñón; llevan un círculo de glucosa cuando la hay.',
    queHace:
      'La sube la glucosa que pasa a la orina, que arrastra agua (diuresis osmótica). La poliuria cede cuando la glucosa baja del umbral del riñón.',
    enCaso: {
      4: 'Sube: mucha orina con glucosa. Es la poliuria del debut, con la sed.',
      8: 'Sube tras la comida: la glucosa pasa el umbral.',
    },
    aviso: 'Mira el caso 4: la diuresis osmótica explica la poliuria, la sed y la pérdida de agua del debut.',
  },

  osmP: {
    queEs: 'La concentración de solutos del plasma. La sube la glucosa muy alta.',
    queHace:
      'La detectan los osmorreceptores: da sed. Saca agua de las células, que diluye el sodio de la sangre.',
    enCaso: {
      4: 'Sube con la glucosa: sed.',
    },
  },

  sed: {
    queEs: 'Las ganas de beber.',
    queHace: 'Sube con la osmolaridad del plasma: con la glucosa muy alta y la orina abundante, mucha sed (polidipsia).',
    enCaso: {
      4: 'Sube: mucha orina y mucha sed.',
    },
  },

  // ─────────────────────────── Salidas ───────────────────────────

  glucemia: {
    queEs: 'La glucosa en la sangre. En la vista, los círculos del tronco: más círculos, más glucosa; y el nivel del rebosadero del riñón.',
    queHace:
      'Sube con la glucosa que suelta el hígado y la de la comida; baja con la que entra en el músculo y la que se pierde por la orina. La insulina y el glucagón la ajustan: en el sano casi no se mueve.',
    enCaso: {
      2: 'Sube un poco tras comer y vuelve: sin llegar al umbral del riñón.',
      4: 'Muy alta: pasa el umbral del riñón.',
      9: 'Sube con el estrés: si la HbA1c es normal, no es diabetes.',
    },
    aviso: 'Un error frecuente es pensar que glucosa alta es diabetes. Con la HbA1c normal puede ser estrés o corticoides de días: compara el caso 9 en «Días» con el 7.',
  },

  cetonas: {
    queEs: 'Cuerpos cetónicos (β-hidroxibutirato) en la sangre: combustible que el hígado fabrica con la grasa. En la vista, los rombos violetas del tronco.',
    queHace:
      'Se acumulan en horas. No bajan de lo normal: sin cetosis ya son casi cero. Son ácidos: cuando se acumulan mucho, gastan el bicarbonato y la sangre se acidifica. Eso es la cetoacidosis.',
    enCaso: {
      3: 'Suben en el ayuno, sin acidosis: cetosis fisiológica.',
      4: 'Muy altas y con el bicarbonato bajo: cetoacidosis.',
      5: 'Casi no suben: la poca insulina que queda frena la grasa.',
    },
    aviso: 'Un error frecuente es pensar que cetosis es cetoacidosis. La cetosis del ayuno es fisiológica; la cetoacidosis son cetonas muy altas con acidosis (el bicarbonato baja). Compara los casos 3 y 4. Y no son solo de la diabetes: el ayuno también las sube.',
  },

  lactato: {
    queEs: 'Lo que queda de la glucosa cuando se gasta deprisa o sin oxígeno. Lo sueltan el músculo y otros tejidos, y el hígado lo usa para fabricar glucosa.',
    queHace: 'Aquí lo sube la adrenalina del estrés, sin que falte oxígeno. En la vista solo sale en el rótulo del músculo.',
    enCaso: {
      9: 'Sube con la adrenalina del estrés.',
    },
  },

  glucosuria: {
    queEs: 'Glucosa en la orina. En la vista, lo que sale del rebosadero del riñón por encima de la raya ámbar.',
    queHace:
      'Solo aparece cuando la glucemia pasa el umbral del riñón; por debajo, el riñón la recupera toda. Arrastra agua: más orina.',
    enCaso: {
      2: 'No hay: la glucosa de una comida no llega al umbral en el sano.',
      4: 'Sube: la glucosa pasa el umbral.',
      14: 'No hay («=»), como en el caso 7: la glucemia no llega al umbral. Con menos filtración, pasaría menos aún.',
    },
    aviso: 'Un error frecuente es pensar que la glucosa en orina mide la glucemia. Solo aparece por encima del umbral, que cambia entre personas, es más alto en la diabetes tipo 2 y depende de lo que filtra el riñón.',
  },

  // ─────────────────────────── Analítica ───────────────────────────

  hba1c: {
    queEs: 'La parte de la hemoglobina que lleva glucosa pegada. Refleja la glucemia media de los tres meses anteriores. En la vista, los gránulos de los hematíes del tronco.',
    queHace:
      'Sigue a la glucemia mantenida. Solo se mueve en estado estable: en «Minutos» y en «Días» la analítica dice «—» y los hematíes llevan el reloj.',
    enCaso: {
      4: 'Muy alta («↑↑») en estado estable: la glucosa lleva semanas alta.',
      7: 'Alta («↑») en estado estable, menos que en el caso 4.',
      9: 'En «Días» no se mueve («—»): la glucosa alta es de la enfermedad aguda. No lo mires en «Estado estable»: un estrés agudo no dura meses, y ahí el simulador le subiría la HbA1c.',
    },
    aviso: 'Un error frecuente es pensar que la HbA1c dice la glucosa de hoy. Es la media de unos tres meses; con enfermedad renal puede engañar hacia arriba o hacia abajo.',
  },

  peptidoC: {
    queEs: 'Sale de la célula β a la vez que la insulina, y el hígado no lo retiene: mide la insulina que fabrica el páncreas. Se elimina por el riñón.',
    queHace: 'Sigue a la secreción de insulina. Separa la diabetes tipo 1 (casi nada) de la tipo 2 (normal o alto). Con el riñón enfermo sube sin que el páncreas fabrique más.',
    enCaso: {
      4: 'Casi nada: no queda célula β.',
      6: 'Alto: el páncreas compensa la resistencia.',
      15: 'Sube con el riñón enfermo, sin que el páncreas fabrique más.',
    },
  },

  bicarbonato: {
    queEs: 'La principal base de la sangre: neutraliza los ácidos. En la vista, cuando baja, el tronco vira a violeta y su rótulo dice «ácida».',
    queHace: 'Baja cuando se acumulan ácidos: aquí, los cetoácidos cuando las cetonas pasan de cierto nivel. Bajo con cetonas altas es cetoacidosis.',
    enCaso: {
      3: 'Normal: el ayuno da cetosis sin acidosis.',
      4: 'Baja mucho: cetoacidosis.',
    },
  },

  potasio: {
    queEs: 'El potasio de la sangre.',
    queHace: 'La insulina lo mete en las células. Sin insulina, el potasio se queda fuera: en la sangre está normal o alto aunque al cuerpo le falte. Con la insulina alta, baja.',
    enCaso: {
      4: 'Alto («↑») en la sangre, aunque el cuerpo pierde potasio por la orina.',
      2: 'Baja algo con la insulina de la comida.',
    },
  },

  natremia: {
    queEs: 'El sodio de la sangre.',
    queHace: 'La glucosa muy alta saca agua de las células y diluye el sodio. Al bajar la glucosa, el sodio sube solo.',
    enCaso: {
      4: 'Baja poco (la flecha se queda en «=»): la glucosa diluye el sodio. No falta sodio.',
    },
    aviso: 'Un error frecuente es leer el sodio bajo con la glucosa alta como falta de sodio. La glucosa saca agua de las células y diluye el sodio; al bajar la glucosa, el sodio sube solo.',
  },

  creatinina: {
    queEs: 'Producto del músculo que elimina el riñón: la creatinina alta dice que el riñón filtra menos.',
    queHace: 'Sube cuando baja la filtración. Mírala antes de leer la insulina o el péptido C.',
    enCaso: {
      14: 'Alta: el riñón filtra menos.',
      15: 'Alta, sola: la enfermedad renal.',
    },
  },

  // ─────────────────────────── Tratamientos (fase G6c) ───────────────────────────
  // Redactados por Opus 5.5 el 28 nov 2026 a partir de docs/glucemia/propuesta-g6.md (v0.2) y de la revisión de
  // Fable 5.2 (docs/glucemia/revision-g6-fable.md: «En la consulta de fisioterapia» del apartado 8, J22–J25), con el
  // modelo calibrado de la G6c. Reglas: el segundo grado de hipoglucemia no es «grave» (J15); el glucagón «gasta parte
  // del depósito» (J12); el alcohol, siempre con «quizá» (29393039). Lo que en «En la consulta» no tiene artículo
  // (supuesto S5) va como consejo prudente, sin datos. Las fuentes de los datos, en `fuentesDeTextos`.
  // Revisados por Fable 5.2 en la G6d (docs/glucemia/revision-g6b-fable.md, W1–W22) y aplicados en la G6e: las dosis
  // en % como la rueda (W1), los avisos con los errores y los límites en dos párrafos (W19).

  insulinaBasal: {
    queEs: 'Insulina de acción larga (glargina, degludec, detemir): una o dos inyecciones al día que cubren lo que el cuerpo necesita entre comidas. La rueda no tiene «dosis plena»: la insulina se ajusta a cada persona. En este simulador, el 70 % repone lo que falta en la tipo 1; con más, hipoglucemia.',
    queHace:
      'Llega a la sangre sin pasar por la célula β: sube la insulina y el péptido C no. Frena el hígado y la grasa, abre las puertas del músculo y frena algo el glucagón. No baja cuando baja la glucosa. En «Horas» va en la partida: el paciente ya la llevaba.',
    enCaso: {
      16: 'Repone la insulina que falta: la glucosa y las cetonas vuelven a lo normal. El péptido C no sube.',
      17: 'Cubre las horas entre comidas, no la comida.',
      18: 'La de siempre; la comida la cubre el bolo.',
      19: 'La de siempre; la hipoglucemia es del bolo sin comer.',
      21: 'La de siempre.',
      22: 'La de siempre.',
      23: 'La de siempre.',
      30: 'Baja la glucosa como la sulfonilurea del caso 29. La insulina sube en los dos; el péptido C, solo con la sulfonilurea: aquí la insulina de más es inyectada.',
      37: 'Poca (20 %): no alcanza y hay cetoacidosis.',
      42: 'En una persona sin diabetes da una hipoglucemia y el péptido C baja: el páncreas deja de soltar la suya.',
      43: 'La misma dosis que en el caso 16: con el riñón enfermo hay más insulina y la glucosa baja algo más.',
      44: 'En 44a y 44c, la de siempre. En 44b, menos desde hace unos días (50 %): sola da cetosis; con la infección, cetoacidosis.',
    },
    aviso:
      'Un error frecuente: «insulina alta en la analítica, el páncreas fabrica mucha». Con insulina inyectada la insulina sube y el péptido C está bajo (casos 30 y 42). Otro: «si no come, que no se la ponga»; en la tipo 1 la basal no se deja: sin ella, cetoacidosis en días (caso 4); con menos de la que hace falta y una infección, también (caso 44).\n\nLímites del simulador: una curva por insulina, sin pico ni horario; y en «Horas» la basal está en la partida, así que girarla cambia al paciente de siempre, no lo que pasa en esas horas.',
    consulta:
      'También da hipoglucemias: si la dosis es más de la que hace falta, si ha comido menos o con el ejercicio, también horas después y por la noche. Pregunta si le han cambiado la dosis hace poco. En la tipo 1 no se deja nunca, tampoco los días que está enfermo o no come: la cetoacidosis de quien ya está diagnosticado suele venir de dejar la insulina o de ponerse poca durante una enfermedad. Si la ha dejado o se ha puesto menos y tiene náuseas, vómitos, mucha sed o respira deprisa, no hay sesión: puede ser una cetoacidosis, que es una urgencia. Que mida las cetonas si puede y vaya a urgencias.',
  },

  insulinaRapida: {
    queEs: 'Insulina de acción corta (lispro, aspart, glulisina; la regular por vena en la cetoacidosis): el bolo de la comida, la corrección o la perfusión. Solo actúa en «Horas».',
    queHace:
      'La misma insulina que la basal, en las horas que actúa: sube la insulina sin subir el péptido C, mete la glucosa en el músculo, frena el hígado y la grasa y baja el potasio. No baja cuando baja la glucosa: sin comida que cubrir, da hipoglucemia.',
    enCaso: {
      18: 'El bolo (60 %) cubre la comida: la glucosa sube como en el sano.',
      19: 'El bolo sin comer: hipoglucemia importante, sin glucagón que la defienda.',
      20: 'El mismo bolo en el sano: la glucosa baja menos, porque su páncreas deja de soltar insulina y el glucagón sube.',
      21: 'El bolo del caso 19.',
      22: 'En 22a, un bolo menor (25 %); en 22b, el del caso 19: con más insulina actuando, el glucagón se queda corto.',
      23: 'El bolo menor del caso 22a.',
      24: 'La insulina de la cetoacidosis: cierra la grasa y las cetonas y baja el potasio.',
      25: 'Más insulina (100 %), la que hace falta mientras las cetonas del paciente tardan en bajar: es más de la que la glucosa aguanta sola.',
      44: 'En 44c, un suplemento de rápida (20 %) para los días de enfermedad: bajan la glucosa y las cetonas.',
    },
    aviso:
      'Un error frecuente: «en la cetoacidosis, cuando la glucosa baja, se para la insulina». Se sigue con ella hasta que bajan las cetonas y se añade glucosa (caso 25).\n\nLímites del simulador: «Horas» es el final de esas horas, no una película, y el bolo no tiene pico ni cola. Al tratar la cetoacidosis, en el simulador las cetonas y la glucosa bajan a la vez; en el paciente las cetonas tardan horas más.',
    consulta:
      'Las horas que siguen al bolo son las de más riesgo, más si ha comido menos de lo previsto o si hace ejercicio con ese bolo todavía actuando: quien entrena después de comer suele tener que bajar el bolo de esa comida, y eso lo pauta su equipo de diabetes. Antes de empezar, tres preguntas: cuándo se puso la última dosis, qué ha comido y cuánto marca ahora. Ten glucosa a mano y que lleve la suya. La hipoglucemia de quien lleva insulina es más honda: la insulina inyectada no baja cuando baja la glucosa y el glucagón no responde. Y puede no avisar: tras hipoglucemias recientes la adrenalina responde menos y faltan el temblor y el sudor. Si en la sesión lo notas torpe, confuso o irritable, para y mide.',
  },

  metformina: {
    queEs: 'Biguanida: el fármaco de primera línea de la diabetes tipo 2. Frena la producción de glucosa del hígado.',
    queHace:
      'Frena la gluconeogénesis: el hígado suelta menos glucosa y bajan la glucemia y la HbA1c. No sube la insulina: sola no da hipoglucemia. A dosis normales el lactato no sube; con el riñón enfermo, la metformina se acumula y sí.',
    enCaso: {
      27: 'Baja la glucosa y la HbA1c sin subir la insulina. El lactato no sube.',
      28: 'Con el riñón enfermo, el lactato sube (28a); con una infección grave encima, el bicarbonato baja (28b): acidosis láctica. Sin metformina (28c) o sin enfermedad renal (28d), no.',
      40: 'Sin diabetes apenas baja la glucosa: no hay hipoglucemia.',
    },
    aviso:
      'Un error frecuente: «la metformina da hipoglucemias». Sola no la da: no sube la insulina (casos 27 y 40). Otro: «con metformina el lactato está alto»; no a dosis normales (caso 27). La acidosis láctica es rara y pide dos cosas a la vez: el riñón enfermo y un segundo golpe (caso 28).',
    consulta:
      'Sola no da hipoglucemia: no sube la insulina. A dosis normales tampoco sube el lactato. Lo más frecuente son la diarrea y las náuseas; por eso se empieza con poca dosis y se sube despacio. Si llega con ellas, pregúntalo antes de una sesión intensa. La acidosis láctica es rara y pide dos cosas a la vez: riñón enfermo y un segundo golpe, como una infección grave, vómitos o deshidratación. En esos días su médico suele retirarla un tiempo, y no es momento de ejercicio.',
  },

  isglt2: {
    queEs: 'Inhibidor del cotransportador de sodio y glucosa 2 del túbulo proximal (dapagliflozina, empagliflozina). Aquí interesa por la glucosa que saca por la orina. Es el mismo fármaco que en la insuficiencia cardíaca.',
    queHace:
      'Baja el umbral del riñón: sale glucosa por la orina aunque la glucemia sea normal, y la glucemia baja sin subir la insulina. Saca la glucosa que se filtra: menos con el riñón enfermo y casi nada cuando la glucosa baja; por eso, solo, no da hipoglucemia. La insulina baja y el glucagón sube algo: con poca insulina, la grasa se rompe y suben las cetonas.',
    enCaso: {
      35: 'Baja la glucosa de la tipo 2 sacándola por la orina; el glucagón y la producción del hígado suben algo para compensar.',
      36: 'Con el riñón enfermo se filtra menos glucosa: baja menos la glucemia.',
      37: 'Saca glucosa por la orina y la glucosa deja de avisar: la cetoacidosis es la misma con él y sin él.',
      38: 'Sin comer, la insulina cae más: cetosis (38a) y, con poca reserva, cetoacidosis con la glucosa poco alta (38b).',
      39: 'Glucosa en la orina con la glucosa normal, sin hipoglucemia.',
    },
    aviso:
      'Un error frecuente: «con la glucosa normal no hay cetoacidosis». Con un iSGLT2 y poca insulina, cetoacidosis euglucémica (casos 37 y 38b).\n\nLímites del simulador: no tiene agua ni volumen, así que la deshidratación no se ve; en la tipo 1 el iSGLT2 tapa la glucosa, pero no sube las cetonas (caso 37); y el sano con iSGLT2 y días de ayuno también hace cetonas: pasa en personas sin diabetes, pero no es lo habitual.',
    consulta:
      'Orina glucosa y, con ella, más agua: que beba, y cuidado con el calor y con levantarse deprisa en personas mayores. Lo más frecuente son las infecciones genitales por hongos (picor o escozor se consultan); las de orina son mucho menos frecuentes. Solo no da hipoglucemia; con insulina o sulfonilurea, sí. Lo importante para ti: si está enfermo, vomita, lleva días comiendo muy poco o va a operarse, la glucosa normal no tranquiliza: las cetonas pueden estar altas con la glucosa casi normal. Con náuseas, vómitos, dolor de barriga, cansancio que no es el suyo o respiración rápida, no hay sesión y que le midan las cetonas ese mismo día: puede ser una urgencia. En esos días suele retirarse un tiempo; lo decide su médico.',
  },

  glp1: {
    queEs: 'Agonista del receptor de GLP-1 (semaglutida, liraglutida, dulaglutida): imita la hormona del intestino que potencia la insulina de la comida. Los agonistas duales (tirzepatida) actúan también sobre el GIP; no están en el simulador.',
    queHace:
      'Potencia la insulina cuando la glucosa está alta (el efecto incretina), frena el glucagón con la glucosa alta o normal y vacía el estómago más despacio. Con la glucosa normal o baja no sube la insulina: solo, no da hipoglucemia. Sin célula β no tiene insulina que potenciar. En el simulador solo potencia la insulina de la comida (mira el aviso).',
    enCaso: {
      33: 'Con la comida, casi la misma insulina con mucha menos glucosa: frena el glucagón y el vaciado del estómago.',
      34: 'En ayunas, en el simulador, solo frena el glucagón: el hígado suelta algo menos glucosa y la HbA1c baja poco. Su efecto mayor está en la comida (caso 33).',
      41: 'En el sano en ayunas baja el glucagón y no da hipoglucemia.',
    },
    aviso:
      'Un error frecuente: «sube la insulina como una sulfonilurea». La sube solo cuando la glucosa está alta: solo, no da hipoglucemia (caso 41).\n\nLímites del simulador: solo potencia la insulina de la comida; en los pacientes baja también la glucosa de ayunas, y por eso aquí la glucosa de ayunas y la HbA1c bajan menos de lo que bajan de verdad (caso 34). No baja el peso ni la resistencia. Añadido a la insulina o a la sulfonilurea frena de más el glucagón en la hipoglucemia, que en las personas se conserva. Y en la tipo 1 frena algo el glucagón, pero no quita la cetoacidosis: no sustituye a la insulina.',
    consulta:
      'Por sí solo no da hipoglucemia; con insulina o sulfonilurea puede haberlas, y a veces hay que bajarles la dosis: eso es cosa de su médico. Lo más frecuente son las náuseas, y quita el hambre: puede llegar a la sesión habiendo comido muy poco; pregúntalo. Si lleva días con vómitos o diarrea y apenas bebe, no es día de sesión y que lo consulte: se deshidrata. Con el peso que se pierde se va también músculo, y el entrenamiento de fuerza ayuda a conservarlo: es el momento de pautarlo.',
  },

  sulfonilurea: {
    queEs: 'Gliclazida, glimepirida, glibenclamida: hacen que la célula β suelte insulina, aunque la glucosa no lo pida.',
    queHace:
      'Cierra el canal de potasio de la célula β: sale insulina propia, con su péptido C, también con la glucosa baja. Por eso da hipoglucemia, como la insulina. Sin célula β no hace nada. Con el riñón enfermo y comiendo poco, la hipoglucemia es más probable; cuánto, depende del fármaco: más con las que se acumulan, como la glibenclamida, y menos con la gliclazida.',
    enCaso: {
      29: 'Sube la insulina y el péptido C: baja la glucosa.',
      31: 'Sigue soltando insulina aunque la glucosa baje: hipoglucemia con el péptido C alto, y el glucagón no responde.',
      32: 'Sin célula β no hace nada: la tipo 1 sigue en cetoacidosis.',
      42: 'En una persona sin diabetes da una hipoglucemia con el péptido C alto.',
    },
    aviso:
      'Un error frecuente: «solo la insulina da hipoglucemias». La sulfonilurea también; en la serie clásica de hipoglucemias por fármacos era la causa más frecuente (casos 31 y 42). El péptido C separa las dos: alto con la sulfonilurea, bajo con la insulina inyectada.',
    consulta:
      'Da hipoglucemias como la insulina, más en personas mayores, si come poco o tiene enfermedad renal. Pueden durar horas y volver después de corregirlas: tras la glucosa, que coma (su comida o un tentempié con hidratos) y que no se quede solo; si vuelve a bajar o no remonta, a urgencias. Si se repiten, que lo sepa su médico: no todas las sulfonilureas tienen el mismo riesgo.',
  },

  glucagonRescate: {
    queEs: 'Glucagón inyectado o nasal para la hipoglucemia grave, cuando la persona no puede tragar, está confusa o ha perdido el conocimiento. Solo actúa en «Horas».',
    queHace:
      'Saca glucosa del glucógeno del hígado y la glucosa sube. Resuelve la hipoglucemia por insulina; con mucha insulina actuando se queda corto. Con el depósito vacío, tras días comiendo poco, no saca nada. Gasta parte del depósito y el efecto se agota: después hay que comer.',
    enCaso: {
      22: 'Saca glucosa del glucógeno: con poca insulina encima sale de la hipoglucemia (22a); con mucha, sube, pero sigue baja (22b). Gasta parte del depósito.',
      23: 'Con el depósito vacío no saca nada: la glucosa queda igual que sin él.',
    },
    aviso:
      'Un error frecuente: «el glucagón siempre funciona». Funciona en la hipoglucemia por insulina, pero no con el depósito vacío tras días comiendo poco, quizá tampoco tras beber alcohol, y se queda corto con mucha insulina (casos 22 y 23). Otro: «si la glucosa está muy baja, es grave y pide glucagón»; grave es la que necesita ayuda de otra persona: si traga, glucosa por boca (casos 19 y 21).\n\nLímites del simulador: el hígado solo pasa a la sangre una parte de lo que sale del glucógeno, así que el rescate tiene un techo; y una dosis gasta más depósito que en la persona.',
    consulta:
      'Para quien no puede tragar, está confuso o ha perdido el conocimiento: llama al 112 o que llame alguien, nada por boca, de lado, y glucagón (nasal o inyectado) si lo lleva y sabes usarlo. En la hipoglucemia por insulina funciona. Funciona peor si lleva días comiendo muy pocos hidratos y quizá tras beber alcohol, y se queda corto con mucha insulina actuando. Puede dar náuseas y vómitos: por eso, de lado. Cuando despierte y pueda tragar, que coma: el efecto se agota. Ese día no hay sesión.',
  },

  glucosaOral: {
    queEs: 'Glucosa por boca (pastillas de glucosa, un vaso de zumo o de refresco con azúcar) para la hipoglucemia de quien está consciente y puede tragar. Media rueda es una toma de 15 g; la rueda entera, dos. Solo actúa en «Horas».',
    queHace:
      'Sube la glucosa enseguida. Con una toma de 15 g a veces no basta: se vuelve a medir a los 15 minutos y se repite.',
    enCaso: {
      21: 'Una toma (15 g) saca la glucosa del grado importante, pero con el bolo del caso 19 sigue baja; con dos, sale de la hipoglucemia.',
    },
    aviso:
      'Límites del simulador: la equivalencia de la rueda en gramos es orientativa. La glucosa por boca no quita la insulina que sigue actuando: después de recuperarse, algo de comer.',
    consulta:
      'La regla de los 15: 15 g de glucosa (pastillas de glucosa, un vaso de zumo o de refresco con azúcar), medir a los 15 minutos y repetir si sigue baja; después, que coma: su comida si le toca o, si falta más de una hora, un tentempié con hidratos de absorción lenta. Si el glucómetro marca una hipoglucemia, no se empieza ni se sigue la sesión: se trata y se espera. Si hay síntomas y no se puede medir, se trata igual. Si ese día ha tenido una hipoglucemia en la que necesitó ayuda de otra persona, lo prudente es no hacer ejercicio.',
  },

  glucosaIV: {
    queEs: 'Suero glucosado por vena: la hipoglucemia grave en el hospital, si hay vía, y la cetoacidosis cuando la glucosa ya ha bajado. Solo actúa en «Horas».',
    queHace:
      'Sube la glucosa por la vena. En la cetoacidosis deja seguir con la insulina, que es lo que cierra las cetonas, sin hipoglucemia. Sola, sin insulina, sube la glucosa y no toca las cetonas.',
    enCaso: {
      25: 'Con la insulina plena, la glucosa por vena evita la hipoglucemia y deja seguir con la insulina.',
      26: 'Sin insulina, sube más la glucosa y las cetonas siguen: es el error.',
    },
    aviso:
      'Un error frecuente: «la glucosa por vena arregla la cetoacidosis». Sin insulina no cierra las cetonas (caso 26). Límite del simulador: no hay agua ni volumen, y el suero de la cetoacidosis no se ve.',
    consulta:
      'Es del hospital: la hipoglucemia grave cuando hay una vía y la cetoacidosis cuando la glucosa ya ha bajado, para poder seguir con la insulina. Un paciente con una perfusión de insulina y glucosa está en el tratamiento de una urgencia: no es momento de rehabilitación activa.',
  },

  // ─────────────────────────── Ejercicio (fase G7c) ───────────────────────────
  // Textos de Opus 5.5 (G7c), desde docs/glucemia/propuesta-g7.md y las decisiones X12–X30 de
  // docs/glucemia/revision-g7-fable.md (aprobada por Edu el 28 nov 2026 con las opciones principales). Revisados por
  // Fable 5.2 en la G7d (docs/glucemia/revision-g7b-fable.md, W1–W34, aprobada por Edu el 3 dic 2026 con las opciones
  // principales) y aplicados en la G7e. Las fuentes de los datos, en `fuentesDeTextos`.

  sesionAerobica: {
    queEs: 'Una sesión de ejercicio dinámico con grandes grupos musculares: andar rápido, bicicleta o nadar. La rueda es la intensidad: suave, moderada a media rueda, intensa y vigorosa al final. El selector elige el momento: antes de empezar, durante o al terminar.',
    queHace:
      'El músculo que se contrae capta glucosa por una vía propia, sin insulina, también en la tipo 2. En el sano la glucosa no se mueve: la adrenalina frena la célula β, la insulina baja y el hígado produce lo que el músculo gasta. Con insulina inyectada la insulina no baja, y con sulfonilurea se queda alta: la glucosa cae y puede llegar a la hipoglucemia. Al terminar no vuelve a su sitio, porque el músculo sigue captando para rellenar su glucógeno; con más intensidad, hipoglucemia también al terminar. Con poca insulina al empezar (cetonas altas), el ejercicio no baja la glucosa: la sube un poco y rompe más grasa. El esfuerzo vigoroso sube el lactato y baja algo el bicarbonato. La comida, el bolo y los hidratos se ponen encima: «Antes» enseña entonces la glucosa de justo antes de empezar.',
    enCaso: {
      45: 'El sano: el músculo capta «↑↑», la insulina baja, el glucagón sube algo y el hígado produce más, y la glucosa no se mueve. Es la referencia del caso 48.',
      46: 'Vigorosa: el lactato «↑↑» y el bicarbonato «↓», sin cetonas: es la acidez del esfuerzo. Suave (46b): casi nada salvo la captación.',
      47: 'La glucosa de la tipo 2 baja durante la sesión y sigue algo más baja al terminar. Sin aviso.',
      48: 'Con su basal, la insulina no baja: hipoglucemia durante. Al terminar sigue más baja que antes, sin aviso; con la intensa (48c), hipoglucemia también al terminar.',
      49: 'Llega normal tras la corrección y la sesión la lleva a la hipoglucemia: la insulina de la corrección sigue actuando.',
      50: 'Tras una comida ligera: con el bolo de siempre (50a), hipoglucemia; con medio bolo (50b), la glucosa queda normal.',
      51: 'Con 15 g antes, empieza algo alta y la sesión la deja sin hipoglucemia.',
      52: 'Con cetonas en reposo, la glucosa sube con la sesión y la grasa se rompe más. Sale el aviso de no empezar.',
      53: 'Con sulfonilurea la insulina sigue alta durante la sesión. Con el riñón enfermo (53b), hipoglucemia.',
      54: 'Con metformina baja la glucosa sin hipoglucemia; con tres fármacos (54b), tampoco con la sesión moderada.',
      55: 'Después de comer, la sesión baja el pico de la glucosa de la tipo 2.',
      56: 'En ayuno largo, cetonas altas con la glucosa normal: sale el aviso de no empezar.',
      58: 'Entrenada, la sesión baja la glucosa más que en el caso 48.',
      59: 'Con una infección, glucosa alta y cetonas: sale el aviso de no empezar. Con la sesión la glucosa no baja.',
      60: 'El sano en ayunas: cetonas del ayuno sin aviso (no hay diabetes) y la glucosa igual.',
    },
    aviso:
      'Errores frecuentes. «El ejercicio baja la glucosa igual en todos»: en el sano no la mueve; con insulina inyectada, sí (casos 45 y 48). «Para captar glucosa el músculo necesita insulina»: al contraerse capta por su propia vía (caso 47). «Si al terminar está bien, ya no hay riesgo»: la glucosa puede volver a bajar horas después, de noche (caso 48: al terminar no hay aviso, y sale la nota). «Con la glucosa alta, mejor hacer ejercicio para bajarla»: si faltan insulina y hay cetonas, la sube (caso 52). «Toda persona con diabetes puede hacer una hipoglucemia con el ejercicio»: sin insulina ni sulfonilurea es rara (casos 47 y 54). «Con cetonas, si la glucosa está bien, se puede entrenar»: no (caso 56). «Comer antes siempre protege»: con el bolo entero de esa comida, no (caso 50).\n\nLímites del simulador: la rueda es la intensidad, no la duración. Las cetonas de la sangre y el glucógeno no se mueven en la sesión; en las personas con poca insulina las cetonas suben después. «Al terminar» son las primeras horas, no la noche. Con comida y bolo no distingue la intensidad: el músculo ya capta al máximo. «Antes» con una comida o un bolo no da la misma glucosa que «Horas», donde las cetonas y el glucógeno sí se mueven. Las cetonas del ayuno frenan el músculo como las de la falta de insulina. Sin insulina ni sulfonilurea exagera la bajada con varios fármacos a la vez, con esfuerzos intensos y con el entrenamiento: puede salir una glucosa baja que en las personas es rara. Con cetonas muy altas en reposo y la sangre todavía sin acidificar, una sesión vigorosa puede hacer que el mapa diga «Cetoacidosis»: es el lactato del esfuerzo sumado a las cetonas. No hay sesión de fuerza ni intervalos, y una hipoglucemia reciente no embota la defensa, como pasa en las personas.',
    consulta:
      'Antes: pregunta qué diabetes tiene y con qué se trata, cuándo se puso la última insulina rápida y dónde, qué ha comido, si ha tenido una hipoglucemia en las últimas 24 horas y si se encuentra bien. Con insulina o sulfonilurea, mide la glucosa antes de empezar. En la tipo 1 lo recomendado es empezar entre 126 y 180 mg/dL (7–10 mmol/L). Con insulina, por debajo de 100 mg/dL, hasta 15 g de hidratos antes. Por debajo de 70 mg/dL (3,9 mmol/L) se trata primero y no se empieza hasta pasar de 90 (5,0 mmol/L), y ese día, que no entrene solo; si ha estado por debajo de 52 (2,9 mmol/L), o si en las últimas 24 horas tuvo una hipoglucemia que necesitó ayuda, hoy no: una hipoglucemia previa apaga la defensa en el ejercicio siguiente. Con cetonas en sangre de 1,5 mmol/L o más no se hace ejercicio, esté como esté la glucosa. Por encima de 250–270 mg/dL, pregunta por la insulina olvidada o una infección y, si usa insulina, que mida las cetonas. Si no puede medirlas y se encuentra mal (náuseas, mucha sed, respira deprisa), no hay sesión y que lo vea un médico hoy; si vomita o respira deprisa, puede ser una cetoacidosis: es una urgencia. Si se ha pinchado insulina rápida, pregunta dónde: desde la pierna que trabaja se absorbe más deprisa.\n\nDurante: ten a mano 15 g de glucosa y su glucómetro. Temblor, sudor, palpitaciones o hambre, o verle confuso o torpe: para y mide. Con un betabloqueante puede faltar la taquicardia de la hipoglucemia; el sudor no falta, y el pulso tampoco sirve para medir el esfuerzo: usa la escala de esfuerzo percibido.\n\nAl terminar: mide antes de que se vaya. La glucosa puede volver a bajar entre 7 y 11 horas después, a menudo de noche: que mida antes de dormir y, si está por debajo de 126 mg/dL, que tome hidratos. Si entrena por la tarde y se pone insulina después, su equipo le dirá cuánto bajarla.\n\nLa comida: andar un rato después de cada comida baja más la glucosa de después de comer que el mismo paseo de una vez. Con insulina rápida, quien entrena en las horas que siguen a una comida suele tener que bajar el bolo de esa comida: es un ajuste de su equipo, no del fisioterapeuta.\n\nLa tipo 2: sin insulina ni sulfonilurea la hipoglucemia es rara y no hace falta medir antes de cada sesión. Con insulina o sulfonilurea, medir antes y después: lo recomendado es empezar entre 100 y 270 mg/dL (5,5–15 mmol/L) y el riesgo dura hasta 12 horas.',
  },

  entrenoAerobico: {
    queEs: 'Ejercicio aeróbico regular durante semanas o meses. La rueda va de sedentario a entrenado. Se ve en estado estable y en la sesión, que parte de él.',
    queHace:
      'Es el estímulo que más sube los transportadores de glucosa del músculo: el músculo entrenado capta más glucosa en reposo y es más sensible a la insulina. En la tipo 2 baja la glucosa y la HbA1c con algo menos de insulina. Quien se pone insulina puede necesitar menos: con la misma dosis, la glucosa queda más baja y la sesión la baja más.',
    enCaso: {
      57: 'La glucosa y la HbA1c de la tipo 2 bajan, con algo menos de insulina.',
      58: 'Con la misma insulina basal, la glucosa de reposo queda más baja y en la sesión la hipoglucemia es más honda.',
    },
    aviso:
      'Un error frecuente: «el ejercicio solo cuenta el día que se hace». El entrenamiento sube la sensibilidad a la insulina y baja la HbA1c de la tipo 2 (caso 57). \n\nLímites del simulador: la rueda va de sedentario a entrenado, sin semanas ni minutos a la semana. No baja el lactato del esfuerzo, y la sesión solo cambia porque el músculo parte captando más. No tiene el entrenamiento de fuerza. Y baja la glucosa de reposo también en quien no tiene diabetes: con dos o tres fármacos de la diabetes a la vez puede dejarla baja, lo que en las personas sin insulina ni sulfonilurea es raro.',
    consulta:
      'Con semanas de entrenamiento el músculo responde mejor a la insulina: en la tipo 2 baja la HbA1c, más con más de 150 minutos a la semana. Quien se pone insulina o toma sulfonilurea puede necesitar menos dosis al cabo de unas semanas: si empieza a tener hipoglucemias, también de noche o en reposo, que lo sepa su equipo. La dosis no la cambia él solo ni la cambias tú.',
  },
};
