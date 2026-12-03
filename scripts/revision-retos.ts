/**
 * Genera el documento de retos de un tema a partir de sus datos (npm run
 * revision-retos -- [tema]). En la hipertensión, docs/retos.md a partir de
 * src/temas/hipertension/retos.ts. No se edita a mano.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { flecha, simular } from '../src/motor/motor';
import { entradasDelReto } from '../src/motor/reto';
import { rutaRepositorio, temaDelScript } from './temas';

const { tema, documentos, datos } = temaDelScript();
const m = tema.modelo;
const retos = tema.retos;
const nombre = (id: string) => m.nodos.find((n) => n.id === id)!.nombre;
const L: string[] = [];
if (tema.id === 'hipertension') {
  L.push('# Modo reto (fase 6, 17 nov 2026)', '');
  L.push('Once pacientes con las causas ocultas: cuatro de una causa, cuatro de dos y dos con un fármaco ya puesto, de menos a más difícil, y el de la lateralidad de la estenosis (fase 7). Son datos del tema (`src/temas/hipertension/retos.ts`). Este documento se genera a partir de ellos (`npm run revision-retos`); si se cambia un reto, hay que regenerarlo. Revisados por Fable 5.2 (`docs/revision-fase-6-fable.md`).', '');
  L.push('**Reglas** (vigiladas por `tests/retos.test.ts`): ningún reto es una «Combinación hipotética»; las claves son flechas del modelo en estado estable y ninguna está en el tope de escala; si una recalibración cambia una clave, el test falla.', '');
} else {
  L.push(`# Modo reto: ${tema.nombre}`, '');
  L.push(`${retos.length} pacientes con las causas ocultas. Son datos del tema (\`${datos.retos}\`). Este documento se genera a partir de ellos (\`npm run revision-retos -- ${tema.id}\`); si se cambia un reto, hay que regenerarlo.`, '');
}
if (tema.id === 'natremia') {
  L.push('Fase N8. Borrador en `docs/natremia/propuesta-n8.md` y revisión de Fable 5.2 en `docs/natremia/revision-n8-fable.md` (T1–T12), aprobada por Edu el 27 nov 2026 con las opciones principales. Textos provisionales hasta la N8c.', '');
  L.push('**Reglas** (vigiladas por `tests/retos-natremia.test.ts`): ningún reto es una «Combinación hipotética»; las claves son flechas del modelo en la escala y la partida del reto, y ningún valor vigilado está en el tope de escala; el aviso de corrección rápida sale solo en el reto 11 y el de hiponatremia del ejercicio solo en el 12.', '');
  L.push('**Reglas de redacción:** si el enunciado da 65 años o más, la edad va en la solución; si dice que come muy poco, la dieta pobre en solutos; si dice que no puede beber o bebe poco, el acceso al agua; si dice que bebe mucho, la polidipsia (T22; esta última no la puede comprobar el test).', '');
}
if (tema.id === 'insuficiencia-cardiaca') {
  L.push('Fase IC8b. Borrador en `docs/insuficiencia-cardiaca/propuesta-ic8.md` y revisión de Fable 5.2 en `docs/insuficiencia-cardiaca/revision-ic8-fable.md` (T1–T13), aprobada por Edu el 27 nov 2026 con las opciones principales: la estenosis aórtica (reserva R2) en el sitio del 5. Textos revisados por Fable 5.2 en la IC8c (`docs/insuficiencia-cardiaca/revision-ic8c-fable.md`, Y1–Y27 y D1), aprobada por Edu el 27 nov 2026 con las opciones principales y aplicada en la IC8d.', '');
  L.push('**Reglas** (vigiladas por `tests/retos-insuficiencia-cardiaca.test.ts`): ningún reto es una «Combinación hipotética»; las claves son flechas del modelo en la escala, la partida y el momento del reto, y ningún valor vigilado está en el tope de escala (tampoco en la partida ni en el reposo); el aviso de potasio alto sale solo en el reto 9 y «La presión no sube con el esfuerzo» solo en el 12; «Sesión no indicada» en ninguno; el perfil de cada reto, salvo el del 4 (el gasto está a 0,04 del corte).', '');
  L.push('**Reglas de redacción:** si el enunciado da 65 años o más, la edad va en la solución; si dice que el paciente toma un tratamiento, está en la pestaña «Tratamientos» (si no, está vacía: en el reto 7 es la pista); el tipo de insuficiencia no se nombra si es la respuesta (T3: retos 6, 7, 8, 9, 11, 12 y 13); «Lo que lo delataba» no cita números de caso ni valores del modelo (T4); si la palabra de la flecha choca con la cifra orientativa, se dice con el verbo («sube mucho», Y7 de la IC8c); un dato del enunciado o de la solución que no está en las fichas lleva su frase en `fuentes`, cotejada como las de los casos (el reto 5).', '');
  L.push('**Reto 7:** marcar también «sal alta» da «A medias», con «Sobra: sal alta»: es la lección (T7). **Reto 11:** tres causas (el nivel «dos» es «más de una», P4); la respuesta admite hasta tres.', '');
}
if (tema.id === 'glucemia') {
  L.push('Fase G8b. Borrador en `docs/glucemia/propuesta-g8.md` y revisión de Fable 5.2 en `docs/glucemia/revision-g8-fable.md` (T1–T15), aprobada por Edu el 3 dic 2026 con las opciones principales: los 13 retos, con el 8 en déficit 0,55 y ayuno 0,5 (T9), el 9 con la rápida en 0,5 (T10) y el 13 con comida 0,6, bolo 0,4 y la captación del músculo como clave (T14). Textos provisionales hasta la G8c.', '');
  L.push('**Reglas** (vigiladas por `tests/retos-glucemia.test.ts`): ningún reto es una «Combinación hipotética»; las claves son flechas del modelo en la escala, la partida y el momento del reto (en «Antes» con algo encima, el paciente justo antes de empezar), con 0,015 de margen como mínimo, y ningún valor vigilado está en el tope de escala (tampoco en la partida, el reposo ni el «antes»); el mapa de cada reto; los avisos: cetoacidosis en el 1, la euglucémica en el 8, hipoglucemia importante en el 9, «no empezar» solo en el 11, hipoglucemia en la sesión en el 12 y el 13, la nota de precaución en el 12 y la de la hipoglucemia tardía en el 13; y lo que cuentan los textos (T15).', '');
  L.push('**Reglas de redacción:** si el enunciado nombra el tipo de diabetes, sus ruedas van en la solución (tipo 1: déficit de insulina; tipo 2: resistencia y déficit), y la regla sale escrita en el panel solo en esos retos, con el texto de su tipo (T2, Y1); si dice que ha comido, la comida va en la solución (el 13); si dice que toma un tratamiento, está en la pestaña «Tratamientos», y si hace ejercicio, en «Ejercicio»; «Lo que lo delataba» no cita números de caso ni valores del modelo; «muy» solo con flecha doble; con corticoides, «actividad glucocorticoide» y no «cortisol muy alto» (T5); un dato que no sale del modelo ni de las fichas lleva su frase en `fuentes`.', '');
  L.push('**Reto 6:** marcar solo la resistencia da «A medias», con «Te falta: déficit de insulina»: es la lección. **Reto 9:** marcar también la comida da «A medias», con «Sobra» (P4). **Retos 7, 8 y 12:** tres causas, dos dichas (la tipo 2, P3).', '');
}
const conExtremos = tema.id !== 'hipertension' || retos.some((r) => Object.values(r.causas).some((x) => x < 0));
L.push(`**Corrección:** acierto si la respuesta coincide con las causas; a medias si acierta alguna (aunque falte o sobre otra); fallo si no acierta ninguna. ${tema.id === 'insuficiencia-cardiaca' ? 'Se eligen hasta tres causas (el reto 11 tiene tres). En la sal cuenta el extremo (alta o baja).' : tema.id === 'glucemia' ? 'Se eligen hasta tres causas (los retos 7, 8 y 12 tienen tres).' : 'Se eligen una o dos causas.'}${conExtremos && tema.id !== 'insuficiencia-cardiaca' && tema.id !== 'glucemia' ? ' En una rueda de dos extremos cuenta el extremo (T1): SIADH y diabetes insípida central son la misma rueda, pero no la misma respuesta. En los retos del día de la prueba, la bebida está oculta y cuenta como una causa más (T2).' : ''}`, '');
const NOMBRE_ESCALA: Record<string, string> = { minutos: 'Minutos', horas: 'Horas', dias: 'Días', estable: 'Estado estable' };
const NIVEL: Record<string, string> = { una: 'una causa', dos: tema.id === 'insuficiencia-cardiaca' ? 'más de una causa' : 'dos causas', farmaco: tema.id === 'insuficiencia-cardiaca' ? 'con tratamiento' : 'con fármaco', prueba: 'el día de la prueba', ejercicio: 'ejercicio' };
const NOMBRE_MOMENTO: Record<string, string> = { antes: 'Antes', durante: 'Durante', despues: 'Al terminar' };
const PARTIDA = tema.vista.textos.horas?.porDefecto ?? 'cronica';
const diaDePrueba = (r: (typeof retos)[number]) => Object.keys(r.ejercicio ?? {}).some((id) => tema.mandos.prueba?.includes(id));
const extremo = (id: string, x: number) => {
  const n = m.nodos.find((y) => y.id === id)!;
  return n.etiquetas && n.rango[0] < 0 && n.rango[1] > 0 ? `, ${n.etiquetas[x < 0 ? 0 : 1]}` : '';
};
for (const r of retos) {
  const e = entradasDelReto(r, PARTIDA);
  const v = simular(m, { ...e.causas, ...e.farmacos, ...e.ejercicio }, e.escala, { variantes: r.variantes, momento: e.momento, ...(e.escala === 'horas' ? { partida: e.partida } : {}) }).valores;
  const causas = Object.entries(r.causas).map(([id, x]) => `${nombre(id)} (${x}${extremo(id, x)}${r.variantes?.[id] ? `, ${m.nodos.find((n) => n.id === id)?.variantes?.find((va) => va.id === r.variantes![id])?.corto}` : ''})`);
  const ocultas = (r.ocultas ?? []).map((id) => `${nombre(id)} (${r.ejercicio?.[id]}${extremo(id, r.ejercicio?.[id] ?? 0)}), oculta`);
  const farm = r.farmacos ? ` · ${tema.vista.textos.farmacos ? 'tratamiento' : 'fármaco'}: ${Object.keys(r.farmacos).map(nombre).join(', ')}` : '';
  const visibles = Object.entries(r.ejercicio ?? {}).filter(([id]) => !r.ocultas?.includes(id));
  const ej = visibles.length ? ` · a la vista: ${visibles.map(([id, x]) => `${nombre(id)} (${x})`).join(', ')}` : '';
  L.push(`## Reto ${r.id} · ${NIVEL[r.nivel]}`, '');
  L.push(`**Solución:** ${[...causas, ...ocultas].join(' + ')}${farm}${ej}`, '');
  if (tema.id !== 'hipertension') L.push(e.momento !== 'antes'
    ? `**Momento:** ${NOMBRE_MOMENTO[e.momento]} la sesión (desde el estado estable)`
    : `**Escala:** ${NOMBRE_ESCALA[e.escala]}${e.escala === 'horas' ? (diaDePrueba(r) ? ' (el día de la prueba)' : `, partida ${e.partida === 'aguda' ? 'aguda' : 'crónica'}`) : ''}`, '');
  L.push(`**Enunciado:** ${r.enunciado}`, '');
  L.push('**Pistas:**', '', ...r.pistas.map((p, i) => `${i + 1}. ${p}`), '');
  L.push('**Lo que lo delataba:**', '', ...r.delata.map((d) => `- ${d}`), '');
  // En la natremia, con el valor del modelo (los márgenes son estrechos en algunos retos).
  const valor = (id: string) => (tema.id === 'hipertension' ? '' : ` (${(v[id] ?? 0).toFixed(2).replace('.', ',').replace('-', '−')})`);
  L.push(`**Claves (se marcan al corregir):** ${Object.entries(r.claves).map(([id, f]) => `${nombre(id)} ${f}${valor(id)}`).join(' · ')}`, '');
  // Fase IC8d: las frases del reto (`Reto.fuentes`).
  if (r.fuentes?.length) L.push('**Fuentes:**', '', ...r.fuentes.map((f) => `- PMID [${f.pmid}](https://pubmed.ncbi.nlm.nih.gov/${f.pmid}/): «${f.frase}»`), '');
  if (tema.id === 'hipertension') L.push(`**Presión en el modelo:** sistólica ${flecha(v.pas)}, diastólica ${flecha(v.pad)}`, '');
}
L.push('## Qué se oculta durante el reto', '');
L.push('- Los mandos de las causas, su valor y la pastilla de frecuencia: el panel de causas pasa a «Respuesta» y sus placas se eligen.');
if (retos.some((r) => r.ocultas?.length)) L.push('- En los retos del día de la prueba, la rueda de la bebida (en «Ejercicio»): su placa se elige como una causa, «Bebió de más» o «No bebió». La prueba y el calor se ven.');
// Y19 de la revisión de la N8c.
if (retos.some((r) => r.ocultas?.length)) L.push('- En los retos del día de la prueba, también la flecha de «Bebida» del dibujo, el ritmo de sus gotas y la fila «Gotas de la bebida»: llevan «?» y las gotas caen al ritmo normal. La sed se ve.');
if (tema.id !== 'hipertension') L.push(`- Se puede cambiar la escala y la partida (T3)${retos.some((r) => r.momento) ? ' y el momento de la sesión' : ''}: si no son las del reto, una línea lo dice y un botón vuelve a ellas.`);
if (m.nodos.some((n) => n.variantes?.length)) L.push('- La franja de la lateralidad de la estenosis y la variante en su placa (fase 7).');
// Y26 de la revisión de la IC8c.
if (tema.id === 'insuficiencia-cardiaca') L.push('- En el dibujo, las palabras que nombran la causa («estrecha» en la válvula aórtica, «fibrila» en la aurícula). El dibujo no cambia.');
// T1 de la revisión de la G8.
if (tema.id === 'glucemia') L.push('- En el dibujo, el déficit de insulina (las células β salen en contorno, ni vivas ni perdidas, y el rótulo no dice cuántas quedan), la resistencia (sin candados ni «resiste») y el ayuno (el intestino sin «en ayuno»). La comida se ve. La leyenda lo dice: «Reto sin corregir: el dibujo no enseña el déficit de insulina, la resistencia ni el ayuno.» Lo que sale de los valores (llaves, caudales, glucógeno, riñón y suprarrenal) se queda.');
L.push('- El selector de casos, «Compartir», la «Combinación hipotética», los avisos de interacción y las notas entre causas (nombrarían la causa).');
L.push('- En las fichas, el valor de todas las causas (activas o no, para que no se adivinen por eliminación), su peso en «La mueven» y «Mueve a», y su nombre en «En este caso» («una causa oculta»).');
L.push('- Al corregir aparece todo, y las claves se marcan en violeta en la analítica, los mecanismos y la leyenda del dial.', '');
const salida = rutaRepositorio(documentos.retos);
mkdirSync(dirname(fileURLToPath(salida)), { recursive: true });
writeFileSync(salida, L.join('\n') + '\n');
console.log(`${documentos.retos} generado`);
