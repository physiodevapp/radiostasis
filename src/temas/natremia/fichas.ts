import type { Fichas } from '../fichas';

/**
 * Fichas del tema de natremia (fase N5).
 *
 * TEXTOS PROVISIONALES: redactados por Opus 5.5 el 24 nov 2026 a partir de
 * docs/natremia/propuesta-modelo.md (notas de los casos y «Errores frecuentes y
 * matices» N1–N8), de la revisión de Fable de la D9 y de lo que muestra el
 * modelo calibrado. Sin cifras en mmol/L: el modelo no las da. Reglas de Fable
 * (docs/natremia/revision-d9-fable.md, apartado 1): no decir que la sed responde
 * antes o más que la ADH, ni que la angiotensina II da sed.
 * Revisados por Fable 5.2 (docs/natremia/revision-n5-fable.md); sus cambios T1–T42
 * y las decisiones P1–P7 se aplicaron el 25 nov 2026. Las fuentes de algunos textos
 * están en `fuentesDeTextos` (src/fisiologia/bibliografia.ts).
 */
export const fichas: Fichas = {
  // ─────────────────────────── Causas ───────────────────────────

  accesoAgua: {
    queEs: 'Si la persona puede beber cuando tiene sed. Hacia la izquierda, cada vez menos agua a su alcance: una persona encamada, un lactante, alguien que no puede tragar o que está perdido sin agua.',
    queHace:
      'Sin beber se sigue perdiendo agua por la piel, la respiración y la orina. Falta agua, no sodio: la natremia sube y el agua sale de las células. El volumen extracelular baja poco, porque solo un tercio del agua perdida era suya.',
    enCaso: {
      10: 'Sin agua, la natremia y la osmolaridad suben mucho. La ADH y la sed están muy altas y la orina sale escasa y muy concentrada. Míralo en «Días»: la célula del cerebro está encogida y el volumen extracelular baja poco.',
      11: 'Con la mitad de acceso al agua, la persona mayor bebe menos de lo que necesita. Para la misma osmolaridad nota menos sed. La natremia sube mucho.',
    },
    aviso: 'Deshidratación es falta de agua. No es lo mismo que la falta de volumen de los vómitos o la diarrea, donde se pierde sodio con su agua.',
  },

  polidipsia: {
    queEs: 'Beber mucho más de lo que pide la sed. Se ve en algunos trastornos psiquiátricos y en quien se obliga a beber mucho.',
    queHace:
      'Entra más agua de la normal. Un riñón sano la elimina con una orina muy diluida y abundante, así que la natremia baja poco. Solo baja mucho si además se comen muy pocos solutos o si algo impide eliminar el agua.',
    enCaso: {
      4: 'Entra mucha agua y sale una orina abundante y muy diluida. La ADH y la sed están frenadas. La natremia baja poco.',
      5: 'Con muy pocos solutos en la dieta, el riñón no puede eliminar toda el agua que entra: la natremia baja mucho.',
    },
  },

  sal: {
    queEs: 'Cuánta sal (cloruro sódico) se toma con la dieta. Hacia la izquierda, dieta baja en sal.',
    queHace:
      'La sal aumenta el sodio del cuerpo. Al concentrar el plasma da sed y se bebe: el agua acompaña al sodio y lo que crece es el volumen extracelular, no la natremia. Al revés, con poca sal el riñón conserva el sodio: suben la renina y la aldosterona.',
    enCaso: {
      12: 'Suben el sodio del cuerpo y el volumen extracelular. El sodio urinario sube mucho: en estado estable se orina el sodio que se come. La natremia queda casi igual.',
      13: 'Con poca sal suben la renina y la aldosterona y baja el sodio urinario. La natremia no cambia.',
    },
  },

  adhAutonoma: {
    queEs:
      'ADH que se segrega sin relación con la osmolaridad. Hacia la derecha, de más: síndrome de secreción inadecuada de ADH o SIADH (por fármacos, tumores, enfermedades del pulmón o del cerebro). Hacia la izquierda, de menos: diabetes insípida central.',
    queHace:
      'Con SIADH el riñón retiene agua, no sodio: la natremia baja y la orina sale concentrada cuando debería salir diluida. Con diabetes insípida central se orina mucho y muy diluido; mientras haya agua a mano, la sed compensa.',
    enCaso: {
      1: 'La ADH está al máximo aunque la osmolaridad sea baja. Sobra agua: la natremia baja mucho aunque el sodio del cuerpo baje poco, y no hay edemas.',
      2: 'Sin ADH se orina mucho y muy diluido. La sed compensa: la natremia sube poco mientras se pueda beber.',
    },
    aviso:
      'En el SIADH la ADH no tiene por qué estar muy alta: lo anormal es que no se frene con la osmolaridad baja. Una ADH «normal» con la natremia baja ya es inadecuada.',
  },

  diNefrogenica: {
    queEs: 'El riñón no responde a la ADH. Puede deberse al litio, al calcio alto en sangre o a una causa genética.',
    queHace:
      'Aunque la ADH esté alta, el colector no recupera agua: se orina mucho y muy diluido. La sed compensa mientras haya agua a mano. Sin agua, la natremia sube igual que en la diabetes insípida central.',
    enCaso: {
      3: 'Mucha orina muy diluida y mucha sed, como en la central. La diferencia es la ADH, que aquí sube: el riñón no le responde.',
    },
    aviso: 'La frecuencia depende de la causa: la genética es rara; con litio no es rara.',
  },

  perdidasDigestivas: {
    queEs: 'Vómitos o diarrea que duran. Las dos pierden agua y sodio a la vez.',
    queHace:
      'Se pierde sodio con su agua: se vacía el extracelular y falta volumen. El líquido perdido lleva menos sodio que el plasma, así que por sí solo no baja la natremia. La baja el agua que se bebe y que la ADH retiene, porque con poco volumen la ADH sube aunque la osmolaridad sea baja.',
    enCaso: {
      6: 'Bajan el sodio del cuerpo y el volumen extracelular. El riñón retiene sodio: renina y aldosterona altas, sodio urinario muy bajo. La natremia baja porque se bebe y la ADH retiene el agua.',
    },
    aviso:
      'La natremia solo baja con pérdidas grandes. Hasta cerca del máximo del mando verás solo al riñón reteniendo sodio: renina y aldosterona altas y sodio urinario bajo. Al final, el riñón ya no puede retener más y cada pérdida de más baja el sodio del cuerpo. Vómitos y diarrea difieren en lo que el modelo no ve: el equilibrio ácido-base y, con vómitos, un sodio urinario que puede salir alto.',
  },

  icCirrosis: {
    queEs:
      'Dos enfermedades con el mismo efecto sobre el riñón. En la insuficiencia cardíaca el gasto del corazón es bajo. En la cirrosis las arterias se dilatan. En las dos, las arterias quedan poco llenas.',
    queHace:
      'Baja el volumen circulante efectivo aunque sobre líquido. El riñón «cree» que falta volumen: retiene sodio y, más aún, agua. Hay edemas y, a la vez, la natremia baja.',
    enCaso: {
      7: 'Sobran agua y sodio, pero el volumen circulante efectivo baja. Renina y aldosterona muy altas, sodio urinario muy bajo y ADH alta. Es un paciente descompensado: el agua y el sodio siguen subiendo hasta el tope.',
    },
    aviso: 'Un error frecuente es pensar que, si sobra líquido, el riñón debería eliminarlo. Lo que el riñón mide es lo llenas que están las arterias, no el líquido total.',
  },

  suprarrenal: {
    queEs: 'La corteza suprarrenal no fabrica aldosterona ni cortisol (enfermedad de Addison).',
    queHace:
      'Sin aldosterona el riñón pierde sodio aunque falte volumen, y retiene potasio. Sin cortisol, además, la ADH sube. Falta volumen y la natremia baja.',
    enCaso: {
      8: 'La renina sube mucho y la aldosterona baja mucho: el fallo está en la suprarrenal. El sodio urinario no baja como debería y el potasio sube.',
    },
    aviso: 'Es típico el apetito por la sal. La sed, en cambio, no destaca.',
  },

  hiperglucemia: {
    queEs: 'Glucosa alta en sangre, como en la diabetes descompensada.',
    queHace:
      'Sin insulina la glucosa se queda fuera de las células y saca agua de ellas: la natremia se diluye y baja, pero la osmolaridad sube. Si se mantiene, la orina arrastra glucosa y mucha agua, y el cuerpo pierde agua.',
    enCaso: {
      9: 'Sodio bajo con osmolaridad alta. La orina arrastra agua y el agua del cuerpo baja. En «Minutos» la célula del cerebro está encogida.',
    },
    aviso:
      'No lo confundas con la pseudohiponatremia: un sodio bajo falso, por muchos lípidos o proteínas en sangre. Ahí la osmolaridad medida es normal. Sin insulina el potasio sale de las células: en sangre puede estar normal o alto aunque falte en el cuerpo. El modelo no lo ve.',
  },

  edad: {
    queEs: 'Los años que tiene la persona.',
    queHace: 'Con los años se nota menos la sed y el riñón concentra peor la orina. Sola no mueve la natremia, pero agrava la falta de agua.',
    enCaso: {
      11: 'Con la misma falta de agua, la natremia sube más que en una persona joven: bebe menos y concentra peor la orina.',
      14: 'Sola no mueve nada: es un control.',
    },
  },

  dietaSolutos: {
    queEs: 'Comer muy poco, sobre todo pocas proteínas. Por ejemplo, vivir de té con tostadas o de cerveza.',
    queHace:
      'El riñón no elimina agua pura: cada litro de orina necesita un mínimo de solutos. Con pocos solutos al día solo puede eliminar unos pocos litros, aunque la orina esté muy diluida. Si se bebe más, el agua se queda y la natremia baja. Sola no mueve nada: gira también la polidipsia.',
    enCaso: {
      5: 'Con mucha bebida, la orina es muy diluida pero no aumenta: falta soluto para eliminar el agua. La natremia baja mucho.',
    },
  },

  // ─────────────────────────── Mecanismos ───────────────────────────

  osmP: {
    queEs:
      'La concentración de los solutos que mueven agua entre las células y el plasma (tonicidad). Sobre todo el sodio y, si está alta, la glucosa. La leen unos sensores del hipotálamo.',
    queHace:
      'Cuando sube, el agua sale de las células, se libera ADH y aparece la sed. Cuando baja, el agua entra en las células y se frena la ADH.',
    enCaso: {
      9: 'Sube aunque el sodio baje: la glucosa también cuenta.',
    },
    aviso: 'La urea cuenta en la osmolaridad que mide el laboratorio, pero no mueve agua entre compartimentos: no es tonicidad.',
  },

  adh: {
    queEs: 'Hormona antidiurética (vasopresina). La libera la hipófisis cuando sube la osmolaridad o cuando falta mucho volumen.',
    queHace:
      'Pone acuaporinas en el colector del riñón: se recupera agua, la orina se concentra y baja la diuresis. Con la osmolaridad baja debería estar frenada.',
    enCaso: {
      1: 'Al máximo con la osmolaridad baja: es inadecuada. Esa es la idea central del SIADH.',
      6: 'Sube aunque la osmolaridad sea baja: con poco volumen manda el volumen.',
      7: 'Sube por el poco volumen circulante efectivo, aunque la osmolaridad sea baja.',
      37: 'Sube con el esfuerzo aunque la osmolaridad no cambie: es un estímulo no osmótico. Se orina poco.',
      38: 'Ni alta ni frenada: con la osmolaridad baja tendría que estar frenada, como en el caso 39. Por eso el riñón no elimina el agua de más.',
      39: 'Sin prueba, con el agua de más la ADH se frena y se orina más y diluido: es la respuesta adecuada.',
      47: 'En una ultra la ADH del esfuerzo sí sale alta aunque la natremia esté baja, y se orina muy poco.',
    },
    aviso: 'Un error frecuente es pensar que solo responde a la osmolaridad. Una pérdida importante de volumen la libera aunque la osmolaridad sea baja, y un esfuerzo largo también. En la clínica se mide la copeptina, que sale con ella.',
    animacion: 'adh',
  },

  sed: {
    queEs: 'Las ganas de beber. Nace en el hipotálamo.',
    queHace:
      'Aparece cuando sube la osmolaridad y cuando falta volumen circulante. Es la defensa que más pesa contra la subida de la natremia: mientras se pueda beber, apenas sube. Con la osmolaridad baja se frena.',
    enCaso: {
      2: 'Muy alta: compensa la orina abundante. Mientras haya agua, la natremia sube poco.',
      7: 'Sube porque falta volumen circulante.',
    },
    aviso: 'En la persona mayor, la misma osmolaridad da menos sed: bebe menos de lo que necesita. Su flecha de la sed puede salir alta igualmente, porque su osmolaridad sube más.',
  },

  reabAgua: {
    queEs: 'Agua que el túbulo colector devuelve a la sangre cuando hay ADH. Es la parte que el cuerpo regula.',
    queHace: 'Recupera agua sin solutos: diluye el plasma, concentra la orina y baja la diuresis. Si el agua retenida se acumula, el colector «escapa»: recupera menos aunque la ADH siga alta.',
  },

  diuresis: {
    queEs: 'Cuánta orina se produce.',
    queHace: 'Saca agua del cuerpo. Baja con la ADH y sube con lo que se bebe, con la glucosa en la orina y con la diabetes insípida.',
    aviso: 'En estado estable sale tanta agua como entra. Si no hay otras pérdidas, se orina lo que se bebe. Por eso la cantidad de orina no dice si el riñón maneja bien el agua: hay que mirar su concentración.',
  },

  vce: {
    queEs: 'Lo llenas que están las arterias. Es lo que «ven» los barorreceptores y el riñón.',
    queHace:
      'Cuando baja, se activan la renina, la aldosterona y el simpático, sube la ADH y aparece la sed: el riñón retiene sodio y agua. Normalmente sigue al volumen extracelular, pero no siempre.',
    enCaso: {
      7: 'Baja aunque sobre líquido: el líquido se acumula fuera de las arterias (venas, edemas, ascitis) y las arterias están poco llenas.',
      6: 'Baja porque se vacía el extracelular.',
    },
    aviso: 'Volumen extracelular y volumen circulante efectivo no son lo mismo. En la insuficiencia cardíaca y en la cirrosis el primero sobra y el segundo falta.',
  },

  renina: {
    queEs: 'Enzima del riñón que pone en marcha el sistema renina-angiotensina-aldosterona.',
    queHace: 'Se libera cuando baja el volumen circulante efectivo o pasa poca sal por el final del túbulo (mácula densa). Pone en marcha la formación de angiotensina II, que estimula la aldosterona.',
    enCaso: {
      8: 'Muy alta porque falta volumen. Con la aldosterona muy baja, delata que el fallo está en la suprarrenal.',
    },
    animacion: 'renina',
  },

  angII: {
    queEs: 'Hormona que se forma en la sangre cuando actúa la renina. Sale del angiotensinógeno, una proteína del hígado.',
    queHace: 'Contrae las arteriolas, estimula la aldosterona y hace reabsorber más sodio en el túbulo proximal. En animales estimula también la sed; en personas, poco.',
  },

  aldo: {
    queEs: 'Hormona de la corteza suprarrenal. La estimulan la angiotensina II y el potasio alto.',
    queHace: 'Hace reabsorber sodio en el túbulo distal y el colector, y perder potasio. Tarda de horas a días.',
    enCaso: {
      8: 'Muy baja: la suprarrenal no la fabrica aunque la renina esté muy alta. Por eso se pierde sodio y sube el potasio.',
    },
    animacion: 'aldosterona',
  },

  mineralo: {
    queEs: 'Cuánto se activa el receptor de la aldosterona en el riñón.',
    queHace: 'Más actividad: más sodio reabsorbido y más potasio perdido. Sin aldosterona, baja.',
  },

  simpatico: {
    queEs: 'La actividad del sistema nervioso simpático. Aquí interesa porque sube cuando falta volumen.',
    queHace: 'Con una falta de volumen moderada o mayor, contrae los vasos del riñón y estimula la renina.',
  },

  perfRenal: {
    queEs: 'La sangre que llega al riñón.',
    queHace: 'Baja con poco volumen circulante efectivo, porque los vasos del riñón se contraen. Entonces sube la renina y baja la filtración.',
  },

  tfg: {
    queEs: 'Tasa de filtración glomerular: cuánto plasma filtran los riñones por minuto.',
    queHace: 'Baja con poca perfusión renal. Si baja bastante, sube la creatinina. El riñón está sano: le llega poca sangre.',
  },

  reabNa: {
    queEs: 'Sodio que el túbulo devuelve a la sangre.',
    queHace: 'Sube con la aldosterona, la angiotensina II y el simpático, y cuando falta volumen. Más reabsorción, menos sodio en la orina.',
  },

  osmolitos: {
    queEs: 'Moléculas pequeñas que guardan las células del cerebro, como la taurina o el mioinositol.',
    queHace:
      'La célula los suelta o los acumula para recuperar su tamaño. Si la sangre se diluye, entra agua y la célula se hincha. En unos dos días suelta osmolitos, el agua sale con ellos y la célula vuelve casi a su tamaño. Con la sangre concentrada pasa lo contrario: los acumula. «Días» enseña el cambio reciente, aún sin adaptar. «Estado estable» enseña el crónico, ya adaptado.',
    enCaso: {
      1: 'En estado estable ha soltado muchos: la célula del cerebro casi ha recuperado su tamaño. En «Días» aún no ha dado tiempo.',
      9: 'En estado estable los ha acumulado: la célula del cerebro recupera su tamaño aunque la osmolaridad siga alta.',
    },
    aviso:
      'Una célula adaptada tiene menos osmolitos. Si la natremia se corrige deprisa, el agua sale de golpe y la célula se encoge: puede dañarse la mielina. Por eso la hiponatremia crónica se corrige despacio.',
    animacion: 'osmolitos',
  },

  // ─────────────────────────── Salidas ───────────────────────────

  agua: {
    queEs: 'El agua de todo el cuerpo: dos tercios dentro de las células y un tercio fuera.',
    queHace: 'Sube con lo que se bebe y baja con la orina y las pérdidas. Más agua con el mismo sodio baja la natremia.',
  },

  sodio: {
    queEs: 'La cantidad de sodio del cuerpo. La mayor parte está fuera de las células.',
    queHace: 'Sube con la sal y baja con el sodio de la orina y de las pérdidas digestivas. Decide el volumen extracelular, no la natremia por sí solo.',
    aviso: 'Un error frecuente es pensar que la hiponatremia es falta de sodio. Casi siempre sobra agua respecto al sodio: el sodio del cuerpo puede estar bajo, normal o incluso alto.',
  },

  vec: {
    queEs: 'El líquido fuera de las células: el plasma y el líquido entre las células (intersticio).',
    queHace: 'Sigue sobre todo al sodio del cuerpo, y algo al agua. Si sobra, hay edemas; si falta, las arterias se llenan mal.',
    aviso: 'La natremia no indica el volumen: una natremia baja puede ir con el volumen bajo, normal o alto.',
  },

  natremia: {
    queEs: 'La concentración de sodio en el plasma. Es una concentración, no una cantidad.',
    queHace: 'Sube con el sodio del cuerpo y baja con el agua del cuerpo (y con la glucosa alta). Casi siempre se mueve porque cambia el agua.',
    aviso: 'Importa la velocidad: la que baja deprisa da más síntomas que la que lleva días, porque el cerebro aún no se ha adaptado. La leve y crónica tampoco es inocua: se asocia a caídas, marcha inestable y peor atención.',
  },

  volCerebro: {
    queEs: 'El tamaño de las células del cerebro.',
    queHace:
      'Se hinchan cuando baja la osmolaridad y se encogen cuando sube. Con los días se adaptan con los osmolitos y recuperan su tamaño.',
    enCaso: {
      1: 'En «Días» están muy hinchadas: la hiponatremia es reciente. En estado estable casi han recuperado su tamaño.',
      38: 'Se hincha: la hiponatremia del ejercicio es aguda y la célula no ha tenido tiempo de soltar osmolitos. Es el riesgo de esta hiponatremia.',
      40: 'Se encoge: con calor y sin beber, la natremia sube.',
    },
    aviso: 'Límite del simulador, no una lección: en el dibujo, las células del cuerpo siguen a la osmolaridad y no se adaptan. En el cuerpo real también regulan su tamaño. El simulador solo lo calcula en el cerebro, porque la hiponatremia da sobre todo síntomas del cerebro.',
  },

  // ─────────────────────────── Tratamientos (fase N6c) ───────────────────────────
  // Redactados por Opus 5.5 el 25 nov 2026 a partir de las frases de las
  // relaciones 237–250 y 82–85, de las fuentes de los casos 15–36 y de la revisión
  // de «Horas» (H9 y H10). Revisados por Fable 5.2 (docs/natremia/revision-n6c-fable.md):
  // U1–U27 y Q1–Q7, aprobados por Edu y aplicados el 26 nov 2026. Las fuentes de lo
  // que no es una relación están en `fuentesDeTextos`.

  salinoIsotonico: {
    queEs: 'Suero con casi el mismo sodio que el plasma, por vena. Es el suero de la falta de volumen.',
    queHace:
      'Entra sodio con su agua, en la proporción del plasma: por sí solo no cambia la natremia, pero llena el volumen extracelular. Cuando falta volumen, al llenarlo se apaga la ADH y el riñón elimina el agua que sobraba. En el SIADH no sirve: el riñón saca el sodio por la orina y se queda con el agua. En la clínica puede incluso bajarla más.',
    enCaso: {
      19: 'La natremia no mejora: la ADH sigue alta, la orina concentrada y el sodio sale por la orina. El agua se queda.',
      20: 'Llena el volumen que faltaba: la ADH se apaga y sale mucha orina diluida. En estas 24 horas la natremia sube poco. La subida fuerte llega después, si la orina diluida sigue saliendo: es una causa frecuente de sobrecorrección, más cuanto más salino se pone.',
      21: 'Con la desmopresina la orina no se puede diluir: el salino se comporta como en el SIADH y la natremia acaba más baja que al empezar.',
      31: 'En una persona sana no cambia la natremia: sube el volumen extracelular y el sodio sale por la orina.',
      44: 'En la hiponatremia del ejercicio no corrige la natremia a tiempo: llena el volumen extracelular y el sodio sale por la orina. La ADH se frena y sale más orina, diluida, pero en estas horas no basta. No se aconseja: aumenta la sobrecarga.',
    },
    aviso:
      'Solo actúa en «Horas»: un suero se pone unas horas. El simulador no sabe mantenerlo días: es un límite suyo. A dosis plena repone en 24 horas una pérdida de volumen grande.',
  },

  salinoHipertonico: {
    queEs: 'Suero con más del triple de sodio que el plasma, por vena. Se usa en la hiponatremia con síntomas graves.',
    queHace:
      'Mete mucho sodio con poca agua: la natremia sube deprisa. También llena el volumen extracelular. Si la hiponatremia es crónica, el cerebro había soltado osmolitos y no los recupera en horas: si la natremia sube de más, sus células se encogen por debajo de su tamaño. Es el riesgo de desmielinización osmótica.',
    enCaso: {
      16: 'A dosis plena la natremia vuelve casi a lo normal en 24 horas. La célula del cerebro, adaptada, se encoge: salta el aviso de corrección demasiado rápida.',
      17: 'A dosis baja la natremia sube poco a poco y la célula del cerebro mantiene su tamaño. Es la corrección que se busca.',
      18: 'La misma dosis que en el caso 16, pero en una hiponatremia de menos de 48 horas: la célula aún no ha soltado osmolitos y vuelve a su tamaño sin encogerse. Aquí corregir deprisa es lo indicado.',
      32: 'En una persona sana sube la natremia y la célula del cerebro se encoge. Suben la sed y la ADH.',
      36: 'A media dosis la natremia se normaliza y la célula, adaptada, se encoge. Como la natremia de partida era poco baja, el aviso es de precaución.',
      45: 'En la hiponatremia del ejercicio, a dosis baja, la natremia mejora. Sin aviso: la hiponatremia era aguda y la célula no se había adaptado. Con síntomas del cerebro es el tratamiento urgente, en bolos.',
    },
    aviso:
      'La dosis plena de la rueda es deliberadamente excesiva, para ver la sobrecorrección: la dosis habitual está en el primer tercio de la rueda. A dosis plena el agua, el sodio y el volumen extracelular salen «↑↑»: es por la dosis. Las guías limitan cuánto puede subir la natremia en las primeras 24 horas, y más si el riesgo es alto: natremia muy baja, potasio bajo, alcoholismo o desnutrición. Solo actúa en «Horas».',
  },

  restriccionHidrica: {
    queEs: 'Beber menos de lo que pide la sed, por indicación médica.',
    queHace:
      'Entra menos agua, también la que se bebe sin sed. Es el tratamiento de base de la hiponatremia leve sin síntomas, como la del SIADH. Sube la natremia despacio y no siempre basta.',
    enCaso: {
      15: 'En estado estable la natremia sube de muy baja a baja, pero no se normaliza: la ADH sigue alta y la orina, concentrada. En «Horas» apenas se mueve.',
      48: 'En la hiponatremia del ejercicio, sin el agua de más la natremia vuelve a lo normal: el agua sobrante era la causa. Dejar de beber es el tratamiento de la forma leve.',
    },
  },

  vaptan: {
    queEs: 'Fármaco que bloquea el receptor V2 de la ADH en el riñón (tolvaptán).',
    queHace:
      'El colector reabsorbe menos agua aunque haya ADH: sale agua sin sodio (acuaresis) y la natremia sube. Da sed, boca seca y orina abundante.',
    enCaso: {
      22: 'En 24 horas la natremia sube más que con la urea, sin encoger la célula del cerebro. En la clínica el vaptán también puede subirla de más: se vigila igual. En estado estable se normaliza, con sed y más orina, aunque la ADH sigue alta.',
      33: 'En una persona sana sube algo la natremia: se orina más agua y la sed la repone en parte.',
    },
    aviso: 'En el simulador bloquea como mucho el 60 % de la acción de la ADH. A la desmopresina le bloquea lo mismo: comparten el receptor.',
  },

  desmopresina: {
    queEs: 'Fármaco parecido a la ADH que solo activa su receptor V2, el del riñón.',
    queHace:
      'Hace en el colector lo mismo que la ADH: el riñón reabsorbe agua y la orina se concentra. Es el tratamiento de la diabetes insípida central. Su efecto adverso principal es la hiponatremia por dilución. En algunos hospitales también se usa para que la natremia no suba de más: junto al salino hipertónico desde el principio o, si ya se ha pasado, para parar la orina diluida y volver a bajarla.',
    enCaso: {
      21: 'Frena la orina diluida que dejaba el salino y, con ella, la subida de la natremia. Aquí la natremia acaba más baja que al empezar: con la orina fija, el salino 0,9 % se comporta como en el SIADH. Para subirla sin pasarse, la desmopresina se combina con salino hipertónico.',
      24: 'A dosis plena sustituye del todo a la ADH que falta: en estado estable todo vuelve a lo normal. La ADH propia sigue al mínimo.',
      25: 'No hace nada: el riñón no responde ni a la ADH ni a la desmopresina. Así se distingue de la diabetes insípida central.',
      26: 'Con polidipsia, la orina ya no puede diluirse: el agua que se bebe se queda y la natremia baja mucho.',
      34: 'En una persona sana baja la natremia, y la ADH propia y la sed se frenan.',
    },
    aviso:
      'Con la rueda de la diabetes insípida nefrogénica a tope, el riñón no responde nada. Con la rueda a medias la forma es parcial y la desmopresina sí hace efecto: pasa en algunas formas adquiridas.',
  },

  urea: {
    queEs: 'Soluto que se toma por boca y sale por la orina arrastrando agua.',
    queHace: 'Es un diurético osmótico: aumenta el agua que sale por la orina y la natremia sube. Es lo contrario de la dieta pobre en solutos (caso 5): con más solutos que eliminar, sale más agua. Se usa en la hiponatremia crónica.',
    enCaso: {
      23: 'En 24 horas sube la natremia menos que el vaptán. En estado estable la deja baja, pero menos que sin tratamiento.',
    },
  },

  tiazida: {
    queEs: 'Diurético tiazídico o similar (hidroclorotiazida, clortalidona, indapamida). Se usa en la hipertensión y en los edemas.',
    queHace:
      'Bloquea la reabsorción de sodio en el túbulo distal, el segmento que diluye la orina. Cuando sobra agua, la orina no sale tan abundante ni tan diluida; concentrarla, sí puede. Se pierden sodio y potasio.',
    enCaso: {
      27: 'En el mayor, sola, la natremia apenas baja: bajan el volumen extracelular y el potasio, y sube la renina.',
      28: 'Con polidipsia, el riñón elimina peor el agua que entra: la natremia baja más que con la polidipsia sola. Es una de las situaciones en que se desaconseja.',
    },
    aviso:
      'Límite del simulador: en «Horas» la tiazida empieza ahora, como cualquier tratamiento, y no forma parte del paciente de partida. La hiponatremia por tiazida se ve en estado estable.',
  },

  diureticoAsa: {
    queEs: 'Diurético que actúa en el asa de Henle (furosemida, torasemida).',
    queHace:
      'Bloquea la reabsorción de sodio en el asa de Henle. Además deshace el gradiente de la médula del riñón: la orina no se puede concentrar del todo, aunque haya ADH. Con el sodio se va también mucha agua: por eso no baja la natremia como la tiazida.',
    enCaso: {
      29: 'Solo, bajan el volumen extracelular y el potasio, y sube la renina. La natremia no cambia y la orina sale menos concentrada.',
      30: 'En las primeras horas baja algo el volumen extracelular, que sigue alto. La natremia sigue baja: el volumen circulante sigue bajo y la renina, muy alta.',
      35: 'Con la misma polidipsia que el caso 28, la natremia apenas cambia, al contrario que con la tiazida.',
    },
    aviso:
      'Límite del simulador: con la polidipsia al máximo, el asa sí baja la natremia, por el sodio que pierde. En «Horas» empieza ahora, como cualquier tratamiento.',
  },

  // ─────────────────────────── Ejercicio (fase N7c) ───────────────────────────
  // Redactados por Opus 5.5 el 26 nov 2026 a partir de las frases de las
  // relaciones 251–260, de las fuentes de los casos 37–48 y de las revisiones de
  // Fable 5.2 (docs/natremia/revision-n7-fable.md, apartado 6: los 10 errores
  // frecuentes; docs/natremia/revision-n7b-fable.md: K2, K6, K7 y K11). Revisados
  // por Fable 5.2 (docs/natremia/revision-n7c-fable.md, V1–V21), aprobados por Edu
  // el 26 nov 2026. Sus frases, en `fuentesDeTextos` (F1–F11).

  pruebaResistencia: {
    queEs: 'Una prueba larga de resistencia: carrera, triatlón, marcha. La rueda es la carga del día: cuánto dura y lo intensa que es, de una carrera corta a una ultra. Solo actúa en «Horas», que con ella es el día de la prueba.',
    queHace:
      'El músculo produce calor y se suda: se pierde agua con algo de sodio. En las pruebas largas el esfuerzo libera ADH aunque la osmolaridad no suba, y el riñón ahorra orina. También llega menos sangre al riñón: baja la filtración. Si además se bebe más de lo que se pierde, el agua sobrante se queda y la natremia baja: es la hiponatremia del ejercicio. Hacen falta las dos llaves: beber de más y un riñón que no elimina el exceso.',
    enCaso: {
      37: 'Una maratón en fresco bebiendo según la sed: la ADH sube y se orina poco, pero lo que se bebe cubre lo que se suda. La natremia y la célula del cerebro quedan normales. La filtración baja algo y la creatinina no se mueve: en el simulador, solo sube con calor o con una prueba más larga.',
      38: 'Con la misma maratón, bebiendo de más: el agua sobrante se queda, la natremia baja y la célula del cerebro se hincha. La ADH no está alta, pero tampoco frenada, como debería estar con la osmolaridad baja.',
      40: 'Una maratón con calor y sin beber: se suda mucho y no se repone: falta agua, la natremia sube y la célula del cerebro se encoge. Baja el volumen y sube la renina. Es el extremo contrario de la hiponatremia del ejercicio.',
      41: 'Con calor, bebiendo según la sed, se pierde agua y la natremia apenas sube: la sed repone casi todo lo que se suda, no todo.',
      42: 'La misma prueba con calor en una persona mayor: nota menos la sed, bebe menos y la natremia sube más que en el joven.',
      43: 'Control: una prueba corta en fresco bebiendo según la sed apenas mueve nada. La ADH del esfuerzo aparece en las pruebas más largas.',
      44: 'La misma hiponatremia del ejercicio que el caso 38, tratada con salino 0,9 %: llena el volumen y no la corrige a tiempo.',
      45: 'La misma hiponatremia del ejercicio, tratada con salino hipertónico a dosis baja: la natremia mejora.',
      46: 'Una maratón en fresco sin beber: se pierde agua por el sudor y la natremia sube algo. La sed y la ADH están muy altas.',
      47: 'Una ultra bebiendo de más: la natremia baja más que en la maratón. Aquí la ADH sí sale alta y se orina muy poco.',
      48: 'La misma hiponatremia del ejercicio con restricción hídrica: sin el agua de más, la natremia vuelve a lo normal.',
    },
    aviso:
      'No es solo cosa de ultras ni de élite: se ve sobre todo en corredores lentos, que pasan más horas bebiendo, y también en pruebas más cortas y en deportes de equipo. Es una hiponatremia aguda: el peligro es el edema del cerebro, no la corrección rápida. Límites del simulador: en una maratón en fresco la creatinina no se mueve, aunque en un estudio subió en la mayoría de los corredores. Y la prueba y el tratamiento cuentan a la vez, todo el día: no hay «primero la carrera y después el suero».',
    consulta:
      'Pesar antes y después de la prueba: lo normal y lo deseable es terminar con algo menos de peso, no con el mismo. Ganar peso durante la prueba es lo que avisa. Un corredor confuso, con vómitos o con dolor de cabeza se deriva a urgencias, también si empieza horas después de la meta. Si ha ganado peso, que no beba más. Solo un análisis distingue la hiponatremia de la deshidratación.',
  },

  bebidaPrueba: {
    queEs: 'Lo que se bebe el día de la prueba, frente a lo que pide la sed: desde nada hasta mucho más de lo que pide la sed. En el centro, según la sed. Es el total del día, no un ritmo por hora. Solo actúa en «Horas».',
    queHace:
      'Beber de más mete agua que el riñón, con la ADH del esfuerzo, no llega a eliminar: la natremia baja. No beber deja sin reponer el agua del sudor: la natremia sube. En el simulador, el mismo hábito de bebida suma más agua cuanto más larga es la prueba, porque dura más horas.',
    enCaso: {
      38: 'Bebiendo de más entra más agua de la que se suda y se orina: la natremia baja y la célula del cerebro se hincha. Sale el aviso de hiponatremia del ejercicio.',
      39: 'Control: el mismo hábito de bebida un día sin prueba. El riñón elimina el agua de más con más orina, y diluida, y la natremia apenas se mueve. En el caso 38 cambian dos cosas: entra más agua, porque con ese hábito se bebe de más durante todas las horas de la prueba, y la ADH del esfuerzo no deja eliminarla.',
      40: 'Sin beber y con calor, el agua del sudor no se repone: la natremia sube.',
      46: 'Sin beber, el agua del sudor no se repone y la natremia sube. La sed está muy alta.',
      47: 'Bebiendo de más en una ultra, la natremia baja más que en la maratón: son más horas bebiendo.',
    },
    aviso:
      'Errores frecuentes. «Hay que beber antes de tener sed, todo lo que se pueda»: no, beber más que la sed no da ventaja y puede dar hiponatremia. «Las bebidas con sales o las pastillas de sal la previenen»: una bebida deportiva tiene mucho menos sodio que el plasma y, si se bebe de más, diluye igual; las pastillas tampoco la han prevenido. «Si bebes de más, la tendrás»: no siempre; de quienes ganan peso en la carrera, la mayoría no la tiene. Hace falta también un riñón que no elimine el agua. Límite del simulador: sin prueba, la rueda a tope mete menos agua que en una maratón. Con toda el agua del caso 38, la natremia bajaría también en reposo, aunque menos.',
    consulta:
      'El consejo es beber según la sed, también en pruebas largas. Perder algo de peso en la carrera es lo normal; lo que avisa es ganarlo.',
  },

  calor: {
    queEs: 'El calor y la humedad del día de la prueba, de fresco a calor húmedo. Solo actúa en «Horas».',
    queHace:
      'Con calor se suda mucho más para perder el calor que produce el músculo. Se pierde sobre todo agua: si no se repone, la natremia sube y el volumen baja. Con calor, aunque se beba de más, es más difícil que sobre agua: se pierde mucha.',
    enCaso: {
      40: 'Una maratón con calor y sin beber: se suda mucho, el volumen baja, suben la renina y la creatinina, y la natremia sube.',
      41: 'Calor bebiendo según la sed: la natremia apenas sube (sale «=») y la creatinina sube. La sed está muy alta.',
      42: 'En la persona mayor, con el mismo calor, la natremia sube más que en el joven: nota menos la sed.',
    },
    aviso:
      'La hipernatremia no es rara: en ultras por etapas se ha visto tres veces más que la hiponatremia. No está claro si el calor da más o menos hiponatremia: en el simulador da menos, pero en un estudio de ultras fue un factor de riesgo. Límite del simulador: el calor suma el mismo sudor sea cual sea la prueba, y también sin prueba. Por eso, con calor y según la sed, una prueba corta sube la natremia más que una maratón: en la maratón aparece la ADH del esfuerzo, que ahorra agua.',
    consulta:
      'Con calor, beber según la sed y vigilar a la persona mayor, que nota menos la sed. Un corredor confuso tras una prueba con calor puede tener la natremia alta o baja, o un golpe de calor: es una urgencia y se deriva. La hiponatremia se confunde con el golpe de calor y solo un análisis la distingue.',
  },

  sudor: {
    // N7c: la frase del dibujo (sale del líquido de fuera de las células, dibujado desde el plasma), revisada por Fable 5.2 (X4).
    queEs: 'El agua que sale por la piel para perder calor. Se forma del líquido de fuera de las células: en el dibujo sale del plasma, que es parte de ese líquido. Lleva sodio, pero mucho menos que el plasma.',
    queHace:
      'Sube con la prueba y con el calor. Con el sudor se pierde, en proporción, más agua que sodio: si no se repone, la natremia sube y sale agua de las células. El sodio que se va con el sudor es poco, pero en pruebas largas con calor cuenta: si varios litros de sudor se reponen solo con agua, el sodio que falta baja la natremia más o menos como retener algo más de un litro de agua.',
    enCaso: {
      38: 'Se suda, pero menos de lo que se bebe: sobra agua, la natremia baja y entra agua en las células.',
      40: 'Muy alto con calor: sin beber, la natremia sube y el volumen baja.',
    },
    aviso:
      'Error frecuente: «La hiponatremia del ejercicio es por perder sal con el sudor». Sobre todo es agua de más. El sodio del sudor cuenta en pruebas largas con calor, pero menos que el agua.',
  },

  // ─────────────────────────── Analítica ───────────────────────────

  osmU: {
    queEs: 'La concentración de la orina.',
    queHace: 'Sube con la reabsorción de agua (la ADH). Con la osmolaridad del plasma baja debería estar muy baja.',
    aviso: 'En la hiponatremia, una orina «=» no es normal: con la osmolaridad baja debería salir muy diluida. A eso se le llama «inadecuadamente normal»: sale «=», pero en esa situación debería estar alto o bajo. Las flechas comparan con una persona sana.',
    enCaso: {
      37: 'Concentrada sin que falte agua: la da la ADH del esfuerzo. Una orina concentrada tras la carrera no prueba que haya deshidratación.',
      38: 'Con la natremia baja debería salir muy diluida, y sale «=»: es «inadecuadamente normal». Como en el SIADH, el riñón no diluye lo que debería.',
    },
  },

  sodioU: {
    queEs: 'La concentración de sodio en la orina.',
    queHace: 'Baja cuando el riñón retiene sodio y sube cuando la orina se concentra. Ayuda a saber si falta volumen.',
    enCaso: {
      1: 'Alto: se excreta el sodio que se come en poca orina concentrada.',
      6: 'Muy bajo: el riñón retiene sodio porque falta volumen.',
    },
    aviso: 'Es una concentración: depende también del agua de la orina. En el SIADH está alto aunque se excrete solo el sodio que se come.',
  },

  potasio: {
    queEs: 'El potasio en sangre.',
    queHace: 'Baja con la aldosterona y con las pérdidas digestivas, y sube sin aldosterona o si cae mucho la filtración.',
  },

  creatinina: {
    queEs: 'Producto del músculo que se elimina casi solo por filtración.',
    queHace: 'Sube cuando la filtración glomerular baja bastante, por ejemplo con mucha falta de volumen.',
    enCaso: {
      37: 'No se mueve: en el simulador la filtración baja algo en una maratón en fresco, pero no lo bastante para subir la creatinina.',
      40: 'Sube: con calor y sin beber baja mucho la filtración.',
    },
  },
};
