import type { Fichas } from '../fichas';

/**
 * Fichas del tema de glucemia, diabetes y ejercicio (fase G5).
 *
 * TEXTOS PROVISIONALES: redactados por Opus 5.5 el 28 nov 2026 a partir de
 * docs/glucemia/propuesta-modelo.md (notas de los casos y «Errores frecuentes y
 * matices» G-E1–G-E16), de la revisión de la calibración
 * (docs/glucemia/revision-g3-fable.md: G1, G3, G4, G9 y G25) y de lo que
 * muestra el modelo calibrado (G3c). Reglas de redacción de los otros temas:
 * frases cortas, sin cifras de laboratorio que el modelo no da (las da la G8).
 * Pendientes de revisión con Fable 5.2 (`npm run revision-fichas -- glucemia`).
 */
export const fichas: Fichas = {
  // ─────────────────────────── Causas ───────────────────────────

  deficitInsulina: {
    queEs: 'La célula β del páncreas fabrica poca insulina o ninguna. En +1, la diabetes tipo 1 sin tratar: ya no queda célula β. Entre 0,3 y 0,5, la célula β que no alcanza de la tipo 2 o la que conserva algo.',
    queHace:
      'Baja la secreción de insulina. Sin insulina, el músculo no capta glucosa, el hígado la suelta sin freno y la grasa se rompe: llegan ácidos grasos al hígado y salen cetonas. Sin célula β al lado, la célula α no lee la glucosa y el glucagón no se frena.',
    enCaso: {
      4: 'Sin célula β no sale insulina. La glucosa sube mucho, la grasa se rompe sin freno y las cetonas acidifican la sangre: hacia la cetoacidosis.',
      5: 'Queda la mitad de la célula β. La glucosa sube, pero la grasa sigue frenada: casi no hay cetonas.',
      7: 'La célula β ya no alcanza para la resistencia: la insulina está normal o algo alta, pero es poca para lo que hace falta.',
      8: 'La célula β que no alcanza responde tarde y poco a la comida: la glucosa sube mucho más que en el sano.',
      10: 'La tipo 2 de base (resistencia y célula β que no alcanza) sobre la que caen las hormonas de estrés.',
      11: 'Queda poca célula β: con la infección, la insulina no puede subir y se suma el estrés. Cetoacidosis.',
      14: 'La tipo 2 de base, con el riñón enfermo encima.',
    },
    aviso: 'Por debajo de 0,2 solo se nota después de comer: gira también la comida. La célula β tiene reserva: perder hasta un quinto no baja la insulina en ayunas, solo la respuesta a la comida.',
  },

  resistenciaInsulina: {
    queEs: 'El músculo, el hígado y la grasa responden menos a la insulina. Se asocia a la obesidad visceral, al sedentarismo y a la genética.',
    queHace:
      'Corta el efecto de la insulina en sus tres dianas: el músculo capta menos glucosa, el hígado se frena menos y la grasa se rompe más. Al principio el páncreas compensa fabricando más insulina y la glucosa casi no se mueve. En la vista es el rayado sobre las llaves: hay llaves y las puertas no se abren.',
    enCaso: {
      6: 'El páncreas compensa: la insulina y el péptido C suben y la glucosa se queda casi normal. Es la prediabetes.',
      7: 'Con la célula β que no alcanza, la resistencia ya no se compensa: la glucosa en ayunas sube y la HbA1c también.',
      8: 'La misma comida sube mucho más la glucosa: el músculo apenas responde a la insulina que llega.',
      10: 'La resistencia de base se suma a la que añade el estrés.',
      13: 'Con resistencia, el páncreas no compensa los corticoides: diabetes esteroidea.',
      14: 'La resistencia de la tipo 2, como en el caso 7.',
    },
    aviso: 'Un error frecuente es pensar que la diabetes tipo 2 es falta de insulina. Son dos defectos: resistencia y una secreción que no alcanza. La insulina suele estar normal o alta, y el péptido C separa los tipos. Compara los casos 6 y 7 con el 4.',
  },

  comida: {
    queEs: 'Una comida con mucho almidón o azúcar. Solo actúa en «Minutos»: la primera hora tras comer.',
    queHace:
      'Entra glucosa por el intestino y salen incretinas, que avisan al páncreas. Sube la insulina: el hígado deja de soltar glucosa y guarda glucógeno, el músculo capta más y la grasa deja de soltar ácidos grasos. En el sano la glucosa sube un poco y vuelve.',
    enCaso: {
      2: 'La insulina sube mucho y el glucagón baja: el hígado cierra los dos grifos y el músculo abre más puertas. La glucosa sube un poco, sin llegar al umbral del riñón.',
      8: 'En la tipo 2, la misma comida sube mucho la glucosa: pasa el umbral del riñón y aparece glucosa en la orina.',
    },
    aviso: 'Fuera de «Minutos» la comida no hace nada: en el dibujo, los bocados quedan en punteado. Las horas siguientes a la comida no están en el simulador.',
  },

  ayuno: {
    queEs: 'Días sin comer. Actúa desde «Días» (+1: dos o tres días); en estado estable, semanas.',
    queHace:
      'Baja la insulina y sube algo el glucagón. El hígado vacía el glucógeno en uno o dos días y después fabrica la glucosa (gluconeogénesis). La grasa se rompe y el hígado hace cuerpos cetónicos, que el cerebro aprovecha. La glucosa casi no baja.',
    enCaso: {
      3: 'El depósito de glucógeno se vacía, la glucosa sale de la gluconeogénesis y aparecen cetonas sin que baje el bicarbonato: cetosis sana.',
    },
    aviso: 'Un error frecuente es pensar que en ayunas la glucosa baja mucho. En el sano casi no baja: la insulina cae y el hígado fabrica glucosa. Quien lleva insulina inyectada no tiene esa defensa.',
  },

  estresAgudo: {
    queEs: 'Una enfermedad aguda: infección, cirugía, traumatismo o infarto. En +1, una enfermedad grave, no un susto.',
    queHace:
      'Sube la adrenalina (en minutos) y el cortisol (en horas). Sacan glucosa del hígado, frenan la insulina y rompen grasa, y el músculo responde menos a la insulina. La glucosa sube y el lactato también.',
    enCaso: {
      9: 'En el sano, la glucosa sube sin pasar el umbral del riñón y las cetonas casi no suben: la insulina que queda mantiene cerrado el hígado. Se corrige sola.',
      10: 'En la tipo 2 la glucosa sube mucho más que en el sano, con mucha orina y algo de cetosis, sin acidosis.',
      11: 'En la tipo 1, las hormonas de estrés se suman a la falta de insulina: es la forma más frecuente de empezar una cetoacidosis.',
    },
    aviso: 'Un error frecuente es pensar que la hiperglucemia de estrés es solo la adrenalina. También cuentan el cortisol y una resistencia a la insulina que se va con la enfermedad.',
  },

  corticoides: {
    queEs: 'Tratamiento con glucocorticoides (o síndrome de Cushing). Su efecto sobre la glucosa tarda horas: no se ve en «Minutos».',
    queHace:
      'El músculo responde menos a la insulina y el hígado fabrica más glucosa. En el sano, el páncreas lo compensa con más insulina; si ya había resistencia, no alcanza.',
    enCaso: {
      12: 'El páncreas compensa con más insulina: la glucosa sube poco.',
      13: 'Con resistencia de base el páncreas no compensa: la glucosa sube mucho y aparece la diabetes esteroidea.',
    },
    aviso: 'Un error frecuente es pensar que los corticoides solo suben la glucosa del diabético. También pasa en personas sin diabetes previa, y a menudo no se busca.',
  },

  caidaFiltracion: {
    queEs: 'Enfermedad renal crónica: el riñón filtra menos. Solo actúa en estado estable.',
    queHace:
      'El riñón aclara menos la insulina y el péptido C: suben sin que el páncreas fabrique más. Con menos filtración pasa menos glucosa a la orina y la creatinina sube.',
    enCaso: {
      14: 'En la tipo 2, la insulina y el péptido C suben más que en el caso 7 sin que el páncreas fabrique más. La creatinina avisa.',
      15: 'Sola apenas mueve la glucosa, pero sube el péptido C: el riñón lo aclara menos.',
    },
    aviso: 'Un error frecuente es leer la insulina o el péptido C altos como «el páncreas fabrica más». Antes, mira la creatinina: el riñón enfermo los aclara menos. Y la HbA1c puede engañar hacia arriba o hacia abajo.',
  },

  // ─────────────────────────── Mecanismos ───────────────────────────

  secrecionInsulina: {
    queEs: 'La insulina que fabrica y suelta la célula β del páncreas. Es lo que mide el péptido C. En la vista, los hexágonos que salen del islote.',
    queHace:
      'Sube con la glucosa y con las incretinas de la comida; la frenan la adrenalina y la falta de célula β. La mayor parte se queda en el hígado en el primer paso: lo que llega a los tejidos es la insulina.',
    enCaso: {
      2: 'Sube mucho con la comida: la glucosa y las incretinas la estimulan.',
      4: 'Sin célula β, casi nada: no salen hexágonos del islote.',
      6: 'Sube para compensar la resistencia.',
    },
  },

  insulina: {
    queEs: 'La insulina que llega a los tejidos (en la sangre), después de que el hígado retenga la mayor parte en el primer paso. En la vista, las llaves (hexágonos) del hígado, la grasa y el músculo.',
    queHace:
      'Abre las puertas de la glucosa en el músculo, frena los dos grifos del hígado y llena el glucógeno, frena la grasa y mete potasio en las células. Muy poca insulina basta para frenar la grasa; para mover la glucosa hace falta más.',
    enCaso: {
      3: 'Baja en el ayuno («↓»): una llave menos no se ve en el dibujo, lo dice la flecha del rótulo de la grasa.',
      4: 'Casi nada: no hay llaves en el hígado, la grasa ni el músculo.',
      14: 'Sube sin que suba la secreción: el riñón enfermo la aclara menos.',
    },
  },

  glucagon: {
    queEs: 'Hormona de la célula α del páncreas. En la vista, los triángulos que salen del islote y llegan al hígado.',
    queHace:
      'Abre el grifo del glucógeno y la gluconeogénesis y abre la cetogénesis cuando falta insulina. La frena sobre todo la insulina de la célula β vecina: cuando la glucosa baja, lo que avisa a la célula α es que cae la insulina del islote.',
    enCaso: {
      2: 'Baja con la comida: la insulina del islote lo frena.',
      4: 'Sube, sin freno: sin célula β al lado, la célula α no lee la glucosa alta.',
    },
    aviso: 'Un error frecuente es pensar que en la tipo 1 el glucagón está bajo. No se frena con la glucosa alta y no responde cuando la glucosa baja: sin célula β al lado, la célula α no lee la glucosa.',
  },

  simpatico: {
    queEs: 'La adrenalina y el simpático. Saltan con el estrés y con la glucosa baja. Aquí solo actúan sobre el combustible. En la vista, los rayos de la médula suprarrenal.',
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
      12: 'Alto por los corticoides: el páncreas lo compensa con más insulina.',
    },
  },

  glucogeno: {
    queEs: 'El almacén de glucosa del hígado. En la vista, los gránulos del depósito; la línea punteada es lo normal.',
    queHace:
      'Se llena con la insulina y se vacía cuando el hígado suelta glucosa. Cuanto más glucógeno hay, más sale por el grifo del depósito. A los dos o tres días de ayuno está casi vacío y la glucosa sale ya de la gluconeogénesis. En «Minutos» no le da tiempo a cambiar (reloj).',
    enCaso: {
      3: 'Se vacía: en estado estable, el depósito está vacío. Es parte de la lección, no un fallo de la escala.',
      4: 'Sin insulina se vacía, pero no del todo: el hígado de la tipo 1 mal controlada guarda una parte.',
    },
    aviso: 'Glucógeno vacío: el hígado ya no tiene reserva; la glucosa sale de la gluconeogénesis. Cuando el glucógeno llega al tope por abajo, el aviso dice esto y no el texto general del tope: −1 es un depósito vacío, no un valor sin medida.',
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
      7: 'Sube: la glucosa en ayunas de la tipo 2 sale sobre todo de aquí.',
    },
  },

  phg: {
    queEs: 'La glucosa que sale del hígado: la suma de los dos grifos, 0,3 del glucógeno y 0,7 de la gluconeogénesis. En la vista no tiene forma propia: es lo que llega al puerto.',
    queHace:
      'Es lo que sube la glucosa en ayunas. La insulina la frena y el glucagón, la adrenalina y el cortisol la suben.',
    enCaso: {
      2: 'Se cierra casi del todo con la comida.',
      4: 'Sube mucho: el hígado suelta glucosa sin freno.',
    },
    aviso: 'Un error frecuente es pensar que la glucosa en ayunas sale del glucógeno. Tras la noche, más de la mitad viene de la gluconeogénesis; en el ayuno largo, casi toda.',
  },

  captacionMuscular: {
    queEs: 'La glucosa que entra en el músculo. En la vista, las puertas GLUT4 abiertas de la membrana.',
    queHace:
      'La insulina abre las puertas: el músculo es el mayor destino de la glucosa de una comida. Con resistencia hay llaves, pero las puertas no se abren.',
    enCaso: {
      2: 'Sube con la comida: más puertas abiertas.',
      4: 'Baja: sin llaves, las puertas se cierran.',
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
      5: 'Apenas sube: la poca insulina que queda basta para frenarla.',
    },
    aviso: 'Un error frecuente es pensar que sin cetonas no hay crisis. La crisis de la tipo 2 es la hiperosmolar, con poca o ninguna cetosis: queda algo de insulina, que frena la grasa. Compara los casos 5 y 7 con el 4.',
  },

  cetogenesis: {
    queEs: 'El hígado convierte los ácidos grasos en cuerpos cetónicos. En la vista, el matraz del hígado y los rombos que salen.',
    queHace:
      'Pide grasa que llega y el hígado abierto por el glucagón, y solo se abre cuando falta insulina. Las cetonas tardan horas en acumularse en la sangre: en «Minutos» el matraz ya trabaja y la sangre aún no tiene rombos.',
    enCaso: {
      3: 'Abierta en el ayuno: cetosis sana.',
      4: 'Muy abierta: en «Minutos» el matraz ya saca rombos y la sangre todavía no tiene cetonas.',
    },
  },

  tfg: {
    queEs: 'Lo que filtra el riñón cada minuto. En la vista, los glomérulos del riñón: se apagan cuando filtra menos.',
    queHace:
      'Baja con la enfermedad renal. Con menos filtración pasa menos glucosa a la orina y el riñón aclara menos la insulina, el péptido C y la creatinina.',
    enCaso: {
      14: 'Baja mucho: tres de los cuatro glomérulos, apagados.',
    },
  },

  diuresis: {
    queEs: 'El volumen de orina. En la vista, las gotas de orina bajo el riñón; llevan un círculo de glucosa cuando la hay.',
    queHace:
      'La sube la glucosa que pasa a la orina, que arrastra agua (diuresis osmótica). La poliuria cede al bajar la glucosa hacia el umbral del riñón.',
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
      'Se acumulan en horas. No bajan de lo normal: sin cetosis ya son casi cero. Altas y con el bicarbonato bajo, acidifican la sangre: cetoacidosis.',
    enCaso: {
      3: 'Suben en el ayuno, sin acidosis: cetosis sana.',
      4: 'Muy altas y con el bicarbonato bajo: cetoacidosis.',
      5: 'Casi no suben: la poca insulina que queda frena la grasa.',
    },
    aviso: 'Un error frecuente es pensar que cetosis es cetoacidosis. La cetosis del ayuno es sana; la cetoacidosis son cetonas muy altas con acidosis (el bicarbonato baja). Compara los casos 3 y 4. Tampoco solo aparecen en la diabetes: el ayuno las sube.',
  },

  lactato: {
    queEs: 'Lactato de la sangre.',
    queHace: 'Aquí lo sube la adrenalina del estrés, sin que falte oxígeno. En la vista solo sale en el rótulo del músculo.',
    enCaso: {
      9: 'Sube con la adrenalina del estrés.',
    },
  },

  glucosuria: {
    queEs: 'Glucosa en la orina. En la vista, lo que rebosa del rebosadero del riñón por encima de la raya ámbar.',
    queHace:
      'Solo aparece cuando la glucemia pasa el umbral del riñón; por debajo, el riñón la recupera toda. Arrastra agua: más orina.',
    enCaso: {
      2: 'No hay: la glucosa de una comida no llega al umbral en el sano.',
      4: 'Sube: la glucosa pasa el umbral.',
      14: 'Con menos filtración pasa menos glucosa a la orina.',
    },
    aviso: 'Un error frecuente es pensar que la glucosa en orina mide la glucemia. Solo aparece por encima del umbral, que cambia entre personas, es más alto en la tipo 2 y depende de lo que filtra el riñón.',
  },

  // ─────────────────────────── Analítica ───────────────────────────

  hba1c: {
    queEs: 'La parte de la hemoglobina que lleva glucosa pegada: la media de la glucemia de los tres meses anteriores. En la vista, los gránulos pegados a los hematíes del tronco.',
    queHace:
      'Sigue a la glucemia mantenida. Solo se mueve en estado estable: en «Minutos» y en «Días» la analítica dice «—» y los hematíes llevan el reloj.',
    enCaso: {
      4: 'Alta en estado estable: la glucosa lleva semanas alta.',
      7: 'Alta en estado estable, algo menos que en la tipo 1.',
      9: 'En «Días» no se mueve: la glucosa alta es de la enfermedad aguda.',
    },
    aviso: 'Un error frecuente es pensar que la HbA1c dice la glucosa de hoy. Es la media de unos tres meses; con enfermedad renal puede engañar hacia arriba o hacia abajo.',
  },

  peptidoC: {
    queEs: 'Sale de la célula β a la vez que la insulina, y el hígado no lo retiene: mide la insulina que fabrica el páncreas. Se elimina por el riñón.',
    queHace: 'Sigue a la secreción de insulina. Separa la tipo 1 (casi nada) de la tipo 2 (normal o alto). Con el riñón enfermo sube sin que el páncreas fabrique más.',
    enCaso: {
      4: 'Casi nada: no queda célula β.',
      6: 'Alto: el páncreas compensa la resistencia.',
      15: 'Sube con el riñón enfermo, sin que el páncreas fabrique más.',
    },
  },

  bicarbonato: {
    queEs: 'La reserva de base de la sangre. En la vista, el color del tronco vira a violeta y su rótulo dice «ácida».',
    queHace: 'Baja cuando se acumulan ácidos: aquí, los cetoácidos cuando las cetonas pasan de cierto nivel. Bajo con cetonas altas es cetoacidosis.',
    enCaso: {
      3: 'Normal: el ayuno da cetosis sin acidosis.',
      4: 'Baja mucho: cetoacidosis.',
    },
  },

  potasio: {
    queEs: 'El potasio de la sangre.',
    queHace: 'La insulina lo mete en las células. Sin insulina sale normal o alto en la sangre aunque falte en el cuerpo; con la insulina alta, baja.',
    enCaso: {
      4: 'Normal o alto en la sangre, aunque el cuerpo pierde potasio por la orina.',
      2: 'Baja algo con la insulina de la comida.',
    },
  },

  natremia: {
    queEs: 'El sodio de la sangre.',
    queHace: 'La glucosa muy alta saca agua de las células y diluye el sodio. Al bajar la glucosa, el sodio sube solo.',
    enCaso: {
      4: 'Tiende a bajar: la glucosa diluye el sodio. No falta sodio.',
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
};
