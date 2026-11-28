# Glucemia, diabetes y ejercicio — Fase G6: tratamientos (propuesta v0.1)

28 nov 2026 · **v0.1: borrador de Opus 5.5 (sesión G6a) para la revisión de Fable 5.2.** No hay código: es la entrada de la G6b (motor, datos, tests y calibración) y de la G6c (interfaz y fichas). Sigue la forma de `docs/insuficiencia-cardiaca/propuesta-ic6.md` y parte de lo aprobado en la G1 (`docs/glucemia/propuesta-modelo.md` v0.2: alcance de la G6, C2, C40–C44 y C46), de lo que la calibración dejó para esta fase (`docs/glucemia/calibracion.md`, «Lo que queda para la G6 y la G7») y de cómo funciona «Horas» en la natremia (N6b) y en la insuficiencia cardíaca (IC6b: J1–J4, J9).

**Ojo: la calibración de la G3 está en revisión con Fable 5.2 a la vez que se escribe esto** (`docs/glucemia/revision-g3-fable.md`). Los números de este documento salen del modelo calibrado tal como está en la rama (`35eff08`); si la revisión cambia intensidades (sobre todo la 407, la 415, la 416, la 429, la 435, la 439 o la 442, que son las que más tocan a los tratamientos), la G6b repite la prueba antes de calibrar. Donde una decisión de esta propuesta depende de esa revisión, lo dice.

**Cómo se ha comprobado.** Con el motor real (`simular` de `src/motor/motor.ts`) y el modelo calibrado del tema (`glucemia` de `src/temas/glucemia/index.ts`), importados tal cual en un prototipo desechable fuera del repositorio (`/tmp/claude-0/g6/`), con los 9 nodos y las 22 relaciones nuevas encima, `horizonteHoras` 0,2 y la comida como desencadenante. El cambio de motor que propone esta fase (tratamientos de base en la partida, apartado «Escala Horas») se emula en el prototipo dando a los tratamientos de base el tipo `causa`, que es lo que el motor dejaría en la partida; no se ha tocado el motor. **Los casos 1–15 no cambian:** 1485 valores (15 casos × 3 escalas × 33 nodos) idénticos al modelo de la rama, diferencia máxima 0, con las dos maneras de montar la partida. Los números son **sin calibrar**: dicen qué cabe y qué no, no cuánto vale cada peso. Las 49 frases nuevas de este documento están cotejadas literalmente con E-utilities (normalización de `scripts/cotejo.ts`, el mismo criterio que `npm run cotejar`) el 28 nov 2026: **49 de 49, todas en el resumen de PubMed** (33 artículos; los títulos, leídos con el mismo `efetch`, corresponden a los citados).

## Resumen

La G6 añade **9 tratamientos** como ruedas (0 = sin, 1 = dosis plena): **insulina basal**, **metformina**, **iSGLT2** (el nodo `isglt2` de la insuficiencia cardíaca, reutilizado), **agonista de GLP-1** y **sulfonilurea**, que actúan en todas las escalas; y, **solo en «Horas»**, **insulina rápida**, **glucosa oral**, **glucosa intravenosa** y **glucagón de rescate**. Entran los dos que pedía C44 (sulfonilurea y glucagón de rescate) y no se quita ninguno. Añade **20 relaciones nuevas** (450–469, el bloque lleno) y **2 del modelo en la reserva** (497 y 498: la comida en «Horas», C2), con **la candidata C40 dentro**, porque ya tiene frase cotejada (452 y 453, 20811038). **Ninguna relación nueva es un supuesto.** Propone la escala **«Horas»** con la comida como desencadenante, **un cambio de motor** (los tratamientos de base van en la partida), **dos avisos** (hipoglucemia, en dos grados, y cetoacidosis, también euglucémica, con un aviso previo de cetosis con iSGLT2) y **29 casos de tratamiento (16–44)** con sus comparaciones «frente a».

Lo que la G6 quiere enseñar:

1. **El péptido C separa la insulina propia de la inyectada.** Con insulina inyectada la insulina de la sangre sube y el péptido C se queda en el fondo; con una sulfonilurea suben las dos. Es la llave de la tipo 1 frente a la tipo 2 y de la hipoglucemia «que no cuadra» (casos 16, 29, 30 y 42).
2. **La hipoglucemia del diabético es la dosis más la defensa que falla.** La insulina inyectada no baja cuando la glucosa baja y, sin célula β, el glucagón no sube: con la misma dosis de insulina rápida, la tipo 1 cae a −0,45 y el sano a −0,21, y el glucagón del sano sube y el de la tipo 1 no (casos 19 y 20; G-E10).
3. **Cada rescate tiene su condición.** La glucosa por boca sirve si puede tragar; el glucagón saca glucosa del hígado y **no funciona con el depósito vacío** (ayuno, regla 419) ni basta solo si sigue la insulina alta; la glucosa por vena es del hospital (casos 21–23).
4. **En la cetoacidosis se sigue con la insulina y se añade glucosa.** La insulina cierra la grasa y las cetonas; cuando la glucosa baja, la glucosa por vena deja seguir con la insulina sin hipoglucemia; la glucosa sola empeora todo (casos 24–26). El potasio, que estaba normal o alto, baja al tratar.
5. **Los fármacos de la tipo 2 actúan en sitios distintos del mismo mapa:** la metformina, en el hígado (y sube el lactato, que solo se convierte en acidosis con el riñón enfermo y un segundo golpe); la sulfonilurea, en la célula β (y no hace nada sin ella); el agonista de GLP-1, en la célula β que responde a la glucosa, en la célula α y en el vaciado del estómago (sin hipoglucemia propia); el iSGLT2, en el riñón (y menos cuanto menos filtra) (casos 27–36).
6. **La glucosa normal no descarta la cetoacidosis.** Con un iSGLT2 y poca insulina la glucosa no avisa: cetoacidosis euglucémica (casos 37 y 38; G-E3 se cierra aquí con su fuente).
7. **En la consulta de fisioterapia:** quién puede tener una hipoglucemia (insulina y sulfonilurea, no la metformina ni el GLP-1 solos), qué preguntar (la última dosis, si ha comido) y qué hacer (la regla de los 15 g; si no puede tragar, glucagón y 112).

Lo que **no** cambia: ningún nodo, relación ni intensidad de los otros tres temas (el iSGLT2 de la IC se reutiliza como nodo; sus relaciones 355 y 357 no entran aquí), y ninguna flecha de los casos 1–15 de la glucemia (los tratamientos valen 0 en ellos; comprobado: diferencia 0).

## Nodos: 9 tratamientos

| Código | Rueda | Id | Tipo | Escalas | Nombre y explicación en el tema |
| --- | --- | --- | --- | --- | --- |
| G1 | **Insulina basal** | `insulinaBasal` (nuevo) | De base | Todas | Insulina de acción larga (glargina, degludec, detemir): una o dos inyecciones al día que cubren lo que el cuerpo necesita entre comidas |
| G2 | **Insulina rápida** | `insulinaRapida` (nuevo) | **Solo en «Horas»** | Horas | Insulina de acción corta (lispro, aspart, glulisina; regular por vena en la cetoacidosis): el bolo de la comida, la corrección o la perfusión |
| G3 | **Metformina** | `metformina` (nuevo) | De base | Todas | Biguanida: frena la producción de glucosa del hígado |
| F10 | **iSGLT2** | `isglt2` (**de la IC**, F10) | De base | Todas | Inhibidor del cotransportador de sodio y glucosa 2 del túbulo proximal (dapagliflozina, empagliflozina). **Explicación del tema**: aquí, la glucosa que sale por la orina |
| G4 | **Agonista de GLP-1** | `glp1` (nuevo) | De base | Todas | Semaglutida, liraglutida, dulaglutida: imita la hormona del intestino que potencia la insulina cuando la glucosa sube |
| G5 | **Sulfonilurea** | `sulfonilurea` (nuevo) | De base | Todas | Gliclazida, glimepirida, glibenclamida: hace que la célula β suelte insulina, aunque la glucosa no lo pida |
| G6 | **Glucagón de rescate** | `glucagonRescate` (nuevo) | **Solo en «Horas»** | Horas | Glucagón inyectado o nasal para la hipoglucemia grave cuando la persona no puede tragar |
| G7 | **Glucosa oral** | `glucosaOral` (nuevo) | **Solo en «Horas»** | Horas | 15–20 g de glucosa (pastillas, zumo, azúcar) para la hipoglucemia de quien puede tragar |
| G8 | **Glucosa intravenosa** | `glucosaIV` (nuevo) | **Solo en «Horas»** | Horas | Suero glucosado por vena: la hipoglucemia grave en el hospital y la cetoacidosis cuando la glucosa ya ha bajado |

Todos `tipo: 'farmaco'`, rango 0–1, etiquetas «sin · dosis plena», en la pestaña «Tratamientos». Los cuatro «solo en Horas» lo son por el dato, como los sueros (todas sus relaciones de suma con `tiempo` y `hasta` en «horas»), y girarlos pasa a «Horas». «De base» quiere decir que en «Horas» van **en la partida** (cambio de motor, apartado «Escala Horas»). Los códigos G1–G8 son provisionales (en la IC los tratamientos nuevos fueron F9–F10 y T7–T8; la G6b elige).

**El iSGLT2, una sola vez.** El nodo `isglt2` vive en `src/fisiologia/tratamientos-corazon.ts` (F10); la glucemia lo importa con nombre y explicación del tema, como hace con el simpático o la TFG. Sus relaciones de la IC (355, natriuresis; 357, remodelado) no pasan: este tema no tiene sodio corporal ni corazón. Las de aquí son nuevas (457–459).

**Sulfonilurea y glucagón de rescate (C44): entran los dos.** La sulfonilurea es, con la insulina, el otro fármaco que da hipoglucemia (15200348: «The major adverse effect of sulphonylureas is hypoglycaemia»), y en el modelo es la pareja exacta de la insulina basal: las dos bajan la glucosa de la tipo 2 casi lo mismo, pero una sube el péptido C y la otra no (casos 29 y 30). El glucagón de rescate es lo que un fisioterapeuta puede tener que usar o pedir, y enseña la 419 (el depósito vacío). No se quita ninguno: la glucosa intravenosa, la candidata a salir según C44, se queda porque es la que deja enseñar la lección 4 (seguir con la insulina en la cetoacidosis) y la hipoglucemia del hospital (P7).

**Fuera:** inhibidores de la DPP-4 (hacen lo mismo que el GLP-1, más flojo; no añaden lección), pioglitazona (la única que baja la resistencia; pediría actuar sobre una causa, que el motor no permite: P14), insulinas premezcladas, bombas y sistemas de asa cerrada, agonistas duales GIP/GLP-1 (tirzepatida), acarbosa, meglitinidas (como la sulfonilurea, más corta), bicarbonato y potasio de la cetoacidosis (el modelo no tiene balance de potasio ni de agua) y el suero de la cetoacidosis (no hay volumen en el tema).

## Cómo actúan

| Tratamiento | Cómo, en el modelo | Por qué así |
| --- | --- | --- |
| Insulina basal y rápida | **Suma sobre «Insulina»** (450, 451), no sobre la secreción: la insulina inyectada llega a los tejidos sin pasar por la célula β ni por el péptido C. Y **frena algo la célula α** desde la sangre (452, 453: C40) | Lo que la G1 dejó preparado («la inyectada entra en el nodo Insulina y no en la Secreción ni en el péptido C»). La rápida y la basal se diferencian **por la escala**, no por su curva: la basal está en la partida y en todas las escalas; la rápida, solo encima, en las horas de un bolo |
| Metformina | **Suma** sobre la gluconeogénesis (−, 454) y el lactato (+, 455). La TFG baja **multiplica** su lactato (456, `modula` con `soloNegativo`) | 32897388: el efecto principal es frenar la gluconeogénesis. 26773926: sube el lactato según su concentración, que sube con el riñón enfermo. No toca la insulina: no da hipoglucemia sola |
| iSGLT2 | **Suma** sobre la glucosuria (+, 457) y sobre la glucemia (−, 458); la TFG **modula** las dos (459, como la 434) | Ver «La glucosa que el iSGLT2 saca por la orina» y P4 |
| Agonista de GLP-1 | **Modula** la 403 (glucemia → secreción, +, 460): potencia la secreción que pide la glucosa; **suma** sobre el glucagón (−, 461); **modula** la comida (431 y 497, −, 462): vacía más despacio el estómago | 33068776: «augmentation of hyperglycemia-induced insulin secretion, suppression of glucagon secretion at hyper- or euglycemia, deceleration of gastric emptying». Al ser un `modula` de la 403, solo actúa cuando la glucosa sube y no hace nada sin célula β (la 402 ya modula la 403): sin hipoglucemia propia y sin efecto sobre la insulina en la tipo 1 |
| Sulfonilurea | **Suma** sobre la secreción (+, 463), sin pasar por la glucosa. El déficit de célula β la **modula** (464, como la 402) y la TFG baja la **multiplica** (465) | 15200348 y 11916913: la célula β suelta insulina y péptido C aunque la glucosa esté baja. Sin célula β no hay a quién estimular. 2645125: la enfermedad renal y comer poco preparan la hipoglucemia |
| Glucagón de rescate | **Suma** sobre la glucogenólisis (+, 466, solo en «horas»); el glucógeno vacío la **apaga** (467, como la 419) | 12626323 (el glucagón saca glucosa del glucógeno), 27797928 y 29393039 (falla tras días con pocos hidratos, tras el alcohol y con la insulina muy alta). No entra en el nodo «Glucagón» (ver «El glucagón de rescate») |
| Glucosa oral e intravenosa | **Suma** sobre la glucemia (+, 468 y 469, solo en «horas») | 35775070: glucosa de acción rápida si está consciente; glucagón si no hay vía; glucosa por vena si la hay |

### La glucosa que el iSGLT2 saca por la orina (458)

La vía física es la glucosuria (457) → la glucemia (435). Pero la G3 dejó la **435 en 0,15** para que se viera la poliuria del debut (R3): con solo la 457, el iSGLT2 baja la glucosa de la tipo 2 de +0,35 a **+0,33**, nada. Dos salidas:

- **Principal (la del prototipo): una relación propia, iSGLT2 → Glucemia (−), 458**, con su frase (33190567: «The net effects of SGLT2 inhibition are to drive a reduction in plasma glucose levels»; 24463454: «SGLT2 inhibitors lower glycemia by enhancing urinary glucose excretion»). Es la glucosa que el fármaco saca, que la glucosuria del modelo (de 0 a 1, con tanh) no puede llevar entera. Con 0,3: tipo 2 de +0,35 a **+0,16**; con la enfermedad renal, a **+0,25** (459). Precio: dos caminos para lo mismo; la ficha lo dice.
- **Alternativa: subir la 435 y recalibrar** la poliuria del caso 4 y la R3. Toca la calibración que revisa Fable en paralelo.

Con la 458, la cetoacidosis euglucémica sale sola, como preveía la G1: la glucosa baja, baja la insulina propia, sube el glucagón y suben las cetonas (26861783: «The associated hormonal milieu (lower insulin-to-glucagon ratio) favors glucose release and ketogenesis»). La producción hepática **sube** con el iSGLT2 (tipo 2: +0,21 → +0,31), como en 24463454 y 26861783 («empagliflozin administration raised EGP»).

### El glucagón de rescate (466 y 467)

Se probó como suma sobre el nodo «Glucagón» (la hormona es la misma): pasa por la 416 (0,25 tras la G3) y la 423 (gluconeogénesis, 0,84), así que con el depósito vacío seguiría subiendo la glucosa por la gluconeogénesis y la lección de la 419 se pierde. Por eso va **directo a la glucogenólisis** y lo apaga el depósito vacío (467: glucógeno ⊗ 466, +1, `soloNegativo`, la misma regla que la 419; alternativa: añadir la 466 a la lista de la 419, P5).

**Techo estructural.** La producción hepática es 0,3 · glucogenólisis + 0,7 · gluconeogénesis (G3): aunque la glucogenólisis llegue a +1, el hígado solo sube +0,3. Con la 466 en 4, la hipoglucemia del caso 19 pasa de −0,45 a **−0,27**: sube 0,18, pero **sigue en hipoglucemia**. Además, en «Horas» el rescate vacía el depósito (+0,11 → −0,60) y su efecto se apaga al final del horizonte. Se propone aceptarlo como lección («el glucagón sube la glucosa, pero no quita la insulina: después hay que comer») y decirlo en la ficha (P8). Que la insulina alta lo frene sale solo (la 415 resta), y coincide con 29393039 («impaired during high blood levels of insulin»).

### C40: la insulina de la sangre también frena la célula α (452 y 453)

**Ya tiene frase**: Cooperberg y Cryer 2010 (20811038), en personas con tipo 1 **a las que se infunde insulina** (glulisina): «These data indicate that an increase in insulin per se suppresses glucagon secretion and a decrease in insulin per se, in concert with a low glucose concentration, stimulates glucagon secretion.» Por eso deja de ser un supuesto y entra, con el visto bueno de Edu que pedía la G1.

**Dónde.** No sale del nodo «Insulina»: ese nodo se mueve en los casos 1–15 (sigue a la secreción) y la relación los cambiaría todos; y la insulina propia ya frena la célula α desde el islote (412, más fuerte). Sale de **los dos nodos de insulina inyectada** (452 desde la basal, 453 desde la rápida, débiles: 0,3). Así los casos 1–15 no cambian y no se cuenta dos veces la propia.

**Qué cambia (prototipo):**

| Situación | Sin C40 | Con C40 (0,3) |
| --- | --- | --- |
| Tipo 1 con basal 0,7 (estado estable): glucagón · cetonas · glucemia | +0,28 · **+0,31 (cetosis)** · +0,18 | +0,09 · **+0,10** · +0,06 |
| La misma con un bolo sin comer (caso 19): glucemia · glucagón | −0,32 · +0,36 | **−0,45** · +0,09 |

Sin C40, la tipo 1 bien tratada se queda en la zona de cetosis del mapa (lo que C10 y C24 querían evitar) y la hipoglucemia sale **menos** honda que con ella, porque el glucagón ya estaba alto y la protege. Con C40 la tipo 1 tratada sale normal, su glucagón no responde a la hipoglucemia (sigue en el valor de la partida) y cae más que el sano con la misma dosis (caso 20). Es la lección de G-E10.

## Relaciones reutilizadas

Ninguna nueva de la biblioteca de otros temas. Se usan, sin cambiarlas, las del modelo que los tratamientos necesitan: 402 (déficit ⊗ 403: sin célula β, el GLP-1 tampoco tiene a quién potenciar), 407 (la TFG baja sube la insulina, también la inyectada), 415 (la insulina alta frena el rescate), 419 (como modelo de la 467), 434 (como modelo de la 459), 443 (lactato → bicarbonato: con la metformina se alcanza por primera vez, ver P10) y 445 (la insulina baja el potasio al tratar la cetoacidosis).

**Un cambio del tema en una relación existente (P10):** la **443** (lactato → bicarbonato, umbral 0,4) de 1 a **2** en los `cambios` del tema. Ningún caso 1–15 la alcanza (lactato máximo +0,22, R14): sus valores no cambian. Con 1, la metformina con enfermedad renal y estrés (caso 28) deja el bicarbonato en −0,12 («=»); con 2, en −0,24.

## Relaciones nuevas (450–469, 497 y 498)

Pesos de partida (sin calibrar; los del prototipo). «Horas»: `tiempo` y `hasta` en «horas», como los sueros (solo actúan ahí). **Todas tienen frase literal cotejada** (apartado siguiente); ninguna es un supuesto. La comida de «Horas» va en la reserva del modelo (497 y 498), no en el bloque de tratamientos, porque es la rueda «Comida» (C2; P6).

| # | Relación | Signo | Partida | Tiempo | PMID | Por qué |
| --- | --- | --- | --- | --- | --- | --- |
| 450 | Insulina basal → Insulina | + | 2 | Minutos | 30929185, 27196896 | La basal cubre las 24 horas entre comidas; entra en la sangre sin pasar por la célula β: la insulina sube y el péptido C no. Con 2, la basal 0,7 deja a la tipo 1 en glucosa normal (+0,06) con la insulina en 0 (la propia está en −0,88) |
| 451 | Insulina rápida → Insulina | + | 2 | **Horas** | 30929185, 28183452 | El bolo de la comida (o la corrección, o la perfusión de la cetoacidosis), en las horas que actúa. Todas las insulinas actúan igual en el tejido; cambia su curva |
| 452 | Insulina basal → Glucagón | − | 0,3 | Minutos | 20811038 | **C40.** La insulina de la sangre también frena la célula α, menos que la del islote (412). Medido en personas con tipo 1 con insulina infundida |
| 453 | Insulina rápida → Glucagón | − | 0,3 | **Horas** | 20811038 | **C40**, la de la rápida |
| 454 | Metformina → Gluconeogénesis | − | 0,3 | Minutos | 32897388 | Frena la gluconeogénesis del hígado: su efecto principal sobre la glucosa |
| 455 | Metformina → Lactato | + | 0,2 | Minutos | 26773926 | Frena la respiración mitocondrial del hígado y sube el lactato según su concentración |
| 456 | TFG ⊗ 455 | modula (−1, `soloNegativo`) | — | — | 26773926 | Con el riñón enfermo la metformina se acumula: más lactato. La acidosis láctica pide además un segundo golpe (sepsis, hipoperfusión) |
| 457 | iSGLT2 → Glucosuria | + | 0,4 | Minutos | 33190567 | Baja el umbral y el máximo de reabsorción: glucosa en la orina con la glucemia normal |
| 458 | iSGLT2 → Glucemia | − | 0,3 | Minutos | 33190567, 24463454 | La glucosa que sale por la orina baja la glucemia (ver arriba y P4) |
| 459 | TFG ⊗ 457 y 458 | modula (+0,6) | — | — | 27878313, 26511213 | Como la 434: la válvula funciona mientras se filtre. Con la enfermedad renal el iSGLT2 baja menos la glucosa |
| 460 | Agonista de GLP-1 ⊗ 403 | modula (+0,4) | — | — | 33068776 | Potencia la secreción que pide la glucosa alta (dependiente de la glucosa). Con 1 el lazo glucosa–insulina no converge en el sano (C17): 0,4 converge |
| 461 | Agonista de GLP-1 → Glucagón | − | 0,3 | Minutos | 33068776 | Frena el glucagón con la glucosa alta o normal |
| 462 | Agonista de GLP-1 ⊗ 431 y 497 | modula (−0,4) | — | — | 33068776 | Vacía el estómago más despacio: la glucosa de la comida sube menos (en «Minutos» y en «Horas») |
| 463 | Sulfonilurea → Secreción de insulina | + | 0,8 | Minutos | 15200348, 11916913 | Cierra el canal de potasio de la célula β y suelta insulina, también con la glucosa baja: péptido C alto |
| 464 | Déficit de insulina ⊗ 463 | modula (−0,94) | — | — | 15200348, 19729529 | Sin célula β no hay a quién estimular; el mismo peso que la 402 (alternativa: añadir la 463 a la lista de la 402, P5) |
| 465 | TFG ⊗ 463 | modula (−1, `soloNegativo`) | — | — | 2645125 | La enfermedad renal (y comer poco, la edad) prepara la hipoglucemia de la sulfonilurea |
| 466 | Glucagón de rescate → Glucogenólisis | + | 4 | **Horas** | 12626323, 35775070 | Saca glucosa del glucógeno; para quien no puede tragar y no tiene vía |
| 467 | Glucógeno ⊗ 466 | modula (+1, `soloNegativo`) | — | — | 27797928, 29393039 | Con el depósito vacío el glucagón no saca glucosa (alternativa: lista de la 419, P5) |
| 468 | Glucosa oral → Glucemia | + | 0,6 | **Horas** | 35775070, 41821607 | 15 g de glucosa y volver a medir a los 15 minutos |
| 469 | Glucosa intravenosa → Glucemia | + | 1 | **Horas** | 35775070, 2645125 | Por vena, si hay vía; en la hipoglucemia por sulfonilurea, mantenida |
| 497 | Comida rica en hidratos → Glucemia | + | 1,1 (= 431) | **Horas** | 3524617 | La comida de «Horas» (C2): la misma frase y el mismo peso que la 431, que solo actúa en «Minutos» |
| 498 | Comida rica en hidratos → Secreción de insulina | + | 0,4 (= 404) | **Horas** | 29364588 | El efecto incretina en «Horas»: la misma frase y el mismo peso que la 404 |

**Cuentas:** 20 nuevas en 450–469 (13 de suma y 7 `modula`; el bloque de tratamientos queda **lleno**: lo que llegue después va a 520–539, C46) y 2 en la reserva del modelo (497 y 498; quedan 499 y después 500–519). Con la alternativa de P5 (añadir la 463 a la 402 y la 466 a la 419) quedan libres la 464 y la 467. Las 22 van en un archivo nuevo de la biblioteca, `src/fisiologia/tratamientos-glucosa.ts` (la 497 y la 498 pueden ir en `glucosa.ts`, con el modelo).

**Los casos 1–15 no cambian:** los tratamientos valen 0 (una suma desde 0 no aporta; un `modula` desde 0 multiplica por 1); la 497 y la 498 no actúan en «minutos», «días» ni estado estable (`tiempo` y `hasta` en «horas»), y la 443 no se alcanza. Comprobado en el prototipo: 1485 valores, diferencia 0.

## Frases (cotejadas el 28 nov 2026: 49 de 49)

Cotejo con `/tmp/claude-0/g1s/cotejar-g1.mts` (TSV n · pmid · frase; `efetch` de PubMed, `elink` y `efetch` de PubMed Central si no está en el resumen; normalización de `scripts/cotejo.ts`; `NODE_USE_ENV_PROXY=1`): **49 frases de 33 artículos, las 49 en el resumen**. Las marcadas «(G1)» ya estaban cotejadas en la propuesta del modelo.

| PMID | Frase literal | Para |
| --- | --- | --- |
| 30929185 | «While prandial insulins are designed to have quick time-action profiles that minimize postprandial glucose excursions, basal insulins are designed to have a protracted time-action profile to facilitate basal glucose control over 24 h.» | 450, 451 |
| 30929185 | «Given that all insulins have the same mechanism of action at the target tissue level, the differences in time-action profiles are achieved through different mechanisms of protraction, resulting in different behaviors in the subcutaneous space and different rates of absorption into the circulation.» | 450, 451 (por qué se diferencian por la escala) |
| 27196896 (G1) | «Since, in contrast to insulin, C-peptide is not extracted by the liver and other organs, C-peptide reflects endogenous insulin secretion more accurately than insulin.» | 450, casos 16, 30 y 42 |
| 28183452 | «fixed rate insulin infusion represents the best option to suppress hepatic glucose production, ketogenesis, and lipolysis.» | 451, caso 24 |
| 28183452 | «Insulin therapy should be guided by β-hydroxybutyrate normalization and not by blood glucose.» | Casos 24 y 25, G-E21 |
| 20811038 | «These data indicate that an increase in insulin per se suppresses glucagon secretion and a decrease in insulin per se, in concert with a low glucose concentration, stimulates glucagon secretion.» | 452, 453 (C40) |
| 20811038 | «We measured plasma glucagon concentrations in patients with type 1 diabetes infused with the zinc-free insulin glulisine on three occasions.» | 452, 453 (en personas con tipo 1 e insulina infundida) |
| 32897388 | «there is a general consensus that the major glucose-lowering effect in patients with type 2 diabetes is mostly mediated through inhibition of hepatic gluconeogenesis.» | 454, G-E20 |
| 26773926 | «Metformin, along with other drugs in the biguanide class, increases plasma lactate levels in a plasma concentration-dependent manner by inhibiting mitochondrial respiration predominantly in the liver.» | 455 |
| 26773926 | «Elevated plasma metformin concentrations (as occur in individuals with renal impairment) and a secondary event or condition that further disrupts lactate production or clearance (e.g., cirrhosis, sepsis, or hypoperfusion), are typically necessary to cause metformin-associated lactic acidosis (MALA).» | 456, caso 28 |
| 33190567 (G1) | «The administration of SGLT2 inhibitors to patients with diabetes mellitus enhances sodium and glucose excretion, leading to a reduction of the glycosuria threshold and tubular maximal transport of glucose.» | 457 |
| 33190567 (G1) | «The net effects of SGLT2 inhibition are to drive a reduction in plasma glucose levels, improving insulin secretion and sensitivity.» | 458 |
| 24463454 | «Sodium-glucose cotransporter 2 (SGLT2) inhibitors lower glycemia by enhancing urinary glucose excretion.» | 458 |
| 24463454 | «After meal ingestion, glucose and insulin AUC decreased, whereas the glucagon response increased (all P < 0.001).» | Caso 35 |
| 27878313 (G1) | «Thus, the kidney provides a safety valve that can prevent extreme hyperglycaemia as long as glomerular filtration is maintained.» | 459, caso 36 |
| 33068776 | «All GLP-1 RAs share common mechanisms of action: augmentation of hyperglycemia-induced insulin secretion, suppression of glucagon secretion at hyper- or euglycemia, deceleration of gastric emptying preventing large post-meal glycemic increments, and a reduction in calorie intake and body weight.» | 460, 461, 462 |
| 33068776 | «no intrinsic risk of hypoglycemic episodes» (trozo de una frase más larga; el cotejo lo admite) | Casos 34 y 41 |
| 15200348 | «The sulphonylureas act by triggering insulin release from the pancreatic beta cell.» | 463 |
| 15200348 | «The major adverse effect of sulphonylureas is hypoglycaemia.» | 463, aviso de hipoglucemia |
| 15200348 | «This loss of effect is the result of a reduction in insulin-producing capacity by the pancreatic beta cell and is also seen with other antihyperglycaemic agents.» | 464, caso 32 |
| 11916913 | «Hypoglycemia with tolbutamide infusion, compared with similar hypoglycemia alone, was associated with higher (P < 0.0001) C-peptide levels» | 463 (también con la glucosa baja), casos 31 y 42 |
| 11916913 | «We conclude that intraislet hyperinsulinemia prevents the glucagon response to hypoglycemia despite an intact autonomic response and a low alpha-cell glucose concentration.» | Caso 31 (el glucagón no responde) |
| 19729529 | «glucagon secretion was prevented when beta-cell secretion was sufficient but not when beta-cell secretion was deficient.» | 464 |
| 2645125 | «The clinical factors that set the stage for drug-induced hypoglycemia are still restricted food intake, age, hepatic disease, and renal disease, both individually and even more so in combination.» | 465, caso 31 |
| 2645125 | «sulfonylureas (especially chlorpropamide and glyburide), either alone or with a second hypoglycemic or potentiating agent, still account for 63% of all cases» | 465, aviso de hipoglucemia |
| 2645125 | «If ruled in, the clinician should promptly start 10% intravenous glucose and plan to maintain it uninterruptedly for 1 or more days, with added glucagon, hydrocortisone, and diazoxide administration if necessary, until sustained hyperglycemia guarantees that all drug effects have worn off.» | 469 |
| 27426428 | «When added to metformin, gliclazide was associated with the lowest risk of hypoglycaemia between the newer generation SUs.» | Ficha de la sulfonilurea |
| 12626323 (G1) | «To increase blood glucose, glucagon promotes hepatic glucose output by increasing glycogenolysis and gluconeogenesis and by decreasing glycogenesis and glycolysis in a concerted fashion via multiple mechanisms.» | 466 |
| 35775070 | «For an unconscious patient, glucagon is preferred if the patient does not have intravenous (IV) access and dextrose can be used for patients with IV access.» | 466, 469, «En la consulta» |
| 35775070 | «Rapid-acting glucose is the preferred treatment for a conscious patient regardless of the setting.» | 468 |
| 41821607 | «The general recommendation for hypoglycemia treatment is 15 grams (g) of simple carbohydrates, with re-check in 15 minutes.» | 468, «En la consulta» |
| 27797928 (G1) | «The LCD reduces the treatment effect of glucagon on mild hypoglycemia.» | 467, caso 23 |
| 29393039 | «We showed that the glucose response to low-dose glucagon was dose-dependent but was impaired during high blood levels of insulin, after one week of low carbohydrate diet and perhaps 8-9 hours after ethanol intake.» | 467, casos 22 y 23, G-E19 |
| 3524617 (G1) | «In healthy persons, glucose homeostasis maintains blood glucose levels between 70 and 130 mg/dl despite perturbations by meals, fasting, and exercise.» | 497 |
| 29364588 (G1) | «Incretin hormones are gut peptides that are secreted after nutrient intake and stimulate insulin secretion together with hyperglycaemia.» | 498 |
| 8447379 (G1) | «Critical glucose counterregulatory systems are activated at glycemic thresholds of approximately 3.8 mmol/l (the level at which brain glucose uptake is first measurably reduced), well above the thresholds for symptoms of hypoglycemia (approximately 3.0 mmol/l)» | Aviso de hipoglucemia (dos grados) |
| 12766131 (G1) | «In insulin-deficient diabetes (exogenous) insulin levels do not decrease as glucose levels fall, and the combination of deficient glucagon and epinephrine responses causes defective glucose counterregulation.» | Aviso, casos 19 y 20 |
| 23506375 (G1) | «In T1DM and advanced T2DM, the third defense against hypoglycemia is increase in adrenomedullary sympathoadrenal epinephrine secretion, which is also compromised, causing the syndrome of defective glucose counterregulation.» | Aviso (los síntomas pueden faltar), límites |
| 15887449 (G1) | «A diagnosis of diabetic ketoacidosis requires the patient's plasma glucose concentration to be above 250 mg per dL (although it usually is much higher), the pH level to be less than 7.30, and the bicarbonate level to be 18 mEq per L or less.» | Aviso de cetoacidosis |
| 26078479 | «The absence of significant hyperglycemia in these patients delayed recognition of the emergent nature of the problem by patients and providers.» | Aviso euglucémico, caso 37, G-E18 |
| 26078479 | «SGLT-2 inhibitors seem to be associated with euglycemic DKA and ketosis, perhaps as a consequence of their noninsulin-dependent glucose clearance, hyperglucagonemia, and volume depletion.» | 458, casos 37 y 38 |
| 26078479 | «Patients with type 1 or type 2 diabetes who experience nausea, vomiting, or malaise or develop a metabolic acidosis in the setting of SGLT-2 inhibitor therapy should be promptly evaluated for the presence of urine and/or serum ketones.» | Aviso de cetosis con iSGLT2, «En la consulta» |
| 28099783 | «The US Food and Drug Administration recently warned that SGLT2 inhibitors may result in euglycemic ketoacidosis.» | Aviso euglucémico |
| 26861783 | «In both groups, empagliflozin administration raised EGP, lowered TGD, and stimulated lipolysis, LOx, and ketogenesis.» | Casos 35 y 39 |
| 26861783 | «The associated hormonal milieu (lower insulin-to-glucagon ratio) favors glucose release and ketogenesis.» | 458, caso 39 |
| 42340294 (G1) | «Diabetic ketoacidosis is a severe complication of diabetes mellitus resulting from profound absolute or relative insulin deficiency and counterregulatory hormone excess.» | Casos 37 y 44 |
| 2509198 (G1) | «Failure to recognize the magnitude of total-body potassium depletion and to begin replacement despite an initially normal serum potassium level may lead to fatal cardiac arrhythmia.» | Caso 24, G-E24 |
| 26615015 (G1) | «An important clinical role of C-peptide is differentiating between type 1 and type 2 diabetes.» | Casos 29 y 30 |
| 32455432 (G1) | «Risk of hypoglycemia is increased by failure of kidney gluconeogenesis, impaired insulin clearance by the kidney, defective insulin degradation due to uremia» | Caso 43 |

**Candidatos que no se usan:** 39052901 (consenso de crisis hiperglucémicas de 2024) y 19564476 (el de 2009): sin resumen en PubMed; no se buscó su texto completo, porque 28183452 y 15887449 bastan. 27872155 (posición ADA/EASD sobre los 54 mg/dL): sin resumen; el segundo grado del aviso se apoya en 8447379. 27042263 (cetoacidosis con iSGLT2): el resumen es una frase sin dato. 35932416 (formulaciones de glucagón) y 26294774 (sin resumen).

## Escala «Horas» en la glucemia

### Qué representa

«Horas» = **las horas que siguen a una comida, a un bolo de insulina, a una hipoglucemia o al primer tratamiento de una cetoacidosis**, con el patrón de la natremia y de la IC (`simularHoras`): primero el paciente (partida), y encima lo que pasa en esas horas, con lo lento congelado.

| Paso | En este tema |
| --- | --- |
| 1. Partida | Las causas **y los tratamientos de base** (insulina basal, metformina, iSGLT2, GLP-1, sulfonilurea), en estado estable (**crónica**, por defecto: «su día a día») o en «Días» (**aguda**: «unos días», el debut o la infección que descompensa). El ayuno va dentro de la partida (C1): en la aguda, dos o tres días sin comer; en la crónica, semanas |
| 2. Encima | Los cuatro «solo en Horas» (insulina rápida, glucosa oral, glucosa intravenosa, glucagón de rescate) y la **comida** (desencadenante, J3 de la IC6), con la 451, 453, 466, 468, 469, 497 y 498 |
| 3. Lo lento, congelado | La HbA1c (446) y la enfermedad renal (41) quedan en el valor de la partida en la crónica y apagadas en la aguda. El glucógeno (acumulador) se mueve durante el horizonte: tras comer se llena (sano: 0 → +0,16) y el glucagón de rescate lo vacía. La 441 (cetonas), la 448 y la 449 (cortisol) ya actúan |

**`horizonteHoras` 0,2**, como la natremia y la IC. Con 0,1 el rescate con glucagón vacía menos el depósito (−0,26 en vez de −0,60) y la comida llena menos (+0,05); el resto no cambia de flecha. Paso 0,005, como el tema. Todos los casos del prototipo convergen.

**Partida por defecto: la crónica** (P2). La lección más frecuente del tema en «Horas» es la del paciente de siempre con su tratamiento (bolo, comida, hipoglucemia, rescate). La cetoacidosis se enseña en la aguda: el caso 4 en «Días» (cetonas +0,60, bicarbonato −0,53) es la cetoacidosis de unos días; en estado estable es casi igual (el debut de semanas), así que la cetoacidosis también se ve con la crónica. Nombres del interruptor (`vista.textos.horas`): «Su día a día (estado estable)» y «Unos días (debut o enfermedad)».

### Desencadenantes: la comida (C1, C2)

`horas.desencadenantes: ['comida']`. En «Horas» la comida no va en la partida y actúa encima con relaciones propias (497 y 498), porque la 404 y la 431 tienen `hasta: 'minutos'` y en «Horas» no actúan (C2). Con la opción limpia de C2 no hay que tocar `relacionActiva` ni pasar las instantáneas de los otros temas. En «Minutos» la comida sigue como siempre (404 y 431); en «Días» y estado estable, nada. La interfaz deja de marcarla «solo en Minutos»: pasa a «en Minutos y en Horas».

Comprobado: el sano tras comer da lo mismo en «Minutos» (+0,27) que en «Horas» (+0,29), con el glucógeno que se llena en «Horas» (+0,16, la lección de 8550823) y las cetonas que caen (−0,60: la comida «revierte la cetogénesis», 6122545). La tipo 2 tras comer en «Horas», +0,73 con glucosuria +0,44 (en «Minutos», caso 8, +0,75).

**El estrés no es desencadenante** (P15): se queda en la partida. Un paciente con una infección de días es la partida aguda; «días de enfermedad» de la tipo 1 tratada es el caso 44 en «Días».

### Tratamientos de base en la partida (cambio de motor, P1)

En la natremia y en la IC la partida de «Horas» va **sin tratamientos** y todo lo que se gira va encima (J4 de la IC6). En la glucemia eso no sirve: la tipo 1 con su insulina basal en «Horas» tendría como partida **la tipo 1 sin insulina** (la cetoacidosis), con la HbA1c del paciente sin tratar congelada y el glucógeno de la cetoacidosis.

| Tipo 1 con basal 0,7 en «Horas» (crónica) | J4, como la IC (todo encima) | Tratamientos de base en la partida |
| --- | --- | --- |
| Sin nada más: glucemia · HbA1c · glucógeno | −0,02 · **+0,55** · **−0,35** | +0,06 · +0,06 · −0,03 (igual que su estado estable) |
| Con un bolo sin comer (caso 19): glucemia | −0,51 | −0,45 |
| Y con glucagón de rescate (caso 22): glucemia · lo que sube | −0,43 · **+0,08** | −0,27 · **+0,18** |

Con J4, la HbA1c del paciente bien tratado sale la del debut, y el rescate con glucagón casi no funciona porque parte del glucógeno de la cetoacidosis: la lección del caso 22 se invierte. **Propuesta: una lista del tema, `horas.encima: 'soloHoras'`** (o `horas.tratamientoDeBase: true`): en «Horas», `encimaDeHoras` pone encima solo los tratamientos «solo en Horas» (los que ya marca la interfaz por el dato) más los desencadenantes y el ejercicio de «Horas»; el resto de tratamientos va en la partida. Pocas líneas en `simularHoras`/`encimaDeHoras` y en la ficha; la natremia y la IC no lo declaran y no cambian (sus instantáneas no se regeneran). La ficha y la nota de «Horas» lo dicen: «En Horas, la insulina basal y los fármacos de cada día ya están en la partida; encima, solo lo de estas horas».

### Qué no hace «Horas»

- **Las cetonas no tienen inercia** (son una suma): al tratar la cetoacidosis bajan a la vez que la glucosa. En la clínica la glucosa se corrige antes y por eso se añade glucosa mientras se sigue con la insulina (28183452). El caso 25 lo enseña con la dosis (la insulina plena sin glucosa da hipoglucemia), no con el tiempo (P13).
- **Una sola curva por insulina**: la rápida no tiene pico ni cola; la basal no tiene día y noche.
- **El horizonte es uno**: «Horas» es el final de esas horas, no una película. El efecto del glucagón, que se agota al vaciar el depósito, sale como «lo que queda al final».

## Avisos

Van en `avisos` del tema con su umbral, su test y sus frases cotejadas, como el de potasio de la IC; junto al mapa glucosa–cetonas (`ponerAviso` de la vista) y en «Qué mirar». Salen en cualquier escala en la que se dé la condición (la insulina basal y la sulfonilurea actúan en todas). Anclas de la glucemia de la G1 (C15): 0 ≈ 90 mg/dL, −0,15 ≈ 70 mg/dL (3,9 mmol/L), y la escala que se deduce de ellas pone **−0,3 cerca de 54 mg/dL (3,0 mmol/L)**; las anclas finales son de la G8.

| Aviso | Cuándo sale (propuesto) | Texto (borrador para Fable) | Fuentes |
| --- | --- | --- | --- |
| **Hipoglucemia** | Glucemia ≤ −0,15 con insulina (basal o rápida) o sulfonilurea ≥ 0,15 | «Glucosa baja con un fármaco que la baja. Si puede tragar: 15 g de glucosa y volver a medir a los 15 minutos; después, algo de comer. No empezar ni seguir el ejercicio hasta que se recupere. Con la tipo 1 o una diabetes de muchos años, los síntomas pueden faltar.» | 8447379, 41821607, 12766131, 23506375, 15200348 |
| **Hipoglucemia grave** | Glucemia ≤ −0,3 con los mismos fármacos | «Hipoglucemia grave. Si no puede tragar o está confuso: nada por boca, glucagón si lo lleva y llamar al 112. Con una sulfonilurea la hipoglucemia puede durar horas.» | 8447379, 35775070, 2645125 |
| **Cetosis con iSGLT2** (precaución) | Cetonas ≥ 0,15 con iSGLT2 ≥ 0,15, sin cetoacidosis | «Cetonas altas con un iSGLT2. Si además hay náuseas, vómitos o malestar, hay que medir las cetonas aunque la glucosa sea normal.» | 26078479 |
| **Cetoacidosis** | Cetonas ≥ 0,5 **y** bicarbonato ≤ −0,15 | «Cetoacidosis: cetonas muy altas y la sangre se acidifica. Es una urgencia; no es momento de ejercicio.» | 15887449, 42340294 |
| **Cetoacidosis euglucémica** | La de arriba con la glucemia < 0,4 (por debajo del umbral del riñón) | «Cetoacidosis con la glucosa casi normal. Con un iSGLT2 (o con poca insulina y sin comer) la glucosa no avisa: lo que manda son las cetonas.» | 26078479, 28099783 |

**Por qué cetonas ≥ 0,5 y no ≥ 0,15.** Es el umbral de la 442: las cetonas que consumen bicarbonato. Con el corte del mapa (cetosis ≥ 0,15 y bicarbonato ≤ −0,15), la metformina con enfermedad renal y estrés (caso 28: cetonas +0,28, lactato +0,52, bicarbonato −0,24) saldría como «cetoacidosis» cuando es acidosis láctica. **El mapa tiene el mismo problema** (`mapaGlucosaCetonas` marca `cetoacidosis` con cetosis y bicarbonato bajo): se propone que la G6b lo cambie a cetonas ≥ 0,5, o que pida que el bicarbonato baje por las cetonas (P9). En los casos 1–15 no cambia nada: los dos con bicarbonato bajo (4 y 11) tienen las cetonas en +0,60 y +0,63.

**Comprobados en el prototipo:** hipoglucemia en los casos 20, 22, 31, 42 y la sulfonilurea y la basal en el sano; grave en el 19, el 23 y la insulina plena sin glucosa del 25; cetoacidosis en el 4, el 24 sin tratar, el 26 y el 32; euglucémica en el 37; cetosis con iSGLT2 en el 38 y el 39; ninguno en el 28 (acidosis láctica: ver P17). Con `Expectativa.avisoHipoglucemia` y `avisoCetoacidosis`, como `avisoSesion` en la IC7.

## Casos de tratamiento (16–44)

Numeración seguida a los casos 1–15, como la natremia (15–36) y la IC (16–40); la G7 seguiría en el 45 (P16). «T1B» = tipo 1 (déficit 1) con insulina basal 0,7; «tipo 2» = resistencia 1 y déficit 0,3. Flechas con los umbrales de siempre; «frente a» = comparación con otro caso, con la partida o con las mismas horas sin el tratamiento (diferencia mínima entre paréntesis), con `comparar.ts` como en la IC. **Prueba**: valor del prototipo con los pesos de partida; ✓ cabe, **✗** no cabe todavía (lo resuelve la G6b o queda pendiente con su motivo).

| N.º | Caso | Ruedas | Escala | Esperado | Prueba |
| --- | --- | --- | --- | --- | --- |
| 16 | La tipo 1 con insulina basal | T1B | Estable | Glucemia =; insulina =; **péptido C ↓↓**; glucagón =; cetonas = (fuera de la franja); bicarbonato =; HbA1c =. Frente al 4: glucemia más baja (0,4), cetonas más bajas (0,4) | +0,06; 0,00; −0,90; +0,09; +0,10; 0; +0,06 ✓. +0,62 y +0,60 en el 4 ✓ |
| 17 | Comer sin el bolo | T1B, comida | Horas, crónica | Glucemia ↑↑; glucosuria ↑. Frente a las mismas horas sin comer: glucemia más alta (0,3) | +0,56 (margen 0,06); +0,23; frente a +0,06 ✓ |
| 18 | Comer con el bolo | T1B, comida, rápida 0,4 | Horas, crónica | Glucemia = o ↑ y más baja que en el 17 (0,2); cetonas = o ↓; péptido C ↓↓ | +0,27; −0,48; −0,80 ✓ |
| 19 | El bolo sin comer: hipoglucemia | T1B, rápida 0,4 | Horas, crónica | Glucemia ↓ o ↓↓ (aviso **grave**); **glucagón como la partida (±0,05)**; adrenalina ↑; péptido C ↓↓ | −0,45; +0,09 (partida +0,09); +0,29; −0,91 ✓ |
| 20 | El sano con la misma dosis | Rápida 0,4 | Horas, crónica | Glucemia ↓ (aviso); **glucagón ↑** (sube 0,1 sobre la partida); péptido C ↓ (la primera defensa). Frente al 19: glucemia menos baja (0,15) | −0,21; +0,18; −0,40 ✓; −0,21 frente a −0,45 ✓ |
| 21 | Glucosa por boca | El 19 con glucosa oral | Horas, crónica | Glucemia = (sale de la hipoglucemia), al menos 0,3 más alta que en el 19 | −0,04 ✓ |
| 22 | Glucagón de rescate con el depósito lleno | El 19 con glucagón | Horas, crónica | Glucemia al menos 0,15 más alta que en el 19; glucógeno ↓. **Sigue en hipoglucemia**: después, comer (P8) | −0,27 (sube 0,18, margen 0,03); −0,60 ✓ |
| 23 | Glucagón con el depósito vacío | T1B, ayuno, rápida 0,4, glucagón | Horas, crónica | Frente a las mismas horas sin glucagón: glucemia igual (±0,05); glucógeno en el tope (**declarado**: «tras días sin comer el glucógeno está vacío y el glucagón no tiene de dónde sacar»); aviso grave | −0,58 y −0,58 ✓; −1,00 |
| 24 | Cetoacidosis: la insulina | Déficit 1, rápida 0,6 | Horas, aguda | Frente a las mismas horas sin tratar: glucemia más baja (0,3); cetonas por debajo de 0,5 (y más bajas, 0,3); bicarbonato = (de ↓↓); **potasio de ↑ a =** | +0,17 frente a +0,63; +0,17 frente a +0,60; 0 frente a −0,53; +0,06 frente a +0,26 ✓ |
| 25 | … y la glucosa por vena | Déficit 1, rápida 1, glucosa intravenosa 0,5 | Horas, aguda | Glucemia =; cetonas = o ↓, no más altas que en el 24. Frente a la rápida 1 sin glucosa: glucemia más alta (0,2), sin hipoglucemia (la otra, aviso grave) | −0,08; −0,27 ✓; −0,41 sin glucosa ✓ |
| 26 | Glucosa sin insulina en la cetoacidosis (el error) | Déficit 1, glucosa intravenosa 1 | Horas, aguda | Glucemia ↑↑ y más alta que sin ella (0,2); cetonas y bicarbonato como sin ella (±0,05) | +0,93; +0,59 y −0,49 (sin ella +0,60 y −0,53) ✓ |
| 27 | Tipo 2 con metformina | Tipo 2, metformina | Estable | Frente al 7: glucemia más baja (0,1); HbA1c más baja (0,1). Insulina = o ↓; **lactato ↑**; cetonas = (fuera de la franja); sin aviso | +0,23 frente a +0,35 ✓ (margen 0,02); +0,23 frente a +0,34 ✓; +0,03; +0,20; +0,02 ✓ |
| 28 | Metformina, riñón y un segundo golpe | Tipo 2, metformina, enfermedad renal (28a) · y estrés 1 (28b) | Estable | 28a: lactato ↑, más alto que en el 27 (0,1); bicarbonato =. 28b: lactato ↑↑; **bicarbonato ↓**; sin aviso de cetoacidosis. Frente al mismo sin metformina (28c): bicarbonato = | +0,34; 0 ✓. +0,52; −0,24 (con la 443 en 2, P10); cetonas +0,28, sin aviso ✓. 28c: 0 ✓ |
| 29 | Tipo 2 con sulfonilurea | Tipo 2, sulfonilurea | Estable | Frente al 7: glucemia más baja (0,1). Insulina ↑; **péptido C ↑** | +0,25 frente a +0,35 ✓ (margen 0); +0,50; +0,50 ✓ |
| 30 | Tipo 2 con insulina basal | Tipo 2, basal 0,4 | Estable | Frente al 7: glucemia más baja (0,1). Insulina ↑↑; **péptido C = y no más alto que en el 7**. Frente al 29: péptido C más bajo (0,3) | +0,21 ✓; +0,67; +0,01 frente a +0,12 ✓; +0,01 frente a +0,50 ✓ |
| 31 | La hipoglucemia de la sulfonilurea | Resistencia 0,6, déficit 0,3, sulfonilurea, enfermedad renal, ayuno | Estable | Glucemia ↓ (aviso); péptido C ↑↑; **glucagón = (no sube como en el 20)**. Frente al mismo sin sulfonilurea: glucemia más alta (0,2) | −0,17 (margen 0,02); +0,70; +0,08 ✓; +0,17 sin ella ✓ |
| 32 | Sulfonilurea sin célula β | Déficit 1, sulfonilurea | Estable | Como el 4 (±0,05 en glucemia, insulina, péptido C y cetonas) | +0,61; −0,87; −0,89; +0,59 ✓ |
| 33 | GLP-1 y la comida | Tipo 2, GLP-1, comida | Horas, crónica | Frente a la misma comida sin GLP-1: glucemia más baja (0,15); glucagón más bajo; glucosuria más baja | +0,48 frente a +0,73; −0,51 frente a −0,42; +0,11 frente a +0,44 ✓ |
| 34 | Tipo 2 con GLP-1 | Tipo 2, GLP-1 | Estable | Frente al 7: glucemia más baja (0,1), HbA1c más baja (0,1); glucagón ↓ | +0,24 frente a +0,35 ✓ (margen 0,01); +0,23; −0,29 ✓ |
| 35 | Tipo 2 con iSGLT2 | Tipo 2, iSGLT2 | Estable | Frente al 7: glucemia más baja (0,15); HbA1c más baja; producción hepática más alta; glucagón no más bajo. Glucosuria ↑; cetonas = o ↑ | +0,16 frente a +0,35 ✓; +0,16; +0,31 frente a +0,21; +0,08 frente a −0,08; +0,38; +0,10 ✓ |
| 36 | iSGLT2 con enfermedad renal | Tipo 2, iSGLT2, enfermedad renal | Estable | Frente al 14: glucemia más baja, pero menos de lo que baja el 35 frente al 7; glucosuria menor que en el 35 | +0,25 frente a +0,35 (baja 0,10; el 35, 0,19) ✓; +0,21 frente a +0,38 ✓ |
| 37 | Cetoacidosis euglucémica | Déficit 1, basal 0,2, iSGLT2 | Estable | Glucemia ↑ y < 0,4; cetonas ↑↑; **bicarbonato ↓**; aviso **euglucémico**. Frente al mismo sin iSGLT2: glucemia más baja (0,15) con las cetonas iguales (±0,05) | +0,33; +0,55; −0,28 ✓; +0,57 y +0,54 sin él ✓ |
| 38 | Cetosis con iSGLT2 y sin comer | Déficit 1, basal 0,5, iSGLT2, ayuno | Días | Glucemia =; cetonas ↑; bicarbonato =; aviso de cetosis con iSGLT2. Frente al mismo sin iSGLT2: glucemia más baja (0,2) | −0,06; +0,42; 0 ✓; +0,25 sin él ✓ |
| 39 | Control: sano con iSGLT2 | iSGLT2 | Estable | Glucemia =; **glucosuria ↑ con la glucemia normal**; producción hepática ↑; cetonas = o ↑ | −0,10; +0,38; +0,16; +0,19 ✓ (sale en la zona de cetosis, P12) |
| 40 | Control: sano con metformina | Metformina | Estable | Glucemia = (sin aviso); lactato ↑; cetonas = | −0,07; +0,20; **+0,14 (en la franja; margen 0,01)** ✓ (P11) |
| 41 | Control: sano con GLP-1 | GLP-1 | Estable | Glucemia = (sin hipoglucemia propia); glucagón ↓ | −0,05; −0,22 ✓ |
| 42 | ¿Insulina inyectada o sulfonilurea? | Sano con sulfonilurea · sano con basal 0,3 | Estable | Las dos: glucemia ↓ (aviso). Con la sulfonilurea, péptido C ↑; con la insulina, **péptido C ↓** | −0,26 y −0,16; +0,42 y −0,30 ✓ |
| 43 | Insulina y enfermedad renal | T1B, enfermedad renal | Estable | Frente al 16: glucemia más baja (0,1): el riñón aclara menos la insulina (32455432) | +0,03 frente a +0,06 **✗** (la 407 en 0,08 tras la G3: P13) |
| 44 | Días de enfermedad con la insulina de siempre | T1B, estrés 1 | Días | Glucemia ↑↑; cetonas ↑; bicarbonato = (todavía). Frente a T1B en «Días»: glucemia (0,3) y cetonas (0,2) más altas | +0,51; +0,48; 0 ✓; +0,07 y +0,10 ✓ |

**Las parejas que enseñan:** 16 frente a 4 (la insulina devuelve todo, menos el péptido C); 17–18–19 (el bolo es para la comida: sin comida, hipoglucemia); 19 frente a 20 (la defensa que falta: C40 y G-E10); 19 frente a 21, 22 y 23 (cada rescate, su condición); 24–25–26 (cetoacidosis: insulina, después glucosa; nunca glucosa sola); 29 frente a 30 y 42 (el péptido C separa la insulina propia de la inyectada); 31 frente a 20 (con la sulfonilurea el glucagón tampoco responde: 11916913); 32 frente a 4 (sin célula β); 35 frente a 36 (el riñón); 37 frente a 4 (la glucosa no avisa); 27 frente a 28 (la acidosis láctica pide riñón y segundo golpe); 44 (no dejar la insulina en los días de enfermedad).

**Topes:** solo el glucógeno del caso 23 (declarado; es el del caso 3 en estado estable). Ningún otro tope en los 29 casos.

**Márgenes estrechos (menos de 0,03) del prototipo:** 29 (glucemia frente al 7: 0,10, margen 0), 34 (0,01), 40 (cetonas del sano con metformina, 0,14 frente a 0,15), 27 (0,02), 31 (glucemia −0,17), 22 (sube 0,18). Los resuelve la calibración (G6b) o se ajusta el «frente a».

## En la consulta de fisioterapia (borrador para Fable 5.2)

Un texto por tratamiento, como en la IC (`consulta`). Son propios; donde dicen un dato, llevan la fuente de la tabla de frases. Lo del ejercicio de verdad (cuándo no empezar, hipoglucemia durante y después, la comida en la sesión) es de la G7: aquí solo lo que el tratamiento cambia.

| Tratamiento | En la consulta de fisioterapia |
| --- | --- |
| Insulina basal | Sola, rara vez da una hipoglucemia; con la rápida o con el ejercicio, sí. Pregunta si la dosis ha cambiado hace poco y ten a mano glucosa. Si en los días de enfermedad la persona la ha dejado «porque no come», avisa: sin insulina la tipo 1 hace cetosis (caso 44) |
| Insulina rápida | El riesgo de hipoglucemia es mayor en las horas que siguen al bolo, sobre todo si no ha comido lo previsto. Antes de la sesión, pregunta cuándo se puso la última dosis y qué ha comido. La hipoglucemia de quien lleva insulina es más honda y avisa menos: la insulina no baja y el glucagón no sube (12766131) |
| Metformina | Sola no da hipoglucemia: no sube la insulina. Puede dar molestias digestivas. Si tiene enfermedad renal y además una infección grave, vómitos o deshidratación, no es momento de ejercicio: es la situación de la acidosis láctica, que es rara (26773926) |
| iSGLT2 | Orina más glucosa y más agua: hidratación y vigilar infecciones urinarias o genitales. Si está enfermo, vomita, no come o va a operarse, la glucosa normal **no** tranquiliza: las cetonas pueden subir con la glucosa casi normal; deriva si hay náuseas, vómitos o malestar (26078479) |
| Agonista de GLP-1 | No da hipoglucemia por sí solo (33068776); con insulina o sulfonilurea, sí. Náuseas y poca hambre al empezar o al subir la dosis: puede llegar a la sesión sin haber comido. Pierde peso: es buen momento para el trabajo de fuerza |
| Sulfonilurea | Da hipoglucemias como la insulina, más en mayores, si come poco o tiene enfermedad renal (2645125), y pueden durar horas. Ten glucosa a mano; si se repite, que lo sepa su médico |
| Glucagón de rescate | Si la persona no puede tragar o está confusa: nada por boca, glucagón (nasal o inyectado) si lo lleva y llama al 112 (35775070). Funciona peor si lleva días comiendo pocos hidratos o ha bebido alcohol (29393039). Cuando despierte, que coma: el glucagón no quita la insulina |
| Glucosa oral | La regla de los 15: 15 g de glucosa (pastillas, un vaso de zumo o refresco con azúcar), volver a medir a los 15 minutos y repetir si sigue baja (41821607); después, algo de comer. Con la glucosa por debajo del umbral no se empieza ni se sigue la sesión |
| Glucosa intravenosa | Es del hospital: la hipoglucemia grave con vía y la cetoacidosis cuando la glucosa ya ha bajado, para seguir con la insulina. El paciente con una perfusión de insulina y glucosa está en tratamiento de una urgencia: no es momento de rehabilitación activa |

## Errores frecuentes nuevos (G-E17…G-E24)

| # | Error | Lo cierto | Dónde se ve |
| --- | --- | --- | --- |
| G-E17 | Insulina alta en la analítica = el páncreas fabrica mucha | Con insulina inyectada la insulina sube y el péptido C está bajo; con una sulfonilurea suben las dos (27196896, 11916913) | Casos 29, 30 y 42 |
| G-E18 | Con la glucosa normal no hay cetoacidosis | Con un iSGLT2 y poca insulina, cetoacidosis euglucémica (26078479, 28099783). Cierra el «no siempre» de G-E3 | Casos 37 y 38; aviso |
| G-E19 | El glucagón de rescate siempre funciona | Saca glucosa del glucógeno: falla tras días con pocos hidratos o con alcohol, y la insulina alta lo frena (29393039, 27797928). Después hay que comer | Casos 22 y 23 |
| G-E20 | La metformina da hipoglucemias | Frena la producción del hígado y no sube la insulina (32897388): sola no la da | Casos 27 y 40 |
| G-E21 | En la cetoacidosis, cuando la glucosa baja se para la insulina | Se sigue con la insulina hasta que bajan las cetonas y se añade glucosa (28183452) | Casos 24 y 25 |
| G-E22 | Solo la insulina da hipoglucemias | La sulfonilurea también, y es la causa más frecuente de hipoglucemia por fármacos (2645125, 15200348) | Casos 31 y 42 |
| G-E23 | Si no come, que no se ponga la insulina | En la tipo 1 la insulina basal no se deja: sin ella, cetosis en horas o días (42340294) | Caso 44; caso 4 |
| G-E24 | Potasio normal en la cetoacidosis = no falta potasio | Falta en el cuerpo y la insulina lo mete en las células: al tratar, baja (2509198) | Caso 24 |

## Qué necesita el motor y la interfaz (G6b y G6c)

1. **Archivo nuevo de la biblioteca** `src/fisiologia/tratamientos-glucosa.ts` con los 8 nodos nuevos y las relaciones 450–469; la 497 y la 498 en `glucosa.ts`. Frases y citas Vancouver en `bibliografia.ts` (19 artículos que todavía no están: los 18 nuevos de esta propuesta y 15887449, candidato de la G1). El tema importa `isglt2` con nombre y explicación propios.
2. **Parámetros del tema:** `horizonteHoras: 0.2`; `horas: { desencadenantes: ['comida'] }`.
3. **Cambio de motor (P1): tratamientos de base en la partida de «Horas»** (`horas.encima: 'soloHoras'` o el nombre que se elija): `encimaDeHoras` lleva solo los tratamientos «solo en Horas», los desencadenantes y el ejercicio de «Horas». La interfaz ya sabe cuáles son «solo en Horas»; la nota de «Horas» y las fichas lo dicen. Test: la natremia y la IC no lo declaran y sus instantáneas no cambian.
4. **Partida por defecto del tema: la crónica** (P2), con sus nombres (`vista.textos.horas`).
5. **Avisos nuevos** en `AvisosTema`: hipoglucemia (dos niveles) y cetoacidosis (precaución con iSGLT2, cetoacidosis, euglucémica), con `Expectativa.avisoHipoglucemia` y `avisoCetoacidosis`, sus frases en `frasesDeCasosYAvisos` y test en matriz (como `avisoPresionNoSube`).
6. **Mapa glucosa–cetonas:** `cetoacidosis` con cetonas ≥ 0,5 (P9). Revisa los tests del mapa (casos 4 y 11 siguen igual).
7. **`cambios` del tema:** la 443 a 2 (P10).
8. **Casos 16–44** en `src/temas/glucemia/casos-tratamiento.ts`, con `comparaciones` («frente a» otro caso, la partida o las mismas horas sin tratar; `comparar.ts`), el tope declarado del caso 23 y `consulta` en cada tratamiento (test, como la IC6d).
9. **Casos 1–15 idénticos:** la instantánea `tests/instantaneas/glucemia.json` no se regenera; conviene una instantánea nueva de los casos 16–44 al acabar la G6b.
10. **Interfaz (G6c):** pestaña «Tratamientos» con las 9 ruedas (base: insulina basal, metformina, sulfonilurea, GLP-1, iSGLT2; «solo en Horas»: insulina rápida, glucosa oral, glucagón de rescate, glucosa intravenosa); «Horas» en el selector con el interruptor; la comida marcada «en Minutos y en Horas»; los avisos junto al mapa (el mapa ya tiene sitio para el segundo grado de hipoglucemia, C33). En el dibujo (G4), la insulina inyectada necesita su entrada (jeringa o pluma hacia la sangre, sin pasar por el páncreas), la sulfonilurea y el GLP-1 en el páncreas, la metformina y el glucagón de rescate en el hígado, el iSGLT2 en el riñón y la glucosa oral e intravenosa en la sangre: **es diseño**, se pide en el encargo de la vista (`docs/glucemia/vista-g4.md` no lo tiene).

**No hace falta:** tocar `relacionActiva` (C2, opción limpia), cambiar ninguna relación de otro tema ni ninguna lista de bloqueo de la biblioteca.

## Lo que dijo el prototipo

**F1. La insulina inyectada necesita peso.** Con la 450 en 1, la basal plena deja a la tipo 1 en +0,28 (la insulina propia está en −0,88 y la 406 la empuja con 1,76 por debajo de 0, G3). Con 2, la basal 0,7 la normaliza. Consecuencia: el sano con basal 0,3 ya tiene una hipoglucemia (−0,16), que es lo que pasa.

**F2. Sin C40, la tipo 1 tratada sale en cetosis.** Ver «C40». Con la 452 en 0,3, el glucagón de la tipo 1 tratada baja de +0,28 a +0,09 y las cetonas de +0,31 a +0,10.

**F3. Con J4 (todo encima), la tipo 1 tratada no se puede enseñar en «Horas».** Ver «Tratamientos de base en la partida». Es el único cambio de motor.

**F4. El iSGLT2 no baja la glucosa por la 435.** Ver «La glucosa que el iSGLT2 saca por la orina». → 458 (P4).

**F5. El GLP-1 como `modula` de la 403 desestabiliza el lazo.** Con 1 (el doble de la ganancia) el sano no converge (C17); con 0,4 converge y no da hipoglucemia (−0,05).

**F6. Cualquier fármaco que baja la glucosa sin subir la insulina sube el glucagón y las cetonas.** Es lo que se quiere con el iSGLT2 (26861783) y un artefacto con la metformina: con la 454 en 0,35 el sano con metformina quedaba en cetosis (+0,16); con 0,3, +0,14, en la franja. La causa es la 439 en 1,17 (G3): el glucagón abre mucho la cetogénesis. Depende de la revisión de la G3 (P11).

**F7. El glucagón de rescate tiene techo** (la producción hepática es 0,3 · glucogenólisis): sube la glucosa 0,18, sin sacarla de la hipoglucemia (P8).

**F8. La acidosis láctica de la metformina pide la 443 más fuerte** (P10) y separa el aviso de cetoacidosis del mapa (P9).

**F9. La enfermedad renal casi no cambia la insulina inyectada** (caso 43, ✗): la 407 quedó en 0,08 en la G3 para el caso 14 (P13).

**F10. Las cetonas bajan a la vez que la glucosa** al tratar la cetoacidosis (sin inercia). Límite (P13).

## Límites conocidos (previstos)

- **Una curva por insulina.** La rápida y la basal se diferencian por la escala; no hay pico, cola ni horario. El efecto del ejercicio sobre su absorción, de la G7.
- **Las cetonas no tienen inercia**: al tratar, bajan con la glucosa (P13). En la clínica tardan más y por eso se añade glucosa (28183452): el caso 25 lo enseña por la dosis.
- **El glucagón de rescate no saca de la hipoglucemia** en el modelo (techo de la producción hepática, F7); en la clínica suele bastar a corto plazo. La ficha dice «después, comer».
- **La hipoglucemia que no avisa** (fallo autonómico tras hipoglucemias repetidas, 23506375) no se modela: la adrenalina siempre responde. Va en el texto del aviso y en la ficha.
- **El agonista de GLP-1 no baja la resistencia ni el peso**: el modelo no deja que un tratamiento mueva una causa. Lo mismo la pioglitazona, que queda fuera.
- **Sin potasio corporal ni agua**: la cetoacidosis tratada baja el potasio de la sangre (445) pero no hay déficit que reponer, ni volumen ni deshidratación (la sed y la diuresis sí).
- **La enfermedad renal casi no cambia la insulina inyectada** (caso 43) mientras la 407 siga en 0,08.
- **El sano con iSGLT2 hace más cetonas que la tipo 2** (+0,19 frente a +0,10); en 26861783 es al revés en cantidad (menos en los sanos). La resistencia sube la insulina y frena más la grasa.
- **La metformina** puede dejar al sano cerca de la cetosis (F6).
- **No hay paciente que tome la sulfonilurea y se salte una comida en «Horas»**: la partida ya es el ayuno de la noche; «saltarse la comida» es no girar la comida, y el ayuno de días va en la partida.

## Preguntas para Fable 5.2

| # | Pregunta | Opción principal | Alternativa |
| --- | --- | --- | --- |
| P1 | ¿Tratamientos de base en la partida de «Horas» (cambio de motor, opt-in del tema)? | Sí: `encimaDeHoras` con solo los «solo en Horas», los desencadenantes y el ejercicio de «Horas» (F3) | J4 como la IC, y aceptar que la tipo 1 tratada no se enseña en «Horas» |
| P2 | ¿Partida por defecto? | Crónica («su día a día»), como la natremia | Aguda, como la IC |
| P3 | C40: ¿entra como 452 y 453 (desde la insulina inyectada) con 20811038? | Sí, débil (0,3); Edu lo valida como relación con artículo | Desde el nodo «Insulina», con el precio de cambiar los casos 1–15 y regenerar su instantánea |
| P4 | El iSGLT2 y la glucemia | Relación propia 458 (F4) | Subir la 435 y recalibrar la R3 (afecta a la revisión de la G3) |
| P5 | ¿Modula nuevos (464, 467) o ampliar las listas de la 402 y la 419? | Nuevos: no se toca ninguna relación de la biblioteca | Ampliar las listas (las usa solo la glucemia; los casos 1–15 no cambian) y dejar libres la 464 y la 467 |
| P6 | La comida de «Horas» (497, 498) en la reserva del modelo | Sí: es la rueda «Comida» (C2) | En el bloque de tratamientos (no cabe: 450–469 lleno) o en 500–519 |
| P7 | ¿Nueve tratamientos, también la glucosa oral (que es casi «comida») y la intravenosa? | Sí: la oral es el rescate de quien puede tragar; la intravenosa enseña la cetoacidosis (casos 25 y 26) | Quitar la intravenosa (C44) y enseñar la cetoacidosis con la oral |
| P8 | El techo del glucagón de rescate (F7) | Aceptarlo como lección («sube, pero después hay que comer») | Relación propia del rescate sobre la glucemia, fuera de la producción hepática (sin frase que la separe) |
| P9 | Aviso de cetoacidosis y mapa: ¿cetonas ≥ 0,5? | Sí, en los dos | Solo en el aviso, y el mapa con su corte actual |
| P10 | La 443 de 1 a 2 en los `cambios` del tema | Sí (casos 1–15 sin cambios) | La 456 más fuerte (pero con el riñón solo ya se pasaría el umbral) |
| P11 | La metformina y las cetonas del sano (F6) | La 454 en 0,3 y una regla «cetonas del sano con metformina < 0,15»; mirar con la revisión de la G3 (439) | Bajar la 439 (toca la G3) |
| P12 | El sano con iSGLT2 sale en la zona de cetosis (+0,19) | Aceptarlo: el iSGLT2 sube las cetonas también sin diabetes (26861783) | Bajar la 458 |
| P13 | Caso 43 (insulina y riñón) y la inercia de las cetonas | Caso 43 pendiente con su motivo (la 407 de la G3); la inercia, límite | Subir la 407 (toca la G3) o una relación nueva «TFG ⊗ 450 y 451» en 520–539; cetonas como acumulador (motor) |
| P14 | ¿Fuera la pioglitazona y los iDPP-4? | Sí | — |
| P15 | ¿El estrés como desencadenante de «Horas»? | No: se queda en la partida | Sí (la infección que empieza sobre la tipo 1 tratada) |
| P16 | Numeración de los casos | 16–44, seguidos; la G7 desde el 45 | 20–39 como decía el plan, con huecos |
| P17 | ¿Un aviso de acidosis láctica con metformina? | No: el caso 28 lo cuenta en «Qué mirar» | Sí (lactato ≥ 0,4, bicarbonato ≤ −0,15 y metformina) |
| P18 | Umbrales de la hipoglucemia: −0,15 y −0,3 | Sí, anclados en 8447379 (3,8 y 3,0 mmol/L); la G8 fija las cifras | −0,15 y un segundo grado en la G8 |

## Plan de la G6

| Paso | Qué | Modelo y sesión |
| --- | --- | --- |
| G6a | Este borrador (v0.1) | Opus 5.5 (hecho) |
| G6a' | Revisión fisiológica y de fuentes, y la v0.2 | **Fable 5.2, sesión aparte**, después de cerrar la revisión de la G3 (los pesos de esta propuesta dependen de ella) |
| G6b | Cambio de motor (P1) con sus tests; `tratamientos-glucosa.ts`, nodos, importación del `isglt2`, `horizonteHoras`, desencadenantes, avisos, mapa, casos 16–44 como tests y calibración con su tabla; cotejo. Instantáneas de los cuatro temas sin regenerar | Opus 5.5 (calibración larga: sesión nueva) |
| G6b' | Revisión de la calibración | Fable 5.2, sesión aparte |
| G6c | Pestaña «Tratamientos», «Horas» con la partida, fichas de los 9 tratamientos con «En la consulta», «Qué mirar» de los casos, avisos, capturas | Opus 5.5; la vista nueva (la insulina inyectada en el dibujo) pide un encargo de diseño; los textos los revisa Fable 5.2 |
