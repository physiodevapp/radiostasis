/**
 * Instantánea numérica de la hipertensión (fase N2, punto 12 de
 * docs/natremia/propuesta-modelo.md y M8 de docs/natremia/revision-n1-fable.md).
 *
 * Guarda los valores numéricos (no solo las flechas) de los 35 casos, los retos
 * y las sesiones de ejercicio en las tres escalas, y el propio modelo, tal como
 * los calcula el código. tests/instantanea.test.ts exige que coincidan con una
 * tolerancia muy estricta. Se generó el 21 nov 2026 con el código de la v0.7.0,
 * antes de la biblioteca común; no se regenera salvo que Edu apruebe un cambio
 * del modelo de hipertensión (npm run instantanea).
 *
 * Fase N7b: `npm run instantanea -- natremia` guarda la de los casos 1–36 de la
 * natremia (tests/instantaneas/natremia.json), generada el 26 nov 2026 antes de
 * añadir el ejercicio. Tampoco se regenera sin el visto bueno de Edu.
 *
 * Fase IC6b: `npm run instantanea -- insuficiencia-cardiaca` guarda la de los
 * casos 1–15 de la insuficiencia cardíaca, generada el 27 nov 2026 antes de los
 * tratamientos. Tampoco se regenera sin el visto bueno de Edu.
 *
 * Fase IC7b: `npm run instantanea -- insuficiencia-cardiaca-tratamientos` guarda
 * la de los casos 16–40, generada el 27 nov 2026 antes del ejercicio. Tampoco se
 * regenera sin el visto bueno de Edu.
 *
 * Fase G3: `npm run instantanea -- glucemia` guarda la de los casos 1–15 de la
 * glucemia, generada el 28 nov 2026 al acabar la calibración. Tampoco se
 * regenera sin el visto bueno de Edu.
 *
 * Fase G6c: `npm run instantanea -- glucemia-tratamientos` guarda la de los casos
 * 16–44 de la glucemia, generada el 28 nov 2026 al acabar la G6c. Tampoco se
 * regenera sin el visto bueno de Edu.
 *
 * Fase G7c: `npm run instantanea -- glucemia-ejercicio` guarda la de los casos
 * 45–60 de la glucemia, generada el 3 dic 2026 al acabar la G7c. Tampoco se
 * regenera sin el visto bueno de Edu.
 */
import { writeFileSync } from 'node:fs';
import { calcularInstantanea } from '../tests/instantaneas/calcular';
import { simulacionesGlucemia } from '../tests/instantaneas/glucemia';
import { simulacionesEjercicioGlucemia } from '../tests/instantaneas/glucemia-ejercicio';
import { simulacionesTratamientosGlucemia } from '../tests/instantaneas/glucemia-tratamientos';
import { simulacionesInsuficienciaCardiaca } from '../tests/instantaneas/insuficiencia-cardiaca';
import { simulacionesNatremia } from '../tests/instantaneas/natremia';
import { simulacionesTratamientosIC } from '../tests/instantaneas/insuficiencia-cardiaca-tratamientos';

if (process.argv[2] === 'glucemia-ejercicio') {
  writeFileSync(new URL('../tests/instantaneas/glucemia-ejercicio.json', import.meta.url), JSON.stringify(simulacionesEjercicioGlucemia()) + '\n');
  console.log('tests/instantaneas/glucemia-ejercicio.json generado');
} else if (process.argv[2] === 'glucemia-tratamientos') {
  writeFileSync(new URL('../tests/instantaneas/glucemia-tratamientos.json', import.meta.url), JSON.stringify(simulacionesTratamientosGlucemia()) + '\n');
  console.log('tests/instantaneas/glucemia-tratamientos.json generado');
} else if (process.argv[2] === 'glucemia') {
  writeFileSync(new URL('../tests/instantaneas/glucemia.json', import.meta.url), JSON.stringify(simulacionesGlucemia()) + '\n');
  console.log('tests/instantaneas/glucemia.json generado');
} else if (process.argv[2] === 'natremia') {
  writeFileSync(new URL('../tests/instantaneas/natremia.json', import.meta.url), JSON.stringify(simulacionesNatremia()) + '\n');
  console.log('tests/instantaneas/natremia.json generado');
} else if (process.argv[2] === 'insuficiencia-cardiaca-tratamientos') {
  writeFileSync(new URL('../tests/instantaneas/insuficiencia-cardiaca-tratamientos.json', import.meta.url), JSON.stringify(simulacionesTratamientosIC()) + '\n');
  console.log('tests/instantaneas/insuficiencia-cardiaca-tratamientos.json generado');
} else if (process.argv[2] === 'insuficiencia-cardiaca') {
  writeFileSync(new URL('../tests/instantaneas/insuficiencia-cardiaca.json', import.meta.url), JSON.stringify(simulacionesInsuficienciaCardiaca()) + '\n');
  console.log('tests/instantaneas/insuficiencia-cardiaca.json generado');
} else {
  writeFileSync(new URL('../tests/instantaneas/hipertension.json', import.meta.url), JSON.stringify(calcularInstantanea()) + '\n');
  console.log('tests/instantaneas/hipertension.json generado');
}
