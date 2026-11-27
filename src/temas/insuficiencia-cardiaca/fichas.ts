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
      5: 'Pared gruesa y rígida, ventrículo de tamaño normal y FEVI normal. La presión de llenado y el NT-proBNP están muy altos. El gasto baja poco, pero el perfil sale frío.',
      6: 'Con la edad, la rigidez se suma: la misma lección con menos hipertensión.',
      9: 'Prepara el ventrículo rígido sobre el que la fibrilación dispara la presión de llenado.',
    },
    aviso: 'Hipertensión y estenosis aórtica sobrecargan el ventrículo de la misma forma (tiene que apretar más) y las dos lo vuelven rígido. Pero la estenosis no sube la presión arterial: el obstáculo está antes de las arterias. Compara los casos 5 y 7.',
  },

  estenosisAortica: {
    queEs: 'La válvula aórtica se estrecha y no se abre del todo. En la vista, los velos se abren menos y el chorro es estrecho.',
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
    queEs: 'La sangre que saca el ventrículo por minuto. En la vista, el chorro de la válvula aórtica. En el perfil hemodinámico, la perfusión: «frío» es el gasto bajo.',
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
    queEs: 'La presión en el ventrículo y la aurícula izquierdos al llenarse: la congestión del pulmón. En la vista, la aurícula que se tensa y los alvéolos que se mojan. En el perfil hemodinámico, «húmedo».',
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
};
