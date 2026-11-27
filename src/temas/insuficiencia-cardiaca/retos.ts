import type { Reto } from '../../motor/tipos';

/**
 * Modo reto de la insuficiencia cardíaca (fase IC8b). Borrador en
 * docs/insuficiencia-cardiaca/propuesta-ic8.md (apartado 2) y revisión de
 * Fable 5.2 en docs/insuficiencia-cardiaca/revision-ic8-fable.md (T1–T13),
 * aprobada por Edu el 27 nov 2026 con las opciones principales: 13 retos, con
 * la reserva R2 (estenosis aórtica) en el sitio del 5 (T2) y los retoques
 * T3–T12. Textos revisados por Fable 5.2 en la IC8c
 * (docs/insuficiencia-cardiaca/revision-ic8c-fable.md, Y1–Y27 y D1), aprobada
 * por Edu el 27 nov 2026 con las opciones principales y aplicada en la IC8d.
 *
 * Cada reto lleva su escala, su partida y su momento de la sesión (sin ellos,
 * estado estable, la partida del tema y «Antes»): las claves son las flechas
 * del modelo ahí. El 12 se abre «Durante» la sesión (`Reto.momento`, T1).
 *
 * Reglas de redacción:
 * - si el enunciado da 65 años o más, la edad va en la solución;
 * - si el enunciado dice que el paciente toma un tratamiento, está en la
 *   pestaña «Tratamientos»; si no lo dice, la pestaña está vacía (en el 7, la pista);
 * - T3: el tipo de insuficiencia no se nombra si es la respuesta (retos 6, 7,
 *   8, 9, 11, 12 y 13; el 9, desde la Y11 de la IC8c);
 * - T4: «Lo que lo delataba» no cita números de caso ni valores del modelo;
 * - Y7 de la IC8c: si la palabra de la flecha choca con la cifra orientativa, se
 *   dice con el verbo («la creatinina sube mucho»);
 * - un dato del enunciado o de la solución que no está en las fichas lleva su
 *   frase en `fuentes` (se coteja como `Caso.fuentes`; el reto 5).
 *
 * `tests/retos-insuficiencia-cardiaca.test.ts` vigila las claves (sin topes ni
 * «Combinación hipotética»), los perfiles y los avisos.
 */
const PILARES = { arni: 1, betabloqueante: 1, espironolactona: 1, isglt2: 1 };

export const retos: Reto[] = [
  // ── Una causa ──
  {
    id: 1, nivel: 'una', causas: { danoMiocardio: 1 }, escala: 'minutos',
    // T4: «la tensión, algo baja» (la sistólica se ve en «↓»).
    enunciado: 'Varón de 55 años, fumador. Hace media hora empezó con un dolor opresivo en el pecho; ahora le falta el aire, está pálido y suda. No ha ganado peso ni tiene edemas. La tensión, algo baja.',
    pistas: [
      'Mira la FEVI y el gasto: ¿cuánta sangre saca el ventrículo?',
      'Hay congestión, pero no ha ganado líquido. Mira el volumen extracelular: ¿de dónde sale la presión de llenado?',
    ],
    delata: [
      'FEVI y gasto muy bajos de golpe: el ventrículo ha perdido músculo (un infarto extenso).',
      'Presión de llenado alta con el volumen extracelular normal: lo que el ventrículo no saca se queda dentro, y el simpático cierra las venas y pasa sangre al tórax. No hace falta ganar líquido para congestionarse.',
      'La sistólica baja algo y la presión media se sostiene porque el simpático cierra las arterias: el gasto bajo no baja la presión hasta tarde. Perfil húmedo y frío.',
    ],
    claves: { fevi: '↓↓', presionLlenado: '↑', vec: '=', pam: '=' },
  },
  {
    id: 2, nivel: 'una', causas: { fibrilacionAuricular: 1 },
    enunciado: 'Mujer de 52 años. Desde hace unos meses nota palpitaciones y se cansa al subir escaleras. No ha tenido un infarto ni es hipertensa. En la ecografía el ventrículo se contrae algo peor que en la de hace dos años.',
    pistas: [
      'Mira la frecuencia cardíaca.',
      'La contractilidad ha bajado sin un infarto. ¿Qué la ha debilitado?',
    ],
    delata: [
      'Frecuencia muy alta y mantenida: una fibrilación auricular rápida sin controlar.',
      'La contractilidad y la FEVI bajan sin daño del músculo: una frecuencia rápida durante semanas debilita el ventrículo (taquimiocardiopatía).',
      'Presión de llenado alta.',
      'Se recupera al controlar la frecuencia o el ritmo: con el betabloqueante la FEVI pasa de «↓» a «=».',
    ],
    claves: { fc: '↑↑', fevi: '↓', contractilidad: '↓', presionLlenado: '↑' },
  },
  {
    id: 3, nivel: 'una', causas: { caidaFiltracion: 1 },
    enunciado: 'Varón de 58 años con diabetes desde hace veinte años. Se cansa, y en el centro de salud le han pedido un NT-proBNP, que está alto. Sospechan una insuficiencia cardíaca. No tiene edemas ni se ahoga al tumbarse.',
    pistas: [
      'Mira la presión de llenado y la FEVI: ¿hay congestión?, ¿se contrae mal?',
      '¿Por dónde se elimina el NT-proBNP?',
    ],
    delata: [
      'Presión de llenado y FEVI normales: el corazón ni está congestionado ni se contrae mal; perfil seco y caliente.',
      'La creatinina sube mucho y el potasio sube: el riñón filtra poco (filtración «↓↓»).',
      'El NT-proBNP se elimina por el riñón: con la filtración baja sube aunque el corazón esté bien. Antes de leerlo, mira la creatinina.',
    ],
    claves: { ntprobnp: '↑', creatinina: '↑↑', presionLlenado: '=', fevi: '=' },
  },
  // ── Dos causas ──
  {
    id: 4, nivel: 'dos', causas: { edad: 1, hipertensionCronica: 0.6 },
    // T6: sin «le encuentran la tensión alta» (la presión media es una clave).
    enunciado: 'Mujer de 79 años. Se ahoga al caminar y se le hinchan los tobillos por la tarde. En la ecografía, «el corazón se contrae bien».',
    pistas: [
      'La FEVI es normal. ¿Quiere decir que el corazón está bien? Mira la presión de llenado.',
      'Mira la rigidez del ventrículo y la presión arterial: ¿qué lo ha vuelto rígido?',
    ],
    delata: [
      'FEVI normal con la presión de llenado muy alta: el ventrículo se contrae bien pero se llena mal. Es la insuficiencia con FE conservada.',
      'Rigidez muy alta: la presión alta mantenida engruesa la pared, y la edad añade rigidez.',
      'Capacidad muy baja. El perfil sale frío por poco: en la clínica la FE conservada suele ser «húmeda y caliente».',
      'La mayoría de los mayores con insuficiencia cardíaca tienen la FE conservada.',
    ],
    claves: { fevi: '=', rigidezVentricular: '↑↑', pam: '↑', capacidad: '↓↓' },
  },
  {
    // T2: la reserva R2 en el sitio del 5 (la estenosis aórtica no salía en ningún reto). Menos de 65 años
    // (válvula bicúspide) y sin sesión ni rehabilitación (saltaría «Sesión no indicada»). IC8c: Y2–Y6, con sus fuentes.
    id: 5, nivel: 'una', causas: { estenosisAortica: 1 },
    enunciado: 'Varón de 48 años. Desde hace unos meses se ahoga al subir escaleras, y hace poco estuvo a punto de desmayarse subiendo una cuesta. No es hipertenso ni ha tenido un infarto. Al auscultarle le oyen un soplo.',
    pistas: [
      'Mira la poscarga: ¿contra qué empuja el ventrículo?',
      'La poscarga está muy alta y la presión arterial es normal. Si no son las arterias, ¿qué se opone a la salida de la sangre?',
    ],
    delata: [
      'Poscarga muy alta con la presión arterial media y la resistencia de las arterias normales: el obstáculo no está en las arterias, sino antes, en la válvula aórtica. Es una estenosis aórtica. Más de la mitad de las que se operan asientan en una válvula con dos velos en vez de tres (bicúspide), que se estropea antes.',
      'Rigidez y presión de llenado muy altas: la pared engrosada se llena con más presión. FEVI algo baja: empuja contra mucha carga.',
      'Compáralo con el reto 4: allí el ventrículo también es rígido, pero con la presión arterial alta. Aquí la presión arterial es normal y toda la carga está en la válvula. Perfil húmedo y caliente.',
      'El casi desmayo con el esfuerzo es un signo de alarma. Con una estenosis así y síntomas, el simulador marca «Sesión no indicada»: no se entrena hasta que se trate la válvula.',
    ],
    claves: { poscarga: '↑↑', pam: '=', presionLlenado: '↑↑', fevi: '↓' },
    fuentes: [
      // Y2 y Y6: el casi desmayo de esfuerzo es un síntoma de alarma.
      { pmid: '24104373', frase: 'Angina, exertional syncope, and heart failure are key symptoms indicating a need for intervention.' },
      // Y4: la válvula bicúspide.
      { pmid: '15710758', frase: 'A total of 504 (54%) had congenitally malformed valves (unicuspid in 46 [unicommissural in 42; acommissural in 4] and bicuspid in 458)' },
      { pmid: '40002354', frase: 'The bicuspid aortic valve (BAV) is commonly associated with the early degeneration of the aortic valve.' },
      // Y6: no se entrena con la estenosis grave y síntomas (la frase del aviso «Sesión no indicada»).
      { pmid: '24524744', frase: 'Exercise stress testing with or without imaging is strictly contraindicated in symptomatic patients with severe aortic stenosis.' },
    ],
  },
  {
    id: 6, nivel: 'dos', causas: { danoMiocardio: 0.4, sal: 0.8 },
    // T3: sin «con FE reducida».
    enunciado: 'Varón de 57 años con insuficiencia cardíaca, estable desde hace un año. Vuelve de las fiestas del pueblo con tres kilos más, se ahoga al tumbarse y tiene los tobillos hinchados.',
    pistas: [
      'Mira el sodio de la orina: ¿retiene el riñón o elimina?',
      'Mira la renina: ¿cree el riñón que falta volumen?',
    ],
    delata: [
      'FEVI baja: el corazón enfermo de siempre. Presión de llenado muy alta: congestión nueva.',
      'Sodio urinario muy alto y renina baja: el riñón no retiene, elimina sal, pero no toda la que entra. Sobra sal de fuera: comidas saladas.',
      'Con el corazón enfermo, la sal de más solo se elimina cuando se ha acumulado mucho volumen.',
      // D1 de la IC8c: el simulador no distingue «dejarlo» de «no tomarlo».
      'Si la causa fuera el tratamiento (reto 7), el sodio urinario estaría bajo y la renina alta. El simulador no distingue «dejarlo» de «no tomarlo»: aquí la pestaña también está vacía.',
    ],
    claves: { sodioU: '↑↑', renina: '↓', presionLlenado: '↑↑', fevi: '↓' },
  },
  // ── Con un tratamiento (o sin el que debería tener) ──
  {
    // T7 (P3 A): «No ha sido la sal». Marcar «sal alta» da «A medias», con «Sobra: sal alta».
    id: 7, nivel: 'farmaco', causas: { danoMiocardio: 0.6 }, escala: 'dias',
    enunciado: 'Mujer de 60 años con insuficiencia cardíaca, estable desde hace dos años. Lleva unos días con ahogo y edemas. Asegura que come igual que siempre. ¿Qué toma? Está en la pestaña «Tratamientos».',
    pistas: [
      'Mira el sodio de la orina y la renina, y compáralos con los del reto 6.',
      'La pestaña «Tratamientos» está vacía. ¿Qué hace el riñón cuando faltan los pilares?',
    ],
    delata: [
      'FEVI baja y presión de llenado alta: el corazón es el de siempre y ahora está congestionado. Sodio urinario bajo y renina alta: el riñón retiene. No sobra sal de fuera: el riñón la guarda porque «cree» que falta volumen.',
      'La pestaña «Tratamientos» está vacía: ha dejado los pilares. Con ellos, con el tiempo, el sodio no se acumula y la presión de llenado se queda mucho más baja.',
      'Dejar el tratamiento es una causa frecuente de ingreso, como la sal, pero la orina las distingue.',
    ],
    claves: { sodioU: '↓', renina: '↑', presionLlenado: '↑', fevi: '↓' },
  },
  {
    id: 8, nivel: 'farmaco', causas: { danoMiocardio: 0.6 }, farmacos: { ...PILARES, diureticoAsa: 0.5 },
    enunciado: 'Varón de 62 años con insuficiencia cardíaca. Hace tres meses ingresó con edemas y le pusieron furosemida. Desde entonces le han añadido los cuatro pilares (míralos en «Tratamientos»). Ahora se marea al levantarse y está cansado. Ya no tiene edemas.',
    pistas: [
      'Mira el perfil: ¿húmedo o seco?, ¿frío o caliente?',
      '¿Sigue haciendo falta la dosis de diurético del ingreso?',
    ],
    delata: [
      'Perfil seco y frío: sin congestión (presión de llenado normal) y con el gasto bajo.',
      'Volumen bajo y renina alta: le sobra diurético.',
      // T8
      'Con los pilares el riñón ya no retiene para compensar: el diurético que hacía falta antes ahora seca de más. Al entrar los pilares, se baja el diurético: sin el asa, el gasto está mejor y no falta volumen.',
    ],
    claves: { presionLlenado: '=', gc: '↓', vec: '↓', renina: '↑' },
  },
  {
    id: 9, nivel: 'farmaco', causas: { danoMiocardio: 0.4, caidaFiltracion: 1 }, farmacos: { ieca: 1, espironolactona: 1 },
    // Y11 de la IC8c (T3): sin «con FE reducida».
    enunciado: 'Mujer de 63 años con insuficiencia cardíaca, tratada con un IECA y un antagonista de mineralocorticoides (pestaña «Tratamientos»). Del laboratorio la llaman por un valor de la analítica de control.',
    pistas: [
      'Mira el potasio. ¿Qué lo sube?',
      'Mira la creatinina: ¿filtra bien el riñón?',
    ],
    delata: [
      'Potasio muy alto: lo retienen el antagonista y, más aún, un riñón que filtra poco.',
      'La creatinina sube mucho: además del corazón (FEVI baja), tiene una enfermedad renal.',
      'NT-proBNP muy alto, por el corazón y por el riñón.',
      'Aparece el aviso «Potasio muy alto». Con el mismo tratamiento y el riñón sano, el potasio se queda en «↑».',
    ],
    claves: { potasio: '↑↑', creatinina: '↑↑', ntprobnp: '↑↑', fevi: '↓' },
  },
  {
    // T9: nitroglicerina en 0,7 (la presión de llenado, con margen; el caso 28 vigila la dosis plena).
    id: 10, nivel: 'farmaco', causas: { danoMiocardio: 1 }, farmacos: { asaIntravenosa: 1, nitroglicerina: 0.7 }, escala: 'horas', partida: 'aguda',
    enunciado: 'Varón de 59 años. Lleva una semana con más ahogo y esta noche no podía estar tumbado. En urgencias le ponen furosemida y nitroglicerina por la vena (pestaña «Tratamientos»). A las pocas horas respira mejor.',
    pistas: [
      'Cambia a «Días»: es el paciente al llegar, antes del tratamiento. Compara su presión de llenado con la de «Horas».',
      'Mira la FEVI y el gasto: ¿ha cambiado el corazón?',
    ],
    delata: [
      'Al llegar: FEVI muy baja, presión de llenado muy alta y sodio urinario bajo: un corazón muy dañado que retiene desde hace días.',
      'En horas la presión de llenado baja de «↑↑» a «↑»: la furosemida saca sodio (sodio urinario muy alto) y potasio, y la nitroglicerina abre las venas: al ventrículo le llega menos sangre (precarga de «↑↑» a «↑»).',
      'La FEVI y el gasto, igual: el corazón es el mismo y sigue húmedo y frío, aunque menos húmedo.',
    ],
    claves: { sodioU: '↑↑', potasio: '↓', presionLlenado: '↑', fevi: '↓↓' },
  },
  // ── Tres causas, en «Horas» (P4 A: el nivel «dos» es «más de una») ──
  {
    id: 11, nivel: 'dos', causas: { edad: 1, hipertensionCronica: 0.6, fibrilacionAuricular: 1 }, escala: 'horas', partida: 'cronica',
    // T3: sin «con FE conservada».
    enunciado: 'Mujer de 78 años, hipertensa, con insuficiencia cardíaca, estable hasta ayer. Esta mañana ha empezado a ahogarse. No ha comido salado y no ha ganado peso.',
    pistas: [
      'Mira la frecuencia.',
      'La presión de llenado está muy alta y la precarga, baja: ¿por qué un ventrículo rígido se llena peor de repente?',
    ],
    delata: [
      'Frecuencia muy alta: una fibrilación auricular rápida que empieza.',
      'El ventrículo rígido necesita la contracción de la aurícula y una diástole larga: la fibrilación le quita las dos. Se llena menos (precarga baja) y con más presión.',
      'Sin ganar líquido desde ayer: el volumen extracelular es el de su estado habitual. La congestión no siempre es volumen de más.',
      'La FEVI sigue normal. El corazón sano tolera la misma fibrilación.',
    ],
    claves: { fc: '↑↑', presionLlenado: '↑↑', precarga: '↓', fevi: '=' },
  },
  // ── Ejercicio (P5 A) ──
  {
    // T11: decir quién es el paciente. Se abre «Durante» la sesión (T1).
    id: 12, nivel: 'ejercicio', causas: { danoMiocardio: 1 }, farmacos: { diureticoAsa: 1, tiazida: 1 }, ejercicio: { sesionAerobica: 0.5 }, momento: 'durante',
    enunciado: 'Varón de 56 años con insuficiencia cardíaca avanzada. No tolera los pilares por la tensión baja y toma dos diuréticos (pestaña «Tratamientos»). Lo mandan a rehabilitación; en la primera sesión, en la bici a intensidad moderada (pestaña «Ejercicio»), se agota enseguida.',
    pistas: [
      'Compara «Antes» y «Durante»: ¿cuánto sube la sistólica?, ¿y el gasto?',
      'Mira el simpático y la frecuencia.',
    ],
    delata: [
      'La sistólica apenas sube con el esfuerzo y el gasto sigue bajo: el corazón no responde. En un corazón compensado la sistólica sube mucho más.',
      'El simpático y la frecuencia suben mucho para intentarlo.',
      'Es un signo de alarma: aparece el aviso «La presión no sube con el esfuerzo». Si la sistólica bajara por debajo de la de reposo, habría que parar.',
      'Ya en reposo («Antes») el gasto está muy bajo y la tensión, baja. Antes de seguir con el programa hay que hablar con su cardiólogo: no es un paciente para subir la carga.',
      'El potasio está bajo por los dos diuréticos.',
    ],
    claves: { pas: '↓', gc: '↓', simpatico: '↑↑', fc: '↑↑' },
  },
  {
    // T12: la presión de llenado en lugar de la frecuencia, y el límite de la capacidad dicho.
    id: 13, nivel: 'ejercicio', causas: { danoMiocardio: 0.4 }, ejercicio: { entrenoAerobico: 1 },
    enunciado: 'Mujer de 54 años con insuficiencia cardíaca leve. Ha hecho un programa de rehabilitación cardíaca de tres meses (pestaña «Ejercicio»). Camina más que antes sin cansarse, pero en la ecografía la FEVI no ha cambiado.',
    pistas: [
      'Si la FEVI no ha cambiado, ¿qué ha mejorado? Mira el músculo y la capacidad.',
      'Mira la FEVI y la contractilidad: ¿qué le pasa al corazón? Y la presión de llenado: ¿ha quitado la congestión el programa?',
    ],
    delata: [
      'Músculo muy alto y capacidad por encima de la que tenía: ha mejorado el músculo, que saca más oxígeno de la sangre. El simulador exagera cuánto sube la capacidad: en el mayor ensayo la mejora fue modesta, y aun así se asoció a mejor pronóstico.',
      'FEVI baja, igual que sin entrenar: el corazón no ha cambiado.',
      'Frecuencia en reposo más baja.',
      'La presión de llenado sigue alta: la rehabilitación no descongestiona.',
    ],
    claves: { musculo: '↑↑', capacidad: '↑', fevi: '↓', presionLlenado: '↑' },
  },
];
