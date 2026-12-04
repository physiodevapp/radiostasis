import type { Fichas } from '../fichas';

/**
 * Fichas del tema de insuficiencia cardíaca (fase IC5).
 *
 * TEXTOS PROVISIONALES: redactados por Opus 5.5 el 27 nov 2026 a partir de
 * docs/insuficiencia-cardiaca/propuesta-modelo.md (notas de los casos, errores
 * frecuentes IC-E1–E14 y «Límites conocidos»), de las frases de las relaciones
 * y de lo que muestra el modelo calibrado (IC3c). Reglas de redacción de la
 * natremia (docs/natremia/revision-d9-fable.md): frases cortas, sin cifras que
 * el modelo no da. Las pocas cifras (la mitad con FEVI normal, el 30 % del
 * llenado por la aurícula, los cortes de la FEVI, más de la mitad de los
 * ingresos sin ganar peso) tienen su frase en `fuentesDeTextos`
 * (src/fisiologia/bibliografia.ts). Revisados por Fable 5.2
 * (docs/insuficiencia-cardiaca/revision-ic5-fable.md, F1–F3, V1–V14 y T1–T52),
 * aprobada por Edu el 27 nov 2026 con las opciones principales.
 */
export const fichas: Fichas = {
  // ─────────────────────────── Causas ───────────────────────────

  danoMiocardio: {
    queEs: 'Pérdida de músculo que se contrae. Junta el infarto, que es la causa más frecuente de insuficiencia con la FEVI baja, y la miocardiopatía dilatada: un ventrículo dilatado que se contrae mal sin una válvula ni unas coronarias que lo expliquen.',
    queHace:
      'Baja la contractilidad: el ventrículo se vacía peor, cae el gasto y lo que no sale sube la presión de llenado. El simpático lo sostiene en minutos, el riñón retiene en días y, mantenidas, esas mismas hormonas remodelan el ventrículo: se dilata, se vuelve fibroso y se contrae aún peor.',
    enCaso: {
      38: "El daño del caso 16 sin los pilares: vuelve el tope del sodio.",
      1: 'En minutos: cae el gasto, sube la presión de llenado y el simpático cierra las arterias y las venas. La presión arterial media se sostiene («=»). El volumen aún no ha cambiado.',
      2: 'En días: el riñón ha retenido sodio y agua. El ventrículo se llena más, pero el gasto apenas se recupera: el precio es la congestión.',
      3: 'En estado estable: el remodelado dilata el ventrículo y lo vuelve fibroso. No equilibra: el agua y el sodio llegan al tope del simulador.',
      4: 'Con menos daño, algo más de volumen basta para recuperar el gasto. Queda congestión (presión de llenado «↑»): compensada, no curada.',
      11: 'El mismo daño leve que en el caso 4, pero con la sal alta: para excretarla, el cuerpo acumula sodio hasta el tope del simulador. Se descompensa.',
      12: 'El daño leve del caso 4 junto a la enfermedad renal: se suman la retención del riñón y la del corazón.',
    },
    aviso: 'Un error frecuente es pensar que la respuesta neurohormonal es el problema. Al principio compensa: sostiene la presión y el gasto. Mantenida, daña. Compara los casos 1, 2 y 3.',
  },

  hipertensionCronica: {
    queEs: 'La presión arterial alta durante años. Aquí es una causa: una resistencia alta mantenida. Por qué sube la presión lo explica el simulador «Tensión arterial».',
    queHace:
      'Sube la poscarga: el ventrículo tiene que apretar más para sacar la sangre. Con los años la pared se engrosa y se vuelve rígida. Se contrae bien, pero para llenarse necesita más presión: es la insuficiencia con FE conservada.',
    enCaso: {
      35: "El ventrículo rígido de la partida (caso 6).",
      5: 'Pared gruesa y rígida, ventrículo de tamaño normal y FEVI normal. La presión de llenado y el NT-proBNP están muy altos. El gasto baja poco, pero el perfil sale frío.',
      6: 'Con la edad, la rigidez se suma: la misma lección con menos hipertensión.',
      9: 'Prepara el ventrículo rígido sobre el que la fibrilación dispara la presión de llenado.',
    },
    aviso: 'Hipertensión y estenosis aórtica sobrecargan el ventrículo de la misma forma (tiene que apretar más) y las dos lo vuelven rígido. Pero la estenosis no sube la presión arterial: el obstáculo está antes de las arterias. Compara los casos 5 y 7.',
  },

  estenosisAortica: {
    queEs: 'La válvula aórtica se estrecha y no se abre del todo. En la vista, los velos se abren menos y la oleada que sale es estrecha.',
    queHace:
      'El ventrículo tiene que apretar mucho más para sacar la sangre por la válvula: sube mucho la poscarga. Se engrosa y se vuelve rígido como en la hipertensión, y sube la presión de llenado. Pero detrás de la válvula la presión de las arterias no sube.',
    enCaso: {
      7: 'Poscarga muy alta, pared gruesa y presión de llenado muy alta. La presión arterial y la resistencia quedan normales: compara con el caso 5.',
    },
  },

  fibrilacionAuricular: {
    queEs: 'La aurícula deja de contraerse: tiembla sin orden y el ventrículo late deprisa e irregular. En la vista, la aurícula tiene el borde dentado y la tira de ritmo no tiene onda P.',
    queHace:
      'El ventrículo pierde el empujón de la aurícula, que en un corazón sano puede dar hasta un 30 % del gasto, y la frecuencia alta acorta el llenado. La presión de llenado sube. Un corazón sano lo tolera. En un ventrículo rígido, que ya tiene la presión de llenado alta y depende más de la aurícula, se suma y puede descompensarlo. Mantenida semanas, la frecuencia alta debilita el ventrículo.',
    enCaso: {
      35: "En «Horas» es la fibrilación que empieza: sube en horas la presión de llenado del ventrículo rígido.",
      8: 'En minutos, en un corazón sano: la presión de llenado sube algo y el gasto apenas baja.',
      9: 'Se suma a la rigidez: la presión de llenado pasa de «↑» (caso 8) a «↑↑» y el gasto baja. Compara con el caso 8 y con el 6, que es el mismo ventrículo sin fibrilación.',
      10: 'Mantenida, baja la contractilidad y la FEVI: es la taquimiocardiopatía. Al controlar la frecuencia o el ritmo, se recupera.',
    },
    aviso: 'Sube el NT-proBNP aunque el ventrículo esté bien: no todo NT-proBNP alto es insuficiencia cardíaca.\n\nLímite del simulador: no ve el riesgo de embolia ni la dilatación de la taquimiocardiopatía.',
  },

  sal: {
    queEs: 'Cuánta sal (cloruro sódico) se toma con la dieta. Hacia la izquierda, dieta baja en sal.',
    queHace:
      'La sal aumenta el sodio del cuerpo y, con él, el volumen extracelular. Un corazón sano sube el gasto, las arterias se llenan y el riñón la excreta. Un corazón enfermo necesita acumular mucho más sodio y volumen para excretar lo mismo: sube la presión de llenado.',
    enCaso: {
      11: 'El sodio urinario sale «↑↑», como en el caso 13: en estado estable sale la sal que entra. Pero para lograrlo el sodio del cuerpo llega al tope del simulador: el ventrículo se llena mucho, sube la congestión y aparecen edemas.',
      13: 'En el corazón sano, el gasto sube y el riñón excreta la sal: el sodio urinario sube mucho, el sodio del cuerpo sube poco y la presión de llenado casi no cambia.',
    },
    aviso: 'Gírala hasta «baja» sin otra causa: falta volumen, baja algo el gasto y, en estado estable, el perfil sale «seco y frío» por poco. Es el único perfil de este tema sin caso propio.',
  },

  edad: {
    queEs: 'Hacia la derecha, persona mayor.',
    queHace: 'Con los años el ventrículo se vuelve algo más rígido. Sola no da insuficiencia, pero suma su rigidez a la de la hipertensión y hace que la fibrilación auricular se tolere peor.',
    enCaso: {
      35: "Suma rigidez a la de la hipertensión (caso 6).",
      6: 'Suma rigidez a la de la hipertensión: la mayoría de los mayores con insuficiencia tienen la FE conservada.',
      9: 'Junto a la hipertensión, deja el ventrículo rígido sobre el que actúa la fibrilación.',
      15: 'Sola, la presión de llenado se queda en «=», cerca de «↑»: la edad no es una enfermedad, pero deja menos margen.',
    },
    aviso: 'En personas sanas los péptidos natriuréticos suben algo con la edad: un NT-proBNP algo alto en un mayor no basta para hablar de insuficiencia.',
  },

  caidaFiltracion: {
    queEs: 'Enfermedad renal crónica: los riñones filtran menos.',
    queHace: 'Baja la TFG: suben la creatinina y el potasio. Al riñón le cuesta más eliminar sodio y agua: sola apenas se nota, pero se suma a la retención del corazón enfermo. El NT-proBNP se elimina por el riñón: sube aunque el corazón esté bien.',
    enCaso: {
      12: 'Junto al daño del corazón, empeora la congestión (presión de llenado de «↑» a «↑↑») y la creatinina sube mucho. Es el síndrome cardiorrenal.',
      14: 'Sola, el NT-proBNP sube sin insuficiencia cardíaca. Mira la creatinina antes de leer el NT-proBNP.',
    },
  },

  // ─────────────────────────── La bomba ───────────────────────────

  contractilidad: {
    queEs: 'La fuerza con que se contrae el músculo del ventrículo, sin contar lo lleno que está ni la carga que tiene delante.',
    queHace: 'Más contractilidad, más volumen sale en cada latido: sube el gasto y la FEVI. La baja el daño del miocardio y, a la larga, el remodelado; la sube el simpático.',
    enCaso: {
      1: 'Muy baja: es el daño. El simpático la sostiene un poco.',
      3: 'Sigue en «↓↓»: el remodelado empeora el músculo, aunque la flecha ya no puede bajar más.',
      10: 'Baja con la frecuencia alta mantenida.',
    },
  },

  fc: {
    queEs: 'Los latidos por minuto.',
    queHace: 'Sube el gasto mientras hay tiempo para llenar el ventrículo. Muy alta acorta la diástole: el ventrículo se llena peor y sube la presión de llenado. La sube el simpático y, mucho, la fibrilación auricular.',
    enCaso: {
      1: 'Sube con el simpático: es la primera compensación.',
      8: 'Muy alta e irregular: la fibrilación.',
    },
  },

  precarga: {
    queEs: 'Lo lleno que está el ventrículo cuando empieza a contraerse (su volumen al final de la diástole). Estira el músculo: más llenado, más fuerza en el latido (Frank-Starling). En la vista, es el tamaño de la cavidad.',
    queHace:
      'Con el corazón sano, llenarse más devuelve mucho gasto. Con el dañado la curva es más baja y más plana: se llena mucho para sacar poco, y lo que no sale sube la presión de llenado. La suben el volumen extracelular, el simpático (cierra las venas) y el remodelado; la bajan la rigidez, la frecuencia alta y la fibrilación.',
    enCaso: {
      2: 'Muy alta: el riñón ha retenido volumen. Aun así el gasto apenas sube.',
      3: 'Muy alta: el ventrículo dilatado del remodelado.',
      5: 'Normal o algo baja: el ventrículo rígido no se dilata, aunque la presión de llenado esté muy alta.',
      13: 'Sube algo con la sal, y el corazón sano saca más gasto.',
    },
    aviso: 'Un error frecuente es pensar que más volumen da siempre más gasto. En el corazón que falla el mecanismo de Frank-Starling se conserva, pero el ventrículo ya trabaja lleno: se agota la reserva de precarga y más volumen da sobre todo congestión.',
    animacion: 'frankStarling',
  },

  poscarga: {
    queEs: 'La tensión que tiene que hacer la pared para sacar la sangre. Depende de la presión arterial y, mucho, de lo que abre la válvula aórtica.',
    queHace: 'Más poscarga, menos sale en cada latido: baja el gasto y algo la FEVI. Mantenida, engrosa y endurece la pared. Con el músculo dañado, aunque suba poco, el ventrículo ya no la puede vencer.',
    enCaso: {
      5: 'Sube poco. Lo que más cambia es la pared, que se vuelve rígida.',
      7: 'Muy alta: la válvula estrecha.',
    },
  },

  rigidezVentricular: {
    queEs: 'Lo que cuesta llenar el ventrículo (la función diastólica). En la vista, el grosor de la pared.',
    queHace: 'Un ventrículo rígido necesita más presión para llenarse: sube la presión de llenado sin que crezca. La suben la presión alta mantenida, la estenosis aórtica, la edad y, algo, el remodelado.',
    enCaso: {
      5: 'Muy alta: la hipertensión de años. Es la base de la FE conservada.',
      7: 'Muy alta: la estenosis.',
      9: 'Muy alta: la edad y la hipertensión. A ella se suma la fibrilación.',
    },
    aviso: 'En la FE conservada la presión de la aurícula puede ser normal en reposo y subir con el esfuerzo: la disnea al caminar no es solo falta de forma. El ejercicio supervisado mejora la capacidad funcional.',
  },

  remodelado: {
    queEs: 'El cambio de forma y estructura del ventrículo: se dilata y se llena de fibrosis. En la vista, la trama clara de la pared.',
    queHace:
      'Solo se mueve en estado estable. Lo mueven la angiotensina II, la actividad mineralocorticoide y el simpático mantenidos. Al principio la dilatación devuelve algo de gasto; después baja la contractilidad y la FEVI: es el círculo vicioso de la FE reducida.',
    enCaso: {
      3: 'Muy alto: el ventrículo dilatado y fibroso.',
      4: 'Algo alto, sin el círculo vicioso: las neurohormonas casi están en reposo.',
    },
    aviso: 'Es lo que frenan varios fármacos de la insuficiencia con FE reducida.',
  },

  // ─────────────────────────── Neurohormonas ───────────────────────────

  peptidos: {
    queEs: 'Hormonas que liberan la aurícula (ANP) y el ventrículo (BNP) cuando se estiran.',
    queHace: 'Son el contrapeso propio del cuerpo: dilatan los vasos, hacen eliminar sodio y frenan la renina, la aldosterona y el simpático. En la insuficiencia están altos, pero no bastan.',
    aviso: 'Límite del simulador: en la insuficiencia descompensada el riñón les responde menos, y el modelo no lo distingue.',
  },

  simpatico: {
    queEs: 'La actividad del sistema nervioso simpático.',
    queHace:
      'Es la primera respuesta a la caída del gasto: sube la frecuencia y la contractilidad, cierra las arterias para sostener la presión y cierra las venas, que mandan más sangre al corazón. También estimula la renina. Mantenido, daña el músculo.',
    enCaso: {
      1: 'Sube en minutos: sostiene la presión y, al cerrar las venas, llena el ventrículo sin que cambie el volumen.',
      3: 'Muy alto y mantenido: contribuye al remodelado.',
    },
    aviso: 'Un error frecuente es pensar que, si hay congestión, es que se ha ganado líquido. No siempre: el simpático cierra las venas y pasa sangre al tórax. Más de la mitad de los ingresos por insuficiencia descompensada llegan sin aumento de peso.',
  },

  renina: {
    queEs: 'Enzima del riñón que pone en marcha el sistema renina-angiotensina-aldosterona.',
    queHace: 'Se libera cuando las arterias están poco llenas y llega poca sangre al riñón, y con el simpático. Pone en marcha la formación de angiotensina II, que estimula la aldosterona.',
    enCaso: {
      2: 'Muy alta: con el gasto bajo, el riñón «cree» que falta volumen.',
      13: 'Baja: con la sal alta, las arterias están bien llenas.',
    },
    animacion: 'renina',
  },

  angII: {
    queEs: 'Hormona que se forma a partir del angiotensinógeno, por la acción de la renina y de la enzima convertidora.',
    queHace: 'Contrae las arteriolas, estimula la aldosterona y hace reabsorber sodio. Mantenida, favorece el remodelado y la fibrosis del ventrículo.',
  },

  aldo: {
    queEs: 'Hormona de la corteza suprarrenal. La estimulan la angiotensina II y el potasio alto.',
    queHace: 'Hace reabsorber sodio en el túbulo distal y el colector, y perder potasio. Tarda de horas a días.',
    enCaso: {
      2: 'Muy alta: el riñón retiene sodio.',
    },
    animacion: 'aldosterona',
  },

  mineralo: {
    queEs: 'Cuánto se activa el receptor de la aldosterona.',
    queHace: 'Más actividad: más sodio reabsorbido y más potasio perdido en el riñón. En el corazón, favorece la fibrosis.',
  },

  adh: {
    queEs: 'Hormona antidiurética (vasopresina). La libera la hipófisis cuando sube la osmolaridad o cuando las arterias están poco llenas.',
    queHace: 'Recupera agua en el colector del riñón: concentra la orina y baja la diuresis. En la insuficiencia sale aunque la natremia sea baja, porque la libera el poco llenado de las arterias: el agua se queda y la natremia baja.',
    enCaso: {
      3: 'Alta con la natremia baja: es ADH no osmótica.',
    },
    animacion: 'adh',
  },

  sed: {
    queEs: 'Las ganas de beber.',
    queHace: 'Aparece cuando sube la osmolaridad y cuando las arterias están poco llenas. Lo que se bebe se queda si el riñón retiene agua.',
    aviso: 'En la insuficiencia cardíaca la sed aumenta con la propia enfermedad, con los fármacos, con la restricción de líquidos y con la ansiedad.',
  },

  osmP: {
    queEs: 'La concentración de los solutos que mueven agua entre las células y el plasma (tonicidad). Sobre todo, el sodio.',
    queHace: 'Cuando sube se libera ADH y aparece la sed; cuando baja, se frenan. En la insuficiencia baja con la natremia.',
  },

  // ─────────────────────────── Riñón y agua ───────────────────────────

  vce: {
    queEs: 'Lo bien llenas que están las arterias: lo que notan los barorreceptores y el riñón. En este tema sale del gasto cardíaco y de la resistencia, no del volumen extracelular.',
    queHace: 'Cuando baja, se activan el simpático, la renina y la aldosterona, sube la ADH y aparece la sed: el riñón retiene sodio y agua. El volumen retenido solo llena las arterias si el corazón lo saca.',
    enCaso: {
      2: 'Bajo aunque el volumen extracelular suba: lo retenido se queda detrás del corazón.',
      13: 'Sube: el corazón sano saca el volumen de más y las arterias se llenan.',
    },
    aviso: 'Un error frecuente: «si sobra líquido, el riñón debería eliminarlo». En la insuficiencia el líquido sobra en las venas, el pulmón y los tejidos, pero las arterias están poco llenas porque el gasto es bajo: el riñón retiene.',
  },

  perfRenal: {
    queEs: 'La sangre que llega al riñón.',
    queHace: 'Baja cuando las arterias están poco llenas: los vasos del riñón se contraen. Entonces sube la renina y baja la filtración.',
  },

  tfg: {
    queEs: 'Tasa de filtración glomerular: cuánto plasma filtran los riñones por minuto.',
    queHace: 'Baja con poca perfusión renal, con la congestión de las venas del riñón y con la enfermedad renal. Si baja bastante, sube la creatinina.',
  },

  reabNa: {
    queEs: 'Sodio que el túbulo devuelve a la sangre.',
    queHace: 'Sube con la aldosterona, la angiotensina II y el simpático; los péptidos natriuréticos la frenan. Más reabsorción, menos sodio en la orina y más volumen.',
  },

  reabAgua: {
    queEs: 'Agua que el túbulo colector devuelve a la sangre cuando hay ADH.',
    queHace: 'Recupera agua sin solutos: diluye el plasma, concentra la orina y baja la diuresis.',
  },

  diuresis: {
    queEs: 'Cuánta orina se produce.',
    queHace: 'Baja con la ADH y cuando el riñón retiene sodio. En días, en la insuficiencia, se orina menos de lo que se bebe: es la retención.',
    aviso: 'En estado estable, si el cuerpo equilibra, sale tanta agua como entra: una diuresis «=» no dice que el riñón esté bien. Mira el volumen extracelular y la natremia. En el caso 3 no equilibra y la diuresis sigue en «↓».',
  },

  // ─────────────────────────── Salidas ───────────────────────────

  agua: {
    queEs: 'El agua de todo el cuerpo: dos tercios dentro de las células y un tercio fuera.',
    queHace: 'Sube con lo que se bebe y baja con la orina. Si sube más que el sodio, baja la natremia.',
  },

  sodio: {
    queEs: 'La cantidad de sodio del cuerpo. La mayor parte está fuera de las células.',
    queHace: 'Sube con la sal y baja con el sodio de la orina. Decide el volumen extracelular: los edemas.',
  },

  vec: {
    queEs: 'El líquido fuera de las células: el plasma y el líquido entre las células. En la vista, el edema de los tobillos.',
    queHace: 'Sigue sobre todo al sodio del cuerpo. En la insuficiencia sube con lo que retiene el riñón: llena el ventrículo y, cuando sobra, da edemas.',
    enCaso: {
      1: 'Aún no cambia: la congestión de minutos no es líquido ganado.',
      3: 'Muy alto: edemas marcados.',
    },
  },

  gc: {
    queEs: 'La sangre que saca el ventrículo por minuto. En la vista, la oleada que sale por la válvula aórtica y recorre la aorta. En el perfil hemodinámico, la perfusión: «frío» es el gasto bajo.',
    queHace: 'Sale de la frecuencia, la contractilidad y la precarga, y baja con la poscarga. Llena las arterias: si baja, el riñón y los barorreceptores reaccionan como si faltara volumen.',
    enCaso: {
      1: 'Muy bajo: es el daño.',
      4: 'Casi normal: el volumen de más lo ha recuperado.',
      5: 'Baja poco, pero pasa el corte y el perfil sale frío. Es un límite del simulador: en la clínica, en reposo, la FE conservada suele estar «húmeda y caliente».',
      6: 'Baja poco, pero pasa el corte y el perfil sale frío. Es un límite del simulador: en la clínica, en reposo, la FE conservada suele estar «húmeda y caliente».',
    },
    aviso: 'Un gasto bajo no se ve en la presión arterial: mira el caso 1.',
  },

  presionLlenado: {
    queEs: 'La presión en el ventrículo y la aurícula izquierdos al llenarse: la congestión del pulmón. En la vista, la aurícula, que crece y se tensa, y los alvéolos, que se mojan. En el perfil hemodinámico, «húmedo».',
    queHace:
      'La sube el ventrículo que se vacía mal (lo que no sale se queda dentro), el que no se deja llenar (la rigidez), la fibrilación y el volumen de más. Pasa hacia atrás al pulmón: falta el aire. Con poco volumen de más casi no sube; desde ahí, mucho.',
    enCaso: {
      1: 'Sube en minutos sin que cambie el volumen: húmedo y frío.',
      5: 'Muy alta con el ventrículo de tamaño normal: el problema es que no se deja llenar.',
      9: 'Muy alta: la fibrilación se suma a la rigidez.',
      15: 'Se queda en «=», cerca de húmedo.',
    },
    aviso: 'Un error frecuente es pensar que la congestión empieza con los síntomas. La presión de llenado sube días o semanas antes.',
  },

  presionVenosa: {
    queEs: 'La presión en las venas grandes: la congestión del resto del cuerpo. En la vista, la columna de la yugular.',
    queHace: 'Sube con la presión de llenado izquierda, que pasa por el pulmón al corazón derecho, y con el volumen extracelular. Congestiona el hígado, el riñón y las piernas.',
    enCaso: {
      2: 'Sube, pero menos que la presión de llenado: en días la congestión del cuerpo aún se está formando.',
      11: 'Muy alta: el volumen acumulado con la sal.',
    },
  },

  rvp: {
    queEs: 'Lo que cuesta que la sangre pase por las arterias pequeñas. En la vista, el calibre de las arterias.',
    queHace: 'La suben el simpático, la angiotensina II, la ADH y la hipertensión mantenida; la bajan los péptidos. En la insuficiencia sube para sostener la presión con un gasto bajo.',
    enCaso: {
      1: 'Sube: las arterias se cierran y la presión arterial se sostiene.',
      7: 'Normal: compara con la hipertensión (caso 5).',
    },
  },

  pas: {
    queEs: 'La presión máxima en las arterias, en cada latido.',
    queHace: 'Sube con el gasto (lo que sale en cada latido) y con la resistencia.',
  },

  pad: {
    queEs: 'La presión mínima en las arterias, entre latido y latido.',
    queHace: 'Sigue sobre todo a la resistencia de las arterias pequeñas.',
  },

  pam: {
    queEs: 'La presión media en las arterias: la que mueve la sangre por los órganos.',
    queHace: 'Sale del gasto por la resistencia. En la insuficiencia se sostiene porque la resistencia sube cuando cae el gasto.',
    enCaso: {
      1: 'Se queda en «=»: la resistencia sube lo que baja el gasto.',
      5: 'Alta: es la hipertensión.',
      7: 'Normal: el obstáculo está antes de las arterias.',
    },
    aviso: 'Un error frecuente es pensar que bajo gasto es presión baja. La vasoconstricción sostiene la presión, y la hipotensión es tardía: una presión normal no descarta un gasto bajo.',
  },

  // ─────────────────────────── Analítica ───────────────────────────

  ntprobnp: {
    queEs: 'Fragmento sin acción que el ventrículo libera junto con el BNP cuando se estira. Se mide en sangre.',
    queHace: 'Sigue a la presión de llenado y a los péptidos. Se elimina sobre todo por el riñón: sube también cuando baja la filtración.',
    enCaso: {
      5: 'Muy alto con la FEVI normal: insuficiencia con FE conservada.',
      14: 'Sube sin insuficiencia: la enfermedad renal.',
    },
    aviso: 'Un error frecuente: «NT-proBNP alto es insuficiencia cardíaca». Sube también con la enfermedad renal y con la fibrilación auricular, y algo con la edad. Antes de leerlo, mira la creatinina.',
  },

  fevi: {
    queEs: 'Fracción de eyección del ventrículo izquierdo: la parte de su volumen que saca en cada latido. Se mide con la ecografía. En la vista, la banda entre la línea continua y la ámbar.',
    queHace: 'Sigue a la contractilidad y baja algo con la poscarga. Por convenio, FE reducida hasta el 40 % y conservada desde el 50 %.',
    enCaso: {
      3: 'Muy baja: FE reducida.',
      5: 'Normal, con congestión: FE conservada.',
    },
    aviso: 'Un error frecuente: «FEVI normal es un corazón sano». La FEVI mide el vaciado, no el llenado: casi la mitad de las personas con insuficiencia cardíaca tienen la FEVI normal, con un ventrículo rígido.',
  },

  natremia: {
    queEs: 'La concentración de sodio en el plasma.',
    queHace: 'Baja si el agua sube más que el sodio. En la insuficiencia baja por dilución: la ADH no osmótica retiene agua.',
    enCaso: {
      3: 'Baja aunque el sodio del cuerpo esté al tope: sobra sodio y sobra más agua.',
    },
    aviso: 'Un error frecuente: «hiponatremia en la insuficiencia es falta de sodio». Sobra sodio y sobra más agua: es dilucional, por la ADH no osmótica.',
  },

  creatinina: {
    queEs: 'Producto del músculo que se elimina casi solo por filtración.',
    queHace: 'Sube cuando la filtración baja bastante: con la enfermedad renal y, en la insuficiencia, con el gasto bajo y con la congestión de las venas del riñón.',
    enCaso: {
      12: 'Muy alta: sobre todo por el riñón enfermo. Es casi la del caso 14.',
    },
    aviso: 'Un error frecuente: «la creatinina sube solo por el bajo gasto». En la insuficiencia descompensada pesa más la congestión de las venas del riñón. Límite del simulador: aquí las dos bajan la filtración, pero pesa más la poca perfusión.',
  },

  potasio: {
    queEs: 'El potasio en sangre.',
    queHace: 'Baja con la aldosterona y sube si cae mucho la filtración. Importa con los fármacos de la insuficiencia.',
    enCaso: {
      3: 'Sube aunque la aldosterona esté muy alta: la filtración ha caído mucho.',
      14: 'Sube: el riñón filtra menos.',
    },
  },

  sodioU: {
    queEs: 'La concentración de sodio en la orina.',
    queHace: 'Baja cuando el riñón retiene sodio y sube cuando lo excreta. Sirve para ver si un diurético hace efecto.',
    enCaso: {
      2: 'Baja: el riñón retiene.',
      11: '«↑↑», como en el caso 13: la sal sale. Lo que cambia es el sodio que ha tenido que acumular el cuerpo.',
      13: 'Muy alto: el corazón sano excreta la sal.',
    },
  },

  // ─────────────────────────── Tratamientos (fase IC6c) ───────────────────────────
  // Redactados por Opus 5.5 el 27 nov 2026 a partir de docs/insuficiencia-cardiaca/propuesta-ic6.md
  // (v0.2) y del modelo calibrado de la IC6b, y revisados por Fable 5.2 (W1–W48 de
  // docs/insuficiencia-cardiaca/revision-ic6b-fable.md, aprobada por Edu el 27 nov 2026 y aplicada
  // en la IC6d). Reglas de J23: «frena el remodelado que sigue al daño» y «devuelve parte de la
  // contractilidad perdida»; nunca «bloquea el daño». Las cifras de «En la consulta» tienen su
  // frase en `fuentesDeTextos`.

  arni: {
    queEs: 'Sacubitrilo con valsartán. El valsartán bloquea el receptor de la angiotensina II, como un ARA-II. El sacubitrilo inhibe la neprilisina, la enzima que degrada los péptidos natriuréticos.',
    queHace:
      'Hace lo que un ARA-II y algo más: con la neprilisina inhibida, los péptidos natriuréticos duran más y eliminan sodio, frenan la renina y dilatan. Frena el remodelado que sigue al daño. Es uno de los cuatro pilares de la insuficiencia con FE reducida y ocupa el lugar del IECA.',
    enCaso: {
      16: "Junto a los otros pilares, el sodio deja de acumularse. Los péptidos quedan algo más altos de lo que pide la congestión: el fármaco los protege.",
      17: "Sigue frenando el remodelado; con el asa de más, la renina y la angiotensina II vuelven a subir y él bloquea parte de lo que hacen.",
      18: "Con el daño a tope, junto a los otros pilares, frena el remodelado, pero la congestión sigue.",
      19: "Con los otros pilares y el asa. Lo que baja aquí la congestión es el asa.",
      21: "Solo, frena algo el remodelado y saca al sodio del tope, algo más que el IECA: los péptidos que protege eliminan sodio. La congestión sigue «↑↑».",
      22: "Péptidos más altos que con el IECA y NT-proBNP más bajo: la trampa del BNP.",
      26: "En horas no cambia nada de lo lento: el remodelado sigue como la partida.",
      30: "En la FE conservada no hay remodelado que frenar. Quita algo de volumen: la presión de llenado baja un poco y el gasto también.",
      36: "En el sano: suben algo los péptidos y baja algo el volumen.",
    },
    aviso:
      'Un error frecuente es leer que la insuficiencia empeora porque sube el BNP. La neprilisina degrada el BNP: con el ARNI el BNP sube por el fármaco. El NT-proBNP no es su sustrato y sigue a la congestión: es el que se mira. No se da con un IECA (los dos suben la bradicinina: angioedema) ni con un ARA-II (ya lleva uno). En la clínica la presión baja limita la dosis; en el simulador la presión se sostiene.',
    consulta:
      'Puede bajar la presión, sobre todo al empezar o al subir la dosis: mareo al levantarse de la camilla o del suelo. Levantarse despacio y terminar la sesión sin parar de golpe. Hinchazón de labios, lengua o cara: a urgencias. Si el paciente dice que le «ha subido el BNP», no es por fuerza un empeoramiento: mira la ficha.',
  },

  ieca: {
    queEs: 'Inhibidor de la enzima convertidora de angiotensina (enalapril, ramipril). En la insuficiencia con FE reducida, si no se da el ARNI.',
    queHace:
      'Se forma menos angiotensina II: baja la aldosterona, el riñón retiene menos sodio y las arterias se abren algo. Frena el remodelado que sigue al daño. En el simulador su efecto es pequeño: quita algo de volumen y casi no mueve la resistencia ni la presión.',
    enCaso: {
      21: "Solo, frena algo el remodelado y saca al sodio del tope por poco: la congestión sigue «↑↑». La angiotensina II queda más baja que con el ARA-II.",
      22: "En lugar del ARNI: los péptidos, más bajos; el NT-proBNP, algo más alto.",
      33: "Junto al antagonista y el riñón enfermo, el potasio llega a «↑↑». En el simulador el IECA no le suma: lo sube el antagonista.",
    },
    aviso:
      'En el simulador el IECA y el ARA-II hacen lo mismo; solo cambia la angiotensina II, que queda más baja con el IECA. La diferencia es pequeña: las dos flechas son «=». En la clínica la presión baja limita la dosis; en el simulador la presión se sostiene. Con el ARNI no se da: los dos suben la bradicinina y el riesgo de angioedema.',
    consulta:
      'Mareo al levantarse, sobre todo al empezar o al subir la dosis. Tos seca que no se va: es un efecto conocido y conviene que lo comente con su médico; no es motivo para dejarlo por su cuenta. Hinchazón de labios, lengua o cara: a urgencias.',
  },

  ara2: {
    queEs: 'Antagonista del receptor AT1 de la angiotensina II (candesartán, valsartán, losartán). Si no se toleran el IECA ni el ARNI.',
    queHace:
      'La angiotensina II se sigue formando, pero no actúa: no cierra las arterias ni estimula la aldosterona. Frena el remodelado que sigue al daño.',
    enCaso: {
      21: "Hace lo mismo que el IECA, pero la angiotensina II no baja: el bloqueo está en el receptor.",
    },
    aviso: 'En la clínica la angiotensina II sube con el ARA-II (la renina queda sin freno) y baja con el IECA. En el simulador solo se ve que queda más alta que con el IECA. El ARNI ya lleva un ARA-II: no se dan juntos.',
    consulta:
      'Como el IECA, sin la tos: mareo al levantarse, sobre todo al empezar o al subir la dosis.',
  },

  betabloqueante: {
    queEs: 'Los de la insuficiencia: bisoprolol, carvedilol, metoprolol de liberación prolongada y nebivolol. Se empiezan a dosis baja y se suben despacio.',
    queHace:
      'Bloquea el receptor β del corazón y del riñón: baja la frecuencia, la renina y, de entrada, la contractilidad. Mantenido durante meses, frena el remodelado que daba el simpático y devuelve parte de la contractilidad que el corazón dañado había perdido. En la fibrilación, frena la frecuencia del ventrículo.',
    enCaso: {
      16: "Junto a los otros pilares, frena el remodelado y devuelve parte de la contractilidad.",
      17: "La contractilidad es la del caso 16: lo que cambia aquí es el volumen, que el asa deja corto.",
      18: "Con el daño a tope devuelve parte de la contractilidad, que sigue «↓↓», y el gasto mejora. La congestión sigue.",
      19: "Con los otros pilares y el asa: sostiene el gasto mientras el asa quita líquido.",
      21: "Solo, ya saca al sodio del tope: frena el remodelado y devuelve parte de la contractilidad.",
      22: "Uno de los pilares en las dos primeras situaciones.",
      23: "Recién empezado, en minutos: baja la frecuencia y la contractilidad, y el gasto cae más que sin él.",
      24: "Mantenido: la contractilidad pasa de «↓↓» a «↓» y el remodelado baja.",
      25: "Empezado en la descompensación: resta gasto frente a las mismas horas sin tratar.",
      26: "En horas, resta algo de gasto y no cambia el remodelado.",
      30: "En la FE conservada no hay contractilidad que devolver.",
      34: "Frena la frecuencia de la fibrilación y devuelve contractilidad.",
      36: "En el sano, la contractilidad no mejora.",
    },
    aviso:
      'Un error frecuente es creer que está contraindicado en la insuficiencia cardíaca: con FE reducida es uno de los pilares. Lo que no se hace es empezarlo en plena descompensación; el que ya se tomaba no se retira si el paciente lo tolera. Límite del simulador: la rueda va de 0 a la dosis plena; no hay «empezar bajo y subir despacio».',
    consulta:
      'La frecuencia es más baja en reposo y sube menos con el esfuerzo: una frecuencia objetivo calculada con una fórmula queda demasiado alta. Dosificar con la escala de Borg y la frecuencia juntas, no con una sola. Las primeras semanas puede haber más cansancio; después mejora. No se deja de golpe: si el paciente lo ha dejado, que lo consulte.',
  },

  espironolactona: {
    queEs: 'Antagonista de mineralocorticoides (espironolactona, eplerenona): ocupa el receptor de la aldosterona.',
    queHace:
      'La aldosterona deja de retener sodio y de eliminar potasio en el colector. Fuera del riñón, limita la fibrosis: frena el remodelado que sigue al daño.',
    enCaso: {
      16: "Junto a los otros pilares, el potasio sube a «↑».",
      17: "El potasio sigue «↑»: el asa elimina algo y el antagonista lo retiene.",
      18: "Frena algo el remodelado. El potasio sube más que en el caso 16: el riñón filtra peor.",
      19: "Con el asa el potasio sube menos: el diurético lo elimina.",
      21: "Solo no saca al sodio del tope: sube el potasio y frena algo el remodelado.",
      22: "En las dos primeras situaciones: el potasio es el mismo con el ARNI que con el IECA.",
      26: "En horas no hace nada: su efecto sobre el potasio y el remodelado tarda.",
      30: "No cambia el ventrículo rígido. El potasio sube.",
      33: "Con el riñón enfermo, el potasio llega a «↑↑». Sin él, se queda en «↑».",
      36: "En el sano, sube el potasio.",
    },
    aviso:
      'Hay que medir el potasio, sobre todo con un IECA, un ARA-II o un ARNI y con el riñón que filtra poco. Límites del simulador: aquí solo se ven el potasio y el freno del remodelado; el sodio casi no cambia. El potasio sube solo en estado estable (en la clínica tarda días o semanas) y el IECA no le suma.',
    consulta:
      'Sube el potasio: debilidad muscular o palpitaciones nuevas son motivo para avisar al médico, sobre todo en días de vómitos, diarrea o poca ingesta. La espironolactona puede dar aumento o dolor de las mamas en los hombres (en un ensayo, a 1 de cada 10); con la eplerenona es mucho menos frecuente.',
  },

  isglt2: {
    queEs: 'Inhibidor del cotransportador de sodio y glucosa del túbulo proximal (dapagliflozina, empagliflozina). Sirve también sin diabetes.',
    queHace: 'Elimina algo de sodio sin activar las neurohormonas y frena el remodelado que sigue al daño. Cómo protege el corazón no está claro.',
    enCaso: {
      16: "Junto a los otros pilares: elimina algo de sodio y frena algo el remodelado. Solo hace poco (caso 21).",
      17: "Su pequeña natriuresis se suma a la del asa.",
      18: "Frena algo el remodelado; no basta para quitar la congestión.",
      19: "Su pequeña natriuresis se suma a la del asa.",
      21: "Solo no saca al sodio del tope: frena algo el remodelado.",
      22: "Uno de los pilares de las dos primeras situaciones.",
      26: "En horas no cambia nada.",
      30: "Aquí no hay remodelado que frenar: casi no cambia nada (caso 32).",
      32: "En la FE conservada apenas cambia la presión de llenado: es un límite del simulador.",
      36: "En el sano no cambia casi nada.",
    },
    aviso:
      'En los ensayos reduce los ingresos con la FE reducida y con la conservada, y no se sabe bien por qué. Límite del simulador: solo tiene una natriuresis pequeña y el freno del remodelado, así que hace menos que en la clínica; en la FE conservada, casi nada (caso 32).',
    consulta:
      'Se orina algo más. Son más frecuentes las infecciones genitales y de orina: escozor o picor se consultan. Puede bajar algo la presión: levantarse despacio.',
  },

  diureticoAsa: {
    queEs: 'Furosemida o torasemida por boca, a diario.',
    queHace:
      'Bloquea la reabsorción de sodio en el asa de Henle: sale sodio y agua, baja el volumen y, con él, la presión de llenado. No mejora el ventrículo: ni frena el remodelado ni devuelve contractilidad.',
    enCaso: {
      17: "Con los pilares seca de más: presión de llenado «=» y el gasto cae.",
      19: "A media dosis, con los pilares: baja la congestión de «↑↑» a «↑». El gasto baja algo.",
      20: "Solo no saca al sodio del tope: resistencia al diurético.",
      29: "De más en un corazón compensado: seco y frío.",
      31: "En la FE conservada baja la congestión, pero también la precarga y el gasto.",
      37: "En el sano bajan el volumen y el potasio.",
    },
    aviso:
      'Un error frecuente es pensar que el diurético mejora el pronóstico como los pilares. Alivia la congestión; su efecto sobre la supervivencia no está claro. Con más de la cuenta seca de más: el gasto cae y el riñón responde con renina y angiotensina II, que también remodelan (caso 29). Cuando entran los pilares, el diurético se baja.',
    consulta:
      'Pesarse cada día, a la misma hora: el peso empieza a subir días antes de un ingreso, y una subida de varios días se consulta aunque no haya más ahogo. Preguntar por los tobillos y por cuántas almohadas usa. Organizar la sesión contando con las ganas de orinar tras la toma. Mareo al levantarse y calambres: pueden indicar que sobra diurético o falta potasio.',
  },

  tiazida: {
    queEs: 'Diurético tiazídico. En la insuficiencia se añade al asa cuando no basta (bloqueo secuencial de la nefrona).',
    queHace:
      'Bloquea la reabsorción de sodio en el túbulo distal, el tramo que recupera lo que el asa deja pasar. Junto al asa, el sodio sale aunque el asa sola no baste. Baja el potasio y la natremia.',
    enCaso: {
      20: "Añadida al asa, el sodio sale del tope; bajan la natremia y el potasio.",
    },
    aviso: 'Se usa poco tiempo y midiendo el potasio y la natremia.',
    consulta:
      'Añadida al asa se usa pocos días y con analíticas. Calambres, debilidad, mucha sed o confusión: avisar al médico. Mareo al levantarse.',
  },

  asaIntravenosa: {
    queEs: 'Furosemida por vena en la descompensación aguda.',
    queHace:
      'En unas horas sale mucha orina, poco concentrada: bajan el volumen extracelular y la presión de llenado. Se pierde potasio. Solo actúa en «Horas».',
    enCaso: {
      27: "En horas: mucha orina, baja el volumen y la presión de llenado. Se pierde potasio.",
      28: "Quita volumen mientras la nitroglicerina baja la precarga: juntas bajan la presión de llenado mucho más que cada una.",
      40: "Desde el tope: sale sodio, pero la presión de llenado no se mueve.",
    },
    aviso:
      'Límites del simulador. Desde el tope de la escala (la partida «Estado estable» de un corazón descompensado) no distingue cuánto líquido sobra y el diurético no se ve: pruébalo desde la descompensación reciente. Y no ve que, en los primeros minutos, la furosemida por vena cierra las arterias y empeora algo la bomba.',
    consulta:
      'Es tratamiento de hospital. En la planta, la movilización empieza pronto y con cuidado: el paciente orina mucho, puede marearse al ponerse de pie y lleva vías o sonda. Tomar la presión antes de levantarlo.',
  },

  nitroglicerina: {
    queEs: 'Vasodilatador por vena en la descompensación aguda.',
    queHace:
      'Dilata sobre todo las venas: el ventrículo se llena menos y la presión de llenado baja más que con el diurético en las mismas horas. A dosis altas dilata también las arteriolas: al ventrículo débil le cuesta menos vaciarse y el gasto se mantiene aunque se llene menos. Solo actúa en «Horas».',
    enCaso: {
      28: "Con el asa, la presión de llenado baja de «↑↑» a «↑»; la presión arterial se sostiene.",
      39: "Sin congestión: baja la precarga y el gasto.",
    },
    aviso:
      'Se usa mucho en la insuficiencia aguda con poca evidencia: está en el simulador porque enseña la precarga y la poscarga, no porque sea un pilar. En la clínica la presión baja limita la dosis; en el simulador la presión se sostiene.',
    consulta:
      'Es tratamiento de hospital. Baja la presión y da dolor de cabeza: mientras está puesta, sentar o levantar al paciente despacio, con la presión tomada y de acuerdo con enfermería.',
  },

  // ─────────────────────────── Ejercicio (IC7c) ───────────────────────────
  // Redactados por Opus 5.5 el 27 nov 2026 a partir de docs/insuficiencia-cardiaca/propuesta-ic7.md v0.2
  // (lecciones, errores IC-E19–E25, «En la consulta de fisioterapia» y límites) y revisados por Fable 5.2
  // (Z1–Z18 de docs/insuficiencia-cardiaca/revision-ic7b-fable.md, aprobada por Edu el 27 nov 2026 y
  // aplicada en la IC7d). Reglas: «es más baja», no «sube menos» (X9); lo que es límite se llama límite.
  // Las cifras de «En la consulta» tienen su frase en `fuentesDeTextos`.

  sesionAerobica: {
    queEs: 'Una sesión de ejercicio dinámico con grandes grupos musculares: andar rápido, bicicleta o nadar. La rueda es la intensidad: moderada a media rueda, vigorosa al final. El selector elige el momento: antes, durante o al terminar.',
    queHace:
      'Durante el esfuerzo la frecuencia sube, el ventrículo se contrae más y vuelve más sangre al corazón: el gasto sube. El músculo que trabaja se dilata (la resistencia baja) y el riñón recibe menos sangre. En el corazón sano la presión de llenado no se mueve; en el que falla sube, y más en el ventrículo rígido, que se vuelve aún más rígido con el esfuerzo: es la disnea de esfuerzo. Al terminar, la presión queda un rato por debajo de la de reposo.',
    enCaso: {
      41: 'El corazón sano: frecuencia y gasto «↑↑», contractilidad «↑» y la presión de llenado en «=». Es la referencia de los casos 42 a 44.',
      42: 'La misma sesión que el caso 41: la contractilidad sube la mitad (queda poca reserva) y el gasto sube menos. La presión de llenado, ya alta, pasa a «↑↑».',
      43: 'El ventrículo rígido no se llena más, pero la presión de llenado sube mucho más que en el sano. El gasto sube, y por eso el perfil pasa a «caliente».',
      44: 'En reposo, la presión de llenado está en «=». Con la sesión sube más que en el sano: la FE conservada que solo se ve al moverse.',
      45: 'El gasto sigue por debajo del de una persona sana en reposo («↓») y la sistólica casi no sube, mientras el simpático se dispara: salen los dos avisos. Este paciente no debería estar haciendo la sesión.',
      46: 'La presión responde y el gasto sube, pero el paciente sigue descompensado por la sal: sale el aviso de sesión no indicada.',
      47: 'Al terminar: la sistólica, la media y la resistencia quedan por debajo de las de reposo. Vuelta a la calma.',
      50: 'Entrenado, la misma sesión le cuesta menos: la frecuencia es mucho más baja que en el caso 42 y el simpático y la presión de llenado, algo más bajos.',
      52: 'Con el betabloqueante la frecuencia es más baja durante la sesión, aunque sube lo mismo desde el reposo; la contractilidad sube menos. La sistólica y el gasto sí suben.',
      53: 'El sano a tope: el gasto casi al máximo y la presión de llenado en «=». El corazón sano se llena deprisa sin congestionarse.',
      55: 'La estenosis aórtica grave con síntomas: sale el aviso. Lo que dibuja la sesión (el gasto sube como en un corazón sano) no es fiable: el modelo no tiene el obstáculo fijo de la válvula.',
    },
    aviso:
      'Un error frecuente es pensar que lo importante es que la presión no suba demasiado. En la insuficiencia, la alarma es que la sistólica no suba con el esfuerzo; si baja por debajo de la de reposo, se para. Otro: «al acabar, se para y ya está»; al terminar la presión baja, y con vasodilatadores puede bajar más. Límites del simulador: la sesión no tiene escala (parte del estado estable) y no cambia el sodio ni el agua; las flechas comparan con una persona sana en reposo, así que durante la sesión el gasto sale alto en casi todos: lo que se compara es cuánto, con el caso 41; la sistólica no llega a bajar en ningún caso (enseña «no sube», no «cae»); con betabloqueante baja toda la curva de la frecuencia, cuando en la clínica además se recorta la subida; no ve la isquemia, las arritmias ni la fibrilación rápida sin controlar; y en la estenosis aórtica dibuja una respuesta de corazón sano que no es real.',
    consulta:
      'Con betabloqueante, frecuencia y esfuerzo percibido (Borg) juntos: la frecuencia es más baja en reposo y en el esfuerzo, y una frecuencia objetivo sacada de una fórmula queda demasiado alta. El Borg solo tampoco basta: en un estudio pequeño hubo pacientes con caída de la sistólica o cambios del ST con un Borg bajo. La respuesta de la sistólica al esfuerzo tiene valor pronóstico en la insuficiencia, con o sin betabloqueante. Que baje por debajo de la de antes de empezar es un signo de riesgo en cualquier prueba de esfuerzo: se para la sesión y se avisa. Cuándo no: el paciente descompensado y la estenosis aórtica grave con síntomas, en la que la prueba de esfuerzo está contraindicada. En la FE conservada la incompetencia cronotrópica es frecuente y se asocia con peor capacidad; en un ensayo, retirar el betabloqueante a esos pacientes subió el VO₂ pico 2,1 mL/kg/min. Es una decisión del médico, no de la sesión: si la frecuencia apenas sube y el paciente se agota pronto, se le cuenta.',
  },

  entrenoAerobico: {
    queEs: 'Un programa de ejercicio aeróbico regular durante meses, como la rehabilitación cardíaca. La rueda va de sedentario a entrenado. Solo se ve en estado estable.',
    queHace:
      'El músculo usa mejor el oxígeno y la capacidad sube. Baja el exceso de simpático, también el que el músculo enfermo provoca al moverse (ergorreflejo): la misma sesión cuesta menos. En reposo el corazón late más despacio y saca más en cada latido: el gasto no cambia. En la FE reducida frena algo el remodelado; en la conservada la mejora es del músculo, no del corazón. No descongestiona.',
    enCaso: {
      48: 'El músculo pasa de estar por debajo de lo normal a «↑↑» y la capacidad, de «↓» a «↑», con la contractilidad casi igual. El remodelado y el NT-proBNP bajan muy poco, sin cambiar de flecha: el corazón cambia poco.',
      49: 'La capacidad sube por el músculo, algo menos que en el caso 48, y sigue por debajo de lo normal («↓»): la rigidez y la presión de llenado no cambian.',
      50: 'El entrenamiento del caso 48, en la sesión del caso 42: la misma sesión se hace con menos frecuencia y algo menos de simpático.',
      51: 'En el sano: bradicardia de reposo y más capacidad; el gasto, la presión de llenado y el sodio no cambian.',
      54: 'Con la sal, la capacidad sube, pero el sodio y la congestión siguen en «↑↑»: el entrenamiento no compensa la sal. Sale el aviso: a este paciente no se le empieza un programa hasta tratar la congestión.',
    },
    aviso:
      'Un error frecuente: «si el corazón no mejora, el entrenamiento no sirve». La capacidad sube por el músculo aunque la FEVI apenas cambie (casos 48 y 49). Otro: «la rehabilitación descongestiona»; la congestión se trata con los fármacos y quitando sal (caso 54). Y otro: «el paciente con insuficiencia no debe hacer esfuerzo»; el estable entrena con beneficio. Límites del simulador: la rueda es «sedentario → entrenado», sin semanas, intensidad del programa ni intervalos; solo se ve en estado estable; no tiene el entrenamiento de fuerza; y en el paciente descompensado dibuja una mejora que no vale (sale el aviso).',
    consulta:
      'El candidato es el paciente estable. Tras un programa de entrenamiento, el VO₂ pico sube unos 3 mL/kg/min en la FE reducida y 2,3 en la conservada, y la marcha de 6 minutos, unos 37 y 35 m. Otro metaanálisis de la FE conservada lo cuenta como un 17 % de mejora del VO₂ pico respecto al inicio. La fracción de eyección sube unos 2,6 puntos de media en la FE reducida (puntos de fracción de eyección, no un 2,6 % más); en la conservada mejora la función diastólica, no la FEVI ni el NT-proBNP. Menos ingresos por cualquier causa el primer año: hay que tratar a 14 pacientes para evitar uno; la mortalidad a corto plazo apenas cambia. En HF-ACTION, el mayor ensayo (36 sesiones supervisadas y después ejercicio en casa), el resultado principal no fue significativo; al ajustar por los factores de pronóstico, hubo una reducción modesta de muerte o ingreso. La adherencia cae: de 95 minutos a la semana (meses 4–6) a 74 (meses 10–12); la sesión supervisada es el principio, no el programa. En los ensayos de la FE conservada (174 pacientes entrenados, 3222 horas de entrenamiento) no hubo ninguna muerte atribuible al ejercicio.',
  },

  musculo: {
    queEs: 'Lo bien que el músculo esquelético usa el oxígeno: fibras oxidativas, mitocondrias y capilares. Por debajo de lo normal, el músculo de la insuficiencia o del mayor; por encima, el entrenado.',
    queHace:
      'Es la otra mitad de la capacidad: el corazón trae el oxígeno y el músculo lo usa. El de la insuficiencia pierde fibras oxidativas por el ambiente hormonal, la edad y el desuso: quien puede menos se mueve menos y pierde más músculo. Durante el esfuerzo, además, el músculo enfermo manda más señal al tronco cerebral (ergorreflejo) y el mismo esfuerzo activa más el simpático. El entrenamiento rompe el círculo y devuelve el reflejo a lo normal.',
    enCaso: {
      42: 'El músculo de este paciente está por debajo de lo normal: en la misma sesión, el simpático queda más alto que en el sano.',
      48: 'Entrenado, el músculo pasa a «↑↑»: es lo que más sube la capacidad.',
      49: 'En la FE conservada el músculo parte más bajo (la edad y el desuso) y el entrenamiento lo sube.',
      50: 'El músculo entrenado ya no manda señal de más durante la sesión: el simpático queda algo más bajo que en el caso 42.',
    },
    aviso:
      'Es la «hipótesis del músculo»: la fatiga y la disnea no salen solo del corazón. Límites del simulador: el ergorreflejo solo sube el simpático (el modelo no tiene la ventilación) y solo cuenta el músculo enfermo: el entrenado se comporta como el sano; el músculo es un rasgo de reposo y no cambia durante la sesión. Respaldo débil: que el simpático y la capacidad baja mermen el músculo es una lectura del modelo, no una medida.',
  },

  capacidad: {
    queEs: 'El esfuerzo máximo que se puede hacer: lo que mide la prueba de esfuerzo con gases (el VO₂ pico) y, de forma indirecta, la marcha de 6 minutos.',
    queHace:
      'Sale del corazón, que aporta el oxígeno (la contractilidad), del ventrículo rígido, que no deja subir el gasto, y del músculo, que lo usa. Es un rasgo del paciente en reposo: no cambia durante la sesión, y el entrenamiento la sube.',
    enCaso: {
      48: 'Sube de «↓» a «↑» con la contractilidad casi igual: la mejora es del músculo.',
      49: 'Sube, algo menos que en el caso 48, y sigue por debajo de lo normal («↓»): el ventrículo rígido limita el gasto.',
      51: 'En el sano entrenado, «↑».',
    },
    aviso:
      'Un error frecuente: «con la FEVI baja, la capacidad es baja». La función del ventrículo en reposo no predice la tolerancia al esfuerzo: la capacidad se mide (prueba de esfuerzo, marcha de 6 minutos), no se adivina con la ecografía (caso 48). Límites del simulador: es una flecha, no mL/kg/min; no cambia con los fármacos salvo por la contractilidad y el remodelado; y no ve la frecuencia: ni su reserva (la incompetencia cronotrópica de la FE conservada) ni la fibrilación rápida, que en el simulador no la baja.',
  },
};
