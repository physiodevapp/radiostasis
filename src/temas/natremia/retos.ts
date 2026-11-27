import type { Reto } from '../../motor/tipos';

/**
 * Modo reto de la natremia (fase N8). Borrador en docs/natremia/propuesta-n8.md
 * (apartado 2) y revisión de Fable 5.2 en docs/natremia/revision-n8-fable.md,
 * aprobada por Edu el 27 nov 2026 con las opciones principales: 13 retos (los 12
 * del borrador y la reserva R3 como pareja del 12, T2), con los retoques T5–T12.
 * Textos revisados en la N8c (docs/natremia/revision-n8c-fable.md, Y1–Y13),
 * aprobada por Edu el 27 nov 2026 con las opciones principales.
 *
 * Cada reto lleva su escala y su partida (sin ellas, estado estable y partida
 * crónica): las claves son las flechas del modelo en esa escala. Los del día de
 * la prueba llevan sus ruedas de ejercicio; la bebida no se ve durante el reto
 * y es parte de la respuesta (`ocultas`). La respuesta distingue los extremos
 * de una rueda (T1): SIADH y diabetes insípida central son la misma rueda.
 *
 * Reglas de redacción (las de la hipertensión y T22): si el enunciado da 65 años
 * o más, la edad va en la solución; si dice que come muy poco, la dieta pobre en
 * solutos; si dice que no puede beber o bebe poco, el acceso al agua; si dice
 * que bebe mucho, la polidipsia. `tests/retos-natremia.test.ts` vigila las
 * claves (sin topes ni «Combinación hipotética») y los avisos.
 */
export const retos: Reto[] = [
  // ── Una causa ──
  {
    id: 1, nivel: 'una', causas: { adhAutonoma: 1 },
    enunciado: 'Varón de 59 años, fumador, en estudio por una masa en el pulmón. Su familia lo nota despistado desde hace semanas. No tiene edemas ni parece deshidratado. Sodio en sangre muy bajo.',
    pistas: [
      'Mira el volumen extracelular: ¿falta líquido, sobra o está normal?',
      'Con la osmolaridad del plasma tan baja, la orina debería salir muy diluida. ¿Cómo está?',
    ],
    delata: [
      // T5
      'Natremia muy baja con el volumen extracelular normal y la renina normal: sobra agua. El sodio del cuerpo apenas ha bajado.',
      'Orina concentrada (osmolaridad urinaria alta) con el plasma diluido: la ADH sigue alta sin que nada la pida.',
      'El sodio urinario está alto porque la orina está concentrada, no porque el riñón pierda más sodio del que entra. En un fumador con una masa pulmonar, el carcinoma microcítico es una causa clásica.',
    ],
    claves: { natremia: '↓↓', osmU: '↑', vec: '=', renina: '=' },
  },
  {
    id: 2, nivel: 'una', causas: { perdidasDigestivas: 1 },
    // T6: sin «bebe mucha agua», que invitaba a marcar la polidipsia.
    enunciado: 'Mujer de 34 años con tres días de diarrea y vómitos por una gastroenteritis. Bebe agua cuando tiene sed. Se marea al levantarse. Sodio en sangre bajo.',
    pistas: [
      'Mira el volumen: ¿qué se ha perdido, agua o sodio con su agua?',
      '¿Cómo responde el riñón cuando falta volumen? Mira el sodio de la orina.',
    ],
    delata: [
      'Volumen extracelular muy bajo, con la renina muy alta: falta sodio con su agua (depleción de volumen, no deshidratación).',
      'Sodio urinario muy bajo: el riñón sano guarda todo el sodio que puede.',
      'Creatinina alta: llega poca sangre al riñón.',
      'La natremia baja porque, con poco volumen, la ADH se libera aunque el plasma esté diluido y el agua que bebe se queda.',
    ],
    claves: { sodioU: '↓↓', vec: '↓↓', renina: '↑↑', creatinina: '↑' },
  },
  {
    id: 3, nivel: 'una', causas: { suprarrenal: 1 },
    enunciado: 'Mujer de 41 años. Lleva meses cansada, ha perdido peso, se marea al ponerse de pie y tiene la piel más morena. Le apetece mucho lo salado. Sodio en sangre muy bajo.',
    pistas: [
      'Falta volumen, como en unos vómitos. Pero mira el sodio de la orina: ¿lo guarda el riñón?',
      'Mira el potasio y la aldosterona.',
    ],
    delata: [
      'Renina muy alta con la aldosterona muy baja: el riñón la pide y la suprarrenal no la fabrica.',
      'Potasio alto: sin aldosterona no se elimina.',
      'Sodio urinario «=» con el volumen bajo: debería estar bajo (reto 2). El riñón pierde sodio aunque falte: es inadecuadamente normal.',
    ],
    claves: { potasio: '↑', aldo: '↓↓', renina: '↑↑', sodioU: '=' },
  },
  {
    id: 4, nivel: 'una', causas: { hiperglucemia: 0.7 },
    enunciado: 'Varón de 52 años con diabetes tipo 2. Hace un mes dejó la medicación. Orina mucho, tiene mucha sed y ha perdido peso. Sodio en sangre algo bajo.',
    pistas: [
      'Mira la osmolaridad del plasma: ¿va con la natremia?',
      'Algo que no es sodio está sacando agua de las células.',
    ],
    delata: [
      'La natremia baja y la osmolaridad del plasma sube: van en sentidos contrarios. El sodio está diluido por el agua que la glucosa saca de las células.',
      'Diuresis y sed muy altas: la glucosa que se escapa por la orina arrastra agua.',
      // T7
      'Si no puede beber lo que pierde, se va más agua que sodio y la natremia pasa de baja a alta: es el estado hiperosmolar.',
    ],
    claves: { natremia: '↓', osmP: '↑', diuresis: '↑↑', sed: '↑↑' },
  },
  {
    // T8: la rueda a −1 (márgenes mejores, igual que el reto 9 salvo la ADH) y el sodio «en el límite alto».
    id: 5, nivel: 'una', causas: { adhAutonoma: -1 },
    enunciado: 'Varón de 27 años. Desde un traumatismo craneal en una caída de moto, hace dos meses, orina muchísimo, también de noche, y bebe agua fría a todas horas. Sodio en sangre en el límite alto de lo normal.',
    pistas: [
      'La orina sale muy diluida aunque el plasma esté concentrado. ¿Qué hormona falta o no funciona?',
      'Mira la ADH: ¿está baja o alta?',
    ],
    delata: [
      'Orina muy abundante y muy diluida aunque la natremia tiende a subir: el riñón no concentra.',
      'ADH muy baja: no se fabrica (central). En la diabetes insípida nefrogénica estaría alta.',
      'La sed compensa: mientras pueda beber, la natremia solo sube un poco.',
    ],
    claves: { adh: '↓↓', osmU: '↓↓', diuresis: '↑↑', natremia: '↑' },
  },
  {
    // En estado estable la insuficiencia cardíaca llega al tope del agua y del sodio (caso 7): en «Días», no.
    id: 6, nivel: 'una', causas: { icCirrosis: 1 }, escala: 'dias',
    enunciado: 'Mujer de 63 años con insuficiencia cardíaca. Lleva unos días con más ahogo y los tobillos hinchados; ha ganado tres kilos. Sodio en sangre algo bajo.',
    pistas: [
      'Hay líquido de sobra (los edemas), pero ¿llena las arterias? Compara el volumen extracelular con el circulante efectivo.',
      'Mira el sodio de la orina: ¿qué cree el riñón?',
    ],
    delata: [
      'Volumen extracelular alto con el volumen circulante efectivo bajo: sobra líquido, pero no llena las arterias.',
      'Sodio urinario muy bajo y renina muy alta: el riñón recibe la señal de que falta volumen y retiene sodio y agua.',
      'Retiene más agua que sodio: la natremia baja con edemas.',
    ],
    claves: { vec: '↑', vce: '↓', sodioU: '↓↓', natremia: '↓' },
  },
  // ── Dos causas ──
  {
    id: 7, nivel: 'dos', causas: { polidipsia: 0.6, dietaSolutos: 1 },
    enunciado: 'Varón de 58 años que bebe muchas cervezas al día y apenas come desde que vive solo. Lo traen por estar confuso. No tiene edemas. Sodio en sangre muy bajo.',
    pistas: [
      'Mira la ADH y la orina: ¿intenta el riñón eliminar el agua?',
      'Si el riñón diluye al máximo, ¿por qué no le basta? Piensa en lo que necesita la orina además de agua.',
    ],
    delata: [
      'ADH muy baja y orina muy diluida: el riñón hace lo que debe.',
      'Aun así, la natremia está muy baja: cada litro de orina necesita un mínimo de solutos, y quien apenas come excreta pocos. Con pocos solutos se orinan pocos litros, y lo que se bebe de más se queda. La célula del cerebro sigue algo hinchada.',
      'Con la misma bebida y una dieta normal, la natremia apenas bajaría (en el simulador, de «↓↓» a «=»): son las dos causas juntas.',
    ],
    claves: { natremia: '↓↓', osmU: '↓↓', adh: '↓↓', volCerebro: '↑' },
  },
  {
    id: 8, nivel: 'dos', causas: { edad: 0.8, accesoAgua: -0.3 },
    enunciado: 'Mujer de 86 años con demencia, en una residencia. En las últimas semanas solo bebe si se lo ofrecen, y poco. Está más adormilada. Sodio en sangre muy alto.',
    pistas: [
      'Mira la orina: ¿intenta el riñón guardar agua?',
      'Con tan poca falta de agua, ¿por qué sube tanto la natremia?',
    ],
    delata: [
      // T10
      'Natremia y osmolaridad muy altas con la orina concentrada y el volumen extracelular normal: falta agua, no sodio (deshidratación, no depleción de volumen; compáralo con el reto 2).',
      'Con la misma falta de agua, una persona joven apenas sube la natremia (en el simulador, «↑» en lugar de «↑↑»): la persona mayor nota menos la sed y concentra peor la orina. El simulador no le baja la sed: la enseña muy alta.',
      'Depende de que otros le ofrezcan agua.',
    ],
    // T10: el volumen extracelular en lugar del sodio urinario.
    claves: { natremia: '↑↑', osmP: '↑↑', osmU: '↑', vec: '=' },
  },
  // ── Con un tratamiento ya puesto ──
  {
    id: 9, nivel: 'farmaco', causas: { diNefrogenica: 1 }, farmacos: { desmopresina: 1 },
    enunciado: 'Varón de 47 años que toma desde hace años un fármaco para el trastorno bipolar. Orina mucho y tiene mucha sed. Le han dado desmopresina (míralo en la pestaña «Tratamientos») y sigue igual.',
    pistas: [
      'La desmopresina hace lo que la ADH. ¿Por qué no funciona aquí?',
      'Mira la ADH: ¿le falta?',
    ],
    delata: [
      'Orina muy abundante y muy diluida aunque la natremia tiende a subir, como en el reto 5.',
      'Pero la ADH está alta: no falta, es el riñón el que no responde (nefrogénica). Por eso la desmopresina no hace nada.',
      'El litio es una causa frecuente.',
    ],
    claves: { natremia: '↑', diuresis: '↑↑', osmU: '↓↓', adh: '↑' },
  },
  {
    id: 10, nivel: 'farmaco', causas: { adhAutonoma: 1 }, farmacos: { salinoIsotonico: 1 }, escala: 'horas', partida: 'cronica',
    enunciado: 'Mujer de 55 años, ingresada tras una neumonía, con el sodio bajo desde hace días. Pensando que le faltaba volumen, le pusieron suero fisiológico (pestaña «Tratamientos»). Pasadas las horas, el sodio sigue igual de bajo.',
    pistas: [
      'Si faltara volumen, el suero lo repondría y el sodio subiría. ¿Faltaba?',
      'Mira adónde va el sodio que entra con el suero.',
    ],
    delata: [
      'La natremia no mejora con el suero y el volumen extracelular sube mucho: no faltaba volumen.',
      'El sodio del suero sale por la orina (sodio urinario muy alto), pero su agua se queda: la orina está más concentrada que el suero.',
      'Con unos vómitos el mismo suero sí mejora la natremia (caso 20, «Vómitos con salino 0,9 %»): por eso importa el diagnóstico antes de tratar.',
    ],
    claves: { natremia: '↓↓', sodioU: '↑↑', osmU: '↑', vec: '↑↑' },
  },
  {
    id: 11, nivel: 'farmaco', causas: { adhAutonoma: 1 }, farmacos: { salinoHipertonico: 1 }, escala: 'horas', partida: 'cronica',
    enunciado: 'Varón de 62 años con el sodio bajo desde hace semanas por una causa que nadie había estudiado. Ayer por la mañana le pusieron salino hipertónico a dosis plena. Hoy, a las 24 horas, el sodio es normal.',
    pistas: [
      'La natremia ha mejorado mucho. Mira la célula del cerebro: ¿está bien?',
      'Antes de tratar, ¿qué causa explicaba el sodio bajo con el volumen normal?',
    ],
    delata: [
      // T11
      'La ADH sigue muy alta con la natremia ya normal y el volumen alto: nada la pide. Es un SIADH; antes del suero tenía la natremia muy baja, la orina concentrada y el volumen normal (míralo en «Estado estable»).',
      'La natremia vuelve a lo normal en 24 horas, pero la célula del cerebro se encoge por debajo de su tamaño: se había adaptado soltando osmolitos y no los recupera en horas.',
      'Es una hiponatremia crónica corregida demasiado deprisa: riesgo de desmielinización osmótica. Aparece el aviso «Corrección demasiado rápida».',
    ],
    // T11: la ADH en lugar del sodio urinario (el del suero no distingue nada).
    claves: { natremia: '=', volCerebro: '↓', osmolitos: '↓↓', adh: '↑↑' },
  },
  // ── El día de la prueba (T2: lo oculto es la bebida) ──
  {
    id: 12, nivel: 'prueba', causas: {}, ejercicio: { pruebaResistencia: 0.6, bebidaPrueba: 1 }, ocultas: ['bebidaPrueba'], escala: 'horas',
    enunciado: 'Mujer de 38 años, corredora popular, en su primera maratón: más de cinco horas en un día fresco. Una hora después de llegar está confusa y vomita. Se nota hinchada y pesa más que en la salida.',
    pistas: [
      '¿Le falta agua o le sobra? Mira la célula del cerebro.',
      'Con el plasma diluido, la ADH tendría que estar muy baja. ¿Lo está? Mira también la sed.',
    ],
    delata: [
      'Natremia baja con la célula del cerebro hinchada: le sobra agua, no le falta.',
      'Ha bebido más de lo que pedía la sed (la sed está baja). Con la osmolaridad baja, la ADH tendría que estar muy baja y sale «=»: el esfuerzo no la deja frenarse del todo y el riñón no elimina el exceso.',
      'Pesar más que en la salida es la señal de alarma. No se trata dando de beber ni con suero fisiológico.',
    ],
    claves: { natremia: '↓', volCerebro: '↑', osmP: '↓', sed: '↓' },
  },
  {
    // Reserva R3 del borrador (T2): la pareja del reto 12, con el problema contrario.
    id: 13, nivel: 'prueba', causas: {}, ejercicio: { pruebaResistencia: 0.6, calor: 1, bebidaPrueba: -1 }, ocultas: ['bebidaPrueba'], escala: 'horas',
    enunciado: 'Varón de 45 años, corredor popular, en una maratón con calor húmedo. Llega a la meta muy cansado y mareado, con mucha sed y la boca seca. Pesa bastante menos que en la salida.',
    pistas: [
      '¿Le falta agua o le sobra? Mira la célula del cerebro.',
      'Mira la orina y la creatinina: ¿qué intenta el riñón?',
    ],
    delata: [
      'La natremia sube y la célula del cerebro se encoge: le falta agua. Ha perdido mucha agua (agua corporal «↓») y la sed está muy alta. Perder algo de peso en una maratón es lo normal; perder tanto, no.',
      'Orina muy concentrada y creatinina alta: el riñón guarda el agua que puede y le llega menos sangre.',
      'Compáralo con el reto 12: los dos llegan mal a la meta, con el problema contrario. La natremia alta no es rara en las pruebas con calor. Si además está confuso, hay que pensar en un golpe de calor. Por eso se mide el sodio antes de tratar.',
    ],
    claves: { natremia: '↑', volCerebro: '↓', osmU: '↑↑', creatinina: '↑' },
  },
];
