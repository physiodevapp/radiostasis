/*
 * Valores PROVISIONALES de la vista de la glucemia (fase G4, diseño).
 *
 * No salen del motor: el modelo de la glucemia se está programando (G2) y
 * calibrando (G3) a la vez que este diseño. Son valores aproximados, a mano,
 * que respetan las flechas de la tabla de casos de la propuesta v0.2
 * (docs/glucemia/propuesta-modelo.md, «Casos y resultados esperados»), las
 * reglas con margen R1–R15 y, donde la hay, la cifra del prototipo de la v0.1 o
 * de la prueba de Fable. Sirven para colocar el dibujo y el mapa, no para
 * enseñar números. Cuando la G3 termine, se regeneran con
 * simular(glucemia, causas, escala) y 4 decimales, como el datos.js de la IC4.
 *
 * Valores de −1 a +1 (0 = normal); las ruedas de causa, de 0 a 1. Un nodo que
 * no aparece vale 0. «Minutos»: el glucógeno, el cortisol, las cetonas y la
 * HbA1c no se mueven; «Días»: la HbA1c no se mueve; la comida solo actúa en
 * «Minutos»; el ayuno y los corticoides, desde «Días»; la enfermedad renal, solo
 * en estado estable.
 */
window.DATOS_GLUCEMIA = {
  provisional: true,
  nota: 'Valores aproximados a mano según las flechas de la propuesta v0.2; se sustituyen por los del motor tras la calibración (G3).',
  casos: {
    sano: {
      numero: 1, nombre: 'Control: sano', causas: {}, escala: 'minutos',
      valores: { minutos: {}, dias: {}, estable: {} },
    },
    comida: {
      numero: 2, nombre: 'Tras una comida rica en hidratos', causas: { comida: 1 }, escala: 'minutos',
      valores: {
        minutos: { glucemia: 0.29, secrecionInsulina: 0.6, insulina: 0.6, peptidoC: 0.6, glucagon: -0.55, glucogenolisis: -0.6, gluconeogenesis: -0.45, phg: -0.51, captacionMuscular: 0.55, lipolisis: -0.31, cetogenesis: -0.3, potasio: -0.12 },
        // La comida solo actúa en «Minutos»: en «Días» y en estado estable no hace nada.
        dias: {}, estable: {},
      },
    },
    ayuno: {
      numero: 3, nombre: 'Ayuno (cetosis fisiológica)', causas: { ayuno: 1 }, escala: 'dias',
      valores: {
        // El ayuno actúa desde «Días».
        minutos: {},
        dias: { glucemia: -0.05, secrecionInsulina: -0.16, insulina: -0.16, peptidoC: -0.16, glucagon: 0.12, glucogeno: -0.6, glucogenolisis: -0.35, gluconeogenesis: 0.28, phg: 0.03, captacionMuscular: -0.12, lipolisis: 0.45, cetogenesis: 0.42, cetonas: 0.4, bicarbonato: -0.02 },
        estable: { glucemia: -0.1, secrecionInsulina: -0.25, insulina: -0.25, peptidoC: -0.25, glucagon: 0.15, glucogeno: -0.96, glucogenolisis: -0.6, gluconeogenesis: 0.35, phg: -0.03, captacionMuscular: -0.18, lipolisis: 0.56, cetogenesis: 0.5, cetonas: 0.55, bicarbonato: -0.06, hba1c: -0.1 },
      },
    },
    tipo1: {
      numero: 4, nombre: 'Diabetes tipo 1 sin insulina', causas: { deficitInsulina: 1 }, escala: 'dias',
      valores: {
        // En «Minutos», una bomba de insulina que falla: la glucosa ya sale alta y las cetonas aún no.
        minutos: { glucemia: 0.72, secrecionInsulina: -0.95, insulina: -0.95, peptidoC: -0.95, glucagon: 0.43, glucogenolisis: 0.6, gluconeogenesis: 0.62, phg: 0.61, captacionMuscular: -0.55, lipolisis: 0.75, cetogenesis: 0.7, glucosuria: 0.4, diuresis: 0.22, potasio: 0.3, natremia: -0.12 },
        dias: { glucemia: 0.64, secrecionInsulina: -0.92, insulina: -0.92, peptidoC: -0.92, glucagon: 0.43, glucogeno: -0.45, glucogenolisis: 0.2, gluconeogenesis: 0.7, phg: 0.5, captacionMuscular: -0.5, lipolisis: 0.74, cetogenesis: 0.7, cetonas: 0.68, bicarbonato: -0.6, glucosuria: 0.36, diuresis: 0.2, potasio: 0.3, natremia: -0.15 },
        estable: { glucemia: 0.62, secrecionInsulina: -0.92, insulina: -0.92, peptidoC: -0.92, glucagon: 0.43, glucogeno: -0.9, glucogenolisis: 0.05, gluconeogenesis: 0.75, phg: 0.47, captacionMuscular: -0.5, lipolisis: 0.74, cetogenesis: 0.72, cetonas: 0.7, bicarbonato: -0.65, glucosuria: 0.34, diuresis: 0.2, potasio: 0.3, natremia: -0.15, hba1c: 0.6 },
      },
    },
    residual: {
      numero: 5, nombre: 'Insulina residual', causas: { deficitInsulina: 0.5 }, escala: 'estable',
      valores: {
        minutos: { glucemia: 0.25, secrecionInsulina: -0.45, insulina: -0.42, peptidoC: -0.45, glucagon: 0.08, glucogenolisis: 0.12, gluconeogenesis: 0.2, phg: 0.17, captacionMuscular: -0.25, lipolisis: 0.1, cetogenesis: 0.08 },
        dias: { glucemia: 0.26, secrecionInsulina: -0.45, insulina: -0.42, peptidoC: -0.45, glucagon: 0.08, glucogeno: -0.3, glucogenolisis: 0.02, gluconeogenesis: 0.24, phg: 0.15, captacionMuscular: -0.25, lipolisis: 0.1, cetogenesis: 0.08, cetonas: 0.08 },
        estable: { glucemia: 0.27, secrecionInsulina: -0.45, insulina: -0.42, peptidoC: -0.45, glucagon: 0.08, glucogeno: -0.47, glucogenolisis: -0.05, gluconeogenesis: 0.25, phg: 0.13, captacionMuscular: -0.25, lipolisis: 0.1, cetogenesis: 0.08, cetonas: 0.09, hba1c: 0.26 },
      },
    },
    tipo2: {
      numero: 7, nombre: 'Diabetes tipo 2', causas: { resistenciaInsulina: 1, deficitInsulina: 0.3 }, escala: 'estable',
      valores: {
        minutos: { glucemia: 0.42, secrecionInsulina: 0.06, insulina: 0.08, peptidoC: 0.06, glucagon: 0.09, glucogenolisis: 0.2, gluconeogenesis: 0.28, phg: 0.25, captacionMuscular: -0.25, lipolisis: 0.02, cetogenesis: -0.05, glucosuria: 0.05 },
        dias: { glucemia: 0.44, secrecionInsulina: 0.05, insulina: 0.08, peptidoC: 0.05, glucagon: 0.09, glucogeno: -0.2, glucogenolisis: 0.14, gluconeogenesis: 0.3, phg: 0.24, captacionMuscular: -0.25, lipolisis: 0.02, cetogenesis: -0.05, cetonas: -0.04, glucosuria: 0.07 },
        estable: { glucemia: 0.45, secrecionInsulina: 0.05, insulina: 0.08, peptidoC: 0.05, glucagon: 0.09, glucogeno: -0.3, glucogenolisis: 0.1, gluconeogenesis: 0.3, phg: 0.22, captacionMuscular: -0.25, lipolisis: 0.02, cetogenesis: -0.05, cetonas: -0.05, glucosuria: 0.08, hba1c: 0.43, natremia: -0.03 },
      },
    },
    tipo2comida: {
      numero: 8, nombre: 'Diabetes tipo 2 tras una comida', causas: { resistenciaInsulina: 1, deficitInsulina: 0.3, comida: 1 }, escala: 'minutos',
      valores: {
        minutos: { glucemia: 0.85, secrecionInsulina: 0.45, insulina: 0.45, peptidoC: 0.45, glucagon: -0.2, glucogenolisis: -0.2, gluconeogenesis: -0.05, phg: -0.11, captacionMuscular: 0.1, lipolisis: -0.12, cetogenesis: -0.15, glucosuria: 0.38, diuresis: 0.15, potasio: -0.1, natremia: -0.12 },
        // Sin la comida (solo actúa en «Minutos»), la tipo 2 de siempre.
        dias: { glucemia: 0.44, secrecionInsulina: 0.05, insulina: 0.08, peptidoC: 0.05, glucagon: 0.09, glucogeno: -0.2, glucogenolisis: 0.14, gluconeogenesis: 0.3, phg: 0.24, captacionMuscular: -0.25, lipolisis: 0.02, cetogenesis: -0.05, cetonas: -0.04, glucosuria: 0.07 },
        estable: { glucemia: 0.45, secrecionInsulina: 0.05, insulina: 0.08, peptidoC: 0.05, glucagon: 0.09, glucogeno: -0.3, glucogenolisis: 0.1, gluconeogenesis: 0.3, phg: 0.22, captacionMuscular: -0.25, lipolisis: 0.02, cetogenesis: -0.05, cetonas: -0.05, glucosuria: 0.08, hba1c: 0.43, natremia: -0.03 },
      },
    },
    estres: {
      numero: 9, nombre: 'Estrés agudo en una persona sana', causas: { estresAgudo: 1 }, escala: 'minutos',
      valores: {
        minutos: { glucemia: 0.33, simpatico: 0.85, secrecionInsulina: -0.13, insulina: -0.13, peptidoC: -0.13, glucagon: 0.11, glucogenolisis: 0.35, gluconeogenesis: 0.12, phg: 0.21, captacionMuscular: -0.08, lipolisis: 0.3, cetogenesis: 0.2, lactato: 0.22 },
        dias: { glucemia: 0.36, simpatico: 0.85, glucocorticoide: 0.6, secrecionInsulina: 0.1, insulina: 0.1, peptidoC: 0.1, glucagon: 0.15, glucogeno: -0.15, glucogenolisis: 0.2, gluconeogenesis: 0.35, phg: 0.29, captacionMuscular: -0.2, lipolisis: 0.3, cetogenesis: 0.18, cetonas: 0.1, lactato: 0.22 },
        estable: { glucemia: 0.37, simpatico: 0.85, glucocorticoide: 0.6, secrecionInsulina: 0.1, insulina: 0.1, peptidoC: 0.1, glucagon: 0.15, glucogeno: -0.2, glucogenolisis: 0.18, gluconeogenesis: 0.36, phg: 0.29, captacionMuscular: -0.2, lipolisis: 0.3, cetogenesis: 0.18, cetonas: 0.1, lactato: 0.22, hba1c: 0.33 },
      },
    },
    tipo1infeccion: {
      numero: 11, nombre: 'Diabetes tipo 1 con una infección', causas: { deficitInsulina: 0.8, estresAgudo: 1 }, escala: 'dias',
      valores: {
        minutos: { glucemia: 0.8, simpatico: 0.85, secrecionInsulina: -0.82, insulina: -0.8, peptidoC: -0.82, glucagon: 0.5, glucogenolisis: 0.65, gluconeogenesis: 0.6, phg: 0.62, captacionMuscular: -0.6, lipolisis: 0.85, cetogenesis: 0.78, lactato: 0.22, glucosuria: 0.52, diuresis: 0.3, potasio: 0.25, natremia: -0.2 },
        dias: { glucemia: 0.78, simpatico: 0.85, glucocorticoide: 0.6, secrecionInsulina: -0.82, insulina: -0.8, peptidoC: -0.82, glucagon: 0.55, glucogeno: -0.5, glucogenolisis: 0.25, gluconeogenesis: 0.85, phg: 0.61, captacionMuscular: -0.65, lipolisis: 0.85, cetogenesis: 0.8, cetonas: 0.8, bicarbonato: -0.75, lactato: 0.22, glucosuria: 0.5, diuresis: 0.3, potasio: 0.25, natremia: -0.2 },
        estable: { glucemia: 0.76, simpatico: 0.85, glucocorticoide: 0.6, secrecionInsulina: -0.82, insulina: -0.8, peptidoC: -0.82, glucagon: 0.55, glucogeno: -0.9, glucogenolisis: 0.05, gluconeogenesis: 0.9, phg: 0.56, captacionMuscular: -0.65, lipolisis: 0.85, cetogenesis: 0.82, cetonas: 0.82, bicarbonato: -0.78, lactato: 0.22, glucosuria: 0.48, diuresis: 0.3, potasio: 0.25, natremia: -0.2, hba1c: 0.7 },
      },
    },
    renal: {
      numero: 15, nombre: 'Control: enfermedad renal sola', causas: { caidaFiltracion: 1 }, escala: 'estable',
      valores: {
        // La enfermedad renal solo actúa en estado estable.
        minutos: {}, dias: {},
        estable: { glucemia: -0.05, tfg: -0.7, insulina: 0.09, peptidoC: 0.23, glucagon: 0.06, glucogeno: 0.07, captacionMuscular: 0.02, cetonas: 0.01, hba1c: -0.05, creatinina: 0.6 },
      },
    },
  },
};
