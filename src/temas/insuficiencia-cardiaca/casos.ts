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
        // G14: presión venosa «↑» (en días la congestión sistémica aún se está formando); G17: gasto «↓ o ↓↓».
        ['↓↓', '=', '↑↑', '↑↑', '↑', ['↓', '↓↓'], b, '↓↓', '=', '↑'],
        ['↑', '↑', '↑↑', '↑↑', '↑', '↑↑', b, s, '=', '↓']),
    }],
    nota: 'El riñón recibe menos sangre y «cree» que falta volumen: retiene sodio y agua. El volumen de más llena el ventrículo (precarga) y, por Frank-Starling, devuelve algo de gasto; con tanto daño, poco. El precio es la congestión.',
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
    nota: 'Con poco daño, un poco más de volumen basta para que el corazón recupere el gasto. La presión de llenado y el NT-proBNP quedan altos: la insuficiencia está compensada, no curada.',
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
        // G15: presión de llenado y NT-proBNP «↑ o ↑↑».
        ['=', '↑↑', b, ['↑', '↑↑'], s, b, '↑↑', b, '=', s],
        ['=', '=', b, '=', '=', ['↑', '↑↑'], '=', '=', '=', '=']),
    }],
    nota: 'La presión alta mantenida engrosa la pared del ventrículo, que se vuelve rígida. Se contrae bien (FEVI normal), pero para llenarse necesita más presión: es la insuficiencia con FE conservada.',
  },
  {
    id: 6, nombre: 'FE conservada en el mayor', causas: { edad: 1, hipertensionCronica: 0.6 },
    esperado: [fila('estable',
      ['=', '↑↑', b, '↑↑', '↑', b, '↑', '=', s, s],
      ['=', s, s, s, '=', '↑↑', '=', '=', '=', '='])],
    nota: 'La edad añade rigidez a la de la hipertensión. El ventrículo se contrae bien y no es mayor de lo normal, pero para llenarse necesita más presión: la FEVI es normal y aun así hay congestión. La mayoría de los mayores con insuficiencia cardíaca tienen la FE conservada.',
    fuentes: [
      { pmid: '28602367', frase: 'Most elderly patients, particularly women, who have heart failure, have a preserved ejection fraction.' },
    ],
  },
  {
    id: 7, nombre: 'Estenosis aórtica', causas: { estenosisAortica: 1 },
    esperado: [{
      ...fila('estable',
        // G16: remodelado «= o ↑» (la sobrecarga de presión se ve como rigidez).
        [b, ['↑', '↑↑'], s, '↑↑', '↑', b, b, b, s, ['↑', '↑↑']],
        [s, s, s, s, s, '↑↑', '=', s, '=', b]),
    }],
    nota: 'La válvula estrecha obliga al ventrículo a apretar más para sacar la sangre. Se engrosa como en la hipertensión y se llena más para compensar, pero la presión de las arterias no sube: el obstáculo está antes de ellas.',
  },
  {
    id: 8, nombre: 'Fibrilación auricular rápida en un corazón sano', causas: { fibrilacionAuricular: 1 },
    esperado: [fila('minutos',
      // G18: gasto «=».
      ['=', '=', ['↓', '↓↓'], '↑', s, '=', b, '=', '=', '='],
      ['↑↑', s, '=', '=', '=', '↑', '=', '=', '=', null])],
    nota: 'En la fibrilación la aurícula no se contrae y el ventrículo late deprisa e irregular: se llena menos. Un corazón sano lo tolera; el gasto apenas baja.',
  },
  {
    id: 9, nombre: 'Fibrilación auricular en un ventrículo rígido', causas: { fibrilacionAuricular: 1, edad: 1, hipertensionCronica: 0.6 },
    esperado: [fila('estable',
      // G20: precarga «= o ↓».
      [b, '↑↑', b, '↑↑', '↑', b, s, b, s, '↑'],
      ['↑↑', s, s, s, s, '↑↑', '=', s, '=', b])],
    nota: 'Un ventrículo rígido necesita la contracción de la aurícula y tiempo para llenarse. La fibrilación le quita las dos cosas: el gasto baja y la presión de llenado sube aún más. Una fibrilación puede descompensar a quien estaba estable.',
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
    nota: 'Con el corazón enfermo, la sal de más solo se excreta cuando el cuerpo ha acumulado mucho sodio y volumen: sube la presión de llenado y aparece la congestión. Saltarse la dieta o la medicación es un desencadenante frecuente de ingreso.',
    topes: { sodio: 'Con el corazón enfermo, la sal de más solo se excreta con mucho sodio acumulado: llega al tope (descompensación)' },
    fuentes: [
      { pmid: '19781426', frase: 'Medication and dietary nonadherence are precipitating factors for heart failure (HF) hospitalization' },
      { pmid: '19781426', frase: 'Nonadherence is a common precipitant for HF admission.' },
    ],
  },
  {
    id: 12, nombre: 'Síndrome cardiorrenal', causas: { danoMiocardio: 0.4, caidaFiltracion: 1 },
    esperado: [fila('estable',
      ['↓', '=', '↑↑', '↑↑', '↑', b, '=', '↓', '↑', ['↑', '↑↑']],
      [s, s, s, s, s, '↑↑', b, '↑↑', '↑', b])],
    nota: 'El riñón enfermo retiene más sodio y agua, y la congestión de las venas lo empeora a su vez. La creatinina sube sobre todo por el riñón enfermo, y el NT-proBNP, por el corazón y por el riñón.',
  },
  {
    id: 13, nombre: 'Control: sal alta en un corazón sano', causas: { sal: 1 },
    esperado: [fila('estable',
      ['=', '=', '↑', s, s, s, s, '=', '=', '↑'],
      ['=', '=', '↓', '↓', '=', s, '=', '=', '=', s])],
    nota: 'En un corazón sano, la sal de más sube un poco el volumen y la precarga; el gasto sube, las arterias se llenan y el riñón la excreta. La presión de llenado apenas cambia.',
  },
  {
    id: 14, nombre: 'Control: enfermedad renal sola', causas: { caidaFiltracion: 1 },
    esperado: [fila('estable',
      ['=', '=', s, s, s, '=', '=', '=', '=', s],
      ['=', '=', s, '=', '=', '↑', '=', '↑↑', s, b])],
    nota: 'El NT-proBNP se elimina por el riñón: con la filtración baja sube aunque el corazón esté bien. Antes de leerlo, mira la creatinina.',
  },
  {
    id: 15, nombre: 'Control: edad sola', causas: { edad: 1 },
    esperado: [fila('estable',
      // G19: presión de llenado «=» (en reposo la del mayor sano es normal). Rigidez «= o ↑»: con la
      // presión de llenado en «=», la rigidez no pasa de 0,16 (G19, alternativa prevista en la IC3c).
      ['=', s, '=', '=', '=', '=', '=', '=', '=', '='],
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
  8: 'humedo-caliente',
  13: 'seco-caliente',
  14: 'seco-caliente',
  15: 'seco-caliente',
};
