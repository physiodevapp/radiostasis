import type { Caso, Esperado, Expectativa } from '../../motor/tipos';
import type { Comparacion, Situacion } from './casos-tratamiento';
import type { Perfil } from './perfil';

/**
 * Fase IC7b: los casos de ejercicio 41–55 de la insuficiencia cardíaca
 * (docs/insuficiencia-cardiaca/propuesta-ic7.md, v0.2, «Casos de ejercicio»,
 * con las decisiones X1–X28 de docs/insuficiencia-cardiaca/revision-ic7-fable.md).
 * El reposo en estado estable; la sesión, con su momento. «Moderada» = rueda
 * 0,5; «vigorosa» = 1; «entrenado» = 1. Como siempre, las flechas comparan con
 * la persona sana. Lo que la tabla dice «frente a» otro caso, o lo que «sube»
 * desde el reposo del mismo caso, está en `comparacionesEjercicio`; lo
 * comprueba tests/insuficiencia-cardiaca-ejercicio.test.ts.
 */

const MODERADA = 0.5;
const VIGOROSA = 1;
const ENTRENADO = 1;

const estable = (valores: Expectativa['valores'], extra: Partial<Expectativa> = {}): Expectativa => ({ escala: 'estable', valores, ...extra });
const durante = (valores: Expectativa['valores'], extra: Partial<Expectativa> = {}): Expectativa => ({ escala: 'estable', momento: 'durante', valores, ...extra });
const alTerminar = (valores: Expectativa['valores'], extra: Partial<Expectativa> = {}): Expectativa => ({ escala: 'estable', momento: 'despues', valores, ...extra });
const SUBE: Esperado = ['↑', '↑↑'];

const CASO_4 = { danoMiocardio: 0.4 };
const CASO_6 = { edad: 1, hipertensionCronica: 0.6 };

export const casosEjercicio: Caso[] = [
  {
    id: 41, nombre: 'El corazón sano se mueve', causas: {}, ejercicio: { sesionAerobica: MODERADA }, momento: 'durante',
    esperado: [durante({ fc: '↑↑', contractilidad: '↑', gc: '↑↑', presionLlenado: '=', pas: SUBE, rvp: '↓', perfRenal: '↓', simpatico: '↑' }, { avisoSesion: 'no', avisoPresion: false })],
    nota: 'Con el esfuerzo vuelve más sangre al corazón, late más deprisa y se contrae más: el gasto sube mucho y la presión de llenado no se mueve. El músculo que trabaja se dilata (la resistencia baja) y el riñón recibe menos sangre.',
    fuentes: [
      { pmid: '1975152', frase: 'Our results suggest that during low levels of exercise stroke volume is increased as a consequence of both increased contractility and augmented left ventricular filling.' },
      { pmid: '22974796', frase: 'In response to adrenergic stimulation, as occurs during exercise, the IVPD increases allowing rapid filling without an abnormal increase in LA pressure.' },
    ],
  },
  {
    id: 42, nombre: 'FE reducida compensada: la reserva', causas: { ...CASO_4 }, ejercicio: { sesionAerobica: MODERADA }, momento: 'durante',
    esperado: [durante({ presionLlenado: '↑↑', pas: '↑' }, { avisoSesion: 'no', avisoPresion: false })],
    nota: 'La misma sesión que el caso 41: el gasto sube menos, porque al miocardio dañado le queda poca reserva para contraerse más y su curva de Frank-Starling es plana. La presión de llenado, ya alta, sube todavía: es la disnea de esfuerzo.',
    fuentes: [
      { pmid: '37348013', frase: 'These findings suggest an impaired contractility reserve in response to increased TPR during MMA in HFrEF.' },
      { pmid: '35290092', frase: 'However, in heart failure, since filling pressures may be elevated at rest due to decreased venous capacitance, incremental recruitment of preload to enhance cardiac output may exacerbate congestion and limit exercise capacity.' },
    ],
  },
  {
    id: 43, nombre: 'FE conservada: presión sin volumen', causas: { ...CASO_6 }, ejercicio: { sesionAerobica: MODERADA }, momento: 'durante',
    esperado: [durante({ presionLlenado: '↑↑', pas: '↑↑' }, { avisoSesion: 'no', avisoPresion: false })],
    nota: 'El ventrículo rígido no se llena más con el esfuerzo (la precarga casi no cambia), pero se vuelve aún más rígido: la presión de llenado sube mucho más que en el sano. El gasto sube, y por eso el perfil pasa a «caliente»: lo que se compara es cuánto sube, con el caso 41.',
    fuentes: [
      { pmid: '2007704', frase: 'Increases in left ventricular filling pressure during exercise were not accompanied by increases in end-diastolic volume, indicating a limitation to left ventricular filling.' },
      { pmid: '21478380', frase: 'In patients with newly diagnosed HFpEF, LV filling pressures increase during dynamic exercise in association with inadequate enhancement of relaxation and acute increases in LV chamber stiffness.' },
    ],
  },
  {
    id: 44, nombre: 'La disnea de esfuerzo «inexplicada»', causas: { edad: 1 }, ejercicio: { sesionAerobica: MODERADA }, momento: 'durante',
    esperado: [
      estable({ presionLlenado: '=' }, { condicion: 'en reposo', ajustes: { sesionAerobica: 0 } }),
      durante({ presionLlenado: ['=', '↑'] }, { condicion: 'durante la sesión' }),
    ],
    nota: 'En reposo, nada: la presión de llenado está normal y la ecografía puede no enseñar nada claro. Con el esfuerzo sube más que en el sano: es la FE conservada que solo se ve al moverse.',
    fuentes: [
      { pmid: '36917048', frase: 'Approximately 35% of patients with HFpEF present with "unexplained" dyspnea on exertion, meaning they do not have clear physical, radiographic, or echocardiographic signs of HF. These patients have elevated atrial pressures with exercise as measured with invasive hemodynamic stress testing or estimated with Doppler echocardiography stress testing.' },
    ],
  },
  {
    id: 45, nombre: 'Sesión en la insuficiencia descompensada', causas: { danoMiocardio: 1 }, ejercicio: { sesionAerobica: MODERADA }, momento: 'durante',
    esperado: [durante({ gc: '↓', simpatico: '↑↑' }, { avisoSesion: 'tope', avisoPresion: true })],
    nota: 'El corazón no responde: el gasto sigue bajo y la sistólica casi no sube, mientras el simpático se dispara. Son las dos señales de alarma juntas. Este paciente no debería estar haciendo la sesión: está descompensado.',
    topes: {
      sodio: 'Es el corazón descompensado del caso 3: no llega a un equilibrio',
      agua: 'Es el corazón descompensado del caso 3, también en el tope del agua',
      presionLlenado: 'Con la congestión del caso 3, la sesión lleva la presión de llenado al tope',
    },
    fuentes: [
      { pmid: '20379044', frase: 'SBP response to exercise, HR recovery after exercise, and METs obtained from the routine exercise test predicted mortality in patients with CHF irrespective of the use of beta-adrenergic blocking agents.' },
    ],
  },
  {
    id: 46, nombre: 'Descompensación por sal', causas: { danoMiocardio: 0.4, sal: 1 }, ejercicio: { sesionAerobica: MODERADA }, momento: 'durante',
    esperado: [durante({ gc: '↑↑' }, { avisoSesion: 'tope', avisoPresion: false })],
    nota: 'Aquí la presión sí responde y el gasto sube, pero el paciente sigue descompensado por la sal: tampoco se entrena hasta tratar la congestión.',
    topes: { sodio: 'Es la descompensación por sal del caso 11: el sodio no llega a un equilibrio' },
    fuentes: [
      { pmid: '19351941', frase: 'Guidelines recommend that exercise training be considered for medically stable outpatients with heart failure.' },
    ],
  },
  {
    id: 47, nombre: 'Al terminar', causas: { ...CASO_4 }, ejercicio: { sesionAerobica: MODERADA }, momento: 'despues',
    esperado: [alTerminar({ pas: '↓', pam: '↓', rvp: '↓' })],
    nota: 'Al parar, el músculo ejercitado sigue dilatado y el simpático baja: la presión queda por debajo de la de reposo durante un rato. Por eso la vuelta a la calma importa.',
    fuentes: [
      { pmid: '22872658', frase: 'During the exercise recovery period, the combination of centrally mediated decreases in sympathetic nerve activity with a reduced signal transduction from sympathetic nerve activation into vasoconstriction, as well as local vasodilator mechanisms, contributes to the fall in arterial blood pressure seen after exercise.' },
    ],
  },
  {
    id: 48, nombre: 'Rehabilitación en la FE reducida', causas: { ...CASO_4 }, ejercicio: { entrenoAerobico: ENTRENADO },
    esperado: [estable({ fc: '↓', musculo: SUBE })],
    nota: 'Tras meses de entrenamiento el músculo usa mejor el oxígeno y la capacidad sube mucho, con la contractilidad casi igual. El corazón cambia poco: muy poco menos de remodelado y de NT-proBNP. La capacidad no se adivina con la fracción de eyección.',
    fuentes: [
      { pmid: '7457405', frase: 'Thus, measures of left ventricular performance obtained at rest do not accurately reflect exercise tolerance and symptomatic status of patients with congestive heart failure.' },
      { pmid: '35674912', frase: 'In HFpEF patients, ET significantly improved an important index of diastolic function, with significant improvements in LVEF and NTproBNP/BNP seen in HFrEF patients only.' },
    ],
  },
  {
    id: 49, nombre: 'Rehabilitación en la FE conservada', causas: { ...CASO_6 }, ejercicio: { entrenoAerobico: ENTRENADO },
    esperado: [estable({ contractilidad: '=' })],
    nota: 'La capacidad mejora, algo menos que en la FE reducida, y por el músculo, no por el corazón: la rigidez del ventrículo y la presión de llenado no cambian. El entrenamiento no descongestiona.',
    fuentes: [
      { pmid: '35353269', frase: 'Improvements in exercise tolerance following aerobic ET are largely mediated through peripheral SM adaptations with minimal change in central hemodynamics' },
    ],
  },
  {
    id: 50, nombre: 'El entrenado en la sesión', causas: { ...CASO_4 }, ejercicio: { entrenoAerobico: ENTRENADO, sesionAerobica: MODERADA }, momento: 'durante',
    esperado: [durante({}, { avisoSesion: 'no', avisoPresion: false })],
    nota: 'La misma sesión que el caso 42 le cuesta menos: el músculo entrenado ya no manda señal de más (ergorreflejo) y el corazón parte de una frecuencia más baja: hace el mismo gasto con menos frecuencia y algo menos de simpático.',
    fuentes: [
      { pmid: '31365304', frase: 'In HFrEF patients, exercise training lowers MSNA at rest, desensitizes the sympathoexcitatory metaboreflex, and diminishes MSNA elicited by mild but not moderate cycling.' },
    ],
  },
  {
    id: 51, nombre: 'Control: el sano entrenado', causas: {}, ejercicio: { entrenoAerobico: ENTRENADO },
    esperado: [estable({ fc: '↓', capacidad: '↑', gc: '=', presionLlenado: '=' })],
    nota: 'El corazón entrenado late más despacio en reposo y saca más en cada latido, porque se llena más: el gasto no cambia. Sube la capacidad.',
    fuentes: [
      { pmid: '26001845', frase: 'Normal adaptations in the trained heart include resting bradycardia, increased LV end-diastolic volume and augmented early diastolic suction on exercise.' },
    ],
  },
  {
    id: 52, nombre: 'Con betabloqueante', causas: { ...CASO_4 }, farmacos: { betabloqueante: 1 }, ejercicio: { sesionAerobica: MODERADA }, momento: 'durante',
    esperado: [durante({ fc: SUBE, gc: SUBE }, { avisoSesion: 'no', avisoPresion: false })],
    nota: 'Con el betabloqueante la frecuencia es más baja en reposo y durante la sesión, aunque sube lo mismo: una frecuencia objetivo sacada de una fórmula queda demasiado alta. La contractilidad sube menos. Frecuencia y esfuerzo percibido (Borg), juntos.',
    fuentes: [
      { pmid: '24778550', frase: 'Therefore, it is recommended to monitor the HR in combination with RPE when prescribing exercise intensity for CHF patients on beta blocker medication.' },
      { pmid: '1975152', frase: 'Both acceleration and velocity are reduced in the presence of beta-blockade at rest and during exercise.' },
    ],
  },
  {
    id: 53, nombre: 'El sano a tope', causas: {}, ejercicio: { sesionAerobica: VIGOROSA }, momento: 'durante',
    esperado: [durante({ presionLlenado: '=', gc: '↑↑' }, { avisoSesion: 'no', avisoPresion: false })],
    nota: 'Incluso a tope, el corazón sano se llena deprisa sin que suba la presión de la aurícula: no sale «húmedo».',
    fuentes: [
      { pmid: '22974796', frase: 'In response to adrenergic stimulation, as occurs during exercise, the IVPD increases allowing rapid filling without an abnormal increase in LA pressure.' },
    ],
  },
  {
    id: 54, nombre: 'El entrenamiento no compensa la sal', causas: { danoMiocardio: 0.4, sal: 1 }, ejercicio: { entrenoAerobico: ENTRENADO },
    esperado: [estable({ sodio: '↑↑', presionLlenado: '↑↑' }, { avisoSesion: 'entrenamiento' })],
    nota: 'El entrenamiento mejora la capacidad, pero el sodio y la congestión siguen ahí: la congestión se trata con los fármacos y quitando sal, no con el ejercicio.',
    fuentes: [
      { pmid: '19351941', frase: 'In the protocol-specified primary analysis, exercise training resulted in nonsignificant reductions in the primary end point of all-cause mortality or hospitalization and in key secondary clinical end points.' },
    ],
  },
  {
    id: 55, nombre: 'Estenosis aórtica: no se hace la sesión', causas: { estenosisAortica: 1 }, ejercicio: { sesionAerobica: MODERADA }, momento: 'durante',
    esperado: [durante({}, { avisoSesion: 'estenosis' })],
    nota: 'La estenosis aórtica grave con síntomas es una contraindicación del esfuerzo. Lo que dibuja aquí el simulador (el gasto sube como en un corazón sano) no es fiable: el modelo no tiene el obstáculo fijo de la válvula.',
    fuentes: [
      { pmid: '24524744', frase: 'Exercise stress testing with or without imaging is strictly contraindicated in symptomatic patients with severe aortic stenosis.' },
    ],
  },
];

const de = (caso: number, expectativa = 0): Situacion => ({ caso, expectativa });
const reposoDe = (caso: number, expectativa = 0): Situacion => ({ caso, expectativa, partidaDe: true });
const SANO: Situacion = { entradas: {}, escala: 'estable', nombre: 'el sano' };
const CASO4: Situacion = { entradas: { ...CASO_4 }, escala: 'estable', nombre: 'caso 4' };
const CASO6: Situacion = { entradas: { ...CASO_6 }, escala: 'estable', nombre: 'caso 6' };
const C = (caso: number, texto: string, a: Situacion, b: Situacion, nodo: string, tipo: Comparacion['tipo'], dif: number, subida = false): Comparacion =>
  ({ caso, texto, a, b, nodo, tipo, dif, ...(subida ? { subida } : {}) });

export const comparacionesEjercicio: Comparacion[] = [
  C(42, 'Gasto al menos 0,1 más bajo que en el 41', de(42), de(41), 'gc', 'menor', 0.1),
  C(42, 'La contractilidad sube al menos 0,1 menos que en el 41', de(42), de(41), 'contractilidad', 'menor', 0.1, true),
  C(42, 'La presión de llenado sube al menos 0,1 desde el reposo', de(42), reposoDe(42), 'presionLlenado', 'mayor', 0.1),
  C(42, 'Simpático al menos 0,05 más alto que en el 41 (ergorreflejo)', de(42), de(41), 'simpatico', 'mayor', 0.05),
  // L8 (revision-ic7b-fable.md): el músculo del caso 4 es «↓» por muy poco; los textos dicen «por debajo de lo normal» y esto lo vigila.
  C(42, 'Músculo al menos 0,1 más bajo que en el sano', de(42), SANO, 'musculo', 'menor', 0.1),
  C(43, 'La precarga no sube más de 0,1 desde el reposo', de(43), reposoDe(43), 'precarga', 'noMayor', 0.1),
  C(43, 'La presión de llenado sube al menos 0,1 desde el reposo', de(43), reposoDe(43), 'presionLlenado', 'mayor', 0.1),
  C(43, 'La presión de llenado sube al menos 0,1 más que en el 41', de(43), de(41), 'presionLlenado', 'mayor', 0.1, true),
  C(43, 'Gasto al menos 0,1 más bajo que en el 41', de(43), de(41), 'gc', 'menor', 0.1),
  C(44, 'La presión de llenado sube al menos 0,1 más que en el 41', de(44, 1), de(41), 'presionLlenado', 'mayor', 0.1, true),
  C(45, 'La sistólica sube menos de 0,1 desde el reposo', de(45), reposoDe(45), 'pas', 'noMayor', 0.1),
  C(46, 'La sistólica sube más de 0,1 desde el reposo', de(46), reposoDe(46), 'pas', 'mayor', 0.1),
  C(48, 'Capacidad al menos 0,2 más alta que en el 4', de(48), CASO4, 'capacidad', 'mayor', 0.2),
  C(48, 'Presión de llenado no más alta que en el 4 (0,02)', de(48), CASO4, 'presionLlenado', 'noMayor', 0.02),
  C(48, 'NT-proBNP no más alto que en el 4 (0,02)', de(48), CASO4, 'ntprobnp', 'noMayor', 0.02),
  C(48, 'NT-proBNP al menos 0,03 más bajo que en el 4', de(48), CASO4, 'ntprobnp', 'menor', 0.03),
  // X16 y la celda de la tabla (0,05) no caben juntas: con la 386 lineal, lo que baja el caso 4 es 0,4 veces lo que baja
  // el daño a tope con los pilares. Con la 386 en 0,16 (calibracion.md, IC7b), 0,037 aquí y 0,092 allí.
  C(48, 'Remodelado al menos 0,03 menor que en el 4', de(48), CASO4, 'remodelado', 'menor', 0.03),
  C(48, 'Contractilidad igual que en el 4 (±0,05)', de(48), CASO4, 'contractilidad', 'igual', 0.05),
  C(49, 'Capacidad al menos 0,2 más alta que en el 6', de(49), CASO6, 'capacidad', 'mayor', 0.2),
  C(49, 'Rigidez igual que en el 6 (±0,02)', de(49), CASO6, 'rigidezVentricular', 'igual', 0.02),
  C(49, 'Presión de llenado igual que en el 6 (±0,05)', de(49), CASO6, 'presionLlenado', 'igual', 0.05),
  // L2 (revision-ic7b-fable.md): con la 378 en `soloNegativo`, el simpático y la presión de llenado del entrenado quedan algo más bajos (0,03).
  C(50, 'Simpático al menos 0,03 más bajo que en el 42', de(50), de(42), 'simpatico', 'menor', 0.03),
  C(50, 'Frecuencia al menos 0,05 más baja que en el 42', de(50), de(42), 'fc', 'menor', 0.05),
  C(50, 'Presión de llenado al menos 0,03 más baja que en el 42', de(50), de(42), 'presionLlenado', 'menor', 0.03),
  C(50, 'La sistólica sube más de 0,1 desde el reposo', de(50), reposoDe(50), 'pas', 'mayor', 0.1),
  C(51, 'Sodio como en el sano (±0,01): la 109, neutra', de(51), SANO, 'sodio', 'igual', 0.01),
  C(52, 'Frecuencia al menos 0,1 más baja que en el 42', de(52), de(42), 'fc', 'menor', 0.1),
  C(52, 'La contractilidad sube menos que en el 42', de(52), de(42), 'contractilidad', 'menor', 0, true),
  C(52, 'La sistólica sube al menos 0,15 desde el reposo (restricción de la 388)', de(52), reposoDe(52), 'pas', 'mayor', 0.15),
  C(53, 'Gasto no más de 0,99 (D5)', de(53), SANO, 'gc', 'noMayor', 0.99),
];

/** Perfil hemodinámico esperado en la primera expectativa del caso (casos de ejercicio). */
export const perfilesEjercicio: Record<number, Perfil | Perfil[]> = {
  41: 'seco-caliente',
  42: 'humedo-caliente',
  53: 'seco-caliente',
};
