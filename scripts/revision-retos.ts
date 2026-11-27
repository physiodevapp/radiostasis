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
const conExtremos = tema.id !== 'hipertension' || retos.some((r) => Object.values(r.causas).some((x) => x < 0));
L.push(`**Corrección:** acierto si la respuesta coincide con las causas; a medias si acierta alguna (aunque falte o sobre otra); fallo si no acierta ninguna. Se eligen una o dos causas.${conExtremos ? ' En una rueda de dos extremos cuenta el extremo (T1): SIADH y diabetes insípida central son la misma rueda, pero no la misma respuesta. En los retos del día de la prueba, la bebida está oculta y cuenta como una causa más (T2).' : ''}`, '');
const NOMBRE_ESCALA: Record<string, string> = { minutos: 'Minutos', horas: 'Horas', dias: 'Días', estable: 'Estado estable' };
const NIVEL: Record<string, string> = { una: 'una causa', dos: 'dos causas', farmaco: 'con fármaco', prueba: 'el día de la prueba' };
const extremo = (id: string, x: number) => {
  const n = m.nodos.find((y) => y.id === id)!;
  return n.etiquetas && n.rango[0] < 0 && n.rango[1] > 0 ? `, ${n.etiquetas[x < 0 ? 0 : 1]}` : '';
};
for (const r of retos) {
  const e = entradasDelReto(r);
  const v = simular(m, { ...e.causas, ...e.farmacos, ...e.ejercicio }, e.escala, { variantes: r.variantes, ...(e.escala === 'horas' ? { partida: e.partida } : {}) }).valores;
  const causas = Object.entries(r.causas).map(([id, x]) => `${nombre(id)} (${x}${extremo(id, x)}${r.variantes?.[id] ? `, ${m.nodos.find((n) => n.id === id)?.variantes?.find((va) => va.id === r.variantes![id])?.corto}` : ''})`);
  const ocultas = (r.ocultas ?? []).map((id) => `${nombre(id)} (${r.ejercicio?.[id]}${extremo(id, r.ejercicio?.[id] ?? 0)}), oculta`);
  const farm = r.farmacos ? ` · ${tema.vista.textos.farmacos ? 'tratamiento' : 'fármaco'}: ${Object.keys(r.farmacos).map(nombre).join(', ')}` : '';
  const visibles = Object.entries(r.ejercicio ?? {}).filter(([id]) => !r.ocultas?.includes(id));
  const ej = visibles.length ? ` · a la vista: ${visibles.map(([id, x]) => `${nombre(id)} (${x})`).join(', ')}` : '';
  L.push(`## Reto ${r.id} · ${NIVEL[r.nivel]}`, '');
  L.push(`**Solución:** ${[...causas, ...ocultas].join(' + ')}${farm}${ej}`, '');
  if (tema.id !== 'hipertension') L.push(`**Escala:** ${NOMBRE_ESCALA[e.escala]}${e.escala === 'horas' ? (r.ejercicio ? ' (el día de la prueba)' : `, partida ${e.partida === 'aguda' ? 'aguda' : 'crónica'}`) : ''}`, '');
  L.push(`**Enunciado:** ${r.enunciado}`, '');
  L.push('**Pistas:**', '', ...r.pistas.map((p, i) => `${i + 1}. ${p}`), '');
  L.push('**Lo que lo delataba:**', '', ...r.delata.map((d) => `- ${d}`), '');
  // En la natremia, con el valor del modelo (los márgenes son estrechos en algunos retos).
  const valor = (id: string) => (tema.id === 'hipertension' ? '' : ` (${(v[id] ?? 0).toFixed(2).replace('.', ',').replace('-', '−')})`);
  L.push(`**Claves (se marcan al corregir):** ${Object.entries(r.claves).map(([id, f]) => `${nombre(id)} ${f}${valor(id)}`).join(' · ')}`, '');
  if (tema.id === 'hipertension') L.push(`**Presión en el modelo:** sistólica ${flecha(v.pas)}, diastólica ${flecha(v.pad)}`, '');
}
L.push('## Qué se oculta durante el reto', '');
L.push('- Los mandos de las causas, su valor y la pastilla de frecuencia: el panel de causas pasa a «Respuesta» y sus placas se eligen.');
if (retos.some((r) => r.ocultas?.length)) L.push('- En los retos del día de la prueba, la rueda de la bebida (en «Ejercicio»): su placa se elige como una causa, «Bebió de más» o «No bebió». La prueba y el calor se ven.');
// Y19 de la revisión de la N8c.
if (retos.some((r) => r.ocultas?.length)) L.push('- En los retos del día de la prueba, también la flecha de «Bebida» del dibujo, el ritmo de sus gotas y la fila «Gotas de la bebida»: llevan «?» y las gotas caen al ritmo normal. La sed se ve.');
if (tema.id !== 'hipertension') L.push('- Se puede cambiar la escala y la partida (T3): si no son las del reto, una línea lo dice y un botón vuelve a ellas.');
if (m.nodos.some((n) => n.variantes?.length)) L.push('- La franja de la lateralidad de la estenosis y la variante en su placa (fase 7).');
L.push('- El selector de casos, «Compartir», la «Combinación hipotética», los avisos de interacción y las notas entre causas (nombrarían la causa).');
L.push('- En las fichas, el valor de todas las causas (activas o no, para que no se adivinen por eliminación), su peso en «La mueven» y «Mueve a», y su nombre en «En este caso» («una causa oculta»).');
L.push('- Al corregir aparece todo, y las claves se marcan en violeta en la analítica, los mecanismos y la leyenda del dial.', '');
const salida = rutaRepositorio(documentos.retos);
mkdirSync(dirname(fileURLToPath(salida)), { recursive: true });
writeFileSync(salida, L.join('\n') + '\n');
console.log(`${documentos.retos} generado`);
