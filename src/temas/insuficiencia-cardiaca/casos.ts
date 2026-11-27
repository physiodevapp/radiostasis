import type { Caso, Esperado, Escala, Expectativa } from '../../motor/tipos';
import type { Perfil } from './perfil';

/**
 * Los 15 casos de docs/insuficiencia-cardiaca/propuesta-modelo.md (v0.2, «Casos
 * y resultados esperados»): 12 de enseñanza y 3 de control. Es la batería de
 * tests del tema. «—» en la tabla: no se comprueba (aquí, `null`).
 */

/** Columnas de las dos tablas, en orden. */
const BOMBA = ['contractilidad', 'rigidezVentricular', 'precarga', 'presionLlenado', 'presionVenosa', 'gc', 'pam', 'fevi', 'remodelado', 'vec'] as const;
const HORMONAS = ['fc', 'simpatico', 'renina', 'aldo', 'adh', 'ntprobnp', 'natremia', 'creatinina', 'potasio', 'diuresis'] as const;

type Celda = Esperado | null;

function fila(escala: Escala, bomba: Celda[], hormonas: Celda[]): Expectativa {
  const valores: Record<string, Esperado> = {};
  BOMBA.forEach((id, i) => bomba[i] !== null && (valores[id] = bomba[i]!));
  HORMONAS.forEach((id, i) => hormonas[i] !== null && (valores[id] = hormonas[i]!));
  return { escala, valores };
}

const IGUAL_O_SUBE: Esperado = ['=', '↑'];
const IGUAL_O_BAJA: Esperado = ['=', '↓'];
const s = IGUAL_O_SUBE;

/** Casos 5, 6 y 15: la misma vía (rigidez → presión de llenado → péptidos) con tres pesos que no caben a la vez. */
const PENDIENTE_5_6 = 'En la FE conservada la presión de llenado y el NT-proBNP solo salen de la rigidez (318 y 332), que suman la hipertensión (304) y la edad (307). Para que el caso 6 (hipertensión 0,6 y edad) quede «↑↑» y el 5 (hipertensión 1) solo «↑», la edad tiene que pesar más de 0,4 veces la hipertensión; y entonces la edad sola (caso 15) sube la presión venosa por encima de «=». Con una rejilla de 304, 307, 318 y 323 el mejor punto deja las cinco celdas en la frontera, sin margen. El modelo da «↑↑» en el 5 y en el 6. Decide Edu: «↑ o ↑↑» en el caso 5, o «↑ o ↑↑» en el 6';
const b = IGUAL_O_BAJA;

export const casos: Caso[] = [
  {
    id: 1, nombre: 'El corazón que falla de golpe', causas: { danoMiocardio: 1 },
    esperado: [fila('minutos',
      ['↓↓', '=', '↑', ['↑', '↑↑'], '↑', '↓↓', b, '↓↓', '=', '='],
      ['↑', ['↑', '↑↑'], '↑', '=', '↑', ['↑', '↑↑'], '=', '=', '=', null])],
    nota: 'El ventrículo dañado expulsa menos sangre en cada latido: cae el gasto y lo que no sale se queda dentro y sube la presión de llenado. El simpático sube la frecuencia y cierra las arterias y las venas: sostiene la presión y manda más sangre al corazón. Todavía no ha cambiado el volumen.',
    fuentes: [
      { pmid: '27708278', frase: 'The most well-recognized of the compensatory homeostatic responses to a fall in cardiac output are activation of the sympathetic nervous system and the renin-angiotensin-aldosterone system (RAAS).' },
      { pmid: '20427988', frase: 'Both mechanisms provide inotropic support to the failing heart increasing stroke volume, and peripheral vasoconstriction to maintain mean arterial perfusion pressure.' },
    ],
  },
  {
    id: 2, nombre: 'La compensación', causas: { danoMiocardio: 1 },
    esperado: [{
      ...fila('dias',
        ['↓↓', '=', '↑↑', '↑↑', '↑↑', '↓', b, '↓↓', '=', '↑'],
        ['↑', '↑', '↑↑', '↑↑', '↑', '↑↑', b, s, '=', '↓']),
      pendientes: {
        presionVenosa: 'La presión venosa solo sale de la presión de llenado (323) y del volumen extracelular (324). El caso 12 (cardiorrenal) llega a la misma presión de llenado (0,54 frente a 0,55) con algo más de volumen (0,32 frente a 0,31) y la tabla le pide «↑»; con las mismas entradas el modelo no puede dar «↑↑» aquí y «↑» allí. Da «↑» (0,38) en los dos. Decide Edu: «↑» en el caso 2, o «↑↑» en el 12',
      },
    }],
    nota: 'El riñón recibe menos sangre y «cree» que falta volumen: retiene sodio y agua. El volumen de más llena el ventrículo (precarga) y, por Frank-Starling, devuelve parte del gasto. El precio es la congestión.',
    fuentes: [
      { pmid: '17113398', frase: 'However, elevated left ventricular (LV) filling pressures (hemodynamic congestion) may be present days or weeks before systemic and pulmonary congestion develop, resulting in hospital admission.' },
    ],
  },
  {
    id: 3, nombre: 'El remodelado (insuficiencia con FE reducida, descompensada)', causas: { danoMiocardio: 1 },
    esperado: [fila('estable',
      ['↓↓', '↑', '↑↑', '↑↑', '↑↑', '↓↓', b, '↓↓', '↑↑', '↑↑'],
      ['↑', '↑↑', '↑↑', '↑↑', ['↑', '↑↑'], '↑↑', '↓', ['↑', '↑↑'], null, '↓'])],
    nota: 'Las hormonas que sostenían el gasto, mantenidas, dañan el músculo: el ventrículo se dilata, se vuelve fibroso y se contrae aún peor. Es el círculo vicioso de la insuficiencia con FE reducida.',
    topes: {
      sodio: 'Con el daño a tope el corazón no recupera el gasto ni con toda la precarga, y los péptidos no bastan: el sodio sigue subiendo. Es la insuficiencia descompensada',
      agua: 'Con el sodio retenido y la ADH no osmótica, el agua sigue subiendo: insuficiencia descompensada',
    },
    fuentes: [
      { pmid: '22227365', frase: 'Although initially beneficial in the early stages of heart failure, all of these compensatory mechanisms eventually lead to a vicious cycle of worsening heart failure.' },
      { pmid: '20427988', frase: 'However, they are deleterious to cardiocirculatory homeostasis in the late stage.' },
      { pmid: '26239456', frase: 'In the renal collecting duct, the aquaporin-2 (AQP2) water channel is regulated by sustained elevation of AVP release, and this leads to augmented hydroosmotic action of AVP, that results in exaggerated water retention and dilutional hyponatremia.' },
      { pmid: '17346825', frase: 'The predominance of nonosmotic AVP secretion over osmotic AVP release plays a key role in the development of water imbalance and hyponatremia in CHF and other edematous disorders.' },
      { pmid: '20653716', frase: 'Hyponatremia is due to the nonosmotic release of arginine vasopressin (AVP) along with neurohormonal activation of the renin-angiotensin-aldosterone and sympathetic nervous systems.' },
    ],
  },
  {
    id: 4, nombre: 'Insuficiencia con FE reducida leve, compensada', causas: { danoMiocardio: 0.4 },
    esperado: [fila('estable',
      ['↓', '=', '↑', '↑', s, b, '=', '↓', '↑', '↑'],
      [s, s, s, s, s, '↑', '=', '=', '=', '='])],
    nota: 'Con poco daño, un poco más de volumen basta para que el corazón recupere el gasto. La presión de llenado y el NT-proBNP quedan algo altos: la insuficiencia está compensada, no curada.',
    fuentes: [
      { pmid: '128034', frase: 'When there is mild depression of myocardial inotropic state, with or without accompanying mechanical overload, enhanced preload may allow full compensation' },
      { pmid: '22227365', frase: 'These include increasing cardiac output via the Frank-Starling mechanism, increasing ventricular volume and wall thickness through ventricular remodeling, and maintaining tissue perfusion with augmented mean arterial pressure through activation of neurohormonal systems.' },
      { pmid: '12767667', frase: 'profile A, patients with no evidence of congestion or hypoperfusion (dry-warm, n = 123); profile B, congestion with adequate perfusion (wet-warm, n = 222); profile C, congestion and hypoperfusion (wet-cold, n = 91); and profile L, hypoperfusion without congestion (dry-cold, n = 16).' },
    ],
  },
  {
    id: 5, nombre: 'Hipertensión mantenida: FE conservada', causas: { hipertensionCronica: 1 },
    esperado: [{
      ...fila('estable',
        ['=', '↑↑', b, '↑', s, b, '↑↑', b, '=', s],
        ['=', '=', b, '=', '=', '↑', '=', '=', '=', '=']),
      pendientes: {
        presionLlenado: PENDIENTE_5_6,
        ntprobnp: PENDIENTE_5_6,
      },
    }],
    nota: 'La presión alta mantenida engrosa la pared del ventrículo, que se vuelve rígida. Se contrae bien (FEVI normal), pero para llenarse necesita más presión: es la insuficiencia con FE conservada.',
  },
  {
    id: 6, nombre: 'FE conservada en el mayor', causas: { edad: 1, hipertensionCronica: 0.6 },
    esperado: [fila('estable',
      ['=', '↑↑', b, '↑↑', '↑', b, '↑', '=', s, s],
      ['=', s, s, s, '=', '↑↑', '=', '=', '=', '='])],
    nota: 'La edad añade rigidez a la de la hipertensión. El ventrículo se contrae bien y no es mayor de lo normal, pero para llenarse necesita más presión: la FEVI es normal y aun así hay congestión. Es la forma más frecuente en mayores.',
  },
  {
    id: 7, nombre: 'Estenosis aórtica', causas: { estenosisAortica: 1 },
    esperado: [{
      ...fila('estable',
        [b, ['↑', '↑↑'], s, '↑↑', '↑', b, b, b, '↑', ['↑', '↑↑']],
        [s, s, s, s, s, '↑↑', '=', s, '=', b]),
      pendientes: {
        remodelado: 'La estenosis no tiene vía propia al remodelado (la 306 va a la rigidez): solo lo mueven el daño (302) y las neurohormonas (329–331). El caso 7 equilibra y, por la regla del estado estable (C9), la angiotensina II, la actividad mineralocorticoide y el simpático quedan casi en reposo (≈ 0,02–0,12): el remodelado se queda en «=» (≈ 0,1). Es la consecuencia (b) de la C9: en la compensada el remodelado sale del daño. Decide Edu: «= o ↑», o una relación Estenosis aórtica → Remodelado (otra fuente)',
      },
    }],
    nota: 'La válvula estrecha obliga al ventrículo a apretar más para sacar la sangre. Se engrosa como en la hipertensión y se llena más para compensar, pero la presión de las arterias no sube: el obstáculo está antes de ellas.',
  },
  {
    id: 8, nombre: 'Fibrilación auricular rápida en un corazón sano', causas: { fibrilacionAuricular: 1 },
    esperado: [fila('minutos',
      ['=', '=', ['↓', '↓↓'], '↑', s, b, b, '=', '=', '='],
      ['↑↑', s, '=', '=', '=', '↑', '=', '=', '=', null])],
    nota: 'En la fibrilación la aurícula no se contrae y el ventrículo late deprisa e irregular: se llena menos. Un corazón sano lo tolera; el gasto apenas baja.',
  },
  {
    id: 9, nombre: 'Fibrilación auricular en un ventrículo rígido', causas: { fibrilacionAuricular: 1, edad: 1, hipertensionCronica: 0.6 },
    esperado: [fila('estable',
      [b, '↑↑', ['↓', '↓↓'], '↑↑', '↑', b, s, b, s, '↑'],
      ['↑↑', s, s, s, s, '↑↑', '=', s, '=', b])],
    nota: 'Un ventrículo rígido necesita la contracción de la aurícula y tiempo para llenarse. La fibrilación le quita las dos cosas: el gasto cae y la presión de llenado se dispara. Una fibrilación puede descompensar a quien estaba estable.',
  },
  {
    id: 10, nombre: 'Taquimiocardiopatía', causas: { fibrilacionAuricular: 1 },
    esperado: [fila('estable',
      ['↓', '=', null, '↑', s, b, b, '↓', s, s],
      ['↑↑', s, s, s, s, ['↑', '↑↑'], '=', '=', '=', '='])],
    nota: 'Una frecuencia rápida durante semanas debilita el ventrículo (taquimiocardiopatía). Al controlar la frecuencia o el ritmo, se recupera.',
  },
  {
    id: 11, nombre: 'Descompensación por sal', causas: { danoMiocardio: 0.4, sal: 1 },
    esperado: [fila('estable',
      ['↓', '=', '↑↑', '↑↑', '↑↑', b, '=', '↓', '↑', '↑↑'],
      [s, s, b, b, s, '↑↑', b, s, '=', s])],
    nota: 'Con el corazón enfermo, la sal de más no se excreta: se queda como volumen, sube la presión de llenado y aparece la congestión. Es una causa frecuente de ingreso.',
    topes: { sodio: 'Con el corazón enfermo, la sal de más no se excreta: el sodio sigue subiendo (descompensación)' },
  },
  {
    id: 12, nombre: 'Síndrome cardiorrenal', causas: { danoMiocardio: 0.4, caidaFiltracion: 0.6 },
    esperado: [fila('estable',
      ['↓', '=', '↑↑', '↑↑', '↑', b, '=', '↓', '↑', ['↑', '↑↑']],
      [s, s, s, s, s, '↑↑', b, '↑↑', '↑', b])],
    nota: 'El riñón enfermo retiene más sodio y agua, y la congestión de las venas lo empeora a su vez. La creatinina sube por las dos cosas, y el NT-proBNP también por el riñón.',
  },
  {
    id: 13, nombre: 'Control: sal alta en un corazón sano', causas: { sal: 1 },
    esperado: [fila('estable',
      ['=', '=', '↑', s, s, s, s, '=', '=', '↑'],
      ['=', '=', '↓', '↓', '=', s, '=', '=', '=', s])],
    nota: 'En un corazón sano, la sal de más sube un poco el volumen y la precarga; el gasto sube, las arterias se llenan y el riñón la excreta. La presión de llenado apenas cambia.',
  },
  {
    id: 14, nombre: 'Control: enfermedad renal sola', causas: { caidaFiltracion: 0.6 },
    esperado: [fila('estable',
      ['=', '=', s, s, s, '=', '=', '=', '=', s],
      ['=', '=', s, '=', '=', '↑', '=', '↑↑', s, b])],
    nota: 'El NT-proBNP se elimina por el riñón: con la filtración baja sube aunque el corazón esté bien. Antes de leerlo, mira la creatinina.',
  },
  {
    id: 15, nombre: 'Control: edad sola', causas: { edad: 1 },
    esperado: [fila('estable',
      ['=', '↑', '=', s, '=', '=', '=', '=', '=', '='],
      ['=', '=', '=', '=', '=', s, '=', '=', '=', '='])],
    nota: 'Con los años el ventrículo se vuelve algo más rígido, pero la edad sola no da insuficiencia cardíaca.',
    fuentes: [
      { pmid: '12225726', frase: 'With both assays, BNP increased significantly with age and was significantly higher in women than men, leading to age-, gender-, and assay-specific reference ranges.' },
    ],
  },
];

/** Perfil hemodinámico esperado (C41): en la escala de la primera expectativa del caso. Los demás casos no lo comprueban. */
export const perfilesEsperados: Record<number, Perfil> = {
  1: 'humedo-frio',
  3: 'humedo-frio',
  4: 'humedo-caliente',
  11: 'humedo-caliente',
  13: 'seco-caliente',
  14: 'seco-caliente',
};
