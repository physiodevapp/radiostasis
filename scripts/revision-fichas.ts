/**
 * Genera el documento con todos los textos docentes de un tema (fichas, rótulos
 * de las capas y pasos de las animaciones) para revisarlos con Fable 5.2 en una
 * sesión aparte. Uso: npm run revision-fichas -- [tema]. En la hipertensión,
 * docs/revision-fichas-3d.md (hito 3d).
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { animaciones } from '../src/app/animaciones';
import { comoFrase } from '../src/motor/valores';
import { rutaRepositorio, temaDelScript } from './temas';

const { tema, documentos, datos } = temaDelScript();
const { modelo, fichas } = tema;
const { capasVaso, queMirar } = tema.vista;

const casos = new Map(modelo.casos.map((c) => [c.id, c.nombre]));
const TIPOS = {
  causa: 'Causas', mecanismo: 'Mecanismos', salida: 'Salidas', analitica: 'Analítica',
  // Fase N6c: la natremia llama «Tratamientos» a sus fármacos.
  // IC6d: en la insuficiencia cardíaca, la IC6c.
  // G6c: en la glucemia, la G6c.
  farmaco: tema.id === 'hipertension' ? 'Fármacos (fase 4)' : `${tema.vista.textos.farmacos?.pestana ?? 'Fármacos'} (fase ${tema.id === 'insuficiencia-cardiaca' ? 'IC6c' : tema.id === 'glucemia' ? 'G6c' : 'N6c'})`,
  // G7e (D6 de docs/glucemia/revision-g7b-fable.md): la fase de cada tema.
  ejercicio: tema.id === 'hipertension' ? 'Ejercicio (fase 5)' : `Ejercicio (fase ${tema.id === 'insuficiencia-cardiaca' ? 'IC7c' : tema.id === 'glucemia' ? 'G7c' : 'N7c'})`,
} as const;

const l: string[] = [];
if (tema.id === 'hipertension') {
  l.push(
    '# Revisión de los textos del hito 3d (fichas)',
    '',
    'Documento generado con `npm run revision-fichas` a partir de `src/temas/hipertension/fichas.ts`, `src/temas/hipertension/vista.ts` (capas) y `src/app/animaciones.ts` (pasos). No lo edites a mano: corrige los datos y vuelve a generarlo.',
    '',
    '## Para la sesión de revisión (Fable 5.2)',
    '',
    '**Estado:** revisado por Fable 5.2 el 14 nov 2026 (`docs/revision-fichas-3d-fable.md`). Las correcciones de texto están aplicadas; de los cuatro «Cambios que tocarían el modelo», el 1 (frecuencia del hiperaldosteronismo) y el 4 (texto de la relación 39) están aplicados; el 2 (sistólica del hipotiroidismo) queda para una recalibración y el 3 (diabetes insípida) se deja como está. La lista siguiente sirve para revisiones futuras.',
    '',
    'Redactado por Opus 5.5 el 14 nov 2026 a partir de `docs/modelo-v2.1.md` (matices D1–D6 y decisiones O1–O6) y de la fisiología estándar; fuentes de cada relación en `docs/fuentes.md`. El 19 nov 2026 los avisos se reescribieron como matices clínicos, errores frecuentes o límites del modelo (`docs/revision-fuentes-fable.md`).',
    '',
    'Qué revisar en cada ficha:',
    '',
    '1. **Exactitud fisiológica** de «Qué es», «Qué hace» y «En este caso». «En este caso» debe cuadrar con las flechas del modelo calibrado en estado estable (tabla de casos de `docs/modelo-v2.1.md`).',
    '2. **Avisos (⚠)**: que recojan un matiz clínico, un error frecuente o un límite del modelo, y que sean correctos.',
    '3. **Tono y extensión**: español de España, frases cortas, para estudiantes de grado; 150–200 palabras por ficha. Sin cifras clínicas que el modelo no tiene.',
    '4. **Puntos dudosos** que conviene mirar en especial:',
    '   - Regaliz: el umbral (unos 50 g de regaliz o 100 mg de ácido glicirrícico al día durante dos semanas); comprobar la cifra y su fuente.',
    '   - Estenosis: displasia fibromuscular «en mujeres jóvenes».',
    '   - Hiperaldosteronismo: «causa endocrina más frecuente de hipertensión secundaria» frente a la etiqueta «rara» de la rueda.',
    '   - Caída de la filtración: que una obstrucción por cálculos tenga que ser bilateral (o en riñón único) para bajar la TFG total.',
    '   - SIADH: el texto de la sed (límite del modelo).',
    '   - Animaciones: secuencia de la aldosterona (receptor citoplasmático → núcleo → canales ENaC y bombas), 11β-HSD2, mácula densa y células granulares, y la formación de la placa.',
    '',
    'El texto «En este caso» que no está escrito a mano lo genera la interfaz a partir del modelo, con estas plantillas (en `src/app/ficha.ts`): «Sube. Tira hacia arriba sobre todo X (↑). Frena Y (↓).», «Normal: X tira hacia arriba e Y hacia abajo, y se compensan.» y «Normal: en este caso nada lo mueve de forma apreciable.». Cada relación lleva una etiqueta: «tira hacia arriba», «tira hacia abajo», «la que más pesa», «casi no influye ahora», «actúa desde «Días»».',
    '',
    'Devuelve las correcciones como una tabla (nodo, apartado, texto actual, propuesta, motivo) para que Edu las valide antes de aplicarlas.',
    '',
    '### Fase 4: fármacos (revisada)',
    '',
    '**Estado:** revisado por Fable 5.2 el 16 nov 2026 (`docs/revision-fase-4-fable.md`); las 46 correcciones, el aviso «Cuidado con la deshidratación» y los cambios del modelo 1, 2, 4 y 6 están aplicados con el visto bueno de Edu (el 3 y el 5, no). La lista siguiente sirve para revisiones futuras.',
    '',
    'Redactado por Opus 5.5 el 16 nov 2026: las 8 fichas de la sección «Fármacos», con el apartado «En la consulta de fisioterapia»; los textos de los casos 15 a 24 («Qué mirar» y nota, en `src/temas/hipertension/vista.ts` y `casos.ts`) y los avisos de interacción (`src/temas/hipertension/avisos.ts`) van al final de este documento. Qué revisar además de lo anterior:',
    '',
    '1. **Farmacología**: mecanismo, lugar de acción y efectos en la analítica de cada familia; que «En este caso» cuadre con las flechas de los casos 15 a 24.',
    '2. **Orientación a la fisioterapia**: que «En la consulta de fisioterapia» recoja lo que importa en la sesión (hipotensión ortostática, frecuencia cardíaca y ejercicio con betabloqueantes, calambres con diuréticos, edemas con calcioantagonistas…), sin consejos que correspondan al médico.',
    '3. **Avisos de interacción**: que el nivel («Contraindicado», «No se asocian», «Vigilar el potasio») y el texto sean correctos.',
    '4. **Límites del modelo** que conviene contar o no: el feocromocitoma con solo betabloqueante no muestra la crisis; en la hipertensión sistólica del mayor el calcioantagonista baja sobre todo la diastólica.',
    '',
    '### Fase 5: ejercicio (revisada)',
    '',
    '**Estado:** revisado por Fable 5.2 el 16 nov 2026 (`docs/revision-fase-5-fable.md`); las 34 correcciones, el aviso «El entrenamiento no trata el tumor» y los cambios del modelo 1 a 4 están aplicados con el visto bueno de Edu (el 5 se cuenta en los textos). La lista siguiente sirve para revisiones futuras.',
    '',
    'Redactado por Opus 5.5 el 16 nov 2026: las 5 fichas de la sección «Ejercicio», con «En la consulta de fisioterapia»; los textos de los casos 25 a 33 («Qué mirar» y nota) y los avisos del ejercicio van al final de este documento. Modelo y fuentes en `docs/modelo-v2.1.md` («Cambios de la fase 5»). Qué revisar además de lo anterior:',
    '',
    '1. **Fisiología del ejercicio**: respuesta aguda (simpático, retirada vagal, vasodilatación del músculo, sistólica y diastólica en el aeróbico y en la fuerza), hipotensión postejercicio y adaptaciones del entrenamiento; que «En este caso» cuadre con las flechas de los casos 25 a 33.',
    '2. **Dosificación y seguridad** en «En la consulta de fisioterapia»: pautas (150 min/semana, Borg 11–13, fuerza al 60–80 % de 1RM, isométrico 4 × 2 min), señales para parar, umbrales del ACSM (250/115, «establecidos de forma arbitraria» según Edwards 2024, PMID 38762832) y cuándo no hacer ejercicio intenso. No se ha encontrado en texto completo el umbral de 200/110 en reposo ni la caída de la sistólica de más de 10 mmHg: no se citan.',
    '3. **Avisos del ejercicio**: nivel y texto (feocromocitoma, tiroides, betabloqueante y Borg, alfabloqueante al terminar, deshidratación y calor, Valsalva).',
    '4. **Límites que conviene contar**: el modelo no tiene postura (la hipotensión ortostática del alfabloqueante solo la cuenta el aviso); la fuerza y el isométrico bajan la diastólica pero no la sistólica; con la rigidez de la edad el entrenamiento casi no baja la sistólica.',
    '',
  );

} else {
  l.push(
    `# Revisión de los textos del tema: ${tema.nombre}`,
    '',
    `Documento generado con \`npm run revision-fichas -- ${tema.id}\` a partir de \`${datos.fichas}\`, \`${datos.vista}\` («Qué mirar», textos de la vista y de la interfaz), \`${datos.casos}\` (notas) y \`src/app/animaciones.ts\` (pasos). No lo edites a mano: corrige los datos y vuelve a generarlo.`,
    '',
    ...(tema.id === 'natremia'
      ? [
          '## Para la sesión de revisión (Fable 5.2)',
          '',
          '**Estado:** textos provisionales, redactados por Opus 5.5 el 24 nov 2026 (fase N5) a partir de `docs/natremia/propuesta-modelo.md` (notas de los casos y «Errores frecuentes y matices» N1–N8), de la revisión de la D9 y de lo que muestra el modelo calibrado. Sin revisar.',
          '',
          'Qué revisar:',
          '',
          '1. **Exactitud fisiológica** de «Qué es», «Qué hace», «En este caso», los avisos y «Qué mirar». «En este caso» y «Qué mirar» deben cuadrar con las flechas del modelo calibrado (tabla de casos de la propuesta y `npm run calibrar -- natremia`).',
          '2. **Reglas de la revisión de la D9** (`docs/natremia/revision-d9-fable.md`, apartado 1): no decir que la sed responde antes o más que la ADH, ni que la angiotensina II da sed. Un test lo vigila con una expresión regular; conviene leerlo igualmente.',
          '3. **Corrección 2 de la vista** (`docs/natremia/vista-n4.md`): que se entienda que las células del cuerpo del dibujo no se adaptan porque solo se modela la adaptación de la célula del cerebro (nota bajo la vista, «Qué mirar» del caso 1 y ficha del volumen de las células del cerebro).',
          '4. **Tono y extensión**: español de España, frases cortas, para estudiantes de grado; sin cifras en mmol/L (el modelo no las da).',
          '5. **Escalón de las pérdidas digestivas** (E13): la frase del aviso de su ficha.',
          '',
          'Devuelve las correcciones como una tabla (nodo o caso, apartado, texto actual, propuesta, motivo) para que Edu las valide antes de aplicarlas.',
          '',
          '### Fase N6c: tratamientos (revisados)',
          '',
          '**Estado:** redactados por Opus 5.5 el 25 nov 2026 (las 8 fichas de la sección «Tratamientos», el «Qué mirar» de los casos 15 a 36, los textos de la escala «Horas» y de la partida, y el aviso de corrección rápida con sus dos niveles) y revisados por Fable 5.2 (`docs/natremia/revision-n6c-fable.md`). Edu aprobó U1–U27 y Q1–Q7 el 26 nov 2026 y se aplicaron ese día, copiados tal cual. Fuentes nuevas: 41219109 (límite de 10, y de 8 si el riesgo es alto; sustituye a 41589540 en el aviso) y frases nuevas de 40272897, 39009016 y 38652561.',
          '',
          '### Fase N7c: ejercicio (SIN REVISAR)',
          '',
          '**Estado:** redactados por Opus 5.5 el 26 nov 2026, pendientes de Fable 5.2: las 4 fichas nuevas (E6 «Prueba de resistencia», E7 «Bebida el día de la prueba», E8 «Calor» y M16 «Sudor», sección «Ejercicio»), los «En este caso» de los casos 37–48 en otras fichas (ADH, volumen de las células del cerebro, osmolaridad urinaria, creatinina, salino 0,9 %, salino hipertónico y restricción hídrica), el «Qué mirar» de los casos 37–48, los textos de la interfaz del día de la prueba y el aviso de hiponatremia del ejercicio (con una frase nueva: «pueden empezar horas después de la meta», PMID 17465635). Sin fuentes nuevas: las frases ya están cotejadas en las relaciones 251–260, en los casos 37–48 y en el aviso.',
          '',
          'Qué revisar, además de los puntos 1, 2 y 4:',
          '',
          '1. **Los 10 errores frecuentes** del apartado 6 de `docs/natremia/revision-n7-fable.md`: 1, 2, 4 y 6 en la ficha de la bebida (aviso y consulta); 3 en el sudor; 5 en el aviso y en la consulta de la prueba; 7 y 10 en la prueba; 8 en el calor; 9 en la osmolaridad urinaria (casos 37 y 38). La cuenta de la lección 4 (sudor) va sin cifras en mmol/L.',
          '2. **K2:** el caso 39 es «el mismo hábito de bebida, un día sin prueba»: no es la misma agua que el 38 (ficha de la bebida, «Qué mirar» del 39 y límite del simulador).',
          '3. **K6:** la creatinina no se mueve en la maratón en fresco (caso 37), aunque en corredores reales sube en la mayoría (aviso de la prueba y ficha de la creatinina).',
          '4. **K7:** la ADH del caso 38 es «ni alta ni frenada: tendría que estar frenada»; nunca «ADH alta» ni su signo. La ADH alta se enseña con la ultra (caso 47).',
          '5. **K11:** el calor no depende de la prueba (aviso del calor).',
          '6. **Aviso de hiponatremia del ejercicio** (S15–S17) y su sitio en la interfaz: junto a la célula del cerebro y, en el móvil, en «Qué mirar».',
          '',
          '',
        ]
      : []),
    ...(tema.id === 'glucemia'
      ? [
          '## Para la sesión de revisión (Fable 5.2)',
          '',
          '**Estado:** textos provisionales, redactados por Opus 5.5 el 28 nov 2026 (fase G5) a partir de `docs/glucemia/propuesta-modelo.md` (notas de los casos y errores frecuentes G-E1–G-E16), de los textos provisionales del diseño (`docs/glucemia/vista-g4.md`) y de la revisión de la calibración (`docs/glucemia/revision-g3-fable.md`: G1, G3, G4, G9, G23 y G25). Sin revisar. La lista de lo nuevo de la G5 está en `docs/glucemia/vista-g4.md`, «Textos de la G5».',
          '',
          'Qué revisar:',
          '',
          '1. **Exactitud fisiológica** de «Qué es», «Qué hace», «En este caso», los avisos y «Qué mirar», con las flechas del modelo calibrado (`npm run calibrar -- glucemia`). «Qué mirar» describe además lo que se ve en el dibujo (gránulos, grifos, llaves, puertas, rebosadero): que cuadre con la tabla «valor del modelo → propiedad visual» de `vista-g4.md`.',
          '2. **Errores frecuentes G-E**: que salgan donde se ven (avisos «Un error frecuente…»). G-E7 (ejercicio) y G-E10 (hipoglucemia del diabético) esperan a la G6 y la G7.',
          '3. **Textos que pidió la revisión de la calibración**: G1 (aviso del déficit), G3 (aviso propio «Glucógeno vacío», abajo), G4 (la diuresis remite al caso 4) y G9 (glucogenólisis).',
          '4. **Ficha del mapa glucosa–cetonas** (al final de las fichas): que se entienda que los cortes son los de la flecha y que la acidosis la dice el bicarbonato.',
          '5. **Tono y extensión**: español de España, frases cortas; sin cifras en mg/dL ni mmol/L (las trae la G8).',
          '',
          'Devuelve las correcciones como una tabla (nodo o caso, apartado, texto actual, propuesta, motivo) para que Edu las valide antes de aplicarlas.',
          '',
          '**G5c:** revisados por Fable 5.2 (`docs/glucemia/revision-g5-fable.md`) y aplicados.',
          '',
          '### Fase G7c: ejercicio (revisados)',
          '',
          '**Estado:** redactados por Opus 5.5 el 3 dic 2026 y revisados por Fable 5.2 en la G7d (`docs/glucemia/revision-g7b-fable.md`: K1–K14, W1–W34, D1–D6); aprobada por Edu el 3 dic 2026 con las opciones principales y aplicada en la G7e. Lo revisado: las fichas de la sesión aeróbica y del entrenamiento aeróbico (con «En la consulta de fisioterapia», en párrafos, con las cifras de X24 y sus fuentes), los «En este caso» de los casos 45–60 en las causas, el «Qué mirar» de los casos 45–60, las notas de la sesión bajo el dibujo, los avisos de «no empezar» (X12, X13), la nota de precaución (X14), la de la hipoglucemia tardía (X16) y los textos de la hipoglucemia en la sesión (X15). Los rótulos del músculo («se contrae», «repone glucógeno») son nuevos.',
          '',
          '### Fase G6c: tratamientos (SIN REVISAR)',
          '',
          '**Estado:** redactados por Opus 5.5 el 28 nov 2026, pendientes de Fable 5.2: las 9 fichas de los tratamientos (sección «Tratamientos», con «En la consulta de fisioterapia», los textos del apartado 8 de `docs/glucemia/revision-g6-fable.md` sin PMID y con lo que no tiene artículo, el supuesto S5, como consejo prudente), los «En este caso» de los casos 16–44 en las causas y los tratamientos, el «Qué mirar» de los casos 16–44, los textos de «Horas» (notas, interruptor de la partida, «en la partida», «empieza ahora», nota bajo el dibujo y la jeringa de la leyenda) y los avisos de hipoglucemia y de cetonas (abajo). Cambian además la ficha de la comida («en Minutos y en Horas»), la del estrés agudo y la del mapa (la euglucémica).',
          '',
          'Qué revisar, además de los puntos 1, 4 y 5:',
          '',
          '1. **Las reglas de la revisión de la G6:** el segundo grado de hipoglucemia nunca es «grave» (J15); el glucagón «gasta parte del depósito», nunca «lo vacía», y su techo es un límite (J12); el alcohol, siempre con «quizá» (29393039); las cetonas bajan a la vez que la glucosa en el simulador y en el paciente tardan más (J22, casos 24 y 25); en la tipo 1 el iSGLT2 tapa la glucosa y no sube las cetonas (caso 37).',
          '2. **Los errores frecuentes G-E17–G-E26** en los avisos de las fichas de los tratamientos (J25), con «en la serie clásica» para la sulfonilurea.',
          '3. **El supuesto S1 no aceptado:** la ficha del agonista de GLP-1 dice que en la tipo 1 frena algo el glucagón y no quita la cetoacidosis (20207828).',
          '4. **Los casos 44b y 44c** cambian respecto a la revisión por J1 (la basal va en la partida): «lleva unos días con la mitad» (partida aguda) y «un suplemento de insulina rápida».',
          '',
        ]
      : []),
    ...(tema.id === 'insuficiencia-cardiaca'
      ? [
          '## Estado',
          '',
          '**Revisados por Fable 5.2** (`docs/insuficiencia-cardiaca/revision-ic5-fable.md`): F1–F3, V1–V14 y T1–T52, con la ficha del perfil hemodinámico (apartado 5) y las decisiones P1–P10. Aprobada por Edu el 27 nov 2026 con las opciones principales y aplicada ese día (fase IC5b). Fuentes nuevas: 29206701, 19781426, 28602367, 38704338 y una frase más de 12767667, cotejadas.',
          '',
          '### Fase IC6c: tratamientos (revisados)',
          '',
          '**Estado:** redactados por Opus 5.5 el 27 nov 2026 (las 10 fichas de los tratamientos, los «En este caso» y el «Qué mirar» de los casos 16–40, los textos de «Horas» y los avisos de potasio y de combinación) y revisados por Fable 5.2 (`docs/insuficiencia-cardiaca/revision-ic6b-fable.md`, W1–W48). Edu la aprobó el 27 nov 2026 con las opciones principales y se aplicó ese día (fase IC6d), copiada tal cual, con los apartados «En la consulta de fisioterapia» de los 10 tratamientos (W39–W48). Fuentes nuevas: 17846286 y frases nuevas de 34449189 y 10471456; la de 24778550 es la de la sesión de ejercicio.',
          '',
        ]
      : []),
  );
}

for (const [tipo, titulo] of Object.entries(TIPOS)) {
  // Fuera de la hipertensión, sin las secciones vacías (la natremia no tiene ejercicio).
  if (tema.id !== 'hipertension' && !modelo.nodos.some((x) => x.tipo === tipo)) continue;
  l.push(`## ${titulo}`, '');
  for (const n of modelo.nodos.filter((x) => x.tipo === tipo)) {
    const f = fichas[n.id];
    l.push(`### ${n.codigo} · ${n.nombre}`, '');
    l.push(`**Qué es.** ${f.queEs}`, '');
    l.push(`**Qué hace.** ${f.queHace}`, '');
    if (f.animacion) l.push(`**Animación:** ${f.animacion}${f.capas ? ' · botón «Ver las capas en el vaso»' : ''}`, '');
    else if (f.capas) l.push('**Botón** «Ver las capas en el vaso»', '');
    const enCaso = Object.entries(f.enCaso ?? {});
    if (enCaso.length) {
      l.push('**En este caso**', '');
      for (const [id, t] of enCaso) l.push(`- Caso ${id} (${casos.get(Number(id))}): ${t}`);
      l.push('');
    }
    if (f.consulta) l.push(`**En la consulta de fisioterapia.** ${f.consulta}`, '');
    // Un aviso en dos párrafos (T9 de la revisión de la IC5): los dos en la cita.
    if (f.aviso) l.push(`> ⚠ ${f.aviso.split('\n\n').join('\n>\n> ')}`, '');
  }
}
// Revisión de la IC5 (P1): la ficha del indicador principal, que no es un nodo.
const fi = tema.vista.textos.fichaIndicador;
if (fi) {
  l.push('## Ficha del indicador principal', '', `### ${fi.titulo}`, '', `*${fi.tipo}.* La abren el indicador y «${fi.terminos.join('», «')}».`, '');
  for (const a of fi.apartados) l.push(`**${a.titulo}.** ${a.texto}`, '');
  l.push(`**${fi.tituloEnlaces}:** ${fi.enlaces.map((e) => `${modelo.nodos.find((n) => n.id === e.id)?.nombre ?? e.id} (${e.explicacion})`).join(' · ')}`, '');
  if (fi.aviso) l.push(`> ⚠ ${fi.aviso}`, '');
}

// Fuera de la hipertensión, los casos de tratamiento van en «Qué mirar en cada caso».
const conFarmacos = tema.id === 'hipertension' ? modelo.casos.filter((x) => x.farmacos && !x.ejercicio) : [];
if (conFarmacos.length) l.push('## Casos con fármacos (fase 4)', '');
for (const c of conFarmacos) {
  l.push(`### ${c.id} · ${c.nombre}`, '', `**Qué mirar.** ${queMirar[c.id] ?? '—'}`, '', `**El fármaco.** ${c.nota ?? '—'}`, '');
}
// Fuera de la hipertensión, los casos de ejercicio van en «Qué mirar en cada caso».
const conEjercicio = tema.id === 'hipertension' ? modelo.casos.filter((x) => x.ejercicio) : [];
if (conEjercicio.length) l.push('## Casos con ejercicio (fase 5)', '');
for (const c of conEjercicio) {
  l.push(`### ${c.id} · ${c.nombre}`, '', `**Qué mirar.** ${queMirar[c.id] ?? '—'}`, '', `**El ejercicio.** ${c.nota ?? '—'}`, '');
}
const interacciones = modelo.avisos?.interacciones ?? [];
const condiciones = (i: (typeof interacciones)[number]) =>
  [...i.todas, ...(i.alguna ? [`alguno de ${i.alguna.join(' o ')}`] : []), ...(i.requiere ? [`alguno de ${i.requiere.join(' o ')}`] : []), ...(i.ninguna ? [`sin ${i.ninguna.join(', ')}`] : []), ...(i.momentos ? [`solo ${i.momentos.join(' o ')}`] : []), ...(i.escalas ? [`solo en ${i.escalas.join(' o ')}`] : [])].join(' + ');
if (interacciones.length) l.push(tema.id === 'hipertension' ? '## Avisos de interacción (fases 4 y 5)' : tema.id === 'natremia' ? '## Interacciones de los tratamientos (fase N8)' : tema.id === 'glucemia' ? '## Interacciones de los tratamientos (fase G8b)' : '## Combinaciones de tratamientos (fase IC6c)', '');
for (const i of interacciones) l.push(`- **${i.titulo}** (${i.nivel}; ${condiciones(i)}): ${i.texto}`);
if (interacciones.length) l.push('');
// Fase N8: en la natremia, también las notas entre causas (en la hipertensión están en docs/notas-interaccion.md).
const notasTema = tema.id === 'hipertension' ? [] : modelo.avisos?.notas ?? [];
if (notasTema.length) l.push(`## Notas entre causas (fase ${tema.id === 'glucemia' ? 'G8b' : 'N8'})`, '', ...notasTema.map((i) => `- **${i.titulo}** (${condiciones(i)}${i.signo ? `; extremo: ${Object.entries(i.signo).map(([id, x]) => `${id} ${x > 0 ? '+' : '−'}`).join(', ')}` : ''}): ${i.texto}`), '');
// Fase IC8b: los textos de los valores orientativos (la insuficiencia cardíaca, para la revisión de la IC8c; G8b: y la glucemia, para la G8c).
if (tema.id === 'insuficiencia-cardiaca' || tema.id === 'glucemia') {
  const vo = tema.valores.orientativos;
  l.push(`## Valores orientativos (fase ${tema.id === 'glucemia' ? 'G8b' : 'IC8b'})`, '', `Unidad, rango normal y aclaración de cada valor (salen en la ficha con la opción de Ajustes); en «sin cifra», lo que se dice en lugar de la cifra${tema.id === 'glucemia' ? '; en «segunda unidad», la que sale entre paréntesis en la ficha' : ''}.`, '');
  for (const [id, d] of Object.entries(vo)) {
    const sin = d.sinCifra ? ` Sin cifra: ${Object.entries(d.sinCifra).map(([k, t]) => `${k}, «${t}»`).join('; ')}.` : '';
    const seg = d.segunda ? ` Segunda unidad: ${d.segunda.unidad}.` : '';
    // Fase G8d (D1 y Z1): la aclaración como sale en la ficha (frase propia) y, si la hay, la de fuera del estado estable.
    const momento = d.aclaracionMomento ? ` *Fuera del estado estable.* ${comoFrase(d.aclaracionMomento)}` : '';
    l.push(`- **${modelo.nodos.find((n) => n.id === id)?.nombre ?? id}** (${d.unidad}; normal ${d.normal}): ${d.aclaracion ? `${d.aclaracionMomento ? '*En estado estable.* ' : ''}${comoFrase(d.aclaracion)}` : '—'}${momento}${sin}${seg}`);
  }
  l.push('', `**Nota fija (Ajustes):** ${tema.valores.nota}`, '');
}

if (capasVaso.length) {
  l.push('## Rotular capas', '');
  capasVaso.forEach((c, i) => l.push(`${i + 1}. **${c.nombre}** (${c.vaso}): ${c.texto}`));
  l.push('');
}

// Temas distintos de la hipertensión: «Qué mirar» y nota de cada caso, y textos de la vista y de la interfaz.
if (tema.id !== 'hipertension') {
  const t = tema.vista.textos;
  l.push('## Qué mirar en cada caso', '');
  for (const c of modelo.casos) {
    l.push(`### ${c.id} · ${c.nombre}`, '', `**Qué mirar.** ${queMirar[c.id] ?? '—'}`, '');
    if (c.nota) l.push(`**${c.farmacos ? t.farmacos?.rotuloNota ?? 'El fármaco.' : 'La fisiología.'}** ${c.nota}`, '');
  }
  l.push('## Textos de la vista y de la interfaz', '');
  l.push(`- **Subtítulo:** ${t.subtitulo}`, `- **Cómo empezar:** ${t.comoEmpezar}`);
  if (t.comoLeer) l.push(`- **Cómo leer la vista:** ${t.comoLeer}`);
  if (t.notaVista) l.push(`- **Nota bajo la vista:** **${t.notaVista.titular}** ${t.notaVista.texto}`);
  l.push(`- **Lo que muestra la vista:** ${tema.vista.propiedadesVaso.map((p) => `${p.propiedad} (${p.texto})`).join(' · ')}`);
  if (t.fichaEstudio) l.push(`- **Preguntas de la hoja de trabajo:**`, ...t.fichaEstudio.preguntas.map((p, i) => `  ${i + 1}. ${p}`));
  // Fase G5 (glucemia): notas de cada escala bajo el dibujo, leyenda de formas, la HbA1c fuera del estado estable y los avisos propios de tope.
  const central = tema.vista.central;
  if (central.tipo === 'glucemia') {
    l.push(...Object.entries(central.notasEscala).map(([e, n]) => `- **Nota bajo el dibujo (${e}):** ${n}`));
    l.push(`- **Leyenda de formas:** ${central.leyenda.map((x) => x.texto).join(' · ')}`);
    // Fase G7c: notas de la sesión bajo el dibujo.
    l.push(...Object.entries(central.notasSesion ?? {}).map(([mo, n]) => `- **Nota bajo el dibujo en la sesión (${mo}):** ${n}`));    // Fase G8b (T1): la línea de la leyenda en un reto sin corregir.
    if (central.leyendaReto) l.push(`- **Leyenda en un reto sin corregir (fase G8b, T1):** ${central.leyendaReto}`);
  }
  // Fase G8b (T2): la regla del panel del reto.
  if (t.reglaReto) l.push(`- **Regla en el panel del reto (fase G8b, T2):** ${t.reglaReto}`);
  if (tema.vista.analiticaSoloEstable) l.push(`- **Analítica fuera del estado estable** (${tema.vista.analiticaSoloEstable.nodos.join(', ')}): «—» y «${tema.vista.analiticaSoloEstable.texto}»`);
  for (const [id, x] of Object.entries(modelo.avisos?.fueraDeRango.textoNodo ?? {})) l.push(`- **Aviso propio de tope (${id}, ${x.signo < 0 ? 'por abajo' : 'por arriba'}):** chip «${x.etiqueta}»; texto: ${x.texto}`);
  if (t.horas) {
    l.push(
      `- **Escala «Horas», nota con partida crónica:** ${t.horas.nota.cronica}`,
      `- **Escala «Horas», nota con partida aguda:** ${t.horas.nota.aguda}`,
      `- **Interruptor de la partida:** ${t.horas.partida.titulo}: ${t.horas.partida.aguda} · ${t.horas.partida.cronica}. Ayuda: ${t.horas.partida.ayuda}`,
      `- **Sueros fuera de «Horas»:** pastilla «${t.horas.soloHoras}»; nota del panel: ${t.horas.soloHorasFuera}`,
    );
    if (t.horas.notaTope) l.push(`- **Nota de tope en «Horas» (fase IC6c):** **${t.horas.notaTope.titulo}.** ${t.horas.notaTope.texto}`);
    if (t.horas.enPartida) l.push(`- **Tratamientos de base en «Horas» (fase G6c, J1):** pastilla «${t.horas.enPartida}»`);
    if (t.horas.empiezaAhora) l.push(`- **La comida y el estrés en «Horas» (fase G6c, J29):** pastilla «${t.horas.empiezaAhora}»`);
  }
  if (t.prueba) {
    l.push(
      `- **Pestaña «Ejercicio» (fase N7c):** rótulo «${t.prueba.rotulo}» · ${t.prueba.detalle}; ayuda: «Gira una rueda · toca la placa para ver la ficha»`,
      `- **«Horas» el día de la prueba:** escala «${t.prueba.tiempo}»; nota: ${t.prueba.notaHoras}`,
      `- **Ruedas de la prueba fuera de «Horas»:** ${t.prueba.fuera}`,
      `- **Niveles de las ruedas:** ${modelo.nodos.filter((n) => n.tipo === 'ejercicio').map((n) => `${n.nombre}: ${(n.niveles ?? []).map(([, x]) => x).join(', ')}`).join(' · ')}`,
    );
  }
  l.push('');
  const cr = modelo.avisos?.correccionRapida;
  if (cr) {
    l.push('## Aviso de corrección rápida (fase N6c)', '');
    for (const n of cr.niveles) l.push(`- **${n.titulo}** (${n.nivel}; natremia de partida ${n.natremiaPartida.join(' o ')}${n.subidaMinima !== undefined ? ` y subida de ${String(n.subidaMinima).replace('.', ',')} o más` : ''}): ${n.texto}`);
    l.push('');
  }
  const pa = modelo.avisos?.potasioAlto;
  if (pa) l.push('## Aviso de potasio alto (fase IC6c)', '', `- **${pa.titulo}** (con el potasio desde ${String(pa.umbral).replace('.', ',')} y ${pa.farmaco} desde ${String(pa.dosisMinima).replace('.', ',')}): ${pa.texto}`, '');
  const hg = modelo.avisos?.hipoglucemia;
  if (hg) {
    l.push('## Aviso de hipoglucemia (fase G6c)', '');
    for (const n of hg.niveles) l.push(`- **${n.titulo}** (glucemia desde ${String(n.umbral).replace('.', ',')}, con ${hg.farmacos.join(', ')} desde ${String(hg.dosisMinima).replace('.', ',')}): ${n.texto}`);
    // Fase G7c (X15): con «Durante» o «Al terminar».
    for (const [k, x] of Object.entries(hg.sesion ?? {})) l.push(`- **${x.titulo}** (en la sesión, grado ${k}): ${x.texto}`);
    l.push('');
  }
  const ce = modelo.avisos?.cetonas;
  if (ce) {
    l.push('## Avisos de cetonas (fase G6c)', '');
    for (const [k, x] of Object.entries(ce.textos)) l.push(`- **${x.titulo}** (${k}): ${x.texto}`);
    l.push('');
  }
  const sg = modelo.avisos?.sesionGlucemia;
  if (sg) {
    l.push('## Avisos y notas de la sesión de ejercicio (fase G7c, revisados en la G7e)', '');
    for (const [k, x] of Object.entries(sg.textos)) l.push(`- **${x.titulo}** (no empezar: ${k}): ${x.texto}`);
    const p = sg.precaucion, num = (x: number) => String(x).replace('.', ',');
    l.push(
      `- **${p.tipo1.titulo}** (nota, «Antes» y «Durante»; ${p.deficit.causa} desde ${num(p.deficit.minimo)}, glucemia de antes hasta ${num(p.tipo1.hasta)}): ${p.tipo1.texto}`,
      `- **${p.otros.titulo}** (nota, «Antes» y «Durante»; los demás, glucemia de antes hasta ${num(p.otros.hasta)}): ${p.otros.texto}`,
      `- **${sg.tardia.titulo}** (nota, «Al terminar»): ${sg.tardia.texto}`,
      '- Ninguna de las tres notas sale con un aviso de «no empezar» ni con cetoacidosis en reposo (K7).',
      '',
    );
  }
  const he = modelo.avisos?.hiponatremiaEjercicio;
  if (he) l.push('## Aviso de hiponatremia del ejercicio (fase N7c)', '', `- **${he.titulo}** (en «Horas», con la prueba y la natremia de partida «=», si la natremia sale «↓» o menos): ${he.texto}`, '');
}

// Las animaciones que usan las fichas del tema (en la hipertensión, todas).
const usadas = new Set(Object.values(fichas).map((f) => f.animacion));
const propias = Object.entries(animaciones).filter(([id]) => usadas.has(id));
if (propias.length) l.push('## Animaciones', '');
for (const [id, a] of propias) {
  l.push(`### ${id} · ${a.titulo}`, '', `Descripción para lector de pantalla: ${a.descripcion}`, '');
  a.pasos.forEach((p, i) => l.push(`${i + 1}. ${p.texto}`));
  l.push('', `> ${a.nota}`, '');
}

const salida = rutaRepositorio(documentos.fichas);
mkdirSync(dirname(fileURLToPath(salida)), { recursive: true });
writeFileSync(salida, l.join('\n'));
console.log(`${documentos.fichas} generado`);
