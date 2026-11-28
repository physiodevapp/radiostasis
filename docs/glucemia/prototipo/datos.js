/*
 * Valores del motor de la vista de la glucemia (fase G4, diseño), regenerados
 * en la G3c con simular(glucemia, causas, escala) en las tres escalas y 4
 * decimales, como el datos.js de la IC4, sobre el modelo calibrado tras la
 * revisión de Fable de la calibración (docs/glucemia/calibracion.md, sección
 * «G3c»). Generado el 28 nov 2026.
 *
 * Valores de −1 a +1 (0 = normal); las ruedas de causa, de 0 a 1 (no se
 * repiten en los valores). Un nodo que no aparece vale 0. Las cetonas y la
 * glucosuria van de 0 a 1. «Minutos»: el glucógeno, el cortisol, las cetonas
 * y la HbA1c no se mueven; «Días»: la HbA1c no se mueve; la comida solo actúa
 * en «Minutos»; el ayuno y los corticoides, desde «Días»; la enfermedad renal,
 * solo en estado estable.
 */
window.DATOS_GLUCEMIA = {
  casos: {
    sano: {
      numero: 1, nombre: 'Control: sano', causas: {}, escala: 'minutos',
      valores: {
        minutos: {},
        dias: {},
        estable: {},
      },
    },
    comida: {
      numero: 2, nombre: 'Tras una comida rica en hidratos', causas: { comida: 1 }, escala: 'minutos',
      valores: {
        minutos: { secrecionInsulina: 0.5364, insulina: 0.4902, glucagon: -0.3773, glucogenolisis: -0.4871, gluconeogenesis: -0.5588, phg: -0.5373, captacionMuscular: 0.357, lipolisis: -0.2859, cetogenesis: -0.6774, glucemia: 0.1991, peptidoC: 0.4902, potasio: -0.146 },
        dias: {},
        estable: {},
      },
    },
    ayuno: {
      numero: 3, nombre: 'Ayuno (cetosis fisiológica)', causas: { ayuno: 1 }, escala: 'dias',
      valores: {
        minutos: {},
        dias: { secrecionInsulina: -0.0977, insulina: -0.1703, glucagon: 0.0546, glucogeno: -0.903, glucogenolisis: -0.7074, gluconeogenesis: 0.1853, phg: -0.0825, captacionMuscular: -0.1139, lipolisis: 0.3095, cetogenesis: 0.2451, glucemia: -0.018, cetonas: 0.2403, peptidoC: -0.1798, potasio: 0.0511 },
        estable: { secrecionInsulina: -0.1025, insulina: -0.1784, glucagon: 0.061, glucogeno: -1, glucogenolisis: -0.7557, gluconeogenesis: 0.1949, phg: -0.0903, captacionMuscular: -0.1205, lipolisis: 0.3095, cetogenesis: 0.2504, glucemia: -0.0228, cetonas: 0.2453, hba1c: -0.0228, peptidoC: -0.1883, potasio: 0.0535 },
      },
    },
    tipo1: {
      numero: 4, nombre: 'Diabetes tipo 1 sin insulina', causas: { deficitInsulina: 1 }, escala: 'dias',
      valores: {
        minutos: { secrecionInsulina: -0.7991, insulina: -0.8867, glucagon: 0.2946, glucogenolisis: 0.5733, gluconeogenesis: 0.6951, phg: 0.6586, captacionMuscular: -0.3381, lipolisis: 0.7065, cetogenesis: 0.744, diuresis: 0.3958, osmP: 0.3082, sed: 0.2988, glucemia: 0.7186, glucosuria: 0.4186, peptidoC: -0.9026, potasio: 0.2599, natremia: -0.1424 },
        dias: { secrecionInsulina: -0.7991, insulina: -0.8867, glucagon: 0.2946, glucogeno: -0.4913, glucogenolisis: 0.011, gluconeogenesis: 0.6951, phg: 0.4899, captacionMuscular: -0.3603, lipolisis: 0.7065, cetogenesis: 0.744, diuresis: 0.3066, osmP: 0.2301, sed: 0.2262, glucemia: 0.6343, cetonas: 0.6316, glucosuria: 0.3168, peptidoC: -0.9026, bicarbonato: -0.6329, potasio: 0.2599, natremia: -0.1051 },
        estable: { secrecionInsulina: -0.7991, insulina: -0.8867, glucagon: 0.2946, glucogeno: -0.5551, glucogenolisis: -0.0722, gluconeogenesis: 0.6951, phg: 0.4649, captacionMuscular: -0.3638, lipolisis: 0.7065, cetogenesis: 0.744, diuresis: 0.291, osmP: 0.2173, sed: 0.2139, glucemia: 0.6208, cetonas: 0.6316, glucosuria: 0.2996, hba1c: 0.5517, peptidoC: -0.9026, bicarbonato: -0.6329, potasio: 0.2599, natremia: -0.099 },
      },
    },
    residual: {
      numero: 5, nombre: 'Insulina residual', causas: { deficitInsulina: 0.5 }, escala: 'estable',
      valores: {
        minutos: { secrecionInsulina: -0.2439, insulina: -0.4046, glucagon: -0.0645, glucogenolisis: 0.1377, gluconeogenesis: 0.2059, phg: 0.1855, captacionMuscular: -0.1603, lipolisis: 0.1557, cetogenesis: -0.0087, glucemia: 0.3242, peptidoC: -0.4248, potasio: 0.1208 },
        dias: { secrecionInsulina: -0.2537, insulina: -0.4191, glucagon: -0.0506, glucogeno: -0.159, glucogenolisis: -0.0072, gluconeogenesis: 0.2275, phg: 0.1571, captacionMuscular: -0.1754, lipolisis: 0.1767, cetogenesis: 0.0438, glucemia: 0.3032, cetonas: 0.0437, peptidoC: -0.4398, potasio: 0.1251 },
        estable: { secrecionInsulina: -0.2556, insulina: -0.4218, glucagon: -0.048, glucogeno: -0.1883, glucogenolisis: -0.0343, gluconeogenesis: 0.2315, phg: 0.1517, captacionMuscular: -0.1782, lipolisis: 0.1807, cetogenesis: 0.0538, glucemia: 0.2992, cetonas: 0.0538, hba1c: 0.2906, peptidoC: -0.4426, potasio: 0.1259 },
      },
    },
    tipo2: {
      numero: 7, nombre: 'Diabetes tipo 2', causas: { resistenciaInsulina: 1, deficitInsulina: 0.3 }, escala: 'estable',
      valores: {
        minutos: { secrecionInsulina: 0.1285, insulina: 0.1278, glucagon: -0.0924, glucogenolisis: 0.1666, gluconeogenesis: 0.226, phg: 0.2082, captacionMuscular: -0.2122, cetogenesis: -0.16, glucemia: 0.3804, peptidoC: 0.1278, potasio: -0.0383 },
        dias: { secrecionInsulina: 0.1126, insulina: 0.1121, glucagon: -0.0738, glucogeno: -0.1549, glucogenolisis: 0.0296, gluconeogenesis: 0.2438, phg: 0.1795, captacionMuscular: -0.223, cetogenesis: -0.1302, glucemia: 0.3573, peptidoC: 0.1121, potasio: -0.0336 },
        estable: { secrecionInsulina: 0.1102, insulina: 0.1097, glucagon: -0.071, glucogeno: -0.1776, glucogenolisis: 0.0089, gluconeogenesis: 0.2465, phg: 0.1752, captacionMuscular: -0.2246, cetogenesis: -0.1257, glucemia: 0.3537, hba1c: 0.3397, peptidoC: 0.1097, potasio: -0.0329 },
      },
    },
    tipo2comida: {
      numero: 8, nombre: 'Diabetes tipo 2 tras una comida', causas: { resistenciaInsulina: 1, deficitInsulina: 0.3, comida: 1 }, escala: 'minutos',
      valores: {
        minutos: { secrecionInsulina: 0.5602, insulina: 0.5081, glucagon: -0.3729, glucogenolisis: -0.1324, gluconeogenesis: -0.0907, phg: -0.1032, captacionMuscular: -0.0149, cetogenesis: -0.5716, diuresis: 0.3775, osmP: 0.2915, sed: 0.2835, glucemia: 0.7002, glucosuria: 0.3971, peptidoC: 0.5081, potasio: -0.1513, natremia: -0.1343 },
        dias: { secrecionInsulina: 0.1126, insulina: 0.1121, glucagon: -0.0738, glucogeno: -0.1549, glucogenolisis: 0.0296, gluconeogenesis: 0.2438, phg: 0.1795, captacionMuscular: -0.223, cetogenesis: -0.1302, glucemia: 0.3573, peptidoC: 0.1121, potasio: -0.0336 },
        estable: { secrecionInsulina: 0.1102, insulina: 0.1097, glucagon: -0.071, glucogeno: -0.1776, glucogenolisis: 0.0089, gluconeogenesis: 0.2465, phg: 0.1752, captacionMuscular: -0.2246, cetogenesis: -0.1257, glucemia: 0.3537, hba1c: 0.3397, peptidoC: 0.1097, potasio: -0.0329 },
      },
    },
    estres: {
      numero: 9, nombre: 'Estrés agudo en una persona sana', causas: { estresAgudo: 1 }, escala: 'minutos',
      valores: {
        minutos: { secrecionInsulina: -0.0843, insulina: -0.1473, glucagon: 0.0174, simpatico: 0.7616, glucogenolisis: 0.3019, gluconeogenesis: 0.1593, phg: 0.2021, captacionMuscular: -0.0191, lipolisis: 0.4276, cetogenesis: 0.287, glucemia: 0.2506, lactato: 0.2246, peptidoC: -0.1555, potasio: 0.0442 },
        dias: { secrecionInsulina: 0.0185, insulina: 0.0185, glucagon: -0.121, simpatico: 0.7616, glucocorticoide: 0.537, glucogeno: -0.0962, glucogenolisis: 0.0074, gluconeogenesis: 0.2665, phg: 0.1888, captacionMuscular: -0.2015, lipolisis: 0.4185, cetogenesis: 0.0694, glucemia: 0.3536, cetonas: 0.0693, lactato: 0.2246, peptidoC: 0.0185, potasio: -0.0056 },
        estable: { secrecionInsulina: 0.0178, insulina: 0.0178, glucagon: -0.1201, simpatico: 0.7616, glucocorticoide: 0.537, glucogeno: -0.1019, glucogenolisis: 0.0015, gluconeogenesis: 0.2676, phg: 0.1878, captacionMuscular: -0.2021, lipolisis: 0.4188, cetogenesis: 0.0711, glucemia: 0.3529, cetonas: 0.071, lactato: 0.2246, hba1c: 0.339, peptidoC: 0.0178, potasio: -0.0054 },
      },
    },
    tipo1infeccion: {
      numero: 11, nombre: 'Diabetes tipo 1 con una infección', causas: { deficitInsulina: 0.8, estresAgudo: 1 }, escala: 'dias',
      valores: {
        minutos: { secrecionInsulina: -0.6321, insulina: -0.8049, glucagon: 0.3175, simpatico: 0.7616, glucogenolisis: 0.6966, gluconeogenesis: 0.6891, phg: 0.6913, captacionMuscular: -0.2903, lipolisis: 0.838, cetogenesis: 0.7722, diuresis: 0.3979, osmP: 0.3103, sed: 0.3007, glucemia: 0.7208, lactato: 0.2246, glucosuria: 0.4212, peptidoC: -0.8261, potasio: 0.2369, natremia: -0.1434 },
        dias: { secrecionInsulina: -0.63, insulina: -0.8036, glucagon: 0.3137, simpatico: 0.7616, glucocorticoide: 0.537, glucogeno: -0.5555, glucogenolisis: -0.0036, gluconeogenesis: 0.8225, phg: 0.5747, captacionMuscular: -0.5477, lipolisis: 0.8374, cetogenesis: 0.7701, diuresis: 0.4144, osmP: 0.3258, sed: 0.3147, glucemia: 0.7381, cetonas: 0.647, lactato: 0.2246, glucosuria: 0.4409, peptidoC: -0.8248, bicarbonato: -0.6567, potasio: 0.2365, natremia: -0.151 },
        estable: { secrecionInsulina: -0.631, insulina: -0.8042, glucagon: 0.3155, simpatico: 0.7616, glucocorticoide: 0.537, glucogeno: -0.5961, glucogenolisis: -0.0655, gluconeogenesis: 0.8231, phg: 0.5565, captacionMuscular: -0.5497, lipolisis: 0.8377, cetogenesis: 0.7711, diuresis: 0.4067, osmP: 0.3185, sed: 0.3081, glucemia: 0.73, cetonas: 0.6476, lactato: 0.2246, glucosuria: 0.4317, hba1c: 0.623, peptidoC: -0.8254, bicarbonato: -0.6576, potasio: 0.2367, natremia: -0.1474 },
      },
    },
    renal: {
      numero: 15, nombre: 'Control: enfermedad renal sola', causas: { caidaFiltracion: 1 }, escala: 'estable',
      valores: {
        minutos: {},
        dias: {},
        estable: { secrecionInsulina: -0.0355, insulina: 0.0759, glucagon: 0.0479, glucogeno: 0.0033, glucogenolisis: 0.0062, gluconeogenesis: -0.0129, phg: -0.0071, captacionMuscular: 0.0379, lipolisis: -0.0455, cetogenesis: -0.0233, tfg: -0.7616, glucemia: -0.0355, hba1c: -0.0355, peptidoC: 0.2079, potasio: -0.0228, creatinina: 0.4314 },
      },
    },
  },
};
