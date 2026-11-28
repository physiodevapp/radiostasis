import type { Caso, Esperado, Escala, Expectativa } from '../../motor/tipos';
import type { Zona } from './mapa';

/**
 * Los 15 casos de docs/glucemia/propuesta-modelo.md (v0.2, «Casos y resultados
 * esperados»), en 19 filas: los casos 1, 3, 4 y 9 se miran en dos escalas. Es
 * la batería de tests del tema, con las reglas con margen R1–R15 y las
 * comparaciones entre casos (tests/glucemia.test.ts). «—» en la tabla: no se
 * comprueba (aquí, `null`).
 */

/** Columnas de las tres tablas, en orden. */
const PANCREAS = ['insulina', 'peptidoC', 'glucagon', 'simpatico', 'glucocorticoide', 'lipolisis'] as const;
const HIGADO = ['glucogeno', 'glucogenolisis', 'gluconeogenesis', 'phg', 'captacionMuscular'] as const;
const SANGRE = ['glucemia', 'glucosuria', 'cetonas', 'bicarbonato', 'lactato', 'hba1c', 'potasio', 'natremia', 'diuresis', 'creatinina'] as const;

type Celda = Esperado | null;

function fila(escala: Escala, pancreas: Celda[], higado: Celda[], sangre: Celda[], extra: Partial<Expectativa> = {}): Expectativa {
  const valores: Record<string, Esperado> = {};
  PANCREAS.forEach((id, i) => pancreas[i] !== null && (valores[id] = pancreas[i]!));
  HIGADO.forEach((id, i) => higado[i] !== null && (valores[id] = higado[i]!));
  SANGRE.forEach((id, i) => sangre[i] !== null && (valores[id] = sangre[i]!));
  return { escala, valores, ...extra };
}

const s: Esperado = ['=', '↑'];
const b: Esperado = ['=', '↓'];
const U: Esperado = ['↑', '↑↑'];
const D: Esperado = ['↓', '↓↓'];
const igual = (n: number): Celda[] => Array(n).fill('=');

/**
 * Topes declarados (regla 5): el glucógeno vacío del ayuno largo. El del debut
 * de semanas (caso 4) ya no hace falta desde la G3 (glucógeno −0,54, sin C13):
 * ver docs/glucemia/calibracion.md.
 */
const TOPE_AYUNO = 'Semanas de ayuno dejan el glucógeno del hígado vacío: la glucosa sale ya casi toda de la gluconeogénesis';

export const casos: Caso[] = [
  {
    id: 1, nombre: 'Control: sano', causas: {},
    esperado: [fila('minutos', igual(6), igual(5), igual(10)), fila('estable', igual(6), igual(5), igual(10))],
    nota: 'Entre comidas, el hígado suelta la glucosa que gastan el cerebro y los músculos; la insulina y el glucagón ajustan la salida para que la glucosa no se mueva.',
  },
  {
    id: 2, nombre: 'Tras una comida rica en hidratos', causas: { comida: 1 },
    esperado: [fila('minutos',
      [U, U, D, '=', '=', '↓'],
      ['=', D, D, '↓↓', U],
      ['↑', '=', '=', '=', '=', '=', b, '=', '=', '='])],
    nota: 'La glucosa de la comida y las hormonas del intestino suben la insulina. El hígado deja de soltar glucosa y guarda glucógeno; el músculo capta más y la grasa deja de soltar ácidos grasos. La glucosa sube un poco, sin llegar al umbral del riñón, y vuelve.',
    fuentes: [
      { pmid: '8550823', frase: 'Hepatic glucose output was completely suppressed within 30 min of the meal.' },
      { pmid: '8550823', frase: 'This pattern of change mirrored precisely the plasma glucagon/insulin ratio.' },
    ],
  },
  {
    id: 3, nombre: 'Ayuno (cetosis fisiológica)', causas: { ayuno: 1 },
    esperado: [
      fila('dias', [b, b, s, '=', '=', '↑'], ['↓↓', D, '↑', b, b], [b, '=', '↑', '=', '=', '=', '=', '=', '=', '=']),
      fila('estable', ['↓', '↓', s, '=', '=', U], ['↓↓', D, '↑', b, b], [b, '=', U, b, '=', b, '=', '=', '=', '=']),
    ],
    nota: 'Sin comer, la insulina baja. El hígado vacía el glucógeno en dos o tres días y sostiene la glucosa con la gluconeogénesis. La grasa se rompe y el hígado hace cuerpos cetónicos, que el cerebro aprovecha. La glucosa se mantiene normal o algo baja y la sangre no se acidifica: es una cetosis fisiológica.',
    topes: { glucogeno: TOPE_AYUNO },
    fuentes: [
      { pmid: '182420', frase: 'Ketoacid levels in blood become elevated over the first week, and the brain preferentially uses these instead of glucose.' },
      { pmid: '12813917', frase: 'D-beta-hydroxybutyrate, the principal "ketone" body in starving man, displaces glucose as the predominating fuel for brain, decreasing the need for glucose synthesis in liver (and kidney) and accordingly spares its precursor, muscle-derived amino acids.' },
      { pmid: '2405701', frase: 'Glucose infusion after 84 h of fasting restored glucose and insulin concentrations and lipolytic rates toward 12-h fasting values.' },
      { pmid: '24692138', frase: 'In the fasted state, the liver secretes glucose through both glycogenolysis and gluconeogenesis.' },
      { pmid: '24692138', frase: 'During pronged fasting, hepatic gluconeogenesis is the primary source for endogenous glucose production.' },
      { pmid: '42340294', frase: 'beginning with the benign state of starvation ketosis.' },
    ],
  },
  {
    id: 4, nombre: 'Diabetes tipo 1 sin insulina: hacia la cetoacidosis', causas: { deficitInsulina: 1 },
    esperado: [
      fila('dias', ['↓↓', '↓↓', '↑', '=', '=', '↑↑'], [D, null, U, U, '↓'], ['↑↑', U, '↑↑', D, '=', '=', '↑', b, '↑', '=']),
      fila('estable', ['↓↓', '↓↓', '↑', '=', '=', '↑↑'], ['↓↓', null, '↑↑', U, '↓'], ['↑↑', U, '↑↑', '↓↓', '=', '↑↑', '↑', b, '↑', '=']),
    ],
    nota: 'Sin insulina, el hígado suelta glucosa sin freno y el músculo no la capta; el glucagón, sin la célula β al lado, no se frena. La grasa se rompe sin control y las cetonas se acumulan y acidifican la sangre. La glucosa pasa a la orina y arrastra agua: mucha orina y mucha sed.',
    fuentes: [
      { pmid: '35254878', frase: 'This results in hyperglycemia and ketosis; thus, insulin replacement is vital to management.' },
      { pmid: '35254878', frase: 'Symptoms include polyuria, polydipsia, and weight loss.' },
      { pmid: '9398128', frase: 'Polyuria due to a glucose-induced osmotic diuresis is common in patients with hyperglycemia.' },
      { pmid: '9398128', frase: 'This diuresis usually abates when the plasma glucose level approaches its renal threshold; the usual time course is less than 8 hours after commencing therapy.' },
      { pmid: '2509198', frase: 'Treatment includes replacement of fluid and electrolytes lost through osmotic diuresis.' },
      { pmid: '15561905', frase: 'Finally, stage 5 is characterized by severe decompensation representing a profound reduction in beta-cell mass with progression to ketosis.' },
      { pmid: '42340294', frase: 'Diabetic ketoacidosis is a severe complication of diabetes mellitus resulting from profound absolute or relative insulin deficiency and counterregulatory hormone excess.' },
    ],
  },
  {
    id: 5, nombre: 'Insulina residual', causas: { deficitInsulina: 0.5 },
    // G19 (G3c): potasio «= o ↑» (la insulina baja lo sube, 445).
    esperado: [fila('estable', ['↓', '↓', s, '=', '=', s], ['↓', null, '↑', s, '↓'], ['↑', s, s, '=', '=', '↑', s, '=', '=', '='])],
    nota: 'Para frenar la grasa basta mucha menos insulina que para mover la glucosa. Por eso, con algo de célula β, sube la glucosa y no las cetonas.',
    fuentes: [
      { pmid: '8741810', frase: 'adipocyte lipolysis which are maximally inhibited by insulin concentrations within the low-physiological range.' },
    ],
  },
  {
    id: 6, nombre: 'Resistencia a la insulina compensada (prediabetes)', causas: { resistenciaInsulina: 1 },
    // G8 (G3c): las cetonas no bajan de lo normal: «=».
    esperado: [fila('estable', [U, U, b, '=', '=', b], ['=', s, s, s, b], [s, '=', '=', '=', '=', s, '=', '=', '=', '='])],
    nota: 'El músculo, el hígado y la grasa responden menos a la insulina. Mientras la célula β aguanta, la insulina alta compensa el hígado y la grasa, pero no del todo el músculo.',
    fuentes: [
      { pmid: '22474039', frase: 'Hyperinsulinemia within the normal physiological range can compensate for both liver and adipose tissue insulin resistance, but not skeletal muscle insulin resistance, in obese people who have normal glucose tolerance.' },
      { pmid: '15561905', frase: 'Stage 1 is compensation: insulin secretion increases to maintain normoglycemia in the face of insulin resistance and/or decreasing beta-cell mass.' },
      { pmid: '12663459', frase: 'fasting and postprandial glucose concentrations increase with decreasing M despite normal compensation of AIR.' },
    ],
  },
  {
    id: 7, nombre: 'Diabetes tipo 2', causas: { resistenciaInsulina: 1, deficitInsulina: 0.3 },
    esperado: [fila('estable', [s, s, s, '=', '=', '='], ['↓', null, '↑', '↑', '↓'], [U, s, '=', '=', '=', U, '=', b, '=', '='])],
    nota: 'La resistencia ya no se compensa porque la célula β no alcanza. La insulina está normal o alta, pero es poca para lo que hace falta; el glucagón no se frena como debería y el hígado suelta glucosa de más. No hay cetosis: la insulina que queda frena la grasa.',
    fuentes: [
      { pmid: '27189025', frase: 'Insulin resistance and impaired insulin secretion remain the core defects in T2DM' },
      { pmid: '11237214', frase: 'In patients with poorly controlled type 2 diabetes, fasting hyperglycemia can be attributed mainly to increased rates of endogenous glucose production, which was found by 13C NMR to be due to increased rates of gluconeogenesis.' },
      { pmid: '15887451', frase: 'Hyperosmolar hyperglycemic state is a life-threatening emergency manifested by marked elevation of blood glucose, hyperosmolarity, and little or no ketosis.' },
      { pmid: '28372715', frase: 'DKA is more common in young people with type 1 diabetes and HHS in adult and elderly patients with type 2 diabetes.' },
    ],
  },
  {
    id: 8, nombre: 'Diabetes tipo 2 tras una comida', causas: { resistenciaInsulina: 1, deficitInsulina: 0.3, comida: 1 },
    esperado: [fila('minutos', [U, U, b, '=', '=', b], ['=', null, null, b, b], ['↑↑', '↑', '=', '=', '=', '=', b, b, s, '='])],
    nota: 'La misma comida sube mucho más la glucosa: sale insulina, pero es poca para esa glucosa y el músculo responde poco. Al pasar el umbral del riñón, hay glucosa en la orina.',
  },
  {
    id: 9, nombre: 'Estrés agudo en una persona sana', causas: { estresAgudo: 1 },
    esperado: [
      fila('minutos', [b, b, s, '↑↑', '=', '↑'], ['=', '↑', s, '↑', b], ['↑', '=', '=', '=', '↑', '=', '=', b, '=', '=']),
      fila('dias', [s, s, s, '↑↑', '↑↑', '↑'], [null, null, '↑', '↑', '↓'], ['↑', '=', s, '=', '↑', '=', null, '=', '=', '=']),
    ],
    nota: 'La adrenalina saca glucosa del hígado, frena la insulina y rompe grasa; en horas se suma el cortisol. La glucosa sube y el lactato también; las cetonas casi no suben: la insulina que queda frena la cetogénesis. Cuando pasa el estrés, se corrige sola, y la HbA1c no se ha movido.',
    fuentes: [
      { pmid: '19465235', frase: 'So-called stress hyperglycaemia is usually defined as hyperglycaemia resolving spontaneously after dissipation of acute illness.' },
      { pmid: '20053534', frase: 'Easily measurable metabolic consequences of these changes include hyperglycemia, hyperlactatemia, increased aspartate, glutamate and free fatty acid concentrations, hypokalemia, increased production of inflammatory cytokines, and increased consumption of complement and adhesion molecules.' },
      // G18 (G3c): las cetonas del sano con estrés casi no suben (R7 y R19).
      { pmid: '7042239', frase: 'Infusion of adrenaline (epinephrine) in conditions in which insulin secretion was not inhibited caused only a transient increase in plasma FFA concentrations and in ketone body production.' },
    ],
  },
  {
    id: 10, nombre: 'Estrés agudo en la tipo 2 (una infección)', causas: { estresAgudo: 1, resistenciaInsulina: 1, deficitInsulina: 0.3 },
    esperado: [fila('dias', [b, b, s, '↑↑', '↑↑', U], [D, null, '↑↑', U, D], ['↑↑', '↑', s, '=', '↑', '=', s, b, '↑', '='])],
    nota: 'En la tipo 2, la adrenalina y el cortisol de una infección suben la glucosa mucho más que en el sano. Puede aparecer algo de cetosis, lejos de la de la tipo 1; lo típico es la glucosa muy alta con mucha orina.',
    fuentes: [
      { pmid: '8287639', frase: 'Stress is associated with a severe, yet reversible, form of insulin resistance.' },
    ],
  },
  {
    id: 11, nombre: 'Diabetes tipo 1 con una infección', causas: { deficitInsulina: 0.8, estresAgudo: 1 },
    esperado: [fila('dias', ['↓↓', '↓↓', U, '↑↑', '↑↑', '↑↑'], [D, null, '↑↑', U, '↓↓'], ['↑↑', U, '↑↑', '↓↓', '↑', '=', '↑', b, '↑', '='])],
    nota: 'Una infección en la diabetes tipo 1 suma las hormonas de estrés a la falta de insulina. Es el desencadenante más frecuente de la cetoacidosis.',
    fuentes: [
      // F24 y T11 de la revisión de la G5.
      { pmid: '15871546', frase: 'Worldwide, infection is the most common precipitating cause for DKA, occurring in 30-50% of cases.' },
      { pmid: '42340294', frase: 'Diabetic ketoacidosis is a severe complication of diabetes mellitus resulting from profound absolute or relative insulin deficiency and counterregulatory hormone excess.' },
    ],
  },
  {
    id: 12, nombre: 'Corticoides en una persona sana', causas: { corticoides: 1 },
    // G8 (G3c): cetonas «=».
    esperado: [fila('estable', ['↑', '↑', b, '=', '↑↑', b], [U, s, s, s, '↓'], [s, '=', '=', '=', '=', s, '=', '=', '=', '='])],
    nota: 'El cortisol hace que el músculo responda menos a la insulina y empuja al hígado a fabricar más glucosa. En el sano, el páncreas lo compensa con más insulina, que frena el hígado.',
  },
  {
    id: 13, nombre: 'Corticoides con resistencia (diabetes esteroidea)', causas: { corticoides: 1, resistenciaInsulina: 1 },
    // G3c: glucogenólisis «= o ↑» (G17: en estado estable sale del glucógeno lo que entra, (420 / 421) × insulina;
    // sin supuesto nuevo), cetonas «=» (G8), potasio «= o ↓» (G19: la insulina alta lo baja, 445) y diuresis
    // «= o ↑» (G12: va con la glucosuria, que ya pedía «= o ↑»).
    esperado: [fila('estable', [U, U, b, '=', '↑↑', b], [s, s, s, '↑', D], ['↑↑', s, '=', '=', '=', U, b, b, s, '='])],
    nota: 'Si ya había resistencia, la insulina de más no alcanza para compensar los corticoides y aparece la diabetes esteroidea.',
  },
  {
    id: 14, nombre: 'Diabetes tipo 2 con enfermedad renal', causas: { resistenciaInsulina: 1, deficitInsulina: 0.3, caidaFiltracion: 1 },
    // G11 (G3c): glucógeno «= o ↓»: con la 407 en su partida, más insulina vacía algo menos el depósito que en el caso 7.
    esperado: [fila('estable', [s, '↑', s, '=', '=', '='], [b, null, s, s, '↓'], ['↑', '=', '=', '=', '=', '↑', '=', b, '=', U])],
    nota: 'La insulina y el péptido C se eliminan en parte por el riñón. Con el riñón enfermo duran más en la sangre: suben sin que el páncreas fabrique más.',
    fuentes: [
      { pmid: '32455432', frase: 'Assessment of glycemia by glycated hemoglobin (HbA1c) is hampered by a variety of CKD-associated conditions that can bias the measure either to the low or high range.' },
    ],
  },
  {
    id: 15, nombre: 'Control: enfermedad renal sola', causas: { caidaFiltracion: 1 },
    esperado: [fila('estable', [s, '↑', '=', '=', '=', '='], igual(5), ['=', '=', '=', '=', '=', '=', '=', '=', '=', U])],
    nota: 'El péptido C se elimina por el riñón: con la enfermedad renal sube aunque el páncreas fabrique lo mismo. La glucosa apenas cambia.',
  },
];

/**
 * Mapa glucosa–cetonas esperado (P5, C33): test en los casos 1, 3, 4, 5, 7, 9,
 * 10 y 11, en la primera escala de cada uno salvo que se diga (casos 1, 3, 4 y
 * 9: las dos). `cetoacidosis`: cetonas por encima del umbral de la 442 y
 * bicarbonato en «↓» o menos (G24). `fueraDeLaFranja`: fuera de la franja de
 * «cerca del límite» (el caso 5 no está «al borde de la cetosis»; desde la G3c,
 * R19: el ayuno, lejos de la raya, y el sano con estrés, fuera de la franja). El
 * caso 10 es la única cetosis sin acidosis con la glucosa alta (G23).
 */
export const mapasEsperados: { caso: number; fila?: number; zona: Zona; cetoacidosis?: boolean; fueraDeLaFranja?: boolean }[] = [
  { caso: 1, zona: 'normal' },
  { caso: 1, fila: 1, zona: 'normal' },
  { caso: 3, zona: 'cetosis', cetoacidosis: false, fueraDeLaFranja: true },
  { caso: 3, fila: 1, zona: 'cetosis', cetoacidosis: false },
  { caso: 4, zona: 'hiperglucemia-cetosis', cetoacidosis: true },
  { caso: 4, fila: 1, zona: 'hiperglucemia-cetosis', cetoacidosis: true },
  { caso: 5, zona: 'hiperglucemia', fueraDeLaFranja: true },
  { caso: 7, zona: 'hiperglucemia' },
  { caso: 9, zona: 'hiperglucemia' },
  { caso: 9, fila: 1, zona: 'hiperglucemia', fueraDeLaFranja: true },
  { caso: 10, zona: 'hiperglucemia-cetosis', cetoacidosis: false },
  { caso: 11, zona: 'hiperglucemia-cetosis', cetoacidosis: true },
];

/** Situación de una comparación: un caso (su fila) o unas causas en una escala. */
export type Situacion = { caso: number; fila?: number } | { causas: Record<string, number>; escala: Escala };

/**
 * Comparaciones entre casos (C32, reglas R1–R13 de la propuesta v0.2 y R19 de
 * la revisión de la calibración, docs/glucemia/revision-g3-fable.md). `a`
 * frente a `b` en un nodo: «mayor» pide a ≥ b + dif; «menor», a ≤ b − dif.
 * Con `b` un número, se compara con ese valor fijo.
 */
export interface Comparacion {
  regla: string;
  texto: string;
  nodo: string;
  a: Situacion;
  tipo: 'mayor' | 'menor';
  b: Situacion | number;
  dif: number;
}

const c = (caso: number, fila?: number): Situacion => ({ caso, fila });

export const comparaciones: Comparacion[] = [
  // R1 (C14 a): la tipo 1 «sin insulina» de verdad, sin hundir la insulina residual.
  { regla: 'R1', texto: 'caso 4 en días: insulina ≤ −0,85', nodo: 'insulina', a: c(4), tipo: 'menor', b: -0.85, dif: 0 },
  { regla: 'R1', texto: 'caso 4 en días: péptido C ≤ −0,85', nodo: 'peptidoC', a: c(4), tipo: 'menor', b: -0.85, dif: 0 },
  { regla: 'R1', texto: 'caso 4 en estado estable: insulina ≤ −0,85', nodo: 'insulina', a: c(4, 1), tipo: 'menor', b: -0.85, dif: 0 },
  { regla: 'R1', texto: 'caso 4 en estado estable: péptido C ≤ −0,85', nodo: 'peptidoC', a: c(4, 1), tipo: 'menor', b: -0.85, dif: 0 },
  { regla: 'R1', texto: 'caso 5: insulina ≥ −0,45', nodo: 'insulina', a: c(5), tipo: 'mayor', b: -0.45, dif: 0 },
  // R2 (C14 b, c): cetosis de ayuno frente a cetoacidosis.
  { regla: 'R2', texto: 'lipólisis del caso 4 ≥ la del caso 3 + 0,25 (días)', nodo: 'lipolisis', a: c(4), tipo: 'mayor', b: c(3), dif: 0.25 },
  { regla: 'R2', texto: 'lipólisis del caso 4 ≥ la del caso 3 + 0,25 (estado estable)', nodo: 'lipolisis', a: c(4, 1), tipo: 'mayor', b: c(3, 1), dif: 0.25 },
  { regla: 'R2', texto: 'cetonas del caso 4 ≥ las del caso 3 en días + 0,2', nodo: 'cetonas', a: c(4), tipo: 'mayor', b: c(3), dif: 0.2 },
  { regla: 'R2', texto: 'bicarbonato del caso 4 ≤ −0,5 (días)', nodo: 'bicarbonato', a: c(4), tipo: 'menor', b: -0.5, dif: 0 },
  { regla: 'R2', texto: 'bicarbonato del caso 4 ≤ −0,5 (estado estable)', nodo: 'bicarbonato', a: c(4, 1), tipo: 'menor', b: -0.5, dif: 0 },
  // R3 (C26): la tipo 1 por encima de la tipo 2.
  { regla: 'R3', texto: 'glucemia del caso 4 ≥ la del caso 7 + 0,2 (días)', nodo: 'glucemia', a: c(4), tipo: 'mayor', b: c(7), dif: 0.2 },
  { regla: 'R3', texto: 'glucemia del caso 4 ≥ la del caso 7 + 0,2 (estado estable)', nodo: 'glucemia', a: c(4, 1), tipo: 'mayor', b: c(7), dif: 0.2 },
  // R5 (C7, C25): el ayuno no sube la glucosa.
  { regla: 'R5', texto: 'glucemia del ayuno ≤ 0 (días)', nodo: 'glucemia', a: c(3), tipo: 'menor', b: 0, dif: 0 },
  { regla: 'R5', texto: 'glucemia del ayuno ≤ 0 (estado estable)', nodo: 'glucemia', a: c(3, 1), tipo: 'menor', b: 0, dif: 0 },
  // R6 (C15, C28): el sano no pasa el umbral del riñón.
  { regla: 'R6', texto: 'glucemia del caso 2 ≤ +0,3', nodo: 'glucemia', a: c(2), tipo: 'menor', b: 0.3, dif: 0 },
  { regla: 'R6', texto: 'glucemia del caso 9 en días < 0,4', nodo: 'glucemia', a: c(9, 1), tipo: 'menor', b: 0.4, dif: 0 },
  { regla: 'R6', texto: 'glucemia del caso 9 en minutos < 0,4', nodo: 'glucemia', a: c(9), tipo: 'menor', b: 0.4, dif: 0 },
  // R7 (C16): las cetonas del sano con estrés, por debajo de las del ayuno.
  { regla: 'R7', texto: 'cetonas del caso 9 en días ≤ +0,3', nodo: 'cetonas', a: c(9, 1), tipo: 'menor', b: 0.3, dif: 0 },
  { regla: 'R7', texto: 'cetonas del caso 9 en días < las del caso 3 en días', nodo: 'cetonas', a: c(9, 1), tipo: 'menor', b: c(3), dif: 0 },
  // R19 (G18 de la revisión de la G3): el ayuno, lejos de la raya del mapa; el estrés del sano, fuera de la franja.
  { regla: 'R19', texto: 'cetonas del caso 3 en días ≥ +0,22', nodo: 'cetonas', a: c(3), tipo: 'mayor', b: 0.22, dif: 0 },
  { regla: 'R19', texto: 'cetonas del caso 9 en días ≤ +0,12', nodo: 'cetonas', a: c(9, 1), tipo: 'menor', b: 0.12, dif: 0 },
  // R9 (C26, C33): la insulina residual no hace cetosis.
  { regla: 'R9', texto: 'cetonas del caso 5 ≤ +0,2', nodo: 'cetonas', a: c(5), tipo: 'menor', b: 0.2, dif: 0 },
  // R10 (C27): la resistencia sola frente a la diabetes.
  { regla: 'R10', texto: 'HbA1c del caso 6 < la del caso 7 − 0,05', nodo: 'hba1c', a: c(6), tipo: 'menor', b: c(7), dif: 0.05 },
  // R11 (C27): la misma comida.
  { regla: 'R11', texto: 'glucemia del caso 8 ≥ la del caso 2 + 0,3', nodo: 'glucemia', a: c(8), tipo: 'mayor', b: c(2), dif: 0.3 },
  // R12 (C29) y «el mismo estrés»: 9 < 10 < 11 en días.
  { regla: 'R12', texto: 'cetonas del caso 10 ≤ las del caso 11 − 0,15', nodo: 'cetonas', a: c(10), tipo: 'menor', b: c(11), dif: 0.15 },
  { regla: 'R12', texto: 'glucemia del caso 9 en días < la del caso 10', nodo: 'glucemia', a: c(9, 1), tipo: 'menor', b: c(10), dif: 0 },
  { regla: 'R12', texto: 'glucemia del caso 10 < la del caso 11', nodo: 'glucemia', a: c(10), tipo: 'menor', b: c(11), dif: 0 },
  { regla: 'R12', texto: 'cetonas del caso 9 en días < las del caso 10', nodo: 'cetonas', a: c(9, 1), tipo: 'menor', b: c(10), dif: 0 },
  // R13 (C31): el riñón engaña.
  { regla: 'R13', texto: 'glucemia del caso 14 ≤ la del caso 7', nodo: 'glucemia', a: c(14), tipo: 'menor', b: c(7), dif: 0 },
  { regla: 'R13', texto: 'péptido C del caso 14 > el del caso 7', nodo: 'peptidoC', a: c(14), tipo: 'mayor', b: c(7), dif: 0 },
  // R14 (P13): la acidosis láctica no se alcanza en la G1.
  { regla: 'R14', texto: 'lactato del caso 9 en minutos < 0,4', nodo: 'lactato', a: c(9), tipo: 'menor', b: 0.4, dif: 0 },
  { regla: 'R14', texto: 'lactato del caso 11 < 0,4', nodo: 'lactato', a: c(11), tipo: 'menor', b: 0.4, dif: 0 },
  // C32: tipo 1 frente a tipo 2.
  { regla: 'C32', texto: 'péptido C del caso 4 ≤ el del caso 7 − 0,5', nodo: 'peptidoC', a: c(4, 1), tipo: 'menor', b: c(7), dif: 0.5 },
  { regla: 'C32', texto: 'cetonas del caso 4 ≥ las del caso 7 + 0,5', nodo: 'cetonas', a: c(4, 1), tipo: 'mayor', b: c(7), dif: 0.5 },
  { regla: 'C32', texto: 'glucagón del caso 4 > el del caso 7', nodo: 'glucagon', a: c(4, 1), tipo: 'mayor', b: c(7), dif: 0 },
  // C32: poca insulina frente a nada de insulina.
  { regla: 'C32', texto: 'cetonas del caso 5 ≤ las del caso 4 − 0,3', nodo: 'cetonas', a: c(5), tipo: 'menor', b: c(4, 1), dif: 0.3 },
  // C32: cetosis de ayuno frente a cetoacidosis, la glucosa.
  { regla: 'C32', texto: 'glucemia del caso 3 ≤ la del caso 4 − 0,5 (días)', nodo: 'glucemia', a: c(3), tipo: 'menor', b: c(4), dif: 0.5 },
  // C32: corticoides, 12 frente a 13.
  { regla: 'C32', texto: 'glucemia del caso 12 < la del caso 13', nodo: 'glucemia', a: c(12), tipo: 'menor', b: c(13), dif: 0 },
  { regla: 'C32', texto: 'HbA1c del caso 12 < la del caso 13', nodo: 'hba1c', a: c(12), tipo: 'menor', b: c(13), dif: 0 },
];
