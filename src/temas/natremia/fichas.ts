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
    },
    aviso: 'Un error frecuente es pensar que solo responde a la osmolaridad. Una pérdida importante de volumen la libera aunque la osmolaridad sea baja. En la clínica se mide la copeptina, que sale con ella.',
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
    },
    aviso: 'Límite del simulador, no una lección: en el dibujo, las células del cuerpo siguen a la osmolaridad y no se adaptan. En el cuerpo real también regulan su tamaño. El simulador solo lo calcula en el cerebro, porque la hiponatremia da sobre todo síntomas del cerebro.',
  },

  // ─────────────────────────── Analítica ───────────────────────────

  osmU: {
    queEs: 'La concentración de la orina.',
    queHace: 'Sube con la reabsorción de agua (la ADH). Con la osmolaridad del plasma baja debería estar muy baja.',
    aviso: 'En la hiponatremia, una orina «=» no es normal: con la osmolaridad baja debería salir muy diluida. A eso se le llama «inadecuadamente normal»: sale «=», pero en esa situación debería estar alto o bajo. Las flechas comparan con una persona sana.',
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
  },
};
